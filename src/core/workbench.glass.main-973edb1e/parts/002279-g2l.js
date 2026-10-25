function g2l(t) {
  return t.originalEndLineNumber === 0 ? 1 : t.modifiedEndLineNumber === 0 ? 2 : 0;
}
function VA0(t, e) {
  switch (e) {
    case 0:
      return t.getColor(F1s);
    case 1:
      return t.getColor(B1s);
    case 2:
      return t.getColor(U1s);
  }
}
function Nag(t, e) {
  let n = t.modifiedStartLineNumber - e.modifiedStartLineNumber;
  return n !== 0 || (n = t.modifiedEndLineNumber - e.modifiedEndLineNumber, n !== 0) || (n = t.originalStartLineNumber - e.originalStartLineNumber, n !== 0) ? n : t.originalEndLineNumber - e.originalEndLineNumber;
}
function KA0(t) {
  const e = t.modifiedEndLineNumber - t.modifiedStartLineNumber + 1,
    n = t.originalEndLineNumber - t.originalStartLineNumber + 1;
  return t.originalEndLineNumber === 0 ? e : t.modifiedEndLineNumber === 0 ? n : e + n;
}
function v2l(t) {
  return t.modifiedEndLineNumber === 0 ? t.modifiedStartLineNumber === 0 ? 1 : t.modifiedStartLineNumber : t.modifiedEndLineNumber;
}
function YA0(t, e) {
  return t === 1 && e.modifiedStartLineNumber === 0 && e.modifiedEndLineNumber === 0 ? !0 : t >= e.modifiedStartLineNumber && t <= (e.modifiedEndLineNumber || e.modifiedStartLineNumber);
}