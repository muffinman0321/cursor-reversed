var tXp,
  nXp,
  lot,
  R7a,
  P7a,
  M7a,
  rfk = L({
    "hunk-backed-diff.js"() {
      "use strict";

      E(), M5e(), tXp = Object.defineProperty, nXp = (t, e, n) => e in t ? tXp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, lot = (t, e, n) => nXp(t, typeof e != "symbol" ? e + "" : e, n), R7a = "\uFEFF", P7a = class _so {
        constructor(e, n, i) {
          this.matchPatch = i, lot(this, "normalizedModified"), lot(this, "modLines"), lot(this, "hunks"), lot(this, "resultLines", []), lot(this, "origCursor", 0), lot(this, "modCursor", 0), lot(this, "hasChanges", !1), this.normalizedModified = e, this.modLines = J0e(e), this.hunks = _so.parseHunks(n);
        }
        static build(e) {
          const n = bgi(e.modified);
          if (!Art(n, VWe)) return new _so(n, e.patch, e.matchPatch === !0).run();
        }
        run() {
          if (this.hunks.length === 0) return this.buildUnchangedResult();
          for (const e of this.hunks) if (!this.appendHunk(e)) return;
          if (!(this.modCursor > this.modLines.length)) {
            for (; this.modCursor < this.modLines.length;) this.emitUnchanged(this.modLines[this.modCursor]);
            return this.toResult();
          }
        }
        buildUnchangedResult() {
          const e = this.modLines.map((i, r) => ({
              type: "unchanged",
              content: i,
              originalLineNumber: r + 1,
              modifiedLineNumber: r + 1,
              originalTokenLineNumber: r + 1,
              modifiedTokenLineNumber: r + 1
            })),
            n = this.modifiedString();
          return {
            contents: {
              original: n,
              modified: n
            },
            diff: {
              lines: e,
              hasChanges: !1
            }
          };
        }
        appendHunk(e) {
          const n = e.newCount === 0 ? e.newStart : e.newStart - 1;
          if (n < this.modCursor || n > this.modLines.length) return !1;
          for (; this.modCursor < n;) this.emitUnchanged(this.modLines[this.modCursor]);
          const i = e.oldCount === 0 ? e.oldStart : e.oldStart - 1;
          if (this.origCursor !== i) return !1;
          const r = e.lines;
          let s = 0;
          for (; s < r.length;) {
            const o = r[s],
              a = o.charAt(0);
            if (a !== "+" && a !== "-") {
              const h = a === " " ? o.slice(1) : o,
                p = this.modCursor < this.modLines.length ? this.modLines[this.modCursor] : h;
              if (this.matchPatch && !eXp(p, h, this.modCursor)) return !1;
              this.emitUnchanged(p), s++;
              continue;
            }
            const l = [];
            for (; s < r.length && r[s].startsWith("-");) l.push(r[s].slice(1)), s++;
            const c = [];
            for (; s < r.length && r[s].startsWith("+");) {
              const h = r[s].slice(1),
                p = this.modCursor + c.length,
                f = p < this.modLines.length ? this.modLines[p] : h;
              if (this.matchPatch && !eXp(f, h, p)) return !1;
              c.push(f), s++;
            }
            (l.length > 0 || c.length > 0) && (this.hasChanges = !0);
            const u = this.matchPatch ? Math.min(l.length, c.length) : l.length === 1 && c.length === 1 ? 1 : 0,
              d = Array.from({
                length: u
              }, (h, p) => mSa(l[p], c[p]));
            for (let h = 0; h < l.length; h++) this.resultLines.push({
              type: "removed",
              content: l[h],
              originalLineNumber: this.origCursor + 1,
              modifiedLineNumber: void 0,
              originalTokenLineNumber: this.origCursor + 1,
              inlineChanges: d[h]?.oldChanges.length ? d[h].oldChanges : void 0
            }), this.origCursor++;
            for (let h = 0; h < c.length; h++) this.resultLines.push({
              type: "added",
              content: c[h],
              originalLineNumber: void 0,
              modifiedLineNumber: this.modCursor + 1,
              modifiedTokenLineNumber: this.modCursor + 1,
              inlineChanges: d[h]?.newChanges.length ? d[h].newChanges : void 0
            }), this.modCursor++;
          }
          return !0;
        }
        emitUnchanged(e) {
          this.resultLines.push({
            type: "unchanged",
            content: e,
            originalLineNumber: this.origCursor + 1,
            modifiedLineNumber: this.modCursor + 1,
            originalTokenLineNumber: this.origCursor + 1,
            modifiedTokenLineNumber: this.modCursor + 1
          }), this.origCursor++, this.modCursor++;
        }
        toResult() {
          return {
            contents: {
              original: this.resultLines.filter(e => e.type !== "added").map(e => e.content).join(`
`),
              modified: this.modifiedString()
            },
            diff: {
              lines: this.resultLines,
              hasChanges: this.hasChanges
            }
          };
        }
        modifiedString() {
          return this.normalizedModified === "" ? "" : this.normalizedModified.endsWith(`
`) ? this.normalizedModified.slice(0, -1) : this.normalizedModified;
        }
        static parseHunks(e) {
          const n = J0e(e),
            i = [];
          let r = 0,
            s = 0,
            o = 0,
            a = 0,
            l;
          const c = () => {
            l !== void 0 && (i.push({
              oldStart: r,
              oldCount: s,
              newStart: o,
              newCount: a,
              lines: l
            }), l = void 0);
          };
          for (const u of n) {
            const d = u.startsWith("@@") ? _so.HUNK_HEADER_REGEX.exec(u) : null;
            if (d) {
              c(), r = Number.parseInt(d[1], 10), s = d[2] === void 0 ? 1 : Number.parseInt(d[2], 10), o = Number.parseInt(d[3], 10), a = d[4] === void 0 ? 1 : Number.parseInt(d[4], 10), l = [];
              continue;
            }
            if (u.startsWith("diff --git ")) {
              c();
              continue;
            }
            l !== void 0 && (u.startsWith("\\") || l.push(u));
          }
          return c(), i;
        }
      }, lot(P7a, "HUNK_HEADER_REGEX", /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/), M7a = P7a;
    }
  }),
  iXp,
  rXp,
  iqe,
  rEn,
  sfk = L({
    "sparse-diff.js"() {
      "use strict";

      E(), M5e(), iXp = Object.defineProperty, rXp = (t, e, n) => e in t ? iXp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, iqe = (t, e, n) => rXp(t, typeof e != "symbol" ? e + "" : e, n), rEn = class OLt {
        constructor(e) {
          this.chunks = e, iqe(this, "originalLines", []), iqe(this, "modifiedLines", []), iqe(this, "resultLines", []), iqe(this, "pendingRemovedRows", []), iqe(this, "pendingAddedRows", []), iqe(this, "originalTokenLineNumber", 1), iqe(this, "modifiedTokenLineNumber", 1), iqe(this, "lastOriginalAbsoluteLine"), iqe(this, "lastModifiedAbsoluteLine");
        }
        static build(e) {
          return OLt.buildFromChunks(OLt.parsePatchToChunks(e.patch));
        }
        static buildFromChunks(e) {
          if (!(!e || e.length === 0)) return new OLt(e).run();
        }
        static countStatsFromChunks(e) {
          let n = 0,
            i = 0;
          for (const r of e) {
            const s = OLt.chunkLines(r);
            let o = !s.some(a => a.startsWith("@@"));
            for (const a of s) {
              if (a.startsWith("@@")) {
                o = !0;
                continue;
              }
              !o || a.startsWith("\\ No newline at end of file") || (a.startsWith("+") ? n++ : a.startsWith("-") && i++);
            }
          }
          return {
            additions: n,
            deletions: i
          };
        }
        static chunkLines(e) {
          return e.lines && e.lines.length > 0 ? e.lines : e.content ? J0e(e.content) : [];
        }
        static parsePatchToChunks(e) {
          if (!e) return [];
          const n = J0e(e),
            i = [];
          let r;
          for (const s of n) {
            if (s.startsWith("@@")) {
              r && r.length > 0 && i.push({
                lines: r
              }), r = [s];
              continue;
            }
            r && r.push(s);
          }
          return r && r.length > 0 && i.push({
            lines: r
          }), i;
        }
        static chunkStartLines(e) {
          if (e.oldStart !== void 0 && e.newStart !== void 0 && e.oldStart > 0 && e.newStart > 0) return {
            oldStart: e.oldStart,
            newStart: e.newStart
          };
          const n = OLt.chunkLines(e).find(i => i.startsWith("@@"));
          if (n) {
            const i = /^@@\s+-(\d+)(?:,\d+)?\s+\+(\d+)(?:,\d+)?\s+@@/.exec(n);
            if (i) return {
              oldStart: Number.parseInt(i[1], 10),
              newStart: Number.parseInt(i[2], 10)
            };
          }
          return {
            oldStart: e.oldStart ?? 1,
            newStart: e.newStart ?? 1
          };
        }
        run() {
          for (const e of this.chunks) this.appendChunk(e);
          if (!(this.originalLines.length === 0 && this.modifiedLines.length === 0)) return {
            contents: {
              original: this.originalLines.join(`
`),
              modified: this.modifiedLines.join(`
`)
            },
            diff: {
              lines: this.resultLines,
              hasChanges: this.resultLines.some(e => e.type !== "unchanged")
            }
          };
        }
        appendChunk(e) {
          const n = OLt.chunkLines(e),
            i = n.findIndex(u => u.startsWith("@@")),
            r = n.slice(i + 1),
            s = OLt.chunkStartLines(e);
          let o = !1,
            a = !1;
          for (const u of r) u.startsWith("@@") || u.startsWith("\\ No newline at end of file") || u.length === 0 || (u.startsWith("+") ? a = !0 : u.startsWith("-") ? o = !0 : (o = !0, a = !0));
          let l = o ? s.oldStart : s.oldStart + 1,
            c = a ? s.newStart : s.newStart + 1;
          for (const u of r) {
            if (u.startsWith("@@") || u.startsWith("\\ No newline at end of file")) continue;
            if (u.startsWith("+")) {
              this.appendSyntheticGapIfNeeded(l, c);
              const h = u.slice(1);
              this.modifiedLines.push(h);
              const p = {
                type: "added",
                content: h,
                originalLineNumber: void 0,
                modifiedLineNumber: c++,
                modifiedTokenLineNumber: this.modifiedTokenLineNumber++
              };
              this.resultLines.push(p), this.pendingAddedRows.push(p), this.lastModifiedAbsoluteLine = c - 1;
              continue;
            }
            if (u.startsWith("-")) {
              this.pendingAddedRows.length > 0 && this.attachInlineChangesToPendingRows(), this.appendSyntheticGapIfNeeded(l, c);
              const h = u.slice(1);
              this.originalLines.push(h);
              const p = {
                type: "removed",
                content: h,
                originalLineNumber: l++,
                modifiedLineNumber: void 0,
                originalTokenLineNumber: this.originalTokenLineNumber++
              };
              this.resultLines.push(p), this.pendingRemovedRows.push(p), this.lastOriginalAbsoluteLine = l - 1;
              continue;
            }
            if (this.attachInlineChangesToPendingRows(), u.length === 0) continue;
            const d = u.startsWith(" ") ? u.slice(1) : u;
            this.appendSyntheticGapIfNeeded(l, c), this.originalLines.push(d), this.modifiedLines.push(d), this.resultLines.push({
              type: "unchanged",
              content: d,
              originalLineNumber: l++,
              modifiedLineNumber: c++,
              originalTokenLineNumber: this.originalTokenLineNumber++,
              modifiedTokenLineNumber: this.modifiedTokenLineNumber++
            }), this.lastOriginalAbsoluteLine = l - 1, this.lastModifiedAbsoluteLine = c - 1;
          }
          this.attachInlineChangesToPendingRows();
        }
        attachInlineChangesToPendingRows() {
          const e = Math.min(this.pendingRemovedRows.length, this.pendingAddedRows.length);
          for (let n = 0; n < e; n++) {
            const i = this.pendingRemovedRows[n],
              r = this.pendingAddedRows[n],
              {
                oldChanges: s,
                newChanges: o
              } = mSa(i.content, r.content);
            s.length > 0 && (i.inlineChanges = s), o.length > 0 && (r.inlineChanges = o);
          }
          this.pendingRemovedRows.length = 0, this.pendingAddedRows.length = 0;
        }
        appendSyntheticGapIfNeeded(e, n) {
          if (this.lastOriginalAbsoluteLine === void 0 || this.lastModifiedAbsoluteLine === void 0) return;
          const i = e - this.lastOriginalAbsoluteLine - 1,
            r = n - this.lastModifiedAbsoluteLine - 1;
          if (i <= 0 || i !== r) {
            e - 1 > this.lastOriginalAbsoluteLine && (this.lastOriginalAbsoluteLine = e - 1), n - 1 > this.lastModifiedAbsoluteLine && (this.lastModifiedAbsoluteLine = n - 1);
            return;
          }
          for (let s = 1; s <= i; s++) this.resultLines.push({
            type: "unchanged",
            content: "",
            originalLineNumber: this.lastOriginalAbsoluteLine + s,
            modifiedLineNumber: this.lastModifiedAbsoluteLine + s,
            isSyntheticUnchanged: !0
          });
          this.lastOriginalAbsoluteLine = e - 1, this.lastModifiedAbsoluteLine = n - 1;
        }
      };
    }
  });
import { useSyncExternalStore as ofk } from "./react-runtime/react/esm-index-production.js";
function afk(t, e) {
  for (const n of [...Dki]) try {
    n(t, e);
  } catch (i) {
    console.error("[diffThemeRegistry] Theme change callback error:", i);
  }
}
function lfk(t) {
  const e = t.name;
  return D7a.has(e) || D7a.add(e), e;
}
function cfk(t, e) {
  t === WGt.themeName && e === WGt.themeType || (WGt = {
    themeName: t,
    themeType: e,
    hasTheme: !0
  }, afk(t, e));
}
function ufk() {
  return WGt.themeName;
}
function dfk() {
  return WGt.themeType;
}
function sXp(t) {
  return Dki.push(t), {
    dispose: () => {
      const e = Dki.indexOf(t);
      e !== -1 && Dki.splice(e, 1);
    }
  };
}
function hfk(t) {
  const e = sXp(t);
  return () => e.dispose();
}
function pfk() {
  return WGt;
}
function mfk() {
  return oXp;
}
function ffk() {
  return ofk(hfk, pfk, mfk);
}
var D7a,
  oXp,
  WGt,
  Dki,
  gfk = L({
    "diffTheme.js"() {
      "use strict";

      E(), D7a = new Set(), oXp = Object.freeze({
        themeName: null,
        themeType: "dark",
        hasTheme: !1
      }), WGt = {
        themeName: null,
        themeType: "dark",
        hasTheme: !1
      }, Dki = [];
    }
  });
function aXp(t) {
  const e = new Date(t);
  return new Date(e.getFullYear(), e.getMonth(), e.getDate());
}
function lXp(t) {
  return Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / uXp;
}
function vfk(t, e) {
  return lXp(t) - lXp(e);
}
function _fk(t, e) {
  return t <= 0 ? "today" : e && t === 1 ? "yesterday" : t <= 7 ? "last7Days" : t <= 30 ? "last30Days" : "older";
}
function bfk(t, e, n = {}) {
  const i = n.includeYesterday ?? !1,
    r = {
      ...cXp,
      ...n.labels
    },
    s = aXp(n.now ?? Date.now()),
    o = i ? ["today", "yesterday", "last7Days", "last30Days", "older"] : ["today", "last7Days", "last30Days", "older"],
    a = new Map();
  for (const l of t) {
    const c = aXp(e(l)),
      u = vfk(s, c),
      d = _fk(u, i),
      h = a.get(d);
    h ? h.push(l) : a.set(d, [l]);
  }
  return o.flatMap(l => {
    const c = a.get(l);
    return !c || c.length === 0 ? [] : [{
      bucket: l,
      label: r[l],
      items: c
    }];
  });
}
var cXp,
  uXp,
  yfk = L({
    "groupByDate.js"() {
      "use strict";

      E(), cXp = {
        today: "Today",
        yesterday: "Yesterday",
        last7Days: "Last 7 days",
        last30Days: "Last 30 days",
        older: "Older"
      }, uXp = 1440 * 60 * 1e3;
    }
  });
function dXp(t) {
  const e = (t ?? "").trim().toLowerCase();
  return e === "" ? $Yr : e;
}
function jYr(t) {
  return dXp(t) === $Yr;
}
var $Yr,
  Sfk = L({
    "model.js"() {
      "use strict";

      E(), $Yr = "default";
    }
  });
import { c as kfk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as wfk } from "./react-runtime/react/esm-index-production.js";
function hXp(t, e) {
  return o$t().tokenize(t, e);
}
function pXp(t, e) {
  return o$t().tokenizeLines(t, e);
}
function mXp(t, e) {
  return o$t().tokenizeStructured(t, e);
}
function Cfk() {
  return o$t().available;
}
function Tfk(t = {}) {
  return t.enabled ?? !0 ? N7a : fXp;
}
function Efk(t, e) {
  const n = kfk(12),
    i = e === void 0 ? !0 : e;
  let r;
  n[0] !== i || n[1] !== t ? (r = i ? lrt(t) : void 0, n[0] = i, n[1] = t, n[2] = r) : r = n[2];
  const s = r;
  let o;
  n[3] !== s ? (o = h => {
    if (s === void 0) return Ifk;
    const p = OUh(h);
    return Kjt(s), p;
  }, n[3] = s, n[4] = o) : o = n[4];
  const a = o;
  let l;
  n[5] !== s ? (l = () => s === void 0 ? void 0 : tFr(s), n[5] = s, n[6] = l) : l = n[6];
  const u = wfk(a, l, gXp);
  let d;
  return n[7] !== i || n[8] !== u || n[9] !== s || n[10] !== t ? (d = !i || s !== void 0 && u === void 0 ? rrt : h => i$t(h, t), n[7] = i, n[8] = u, n[9] = s, n[10] = t, n[11] = d) : d = n[11], d;
}
function Ifk() {}
var N7a,
  fXp,
  gXp,
  xfk = L({
    "useShikiHighlighter.js"() {
      "use strict";

      E(), srt(), Yjt(), qFr(), KFr(), N7a = {
        tokenize: hXp,
        tokenizeLines: pXp,
        tokenizeStructured: mXp,
        tokenizeStructuredSync: i$t,
        isAvailable: !1
      }, Object.defineProperty(N7a, "isAvailable", {
        get: Cfk,
        enumerable: !0,
        configurable: !0
      }), fXp = {
        tokenize: hXp,
        tokenizeLines: pXp,
        tokenizeStructured: mXp,
        tokenizeStructuredSync: i$t,
        isAvailable: !1
      }, gXp = () => {};
    }
  });
import { c as Afk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Rfk(t) {
  const e = Afk(1),
    i = (t === void 0 ? {} : t).enabled ?? !0;
  let r;
  e: {
    if (!i) {
      r = void 0;
      break e;
    }
    let s;
    if (e[0] === Symbol.for("react.memo_cache_sentinel")) {
      const o = new zFr();
      s = a => Kjt(a.language).then(l => l ? o.tokenizeLines(a.language, a.text, a.lineNumbers) : new Map()), e[0] = s;
    } else s = e[0];
    r = s;
  }
  return r;
}
var Pfk = L({
  "useShikiLineTokenizer.js"() {
    "use strict";

    E(), Yjt(), y_a();
  }
});
function HYr(t) {
  return t !== void 0 && Number.isFinite(t) ? t : void 0;
}
function vXp(t) {
  return {
    minutes: HYr(t?.minutes) ?? 0,
    seconds: HYr(t?.seconds) ?? 0
  };
}
function _Xp(t) {
  const e = new Map();
  for (const n of t) !n.artifactPath || !n.annotation || e.set(n.artifactPath, {
    labeledChapters: n.annotation.labeledChapters.map(i => ({
      startTime: vXp(i.startTime),
      label: i.label,
      shouldHide: i.shouldHide
    })),
    thumbnailTimestamp: vXp(n.annotation.thumbnailTimestamp),
    trimStartSeconds: HYr(n.annotation.trimStartSeconds),
    trimEndSeconds: HYr(n.annotation.trimEndSeconds)
  });
  return e;
}
function WYr(t) {
  return t.minutes * 60 + t.seconds;
}
function bXp(t) {
  const e = t?.trimStartSeconds ?? 0,
    n = t?.labeledChapters?.find(i => !i.shouldHide);
  if (n) {
    const i = WYr(n.startTime);
    return Math.max(i, e);
  }
  return Math.max(e, 0);
}
var GGt,
  yXp = L({
    "video-annotations.js"() {
      "use strict";

      E(), GGt = new Map();
    }
  });
function SXp(t) {
  return (t?.labeledChapters ?? []).filter(e => !e.shouldHide).map((e, n) => {
    const i = WYr(e.startTime);
    return {
      id: `chapter-${n}-${i}`,
      timestamp: m2e(i),
      startTimeSeconds: i,
      description: e.label,
      iconType: "none"
    };
  });
}
function L7a(t) {
  return (t?.labeledChapters ?? []).filter(e => !e.shouldHide).map(e => ({
    title: e.label,
    startTime: WYr(e.startTime)
  }));
}
var Mfk = L({
    "video-annotation-player.js"() {
      "use strict";

      E(), Lgi(), yXp();
    }
  }),
  Nki,
  Dfk = L({
    "native-selection.js"() {
      "use strict";

      E(), Nki = class bso {
        static isCollapsed(e) {
          const {
            anchorNode: n,
            focusNode: i
          } = e;
          return n === null || i === null ? !0 : n === i && e.anchorOffset === e.focusOffset;
        }
        static isWithin(e, n) {
          const {
            anchorNode: i,
            focusNode: r
          } = e;
          return i !== null && r !== null && n.contains(i) && n.contains(r);
        }
        static isNonEmptyWithin(e, n) {
          return !bso.isCollapsed(e) && bso.isWithin(e, n);
        }
        static buildRange(e, n) {
          const i = e.ownerDocument.createRange();
          return n && n.isConnected && e.contains(n) ? (i.setStartBefore(n), i.setEndAfter(n), i) : e.isConnected ? (i.selectNodeContents(e), i) : null;
        }
        static scopeToElement(e, n, i) {
          const r = bso.buildRange(n, i);
          return r ? (e.removeAllRanges(), e.addRange(r), !0) : !1;
        }
      };
    }
  });
function kXp(t) {
  const e = t.error?.details?.[0]?.details?.detail;
  if (typeof e == "string") return e;
  const n = t.error?.message;
  return typeof n == "string" && n !== "Error" ? n : null;
}
function O7a(t, e) {
  if (t instanceof Error) try {
    const n = JSON.parse(t.message),
      i = kXp(n);
    if (i) return i;
  } catch {
    if (t.message && t.message !== "Error") return t.message;
  }
  if (typeof t == "object" && t !== null) {
    const n = kXp(t);
    if (n) return n;
  }
  return e;
}
var Nfk = L({
  "extractErrorMessage.js"() {
    "use strict";

    E();
  }
});
function F7a(t) {
  const n = t.replace(/\.git$/i, "").replace(/\/+$/, "").split("/").filter(r => r.length > 0);
  if (n.length === 0) return "";
  if (n.length === 1) return n[0] ?? "";
  const i = n.indexOf("_git");
  return i > 0 && i === n.length - 2 ? `${n[i - 1]}/${n[i + 1]}` : `${n[n.length - 2]}/${n[n.length - 1]}`;
}
function wXp(t) {
  if (!t) return "";
  const e = t.trim();
  if (e.length === 0) return "";
  if (e.startsWith("git@") && e.includes(":")) return F7a(e.slice(e.indexOf(":") + 1));
  try {
    const n = /^https?:\/\//i.test(e) ? e : `https://${e}`;
    return F7a(new URL(n).pathname);
  } catch {
    return F7a(e);
  }
}
function Lfk(t) {
  const e = wXp(t);
  if (e.length === 0) return {
    owner: "",
    name: ""
  };
  const n = e.indexOf("/");
  return n < 0 ? {
    owner: "",
    name: e
  } : {
    owner: e.slice(0, n),
    name: e.slice(n + 1)
  };
}
var Ofk = L({
  "repo-url-display.js"() {
    "use strict";

    E();
  }
});
function CXp(t) {
  return t === "auto" || t === "scroll" || t === "overlay";
}
function Ffk(t) {
  let e = t.parentElement;
  for (; e;) {
    const n = window.getComputedStyle(e);
    if ((CXp(n.overflowY) || CXp(n.overflow)) && e.scrollHeight > e.clientHeight) return e;
    e = e.parentElement;
  }
  return document.scrollingElement instanceof HTMLElement ? document.scrollingElement : null;
}
var Bfk = L({
  "findScrollableAncestor.js"() {
    "use strict";

    E();
  }
});
function cot(t, e, n, i) {
  if (e.trim() === "") return [...t];
  const r = t.map(s => {
    const {
      value: o,
      keywords: a
    } = n(s);
    return {
      item: s,
      score: rC.scoreSingle(o, e, a)
    };
  });
  return r.sort((s, o) => o.score - s.score || (i ? i(s.item, o.item) : 0)), r.map(s => s.item);
}
var Ufk = L({
  "searchRanking.js"() {
    "use strict";

    E(), zga();
  }
});
import { jsx as B7a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as U7a } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as jfk, useContext as $fk, useSyncExternalStore as j7a, useRef as Hfk, useState as Wfk, useCallback as $7a, useEffect as Gfk, useMemo as qfk } from "./react-runtime/react/esm-index-production.js";
import { createPortal as zfk } from "./react-runtime/react-dom/esm-index-production.js";
function qGt(t) {
  return `${t.collectionId}
${t.itemId}`;
}
function Vfk(t, e) {
  return t.length === e.length && t.every((n, i) => qGt(n) === qGt(e[i]));
}
function Kfk() {
  let t = {
      actionVisibility: "visible",
      items: []
    },
    e = new Set();
  const n = new Set(),
    i = () => {
      for (const s of n) s();
    },
    r = s => {
      Vfk(t.items, s) || (t = {
        ...t,
        items: s
      }, e = new Set(s.map(qGt)), i());
    };
  return {
    clear: () => r([]),
    getSnapshot: () => t,
    include: s => {
      e.has(qGt(s)) || r([...t.items, s]);
    },
    isSelected: s => e.has(qGt(s)),
    replace: r,
    select: (s, o) => {
      const a = qGt(s),
        l = e.has(a);
      if (o === "additive") {
        r(l ? t.items.filter(c => qGt(c) !== a) : [...t.items, s]);
        return;
      }
      r(t.items.length === 1 && l ? [] : [s]);
    },
    setActionVisibility: s => {
      t.actionVisibility !== s && (t = {
        ...t,
        actionVisibility: s
      }, i());
    },
    subscribe: s => (n.add(s), () => n.delete(s))
  };
}
function TXp(t) {
  const e = $fk(H7a);
  if (e === null) throw new Error(`CardSelection.${t} must be used within CardSelection.Root`);
  return e;
}
function Yfk(t) {
  const e = U7a(3),
    {
      children: n,
      store: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = B7a(H7a, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function Xfk() {
  const t = TXp("useSnapshot");
  return j7a(t.subscribe, t.getSnapshot);
}
function Qfk(t) {
  const e = U7a(3),
    n = TXp("useItemSelected");
  j7a(n.subscribe, n.getSnapshot);
  let i;
  return e[0] !== t || e[1] !== n ? (i = n.isSelected(t), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
function Zfk(t) {
  return {
    "data-card-selection-collection-id": t,
    "data-card-selection-surface": "true"
  };
}
function Jfk({
  item: t,
  label: e,
  selected: n,
  value: i
}) {
  return {
    "data-card-selection-collection-id": t.collectionId,
    "data-card-selection-item-id": t.itemId,
    "data-card-selection-label": e,
    "data-card-selection-state": n ? "selected" : "unselected",
    "data-card-selection-value": i
  };
}
function EXp(t, e) {
  return {
    left: Math.min(t.x, e.x),
    top: Math.min(t.y, e.y),
    width: Math.abs(t.x - e.x),
    height: Math.abs(t.y - e.y)
  };
}
function IXp(t, e) {
  return t.filter(({
    rect: n
  }) => n.left < e.left + e.width && n.left + n.width > e.left && n.top < e.top + e.height && n.top + n.height > e.top).map(n => n.item);
}
function egk() {
  return {
    rect: null,
    portalTarget: null,
    listeners: new Set()
  };
}
function xXp(t, e) {
  t.rect = e;
  for (const n of t.listeners) n();
}
function tgk(t) {
  const e = U7a(11),
    {
      store: n
    } = t;
  let i;
  e[0] !== n.listeners ? (i = c => (n.listeners.add(c), () => n.listeners.delete(c)), e[0] = n.listeners, e[1] = i) : i = e[1];
  let r;
  e[2] !== n.rect ? (r = () => n.rect, e[2] = n.rect, e[3] = r) : r = e[3];
  const s = j7a(i, r);
  if (s === null || n.portalTarget === null) return null;
  let o;
  e[4] !== s ? (o = yn(W7a.overlay, W7a.rect(s)), e[4] = s, e[5] = o) : o = e[5];
  let a;
  e[6] !== o ? (a = B7a("div", {
    "data-component": "card-selection-marquee",
    ...o
  }), e[6] = o, e[7] = a) : a = e[7];
  let l;
  return e[8] !== n.portalTarget || e[9] !== a ? (l = zfk(a, n.portalTarget), e[8] = n.portalTarget, e[9] = a, e[10] = l) : l = e[10], l;
}
function ngk(t, e) {
  const n = e.defaultView?.Element;
  return n !== void 0 && t instanceof n ? t : null;
}
function igk({
  collectionId: t,
  store: e
}) {
  const n = Hfk(null),
    [i] = Wfk(egk),
    r = $7a(() => {
      const l = n.current;
      l !== null && (n.current = null, l.dispose(), l.dragging && (l.doc.body.style.userSelect = l.previousBodyUserSelect), xXp(i, null));
    }, [i]);
  Gfk(() => r, [r]);
  const s = $7a(l => {
      const c = n.current;
      if (c === null) return;
      if (l.buttons === 0) {
        r();
        return;
      }
      if (!c.dragging) {
        if (Math.max(Math.abs(l.clientX - c.startX), Math.abs(l.clientY - c.startY)) < AXp) return;
        c.dragging = !0, c.candidates = [...c.container.querySelectorAll(`[data-card-selection-collection-id="${CSS.escape(t)}"][data-card-selection-item-id]`)].map(h => ({
          item: {
            collectionId: t,
            itemId: h.getAttribute("data-card-selection-item-id") ?? ""
          },
          rect: h.getBoundingClientRect()
        })), c.previousBodyUserSelect = c.doc.body.style.userSelect, c.doc.body.style.userSelect = "none", c.doc.defaultView?.getSelection()?.removeAllRanges();
      }
      const u = EXp({
        x: c.startX,
        y: c.startY
      }, {
        x: l.clientX,
        y: l.clientY
      });
      xXp(i, u), e.replace(IXp(c.candidates, u));
    }, [t, r, i, e]),
    o = $7a(l => {
      if (l.button !== 0 || n.current !== null) return;
      const c = ngk(l.target, l.currentTarget.ownerDocument),
        u = l.currentTarget.ownerDocument.defaultView?.HTMLElement;
      if (c === null || c.closest("[data-card-selection-item-id], a, button, input, textarea, [role='button'], [role='menu'], [data-radix-popper-content-wrapper]") !== null || u !== void 0 && c instanceof u && c.isContentEditable) return;
      e.clear();
      const d = l.currentTarget,
        h = d.ownerDocument,
        p = h.defaultView;
      i.portalTarget = h.body;
      const f = () => {
        h.removeEventListener("pointermove", s), h.removeEventListener("pointerup", r), h.removeEventListener("pointercancel", r), p?.removeEventListener("blur", r);
      };
      n.current = {
        container: d,
        doc: h,
        startX: l.clientX,
        startY: l.clientY,
        dragging: !1,
        candidates: [],
        previousBodyUserSelect: "",
        dispose: f
      }, h.addEventListener("pointermove", s), h.addEventListener("pointerup", r), h.addEventListener("pointercancel", r), p?.addEventListener("blur", r);
    }, [r, s, i, e]),
    a = qfk(() => B7a(tgk, {
      store: i
    }), [i]);
  return {
    onPointerDown: o,
    overlay: a
  };
}
var AXp,
  H7a,
  W7a,
  RXp,
  rgk = L({
    "CardSelection.js"() {
      "use strict";

      E(), Za(), AXp = 4, H7a = jfk(null), W7a = {
        overlay: {
          kVAEAm: "ui-ixxii4",
          kY2c9j: "ui-11uqc5h",
          kfzvcC: "ui-47corl",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-c7gpuc",
          k26BEO: "ui-lca7l4",
          kL6WhQ: "ui-vgqpvx",
          kaZRDh: "ui-12iwwwz",
          kWkggS: "ui-gsjhps",
          $$css: !0
        },
        rect: t => [{
          kbCHJM: t.left != null ? "ui-gq9j65" : t.left,
          k87sOh: t.top != null ? "ui-jbys53" : t.top,
          kzqmXN: t.width != null ? "ui-5lhr3w" : t.width,
          kZKoxP: t.height != null ? "ui-16ye13r" : t.height,
          $$css: !0
        }, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.left),
          "--x-top": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.top),
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.width),
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.height)
        }]
      }, RXp = {
        Root: Yfk
      };
    }
  });
import { jsx as MB, jsxs as oCt, Fragment as sgk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as GYr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as PXp, useContext as MXp, Children as ogk, useId as DXp, useRef as NXp, useState as agk, useCallback as Lki } from "./react-runtime/react/esm-index-production.js";
function G7a(t) {
  const e = MXp(z7a);
  if (e === null) throw new Error(`Kanban.${t} must be used within Kanban.Root`);
  return e;
}
function qYr(t) {
  const e = MXp(V7a);
  if (e === null) throw new Error(`Kanban.${t} must be used within Kanban.Column`);
  return e;
}
function lgk(t) {
  const e = Math.max(t, 3);
  return `calc((100% - ${(e - 1) * LXp + OXp}px) / ${e})`;
}
function cgk(t) {
  const e = GYr(16),
    {
      "aria-label": n,
      canMoveCard: i,
      children: r,
      contentInset: s,
      onCardMove: o
    } = t,
    a = s === void 0 ? "none" : s;
  let l;
  e[0] !== r ? (l = ogk.count(r), e[0] = r, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== i || e[3] !== c || e[4] !== o ? (u = {
    canMoveCard: i,
    columnCount: c,
    onCardMove: o
  }, e[2] = i, e[3] = c, e[4] = o, e[5] = u) : u = e[5];
  const d = a === "page" && Q_e.pageColumns;
  let h;
  e[6] !== d ? (h = [Q_e.columns, d], e[6] = d, e[7] = h) : h = e[7];
  let p;
  e[8] !== n || e[9] !== r || e[10] !== a || e[11] !== h ? (p = MB(lwa, {
    children: MB(Uf, {
      "aria-label": n,
      contentStyle: h,
      "data-component": "kanban-root",
      "data-content-inset": a,
      direction: "horizontal",
      rootStyle: Q_e.root,
      scrollPadding: 0,
      scrollbarVisibility: "hover",
      viewportStyle: Q_e.viewport,
      children: r
    })
  }), e[8] = n, e[9] = r, e[10] = a, e[11] = h, e[12] = p) : p = e[12];
  let f;
  return e[13] !== u || e[14] !== p ? (f = MB(z7a, {
    value: u,
    children: p
  }), e[13] = u, e[14] = p, e[15] = f) : f = e[15], f;
}
function ugk(t) {
  const e = GYr(13),
    {
      children: n,
      id: i
    } = t,
    {
      columnCount: r
    } = G7a("Column"),
    s = DXp();
  let o;
  e[0] !== s || e[1] !== i ? (o = {
    columnId: i,
    headingId: s
  }, e[0] = s, e[1] = i, e[2] = o) : o = e[2];
  let a;
  e[3] !== r ? (a = yn(Q_e.column, Q_e.columnBasis(lgk(r))), e[3] = r, e[4] = a) : a = e[4];
  let l;
  e[5] !== n || e[6] !== s || e[7] !== i || e[8] !== a ? (l = MB("section", {
    "aria-labelledby": s,
    "data-component": "kanban-column",
    "data-kanban-column-id": i,
    ...a,
    children: n
  }), e[5] = n, e[6] = s, e[7] = i, e[8] = a, e[9] = l) : l = e[9];
  let c;
  return e[10] !== o || e[11] !== l ? (c = MB(V7a, {
    value: o,
    children: l
  }), e[10] = o, e[11] = l, e[12] = c) : c = e[12], c;
}
function dgk(t) {
  const e = GYr(22),
    {
      count: n,
      emphasis: i,
      icon: r,
      label: s,
      tone: o
    } = t,
    a = o === void 0 ? "default" : o,
    {
      headingId: l
    } = qYr("ColumnHeader");
  let c;
  e[0] !== a ? (c = yn(Q_e.columnGlyph, zYr[a]), e[0] = a, e[1] = c) : c = e[1];
  let u;
  e[2] !== r || e[3] !== a ? (u = r === void 0 ? a === "blue" ? MB(swe, {
    shape: "sine_3x3",
    size: "xs"
  }) : MB($t, {
    "aria-hidden": !0,
    name: a === "green" ? "git-pull-request" : "circle-dashed",
    size: "sm"
  }) : MB($t, {
    "aria-hidden": !0,
    color: r.color,
    name: r.name,
    size: "sm"
  }), e[2] = r, e[3] = a, e[4] = u) : u = e[4];
  let d;
  e[5] !== c || e[6] !== u || e[7] !== a ? (d = MB("span", {
    "aria-hidden": !0,
    "data-kanban-tone": a,
    ...c,
    children: u
  }), e[5] = c, e[6] = u, e[7] = a, e[8] = d) : d = e[8];
  let h;
  e[9] !== i || e[10] !== a ? (h = yn(Q_e.columnTitleRow, i === "neutral" && Q_e.neutralTitle, i === "tone" && zYr[a]), e[9] = i, e[10] = a, e[11] = h) : h = e[11];
  let p;
  e[12] !== n ? (p = n === void 0 || n === 0 ? null : oCt(sgk, {
    children: [" ", MB(Jt, {
      numeric: !0,
      rootStyle: Q_e.columnCount,
      size: "sm",
      weight: "regular",
      children: n
    })]
  }), e[12] = n, e[13] = p) : p = e[13];
  let f;
  e[14] !== l || e[15] !== s || e[16] !== h || e[17] !== p ? (f = oCt(Jt, {
    "aria-level": 2,
    as: "div",
    id: l,
    role: "heading",
    size: "sm",
    weight: "regular",
    ...h,
    children: [s, p]
  }), e[14] = l, e[15] = s, e[16] = h, e[17] = p, e[18] = f) : f = e[18];
  let g;
  return e[19] !== d || e[20] !== f ? (g = oCt("header", {
    "data-component": "kanban-column-header",
    className: "ui-78zum5 ui-3zvfii ui-2lah0s ui-6s0dn4 ui-ehausa ui-f6zju3 ui-1yxiud8 ui-cnij5n ui-yab65l",
    children: [d, f]
  }), e[19] = d, e[20] = f, e[21] = g) : g = e[21], g;
}