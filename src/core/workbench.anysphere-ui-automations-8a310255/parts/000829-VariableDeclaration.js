var pLe = Te({
    "diff-lines.ts"() {
      "use strict";

      RSi(), i(nbe, "splitLogicalLines"), i(EGt, "normalizeLineEndings"), i(A$r, "computeInlineChanges"), i(T$r, "diffLinesInternal"), i($$r, "diffLines"), i(I$r, "collapseWhitespaceOnlyChanges"), i(N$r, "toSplitRenderItems"), i(AGt, "toSplitRenderEntries"), i(ad, "isCollapsedRegion"), i(R$r, "collapseUnchangedRegions");
    }
  }),
  TGt,
  E$,
  M$r,
  P$r = Te({
    "line-range-set.ts"() {
      "use strict";

      TGt = class lU {
        constructor(e = []) {
          this._ranges = lU._normalize(e);
        }
        static empty() {
          return M$r;
        }
        get ranges() {
          return this._ranges;
        }
        get isEmpty() {
          return this._ranges.length === 0;
        }
        contains(e) {
          for (const [a, s] of this._ranges) {
            if (e < a) return !1;
            if (e <= s) return !0;
          }
          return !1;
        }
        withRange(e) {
          return this.union(new lU([e]));
        }
        union(e) {
          if (e.isEmpty) return this;
          if (this.isEmpty) return e;
          const a = [],
            s = this._ranges,
            l = e._ranges;
          let u = 0,
            p = 0;
          const m = i(b => {
            const g = a[a.length - 1];
            if (g && b[0] <= g[1] + 1) {
              b[1] > g[1] && (a[a.length - 1] = [g[0], b[1]]);
              return;
            }
            a.push(b);
          }, "pushOrExtend");
          for (; u < s.length && p < l.length;) s[u][0] <= l[p][0] ? (m(s[u]), u++) : (m(l[p]), p++);
          for (; u < s.length;) m(s[u++]);
          for (; p < l.length;) m(l[p++]);
          return lU._fromSortedDisjoint(a);
        }
        keepConnectedTo(e) {
          if (this.isEmpty || e.isEmpty) return lU.empty();
          const a = [],
            s = this._ranges,
            l = e._ranges;
          let u = 0;
          for (const [p, m] of s) {
            for (; u < l.length && l[u][1] + 1 < p;) u++;
            const b = l[u];
            b && b[0] <= m + 1 && a.push([p, m]);
          }
          return lU._fromSortedDisjoint(a);
        }
        equals(e) {
          if (this === e) return !0;
          if (this._ranges.length !== e._ranges.length) return !1;
          for (let a = 0; a < this._ranges.length; a++) if (this._ranges[a][0] !== e._ranges[a][0] || this._ranges[a][1] !== e._ranges[a][1]) return !1;
          return !0;
        }
        toArray() {
          return this._ranges.map(([e, a]) => [e, a]);
        }
        static _fromSortedDisjoint(e) {
          const a = new lU();
          return a._ranges = e, a;
        }
        static _normalize(e) {
          const a = [];
          for (const l of e) {
            const u = l[0],
              p = l[1];
            if (!Number.isFinite(u) || !Number.isFinite(p)) continue;
            const m = Math.min(u, p),
              b = Math.max(u, p);
            a.push([m, b]);
          }
          if (a.length === 0) return [];
          a.sort((l, u) => l[0] - u[0] || l[1] - u[1]);
          const s = [];
          for (const [l, u] of a) {
            const p = s[s.length - 1];
            p && l <= p[1] + 1 ? u > p[1] && (s[s.length - 1] = [p[0], u]) : s.push([l, u]);
          }
          return s;
        }
      }, i(TGt, "LineRangeSet"), E$ = TGt, M$r = new E$();
    }
  }),
  $Gt,
  IQ,
  MSi = Te({
    "diff-reveal-ranges.ts"() {
      "use strict";

      pLe(), P$r(), $Gt = class ite {
        constructor() {}
        static autoRevealRanges(e) {
          const a = [];
          for (const s of e) {
            if (ad(s.item)) continue;
            const l = s.item.originalLineNumber;
            l !== void 0 && a.push([l, l]);
          }
          return new E$(a);
        }
        static pruneToConnected(e, a) {
          return e.keepConnectedTo(a);
        }
        static toExpansionOffsets(e, a, s) {
          const l = new Map();
          if (a.isEmpty) return l;
          for (const u of e) {
            if (!ad(u.item)) continue;
            const p = u.item,
              m = ite._offsetForRegion(p, a, s);
            (m.fromTop > 0 || m.fromBottom > 0) && l.set(u.key, m);
          }
          return l;
        }
        static revealedRangeForExpand(e, a, s, l, u) {
          const p = ite._offsetForRegion(e, s, a),
            m = e.linesStartIndex,
            b = e.linesEndIndex,
            g = Math.min(m + p.fromTop, b),
            _ = Math.max(b - p.fromBottom, g);
          if (_ <= g) return;
          let k, x;
          return l === "up" ? (k = g, x = Math.min(g + u, _)) : (x = _, k = Math.max(_ - u, g)), ite._originalRangeOfLineSpan(a, k, x);
        }
        static _offsetForRegion(e, a, s) {
          const l = e.linesStartIndex,
            u = e.linesEndIndex;
          if (l < 0 || u > s.length || l >= u) return {
            fromTop: 0,
            fromBottom: 0
          };
          let p = 0;
          for (; l + p < u && ite._isRevealed(s[l + p], a);) p++;
          let m = 0;
          for (; u - 1 - m >= l + p && ite._isRevealed(s[u - 1 - m], a);) m++;
          return {
            fromTop: p,
            fromBottom: m
          };
        }
        static _isRevealed(e, a) {
          return e.originalLineNumber !== void 0 && a.contains(e.originalLineNumber);
        }
        static _originalRangeOfLineSpan(e, a, s) {
          let l, u;
          for (let p = a; p < s; p++) {
            const m = e[p]?.originalLineNumber;
            m !== void 0 && ((l === void 0 || m < l) && (l = m), (u === void 0 || m > u) && (u = m));
          }
          if (!(l === void 0 || u === void 0)) return [l, u];
        }
      }, i($Gt, "DiffRevealRanges"), IQ = $Gt;
    }
  }),
  mLe,
  IGt,
  NGt,
  rbe,
  ibe,
  fLe,
  j$r,
  L$r,
  RGt,
  MGt,
  PGt,
  jGt,
  D$r = Te({
    "diff-word-wrap.ts"() {
      "use strict";

      mLe = 9, IGt = 32, NGt = 0, rbe = 1, ibe = 2, fLe = 3, j$r = "([{\u2018\u201C\u3008\u300A\u300C\u300E\u3010\u3014\uFF08\uFF3B\uFF5B\uFF62\xA3\xA5\uFF04\uFFE1\uFFE5+\uFF0B", L$r = " 	})]?|/&.,;\xA2\xB0\u2032\u2033\u2030\u2103\u3001\u3002\uFF61\uFF64\uFFE0\uFF0C\uFF0E\uFF1A\uFF1B\uFF1F\uFF01\uFF05\u30FB\uFF65\u309D\u309E\u30FD\u30FE\u30FC\u30A1\u30A3\u30A5\u30A7\u30A9\u30C3\u30E3\u30E5\u30E7\u30EE\u30F5\u30F6\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308E\u3095\u3096\u31F0\u31F1\u31F2\u31F3\u31F4\u31F5\u31F6\u31F7\u31F8\u31F9\u31FA\u31FB\u31FC\u31FD\u31FE\u31FF\u3005\u303B\uFF67\uFF68\uFF69\uFF6A\uFF6B\uFF6C\uFF6D\uFF6E\uFF6F\uFF70\u201D\u3009\u300B\u300D\u300F\u3011\u3015\uFF09\uFF3D\uFF5D\uFF63", RGt = new Uint8Array(256), MGt = new Map();
      for (const r of [{
        chars: j$r,
        charClass: rbe
      }, {
        chars: L$r,
        charClass: ibe
      }]) for (let e = 0; e < r.chars.length; e++) {
        const a = r.chars.charCodeAt(e);
        a < 256 ? RGt[a] = r.charClass : MGt.set(a, r.charClass);
      }
      PGt = class vj {
        constructor(e) {
          this._cache = new Map(), this._config = e;
        }
        infoFor(e) {
          let a = this._cache.get(e);
          return a === void 0 && (a = this._computeLineWrapInfo(e), this._cache.set(e, a)), a;
        }
        rowCountFor(e) {
          return this.infoFor(e)?.breakOffsets.length ?? 1;
        }
        rowCountForPair(e, a) {
          return Math.max(e !== void 0 ? this.rowCountFor(e) : 1, a !== void 0 ? this.rowCountFor(a) : 1);
        }
        static splitTokensAtBreakOffsets(e, a) {
          const s = [];
          let l = [],
            u = 0,
            p = a[0];
          for (const m of e) {
            let b = m;
            for (; b.col + b.content.length > p && u < a.length - 1;) {
              const g = p - b.col;
              g > 0 && l.push({
                ...b,
                content: b.content.slice(0, g)
              }), s.push(l), l = [], b = {
                ...b,
                content: b.content.slice(Math.max(g, 0)),
                col: p
              }, u++, p = a[u];
            }
            l.push(b);
          }
          for (s.push(l); s.length < a.length;) s.push([]);
          return s;
        }
        _computeLineWrapInfo(e) {
          const {
              wrapColumns: a
            } = this._config,
            s = e.length;
          if (a < 1 || s <= 1) return null;
          const l = this._computeWrappedIndentColumns(e),
            u = a - l,
            p = [];
          let m = 0,
            b = 0,
            g = a,
            _ = vj._classifyChar(e.charCodeAt(0)),
            k = this._computeCharColumns(e.charCodeAt(0), 0),
            x = 1;
          vj._isHighSurrogate(e.charCodeAt(0)) && (k += 1, _ = vj._classifyChar(e.charCodeAt(1)), x++);
          for (let C = x; C < s; C++) {
            const E = C,
              A = e.charCodeAt(C);
            let $, I;
            vj._isHighSurrogate(A) ? (C++, $ = NGt, I = 2) : ($ = vj._classifyChar(A), I = this._computeCharColumns(A, k)), vj._canBreak(_, A, $) && (m = E, b = k), k += I, k > g && ((m === 0 || k - b > u) && (m = E, b = k - I), p.push(m), g = b + u, m = 0), _ = $;
          }
          return p.length === 0 ? null : (p.push(s), {
            breakOffsets: p,
            indentColumns: l
          });
        }
        _computeWrappedIndentColumns(e) {
          const {
            tabSize: a,
            wrapColumns: s,
            columnsForFullWidthChar: l
          } = this._config;
          let u = -1;
          for (let m = 0; m < e.length; m++) {
            const b = e.charCodeAt(m);
            if (b !== IGt && b !== mLe) {
              u = m;
              break;
            }
          }
          if (u === -1) return 0;
          let p = 0;
          for (let m = 0; m < u; m++) p += e.charCodeAt(m) === mLe ? a - p % a : 1;
          return p += a - p % a, p + l > s ? 0 : p;
        }
        _computeCharColumns(e, a) {
          const {
            tabSize: s,
            columnsForFullWidthChar: l
          } = this._config;
          return e === mLe ? s - a % s : vj._isFullWidthCharacter(e) || e < 32 ? l : 1;
        }
        static _classifyChar(e) {
          return e < 256 ? RGt[e] : e >= 12352 && e <= 12543 || e >= 13312 && e <= 19903 || e >= 19968 && e <= 40959 ? fLe : MGt.get(e) ?? NGt;
        }
        static _canBreak(e, a, s) {
          return a !== IGt && (e === ibe && s !== ibe || e !== rbe && s === rbe || e === fLe && s !== ibe || s === fLe && e !== rbe);
        }
        static _isHighSurrogate(e) {
          return e >= 55296 && e <= 56319;
        }
        static _isFullWidthCharacter(e) {
          return e >= 11904 && e <= 55215 || e >= 63744 && e <= 64255 || e >= 65281 && e <= 65374;
        }
      }, i(PGt, "DiffWrapLayout"), jGt = PGt;
    }
  }),
  LGt,
  F$r = Te({
    "DefaultDiff.constants.ts"() {
      "use strict";

      LGt = 20;
    }
  });
function DGt({
  split: r,
  hideScrollbar: e
}) {
  return [Ta.root, Q$r.selectionGlassModes, r && Ta.rootSplit, e && Ta.rootHideScrollbar];
}
function FGt({
  wordWrap: r,
  inSplitPane: e
}) {
  return [Ta.content, e && Ta.contentInSplitPane, r && !e && Ta.contentWordWrap, r && e && Ta.contentInSplitPaneWordWrap];
}
function O$r() {
  return Ta.interactiveRow;
}
function OGt() {
  return Ta.selectionEndSentinel;
}
function abe() {
  return Ta.lineContentInteraction;
}
function zGt() {
  return Ta.lineCodeArea;
}
function BGt() {
  return Ta.lineCodeColumn;
}
function qGt() {
  return Ta.splitCellCodeArea;
}
function UGt() {
  return Ta.selectionRail;
}
function z$r({
  placement: r,
  dragActive: e
}) {
  return [Ta.addLine, r === "gutter" ? Ta.addLineInGutter : Ta.addLineInLineContentInteraction, e && Ta.addLineDragActive];
}
function B$r() {
  return Ta.selectionOverlayDock;
}
function GGt({
  type: r,
  rangeSelected: e
}) {
  return [Ta.line, r === "added" && Ta.lineAdded, r === "removed" && Ta.lineRemoved, r === "unchanged" && Ta.lineUnchanged, e && Ta.lineRangeSelected];
}
function obe({
  type: r,
  rangeSelected: e
}) {
  return [Ta.indicatorStrip, r === "added" && Ta.indicatorStripAdded, r === "removed" && Ta.indicatorStripRemoved, r === "unchanged" && Ta.indicatorStripUnchanged, e && Ta.indicatorStripRangeSelected];
}
function sbe({
  type: r,
  rangeSelected: e,
  withIndicatorStrip: a
}) {
  return [Ta.gutter, r === "added" && Ta.gutterAdded, r === "removed" && Ta.gutterRemoved, e && Ta.gutterRangeSelected, a && Ta.gutterWithIndicatorStrip];
}
function cbe({
  dataType: r
}) {
  return [Ta.lineNumber, r === "added" && Ta.lineNumberAdded, r === "removed" && Ta.lineNumberRemoved];
}
function WGt({
  type: r
}) {
  return [Ta.lineIndicator, r === "added" && Ta.lineIndicatorAdded, r === "removed" && Ta.lineIndicatorRemoved, r === "unchanged" && Ta.lineIndicatorUnchanged];
}
function NQ() {
  return Ta.lineContent;
}
function q$r() {
  return Ta.wrapRow;
}
function U$r() {
  return Ta.wrapMeasureHost;
}
function G$r() {
  return Ta.wrapMeasureContent;
}
function lbe({
  type: r,
  runStart: e = !1,
  runEnd: a = !1
}) {
  return [r === "added" && Ta.inlineAdded, r === "removed" && Ta.inlineRemoved, e && Ta.inlineRunStart, a && Ta.inlineRunEnd];
}
function W$r({
  noButtons: r,
  presentation: e = "default"
}) {
  return [Ta.separator, r && Ta.separatorNoButtons, e === "unified-diff" ? J$r : null, e === "unified-diff" ? Ta.separatorUnifiedDiff : null];
}
function H$r() {
  return Ta.separatorButtons;
}
function V$r(r = "default") {
  return [Ta.expandBtn, r === "unified-diff" ? Ta.expandBtnUnifiedDiff : null];
}
function Z$r() {
  return Ta.expandBtnSecondIcon;
}
function K$r({
  noButtons: r,
  presentation: e = "default",
  clickable: a = !1
}) {
  return [Ta.separatorText, a && Ta.separatorTextClickable, r && Ta.separatorTextNoButtons, e === "unified-diff" ? Ta.separatorTextUnifiedDiff : null];
}
function X$r() {
  return Ta.separatorCopyText;
}
function Y$r() {
  return Ta.splitPanes;
}
function HGt({
  second: r
}) {
  return [Ta.splitPane, r && Ta.splitPaneSecond];
}
function hLe({
  type: r,
  rangeSelected: e
}) {
  return [Ta.splitCell, r === "added" && Ta.splitCellAdded, r === "removed" && Ta.splitCellRemoved, r === "unchanged" && Ta.splitCellUnchanged, r === "empty" && Ta.splitCellEmpty, e && Ta.splitCellRangeSelected];
}
var J$r,
  Ta,
  Q$r,
  VGt = Te({
    "DefaultDiff.stylex.ts"() {
      "use strict";

      J$r = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Ta = {
        root: {
          "--ui-default-diff-gutter-added-bg": "ui-1bkrhuk",
          "--ui-default-diff-gutter-removed-bg": "ui-rqtsq7",
          "--ui-default-diff-add-line-bg": "ui-1812uqj",
          "--ui-default-diff-add-line-bg-hover": "ui-l1gr8d",
          "--ui-default-diff-add-line-fg": "ui-efzgt5",
          "--ui-default-diff-indicator-strip-width": "ui-wwd467",
          "--ui-default-diff-selection-accent": "ui-17fcito",
          "--ui-default-diff-selection-fill": "ui-1d0hdp5",
          "--shiki-foreground": "ui-o9w7m5",
          "--shiki-background": "ui-17ewauw",
          "--shiki-token-constant": "ui-1vakzcb",
          "--shiki-token-string": "ui-105xmc4",
          "--shiki-token-comment": "ui-1nsav61",
          "--shiki-token-keyword": "ui-1jxofbz",
          "--shiki-token-parameter": "ui-947h55",
          "--shiki-token-function": "ui-ta7kcf",
          "--shiki-token-string-expression": "ui-1iagb1a",
          "--shiki-token-punctuation": "ui-ez8t0j",
          "--shiki-token-link": "ui-i2wo5x",
          "--shiki-token-tag": "ui-1iq2d2k",
          "--shiki-token-attribute": "ui-1qoclnz",
          "--shiki-token-property": "ui-k609h7",
          "--shiki-token-type": "ui-1rqnq8e",
          "--shiki-token-variable": "ui-19gwdp1",
          "--shiki-token-class": "ui-1yfyyyg",
          "--shiki-token-language-variable": "ui-1apie5d",
          "--shiki-token-constant-variable": "ui-dcvkk1",
          kGuDYH: "ui-9yov5k",
          kLWn49: "ui-x9zy6v",
          kWkggS: "ui-1ua6jya",
          kVQacm: "ui-ysyzu8 ui-eows6o",
          ktR8K2: "ui-1m21r4p ui-p2l4zm",
          k7Eaqz: "ui-czaask",
          k9g6sI: "ui-12h1iku",
          kVAEAm: "ui-1n2onr6",
          kKi2Bq: "ui-1ie2jly",
          k63SB2: "ui-1lfj9qp",
          kMv6JI: "ui-13r5tfd",
          kTbvmy: "ui-1ae953e",
          kRy68h: "ui-lyjj67",
          kj9KPH: "ui-16ubotg",
          kfwr9L: "ui-1r78c1o",
          kkURRu: "ui-1ec4kj6",
          kHoCq: "ui-wrx0i0",
          kbCeVP: "ui-1m5zhuh",
          kdP7tU: "ui-1r0z31j",
          $$css: !0
        },
        rootSplit: {
          kXHlph: "ui-6ikm8r",
          $$css: !0
        },
        rootHideScrollbar: {
          k5wCbM: "ui-1rohswg",
          kOuLrU: "ui-fk6m8",
          kBDiHx: "ui-jx87ck",
          kBM8BC: "ui-1yqm8si",
          $$css: !0
        },
        content: {
          k7Eaqz: "ui-gqtt45",
          kzqmXN: "ui-ezivpi",
          ktR8K2: "ui-awy1a7",
          $$css: !0
        },
        contentInSplitPane: {
          kzqmXN: "ui-ezivpi",
          k7Eaqz: "ui-gqtt45",
          $$css: !0
        },
        contentWordWrap: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        contentInSplitPaneWordWrap: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        virtualGroupWrapper: {
          k7Eaqz: "ui-gqtt45",
          $$css: !0
        },
        interactiveRow: {
          k7Eaqz: "ui-euugli",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          $$css: !0
        },
        selectionEndSentinel: {
          kVAEAm: "ui-10l6tqk",
          kbCHJM: "ui-u96u03",
          krVfgx: "ui-1ey2m1c",
          kzqmXN: "ui-1i1rx1s",
          kZKoxP: "ui-jm9jq1",
          kfzvcC: "ui-47corl",
          k33iCy: "ui-lshs6z",
          $$css: !0
        },
        lineContentInteraction: {
          kVAEAm: "ui-1n2onr6",
          kAzted: "ui-1iyz3w5",
          kE3dHu: "ui-1o7kk3e",
          $$css: !0
        },
        lineCodeArea: {
          kVAEAm: "ui-1n2onr6",
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-1iyz3w5",
          $$css: !0
        },
        splitCellCodeArea: {
          kVAEAm: "ui-1n2onr6",
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-1iyz3w5",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          $$css: !0
        },
        selectionRail: {
          kVAEAm: "ui-10l6tqk",
          kbCHJM: "ui-u96u03",
          k87sOh: "ui-13vifvy",
          krVfgx: "ui-1ey2m1c",
          kzqmXN: "ui-fo62xy",
          koQZXg: "ui-h9i6ac",
          kWkggS: "ui-ps6xog",
          kfzvcC: "ui-47corl",
          kY2c9j: "ui-1vjfegm",
          $$css: !0
        },
        addLine: {
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          k1ekBW: "ui-1oy24xj",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6ekqhr",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-1xp8n7a",
          kZKoxP: "ui-mix8c7",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kB7OPa: "ui-9f619",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1v8p93f",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-he5wa1",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-16stqrj",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1g4hjc",
          kaIpWk: "ui-1e1y6u3",
          kWkggS: "ui-xwxdou ui-1jop7of",
          kMwMTN: "ui-178m7tq ui-jy4ym8",
          kkrTdU: "ui-1ypdohk",
          k7Eaqz: "ui-16xo4sp",
          kAzted: "ui-vrgn94",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kjBf7l: "ui-1uczgqu",
          kfSwDN: "ui-87ps6o",
          kFalU9: "ui-ggy1nq",
          kGVxlE: "ui-1gnnqk1 ui-dhjx8s",
          $$css: !0
        },
        addLineInGutter: {
          kVAEAm: "ui-10l6tqk",
          kCIrl2: "ui-3m8u43",
          k87sOh: "ui-wa60dl",
          k3aq6I: "ui-147yg2k",
          kY2c9j: "ui-zkaem6",
          $$css: !0
        },
        addLineInLineContentInteraction: {
          kVAEAm: "ui-10l6tqk",
          kbCHJM: "ui-u96u03",
          k87sOh: "ui-wa60dl",
          k3aq6I: "ui-11lhmoz",
          kY2c9j: "ui-1u8a7rm",
          $$css: !0
        },
        addLineDragActive: {
          kWkggS: "ui-15lwf7d ui-1jop7of",
          kMwMTN: "ui-178m7tq ui-jy4ym8",
          kLZC3w: "ui-1v8p93f",
          k26BEO: "ui-he5wa1",
          kL6WhQ: "ui-16stqrj",
          kaZRDh: "ui-1g4hjc",
          $$css: !0
        },
        selectionOverlayDock: {
          kVAEAm: "ui-ixxii4",
          kY2c9j: "ui-2hst0z",
          k1xSpc: "ui-78zum5",
          kjj79g: "ui-1nhvcw1",
          kGNEyG: "ui-1cy8zhl",
          kfzvcC: "ui-47corl",
          kMv6JI: "ui-1uri0iu",
          kGuDYH: "ui-e9klto",
          kWEQwT: "ui-1uwxlpi",
          $$css: !0
        },
        line: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-gqtt45",
          kAzted: "ui-1iyz3w5",
          kkrTdU: "ui-3ygebv",
          kzqmXN: "ui-4797dd",
          $$css: !0
        },
        lineAdded: {
          kWkggS: "ui-7ujl8",
          $$css: !0
        },
        lineRemoved: {
          kWkggS: "ui-33yaiu",
          $$css: !0
        },
        lineUnchanged: {
          kWkggS: "ui-jbqb8w",
          $$css: !0
        },
        lineRangeSelected: {
          kWkggS: "ui-5t4rjw",
          $$css: !0
        },
        lineCodeColumn: {
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1qjc9v5",
          $$css: !0
        },
        indicatorStrip: {
          "--ui-default-diff-indicator-strip-accent": "ui-1gcuhq5",
          "--ui-default-diff-indicator-strip-mask-overlay": "ui-17w197m",
          kzqmXN: "ui-1wgc7vq",
          kmuXW: "ui-2lah0s",
          kVAEAm: "ui-7wzq59",
          kbCHJM: "ui-u96u03",
          kY2c9j: "ui-htitgo",
          kHBbk8: "ui-c8icb0",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          kFcpXp: "ui-xx281p",
          km8f2m: "ui-kk1bqk",
          kxmVGU: "ui-2hztxu",
          k3DiCg: "ui-1tf4kw8",
          kLkRvE: "ui-1reom5w",
          k5JduY: "ui-1s928wv",
          kwXMNM: "ui-1j6awrg",
          kv0HGH: "ui-arstr8",
          kloYau: "ui-2q1x1w",
          kDVEDD: "ui-itxdhh",
          ks3ayO: "ui-i2kt3z",
          $$css: !0
        },
        indicatorStripAdded: {
          "--ui-default-diff-indicator-strip-accent": "ui-1t0b4fv",
          "--ui-default-diff-indicator-strip-mask-overlay": "ui-1gm8odu",
          $$css: !0
        },
        indicatorStripRemoved: {
          "--ui-default-diff-indicator-strip-accent": "ui-rihwer",
          "--ui-default-diff-indicator-strip-mask-overlay": "ui-ki0zuy",
          $$css: !0
        },
        indicatorStripUnchanged: {
          "--ui-default-diff-indicator-strip-accent": "ui-1gcuhq5",
          $$css: !0
        },
        indicatorStripRangeSelected: {
          "--ui-default-diff-indicator-strip-mask-overlay": "ui-1jxdov6",
          $$css: !0
        },
        gutter: {
          "--ui-default-diff-gutter-mask-overlay": "ui-vl1cw5",
          k1xSpc: "ui-78zum5",
          kmuXW: "ui-2lah0s",
          kVAEAm: "ui-7wzq59",
          kbCHJM: "ui-u96u03",
          kY2c9j: "ui-htitgo",
          kHBbk8: "ui-c8icb0",
          kfSwDN: "ui-87ps6o",
          kpe85a: "ui-g31tg3",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          kFcpXp: "ui-xx281p",
          kxmVGU: "ui-2hztxu",
          km8f2m: "ui-kk1bqk",
          k3DiCg: "ui-7g4mb3",
          kLkRvE: "ui-1reom5w",
          $$css: !0
        },
        gutterAdded: {
          "--ui-default-diff-gutter-mask-overlay": "ui-98yst8",
          $$css: !0
        },
        gutterRemoved: {
          "--ui-default-diff-gutter-mask-overlay": "ui-v1sdmu",
          $$css: !0
        },
        gutterRangeSelected: {
          "--ui-default-diff-gutter-mask-overlay": "ui-5xub3g",
          $$css: !0
        },
        gutterWithIndicatorStrip: {
          kbCHJM: "ui-azf7cp",
          $$css: !0
        },
        lineNumber: {
          kB7OPa: "ui-9f619",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          k7Eaqz: "ui-bdddet",
          k9WMMc: "ui-1hr2gdg",
          kE3dHu: "ui-43mhey",
          kpe85a: "ui-g31tg3",
          kMwMTN: "ui-4b2ntj",
          kcqcaj: "ui-ss6m8b",
          kGuDYH: "ui-rtx26z",
          $$css: !0
        },
        lineNumberAdded: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        lineNumberRemoved: {
          kMwMTN: "ui-r243le",
          $$css: !0
        },
        lineIndicator: {
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          kzqmXN: "ui-6jxa94",
          k9WMMc: "ui-2b8uid",
          k63SB2: "ui-1udw6p6",
          kGuDYH: "ui-rtx26z",
          $$css: !0
        },
        lineIndicatorAdded: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        lineIndicatorRemoved: {
          kMwMTN: "ui-r243le",
          $$css: !0
        },
        lineIndicatorUnchanged: {
          kMwMTN: "ui-19co3pv",
          $$css: !0
        },
        lineContent: {
          kUk6DE: "ui-98rzlu ui-1n02r1g",
          k7Eaqz: "ui-19tdh6i",
          kzqmXN: "ui-4797dd",
          kE3dHu: "ui-yab65l",
          khDVqt: "ui-1sdyfia",
          kVQacm: "ui-1rea2x4",
          kfSwDN: "ui-1hx0egp",
          kkrTdU: "ui-1cwcwzf",
          kMwMTN: "ui-lgbajd",
          $$css: !0
        },
        wrapRow: {
          k1xSpc: "ui-1lliihq",
          kAzted: "ui-1iyz3w5",
          $$css: !0
        },
        wrapMeasureHost: {
          kZKoxP: "ui-qtp20y",
          kVQacm: "ui-b3r6kr",
          k33iCy: "ui-lshs6z",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        wrapMeasureContent: {
          ktR8K2: "ui-41o525",
          $$css: !0
        },
        inlineAdded: {
          kWkggS: "ui-1yuwqdv",
          $$css: !0
        },
        inlineRemoved: {
          kWkggS: "ui-1u7hp1c",
          $$css: !0
        },
        inlineRunStart: {
          kIxVMA: "ui-bz76h1",
          kqGeR4: "ui-13y6hh2",
          $$css: !0
        },
        inlineRunEnd: {
          ksF3WI: "ui-1hit6pf",
          kYm2EN: "ui-16ac3fq",
          $$css: !0
        },
        separator: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1qjc9v5",
          kOIVth: "ui-137clkk",
          kVAEAm: "ui-7wzq59",
          kbCHJM: "ui-u96u03",
          kzqmXN: "ui-zfn7dr",
          kB7OPa: "ui-9f619",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          $$css: !0
        },
        separatorNoButtons: {
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-yab65l",
          $$css: !0
        },
        separatorUnifiedDiff: {
          kE3dHu: "ui-1o7kk3e",
          $$css: !0
        },
        separatorButtons: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kmuXW: "ui-2lah0s",
          kfSwDN: "ui-87ps6o",
          kOIVth: "ui-12mrbbr",
          kIxVMA: "ui-1njmyyh",
          ksF3WI: "ui-1a2w583",
          kYm2EN: "ui-jppbhk",
          kqGeR4: "ui-famn59",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        expandBtn: {
          k1xSpc: "ui-78zum5",
          kUk6DE: "ui-98rzlu",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kLKAdn: "ui-493x5y",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-b6dno7",
          kE3dHu: "ui-yab65l",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kaIpWk: "ui-2u8bby",
          kWkggS: "ui-i07v4r ui-qjnua1",
          kMwMTN: "ui-4b2ntj ui-7gh5u8",
          kkrTdU: "ui-1ypdohk",
          kLWn49: "ui-14ju556",
          $$css: !0
        },
        expandBtnUnifiedDiff: {
          kWkggS: "ui-1ciwos8 ui-qjnua1 ui-1v5rij2",
          kMwMTN: "ui-1lbmi28 ui-5408cx ui-40iptt",
          $$css: !0
        },
        expandBtnSecondIcon: {
          keoZOQ: "ui-1198e8h",
          $$css: !0
        },
        separatorText: {
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kfSwDN: "ui-87ps6o",
          kMv6JI: "ui-1uri0iu",
          kGuDYH: "ui-e9klto",
          kMwMTN: "ui-4b2ntj",
          khDVqt: "ui-uxw1ft",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-yab65l",
          kWkggS: "ui-i07v4r",
          kIxVMA: "ui-1ia1hqs",
          ksF3WI: "ui-y7i79c",
          kYm2EN: "ui-1talola",
          kqGeR4: "ui-frllxf",
          $$css: !0
        },
        separatorTextClickable: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kkrTdU: "ui-1ypdohk",
          k9WMMc: "ui-1yc453h",
          kVVagm: "ui-ln7xf2",
          kysU6D: "ui-jyslct",
          kMwMTN: "ui-4b2ntj ui-xs50az",
          $$css: !0
        },
        separatorTextNoButtons: {
          kIxVMA: "ui-1njmyyh",
          ksF3WI: "ui-y7i79c",
          kYm2EN: "ui-1talola",
          kqGeR4: "ui-famn59",
          $$css: !0
        },
        separatorTextUnifiedDiff: {
          kWkggS: "ui-1ciwos8 ui-1v5rij2",
          kMwMTN: "ui-4b2ntj ui-ku2uwt",
          $$css: !0
        },
        separatorCopyText: {
          kVAEAm: "ui-10l6tqk",
          kzqmXN: "ui-1i1rx1s",
          kZKoxP: "ui-jm9jq1",
          keoZOQ: "ui-1y332i5",
          km5ZXQ: "ui-1y7amh",
          k1K539: "ui-1jyxor1",
          koQZXg: "ui-h9i6ac",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kVQacm: "ui-b3r6kr",
          kMcinP: "ui-zpqnlu",
          khDVqt: "ui-1sdyfia",
          kfSwDN: "ui-1hx0egp",
          kfzvcC: "ui-47corl",
          k87sOh: "ui-13vifvy",
          kbCHJM: "ui-u96u03",
          $$css: !0
        },
        splitPanes: {
          k1xSpc: "ui-78zum5",
          kAzted: "ui-1t2pt76",
          $$css: !0
        },
        splitPane: {
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-w2csxc",
          kORKVm: "ui-1s73dr8",
          k9g6sI: "ui-12h1iku",
          $$css: !0
        },
        splitPaneSecond: {
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          $$css: !0
        },
        splitCell: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-gqtt45",
          kAzted: "ui-1iyz3w5",
          $$css: !0
        },
        splitCellEmpty: {
          kKwaWg: "ui-vcj5ei",
          kgSjnq: "ui-1rwge4c",
          $$css: !0
        },
        splitCellAdded: {
          kWkggS: "ui-7ujl8",
          $$css: !0
        },
        splitCellRemoved: {
          kWkggS: "ui-33yaiu",
          $$css: !0
        },
        splitCellUnchanged: {
          kWkggS: "ui-jbqb8w",
          $$css: !0
        },
        splitCellRangeSelected: {
          kWkggS: "ui-5t4rjw",
          $$css: !0
        }
      }, Q$r = {
        selectionGlassModes: {
          kTmGcn: "ui-wj00fd",
          klwCJS: "ui-kqw14w",
          kKAdYi: "ui-1mctwj1",
          k1l4EB: "ui-19w981l",
          $$css: !0
        }
      }, i(DGt, "defaultDiffRootStyleForProps"), i(FGt, "defaultDiffContentStyleForProps"), i(O$r, "defaultDiffInteractiveRowStyle"), i(OGt, "defaultDiffSelectionEndSentinelStyle"), i(abe, "defaultDiffLineContentInteractionStyle"), i(zGt, "defaultDiffLineCodeAreaStyle"), i(BGt, "defaultDiffLineCodeColumnStyle"), i(qGt, "defaultDiffSplitCellCodeAreaStyle"), i(UGt, "defaultDiffSelectionRailStyle"), i(z$r, "defaultDiffAddLineStyleForProps"), i(B$r, "defaultDiffSelectionOverlayDockStyle"), i(GGt, "defaultDiffLineStyleForProps"), i(obe, "defaultDiffIndicatorStripStyleForProps"), i(sbe, "defaultDiffGutterStyleForProps"), i(cbe, "defaultDiffLineNumberStyleForProps"), i(WGt, "defaultDiffLineIndicatorStyleForProps"), i(NQ, "defaultDiffLineContentStyle"), i(q$r, "defaultDiffWrapRowStyle"), i(U$r, "defaultDiffWrapMeasureHostStyle"), i(G$r, "defaultDiffWrapMeasureContentStyle"), i(lbe, "defaultDiffInlineHighlightStyleForProps"), i(W$r, "defaultDiffSeparatorStyleForProps"), i(H$r, "defaultDiffSeparatorButtonsStyle"), i(V$r, "defaultDiffExpandBtnStyle"), i(Z$r, "defaultDiffExpandBtnSecondIconStyle"), i(K$r, "defaultDiffSeparatorTextStyleForProps"), i(X$r, "defaultDiffSeparatorCopyTextStyle"), i(Y$r, "defaultDiffSplitPanesStyle"), i(HGt, "defaultDiffSplitPaneStyleForProps"), i(hLe, "defaultDiffSplitCellStyleForProps");
    }
  });
function eIr(r) {
  return {
    wrapColumns: Math.max(rIr, Math.floor(r.contentWidthPx / r.charWidthPx)),
    columnsForFullWidthChar: Math.round(r.columnsForFullWidthChar * 100) / 100
  };
}
function ZGt(r) {
  const e = RVn(15),
    {
      enabled: a,
      tabSize: s,
      viewMode: l,
      showLineNumbers: u,
      showPlusMinus: p,
      showAccentStrip: m,
      interactionEnabled: b
    } = r,
    [g, _] = Yfi(null);
  let k;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (k = i(R => {
    const M = eIr(R);
    _(P => P && P.wrapColumns === M.wrapColumns && P.columnsForFullWidthChar === M.columnsForFullWidthChar ? P : M);
  }, "t1"), e[0] = k) : k = e[0];
  const x = k;
  let C;
  e: {
    if (!a || !g) {
      C = null;
      break e;
    }
    let R;
    if (e[1] !== g.columnsForFullWidthChar || e[2] !== g.wrapColumns || e[3] !== s) {
      const M = {
        wrapColumns: g.wrapColumns,
        tabSize: s,
        columnsForFullWidthChar: g.columnsForFullWidthChar
      };
      R = new jGt(M), e[1] = g.columnsForFullWidthChar, e[2] = g.wrapColumns, e[3] = s, e[4] = R;
    } else R = e[4];
    C = R;
  }
  const E = C;
  let A;
  e[5] !== a || e[6] !== b || e[7] !== m || e[8] !== u || e[9] !== p || e[10] !== l ? (A = a ? aC(iIr, {
    interactionEnabled: b,
    onMetrics: x,
    showAccentStrip: m,
    showLineNumbers: u,
    showPlusMinus: p,
    viewMode: l
  }) : null, e[5] = a, e[6] = b, e[7] = m, e[8] = u, e[9] = p, e[10] = l, e[11] = A) : A = e[11];
  const $ = A;
  let I;
  return e[12] !== $ || e[13] !== E ? (I = {
    wrapLayout: E,
    measureRow: $
  }, e[12] = $, e[13] = E, e[14] = I) : I = e[14], I;
}