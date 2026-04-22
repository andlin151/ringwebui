"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/grammar/parser.js
  var require_parser = __commonJS({
    "src/grammar/parser.js"(exports, module) {
      "use strict";
      var parser2 = function() {
        var o = function(k, v, o2, l) {
          for (o2 = o2 || {}, l = k.length; l--; o2[k[l]] = v) ;
          return o2;
        }, $V0 = [2, 2], $V1 = [1, 13], $V2 = [1, 30], $V3 = [1, 6], $V4 = [1, 14], $V5 = [1, 15], $V6 = [1, 16], $V7 = [1, 9], $V8 = [1, 33], $V9 = [1, 10], $Va = [1, 11], $Vb = [1, 12], $Vc = [1, 18], $Vd = [1, 28], $Ve = [1, 27], $Vf = [1, 31], $Vg = [1, 32], $Vh = [5, 8, 9, 10, 13, 14, 15, 17, 18, 21, 23, 24, 25, 26, 43, 48, 53, 54], $Vi = [5, 8, 9, 10, 13, 14, 15, 17, 18, 20, 21, 23, 24, 25, 26, 43, 48, 53, 54], $Vj = [10, 19, 56, 58], $Vk = [10, 11, 19, 30, 56, 58], $Vl = [1, 47], $Vm = [10, 11, 19, 30, 32, 56, 58], $Vn = [1, 48], $Vo = [1, 49], $Vp = [10, 11, 19, 30, 32, 34, 35, 56, 58], $Vq = [1, 50], $Vr = [1, 51], $Vs = [1, 52], $Vt = [1, 53], $Vu = [10, 11, 19, 30, 32, 34, 35, 37, 38, 39, 40, 56, 58], $Vv = [1, 54], $Vw = [1, 55], $Vx = [10, 11, 19, 30, 32, 34, 35, 37, 38, 39, 40, 42, 43, 56, 58], $Vy = [1, 56], $Vz = [1, 57], $VA = [10, 11, 19, 30, 32, 34, 35, 37, 38, 39, 40, 42, 43, 45, 46, 56, 58], $VB = [2, 23], $VC = [19, 58];
        var parser3 = {
          trace: function trace() {
          },
          yy: {},
          symbols_: { "error": 2, "program": 3, "stmt_list": 4, "EOF": 5, "stmt": 6, "decl": 7, "INT": 8, "IDENT": 9, ";": 10, "=": 11, "expr": 12, "CHAR": 13, "SHARED": 14, "SEMAPHORE": 15, "block": 16, "IF": 17, "(": 18, ")": 19, "ELSE": 20, "FOR": 21, "expr_opt": 22, "WHILE": 23, "BREAK": 24, "{": 25, "}": 26, "assignment": 27, "logical_or": 28, "logical_and": 29, "OR": 30, "equality": 31, "AND": 32, "relational": 33, "EQ": 34, "NEQ": 35, "additive": 36, "<": 37, ">": 38, "LEQ": 39, "GEQ": 40, "multiplicative": 41, "+": 42, "-": 43, "unary": 44, "*": 45, "/": 46, "postfix": 47, "!": 48, "primary": 49, "INC": 50, "DEC": 51, "arg_list": 52, "NUMBER": 53, "STRING": 54, "[": 55, "]": 56, "arg_list_ne": 57, ",": 58, "$accept": 0, "$end": 1 },
          terminals_: { 2: "error", 5: "EOF", 8: "INT", 9: "IDENT", 10: ";", 11: "=", 13: "CHAR", 14: "SHARED", 15: "SEMAPHORE", 17: "IF", 18: "(", 19: ")", 20: "ELSE", 21: "FOR", 23: "WHILE", 24: "BREAK", 25: "{", 26: "}", 30: "OR", 32: "AND", 34: "EQ", 35: "NEQ", 37: "<", 38: ">", 39: "LEQ", 40: "GEQ", 42: "+", 43: "-", 45: "*", 46: "/", 48: "!", 50: "INC", 51: "DEC", 53: "NUMBER", 54: "STRING", 55: "[", 56: "]", 58: "," },
          productions_: [0, [3, 2], [4, 0], [4, 2], [4, 2], [7, 3], [7, 5], [7, 3], [7, 5], [7, 4], [7, 6], [7, 4], [7, 6], [7, 5], [6, 1], [6, 2], [6, 1], [6, 5], [6, 7], [6, 9], [6, 5], [6, 2], [16, 3], [22, 0], [22, 1], [12, 1], [27, 1], [27, 3], [28, 1], [28, 3], [29, 1], [29, 3], [31, 1], [31, 3], [31, 3], [33, 1], [33, 3], [33, 3], [33, 3], [33, 3], [36, 1], [36, 3], [36, 3], [41, 1], [41, 3], [41, 3], [44, 1], [44, 2], [44, 2], [47, 1], [47, 2], [47, 2], [47, 4], [49, 1], [49, 1], [49, 1], [49, 4], [49, 3], [52, 0], [52, 1], [57, 1], [57, 3]],
          performAction: function anonymous(yytext, yyleng, yylineno, yy, yystate, $$, _$) {
            var $0 = $$.length - 1;
            switch (yystate) {
              case 1:
                return { type: "Program", body: $$[$0 - 1] };
                break;
              case 2:
              case 58:
                this.$ = [];
                break;
              case 3:
              case 4:
                $$[$0 - 1].push($$[$0]);
                this.$ = $$[$0 - 1];
                break;
              case 5:
                this.$ = { type: "Decl", declKind: "int", name: $$[$0 - 1], shared: false, initial: null, loc: this._$.first_line };
                break;
              case 6:
                this.$ = { type: "Decl", declKind: "int", name: $$[$0 - 3], shared: false, initial: $$[$0 - 1], loc: this._$.first_line };
                break;
              case 7:
                this.$ = { type: "Decl", declKind: "char", name: $$[$0 - 1], shared: false, initial: null, loc: this._$.first_line };
                break;
              case 8:
                this.$ = { type: "Decl", declKind: "char", name: $$[$0 - 3], shared: false, initial: $$[$0 - 1], loc: this._$.first_line };
                break;
              case 9:
                this.$ = { type: "Decl", declKind: "int", name: $$[$0 - 1], shared: true, initial: null, loc: this._$.first_line };
                break;
              case 10:
                this.$ = { type: "Decl", declKind: "int", name: $$[$0 - 3], shared: true, initial: $$[$0 - 1], loc: this._$.first_line };
                break;
              case 11:
                this.$ = { type: "Decl", declKind: "char", name: $$[$0 - 1], shared: true, initial: null, loc: this._$.first_line };
                break;
              case 12:
                this.$ = { type: "Decl", declKind: "char", name: $$[$0 - 3], shared: true, initial: $$[$0 - 1], loc: this._$.first_line };
                break;
              case 13:
                this.$ = { type: "Decl", declKind: "semaphore", name: $$[$0 - 3], shared: true, initial: $$[$0 - 1], loc: this._$.first_line };
                break;
              case 14:
                this.$ = { type: "Empty", loc: this._$.first_line };
                break;
              case 15:
                this.$ = { type: "ExprStmt", expr: $$[$0 - 1], loc: this._$.first_line };
                break;
              case 16:
              case 24:
              case 25:
              case 26:
              case 28:
              case 30:
              case 32:
              case 35:
              case 40:
              case 43:
              case 46:
              case 49:
              case 59:
                this.$ = $$[$0];
                break;
              case 17:
                this.$ = { type: "If", test: $$[$0 - 2], then: $$[$0], else: null, loc: this._$.first_line };
                break;
              case 18:
                this.$ = { type: "If", test: $$[$0 - 4], then: $$[$0 - 2], else: $$[$0], loc: this._$.first_line };
                break;
              case 19:
                this.$ = { type: "For", init: $$[$0 - 6], test: $$[$0 - 4], step: $$[$0 - 2], body: $$[$0], loc: this._$.first_line };
                break;
              case 20:
                this.$ = { type: "While", test: $$[$0 - 2], body: $$[$0], loc: this._$.first_line };
                break;
              case 21:
                this.$ = { type: "Break", loc: this._$.first_line };
                break;
              case 22:
                this.$ = { type: "Block", body: $$[$0 - 1], loc: this._$.first_line };
                break;
              case 23:
                this.$ = null;
                break;
              case 27:
                if ($$[$0 - 2].type !== "Var" && $$[$0 - 2].type !== "Index")
                  throw new Error("invalid assignment target at line " + _$[$0 - 2].first_line);
                this.$ = { type: "Assign", target: $$[$0 - 2], value: $$[$0] };
                break;
              case 29:
                this.$ = { type: "Bin", op: "||", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 31:
                this.$ = { type: "Bin", op: "&&", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 33:
                this.$ = { type: "Bin", op: "==", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 34:
                this.$ = { type: "Bin", op: "!=", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 36:
                this.$ = { type: "Bin", op: "<", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 37:
                this.$ = { type: "Bin", op: ">", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 38:
                this.$ = { type: "Bin", op: "<=", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 39:
                this.$ = { type: "Bin", op: ">=", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 41:
                this.$ = { type: "Bin", op: "+", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 42:
                this.$ = { type: "Bin", op: "-", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 44:
                this.$ = { type: "Bin", op: "*", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 45:
                this.$ = { type: "Bin", op: "/", l: $$[$0 - 2], r: $$[$0] };
                break;
              case 47:
                this.$ = { type: "Unary", op: "!", e: $$[$0] };
                break;
              case 48:
                this.$ = { type: "Unary", op: "-", e: $$[$0] };
                break;
              case 50:
                this.$ = { type: "Incr", name: $$[$0 - 1] };
                break;
              case 51:
                this.$ = { type: "Decr", name: $$[$0 - 1] };
                break;
              case 52:
                this.$ = { type: "Call", name: $$[$0 - 3], args: $$[$0 - 1] };
                break;
              case 53:
                this.$ = { type: "Num", value: Number($$[$0]) };
                break;
              case 54:
                this.$ = { type: "Str", value: JSON.parse($$[$0]) };
                break;
              case 55:
                this.$ = { type: "Var", name: $$[$0] };
                break;
              case 56:
                this.$ = { type: "Index", name: $$[$0 - 3], idx: $$[$0 - 1] };
                break;
              case 57:
                this.$ = $$[$0 - 1];
                break;
              case 60:
                this.$ = [$$[$0]];
                break;
              case 61:
                $$[$0 - 2].push($$[$0]);
                this.$ = $$[$0 - 2];
                break;
            }
          },
          table: [o([5, 8, 9, 10, 13, 14, 15, 17, 18, 21, 23, 24, 25, 43, 48, 53, 54], $V0, { 3: 1, 4: 2 }), { 1: [3] }, { 5: [1, 3], 6: 4, 7: 5, 8: $V1, 9: $V2, 10: $V3, 12: 7, 13: $V4, 14: $V5, 15: $V6, 16: 8, 17: $V7, 18: $V8, 21: $V9, 23: $Va, 24: $Vb, 25: $Vc, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 1: [2, 1] }, o($Vh, [2, 3]), o($Vh, [2, 4]), o($Vi, [2, 14]), { 10: [1, 34] }, o($Vi, [2, 16]), { 18: [1, 35] }, { 18: [1, 36] }, { 18: [1, 37] }, { 10: [1, 38] }, { 9: [1, 39] }, { 9: [1, 40] }, { 8: [1, 41], 13: [1, 42] }, { 9: [1, 43] }, o($Vj, [2, 25]), o([8, 9, 10, 13, 14, 15, 17, 18, 21, 23, 24, 25, 26, 43, 48, 53, 54], $V0, { 4: 44 }), o($Vj, [2, 26], { 11: [1, 45], 30: [1, 46] }), o($Vk, [2, 28], { 32: $Vl }), o($Vm, [2, 30], { 34: $Vn, 35: $Vo }), o($Vp, [2, 32], { 37: $Vq, 38: $Vr, 39: $Vs, 40: $Vt }), o($Vu, [2, 35], { 42: $Vv, 43: $Vw }), o($Vx, [2, 40], { 45: $Vy, 46: $Vz }), o($VA, [2, 43]), o($VA, [2, 46]), { 9: $V2, 18: $V8, 43: $Vd, 44: 58, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 43: $Vd, 44: 59, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($VA, [2, 49]), o($VA, [2, 55], { 18: [1, 62], 50: [1, 60], 51: [1, 61], 55: [1, 63] }), o($VA, [2, 53]), o($VA, [2, 54]), { 9: $V2, 12: 64, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($Vi, [2, 15]), { 9: $V2, 12: 65, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 10: $VB, 12: 67, 18: $V8, 22: 66, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 12: 68, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($Vi, [2, 21]), { 10: [1, 69], 11: [1, 70] }, { 10: [1, 71], 11: [1, 72] }, { 9: [1, 73] }, { 9: [1, 74] }, { 11: [1, 75] }, { 6: 4, 7: 5, 8: $V1, 9: $V2, 10: $V3, 12: 7, 13: $V4, 14: $V5, 15: $V6, 16: 8, 17: $V7, 18: $V8, 21: $V9, 23: $Va, 24: $Vb, 25: $Vc, 26: [1, 76], 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 27: 77, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 29: 78, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 31: 79, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 33: 80, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 33: 81, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 36: 82, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 36: 83, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 36: 84, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 36: 85, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 41: 86, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 41: 87, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 43: $Vd, 44: 88, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 18: $V8, 43: $Vd, 44: 89, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($VA, [2, 47]), o($VA, [2, 48]), o($VA, [2, 50]), o($VA, [2, 51]), { 9: $V2, 12: 92, 18: $V8, 19: [2, 58], 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 52: 90, 53: $Vf, 54: $Vg, 57: 91 }, { 9: $V2, 12: 93, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 19: [1, 94] }, { 19: [1, 95] }, { 10: [1, 96] }, o([10, 19], [2, 24]), { 19: [1, 97] }, o($Vh, [2, 5]), { 9: $V2, 12: 98, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($Vh, [2, 7]), { 9: $V2, 12: 99, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 10: [1, 100], 11: [1, 101] }, { 10: [1, 102], 11: [1, 103] }, { 9: $V2, 12: 104, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($Vi, [2, 22]), o($Vj, [2, 27]), o($Vk, [2, 29], { 32: $Vl }), o($Vm, [2, 31], { 34: $Vn, 35: $Vo }), o($Vp, [2, 33], { 37: $Vq, 38: $Vr, 39: $Vs, 40: $Vt }), o($Vp, [2, 34], { 37: $Vq, 38: $Vr, 39: $Vs, 40: $Vt }), o($Vu, [2, 36], { 42: $Vv, 43: $Vw }), o($Vu, [2, 37], { 42: $Vv, 43: $Vw }), o($Vu, [2, 38], { 42: $Vv, 43: $Vw }), o($Vu, [2, 39], { 42: $Vv, 43: $Vw }), o($Vx, [2, 41], { 45: $Vy, 46: $Vz }), o($Vx, [2, 42], { 45: $Vy, 46: $Vz }), o($VA, [2, 44]), o($VA, [2, 45]), { 19: [1, 105] }, { 19: [2, 59], 58: [1, 106] }, o($VC, [2, 60]), { 56: [1, 107] }, o($VA, [2, 57]), { 6: 108, 9: $V2, 10: $V3, 12: 7, 16: 8, 17: $V7, 18: $V8, 21: $V9, 23: $Va, 24: $Vb, 25: $Vc, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 10: $VB, 12: 67, 18: $V8, 22: 109, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 6: 110, 9: $V2, 10: $V3, 12: 7, 16: 8, 17: $V7, 18: $V8, 21: $V9, 23: $Va, 24: $Vb, 25: $Vc, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 10: [1, 111] }, { 10: [1, 112] }, o($Vh, [2, 9]), { 9: $V2, 12: 113, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($Vh, [2, 11]), { 9: $V2, 12: 114, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 10: [1, 115] }, o($VA, [2, 52]), { 9: $V2, 12: 116, 18: $V8, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($VA, [2, 56]), o($Vh, [2, 17], { 20: [1, 117] }), { 10: [1, 118] }, o($Vi, [2, 20]), o($Vh, [2, 6]), o($Vh, [2, 8]), { 10: [1, 119] }, { 10: [1, 120] }, o($Vh, [2, 13]), o($VC, [2, 61]), { 6: 121, 9: $V2, 10: $V3, 12: 7, 16: 8, 17: $V7, 18: $V8, 21: $V9, 23: $Va, 24: $Vb, 25: $Vc, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, { 9: $V2, 12: 67, 18: $V8, 19: $VB, 22: 122, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($Vh, [2, 10]), o($Vh, [2, 12]), o($Vi, [2, 18]), { 19: [1, 123] }, { 6: 124, 9: $V2, 10: $V3, 12: 7, 16: 8, 17: $V7, 18: $V8, 21: $V9, 23: $Va, 24: $Vb, 25: $Vc, 27: 17, 28: 19, 29: 20, 31: 21, 33: 22, 36: 23, 41: 24, 43: $Vd, 44: 25, 47: 26, 48: $Ve, 49: 29, 53: $Vf, 54: $Vg }, o($Vi, [2, 19])],
          defaultActions: { 3: [2, 1] },
          parseError: function parseError(str, hash) {
            if (hash.recoverable) {
              this.trace(str);
            } else {
              var error = new Error(str);
              error.hash = hash;
              throw error;
            }
          },
          parse: function parse(input) {
            var self = this, stack = [0], tstack = [], vstack = [null], lstack = [], table = this.table, yytext = "", yylineno = 0, yyleng = 0, recovering = 0, TERROR = 2, EOF = 1;
            var args = lstack.slice.call(arguments, 1);
            var lexer2 = Object.create(this.lexer);
            var sharedState = { yy: {} };
            for (var k in this.yy) {
              if (Object.prototype.hasOwnProperty.call(this.yy, k)) {
                sharedState.yy[k] = this.yy[k];
              }
            }
            lexer2.setInput(input, sharedState.yy);
            sharedState.yy.lexer = lexer2;
            sharedState.yy.parser = this;
            if (typeof lexer2.yylloc == "undefined") {
              lexer2.yylloc = {};
            }
            var yyloc = lexer2.yylloc;
            lstack.push(yyloc);
            var ranges = lexer2.options && lexer2.options.ranges;
            if (typeof sharedState.yy.parseError === "function") {
              this.parseError = sharedState.yy.parseError;
            } else {
              this.parseError = Object.getPrototypeOf(this).parseError;
            }
            function popStack(n) {
              stack.length = stack.length - 2 * n;
              vstack.length = vstack.length - n;
              lstack.length = lstack.length - n;
            }
            _token_stack:
              var lex = function() {
                var token;
                token = lexer2.lex() || EOF;
                if (typeof token !== "number") {
                  token = self.symbols_[token] || token;
                }
                return token;
              };
            var symbol, preErrorSymbol, state2, action, a, r, yyval = {}, p, len, newState, expected;
            while (true) {
              state2 = stack[stack.length - 1];
              if (this.defaultActions[state2]) {
                action = this.defaultActions[state2];
              } else {
                if (symbol === null || typeof symbol == "undefined") {
                  symbol = lex();
                }
                action = table[state2] && table[state2][symbol];
              }
              if (typeof action === "undefined" || !action.length || !action[0]) {
                var errStr = "";
                expected = [];
                for (p in table[state2]) {
                  if (this.terminals_[p] && p > TERROR) {
                    expected.push("'" + this.terminals_[p] + "'");
                  }
                }
                if (lexer2.showPosition) {
                  errStr = "Parse error on line " + (yylineno + 1) + ":\n" + lexer2.showPosition() + "\nExpecting " + expected.join(", ") + ", got '" + (this.terminals_[symbol] || symbol) + "'";
                } else {
                  errStr = "Parse error on line " + (yylineno + 1) + ": Unexpected " + (symbol == EOF ? "end of input" : "'" + (this.terminals_[symbol] || symbol) + "'");
                }
                this.parseError(errStr, {
                  text: lexer2.match,
                  token: this.terminals_[symbol] || symbol,
                  line: lexer2.yylineno,
                  loc: yyloc,
                  expected
                });
              }
              if (action[0] instanceof Array && action.length > 1) {
                throw new Error("Parse Error: multiple actions possible at state: " + state2 + ", token: " + symbol);
              }
              switch (action[0]) {
                case 1:
                  stack.push(symbol);
                  vstack.push(lexer2.yytext);
                  lstack.push(lexer2.yylloc);
                  stack.push(action[1]);
                  symbol = null;
                  if (!preErrorSymbol) {
                    yyleng = lexer2.yyleng;
                    yytext = lexer2.yytext;
                    yylineno = lexer2.yylineno;
                    yyloc = lexer2.yylloc;
                    if (recovering > 0) {
                      recovering--;
                    }
                  } else {
                    symbol = preErrorSymbol;
                    preErrorSymbol = null;
                  }
                  break;
                case 2:
                  len = this.productions_[action[1]][1];
                  yyval.$ = vstack[vstack.length - len];
                  yyval._$ = {
                    first_line: lstack[lstack.length - (len || 1)].first_line,
                    last_line: lstack[lstack.length - 1].last_line,
                    first_column: lstack[lstack.length - (len || 1)].first_column,
                    last_column: lstack[lstack.length - 1].last_column
                  };
                  if (ranges) {
                    yyval._$.range = [
                      lstack[lstack.length - (len || 1)].range[0],
                      lstack[lstack.length - 1].range[1]
                    ];
                  }
                  r = this.performAction.apply(yyval, [
                    yytext,
                    yyleng,
                    yylineno,
                    sharedState.yy,
                    action[1],
                    vstack,
                    lstack
                  ].concat(args));
                  if (typeof r !== "undefined") {
                    return r;
                  }
                  if (len) {
                    stack = stack.slice(0, -1 * len * 2);
                    vstack = vstack.slice(0, -1 * len);
                    lstack = lstack.slice(0, -1 * len);
                  }
                  stack.push(this.productions_[action[1]][0]);
                  vstack.push(yyval.$);
                  lstack.push(yyval._$);
                  newState = table[stack[stack.length - 2]][stack[stack.length - 1]];
                  stack.push(newState);
                  break;
                case 3:
                  return true;
              }
            }
            return true;
          }
        };
        var lexer = /* @__PURE__ */ function() {
          var lexer2 = {
            EOF: 1,
            parseError: function parseError(str, hash) {
              if (this.yy.parser) {
                this.yy.parser.parseError(str, hash);
              } else {
                throw new Error(str);
              }
            },
            // resets the lexer, sets new input
            setInput: function(input, yy) {
              this.yy = yy || this.yy || {};
              this._input = input;
              this._more = this._backtrack = this.done = false;
              this.yylineno = this.yyleng = 0;
              this.yytext = this.matched = this.match = "";
              this.conditionStack = ["INITIAL"];
              this.yylloc = {
                first_line: 1,
                first_column: 0,
                last_line: 1,
                last_column: 0
              };
              if (this.options.ranges) {
                this.yylloc.range = [0, 0];
              }
              this.offset = 0;
              return this;
            },
            // consumes and returns one char from the input
            input: function() {
              var ch = this._input[0];
              this.yytext += ch;
              this.yyleng++;
              this.offset++;
              this.match += ch;
              this.matched += ch;
              var lines = ch.match(/(?:\r\n?|\n).*/g);
              if (lines) {
                this.yylineno++;
                this.yylloc.last_line++;
              } else {
                this.yylloc.last_column++;
              }
              if (this.options.ranges) {
                this.yylloc.range[1]++;
              }
              this._input = this._input.slice(1);
              return ch;
            },
            // unshifts one char (or a string) into the input
            unput: function(ch) {
              var len = ch.length;
              var lines = ch.split(/(?:\r\n?|\n)/g);
              this._input = ch + this._input;
              this.yytext = this.yytext.substr(0, this.yytext.length - len);
              this.offset -= len;
              var oldLines = this.match.split(/(?:\r\n?|\n)/g);
              this.match = this.match.substr(0, this.match.length - 1);
              this.matched = this.matched.substr(0, this.matched.length - 1);
              if (lines.length - 1) {
                this.yylineno -= lines.length - 1;
              }
              var r = this.yylloc.range;
              this.yylloc = {
                first_line: this.yylloc.first_line,
                last_line: this.yylineno + 1,
                first_column: this.yylloc.first_column,
                last_column: lines ? (lines.length === oldLines.length ? this.yylloc.first_column : 0) + oldLines[oldLines.length - lines.length].length - lines[0].length : this.yylloc.first_column - len
              };
              if (this.options.ranges) {
                this.yylloc.range = [r[0], r[0] + this.yyleng - len];
              }
              this.yyleng = this.yytext.length;
              return this;
            },
            // When called from action, caches matched text and appends it on next action
            more: function() {
              this._more = true;
              return this;
            },
            // When called from action, signals the lexer that this rule fails to match the input, so the next matching rule (regex) should be tested instead.
            reject: function() {
              if (this.options.backtrack_lexer) {
                this._backtrack = true;
              } else {
                return this.parseError("Lexical error on line " + (this.yylineno + 1) + ". You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).\n" + this.showPosition(), {
                  text: "",
                  token: null,
                  line: this.yylineno
                });
              }
              return this;
            },
            // retain first n characters of the match
            less: function(n) {
              this.unput(this.match.slice(n));
            },
            // displays already matched input, i.e. for error messages
            pastInput: function() {
              var past = this.matched.substr(0, this.matched.length - this.match.length);
              return (past.length > 20 ? "..." : "") + past.substr(-20).replace(/\n/g, "");
            },
            // displays upcoming input, i.e. for error messages
            upcomingInput: function() {
              var next = this.match;
              if (next.length < 20) {
                next += this._input.substr(0, 20 - next.length);
              }
              return (next.substr(0, 20) + (next.length > 20 ? "..." : "")).replace(/\n/g, "");
            },
            // displays the character position where the lexing error occurred, i.e. for error messages
            showPosition: function() {
              var pre = this.pastInput();
              var c = new Array(pre.length + 1).join("-");
              return pre + this.upcomingInput() + "\n" + c + "^";
            },
            // test the lexed token: return FALSE when not a match, otherwise return token
            test_match: function(match, indexed_rule) {
              var token, lines, backup;
              if (this.options.backtrack_lexer) {
                backup = {
                  yylineno: this.yylineno,
                  yylloc: {
                    first_line: this.yylloc.first_line,
                    last_line: this.last_line,
                    first_column: this.yylloc.first_column,
                    last_column: this.yylloc.last_column
                  },
                  yytext: this.yytext,
                  match: this.match,
                  matches: this.matches,
                  matched: this.matched,
                  yyleng: this.yyleng,
                  offset: this.offset,
                  _more: this._more,
                  _input: this._input,
                  yy: this.yy,
                  conditionStack: this.conditionStack.slice(0),
                  done: this.done
                };
                if (this.options.ranges) {
                  backup.yylloc.range = this.yylloc.range.slice(0);
                }
              }
              lines = match[0].match(/(?:\r\n?|\n).*/g);
              if (lines) {
                this.yylineno += lines.length;
              }
              this.yylloc = {
                first_line: this.yylloc.last_line,
                last_line: this.yylineno + 1,
                first_column: this.yylloc.last_column,
                last_column: lines ? lines[lines.length - 1].length - lines[lines.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + match[0].length
              };
              this.yytext += match[0];
              this.match += match[0];
              this.matches = match;
              this.yyleng = this.yytext.length;
              if (this.options.ranges) {
                this.yylloc.range = [this.offset, this.offset += this.yyleng];
              }
              this._more = false;
              this._backtrack = false;
              this._input = this._input.slice(match[0].length);
              this.matched += match[0];
              token = this.performAction.call(this, this.yy, this, indexed_rule, this.conditionStack[this.conditionStack.length - 1]);
              if (this.done && this._input) {
                this.done = false;
              }
              if (token) {
                return token;
              } else if (this._backtrack) {
                for (var k in backup) {
                  this[k] = backup[k];
                }
                return false;
              }
              return false;
            },
            // return next match in input
            next: function() {
              if (this.done) {
                return this.EOF;
              }
              if (!this._input) {
                this.done = true;
              }
              var token, match, tempMatch, index;
              if (!this._more) {
                this.yytext = "";
                this.match = "";
              }
              var rules = this._currentRules();
              for (var i = 0; i < rules.length; i++) {
                tempMatch = this._input.match(this.rules[rules[i]]);
                if (tempMatch && (!match || tempMatch[0].length > match[0].length)) {
                  match = tempMatch;
                  index = i;
                  if (this.options.backtrack_lexer) {
                    token = this.test_match(tempMatch, rules[i]);
                    if (token !== false) {
                      return token;
                    } else if (this._backtrack) {
                      match = false;
                      continue;
                    } else {
                      return false;
                    }
                  } else if (!this.options.flex) {
                    break;
                  }
                }
              }
              if (match) {
                token = this.test_match(match, rules[index]);
                if (token !== false) {
                  return token;
                }
                return false;
              }
              if (this._input === "") {
                return this.EOF;
              } else {
                return this.parseError("Lexical error on line " + (this.yylineno + 1) + ". Unrecognized text.\n" + this.showPosition(), {
                  text: "",
                  token: null,
                  line: this.yylineno
                });
              }
            },
            // return next match that has a token
            lex: function lex() {
              var r = this.next();
              if (r) {
                return r;
              } else {
                return this.lex();
              }
            },
            // activates a new lexer condition state (pushes the new lexer condition state onto the condition stack)
            begin: function begin(condition) {
              this.conditionStack.push(condition);
            },
            // pop the previously active lexer condition state off the condition stack
            popState: function popState() {
              var n = this.conditionStack.length - 1;
              if (n > 0) {
                return this.conditionStack.pop();
              } else {
                return this.conditionStack[0];
              }
            },
            // produce the lexer rule set which is active for the currently active lexer condition state
            _currentRules: function _currentRules() {
              if (this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1]) {
                return this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules;
              } else {
                return this.conditions["INITIAL"].rules;
              }
            },
            // return the currently active lexer condition state; when an index argument is provided it produces the N-th previous condition state, if available
            topState: function topState(n) {
              n = this.conditionStack.length - 1 - Math.abs(n || 0);
              if (n >= 0) {
                return this.conditionStack[n];
              } else {
                return "INITIAL";
              }
            },
            // alias for begin(condition)
            pushState: function pushState(condition) {
              this.begin(condition);
            },
            // return the number of states currently on the stack
            stateStackSize: function stateStackSize() {
              return this.conditionStack.length;
            },
            options: {},
            performAction: function anonymous(yy, yy_, $avoiding_name_collisions, YY_START) {
              var YYSTATE = YY_START;
              switch ($avoiding_name_collisions) {
                case 0:
                  break;
                case 1:
                  break;
                case 2:
                  break;
                case 3:
                  break;
                case 4:
                  return 21;
                  break;
                case 5:
                  return 23;
                  break;
                case 6:
                  return 17;
                  break;
                case 7:
                  return 20;
                  break;
                case 8:
                  return 24;
                  break;
                case 9:
                  return 8;
                  break;
                case 10:
                  return 13;
                  break;
                case 11:
                  return 14;
                  break;
                case 12:
                  return 15;
                  break;
                case 13:
                  return 53;
                  break;
                case 14:
                  return 54;
                  break;
                case 15:
                  return 9;
                  break;
                case 16:
                  return 34;
                  break;
                case 17:
                  return 35;
                  break;
                case 18:
                  return 39;
                  break;
                case 19:
                  return 40;
                  break;
                case 20:
                  return 32;
                  break;
                case 21:
                  return 30;
                  break;
                case 22:
                  return 50;
                  break;
                case 23:
                  return 51;
                  break;
                case 24:
                  return 42;
                  break;
                case 25:
                  return 43;
                  break;
                case 26:
                  return 45;
                  break;
                case 27:
                  return 46;
                  break;
                case 28:
                  return 37;
                  break;
                case 29:
                  return 38;
                  break;
                case 30:
                  return 11;
                  break;
                case 31:
                  return 48;
                  break;
                case 32:
                  return 18;
                  break;
                case 33:
                  return 19;
                  break;
                case 34:
                  return 25;
                  break;
                case 35:
                  return 26;
                  break;
                case 36:
                  return 55;
                  break;
                case 37:
                  return 56;
                  break;
                case 38:
                  return 58;
                  break;
                case 39:
                  return 10;
                  break;
                case 40:
                  return 5;
                  break;
                case 41:
                  return "INVALID";
                  break;
              }
            },
            rules: [/^(?:\s+)/, /^(?:\/\*([^*]|\*+[^*/])*\*+\/)/, /^(?:\/\/.*)/, /^(?:#.*)/, /^(?:for\b)/, /^(?:while\b)/, /^(?:if\b)/, /^(?:else\b)/, /^(?:break\b)/, /^(?:int\b)/, /^(?:char\b)/, /^(?:shared\b)/, /^(?:semaphore\b)/, /^(?:[0-9]+)/, /^(?:"([^\\\"\n]|\\.)*")/, /^(?:[a-zA-Z_][a-zA-Z0-9_]*)/, /^(?:==)/, /^(?:!=)/, /^(?:<=)/, /^(?:>=)/, /^(?:&&)/, /^(?:\|\|)/, /^(?:\+\+)/, /^(?:--)/, /^(?:\+)/, /^(?:-)/, /^(?:\*)/, /^(?:\/)/, /^(?:<)/, /^(?:>)/, /^(?:=)/, /^(?:!)/, /^(?:\()/, /^(?:\))/, /^(?:\{)/, /^(?:\})/, /^(?:\[)/, /^(?:\])/, /^(?:,)/, /^(?:;)/, /^(?:$)/, /^(?:.)/],
            conditions: { "INITIAL": { "rules": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41], "inclusive": true } }
          };
          return lexer2;
        }();
        parser3.lexer = lexer;
        function Parser() {
          this.yy = {};
        }
        Parser.prototype = parser3;
        parser3.Parser = Parser;
        return new Parser();
      }();
      if (typeof __require !== "undefined" && typeof exports !== "undefined") {
        exports.parser = parser2;
        exports.Parser = parser2.Parser;
        exports.parse = function() {
          return parser2.parse.apply(parser2, arguments);
        };
        exports.main = function commonjsMain(args) {
          if (!args[1]) {
            console.log("Usage: " + args[0] + " FILE");
            process.exit(1);
          }
          var source5 = __require("fs").readFileSync(__require("path").normalize(args[1]), "utf8");
          return exports.parser.parse(source5);
        };
        if (typeof module !== "undefined" && __require.main === module) {
          exports.main(process.argv.slice(1));
        }
      }
    }
  });

  // src/render.ts
  var PROC_R = 24;
  var PIPE_W = 28;
  var PIPE_H = 18;
  function render(svg2, state2, display2) {
    while (svg2.firstChild) svg2.removeChild(svg2.firstChild);
    ensureDefs(svg2);
    const vbW = svg2.viewBox.baseVal.width || 800;
    const vbH = svg2.viewBox.baseVal.height || 520;
    const cx = vbW / 2;
    const cy = vbH / 2;
    const ringR = Math.min(vbW, vbH) * 0.36;
    const layoutProcs = [...state2.processes].sort((a, b) => a.pid - b.pid);
    const n = layoutProcs.length;
    const positions = /* @__PURE__ */ new Map();
    if (n === 1) {
      positions.set(layoutProcs[0].pid, { x: cx, y: cy });
    } else {
      layoutProcs.forEach((p, i) => {
        const angle = -Math.PI / 2 + 2 * Math.PI * i / n;
        positions.set(p.pid, {
          x: cx + ringR * Math.cos(angle),
          y: cy + ringR * Math.sin(angle)
        });
      });
    }
    for (const pipe of state2.pipes.values()) {
      drawPipe(svg2, pipe, state2, positions);
    }
    if (display2.showParent) {
      for (const proc of state2.processes) {
        if (proc.parentPid <= 1) continue;
        const parentPos = positions.get(proc.parentPid);
        const childPos = positions.get(proc.pid);
        if (parentPos && childPos) drawParentArrow(svg2, parentPos, childPos);
      }
    }
    for (const proc of state2.processes) {
      const pos = positions.get(proc.pid);
      drawProcess(svg2, proc, pos, state2, positions, display2);
    }
  }
  function drawProcess(svg2, proc, pos, state2, positions, display2) {
    const g = create("g");
    const isRunning = state2.runningPid === proc.pid;
    const stateColors = {
      running: { fill: "#fff", stroke: "#c33" },
      ready: { fill: "#fff", stroke: "#2a7" },
      "blocked-read": { fill: "#e0f0ff", stroke: "#26a" },
      "blocked-sem": { fill: "#e8e0ff", stroke: "#63a" },
      "waiting-child": { fill: "#fff0d0", stroke: "#c80" },
      zombie: { fill: "#e8e8e8", stroke: "#777" },
      done: { fill: "#fff", stroke: "#333" }
    };
    const colors = stateColors[proc.state] ?? { fill: "#fff", stroke: "#333" };
    const c = create("circle", {
      cx: pos.x,
      cy: pos.y,
      r: PROC_R,
      fill: colors.fill,
      stroke: colors.stroke,
      "stroke-width": isRunning ? 3 : 1.5
    });
    g.appendChild(c);
    const t = create("text", {
      x: pos.x,
      y: pos.y + 4,
      "text-anchor": "middle",
      "font-size": 13,
      "font-family": "ui-monospace, monospace",
      fill: "#222"
    });
    t.textContent = String(proc.pid);
    g.appendChild(t);
    svg2.appendChild(g);
    if (display2.showFd) {
      for (const [fdNum, fd] of proc.fds) {
        const pipe = state2.pipes.get(fd.pipeId);
        if (!pipe) continue;
        const pipePos = pipePosition(pipe, state2, positions);
        drawFdArrow(svg2, pos, pipePos, fd.end, fdNum);
      }
    }
  }
  function drawPipe(svg2, pipe, state2, positions) {
    const pos = pipePosition(pipe, state2, positions);
    const rect = create("rect", {
      x: pos.x - PIPE_W / 2,
      y: pos.y - PIPE_H / 2,
      width: PIPE_W,
      height: PIPE_H,
      fill: "#fff",
      stroke: "#333"
    });
    svg2.appendChild(rect);
    const t = create("text", {
      x: pos.x,
      y: pos.y + 4,
      "text-anchor": "middle",
      "font-size": 11,
      "font-family": "ui-monospace, monospace"
    });
    t.textContent = String(pipe.id);
    svg2.appendChild(t);
  }
  function pipePosition(pipe, state2, positions) {
    const owners = [];
    for (const proc of state2.processes) {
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
  function drawFdArrow(svg2, procPos, pipePos, end, fdNum) {
    const from = end === "read" ? pipePos : procPos;
    const to = end === "read" ? procPos : pipePos;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const fromAdj = end === "read" ? { x: from.x + ux * (PIPE_W / 2), y: from.y + uy * (PIPE_H / 2) } : { x: from.x + ux * PROC_R, y: from.y + uy * PROC_R };
    const toAdj = end === "read" ? { x: to.x - ux * PROC_R, y: to.y - uy * PROC_R } : { x: to.x - ux * (PIPE_W / 2), y: to.y - uy * (PIPE_H / 2) };
    svg2.appendChild(create("line", {
      x1: fromAdj.x,
      y1: fromAdj.y,
      x2: toAdj.x,
      y2: toAdj.y,
      stroke: "#333",
      "stroke-width": 1.5,
      "marker-end": "url(#arrow)"
    }));
    const label = create("text", {
      x: end === "read" ? fromAdj.x + ux * 8 : toAdj.x - ux * 8,
      y: end === "read" ? fromAdj.y + uy * 8 + 4 : toAdj.y - uy * 8 + 4,
      "font-size": 10,
      "font-family": "ui-monospace, monospace",
      fill: "#555"
    });
    label.textContent = String(fdNum);
    svg2.appendChild(label);
  }
  function drawParentArrow(svg2, parentPos, childPos) {
    const dx = childPos.x - parentPos.x;
    const dy = childPos.y - parentPos.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const from = { x: parentPos.x + ux * PROC_R, y: parentPos.y + uy * PROC_R };
    const to = { x: childPos.x - ux * PROC_R, y: childPos.y - uy * PROC_R };
    svg2.appendChild(create("line", {
      x1: from.x,
      y1: from.y,
      x2: to.x,
      y2: to.y,
      stroke: "#c44",
      "stroke-width": 1.5,
      "marker-end": "url(#arrow-red)"
    }));
  }
  function ensureDefs(svg2) {
    const defs = create("defs");
    const mBlack = create("marker", {
      id: "arrow",
      viewBox: "0 0 10 10",
      refX: 9,
      refY: 5,
      markerWidth: 8,
      markerHeight: 8,
      orient: "auto-start-reverse"
    });
    mBlack.appendChild(create("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "#333" }));
    defs.appendChild(mBlack);
    const mRed = create("marker", {
      id: "arrow-red",
      viewBox: "0 0 10 10",
      refX: 9,
      refY: 5,
      markerWidth: 8,
      markerHeight: 8,
      orient: "auto-start-reverse"
    });
    mRed.appendChild(create("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "#c44" }));
    defs.appendChild(mRed);
    svg2.appendChild(defs);
  }
  function create(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  // src/types.ts
  var defaultSchedulerConfig = {
    forkPolicy: "parent",
    chooseProcess: "FCFS",
    mode: "nopreempt",
    quantum: 1,
    preemptProbability: 0
  };

  // src/vm.ts
  var FIRST_PID = 100;
  function initState(program2, config) {
    const nprocs = config?.nprocs ?? program2.defaults.nprocs ?? 5;
    const rootVars = {
      nprocs,
      i: 0,
      childpid: 0,
      fd: [-1, -1],
      fd1: [-1, -1],
      buf: ""
    };
    const sharedVars = {};
    for (const d of program2.declarations ?? []) {
      if (d.shared) sharedVars[d.name] = d.initial;
      else rootVars[d.name] = d.initial;
    }
    const root = makeProc(FIRST_PID, 1, 0, rootVars);
    root.state = "running";
    root.fds.set(0, { pipeId: -1, end: "read" });
    root.fds.set(1, { pipeId: -1, end: "write" });
    root.fds.set(2, { pipeId: -1, end: "write" });
    const semaphores = /* @__PURE__ */ new Map();
    for (const s of program2.semaphores ?? []) {
      semaphores.set(s.name, { name: s.name, value: s.initial, waiters: [] });
    }
    return {
      processes: [root],
      pipes: /* @__PURE__ */ new Map(),
      semaphores,
      nextPid: FIRST_PID + 1,
      nextPipeId: 0,
      readyCounter: 0,
      runningPid: root.pid,
      scheduler: { ...defaultSchedulerConfig },
      log: [],
      stepCount: 0,
      done: false,
      sharedVars
    };
  }
  function makeProc(pid, parentPid, pc, vars) {
    return {
      pid,
      parentPid,
      pc,
      state: "ready",
      readyEnteredAt: 0,
      fds: /* @__PURE__ */ new Map(),
      vars,
      loopStack: [],
      history: [],
      quantumUsed: 0
    };
  }
  function step(state2, program2) {
    if (state2.done) return;
    if (state2.runningPid === null) {
      const picked = pickNextToRun(state2);
      if (picked === null) {
        state2.done = isAllFinished(state2);
        return;
      }
      picked.state = "running";
      picked.quantumUsed = 0;
      state2.runningPid = picked.pid;
    }
    const proc = byPid(state2, state2.runningPid);
    if (!proc) {
      state2.runningPid = null;
      return;
    }
    if (proc.pc >= program2.instrs.length) {
      terminateProcess(state2, proc);
      state2.stepCount++;
      return;
    }
    const instr = program2.instrs[proc.pc];
    proc.history.push(describeInstr(instr, proc, program2));
    executeInstr(state2, proc, instr, program2);
    proc.quantumUsed++;
    state2.stepCount++;
    if (proc.state === "zombie" || proc.state === "done" || proc.state === "blocked-read" || proc.state === "waiting-child" || proc.state === "blocked-sem") {
      if (state2.runningPid === proc.pid) state2.runningPid = null;
    } else if (proc.pc >= program2.instrs.length) {
      terminateProcess(state2, proc);
    } else {
      const s = state2.scheduler;
      if (s.mode === "RR" && proc.quantumUsed >= s.quantum) {
        proc.state = "ready";
        proc.readyEnteredAt = ++state2.readyCounter;
        proc.quantumUsed = 0;
        state2.runningPid = null;
      } else if (s.mode === "Random" && Math.random() < s.preemptProbability) {
        proc.state = "ready";
        proc.readyEnteredAt = ++state2.readyCounter;
        state2.runningPid = null;
      }
    }
    if (isAllFinished(state2)) state2.done = true;
  }
  function terminateProcess(state2, proc) {
    const parent = byPid(state2, proc.parentPid);
    if (parent && parent.state !== "done") {
      proc.state = "zombie";
      if (parent.state === "waiting-child") {
        reap(state2, parent, proc);
      }
    } else {
      proc.state = "done";
    }
    if (state2.runningPid === proc.pid) state2.runningPid = null;
    releaseFdRefs(state2, proc);
  }
  function releaseFdRefs(state2, proc) {
    for (const f of proc.fds.values()) {
      bumpRef(state2, f.pipeId, f.end, -1);
      const pipe = state2.pipes.get(f.pipeId);
      if (pipe && f.end === "write" && pipe.writers === 0) {
        wakeReadersEof(state2, f.pipeId);
      }
    }
  }
  function wakeReadersEof(state2, pipeId) {
    for (const p of state2.processes) {
      if (p.state === "blocked-read" && p.blockedOnPipeId === pipeId) {
        const intoVar = String(p.vars.__readIntoVar ?? "buf");
        const append = Number(p.vars.__readAppend ?? 0) !== 0;
        if (!append) p.vars[intoVar] = "";
        delete p.vars.__readIntoVar;
        delete p.vars.__readAppend;
        p.state = "ready";
        p.blockedOnPipeId = void 0;
        p.readyEnteredAt = ++state2.readyCounter;
        p.pc++;
      }
    }
  }
  function reap(state2, parent, zombie) {
    zombie.state = "done";
    parent.state = "ready";
    parent.readyEnteredAt = ++state2.readyCounter;
    if (parent.pc < Infinity) parent.pc++;
  }
  function isAllFinished(state2) {
    return state2.processes.every((p) => p.state === "done");
  }
  function pickNextToRun(state2) {
    const ready = state2.processes.filter((p) => p.state === "ready");
    if (ready.length === 0) return null;
    const s = state2.scheduler;
    if (s.chooseProcess === "FCFS") {
      ready.sort((a, b) => a.readyEnteredAt - b.readyEnteredAt);
      return ready[0];
    }
    if (s.chooseProcess === "Next") {
      const cur = state2.runningPid ?? -1;
      ready.sort((a, b) => a.pid - b.pid);
      const next = ready.find((p) => p.pid > cur);
      return next ?? ready[0];
    }
    return ready[Math.floor(Math.random() * ready.length)];
  }
  function byPid(state2, pid) {
    return state2.processes.find((p) => p.pid === pid);
  }
  function executeInstr(state2, proc, instr, program2) {
    switch (instr.op) {
      case "pipe": {
        const id = state2.nextPipeId++;
        state2.pipes.set(id, { id, readers: 1, writers: 1, buffer: [], history: [] });
        const r = allocFd(proc);
        proc.fds.set(r, { pipeId: id, end: "read" });
        const w = allocFd(proc);
        proc.fds.set(w, { pipeId: id, end: "write" });
        proc.vars[instr.varName] = [r, w];
        proc.pc++;
        return;
      }
      case "dup2": {
        const from = toNum(evalExpr(instr.from, proc, state2));
        const to = toNum(evalExpr(instr.to, proc, state2));
        const src = proc.fds.get(from);
        if (!src) throw new Error(`dup2: fd ${from} no abierto en pid ${proc.pid}`);
        if (proc.fds.has(to)) closeFd(state2, proc, to);
        proc.fds.set(to, { pipeId: src.pipeId, end: src.end });
        bumpRef(state2, src.pipeId, src.end, 1);
        proc.pc++;
        return;
      }
      case "close": {
        const fd = toNum(evalExpr(instr.fd, proc, state2));
        closeFd(state2, proc, fd);
        proc.pc++;
        return;
      }
      case "fork": {
        const childPid = state2.nextPid++;
        const child = makeProc(childPid, proc.pid, proc.pc + 1, {
          ...proc.vars,
          fd: arrCopy(proc.vars.fd),
          fd1: arrCopy(proc.vars.fd1)
        });
        child.fds = cloneFds(proc.fds);
        child.loopStack = [...proc.loopStack];
        for (const f of child.fds.values()) bumpRef(state2, f.pipeId, f.end, 1);
        const parentIdx = state2.processes.indexOf(proc);
        state2.processes.splice(parentIdx + 1, 0, child);
        if (instr.assignTo) {
          proc.vars[instr.assignTo] = childPid;
          child.vars[instr.assignTo] = 0;
        }
        proc.pc++;
        applyAfterFork(state2, proc, child);
        return;
      }
      case "wait": {
        const zombie = state2.processes.find((p) => p.parentPid === proc.pid && p.state === "zombie");
        if (zombie) {
          reap(state2, proc, zombie);
          state2.runningPid = null;
        } else {
          const hasLiveChild = state2.processes.some(
            (p) => p.parentPid === proc.pid && p.state !== "done" && p.state !== "zombie"
          );
          if (hasLiveChild) {
            proc.state = "waiting-child";
          } else {
            proc.pc++;
          }
        }
        return;
      }
      case "read": {
        doRead(state2, proc, instr.fd, instr.intoVar, false);
        return;
      }
      case "readAppend": {
        doRead(state2, proc, instr.fd, instr.intoVar, true);
        return;
      }
      case "write": {
        const fdNum = toNum(evalExpr(instr.fd, proc, state2));
        const fd = proc.fds.get(fdNum);
        if (!fd || fd.end !== "write") {
          proc.pc++;
          return;
        }
        const pipe = state2.pipes.get(fd.pipeId);
        if (!pipe) {
          proc.pc++;
          return;
        }
        if (pipe.readers === 0) {
          state2.log.push(`[pid ${proc.pid}] SIGPIPE (no readers on pipe ${pipe.id})`);
          terminateProcess(state2, proc);
          return;
        }
        const data = String(proc.vars[instr.fromVar] ?? "");
        pipe.buffer.push(data);
        pipe.history.push(`pid ${proc.pid}: ${JSON.stringify(data)}`);
        wakeReaders(state2, pipe.id);
        proc.pc++;
        return;
      }
      case "fprintf": {
        const values = instr.args.map((a) => evalExpr(a, proc, state2));
        state2.log.push(`[pid ${proc.pid}] ${formatPrintf(instr.format, values)}`);
        proc.pc++;
        return;
      }
      case "sprintf": {
        const values = instr.args.map((a) => evalExpr(a, proc, state2));
        proc.vars[instr.intoVar] = formatPrintf(instr.format, values);
        proc.pc++;
        return;
      }
      case "sprintfAppend": {
        const values = instr.args.map((a) => evalExpr(a, proc, state2));
        const prev = String(proc.vars[instr.intoVar] ?? "");
        proc.vars[instr.intoVar] = prev + formatPrintf(instr.format, values);
        proc.pc++;
        return;
      }
      case "printBuf": {
        state2.log.push(`[pid ${proc.pid}] ${String(proc.vars[instr.varName] ?? "")}`);
        proc.pc++;
        return;
      }
      case "assign": {
        assignTo(proc, instr.target, evalExpr(instr.value, proc, state2), state2);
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
        const lo = toNum(evalExpr(instr.low, proc, state2));
        const hi = toNum(evalExpr(instr.high, proc, state2));
        proc.vars[instr.name] = lo + Math.floor(Math.random() * (hi - lo + 1));
        proc.pc++;
        return;
      }
      case "jump": {
        proc.pc = instr.target;
        return;
      }
      case "jumpIfFalse": {
        const v = evalExpr(instr.test, proc, state2);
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
        if (end === void 0) throw new Error(`break fuera de loop en pid ${proc.pid}`);
        proc.pc = end;
        return;
      }
      case "semWait": {
        const sem = state2.semaphores.get(instr.sem);
        if (!sem) throw new Error(`Sem\xE1foro no declarado: ${instr.sem}`);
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
        const sem = state2.semaphores.get(instr.sem);
        if (!sem) throw new Error(`Sem\xE1foro no declarado: ${instr.sem}`);
        if (sem.waiters.length > 0) {
          const waiterPid = sem.waiters.shift();
          const w = byPid(state2, waiterPid);
          if (w) {
            w.state = "ready";
            w.blockedOnSem = void 0;
            w.readyEnteredAt = ++state2.readyCounter;
            w.pc++;
          }
        } else {
          sem.value++;
        }
        proc.pc++;
        return;
      }
    }
  }
  function doRead(state2, proc, fdExpr, intoVar, append) {
    const fdNum = toNum(evalExpr(fdExpr, proc, state2));
    const fd = proc.fds.get(fdNum);
    if (!fd || fd.end !== "read") {
      proc.pc++;
      return;
    }
    const pipe = state2.pipes.get(fd.pipeId);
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
    if (pipe.writers === 0) {
      if (!append) proc.vars[intoVar] = "";
      proc.pc++;
      return;
    }
    proc.state = "blocked-read";
    proc.blockedOnPipeId = fd.pipeId;
    proc.vars.__readIntoVar = intoVar;
    proc.vars.__readAppend = append ? 1 : 0;
  }
  function wakeReaders(state2, pipeId) {
    for (const p of state2.processes) {
      if (p.state === "blocked-read" && p.blockedOnPipeId === pipeId) {
        const pipe = state2.pipes.get(pipeId);
        const intoVar = String(p.vars.__readIntoVar ?? "buf");
        const append = Number(p.vars.__readAppend ?? 0) !== 0;
        const all = pipe.buffer.join("");
        pipe.buffer = [];
        const prev = append ? String(p.vars[intoVar] ?? "") : "";
        p.vars[intoVar] = prev + all;
        delete p.vars.__readIntoVar;
        delete p.vars.__readAppend;
        p.state = "ready";
        p.blockedOnPipeId = void 0;
        p.readyEnteredAt = ++state2.readyCounter;
        p.pc++;
        break;
      }
    }
  }
  function applyAfterFork(state2, parent, child) {
    const policy = state2.scheduler.forkPolicy;
    let run;
    let other;
    if (policy === "parent") {
      run = parent;
      other = child;
    } else if (policy === "child") {
      run = child;
      other = parent;
    } else if (policy === "either") {
      if (Math.random() < 0.5) {
        run = parent;
        other = child;
      } else {
        run = child;
        other = parent;
      }
    } else {
      parent.state = "ready";
      parent.readyEnteredAt = ++state2.readyCounter;
      child.state = "ready";
      child.readyEnteredAt = ++state2.readyCounter;
      state2.runningPid = null;
      return;
    }
    run.state = "running";
    run.quantumUsed = 0;
    other.state = "ready";
    other.readyEnteredAt = ++state2.readyCounter;
    state2.runningPid = run.pid;
  }
  function allocFd(proc) {
    let n = 0;
    while (proc.fds.has(n)) n++;
    return n;
  }
  function closeFd(state2, proc, fd) {
    const f = proc.fds.get(fd);
    if (!f) return;
    proc.fds.delete(fd);
    bumpRef(state2, f.pipeId, f.end, -1);
    const pipe = state2.pipes.get(f.pipeId);
    if (pipe && f.end === "write" && pipe.writers === 0) {
      for (const p of state2.processes) {
        if (p.state === "blocked-read" && p.blockedOnPipeId === f.pipeId) {
          const intoVar = String(p.vars.__readIntoVar ?? "buf");
          const append = Number(p.vars.__readAppend ?? 0) !== 0;
          if (!append) p.vars[intoVar] = "";
          delete p.vars.__readIntoVar;
          delete p.vars.__readAppend;
          p.state = "ready";
          p.blockedOnPipeId = void 0;
          p.readyEnteredAt = ++state2.readyCounter;
          p.pc++;
        }
      }
    }
  }
  function bumpRef(state2, pipeId, end, delta) {
    const p = state2.pipes.get(pipeId);
    if (!p) return;
    if (end === "read") p.readers += delta;
    else p.writers += delta;
  }
  function cloneFds(fds) {
    const m = /* @__PURE__ */ new Map();
    for (const [k, v] of fds) m.set(k, { pipeId: v.pipeId, end: v.end });
    return m;
  }
  function arrCopy(v) {
    return Array.isArray(v) ? [...v] : v;
  }
  function evalExpr(e, proc, state2) {
    switch (e.kind) {
      case "num":
        return e.value;
      case "str":
        return e.value;
      case "var": {
        if (e.name in proc.vars) return proc.vars[e.name];
        if (e.name in state2.sharedVars) return state2.sharedVars[e.name];
        return 0;
      }
      case "index": {
        const arr = proc.vars[e.name] ?? state2.sharedVars[e.name];
        const idx = toNum(evalExpr(e.idx, proc, state2));
        if (!Array.isArray(arr)) throw new Error(`${e.name} no es array`);
        return arr[idx];
      }
      case "bin": {
        if (e.op === "&&") return truthy(evalExpr(e.l, proc, state2)) && truthy(evalExpr(e.r, proc, state2)) ? 1 : 0;
        if (e.op === "||") return truthy(evalExpr(e.l, proc, state2)) || truthy(evalExpr(e.r, proc, state2)) ? 1 : 0;
        const a = toNum(evalExpr(e.l, proc, state2));
        const b = toNum(evalExpr(e.r, proc, state2));
        switch (e.op) {
          case "<":
            return a < b ? 1 : 0;
          case ">":
            return a > b ? 1 : 0;
          case "<=":
            return a <= b ? 1 : 0;
          case ">=":
            return a >= b ? 1 : 0;
          case "==":
            return a === b ? 1 : 0;
          case "!=":
            return a !== b ? 1 : 0;
          case "+":
            return a + b;
          case "-":
            return a - b;
          case "*":
            return a * b;
        }
        return 0;
      }
      case "unary": {
        const v = evalExpr(e.e, proc, state2);
        if (e.op === "!") return truthy(v) ? 0 : 1;
        return -toNum(v);
      }
      case "call": {
        if (e.name === "getpid") return proc.pid;
        if (e.name === "getppid") return proc.parentPid;
        if (e.name === "strlen") {
          const v = evalExpr(e.args[0], proc, state2);
          return typeof v === "string" ? v.length : 0;
        }
        throw new Error(`Funci\xF3n desconocida: ${e.name}`);
      }
    }
  }
  function assignTo(proc, target, value, state2) {
    if (target.kind === "var") {
      if (target.name in state2.sharedVars) state2.sharedVars[target.name] = value;
      else proc.vars[target.name] = value;
    } else {
      const arr = proc.vars[target.name] ?? state2.sharedVars[target.name];
      const idx = toNum(evalExpr(target.idx, proc, state2));
      if (!Array.isArray(arr)) throw new Error(`${target.name} no es array`);
      arr[idx] = toNum(value);
    }
  }
  function toNum(v) {
    if (typeof v === "number") return v;
    if (typeof v === "string") {
      const n = Number(v);
      return isNaN(n) ? 0 : n;
    }
    if (Array.isArray(v)) return 0;
    return 0;
  }
  function truthy(v) {
    if (typeof v === "number") return v !== 0;
    if (typeof v === "string") return v.length > 0;
    if (Array.isArray(v)) return true;
    return false;
  }
  function formatPrintf(fmt, args) {
    let i = 0;
    return fmt.replace(/%[ds]/g, (m) => {
      const v = args[i++];
      if (m === "%d") return String(toNum(v));
      return String(v ?? "");
    });
  }
  function describeInstr(instr, proc, program2) {
    const line = program2.instrLines[proc.pc];
    const lineText = program2.source.split("\n")[line - 1] ?? "";
    return `pc=${proc.pc} (line ${line}): ${lineText.trim()} [${instr.op}]`;
  }

  // src/programs/chain.ts
  var source = `for(i=1;i<nprocs;i++) {
   childpid = fork();
   if(childpid>0) break;
}
fprintf(stderr,"Process %d with parent %d\\n",getpid(),getppid());`;
  var instrs = [
    /*  0 */
    { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "num", value: 1 } },
    /*  1 */
    { op: "enterFor", loopEnd: 9 },
    /*  2 */
    { op: "jumpIfFalse", test: { kind: "bin", op: "<", l: { kind: "var", name: "i" }, r: { kind: "var", name: "nprocs" } }, target: 8 },
    /*  3 */
    { op: "fork", assignTo: "childpid" },
    /*  4 */
    { op: "jumpIfFalse", test: { kind: "bin", op: ">", l: { kind: "var", name: "childpid" }, r: { kind: "num", value: 0 } }, target: 6 },
    /*  5 */
    { op: "break" },
    /*  6 */
    { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "bin", op: "+", l: { kind: "var", name: "i" }, r: { kind: "num", value: 1 } } },
    /*  7 */
    { op: "jump", target: 2 },
    /*  8 */
    { op: "exitFor" },
    /*  9 */
    {
      op: "fprintf",
      stream: "stderr",
      format: "Process %d with parent %d\n",
      args: [
        { kind: "call", name: "getpid", args: [] },
        { kind: "call", name: "getppid", args: [] }
      ]
    }
  ];
  var instrLines = [1, 1, 1, 2, 3, 3, 1, 1, 1, 5];
  var chainProgram = {
    name: "Chain of Processes",
    defaults: { nprocs: 5, showFd: false, showParent: true },
    declarations: [],
    semaphores: [],
    source,
    instrs,
    instrLines
  };

  // src/programs/fan.ts
  var source2 = `for(i=1;i<nprocs;i++) {
   childpid = fork();
   if(childpid==0) break;
}
fprintf(stderr,"Process %d with parent %d\\n",getpid(),getppid());`;
  var instrs2 = [
    /*  0 */
    { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "num", value: 1 } },
    /*  1 */
    { op: "enterFor", loopEnd: 9 },
    /*  2 */
    { op: "jumpIfFalse", test: { kind: "bin", op: "<", l: { kind: "var", name: "i" }, r: { kind: "var", name: "nprocs" } }, target: 8 },
    /*  3 */
    { op: "fork", assignTo: "childpid" },
    /*  4 */
    { op: "jumpIfFalse", test: { kind: "bin", op: "==", l: { kind: "var", name: "childpid" }, r: { kind: "num", value: 0 } }, target: 6 },
    /*  5 */
    { op: "break" },
    /*  6 */
    { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "bin", op: "+", l: { kind: "var", name: "i" }, r: { kind: "num", value: 1 } } },
    /*  7 */
    { op: "jump", target: 2 },
    /*  8 */
    { op: "exitFor" },
    /*  9 */
    {
      op: "fprintf",
      stream: "stderr",
      format: "Process %d with parent %d\n",
      args: [
        { kind: "call", name: "getpid", args: [] },
        { kind: "call", name: "getppid", args: [] }
      ]
    }
  ];
  var instrLines2 = [1, 1, 1, 2, 3, 3, 1, 1, 1, 5];
  var fanProgram = {
    name: "Fan of Processes",
    defaults: { nprocs: 7, showFd: false, showParent: true },
    declarations: [],
    semaphores: [],
    source: source2,
    instrs: instrs2,
    instrLines: instrLines2
  };

  // src/programs/ring.ts
  var source3 = `pipe(fd);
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
  var instrs3 = [
    /*  0 */
    { op: "pipe", varName: "fd" },
    /*  1 */
    { op: "dup2", from: { kind: "index", name: "fd", idx: { kind: "num", value: 0 } }, to: { kind: "num", value: 0 } },
    /*  2 */
    { op: "dup2", from: { kind: "index", name: "fd", idx: { kind: "num", value: 1 } }, to: { kind: "num", value: 1 } },
    /*  3 */
    { op: "close", fd: { kind: "index", name: "fd", idx: { kind: "num", value: 0 } } },
    /*  4 */
    { op: "close", fd: { kind: "index", name: "fd", idx: { kind: "num", value: 1 } } },
    /*  5 */
    { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "num", value: 1 } },
    /*  6 */
    { op: "enterFor", loopEnd: 21 },
    /*  7 */
    { op: "jumpIfFalse", test: { kind: "bin", op: "<", l: { kind: "var", name: "i" }, r: { kind: "var", name: "nprocs" } }, target: 19 },
    /*  8 */
    { op: "pipe", varName: "fd" },
    /*  9 */
    { op: "fork", assignTo: "childpid" },
    /* 10 */
    { op: "jumpIfFalse", test: { kind: "var", name: "childpid" }, target: 13 },
    /* 11 */
    { op: "dup2", from: { kind: "index", name: "fd", idx: { kind: "num", value: 1 } }, to: { kind: "num", value: 1 } },
    /* 12 */
    { op: "jump", target: 14 },
    /* 13 */
    { op: "dup2", from: { kind: "index", name: "fd", idx: { kind: "num", value: 0 } }, to: { kind: "num", value: 0 } },
    /* 14 */
    { op: "close", fd: { kind: "index", name: "fd", idx: { kind: "num", value: 0 } } },
    /* 15 */
    { op: "close", fd: { kind: "index", name: "fd", idx: { kind: "num", value: 1 } } },
    /* 16 */
    { op: "jumpIfFalse", test: { kind: "var", name: "childpid" }, target: 18 },
    /* 17 */
    { op: "break" },
    /* 18 */
    { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "bin", op: "+", l: { kind: "var", name: "i" }, r: { kind: "num", value: 1 } } },
    /* 19 */
    { op: "jump", target: 7 },
    /* 20 */
    { op: "exitFor" },
    /* 21 */
    { op: "fprintf", stream: "stderr", format: "Process %d\n", args: [{ kind: "call", name: "getpid", args: [] }] }
  ];
  var instrLines3 = [
    1,
    2,
    3,
    4,
    5,
    // 0..4
    6,
    6,
    6,
    // 5..7 (init, enterFor, cond)
    7,
    8,
    // 8..9 (pipe, fork)
    8,
    9,
    10,
    11,
    // 10..13 (if-test, then, jump, else)
    13,
    14,
    // 14..15 (close fd[0], close fd[1])
    16,
    17,
    // 16..17 (if-test, break)
    6,
    6,
    18,
    // 18..20 (step, jump back, exitFor)
    19
    // 21 (fprintf)
  ];
  var ringProgram = {
    name: "Ring of Processes",
    defaults: { nprocs: 5, showFd: true, showParent: false },
    declarations: [],
    semaphores: [],
    source: source3,
    instrs: instrs3,
    instrLines: instrLines3
  };

  // src/programs/tree.ts
  var source4 = `for(i=1;i<nprocs;i++) {
   childpid = fork();
}
fprintf(stderr,"Process %d with parent %d\\n",getpid(),getppid());`;
  var instrs4 = [
    /*  0 */
    { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "num", value: 1 } },
    /*  1 */
    { op: "enterFor", loopEnd: 7 },
    /*  2 */
    { op: "jumpIfFalse", test: { kind: "bin", op: "<", l: { kind: "var", name: "i" }, r: { kind: "var", name: "nprocs" } }, target: 6 },
    /*  3 */
    { op: "fork", assignTo: "childpid" },
    /*  4 */
    { op: "assign", target: { kind: "var", name: "i" }, value: { kind: "bin", op: "+", l: { kind: "var", name: "i" }, r: { kind: "num", value: 1 } } },
    /*  5 */
    { op: "jump", target: 2 },
    /*  6 */
    { op: "exitFor" },
    /*  7 */
    {
      op: "fprintf",
      stream: "stderr",
      format: "Process %d with parent %d\n",
      args: [
        { kind: "call", name: "getpid", args: [] },
        { kind: "call", name: "getppid", args: [] }
      ]
    }
  ];
  var instrLines4 = [1, 1, 1, 2, 1, 1, 1, 4];
  var treeProgram = {
    name: "Tree of Processes",
    defaults: { nprocs: 5, showFd: false, showParent: true },
    declarations: [],
    semaphores: [],
    source: source4,
    instrs: instrs4,
    instrLines: instrLines4
  };

  // src/programs/index.ts
  var allPrograms = [
    ringProgram,
    fanProgram,
    chainProgram,
    treeProgram
  ];
  function findProgram(name) {
    const p = allPrograms.find((x) => x.name === name);
    return p ?? allPrograms[0];
  }

  // src/compile.ts
  var Codegen = class {
    constructor() {
      this.instrs = [];
      this.instrLines = [];
      this.declarations = [];
      this.semaphores = [];
    }
    emit(instr, line) {
      this.instrs.push(instr);
      this.instrLines.push(line);
      return this.instrs.length - 1;
    }
    patch(idx, instr) {
      this.instrs[idx] = instr;
    }
    emitStmts(stmts) {
      for (const s of stmts) this.emitStmt(s);
    }
    emitStmt(s) {
      const line = s.loc ?? 0;
      switch (s.type) {
        case "Empty":
          return;
        case "Block":
          this.emitStmts(s.body);
          return;
        case "Break":
          this.emit({ op: "break" }, line);
          return;
        case "ExprStmt":
          this.emitExprStmt(s.expr, line);
          return;
        case "If":
          this.emitIf(s, line);
          return;
        case "For":
          this.emitFor(s, line);
          return;
        case "While":
          this.emitWhile(s, line);
          return;
        case "Decl":
          this.emitDecl(s, line);
          return;
        default:
          throw new Error(`Codegen: tipo de stmt no soportado: ${s.type}`);
      }
    }
    emitDecl(d, line) {
      if (d.declKind === "semaphore") {
        const init = d.initial;
        if (!init || init.type !== "Num")
          throw new Error(`semaphore ${d.name}: valor inicial debe ser un n\xFAmero literal (l\xEDnea ${line})`);
        this.semaphores.push({ name: d.name, initial: init.value });
        return;
      }
      let initialVal = d.declKind === "int" ? 0 : "";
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
        initial: initialVal
      });
      if (needsRuntimeInit && d.initial) {
        if (d.shared)
          throw new Error(`shared ${d.name}: valor inicial debe ser literal (l\xEDnea ${line})`);
        this.emit(
          { op: "assign", target: { kind: "var", name: d.name }, value: toVmExpr(d.initial) },
          line
        );
      }
    }
    emitExprStmt(e, line) {
      if (e.type === "Call") {
        this.emitCall(e.name, e.args, line, void 0);
        return;
      }
      if (e.type === "Incr") {
        this.emit({ op: "incr", name: e.name }, line);
        return;
      }
      if (e.type === "Decr") {
        this.emit({ op: "decr", name: e.name }, line);
        return;
      }
      if (e.type === "Assign") {
        this.emitAssign(e, line);
        return;
      }
    }
    emitAssign(e, line) {
      if (e.value.type === "Call" && e.value.name === "fork" && e.target.type === "Var") {
        this.emit({ op: "fork", assignTo: e.target.name }, line);
        return;
      }
      if (e.value.type === "Call" && e.value.name === "random" && e.value.args.length === 2 && e.target.type === "Var") {
        this.emit({
          op: "random",
          name: e.target.name,
          low: toVmExpr(e.value.args[0]),
          high: toVmExpr(e.value.args[1])
        }, line);
        return;
      }
      this.emit({
        op: "assign",
        target: toVmLValue(e.target),
        value: toVmExpr(e.value)
      }, line);
    }
    emitCall(name, args, line, assignTo2) {
      switch (name) {
        case "fork":
          this.emit({ op: "fork", assignTo: assignTo2 }, line);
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
          if (a?.type === "Var" && a.name === "null") {
            this.emit({ op: "wait" }, line);
            return;
          }
          if (a?.type === "Var") {
            this.emit({ op: "semWait", sem: a.name }, line);
            return;
          }
          throw new Error(`wait(): argumento inesperado`);
        }
        case "signal":
          if (args[0]?.type !== "Var") throw new Error(`signal(): esperaba nombre de sem\xE1foro`);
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
            args: args.slice(2).map(toVmExpr)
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
              args: args.slice(2).map(toVmExpr)
            }, line);
            return;
          }
          if (target.type !== "Var") throw new Error(`sprintf: esperaba Var o buf+strlen(buf)`);
          this.emit({
            op: "sprintf",
            intoVar: target.name,
            format: fmt.value,
            args: args.slice(2).map(toVmExpr)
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
    emitIf(s, line) {
      let testExpr;
      if (s.test.type === "Assign") {
        this.emitAssign(s.test, line);
        if (s.test.target.type !== "Var") throw new Error(`if(...): target de asignaci\xF3n debe ser Var`);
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
    emitFor(s, line) {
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
        this.patch(condJmp, { op: "jumpIfFalse", test: toVmExpr(s.test), target: exitPc });
      }
      this.emit({ op: "exitFor" }, line);
      const loopEnd = this.instrs.length;
      this.patch(enterIdx, { op: "enterFor", loopEnd });
    }
    emitWhile(s, line) {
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
  };
  function toVmExpr(n) {
    switch (n.type) {
      case "Num":
        return { kind: "num", value: n.value };
      case "Str":
        return { kind: "str", value: n.value };
      case "Var":
        return { kind: "var", name: n.name };
      case "Index":
        return { kind: "index", name: n.name, idx: toVmExpr(n.idx) };
      case "Bin":
        return { kind: "bin", op: n.op, l: toVmExpr(n.l), r: toVmExpr(n.r) };
      case "Unary":
        return { kind: "unary", op: n.op, e: toVmExpr(n.e) };
      case "Call":
        return { kind: "call", name: n.name, args: n.args.map(toVmExpr) };
      default:
        throw new Error(`No puedo convertir a expresi\xF3n VM: ${n.type}`);
    }
  }
  function toVmLValue(n) {
    if (n.type === "Var") return { kind: "var", name: n.name };
    if (n.type === "Index") return { kind: "index", name: n.name, idx: toVmExpr(n.idx) };
    throw new Error(`lvalue inv\xE1lido: ${n.type}`);
  }
  function isStrlenOf(node, target) {
    return node.type === "Call" && node.name === "strlen" && node.args.length === 1 && node.args[0].type === "Var" && target.type === "Var" && node.args[0].name === target.name;
  }
  function compile(source5, parser2) {
    try {
      const ast = parser2.parse(source5);
      if (ast.type !== "Program") throw new Error(`AST ra\xEDz inesperado: ${ast.type}`);
      const gen = new Codegen();
      gen.emitStmts(ast.body);
      const program2 = {
        name: "Untitled",
        defaults: {},
        declarations: gen.declarations,
        semaphores: gen.semaphores,
        source: source5,
        instrs: gen.instrs,
        instrLines: gen.instrLines
      };
      return { ok: true, program: program2 };
    } catch (e) {
      const msg = e.message || String(e);
      const m = /line\s+(\d+)/i.exec(msg);
      return { ok: false, message: msg, line: m ? Number(m[1]) : void 0 };
    }
  }

  // src/grammar/parser-adapter.ts
  var import_parser = __toESM(require_parser());
  var parser = import_parser.default.parser ?? import_parser.default;

  // src/main.ts
  var program = allPrograms[0];
  var runtimeConfig = { nprocs: 5 };
  var display = { showFd: true, showParent: false };
  var state = initState(program, runtimeConfig);
  var svg = document.getElementById("canvas");
  var btnStep = document.getElementById("btn-step");
  var btnRun = document.getElementById("btn-run");
  var btnReset = document.getElementById("btn-reset");
  var btnCompile = document.getElementById("btn-compile");
  var delayInput = document.getElementById("delay");
  var delayVal = document.getElementById("delay-val");
  var statusEl = document.getElementById("status");
  var programSelect = document.getElementById("program-select");
  var editor = document.getElementById("editor");
  var highlightLayer = document.getElementById("highlight-layer");
  var errorBox = document.getElementById("error-box");
  var activePid = document.getElementById("active-pid");
  var varsEl = document.getElementById("vars");
  var logEl = document.getElementById("log");
  var forkSelect = document.getElementById("fork-policy");
  var chooseSelect = document.getElementById("choose-proc");
  var modeSelect = document.getElementById("sched-mode");
  var quantumInput = document.getElementById("quantum");
  var quantumWrap = document.getElementById("quantum-wrap");
  var nprocsInput = document.getElementById("nprocs");
  var showFdCheck = document.getElementById("show-fd");
  var showParentCheck = document.getElementById("show-parent");
  for (const p of allPrograms) {
    const opt = document.createElement("option");
    opt.value = p.name;
    opt.textContent = p.name;
    programSelect.appendChild(opt);
  }
  programSelect.value = program.name;
  editor.value = program.source;
  function applyDefaultsFromProgram(p) {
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
  function reload() {
    const prev = state?.scheduler;
    state = initState(program, runtimeConfig);
    if (prev) state.scheduler = { ...prev };
    syncSchedulerUI();
    redraw();
  }
  function syncSchedulerUI() {
    forkSelect.value = state.scheduler.forkPolicy;
    chooseSelect.value = state.scheduler.chooseProcess;
    modeSelect.value = state.scheduler.mode;
    quantumInput.value = String(state.scheduler.quantum);
    quantumWrap.style.display = state.scheduler.mode === "RR" ? "" : "none";
  }
  function currentExecLine() {
    const active = state.runningPid !== null ? state.processes.find((p) => p.pid === state.runningPid) : void 0;
    if (!active || active.pc >= program.instrs.length) return -1;
    const line = program.instrLines[active.pc];
    return typeof line === "number" ? line : -1;
  }
  function renderHighlight() {
    const lines = editor.value.split("\n");
    const current = currentExecLine();
    const parts = [];
    for (let i = 0; i < lines.length; i++) {
      const ln = i + 1;
      const escaped = lines[i].replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const content = escaped.length === 0 ? " " : escaped;
      parts.push(`<div${ln === current ? ' class="current"' : ""}>${content}</div>`);
    }
    highlightLayer.innerHTML = parts.join("");
    if (current > 0) {
      const el = highlightLayer.children[current - 1];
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
  function redraw() {
    render(svg, state, display);
    renderHighlight();
    const active = state.runningPid !== null ? state.processes.find((p) => p.pid === state.runningPid) : void 0;
    if (active) {
      activePid.textContent = `${active.pid} (${active.state})`;
      varsEl.textContent = formatVars(active.vars) + `
pc=${active.pc}, loop=${JSON.stringify(active.loopStack)}
fds=${formatFds(active.fds)}`;
    } else {
      activePid.textContent = "\u2014";
      varsEl.textContent = "(no running)";
    }
    logEl.textContent = state.log.join("\n");
    logEl.scrollTop = logEl.scrollHeight;
    const counts = countStates(state);
    statusEl.textContent = state.done ? `\u2713 Done \xB7 steps=${state.stepCount} \xB7 ${state.processes.length} procs \xB7 ${state.pipes.size} pipes` : `steps=${state.stepCount} \xB7 ${counts}`;
    btnStep.disabled = state.done;
    btnRun.disabled = state.done;
  }
  function countStates(s) {
    const counts = {};
    for (const p of s.processes) counts[p.state] = (counts[p.state] ?? 0) + 1;
    return Object.entries(counts).map(([k, v]) => `${k}:${v}`).join(" ");
  }
  function formatVars(vars) {
    return Object.entries(vars).filter(([k]) => !k.startsWith("__")).map(([k, v]) => `${k}: ${Array.isArray(v) ? `[${v.join(",")}]` : JSON.stringify(v)}`).join("\n");
  }
  function formatFds(fds) {
    const sorted = [...fds.entries()].sort((a, b) => a[0] - b[0]);
    return sorted.map(([fd, f]) => `${fd}->pipe${f.pipeId}.${f.end}`).join(", ") || "(none)";
  }
  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.style.display = "";
  }
  function clearError() {
    errorBox.textContent = "";
    errorBox.style.display = "none";
  }
  function loadFromEditor() {
    clearError();
    const result = compile(editor.value, parser);
    if (!result.ok) {
      showError(`Parse error${result.line ? ` (line ${result.line})` : ""}: ${result.message}`);
      return;
    }
    const preservedDefaults = program.defaults;
    program = result.program;
    program.defaults = preservedDefaults;
    reload();
  }
  btnStep.addEventListener("click", () => {
    try {
      step(state, program);
    } catch (e) {
      state.log.push(`ERROR: ${e.message}`);
    }
    redraw();
  });
  var runHandle = null;
  btnRun.addEventListener("click", () => {
    if (runHandle !== null) return;
    const tick = () => {
      try {
        step(state, program);
      } catch (e) {
        state.log.push(`ERROR: ${e.message}`);
        state.done = true;
      }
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
    if (runHandle !== null) {
      window.clearTimeout(runHandle);
      runHandle = null;
    }
    reload();
  });
  btnCompile.addEventListener("click", () => {
    if (runHandle !== null) {
      window.clearTimeout(runHandle);
      runHandle = null;
    }
    loadFromEditor();
  });
  delayInput.addEventListener("input", () => {
    delayVal.textContent = delayInput.value;
  });
  programSelect.addEventListener("change", () => {
    if (runHandle !== null) {
      window.clearTimeout(runHandle);
      runHandle = null;
    }
    const sample = findProgram(programSelect.value);
    applyDefaultsFromProgram(sample);
    program = sample;
    editor.value = sample.source;
    loadFromEditor();
  });
  nprocsInput.addEventListener("input", () => {
    const n = Number(nprocsInput.value);
    if (n > 0) {
      runtimeConfig.nprocs = n;
      reload();
    }
  });
  showFdCheck.addEventListener("change", () => {
    display.showFd = showFdCheck.checked;
    redraw();
  });
  showParentCheck.addEventListener("change", () => {
    display.showParent = showParentCheck.checked;
    redraw();
  });
  forkSelect.addEventListener("change", () => {
    state.scheduler.forkPolicy = forkSelect.value;
  });
  chooseSelect.addEventListener("change", () => {
    state.scheduler.chooseProcess = chooseSelect.value;
  });
  modeSelect.addEventListener("change", () => {
    state.scheduler.mode = modeSelect.value;
    quantumWrap.style.display = state.scheduler.mode === "RR" ? "" : "none";
  });
  quantumInput.addEventListener("input", () => {
    state.scheduler.quantum = Number(quantumInput.value) || 1;
  });
  window.addEventListener("resize", () => redraw());
  editor.addEventListener("input", () => renderHighlight());
  editor.addEventListener("scroll", () => {
    highlightLayer.scrollTop = editor.scrollTop;
    highlightLayer.scrollLeft = editor.scrollLeft;
  });
  clearError();
  applyDefaultsFromProgram(program);
  loadFromEditor();
})();
//# sourceMappingURL=app.js.map
