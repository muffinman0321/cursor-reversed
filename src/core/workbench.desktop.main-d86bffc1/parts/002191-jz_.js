function jz_(e, t) {
  const n = t.reconnectionProperties?.ownerId;
  if (!n) return;
  const i = e.get(n);
  i ? i.push(t) : e.set(n, [t]);
}
function Vz_(e, t) {
  const n = t.reconnectionProperties?.ownerId;
  if (!n) return;
  const i = e.get(n);
  if (!i) return;
  const r = i.indexOf(t);
  r !== -1 && i.splice(r, 1), i.length === 0 && e.delete(n);
}