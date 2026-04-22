import type { Program } from "../types.js";
import { chainProgram } from "./chain.js";
import { fanProgram } from "./fan.js";
import { ringProgram } from "./ring.js";
import { treeProgram } from "./tree.js";

export const allPrograms: Program[] = [
  ringProgram,
  fanProgram,
  chainProgram,
  treeProgram,
];

export function findProgram(name: string): Program {
  const p = allPrograms.find((x) => x.name === name);
  return p ?? allPrograms[0];
}
