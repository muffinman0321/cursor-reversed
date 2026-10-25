FA,
  mn,
  $a,
  bd,
  Rm,
  VA,
  Am,
  BA,
  UA,
  jA,
  qg,
  HA,
  wd,
  zA,
  GA,
  Lq = N({
    "engine.js"() {
      FA = "line" in new Error(), mn = -1, $a = -1, bd = a((e, t, r) => {
        let o = 2166136261;
        for (let n = t; n < r; n++) o = Math.imul(o ^ e.charCodeAt(n), 16777619);
        return o;
      }, "fnv"), Rm = a((e, t, r) => {
        const o = r - t;
        let n = Math.imul(o, 2654435761) ^ e.charCodeAt(t);
        if (o > 3) {
          const i = o >> 2,
            c = o >> 1;
          n = Math.imul(n ^ e.charCodeAt(t + 1) << 8 ^ e.charCodeAt(t + 2) << 16 ^ e.charCodeAt(t + i), 2246822507), n = Math.imul(n ^ e.charCodeAt(t + c) << 8 ^ e.charCodeAt(t + c + i) << 16 ^ e.charCodeAt(r - 3), 3266489909), n ^= e.charCodeAt(r - 2) << 8 ^ e.charCodeAt(r - 1) << 16;
          for (let s = t + 3, m = r - 4; s < t + 8 && s < m; s++, m--) n = Math.imul(n ^ e.charCodeAt(s) ^ e.charCodeAt(m) << 8, 16777619);
        }
        return n ^ n >>> 15 | 0;
      }, "spanHash"), VA = a((e, t, r = {}) => {
        const {
            GROUP_COUNT: o,
            edgeStart: n,
            labelStart: i,
            labelText: c,
            edgeTarget: s,
            nodeGroup: m,
            nodeVlist: l,
            vlistPat: u,
            vlistOps: d,
            vlistRef: p,
            vlistGroup: h,
            litAnchor: f,
            litGroup: g,
            litPool: x,
            poolOffsets: v,
            poolText: w,
            adjGid: y,
            adjStart: b,
            adjTgt: C,
            patGid: I,
            patTgt: E,
            postfixLookupGroups: S,
            customValidatorNames: T,
            orderSensitiveModifiers: k
          } = e,
          A = new Int32Array(o).fill(-1);
        for (let q = 0; q < y.length; q++) A[y[q]] = q;
        let M = 0;
        for (let q = 0; q + 1 < b.length; q++) {
          const de = b[q + 1] - b[q];
          de > M && (M = de);
        }
        let R = 32;
        for (; R < 2 * (1 + M + I.length);) R <<= 1;
        const _ = new Int32Array(p.length + 1);
        for (let q = 0; q < p.length; q++) _[q + 1] = _[q] + u[p[q] + 1] - u[p[q]];
        const B = new Uint8Array(o);
        for (let q = 0; q < S.length; q++) B[S[q]] = 1;
        const G = n.length - 1,
          j = new Uint8Array(G);
        let L = 0,
          K = !0;
        for (let q = 0; q < f.length; q++) {
          j[f[q]] = 1;
          const de = v[x[q] * 2 + 1];
          de > L && (L = de);
          const ye = w.charCodeAt(v[x[q] * 2]);
          (ye === 91 || ye === 40) && (K = !1);
        }
        let V = 1;
        for (; V < f.length * 2;) V <<= 1;
        const W = new Int32Array(V).fill(-1);
        for (let q = 0; q < f.length; q++) {
          const de = v[x[q] * 2];
          let ye = (bd(w, de, de + v[x[q] * 2 + 1]) ^ Math.imul(f[q], 2654435761) | 0) & V - 1;
          for (; W[ye] !== -1;) ye = ye + 1 & V - 1;
          W[ye] = q;
        }
        const ee = a((q, de, ye, Ke) => {
            let ut = (bd(de, ye, Ke) ^ Math.imul(q, 2654435761) | 0) & V - 1;
            const rt = Ke - ye;
            for (;;) {
              const Et = W[ut];
              if (Et === -1) return -1;
              if (f[Et] === q && v[x[Et] * 2 + 1] === rt) {
                const Zt = v[x[Et] * 2];
                let St = !0;
                for (let He = 0; He < rt; He++) if (w.charCodeAt(Zt + He) !== de.charCodeAt(ye + He)) {
                  St = !1;
                  break;
                }
                if (St) return g[Et];
              }
              ut = ut + 1 & V - 1;
            }
          }, "litProbe"),
          Z = r.cacheSize ?? 8192,
          z = r.prefix ?? e.prefix ?? "",
          ne = z === "" ? "" : z + ":",
          pe = ne.length,
          me = (T ?? []).map(q => {
            const de = t && t[q];
            if (!de) throw new Error("cn: missing validator " + q);
            return de;
          }),
          X = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
          Le = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
          we = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
          Pe = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
        let Q = 0,
          he = -1,
          Te = -1,
          Ce = -1,
          ge = -1;
        const le = a(q => q >= 97 && q <= 122 || q >= 65 && q <= 90 || q >= 48 && q <= 57 || q === 95, "isWordCode"),
          re = a(q => /\s/.test(String.fromCharCode(q)), "isUniWS"),
          oe = a((q, de, ye) => {
            if (Q = 0, he = -1, ye - de < 3) return;
            const Ke = q.charCodeAt(de),
              ut = q.charCodeAt(ye - 1);
            if (Ke === 91 && ut === 93) Q = 1;else if (Ke === 40 && ut === 41) Q = 2;else return;
            Ce = de + 1, ge = ye - 1;
            let rt = de + 1;
            if (le(q.charCodeAt(rt))) {
              for (rt++; rt < ye - 1;) {
                const Et = q.charCodeAt(rt);
                if (!le(Et) && Et !== 45) break;
                rt++;
              }
              rt < ye - 2 && q.charCodeAt(rt) === 58 && (he = de + 1, Te = rt, Ce = rt + 1);
            }
          }, "analyzeArb"),
          be = a((q, de, ye, Ke) => {
            if (ye - de !== Ke.length) return !1;
            for (let ut = 0; ut < Ke.length; ut++) if (q.charCodeAt(de + ut) !== Ke.charCodeAt(ut)) return !1;
            return !0;
          }, "spanEq"),
          Re = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
          Se = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
          ue = a(q => !!q && !Number.isNaN(Number(q)), "isNumStr"),
          Y = a((q, de, ye) => {
            if (ye - de < 11 || !be(q, de, de + 10, "@container")) return !1;
            if (q.charCodeAt(de + 10) === 47) return ye - de >= 12;
            const Ke = q.charCodeAt(de + 11);
            return Ke === 115 && ye - de >= 17 && be(q, de + 10, de + 16, "-size/") || Ke === 110 && ye - de >= 19 && be(q, de + 10, de + 18, "-normal/");
          }, "spanIsNamedContainerQuery"),
          ce = [1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2],
          J = "length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight".split("|").map(q => q.split(" ")),
          $ = [2, 3, 1, 0, 0, 0, 4, 5, 0, 0, 0, 0, 0, 1, 1],
          fe = a((q, de, ye, Ke) => {
            if (q >= 10) {
              if (q >= 25) return me[q - 25](de.slice(ye, Ke));
              const ut = q - 10;
              if (Q !== ce[ut]) return !1;
              if (he >= 0) {
                for (const rt of J[ut]) if (be(de, he, Te, rt)) return !0;
                return !1;
              }
              switch ($[ut]) {
                case 0:
                  return !1;
                case 1:
                  return !0;
                case 2:
                  {
                    const rt = de.slice(Ce, ge);
                    return X.test(rt) && !Le.test(rt);
                  }
                case 3:
                  return ue(de.slice(Ce, ge));
                case 4:
                  return Pe.test(de.slice(Ce, ge));
                default:
                  return we.test(de.slice(Ce, ge));
              }
            }
            switch (q) {
              case 0:
                return !0;
              case 1:
                return Q === 0;
              case 2:
                return Q === 1;
              case 3:
                return Q === 2;
              case 4:
                return Re.test(de.slice(ye, Ke));
              case 5:
                return ue(de.slice(ye, Ke));
              case 6:
                {
                  const ut = de.slice(ye, Ke);
                  return !!ut && Number.isInteger(Number(ut));
                }
              case 7:
                return Ke > ye && de.charCodeAt(Ke - 1) === 37 && ue(de.slice(ye, Ke - 1));
              case 8:
                return Se.test(de.slice(ye, Ke));
              default:
                return Y(de, ye, Ke);
            }
          }, "runValidator"),
          P = new Set(typeof k == "string" ? k.split(" ") : k),
          O = a((q, de, ye, Ke, ut, rt) => {
            const Et = bd(de, ye, Ke) ^ (ut ? 2654435769 : 0) | 0;
            let Zt = q.get(Et);
            if (Zt !== void 0) e: for (let Xe = 0; Xe < Zt.length; Xe++) {
              const kt = Zt[Xe];
              if (!(kt.imp !== ut || kt.k.length !== Ke - ye)) {
                for (let Kt = 0; Kt < kt.k.length; Kt++) if (kt.k.charCodeAt(Kt) !== de.charCodeAt(ye + Kt)) continue e;
                return kt.id;
              }
            } else q.set(Et, Zt = []);
            const St = de.slice(ye, Ke),
              He = rt(St);
            return Zt.push({
              k: St,
              imp: ut,
              id: He
            }), He;
          }, "internSpan");
        let H = new Map(),
          te = new Map(),
          F = 2;
        const ae = 4096,
          ke = a((q, de) => {
            const ye = [];
            let Ke = 0,
              ut = 0,
              rt = 0;
            for (let He = 0; He < q.length; He++) {
              const Xe = q.charCodeAt(He);
              Ke === 0 && ut === 0 && Xe === 58 ? (ye.push(q.slice(rt, He)), rt = He + 1) : Xe === 91 ? Ke++ : Xe === 93 ? Ke-- : Xe === 40 ? ut++ : Xe === 41 && ut--;
            }
            ye.push(q.slice(rt));
            let Et = ye[0];
            if (ye.length > 1) {
              const He = [];
              let Xe = [];
              for (const kt of ye) kt.charCodeAt(0) === 91 || P.has(kt) ? (Xe.length && (He.push(...Xe.sort()), Xe = []), He.push(kt)) : Xe.push(kt);
              Xe.length && He.push(...Xe.sort()), Et = He.join(":");
            }
            const Zt = de ? Et + " !" : Et;
            let St = te.get(Zt);
            return St === void 0 && te.set(Zt, St = F++), St;
          }, "canonicalizeContext");
        let Ge = new Map(),
          Ue = o;
        const Ne = o + 4096,
          wt = a(() => Ue++, "newDynId"),
          Je = 2097152,
          $e = 8192,
          De = new Int32Array($e),
          ze = new Array($e).fill(null),
          U = new Int32Array($e),
          se = new Int32Array($e),
          ie = new Uint8Array($e);
        let xe = 0;
        const Ie = a((q, de, ye, Ke, ut, rt, Et, Zt) => {
            let St = q;
            if (ze[q] !== null) if (ze[q | 1] === null) St = q | 1;else if ((xe++ & 3) === 0) St = q | xe >> 2 & 1;else return;
            ze[St] = de.slice(ye, Ke), De[St] = ut, U[St] = rt, se[St] = Et, ie[St] = Zt;
          }, "memoPut"),
          Me = a(() => ze.fill(null), "memoReset");
        let Tt = 256,
          yt = [new Int32Array(Tt), new Int32Array(Tt), new Int32Array(Tt), new Int32Array(Tt)],
          [Ye, Ze, nt, Jr] = yt,
          Mr = new Uint8Array(Tt),
          eo = new Uint8Array(Tt);
        const or = a(() => {
          Tt *= 2, yt = yt.map(de => {
            const ye = new Int32Array(Tt);
            return ye.set(de), ye;
          }), [Ye, Ze, nt, Jr] = yt;
          const q = new Uint8Array(Tt);
          q.set(Mr), Mr = q, eo = new Uint8Array(Tt);
        }, "growTokens");
        let Oo = 64,
          Nt = new Int32Array(Oo),
          Tn = new Int32Array(Oo);
        const hc = new Int32Array(o);
        let cr = 2048,
          Rn = 21,
          xc = new Float64Array(cr),
          Jo = new Int32Array(cr),
          en = 0;
        const Fa = a((q, de) => {
            if (q === 0 && de < o) return hc[de] === en ? 1 : (hc[de] = en, 0);
            const ye = q * 2097152 + de + 1;
            let Ke = Math.imul(ye, 2654435761) >>> Rn;
            for (; Jo[Ke] === en;) {
              if (xc[Ke] === ye) return 1;
              Ke = Ke + 1 & cr - 1;
            }
            return xc[Ke] = ye, Jo[Ke] = en, 0;
          }, "claimTest"),
          An = a((q, de, ye, Ke, ut) => {
            if (ye - de >= 2 && q.charCodeAt(de) === 91 && q.charCodeAt(ye - 1) === 93) {
              let rt = -1;
              for (let Et = de + 1; Et < ye - 1; Et++) if (q.charCodeAt(Et) === 58) {
                rt = Et;
                break;
              }
              return rt === -1 || rt === de + 1 ? mn : O(Ge, q, de + 1, rt, 0, wt);
            }
            if (Ke >= 0 && m[Ke] >= 0) return m[Ke];
            for (let rt = ut - 1; rt >= 0; rt--) {
              const Et = Tn[rt];
              if (Et > ye) continue;
              const Zt = Nt[rt],
                St = ye - Et;
              if (j[Zt] === 1 && St > 0 && St <= L) {
                const fr = q.charCodeAt(Et);
                if (K === !1 || fr !== 91 && fr !== 40) {
                  const Mn = ee(Zt, q, Et, ye);
                  if (Mn >= 0) return Mn;
                }
              }
              const He = l[Zt];
              if (He < 0) continue;
              const Xe = p[He],
                kt = u[Xe],
                Kt = u[Xe + 1];
              if (kt === Kt) continue;
              oe(q, Et, ye);
              const sr = _[He] - kt;
              for (let fr = kt; fr < Kt; fr++) if (fe(d[fr], q, Et, ye)) return h[sr + fr];
            }
            return mn;
          }, "resolveAt"),
          pr = a(q => {
            const de = q.length;
            let ye = 0,
              Ke = 0,
              ut = !1;
            (F > ae || H.size > ae) && (H = new Map(), te = new Map(), F = 2, Me()), Ue > Ne && (Ge = new Map(), Ue = o, Me());
            let rt = 0;
            for (; rt < de;) {
              let He = q.charCodeAt(rt);
              if (He === 32 || He >= 9 && He <= 13 || He >= 160 && re(He)) {
                He !== 32 && (ut = !0), rt++;
                continue;
              }
              const Xe = rt;
              let kt = 0;
              for (; rt < de;) {
                if (He = q.charCodeAt(rt), He <= 32) {
                  if (He === 32) break;
                  if (He >= 9 && He <= 13) {
                    ut = !0;
                    break;
                  }
                } else if (He >= 160 && re(He)) {
                  ut = !0;
                  break;
                }
                kt = Math.imul(kt ^ He, 16777619), rt++;
              }
              const Kt = rt,
                sr = Kt - Xe;
              ye === Tt && or();
              const fr = ye++;
              Ye[fr] = Xe, Ze[fr] = Kt, Ke += sr, kt ^= Math.imul(sr, 2654435761);
              const Mn = kt ^ kt >>> 15 | 0,
                lo = Mn & 8190;
              {
                let _t = -1;
                if (De[lo] === Mn && ze[lo] !== null && ze[lo].length === sr ? _t = lo : De[lo | 1] === Mn && ze[lo | 1] !== null && ze[lo | 1].length === sr && (_t = lo | 1), _t >= 0) {
                  const no = ze[_t];
                  let on = !0;
                  for (let nn = 0; nn < sr; nn++) if (no.charCodeAt(nn) !== q.charCodeAt(Xe + nn)) {
                    on = !1;
                    break;
                  }
                  if (on) {
                    nt[fr] = U[_t], Jr[fr] = se[_t], Mr[fr] = ie[_t];
                    continue;
                  }
                }
              }
              let Ba = Xe;
              if (pe !== 0) {
                if (Kt - Xe <= pe || !q.startsWith(ne, Xe)) {
                  nt[fr] = mn, Ie(lo, q, Xe, Kt, Mn, mn, 0, 0);
                  continue;
                }
                Ba = Xe + pe;
              }
              let vc = 0,
                bc = 0,
                Ua = -1,
                wi = -1;
              for (let _t = Ba; _t < Kt; _t++) {
                const no = q.charCodeAt(_t);
                if (vc === 0 && bc === 0) {
                  if (no === 58) {
                    Ua = _t;
                    continue;
                  }
                  if (no === 47) {
                    wi = _t;
                    continue;
                  }
                }
                no === 91 ? vc++ : no === 93 ? vc-- : no === 40 ? bc++ : no === 41 && bc--;
              }
              const nm = Ua >= Ba ? Ua + 1 : Ba;
              let Gr = nm,
                to = Kt,
                _n = !1,
                am = 0;
              to > Gr && q.charCodeAt(to - 1) === 33 ? (_n = !0, to--) : to > Gr && q.charCodeAt(Gr) === 33 && (_n = !0, Gr++, am = 1);
              let Do = -1;
              wi > nm && (Do = wi + am, Do >= to && (Do = -1));
              let wc = Gr;
              to - Gr > 1 && q.charCodeAt(Gr) === 45 && (wc = Gr + 1);
              let ro = 0,
                tn = 0,
                rn = 0,
                ma = -1,
                wo = 0;
              (l[0] >= 0 || j[0] === 1) && (Nt[0] = 0, Tn[0] = wc, wo = 1);
              let yc = $a,
                Sc = 0;
              for (let _t = wc; _t < to; _t++) if (_t === Do && (yc = tn < rn ? $a : ro, Sc = wo), ro !== $a) {
                const no = q.charCodeAt(_t);
                let on = -1;
                if (tn < rn) c.charCodeAt(tn) === no ? (tn++, tn === rn && (on = ro = ma)) : ro = $a;else {
                  const nn = n[ro],
                    ve = n[ro + 1];
                  let Ae = $a;
                  for (let at = nn; at < ve; at++) {
                    const It = i[at];
                    if (c.charCodeAt(It) === no) {
                      i[at + 1] - It === 1 ? on = Ae = s[at] : (tn = It + 1, rn = i[at + 1], ma = s[at], Ae = ro);
                      break;
                    }
                  }
                  ro = Ae;
                }
                if (on >= 0 && (l[on] >= 0 || j[on] === 1) && _t + 1 < to && q.charCodeAt(_t + 1) === 45) {
                  if (wo === Oo) {
                    Oo *= 2;
                    const nn = new Int32Array(Oo);
                    nn.set(Nt), Nt = nn;
                    const ve = new Int32Array(Oo);
                    ve.set(Tn), Tn = ve;
                  }
                  Nt[wo] = on, Tn[wo] = _t + 2, wo++;
                }
              }
              Do === to && (yc = tn < rn ? $a : ro, Sc = wo);
              const Cc = tn < rn ? $a : ro;
              let oo,
                Ec = !1;
              if (Do >= 0) {
                if (Ec = !0, oo = An(q, Gr, Do, yc, Sc), oo !== mn && oo < o && B[oo]) {
                  const _t = An(q, Gr, to, Cc, wo);
                  _t !== mn && _t !== oo && (oo = _t, Ec = !1);
                } else oo === mn && (oo = An(q, Gr, to, Cc, wo), Ec = !1);
              } else oo = An(q, Gr, to, Cc, wo);
              let im = 0,
                cm = 0;
              oo === mn ? nt[fr] = mn : (cm = Ec ? 1 : 0, im = Ba >= Ua ? _n ? 1 : 0 : O(H, q, Ba, Ua, _n ? 1 : 0, _t => ke(_t, _n)), nt[fr] = oo, Mr[fr] = cm, Jr[fr] = im), Ie(lo, q, Xe, Kt, Mn, oo, im, cm);
            }
            if (ye === 0) return "";
            if (ye === 1) return Ye[0] === 0 && Ze[0] === de ? q : q.slice(Ye[0], Ze[0]);
            if (ye * R > cr) {
              for (; ye * R > cr;) cr <<= 1, Rn--;
              xc = new Float64Array(cr), Jo = new Int32Array(cr);
            }
            if (F >= Je || Ue >= Je) throw new Error("cn: too many distinct classes in one merge");
            en = en + 1 | 0, en === 0 && (hc.fill(0), Jo.fill(0), en = 1);
            let Et = !1;
            for (let He = ye - 1; He >= 0; He--) {
              const Xe = nt[He];
              if (Xe === mn) {
                eo[He] = 1;
                continue;
              }
              const kt = Jr[He];
              if (Fa(kt, Xe) === 1) {
                eo[He] = 0, Et = !0;
                continue;
              }
              if (eo[He] = 1, Xe < o) {
                const Kt = A[Xe];
                if (Kt >= 0) for (let sr = b[Kt]; sr < b[Kt + 1]; sr++) Fa(kt, C[sr]);
                if (Mr[He] & 1) for (let sr = 0; sr < I.length; sr++) I[sr] === Xe && Fa(kt, E[sr]);
              }
            }
            if (!Et && !ut && de === Ke + ye - 1) return q;
            let Zt = "",
              St = 0;
            for (; St < ye;) {
              if (!eo[St]) {
                St++;
                continue;
              }
              const He = Ye[St];
              let Xe = Ze[St],
                kt = St + 1;
              for (; kt < ye && eo[kt] && Ye[kt] === Xe + 1 && q.charCodeAt(Xe) === 32;) Xe = Ze[kt], kt++;
              Zt.length > 0 && (Zt += " "), Zt += q.slice(He, Xe), St = kt;
            }
            return Zt;
          }, "mergeClassList"),
          Ve = 16384,
          Hr = new Int32Array(Ve * 2);
        let gc = 0,
          vo = 1,
          gi = Object.create(null),
          rm = Object.create(null),
          Va = new Map(),
          vi = new Map(),
          bi = 0,
          Pn = 0;
        const Nn = a(() => {
            gc ^= Ve, vo = vo + 1 | 0, Pn = 0;
          }, "rotateDoor"),
          sx = a(q => {
            let de = gi[q];
            if (de !== void 0) return de;
            const ye = Rm(q, 0, q.length),
              Ke = (ye & 16383) + gc,
              ut = Hr[Ke] === (ye ^ vo) || Hr[Ke ^ Ve] === (ye ^ vo - 1);
            return ut && (de = rm[q], de !== void 0) ? (gi[q] = de, de) : (de = pr(q), ut ? (gi[q] = de, ++bi > Z && (bi = 0, rm = gi, gi = Object.create(null), Nn())) : (Hr[Ke] = ye ^ vo, ++Pn > Ve && Nn()), de);
          }, "mergeCached"),
          zr = a(q => {
            let de = Va.get(q);
            if (de !== void 0) return de;
            const ye = Rm(q, 0, q.length),
              Ke = (ye & 16383) + gc,
              ut = Hr[Ke] === (ye ^ vo) || Hr[Ke ^ Ve] === (ye ^ vo - 1);
            return ut && (de = vi.get(q), de !== void 0) ? (Va.set(q, de), de) : (de = pr(q), ut ? (Va.set(q, de), ++bi > Z && (bi = 0, vi = Va, Va = new Map(), Nn())) : (Hr[Ke] = ye ^ vo, ++Pn > Ve && Nn()), de);
          }, "mergeCachedMap"),
          bo = a(q => {
            const de = Rm(q, 0, q.length),
              ye = (de & 16383) + gc;
            return Hr[ye] === (de ^ vo) || Hr[ye ^ Ve] === (de ^ vo - 1) ? !0 : (Hr[ye] = de ^ vo, ++Pn > Ve && Nn(), !1);
          }, "seenBefore"),
          om = Z === 0 ? pr : FA ? q => {
            const de = Va.get(q);
            return de !== void 0 ? de : zr(q);
          } : sx;
        return {
          merge: a(function () {
            return arguments.length === 1 && typeof arguments[0] == "string" ? om(arguments[0]) : om(UA.apply(null, arguments));
          }, "merge"),
          mergeString: om,
          seenBefore: Z === 0 ? () => !1 : bo,
          mergeUncached: pr
        };
      }, "createEngine"), Am = a((e, t) => {
        if (!e) return "";
        if (typeof e == "string") return e;
        let r = "";
        if (typeof e.length == "number" && (!t || Array.isArray(e))) {
          const o = e;
          for (let n = 0; n < o.length; n++) {
            const i = o[n];
            if (!i) continue;
            const c = typeof i == "string" ? i : Am(i, t);
            c && (r && (r += " "), r += c);
          }
          return r;
        }
        if (t) {
          if (typeof e == "number") return "" + e;
          if (typeof e == "object") for (const o in e) e[o] && (r && (r += " "), r += o);
        }
        return r;
      }, "resolveValue"), BA = a((e, t) => {
        let r = "";
        for (let o = 0; o < e.length; o++) {
          const n = e[o];
          if (!n) continue;
          const i = typeof n == "string" ? n : Am(n, t);
          i && (r && (r += " "), r += i);
        }
        return r;
      }, "joinArgs"), UA = a(function () {
        return BA(arguments, !1);
      }, "twJoin"), jA = 256, qg = 16, HA = 1024, wd = 4096, zA = a((e, t) => {
        const r = t === void 0 ? () => !0 : t.seenBefore,
          o = t === void 0 ? e : t.mergeUncached;
        let n = new Map(),
          i = new Map(),
          c = 0,
          s = null,
          m = null,
          l = [],
          u = [],
          d = 0;
        const p = a((v, w, y) => {
            m === null && (m = new Array(wd).fill(""), l = new Array(wd).fill(""), u = new Array(wd).fill(""));
            const b = Rm(v, 0, v.length) & 4094;
            if (m[b] === v && l[b] === w) return u[b];
            if (m[b | 1] === v && l[b | 1] === w) return u[b | 1];
            const C = e(y ? w + " " + v : v),
              I = m[b] === "" ? b : b | (m[b | 1] === "" ? 1 : d++ & 1);
            return m[I] = v, l[I] = w, u[I] = C, C;
          }, "churnLookup"),
          h = a((v, w, y, b) => {
            let C = 0;
            if (w) {
              if (w !== v.a0) return !1;
              C = 1;
            }
            if (y) {
              if (y !== (C === 0 ? v.a0 : v.a1)) return !1;
              C++;
            }
            if (b) {
              if (b !== (C === 0 ? v.a0 : C === 1 ? v.a1 : v.a2)) return !1;
              C++;
            }
            return C === v.t;
          }, "match3"),
          f = a((v, w) => {
            const y = v.a;
            let b = 0;
            for (let C = 0; C < w.length; C++) {
              const I = w[C];
              if (I) {
                if (I !== y[b]) return !1;
                b++;
              }
            }
            return b === v.t;
          }, "matchN"),
          g = a((v, w) => {
            const y = v.length,
              b = s === null ? null : s.n;
            if (!w) {
              if (b !== null && f(b, v)) return s = b, b.r;
              if (s !== null && s !== b && f(s, v)) return s.r;
            }
            let C = "",
              I = -1,
              E = 0,
              S = !1;
            for (let A = 0; A < y; A++) {
              let M = v[A];
              if (M) {
                if (typeof M != "string") {
                  if (M = v[A] = Am(M, !0), !M) continue;
                  S = !0;
                }
                I < 0 && (C = M, I = A), E++;
              }
            }
            if (E === 0) return "";
            if (E === 1) return e(C);
            if (S) {
              if (b !== null && f(b, v)) return s = b, b.r;
              if (s !== null && s !== b && f(s, v)) return s.r;
            }
            let T = n.get(C);
            T === void 0 && (T = i.get(C), T !== void 0 && n.set(C, T));
            let k = null;
            if (T !== void 0) {
              if (T.skip > 0) {
                T.skip--, s = null;
                let M = C;
                for (let R = I + 1; R < y; R++) {
                  const _ = v[R];
                  _ && (M += " " + _);
                }
                return p(M, "", !1);
              }
              const A = T.e;
              e: for (let M = 0; M < A.length; M++) {
                const R = A[M];
                if (R.t !== E) continue;
                const _ = R.a;
                let B = 1;
                for (let G = I + 1; G < y; G++) {
                  const j = v[G];
                  if (j && j !== _[B++]) continue e;
                }
                k = R;
                break;
              }
              k !== null && (T.miss = 0);
            }
            if (k === null) {
              let A = C;
              const M = [C];
              for (let _ = I + 1; _ < y; _++) {
                const B = v[_];
                B && (A += " " + B, M.push(B));
              }
              if (!r(A)) return o(A);
              k = {
                r: e(A),
                t: M.length,
                a0: M[0],
                a1: M[1],
                a2: M[2] ?? "",
                a: M,
                n: null
              }, T === void 0 ? n.set(C, T = {
                e: [],
                miss: 0,
                skip: 0,
                at: 0
              }) : ++T.miss > qg && (T.miss = qg, T.skip = HA, T.e.length = 0, T.at = 0);
              const R = T.e;
              R.length < jA ? R.push(k) : (R[T.at] = k, T.at = T.at + 1 & 255), ++c > 1e3 && (c = 0, i = n, n = new Map());
            }
            return s !== null && s !== k && (s.n = k), s = k, k.r;
          }, "resolveArgs"),
          x = a(v => Array.isArray(v) ? g(v.slice(), !1) : e(Am(v, !0)), "mergeSingleValue");
        return function (v, w, y) {
          const b = arguments.length;
          if ((b | 1) === 3) {
            const E = s;
            if (E !== null) {
              const S = E.n;
              if (S !== null && h(S, v, w, y)) return s = S, S.r;
              if (E !== S && h(E, v, w, y)) return E.r;
            }
            if (b === 2 && typeof w == "string" && w !== "") {
              const S = n.get(v);
              if (S !== void 0 && S.skip > 0) return S.skip--, s = null, p(w, v, !0);
            }
            return g([v, w, y], !0);
          }
          if (b === 1) return typeof v == "string" ? e(v) : x(v);
          const C = s;
          if (C !== null) {
            const E = C.n;
            if (E !== null) {
              const S = E.a;
              let T = 0,
                k = !0;
              for (let A = 0; A < b; A++) {
                const M = arguments[A];
                if (M) {
                  if (M !== S[T]) {
                    k = !1;
                    break;
                  }
                  T++;
                }
              }
              if (k && T === E.t) return s = E, E.r;
            }
            if (C !== E) {
              const S = C.a;
              let T = 0,
                k = !0;
              for (let A = 0; A < b; A++) {
                const M = arguments[A];
                if (M) {
                  if (M !== S[T]) {
                    k = !1;
                    break;
                  }
                  T++;
                }
              }
              if (k && T === C.t) return C.r;
            }
          }
          const I = [];
          for (let E = 0; E < b; E++) I.push(arguments[E]);
          return g(I, !0);
        };
      }, "wrapClsx"), GA = a((e, t, r) => {
        const o = VA(e, t, r);
        return zA(o.mergeString, o);
      }, "createCn");
    }
  }),
  Zg,
  ln,
  Pm,
  ha,
  KA,
  WA,
  Ya,
  $A,
  YA,
  XA,
  qA,
  ZA,
  QA,
  JA,
  eP,
  tP,
  rP,
  Qg,
  oP,
  nP,
  Jg,
  e0,
  t0,
  yd,
  Sd,
  aP,
  iP,
  cP,
  sP,
  mP,
  lP,
  uP,
  dP