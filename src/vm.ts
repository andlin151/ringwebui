import {
  defaultSchedulerConfig,
  type Expr,
  type FileDescriptor,
  type Instr,
  type LValue,
  type Process,
  type Program,
  type SimState,
  type Value,
} from "./types.js";

const FIRST_PID = 100;

export interface RuntimeConfig {
  nprocs: number;
}

export function initState(program: Program, config?: RuntimeConfig): SimState {
  const nprocs = config?.nprocs ?? program.defaults.nprocs ?? 5;
  // Variables predeclaradas + las declaradas por el usuario (no-shared).
  const rootVars: Record<string, Value> = {
    nprocs,
    i: 0,
    childpid: 0,
    fd: [-1, -1],
    fd1: [-1, -1],
    buf: "",
  };
  const sharedVars: Record<string, Value> = {};
  for (const d of program.declarations ?? []) {
    if (d.shared) sharedVars[d.name] = d.initial;
    else rootVars[d.name] = d.initial;
  }
  const root: Process = makeProc(FIRST_PID, 1, 0, rootVars);
  root.state = "running";
  // En UNIX real, fd 0 (stdin), 1 (stdout) y 2 (stderr) están pre-asignados
  // al proceso inicial. Los representamos apuntando a un "pipe" con pipeId=-1
  // (terminal) que no existe en state.pipes — bumpRef y render los ignoran.
  root.fds.set(0, { pipeId: -1, end: "read" });
  root.fds.set(1, { pipeId: -1, end: "write" });
  root.fds.set(2, { pipeId: -1, end: "write" });

  const semaphores = new Map<string, import("./types.js").Semaphore>();
  for (const s of program.semaphores ?? []) {
    semaphores.set(s.name, { name: s.name, value: s.initial, waiters: [] });
  }

  return {
    processes: [root],
    pipes: new Map(),
    semaphores,
    nextPid: FIRST_PID + 1,
    nextPipeId: 0,
    readyCounter: 0,
    runningPid: root.pid,
    scheduler: { ...defaultSchedulerConfig },
    log: [],
    stepCount: 0,
    done: false,
    sharedVars,
  };
}

function makeProc(pid: number, parentPid: number, pc: number, vars: Record<string, Value>): Process {
  return {
    pid,
    parentPid,
    pc,
    state: "ready",
    readyEnteredAt: 0,
    fds: new Map<number, FileDescriptor>(),
    vars,
    loopStack: [],
    history: [],
    quantumUsed: 0,
  };
}

// Avanza una sola instrucción en el proceso running (y maneja scheduling).
export function step(state: SimState, program: Program): void {
  if (state.done) return;

  // 1. Asegurar que haya un proceso running.
  if (state.runningPid === null) {
    const picked = pickNextToRun(state);
    if (picked === null) {
      state.done = isAllFinished(state);
      return;
    }
    picked.state = "running";
    picked.quantumUsed = 0;
    state.runningPid = picked.pid;
  }

  const proc = byPid(state, state.runningPid!);
  if (!proc) {
    state.runningPid = null;
    return;
  }

  // 2. Si el proceso ya no tiene instrucciones, termina.
  if (proc.pc >= program.instrs.length) {
    terminateProcess(state, proc);
    state.stepCount++;
    return;
  }

  // 3. Ejecutar la instrucción.
  const instr = program.instrs[proc.pc];
  proc.history.push(describeInstr(instr, proc, program));
  executeInstr(state, proc, instr, program);
  proc.quantumUsed++;
  state.stepCount++;

  // 4. Si el proceso terminó o se bloqueó, sacarlo del running.
  if (proc.state === "zombie" || proc.state === "done" || proc.state === "blocked-read" || proc.state === "waiting-child" || proc.state === "blocked-sem") {
    if (state.runningPid === proc.pid) state.runningPid = null;
  } else if (proc.pc >= program.instrs.length) {
    terminateProcess(state, proc);
  } else {
    // 5. Preemption (RR / Random). Se implementará después; por ahora nopreempt.
    const s = state.scheduler;
    if (s.mode === "RR" && proc.quantumUsed >= s.quantum) {
      proc.state = "ready";
      proc.readyEnteredAt = ++state.readyCounter;
      proc.quantumUsed = 0;
      state.runningPid = null;
    } else if (s.mode === "Random" && Math.random() < s.preemptProbability) {
      proc.state = "ready";
      proc.readyEnteredAt = ++state.readyCounter;
      state.runningPid = null;
    }
  }

  // 6. Check fin de simulación.
  if (isAllFinished(state)) state.done = true;
}

// Termina el proceso: si el padre está vivo → zombie, sino → done.
// También reapa zombies si este proceso era el último hijo y el padre estaba waiting.
function terminateProcess(state: SimState, proc: Process): void {
  const parent = byPid(state, proc.parentPid);
  if (parent && parent.state !== "done") {
    proc.state = "zombie";
    if (parent.state === "waiting-child") {
      reap(state, parent, proc);
    }
  } else {
    proc.state = "done";
  }
  if (state.runningPid === proc.pid) state.runningPid = null;
  // Libera las referencias que mantenían abiertos los pipes, PERO conserva
  // proc.fds para que el render siga mostrando flechas y ubicando pipes
  // entre los procesos que los crearon. (En UNIX real los fd se cierran al
  // exit; acá ya no hay lecturas/escrituras sobre ellos, solo visualización.)
  releaseFdRefs(state, proc);
}

function releaseFdRefs(state: SimState, proc: Process): void {
  for (const f of proc.fds.values()) {
    bumpRef(state, f.pipeId, f.end, -1);
    const pipe = state.pipes.get(f.pipeId);
    if (pipe && f.end === "write" && pipe.writers === 0) {
      wakeReadersEof(state, f.pipeId);
    }
  }
}

function wakeReadersEof(state: SimState, pipeId: number): void {
  for (const p of state.processes) {
    if (p.state === "blocked-read" && p.blockedOnPipeId === pipeId) {
      const intoVar = String(p.vars.__readIntoVar ?? "buf");
      const append = Number(p.vars.__readAppend ?? 0) !== 0;
      if (!append) p.vars[intoVar] = "";
      delete p.vars.__readIntoVar;
      delete p.vars.__readAppend;
      p.state = "ready";
      p.blockedOnPipeId = undefined;
      p.readyEnteredAt = ++state.readyCounter;
      p.pc++;
    }
  }
}

function reap(state: SimState, parent: Process, zombie: Process): void {
  zombie.state = "done";
  parent.state = "ready";
  parent.readyEnteredAt = ++state.readyCounter;
  if (parent.pc < Infinity) parent.pc++; // avanza más allá de la instrucción wait
}

function isAllFinished(state: SimState): boolean {
  return state.processes.every((p) => p.state === "done");
}

// Elige el próximo proceso a correr según la política chooseProcess.
function pickNextToRun(state: SimState): Process | null {
  const ready = state.processes.filter((p) => p.state === "ready");
  if (ready.length === 0) return null;
  const s = state.scheduler;
  if (s.chooseProcess === "FCFS") {
    ready.sort((a, b) => a.readyEnteredAt - b.readyEnteredAt);
    return ready[0];
  }
  if (s.chooseProcess === "Next") {
    const cur = state.runningPid ?? -1;
    ready.sort((a, b) => a.pid - b.pid);
    const next = ready.find((p) => p.pid > cur);
    return next ?? ready[0];
  }
  // Random
  return ready[Math.floor(Math.random() * ready.length)];
}

function byPid(state: SimState, pid: number): Process | undefined {
  return state.processes.find((p) => p.pid === pid);
}

// ---------- Ejecución de instrucciones ----------

function executeInstr(state: SimState, proc: Process, instr: Instr, program: Program): void {
  switch (instr.op) {
    case "pipe": {
      const id = state.nextPipeId++;
      state.pipes.set(id, { id, readers: 1, writers: 1, buffer: [], history: [] });
      const r = allocFd(proc);
      proc.fds.set(r, { pipeId: id, end: "read" });
      const w = allocFd(proc);
      proc.fds.set(w, { pipeId: id, end: "write" });
      proc.vars[instr.varName] = [r, w];
      proc.pc++;
      return;
    }
    case "dup2": {
      const from = toNum(evalExpr(instr.from, proc, state));
      const to = toNum(evalExpr(instr.to, proc, state));
      const src = proc.fds.get(from);
      if (!src) throw new Error(`dup2: fd ${from} no abierto en pid ${proc.pid}`);
      if (proc.fds.has(to)) closeFd(state, proc, to);
      proc.fds.set(to, { pipeId: src.pipeId, end: src.end });
      bumpRef(state, src.pipeId, src.end, +1);
      proc.pc++;
      return;
    }
    case "close": {
      const fd = toNum(evalExpr(instr.fd, proc, state));
      closeFd(state, proc, fd);
      proc.pc++;
      return;
    }
    case "fork": {
      const childPid = state.nextPid++;
      const child = makeProc(childPid, proc.pid, proc.pc + 1, {
        ...proc.vars,
        fd: arrCopy(proc.vars.fd),
        fd1: arrCopy(proc.vars.fd1),
      });
      child.fds = cloneFds(proc.fds);
      child.loopStack = [...proc.loopStack];
      for (const f of child.fds.values()) bumpRef(state, f.pipeId, f.end, +1);
      const parentIdx = state.processes.indexOf(proc);
      state.processes.splice(parentIdx + 1, 0, child);
      if (instr.assignTo) {
        proc.vars[instr.assignTo] = childPid;
        child.vars[instr.assignTo] = 0;
      }
      proc.pc++;
      // Aplicar política after-fork.
      applyAfterFork(state, proc, child);
      return;
    }
    case "wait": {
      // Busca un hijo zombie.
      const zombie = state.processes.find((p) => p.parentPid === proc.pid && p.state === "zombie");
      if (zombie) {
        reap(state, proc, zombie);
        // reap ya avanzó el pc, proc queda ready.
        state.runningPid = null;
      } else {
        const hasLiveChild = state.processes.some(
          (p) => p.parentPid === proc.pid && p.state !== "done" && p.state !== "zombie",
        );
        if (hasLiveChild) {
          proc.state = "waiting-child";
        } else {
          // No hay hijos: wait retorna inmediatamente.
          proc.pc++;
        }
      }
      return;
    }
    case "read": {
      doRead(state, proc, instr.fd, instr.intoVar, false);
      return;
    }
    case "readAppend": {
      doRead(state, proc, instr.fd, instr.intoVar, true);
      return;
    }
    case "write": {
      const fdNum = toNum(evalExpr(instr.fd, proc, state));
      const fd = proc.fds.get(fdNum);
      if (!fd || fd.end !== "write") {
        // ignorado: el doc dice que errores de fd se ignoran
        proc.pc++;
        return;
      }
      const pipe = state.pipes.get(fd.pipeId);
      if (!pipe) {
        proc.pc++;
        return;
      }
      if (pipe.readers === 0) {
        // SIGPIPE → proceso termina.
        state.log.push(`[pid ${proc.pid}] SIGPIPE (no readers on pipe ${pipe.id})`);
        terminateProcess(state, proc);
        return;
      }
      const data = String(proc.vars[instr.fromVar] ?? "");
      pipe.buffer.push(data);
      pipe.history.push(`pid ${proc.pid}: ${JSON.stringify(data)}`);
      // Despertar cualquier lector bloqueado en este pipe.
      wakeReaders(state, pipe.id);
      proc.pc++;
      return;
    }
    case "fprintf": {
      const values = instr.args.map((a) => evalExpr(a, proc, state));
      state.log.push(`[pid ${proc.pid}] ${formatPrintf(instr.format, values)}`);
      proc.pc++;
      return;
    }
    case "sprintf": {
      const values = instr.args.map((a) => evalExpr(a, proc, state));
      proc.vars[instr.intoVar] = formatPrintf(instr.format, values);
      proc.pc++;
      return;
    }
    case "sprintfAppend": {
      const values = instr.args.map((a) => evalExpr(a, proc, state));
      const prev = String(proc.vars[instr.intoVar] ?? "");
      proc.vars[instr.intoVar] = prev + formatPrintf(instr.format, values);
      proc.pc++;
      return;
    }
    case "printBuf": {
      state.log.push(`[pid ${proc.pid}] ${String(proc.vars[instr.varName] ?? "")}`);
      proc.pc++;
      return;
    }
    case "assign": {
      assignTo(proc, instr.target, evalExpr(instr.value, proc, state), state);
      proc.pc++;
      return;
    }
    case "incr": {
      proc.vars[instr.name] = toNum(proc.vars[instr.name]) + 1;
      proc.pc++;
      return;
    }
    case "decr": {
      proc.vars[instr.name] = toNum(proc.vars[instr.name]) - 1;
      proc.pc++;
      return;
    }
    case "random": {
      const lo = toNum(evalExpr(instr.low, proc, state));
      const hi = toNum(evalExpr(instr.high, proc, state));
      proc.vars[instr.name] = lo + Math.floor(Math.random() * (hi - lo + 1));
      proc.pc++;
      return;
    }
    case "jump": {
      proc.pc = instr.target;
      return;
    }
    case "jumpIfFalse": {
      const v = evalExpr(instr.test, proc, state);
      proc.pc = truthy(v) ? proc.pc + 1 : instr.target;
      return;
    }
    case "enterFor":
    case "enterWhile": {
      proc.loopStack.push(instr.loopEnd);
      proc.pc++;
      return;
    }
    case "exitFor":
    case "exitWhile": {
      proc.loopStack.pop();
      proc.pc++;
      return;
    }
    case "break": {
      const end = proc.loopStack.pop();
      if (end === undefined) throw new Error(`break fuera de loop en pid ${proc.pid}`);
      proc.pc = end;
      return;
    }
    case "semWait": {
      const sem = state.semaphores.get(instr.sem);
      if (!sem) throw new Error(`Semáforo no declarado: ${instr.sem}`);
      if (sem.value > 0) {
        sem.value--;
        proc.pc++;
      } else {
        proc.state = "blocked-sem";
        proc.blockedOnSem = instr.sem;
        sem.waiters.push(proc.pid);
      }
      return;
    }
    case "semSignal": {
      const sem = state.semaphores.get(instr.sem);
      if (!sem) throw new Error(`Semáforo no declarado: ${instr.sem}`);
      if (sem.waiters.length > 0) {
        const waiterPid = sem.waiters.shift()!;
        const w = byPid(state, waiterPid);
        if (w) {
          w.state = "ready";
          w.blockedOnSem = undefined;
          w.readyEnteredAt = ++state.readyCounter;
          w.pc++;
        }
      } else {
        sem.value++;
      }
      proc.pc++;
      return;
    }
  }
  void program;
}

function doRead(state: SimState, proc: Process, fdExpr: Expr, intoVar: string, append: boolean): void {
  const fdNum = toNum(evalExpr(fdExpr, proc, state));
  const fd = proc.fds.get(fdNum);
  if (!fd || fd.end !== "read") {
    proc.pc++;
    return;
  }
  const pipe = state.pipes.get(fd.pipeId);
  if (!pipe) {
    proc.pc++;
    return;
  }
  if (pipe.buffer.length > 0) {
    const all = pipe.buffer.join("");
    pipe.buffer = [];
    const prev = append ? String(proc.vars[intoVar] ?? "") : "";
    proc.vars[intoVar] = prev + all;
    proc.pc++;
    return;
  }
  // Buffer vacío.
  if (pipe.writers === 0) {
    // EOF — read retorna 0.
    if (!append) proc.vars[intoVar] = "";
    proc.pc++;
    return;
  }
  // Bloquear.
  proc.state = "blocked-read";
  proc.blockedOnPipeId = fd.pipeId;
  proc.vars.__readIntoVar = intoVar;
  proc.vars.__readAppend = append ? 1 : 0;
}

function wakeReaders(state: SimState, pipeId: number): void {
  for (const p of state.processes) {
    if (p.state === "blocked-read" && p.blockedOnPipeId === pipeId) {
      const pipe = state.pipes.get(pipeId)!;
      const intoVar = String(p.vars.__readIntoVar ?? "buf");
      const append = Number(p.vars.__readAppend ?? 0) !== 0;
      const all = pipe.buffer.join("");
      pipe.buffer = [];
      const prev = append ? String(p.vars[intoVar] ?? "") : "";
      p.vars[intoVar] = prev + all;
      delete p.vars.__readIntoVar;
      delete p.vars.__readAppend;
      p.state = "ready";
      p.blockedOnPipeId = undefined;
      p.readyEnteredAt = ++state.readyCounter;
      p.pc++;
      break; // atomic: un solo lector consume el buffer
    }
  }
}

function applyAfterFork(state: SimState, parent: Process, child: Process): void {
  const policy = state.scheduler.forkPolicy;
  let run: Process;
  let other: Process;
  if (policy === "parent") {
    run = parent; other = child;
  } else if (policy === "child") {
    run = child; other = parent;
  } else if (policy === "either") {
    if (Math.random() < 0.5) { run = parent; other = child; }
    else { run = child; other = parent; }
  } else {
    // random: ambos quedan ready, se elige otro del ready queue
    parent.state = "ready";
    parent.readyEnteredAt = ++state.readyCounter;
    child.state = "ready";
    child.readyEnteredAt = ++state.readyCounter;
    state.runningPid = null;
    return;
  }
  run.state = "running";
  run.quantumUsed = 0;
  other.state = "ready";
  other.readyEnteredAt = ++state.readyCounter;
  state.runningPid = run.pid;
}

// ---------- Helpers ----------

function allocFd(proc: Process): number {
  let n = 0;
  while (proc.fds.has(n)) n++;
  return n;
}

function closeFd(state: SimState, proc: Process, fd: number): void {
  const f = proc.fds.get(fd);
  if (!f) return;
  proc.fds.delete(fd);
  bumpRef(state, f.pipeId, f.end, -1);
  // Si se cerró el último writer, despertar lectores bloqueados (EOF).
  const pipe = state.pipes.get(f.pipeId);
  if (pipe && f.end === "write" && pipe.writers === 0) {
    // Enviar EOF a todos los lectores bloqueados en este pipe.
    for (const p of state.processes) {
      if (p.state === "blocked-read" && p.blockedOnPipeId === f.pipeId) {
        const intoVar = String(p.vars.__readIntoVar ?? "buf");
        const append = Number(p.vars.__readAppend ?? 0) !== 0;
        if (!append) p.vars[intoVar] = "";
        delete p.vars.__readIntoVar;
        delete p.vars.__readAppend;
        p.state = "ready";
        p.blockedOnPipeId = undefined;
        p.readyEnteredAt = ++state.readyCounter;
        p.pc++;
      }
    }
  }
}

function bumpRef(state: SimState, pipeId: number, end: "read" | "write", delta: number): void {
  const p = state.pipes.get(pipeId);
  if (!p) return;
  if (end === "read") p.readers += delta;
  else p.writers += delta;
}

function cloneFds(fds: Map<number, FileDescriptor>): Map<number, FileDescriptor> {
  const m = new Map<number, FileDescriptor>();
  for (const [k, v] of fds) m.set(k, { pipeId: v.pipeId, end: v.end });
  return m;
}

function arrCopy(v: Value): Value {
  return Array.isArray(v) ? [...v] : v;
}

function evalExpr(e: Expr, proc: Process, state: SimState): Value {
  switch (e.kind) {
    case "num": return e.value;
    case "str": return e.value;
    case "var": {
      if (e.name in proc.vars) return proc.vars[e.name];
      if (e.name in state.sharedVars) return state.sharedVars[e.name];
      return 0;
    }
    case "index": {
      const arr = proc.vars[e.name] ?? state.sharedVars[e.name];
      const idx = toNum(evalExpr(e.idx, proc, state));
      if (!Array.isArray(arr)) throw new Error(`${e.name} no es array`);
      return arr[idx];
    }
    case "bin": {
      if (e.op === "&&") return truthy(evalExpr(e.l, proc, state)) && truthy(evalExpr(e.r, proc, state)) ? 1 : 0;
      if (e.op === "||") return truthy(evalExpr(e.l, proc, state)) || truthy(evalExpr(e.r, proc, state)) ? 1 : 0;
      const a = toNum(evalExpr(e.l, proc, state));
      const b = toNum(evalExpr(e.r, proc, state));
      switch (e.op) {
        case "<": return a < b ? 1 : 0;
        case ">": return a > b ? 1 : 0;
        case "<=": return a <= b ? 1 : 0;
        case ">=": return a >= b ? 1 : 0;
        case "==": return a === b ? 1 : 0;
        case "!=": return a !== b ? 1 : 0;
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
      }
      return 0;
    }
    case "unary": {
      const v = evalExpr(e.e, proc, state);
      if (e.op === "!") return truthy(v) ? 0 : 1;
      return -toNum(v);
    }
    case "call": {
      if (e.name === "getpid") return proc.pid;
      if (e.name === "getppid") return proc.parentPid;
      if (e.name === "strlen") {
        const v = evalExpr(e.args[0], proc, state);
        return typeof v === "string" ? v.length : 0;
      }
      throw new Error(`Función desconocida: ${e.name}`);
    }
  }
}

function assignTo(proc: Process, target: LValue, value: Value, state: SimState): void {
  if (target.kind === "var") {
    if (target.name in state.sharedVars) state.sharedVars[target.name] = value;
    else proc.vars[target.name] = value;
  } else {
    const arr = proc.vars[target.name] ?? state.sharedVars[target.name];
    const idx = toNum(evalExpr(target.idx, proc, state));
    if (!Array.isArray(arr)) throw new Error(`${target.name} no es array`);
    arr[idx] = toNum(value);
  }
}

function toNum(v: Value): number {
  if (typeof v === "number") return v;
  if (typeof v === "string") { const n = Number(v); return isNaN(n) ? 0 : n; }
  if (Array.isArray(v)) return 0;
  return 0;
}

function truthy(v: Value): boolean {
  if (typeof v === "number") return v !== 0;
  if (typeof v === "string") return v.length > 0;
  if (Array.isArray(v)) return true;
  return false;
}

function formatPrintf(fmt: string, args: Value[]): string {
  let i = 0;
  return fmt.replace(/%[ds]/g, (m) => {
    const v = args[i++];
    if (m === "%d") return String(toNum(v));
    return String(v ?? "");
  });
}


function describeInstr(instr: Instr, proc: Process, program: Program): string {
  const line = program.instrLines[proc.pc];
  const lineText = program.source.split("\n")[line - 1] ?? "";
  return `pc=${proc.pc} (line ${line}): ${lineText.trim()} [${instr.op}]`;
}
