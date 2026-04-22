import type { Instr, Program } from "../types.js";

// Programa "Ring of Processes" traducido a mano a la lista plana de instrucciones.
// Equivalente al archivo RingOfProcesses del simulador original:
//
//   pipe(fd);
//   dup2(fd[0],0);
//   dup2(fd[1],1);
//   close(fd[0]);
//   close(fd[1]);
//   for (i=1;i<nprocs;i++) {
//      pipe(fd);
//      if (childpid = fork()) {
//         dup2(fd[1],1);
//      } else {
//         dup2(fd[0],0);
//      }
//      close(fd[0]);
//      close(fd[1]);
//      if (childpid) break;
//   }
//   fprintf(stderr,"Process %d\n",getpid());

const source = `pipe(fd);
dup2(fd[0],0);
dup2(fd[1],1);
close(fd[0]);
close(fd[1]);
for (i=1;i<nprocs;i++) {
   pipe(fd);
   if (childpid = fork()) {
      dup2(fd[1],1);
   }
   else {
      dup2(fd[0],0);
   }
   close(fd[0]);
   close(fd[1]);
   if (childpid)
      break;
}
fprintf(stderr,"Process %d\\n",getpid());`;

const instrs: Instr[] = [
  /*  0 */ { op: "pipe", varName: "fd" },
  /*  1 */ { op: "dup2", from: { kind: "index", name: "fd", idx: { kind: "num", value: 0 } }, to: { kind: "num", value: 0 } },
  /*  2 */ { op: "dup2", from: { kind: "index", name: "fd", idx: { kind: "num", value: 1 } }, to: { kind: "num", value: 1 } },
  /*  3 */ { op: "close", fd: { kind: "index", name: "fd", idx: { kind: "num", value: 0 } } },
  /*  4 */ { op: "close", fd: { kind: "index", name: "fd", idx: { kind: "num", value: 1 } } },
  /*  5 */ { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "num", value: 1 } },
  /*  6 */ { op: "enterFor", loopEnd: 21 },
  /*  7 */ { op: "jumpIfFalse", test: { kind: "bin", op: "<", l: { kind: "var", name: "i" }, r: { kind: "var", name: "nprocs" } }, target: 19 },
  /*  8 */ { op: "pipe", varName: "fd" },
  /*  9 */ { op: "fork", assignTo: "childpid" },
  /* 10 */ { op: "jumpIfFalse", test: { kind: "var", name: "childpid" }, target: 13 },
  /* 11 */ { op: "dup2", from: { kind: "index", name: "fd", idx: { kind: "num", value: 1 } }, to: { kind: "num", value: 1 } },
  /* 12 */ { op: "jump", target: 14 },
  /* 13 */ { op: "dup2", from: { kind: "index", name: "fd", idx: { kind: "num", value: 0 } }, to: { kind: "num", value: 0 } },
  /* 14 */ { op: "close", fd: { kind: "index", name: "fd", idx: { kind: "num", value: 0 } } },
  /* 15 */ { op: "close", fd: { kind: "index", name: "fd", idx: { kind: "num", value: 1 } } },
  /* 16 */ { op: "jumpIfFalse", test: { kind: "var", name: "childpid" }, target: 18 },
  /* 17 */ { op: "break" },
  /* 18 */ { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "bin", op: "+", l: { kind: "var", name: "i" }, r: { kind: "num", value: 1 } } },
  /* 19 */ { op: "jump", target: 7 },
  /* 20 */ { op: "exitFor" },
  /* 21 */ { op: "fprintf", stream: "stderr", format: "Process %d\n", args: [{ kind: "call", name: "getpid", args: [] }] },
];

// Mapa muy aproximado instr → línea (basado en 1-index del source).
// Sirve para resaltar la instrucción actual en el panel.
const instrLines = [
  1, 2, 3, 4, 5,       // 0..4
  6, 6, 6,             // 5..7 (init, enterFor, cond)
  7, 8,                // 8..9 (pipe, fork)
  8, 9, 10, 11,        // 10..13 (if-test, then, jump, else)
  13, 14,              // 14..15 (close fd[0], close fd[1])
  16, 17,              // 16..17 (if-test, break)
  6, 6, 18,            // 18..20 (step, jump back, exitFor)
  19,                  // 21 (fprintf)
];

export const ringProgram: Program = {
  name: "Ring of Processes",
  defaults: { nprocs: 5, showFd: true, showParent: false },
  declarations: [],
  semaphores: [],
  source,
  instrs,
  instrLines,
};
