function d$1(t, e, n) {
  const i = t.length;
  if (i > S_a) return;
  const r = $Hh(t, e),
    s = k5e.get(r);
  for (s !== void 0 && (k5e.delete(r), rkn -= s.chars), k5e.set(r, {
    tokens: n,
    chars: i
  }), rkn += i; k5e.size > WHh || rkn > S_a;) {
    const o = k5e.entries().next().value;
    if (o === void 0) break;
    k5e.delete(o[0]), rkn -= o[1].chars;
  }
}
function h$1() {
  k5e.clear(), rkn = 0;
}