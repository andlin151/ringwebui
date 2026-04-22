import type { Instr, Program } from "../types.js";

// Chain of Processes (archivo original ChainOfProcesses):
//
//   for(i=1;i<nprocs;i++) {
//      childpid = fork();
//      if(childpid>0) break;   // el padre sale; solo el último hijo sigue
//   }
//   fprintf(stderr,"Process %d with parent %d\n",getpid(),getppid());

const source = `for(i=1;i<nprocs;i++) {
   childpid = fork();
   if(childpid>0) break;
}
fprintf(stderr,"Process %d with parent %d\\n",getpid(),getppid());`;

const instrs: Instr[] = [
  /*  0 */ { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "num", value: 1 } },
  /*  1 */ { op: "enterFor", loopEnd: 9 },
  /*  2 */ { op: "jumpIfFalse", test: { kind: "bin", op: "<", l: { kind: "var", name: "i" }, r: { kind: "var", name: "nprocs" } }, target: 8 },
  /*  3 */ { op: "fork", assignTo: "childpid" },
  /*  4 */ { op: "jumpIfFalse", test: { kind: "bin", op: ">", l: { kind: "var", name: "childpid" }, r: { kind: "num", value: 0 } }, target: 6 },
  /*  5 */ { op: "break" },
  /*  6 */ { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "bin", op: "+", l: { kind: "var", name: "i" }, r: { kind: "num", value: 1 } } },
  /*  7 */ { op: "jump", target: 2 },
  /*  8 */ { op: "exitFor" },
  /*  9 */ {
    op: "fprintf",
    stream: "stderr",
    format: "Process %d with parent %d\n",
    args: [
      { kind: "call", name: "getpid", args: [] },
      { kind: "call", name: "getppid", args: [] },
    ],
  },
];

const instrLines = [1, 1, 1, 2, 3, 3, 1, 1, 1, 5];

export const chainProgram: Program = {
  name: "Chain of Processes",
  defaults: { nprocs: 5, showFd: false, showParent: true },
  declarations: [],
  semaphores: [],
  source,
  instrs,
  instrLines,
};
