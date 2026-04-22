import { render, type DisplayConfig } from "./render.js";
import type {
  ChooseProcessPolicy,
  ForkPolicy,
  Program,
  SchedulingMode,
  SimState,
} from "./types.js";
import { initState, step, type RuntimeConfig } from "./vm.js";
import { allPrograms, findProgram } from "./programs/index.js";
import { compile } from "./compile.js";
import { parser } from "./grammar/parser-adapter.js";

let program: Program = allPrograms[0];

const runtimeConfig: RuntimeConfig = { nprocs: 5 };
const display: DisplayConfig = { showFd: true, showParent: false };

let state: SimState = initState(program, runtimeConfig);

const svg = document.getElementById("canvas") as unknown as SVGSVGElement;
const btnStep = document.getElementById("btn-step") as HTMLButtonElement;
const btnRun = document.getElementById("btn-run") as HTMLButtonElement;
const btnReset = document.getElementById("btn-reset") as HTMLButtonElement;
const btnCompile = document.getElementById("btn-compile") as HTMLButtonElement;
const delayInput = document.getElementById("delay") as HTMLInputElement;
const delayVal = document.getElementById("delay-val") as HTMLSpanElement;
const statusEl = document.getElementById("status") as HTMLSpanElement;
const programSelect = document.getElementById("program-select") as HTMLSelectElement;
const editor = document.getElementById("editor") as HTMLTextAreaElement;
const highlightLayer = document.getElementById("highlight-layer") as HTMLDivElement;
const errorBox = document.getElementById("error-box") as HTMLDivElement;
const activePid = document.getElementById("active-pid") as HTMLSpanElement;
const varsEl = document.getElementById("vars") as HTMLPreElement;
const logEl = document.getElementById("log") as HTMLPreElement;
const forkSelect = document.getElementById("fork-policy") as HTMLSelectElement;
const chooseSelect = document.getElementById("choose-proc") as HTMLSelectElement;
const modeSelect = document.getElementById("sched-mode") as HTMLSelectElement;
const quantumInput = document.getElementById("quantum") as HTMLInputElement;
const quantumWrap = document.getElementById("quantum-wrap") as HTMLLabelElement;
const nprocsInput = document.getElementById("nprocs") as HTMLInputElement;
const showFdCheck = document.getElementById("show-fd") as HTMLInputElement;
const showParentCheck = document.getElementById("show-parent") as HTMLInputElement;

for (const p of allPrograms) {
  const opt = document.createElement("option");
  opt.value = p.name;
  opt.textContent = p.name;
  programSelect.appendChild(opt);
}
programSelect.value = program.name;
editor.value = program.source;

function applyDefaultsFromProgram(p: Program): void {
  if (typeof p.defaults.nprocs === "number") {
    runtimeConfig.nprocs = p.defaults.nprocs;
    nprocsInput.value = String(p.defaults.nprocs);
  }
  if (typeof p.defaults.showFd === "boolean") {
    display.showFd = p.defaults.showFd;
    showFdCheck.checked = p.defaults.showFd;
  }
  if (typeof p.defaults.showParent === "boolean") {
    display.showParent = p.defaults.showParent;
    showParentCheck.checked = p.defaults.showParent;
  }
}

function reload(): void {
  const prev = state?.scheduler;
  state = initState(program, runtimeConfig);
  if (prev) state.scheduler = { ...prev };
  syncSchedulerUI();
  redraw();
}

function syncSchedulerUI(): void {
  forkSelect.value = state.scheduler.forkPolicy;
  chooseSelect.value = state.scheduler.chooseProcess;
  modeSelect.value = state.scheduler.mode;
  quantumInput.value = String(state.scheduler.quantum);
  quantumWrap.style.display = state.scheduler.mode === "RR" ? "" : "none";
}

function currentExecLine(): number {
  const active = state.runningPid !== null
    ? state.processes.find((p) => p.pid === state.runningPid)
    : undefined;
  if (!active || active.pc >= program.instrs.length) return -1;
  const line = program.instrLines[active.pc];
  return typeof line === "number" ? line : -1;
}

function renderHighlight(): void {
  const lines = editor.value.split("\n");
  const current = currentExecLine();
  const parts: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const ln = i + 1;
    const escaped = lines[i]
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const content = escaped.length === 0 ? " " : escaped;
    parts.push(`<div${ln === current ? ' class="current"' : ""}>${content}</div>`);
  }
  highlightLayer.innerHTML = parts.join("");
  if (current > 0) {
    const el = highlightLayer.children[current - 1] as HTMLElement | undefined;
    if (el) {
      const top = el.offsetTop;
      const bottom = top + el.offsetHeight;
      const viewTop = editor.scrollTop;
      const viewBottom = viewTop + editor.clientHeight;
      if (top < viewTop) editor.scrollTop = top;
      else if (bottom > viewBottom) editor.scrollTop = bottom - editor.clientHeight;
    }
  }
  highlightLayer.scrollTop = editor.scrollTop;
  highlightLayer.scrollLeft = editor.scrollLeft;
}

function redraw(): void {
  render(svg, state, display);
  renderHighlight();
  const active = state.runningPid !== null
    ? state.processes.find((p) => p.pid === state.runningPid)
    : undefined;
  if (active) {
    activePid.textContent = `${active.pid} (${active.state})`;
    varsEl.textContent =
      formatVars(active.vars) +
      `\npc=${active.pc}, loop=${JSON.stringify(active.loopStack)}\nfds=${formatFds(active.fds)}`;
  } else {
    activePid.textContent = "—";
    varsEl.textContent = "(no running)";
  }
  logEl.textContent = state.log.join("\n");
  logEl.scrollTop = logEl.scrollHeight;
  const counts = countStates(state);
  statusEl.textContent = state.done
    ? `✓ Done · steps=${state.stepCount} · ${state.processes.length} procs · ${state.pipes.size} pipes`
    : `steps=${state.stepCount} · ${counts}`;
  btnStep.disabled = state.done;
  btnRun.disabled = state.done;
}

function countStates(s: SimState): string {
  const counts: Record<string, number> = {};
  for (const p of s.processes) counts[p.state] = (counts[p.state] ?? 0) + 1;
  return Object.entries(counts).map(([k, v]) => `${k}:${v}`).join(" ");
}

function formatVars(vars: Record<string, unknown>): string {
  return Object.entries(vars)
    .filter(([k]) => !k.startsWith("__"))
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? `[${v.join(",")}]` : JSON.stringify(v)}`)
    .join("\n");
}

function formatFds(fds: Map<number, { pipeId: number; end: string }>): string {
  const sorted = [...fds.entries()].sort((a, b) => a[0] - b[0]);
  return sorted.map(([fd, f]) => `${fd}->pipe${f.pipeId}.${f.end}`).join(", ") || "(none)";
}

function showError(msg: string): void {
  errorBox.textContent = msg;
  errorBox.style.display = "";
}
function clearError(): void {
  errorBox.textContent = "";
  errorBox.style.display = "none";
}

function loadFromEditor(): void {
  clearError();
  const result = compile(editor.value, parser);
  if (!result.ok) {
    showError(`Parse error${result.line ? ` (line ${result.line})` : ""}: ${result.message}`);
    return;
  }
  // El compilado no trae defaults (vienen del hardcoded Program).  Mantenemos
  // los defaults del programa seleccionado antes de la compilación.
  const preservedDefaults = program.defaults;
  program = result.program;
  program.defaults = preservedDefaults;
  reload();
}

btnStep.addEventListener("click", () => {
  try { step(state, program); } catch (e) { state.log.push(`ERROR: ${(e as Error).message}`); }
  redraw();
});

let runHandle: number | null = null;
btnRun.addEventListener("click", () => {
  if (runHandle !== null) return;
  const tick = () => {
    try { step(state, program); } catch (e) { state.log.push(`ERROR: ${(e as Error).message}`); state.done = true; }
    redraw();
    if (!state.done) {
      runHandle = window.setTimeout(tick, Number(delayInput.value));
    } else {
      runHandle = null;
    }
  };
  tick();
});

btnReset.addEventListener("click", () => {
  if (runHandle !== null) { window.clearTimeout(runHandle); runHandle = null; }
  reload();
});

btnCompile.addEventListener("click", () => {
  if (runHandle !== null) { window.clearTimeout(runHandle); runHandle = null; }
  loadFromEditor();
});

delayInput.addEventListener("input", () => { delayVal.textContent = delayInput.value; });

programSelect.addEventListener("change", () => {
  if (runHandle !== null) { window.clearTimeout(runHandle); runHandle = null; }
  const sample = findProgram(programSelect.value);
  applyDefaultsFromProgram(sample);
  program = sample;           // usar el program hardcodeado momentáneamente
  editor.value = sample.source;
  loadFromEditor();           // recompila y pisa `program` con la versión compilada
});

nprocsInput.addEventListener("input", () => {
  const n = Number(nprocsInput.value);
  if (n > 0) { runtimeConfig.nprocs = n; reload(); }
});
showFdCheck.addEventListener("change", () => {
  display.showFd = showFdCheck.checked;
  redraw();
});
showParentCheck.addEventListener("change", () => {
  display.showParent = showParentCheck.checked;
  redraw();
});

forkSelect.addEventListener("change", () => { state.scheduler.forkPolicy = forkSelect.value as ForkPolicy; });
chooseSelect.addEventListener("change", () => { state.scheduler.chooseProcess = chooseSelect.value as ChooseProcessPolicy; });
modeSelect.addEventListener("change", () => {
  state.scheduler.mode = modeSelect.value as SchedulingMode;
  quantumWrap.style.display = state.scheduler.mode === "RR" ? "" : "none";
});
quantumInput.addEventListener("input", () => { state.scheduler.quantum = Number(quantumInput.value) || 1; });

window.addEventListener("resize", () => redraw());
editor.addEventListener("input", () => renderHighlight());
editor.addEventListener("scroll", () => {
  highlightLayer.scrollTop = editor.scrollTop;
  highlightLayer.scrollLeft = editor.scrollLeft;
});

// Arranque.
clearError();
applyDefaultsFromProgram(program);
loadFromEditor();
