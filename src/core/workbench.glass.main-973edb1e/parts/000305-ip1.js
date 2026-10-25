function ip1(t) {
  const e = t.lineContent;
  let n, i, r;
  t.stopRenderingLineAfter !== -1 && t.stopRenderingLineAfter < e.length ? (n = !0, i = e.length - t.stopRenderingLineAfter, r = t.stopRenderingLineAfter) : (n = !1, i = 0, r = e.length);
  let s = rp1(e, t.containsRTL, t.lineTokens, t.fauxIndentLength, r);
  t.renderControlCharacters && !t.isBasicASCII && (s = op1(e, s)), (t.renderWhitespace === 4 || t.renderWhitespace === 1 || t.renderWhitespace === 2 && t.selectionsOnLine || t.renderWhitespace === 3 && !t.continuesWithWrappedLine) && (s = ap1(t, e, r, s));
  let o = 0;
  if (t.lineDecorations.length > 0) {
    for (let a = 0, l = t.lineDecorations.length; a < l; a++) {
      const c = t.lineDecorations[a];
      c.type === 3 || c.type === 1 ? o |= 1 : c.type === 2 && (o |= 2);
    }
    s = lp1(e, r, s, t.lineDecorations);
  }
  return t.containsRTL || (s = sp1(e, s, !t.isBasicASCII || t.fontLigatures)), new ush(t.useMonospaceOptimizations, t.canUseHalfwidthRightwardsArrow, e, r, n, i, s, o, t.fauxIndentLength, t.tabSize, t.startVisibleColumn, t.containsRTL, t.spaceWidth, t.renderSpaceCharCode, t.renderWhitespace, t.renderControlCharacters);
}
function rp1(t, e, n, i, r) {
  const s = [];
  let o = 0;
  i > 0 && (s[o++] = new L8(i, "", 0, !1));
  let a = i;
  for (let l = 0, c = n.getCount(); l < c; l++) {
    const u = n.getEndOffset(l);
    if (u <= i) continue;
    const d = n.getClassName(l);
    if (u >= r) {
      const p = e ? Q_t(t.substring(a, r)) : !1;
      s[o++] = new L8(r, d, 0, p);
      break;
    }
    const h = e ? Q_t(t.substring(a, u)) : !1;
    s[o++] = new L8(u, d, 0, h), a = u;
  }
  return s;
}
function sp1(t, e, n) {
  let i = 0;
  const r = [];
  let s = 0;
  if (n) for (let o = 0, a = e.length; o < a; o++) {
    const l = e[o],
      c = l.endIndex;
    if (i + 50 < c) {
      const u = l.type,
        d = l.metadata,
        h = l.containsRTL;
      let p = -1,
        f = i;
      for (let g = i; g < c; g++) t.charCodeAt(g) === li.Space && (p = g), p !== -1 && g - f >= 50 && (r[s++] = new L8(p + 1, u, d, h), f = p + 1, p = -1);
      f !== c && (r[s++] = new L8(c, u, d, h));
    } else r[s++] = l;
    i = c;
  } else for (let o = 0, a = e.length; o < a; o++) {
    const l = e[o],
      c = l.endIndex,
      u = c - i;
    if (u > 50) {
      const d = l.type,
        h = l.metadata,
        p = l.containsRTL,
        f = Math.ceil(u / 50);
      for (let g = 1; g < f; g++) {
        const _ = i + g * 50;
        r[s++] = new L8(_, d, h, p);
      }
      r[s++] = new L8(c, d, h, p);
    } else r[s++] = l;
    i = c;
  }
  return r;
}
function lsh(t) {
  return t < 32 ? t !== li.Tab : t === 127 || t >= 8234 && t <= 8238 || t >= 8294 && t <= 8297 || t >= 8206 && t <= 8207 || t === 1564;
}
function op1(t, e) {
  const n = [];
  let i = new L8(0, "", 0, !1),
    r = 0;
  for (const s of e) {
    const o = s.endIndex;
    for (; r < o; r++) {
      const a = t.charCodeAt(r);
      lsh(a) && (r > i.endIndex && (i = new L8(r, s.type, s.metadata, s.containsRTL), n.push(i)), i = new L8(r + 1, "mtkcontrol", s.metadata, !1), n.push(i));
    }
    r > i.endIndex && (i = new L8(o, s.type, s.metadata, s.containsRTL), n.push(i));
  }
  return n;
}
function ap1(t, e, n, i) {
  const r = t.continuesWithWrappedLine,
    s = t.fauxIndentLength,
    o = t.tabSize,
    a = t.startVisibleColumn,
    l = t.useMonospaceOptimizations,
    c = t.selectionsOnLine,
    u = t.renderWhitespace === 1,
    d = t.renderWhitespace === 3,
    h = t.renderSpaceWidth !== t.spaceWidth,
    p = [];
  let f = 0,
    g = 0,
    _ = i[g].type,
    b = i[g].containsRTL,
    y = i[g].endIndex;
  const S = i.length;
  let k = !1,
    w = vY(e),
    T;
  w === -1 ? (k = !0, w = n, T = n) : T = cAe(e);
  let I = !1,
    A = 0,
    P = c && c[A],
    M = a % o;
  for (let O = s; O < n; O++) {
    const U = e.charCodeAt(O);
    P && O >= P.endOffset && (A++, P = c && c[A]);
    let j;
    if (O < w || O > T) j = !0;else if (U === li.Tab) j = !0;else if (U === li.Space) {
      if (u) {
        if (I) j = !0;else {
          const $ = O + 1 < n ? e.charCodeAt(O + 1) : li.Null;
          j = $ === li.Space || $ === li.Tab;
        }
      } else j = !0;
    } else j = !1;
    if (j && c && (j = !!P && P.startOffset <= O && P.endOffset > O), j && d && (j = k || O > T), j && b && O >= w && O <= T && (j = !1), I) {
      if (!j || !l && M >= o) {
        if (h) {
          const $ = f > 0 ? p[f - 1].endIndex : s;
          for (let H = $ + 1; H <= O; H++) p[f++] = new L8(H, "mtkw", 1, !1);
        } else p[f++] = new L8(O, "mtkw", 1, !1);
        M = M % o;
      }
    } else (O === y || j && O > s) && (p[f++] = new L8(O, _, 0, b), M = M % o);
    for (U === li.Tab ? M = o : Z_t(U) ? M += 2 : M++, I = j; O === y && (g++, g < S);) _ = i[g].type, b = i[g].containsRTL, y = i[g].endIndex;
  }
  let N = !1;
  if (I) if (r && u) {
    const O = n > 0 ? e.charCodeAt(n - 1) : li.Null,
      U = n > 1 ? e.charCodeAt(n - 2) : li.Null;
    O === li.Space && U !== li.Space && U !== li.Tab || (N = !0);
  } else N = !0;
  if (N) {
    if (h) {
      const O = f > 0 ? p[f - 1].endIndex : s;
      for (let U = O + 1; U <= n; U++) p[f++] = new L8(U, "mtkw", 1, !1);
    } else p[f++] = new L8(n, "mtkw", 1, !1);
  } else p[f++] = new L8(n, _, 0, b);
  return p;
}
function lp1(t, e, n, i) {
  i.sort(kZ.compare);
  const r = ash.normalize(t, i),
    s = r.length;
  let o = 0;
  const a = [];
  let l = 0,
    c = 0;
  for (let d = 0, h = n.length; d < h; d++) {
    const p = n[d],
      f = p.endIndex,
      g = p.type,
      _ = p.metadata,
      b = p.containsRTL;
    for (; o < s && r[o].startOffset < f;) {
      const y = r[o];
      if (y.startOffset > c && (c = y.startOffset, a[l++] = new L8(c, g, _, b)), y.endOffset + 1 <= f) c = y.endOffset + 1, a[l++] = new L8(c, g + " " + y.className, _ | y.metadata, b), o++;else {
        c = f, a[l++] = new L8(c, g + " " + y.className, _ | y.metadata, b);
        break;
      }
    }
    f > c && (c = f, a[l++] = new L8(c, g, _, b));
  }
  const u = n[n.length - 1].endIndex;
  if (o < s && r[o].startOffset === u) for (; o < s && r[o].startOffset === u;) {
    const d = r[o];
    a[l++] = new L8(c, d.className, d.metadata, !1), o++;
  }
  return a;
}
function cp1(t, e) {
  const n = t.fontIsMonospace,
    i = t.canUseHalfwidthRightwardsArrow,
    r = t.containsForeignElements,
    s = t.lineContent,
    o = t.len,
    a = t.isOverflowing,
    l = t.overflowingCharCount,
    c = t.parts,
    u = t.fauxIndentLength,
    d = t.tabSize,
    h = t.startVisibleColumn,
    p = t.containsRTL,
    f = t.spaceWidth,
    g = t.renderSpaceCharCode,
    _ = t.renderWhitespace,
    b = t.renderControlCharacters,
    y = new XAr(o + 1, c.length);
  let S = !1,
    k = 0,
    w = h,
    T = 0,
    I = 0,
    A = 0;
  p ? e.appendString('<span dir="ltr">') : e.appendString("<span>");
  for (let P = 0, M = c.length; P < M; P++) {
    const N = c[P],
      O = N.endIndex,
      U = N.type,
      j = N.containsRTL,
      $ = _ !== 0 && N.isWhitespace(),
      H = $ && !n && (U === "mtkw" || !r),
      W = k === O && N.isPseudoAfter();
    if (T = 0, e.appendString("<span "), j && e.appendString('style="unicode-bidi:isolate" '), e.appendString('class="'), e.appendString(H ? "mtkz" : U), e.appendASCIICharCode(li.DoubleQuote), $) {
      let z = 0;
      {
        let K = k,
          G = w;
        for (; K < O; K++) {
          const Q = (s.charCodeAt(K) === li.Tab ? d - G % d : 1) | 0;
          z += Q, K >= u && (G += Q);
        }
      }
      for (H && (e.appendString(' style="width:'), e.appendString(String(f * z)), e.appendString('px"')), e.appendASCIICharCode(li.GreaterThan); k < O; k++) {
        y.setColumnInfo(k + 1, P - A, T, I), A = 0;
        const K = s.charCodeAt(k);
        let G, Y;
        if (K === li.Tab) {
          G = d - w % d | 0, Y = G, !i || Y > 1 ? e.appendCharCode(8594) : e.appendCharCode(65515);
          for (let Q = 2; Q <= Y; Q++) e.appendCharCode(160);
        } else G = 2, Y = 1, e.appendCharCode(g), e.appendCharCode(8204);
        T += G, I += Y, k >= u && (w += Y);
      }
    } else for (e.appendASCIICharCode(li.GreaterThan); k < O; k++) {
      y.setColumnInfo(k + 1, P - A, T, I), A = 0;
      const z = s.charCodeAt(k);
      let K = 1,
        G = 1;
      switch (z) {
        case li.Tab:
          K = d - w % d, G = K;
          for (let Y = 1; Y <= K; Y++) e.appendCharCode(160);
          break;
        case li.Space:
          e.appendCharCode(160);
          break;
        case li.LessThan:
          e.appendString("&lt;");
          break;
        case li.GreaterThan:
          e.appendString("&gt;");
          break;
        case li.Ampersand:
          e.appendString("&amp;");
          break;
        case li.Null:
          b ? e.appendCharCode(9216) : e.appendString("&#00;");
          break;
        case li.UTF8_BOM:
        case li.LINE_SEPARATOR:
        case li.PARAGRAPH_SEPARATOR:
        case li.NEXT_LINE:
          e.appendCharCode(65533);
          break;
        default:
          Z_t(z) && G++, b && z < 32 ? e.appendCharCode(9216 + z) : b && z === 127 ? e.appendCharCode(9249) : b && lsh(z) ? (e.appendString("[U+"), e.appendString(up1(z)), e.appendString("]"), K = 8, G = K) : e.appendCharCode(z);
      }
      T += K, I += G, k >= u && (w += G);
    }
    W ? A++ : A = 0, k >= o && !S && N.isPseudoAfter() && (S = !0, y.setColumnInfo(k + 1, P, T, I)), e.appendString("</span>");
  }
  return S || y.setColumnInfo(o + 1, c.length - 1, T, I), a && (e.appendString('<span class="mtkoverflow">'), e.appendString(D(931, null, dp1(l))), e.appendString("</span>")), e.appendString("</span>"), new QAr(y, p, r);
}
function up1(t) {
  return t.toString(16).toUpperCase().padStart(4, "0");
}
function dp1(t) {
  return t < 1024 ? D(932, null, t) : t < 1024 * 1024 ? `${(t / 1024).toFixed(1)} KB` : `${(t / 1024 / 1024).toFixed(1)} MB`;
}
var RQo,
  I1t,
  PQo,
  XAr,
  QAr,
  csh,
  ush,
  s8t = L({
    "viewLineRenderer.js"() {
      "use strict";

      E(), Lt(), T0(), Da(), iHe(), E1t(), tp1(), RQo = class {
        constructor(t, e) {
          this.startOffset = t, this.endOffset = e;
        }
        equals(t) {
          return this.startOffset === t.startOffset && this.endOffset === t.endOffset;
        }
      }, I1t = class {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
          this.useMonospaceOptimizations = t, this.canUseHalfwidthRightwardsArrow = e, this.lineContent = n, this.continuesWithWrappedLine = i, this.isBasicASCII = r, this.containsRTL = s, this.fauxIndentLength = o, this.lineTokens = a, this.lineDecorations = l.sort(kZ.compare), this.tabSize = c, this.startVisibleColumn = u, this.spaceWidth = d, this.stopRenderingLineAfter = f, this.renderWhitespace = g === "all" ? 4 : g === "boundary" ? 1 : g === "selection" ? 2 : g === "trailing" ? 3 : 0, this.renderControlCharacters = _, this.fontLigatures = b, this.selectionsOnLine = y && y.sort((w, T) => w.startOffset < T.startOffset ? -1 : 1);
          const S = Math.abs(p - d),
            k = Math.abs(h - d);
          S < k ? (this.renderSpaceWidth = p, this.renderSpaceCharCode = 11825) : (this.renderSpaceWidth = h, this.renderSpaceCharCode = 183);
        }
        sameSelection(t) {
          if (this.selectionsOnLine === null) return t === null;
          if (t === null || t.length !== this.selectionsOnLine.length) return !1;
          for (let e = 0; e < this.selectionsOnLine.length; e++) if (!this.selectionsOnLine[e].equals(t[e])) return !1;
          return !0;
        }
        equals(t) {
          return this.useMonospaceOptimizations === t.useMonospaceOptimizations && this.canUseHalfwidthRightwardsArrow === t.canUseHalfwidthRightwardsArrow && this.lineContent === t.lineContent && this.continuesWithWrappedLine === t.continuesWithWrappedLine && this.isBasicASCII === t.isBasicASCII && this.containsRTL === t.containsRTL && this.fauxIndentLength === t.fauxIndentLength && this.tabSize === t.tabSize && this.startVisibleColumn === t.startVisibleColumn && this.spaceWidth === t.spaceWidth && this.renderSpaceWidth === t.renderSpaceWidth && this.renderSpaceCharCode === t.renderSpaceCharCode && this.stopRenderingLineAfter === t.stopRenderingLineAfter && this.renderWhitespace === t.renderWhitespace && this.renderControlCharacters === t.renderControlCharacters && this.fontLigatures === t.fontLigatures && kZ.equalsArr(this.lineDecorations, t.lineDecorations) && this.lineTokens.equals(t.lineTokens) && this.sameSelection(t.selectionsOnLine);
        }
      }, PQo = class {
        constructor(t, e) {
          this.partIndex = t, this.charIndex = e;
        }
      }, XAr = class bft {
        static getPartIndex(e) {
          return (e & 4294901760) >>> 16;
        }
        static getCharIndex(e) {
          return (e & 65535) >>> 0;
        }
        constructor(e, n) {
          this.length = e, this._data = new Uint32Array(this.length), this._horizontalOffset = new Uint32Array(this.length);
        }
        setColumnInfo(e, n, i, r) {
          const s = (n << 16 | i << 0) >>> 0;
          this._data[e - 1] = s, this._horizontalOffset[e - 1] = r;
        }
        getHorizontalOffset(e) {
          return this._horizontalOffset.length === 0 ? 0 : this._horizontalOffset[e - 1];
        }
        charOffsetToPartData(e) {
          return this.length === 0 ? 0 : e < 0 ? this._data[0] : e >= this.length ? this._data[this.length - 1] : this._data[e];
        }
        getDomPosition(e) {
          const n = this.charOffsetToPartData(e - 1),
            i = bft.getPartIndex(n),
            r = bft.getCharIndex(n);
          return new PQo(i, r);
        }
        getColumn(e, n) {
          return this.partDataToCharOffset(e.partIndex, n, e.charIndex) + 1;
        }
        partDataToCharOffset(e, n, i) {
          if (this.length === 0) return 0;
          const r = (e << 16 | i << 0) >>> 0;
          let s = 0,
            o = this.length - 1;
          for (; s + 1 < o;) {
            const g = s + o >>> 1,
              _ = this._data[g];
            if (_ === r) return g;
            _ > r ? o = g : s = g;
          }
          if (s === o) return s;
          const a = this._data[s],
            l = this._data[o];
          if (a === r) return s;
          if (l === r) return o;
          const c = bft.getPartIndex(a),
            u = bft.getCharIndex(a),
            d = bft.getPartIndex(l);
          let h;
          c !== d ? h = n : h = bft.getCharIndex(l);
          const p = i - u,
            f = h - i;
          return p <= f ? s : o;
        }
        inflate() {
          const e = [];
          for (let n = 0; n < this.length; n++) {
            const i = this._data[n],
              r = bft.getPartIndex(i),
              s = bft.getCharIndex(i),
              o = this._horizontalOffset[n];
            e.push([r, s, o]);
          }
          return e;
        }
      }, QAr = class {
        constructor(t, e, n) {
          this._renderLineOutputBrand = void 0, this.characterMapping = t, this.containsRTL = e, this.containsForeignElements = n;
        }
      }, csh = class {
        constructor(t, e, n, i) {
          this.characterMapping = t, this.html = e, this.containsRTL = n, this.containsForeignElements = i;
        }
      }, ush = class {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
          this.fontIsMonospace = t, this.canUseHalfwidthRightwardsArrow = e, this.lineContent = n, this.len = i, this.isOverflowing = r, this.overflowingCharCount = s, this.parts = o, this.containsForeignElements = a, this.fauxIndentLength = l, this.tabSize = c, this.startVisibleColumn = u, this.containsRTL = d, this.spaceWidth = h, this.renderSpaceCharCode = p, this.renderWhitespace = f, this.renderControlCharacters = g;
        }
      };
    }
  });
function hp1(t, e, n, i, r) {
  return new hsh(t, e, n, i, r);
}
function pp1(t, e, n, i, r) {
  return new NQo(t, e, n, i, r);
}
function MQo(t, e, n) {
  const i = e.textContent.length;
  let r = -1;
  for (; e;) e = e.previousSibling, r++;
  return t.getColumn(new PQo(r, n), i);
}
var dsh,
  o8t,
  DQo,
  x1t,
  Wli,
  NQo,
  hsh,
  LQo,
  OQo = L({
    "viewLine.js"() {
      "use strict";

      E(), R_(), uF(), Ri(), ep1(), z_n(), E1t(), s8t(), SE(), u2(), dsh = (function () {
        return vw ? !0 : !(n_ || I8 || Zke);
      })(), o8t = !0, DQo = class Ecy {
        constructor(e, n) {
          this._viewGpuContext = e, this._options = n, this._isMaybeInvalid = !0, this._renderedViewLine = null;
        }
        getDomNode() {
          return this._renderedViewLine && this._renderedViewLine.domNode ? this._renderedViewLine.domNode.domNode : null;
        }
        setDomNode(e) {
          if (this._renderedViewLine) this._renderedViewLine.domNode = I0(e);else throw new Error("I have no rendered view line to set the dom node to...");
        }
        onContentChanged() {
          this._isMaybeInvalid = !0;
        }
        onTokensChanged() {
          this._isMaybeInvalid = !0;
        }
        onDecorationsChanged() {
          this._isMaybeInvalid = !0;
        }
        onOptionsChanged(e) {
          this._isMaybeInvalid = !0, this._options = e;
        }
        onSelectionChanged() {
          return JAe(this._options.themeType) || this._options.renderWhitespace === "selection" ? (this._isMaybeInvalid = !0, !0) : !1;
        }
        renderLine(e, n, i, r, s) {
          if (this._options.useGpu && this._viewGpuContext?.canRender(this._options, r, e)) return this._renderedViewLine?.domNode?.domNode.remove(), this._renderedViewLine = null, !1;
          if (this._isMaybeInvalid === !1) return !1;
          this._isMaybeInvalid = !1;
          const o = r.getViewLineRenderingData(e),
            a = this._options,
            l = kZ.filter(o.inlineDecorations, e, o.minColumn, o.maxColumn);
          let c = null;
          if (JAe(a.themeType) || this._options.renderWhitespace === "selection") {
            const p = r.selections;
            for (const f of p) {
              if (f.endLineNumber < e || f.startLineNumber > e) continue;
              const g = f.startLineNumber === e ? f.startColumn : o.minColumn,
                _ = f.endLineNumber === e ? f.endColumn : o.maxColumn;
              g < _ && (JAe(a.themeType) && l.push(new kZ(g, _, "inline-selected-text", 0)), this._options.renderWhitespace === "selection" && (c || (c = []), c.push(new RQo(g - 1, _ - 1))));
            }
          }
          const u = new I1t(a.useMonospaceOptimizations, a.canUseHalfwidthRightwardsArrow, o.content, o.continuesWithWrappedLine, o.isBasicASCII, o.containsRTL, o.minColumn - 1, o.tokens, l, o.tabSize, o.startVisibleColumn, a.spaceWidth, a.middotWidth, a.wsmiddotWidth, a.stopRenderingLineAfter, a.renderWhitespace, a.renderControlCharacters, a.fontLigatures !== _nt.OFF, c);
          if (this._renderedViewLine && this._renderedViewLine.input.equals(u)) return !1;
          s.appendString('<div style="top:'), s.appendString(String(n)), s.appendString("px;height:"), s.appendString(String(i)), s.appendString('px;" class="'), s.appendString(Ecy.CLASS_NAME), s.appendString('">');
          const d = r8t(u, s);
          s.appendString("</div>");
          let h = null;
          return o8t && dsh && o.isBasicASCII && a.useMonospaceOptimizations && d.containsForeignElements === 0 && (h = new Wli(this._renderedViewLine ? this._renderedViewLine.domNode : null, u, d.characterMapping)), h || (h = LQo(this._renderedViewLine ? this._renderedViewLine.domNode : null, u, d.characterMapping, d.containsRTL, d.containsForeignElements)), this._renderedViewLine = h, !0;
        }
        layoutLine(e, n, i) {
          this._renderedViewLine && this._renderedViewLine.domNode && (this._renderedViewLine.domNode.setTop(n), this._renderedViewLine.domNode.setHeight(i));
        }
        getWidth(e) {
          return this._renderedViewLine ? this._renderedViewLine.getWidth(e) : 0;
        }
        getWidthIsFast() {
          return this._renderedViewLine ? this._renderedViewLine.getWidthIsFast() : !0;
        }
        needsMonospaceFontCheck() {
          return this._renderedViewLine ? this._renderedViewLine instanceof Wli : !1;
        }
        monospaceAssumptionsAreValid() {
          return this._renderedViewLine && this._renderedViewLine instanceof Wli ? this._renderedViewLine.monospaceAssumptionsAreValid() : o8t;
        }
        onMonospaceAssumptionsInvalidated() {
          this._renderedViewLine && this._renderedViewLine instanceof Wli && (this._renderedViewLine = this._renderedViewLine.toSlowRenderedLine());
        }
        getVisibleRangesForRange(e, n, i, r) {
          if (!this._renderedViewLine) return null;
          n = Math.min(this._renderedViewLine.input.lineContent.length + 1, Math.max(1, n)), i = Math.min(this._renderedViewLine.input.lineContent.length + 1, Math.max(1, i));
          const s = this._renderedViewLine.input.stopRenderingLineAfter;
          if (s !== -1 && n > s + 1 && i > s + 1) return new YAr(!0, [new Pnt(this.getWidth(r), 0)]);
          s !== -1 && n > s + 1 && (n = s + 1), s !== -1 && i > s + 1 && (i = s + 1);
          const o = this._renderedViewLine.getVisibleRangesForRange(e, n, i, r);
          return o && o.length > 0 ? new YAr(!1, o) : null;
        }
        getColumnOfNodeOffset(e, n) {
          return this._renderedViewLine ? this._renderedViewLine.getColumnOfNodeOffset(e, n) : 1;
        }
      }, DQo.CLASS_NAME = "view-line", x1t = DQo, Wli = class {
        constructor(t, e, n) {
          this._cachedWidth = -1, this.domNode = t, this.input = e;
          const i = Math.floor(e.lineContent.length / 300);
          if (i > 0) {
            this._keyColumnPixelOffsetCache = new Float32Array(i);
            for (let r = 0; r < i; r++) this._keyColumnPixelOffsetCache[r] = -1;
          } else this._keyColumnPixelOffsetCache = null;
          this._characterMapping = n, this._charWidth = e.spaceWidth;
        }
        getWidth(t) {
          if (!this.domNode || this.input.lineContent.length < 300) {
            const e = this._characterMapping.getHorizontalOffset(this._characterMapping.length);
            return Math.round(this._charWidth * e);
          }
          return this._cachedWidth === -1 && (this._cachedWidth = this._getReadingTarget(this.domNode).offsetWidth, t?.markDidDomLayout()), this._cachedWidth;
        }
        getWidthIsFast() {
          return this.input.lineContent.length < 300 || this._cachedWidth !== -1;
        }
        monospaceAssumptionsAreValid() {
          if (!this.domNode) return o8t;
          if (this.input.lineContent.length < 300) {
            const t = this.getWidth(null),
              e = this.domNode.domNode.firstChild.offsetWidth;
            Math.abs(t - e) >= 2 && (console.warn("monospace assumptions have been violated, therefore disabling monospace optimizations!"), o8t = !1);
          }
          return o8t;
        }
        toSlowRenderedLine() {
          return LQo(this.domNode, this.input, this._characterMapping, !1, 0);
        }
        getVisibleRangesForRange(t, e, n, i) {
          const r = this._getColumnPixelOffset(t, e, i),
            s = this._getColumnPixelOffset(t, n, i);
          return [new Pnt(r, s - r)];
        }
        _getColumnPixelOffset(t, e, n) {
          if (e <= 300) {
            const l = this._characterMapping.getHorizontalOffset(e);
            return this._charWidth * l;
          }
          const i = Math.floor((e - 1) / 300) - 1,
            r = (i + 1) * 300 + 1;
          let s = -1;
          if (this._keyColumnPixelOffsetCache && (s = this._keyColumnPixelOffsetCache[i], s === -1 && (s = this._actualReadPixelOffset(t, r, n), this._keyColumnPixelOffsetCache[i] = s)), s === -1) {
            const l = this._characterMapping.getHorizontalOffset(e);
            return this._charWidth * l;
          }
          const o = this._characterMapping.getHorizontalOffset(r),
            a = this._characterMapping.getHorizontalOffset(e);
          return s + this._charWidth * (a - o);
        }
        _getReadingTarget(t) {
          return t.domNode.firstChild;
        }
        _actualReadPixelOffset(t, e, n) {
          if (!this.domNode) return -1;
          const i = this._characterMapping.getDomPosition(e),
            r = Hli.readHorizontalRanges(this._getReadingTarget(this.domNode), i.partIndex, i.charIndex, i.partIndex, i.charIndex, n);
          return !r || r.length === 0 ? -1 : r[0].left;
        }
        getColumnOfNodeOffset(t, e) {
          return MQo(this._characterMapping, t, e);
        }
      }, NQo = class {
        constructor(t, e, n, i, r) {
          if (this.domNode = t, this.input = e, this._characterMapping = n, this._isWhitespaceOnly = /^\s*$/.test(e.lineContent), this._containsForeignElements = r, this._cachedWidth = -1, this._pixelOffsetCache = null, !i || this._characterMapping.length === 0) {
            this._pixelOffsetCache = new Float32Array(Math.max(2, this._characterMapping.length + 1));
            for (let s = 0, o = this._characterMapping.length; s <= o; s++) this._pixelOffsetCache[s] = -1;
          }
        }
        _getReadingTarget(t) {
          return t.domNode.firstChild;
        }
        getWidth(t) {
          return this.domNode ? (this._cachedWidth === -1 && (this._cachedWidth = this._getReadingTarget(this.domNode).offsetWidth, t?.markDidDomLayout()), this._cachedWidth) : 0;
        }
        getWidthIsFast() {
          return this._cachedWidth !== -1;
        }
        getVisibleRangesForRange(t, e, n, i) {
          if (!this.domNode) return null;
          if (this._pixelOffsetCache !== null) {
            const r = this._readPixelOffset(this.domNode, t, e, i);
            if (r === -1) return null;
            const s = this._readPixelOffset(this.domNode, t, n, i);
            return s === -1 ? null : [new Pnt(r, s - r)];
          }
          return this._readVisibleRangesForRange(this.domNode, t, e, n, i);
        }
        _readVisibleRangesForRange(t, e, n, i, r) {
          if (n === i) {
            const s = this._readPixelOffset(t, e, n, r);
            return s === -1 ? null : [new Pnt(s, 0)];
          } else return this._readRawVisibleRangesForRange(t, n, i, r);
        }
        _readPixelOffset(t, e, n, i) {
          if (this._characterMapping.length === 0) {
            if (this._containsForeignElements === 0 || this._containsForeignElements === 2) return 0;
            if (this._containsForeignElements === 1) return this.getWidth(i);
            const r = this._getReadingTarget(t);
            return r.firstChild ? (i.markDidDomLayout(), r.firstChild.offsetWidth) : 0;
          }
          if (this._pixelOffsetCache !== null) {
            const r = this._pixelOffsetCache[n];
            if (r !== -1) return r;
            const s = this._actualReadPixelOffset(t, e, n, i);
            return this._pixelOffsetCache[n] = s, s;
          }
          return this._actualReadPixelOffset(t, e, n, i);
        }
        _actualReadPixelOffset(t, e, n, i) {
          if (this._characterMapping.length === 0) {
            const a = Hli.readHorizontalRanges(this._getReadingTarget(t), 0, 0, 0, 0, i);
            return !a || a.length === 0 ? -1 : a[0].left;
          }
          if (n === this._characterMapping.length && this._isWhitespaceOnly && this._containsForeignElements === 0) return this.getWidth(i);
          const r = this._characterMapping.getDomPosition(n),
            s = Hli.readHorizontalRanges(this._getReadingTarget(t), r.partIndex, r.charIndex, r.partIndex, r.charIndex, i);
          if (!s || s.length === 0) return -1;
          const o = s[0].left;
          if (this.input.isBasicASCII) {
            const a = this._characterMapping.getHorizontalOffset(n),
              l = Math.round(this.input.spaceWidth * a);
            if (Math.abs(l - o) <= 1) return l;
          }
          return o;
        }
        _readRawVisibleRangesForRange(t, e, n, i) {
          if (e === 1 && n === this._characterMapping.length) return [new Pnt(0, this.getWidth(i))];
          const r = this._characterMapping.getDomPosition(e),
            s = this._characterMapping.getDomPosition(n);
          return Hli.readHorizontalRanges(this._getReadingTarget(t), r.partIndex, r.charIndex, s.partIndex, s.charIndex, i);
        }
        getColumnOfNodeOffset(t, e) {
          return MQo(this._characterMapping, t, e);
        }
      }, hsh = class extends NQo {
        _readVisibleRangesForRange(t, e, n, i, r) {
          const s = super._readVisibleRangesForRange(t, e, n, i, r);
          if (!s || s.length === 0 || n === i || n === 1 && i === this._characterMapping.length) return s;
          if (!this.input.containsRTL) {
            const o = this._readPixelOffset(t, e, i, r);
            if (o !== -1) {
              const a = s[s.length - 1];
              a.left < o && (a.width = o - a.left);
            }
          }
          return s;
        }
      }, LQo = (function () {
        return Cyt ? hp1 : pp1;
      })();
    }
  });
function Gli(t) {
  return {
    isAfterLines: !1,
    horizontalDistanceToText: t
  };
}
function mp1(t, e, n) {
  const i = document.createRange();
  let r = t.elementFromPoint(e, n);
  if (r !== null) {
    for (; r && r.firstChild && r.firstChild.nodeType !== r.firstChild.TEXT_NODE && r.lastChild && r.lastChild.firstChild;) r = r.lastChild;
    const s = r.getBoundingClientRect(),
      a = Qr(r).getComputedStyle(r, null),
      l = a.getPropertyValue("font-style"),
      c = a.getPropertyValue("font-variant"),
      u = a.getPropertyValue("font-weight"),
      d = a.getPropertyValue("font-size"),
      h = a.getPropertyValue("line-height"),
      p = a.getPropertyValue("font-family"),
      f = `${l} ${c} ${u} ${d}/${h} ${p}`,
      g = r.innerText;
    let _ = s.left,
      b = 0,
      y;
    if (e > s.left + s.width) b = g.length;else {
      const S = gsh.getInstance();
      for (let k = 0; k < g.length + 1; k++) {
        if (y = S.getCharWidth(g.charAt(k), f) / 2, _ += y, e < _) {
          b = k;
          break;
        }
        _ += y;
      }
    }
    r.firstChild ? (i.setStart(r.firstChild, b), i.setEnd(r.firstChild, b)) : (i.setStart(r, 0), i.setEnd(r, 0));
  }
  return i;
}