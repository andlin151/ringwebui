// Wrapper tipado para el parser generado por Jison.
// El parser.js es CommonJS (auto-generado) — esbuild lo bundlea sin drama.
// @ts-expect-error parser.js no tiene types; lo tratamos como opaco y re-exportamos.
import parserModule from "./parser.js";

type ParserLike = { parse(source: string): unknown };

export const parser: ParserLike =
  (parserModule as { parser?: ParserLike }).parser ?? (parserModule as ParserLike);
