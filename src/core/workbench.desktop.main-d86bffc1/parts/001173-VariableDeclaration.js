var X2i,
  Z2i,
  fDs,
  j4e = W({
    "diff-lines.js"() {
      "use strict";

      I(), MBf(), X2i = 2e4, Z2i = 2e3, fDs = {
        additions: 0,
        deletions: 0
      };
    }
  }),
  Rql,
  Mql,
  Dql,
  V4e,
  Pql,
  Lql = W({
    "line-range-set.js"() {
      "use strict";

      I(), Rql = Object.defineProperty, Mql = (e, t, n) => t in e ? Rql(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, Dql = (e, t, n) => Mql(e, typeof t != "symbol" ? t + "" : t, n), V4e = class KDt {
        constructor(t = []) {
          Dql(this, "_ranges"), this._ranges = KDt._normalize(t);
        }
        static empty() {
          return Pql;
        }
        get ranges() {
          return this._ranges;
        }
        get isEmpty() {
          return this._ranges.length === 0;
        }
        contains(t) {
          for (const [n, i] of this._ranges) {
            if (t < n) return !1;
            if (t <= i) return !0;
          }
          return !1;
        }
        withRange(t) {
          return this.union(new KDt([t]));
        }
        union(t) {
          if (t.isEmpty) return this;
          if (this.isEmpty) return t;
          const n = [],
            i = this._ranges,
            r = t._ranges;
          let s = 0,
            o = 0;
          const a = c => {
            const l = n[n.length - 1];
            if (l && c[0] <= l[1] + 1) {
              c[1] > l[1] && (n[n.length - 1] = [l[0], c[1]]);
              return;
            }
            n.push(c);
          };
          for (; s < i.length && o < r.length;) i[s][0] <= r[o][0] ? (a(i[s]), s++) : (a(r[o]), o++);
          for (; s < i.length;) a(i[s++]);
          for (; o < r.length;) a(r[o++]);
          return KDt._fromSortedDisjoint(n);
        }
        keepConnectedTo(t) {
          if (this.isEmpty || t.isEmpty) return KDt.empty();
          const n = [],
            i = this._ranges,
            r = t._ranges;
          let s = 0;
          for (const [o, a] of i) {
            for (; s < r.length && r[s][1] + 1 < o;) s++;
            const c = r[s];
            c && c[0] <= a + 1 && n.push([o, a]);
          }
          return KDt._fromSortedDisjoint(n);
        }
        equals(t) {
          if (this === t) return !0;
          if (this._ranges.length !== t._ranges.length) return !1;
          for (let n = 0; n < this._ranges.length; n++) if (this._ranges[n][0] !== t._ranges[n][0] || this._ranges[n][1] !== t._ranges[n][1]) return !1;
          return !0;
        }
        toArray() {
          return this._ranges.map(([t, n]) => [t, n]);
        }
        static _fromSortedDisjoint(t) {
          const n = new KDt();
          return n._ranges = t, n;
        }
        static _normalize(t) {
          const n = [];
          for (const r of t) {
            const s = r[0],
              o = r[1];
            if (!Number.isFinite(s) || !Number.isFinite(o)) continue;
            const a = Math.min(s, o),
              c = Math.max(s, o);
            n.push([a, c]);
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
      }, Pql = new V4e();
    }
  }),
  _8t,
  OBf = W({
    "diff-reveal-ranges.js"() {
      "use strict";

      I(), j4e(), Lql(), _8t = class qan {
        constructor() {}
        static autoRevealRanges(t) {
          const n = [];
          for (const i of t) {
            if ($E(i.item)) continue;
            const r = i.item.originalLineNumber;
            r !== void 0 && n.push([r, r]);
          }
          return new V4e(n);
        }
        static pruneToConnected(t, n) {
          return t.keepConnectedTo(n);
        }
        static toExpansionOffsets(t, n, i) {
          const r = new Map();
          if (n.isEmpty) return r;
          for (const s of t) {
            if (!$E(s.item)) continue;
            const o = s.item,
              a = qan._offsetForRegion(o, n, i);
            (a.fromTop > 0 || a.fromBottom > 0) && r.set(s.key, a);
          }
          return r;
        }
        static revealedRangeForExpand(t, n, i, r, s) {
          const o = qan._offsetForRegion(t, i, n),
            a = t.linesStartIndex,
            c = t.linesEndIndex,
            l = Math.min(a + o.fromTop, c),
            u = Math.max(c - o.fromBottom, l);
          if (u <= l) return;
          let h, p;
          return r === "up" ? (h = l, p = Math.min(l + s, u)) : (p = u, h = Math.max(u - s, l)), qan._originalRangeOfLineSpan(n, h, p);
        }
        static _offsetForRegion(t, n, i) {
          const r = t.linesStartIndex,
            s = t.linesEndIndex;
          if (r < 0 || s > i.length || r >= s) return {
            fromTop: 0,
            fromBottom: 0
          };
          let o = 0;
          for (; r + o < s && qan._isRevealed(i[r + o], n);) o++;
          let a = 0;
          for (; s - 1 - a >= r + o && qan._isRevealed(i[s - 1 - a], n);) a++;
          return {
            fromTop: o,
            fromBottom: a
          };
        }
        static _isRevealed(t, n) {
          return t.originalLineNumber !== void 0 && n.contains(t.originalLineNumber);
        }
        static _originalRangeOfLineSpan(t, n, i) {
          let r, s;
          for (let o = n; o < i; o++) {
            const a = t[o]?.originalLineNumber;
            a !== void 0 && ((r === void 0 || a < r) && (r = a), (s === void 0 || a > s) && (s = a));
          }
          if (!(r === void 0 || s === void 0)) return [r, s];
        }
      };
    }
  }),
  Nql,
  Oql,
  vDs,
  Q2i,
  _Ds,
  bDs,
  PIn,
  LIn,
  J2i,
  Fql,
  Bql,
  yDs,
  SDs,
  kDs,
  Uql = W({
    "diff-word-wrap.js"() {
      "use strict";

      I(), Nql = Object.defineProperty, Oql = (e, t, n) => t in e ? Nql(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, vDs = (e, t, n) => Oql(e, typeof t != "symbol" ? t + "" : t, n), Q2i = 9, _Ds = 32, bDs = 0, PIn = 1, LIn = 2, J2i = 3, Fql = "([{\u2018\u201C\u3008\u300A\u300C\u300E\u3010\u3014\uFF08\uFF3B\uFF5B\uFF62\xA3\xA5\uFF04\uFFE1\uFFE5+\uFF0B", Bql = " 	})]?|/&.,;\xA2\xB0\u2032\u2033\u2030\u2103\u3001\u3002\uFF61\uFF64\uFFE0\uFF0C\uFF0E\uFF1A\uFF1B\uFF1F\uFF01\uFF05\u30FB\uFF65\u309D\u309E\u30FD\u30FE\u30FC\u30A1\u30A3\u30A5\u30A7\u30A9\u30C3\u30E3\u30E5\u30E7\u30EE\u30F5\u30F6\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308E\u3095\u3096\u31F0\u31F1\u31F2\u31F3\u31F4\u31F5\u31F6\u31F7\u31F8\u31F9\u31FA\u31FB\u31FC\u31FD\u31FE\u31FF\u3005\u303B\uFF67\uFF68\uFF69\uFF6A\uFF6B\uFF6C\uFF6D\uFF6E\uFF6F\uFF70\u201D\u3009\u300B\u300D\u300F\u3011\u3015\uFF09\uFF3D\uFF5D\uFF63", yDs = new Uint8Array(256), SDs = new Map();
      for (const e of [{
        chars: Fql,
        charClass: PIn
      }, {
        chars: Bql,
        charClass: LIn
      }]) for (let t = 0; t < e.chars.length; t++) {
        const n = e.chars.charCodeAt(t);
        n < 256 ? yDs[n] = e.charClass : SDs.set(n, e.charClass);
      }
      kDs = class Hlt {
        constructor(t) {
          vDs(this, "_config"), vDs(this, "_cache", new Map()), this._config = t;
        }
        infoFor(t) {
          let n = this._cache.get(t);
          return n === void 0 && (n = this._computeLineWrapInfo(t), this._cache.set(t, n)), n;
        }
        rowCountFor(t) {
          return this.infoFor(t)?.breakOffsets.length ?? 1;
        }
        rowCountForPair(t, n) {
          return Math.max(t !== void 0 ? this.rowCountFor(t) : 1, n !== void 0 ? this.rowCountFor(n) : 1);
        }
        static splitTokensAtBreakOffsets(t, n) {
          const i = [];
          let r = [],
            s = 0,
            o = n[0];
          for (const a of t) {
            let c = a;
            for (; c.col + c.content.length > o && s < n.length - 1;) {
              const l = o - c.col;
              l > 0 && r.push({
                ...c,
                content: c.content.slice(0, l)
              }), i.push(r), r = [], c = {
                ...c,
                content: c.content.slice(Math.max(l, 0)),
                col: o
              }, s++, o = n[s];
            }
            r.push(c);
          }
          for (i.push(r); i.length < n.length;) i.push([]);
          return i;
        }
        _computeLineWrapInfo(t) {
          const {
              wrapColumns: n
            } = this._config,
            i = t.length;
          if (n < 1 || i <= 1) return null;
          const r = this._computeWrappedIndentColumns(t),
            s = n - r,
            o = [];
          let a = 0,
            c = 0,
            l = n,
            u = Hlt._classifyChar(t.charCodeAt(0)),
            h = this._computeCharColumns(t.charCodeAt(0), 0),
            p = 1;
          Hlt._isHighSurrogate(t.charCodeAt(0)) && (h += 1, u = Hlt._classifyChar(t.charCodeAt(1)), p++);
          for (let g = p; g < i; g++) {
            const f = g,
              v = t.charCodeAt(g);
            let b, y;
            Hlt._isHighSurrogate(v) ? (g++, b = bDs, y = 2) : (b = Hlt._classifyChar(v), y = this._computeCharColumns(v, h)), Hlt._canBreak(u, v, b) && (a = f, c = h), h += y, h > l && ((a === 0 || h - c > s) && (a = f, c = h - y), o.push(a), l = c + s, a = 0), u = b;
          }
          return o.length === 0 ? null : (o.push(i), {
            breakOffsets: o,
            indentColumns: r
          });
        }
        _computeWrappedIndentColumns(t) {
          const {
            tabSize: n,
            wrapColumns: i,
            columnsForFullWidthChar: r
          } = this._config;
          let s = -1;
          for (let a = 0; a < t.length; a++) {
            const c = t.charCodeAt(a);
            if (c !== _Ds && c !== Q2i) {
              s = a;
              break;
            }
          }
          if (s === -1) return 0;
          let o = 0;
          for (let a = 0; a < s; a++) o += t.charCodeAt(a) === Q2i ? n - o % n : 1;
          return o += n - o % n, o + r > i ? 0 : o;
        }
        _computeCharColumns(t, n) {
          const {
            tabSize: i,
            columnsForFullWidthChar: r
          } = this._config;
          return t === Q2i ? i - n % i : Hlt._isFullWidthCharacter(t) || t < 32 ? r : 1;
        }
        static _classifyChar(t) {
          return t < 256 ? yDs[t] : t >= 12352 && t <= 12543 || t >= 13312 && t <= 19903 || t >= 19968 && t <= 40959 ? J2i : SDs.get(t) ?? bDs;
        }
        static _canBreak(t, n, i) {
          return n !== _Ds && (t === LIn && i !== LIn || t !== PIn && i === PIn || t === J2i && i !== LIn || i === J2i && t !== PIn);
        }
        static _isHighSurrogate(t) {
          return t >= 55296 && t <= 56319;
        }
        static _isFullWidthCharacter(t) {
          return t >= 11904 && t <= 55215 || t >= 63744 && t <= 64255 || t >= 65281 && t <= 65374;
        }
      };
    }
  }),
  NIn,
  wDs = W({
    "DefaultDiff.constants.js"() {
      "use strict";

      I(), NIn = 20;
    }
  });
function $ql({
  split: e,
  hideScrollbar: t
}) {
  return [Vm.root, Zql.selectionGlassModes, e && Vm.rootSplit, t && Vm.rootHideScrollbar];
}
function Hql({
  wordWrap: e,
  inSplitPane: t
}) {
  return [Vm.content, t && Vm.contentInSplitPane, e && !t && Vm.contentWordWrap, e && t && Vm.contentInSplitPaneWordWrap];
}
function FBf() {
  return Vm.virtualGroupWrapper;
}
function BBf() {
  return Vm.interactiveRow;
}
function Wql() {
  return Vm.selectionEndSentinel;
}
function eOi() {
  return Vm.lineContentInteraction;
}
function Gql() {
  return Vm.lineCodeArea;
}
function jql() {
  return Vm.lineCodeColumn;
}
function Vql() {
  return Vm.splitCellCodeArea;
}
function qql() {
  return Vm.selectionRail;
}
function UBf({
  placement: e,
  dragActive: t
}) {
  return [Vm.addLine, e === "gutter" ? Vm.addLineInGutter : Vm.addLineInLineContentInteraction, t && Vm.addLineDragActive];
}
function $Bf() {
  return Vm.selectionOverlayDock;
}
function zql({
  type: e,
  rangeSelected: t
}) {
  return [Vm.line, e === "added" && Vm.lineAdded, e === "removed" && Vm.lineRemoved, e === "unchanged" && Vm.lineUnchanged, t && Vm.lineRangeSelected];
}
function tOi({
  type: e,
  rangeSelected: t
}) {
  return [Vm.indicatorStrip, e === "added" && Vm.indicatorStripAdded, e === "removed" && Vm.indicatorStripRemoved, e === "unchanged" && Vm.indicatorStripUnchanged, t && Vm.indicatorStripRangeSelected];
}
function nOi({
  type: e,
  rangeSelected: t,
  withIndicatorStrip: n
}) {
  return [Vm.gutter, e === "added" && Vm.gutterAdded, e === "removed" && Vm.gutterRemoved, t && Vm.gutterRangeSelected, n && Vm.gutterWithIndicatorStrip];
}
function iOi({
  dataType: e
}) {
  return [Vm.lineNumber, e === "added" && Vm.lineNumberAdded, e === "removed" && Vm.lineNumberRemoved];
}
function Kql({
  type: e
}) {
  return [Vm.lineIndicator, e === "added" && Vm.lineIndicatorAdded, e === "removed" && Vm.lineIndicatorRemoved, e === "unchanged" && Vm.lineIndicatorUnchanged];
}
function OIn() {
  return Vm.lineContent;
}
function HBf() {
  return Vm.wrapRow;
}
function WBf() {
  return Vm.wrapMeasureHost;
}
function GBf() {
  return Vm.wrapMeasureContent;
}
function rOi({
  type: e,
  runStart: t = !1,
  runEnd: n = !1
}) {
  return [e === "added" && Vm.inlineAdded, e === "removed" && Vm.inlineRemoved, t && Vm.inlineRunStart, n && Vm.inlineRunEnd];
}
function jBf({
  noButtons: e,
  presentation: t = "default"
}) {
  return [Vm.separator, e && Vm.separatorNoButtons, t === "unified-diff" ? Xql : null, t === "unified-diff" ? Vm.separatorUnifiedDiff : null];
}
function VBf() {
  return Vm.separatorButtons;
}
function qBf(e = "default") {
  return [Vm.expandBtn, e === "unified-diff" ? Vm.expandBtnUnifiedDiff : null];
}
function zBf() {
  return Vm.expandBtnSecondIcon;
}
function KBf({
  noButtons: e,
  presentation: t = "default",
  clickable: n = !1
}) {
  return [Vm.separatorText, n && Vm.separatorTextClickable, e && Vm.separatorTextNoButtons, t === "unified-diff" ? Vm.separatorTextUnifiedDiff : null];
}
function YBf() {
  return Vm.separatorCopyText;
}
function XBf() {
  return Vm.splitPanes;
}
function Yql({
  second: e
}) {
  return [Vm.splitPane, e && Vm.splitPaneSecond];
}
function CDs({
  type: e,
  rangeSelected: t
}) {
  return [Vm.splitCell, e === "added" && Vm.splitCellAdded, e === "removed" && Vm.splitCellRemoved, e === "unchanged" && Vm.splitCellUnchanged, e === "empty" && Vm.splitCellEmpty, t && Vm.splitCellRangeSelected];
}
var Xql,
  Vm,
  Zql,
  sOi = W({
    "DefaultDiff.stylex.js"() {
      "use strict";

      I(), Xql = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Vm = {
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
      }, Zql = {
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
import { jsx as d1e, jsxs as oOi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Qql } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as ZBf, useRef as Jql, useState as QBf } from "./react-runtime/react/esm-index-production.js";
function JBf(e) {
  return {
    wrapColumns: Math.max(nzl, Math.floor(e.contentWidthPx / e.charWidthPx)),
    columnsForFullWidthChar: Math.round(e.columnsForFullWidthChar * 100) / 100
  };
}
function TDs(e) {
  const t = Qql(15),
    {
      enabled: n,
      tabSize: i,
      viewMode: r,
      showLineNumbers: s,
      showPlusMinus: o,
      showAccentStrip: a,
      interactionEnabled: c
    } = e,
    [l, u] = QBf(null);
  let h;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = w => {
    const E = JBf(w);
    u(x => x && x.wrapColumns === E.wrapColumns && x.columnsForFullWidthChar === E.columnsForFullWidthChar ? x : E);
  }, t[0] = h) : h = t[0];
  const p = h;
  let g;
  e: {
    if (!n || !l) {
      g = null;
      break e;
    }
    let w;
    if (t[1] !== l.columnsForFullWidthChar || t[2] !== l.wrapColumns || t[3] !== i) {
      const E = {
        wrapColumns: l.wrapColumns,
        tabSize: i,
        columnsForFullWidthChar: l.columnsForFullWidthChar
      };
      w = new kDs(E), t[1] = l.columnsForFullWidthChar, t[2] = l.wrapColumns, t[3] = i, t[4] = w;
    } else w = t[4];
    g = w;
  }
  const f = g;
  let v;
  t[5] !== n || t[6] !== c || t[7] !== a || t[8] !== s || t[9] !== o || t[10] !== r ? (v = n ? d1e(izl, {
    interactionEnabled: c,
    onMetrics: p,
    showAccentStrip: a,
    showLineNumbers: s,
    showPlusMinus: o,
    viewMode: r
  }) : null, t[5] = n, t[6] = c, t[7] = a, t[8] = s, t[9] = o, t[10] = r, t[11] = v) : v = t[11];
  const b = v;
  let y;
  return t[12] !== b || t[13] !== f ? (y = {
    wrapLayout: f,
    measureRow: b
  }, t[12] = b, t[13] = f, t[14] = y) : y = t[14], y;
}