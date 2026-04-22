// Modelo de datos del simulador.
// Cada proceso tiene su propio program counter (pc), variables locales
// y una tabla de file descriptors que apunta a endpoints de pipes.

export type PipeEnd = "read" | "write";

export interface FileDescriptor {
  pipeId: number;
  end: PipeEnd;
}

export interface Pipe {
  id: number;
  // Cuentas de fd's abiertos en cada extremo.
  readers: number;
  writers: number;
  buffer: string[]; // colas de mensajes escritos y aún no leídos
  history: string[]; // para el panel "Pipe History"
}

export type ProcessState =
  | "running"
  | "ready"
  | "blocked-read"
  | "blocked-sem"
  | "waiting-child"
  | "zombie"
  | "done";

export interface Process {
  pid: number;
  parentPid: number;
  pc: number;
  state: ProcessState;
  // Info específica del estado bloqueado.
  blockedOnPipeId?: number;
  blockedOnSem?: string;
  // Para wait(null): destino donde copiar el pid reapeado (opcional).
  // Cola de ready: timestamp de entrada, para FCFS.
  readyEnteredAt: number;
  // Tabla de fd's.
  fds: Map<number, FileDescriptor>;
  // Variables locales.
  vars: Record<string, Value>;
  // Stack de frames de control para `break` (cada frame es el end-pc del `for`/`while`).
  loopStack: number[];
  // Historia de instrucciones ejecutadas (para el panel Process History).
  history: string[];
  // Cantidad de instrucciones ejecutadas en el quantum actual (para RR).
  quantumUsed: number;
}

export type Value = number | string | number[] | undefined;

// ---------- Scheduler ----------

export type ForkPolicy = "parent" | "child" | "either" | "random";
export type ChooseProcessPolicy = "FCFS" | "Next" | "Random";
export type SchedulingMode = "nopreempt" | "RR" | "Random";

export interface SchedulerConfig {
  forkPolicy: ForkPolicy;
  chooseProcess: ChooseProcessPolicy;
  mode: SchedulingMode;
  quantum: number; // instrucciones por quantum cuando mode=RR
  preemptProbability: number; // 0..1 cuando mode=Random
}

export const defaultSchedulerConfig: SchedulerConfig = {
  forkPolicy: "parent",
  chooseProcess: "FCFS",
  mode: "nopreempt",
  quantum: 1,
  preemptProbability: 0,
};

// ---------- Semáforos ----------

export interface Semaphore {
  name: string;
  value: number;
  waiters: number[]; // pids en cola FCFS
}

// ---------- Estado global ----------

export interface SimState {
  processes: Process[];
  pipes: Map<number, Pipe>;
  semaphores: Map<string, Semaphore>;
  nextPid: number;
  nextPipeId: number;
  readyCounter: number; // timestamps monotónicos para FCFS
  runningPid: number | null;
  scheduler: SchedulerConfig;
  log: string[];
  stepCount: number;
  done: boolean;
  // Variables compartidas entre procesos (declaradas con #shared).
  sharedVars: Record<string, Value>;
}

// ---------- Instrucciones (lista plana con saltos por índice) ----------

export type Instr =
  | { op: "pipe"; varName: string } // pipe(fd) — varName ∈ {fd, fd1, userVar}
  | { op: "dup2"; from: Expr; to: Expr }
  | { op: "close"; fd: Expr }
  | { op: "fork"; assignTo?: string } // childpid = fork()
  | { op: "wait" } // wait(null) — espera cualquier hijo zombie
  | { op: "read"; fd: Expr; intoVar: string } // read(fd, buf, BUFSIZE) → guarda en buf
  | { op: "readAppend"; fd: Expr; intoVar: string } // read(fd, buf+strlen(buf), BUFSIZE)
  | { op: "write"; fd: Expr; fromVar: string } // write(fd, buf, strlen(buf)+1)
  | { op: "fprintf"; stream: "stderr" | "stdout"; format: string; args: Expr[] }
  | { op: "sprintf"; intoVar: string; format: string; args: Expr[] } // sprintf(buf,...)
  | { op: "sprintfAppend"; intoVar: string; format: string; args: Expr[] }
  | { op: "printBuf"; varName: string } // fprintf("%s", buf)
  | { op: "assign"; target: LValue; value: Expr }
  | { op: "incr"; name: string } // var++
  | { op: "decr"; name: string } // var--
  | { op: "random"; name: string; low: Expr; high: Expr }
  | { op: "jump"; target: number }
  | { op: "jumpIfFalse"; test: Expr; target: number }
  | { op: "enterFor"; loopEnd: number }
  | { op: "exitFor" }
  | { op: "enterWhile"; loopEnd: number }
  | { op: "exitWhile" }
  | { op: "break" }
  | { op: "semWait"; sem: string }
  | { op: "semSignal"; sem: string };

export type LValue =
  | { kind: "var"; name: string }
  | { kind: "index"; name: string; idx: Expr };

export type Expr =
  | { kind: "num"; value: number }
  | { kind: "str"; value: string }
  | { kind: "var"; name: string }
  | { kind: "index"; name: string; idx: Expr }
  | { kind: "bin"; op: BinOp; l: Expr; r: Expr }
  | { kind: "unary"; op: "!" | "-"; e: Expr }
  | { kind: "call"; name: string; args: Expr[] }; // getpid, getppid, strlen

export type BinOp = "<" | ">" | "<=" | ">=" | "==" | "!=" | "+" | "-" | "*" | "&&" | "||";

export interface VarDecl {
  name: string;
  type: "int" | "char";
  shared: boolean;
  initial: Value;
}

export interface SemDecl {
  name: string;
  initial: number;
}

export interface Program {
  name: string;
  // Valores que la UI setea al cargar este programa: cuántos procesos,
  // si mostrar arrows de fd, si mostrar arrows parent-child.
  defaults: {
    nprocs?: number;
    showFd?: boolean;
    showParent?: boolean;
  };
  declarations: VarDecl[];
  semaphores: SemDecl[];
  source: string;
  instrs: Instr[];
  instrLines: number[];
}
