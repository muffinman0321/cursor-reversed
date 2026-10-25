function FOo(e, t) {
  const n = Tor.get(e);
  if (n) return n;
  const i = t().catch(r => {
    throw Tor.delete(e), r;
  });
  return Tor.set(e, i), i;
}