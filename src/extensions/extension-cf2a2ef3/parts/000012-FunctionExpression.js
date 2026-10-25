function (T, N) {
    typeof Se == "object" && typeof _t == "object" ? _t.exports = N() : typeof define == "function" && define.amd ? define([], N) : typeof Se == "object" ? Se.katex = N() : T.katex = N();
  })(typeof self < "u" ? self : Se