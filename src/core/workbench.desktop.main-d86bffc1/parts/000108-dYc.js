function dYc(e, t, n) {
  return Rcs(t, e.languageIdCodec, qy.get(n) || kCi);
}
async function SCi(e, t, n) {
  if (!n) return Rcs(t, e.languageIdCodec, kCi);
  const i = await qy.getOrCreate(n);
  return Rcs(t, e.languageIdCodec, i || kCi);
}
function hYc(e, t, n, i, r, s, o) {
  let a = "<div>",
    c = i,
    l = 0,
    u = !0;
  for (let h = 0, p = t.getCount(); h < p; h++) {
    const g = t.getEndOffset(h);
    if (g <= i) continue;
    let f = "";
    for (; c < g && c < r; c++) {
      const v = e.charCodeAt(c);
      switch (v) {
        case Cn.Tab:
          {
            let b = s - (c + l) % s;
            for (l += b - 1; b > 0;) o && u ? (f += "&#160;", u = !1) : (f += " ", u = !0), b--;
            break;
          }
        case Cn.LessThan:
          f += "&lt;", u = !1;
          break;
        case Cn.GreaterThan:
          f += "&gt;", u = !1;
          break;
        case Cn.Ampersand:
          f += "&amp;", u = !1;
          break;
        case Cn.Null:
          f += "&#00;", u = !1;
          break;
        case Cn.UTF8_BOM:
        case Cn.LINE_SEPARATOR:
        case Cn.PARAGRAPH_SEPARATOR:
        case Cn.NEXT_LINE:
          f += "\uFFFD", u = !1;
          break;
        case Cn.CarriageReturn:
          f += "&#8203", u = !1;
          break;
        case Cn.Space:
          o && u ? (f += "&#160;", u = !1) : (f += " ", u = !0);
          break;
        default:
          f += String.fromCharCode(v), u = !1;
      }
    }
    if (a += `<span style="${t.getInlineStyle(h, n)}">${f}</span>`, g > r || c >= r) break;
  }
  return a += "</div>", a;
}
function Rcs(e, t, n) {
  let i = '<div class="monaco-tokenized-source">';
  const r = ry(e);
  let s = n.getInitialState();
  for (let o = 0, a = r.length; o < a; o++) {
    const c = r[o];
    o > 0 && (i += "<br/>");
    const l = n.tokenizeEncoded(c, !0, s);
    vA.convertToEndOffset(l.tokens, c.length);
    const h = new vA(l.tokens, c, t).inflate();
    let p = 0;
    for (let g = 0, f = h.getCount(); g < f; g++) {
      const v = h.getClassName(g),
        b = h.getEndOffset(g);
      i += `<span class="${v}">${uY(c.substring(p, b))}</span>`, p = b;
    }
    s = l.endState;
  }
  return i += "</div>", i;
}
var kCi,
  ZYe = W({
    "textToHtmlTokenizer.js"() {
      "use strict";

      I(), jy(), Ls(), u$(), Vp(), jas(), kCi = {
        getInitialState: () => Gas,
        tokenizeEncoded: (e, t, n) => Was(0, n)
      };
    }
  }),
  pYc,
  mYc,
  Mcs,
  gYc,
  MGg = W({
    "linesLayout.js"() {
      "use strict";

      I(), Ls(), pYc = class {
        constructor() {
          this._hasPending = !1, this._inserts = [], this._changes = [], this._removes = [];
        }
        insert(e) {
          this._hasPending = !0, this._inserts.push(e);
        }
        change(e) {
          this._hasPending = !0, this._changes.push(e);
        }
        remove(e) {
          this._hasPending = !0, this._removes.push(e);
        }
        mustCommit() {
          return this._hasPending;
        }
        commit(e) {
          if (!this._hasPending) return;
          const t = this._inserts,
            n = this._changes,
            i = this._removes;
          this._hasPending = !1, this._inserts = [], this._changes = [], this._removes = [], e._commitPendingChanges(t, n, i);
        }
      }, mYc = class {
        constructor(e, t, n, i, r) {
          this.id = e, this.afterLineNumber = t, this.ordinal = n, this.height = i, this.minWidth = r, this.prefixSum = 0;
        }
      }, Mcs = class K4a {
        constructor(t, n, i, r) {
          this._instanceId = Ots(++K4a.INSTANCE_COUNT), this._pendingChanges = new pYc(), this._lastWhitespaceId = 0, this._arr = [], this._prefixSumValidIndex = -1, this._minWidth = -1, this._lineCount = t, this._lineHeight = n, this._paddingTop = i, this._paddingBottom = r;
        }
        static findInsertionIndex(t, n, i) {
          let r = 0,
            s = t.length;
          for (; r < s;) {
            const o = r + s >>> 1;
            n === t[o].afterLineNumber ? i < t[o].ordinal ? s = o : r = o + 1 : n < t[o].afterLineNumber ? s = o : r = o + 1;
          }
          return r;
        }
        setLineHeight(t) {
          this._checkPendingChanges(), this._lineHeight = t;
        }
        setPadding(t, n) {
          this._paddingTop = t, this._paddingBottom = n;
        }
        onFlushed(t) {
          this._checkPendingChanges(), this._lineCount = t;
        }
        changeWhitespace(t) {
          let n = !1;
          try {
            t({
              insertWhitespace: (r, s, o, a) => {
                n = !0, r = r | 0, s = s | 0, o = o | 0, a = a | 0;
                const c = this._instanceId + ++this._lastWhitespaceId;
                return this._pendingChanges.insert(new mYc(c, r, s, o, a)), c;
              },
              changeOneWhitespace: (r, s, o) => {
                n = !0, s = s | 0, o = o | 0, this._pendingChanges.change({
                  id: r,
                  newAfterLineNumber: s,
                  newHeight: o
                });
              },
              removeWhitespace: r => {
                n = !0, this._pendingChanges.remove({
                  id: r
                });
              }
            });
          } finally {
            this._pendingChanges.commit(this);
          }
          return n;
        }
        _commitPendingChanges(t, n, i) {
          if ((t.length > 0 || i.length > 0) && (this._minWidth = -1), t.length + n.length + i.length <= 1) {
            for (const c of t) this._insertWhitespace(c);
            for (const c of n) this._changeOneWhitespace(c.id, c.newAfterLineNumber, c.newHeight);
            for (const c of i) {
              const l = this._findWhitespaceIndex(c.id);
              l !== -1 && this._removeWhitespace(l);
            }
            return;
          }
          const r = new Set();
          for (const c of i) r.add(c.id);
          const s = new Map();
          for (const c of n) s.set(c.id, c);
          const o = c => {
              const l = [];
              for (const u of c) if (!r.has(u.id)) {
                if (s.has(u.id)) {
                  const h = s.get(u.id);
                  u.afterLineNumber = h.newAfterLineNumber, u.height = h.newHeight;
                }
                l.push(u);
              }
              return l;
            },
            a = o(this._arr).concat(o(t));
          a.sort((c, l) => c.afterLineNumber === l.afterLineNumber ? c.ordinal - l.ordinal : c.afterLineNumber - l.afterLineNumber), this._arr = a, this._prefixSumValidIndex = -1;
        }
        _checkPendingChanges() {
          this._pendingChanges.mustCommit() && this._pendingChanges.commit(this);
        }
        _insertWhitespace(t) {
          const n = K4a.findInsertionIndex(this._arr, t.afterLineNumber, t.ordinal);
          this._arr.splice(n, 0, t), this._prefixSumValidIndex = Math.min(this._prefixSumValidIndex, n - 1);
        }
        _findWhitespaceIndex(t) {
          const n = this._arr;
          for (let i = 0, r = n.length; i < r; i++) if (n[i].id === t) return i;
          return -1;
        }
        _changeOneWhitespace(t, n, i) {
          const r = this._findWhitespaceIndex(t);
          if (r !== -1 && (this._arr[r].height !== i && (this._arr[r].height = i, this._prefixSumValidIndex = Math.min(this._prefixSumValidIndex, r - 1)), this._arr[r].afterLineNumber !== n)) {
            const s = this._arr[r];
            this._removeWhitespace(r), s.afterLineNumber = n, this._insertWhitespace(s);
          }
        }
        _removeWhitespace(t) {
          this._arr.splice(t, 1), this._prefixSumValidIndex = Math.min(this._prefixSumValidIndex, t - 1);
        }
        onLinesDeleted(t, n) {
          this._checkPendingChanges(), t = t | 0, n = n | 0, this._lineCount -= n - t + 1;
          for (let i = 0, r = this._arr.length; i < r; i++) {
            const s = this._arr[i].afterLineNumber;
            t <= s && s <= n ? this._arr[i].afterLineNumber = t - 1 : s > n && (this._arr[i].afterLineNumber -= n - t + 1);
          }
        }
        onLinesInserted(t, n) {
          this._checkPendingChanges(), t = t | 0, n = n | 0, this._lineCount += n - t + 1;
          for (let i = 0, r = this._arr.length; i < r; i++) {
            const s = this._arr[i].afterLineNumber;
            t <= s && (this._arr[i].afterLineNumber += n - t + 1);
          }
        }
        getWhitespacesTotalHeight() {
          return this._checkPendingChanges(), this._arr.length === 0 ? 0 : this.getWhitespacesAccumulatedHeight(this._arr.length - 1);
        }
        getWhitespacesAccumulatedHeight(t) {
          this._checkPendingChanges(), t = t | 0;
          let n = Math.max(0, this._prefixSumValidIndex + 1);
          n === 0 && (this._arr[0].prefixSum = this._arr[0].height, n++);
          for (let i = n; i <= t; i++) this._arr[i].prefixSum = this._arr[i - 1].prefixSum + this._arr[i].height;
          return this._prefixSumValidIndex = Math.max(this._prefixSumValidIndex, t), this._arr[t].prefixSum;
        }
        getLinesTotalHeight() {
          this._checkPendingChanges();
          const t = this._lineHeight * this._lineCount,
            n = this.getWhitespacesTotalHeight();
          return t + n + this._paddingTop + this._paddingBottom;
        }
        getWhitespaceAccumulatedHeightBeforeLineNumber(t) {
          this._checkPendingChanges(), t = t | 0;
          const n = this._findLastWhitespaceBeforeLineNumber(t);
          return n === -1 ? 0 : this.getWhitespacesAccumulatedHeight(n);
        }
        _findLastWhitespaceBeforeLineNumber(t) {
          t = t | 0;
          const n = this._arr;
          let i = 0,
            r = n.length - 1;
          for (; i <= r;) {
            const o = (r - i | 0) / 2 | 0,
              a = i + o | 0;
            if (n[a].afterLineNumber < t) {
              if (a + 1 >= n.length || n[a + 1].afterLineNumber >= t) return a;
              i = a + 1 | 0;
            } else r = a - 1 | 0;
          }
          return -1;
        }
        _findFirstWhitespaceAfterLineNumber(t) {
          t = t | 0;
          const i = this._findLastWhitespaceBeforeLineNumber(t) + 1;
          return i < this._arr.length ? i : -1;
        }
        getFirstWhitespaceIndexAfterLineNumber(t) {
          return this._checkPendingChanges(), t = t | 0, this._findFirstWhitespaceAfterLineNumber(t);
        }
        getVerticalOffsetForLineNumber(t, n = !1) {
          this._checkPendingChanges(), t = t | 0;
          let i;
          t > 1 ? i = this._lineHeight * (t - 1) : i = 0;
          const r = this.getWhitespaceAccumulatedHeightBeforeLineNumber(t - (n ? 1 : 0));
          return i + r + this._paddingTop;
        }
        getVerticalOffsetAfterLineNumber(t, n = !1) {
          this._checkPendingChanges(), t = t | 0;
          const i = this._lineHeight * t,
            r = this.getWhitespaceAccumulatedHeightBeforeLineNumber(t + (n ? 1 : 0));
          return i + r + this._paddingTop;
        }
        hasWhitespace() {
          return this._checkPendingChanges(), this.getWhitespacesCount() > 0;
        }
        getWhitespaceMinWidth() {
          if (this._checkPendingChanges(), this._minWidth === -1) {
            let t = 0;
            for (let n = 0, i = this._arr.length; n < i; n++) t = Math.max(t, this._arr[n].minWidth);
            this._minWidth = t;
          }
          return this._minWidth;
        }
        isAfterLines(t) {
          this._checkPendingChanges();
          const n = this.getLinesTotalHeight();
          return t > n;
        }
        isInTopPadding(t) {
          return this._paddingTop === 0 ? !1 : (this._checkPendingChanges(), t < this._paddingTop);
        }
        isInBottomPadding(t) {
          if (this._paddingBottom === 0) return !1;
          this._checkPendingChanges();
          const n = this.getLinesTotalHeight();
          return t >= n - this._paddingBottom;
        }
        getLineNumberAtOrAfterVerticalOffset(t) {
          if (this._checkPendingChanges(), t = t | 0, t < 0) return 1;
          const n = this._lineCount | 0,
            i = this._lineHeight;
          let r = 1,
            s = n;
          for (; r < s;) {
            const o = (r + s) / 2 | 0,
              a = this.getVerticalOffsetForLineNumber(o) | 0;
            if (t >= a + i) r = o + 1;else {
              if (t >= a) return o;
              s = o;
            }
          }
          return r > n ? n : r;
        }
        getLinesViewportData(t, n) {
          this._checkPendingChanges(), t = t | 0, n = n | 0;
          const i = this._lineHeight,
            r = this.getLineNumberAtOrAfterVerticalOffset(t) | 0,
            s = this.getVerticalOffsetForLineNumber(r) | 0;
          let o = this._lineCount | 0,
            a = this.getFirstWhitespaceIndexAfterLineNumber(r) | 0;
          const c = this.getWhitespacesCount() | 0;
          let l, u;
          a === -1 ? (a = c, u = o + 1, l = 0) : (u = this.getAfterLineNumberForWhitespaceIndex(a) | 0, l = this.getHeightForWhitespaceIndex(a) | 0);
          let h = s,
            p = h;
          const g = 5e5;
          let f = 0;
          s >= g && (f = Math.floor(s / g) * g, f = Math.floor(f / i) * i, p -= f);
          const v = [],
            b = t + (n - t) / 2;
          let y = -1;
          for (let A = r; A <= o; A++) {
            if (y === -1) {
              const M = h,
                D = h + i;
              (M <= b && b < D || M > b) && (y = A);
            }
            for (h += i, v[A - r] = p, p += i; u === A;) p += l, h += l, a++, a >= c ? u = o + 1 : (u = this.getAfterLineNumberForWhitespaceIndex(a) | 0, l = this.getHeightForWhitespaceIndex(a) | 0);
            if (h >= n) {
              o = A;
              break;
            }
          }
          y === -1 && (y = o);
          const w = this.getVerticalOffsetForLineNumber(o) | 0;
          let E = r,
            x = o;
          return E < x && s < t && E++, E < x && w + i > n && x--, {
            bigNumbersDelta: f,
            startLineNumber: r,
            endLineNumber: o,
            relativeVerticalOffset: v,
            centeredLineNumber: y,
            completelyVisibleStartLineNumber: E,
            completelyVisibleEndLineNumber: x,
            lineHeight: this._lineHeight
          };
        }
        getVerticalOffsetForWhitespaceIndex(t) {
          this._checkPendingChanges(), t = t | 0;
          const n = this.getAfterLineNumberForWhitespaceIndex(t);
          let i;
          n >= 1 ? i = this._lineHeight * n : i = 0;
          let r;
          return t > 0 ? r = this.getWhitespacesAccumulatedHeight(t - 1) : r = 0, i + r + this._paddingTop;
        }
        getWhitespaceIndexAtOrAfterVerticallOffset(t) {
          this._checkPendingChanges(), t = t | 0;
          let n = 0,
            i = this.getWhitespacesCount() - 1;
          if (i < 0) return -1;
          const r = this.getVerticalOffsetForWhitespaceIndex(i),
            s = this.getHeightForWhitespaceIndex(i);
          if (t >= r + s) return -1;
          for (; n < i;) {
            const o = Math.floor((n + i) / 2),
              a = this.getVerticalOffsetForWhitespaceIndex(o),
              c = this.getHeightForWhitespaceIndex(o);
            if (t >= a + c) n = o + 1;else {
              if (t >= a) return o;
              i = o;
            }
          }
          return n;
        }
        getWhitespaceAtVerticalOffset(t) {
          this._checkPendingChanges(), t = t | 0;
          const n = this.getWhitespaceIndexAtOrAfterVerticallOffset(t);
          if (n < 0 || n >= this.getWhitespacesCount()) return null;
          const i = this.getVerticalOffsetForWhitespaceIndex(n);
          if (i > t) return null;
          const r = this.getHeightForWhitespaceIndex(n),
            s = this.getIdForWhitespaceIndex(n),
            o = this.getAfterLineNumberForWhitespaceIndex(n);
          return {
            id: s,
            afterLineNumber: o,
            verticalOffset: i,
            height: r
          };
        }
        getWhitespaceViewportData(t, n) {
          this._checkPendingChanges(), t = t | 0, n = n | 0;
          const i = this.getWhitespaceIndexAtOrAfterVerticallOffset(t),
            r = this.getWhitespacesCount() - 1;
          if (i < 0) return [];
          const s = [];
          for (let o = i; o <= r; o++) {
            const a = this.getVerticalOffsetForWhitespaceIndex(o),
              c = this.getHeightForWhitespaceIndex(o);
            if (a >= n) break;
            s.push({
              id: this.getIdForWhitespaceIndex(o),
              afterLineNumber: this.getAfterLineNumberForWhitespaceIndex(o),
              verticalOffset: a,
              height: c
            });
          }
          return s;
        }
        getWhitespaces() {
          return this._checkPendingChanges(), this._arr.slice(0);
        }
        getWhitespacesCount() {
          return this._checkPendingChanges(), this._arr.length;
        }
        getIdForWhitespaceIndex(t) {
          return this._checkPendingChanges(), t = t | 0, this._arr[t].id;
        }
        getAfterLineNumberForWhitespaceIndex(t) {
          return this._checkPendingChanges(), t = t | 0, this._arr[t].afterLineNumber;
        }
        getHeightForWhitespaceIndex(t) {
          return this._checkPendingChanges(), t = t | 0, this._arr[t].height;
        }
      }, Mcs.INSTANCE_COUNT = 0, gYc = Mcs;
    }
  }),
  Dcs,
  fYc,
  wCi,
  XBt,
  JCe,
  vYc,
  Pcs,
  CCi,
  wue = W({
    "viewModel.js"() {
      "use strict";

      I(), br(), Ls(), rr(), Dcs = class {
        constructor(e, t, n, i) {
          this._viewportBrand = void 0, this.top = e | 0, this.left = t | 0, this.width = n | 0, this.height = i | 0;
        }
      }, fYc = class {
        constructor(e, t) {
          this.tabSize = e, this.data = t;
        }
      }, wCi = class {
        constructor(e, t, n, i, r, s, o) {
          this._viewLineDataBrand = void 0, this.content = e, this.continuesWithWrappedLine = t, this.minColumn = n, this.maxColumn = i, this.startVisibleColumn = r, this.tokens = s, this.inlineDecorations = o;
        }
      }, XBt = class Y4a {
        constructor(t, n, i, r, s, o, a, c, l, u) {
          this.minColumn = t, this.maxColumn = n, this.content = i, this.continuesWithWrappedLine = r, this.isBasicASCII = Y4a.isBasicASCII(i, o), this.containsRTL = Y4a.containsRTL(i, this.isBasicASCII, s), this.tokens = a, this.inlineDecorations = c, this.tabSize = l, this.startVisibleColumn = u;
        }
        static isBasicASCII(t, n) {
          return n ? tgt(t) : !0;
        }
        static containsRTL(t, n, i) {
          return !n && i ? jKe(t) : !1;
        }
      }, JCe = class {
        constructor(e, t, n) {
          this.range = e, this.inlineClassName = t, this.type = n;
        }
      }, vYc = class {
        constructor(e, t, n, i) {
          this.startOffset = e, this.endOffset = t, this.inlineClassName = n, this.inlineClassNameAffectsLetterSpacing = i;
        }
        toInlineDecoration(e) {
          return new JCe(new _t(e, this.startOffset + 1, e, this.endOffset + 1), this.inlineClassName, this.inlineClassNameAffectsLetterSpacing ? 3 : 0);
        }
      }, Pcs = class {
        constructor(e, t) {
          this._viewModelDecorationBrand = void 0, this.range = e, this.options = t;
        }
      }, CCi = class sYm {
        constructor(t, n, i) {
          this.color = t, this.zIndex = n, this.data = i;
        }
        static compareByRenderingProps(t, n) {
          return t.zIndex === n.zIndex ? t.color < n.color ? -1 : t.color > n.color ? 1 : 0 : t.zIndex - n.zIndex;
        }
        static equals(t, n) {
          return t.color === n.color && t.zIndex === n.zIndex && nh(t.data, n.data);
        }
        static equalsArr(t, n) {
          return nh(t, n, sYm.equals);
        }
      };
    }
  }),
  _Yc,
  ZBt,
  bYc,
  yYc,
  DGg = W({
    "viewLayout.js"() {
      "use strict";

      I(), Ct(), we(), A5(), MGg(), wue(), bCi(), _Yc = 125, ZBt = class {
        constructor(e, t, n, i) {
          e = e | 0, t = t | 0, n = n | 0, i = i | 0, e < 0 && (e = 0), t < 0 && (t = 0), n < 0 && (n = 0), i < 0 && (i = 0), this.width = e, this.contentWidth = t, this.scrollWidth = Math.max(e, t), this.height = n, this.contentHeight = i, this.scrollHeight = Math.max(n, i);
        }
        equals(e) {
          return this.width === e.width && this.contentWidth === e.contentWidth && this.height === e.height && this.contentHeight === e.contentHeight;
        }
      }, bYc = class extends Ee {
        constructor(e, t) {
          super(), this._onDidContentSizeChange = this._register(new be()), this.onDidContentSizeChange = this._onDidContentSizeChange.event, this._dimensions = new ZBt(0, 0, 0, 0), this._scrollable = this._register(new cve({
            forceIntegerValues: !0,
            smoothScrollDuration: e,
            scheduleAtNextAnimationFrame: t
          })), this.onDidScroll = this._scrollable.onScroll;
        }
        getScrollable() {
          return this._scrollable;
        }
        setSmoothScrollDuration(e) {
          this._scrollable.setSmoothScrollDuration(e);
        }
        validateScrollPosition(e) {
          return this._scrollable.validateScrollPosition(e);
        }
        getScrollDimensions() {
          return this._dimensions;
        }
        setScrollDimensions(e) {
          if (this._dimensions.equals(e)) return;
          const t = this._dimensions;
          this._dimensions = e, this._scrollable.setScrollDimensions({
            width: e.width,
            scrollWidth: e.scrollWidth,
            height: e.height,
            scrollHeight: e.scrollHeight
          }, !0);
          const n = t.contentWidth !== e.contentWidth,
            i = t.contentHeight !== e.contentHeight;
          (n || i) && this._onDidContentSizeChange.fire(new XKc(t.contentWidth, t.contentHeight, e.contentWidth, e.contentHeight));
        }
        getFutureScrollPosition() {
          return this._scrollable.getFutureScrollPosition();
        }
        getCurrentScrollPosition() {
          return this._scrollable.getCurrentScrollPosition();
        }
        setScrollPositionNow(e) {
          this._scrollable.setScrollPositionNow(e);
        }
        setScrollPositionSmooth(e) {
          this._scrollable.setScrollPositionSmooth(e);
        }
        hasPendingScrollAnimation() {
          return this._scrollable.hasPendingScrollAnimation();
        }
      }, yYc = class extends Ee {
        constructor(e, t, n) {
          super(), this._configuration = e;
          const i = this._configuration.options,
            r = i.get(151),
            s = i.get(88);
          this._linesLayout = new gYc(t, i.get(68), s.top, s.bottom), this._maxLineWidth = 0, this._overlayWidgetsMinWidth = 0, this._scrollable = this._register(new bYc(0, n)), this._configureSmoothScrollDuration(), this._scrollable.setScrollDimensions(new ZBt(r.contentWidth, 0, r.height, 0)), this.onDidScroll = this._scrollable.onDidScroll, this.onDidContentSizeChange = this._scrollable.onDidContentSizeChange, this._updateHeight();
        }
        dispose() {
          super.dispose();
        }
        getScrollable() {
          return this._scrollable.getScrollable();
        }
        onHeightMaybeChanged() {
          this._updateHeight();
        }
        _configureSmoothScrollDuration() {
          this._scrollable.setSmoothScrollDuration(this._configuration.options.get(119) ? _Yc : 0);
        }
        onConfigurationChanged(e) {
          const t = this._configuration.options;
          if (e.hasChanged(68) && this._linesLayout.setLineHeight(t.get(68)), e.hasChanged(88)) {
            const n = t.get(88);
            this._linesLayout.setPadding(n.top, n.bottom);
          }
          if (e.hasChanged(151)) {
            const n = t.get(151),
              i = n.contentWidth,
              r = n.height,
              s = this._scrollable.getScrollDimensions(),
              o = s.contentWidth;
            this._scrollable.setScrollDimensions(new ZBt(i, s.contentWidth, r, this._getContentHeight(i, r, o)));
          } else this._updateHeight();
          e.hasChanged(119) && this._configureSmoothScrollDuration();
        }
        onFlushed(e) {
          this._linesLayout.onFlushed(e);
        }
        onLinesDeleted(e, t) {
          this._linesLayout.onLinesDeleted(e, t);
        }
        onLinesInserted(e, t) {
          this._linesLayout.onLinesInserted(e, t);
        }
        _getHorizontalScrollbarHeight(e, t) {
          const i = this._configuration.options.get(108);
          return i.horizontal === u1.Hidden || e >= t ? 0 : i.horizontalScrollbarSize;
        }
        _getContentHeight(e, t, n) {
          const i = this._configuration.options;
          let r = this._linesLayout.getLinesTotalHeight();
          return i.get(110) ? r += Math.max(0, t - i.get(68) - i.get(88).bottom) : i.get(108).ignoreHorizontalScrollbarInContentHeight || (r += this._getHorizontalScrollbarHeight(e, n)), r;
        }
        _updateHeight() {
          const e = this._scrollable.getScrollDimensions(),
            t = e.width,
            n = e.height,
            i = e.contentWidth;
          this._scrollable.setScrollDimensions(new ZBt(t, e.contentWidth, n, this._getContentHeight(t, n, i)));
        }
        getCurrentViewport() {
          const e = this._scrollable.getScrollDimensions(),
            t = this._scrollable.getCurrentScrollPosition();
          return new Dcs(t.scrollTop, t.scrollLeft, e.width, e.height);
        }
        getFutureViewport() {
          const e = this._scrollable.getScrollDimensions(),
            t = this._scrollable.getFutureScrollPosition();
          return new Dcs(t.scrollTop, t.scrollLeft, e.width, e.height);
        }
        _computeContentWidth() {
          const e = this._configuration.options,
            t = this._maxLineWidth,
            n = e.get(152),
            i = e.get(52),
            r = e.get(151);
          if (n.isViewportWrapping) {
            const s = e.get(74);
            return t > r.contentWidth + i.typicalHalfwidthCharacterWidth && s.enabled && s.side === "right" ? t + r.verticalScrollbarWidth : t;
          } else {
            const s = e.get(109) * i.typicalHalfwidthCharacterWidth,
              o = this._linesLayout.getWhitespaceMinWidth();
            return Math.max(t + s + r.verticalScrollbarWidth, o, this._overlayWidgetsMinWidth);
          }
        }
        setMaxLineWidth(e) {
          this._maxLineWidth = e, this._updateContentWidth();
        }
        setOverlayWidgetsMinWidth(e) {
          this._overlayWidgetsMinWidth = e, this._updateContentWidth();
        }
        _updateContentWidth() {
          const e = this._scrollable.getScrollDimensions();
          this._scrollable.setScrollDimensions(new ZBt(e.width, this._computeContentWidth(), e.height, e.contentHeight)), this._updateHeight();
        }
        saveState() {
          const e = this._scrollable.getFutureScrollPosition(),
            t = e.scrollTop,
            n = this._linesLayout.getLineNumberAtOrAfterVerticalOffset(t),
            i = this._linesLayout.getWhitespaceAccumulatedHeightBeforeLineNumber(n);
          return {
            scrollTop: t,
            scrollTopWithoutViewZones: t - i,
            scrollLeft: e.scrollLeft
          };
        }
        changeWhitespace(e) {
          const t = this._linesLayout.changeWhitespace(e);
          return t && this.onHeightMaybeChanged(), t;
        }
        getVerticalOffsetForLineNumber(e, t = !1) {
          return this._linesLayout.getVerticalOffsetForLineNumber(e, t);
        }
        getVerticalOffsetAfterLineNumber(e, t = !1) {
          return this._linesLayout.getVerticalOffsetAfterLineNumber(e, t);
        }
        isAfterLines(e) {
          return this._linesLayout.isAfterLines(e);
        }
        isInTopPadding(e) {
          return this._linesLayout.isInTopPadding(e);
        }
        isInBottomPadding(e) {
          return this._linesLayout.isInBottomPadding(e);
        }
        getLineNumberAtVerticalOffset(e) {
          return this._linesLayout.getLineNumberAtOrAfterVerticalOffset(e);
        }
        getWhitespaceAtVerticalOffset(e) {
          return this._linesLayout.getWhitespaceAtVerticalOffset(e);
        }
        getLinesViewportData() {
          const e = this.getCurrentViewport();
          return this._linesLayout.getLinesViewportData(e.top, e.top + e.height);
        }
        getLinesViewportDataAtScrollTop(e) {
          const t = this._scrollable.getScrollDimensions();
          return e + t.height > t.scrollHeight && (e = t.scrollHeight - t.height), e < 0 && (e = 0), this._linesLayout.getLinesViewportData(e, e + t.height);
        }
        getWhitespaceViewportData() {
          const e = this.getCurrentViewport();
          return this._linesLayout.getWhitespaceViewportData(e.top, e.top + e.height);
        }
        getWhitespaces() {
          return this._linesLayout.getWhitespaces();
        }
        getContentWidth() {
          return this._scrollable.getScrollDimensions().contentWidth;
        }
        getScrollWidth() {
          return this._scrollable.getScrollDimensions().scrollWidth;
        }
        getContentHeight() {
          return this._scrollable.getScrollDimensions().contentHeight;
        }
        getScrollHeight() {
          return this._scrollable.getScrollDimensions().scrollHeight;
        }
        getCurrentScrollLeft() {
          return this._scrollable.getCurrentScrollPosition().scrollLeft;
        }
        getCurrentScrollTop() {
          return this._scrollable.getCurrentScrollPosition().scrollTop;
        }
        validateScrollPosition(e) {
          return this._scrollable.validateScrollPosition(e);
        }
        setScrollPosition(e, t) {
          t === 1 ? this._scrollable.setScrollPositionNow(e) : this._scrollable.setScrollPositionSmooth(e);
        }
        hasPendingScrollAnimation() {
          return this._scrollable.hasPendingScrollAnimation();
        }
        deltaScrollNow(e, t) {
          const n = this._scrollable.getCurrentScrollPosition();
          this._scrollable.setScrollPositionNow({
            scrollLeft: n.scrollLeft + e,
            scrollTop: n.scrollTop + t
          });
        }
      };
    }
  }),
  TCi,
  QYe,
  SYc = W({
    "rgba.js"() {
      "use strict";

      I(), TCi = class zni {
        constructor(t, n, i, r) {
          this._rgba8Brand = void 0, this.r = zni._clamp(t), this.g = zni._clamp(n), this.b = zni._clamp(i), this.a = zni._clamp(r);
        }
        equals(t) {
          return this.r === t.r && this.g === t.g && this.b === t.b && this.a === t.a;
        }
        static _clamp(t) {
          return t < 0 ? 0 : t > 255 ? 255 : t | 0;
        }
      }, TCi.Empty = new TCi(0, 0, 0, 0), QYe = TCi;
    }
  }),
  Lcs,
  Ncs,
  kYc = W({
    "minimapTokensColorTracker.js"() {
      "use strict";

      I(), Ct(), we(), SYc(), Vp(), Lcs = class oYm extends Ee {
        constructor() {
          super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._updateColorMap(), this._register(qy.onDidChange(t => {
            t.changedColorMap && this._updateColorMap();
          }));
        }
        static getInstance() {
          return this._INSTANCE || (this._INSTANCE = $O(new oYm())), this._INSTANCE;
        }
        _updateColorMap() {
          const t = qy.getColorMap();
          if (!t) {
            this._colors = [QYe.Empty], this._backgroundIsLight = !0;
            return;
          }
          this._colors = [QYe.Empty];
          for (let i = 1; i < t.length; i++) {
            const r = t[i].rgba;
            this._colors[i] = new QYe(r.r, r.g, r.b, Math.round(r.a * 255));
          }
          const n = t[2].getRelativeLuminance();
          this._backgroundIsLight = n >= .5, this._onDidChange.fire(void 0);
        }
        getColor(t) {
          return (t < 1 || t >= this._colors.length) && (t = 2), this._colors[t];
        }
        backgroundIsLight() {
          return this._backgroundIsLight;
        }
      }, Lcs._INSTANCE = null, Ncs = Lcs;
    }
  });
function Ocs(e, t) {
  return !(t.options.hideInCommentTokens && Fcs(e, t) || t.options.hideInStringTokens && Bcs(e, t));
}
function Fcs(e, t) {
  return wYc(e, t.range, n => n === 1);
}
function Bcs(e, t) {
  return wYc(e, t.range, n => n === 2);
}
function wYc(e, t, n) {
  for (let i = t.startLineNumber; i <= t.endLineNumber; i++) {
    const r = e.tokenization.getLineTokens(i),
      s = i === t.startLineNumber,
      o = i === t.endLineNumber;
    let a = s ? r.findTokenIndexAtOffset(t.startColumn - 1) : 0;
    for (; a < r.getCount() && !(o && r.getStartOffset(a) > t.endColumn - 1);) {
      if (!n(r.getStandardTokenType(a))) return !1;
      a++;
    }
  }
  return !0;
}