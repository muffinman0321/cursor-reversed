function F9t(e) {
  if (!zU(e)) return e;
  const t = e.getType(),
    n = {};
  for (const i of t.fields.byMember()) {
    const r = e[i.localName];
    let s;
    if (i.repeated) s = r.map(o => jTi(o));else if (i.kind == "map") {
      s = {};
      for (const [o, a] of Object.entries(r)) s[o] = jTi(a);
    } else i.kind == "oneof" ? s = i.findField(r.case) ? {
      case: r.case,
      value: jTi(r.value)
    } : {
      case: void 0
    } : s = jTi(r);
    n[i.localName] = s;
  }
  return n;
}
function jTi(e) {
  if (e === void 0) return e;
  if (zU(e)) return F9t(e);
  if (e instanceof Uint8Array) {
    const t = new Uint8Array(e.byteLength);
    return t.set(e), t;
  }
  return e;
}