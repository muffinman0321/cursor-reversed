function Iih(t) {
  return t == null ? !0 : t === Lve.Right || t === Lve.Both;
}
function xih(t) {
  return t == null ? !0 : t === Lve.Left || t === Lve.Both;
}
var F_n,
  Mli,
  Aih = L({
    "modelLineProjectionData.js"() {
      "use strict";

      E(), gE(), qc(), Jw(), F_n = class {
        constructor(t, e, n, i, r) {
          this.injectionOffsets = t, this.injectionOptions = e, this.breakOffsets = n, this.breakOffsetsVisibleColumn = i, this.wrappedTextIndentLength = r;
        }
        getOutputLineCount() {
          return this.breakOffsets.length;
        }
        getMinOutputOffset(t) {
          return t > 0 ? this.wrappedTextIndentLength : 0;
        }
        getLineLength(t) {
          const e = t > 0 ? this.breakOffsets[t - 1] : 0;
          let i = this.breakOffsets[t] - e;
          return t > 0 && (i += this.wrappedTextIndentLength), i;
        }
        getMaxOutputOffset(t) {
          return this.getLineLength(t);
        }
        translateToInputOffset(t, e) {
          t > 0 && (e = Math.max(0, e - this.wrappedTextIndentLength));
          let i = t === 0 ? e : this.breakOffsets[t - 1] + e;
          if (this.injectionOffsets !== null) for (let r = 0; r < this.injectionOffsets.length && i > this.injectionOffsets[r]; r++) i < this.injectionOffsets[r] + this.injectionOptions[r].content.length ? i = this.injectionOffsets[r] : i -= this.injectionOptions[r].content.length;
          return i;
        }
        translateToOutputPosition(t, e = 2) {
          let n = t;
          if (this.injectionOffsets !== null) for (let i = 0; i < this.injectionOffsets.length && !(t < this.injectionOffsets[i] || e !== 1 && t === this.injectionOffsets[i]); i++) n += this.injectionOptions[i].content.length;
          return this.offsetInInputWithInjectionsToOutputPosition(n, e);
        }
        offsetInInputWithInjectionsToOutputPosition(t, e = 2) {
          let n = 0,
            i = this.breakOffsets.length - 1,
            r = 0,
            s = 0;
          for (; n <= i;) {
            r = n + (i - n) / 2 | 0;
            const a = this.breakOffsets[r];
            if (s = r > 0 ? this.breakOffsets[r - 1] : 0, e === 0) {
              if (t <= s) i = r - 1;else if (t > a) n = r + 1;else break;
            } else if (t < s) i = r - 1;else if (t >= a) n = r + 1;else break;
          }
          let o = t - s;
          return r > 0 && (o += this.wrappedTextIndentLength), new Mli(r, o);
        }
        normalizeOutputPosition(t, e, n) {
          if (this.injectionOffsets !== null) {
            const i = this.outputPositionToOffsetInInputWithInjections(t, e),
              r = this.normalizeOffsetInInputWithInjectionsAroundInjections(i, n);
            if (r !== i) return this.offsetInInputWithInjectionsToOutputPosition(r, n);
          }
          if (n === 0) {
            if (t > 0 && e === this.getMinOutputOffset(t)) return new Mli(t - 1, this.getMaxOutputOffset(t - 1));
          } else if (n === 1) {
            const i = this.getOutputLineCount() - 1;
            if (t < i && e === this.getMaxOutputOffset(t)) return new Mli(t + 1, this.getMinOutputOffset(t + 1));
          }
          return new Mli(t, e);
        }
        outputPositionToOffsetInInputWithInjections(t, e) {
          return t > 0 && (e = Math.max(0, e - this.wrappedTextIndentLength)), (t > 0 ? this.breakOffsets[t - 1] : 0) + e;
        }
        normalizeOffsetInInputWithInjectionsAroundInjections(t, e) {
          const n = this.getInjectedTextAtOffset(t);
          if (!n) return t;
          if (e === 2) {
            if (t === n.offsetInInputWithInjections + n.length && Iih(this.injectionOptions[n.injectedTextIndex].cursorStops)) return n.offsetInInputWithInjections + n.length;
            {
              let i = n.offsetInInputWithInjections;
              if (xih(this.injectionOptions[n.injectedTextIndex].cursorStops)) return i;
              let r = n.injectedTextIndex - 1;
              for (; r >= 0 && this.injectionOffsets[r] === this.injectionOffsets[n.injectedTextIndex] && !(Iih(this.injectionOptions[r].cursorStops) || (i -= this.injectionOptions[r].content.length, xih(this.injectionOptions[r].cursorStops)));) r--;
              return i;
            }
          } else if (e === 1 || e === 4) {
            let i = n.offsetInInputWithInjections + n.length,
              r = n.injectedTextIndex;
            for (; r + 1 < this.injectionOffsets.length && this.injectionOffsets[r + 1] === this.injectionOffsets[r];) i += this.injectionOptions[r + 1].content.length, r++;
            return i;
          } else if (e === 0 || e === 3) {
            let i = n.offsetInInputWithInjections,
              r = n.injectedTextIndex;
            for (; r - 1 >= 0 && this.injectionOffsets[r - 1] === this.injectionOffsets[r];) i -= this.injectionOptions[r - 1].content.length, r--;
            return i;
          }
          QL(e);
        }
        getInjectedText(t, e) {
          const n = this.outputPositionToOffsetInInputWithInjections(t, e),
            i = this.getInjectedTextAtOffset(n);
          return i ? {
            options: this.injectionOptions[i.injectedTextIndex]
          } : null;
        }
        getInjectedTextAtOffset(t) {
          const e = this.injectionOffsets,
            n = this.injectionOptions;
          if (e !== null) {
            let i = 0;
            for (let r = 0; r < e.length; r++) {
              const s = n[r].content.length,
                o = e[r] + i,
                a = e[r] + i + s;
              if (o > t) break;
              if (t <= a) return {
                injectedTextIndex: r,
                offsetInInputWithInjections: o,
                length: s
              };
              i += s;
            }
          }
        }
      }, Mli = class {
        constructor(t, e) {
          this.outputLineIndex = t, this.outputOffset = e;
        }
        toString() {
          return `${this.outputLineIndex}:${this.outputOffset}`;
        }
        toPosition(t) {
          return new rr(t + this.outputLineIndex, this.outputOffset + 1);
        }
      };
    }
  });
function xh1(t, e, n, i, r, s, o, a) {
  if (r === -1) return null;
  const l = n.length;
  if (l <= 1) return null;
  const c = a === "keepAll",
    u = e.breakOffsets,
    d = e.breakOffsetsVisibleColumn,
    h = Pih(n, i, r, s, o),
    p = r - h,
    f = MAr,
    g = DAr;
  let _ = 0,
    b = 0,
    y = 0,
    S = r;
  const k = u.length;
  let w = 0;
  if (w >= 0) {
    let T = Math.abs(d[w] - S);
    for (; w + 1 < k;) {
      const I = Math.abs(d[w + 1] - S);
      if (I >= T) break;
      T = I, w++;
    }
  }
  for (; w < k;) {
    let T = w < 0 ? 0 : u[w],
      I = w < 0 ? 0 : d[w];
    b > T && (T = b, I = y);
    let A = 0,
      P = 0,
      M = 0,
      N = 0;
    if (I <= S) {
      let U = I,
        j = T === 0 ? li.Null : n.charCodeAt(T - 1),
        $ = T === 0 ? 0 : t.get(j),
        H = !0;
      for (let W = T; W < l; W++) {
        const z = W,
          K = n.charCodeAt(W);
        let G, Y;
        if (K9(K) ? (W++, G = 0, Y = 2) : (G = t.get(K), Y = Dli(K, U, i, s)), z > b && GXo(j, $, K, G, c) && (A = z, P = U), U += Y, U > S) {
          z > b ? (M = z, N = U - Y) : (M = W + 1, N = U), U - P > p && (A = 0), H = !1;
          break;
        }
        j = K, $ = G;
      }
      if (H) {
        _ > 0 && (f[_] = u[u.length - 1], g[_] = d[u.length - 1], _++);
        break;
      }
    }
    if (A === 0) {
      let U = I,
        j = n.charCodeAt(T),
        $ = t.get(j),
        H = !1;
      for (let W = T - 1; W >= b; W--) {
        const z = W + 1,
          K = n.charCodeAt(W);
        if (K === li.Tab) {
          H = !0;
          break;
        }
        let G, Y;
        if (Z4t(K) ? (W--, G = 0, Y = 2) : (G = t.get(K), Y = Z_t(K) ? s : 1), U <= S) {
          if (M === 0 && (M = z, N = U), U <= S - p) break;
          if (GXo(K, G, j, $, c)) {
            A = z, P = U;
            break;
          }
        }
        U -= Y, j = K, $ = G;
      }
      if (A !== 0) {
        const W = p - (N - P);
        if (W <= i) {
          const z = n.charCodeAt(M);
          let K;
          K9(z) ? K = 2 : K = Dli(z, N, i, s), W - K < 0 && (A = 0);
        }
      }
      if (H) {
        w--;
        continue;
      }
    }
    if (A === 0 && (A = M, P = N), A <= b) {
      const U = n.charCodeAt(b);
      K9(U) ? (A = b + 2, P = y + 2) : (A = b + 1, P = y + Dli(U, y, i, s));
    }
    for (b = A, f[_] = A, y = P, g[_] = P, _++, S = P + p; w < 0 || w < k && d[w] < P;) w++;
    let O = Math.abs(d[w] - S);
    for (; w + 1 < k;) {
      const U = Math.abs(d[w + 1] - S);
      if (U >= O) break;
      O = U, w++;
    }
  }
  return _ === 0 ? null : (f.length = _, g.length = _, MAr = e.breakOffsets, DAr = e.breakOffsetsVisibleColumn, e.breakOffsets = f, e.breakOffsetsVisibleColumn = g, e.wrappedTextIndentLength = h, e);
}
function Ah1(t, e, n, i, r, s, o, a) {
  const l = Ant.applyInjectedText(e, n);
  let c, u;
  if (n && n.length > 0 ? (c = n.map(P => P.options), u = n.map(P => P.column - 1)) : (c = null, u = null), r === -1) return c ? new F_n(u, c, [l.length], [], 0) : null;
  const d = l.length;
  if (d <= 1) return c ? new F_n(u, c, [l.length], [], 0) : null;
  const h = a === "keepAll",
    p = Pih(l, i, r, s, o),
    f = r - p,
    g = [],
    _ = [];
  let b = 0,
    y = 0,
    S = 0,
    k = r,
    w = l.charCodeAt(0),
    T = t.get(w),
    I = Dli(w, 0, i, s),
    A = 1;
  K9(w) && (I += 1, w = l.charCodeAt(1), T = t.get(w), A++);
  for (let P = A; P < d; P++) {
    const M = P,
      N = l.charCodeAt(P);
    let O, U;
    K9(N) ? (P++, O = 0, U = 2) : (O = t.get(N), U = Dli(N, I, i, s)), GXo(w, T, N, O, h) && (y = M, S = I), I += U, I > k && ((y === 0 || I - S > f) && (y = M, S = I - U), g[b] = y, _[b] = S, b++, k = S + f, y = 0), w = N, T = O;
  }
  return b === 0 && (!n || n.length === 0) ? null : (g[b] = d, _[b] = I, new F_n(u, c, g, _, p));
}
function Dli(t, e, n, i) {
  return t === li.Tab ? n - e % n : Z_t(t) || t < 32 ? i : 1;
}
function Rih(t, e) {
  return e - t % e;
}
function GXo(t, e, n, i, r) {
  return n !== li.Space && (e === 2 && i !== 2 || e !== 1 && i === 1 || !r && e === 3 && i !== 2 || !r && i === 3 && e !== 1);
}
function Pih(t, e, n, i, r) {
  let s = 0;
  if (r !== 0) {
    const o = vY(t);
    if (o !== -1) {
      for (let l = 0; l < o; l++) {
        const c = t.charCodeAt(l) === li.Tab ? Rih(s, e) : 1;
        s += c;
      }
      const a = r === 3 ? 2 : r === 2 ? 1 : 0;
      for (let l = 0; l < a; l++) {
        const c = Rih(s, e);
        s += c;
      }
      s + i > n && (s = 0);
    }
  }
  return s;
}