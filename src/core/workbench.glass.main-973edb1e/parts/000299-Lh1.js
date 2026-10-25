async function Lh1(t, e, n) {
  if (!n) return urh(e, t.languageIdCodec, ZXo);
  const i = await HI.getOrCreate(n);
  return urh(e, t.languageIdCodec, i || ZXo);
}
function Oh1(t, e, n, i, r, s, o) {
  let a = "<div>",
    l = i,
    c = 0,
    u = !0;
  for (let d = 0, h = e.getCount(); d < h; d++) {
    const p = e.getEndOffset(d);
    if (p <= i) continue;
    let f = "";
    for (; l < p && l < r; l++) {
      const g = t.charCodeAt(l);
      switch (g) {
        case li.Tab:
          {
            let _ = s - (l + c) % s;
            for (c += _ - 1; _ > 0;) o && u ? (f += "&#160;", u = !1) : (f += " ", u = !0), _--;
            break;
          }
        case li.LessThan:
          f += "&lt;", u = !1;
          break;
        case li.GreaterThan:
          f += "&gt;", u = !1;
          break;
        case li.Ampersand:
          f += "&amp;", u = !1;
          break;
        case li.Null:
          f += "&#00;", u = !1;
          break;
        case li.UTF8_BOM:
        case li.LINE_SEPARATOR:
        case li.PARAGRAPH_SEPARATOR:
        case li.NEXT_LINE:
          f += "\uFFFD", u = !1;
          break;
        case li.CarriageReturn:
          f += "&#8203", u = !1;
          break;
        case li.Space:
          o && u ? (f += "&#160;", u = !1) : (f += " ", u = !0);
          break;
        default:
          f += String.fromCharCode(g), u = !1;
      }
    }
    if (a += `<span style="${e.getInlineStyle(d, n)}">${f}</span>`, p > r || l >= r) break;
  }
  return a += "</div>", a;
}
function urh(t, e, n) {
  let i = '<div class="monaco-tokenized-source">';
  const r = C0(t);
  let s = n.getInitialState();
  for (let o = 0, a = r.length; o < a; o++) {
    const l = r[o];
    o > 0 && (i += "<br/>");
    const c = n.tokenizeEncoded(l, !0, s);
    _D.convertToEndOffset(c.tokens, l.length);
    const d = new _D(c.tokens, l, e).inflate();
    let h = 0;
    for (let p = 0, f = d.getCount(); p < f; p++) {
      const g = d.getClassName(p),
        _ = d.getEndOffset(p);
      i += `<span class="${g}">${oW(l.substring(h, _))}</span>`, h = _;
    }
    s = c.endState;
  }
  return i += "</div>", i;
}
var ZXo,
  drh = L({
    "textToHtmlTokenizer.js"() {
      "use strict";

      E(), T0(), Da(), AY(), Ey(), wXo(), ZXo = {
        getInitialState: () => kXo,
        tokenizeEncoded: (t, e, n) => SXo(0, n)
      };
    }
  }),
  hrh,
  prh,
  JXo,
  mrh,
  Fh1 = L({
    "linesLayout.js"() {
      "use strict";

      E(), Da(), hrh = class {
        constructor() {
          this._hasPending = !1, this._inserts = [], this._changes = [], this._removes = [];
        }
        insert(t) {
          this._hasPending = !0, this._inserts.push(t);
        }
        change(t) {
          this._hasPending = !0, this._changes.push(t);
        }
        remove(t) {
          this._hasPending = !0, this._removes.push(t);
        }
        mustCommit() {
          return this._hasPending;
        }
        commit(t) {
          if (!this._hasPending) return;
          const e = this._inserts,
            n = this._changes,
            i = this._removes;
          this._hasPending = !1, this._inserts = [], this._changes = [], this._removes = [], t._commitPendingChanges(e, n, i);
        }
      }, prh = class {
        constructor(t, e, n, i, r) {
          this.id = t, this.afterLineNumber = e, this.ordinal = n, this.height = i, this.minWidth = r, this.prefixSum = 0;
        }
      }, JXo = class Ogu {
        constructor(e, n, i, r) {
          this._instanceId = gmd(++Ogu.INSTANCE_COUNT), this._pendingChanges = new hrh(), this._lastWhitespaceId = 0, this._arr = [], this._prefixSumValidIndex = -1, this._minWidth = -1, this._lineCount = e, this._lineHeight = n, this._paddingTop = i, this._paddingBottom = r;
        }
        static findInsertionIndex(e, n, i) {
          let r = 0,
            s = e.length;
          for (; r < s;) {
            const o = r + s >>> 1;
            n === e[o].afterLineNumber ? i < e[o].ordinal ? s = o : r = o + 1 : n < e[o].afterLineNumber ? s = o : r = o + 1;
          }
          return r;
        }
        setLineHeight(e) {
          this._checkPendingChanges(), this._lineHeight = e;
        }
        setPadding(e, n) {
          this._paddingTop = e, this._paddingBottom = n;
        }
        onFlushed(e) {
          this._checkPendingChanges(), this._lineCount = e;
        }
        changeWhitespace(e) {
          let n = !1;
          try {
            e({
              insertWhitespace: (r, s, o, a) => {
                n = !0, r = r | 0, s = s | 0, o = o | 0, a = a | 0;
                const l = this._instanceId + ++this._lastWhitespaceId;
                return this._pendingChanges.insert(new prh(l, r, s, o, a)), l;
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
        _commitPendingChanges(e, n, i) {
          if ((e.length > 0 || i.length > 0) && (this._minWidth = -1), e.length + n.length + i.length <= 1) {
            for (const l of e) this._insertWhitespace(l);
            for (const l of n) this._changeOneWhitespace(l.id, l.newAfterLineNumber, l.newHeight);
            for (const l of i) {
              const c = this._findWhitespaceIndex(l.id);
              c !== -1 && this._removeWhitespace(c);
            }
            return;
          }
          const r = new Set();
          for (const l of i) r.add(l.id);
          const s = new Map();
          for (const l of n) s.set(l.id, l);
          const o = l => {
              const c = [];
              for (const u of l) if (!r.has(u.id)) {
                if (s.has(u.id)) {
                  const d = s.get(u.id);
                  u.afterLineNumber = d.newAfterLineNumber, u.height = d.newHeight;
                }
                c.push(u);
              }
              return c;
            },
            a = o(this._arr).concat(o(e));
          a.sort((l, c) => l.afterLineNumber === c.afterLineNumber ? l.ordinal - c.ordinal : l.afterLineNumber - c.afterLineNumber), this._arr = a, this._prefixSumValidIndex = -1;
        }
        _checkPendingChanges() {
          this._pendingChanges.mustCommit() && this._pendingChanges.commit(this);
        }
        _insertWhitespace(e) {
          const n = Ogu.findInsertionIndex(this._arr, e.afterLineNumber, e.ordinal);
          this._arr.splice(n, 0, e), this._prefixSumValidIndex = Math.min(this._prefixSumValidIndex, n - 1);
        }
        _findWhitespaceIndex(e) {
          const n = this._arr;
          for (let i = 0, r = n.length; i < r; i++) if (n[i].id === e) return i;
          return -1;
        }
        _changeOneWhitespace(e, n, i) {
          const r = this._findWhitespaceIndex(e);
          if (r !== -1 && (this._arr[r].height !== i && (this._arr[r].height = i, this._prefixSumValidIndex = Math.min(this._prefixSumValidIndex, r - 1)), this._arr[r].afterLineNumber !== n)) {
            const s = this._arr[r];
            this._removeWhitespace(r), s.afterLineNumber = n, this._insertWhitespace(s);
          }
        }
        _removeWhitespace(e) {
          this._arr.splice(e, 1), this._prefixSumValidIndex = Math.min(this._prefixSumValidIndex, e - 1);
        }
        onLinesDeleted(e, n) {
          this._checkPendingChanges(), e = e | 0, n = n | 0, this._lineCount -= n - e + 1;
          for (let i = 0, r = this._arr.length; i < r; i++) {
            const s = this._arr[i].afterLineNumber;
            e <= s && s <= n ? this._arr[i].afterLineNumber = e - 1 : s > n && (this._arr[i].afterLineNumber -= n - e + 1);
          }
        }
        onLinesInserted(e, n) {
          this._checkPendingChanges(), e = e | 0, n = n | 0, this._lineCount += n - e + 1;
          for (let i = 0, r = this._arr.length; i < r; i++) {
            const s = this._arr[i].afterLineNumber;
            e <= s && (this._arr[i].afterLineNumber += n - e + 1);
          }
        }
        getWhitespacesTotalHeight() {
          return this._checkPendingChanges(), this._arr.length === 0 ? 0 : this.getWhitespacesAccumulatedHeight(this._arr.length - 1);
        }
        getWhitespacesAccumulatedHeight(e) {
          this._checkPendingChanges(), e = e | 0;
          let n = Math.max(0, this._prefixSumValidIndex + 1);
          n === 0 && (this._arr[0].prefixSum = this._arr[0].height, n++);
          for (let i = n; i <= e; i++) this._arr[i].prefixSum = this._arr[i - 1].prefixSum + this._arr[i].height;
          return this._prefixSumValidIndex = Math.max(this._prefixSumValidIndex, e), this._arr[e].prefixSum;
        }
        getLinesTotalHeight() {
          this._checkPendingChanges();
          const e = this._lineHeight * this._lineCount,
            n = this.getWhitespacesTotalHeight();
          return e + n + this._paddingTop + this._paddingBottom;
        }
        getWhitespaceAccumulatedHeightBeforeLineNumber(e) {
          this._checkPendingChanges(), e = e | 0;
          const n = this._findLastWhitespaceBeforeLineNumber(e);
          return n === -1 ? 0 : this.getWhitespacesAccumulatedHeight(n);
        }
        _findLastWhitespaceBeforeLineNumber(e) {
          e = e | 0;
          const n = this._arr;
          let i = 0,
            r = n.length - 1;
          for (; i <= r;) {
            const o = (r - i | 0) / 2 | 0,
              a = i + o | 0;
            if (n[a].afterLineNumber < e) {
              if (a + 1 >= n.length || n[a + 1].afterLineNumber >= e) return a;
              i = a + 1 | 0;
            } else r = a - 1 | 0;
          }
          return -1;
        }
        _findFirstWhitespaceAfterLineNumber(e) {
          e = e | 0;
          const i = this._findLastWhitespaceBeforeLineNumber(e) + 1;
          return i < this._arr.length ? i : -1;
        }
        getFirstWhitespaceIndexAfterLineNumber(e) {
          return this._checkPendingChanges(), e = e | 0, this._findFirstWhitespaceAfterLineNumber(e);
        }
        getVerticalOffsetForLineNumber(e, n = !1) {
          this._checkPendingChanges(), e = e | 0;
          let i;
          e > 1 ? i = this._lineHeight * (e - 1) : i = 0;
          const r = this.getWhitespaceAccumulatedHeightBeforeLineNumber(e - (n ? 1 : 0));
          return i + r + this._paddingTop;
        }
        getVerticalOffsetAfterLineNumber(e, n = !1) {
          this._checkPendingChanges(), e = e | 0;
          const i = this._lineHeight * e,
            r = this.getWhitespaceAccumulatedHeightBeforeLineNumber(e + (n ? 1 : 0));
          return i + r + this._paddingTop;
        }
        hasWhitespace() {
          return this._checkPendingChanges(), this.getWhitespacesCount() > 0;
        }
        getWhitespaceMinWidth() {
          if (this._checkPendingChanges(), this._minWidth === -1) {
            let e = 0;
            for (let n = 0, i = this._arr.length; n < i; n++) e = Math.max(e, this._arr[n].minWidth);
            this._minWidth = e;
          }
          return this._minWidth;
        }
        isAfterLines(e) {
          this._checkPendingChanges();
          const n = this.getLinesTotalHeight();
          return e > n;
        }
        isInTopPadding(e) {
          return this._paddingTop === 0 ? !1 : (this._checkPendingChanges(), e < this._paddingTop);
        }
        isInBottomPadding(e) {
          if (this._paddingBottom === 0) return !1;
          this._checkPendingChanges();
          const n = this.getLinesTotalHeight();
          return e >= n - this._paddingBottom;
        }
        getLineNumberAtOrAfterVerticalOffset(e) {
          if (this._checkPendingChanges(), e = e | 0, e < 0) return 1;
          const n = this._lineCount | 0,
            i = this._lineHeight;
          let r = 1,
            s = n;
          for (; r < s;) {
            const o = (r + s) / 2 | 0,
              a = this.getVerticalOffsetForLineNumber(o) | 0;
            if (e >= a + i) r = o + 1;else {
              if (e >= a) return o;
              s = o;
            }
          }
          return r > n ? n : r;
        }
        getLinesViewportData(e, n) {
          this._checkPendingChanges(), e = e | 0, n = n | 0;
          const i = this._lineHeight,
            r = this.getLineNumberAtOrAfterVerticalOffset(e) | 0,
            s = this.getVerticalOffsetForLineNumber(r) | 0;
          let o = this._lineCount | 0,
            a = this.getFirstWhitespaceIndexAfterLineNumber(r) | 0;
          const l = this.getWhitespacesCount() | 0;
          let c, u;
          a === -1 ? (a = l, u = o + 1, c = 0) : (u = this.getAfterLineNumberForWhitespaceIndex(a) | 0, c = this.getHeightForWhitespaceIndex(a) | 0);
          let d = s,
            h = d;
          const p = 5e5;
          let f = 0;
          s >= p && (f = Math.floor(s / p) * p, f = Math.floor(f / i) * i, h -= f);
          const g = [],
            _ = e + (n - e) / 2;
          let b = -1;
          for (let w = r; w <= o; w++) {
            if (b === -1) {
              const T = d,
                I = d + i;
              (T <= _ && _ < I || T > _) && (b = w);
            }
            for (d += i, g[w - r] = h, h += i; u === w;) h += c, d += c, a++, a >= l ? u = o + 1 : (u = this.getAfterLineNumberForWhitespaceIndex(a) | 0, c = this.getHeightForWhitespaceIndex(a) | 0);
            if (d >= n) {
              o = w;
              break;
            }
          }
          b === -1 && (b = o);
          const y = this.getVerticalOffsetForLineNumber(o) | 0;
          let S = r,
            k = o;
          return S < k && s < e && S++, S < k && y + i > n && k--, {
            bigNumbersDelta: f,
            startLineNumber: r,
            endLineNumber: o,
            relativeVerticalOffset: g,
            centeredLineNumber: b,
            completelyVisibleStartLineNumber: S,
            completelyVisibleEndLineNumber: k,
            lineHeight: this._lineHeight
          };
        }
        getVerticalOffsetForWhitespaceIndex(e) {
          this._checkPendingChanges(), e = e | 0;
          const n = this.getAfterLineNumberForWhitespaceIndex(e);
          let i;
          n >= 1 ? i = this._lineHeight * n : i = 0;
          let r;
          return e > 0 ? r = this.getWhitespacesAccumulatedHeight(e - 1) : r = 0, i + r + this._paddingTop;
        }
        getWhitespaceIndexAtOrAfterVerticallOffset(e) {
          this._checkPendingChanges(), e = e | 0;
          let n = 0,
            i = this.getWhitespacesCount() - 1;
          if (i < 0) return -1;
          const r = this.getVerticalOffsetForWhitespaceIndex(i),
            s = this.getHeightForWhitespaceIndex(i);
          if (e >= r + s) return -1;
          for (; n < i;) {
            const o = Math.floor((n + i) / 2),
              a = this.getVerticalOffsetForWhitespaceIndex(o),
              l = this.getHeightForWhitespaceIndex(o);
            if (e >= a + l) n = o + 1;else {
              if (e >= a) return o;
              i = o;
            }
          }
          return n;
        }
        getWhitespaceAtVerticalOffset(e) {
          this._checkPendingChanges(), e = e | 0;
          const n = this.getWhitespaceIndexAtOrAfterVerticallOffset(e);
          if (n < 0 || n >= this.getWhitespacesCount()) return null;
          const i = this.getVerticalOffsetForWhitespaceIndex(n);
          if (i > e) return null;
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
        getWhitespaceViewportData(e, n) {
          this._checkPendingChanges(), e = e | 0, n = n | 0;
          const i = this.getWhitespaceIndexAtOrAfterVerticallOffset(e),
            r = this.getWhitespacesCount() - 1;
          if (i < 0) return [];
          const s = [];
          for (let o = i; o <= r; o++) {
            const a = this.getVerticalOffsetForWhitespaceIndex(o),
              l = this.getHeightForWhitespaceIndex(o);
            if (a >= n) break;
            s.push({
              id: this.getIdForWhitespaceIndex(o),
              afterLineNumber: this.getAfterLineNumberForWhitespaceIndex(o),
              verticalOffset: a,
              height: l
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
        getIdForWhitespaceIndex(e) {
          return this._checkPendingChanges(), e = e | 0, this._arr[e].id;
        }
        getAfterLineNumberForWhitespaceIndex(e) {
          return this._checkPendingChanges(), e = e | 0, this._arr[e].afterLineNumber;
        }
        getHeightForWhitespaceIndex(e) {
          return this._checkPendingChanges(), e = e | 0, this._arr[e].height;
        }
      }, JXo.INSTANCE_COUNT = 0, mrh = JXo;
    }
  }),
  eQo,
  frh,
  FAr,
  U_n,
  vHe,
  grh,
  tQo,
  BAr,
  rRe = L({
    "viewModel.js"() {
      "use strict";

      E(), ho(), Da(), Js(), eQo = class {
        constructor(t, e, n, i) {
          this._viewportBrand = void 0, this.top = t | 0, this.left = e | 0, this.width = n | 0, this.height = i | 0;
        }
      }, frh = class {
        constructor(t, e) {
          this.tabSize = t, this.data = e;
        }
      }, FAr = class {
        constructor(t, e, n, i, r, s, o) {
          this._viewLineDataBrand = void 0, this.content = t, this.continuesWithWrappedLine = e, this.minColumn = n, this.maxColumn = i, this.startVisibleColumn = r, this.tokens = s, this.inlineDecorations = o;
        }
      }, U_n = class Fgu {
        constructor(e, n, i, r, s, o, a, l, c, u) {
          this.minColumn = e, this.maxColumn = n, this.content = i, this.continuesWithWrappedLine = r, this.isBasicASCII = Fgu.isBasicASCII(i, o), this.containsRTL = Fgu.containsRTL(i, this.isBasicASCII, s), this.tokens = a, this.inlineDecorations = l, this.tabSize = c, this.startVisibleColumn = u;
        }
        static isBasicASCII(e, n) {
          return n ? J4t(e) : !0;
        }
        static containsRTL(e, n, i) {
          return !n && i ? Q_t(e) : !1;
        }
      }, vHe = class {
        constructor(t, e, n) {
          this.range = t, this.inlineClassName = e, this.type = n;
        }
      }, grh = class {
        constructor(t, e, n, i) {
          this.startOffset = t, this.endOffset = e, this.inlineClassName = n, this.inlineClassNameAffectsLetterSpacing = i;
        }
        toInlineDecoration(t) {
          return new vHe(new zt(t, this.startOffset + 1, t, this.endOffset + 1), this.inlineClassName, this.inlineClassNameAffectsLetterSpacing ? 3 : 0);
        }
      }, tQo = class {
        constructor(t, e) {
          this._viewModelDecorationBrand = void 0, this.range = t, this.options = e;
        }
      }, BAr = class ycy {
        constructor(e, n, i) {
          this.color = e, this.zIndex = n, this.data = i;
        }
        static compareByRenderingProps(e, n) {
          return e.zIndex === n.zIndex ? e.color < n.color ? -1 : e.color > n.color ? 1 : 0 : e.zIndex - n.zIndex;
        }
        static equals(e, n) {
          return e.color === n.color && e.zIndex === n.zIndex && dm(e.data, n.data);
        }
        static equalsArr(e, n) {
          return dm(e, n, ycy.equals);
        }
      };
    }
  }),
  vrh,
  j_n,
  _rh,
  brh,
  Bh1 = L({
    "viewLayout.js"() {
      "use strict";

      E(), qt(), Ve(), Xte(), Fh1(), rRe(), XXo(), vrh = 125, j_n = class {
        constructor(t, e, n, i) {
          t = t | 0, e = e | 0, n = n | 0, i = i | 0, t < 0 && (t = 0), e < 0 && (e = 0), n < 0 && (n = 0), i < 0 && (i = 0), this.width = t, this.contentWidth = e, this.scrollWidth = Math.max(t, e), this.height = n, this.contentHeight = i, this.scrollHeight = Math.max(n, i);
        }
        equals(t) {
          return this.width === t.width && this.contentWidth === t.contentWidth && this.height === t.height && this.contentHeight === t.contentHeight;
        }
      }, _rh = class extends at {
        constructor(t, e) {
          super(), this._onDidContentSizeChange = this._register(new Ze()), this.onDidContentSizeChange = this._onDidContentSizeChange.event, this._dimensions = new j_n(0, 0, 0, 0), this._scrollable = this._register(new S6e({
            forceIntegerValues: !0,
            smoothScrollDuration: t,
            scheduleAtNextAnimationFrame: e
          })), this.onDidScroll = this._scrollable.onScroll;
        }
        getScrollable() {
          return this._scrollable;
        }
        setSmoothScrollDuration(t) {
          this._scrollable.setSmoothScrollDuration(t);
        }
        validateScrollPosition(t) {
          return this._scrollable.validateScrollPosition(t);
        }
        getScrollDimensions() {
          return this._dimensions;
        }
        setScrollDimensions(t) {
          if (this._dimensions.equals(t)) return;
          const e = this._dimensions;
          this._dimensions = t, this._scrollable.setScrollDimensions({
            width: t.width,
            scrollWidth: t.scrollWidth,
            height: t.height,
            scrollHeight: t.scrollHeight
          }, !0);
          const n = e.contentWidth !== t.contentWidth,
            i = e.contentHeight !== t.contentHeight;
          (n || i) && this._onDidContentSizeChange.fire(new Vih(e.contentWidth, e.contentHeight, t.contentWidth, t.contentHeight));
        }
        getFutureScrollPosition() {
          return this._scrollable.getFutureScrollPosition();
        }
        getCurrentScrollPosition() {
          return this._scrollable.getCurrentScrollPosition();
        }
        setScrollPositionNow(t) {
          this._scrollable.setScrollPositionNow(t);
        }
        setScrollPositionSmooth(t) {
          this._scrollable.setScrollPositionSmooth(t);
        }
        hasPendingScrollAnimation() {
          return this._scrollable.hasPendingScrollAnimation();
        }
      }, brh = class extends at {
        constructor(t, e, n) {
          super(), this._configuration = t;
          const i = this._configuration.options,
            r = i.get(151),
            s = i.get(88);
          this._linesLayout = new mrh(e, i.get(68), s.top, s.bottom), this._maxLineWidth = 0, this._overlayWidgetsMinWidth = 0, this._scrollable = this._register(new _rh(0, n)), this._configureSmoothScrollDuration(), this._scrollable.setScrollDimensions(new j_n(r.contentWidth, 0, r.height, 0)), this.onDidScroll = this._scrollable.onDidScroll, this.onDidContentSizeChange = this._scrollable.onDidContentSizeChange, this._updateHeight();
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
          this._scrollable.setSmoothScrollDuration(this._configuration.options.get(119) ? vrh : 0);
        }
        onConfigurationChanged(t) {
          const e = this._configuration.options;
          if (t.hasChanged(68) && this._linesLayout.setLineHeight(e.get(68)), t.hasChanged(88)) {
            const n = e.get(88);
            this._linesLayout.setPadding(n.top, n.bottom);
          }
          if (t.hasChanged(151)) {
            const n = e.get(151),
              i = n.contentWidth,
              r = n.height,
              s = this._scrollable.getScrollDimensions(),
              o = s.contentWidth;
            this._scrollable.setScrollDimensions(new j_n(i, s.contentWidth, r, this._getContentHeight(i, r, o)));
          } else this._updateHeight();
          t.hasChanged(119) && this._configureSmoothScrollDuration();
        }
        onFlushed(t) {
          this._linesLayout.onFlushed(t);
        }
        onLinesDeleted(t, e) {
          this._linesLayout.onLinesDeleted(t, e);
        }
        onLinesInserted(t, e) {
          this._linesLayout.onLinesInserted(t, e);
        }
        _getHorizontalScrollbarHeight(t, e) {
          const i = this._configuration.options.get(108);
          return i.horizontal === oO.Hidden || t >= e ? 0 : i.horizontalScrollbarSize;
        }
        _getContentHeight(t, e, n) {
          const i = this._configuration.options;
          let r = this._linesLayout.getLinesTotalHeight();
          return i.get(110) ? r += Math.max(0, e - i.get(68) - i.get(88).bottom) : i.get(108).ignoreHorizontalScrollbarInContentHeight || (r += this._getHorizontalScrollbarHeight(t, n)), r;
        }
        _updateHeight() {
          const t = this._scrollable.getScrollDimensions(),
            e = t.width,
            n = t.height,
            i = t.contentWidth;
          this._scrollable.setScrollDimensions(new j_n(e, t.contentWidth, n, this._getContentHeight(e, n, i)));
        }
        getCurrentViewport() {
          const t = this._scrollable.getScrollDimensions(),
            e = this._scrollable.getCurrentScrollPosition();
          return new eQo(e.scrollTop, e.scrollLeft, t.width, t.height);
        }
        getFutureViewport() {
          const t = this._scrollable.getScrollDimensions(),
            e = this._scrollable.getFutureScrollPosition();
          return new eQo(e.scrollTop, e.scrollLeft, t.width, t.height);
        }
        _computeContentWidth() {
          const t = this._configuration.options,
            e = this._maxLineWidth,
            n = t.get(152),
            i = t.get(52),
            r = t.get(151);
          if (n.isViewportWrapping) {
            const s = t.get(74);
            return e > r.contentWidth + i.typicalHalfwidthCharacterWidth && s.enabled && s.side === "right" ? e + r.verticalScrollbarWidth : e;
          } else {
            const s = t.get(109) * i.typicalHalfwidthCharacterWidth,
              o = this._linesLayout.getWhitespaceMinWidth();
            return Math.max(e + s + r.verticalScrollbarWidth, o, this._overlayWidgetsMinWidth);
          }
        }
        setMaxLineWidth(t) {
          this._maxLineWidth = t, this._updateContentWidth();
        }
        setOverlayWidgetsMinWidth(t) {
          this._overlayWidgetsMinWidth = t, this._updateContentWidth();
        }
        _updateContentWidth() {
          const t = this._scrollable.getScrollDimensions();
          this._scrollable.setScrollDimensions(new j_n(t.width, this._computeContentWidth(), t.height, t.contentHeight)), this._updateHeight();
        }
        saveState() {
          const t = this._scrollable.getFutureScrollPosition(),
            e = t.scrollTop,
            n = this._linesLayout.getLineNumberAtOrAfterVerticalOffset(e),
            i = this._linesLayout.getWhitespaceAccumulatedHeightBeforeLineNumber(n);
          return {
            scrollTop: e,
            scrollTopWithoutViewZones: e - i,
            scrollLeft: t.scrollLeft
          };
        }
        changeWhitespace(t) {
          const e = this._linesLayout.changeWhitespace(t);
          return e && this.onHeightMaybeChanged(), e;
        }
        getVerticalOffsetForLineNumber(t, e = !1) {
          return this._linesLayout.getVerticalOffsetForLineNumber(t, e);
        }
        getVerticalOffsetAfterLineNumber(t, e = !1) {
          return this._linesLayout.getVerticalOffsetAfterLineNumber(t, e);
        }
        isAfterLines(t) {
          return this._linesLayout.isAfterLines(t);
        }
        isInTopPadding(t) {
          return this._linesLayout.isInTopPadding(t);
        }
        isInBottomPadding(t) {
          return this._linesLayout.isInBottomPadding(t);
        }
        getLineNumberAtVerticalOffset(t) {
          return this._linesLayout.getLineNumberAtOrAfterVerticalOffset(t);
        }
        getWhitespaceAtVerticalOffset(t) {
          return this._linesLayout.getWhitespaceAtVerticalOffset(t);
        }
        getLinesViewportData() {
          const t = this.getCurrentViewport();
          return this._linesLayout.getLinesViewportData(t.top, t.top + t.height);
        }
        getLinesViewportDataAtScrollTop(t) {
          const e = this._scrollable.getScrollDimensions();
          return t + e.height > e.scrollHeight && (t = e.scrollHeight - e.height), t < 0 && (t = 0), this._linesLayout.getLinesViewportData(t, t + e.height);
        }
        getWhitespaceViewportData() {
          const t = this.getCurrentViewport();
          return this._linesLayout.getWhitespaceViewportData(t.top, t.top + t.height);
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
        validateScrollPosition(t) {
          return this._scrollable.validateScrollPosition(t);
        }
        setScrollPosition(t, e) {
          e === 1 ? this._scrollable.setScrollPositionNow(t) : this._scrollable.setScrollPositionSmooth(t);
        }
        hasPendingScrollAnimation() {
          return this._scrollable.hasPendingScrollAnimation();
        }
        deltaScrollNow(t, e) {
          const n = this._scrollable.getCurrentScrollPosition();
          this._scrollable.setScrollPositionNow({
            scrollLeft: n.scrollLeft + t,
            scrollTop: n.scrollTop + e
          });
        }
      };
    }
  }),
  UAr,
  S1t,
  yrh = L({
    "rgba.js"() {
      "use strict";

      E(), UAr = class bir {
        constructor(e, n, i, r) {
          this._rgba8Brand = void 0, this.r = bir._clamp(e), this.g = bir._clamp(n), this.b = bir._clamp(i), this.a = bir._clamp(r);
        }
        equals(e) {
          return this.r === e.r && this.g === e.g && this.b === e.b && this.a === e.a;
        }
        static _clamp(e) {
          return e < 0 ? 0 : e > 255 ? 255 : e | 0;
        }
      }, UAr.Empty = new UAr(0, 0, 0, 0), S1t = UAr;
    }
  }),
  nQo,
  iQo,
  Srh = L({
    "minimapTokensColorTracker.js"() {
      "use strict";

      E(), qt(), Ve(), yrh(), Ey(), nQo = class Scy extends at {
        constructor() {
          super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._updateColorMap(), this._register(HI.onDidChange(e => {
            e.changedColorMap && this._updateColorMap();
          }));
        }
        static getInstance() {
          return this._INSTANCE || (this._INSTANCE = nF(new Scy())), this._INSTANCE;
        }
        _updateColorMap() {
          const e = HI.getColorMap();
          if (!e) {
            this._colors = [S1t.Empty], this._backgroundIsLight = !0;
            return;
          }
          this._colors = [S1t.Empty];
          for (let i = 1; i < e.length; i++) {
            const r = e[i].rgba;
            this._colors[i] = new S1t(r.r, r.g, r.b, Math.round(r.a * 255));
          }
          const n = e[2].getRelativeLuminance();
          this._backgroundIsLight = n >= .5, this._onDidChange.fire(void 0);
        }
        getColor(e) {
          return (e < 1 || e >= this._colors.length) && (e = 2), this._colors[e];
        }
        backgroundIsLight() {
          return this._backgroundIsLight;
        }
      }, nQo._INSTANCE = null, iQo = nQo;
    }
  });
function rQo(t, e) {
  return !(e.options.hideInCommentTokens && sQo(t, e) || e.options.hideInStringTokens && oQo(t, e));
}
function sQo(t, e) {
  return krh(t, e.range, n => n === 1);
}
function oQo(t, e) {
  return krh(t, e.range, n => n === 2);
}
function krh(t, e, n) {
  for (let i = e.startLineNumber; i <= e.endLineNumber; i++) {
    const r = t.tokenization.getLineTokens(i),
      s = i === e.startLineNumber,
      o = i === e.endLineNumber;
    let a = s ? r.findTokenIndexAtOffset(e.startColumn - 1) : 0;
    for (; a < r.getCount() && !(o && r.getStartOffset(a) > e.endColumn - 1);) {
      if (!n(r.getStandardTokenType(a))) return !1;
      a++;
    }
  }
  return !0;
}