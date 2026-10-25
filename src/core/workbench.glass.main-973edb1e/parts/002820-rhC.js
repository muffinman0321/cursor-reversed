function rhC(t, e) {
  const n = nhc(3);
  let i;
  return n[0] !== e || n[1] !== t ? (i = async r => {
    const s = fle(t, e, r);
    if (s === void 0) throw new Error(`Agent not loaded: ${e}`);
    return s;
  }, n[0] = e, n[1] = t, n[2] = i) : i = n[2], i;
}
function shc(t, e) {
  e.isDestroyed || P7i.set(t, e.state.selection.head);
}