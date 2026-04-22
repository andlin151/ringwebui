// Pipeline: source → AST (Jison) → Codegen walker → Program
//
// Las líneas `#...` son legadas — el lexer las trata como comentarios y se
// ignoran. Todos los parámetros del emulador (nprocs, scheduling, display)
// se setean desde la UI, no desde el source. Las declaraciones de variables
// y semáforos se escriben en sintaxis C inline:
//
//     int myvar;
//     int myvar = 5;
//     shared int contador = 0;
//     semaphore mutex = 1;

import type {
  Expr,
  Instr,
  LValue,
  Program,
  SemDecl,
  VarDecl,
  Value,
} from "./types.js";

export interface JisonParser {
  parse(src: string): unknown;
}

type AstNode =
  | { type: "Program"; body: AstNode[] }
  | { type: "Block"; body: AstNode[]; loc?: number }
  | { type: "Empty"; loc?: number }
  | { type: "ExprStmt"; expr: AstNode; loc?: number }
  | { type: "If"; test: AstNode; then: AstNode; else: AstNode | null; loc?: number }
  | { type: "For"; init: AstNode | null; test: AstNode | null; step: AstNode | null; body: AstNode; loc?: number }
  | { type: "While"; test: AstNode; body: AstNode; loc?: number }
  | { type: "Break"; loc?: number }
  | { type: "Decl"; declKind: "int" | "char" | "semaphore"; name: string; shared: boolean; initial: AstNode | null; loc?: number }
  | { type: "Assign"; target: AstNode; value: AstNode }
  | { type: "Var"; name: string }
  | { type: "Index"; name: string; idx: AstNode }
  | { type: "Num"; value: number }
  | { type: "Str"; value: string }
  | { type: "Bin"; op: string; l: AstNode; r: AstNode }
  | { type: "Unary"; op: string; e: AstNode }
  | { type: "Call"; name: string; args: AstNode[] }
  | { type: "Incr"; name: string }
  | { type: "Decr"; name: string };

// ---------- Codegen AST → Instr[] ----------

class Codegen {
  instrs: Instr[] = [];
  instrLines: number[] = [];
  declarations: VarDecl[] = [];
  semaphores: SemDecl[] = [];

  emit(instr: Instr, line: number): number {
    this.instrs.push(instr);
    this.instrLines.push(line);
    return this.instrs.length - 1;
  }

  patch(idx: number, instr: Instr): void {
    this.instrs[idx] = instr;
  }

  emitStmts(stmts: AstNode[]): void {
    for (const s of stmts) this.emitStmt(s);
  }

  emitStmt(s: AstNode): void {
    const line = (s as { loc?: number }).loc ?? 0;
    switch (s.type) {
      case "Empty": return;
      case "Block": this.emitStmts(s.body); return;
      case "Break": this.emit({ op: "break" }, line); return;
      case "ExprStmt": this.emitExprStmt(s.expr, line); return;
      case "If": this.emitIf(s, line); return;
      case "For": this.emitFor(s, line); return;
      case "While": this.emitWhile(s, line); return;
      case "Decl": this.emitDecl(s, line); return;
      default:
        throw new Error(`Codegen: tipo de stmt no soportado: ${(s as AstNode).type}`);
    }
  }

  emitDecl(d: Extract<AstNode, { type: "Decl" }>, line: number): void {
    if (d.declKind === "semaphore") {
      const init = d.initial;
      if (!init || init.type !== "Num")
        throw new Error(`semaphore ${d.name}: valor inicial debe ser un número literal (línea ${line})`);
      this.semaphores.push({ name: d.name, initial: init.value });
      return;
    }
    // int / char
    let initialVal: Value = d.declKind === "int" ? 0 : "";
    let needsRuntimeInit = false;
    if (d.initial) {
      if (d.initial.type === "Num") initialVal = d.initial.value;
      else if (d.initial.type === "Str") initialVal = d.initial.value;
      else needsRuntimeInit = true;
    }
    this.declarations.push({
      name: d.name,
      type: d.declKind,
      shared: d.shared,
      initial: initialVal,
    });
    if (needsRuntimeInit && d.initial) {
      if (d.shared)
        throw new Error(`shared ${d.name}: valor inicial debe ser literal (línea ${line})`);
      this.emit(
        { op: "assign", target: { kind: "var", name: d.name }, value: toVmExpr(d.initial) },
        line,
      );
    }
  }

  emitExprStmt(e: AstNode, line: number): void {
    if (e.type === "Call") {
      this.emitCall(e.name, e.args, line, undefined);
      return;
    }
    if (e.type === "Incr") { this.emit({ op: "incr", name: e.name }, line); return; }
    if (e.type === "Decr") { this.emit({ op: "decr", name: e.name }, line); return; }
    if (e.type === "Assign") { this.emitAssign(e, line); return; }
  }

  emitAssign(e: Extract<AstNode, { type: "Assign" }>, line: number): void {
    if (e.value.type === "Call" && e.value.name === "fork" && e.target.type === "Var") {
      this.emit({ op: "fork", assignTo: e.target.name }, line);
      return;
    }
    if (e.value.type === "Call" && e.value.name === "random" && e.value.args.length === 2 && e.target.type === "Var") {
      this.emit({
        op: "random",
        name: e.target.name,
        low: toVmExpr(e.value.args[0]),
        high: toVmExpr(e.value.args[1]),
      }, line);
      return;
    }
    this.emit({
      op: "assign",
      target: toVmLValue(e.target),
      value: toVmExpr(e.value),
    }, line);
  }

  emitCall(name: string, args: AstNode[], line: number, assignTo: string | undefined): void {
    switch (name) {
      case "fork":
        this.emit({ op: "fork", assignTo }, line);
        return;
      case "pipe": {
        if (args[0]?.type !== "Var") throw new Error(`pipe() espera un nombre de variable`);
        this.emit({ op: "pipe", varName: args[0].name }, line);
        return;
      }
      case "dup2":
        this.emit({ op: "dup2", from: toVmExpr(args[0]), to: toVmExpr(args[1]) }, line);
        return;
      case "close":
        this.emit({ op: "close", fd: toVmExpr(args[0]) }, line);
        return;
      case "read": {
        const target = args[1];
        if (target.type === "Bin" && target.op === "+" && isStrlenOf(target.r, target.l)) {
          if (target.l.type !== "Var") throw new Error(`read: esperaba Var en el target`);
          this.emit({ op: "readAppend", fd: toVmExpr(args[0]), intoVar: target.l.name }, line);
          return;
        }
        if (target.type !== "Var") throw new Error(`read: esperaba Var o buf+strlen(buf)`);
        this.emit({ op: "read", fd: toVmExpr(args[0]), intoVar: target.name }, line);
        return;
      }
      case "write": {
        const target = args[1];
        if (target.type !== "Var") throw new Error(`write: esperaba Var como segundo argumento`);
        this.emit({ op: "write", fd: toVmExpr(args[0]), fromVar: target.name }, line);
        return;
      }
      case "wait": {
        const a = args[0];
        if (a?.type === "Var" && a.name === "null") { this.emit({ op: "wait" }, line); return; }
        if (a?.type === "Var") { this.emit({ op: "semWait", sem: a.name }, line); return; }
        throw new Error(`wait(): argumento inesperado`);
      }
      case "signal":
        if (args[0]?.type !== "Var") throw new Error(`signal(): esperaba nombre de semáforo`);
        this.emit({ op: "semSignal", sem: args[0].name }, line);
        return;
      case "fprintf": {
        const stream = args[0]?.type === "Var" && args[0].name === "stdout" ? "stdout" : "stderr";
        const fmt = args[1];
        if (fmt?.type !== "Str") throw new Error(`fprintf(): formato debe ser string literal`);
        this.emit({
          op: "fprintf",
          stream,
          format: fmt.value,
          args: args.slice(2).map(toVmExpr),
        }, line);
        return;
      }
      case "sprintf": {
        const target = args[0];
        const fmt = args[1];
        if (fmt?.type !== "Str") throw new Error(`sprintf(): formato debe ser string literal`);
        if (target.type === "Bin" && target.op === "+" && isStrlenOf(target.r, target.l)) {
          if (target.l.type !== "Var") throw new Error(`sprintf: esperaba Var`);
          this.emit({
            op: "sprintfAppend",
            intoVar: target.l.name,
            format: fmt.value,
            args: args.slice(2).map(toVmExpr),
          }, line);
          return;
        }
        if (target.type !== "Var") throw new Error(`sprintf: esperaba Var o buf+strlen(buf)`);
        this.emit({
          op: "sprintf",
          intoVar: target.name,
          format: fmt.value,
          args: args.slice(2).map(toVmExpr),
        }, line);
        return;
      }
      case "print": {
        const a = args[0];
        if (a?.type !== "Var") throw new Error(`print: esperaba Var`);
        this.emit({ op: "printBuf", varName: a.name }, line);
        return;
      }
    }
  }

  emitIf(s: Extract<AstNode, { type: "If" }>, line: number): void {
    let testExpr: Expr;
    if (s.test.type === "Assign") {
      this.emitAssign(s.test, line);
      if (s.test.target.type !== "Var") throw new Error(`if(...): target de asignación debe ser Var`);
      testExpr = { kind: "var", name: s.test.target.name };
    } else {
      testExpr = toVmExpr(s.test);
    }
    const jmpFalse = this.emit({ op: "jumpIfFalse", test: testExpr, target: -1 }, line);
    this.emitStmt(s.then);
    if (s.else) {
      const jmpEnd = this.emit({ op: "jump", target: -1 }, line);
      this.patch(jmpFalse, { op: "jumpIfFalse", test: testExpr, target: this.instrs.length });
      this.emitStmt(s.else);
      this.patch(jmpEnd, { op: "jump", target: this.instrs.length });
    } else {
      this.patch(jmpFalse, { op: "jumpIfFalse", test: testExpr, target: this.instrs.length });
    }
  }

  emitFor(s: Extract<AstNode, { type: "For" }>, line: number): void {
    if (s.init) this.emitExprStmt(s.init, line);
    const enterIdx = this.emit({ op: "enterFor", loopEnd: -1 }, line);
    const testPc = this.instrs.length;
    let condJmp = -1;
    if (s.test) {
      condJmp = this.emit({ op: "jumpIfFalse", test: toVmExpr(s.test), target: -1 }, line);
    }
    this.emitStmt(s.body);
    if (s.step) this.emitExprStmt(s.step, line);
    this.emit({ op: "jump", target: testPc }, line);
    const exitPc = this.instrs.length;
    if (condJmp >= 0) {
      this.patch(condJmp, { op: "jumpIfFalse", test: toVmExpr(s.test!), target: exitPc });
    }
    this.emit({ op: "exitFor" }, line);
    const loopEnd = this.instrs.length;
    this.patch(enterIdx, { op: "enterFor", loopEnd });
  }

  emitWhile(s: Extract<AstNode, { type: "While" }>, line: number): void {
    const enterIdx = this.emit({ op: "enterWhile", loopEnd: -1 }, line);
    const testPc = this.instrs.length;
    const condJmp = this.emit({ op: "jumpIfFalse", test: toVmExpr(s.test), target: -1 }, line);
    this.emitStmt(s.body);
    this.emit({ op: "jump", target: testPc }, line);
    const exitPc = this.instrs.length;
    this.patch(condJmp, { op: "jumpIfFalse", test: toVmExpr(s.test), target: exitPc });
    this.emit({ op: "exitWhile" }, line);
    const loopEnd = this.instrs.length;
    this.patch(enterIdx, { op: "enterWhile", loopEnd });
  }
}

function toVmExpr(n: AstNode): Expr {
  switch (n.type) {
    case "Num": return { kind: "num", value: n.value };
    case "Str": return { kind: "str", value: n.value };
    case "Var": return { kind: "var", name: n.name };
    case "Index": return { kind: "index", name: n.name, idx: toVmExpr(n.idx) };
    case "Bin": return { kind: "bin", op: n.op as never, l: toVmExpr(n.l), r: toVmExpr(n.r) };
    case "Unary": return { kind: "unary", op: n.op as "!" | "-", e: toVmExpr(n.e) };
    case "Call": return { kind: "call", name: n.name, args: n.args.map(toVmExpr) };
    default:
      throw new Error(`No puedo convertir a expresión VM: ${n.type}`);
  }
}

function toVmLValue(n: AstNode): LValue {
  if (n.type === "Var") return { kind: "var", name: n.name };
  if (n.type === "Index") return { kind: "index", name: n.name, idx: toVmExpr(n.idx) };
  throw new Error(`lvalue inválido: ${n.type}`);
}

function isStrlenOf(node: AstNode, target: AstNode): boolean {
  return (
    node.type === "Call" &&
    node.name === "strlen" &&
    node.args.length === 1 &&
    node.args[0].type === "Var" &&
    target.type === "Var" &&
    node.args[0].name === target.name
  );
}

// ---------- API pública ----------

export interface CompileResult {
  ok: true;
  program: Program;
}

export interface CompileError {
  ok: false;
  message: string;
  line?: number;
}

export function compile(source: string, parser: JisonParser): CompileResult | CompileError {
  try {
    const ast = parser.parse(source) as Extract<AstNode, { type: "Program" }>;
    if (ast.type !== "Program") throw new Error(`AST raíz inesperado: ${(ast as AstNode).type}`);
    const gen = new Codegen();
    gen.emitStmts(ast.body);
    const program: Program = {
      name: "Untitled",
      defaults: {},
      declarations: gen.declarations,
      semaphores: gen.semaphores,
      source,
      instrs: gen.instrs,
      instrLines: gen.instrLines,
    };
    return { ok: true, program };
  } catch (e) {
    const msg = (e as Error).message || String(e);
    const m = /line\s+(\d+)/i.exec(msg);
    return { ok: false, message: msg, line: m ? Number(m[1]) : undefined };
  }
}
