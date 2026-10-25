var StringDiffSequence = class {
  constructor(t) {
    this.source = t;
  }
  getElements() {
    const t = this.source,
      e = new Int32Array(t.length);
    for (let n = 0, r = t.length; n < r; n++) e[n] = t.charCodeAt(n);
    return e;
  }
};
function stringDiff(t, e, n) {
  return new LcsDiff(new StringDiffSequence(t), new StringDiffSequence(e)).ComputeDiff(n).changes;
}