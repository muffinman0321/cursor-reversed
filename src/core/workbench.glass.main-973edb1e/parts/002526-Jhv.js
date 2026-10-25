async function Jhv(t, e, n, i) {
  if (t) try {
    return (await t).object.textEditorModel.getLinesContent();
  } catch (r) {
    console.error("[ReviewChanges] Failed to read diff model contents", r);
  }
  if (typeof n == "string") return n.split(/\r?\n/);
  if (i) try {
    return (await e.readFile(i)).value.toString().split(/\r?\n/);
  } catch {}
  return [];
}
function epv(t, e, n) {
  const i = Math.max(0, e - 1),
    r = Math.max(i, n - 1);
  return t.slice(i, r);
}
async function Dfw(t, e) {
  const n = t.modifiedUri || t.goToFileUri || t.originalUri;
  if (!n) return;
  const [i, r] = await Promise.all([Jhv(t.originalModel, e, t.originalContents, t.originalUri ?? n), Jhv(t.modifiedModel, e, t.modifiedContents, n)]);
  if (i.length === 0 && r.length === 0) return;
  const o = lpe.getDefault().computeDiff(i, r, {
    ignoreTrimWhitespace: !1,
    maxComputationTimeMs: 1e3,
    computeMoves: !1
  });
  if (o.changes.length === 0) return;
  const a = [];
  let l = 1 / 0,
    c = 0;
  for (const g of o.changes) {
    const _ = Math.max(1, g.original.startLineNumber),
      b = Math.max(1, g.modified.startLineNumber),
      y = g.original.length,
      S = g.modified.length;
    l = Math.min(l, b);
    const k = b + Math.max(0, S - 1);
    c = Math.max(c, k), a.push(`@@ -${_},${y} +${b},${S} @@`);
    const w = y > 0 ? epv(i, _, g.original.endLineNumberExclusive) : [],
      T = S > 0 ? epv(r, b, g.modified.endLineNumberExclusive) : [];
    for (const I of w) a.push(`-${I}`);
    for (const I of T) a.push(`+${I}`);
  }
  const u = l === 1 / 0 ? 1 : l,
    d = c === 0 ? u : c;
  let h = a;
  a.length > YVl && (h = a.slice(0, YVl), h.push("... diff truncated ..."));
  let p = h.join(`
`);
  p.length > XVl && (p = p.slice(0, XVl) + `
... diff truncated ...`);
  const f = p.split(/\r?\n/).length;
  return {
    diffText: p,
    lineCount: f,
    uri: n,
    startLine: u,
    endLine: d
  };
}
var YVl,
  XVl,
  Nfw = L({
    "diffMentionUtils.js"() {
      "use strict";

      E(), aqt(), YVl = 400, XVl = 12e4;
    }
  });