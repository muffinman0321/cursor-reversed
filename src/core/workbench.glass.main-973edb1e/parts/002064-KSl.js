function KSl(t, e) {
  const n = Tms.get(t);
  if (n) return n;
  const i = e().catch(r => {
    throw Tms.delete(t), r;
  });
  return Tms.set(t, i), i;
}