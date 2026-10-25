var YRl,
  XRl = W({
    "index.js"() {
      I(), vkf(), Syf(), YRl = {};
    }
  }),
  ZRl,
  QRl,
  JRl,
  S1s,
  eMl,
  tMl,
  k1s,
  w1s,
  C1s,
  nMl,
  T1s,
  pX,
  iMl,
  rMl,
  b4e,
  sMl,
  oMl,
  aMl,
  cMl,
  lMl,
  uMl,
  dMl,
  hMl,
  pMl,
  JZe,
  E1s,
  mMl,
  gMl,
  fMl,
  vMl,
  _Ml,
  I1s,
  $De,
  bMl,
  x1s,
  yMl,
  SMl,
  kMl,
  PTn,
  wMl,
  A1s,
  CMl,
  sPi,
  R1s,
  TMl,
  LTn,
  EMl,
  IMl,
  M1s,
  xMl,
  AMl,
  RMl,
  oPi,
  D1s,
  MMl,
  DMl,
  PMl,
  LMl,
  NMl,
  OMl,
  P1s,
  FMl,
  BMl,
  UMl,
  $Ml,
  HMl,
  WMl,
  GMl,
  jMl,
  VMl,
  qMl,
  zMl,
  L1s,
  KMl,
  YMl,
  XMl,
  ZMl,
  QMl,
  JMl,
  N1s,
  eDl,
  O1s,
  tDl,
  nDl,
  iDl,
  rDl,
  sDl,
  oDl,
  aDl,
  cDl,
  aPi,
  lDl,
  mX,
  uDl,
  dDl,
  hDl,
  F1s,
  pDl = W({
    "index.js"() {
      I(), ZRl = Object.defineProperty, QRl = Object.defineProperties, JRl = Object.getOwnPropertyDescriptors, S1s = Object.getOwnPropertySymbols, eMl = Object.prototype.hasOwnProperty, tMl = Object.prototype.propertyIsEnumerable, k1s = (e, t, n) => t in e ? ZRl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, w1s = (e, t) => {
        for (var n in t || (t = {})) eMl.call(t, n) && k1s(e, n, t[n]);
        if (S1s) for (var n of S1s(t)) tMl.call(t, n) && k1s(e, n, t[n]);
        return e;
      }, C1s = (e, t) => QRl(e, JRl(t)), nMl = e => {
        let t = new Uint8Array(e.length + 1),
          n = !1,
          i = !1,
          r = 0;
        for (; r < e.length;) {
          if (e[r] === "\\" && r + 1 < e.length && e[r + 1] === "`") {
            let s = n || i ? 1 : 0;
            t[r + 1] = s, t[r + 2] = s, r += 2;
            continue;
          }
          if (e.substring(r, r + 3) === "```") {
            i = !i;
            let s = n || i ? 1 : 0,
              o = Math.min(r + 3, e.length);
            for (let a = r + 1; a <= o; a += 1) t[a] = s;
            r = o;
            continue;
          }
          !i && e[r] === "`" && (n = !n), t[r + 1] = n || i ? 1 : 0, r += 1;
        }
        return t;
      }, T1s = null, pX = (e, t) => {
        let n = T1s;
        return (n === null || n.text !== e) && (n = {
          text: e,
          lookup: nMl(e)
        }, T1s = n), n.lookup[Math.min(t, e.length)] === 1;
      }, iMl = (e, t) => {
        let n = e.substring(t, t + 3) === "```",
          i = t > 0 && e.substring(t - 1, t + 2) === "```",
          r = t > 1 && e.substring(t - 2, t + 1) === "```";
        return n || i || r;
      }, rMl = e => {
        let t = 0;
        for (let n = 0; n < e.length; n += 1) {
          if (e[n] === "\\" && n + 1 < e.length && e[n + 1] === "`") {
            n += 1;
            continue;
          }
          e[n] === "`" && !iMl(e, n) && (t += 1);
        }
        return t;
      }, b4e = (e, t) => {
        let n = !1,
          i = !1,
          r = -1;
        for (let s = 0; s < e.length; s += 1) {
          if (e[s] === "\\" && s + 1 < e.length && e[s + 1] === "`") {
            s += 1;
            continue;
          }
          if (e.substring(s, s + 3) === "```") {
            i = !i, s += 2;
            continue;
          }
          if (!i && e[s] === "`") if (n) {
            if (r < t && t < s) return !0;
            n = !1, r = -1;
          } else n = !0, r = s;
        }
        return !1;
      }, sMl = /^(\s*(?:[-*+]|\d+[.)]) +)>(=?\s*[$]?\d)/gm, oMl = e => !e || typeof e != "string" || !e.includes(">") ? e : e.replace(sMl, (t, n, i, r) => pX(e, r) ? t : `${n}\\>${i}`), aMl = /(\*\*)([^*]*\*?)$/, cMl = /(__)([^_]*?)$/, lMl = /(\*\*\*)([^*]*?)$/, uMl = /(\*)([^*]*?)$/, dMl = /(_)([^_]*?)$/, hMl = /(`)([^`]*?)$/, pMl = /(~~)([^~]*?)$/, JZe = /^[\s_~*`]*$/, E1s = /^[\s]*[-*+][\s]+$/, mMl = /[\p{L}\p{N}_]/u, gMl = /^```[^`\n]*```?$/, fMl = /^\*{4,}$/, vMl = /(__)([^_]+)_$/, _Ml = /(~~)([^~]+)~$/, I1s = /~~/g, $De = e => {
        if (!e) return !1;
        let t = e.charCodeAt(0);
        return t >= 48 && t <= 57 || t >= 65 && t <= 90 || t >= 97 && t <= 122 || t === 95 ? !0 : mMl.test(e);
      }, bMl = (e, t) => {
        let n = 1;
        for (let i = t - 1; i >= 0; i -= 1) if (e[i] === "]") n += 1;else if (e[i] === "[" && (n -= 1, n === 0)) return i;
        return -1;
      }, x1s = (e, t) => {
        let n = 1;
        for (let i = t + 1; i < e.length; i += 1) if (e[i] === "[") n += 1;else if (e[i] === "]" && (n -= 1, n === 0)) return i;
        return -1;
      }, yMl = e => e === "inlineLatex" || e === "blockLatex", SMl = (e, t) => t === "[" && e === "none" ? "blockLatex" : t === "]" && e === "blockLatex" ? "none" : t === "(" && e === "none" ? "inlineLatex" : t === ")" && e === "inlineLatex" ? "none" : null, kMl = (e, t) => t ? e === "blockDollar" ? "none" : "blockDollar" : e === "blockDollar" ? e : e === "inlineDollar" ? "none" : "inlineDollar", PTn = (e, t) => {
        let n = "none";
        for (let i = 0; i < e.length && i < t; i += 1) {
          if (e[i] === "\\" && e[i + 1] === "$") {
            i += 1;
            continue;
          }
          if (e[i] === "\\") {
            let r = SMl(n, e[i + 1]);
            if (r !== null) {
              n = r, i += 1;
              continue;
            }
          }
          if (e[i] === "$" && !yMl(n)) {
            let r = e[i + 1] === "$";
            n = kMl(n, r), r && (i += 1);
          }
        }
        return n !== "none";
      }, wMl = (e, t) => {
        for (let n = t; n < e.length; n += 1) {
          if (e[n] === ")") return !0;
          if (e[n] === `
`) return !1;
        }
        return !1;
      }, A1s = (e, t) => {
        for (let n = t - 1; n >= 0; n -= 1) {
          if (e[n] === ")") return !1;
          if (e[n] === "(") return n > 0 && e[n - 1] === "]" ? wMl(e, t) : !1;
          if (e[n] === `
`) return !1;
        }
        return !1;
      }, CMl = (e, t) => {
        for (let n = t - 1; n >= 0; n -= 1) {
          if (e[n] === ">") return !1;
          if (e[n] === "<") {
            let i = n + 1 < e.length ? e[n + 1] : "";
            return i >= "a" && i <= "z" || i >= "A" && i <= "Z" || i === "/";
          }
          if (e[n] === `
`) return !1;
        }
        return !1;
      }, sPi = (e, t, n) => {
        let i = 0;
        for (let c = t - 1; c >= 0; c -= 1) if (e[c] === `
`) {
          i = c + 1;
          break;
        }
        let r = e.length;
        for (let c = t; c < e.length; c += 1) if (e[c] === `
`) {
          r = c;
          break;
        }
        let s = e.substring(i, r),
          o = 0,
          a = !1;
        for (let c of s) if (c === n) o += 1;else if (c !== " " && c !== "	") {
          a = !0;
          break;
        }
        return o >= 3 && !a;
      }, R1s = e => e.includes("$") || e.includes("\\(") || e.includes("\\["), TMl = (e, t, n, i) => n === "\\" || R1s(e) && PTn(e, t) ? !0 : n !== "*" && i === "*" ? (t < e.length - 2 ? e[t + 2] : "") !== "*" : n === "*" || (!n || n === " " || n === "	" || n === `
`) && (!i || i === " " || i === "	" || i === `
`), LTn = e => e === " " || e === "	" || e === `
`, EMl = (e, t) => !!(e && t && $De(e) && $De(t)), IMl = (e, t, n, i) => {
        let r = EMl(e, t),
          s = !!t && !LTn(t),
          o = !!e && !LTn(e);
        return r && n % 2 === 0 && !i ? {
          count: !1
        } : o && n % 2 === 1 || s ? {
          count: !0,
          inWordAsteriskChain: r
        } : {
          count: !1
        };
      }, M1s = e => {
        let t = 0,
          n = !1,
          i = !1,
          r = e.length;
        for (let s = 0; s < r; s += 1) {
          if (e[s] === "`" && s + 2 < r && e[s + 1] === "`" && e[s + 2] === "`") {
            n = !n, s += 2;
            continue;
          }
          if (n) continue;
          if (e[s] !== "*") {
            $De(e[s]) || (i = !1);
            continue;
          }
          let o = s > 0 ? e[s - 1] : "",
            a = s < r - 1 ? e[s + 1] : "";
          if (TMl(e, s, o, a)) continue;
          let c = IMl(o, a, t, i);
          c.count && (t += 1, i = c.inWordAsteriskChain);
        }
        return t;
      }, xMl = (e, t, n, i) => !!(n === "\\" || R1s(e) && PTn(e, t) || A1s(e, t) || CMl(e, t) || n === "_" || i === "_" || n && i && $De(n) && $De(i)), AMl = e => {
        let t = 0,
          n = !1,
          i = e.length;
        for (let r = 0; r < i; r += 1) {
          if (e[r] === "`" && r + 2 < i && e[r + 1] === "`" && e[r + 2] === "`") {
            n = !n, r += 2;
            continue;
          }
          if (n || e[r] !== "_") continue;
          let s = r > 0 ? e[r - 1] : "",
            o = r < i - 1 ? e[r + 1] : "";
          xMl(e, r, s, o) || (t += 1);
        }
        return t;
      }, RMl = e => {
        let t = 0,
          n = 0,
          i = !1;
        for (let r = 0; r < e.length; r += 1) {
          if (e[r] === "`" && r + 2 < e.length && e[r + 1] === "`" && e[r + 2] === "`") {
            n >= 3 && (t += Math.floor(n / 3)), n = 0, i = !i, r += 2;
            continue;
          }
          i || (e[r] === "*" ? n += 1 : (n >= 3 && (t += Math.floor(n / 3)), n = 0));
        }
        return n >= 3 && (t += Math.floor(n / 3)), t;
      }, oPi = e => {
        let t = 0,
          n = !1;
        for (let i = 0; i < e.length; i += 1) {
          if (e[i] === "`" && i + 2 < e.length && e[i + 1] === "`" && e[i + 2] === "`") {
            n = !n, i += 2;
            continue;
          }
          n || e[i] === "*" && i + 1 < e.length && e[i + 1] === "*" && (t += 1, i += 1);
        }
        return t;
      }, D1s = e => {
        let t = 0,
          n = !1;
        for (let i = 0; i < e.length; i += 1) {
          if (e[i] === "`" && i + 2 < e.length && e[i + 1] === "`" && e[i + 2] === "`") {
            n = !n, i += 2;
            continue;
          }
          n || e[i] === "_" && i + 1 < e.length && e[i + 1] === "_" && (t += 1, i += 1);
        }
        return t;
      }, MMl = (e, t, n) => {
        if (!t || JZe.test(t)) return !0;
        let i = e.substring(0, n).lastIndexOf(`
`),
          r = i === -1 ? 0 : i + 1,
          s = e.substring(r, n);
        return E1s.test(s) && t.includes(`
`) ? !0 : sPi(e, n, "*");
      }, DMl = e => {
        let t = e.match(aMl);
        if (!t) return e;
        let n = t[2],
          i = e.lastIndexOf(t[1]);
        return pX(e, i) || b4e(e, i) || MMl(e, n, i) ? e : oPi(e) % 2 === 1 ? n.endsWith("*") ? `${e}*` : `${e}**` : e;
      }, PMl = (e, t, n) => {
        if (!t || JZe.test(t)) return !0;
        let i = e.substring(0, n).lastIndexOf(`
`),
          r = i === -1 ? 0 : i + 1,
          s = e.substring(r, n);
        return E1s.test(s) && t.includes(`
`) ? !0 : sPi(e, n, "_");
      }, LMl = e => {
        let t = e.match(cMl);
        if (!t) {
          let r = e.match(vMl);
          if (r) {
            let s = e.lastIndexOf(r[1]);
            if (!(pX(e, s) || b4e(e, s)) && D1s(e) % 2 === 1) return `${e}_`;
          }
          return e;
        }
        let n = t[2],
          i = e.lastIndexOf(t[1]);
        return pX(e, i) || b4e(e, i) || PMl(e, n, i) ? e : D1s(e) % 2 === 1 ? `${e}__` : e;
      }, NMl = e => {
        let t = !1;
        for (let n = 0; n < e.length; n += 1) {
          if (e[n] === "`" && n + 2 < e.length && e[n + 1] === "`" && e[n + 2] === "`") {
            t = !t, n += 2;
            continue;
          }
          if (!t && e[n] === "*" && e[n - 1] !== "*" && e[n + 1] !== "*" && e[n - 1] !== "\\" && !PTn(e, n)) {
            let i = n > 0 ? e[n - 1] : "",
              r = n < e.length - 1 ? e[n + 1] : "",
              s = !i || LTn(i),
              o = !r || LTn(r);
            if (s && o || i && r && $De(i) && $De(r) || o) continue;
            return n;
          }
        }
        return -1;
      }, OMl = e => {
        if (!e.match(uMl)) return e;
        let t = NMl(e);
        if (t === -1 || pX(e, t) || b4e(e, t)) return e;
        let n = e.substring(t + 1);
        return !n || JZe.test(n) ? e : M1s(e) % 2 === 1 ? `${e}*` : e;
      }, P1s = e => {
        let t = !1;
        for (let n = 0; n < e.length; n += 1) {
          if (e[n] === "`" && n + 2 < e.length && e[n + 1] === "`" && e[n + 2] === "`") {
            t = !t, n += 2;
            continue;
          }
          if (!t && e[n] === "_" && e[n - 1] !== "_" && e[n + 1] !== "_" && e[n - 1] !== "\\" && !PTn(e, n) && !A1s(e, n)) {
            let i = n > 0 ? e[n - 1] : "",
              r = n < e.length - 1 ? e[n + 1] : "";
            if (i && r && $De(i) && $De(r)) continue;
            return n;
          }
        }
        return -1;
      }, FMl = e => {
        let t = e.length;
        for (; t > 0 && e[t - 1] === `
`;) t -= 1;
        if (t < e.length) {
          let n = e.slice(0, t),
            i = e.slice(t);
          return `${n}_${i}`;
        }
        return `${e}_`;
      }, BMl = e => {
        if (!e.endsWith("**")) return null;
        let t = e.slice(0, -2);
        if (oPi(t) % 2 !== 1) return null;
        let n = t.indexOf("**"),
          i = P1s(t);
        return n !== -1 && i !== -1 && n < i ? `${t}_**` : null;
      }, UMl = e => {
        if (!e.match(dMl)) return e;
        let t = P1s(e);
        if (t === -1) return e;
        let n = e.substring(t + 1);
        if (!n || JZe.test(n) || pX(e, t) || b4e(e, t)) return e;
        if (AMl(e) % 2 === 1) {
          let i = BMl(e);
          return i !== null ? i : FMl(e);
        }
        return e;
      }, $Ml = e => {
        let t = oPi(e),
          n = M1s(e);
        return t % 2 === 0 && n % 2 === 0;
      }, HMl = (e, t, n) => !t || JZe.test(t) || pX(e, n) || b4e(e, n) ? !0 : sPi(e, n, "*"), WMl = e => {
        if (fMl.test(e)) return e;
        let t = e.match(lMl);
        if (!t) return e;
        let n = t[2],
          i = e.lastIndexOf(t[1]);
        return HMl(e, n, i) ? e : RMl(e) % 2 === 1 ? $Ml(e) ? e : `${e}***` : e;
      }, GMl = /<[a-zA-Z/][^>]*$/, jMl = e => {
        let t = e.match(GMl);
        return !t || t.index === void 0 || pX(e, t.index) ? e : e.substring(0, t.index).trimEnd();
      }, VMl = e => !e.match(gMl) || e.includes(`
`) ? null : e.endsWith("``") && !e.endsWith("```") ? `${e}\`` : e, qMl = e => (e.match(/```/g) || []).length % 2 === 1, zMl = e => {
        let t = VMl(e);
        if (t !== null) return t;
        let n = e.match(hMl);
        if (n && !qMl(e)) {
          let i = n[2];
          if (!i || JZe.test(i)) return e;
          if (rMl(e) % 2 === 1) return `${e}\``;
        }
        return e;
      }, L1s = (e, t) => t >= 2 && e.substring(t - 2, t + 1) === "```" || t >= 1 && e.substring(t - 1, t + 2) === "```" || t <= e.length - 3 && e.substring(t, t + 3) === "```", KMl = e => {
        let t = 0,
          n = !1;
        for (let i = 0; i < e.length - 1; i += 1) e[i] === "`" && !L1s(e, i) && (n = !n), !n && e[i] === "$" && e[i + 1] === "$" && (t += 1, i += 1);
        return t;
      }, YMl = e => {
        let t = 0,
          n = !1;
        for (let i = 0; i < e.length; i += 1) {
          if (e[i] === "\\") {
            i += 1;
            continue;
          }
          if (e[i] === "`" && !L1s(e, i)) {
            n = !n;
            continue;
          }
          !n && e[i] === "$" && (i + 1 < e.length && e[i + 1] === "$" ? i += 1 : t += 1);
        }
        return t;
      }, XMl = e => {
        if (e.endsWith("$") && !e.endsWith("$$")) return `${e}$`;
        let t = e.indexOf("$$");
        return t !== -1 && e.indexOf(`
`, t) !== -1 && !e.endsWith(`
`) ? `${e}
$$` : `${e}$$`;
      }, ZMl = e => KMl(e) % 2 === 0 ? e : XMl(e), QMl = e => YMl(e) % 2 === 1 ? `${e}$` : e, JMl = (e, t, n) => {
        if (e.substring(t + 2).includes(")")) return null;
        let i = bMl(e, t);
        if (i === -1 || pX(e, i)) return null;
        let r = i > 0 && e[i - 1] === "!",
          s = r ? i - 1 : i,
          o = e.substring(0, s);
        if (r) return o;
        let a = e.substring(i + 1, t);
        return n === "text-only" ? `${o}${a}` : `${o}[${a}](streamdown:incomplete-link)`;
      }, N1s = (e, t) => {
        for (let n = 0; n < t; n++) if (e[n] === "[" && !pX(e, n)) {
          if (n > 0 && e[n - 1] === "!") continue;
          let i = x1s(e, n);
          if (i === -1) return n;
          if (i + 1 < e.length && e[i + 1] === "(") {
            let r = e.indexOf(")", i + 2);
            r !== -1 && (n = r);
          }
        }
        return t;
      }, eDl = (e, t, n) => {
        let i = t > 0 && e[t - 1] === "!",
          r = i ? t - 1 : t;
        if (!e.substring(t + 1).includes("]")) {
          let s = e.substring(0, r);
          if (i) return s;
          if (n === "text-only") {
            let o = N1s(e, t);
            return e.substring(0, o) + e.substring(o + 1);
          }
          return `${e}](streamdown:incomplete-link)`;
        }
        if (x1s(e, t) === -1) {
          let s = e.substring(0, r);
          if (i) return s;
          if (n === "text-only") {
            let o = N1s(e, t);
            return e.substring(0, o) + e.substring(o + 1);
          }
          return `${e}](streamdown:incomplete-link)`;
        }
        return null;
      }, O1s = (e, t = "protocol") => {
        let n = e.lastIndexOf("](");
        if (n !== -1 && !pX(e, n)) {
          let i = JMl(e, n, t);
          if (i !== null) return i;
        }
        for (let i = e.length - 1; i >= 0; i -= 1) if (e[i] === "[" && !pX(e, i)) {
          let r = eDl(e, i, t);
          if (r !== null) return r;
        }
        return e;
      }, tDl = /^-{1,2}$/, nDl = /^[\s]*-{1,2}[\s]+$/, iDl = /^={1,2}$/, rDl = /^[\s]*={1,2}[\s]+$/, sDl = e => {
        if (!e || typeof e != "string") return e;
        let t = e.lastIndexOf(`
`);
        if (t === -1) return e;
        let n = e.substring(t + 1),
          i = e.substring(0, t),
          r = n.trim();
        if (tDl.test(r) && !n.match(nDl)) {
          let s = i.split(`
`).at(-1);
          if (s && s.trim().length > 0) return `${e}\u200B`;
        }
        if (iDl.test(r) && !n.match(rDl)) {
          let s = i.split(`
`).at(-1);
          if (s && s.trim().length > 0) return `${e}\u200B`;
        }
        return e;
      }, oDl = /([\p{L}\p{N}_])~(?!~)(?=[\p{L}\p{N}_])/gu, aDl = e => !e || typeof e != "string" || !e.includes("~") ? e : e.replace(oDl, (t, n, i) => {
        let r = i + n.length;
        return pX(e, r) ? t : `${n}\\~`;
      }), cDl = e => {
        var t, n;
        let i = e.match(pMl);
        if (i) {
          let r = i[2];
          if (!r || JZe.test(r)) return e;
          let s = e.lastIndexOf(i[1]);
          if (pX(e, s) || b4e(e, s)) return e;
          if (((t = e.match(I1s)) == null ? void 0 : t.length) % 2 === 1) return `${e}~~`;
        } else {
          let r = e.match(_Ml);
          if (r) {
            let s = e.lastIndexOf(r[0].slice(0, 2));
            if (pX(e, s) || b4e(e, s)) return e;
            if (((n = e.match(I1s)) == null ? void 0 : n.length) % 2 === 1) return `${e}~`;
          }
        }
        return e;
      }, aPi = e => e !== !1, lDl = e => e === !0, mX = {
        SINGLE_TILDE: 0,
        COMPARISON_OPERATORS: 5,
        HTML_TAGS: 10,
        SETEXT_HEADINGS: 15,
        LINKS: 20,
        BOLD_ITALIC: 30,
        BOLD: 35,
        ITALIC_DOUBLE_UNDERSCORE: 40,
        ITALIC_SINGLE_ASTERISK: 41,
        ITALIC_SINGLE_UNDERSCORE: 42,
        INLINE_CODE: 50,
        STRIKETHROUGH: 60,
        KATEX: 70,
        INLINE_KATEX: 75,
        DEFAULT: 100
      }, uDl = [{
        handler: {
          name: "singleTilde",
          handle: aDl,
          priority: mX.SINGLE_TILDE
        },
        optionKey: "singleTilde"
      }, {
        handler: {
          name: "comparisonOperators",
          handle: oMl,
          priority: mX.COMPARISON_OPERATORS
        },
        optionKey: "comparisonOperators"
      }, {
        handler: {
          name: "htmlTags",
          handle: jMl,
          priority: mX.HTML_TAGS
        },
        optionKey: "htmlTags"
      }, {
        handler: {
          name: "setextHeadings",
          handle: sDl,
          priority: mX.SETEXT_HEADINGS
        },
        optionKey: "setextHeadings"
      }, {
        handler: {
          name: "links",
          handle: O1s,
          priority: mX.LINKS
        },
        optionKey: "links",
        earlyReturn: e => e.endsWith("](streamdown:incomplete-link)")
      }, {
        handler: {
          name: "boldItalic",
          handle: WMl,
          priority: mX.BOLD_ITALIC
        },
        optionKey: "boldItalic"
      }, {
        handler: {
          name: "bold",
          handle: DMl,
          priority: mX.BOLD
        },
        optionKey: "bold"
      }, {
        handler: {
          name: "italicDoubleUnderscore",
          handle: LMl,
          priority: mX.ITALIC_DOUBLE_UNDERSCORE
        },
        optionKey: "italic"
      }, {
        handler: {
          name: "italicSingleAsterisk",
          handle: OMl,
          priority: mX.ITALIC_SINGLE_ASTERISK
        },
        optionKey: "italic"
      }, {
        handler: {
          name: "italicSingleUnderscore",
          handle: UMl,
          priority: mX.ITALIC_SINGLE_UNDERSCORE
        },
        optionKey: "italic"
      }, {
        handler: {
          name: "inlineCode",
          handle: zMl,
          priority: mX.INLINE_CODE
        },
        optionKey: "inlineCode"
      }, {
        handler: {
          name: "strikethrough",
          handle: cDl,
          priority: mX.STRIKETHROUGH
        },
        optionKey: "strikethrough"
      }, {
        handler: {
          name: "katex",
          handle: ZMl,
          priority: mX.KATEX
        },
        optionKey: "katex"
      }, {
        handler: {
          name: "inlineKatex",
          handle: QMl,
          priority: mX.INLINE_KATEX
        },
        optionKey: "inlineKatex"
      }], dDl = e => {
        var t;
        let n = (t = e?.linkMode) != null ? t : "protocol";
        return uDl.filter(({
          handler: i,
          optionKey: r
        }) => i.name === "links" ? aPi(e?.links) || aPi(e?.images) : i.name === "inlineKatex" ? lDl(e?.inlineKatex) : aPi(e?.[r])).map(({
          handler: i,
          earlyReturn: r
        }) => i.name === "links" ? {
          handler: C1s(w1s({}, i), {
            handle: s => O1s(s, n)
          }),
          earlyReturn: n === "protocol" ? r : void 0
        } : {
          handler: i,
          earlyReturn: r
        });
      }, hDl = (e, t) => {
        var n;
        if (!e || typeof e != "string") return e;
        let i = e.endsWith(" ") && !e.endsWith("  ") ? e.slice(0, -1) : e,
          r = dDl(t),
          s = ((n = t?.handlers) != null ? n : []).map(a => {
            var c;
            return {
              handler: C1s(w1s({}, a), {
                priority: (c = a.priority) != null ? c : mX.DEFAULT
              }),
              earlyReturn: void 0
            };
          }),
          o = [...r, ...s].sort((a, c) => {
            var l, u;
            return ((l = a.handler.priority) != null ? l : 0) - ((u = c.handler.priority) != null ? u : 0);
          });
        for (let {
          handler: a,
          earlyReturn: c
        } of o) if (i = a.handle(i), c != null && c(i)) return i;
        return i;
      }, F1s = hDl;
    }
  });
function _kf() {
  let e = 0,
    t,
    n,
    i = "";
  for (; e < arguments.length;) (t = arguments[e++]) && (n = W1s(t)) && (i && (i += " "), i += n);
  return i;
}
function bkf(e, ...t) {
  let n,
    i,
    r,
    s = o;
  function o(c) {
    const l = t.reduce((u, h) => h(u), e());
    return n = kDl(l), i = n.cache.get, r = n.cache.set, s = a, a(c);
  }
  function a(c) {
    const l = i(c);
    if (l) return l;
    const u = CDl(c, n);
    return r(c, u), u;
  }
  return function () {
    return s(_kf.apply(null, arguments));
  };
}