import type { Instr, Program } from "../types.js";

// Tree of Processes (archivo original TreeOfProcesses):
//
//   for(i=1;i<nprocs;i++) {
//      childpid = fork();   // sin break — ambos continúan, se duplican cada iteración
//   }
//   fprintf(stderr,"Process %d with parent %d\n",getpid(),getppid());

const source = `for(i=1;i<nprocs;i++) {
   childpid = fork();
}
fprintf(stderr,"Process %d with parent %d\\n",getpid(),getppid());`;

const instrs: Instr[] = [
  /*  0 */ { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "num", value: 1 } },
  /*  1 */ { op: "enterFor", loopEnd: 7 },
  /*  2 */ { op: "jumpIfFalse", test: { kind: "bin", op: "<", l: { kind: "var", name: "i" }, r: { kind: "var", name: "nprocs" } }, target: 6 },
  /*  3 */ { op: "fork", assignTo: "childpid" },
  /*  4 */ { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "bin", op: "+", l: { kind: "var", name: "i" }, r: { kind: "num", value: 1 } } },
  /*  5 */ { op: "jump", target: 2 },
  /*  6 */ { op: "exitFor" },
  /*  7 */ {
    op: "fprintf",
    stream: "stderr",
    format: "Process %d with parent %d\n",
    args: [
      { kind: "call", name: "getpid", args: [] },
      { kind: "call", name: "getppid", args: [] },
    ],
  },
];

const instrLines = [1, 1, 1, 2, 1, 1, 1, 4];

export const treeProgram: Program = {
  name: "Tree of Processes",
  defaults: { nprocs: 5, showFd: false, showParent: true },
  declarations: [],
  semaphores: [],
  source,
  instrs,
  instrLines,
};
