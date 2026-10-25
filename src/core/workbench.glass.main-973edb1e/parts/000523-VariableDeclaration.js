var y3h,
  S3h = L({
    "index.js"() {
      E(), v61(), SL1(), y3h = {};
    }
  }),
  k3h,
  w3h,
  C3h,
  Jpa,
  T3h,
  E3h,
  ema,
  tma,
  nma,
  I3h,
  ima,
  Voe,
  x3h,
  A3h,
  ert,
  R3h,
  P3h,
  M3h,
  D3h,
  N3h,
  L3h,
  O3h,
  F3h,
  B3h,
  gkt,
  rma,
  U3h,
  j3h,
  $3h,
  H3h,
  W3h,
  sma,
  EWe,
  G3h,
  oma,
  q3h,
  z3h,
  V3h,
  bmi,
  K3h,
  ama,
  Y3h,
  $6r,
  lma,
  X3h,
  ymi,
  Q3h,
  Z3h,
  cma,
  J3h,
  eNh,
  tNh,
  H6r,
  uma,
  nNh,
  iNh,
  rNh,
  sNh,
  oNh,
  aNh,
  dma,
  lNh,
  cNh,
  uNh,
  dNh,
  hNh,
  pNh,
  mNh,
  fNh,
  gNh,
  vNh,
  _Nh,
  hma,
  bNh,
  yNh,
  SNh,
  kNh,
  wNh,
  CNh,
  pma,
  TNh,
  mma,
  ENh,
  INh,
  xNh,
  ANh,
  RNh,
  PNh,
  MNh,
  DNh,
  W6r,
  NNh,
  Koe,
  LNh,
  ONh,
  FNh,
  fma,
  BNh = L({
    "index.js"() {
      E(), k3h = Object.defineProperty, w3h = Object.defineProperties, C3h = Object.getOwnPropertyDescriptors, Jpa = Object.getOwnPropertySymbols, T3h = Object.prototype.hasOwnProperty, E3h = Object.prototype.propertyIsEnumerable, ema = (t, e, n) => e in t ? k3h(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, tma = (t, e) => {
        for (var n in e || (e = {})) T3h.call(e, n) && ema(t, n, e[n]);
        if (Jpa) for (var n of Jpa(e)) E3h.call(e, n) && ema(t, n, e[n]);
        return t;
      }, nma = (t, e) => w3h(t, C3h(e)), I3h = t => {
        let e = new Uint8Array(t.length + 1),
          n = !1,
          i = !1,
          r = 0;
        for (; r < t.length;) {
          if (t[r] === "\\" && r + 1 < t.length && t[r + 1] === "`") {
            let s = n || i ? 1 : 0;
            e[r + 1] = s, e[r + 2] = s, r += 2;
            continue;
          }
          if (t.substring(r, r + 3) === "```") {
            i = !i;
            let s = n || i ? 1 : 0,
              o = Math.min(r + 3, t.length);
            for (let a = r + 1; a <= o; a += 1) e[a] = s;
            r = o;
            continue;
          }
          !i && t[r] === "`" && (n = !n), e[r + 1] = n || i ? 1 : 0, r += 1;
        }
        return e;
      }, ima = null, Voe = (t, e) => {
        let n = ima;
        return (n === null || n.text !== t) && (n = {
          text: t,
          lookup: I3h(t)
        }, ima = n), n.lookup[Math.min(e, t.length)] === 1;
      }, x3h = (t, e) => {
        let n = t.substring(e, e + 3) === "```",
          i = e > 0 && t.substring(e - 1, e + 2) === "```",
          r = e > 1 && t.substring(e - 2, e + 1) === "```";
        return n || i || r;
      }, A3h = t => {
        let e = 0;
        for (let n = 0; n < t.length; n += 1) {
          if (t[n] === "\\" && n + 1 < t.length && t[n + 1] === "`") {
            n += 1;
            continue;
          }
          t[n] === "`" && !x3h(t, n) && (e += 1);
        }
        return e;
      }, ert = (t, e) => {
        let n = !1,
          i = !1,
          r = -1;
        for (let s = 0; s < t.length; s += 1) {
          if (t[s] === "\\" && s + 1 < t.length && t[s + 1] === "`") {
            s += 1;
            continue;
          }
          if (t.substring(s, s + 3) === "```") {
            i = !i, s += 2;
            continue;
          }
          if (!i && t[s] === "`") if (n) {
            if (r < e && e < s) return !0;
            n = !1, r = -1;
          } else n = !0, r = s;
        }
        return !1;
      }, R3h = /^(\s*(?:[-*+]|\d+[.)]) +)>(=?\s*[$]?\d)/gm, P3h = t => !t || typeof t != "string" || !t.includes(">") ? t : t.replace(R3h, (e, n, i, r) => Voe(t, r) ? e : `${n}\\>${i}`), M3h = /(\*\*)([^*]*\*?)$/, D3h = /(__)([^_]*?)$/, N3h = /(\*\*\*)([^*]*?)$/, L3h = /(\*)([^*]*?)$/, O3h = /(_)([^_]*?)$/, F3h = /(`)([^`]*?)$/, B3h = /(~~)([^~]*?)$/, gkt = /^[\s_~*`]*$/, rma = /^[\s]*[-*+][\s]+$/, U3h = /[\p{L}\p{N}_]/u, j3h = /^```[^`\n]*```?$/, $3h = /^\*{4,}$/, H3h = /(__)([^_]+)_$/, W3h = /(~~)([^~]+)~$/, sma = /~~/g, EWe = t => {
        if (!t) return !1;
        let e = t.charCodeAt(0);
        return e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122 || e === 95 ? !0 : U3h.test(t);
      }, G3h = (t, e) => {
        let n = 1;
        for (let i = e - 1; i >= 0; i -= 1) if (t[i] === "]") n += 1;else if (t[i] === "[" && (n -= 1, n === 0)) return i;
        return -1;
      }, oma = (t, e) => {
        let n = 1;
        for (let i = e + 1; i < t.length; i += 1) if (t[i] === "[") n += 1;else if (t[i] === "]" && (n -= 1, n === 0)) return i;
        return -1;
      }, q3h = t => t === "inlineLatex" || t === "blockLatex", z3h = (t, e) => e === "[" && t === "none" ? "blockLatex" : e === "]" && t === "blockLatex" ? "none" : e === "(" && t === "none" ? "inlineLatex" : e === ")" && t === "inlineLatex" ? "none" : null, V3h = (t, e) => e ? t === "blockDollar" ? "none" : "blockDollar" : t === "blockDollar" ? t : t === "inlineDollar" ? "none" : "inlineDollar", bmi = (t, e) => {
        let n = "none";
        for (let i = 0; i < t.length && i < e; i += 1) {
          if (t[i] === "\\" && t[i + 1] === "$") {
            i += 1;
            continue;
          }
          if (t[i] === "\\") {
            let r = z3h(n, t[i + 1]);
            if (r !== null) {
              n = r, i += 1;
              continue;
            }
          }
          if (t[i] === "$" && !q3h(n)) {
            let r = t[i + 1] === "$";
            n = V3h(n, r), r && (i += 1);
          }
        }
        return n !== "none";
      }, K3h = (t, e) => {
        for (let n = e; n < t.length; n += 1) {
          if (t[n] === ")") return !0;
          if (t[n] === `
`) return !1;
        }
        return !1;
      }, ama = (t, e) => {
        for (let n = e - 1; n >= 0; n -= 1) {
          if (t[n] === ")") return !1;
          if (t[n] === "(") return n > 0 && t[n - 1] === "]" ? K3h(t, e) : !1;
          if (t[n] === `
`) return !1;
        }
        return !1;
      }, Y3h = (t, e) => {
        for (let n = e - 1; n >= 0; n -= 1) {
          if (t[n] === ">") return !1;
          if (t[n] === "<") {
            let i = n + 1 < t.length ? t[n + 1] : "";
            return i >= "a" && i <= "z" || i >= "A" && i <= "Z" || i === "/";
          }
          if (t[n] === `
`) return !1;
        }
        return !1;
      }, $6r = (t, e, n) => {
        let i = 0;
        for (let l = e - 1; l >= 0; l -= 1) if (t[l] === `
`) {
          i = l + 1;
          break;
        }
        let r = t.length;
        for (let l = e; l < t.length; l += 1) if (t[l] === `
`) {
          r = l;
          break;
        }
        let s = t.substring(i, r),
          o = 0,
          a = !1;
        for (let l of s) if (l === n) o += 1;else if (l !== " " && l !== "	") {
          a = !0;
          break;
        }
        return o >= 3 && !a;
      }, lma = t => t.includes("$") || t.includes("\\(") || t.includes("\\["), X3h = (t, e, n, i) => n === "\\" || lma(t) && bmi(t, e) ? !0 : n !== "*" && i === "*" ? (e < t.length - 2 ? t[e + 2] : "") !== "*" : n === "*" || (!n || n === " " || n === "	" || n === `
`) && (!i || i === " " || i === "	" || i === `
`), ymi = t => t === " " || t === "	" || t === `
`, Q3h = (t, e) => !!(t && e && EWe(t) && EWe(e)), Z3h = (t, e, n, i) => {
        let r = Q3h(t, e),
          s = !!e && !ymi(e),
          o = !!t && !ymi(t);
        return r && n % 2 === 0 && !i ? {
          count: !1
        } : o && n % 2 === 1 || s ? {
          count: !0,
          inWordAsteriskChain: r
        } : {
          count: !1
        };
      }, cma = t => {
        let e = 0,
          n = !1,
          i = !1,
          r = t.length;
        for (let s = 0; s < r; s += 1) {
          if (t[s] === "`" && s + 2 < r && t[s + 1] === "`" && t[s + 2] === "`") {
            n = !n, s += 2;
            continue;
          }
          if (n) continue;
          if (t[s] !== "*") {
            EWe(t[s]) || (i = !1);
            continue;
          }
          let o = s > 0 ? t[s - 1] : "",
            a = s < r - 1 ? t[s + 1] : "";
          if (X3h(t, s, o, a)) continue;
          let l = Z3h(o, a, e, i);
          l.count && (e += 1, i = l.inWordAsteriskChain);
        }
        return e;
      }, J3h = (t, e, n, i) => !!(n === "\\" || lma(t) && bmi(t, e) || ama(t, e) || Y3h(t, e) || n === "_" || i === "_" || n && i && EWe(n) && EWe(i)), eNh = t => {
        let e = 0,
          n = !1,
          i = t.length;
        for (let r = 0; r < i; r += 1) {
          if (t[r] === "`" && r + 2 < i && t[r + 1] === "`" && t[r + 2] === "`") {
            n = !n, r += 2;
            continue;
          }
          if (n || t[r] !== "_") continue;
          let s = r > 0 ? t[r - 1] : "",
            o = r < i - 1 ? t[r + 1] : "";
          J3h(t, r, s, o) || (e += 1);
        }
        return e;
      }, tNh = t => {
        let e = 0,
          n = 0,
          i = !1;
        for (let r = 0; r < t.length; r += 1) {
          if (t[r] === "`" && r + 2 < t.length && t[r + 1] === "`" && t[r + 2] === "`") {
            n >= 3 && (e += Math.floor(n / 3)), n = 0, i = !i, r += 2;
            continue;
          }
          i || (t[r] === "*" ? n += 1 : (n >= 3 && (e += Math.floor(n / 3)), n = 0));
        }
        return n >= 3 && (e += Math.floor(n / 3)), e;
      }, H6r = t => {
        let e = 0,
          n = !1;
        for (let i = 0; i < t.length; i += 1) {
          if (t[i] === "`" && i + 2 < t.length && t[i + 1] === "`" && t[i + 2] === "`") {
            n = !n, i += 2;
            continue;
          }
          n || t[i] === "*" && i + 1 < t.length && t[i + 1] === "*" && (e += 1, i += 1);
        }
        return e;
      }, uma = t => {
        let e = 0,
          n = !1;
        for (let i = 0; i < t.length; i += 1) {
          if (t[i] === "`" && i + 2 < t.length && t[i + 1] === "`" && t[i + 2] === "`") {
            n = !n, i += 2;
            continue;
          }
          n || t[i] === "_" && i + 1 < t.length && t[i + 1] === "_" && (e += 1, i += 1);
        }
        return e;
      }, nNh = (t, e, n) => {
        if (!e || gkt.test(e)) return !0;
        let i = t.substring(0, n).lastIndexOf(`
`),
          r = i === -1 ? 0 : i + 1,
          s = t.substring(r, n);
        return rma.test(s) && e.includes(`
`) ? !0 : $6r(t, n, "*");
      }, iNh = t => {
        let e = t.match(M3h);
        if (!e) return t;
        let n = e[2],
          i = t.lastIndexOf(e[1]);
        return Voe(t, i) || ert(t, i) || nNh(t, n, i) ? t : H6r(t) % 2 === 1 ? n.endsWith("*") ? `${t}*` : `${t}**` : t;
      }, rNh = (t, e, n) => {
        if (!e || gkt.test(e)) return !0;
        let i = t.substring(0, n).lastIndexOf(`
`),
          r = i === -1 ? 0 : i + 1,
          s = t.substring(r, n);
        return rma.test(s) && e.includes(`
`) ? !0 : $6r(t, n, "_");
      }, sNh = t => {
        let e = t.match(D3h);
        if (!e) {
          let r = t.match(H3h);
          if (r) {
            let s = t.lastIndexOf(r[1]);
            if (!(Voe(t, s) || ert(t, s)) && uma(t) % 2 === 1) return `${t}_`;
          }
          return t;
        }
        let n = e[2],
          i = t.lastIndexOf(e[1]);
        return Voe(t, i) || ert(t, i) || rNh(t, n, i) ? t : uma(t) % 2 === 1 ? `${t}__` : t;
      }, oNh = t => {
        let e = !1;
        for (let n = 0; n < t.length; n += 1) {
          if (t[n] === "`" && n + 2 < t.length && t[n + 1] === "`" && t[n + 2] === "`") {
            e = !e, n += 2;
            continue;
          }
          if (!e && t[n] === "*" && t[n - 1] !== "*" && t[n + 1] !== "*" && t[n - 1] !== "\\" && !bmi(t, n)) {
            let i = n > 0 ? t[n - 1] : "",
              r = n < t.length - 1 ? t[n + 1] : "",
              s = !i || ymi(i),
              o = !r || ymi(r);
            if (s && o || i && r && EWe(i) && EWe(r) || o) continue;
            return n;
          }
        }
        return -1;
      }, aNh = t => {
        if (!t.match(L3h)) return t;
        let e = oNh(t);
        if (e === -1 || Voe(t, e) || ert(t, e)) return t;
        let n = t.substring(e + 1);
        return !n || gkt.test(n) ? t : cma(t) % 2 === 1 ? `${t}*` : t;
      }, dma = t => {
        let e = !1;
        for (let n = 0; n < t.length; n += 1) {
          if (t[n] === "`" && n + 2 < t.length && t[n + 1] === "`" && t[n + 2] === "`") {
            e = !e, n += 2;
            continue;
          }
          if (!e && t[n] === "_" && t[n - 1] !== "_" && t[n + 1] !== "_" && t[n - 1] !== "\\" && !bmi(t, n) && !ama(t, n)) {
            let i = n > 0 ? t[n - 1] : "",
              r = n < t.length - 1 ? t[n + 1] : "";
            if (i && r && EWe(i) && EWe(r)) continue;
            return n;
          }
        }
        return -1;
      }, lNh = t => {
        let e = t.length;
        for (; e > 0 && t[e - 1] === `
`;) e -= 1;
        if (e < t.length) {
          let n = t.slice(0, e),
            i = t.slice(e);
          return `${n}_${i}`;
        }
        return `${t}_`;
      }, cNh = t => {
        if (!t.endsWith("**")) return null;
        let e = t.slice(0, -2);
        if (H6r(e) % 2 !== 1) return null;
        let n = e.indexOf("**"),
          i = dma(e);
        return n !== -1 && i !== -1 && n < i ? `${e}_**` : null;
      }, uNh = t => {
        if (!t.match(O3h)) return t;
        let e = dma(t);
        if (e === -1) return t;
        let n = t.substring(e + 1);
        if (!n || gkt.test(n) || Voe(t, e) || ert(t, e)) return t;
        if (eNh(t) % 2 === 1) {
          let i = cNh(t);
          return i !== null ? i : lNh(t);
        }
        return t;
      }, dNh = t => {
        let e = H6r(t),
          n = cma(t);
        return e % 2 === 0 && n % 2 === 0;
      }, hNh = (t, e, n) => !e || gkt.test(e) || Voe(t, n) || ert(t, n) ? !0 : $6r(t, n, "*"), pNh = t => {
        if ($3h.test(t)) return t;
        let e = t.match(N3h);
        if (!e) return t;
        let n = e[2],
          i = t.lastIndexOf(e[1]);
        return hNh(t, n, i) ? t : tNh(t) % 2 === 1 ? dNh(t) ? t : `${t}***` : t;
      }, mNh = /<[a-zA-Z/][^>]*$/, fNh = t => {
        let e = t.match(mNh);
        return !e || e.index === void 0 || Voe(t, e.index) ? t : t.substring(0, e.index).trimEnd();
      }, gNh = t => !t.match(j3h) || t.includes(`
`) ? null : t.endsWith("``") && !t.endsWith("```") ? `${t}\`` : t, vNh = t => (t.match(/```/g) || []).length % 2 === 1, _Nh = t => {
        let e = gNh(t);
        if (e !== null) return e;
        let n = t.match(F3h);
        if (n && !vNh(t)) {
          let i = n[2];
          if (!i || gkt.test(i)) return t;
          if (A3h(t) % 2 === 1) return `${t}\``;
        }
        return t;
      }, hma = (t, e) => e >= 2 && t.substring(e - 2, e + 1) === "```" || e >= 1 && t.substring(e - 1, e + 2) === "```" || e <= t.length - 3 && t.substring(e, e + 3) === "```", bNh = t => {
        let e = 0,
          n = !1;
        for (let i = 0; i < t.length - 1; i += 1) t[i] === "`" && !hma(t, i) && (n = !n), !n && t[i] === "$" && t[i + 1] === "$" && (e += 1, i += 1);
        return e;
      }, yNh = t => {
        let e = 0,
          n = !1;
        for (let i = 0; i < t.length; i += 1) {
          if (t[i] === "\\") {
            i += 1;
            continue;
          }
          if (t[i] === "`" && !hma(t, i)) {
            n = !n;
            continue;
          }
          !n && t[i] === "$" && (i + 1 < t.length && t[i + 1] === "$" ? i += 1 : e += 1);
        }
        return e;
      }, SNh = t => {
        if (t.endsWith("$") && !t.endsWith("$$")) return `${t}$`;
        let e = t.indexOf("$$");
        return e !== -1 && t.indexOf(`
`, e) !== -1 && !t.endsWith(`
`) ? `${t}
$$` : `${t}$$`;
      }, kNh = t => bNh(t) % 2 === 0 ? t : SNh(t), wNh = t => yNh(t) % 2 === 1 ? `${t}$` : t, CNh = (t, e, n) => {
        if (t.substring(e + 2).includes(")")) return null;
        let i = G3h(t, e);
        if (i === -1 || Voe(t, i)) return null;
        let r = i > 0 && t[i - 1] === "!",
          s = r ? i - 1 : i,
          o = t.substring(0, s);
        if (r) return o;
        let a = t.substring(i + 1, e);
        return n === "text-only" ? `${o}${a}` : `${o}[${a}](streamdown:incomplete-link)`;
      }, pma = (t, e) => {
        for (let n = 0; n < e; n++) if (t[n] === "[" && !Voe(t, n)) {
          if (n > 0 && t[n - 1] === "!") continue;
          let i = oma(t, n);
          if (i === -1) return n;
          if (i + 1 < t.length && t[i + 1] === "(") {
            let r = t.indexOf(")", i + 2);
            r !== -1 && (n = r);
          }
        }
        return e;
      }, TNh = (t, e, n) => {
        let i = e > 0 && t[e - 1] === "!",
          r = i ? e - 1 : e;
        if (!t.substring(e + 1).includes("]")) {
          let s = t.substring(0, r);
          if (i) return s;
          if (n === "text-only") {
            let o = pma(t, e);
            return t.substring(0, o) + t.substring(o + 1);
          }
          return `${t}](streamdown:incomplete-link)`;
        }
        if (oma(t, e) === -1) {
          let s = t.substring(0, r);
          if (i) return s;
          if (n === "text-only") {
            let o = pma(t, e);
            return t.substring(0, o) + t.substring(o + 1);
          }
          return `${t}](streamdown:incomplete-link)`;
        }
        return null;
      }, mma = (t, e = "protocol") => {
        let n = t.lastIndexOf("](");
        if (n !== -1 && !Voe(t, n)) {
          let i = CNh(t, n, e);
          if (i !== null) return i;
        }
        for (let i = t.length - 1; i >= 0; i -= 1) if (t[i] === "[" && !Voe(t, i)) {
          let r = TNh(t, i, e);
          if (r !== null) return r;
        }
        return t;
      }, ENh = /^-{1,2}$/, INh = /^[\s]*-{1,2}[\s]+$/, xNh = /^={1,2}$/, ANh = /^[\s]*={1,2}[\s]+$/, RNh = t => {
        if (!t || typeof t != "string") return t;
        let e = t.lastIndexOf(`
`);
        if (e === -1) return t;
        let n = t.substring(e + 1),
          i = t.substring(0, e),
          r = n.trim();
        if (ENh.test(r) && !n.match(INh)) {
          let s = i.split(`
`).at(-1);
          if (s && s.trim().length > 0) return `${t}\u200B`;
        }
        if (xNh.test(r) && !n.match(ANh)) {
          let s = i.split(`
`).at(-1);
          if (s && s.trim().length > 0) return `${t}\u200B`;
        }
        return t;
      }, PNh = /([\p{L}\p{N}_])~(?!~)(?=[\p{L}\p{N}_])/gu, MNh = t => !t || typeof t != "string" || !t.includes("~") ? t : t.replace(PNh, (e, n, i) => {
        let r = i + n.length;
        return Voe(t, r) ? e : `${n}\\~`;
      }), DNh = t => {
        var e, n;
        let i = t.match(B3h);
        if (i) {
          let r = i[2];
          if (!r || gkt.test(r)) return t;
          let s = t.lastIndexOf(i[1]);
          if (Voe(t, s) || ert(t, s)) return t;
          if (((e = t.match(sma)) == null ? void 0 : e.length) % 2 === 1) return `${t}~~`;
        } else {
          let r = t.match(W3h);
          if (r) {
            let s = t.lastIndexOf(r[0].slice(0, 2));
            if (Voe(t, s) || ert(t, s)) return t;
            if (((n = t.match(sma)) == null ? void 0 : n.length) % 2 === 1) return `${t}~`;
          }
        }
        return t;
      }, W6r = t => t !== !1, NNh = t => t === !0, Koe = {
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
      }, LNh = [{
        handler: {
          name: "singleTilde",
          handle: MNh,
          priority: Koe.SINGLE_TILDE
        },
        optionKey: "singleTilde"
      }, {
        handler: {
          name: "comparisonOperators",
          handle: P3h,
          priority: Koe.COMPARISON_OPERATORS
        },
        optionKey: "comparisonOperators"
      }, {
        handler: {
          name: "htmlTags",
          handle: fNh,
          priority: Koe.HTML_TAGS
        },
        optionKey: "htmlTags"
      }, {
        handler: {
          name: "setextHeadings",
          handle: RNh,
          priority: Koe.SETEXT_HEADINGS
        },
        optionKey: "setextHeadings"
      }, {
        handler: {
          name: "links",
          handle: mma,
          priority: Koe.LINKS
        },
        optionKey: "links",
        earlyReturn: t => t.endsWith("](streamdown:incomplete-link)")
      }, {
        handler: {
          name: "boldItalic",
          handle: pNh,
          priority: Koe.BOLD_ITALIC
        },
        optionKey: "boldItalic"
      }, {
        handler: {
          name: "bold",
          handle: iNh,
          priority: Koe.BOLD
        },
        optionKey: "bold"
      }, {
        handler: {
          name: "italicDoubleUnderscore",
          handle: sNh,
          priority: Koe.ITALIC_DOUBLE_UNDERSCORE
        },
        optionKey: "italic"
      }, {
        handler: {
          name: "italicSingleAsterisk",
          handle: aNh,
          priority: Koe.ITALIC_SINGLE_ASTERISK
        },
        optionKey: "italic"
      }, {
        handler: {
          name: "italicSingleUnderscore",
          handle: uNh,
          priority: Koe.ITALIC_SINGLE_UNDERSCORE
        },
        optionKey: "italic"
      }, {
        handler: {
          name: "inlineCode",
          handle: _Nh,
          priority: Koe.INLINE_CODE
        },
        optionKey: "inlineCode"
      }, {
        handler: {
          name: "strikethrough",
          handle: DNh,
          priority: Koe.STRIKETHROUGH
        },
        optionKey: "strikethrough"
      }, {
        handler: {
          name: "katex",
          handle: kNh,
          priority: Koe.KATEX
        },
        optionKey: "katex"
      }, {
        handler: {
          name: "inlineKatex",
          handle: wNh,
          priority: Koe.INLINE_KATEX
        },
        optionKey: "inlineKatex"
      }], ONh = t => {
        var e;
        let n = (e = t?.linkMode) != null ? e : "protocol";
        return LNh.filter(({
          handler: i,
          optionKey: r
        }) => i.name === "links" ? W6r(t?.links) || W6r(t?.images) : i.name === "inlineKatex" ? NNh(t?.inlineKatex) : W6r(t?.[r])).map(({
          handler: i,
          earlyReturn: r
        }) => i.name === "links" ? {
          handler: nma(tma({}, i), {
            handle: s => mma(s, n)
          }),
          earlyReturn: n === "protocol" ? r : void 0
        } : {
          handler: i,
          earlyReturn: r
        });
      }, FNh = (t, e) => {
        var n;
        if (!t || typeof t != "string") return t;
        let i = t.endsWith(" ") && !t.endsWith("  ") ? t.slice(0, -1) : t,
          r = ONh(e),
          s = ((n = e?.handlers) != null ? n : []).map(a => {
            var l;
            return {
              handler: nma(tma({}, a), {
                priority: (l = a.priority) != null ? l : Koe.DEFAULT
              }),
              earlyReturn: void 0
            };
          }),
          o = [...r, ...s].sort((a, l) => {
            var c, u;
            return ((c = a.handler.priority) != null ? c : 0) - ((u = l.handler.priority) != null ? u : 0);
          });
        for (let {
          handler: a,
          earlyReturn: l
        } of o) if (i = a.handle(i), l != null && l(i)) return i;
        return i;
      }, fma = FNh;
    }
  });
function _61() {
  let t = 0,
    e,
    n,
    i = "";
  for (; t < arguments.length;) (e = arguments[t++]) && (n = yma(e)) && (i && (i += " "), i += n);
  return i;
}
function b61(t, ...e) {
  let n,
    i,
    r,
    s = o;
  function o(l) {
    const c = e.reduce((u, d) => d(u), t());
    return n = VNh(c), i = n.cache.get, r = n.cache.set, s = a, a(l);
  }
  function a(l) {
    const c = i(l);
    if (c) return c;
    const u = YNh(l, n);
    return r(l, u), u;
  }
  return function () {
    return s(_61.apply(null, arguments));
  };
}