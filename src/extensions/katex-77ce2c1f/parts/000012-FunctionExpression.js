function (C, R) {
    typeof ve == "object" && typeof Lt == "object" ? Lt.exports = R() : typeof define == "function" && define.amd ? define([], R) : typeof ve == "object" ? ve.katex = R() : C.katex = R();
  })(typeof self < "u" ? self : ve