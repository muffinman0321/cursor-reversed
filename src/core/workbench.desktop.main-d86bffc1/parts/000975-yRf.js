function yRf(e, t, n) {
  const i = e.length;
  if (i > Pxs) return;
  const r = S8l(e, t),
    s = zDe.get(r);
  for (s !== void 0 && (zDe.delete(r), IEn -= s.chars), zDe.set(r, {
    tokens: n,
    chars: i
  }), IEn += i; zDe.size > k8l || IEn > Pxs;) {
    const o = zDe.entries().next().value;
    if (o === void 0) break;
    zDe.delete(o[0]), IEn -= o[1].chars;
  }
}