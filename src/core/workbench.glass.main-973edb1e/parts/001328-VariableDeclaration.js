var VWe,
  F9r,
  fSa,
  M5e = L({
    "diff-lines.js"() {
      "use strict";

      E(), VX1(), VWe = 2e4, F9r = 2e3, fSa = {
        additions: 0,
        deletions: 0
      };
    }
  }),
  dQh,
  hQh,
  pQh,
  D5e,
  mQh,
  B9r = L({
    "line-range-set.js"() {
      "use strict";

      E(), dQh = Object.defineProperty, hQh = (t, e, n) => e in t ? dQh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, pQh = (t, e, n) => hQh(t, typeof e != "symbol" ? e + "" : e, n), D5e = class eln {
        constructor(e = []) {
          pQh(this, "_ranges"), this._ranges = eln._normalize(e);
        }
        static empty() {
          return mQh;
        }
        get ranges() {
          return this._ranges;
        }
        get isEmpty() {
          return this._ranges.length === 0;
        }
        contains(e) {
          for (const [n, i] of this._ranges) {
            if (e < n) return !1;
            if (e <= i) return !0;
          }
          return !1;
        }
        withRange(e) {
          return this.union(new eln([e]));
        }
        union(e) {
          if (e.isEmpty) return this;
          if (this.isEmpty) return e;
          const n = [],
            i = this._ranges,
            r = e._ranges;
          let s = 0,
            o = 0;
          const a = l => {
            const c = n[n.length - 1];
            if (c && l[0] <= c[1] + 1) {
              l[1] > c[1] && (n[n.length - 1] = [c[0], l[1]]);
              return;
            }
            n.push(l);
          };
          for (; s < i.length && o < r.length;) i[s][0] <= r[o][0] ? (a(i[s]), s++) : (a(r[o]), o++);
          for (; s < i.length;) a(i[s++]);
          for (; o < r.length;) a(r[o++]);
          return eln._fromSortedDisjoint(n);
        }
        keepConnectedTo(e) {
          if (this.isEmpty || e.isEmpty) return eln.empty();
          const n = [],
            i = this._ranges,
            r = e._ranges;
          let s = 0;
          for (const [o, a] of i) {
            for (; s < r.length && r[s][1] + 1 < o;) s++;
            const l = r[s];
            l && l[0] <= a + 1 && n.push([o, a]);
          }
          return eln._fromSortedDisjoint(n);
        }
        equals(e) {
          if (this === e) return !0;
          if (this._ranges.length !== e._ranges.length) return !1;
          for (let n = 0; n < this._ranges.length; n++) if (this._ranges[n][0] !== e._ranges[n][0] || this._ranges[n][1] !== e._ranges[n][1]) return !1;
          return !0;
        }
        toArray() {
          return this._ranges.map(([e, n]) => [e, n]);
        }
        static _fromSortedDisjoint(e) {
          const n = new eln();
          return n._ranges = e, n;
        }
        static _normalize(e) {
          const n = [];
          for (const r of e) {
            const s = r[0],
              o = r[1];
            if (!Number.isFinite(s) || !Number.isFinite(o)) continue;
            const a = Math.min(s, o),
              l = Math.max(s, o);
            n.push([a, l]);
          }
          if (n.length === 0) return [];
          n.sort((r, s) => r[0] - s[0] || r[1] - s[1]);
          const i = [];
          for (const [r, s] of n) {
            const o = i[i.length - 1];
            o && r <= o[1] + 1 ? s > o[1] && (i[i.length - 1] = [o[0], s]) : i.push([r, s]);
          }
          return i;
        }
      }, mQh = new D5e();
    }
  }),
  Kkt,
  gSa = L({
    "diff-reveal-ranges.js"() {
      "use strict";

      E(), M5e(), B9r(), Kkt = class EGn {
        constructor() {}
        static autoRevealRanges(e) {
          const n = [];
          for (const i of e) {
            if (kw(i.item)) continue;
            const r = i.item.originalLineNumber;
            r !== void 0 && n.push([r, r]);
          }
          return new D5e(n);
        }
        static pruneToConnected(e, n) {
          return e.keepConnectedTo(n);
        }
        static toExpansionOffsets(e, n, i) {
          const r = new Map();
          if (n.isEmpty) return r;
          for (const s of e) {
            if (!kw(s.item)) continue;
            const o = s.item,
              a = EGn._offsetForRegion(o, n, i);
            (a.fromTop > 0 || a.fromBottom > 0) && r.set(s.key, a);
          }
          return r;
        }
        static revealedRangeForExpand(e, n, i, r, s) {
          const o = EGn._offsetForRegion(e, i, n),
            a = e.linesStartIndex,
            l = e.linesEndIndex,
            c = Math.min(a + o.fromTop, l),
            u = Math.max(l - o.fromBottom, c);
          if (u <= c) return;
          let d, h;
          return r === "up" ? (d = c, h = Math.min(c + s, u)) : (h = u, d = Math.max(u - s, c)), EGn._originalRangeOfLineSpan(n, d, h);
        }
        static _offsetForRegion(e, n, i) {
          const r = e.linesStartIndex,
            s = e.linesEndIndex;
          if (r < 0 || s > i.length || r >= s) return {
            fromTop: 0,
            fromBottom: 0
          };
          let o = 0;
          for (; r + o < s && EGn._isRevealed(i[r + o], n);) o++;
          let a = 0;
          for (; s - 1 - a >= r + o && EGn._isRevealed(i[s - 1 - a], n);) a++;
          return {
            fromTop: o,
            fromBottom: a
          };
        }
        static _isRevealed(e, n) {
          return e.originalLineNumber !== void 0 && n.contains(e.originalLineNumber);
        }
        static _originalRangeOfLineSpan(e, n, i) {
          let r, s;
          for (let o = n; o < i; o++) {
            const a = e[o]?.originalLineNumber;
            a !== void 0 && ((r === void 0 || a < r) && (r = a), (s === void 0 || a > s) && (s = a));
          }
          if (!(r === void 0 || s === void 0)) return [r, s];
        }
      };
    }
  }),
  fQh,
  gQh,
  vSa,
  U9r,
  _Sa,
  bSa,
  Sgi,
  kgi,
  j9r,
  vQh,
  _Qh,
  ySa,
  SSa,
  kSa,
  bQh = L({
    "diff-word-wrap.js"() {
      "use strict";

      E(), fQh = Object.defineProperty, gQh = (t, e, n) => e in t ? fQh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, vSa = (t, e, n) => gQh(t, typeof e != "symbol" ? e + "" : e, n), U9r = 9, _Sa = 32, bSa = 0, Sgi = 1, kgi = 2, j9r = 3, vQh = "([{\u2018\u201C\u3008\u300A\u300C\u300E\u3010\u3014\uFF08\uFF3B\uFF5B\uFF62\xA3\xA5\uFF04\uFFE1\uFFE5+\uFF0B", _Qh = " 	})]?|/&.,;\xA2\xB0\u2032\u2033\u2030\u2103\u3001\u3002\uFF61\uFF64\uFFE0\uFF0C\uFF0E\uFF1A\uFF1B\uFF1F\uFF01\uFF05\u30FB\uFF65\u309D\u309E\u30FD\u30FE\u30FC\u30A1\u30A3\u30A5\u30A7\u30A9\u30C3\u30E3\u30E5\u30E7\u30EE\u30F5\u30F6\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308E\u3095\u3096\u31F0\u31F1\u31F2\u31F3\u31F4\u31F5\u31F6\u31F7\u31F8\u31F9\u31FA\u31FB\u31FC\u31FD\u31FE\u31FF\u3005\u303B\uFF67\uFF68\uFF69\uFF6A\uFF6B\uFF6C\uFF6D\uFF6E\uFF6F\uFF70\u201D\u3009\u300B\u300D\u300F\u3011\u3015\uFF09\uFF3D\uFF5D\uFF63", ySa = new Uint8Array(256), SSa = new Map();
      for (const t of [{
        chars: vQh,
        charClass: Sgi
      }, {
        chars: _Qh,
        charClass: kgi
      }]) for (let e = 0; e < t.chars.length; e++) {
        const n = t.chars.charCodeAt(e);
        n < 256 ? ySa[n] = t.charClass : SSa.set(n, t.charClass);
      }
      kSa = class NLt {
        constructor(e) {
          vSa(this, "_config"), vSa(this, "_cache", new Map()), this._config = e;
        }
        infoFor(e) {
          let n = this._cache.get(e);
          return n === void 0 && (n = this._computeLineWrapInfo(e), this._cache.set(e, n)), n;
        }
        rowCountFor(e) {
          return this.infoFor(e)?.breakOffsets.length ?? 1;
        }
        rowCountForPair(e, n) {
          return Math.max(e !== void 0 ? this.rowCountFor(e) : 1, n !== void 0 ? this.rowCountFor(n) : 1);
        }
        static splitTokensAtBreakOffsets(e, n) {
          const i = [];
          let r = [],
            s = 0,
            o = n[0];
          for (const a of e) {
            let l = a;
            for (; l.col + l.content.length > o && s < n.length - 1;) {
              const c = o - l.col;
              c > 0 && r.push({
                ...l,
                content: l.content.slice(0, c)
              }), i.push(r), r = [], l = {
                ...l,
                content: l.content.slice(Math.max(c, 0)),
                col: o
              }, s++, o = n[s];
            }
            r.push(l);
          }
          for (i.push(r); i.length < n.length;) i.push([]);
          return i;
        }
        _computeLineWrapInfo(e) {
          const {
              wrapColumns: n
            } = this._config,
            i = e.length;
          if (n < 1 || i <= 1) return null;
          const r = this._computeWrappedIndentColumns(e),
            s = n - r,
            o = [];
          let a = 0,
            l = 0,
            c = n,
            u = NLt._classifyChar(e.charCodeAt(0)),
            d = this._computeCharColumns(e.charCodeAt(0), 0),
            h = 1;
          NLt._isHighSurrogate(e.charCodeAt(0)) && (d += 1, u = NLt._classifyChar(e.charCodeAt(1)), h++);
          for (let p = h; p < i; p++) {
            const f = p,
              g = e.charCodeAt(p);
            let _, b;
            NLt._isHighSurrogate(g) ? (p++, _ = bSa, b = 2) : (_ = NLt._classifyChar(g), b = this._computeCharColumns(g, d)), NLt._canBreak(u, g, _) && (a = f, l = d), d += b, d > c && ((a === 0 || d - l > s) && (a = f, l = d - b), o.push(a), c = l + s, a = 0), u = _;
          }
          return o.length === 0 ? null : (o.push(i), {
            breakOffsets: o,
            indentColumns: r
          });
        }
        _computeWrappedIndentColumns(e) {
          const {
            tabSize: n,
            wrapColumns: i,
            columnsForFullWidthChar: r
          } = this._config;
          let s = -1;
          for (let a = 0; a < e.length; a++) {
            const l = e.charCodeAt(a);
            if (l !== _Sa && l !== U9r) {
              s = a;
              break;
            }
          }
          if (s === -1) return 0;
          let o = 0;
          for (let a = 0; a < s; a++) o += e.charCodeAt(a) === U9r ? n - o % n : 1;
          return o += n - o % n, o + r > i ? 0 : o;
        }
        _computeCharColumns(e, n) {
          const {
            tabSize: i,
            columnsForFullWidthChar: r
          } = this._config;
          return e === U9r ? i - n % i : NLt._isFullWidthCharacter(e) || e < 32 ? r : 1;
        }
        static _classifyChar(e) {
          return e < 256 ? ySa[e] : e >= 12352 && e <= 12543 || e >= 13312 && e <= 19903 || e >= 19968 && e <= 40959 ? j9r : SSa.get(e) ?? bSa;
        }
        static _canBreak(e, n, i) {
          return n !== _Sa && (e === kgi && i !== kgi || e !== Sgi && i === Sgi || e === j9r && i !== kgi || i === j9r && e !== Sgi);
        }
        static _isHighSurrogate(e) {
          return e >= 55296 && e <= 56319;
        }
        static _isFullWidthCharacter(e) {
          return e >= 11904 && e <= 55215 || e >= 63744 && e <= 64255 || e >= 65281 && e <= 65374;
        }
      };
    }
  }),
  Ekn,
  $9r = L({
    "DefaultDiff.constants.js"() {
      "use strict";

      E(), Ekn = 20;
    }
  });
function yQh({
  split: t,
  hideScrollbar: e
}) {
  return [ov.root, PQh.selectionGlassModes, t && ov.rootSplit, e && ov.rootHideScrollbar];
}
function SQh({
  wordWrap: t,
  inSplitPane: e
}) {
  return [ov.content, e && ov.contentInSplitPane, t && !e && ov.contentWordWrap, t && e && ov.contentInSplitPaneWordWrap];
}
function XX1() {
  return ov.virtualGroupWrapper;
}
function QX1() {
  return ov.interactiveRow;
}
function kQh() {
  return ov.selectionEndSentinel;
}
function H9r() {
  return ov.lineContentInteraction;
}
function wQh() {
  return ov.lineCodeArea;
}
function CQh() {
  return ov.lineCodeColumn;
}
function TQh() {
  return ov.splitCellCodeArea;
}
function EQh() {
  return ov.selectionRail;
}
function ZX1({
  placement: t,
  dragActive: e
}) {
  return [ov.addLine, t === "gutter" ? ov.addLineInGutter : ov.addLineInLineContentInteraction, e && ov.addLineDragActive];
}
function JX1() {
  return ov.selectionOverlayDock;
}
function IQh({
  type: t,
  rangeSelected: e
}) {
  return [ov.line, t === "added" && ov.lineAdded, t === "removed" && ov.lineRemoved, t === "unchanged" && ov.lineUnchanged, e && ov.lineRangeSelected];
}
function W9r({
  type: t,
  rangeSelected: e
}) {
  return [ov.indicatorStrip, t === "added" && ov.indicatorStripAdded, t === "removed" && ov.indicatorStripRemoved, t === "unchanged" && ov.indicatorStripUnchanged, e && ov.indicatorStripRangeSelected];
}
function G9r({
  type: t,
  rangeSelected: e,
  withIndicatorStrip: n
}) {
  return [ov.gutter, t === "added" && ov.gutterAdded, t === "removed" && ov.gutterRemoved, e && ov.gutterRangeSelected, n && ov.gutterWithIndicatorStrip];
}
function q9r({
  dataType: t
}) {
  return [ov.lineNumber, t === "added" && ov.lineNumberAdded, t === "removed" && ov.lineNumberRemoved];
}
function xQh({
  type: t
}) {
  return [ov.lineIndicator, t === "added" && ov.lineIndicatorAdded, t === "removed" && ov.lineIndicatorRemoved, t === "unchanged" && ov.lineIndicatorUnchanged];
}
function wgi() {
  return ov.lineContent;
}
function eQ1() {
  return ov.wrapRow;
}
function tQ1() {
  return ov.wrapMeasureHost;
}
function nQ1() {
  return ov.wrapMeasureContent;
}
function z9r({
  type: t,
  runStart: e = !1,
  runEnd: n = !1
}) {
  return [t === "added" && ov.inlineAdded, t === "removed" && ov.inlineRemoved, e && ov.inlineRunStart, n && ov.inlineRunEnd];
}
function iQ1({
  noButtons: t,
  presentation: e = "default"
}) {
  return [ov.separator, t && ov.separatorNoButtons, e === "unified-diff" ? RQh : null, e === "unified-diff" ? ov.separatorUnifiedDiff : null];
}
function rQ1() {
  return ov.separatorButtons;
}
function sQ1(t = "default") {
  return [ov.expandBtn, t === "unified-diff" ? ov.expandBtnUnifiedDiff : null];
}
function oQ1() {
  return ov.expandBtnSecondIcon;
}
function aQ1({
  noButtons: t,
  presentation: e = "default",
  clickable: n = !1
}) {
  return [ov.separatorText, n && ov.separatorTextClickable, t && ov.separatorTextNoButtons, e === "unified-diff" ? ov.separatorTextUnifiedDiff : null];
}
function lQ1() {
  return ov.separatorCopyText;
}
function cQ1() {
  return ov.splitPanes;
}
function AQh({
  second: t
}) {
  return [ov.splitPane, t && ov.splitPaneSecond];
}
function wSa({
  type: t,
  rangeSelected: e
}) {
  return [ov.splitCell, t === "added" && ov.splitCellAdded, t === "removed" && ov.splitCellRemoved, t === "unchanged" && ov.splitCellUnchanged, t === "empty" && ov.splitCellEmpty, e && ov.splitCellRangeSelected];
}
var RQh,
  ov,
  PQh,
  V9r = L({
    "DefaultDiff.stylex.js"() {
      "use strict";

      E(), RQh = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, ov = {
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
      }, PQh = {
        selectionGlassModes: {
          kTmGcn: "ui-wj00fd",
          klwCJS: "ui-kqw14w",
          kKAdYi: "ui-1mctwj1",
          k1l4EB: "ui-19w981l",
          $$css: !0
        }
      };
    }
  });
import { jsx as N5e, jsxs as K9r } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as MQh } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as uQ1, useRef as DQh, useState as dQ1 } from "./react-runtime/react/esm-index-production.js";
function hQ1(t) {
  return {
    wrapColumns: Math.max(OQh, Math.floor(t.contentWidthPx / t.charWidthPx)),
    columnsForFullWidthChar: Math.round(t.columnsForFullWidthChar * 100) / 100
  };
}
function CSa(t) {
  const e = MQh(15),
    {
      enabled: n,
      tabSize: i,
      viewMode: r,
      showLineNumbers: s,
      showPlusMinus: o,
      showAccentStrip: a,
      interactionEnabled: l
    } = t,
    [c, u] = dQ1(null);
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = y => {
    const S = hQ1(y);
    u(k => k && k.wrapColumns === S.wrapColumns && k.columnsForFullWidthChar === S.columnsForFullWidthChar ? k : S);
  }, e[0] = d) : d = e[0];
  const h = d;
  let p;
  e: {
    if (!n || !c) {
      p = null;
      break e;
    }
    let y;
    if (e[1] !== c.columnsForFullWidthChar || e[2] !== c.wrapColumns || e[3] !== i) {
      const S = {
        wrapColumns: c.wrapColumns,
        tabSize: i,
        columnsForFullWidthChar: c.columnsForFullWidthChar
      };
      y = new kSa(S), e[1] = c.columnsForFullWidthChar, e[2] = c.wrapColumns, e[3] = i, e[4] = y;
    } else y = e[4];
    p = y;
  }
  const f = p;
  let g;
  e[5] !== n || e[6] !== l || e[7] !== a || e[8] !== s || e[9] !== o || e[10] !== r ? (g = n ? N5e(FQh, {
    interactionEnabled: l,
    onMetrics: h,
    showAccentStrip: a,
    showLineNumbers: s,
    showPlusMinus: o,
    viewMode: r
  }) : null, e[5] = n, e[6] = l, e[7] = a, e[8] = s, e[9] = o, e[10] = r, e[11] = g) : g = e[11];
  const _ = g;
  let b;
  return e[12] !== _ || e[13] !== f ? (b = {
    wrapLayout: f,
    measureRow: _
  }, e[12] = _, e[13] = f, e[14] = b) : b = e[14], b;
}