function XGg(e) {
  const t = e.lineContent;
  let n, i, r;
  e.stopRenderingLineAfter !== -1 && e.stopRenderingLineAfter < t.length ? (n = !0, i = t.length - e.stopRenderingLineAfter, r = e.stopRenderingLineAfter) : (n = !1, i = 0, r = t.length);
  let s = ZGg(t, e.containsRTL, e.lineTokens, e.fauxIndentLength, r);
  e.renderControlCharacters && !e.isBasicASCII && (s = JGg(t, s)), (e.renderWhitespace === 4 || e.renderWhitespace === 1 || e.renderWhitespace === 2 && e.selectionsOnLine || e.renderWhitespace === 3 && !e.continuesWithWrappedLine) && (s = ejg(e, t, r, s));
  let o = 0;
  if (e.lineDecorations.length > 0) {
    for (let a = 0, c = e.lineDecorations.length; a < c; a++) {
      const l = e.lineDecorations[a];
      l.type === 3 || l.type === 1 ? o |= 1 : l.type === 2 && (o |= 2);
    }
    s = tjg(t, r, s, e.lineDecorations);
  }
  return e.containsRTL || (s = QGg(t, s, !e.isBasicASCII || e.fontLigatures)), new hXc(e.useMonospaceOptimizations, e.canUseHalfwidthRightwardsArrow, t, r, n, i, s, o, e.fauxIndentLength, e.tabSize, e.startVisibleColumn, e.containsRTL, e.spaceWidth, e.renderSpaceCharCode, e.renderWhitespace, e.renderControlCharacters);
}
function ZGg(e, t, n, i, r) {
  const s = [];
  let o = 0;
  i > 0 && (s[o++] = new W3(i, "", 0, !1));
  let a = i;
  for (let c = 0, l = n.getCount(); c < l; c++) {
    const u = n.getEndOffset(c);
    if (u <= i) continue;
    const h = n.getClassName(c);
    if (u >= r) {
      const g = t ? jKe(e.substring(a, r)) : !1;
      s[o++] = new W3(r, h, 0, g);
      break;
    }
    const p = t ? jKe(e.substring(a, u)) : !1;
    s[o++] = new W3(u, h, 0, p), a = u;
  }
  return s;
}
function QGg(e, t, n) {
  let i = 0;
  const r = [];
  let s = 0;
  if (n) for (let o = 0, a = t.length; o < a; o++) {
    const c = t[o],
      l = c.endIndex;
    if (i + 50 < l) {
      const u = c.type,
        h = c.metadata,
        p = c.containsRTL;
      let g = -1,
        f = i;
      for (let v = i; v < l; v++) e.charCodeAt(v) === Cn.Space && (g = v), g !== -1 && v - f >= 50 && (r[s++] = new W3(g + 1, u, h, p), f = g + 1, g = -1);
      f !== l && (r[s++] = new W3(l, u, h, p));
    } else r[s++] = c;
    i = l;
  } else for (let o = 0, a = t.length; o < a; o++) {
    const c = t[o],
      l = c.endIndex,
      u = l - i;
    if (u > 50) {
      const h = c.type,
        p = c.metadata,
        g = c.containsRTL,
        f = Math.ceil(u / 50);
      for (let v = 1; v < f; v++) {
        const b = i + v * 50;
        r[s++] = new W3(b, h, p, g);
      }
      r[s++] = new W3(l, h, p, g);
    } else r[s++] = c;
    i = l;
  }
  return r;
}
function uXc(e) {
  return e < 32 ? e !== Cn.Tab : e === 127 || e >= 8234 && e <= 8238 || e >= 8294 && e <= 8297 || e >= 8206 && e <= 8207 || e === 1564;
}
function JGg(e, t) {
  const n = [];
  let i = new W3(0, "", 0, !1),
    r = 0;
  for (const s of t) {
    const o = s.endIndex;
    for (; r < o; r++) {
      const a = e.charCodeAt(r);
      uXc(a) && (r > i.endIndex && (i = new W3(r, s.type, s.metadata, s.containsRTL), n.push(i)), i = new W3(r + 1, "mtkcontrol", s.metadata, !1), n.push(i));
    }
    r > i.endIndex && (i = new W3(o, s.type, s.metadata, s.containsRTL), n.push(i));
  }
  return n;
}
function ejg(e, t, n, i) {
  const r = e.continuesWithWrappedLine,
    s = e.fauxIndentLength,
    o = e.tabSize,
    a = e.startVisibleColumn,
    c = e.useMonospaceOptimizations,
    l = e.selectionsOnLine,
    u = e.renderWhitespace === 1,
    h = e.renderWhitespace === 3,
    p = e.renderSpaceWidth !== e.spaceWidth,
    g = [];
  let f = 0,
    v = 0,
    b = i[v].type,
    y = i[v].containsRTL,
    w = i[v].endIndex;
  const E = i.length;
  let x = !1,
    A = c$(t),
    M;
  A === -1 ? (x = !0, A = n, M = n) : M = eue(t);
  let D = !1,
    L = 0,
    O = l && l[L],
    F = a % o;
  for (let B = s; B < n; B++) {
    const G = t.charCodeAt(B);
    O && B >= O.endOffset && (L++, O = l && l[L]);
    let j;
    if (B < A || B > M) j = !0;else if (G === Cn.Tab) j = !0;else if (G === Cn.Space) {
      if (u) {
        if (D) j = !0;else {
          const q = B + 1 < n ? t.charCodeAt(B + 1) : Cn.Null;
          j = q === Cn.Space || q === Cn.Tab;
        }
      } else j = !0;
    } else j = !1;
    if (j && l && (j = !!O && O.startOffset <= B && O.endOffset > B), j && h && (j = x || B > M), j && y && B >= A && B <= M && (j = !1), D) {
      if (!j || !c && F >= o) {
        if (p) {
          const q = f > 0 ? g[f - 1].endIndex : s;
          for (let z = q + 1; z <= B; z++) g[f++] = new W3(z, "mtkw", 1, !1);
        } else g[f++] = new W3(B, "mtkw", 1, !1);
        F = F % o;
      }
    } else (B === w || j && B > s) && (g[f++] = new W3(B, b, 0, y), F = F % o);
    for (G === Cn.Tab ? F = o : VKe(G) ? F += 2 : F++, D = j; B === w && (v++, v < E);) b = i[v].type, y = i[v].containsRTL, w = i[v].endIndex;
  }
  let H = !1;
  if (D) if (r && u) {
    const B = n > 0 ? t.charCodeAt(n - 1) : Cn.Null,
      G = n > 1 ? t.charCodeAt(n - 2) : Cn.Null;
    B === Cn.Space && G !== Cn.Space && G !== Cn.Tab || (H = !0);
  } else H = !0;
  if (H) {
    if (p) {
      const B = f > 0 ? g[f - 1].endIndex : s;
      for (let G = B + 1; G <= n; G++) g[f++] = new W3(G, "mtkw", 1, !1);
    } else g[f++] = new W3(n, "mtkw", 1, !1);
  } else g[f++] = new W3(n, b, 0, y);
  return g;
}
function tjg(e, t, n, i) {
  i.sort(XW.compare);
  const r = lXc.normalize(e, i),
    s = r.length;
  let o = 0;
  const a = [];
  let c = 0,
    l = 0;
  for (let h = 0, p = n.length; h < p; h++) {
    const g = n[h],
      f = g.endIndex,
      v = g.type,
      b = g.metadata,
      y = g.containsRTL;
    for (; o < s && r[o].startOffset < f;) {
      const w = r[o];
      if (w.startOffset > l && (l = w.startOffset, a[c++] = new W3(l, v, b, y)), w.endOffset + 1 <= f) l = w.endOffset + 1, a[c++] = new W3(l, v + " " + w.className, b | w.metadata, y), o++;else {
        l = f, a[c++] = new W3(l, v + " " + w.className, b | w.metadata, y);
        break;
      }
    }
    f > l && (l = f, a[c++] = new W3(l, v, b, y));
  }
  const u = n[n.length - 1].endIndex;
  if (o < s && r[o].startOffset === u) for (; o < s && r[o].startOffset === u;) {
    const h = r[o];
    a[c++] = new W3(l, h.className, h.metadata, !1), o++;
  }
  return a;
}
function njg(e, t) {
  const n = e.fontIsMonospace,
    i = e.canUseHalfwidthRightwardsArrow,
    r = e.containsForeignElements,
    s = e.lineContent,
    o = e.len,
    a = e.isOverflowing,
    c = e.overflowingCharCount,
    l = e.parts,
    u = e.fauxIndentLength,
    h = e.tabSize,
    p = e.startVisibleColumn,
    g = e.containsRTL,
    f = e.spaceWidth,
    v = e.renderSpaceCharCode,
    b = e.renderWhitespace,
    y = e.renderControlCharacters,
    w = new PCi(o + 1, l.length);
  let E = !1,
    x = 0,
    A = p,
    M = 0,
    D = 0,
    L = 0;
  g ? t.appendString('<span dir="ltr">') : t.appendString("<span>");
  for (let O = 0, F = l.length; O < F; O++) {
    const H = l[O],
      B = H.endIndex,
      G = H.type,
      j = H.containsRTL,
      q = b !== 0 && H.isWhitespace(),
      z = q && !n && (G === "mtkw" || !r),
      Y = x === B && H.isPseudoAfter();
    if (M = 0, t.appendString("<span "), j && t.appendString('style="unicode-bidi:isolate" '), t.appendString('class="'), t.appendString(z ? "mtkz" : G), t.appendASCIICharCode(Cn.DoubleQuote), q) {
      let Z = 0;
      {
        let X = x,
          K = A;
        for (; X < B; X++) {
          const te = (s.charCodeAt(X) === Cn.Tab ? h - K % h : 1) | 0;
          Z += te, X >= u && (K += te);
        }
      }
      for (z && (t.appendString(' style="width:'), t.appendString(String(f * Z)), t.appendString('px"')), t.appendASCIICharCode(Cn.GreaterThan); x < B; x++) {
        w.setColumnInfo(x + 1, O - L, M, D), L = 0;
        const X = s.charCodeAt(x);
        let K, Q;
        if (X === Cn.Tab) {
          K = h - A % h | 0, Q = K, !i || Q > 1 ? t.appendCharCode(8594) : t.appendCharCode(65515);
          for (let te = 2; te <= Q; te++) t.appendCharCode(160);
        } else K = 2, Q = 1, t.appendCharCode(v), t.appendCharCode(8204);
        M += K, D += Q, x >= u && (A += Q);
      }
    } else for (t.appendASCIICharCode(Cn.GreaterThan); x < B; x++) {
      w.setColumnInfo(x + 1, O - L, M, D), L = 0;
      const Z = s.charCodeAt(x);
      let X = 1,
        K = 1;
      switch (Z) {
        case Cn.Tab:
          X = h - A % h, K = X;
          for (let Q = 1; Q <= X; Q++) t.appendCharCode(160);
          break;
        case Cn.Space:
          t.appendCharCode(160);
          break;
        case Cn.LessThan:
          t.appendString("&lt;");
          break;
        case Cn.GreaterThan:
          t.appendString("&gt;");
          break;
        case Cn.Ampersand:
          t.appendString("&amp;");
          break;
        case Cn.Null:
          y ? t.appendCharCode(9216) : t.appendString("&#00;");
          break;
        case Cn.UTF8_BOM:
        case Cn.LINE_SEPARATOR:
        case Cn.PARAGRAPH_SEPARATOR:
        case Cn.NEXT_LINE:
          t.appendCharCode(65533);
          break;
        default:
          VKe(Z) && K++, y && Z < 32 ? t.appendCharCode(9216 + Z) : y && Z === 127 ? t.appendCharCode(9249) : y && uXc(Z) ? (t.appendString("[U+"), t.appendString(ijg(Z)), t.appendString("]"), X = 8, K = X) : t.appendCharCode(Z);
      }
      M += X, D += K, x >= u && (A += K);
    }
    Y ? L++ : L = 0, x >= o && !E && H.isPseudoAfter() && (E = !0, w.setColumnInfo(x + 1, O, M, D)), t.appendString("</span>");
  }
  return E || w.setColumnInfo(o + 1, l.length - 1, M, D), a && (t.appendString('<span class="mtkoverflow">'), t.appendString(k(931, null, rjg(c))), t.appendString("</span>")), t.appendString("</span>"), new LCi(w, g, r);
}
function ijg(e) {
  return e.toString(16).toUpperCase().padStart(4, "0");
}
function rjg(e) {
  return e < 1024 ? k(932, null, e) : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
var ols,
  nXe,
  als,
  PCi,
  LCi,
  dXc,
  hXc,
  Nft = W({
    "viewLineRenderer.js"() {
      "use strict";

      I(), ut(), jy(), Ls(), HCe(), tXe(), KGg(), ols = class {
        constructor(e, t) {
          this.startOffset = e, this.endOffset = t;
        }
        equals(e) {
          return this.startOffset === e.startOffset && this.endOffset === e.endOffset;
        }
      }, nXe = class {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
          this.useMonospaceOptimizations = e, this.canUseHalfwidthRightwardsArrow = t, this.lineContent = n, this.continuesWithWrappedLine = i, this.isBasicASCII = r, this.containsRTL = s, this.fauxIndentLength = o, this.lineTokens = a, this.lineDecorations = c.sort(XW.compare), this.tabSize = l, this.startVisibleColumn = u, this.spaceWidth = h, this.stopRenderingLineAfter = f, this.renderWhitespace = v === "all" ? 4 : v === "boundary" ? 1 : v === "selection" ? 2 : v === "trailing" ? 3 : 0, this.renderControlCharacters = b, this.fontLigatures = y, this.selectionsOnLine = w && w.sort((A, M) => A.startOffset < M.startOffset ? -1 : 1);
          const E = Math.abs(g - h),
            x = Math.abs(p - h);
          E < x ? (this.renderSpaceWidth = g, this.renderSpaceCharCode = 11825) : (this.renderSpaceWidth = p, this.renderSpaceCharCode = 183);
        }
        sameSelection(e) {
          if (this.selectionsOnLine === null) return e === null;
          if (e === null || e.length !== this.selectionsOnLine.length) return !1;
          for (let t = 0; t < this.selectionsOnLine.length; t++) if (!this.selectionsOnLine[t].equals(e[t])) return !1;
          return !0;
        }
        equals(e) {
          return this.useMonospaceOptimizations === e.useMonospaceOptimizations && this.canUseHalfwidthRightwardsArrow === e.canUseHalfwidthRightwardsArrow && this.lineContent === e.lineContent && this.continuesWithWrappedLine === e.continuesWithWrappedLine && this.isBasicASCII === e.isBasicASCII && this.containsRTL === e.containsRTL && this.fauxIndentLength === e.fauxIndentLength && this.tabSize === e.tabSize && this.startVisibleColumn === e.startVisibleColumn && this.spaceWidth === e.spaceWidth && this.renderSpaceWidth === e.renderSpaceWidth && this.renderSpaceCharCode === e.renderSpaceCharCode && this.stopRenderingLineAfter === e.stopRenderingLineAfter && this.renderWhitespace === e.renderWhitespace && this.renderControlCharacters === e.renderControlCharacters && this.fontLigatures === e.fontLigatures && XW.equalsArr(this.lineDecorations, e.lineDecorations) && this.lineTokens.equals(e.lineTokens) && this.sameSelection(e.selectionsOnLine);
        }
      }, als = class {
        constructor(e, t) {
          this.partIndex = e, this.charIndex = t;
        }
      }, PCi = class cVe {
        static getPartIndex(t) {
          return (t & 4294901760) >>> 16;
        }
        static getCharIndex(t) {
          return (t & 65535) >>> 0;
        }
        constructor(t, n) {
          this.length = t, this._data = new Uint32Array(this.length), this._horizontalOffset = new Uint32Array(this.length);
        }
        setColumnInfo(t, n, i, r) {
          const s = (n << 16 | i << 0) >>> 0;
          this._data[t - 1] = s, this._horizontalOffset[t - 1] = r;
        }
        getHorizontalOffset(t) {
          return this._horizontalOffset.length === 0 ? 0 : this._horizontalOffset[t - 1];
        }
        charOffsetToPartData(t) {
          return this.length === 0 ? 0 : t < 0 ? this._data[0] : t >= this.length ? this._data[this.length - 1] : this._data[t];
        }
        getDomPosition(t) {
          const n = this.charOffsetToPartData(t - 1),
            i = cVe.getPartIndex(n),
            r = cVe.getCharIndex(n);
          return new als(i, r);
        }
        getColumn(t, n) {
          return this.partDataToCharOffset(t.partIndex, n, t.charIndex) + 1;
        }
        partDataToCharOffset(t, n, i) {
          if (this.length === 0) return 0;
          const r = (t << 16 | i << 0) >>> 0;
          let s = 0,
            o = this.length - 1;
          for (; s + 1 < o;) {
            const v = s + o >>> 1,
              b = this._data[v];
            if (b === r) return v;
            b > r ? o = v : s = v;
          }
          if (s === o) return s;
          const a = this._data[s],
            c = this._data[o];
          if (a === r) return s;
          if (c === r) return o;
          const l = cVe.getPartIndex(a),
            u = cVe.getCharIndex(a),
            h = cVe.getPartIndex(c);
          let p;
          l !== h ? p = n : p = cVe.getCharIndex(c);
          const g = i - u,
            f = p - i;
          return g <= f ? s : o;
        }
        inflate() {
          const t = [];
          for (let n = 0; n < this.length; n++) {
            const i = this._data[n],
              r = cVe.getPartIndex(i),
              s = cVe.getCharIndex(i),
              o = this._horizontalOffset[n];
            t.push([r, s, o]);
          }
          return t;
        }
      }, LCi = class {
        constructor(e, t, n) {
          this._renderLineOutputBrand = void 0, this.characterMapping = e, this.containsRTL = t, this.containsForeignElements = n;
        }
      }, dXc = class {
        constructor(e, t, n, i) {
          this.characterMapping = e, this.html = t, this.containsRTL = n, this.containsForeignElements = i;
        }
      }, hXc = class {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
          this.fontIsMonospace = e, this.canUseHalfwidthRightwardsArrow = t, this.lineContent = n, this.len = i, this.isOverflowing = r, this.overflowingCharCount = s, this.parts = o, this.containsForeignElements = a, this.fauxIndentLength = c, this.tabSize = l, this.startVisibleColumn = u, this.containsRTL = h, this.spaceWidth = p, this.renderSpaceCharCode = g, this.renderWhitespace = f, this.renderControlCharacters = v;
        }
      };
    }
  });
function sjg(e, t, n, i, r) {
  return new mXc(e, t, n, i, r);
}
function ojg(e, t, n, i, r) {
  return new uls(e, t, n, i, r);
}
function cls(e, t, n) {
  const i = t.textContent.length;
  let r = -1;
  for (; t;) t = t.previousSibling, r++;
  return e.getColumn(new als(r, n), i);
}
var pXc,
  Oft,
  lls,
  iXe,
  iSn,
  uls,
  mXc,
  dls,
  hls = W({
    "viewLine.js"() {
      "use strict";

      I(), e_(), II(), qn(), zGg(), r5t(), tXe(), Nft(), yC(), d1(), pXc = (function () {
        return rb ? !0 : !(ff || w5 || rue);
      })(), Oft = !0, lls = class dYm {
        constructor(t, n) {
          this._viewGpuContext = t, this._options = n, this._isMaybeInvalid = !0, this._renderedViewLine = null;
        }
        getDomNode() {
          return this._renderedViewLine && this._renderedViewLine.domNode ? this._renderedViewLine.domNode.domNode : null;
        }
        setDomNode(t) {
          if (this._renderedViewLine) this._renderedViewLine.domNode = x_(t);else throw new Error("I have no rendered view line to set the dom node to...");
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
        onOptionsChanged(t) {
          this._isMaybeInvalid = !0, this._options = t;
        }
        onSelectionChanged() {
          return ase(this._options.themeType) || this._options.renderWhitespace === "selection" ? (this._isMaybeInvalid = !0, !0) : !1;
        }
        renderLine(t, n, i, r, s) {
          if (this._options.useGpu && this._viewGpuContext?.canRender(this._options, r, t)) return this._renderedViewLine?.domNode?.domNode.remove(), this._renderedViewLine = null, !1;
          if (this._isMaybeInvalid === !1) return !1;
          this._isMaybeInvalid = !1;
          const o = r.getViewLineRenderingData(t),
            a = this._options,
            c = XW.filter(o.inlineDecorations, t, o.minColumn, o.maxColumn);
          let l = null;
          if (ase(a.themeType) || this._options.renderWhitespace === "selection") {
            const g = r.selections;
            for (const f of g) {
              if (f.endLineNumber < t || f.startLineNumber > t) continue;
              const v = f.startLineNumber === t ? f.startColumn : o.minColumn,
                b = f.endLineNumber === t ? f.endColumn : o.maxColumn;
              v < b && (ase(a.themeType) && c.push(new XW(v, b, "inline-selected-text", 0)), this._options.renderWhitespace === "selection" && (l || (l = []), l.push(new ols(v - 1, b - 1))));
            }
          }
          const u = new nXe(a.useMonospaceOptimizations, a.canUseHalfwidthRightwardsArrow, o.content, o.continuesWithWrappedLine, o.isBasicASCII, o.containsRTL, o.minColumn - 1, o.tokens, c, o.tabSize, o.startVisibleColumn, a.spaceWidth, a.middotWidth, a.wsmiddotWidth, a.stopRenderingLineAfter, a.renderWhitespace, a.renderControlCharacters, a.fontLigatures !== H9e.OFF, l);
          if (this._renderedViewLine && this._renderedViewLine.input.equals(u)) return !1;
          s.appendString('<div style="top:'), s.appendString(String(n)), s.appendString("px;height:"), s.appendString(String(i)), s.appendString('px;" class="'), s.appendString(dYm.CLASS_NAME), s.appendString('">');
          const h = Lft(u, s);
          s.appendString("</div>");
          let p = null;
          return Oft && pXc && o.isBasicASCII && a.useMonospaceOptimizations && h.containsForeignElements === 0 && (p = new iSn(this._renderedViewLine ? this._renderedViewLine.domNode : null, u, h.characterMapping)), p || (p = dls(this._renderedViewLine ? this._renderedViewLine.domNode : null, u, h.characterMapping, h.containsRTL, h.containsForeignElements)), this._renderedViewLine = p, !0;
        }
        layoutLine(t, n, i) {
          this._renderedViewLine && this._renderedViewLine.domNode && (this._renderedViewLine.domNode.setTop(n), this._renderedViewLine.domNode.setHeight(i));
        }
        getWidth(t) {
          return this._renderedViewLine ? this._renderedViewLine.getWidth(t) : 0;
        }
        getWidthIsFast() {
          return this._renderedViewLine ? this._renderedViewLine.getWidthIsFast() : !0;
        }
        needsMonospaceFontCheck() {
          return this._renderedViewLine ? this._renderedViewLine instanceof iSn : !1;
        }
        monospaceAssumptionsAreValid() {
          return this._renderedViewLine && this._renderedViewLine instanceof iSn ? this._renderedViewLine.monospaceAssumptionsAreValid() : Oft;
        }
        onMonospaceAssumptionsInvalidated() {
          this._renderedViewLine && this._renderedViewLine instanceof iSn && (this._renderedViewLine = this._renderedViewLine.toSlowRenderedLine());
        }
        getVisibleRangesForRange(t, n, i, r) {
          if (!this._renderedViewLine) return null;
          n = Math.min(this._renderedViewLine.input.lineContent.length + 1, Math.max(1, n)), i = Math.min(this._renderedViewLine.input.lineContent.length + 1, Math.max(1, i));
          const s = this._renderedViewLine.input.stopRenderingLineAfter;
          if (s !== -1 && n > s + 1 && i > s + 1) return new DCi(!0, [new n6e(this.getWidth(r), 0)]);
          s !== -1 && n > s + 1 && (n = s + 1), s !== -1 && i > s + 1 && (i = s + 1);
          const o = this._renderedViewLine.getVisibleRangesForRange(t, n, i, r);
          return o && o.length > 0 ? new DCi(!1, o) : null;
        }
        getColumnOfNodeOffset(t, n) {
          return this._renderedViewLine ? this._renderedViewLine.getColumnOfNodeOffset(t, n) : 1;
        }
      }, lls.CLASS_NAME = "view-line", iXe = lls, iSn = class {
        constructor(e, t, n) {
          this._cachedWidth = -1, this.domNode = e, this.input = t;
          const i = Math.floor(t.lineContent.length / 300);
          if (i > 0) {
            this._keyColumnPixelOffsetCache = new Float32Array(i);
            for (let r = 0; r < i; r++) this._keyColumnPixelOffsetCache[r] = -1;
          } else this._keyColumnPixelOffsetCache = null;
          this._characterMapping = n, this._charWidth = t.spaceWidth;
        }
        getWidth(e) {
          if (!this.domNode || this.input.lineContent.length < 300) {
            const t = this._characterMapping.getHorizontalOffset(this._characterMapping.length);
            return Math.round(this._charWidth * t);
          }
          return this._cachedWidth === -1 && (this._cachedWidth = this._getReadingTarget(this.domNode).offsetWidth, e?.markDidDomLayout()), this._cachedWidth;
        }
        getWidthIsFast() {
          return this.input.lineContent.length < 300 || this._cachedWidth !== -1;
        }
        monospaceAssumptionsAreValid() {
          if (!this.domNode) return Oft;
          if (this.input.lineContent.length < 300) {
            const e = this.getWidth(null),
              t = this.domNode.domNode.firstChild.offsetWidth;
            Math.abs(e - t) >= 2 && (console.warn("monospace assumptions have been violated, therefore disabling monospace optimizations!"), Oft = !1);
          }
          return Oft;
        }
        toSlowRenderedLine() {
          return dls(this.domNode, this.input, this._characterMapping, !1, 0);
        }
        getVisibleRangesForRange(e, t, n, i) {
          const r = this._getColumnPixelOffset(e, t, i),
            s = this._getColumnPixelOffset(e, n, i);
          return [new n6e(r, s - r)];
        }
        _getColumnPixelOffset(e, t, n) {
          if (t <= 300) {
            const c = this._characterMapping.getHorizontalOffset(t);
            return this._charWidth * c;
          }
          const i = Math.floor((t - 1) / 300) - 1,
            r = (i + 1) * 300 + 1;
          let s = -1;
          if (this._keyColumnPixelOffsetCache && (s = this._keyColumnPixelOffsetCache[i], s === -1 && (s = this._actualReadPixelOffset(e, r, n), this._keyColumnPixelOffsetCache[i] = s)), s === -1) {
            const c = this._characterMapping.getHorizontalOffset(t);
            return this._charWidth * c;
          }
          const o = this._characterMapping.getHorizontalOffset(r),
            a = this._characterMapping.getHorizontalOffset(t);
          return s + this._charWidth * (a - o);
        }
        _getReadingTarget(e) {
          return e.domNode.firstChild;
        }
        _actualReadPixelOffset(e, t, n) {
          if (!this.domNode) return -1;
          const i = this._characterMapping.getDomPosition(t),
            r = nSn.readHorizontalRanges(this._getReadingTarget(this.domNode), i.partIndex, i.charIndex, i.partIndex, i.charIndex, n);
          return !r || r.length === 0 ? -1 : r[0].left;
        }
        getColumnOfNodeOffset(e, t) {
          return cls(this._characterMapping, e, t);
        }
      }, uls = class {
        constructor(e, t, n, i, r) {
          if (this.domNode = e, this.input = t, this._characterMapping = n, this._isWhitespaceOnly = /^\s*$/.test(t.lineContent), this._containsForeignElements = r, this._cachedWidth = -1, this._pixelOffsetCache = null, !i || this._characterMapping.length === 0) {
            this._pixelOffsetCache = new Float32Array(Math.max(2, this._characterMapping.length + 1));
            for (let s = 0, o = this._characterMapping.length; s <= o; s++) this._pixelOffsetCache[s] = -1;
          }
        }
        _getReadingTarget(e) {
          return e.domNode.firstChild;
        }
        getWidth(e) {
          return this.domNode ? (this._cachedWidth === -1 && (this._cachedWidth = this._getReadingTarget(this.domNode).offsetWidth, e?.markDidDomLayout()), this._cachedWidth) : 0;
        }
        getWidthIsFast() {
          return this._cachedWidth !== -1;
        }
        getVisibleRangesForRange(e, t, n, i) {
          if (!this.domNode) return null;
          if (this._pixelOffsetCache !== null) {
            const r = this._readPixelOffset(this.domNode, e, t, i);
            if (r === -1) return null;
            const s = this._readPixelOffset(this.domNode, e, n, i);
            return s === -1 ? null : [new n6e(r, s - r)];
          }
          return this._readVisibleRangesForRange(this.domNode, e, t, n, i);
        }
        _readVisibleRangesForRange(e, t, n, i, r) {
          if (n === i) {
            const s = this._readPixelOffset(e, t, n, r);
            return s === -1 ? null : [new n6e(s, 0)];
          } else return this._readRawVisibleRangesForRange(e, n, i, r);
        }
        _readPixelOffset(e, t, n, i) {
          if (this._characterMapping.length === 0) {
            if (this._containsForeignElements === 0 || this._containsForeignElements === 2) return 0;
            if (this._containsForeignElements === 1) return this.getWidth(i);
            const r = this._getReadingTarget(e);
            return r.firstChild ? (i.markDidDomLayout(), r.firstChild.offsetWidth) : 0;
          }
          if (this._pixelOffsetCache !== null) {
            const r = this._pixelOffsetCache[n];
            if (r !== -1) return r;
            const s = this._actualReadPixelOffset(e, t, n, i);
            return this._pixelOffsetCache[n] = s, s;
          }
          return this._actualReadPixelOffset(e, t, n, i);
        }
        _actualReadPixelOffset(e, t, n, i) {
          if (this._characterMapping.length === 0) {
            const a = nSn.readHorizontalRanges(this._getReadingTarget(e), 0, 0, 0, 0, i);
            return !a || a.length === 0 ? -1 : a[0].left;
          }
          if (n === this._characterMapping.length && this._isWhitespaceOnly && this._containsForeignElements === 0) return this.getWidth(i);
          const r = this._characterMapping.getDomPosition(n),
            s = nSn.readHorizontalRanges(this._getReadingTarget(e), r.partIndex, r.charIndex, r.partIndex, r.charIndex, i);
          if (!s || s.length === 0) return -1;
          const o = s[0].left;
          if (this.input.isBasicASCII) {
            const a = this._characterMapping.getHorizontalOffset(n),
              c = Math.round(this.input.spaceWidth * a);
            if (Math.abs(c - o) <= 1) return c;
          }
          return o;
        }
        _readRawVisibleRangesForRange(e, t, n, i) {
          if (t === 1 && n === this._characterMapping.length) return [new n6e(0, this.getWidth(i))];
          const r = this._characterMapping.getDomPosition(t),
            s = this._characterMapping.getDomPosition(n);
          return nSn.readHorizontalRanges(this._getReadingTarget(e), r.partIndex, r.charIndex, s.partIndex, s.charIndex, i);
        }
        getColumnOfNodeOffset(e, t) {
          return cls(this._characterMapping, e, t);
        }
      }, mXc = class extends uls {
        _readVisibleRangesForRange(e, t, n, i, r) {
          const s = super._readVisibleRangesForRange(e, t, n, i, r);
          if (!s || s.length === 0 || n === i || n === 1 && i === this._characterMapping.length) return s;
          if (!this.input.containsRTL) {
            const o = this._readPixelOffset(e, t, i, r);
            if (o !== -1) {
              const a = s[s.length - 1];
              a.left < o && (a.width = o - a.left);
            }
          }
          return s;
        }
      }, dls = (function () {
        return nYe ? sjg : ojg;
      })();
    }
  });
function rSn(e) {
  return {
    isAfterLines: !1,
    horizontalDistanceToText: e
  };
}
function ajg(e, t, n) {
  const i = document.createRange();
  let r = e.elementFromPoint(t, n);
  if (r !== null) {
    for (; r && r.firstChild && r.firstChild.nodeType !== r.firstChild.TEXT_NODE && r.lastChild && r.lastChild.firstChild;) r = r.lastChild;
    const s = r.getBoundingClientRect(),
      a = Ii(r).getComputedStyle(r, null),
      c = a.getPropertyValue("font-style"),
      l = a.getPropertyValue("font-variant"),
      u = a.getPropertyValue("font-weight"),
      h = a.getPropertyValue("font-size"),
      p = a.getPropertyValue("line-height"),
      g = a.getPropertyValue("font-family"),
      f = `${c} ${l} ${u} ${h}/${p} ${g}`,
      v = r.innerText;
    let b = s.left,
      y = 0,
      w;
    if (t > s.left + s.width) y = v.length;else {
      const E = _Xc.getInstance();
      for (let x = 0; x < v.length + 1; x++) {
        if (w = E.getCharWidth(v.charAt(x), f) / 2, b += w, t < b) {
          y = x;
          break;
        }
        b += w;
      }
    }
    r.firstChild ? (i.setStart(r.firstChild, y), i.setEnd(r.firstChild, y)) : (i.setStart(r, 0), i.setEnd(r, 0));
  }
  return i;
}