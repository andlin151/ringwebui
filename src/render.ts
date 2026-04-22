import type { Pipe, Process, SimState } from "./types.js";

const PROC_R = 24;
const PIPE_W = 28;
const PIPE_H = 18;

export interface DisplayConfig {
  showFd: boolean;
  showParent: boolean;
}

export function render(svg: SVGSVGElement, state: SimState, display: DisplayConfig): void {
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  ensureDefs(svg);

  const vbW = svg.viewBox.baseVal.width || 800;
  const vbH = svg.viewBox.baseVal.height || 520;
  const cx = vbW / 2;
  const cy = vbH / 2;
  const ringR = Math.min(vbW, vbH) * 0.36;

  // Posiciones: el simulador original ubica los procesos en el orden en que
  // fueron creados (= orden de PID, ya que los asignamos monotónicamente).
  // Nosotros insertábamos al child al lado del parent en el array processes[],
  // lo que alteraba el orden visual. Ordenamos por PID solo para el layout.
  const layoutProcs = [...state.processes].sort((a, b) => a.pid - b.pid);
  const n = layoutProcs.length;
  const positions = new Map<number, { x: number; y: number }>();

  if (n === 1) {
    positions.set(layoutProcs[0].pid, { x: cx, y: cy });
  } else {
    layoutProcs.forEach((p, i) => {
      // Empezamos arriba y vamos en sentido horario.
      const angle = -Math.PI / 2 + (2 * Math.PI * i) / n;
      positions.set(p.pid, {
        x: cx + ringR * Math.cos(angle),
        y: cy + ringR * Math.sin(angle),
      });
    });
  }

  // Pipes primero, debajo de los procesos.
  for (const pipe of state.pipes.values()) {
    drawPipe(svg, pipe, state, positions);
  }

  // Flechas parent→child.
  if (display.showParent) {
    for (const proc of state.processes) {
      if (proc.parentPid <= 1) continue;
      const parentPos = positions.get(proc.parentPid);
      const childPos = positions.get(proc.pid);
      if (parentPos && childPos) drawParentArrow(svg, parentPos, childPos);
    }
  }

  // Procesos y sus fd's.
  for (const proc of state.processes) {
    const pos = positions.get(proc.pid)!;
    drawProcess(svg, proc, pos, state, positions, display);
  }
}

function drawProcess(
  svg: SVGSVGElement,
  proc: Process,
  pos: { x: number; y: number },
  state: SimState,
  positions: Map<number, { x: number; y: number }>,
  display: DisplayConfig,
): void {
  const g = create("g");
  const isRunning = state.runningPid === proc.pid;
  const stateColors: Record<string, { fill: string; stroke: string }> = {
    running: { fill: "#fff", stroke: "#c33" },
    ready: { fill: "#fff", stroke: "#2a7" },
    "blocked-read": { fill: "#e0f0ff", stroke: "#26a" },
    "blocked-sem": { fill: "#e8e0ff", stroke: "#63a" },
    "waiting-child": { fill: "#fff0d0", stroke: "#c80" },
    zombie: { fill: "#e8e8e8", stroke: "#777" },
    done: { fill: "#fff", stroke: "#333" },
  };
  const colors = stateColors[proc.state] ?? { fill: "#fff", stroke: "#333" };
  const c = create("circle", {
    cx: pos.x,
    cy: pos.y,
    r: PROC_R,
    fill: colors.fill,
    stroke: colors.stroke,
    "stroke-width": isRunning ? 3 : 1.5,
  });
  g.appendChild(c);
  const t = create("text", {
    x: pos.x,
    y: pos.y + 4,
    "text-anchor": "middle",
    "font-size": 13,
    "font-family": "ui-monospace, monospace",
    fill: "#222",
  });
  t.textContent = String(proc.pid);
  g.appendChild(t);
  svg.appendChild(g);

  if (display.showFd) {
    for (const [fdNum, fd] of proc.fds) {
      const pipe = state.pipes.get(fd.pipeId);
      if (!pipe) continue;
      const pipePos = pipePosition(pipe, state, positions);
      drawFdArrow(svg, pos, pipePos, fd.end, fdNum);
    }
  }
}

function drawPipe(
  svg: SVGSVGElement,
  pipe: Pipe,
  state: SimState,
  positions: Map<number, { x: number; y: number }>,
): void {
  const pos = pipePosition(pipe, state, positions);
  const rect = create("rect", {
    x: pos.x - PIPE_W / 2,
    y: pos.y - PIPE_H / 2,
    width: PIPE_W,
    height: PIPE_H,
    fill: "#fff",
    stroke: "#333",
  });
  svg.appendChild(rect);
  const t = create("text", {
    x: pos.x,
    y: pos.y + 4,
    "text-anchor": "middle",
    "font-size": 11,
    "font-family": "ui-monospace, monospace",
  });
  t.textContent = String(pipe.id);
  svg.appendChild(t);
}

function pipePosition(
  pipe: Pipe,
  state: SimState,
  positions: Map<number, { x: number; y: number }>,
): { x: number; y: number } {
  const owners: { x: number; y: number }[] = [];
  for (const proc of state.processes) {
    for (const fd of proc.fds.values()) {
      if (fd.pipeId === pipe.id) {
        const p = positions.get(proc.pid);
        if (p) owners.push(p);
        break;
      }
    }
  }
  if (owners.length === 0) {
    return { x: 60 + pipe.id * 40, y: 40 };
  }
  const x = owners.reduce((s, p) => s + p.x, 0) / owners.length;
  const y = owners.reduce((s, p) => s + p.y, 0) / owners.length;
  return { x, y };
}

function drawFdArrow(
  svg: SVGSVGElement,
  procPos: { x: number; y: number },
  pipePos: { x: number; y: number },
  end: "read" | "write",
  fdNum: number,
): void {
  const from = end === "read" ? pipePos : procPos;
  const to = end === "read" ? procPos : pipePos;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;

  const fromAdj = end === "read"
    ? { x: from.x + ux * (PIPE_W / 2), y: from.y + uy * (PIPE_H / 2) }
    : { x: from.x + ux * PROC_R, y: from.y + uy * PROC_R };
  const toAdj = end === "read"
    ? { x: to.x - ux * PROC_R, y: to.y - uy * PROC_R }
    : { x: to.x - ux * (PIPE_W / 2), y: to.y - uy * (PIPE_H / 2) };

  svg.appendChild(create("line", {
    x1: fromAdj.x, y1: fromAdj.y, x2: toAdj.x, y2: toAdj.y,
    stroke: "#333", "stroke-width": 1.5, "marker-end": "url(#arrow)",
  }));

  const label = create("text", {
    x: end === "read" ? fromAdj.x + ux * 8 : toAdj.x - ux * 8,
    y: end === "read" ? fromAdj.y + uy * 8 + 4 : toAdj.y - uy * 8 + 4,
    "font-size": 10,
    "font-family": "ui-monospace, monospace",
    fill: "#555",
  });
  label.textContent = String(fdNum);
  svg.appendChild(label);
}

function drawParentArrow(
  svg: SVGSVGElement,
  parentPos: { x: number; y: number },
  childPos: { x: number; y: number },
): void {
  const dx = childPos.x - parentPos.x;
  const dy = childPos.y - parentPos.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const from = { x: parentPos.x + ux * PROC_R, y: parentPos.y + uy * PROC_R };
  const to = { x: childPos.x - ux * PROC_R, y: childPos.y - uy * PROC_R };
  svg.appendChild(create("line", {
    x1: from.x, y1: from.y, x2: to.x, y2: to.y,
    stroke: "#c44", "stroke-width": 1.5,
    "marker-end": "url(#arrow-red)",
  }));
}

function ensureDefs(svg: SVGSVGElement): void {
  const defs = create("defs");
  // Flecha negra (fd's).
  const mBlack = create("marker", {
    id: "arrow",
    viewBox: "0 0 10 10",
    refX: 9, refY: 5,
    markerWidth: 8, markerHeight: 8,
    orient: "auto-start-reverse",
  });
  mBlack.appendChild(create("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "#333" }));
  defs.appendChild(mBlack);
  // Flecha roja (parent→child).
  const mRed = create("marker", {
    id: "arrow-red",
    viewBox: "0 0 10 10",
    refX: 9, refY: 5,
    markerWidth: 8, markerHeight: 8,
    orient: "auto-start-reverse",
  });
  mRed.appendChild(create("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "#c44" }));
  defs.appendChild(mRed);
  svg.appendChild(defs);
}

function create(tag: string, attrs: Record<string, string | number> = {}): SVGElement {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}
