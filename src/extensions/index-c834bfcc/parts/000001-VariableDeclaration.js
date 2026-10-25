var cs = Object.create;
var qt = Object.defineProperty;
var us = Object.getOwnPropertyDescriptor;
var fs = Object.getOwnPropertyNames;
var ps = Object.getPrototypeOf,
  hs = Object.prototype.hasOwnProperty;
var x = (t, e) => () => (e || t((e = {
  exports: {}
}).exports, e), e.exports);
var ds = (t, e, r, n) => {
  if (e && typeof e == "object" || typeof e == "function") for (let i of fs(e)) !hs.call(t, i) && i !== r && qt(t, i, {
    get: () => e[i],
    enumerable: !(n = us(e, i)) || n.enumerable
  });
  return t;
};
var ms = (t, e, r) => (r = t != null ? cs(ps(t)) : {}, ds(e || !t || !t.__esModule ? qt(r, "default", {
  value: t,
  enumerable: !0
}) : r, t));