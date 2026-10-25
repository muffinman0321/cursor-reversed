function fI0(t, e) {
  const n = e.reconnectionProperties?.ownerId;
  if (!n) return;
  const i = t.get(n);
  i ? i.push(e) : t.set(n, [e]);
}
function gI0(t, e) {
  const n = e.reconnectionProperties?.ownerId;
  if (!n) return;
  const i = t.get(n);
  if (!i) return;
  const r = i.indexOf(e);
  r !== -1 && i.splice(r, 1), i.length === 0 && t.delete(n);
}