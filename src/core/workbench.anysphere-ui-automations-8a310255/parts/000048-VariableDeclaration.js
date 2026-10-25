var Vmr,
  w5i = Te({
    "index.js"() {
      O6i(), y5i(), Vmr = {}, i(pPt, "remarkGfm");
    }
  }),
  Zmr = Te({
    "index.js"() {
      w5i();
    }
  }),
  Kmr,
  Xmr,
  Ymr,
  mPt,
  Jmr,
  Qmr,
  fPt,
  hPt,
  gPt,
  efr,
  bPt,
  By,
  tfr,
  nfr,
  e$,
  rfr,
  ifr,
  afr,
  ofr,
  sfr,
  cfr,
  lfr,
  ufr,
  dfr,
  _P,
  yPt,
  pfr,
  mfr,
  ffr,
  hfr,
  gfr,
  wPt,
  WS,
  bfr,
  _Pt,
  yfr,
  wfr,
  _fr,
  the,
  vfr,
  vPt,
  kfr,
  vRe,
  kPt,
  xfr,
  nhe,
  Cfr,
  Sfr,
  xPt,
  Efr,
  Afr,
  Tfr,
  kRe,
  CPt,
  $fr,
  Ifr,
  Nfr,
  Rfr,
  Mfr,
  Pfr,
  SPt,
  jfr,
  Lfr,
  Dfr,
  Ffr,
  Ofr,
  zfr,
  Bfr,
  qfr,
  Ufr,
  Gfr,
  Wfr,
  EPt,
  Hfr,
  Vfr,
  Zfr,
  Kfr,
  Xfr,
  Yfr,
  APt,
  Jfr,
  TPt,
  Qfr,
  ehr,
  thr,
  nhr,
  rhr,
  ihr,
  ahr,
  ohr,
  xRe,
  shr,
  qy,
  chr,
  lhr,
  uhr,
  $Pt,
  dhr = Te({
    "index.js"() {
      Kmr = Object.defineProperty, Xmr = Object.defineProperties, Ymr = Object.getOwnPropertyDescriptors, mPt = Object.getOwnPropertySymbols, Jmr = Object.prototype.hasOwnProperty, Qmr = Object.prototype.propertyIsEnumerable, fPt = i((r, e, a) => e in r ? Kmr(r, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: a
      }) : r[e] = a, "P"), hPt = i((r, e) => {
        for (var a in e || (e = {})) Jmr.call(e, a) && fPt(r, a, e[a]);
        if (mPt) for (var a of mPt(e)) Qmr.call(e, a) && fPt(r, a, e[a]);
        return r;
      }, "I"), gPt = i((r, e) => Xmr(r, Ymr(e)), "b"), efr = i(r => {
        let e = new Uint8Array(r.length + 1),
          a = !1,
          s = !1,
          l = 0;
        for (; l < r.length;) {
          if (r[l] === "\\" && l + 1 < r.length && r[l + 1] === "`") {
            let u = a || s ? 1 : 0;
            e[l + 1] = u, e[l + 2] = u, l += 2;
            continue;
          }
          if (r.substring(l, l + 3) === "```") {
            s = !s;
            let u = a || s ? 1 : 0,
              p = Math.min(l + 3, r.length);
            for (let m = l + 1; m <= p; m += 1) e[m] = u;
            l = p;
            continue;
          }
          !s && r[l] === "`" && (a = !a), e[l + 1] = a || s ? 1 : 0, l += 1;
        }
        return e;
      }, "kn"), bPt = null, By = i((r, e) => {
        let a = bPt;
        return (a === null || a.text !== r) && (a = {
          text: r,
          lookup: efr(r)
        }, bPt = a), a.lookup[Math.min(e, r.length)] === 1;
      }, "c"), tfr = i((r, e) => {
        let a = r.substring(e, e + 3) === "```",
          s = e > 0 && r.substring(e - 1, e + 2) === "```",
          l = e > 1 && r.substring(e - 2, e + 1) === "```";
        return a || s || l;
      }, "In"), nfr = i(r => {
        let e = 0;
        for (let a = 0; a < r.length; a += 1) {
          if (r[a] === "\\" && a + 1 < r.length && r[a + 1] === "`") {
            a += 1;
            continue;
          }
          r[a] === "`" && !tfr(r, a) && (e += 1);
        }
        return e;
      }, "E"), e$ = i((r, e) => {
        let a = !1,
          s = !1,
          l = -1;
        for (let u = 0; u < r.length; u += 1) {
          if (r[u] === "\\" && u + 1 < r.length && r[u + 1] === "`") {
            u += 1;
            continue;
          }
          if (r.substring(u, u + 3) === "```") {
            s = !s, u += 2;
            continue;
          }
          if (!s && r[u] === "`") if (a) {
            if (l < e && e < u) return !0;
            a = !1, l = -1;
          } else a = !0, l = u;
        }
        return !1;
      }, "d"), rfr = /^(\s*(?:[-*+]|\d+[.)]) +)>(=?\s*[$]?\d)/gm, ifr = i(r => !r || typeof r != "string" || !r.includes(">") ? r : r.replace(rfr, (e, a, s, l) => By(r, l) ? e : `${a}\\>${s}`), "y"), afr = /(\*\*)([^*]*\*?)$/, ofr = /(__)([^_]*?)$/, sfr = /(\*\*\*)([^*]*?)$/, cfr = /(\*)([^*]*?)$/, lfr = /(_)([^_]*?)$/, ufr = /(`)([^`]*?)$/, dfr = /(~~)([^~]*?)$/, _P = /^[\s_~*`]*$/, yPt = /^[\s]*[-*+][\s]+$/, pfr = /[\p{L}\p{N}_]/u, mfr = /^```[^`\n]*```?$/, ffr = /^\*{4,}$/, hfr = /(__)([^_]+)_$/, gfr = /(~~)([^~]+)~$/, wPt = /~~/g, WS = i(r => {
        if (!r) return !1;
        let e = r.charCodeAt(0);
        return e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122 || e === 95 ? !0 : pfr.test(r);
      }, "f"), bfr = i((r, e) => {
        let a = 1;
        for (let s = e - 1; s >= 0; s -= 1) if (r[s] === "]") a += 1;else if (r[s] === "[" && (a -= 1, a === 0)) return s;
        return -1;
      }, "Y"), _Pt = i((r, e) => {
        let a = 1;
        for (let s = e + 1; s < r.length; s += 1) if (r[s] === "[") a += 1;else if (r[s] === "]" && (a -= 1, a === 0)) return s;
        return -1;
      }, "T"), yfr = i(r => r === "inlineLatex" || r === "blockLatex", "An"), wfr = i((r, e) => e === "[" && r === "none" ? "blockLatex" : e === "]" && r === "blockLatex" ? "none" : e === "(" && r === "none" ? "inlineLatex" : e === ")" && r === "inlineLatex" ? "none" : null, "Tn"), _fr = i((r, e) => e ? r === "blockDollar" ? "none" : "blockDollar" : r === "blockDollar" ? r : r === "inlineDollar" ? "none" : "inlineDollar", "Ln"), the = i((r, e) => {
        let a = "none";
        for (let s = 0; s < r.length && s < e; s += 1) {
          if (r[s] === "\\" && r[s + 1] === "$") {
            s += 1;
            continue;
          }
          if (r[s] === "\\") {
            let l = wfr(a, r[s + 1]);
            if (l !== null) {
              a = l, s += 1;
              continue;
            }
          }
          if (r[s] === "$" && !yfr(a)) {
            let l = r[s + 1] === "$";
            a = _fr(a, l), l && (s += 1);
          }
        }
        return a !== "none";
      }, "h"), vfr = i((r, e) => {
        for (let a = e; a < r.length; a += 1) {
          if (r[a] === ")") return !0;
          if (r[a] === `
`) return !1;
        }
        return !1;
      }, "Bn"), vPt = i((r, e) => {
        for (let a = e - 1; a >= 0; a -= 1) {
          if (r[a] === ")") return !1;
          if (r[a] === "(") return a > 0 && r[a - 1] === "]" ? vfr(r, e) : !1;
          if (r[a] === `
`) return !1;
        }
        return !1;
      }, "m"), kfr = i((r, e) => {
        for (let a = e - 1; a >= 0; a -= 1) {
          if (r[a] === ">") return !1;
          if (r[a] === "<") {
            let s = a + 1 < r.length ? r[a + 1] : "";
            return s >= "a" && s <= "z" || s >= "A" && s <= "Z" || s === "/";
          }
          if (r[a] === `
`) return !1;
        }
        return !1;
      }, "j"), vRe = i((r, e, a) => {
        let s = 0;
        for (let b = e - 1; b >= 0; b -= 1) if (r[b] === `
`) {
          s = b + 1;
          break;
        }
        let l = r.length;
        for (let b = e; b < r.length; b += 1) if (r[b] === `
`) {
          l = b;
          break;
        }
        let u = r.substring(s, l),
          p = 0,
          m = !1;
        for (let b of u) if (b === a) p += 1;else if (b !== " " && b !== "	") {
          m = !0;
          break;
        }
        return p >= 3 && !m;
      }, "p"), kPt = i(r => r.includes("$") || r.includes("\\(") || r.includes("\\["), "Z"), xfr = i((r, e, a, s) => a === "\\" || kPt(r) && the(r, e) ? !0 : a !== "*" && s === "*" ? (e < r.length - 2 ? r[e + 2] : "") !== "*" : a === "*" || (!a || a === " " || a === "	" || a === `
`) && (!s || s === " " || s === "	" || s === `
`), "Sn"), nhe = i(r => r === " " || r === "	" || r === `
`, "k"), Cfr = i((r, e) => !!(r && e && WS(r) && WS(e)), "On"), Sfr = i((r, e, a, s) => {
        let l = Cfr(r, e),
          u = !!e && !nhe(e),
          p = !!r && !nhe(r);
        return l && a % 2 === 0 && !s ? {
          count: !1
        } : p && a % 2 === 1 || u ? {
          count: !0,
          inWordAsteriskChain: l
        } : {
          count: !1
        };
      }, "_n"), xPt = i(r => {
        let e = 0,
          a = !1,
          s = !1,
          l = r.length;
        for (let u = 0; u < l; u += 1) {
          if (r[u] === "`" && u + 2 < l && r[u + 1] === "`" && r[u + 2] === "`") {
            a = !a, u += 2;
            continue;
          }
          if (a) continue;
          if (r[u] !== "*") {
            WS(r[u]) || (s = !1);
            continue;
          }
          let p = u > 0 ? r[u - 1] : "",
            m = u < l - 1 ? r[u + 1] : "";
          if (xfr(r, u, p, m)) continue;
          let b = Sfr(p, m, e, s);
          b.count && (e += 1, s = b.inWordAsteriskChain);
        }
        return e;
      }, "v"), Efr = i((r, e, a, s) => !!(a === "\\" || kPt(r) && the(r, e) || vPt(r, e) || kfr(r, e) || a === "_" || s === "_" || a && s && WS(a) && WS(s)), "Mn"), Afr = i(r => {
        let e = 0,
          a = !1,
          s = r.length;
        for (let l = 0; l < s; l += 1) {
          if (r[l] === "`" && l + 2 < s && r[l + 1] === "`" && r[l + 2] === "`") {
            a = !a, l += 2;
            continue;
          }
          if (a || r[l] !== "_") continue;
          let u = l > 0 ? r[l - 1] : "",
            p = l < s - 1 ? r[l + 1] : "";
          Efr(r, l, u, p) || (e += 1);
        }
        return e;
      }, "Pn"), Tfr = i(r => {
        let e = 0,
          a = 0,
          s = !1;
        for (let l = 0; l < r.length; l += 1) {
          if (r[l] === "`" && l + 2 < r.length && r[l + 1] === "`" && r[l + 2] === "`") {
            a >= 3 && (e += Math.floor(a / 3)), a = 0, s = !s, l += 2;
            continue;
          }
          s || (r[l] === "*" ? a += 1 : (a >= 3 && (e += Math.floor(a / 3)), a = 0));
        }
        return a >= 3 && (e += Math.floor(a / 3)), e;
      }, "$n"), kRe = i(r => {
        let e = 0,
          a = !1;
        for (let s = 0; s < r.length; s += 1) {
          if (r[s] === "`" && s + 2 < r.length && r[s + 1] === "`" && r[s + 2] === "`") {
            a = !a, s += 2;
            continue;
          }
          a || r[s] === "*" && s + 1 < r.length && r[s + 1] === "*" && (e += 1, s += 1);
        }
        return e;
      }, "L"), CPt = i(r => {
        let e = 0,
          a = !1;
        for (let s = 0; s < r.length; s += 1) {
          if (r[s] === "`" && s + 2 < r.length && r[s + 1] === "`" && r[s + 2] === "`") {
            a = !a, s += 2;
            continue;
          }
          a || r[s] === "_" && s + 1 < r.length && r[s + 1] === "_" && (e += 1, s += 1);
        }
        return e;
      }, "Q"), $fr = i((r, e, a) => {
        if (!e || _P.test(e)) return !0;
        let s = r.substring(0, a).lastIndexOf(`
`),
          l = s === -1 ? 0 : s + 1,
          u = r.substring(l, a);
        return yPt.test(u) && e.includes(`
`) ? !0 : vRe(r, a, "*");
      }, "En"), Ifr = i(r => {
        let e = r.match(afr);
        if (!e) return r;
        let a = e[2],
          s = r.lastIndexOf(e[1]);
        return By(r, s) || e$(r, s) || $fr(r, a, s) ? r : kRe(r) % 2 === 1 ? a.endsWith("*") ? `${r}*` : `${r}**` : r;
      }, "q"), Nfr = i((r, e, a) => {
        if (!e || _P.test(e)) return !0;
        let s = r.substring(0, a).lastIndexOf(`
`),
          l = s === -1 ? 0 : s + 1,
          u = r.substring(l, a);
        return yPt.test(u) && e.includes(`
`) ? !0 : vRe(r, a, "_");
      }, "yn"), Rfr = i(r => {
        let e = r.match(ofr);
        if (!e) {
          let l = r.match(hfr);
          if (l) {
            let u = r.lastIndexOf(l[1]);
            if (!(By(r, u) || e$(r, u)) && CPt(r) % 2 === 1) return `${r}_`;
          }
          return r;
        }
        let a = e[2],
          s = r.lastIndexOf(e[1]);
        return By(r, s) || e$(r, s) || Nfr(r, a, s) ? r : CPt(r) % 2 === 1 ? `${r}__` : r;
      }, "J"), Mfr = i(r => {
        let e = !1;
        for (let a = 0; a < r.length; a += 1) {
          if (r[a] === "`" && a + 2 < r.length && r[a + 1] === "`" && r[a + 2] === "`") {
            e = !e, a += 2;
            continue;
          }
          if (!e && r[a] === "*" && r[a - 1] !== "*" && r[a + 1] !== "*" && r[a - 1] !== "\\" && !the(r, a)) {
            let s = a > 0 ? r[a - 1] : "",
              l = a < r.length - 1 ? r[a + 1] : "",
              u = !s || nhe(s),
              p = !l || nhe(l);
            if (u && p || s && l && WS(s) && WS(l) || p) continue;
            return a;
          }
        }
        return -1;
      }, "Nn"), Pfr = i(r => {
        if (!r.match(cfr)) return r;
        let e = Mfr(r);
        if (e === -1 || By(r, e) || e$(r, e)) return r;
        let a = r.substring(e + 1);
        return !a || _P.test(a) ? r : xPt(r) % 2 === 1 ? `${r}*` : r;
      }, "V"), SPt = i(r => {
        let e = !1;
        for (let a = 0; a < r.length; a += 1) {
          if (r[a] === "`" && a + 2 < r.length && r[a + 1] === "`" && r[a + 2] === "`") {
            e = !e, a += 2;
            continue;
          }
          if (!e && r[a] === "_" && r[a - 1] !== "_" && r[a + 1] !== "_" && r[a - 1] !== "\\" && !the(r, a) && !vPt(r, a)) {
            let s = a > 0 ? r[a - 1] : "",
              l = a < r.length - 1 ? r[a + 1] : "";
            if (s && l && WS(s) && WS(l)) continue;
            return a;
          }
        }
        return -1;
      }, "x"), jfr = i(r => {
        let e = r.length;
        for (; e > 0 && r[e - 1] === `
`;) e -= 1;
        if (e < r.length) {
          let a = r.slice(0, e),
            s = r.slice(e);
          return `${a}_${s}`;
        }
        return `${r}_`;
      }, "Rn"), Lfr = i(r => {
        if (!r.endsWith("**")) return null;
        let e = r.slice(0, -2);
        if (kRe(e) % 2 !== 1) return null;
        let a = e.indexOf("**"),
          s = SPt(e);
        return a !== -1 && s !== -1 && a < s ? `${e}_**` : null;
      }, "Un"), Dfr = i(r => {
        if (!r.match(lfr)) return r;
        let e = SPt(r);
        if (e === -1) return r;
        let a = r.substring(e + 1);
        if (!a || _P.test(a) || By(r, e) || e$(r, e)) return r;
        if (Afr(r) % 2 === 1) {
          let s = Lfr(r);
          return s !== null ? s : jfr(r);
        }
        return r;
      }, "nn"), Ffr = i(r => {
        let e = kRe(r),
          a = xPt(r);
        return e % 2 === 0 && a % 2 === 0;
      }, "Wn"), Ofr = i((r, e, a) => !e || _P.test(e) || By(r, a) || e$(r, a) ? !0 : vRe(r, a, "*"), "Dn"), zfr = i(r => {
        if (ffr.test(r)) return r;
        let e = r.match(sfr);
        if (!e) return r;
        let a = e[2],
          s = r.lastIndexOf(e[1]);
        return Ofr(r, a, s) ? r : Tfr(r) % 2 === 1 ? Ffr(r) ? r : `${r}***` : r;
      }, "en"), Bfr = /<[a-zA-Z/][^>]*$/, qfr = i(r => {
        let e = r.match(Bfr);
        return !e || e.index === void 0 || By(r, e.index) ? r : r.substring(0, e.index).trimEnd();
      }, "rn"), Ufr = i(r => !r.match(mfr) || r.includes(`
`) ? null : r.endsWith("``") && !r.endsWith("```") ? `${r}\`` : r, "Hn"), Gfr = i(r => (r.match(/```/g) || []).length % 2 === 1, "wn"), Wfr = i(r => {
        let e = Ufr(r);
        if (e !== null) return e;
        let a = r.match(ufr);
        if (a && !Gfr(r)) {
          let s = a[2];
          if (!s || _P.test(s)) return r;
          if (nfr(r) % 2 === 1) return `${r}\``;
        }
        return r;
      }, "on"), EPt = i((r, e) => e >= 2 && r.substring(e - 2, e + 1) === "```" || e >= 1 && r.substring(e - 1, e + 2) === "```" || e <= r.length - 3 && r.substring(e, e + 3) === "```", "sn"), Hfr = i(r => {
        let e = 0,
          a = !1;
        for (let s = 0; s < r.length - 1; s += 1) r[s] === "`" && !EPt(r, s) && (a = !a), !a && r[s] === "$" && r[s + 1] === "$" && (e += 1, s += 1);
        return e;
      }, "Gn"), Vfr = i(r => {
        let e = 0,
          a = !1;
        for (let s = 0; s < r.length; s += 1) {
          if (r[s] === "\\") {
            s += 1;
            continue;
          }
          if (r[s] === "`" && !EPt(r, s)) {
            a = !a;
            continue;
          }
          !a && r[s] === "$" && (s + 1 < r.length && r[s + 1] === "$" ? s += 1 : e += 1);
        }
        return e;
      }, "Fn"), Zfr = i(r => {
        if (r.endsWith("$") && !r.endsWith("$$")) return `${r}$`;
        let e = r.indexOf("$$");
        return e !== -1 && r.indexOf(`
`, e) !== -1 && !r.endsWith(`
`) ? `${r}
$$` : `${r}$$`;
      }, "Xn"), Kfr = i(r => Hfr(r) % 2 === 0 ? r : Zfr(r), "tn"), Xfr = i(r => Vfr(r) % 2 === 1 ? `${r}$` : r, "ln"), Yfr = i((r, e, a) => {
        if (r.substring(e + 2).includes(")")) return null;
        let s = bfr(r, e);
        if (s === -1 || By(r, s)) return null;
        let l = s > 0 && r[s - 1] === "!",
          u = l ? s - 1 : s,
          p = r.substring(0, u);
        if (l) return p;
        let m = r.substring(s + 1, e);
        return a === "text-only" ? `${p}${m}` : `${p}[${m}](streamdown:incomplete-link)`;
      }, "zn"), APt = i((r, e) => {
        for (let a = 0; a < e; a++) if (r[a] === "[" && !By(r, a)) {
          if (a > 0 && r[a - 1] === "!") continue;
          let s = _Pt(r, a);
          if (s === -1) return a;
          if (s + 1 < r.length && r[s + 1] === "(") {
            let l = r.indexOf(")", s + 2);
            l !== -1 && (a = l);
          }
        }
        return e;
      }, "an"), Jfr = i((r, e, a) => {
        let s = e > 0 && r[e - 1] === "!",
          l = s ? e - 1 : e;
        if (!r.substring(e + 1).includes("]")) {
          let u = r.substring(0, l);
          if (s) return u;
          if (a === "text-only") {
            let p = APt(r, e);
            return r.substring(0, p) + r.substring(p + 1);
          }
          return `${r}](streamdown:incomplete-link)`;
        }
        if (_Pt(r, e) === -1) {
          let u = r.substring(0, l);
          if (s) return u;
          if (a === "text-only") {
            let p = APt(r, e);
            return r.substring(0, p) + r.substring(p + 1);
          }
          return `${r}](streamdown:incomplete-link)`;
        }
        return null;
      }, "Yn"), TPt = i((r, e = "protocol") => {
        let a = r.lastIndexOf("](");
        if (a !== -1 && !By(r, a)) {
          let s = Yfr(r, a, e);
          if (s !== null) return s;
        }
        for (let s = r.length - 1; s >= 0; s -= 1) if (r[s] === "[" && !By(r, s)) {
          let l = Jfr(r, s, e);
          if (l !== null) return l;
        }
        return r;
      }, "B"), Qfr = /^-{1,2}$/, ehr = /^[\s]*-{1,2}[\s]+$/, thr = /^={1,2}$/, nhr = /^[\s]*={1,2}[\s]+$/, rhr = i(r => {
        if (!r || typeof r != "string") return r;
        let e = r.lastIndexOf(`
`);
        if (e === -1) return r;
        let a = r.substring(e + 1),
          s = r.substring(0, e),
          l = a.trim();
        if (Qfr.test(l) && !a.match(ehr)) {
          let u = s.split(`
`).at(-1);
          if (u && u.trim().length > 0) return `${r}\u200B`;
        }
        if (thr.test(l) && !a.match(nhr)) {
          let u = s.split(`
`).at(-1);
          if (u && u.trim().length > 0) return `${r}\u200B`;
        }
        return r;
      }, "cn"), ihr = /([\p{L}\p{N}_])~(?!~)(?=[\p{L}\p{N}_])/gu, ahr = i(r => !r || typeof r != "string" || !r.includes("~") ? r : r.replace(ihr, (e, a, s) => {
        let l = s + a.length;
        return By(r, l) ? e : `${a}\\~`;
      }), "un"), ohr = i(r => {
        var e, a;
        let s = r.match(dfr);
        if (s) {
          let l = s[2];
          if (!l || _P.test(l)) return r;
          let u = r.lastIndexOf(s[1]);
          if (By(r, u) || e$(r, u)) return r;
          if (((e = r.match(wPt)) == null ? void 0 : e.length) % 2 === 1) return `${r}~~`;
        } else {
          let l = r.match(gfr);
          if (l) {
            let u = r.lastIndexOf(l[0].slice(0, 2));
            if (By(r, u) || e$(r, u)) return r;
            if (((a = r.match(wPt)) == null ? void 0 : a.length) % 2 === 1) return `${r}~`;
          }
        }
        return r;
      }, "fn"), xRe = i(r => r !== !1, "S"), shr = i(r => r === !0, "Jn"), qy = {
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
      }, chr = [{
        handler: {
          name: "singleTilde",
          handle: ahr,
          priority: qy.SINGLE_TILDE
        },
        optionKey: "singleTilde"
      }, {
        handler: {
          name: "comparisonOperators",
          handle: ifr,
          priority: qy.COMPARISON_OPERATORS
        },
        optionKey: "comparisonOperators"
      }, {
        handler: {
          name: "htmlTags",
          handle: qfr,
          priority: qy.HTML_TAGS
        },
        optionKey: "htmlTags"
      }, {
        handler: {
          name: "setextHeadings",
          handle: rhr,
          priority: qy.SETEXT_HEADINGS
        },
        optionKey: "setextHeadings"
      }, {
        handler: {
          name: "links",
          handle: TPt,
          priority: qy.LINKS
        },
        optionKey: "links",
        earlyReturn: i(r => r.endsWith("](streamdown:incomplete-link)"), "earlyReturn")
      }, {
        handler: {
          name: "boldItalic",
          handle: zfr,
          priority: qy.BOLD_ITALIC
        },
        optionKey: "boldItalic"
      }, {
        handler: {
          name: "bold",
          handle: Ifr,
          priority: qy.BOLD
        },
        optionKey: "bold"
      }, {
        handler: {
          name: "italicDoubleUnderscore",
          handle: Rfr,
          priority: qy.ITALIC_DOUBLE_UNDERSCORE
        },
        optionKey: "italic"
      }, {
        handler: {
          name: "italicSingleAsterisk",
          handle: Pfr,
          priority: qy.ITALIC_SINGLE_ASTERISK
        },
        optionKey: "italic"
      }, {
        handler: {
          name: "italicSingleUnderscore",
          handle: Dfr,
          priority: qy.ITALIC_SINGLE_UNDERSCORE
        },
        optionKey: "italic"
      }, {
        handler: {
          name: "inlineCode",
          handle: Wfr,
          priority: qy.INLINE_CODE
        },
        optionKey: "inlineCode"
      }, {
        handler: {
          name: "strikethrough",
          handle: ohr,
          priority: qy.STRIKETHROUGH
        },
        optionKey: "strikethrough"
      }, {
        handler: {
          name: "katex",
          handle: Kfr,
          priority: qy.KATEX
        },
        optionKey: "katex"
      }, {
        handler: {
          name: "inlineKatex",
          handle: Xfr,
          priority: qy.INLINE_KATEX
        },
        optionKey: "inlineKatex"
      }], lhr = i(r => {
        var e;
        let a = (e = r?.linkMode) != null ? e : "protocol";
        return chr.filter(({
          handler: s,
          optionKey: l
        }) => s.name === "links" ? xRe(r?.links) || xRe(r?.images) : s.name === "inlineKatex" ? shr(r?.inlineKatex) : xRe(r?.[l])).map(({
          handler: s,
          earlyReturn: l
        }) => s.name === "links" ? {
          handler: gPt(hPt({}, s), {
            handle: i(u => TPt(u, a), "handle")
          }),
          earlyReturn: a === "protocol" ? l : void 0
        } : {
          handler: s,
          earlyReturn: l
        });
      }, "xn"), uhr = i((r, e) => {
        var a;
        if (!r || typeof r != "string") return r;
        let s = r.endsWith(" ") && !r.endsWith("  ") ? r.slice(0, -1) : r,
          l = lhr(e),
          u = ((a = e?.handlers) != null ? a : []).map(m => {
            var b;
            return {
              handler: gPt(hPt({}, m), {
                priority: (b = m.priority) != null ? b : qy.DEFAULT
              }),
              earlyReturn: void 0
            };
          }),
          p = [...l, ...u].sort((m, b) => {
            var g, _;
            return ((g = m.handler.priority) != null ? g : 0) - ((_ = b.handler.priority) != null ? _ : 0);
          });
        for (let {
          handler: m,
          earlyReturn: b
        } of p) if (s = m.handle(s), b != null && b(s)) return s;
        return s;
      }, "ne"), $Pt = uhr;
    }
  });
function phr() {
  let r = 0,
    e,
    a,
    s = "";
  for (; r < arguments.length;) (e = arguments[r++]) && (a = PPt(e)) && (s && (s += " "), s += a);
  return s;
}
function mhr(r, ...e) {
  let a,
    s,
    l,
    u = p;
  function p(b) {
    const g = e.reduce((_, k) => k(_), r());
    return a = khr(g), s = a.cache.get, l = a.cache.set, u = m, m(b);
  }
  i(p, "initTailwindMerge");
  function m(b) {
    const g = s(b);
    if (g) return g;
    const _ = Chr(b, a);
    return l(b, _), _;
  }
  return i(m, "tailwindMerge"), i(function () {
    return u(phr.apply(null, arguments));
  }, "callTailwindMerge");
}