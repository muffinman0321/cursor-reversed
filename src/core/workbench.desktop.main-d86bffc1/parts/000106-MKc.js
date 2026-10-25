function MKc(e) {
  return e == null ? !0 : e === jW.Right || e === jW.Both;
}
function DKc(e) {
  return e == null ? !0 : e === jW.Left || e === jW.Both;
}
var KBt,
  qyn,
  PKc = W({
    "modelLineProjectionData.js"() {
      "use strict";

      I(), qC(), ya(), Ab(), KBt = class {
        constructor(e, t, n, i, r) {
          this.injectionOffsets = e, this.injectionOptions = t, this.breakOffsets = n, this.breakOffsetsVisibleColumn = i, this.wrappedTextIndentLength = r;
        }
        getOutputLineCount() {
          return this.breakOffsets.length;
        }
        getMinOutputOffset(e) {
          return e > 0 ? this.wrappedTextIndentLength : 0;
        }
        getLineLength(e) {
          const t = e > 0 ? this.breakOffsets[e - 1] : 0;
          let i = this.breakOffsets[e] - t;
          return e > 0 && (i += this.wrappedTextIndentLength), i;
        }
        getMaxOutputOffset(e) {
          return this.getLineLength(e);
        }
        translateToInputOffset(e, t) {
          e > 0 && (t = Math.max(0, t - this.wrappedTextIndentLength));
          let i = e === 0 ? t : this.breakOffsets[e - 1] + t;
          if (this.injectionOffsets !== null) for (let r = 0; r < this.injectionOffsets.length && i > this.injectionOffsets[r]; r++) i < this.injectionOffsets[r] + this.injectionOptions[r].content.length ? i = this.injectionOffsets[r] : i -= this.injectionOptions[r].content.length;
          return i;
        }
        translateToOutputPosition(e, t = 2) {
          let n = e;
          if (this.injectionOffsets !== null) for (let i = 0; i < this.injectionOffsets.length && !(e < this.injectionOffsets[i] || t !== 1 && e === this.injectionOffsets[i]); i++) n += this.injectionOptions[i].content.length;
          return this.offsetInInputWithInjectionsToOutputPosition(n, t);
        }
        offsetInInputWithInjectionsToOutputPosition(e, t = 2) {
          let n = 0,
            i = this.breakOffsets.length - 1,
            r = 0,
            s = 0;
          for (; n <= i;) {
            r = n + (i - n) / 2 | 0;
            const a = this.breakOffsets[r];
            if (s = r > 0 ? this.breakOffsets[r - 1] : 0, t === 0) {
              if (e <= s) i = r - 1;else if (e > a) n = r + 1;else break;
            } else if (e < s) i = r - 1;else if (e >= a) n = r + 1;else break;
          }
          let o = e - s;
          return r > 0 && (o += this.wrappedTextIndentLength), new qyn(r, o);
        }
        normalizeOutputPosition(e, t, n) {
          if (this.injectionOffsets !== null) {
            const i = this.outputPositionToOffsetInInputWithInjections(e, t),
              r = this.normalizeOffsetInInputWithInjectionsAroundInjections(i, n);
            if (r !== i) return this.offsetInInputWithInjectionsToOutputPosition(r, n);
          }
          if (n === 0) {
            if (e > 0 && t === this.getMinOutputOffset(e)) return new qyn(e - 1, this.getMaxOutputOffset(e - 1));
          } else if (n === 1) {
            const i = this.getOutputLineCount() - 1;
            if (e < i && t === this.getMaxOutputOffset(e)) return new qyn(e + 1, this.getMinOutputOffset(e + 1));
          }
          return new qyn(e, t);
        }
        outputPositionToOffsetInInputWithInjections(e, t) {
          return e > 0 && (t = Math.max(0, t - this.wrappedTextIndentLength)), (e > 0 ? this.breakOffsets[e - 1] : 0) + t;
        }
        normalizeOffsetInInputWithInjectionsAroundInjections(e, t) {
          const n = this.getInjectedTextAtOffset(e);
          if (!n) return e;
          if (t === 2) {
            if (e === n.offsetInInputWithInjections + n.length && MKc(this.injectionOptions[n.injectedTextIndex].cursorStops)) return n.offsetInInputWithInjections + n.length;
            {
              let i = n.offsetInInputWithInjections;
              if (DKc(this.injectionOptions[n.injectedTextIndex].cursorStops)) return i;
              let r = n.injectedTextIndex - 1;
              for (; r >= 0 && this.injectionOffsets[r] === this.injectionOffsets[n.injectedTextIndex] && !(MKc(this.injectionOptions[r].cursorStops) || (i -= this.injectionOptions[r].content.length, DKc(this.injectionOptions[r].cursorStops)));) r--;
              return i;
            }
          } else if (t === 1 || t === 4) {
            let i = n.offsetInInputWithInjections + n.length,
              r = n.injectedTextIndex;
            for (; r + 1 < this.injectionOffsets.length && this.injectionOffsets[r + 1] === this.injectionOffsets[r];) i += this.injectionOptions[r + 1].content.length, r++;
            return i;
          } else if (t === 0 || t === 3) {
            let i = n.offsetInInputWithInjections,
              r = n.injectedTextIndex;
            for (; r - 1 >= 0 && this.injectionOffsets[r - 1] === this.injectionOffsets[r];) i -= this.injectionOptions[r - 1].content.length, r--;
            return i;
          }
          eN(t);
        }
        getInjectedText(e, t) {
          const n = this.outputPositionToOffsetInInputWithInjections(e, t),
            i = this.getInjectedTextAtOffset(n);
          return i ? {
            options: this.injectionOptions[i.injectedTextIndex]
          } : null;
        }
        getInjectedTextAtOffset(e) {
          const t = this.injectionOffsets,
            n = this.injectionOptions;
          if (t !== null) {
            let i = 0;
            for (let r = 0; r < t.length; r++) {
              const s = n[r].content.length,
                o = t[r] + i,
                a = t[r] + i + s;
              if (o > e) break;
              if (e <= a) return {
                injectedTextIndex: r,
                offsetInInputWithInjections: o,
                length: s
              };
              i += s;
            }
          }
        }
      }, qyn = class {
        constructor(e, t) {
          this.outputLineIndex = e, this.outputOffset = t;
        }
        toString() {
          return `${this.outputLineIndex}:${this.outputOffset}`;
        }
        toPosition(e) {
          return new Yn(e + this.outputLineIndex, this.outputOffset + 1);
        }
      };
    }
  });
function TGg(e, t, n, i, r, s, o, a) {
  if (r === -1) return null;
  const c = n.length;
  if (c <= 1) return null;
  const l = a === "keepAll",
    u = t.breakOffsets,
    h = t.breakOffsetsVisibleColumn,
    p = NKc(n, i, r, s, o),
    g = r - p,
    f = gCi,
    v = fCi;
  let b = 0,
    y = 0,
    w = 0,
    E = r;
  const x = u.length;
  let A = 0;
  if (A >= 0) {
    let M = Math.abs(h[A] - E);
    for (; A + 1 < x;) {
      const D = Math.abs(h[A + 1] - E);
      if (D >= M) break;
      M = D, A++;
    }
  }
  for (; A < x;) {
    let M = A < 0 ? 0 : u[A],
      D = A < 0 ? 0 : h[A];
    y > M && (M = y, D = w);
    let L = 0,
      O = 0,
      F = 0,
      H = 0;
    if (D <= E) {
      let G = D,
        j = M === 0 ? Cn.Null : n.charCodeAt(M - 1),
        q = M === 0 ? 0 : e.get(j),
        z = !0;
      for (let Y = M; Y < c; Y++) {
        const Z = Y,
          X = n.charCodeAt(Y);
        let K, Q;
        if (jO(X) ? (Y++, K = 0, Q = 2) : (K = e.get(X), Q = zyn(X, G, i, s)), Z > y && Scs(j, q, X, K, l) && (L = Z, O = G), G += Q, G > E) {
          Z > y ? (F = Z, H = G - Q) : (F = Y + 1, H = G), G - O > g && (L = 0), z = !1;
          break;
        }
        j = X, q = K;
      }
      if (z) {
        b > 0 && (f[b] = u[u.length - 1], v[b] = h[u.length - 1], b++);
        break;
      }
    }
    if (L === 0) {
      let G = D,
        j = n.charCodeAt(M),
        q = e.get(j),
        z = !1;
      for (let Y = M - 1; Y >= y; Y--) {
        const Z = Y + 1,
          X = n.charCodeAt(Y);
        if (X === Cn.Tab) {
          z = !0;
          break;
        }
        let K, Q;
        if (egt(X) ? (Y--, K = 0, Q = 2) : (K = e.get(X), Q = VKe(X) ? s : 1), G <= E) {
          if (F === 0 && (F = Z, H = G), G <= E - g) break;
          if (Scs(X, K, j, q, l)) {
            L = Z, O = G;
            break;
          }
        }
        G -= Q, j = X, q = K;
      }
      if (L !== 0) {
        const Y = g - (H - O);
        if (Y <= i) {
          const Z = n.charCodeAt(F);
          let X;
          jO(Z) ? X = 2 : X = zyn(Z, H, i, s), Y - X < 0 && (L = 0);
        }
      }
      if (z) {
        A--;
        continue;
      }
    }
    if (L === 0 && (L = F, O = H), L <= y) {
      const G = n.charCodeAt(y);
      jO(G) ? (L = y + 2, O = w + 2) : (L = y + 1, O = w + zyn(G, w, i, s));
    }
    for (y = L, f[b] = L, w = O, v[b] = O, b++, E = O + g; A < 0 || A < x && h[A] < O;) A++;
    let B = Math.abs(h[A] - E);
    for (; A + 1 < x;) {
      const G = Math.abs(h[A + 1] - E);
      if (G >= B) break;
      B = G, A++;
    }
  }
  return b === 0 ? null : (f.length = b, v.length = b, gCi = t.breakOffsets, fCi = t.breakOffsetsVisibleColumn, t.breakOffsets = f, t.breakOffsetsVisibleColumn = v, t.wrappedTextIndentLength = p, t);
}
function EGg(e, t, n, i, r, s, o, a) {
  const c = e6e.applyInjectedText(t, n);
  let l, u;
  if (n && n.length > 0 ? (l = n.map(O => O.options), u = n.map(O => O.column - 1)) : (l = null, u = null), r === -1) return l ? new KBt(u, l, [c.length], [], 0) : null;
  const h = c.length;
  if (h <= 1) return l ? new KBt(u, l, [c.length], [], 0) : null;
  const p = a === "keepAll",
    g = NKc(c, i, r, s, o),
    f = r - g,
    v = [],
    b = [];
  let y = 0,
    w = 0,
    E = 0,
    x = r,
    A = c.charCodeAt(0),
    M = e.get(A),
    D = zyn(A, 0, i, s),
    L = 1;
  jO(A) && (D += 1, A = c.charCodeAt(1), M = e.get(A), L++);
  for (let O = L; O < h; O++) {
    const F = O,
      H = c.charCodeAt(O);
    let B, G;
    jO(H) ? (O++, B = 0, G = 2) : (B = e.get(H), G = zyn(H, D, i, s)), Scs(A, M, H, B, p) && (w = F, E = D), D += G, D > x && ((w === 0 || D - E > f) && (w = F, E = D - G), v[y] = w, b[y] = E, y++, x = E + f, w = 0), A = H, M = B;
  }
  return y === 0 && (!n || n.length === 0) ? null : (v[y] = h, b[y] = D, new KBt(u, l, v, b, g));
}
function zyn(e, t, n, i) {
  return e === Cn.Tab ? n - t % n : VKe(e) || e < 32 ? i : 1;
}
function LKc(e, t) {
  return t - e % t;
}
function Scs(e, t, n, i, r) {
  return n !== Cn.Space && (t === 2 && i !== 2 || t !== 1 && i === 1 || !r && t === 3 && i !== 2 || !r && i === 3 && t !== 1);
}
function NKc(e, t, n, i, r) {
  let s = 0;
  if (r !== 0) {
    const o = c$(e);
    if (o !== -1) {
      for (let c = 0; c < o; c++) {
        const l = e.charCodeAt(c) === Cn.Tab ? LKc(s, t) : 1;
        s += l;
      }
      const a = r === 3 ? 2 : r === 2 ? 1 : 0;
      for (let c = 0; c < a; c++) {
        const l = LKc(s, t);
        s += l;
      }
      s + i > n && (s = 0);
    }
  }
  return s;
}