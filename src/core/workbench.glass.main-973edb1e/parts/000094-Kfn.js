function Kfn(t) {
  if (!gz(t)) return t;
  const e = t.getType(),
    n = {};
  for (const i of e.fields.byMember()) {
    const r = t[i.localName];
    let s;
    if (i.repeated) s = r.map(o => vwr(o));else if (i.kind == "map") {
      s = {};
      for (const [o, a] of Object.entries(r)) s[o] = vwr(a);
    } else i.kind == "oneof" ? s = i.findField(r.case) ? {
      case: r.case,
      value: vwr(r.value)
    } : {
      case: void 0
    } : s = vwr(r);
    n[i.localName] = s;
  }
  return n;
}
function vwr(t) {
  if (t === void 0) return t;
  if (gz(t)) return Kfn(t);
  if (t instanceof Uint8Array) {
    const e = new Uint8Array(t.byteLength);
    return e.set(t), e;
  }
  return t;
}