function tIe(e) {
  if (!DMe()) throw new Error("createSignalFromObservable called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const [t, n] = $t(e.get());
  return sn(() => {
    const i = {
      beginUpdate() {},
      endUpdate() {
        const r = e.get();
        t() !== r && n(r);
      },
      handlePossibleChange() {},
      handleChange() {}
    };
    e.addObserver(i), Rn(() => e.removeObserver(i));
  }), [t];
}
function iZt(e) {
  if (!DMe()) throw new Error("createSignalFromObservable called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const [t, n] = $t(e.get());
  let i = !1;
  return sn(() => {
    const r = t();
    if (!i) {
      i = !0;
      return;
    }
    e.get() !== r && e.set(r, void 0);
  }), sn(() => {
    const r = {
      beginUpdate() {},
      endUpdate() {
        const s = e.get();
        t() !== s && n(s);
      },
      handlePossibleChange() {},
      handleChange() {}
    };
    e.addObserver(r), Rn(() => e.removeObserver(r));
  }), [t, n];
}