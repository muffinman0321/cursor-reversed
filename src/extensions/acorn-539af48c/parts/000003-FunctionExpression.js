function (g, Q) {
  typeof exports == "object" && typeof module < "u" ? Q(exports) : typeof define == "function" && define.amd ? define(["exports"], Q) : (g = typeof globalThis < "u" ? globalThis : g || self, Q(g.acorn = {}));
})(exports