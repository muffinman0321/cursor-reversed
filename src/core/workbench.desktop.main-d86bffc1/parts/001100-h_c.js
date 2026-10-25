function h_c(d, m) {
                var _, T, R, P, U, V, J, ie;
                if (R = d.b[m.p], R >= 0) return R;
                for (P = 1, V = new Lt(m.j); V.a < V.c.c.length;) for (U = N(Rt(V), 12), T = new Lt(U.g); T.a < T.c.c.length;) _ = N(Rt(T), 17), ie = _.d.i, m != ie && (J = h_c(d, ie), P = l.Math.max(P, J + 1));
                return hSg(d, m, P), P;
              }
              function p_c(d, m) {
                var _, T, R, P, U, V, J, ie;
                if (R = d.b[m.p], R >= 0) return R;
                for (P = 1, V = new Lt(m.j); V.a < V.c.c.length;) for (U = N(Rt(V), 12), T = new Lt(U.e); T.a < T.c.c.length;) _ = N(Rt(T), 17), ie = _.c.i, m != ie && (J = p_c(d, ie), P = l.Math.max(P, J + 1));
                return qkg(d, m, P), P;
              }
              function ZEg(d) {
                var m, _, T, R;
                for (R = d.length, m = null, T = 0; T < R; T++) _ = (Qa(T, d.length), d.charCodeAt(T)), rW(".*+?{[()|\\^$", cM(_)) >= 0 ? (m || (m = new mut(), T > 0 && Rw(m, (ty(0, T, d.length), d.substr(0, T)))), m.a += "\\", XVe(m, _ & Cv)) : m && XVe(m, _ & Cv);
                return m ? m.a : d;
              }
              function QEg(d) {
                var m, _, T;
                for (_ = new Lt(d.a.a.b); _.a < _.c.c.length;) m = N(Rt(_), 82), T = (ma(0), 0), T > 0 && (!(IK(d.a.c) && m.n.d) && !(dAe(d.a.c) && m.n.b) && (m.g.d -= l.Math.max(0, T / 2 - .5)), !(IK(d.a.c) && m.n.a) && !(dAe(d.a.c) && m.n.c) && (m.g.a += l.Math.max(0, T - 1)));
              }
              function m_c(d, m, _) {
                var T, R;
                if ((d.c - d.b & d.a.length - 1) == 2) m == (Rr(), qa) || m == bc ? (odn(N(Sdt(d), 16), (IO(), cV)), odn(N(Sdt(d), 16), kre)) : (odn(N(Sdt(d), 16), (IO(), kre)), odn(N(Sdt(d), 16), cV));else for (R = new rdt(d); R.a != R.b;) T = N(Ldn(R), 16), odn(T, _);
              }
              function JEg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge;
                for (ae = -1, ge = 0, V = m, J = 0, ie = V.length; J < ie; ++J) {
                  for (U = V[J], T = new Psc(d, ae == -1 ? m[0] : m[ae], _, (Tdt(), _gn)), R = 0; R < U.length; R++) for (P = R + 1; P < U.length; P++) gp(U[R], (Vi(), km)) && gp(U[P], km) && ENt(T, U[R], U[P]) > 0 && ++ge;
                  ++ae;
                }
                return ge;
              }
              function eIg(d, m) {
                var _, T, R, P, U, V, J;
                for (R = VVe(new BNr(d)), V = new Hb(R, R.c.length), P = VVe(new BNr(m)), J = new Hb(P, P.c.length), U = null; V.b > 0 && J.b > 0 && (_ = (gl(V.b > 0), N(V.a.Xb(V.c = --V.b), 26)), T = (gl(J.b > 0), N(J.a.Xb(J.c = --J.b), 26)), _ == T);) U = _;
                return U;
              }
              function tIg(d, m) {
                var _, T, R, P;
                for (m.Tg("Self-Loop pre-processing", 1), T = new Lt(d.a); T.a < T.c.c.length;) _ = N(Rt(T), 9), iSg(_) && (R = (P = new bmc(_), Ei(_, (Vi(), ufe), P), kRg(P), P), yf(nA(E0(new Mo(null, new No(R.d, 16)), new ak()), new ck()), new mO()), _xg(R));
                m.Ug();
              }
              function g_c(d, m, _) {
                var T, R, P, U;
                iac(d, m) > iac(d, _) ? (T = J0(_, (Rr(), bc)), d.d = T.dc() ? 0 : iai(N(T.Xb(0), 12)), U = J0(m, za), d.b = U.dc() ? 0 : iai(N(U.Xb(0), 12))) : (R = J0(_, (Rr(), za)), d.d = R.dc() ? 0 : iai(N(R.Xb(0), 12)), P = J0(m, bc), d.b = P.dc() ? 0 : iai(N(P.Xb(0), 12)));
              }
              function nIg(d) {
                var m, _, T, R, P, U, V, J;
                m = !0, R = null, P = null;
                e: for (J = new Lt(d.a); J.a < J.c.c.length;) for (V = N(Rt(J), 9), T = new ja(Za(Nf(V).a.Jc(), new M())); Cl(T);) {
                  if (_ = N(Bc(T), 17), R && R != V) {
                    m = !1;
                    break e;
                  }
                  if (R = V, U = _.c.i, P && P != U) {
                    m = !1;
                    break e;
                  }
                  P = U;
                }
                return m;
              }
              function iIg(d, m, _) {
                var T, R, P, U, V, J, ie, ae;
                for (ae = (T = N(m.e && m.e(), 10), new d3(T, N(V9(T, T.length), 10), 0)), J = Cwe(_, "[\\[\\]\\s,]+"), P = J, U = 0, V = P.length; U < V; ++U) if (R = P[U], _we(R).length != 0) {
                  if (ie = vvc(d, R), ie == null) return null;
                  Z9(ae, N(ie, 23));
                }
                return ae;
              }
              function f_c(d, m) {
                var _, T, R, P;
                for (_ = d.o.a, P = N(N(Ip(d.r, m), 22), 83).Jc(); P.Ob();) R = N(P.Pb(), 115), R.e.a = _ * jn(Zn(R.b.mf(umn))), R.e.b = (T = R.b, T.nf((Dd(), ZL)) ? T.$f() == (Rr(), qa) ? -T.Kf().b - jn(Zn(T.mf(ZL))) : jn(Zn(T.mf(ZL))) : T.$f() == (Rr(), qa) ? -T.Kf().b : 0);
              }
              function rIg(d, m, _) {
                var T, R, P, U, V, J;
                for (P = -1, V = -1, U = 0; U < m.c.length && (R = (Bo(U, m.c.length), N(m.c[U], 340)), !(R.c > d.c)); U++) R.a >= d.s && (P < 0 && (P = U), V = U);
                return J = (d.s + d.c) / 2, P >= 0 && (T = HAg(d, m, P, V), J = qsg((Bo(T, m.c.length), N(m.c[T], 340))), ZTg(m, T, _)), J;
              }
              function Hu(d, m, _) {
                var T, R, P, U, V, J, ie;
                for (U = (P = new rNr(), P), w5r(U, (ma(m), m)), ie = (!U.b && (U.b = new e2((Uo(), pk), J1, U)), U.b), J = 1; J < _.length; J += 2) iNt(ie, _[J - 1], _[J]);
                for (T = (!d.Ab && (d.Ab = new Bi(Xd, d, 0, 3)), d.Ab), V = 0; V < 0; ++V) R = vhg(N(En(T, T.i - 1), 587)), T = R;
                Pu(T, U);
              }
              function Z4r(d, m, _, T, R, P) {
                var U, V, J;
                if (!R[m.a]) {
                  for (R[m.a] = !0, U = T, !U && (U = new jun()), fr(U.e, m), J = P[m.a].Jc(); J.Ob();) V = N(J.Pb(), 291), !(V.d == _ || V.c == _) && (V.c != m && Z4r(d, V.c, m, U, R, P), V.d != m && Z4r(d, V.d, m, U, R, P), fr(U.c, V), Qv(U.d, V.b));
                  return U;
                }
                return null;
              }
              function sIg(d) {
                var m, _, T, R, P, U, V;
                for (m = 0, R = new Lt(d.e); R.a < R.c.c.length;) T = N(Rt(R), 17), _ = kAe(new Mo(null, new No(T.b, 16)), new ch()), _ && ++m;
                for (U = new Lt(d.g); U.a < U.c.c.length;) P = N(Rt(U), 17), V = kAe(new Mo(null, new No(P.b, 16)), new tp()), V && ++m;
                return m >= 2;
              }
              function oIg(d, m, _, T, R) {
                var P, U, V, J, ie, ae;
                for (P = d.c.d.j, U = N(gI(_, 0), 8), ae = 1; ae < _.b; ae++) ie = N(gI(_, ae), 8), Xg(T, U, T.c.b, T.c), V = xK(fp(new BS(U), ie), .5), J = xK(new Xai(r9r(P)), R), fp(V, J), Xg(T, V, T.c.b, T.c), U = ie, P = m == 0 ? Fdn(P) : I9r(P);
                Bd(T, (gl(_.b != 0), N(_.c.b.c, 8)));
              }
              function aIg(d) {
                ywe();
                var m, _, T;
                return _ = ym(LO, zt(Vt(Jk, 1), Qi, 96, 0, [u6])), !(LLt(xun(_, d)) > 1 || (m = ym(c6, zt(Vt(Jk, 1), Qi, 96, 0, [eY, l6])), LLt(xun(m, d)) > 1) || (T = ym(d6, zt(Vt(Jk, 1), Qi, 96, 0, [lV, l5])), LLt(xun(T, d)) > 1));
              }
              function v_c(d) {
                var m, _, T, R, P, U, V;
                for (m = 0, T = new Lt(d.a); T.a < T.c.c.length;) for (_ = N(Rt(T), 9), P = new ja(Za(Dm(_).a.Jc(), new M())); Cl(P);) R = N(Bc(P), 17), d == R.d.i.c && R.c.j == (Rr(), za) && (U = D7(R.c).b, V = D7(R.d).b, m = l.Math.max(m, l.Math.abs(V - U)));
                return m;
              }
              function Q4r(d, m, _) {
                var T, R, P;
                for (P = new Lt(d.t); P.a < P.c.c.length;) T = N(Rt(P), 273), T.b.s < 0 && T.c > 0 && (T.b.n -= T.c, T.b.n <= 0 && T.b.u > 0 && Bd(m, T.b));
                for (R = new Lt(d.i); R.a < R.c.c.length;) T = N(Rt(R), 273), T.a.s < 0 && T.c > 0 && (T.a.u -= T.c, T.a.u <= 0 && T.a.n > 0 && Bd(_, T.a));
              }
              function whn(d) {
                var m, _, T, R, P;
                if (d.g == null && (d.d = d._i(d.f), Pu(d, d.d), d.c)) return P = d.f, P;
                if (m = N(d.g[d.i - 1], 50), R = m.Pb(), d.e = m, _ = d._i(R), _.Ob()) d.d = _, Pu(d, _);else for (d.d = null; !m.Ob() && (Pf(d.g, --d.i, null), d.i != 0);) T = N(d.g[d.i - 1], 50), m = T;
                return R;
              }
              function cIg(d, m) {
                var _, T, R, P, U, V;
                if (T = m, R = T.Jk(), jK(d.e, R)) {
                  if (R.Qi() && Fun(d, R, T.kd())) return !1;
                } else for (V = QA(d.e.Ah(), R), _ = N(d.g, 122), P = 0; P < d.i; ++P) if (U = _[P], V.$l(U.Jk())) return lp(U, T) ? !1 : (N(LAe(d, P, m), 75), !0);
                return Pu(d, m);
              }
              function Pa() {
                Pa = K, pf = new z3e("NORMAL", 0), ev = new z3e("LONG_EDGE", 1), mv = new z3e("EXTERNAL_PORT", 2), hx = new z3e("NORTH_SOUTH_PORT", 3), TE = new z3e("LABEL", 4), z7 = new z3e("BREAKING_POINT", 5), g2t = new z3e("PLACEHOLDER", 6), qht = new z3e("NONSHIFTING_PLACEHOLDER", 7);
              }
              function lIg(d, m, _, T) {
                var R, P, U, V;
                for (R = new F7(d), wK(R, (Pa(), TE)), Ei(R, (Vi(), wp), m), Ei(R, ept, T), Ei(R, (Cr(), mf), (wb(), SI)), Ei(R, fU, m.c), Ei(R, a5, m.d), Rui(m, R), V = l.Math.floor(_ / 2), U = new Lt(R.j); U.a < U.c.c.length;) P = N(Rt(U), 12), P.n.b = V;
                return R;
              }
              function pNt() {
                pNt = K, egi = new rAe(Y8r, 0), ejr = new rAe(pwc, 1), ngi = new rAe(shi, 2), igi = new rAe(ehi, 3), tgi = new rAe("GREEDY_MODEL_ORDER", 4), rgi = new rAe("SCC_CONNECTIVITY", 5), y2t = new rAe("SCC_NODE_TYPE", 6), Jmi = new rAe("DFS_NODE_ORDER", 7), Qmi = new rAe("BFS_NODE_ORDER", 8);
              }
              function __c(d, m, _) {
                var T, R, P, U, V;
                for (_.Tg("ELK Force", 1), is(ts(Zi(m, (t6(), UWr)))) || cLt((T = new iut(($ce(), new Tie(m))), T)), V = yhc(m), zwg(V), Abg(d, N(pt(V, BWr), 424)), U = hyc(d.a, V), P = U.Jc(); P.Ob();) R = N(P.Pb(), 235), XRg(d.b, R, _.dh(1 / U.gc()));
                V = CSc(U), PSc(V), _.Ug();
              }
              function J4r(d, m, _) {
                switch (_.g) {
                  case 1:
                    return new sr(m.a, l.Math.min(d.d.b, m.b));
                  case 2:
                    return new sr(l.Math.max(d.c.a, m.a), m.b);
                  case 3:
                    return new sr(m.a, l.Math.max(d.c.b, m.b));
                  case 4:
                    return new sr(l.Math.min(m.a, d.d.a), m.b);
                }
                return new sr(m.a, m.b);
              }
              function uIg(d, m) {
                var _, T, R, P, U;
                if (m.Tg("Breaking Point Processor", 1), qPg(d), is(ts(pt(d, (Cr(), iqr))))) {
                  for (R = new Lt(d.b); R.a < R.c.c.length;) for (T = N(Rt(R), 25), _ = 0, U = new Lt(T.a); U.a < U.c.c.length;) P = N(Rt(U), 9), P.p = _++;
                  BMg(d), O_c(d, !0), O_c(d, !1);
                }
                m.Ug();
              }
              function Iui(d) {
                var m, _, T;
                for (m = Hj(1 + (!d.c && (d.c = new Bi(QL, d, 9, 9)), d.c).i), fr(m, (!d.d && (d.d = new ha(gv, d, 8, 5)), d.d)), T = new el((!d.c && (d.c = new Bi(QL, d, 9, 9)), d.c)); T.e != T.i.gc();) _ = N(ll(T), 125), fr(m, (!_.d && (_.d = new ha(gv, _, 8, 5)), _.d));
                return zu(m), new Uut(m);
              }
              function Jie(d) {
                var m, _, T;
                for (m = Hj(1 + (!d.c && (d.c = new Bi(QL, d, 9, 9)), d.c).i), fr(m, (!d.e && (d.e = new ha(gv, d, 7, 4)), d.e)), T = new el((!d.c && (d.c = new Bi(QL, d, 9, 9)), d.c)); T.e != T.i.gc();) _ = N(ll(T), 125), fr(m, (!_.e && (_.e = new ha(gv, _, 7, 4)), _.e));
                return zu(m), new Uut(m);
              }
              function dIg(d) {
                var m, _, T, R;
                if (d == null) return null;
                if (T = ux(d, !0), R = c2t.length, Eo(T.substr(T.length - R, R), c2t)) {
                  if (_ = T.length, _ == 4) {
                    if (m = (Qa(0, T.length), T.charCodeAt(0)), m == 43) return zXr;
                    if (m == 45) return d2c;
                  } else if (_ == 3) return zXr;
                }
                return vwe(T);
              }
              function hIg(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge, Ie;
                for (ge = T ? (Rr(), za) : (Rr(), bc), R = !1, J = m[_], ie = 0, ae = J.length; ie < ae; ++ie) V = J[ie], !iBe(N(pt(V, (Cr(), mf)), 102)) && (U = V.e, Ie = !J0(V, ge).dc() && !!U, Ie && (P = j6r(U), d.b = new q6r(P, T ? 0 : P.length - 1)), R = R | Jxg(d, V, ge, Ie));
                return R;
              }
              function b_c(d, m, _, T) {
                var R, P, U;
                if (U = L6r(m, _), Wa(T.c, m), d.j[U.p] == -1 || d.j[U.p] == 2 || d.a[m.p]) return T;
                for (d.j[U.p] = -1, P = new ja(Za(lW(U).a.Jc(), new M())); Cl(P);) if (R = N(Bc(P), 17), !(!(!Uy(R) && !(!Uy(R) && R.c.i.c == R.d.i.c)) || R == m)) return b_c(d, R, U, T);
                return T;
              }
              function pIg(d) {
                var m, _, T, R;
                for (m = 0, _ = 0, R = new Lt(d.j); R.a < R.c.c.length;) if (T = N(Rt(R), 12), m = cd($S(m, Vcc(zh(new Mo(null, new No(T.e, 16)), new C$a())))), _ = cd($S(_, Vcc(zh(new Mo(null, new No(T.g, 16)), new T$a())))), m > 1 || _ > 1) return 2;
                return m + _ == 1 ? 2 : 0;
              }
              function KL(d, m) {
                var _, T, R, P, U, V;
                return P = d.a * Wdi + d.b * 1502, V = d.b * Wdi + 11, _ = l.Math.floor(V * BNt), P += _, V -= _ * E8r, P %= E8r, d.a = P, d.b = V, m <= 24 ? l.Math.floor(d.a * EWr[m]) : (R = d.a * (1 << m - 24), U = l.Math.floor(d.b * IWr[m]), T = R + U, T >= 2147483648 && (T -= 4294967296), T);
              }
              function y_c(d, m, _) {
                var T, R, P, U, V, J, ie;
                for (P = new vr(), ie = new im(), U = new im(), IMg(d, ie, U, m), cPg(d, ie, U, m, _), J = new Lt(d); J.a < J.c.c.length;) for (V = N(Rt(J), 116), R = new Lt(V.k); R.a < R.c.c.length;) T = N(Rt(R), 133), (!m || T.c == (oU(), _re)) && V.g > T.b.g && Wa(P.c, T);
                return P;
              }
              function mIg(d, m, _) {
                var T, R, P, U, V, J;
                for (V = d.c, U = (_.q ? _.q : ($o(), $o(), iV)).vc().Jc(); U.Ob();) P = N(U.Pb(), 45), T = !DVe(zh(new Mo(null, new No(V, 16)), new CVe(new cec(m, P)))).zd((Uce(), t5e)), T && (J = P.kd(), wn(J, 4) && (R = e6r(J), R != null && (J = R)), m.of(N(P.jd(), 147), J));
              }
              function gIg(d, m) {
                var _, T, R, P;
                for (m.Tg("Resize child graph to fit parent.", 1), T = new Lt(d.b); T.a < T.c.c.length;) _ = N(Rt(T), 25), Qv(d.a, _.a), _.a.c.length = 0;
                for (P = new Lt(d.a); P.a < P.c.c.length;) R = N(Rt(P), 9), w_(R, null);
                d.b.c.length = 0, Nxg(d), d.e && xRg(d.e, d), m.Ug();
              }
              function fIg(d, m) {
                var _, T, R, P, U;
                for (m.Tg("Edge joining", 1), _ = is(ts(pt(d, (Cr(), Vgi)))), R = new Lt(d.b); R.a < R.c.c.length;) for (T = N(Rt(R), 25), U = new Hb(T.a, 0); U.b < U.d.gc();) P = (gl(U.b < U.d.gc()), N(U.d.Xb(U.c = U.b++), 9)), P.k == (Pa(), ev) && (idi(P, _), HL(U));
                m.Ug();
              }
              function vIg(d, m, _) {
                var T, R;
                if (iLt(d.b), rU(d.b, (zLt(), Hgn), (yut(), z2t)), rU(d.b, Wgn, m.g), rU(d.b, Ggn, m.a), d.a = wNt(d.b, m), _.Tg("Compaction by shrinking a tree", d.a.c.length), m.i.c.length > 1) for (R = new Lt(d.a); R.a < R.c.c.length;) T = N(Rt(R), 43), T.If(m, _.dh(1));
                _.Ug();
              }
              function eUr(d, m, _) {
                var T, R, P;
                if (P = GAe((dD(), by), d.Ah(), m), P) {
                  if (Ak(), !N(P, 69).vk() && (P = mBe(dC(by, P)), !P)) throw Gt(new Ga(cre + m.ve() + Eht));
                  R = (T = d.Fh(P), N(T >= 0 ? d.Ih(T, !0, !0) : Hge(d, P, !0), 163)), N(R, 219).Vl(m, _);
                } else throw Gt(new Ga(cre + m.ve() + Eht));
              }
              function _Ig(d, m, _) {
                var T, R, P, U, V, J;
                if (J = iFr(d, N(Da(d.e, m), 26)), V = null, J) switch (J.g) {
                  case 3:
                    T = IOr(d, Qke(m)), V = (ma(_), _ + (ma(T), T));
                    break;
                  case 2:
                    R = IOr(d, Qke(m)), U = (ma(_), _ + (ma(R), R)), P = IOr(d, N(Da(d.e, m), 26)), V = U - (ma(P), P);
                    break;
                  default:
                    V = _;
                } else V = _;
                return V;
              }
              function bIg(d, m, _) {
                var T, R, P, U, V, J;
                if (J = iFr(d, N(Da(d.e, m), 26)), V = null, J) switch (J.g) {
                  case 3:
                    T = xOr(d, Qke(m)), V = (ma(_), _ + (ma(T), T));
                    break;
                  case 2:
                    R = xOr(d, Qke(m)), U = (ma(_), _ + (ma(R), R)), P = xOr(d, N(Da(d.e, m), 26)), V = U - (ma(P), P);
                    break;
                  default:
                    V = _;
                } else V = _;
                return V;
              }
              function Chn(d, m) {
                var _, T, R, P, U;
                if (m) {
                  for (P = wn(d.Cb, 88) || wn(d.Cb, 103), U = !P && wn(d.Cb, 335), T = new el((!m.a && (m.a = new Kut(m, ew, m)), m.a)); T.e != T.i.gc();) if (_ = N(ll(T), 87), R = Ohn(_), P ? wn(R, 88) : U ? wn(R, 159) : R) return R;
                  return P ? (Uo(), m5) : (Uo(), t$);
                } else return null;
              }
              function yIg(d, m) {
                var _, T, R, P, U;
                for (_ = new vr(), R = E0(new Mo(null, new No(d, 16)), new G$a()), P = E0(new Mo(null, new No(d, 16)), new j$a()), U = uvg(Mfg(Zke(MIg(zt(Vt(KNg, 1), da, 832, 0, [R, P])), new V$a()))), T = 1; T < U.length; T++) U[T] - U[T - 1] >= 2 * m && fr(_, new Qoi(U[T - 1] + m, U[T] - m));
                return _;
              }
              function S_c(d, m, _) {
                var T, R, P, U, V, J, ie, ae;
                if (_) for (P = _.a.length, T = new jce(P), V = (T.b - T.a) * T.c < 0 ? (Rie(), Rre) : new Pie(T); V.Ob();) U = N(V.Pb(), 15), R = iqe(_, U.a), R && (g = null, J = Fgg(d, (ie = (xie(), ae = new JNr(), ae), m && tUr(ie, m), ie), R), dqe(J, PK(R, yW)), mhn(R, J), w4r(R, J), tli(d, R, J));
              }
              function Thn(d) {
                var m, _, T, R, P, U;
                if (!d.j) {
                  if (U = new OGa(), m = emt, P = m.a.yc(d, m), P == null) {
                    for (T = new el(WC(d)); T.e != T.i.gc();) _ = N(ll(T), 29), R = Thn(_), Sf(U, R), Pu(U, _);
                    m.a.Ac(d) != null;
                  }
                  uwe(U), d.j = new lAe((N(En(Oi((Lie(), Ea).o), 11), 19), U.i), U.g), WL(d).b &= -33;
                }
                return d.j;
              }
              function SIg(d) {
                var m, _, T, R;
                if (d == null) return null;
                if (T = ux(d, !0), R = c2t.length, Eo(T.substr(T.length - R, R), c2t)) {
                  if (_ = T.length, _ == 4) {
                    if (m = (Qa(0, T.length), T.charCodeAt(0)), m == 43) return KXr;
                    if (m == 45) return h2c;
                  } else if (_ == 3) return KXr;
                }
                return new VNr(T);
              }
              function kIg(d) {
                var m, _, T;
                return _ = d.l, (_ & _ - 1) != 0 || (T = d.m, (T & T - 1) != 0) || (m = d.h, (m & m - 1) != 0) || m == 0 && T == 0 && _ == 0 ? -1 : m == 0 && T == 0 && _ != 0 ? f5r(_) : m == 0 && T != 0 && _ == 0 ? f5r(T) + 22 : m != 0 && T == 0 && _ == 0 ? f5r(m) + 44 : -1;
              }
              function $Ae(d, m) {
                var _, T, R, P, U;
                for (R = m.a & d.f, P = null, T = d.b[R];; T = T.b) {
                  if (T == m) {
                    P ? P.b = m.b : d.b[R] = m.b;
                    break;
                  }
                  P = T;
                }
                for (U = m.f & d.f, P = null, _ = d.c[U];; _ = _.d) {
                  if (_ == m) {
                    P ? P.d = m.d : d.c[U] = m.d;
                    break;
                  }
                  P = _;
                }
                m.e ? m.e.c = m.c : d.a = m.c, m.c ? m.c.e = m.e : d.e = m.e, --d.i, ++d.g;
              }
              function wIg(d, m) {
                var _;
                m.d ? m.d.b = m.b : d.a = m.b, m.b ? m.b.d = m.d : d.e = m.d, !m.e && !m.c ? (_ = N(ZB(N(vBe(d.b, m.a), 262)), 262), _.a = 0, ++d.c) : (_ = N(ZB(N(Da(d.b, m.a), 262)), 262), --_.a, m.e ? m.e.c = m.c : _.b = N(ZB(m.c), 497), m.c ? m.c.e = m.e : _.c = N(ZB(m.e), 497)), --d.d;
              }
              function xui(d, m) {
                var _, T, R, P;
                for (P = new Hb(d, 0), _ = (gl(P.b < P.d.gc()), N(P.d.Xb(P.c = P.b++), 146)); P.b < P.d.gc();) T = (gl(P.b < P.d.gc()), N(P.d.Xb(P.c = P.b++), 146)), R = new HFr(T.c, _.d, m), gl(P.b > 0), P.a.Xb(P.c = --P.b), Gke(P, R), gl(P.b < P.d.gc()), P.d.Xb(P.c = P.b++), R.a = !1, _ = T;
              }
              function k_c(d) {
                var m, _, T, R, P, U;
                for (R = N(pt(d, (Vi(), Kmn)), 12), U = new Lt(d.j); U.a < U.c.c.length;) {
                  for (P = N(Rt(U), 12), T = new Lt(P.g); T.a < T.c.c.length;) return m = N(Rt(T), 17), $b(m, R), P;
                  for (_ = new Lt(P.e); _.a < _.c.c.length;) return m = N(Rt(_), 17), oS(m, R), P;
                }
                return null;
              }
              function w_c(d, m, _) {
                var T, R, P, U, V, J;
                for (J = N($ke(d.a, m), 15).a, _ ? V6r(d.a, zi(J + 1), m) : V6r(d.a, zi(J - 1), m), U = new $j(), R = new ja(Za((_ ? Dm(m) : Nf(m)).a.Jc(), new M())); Cl(R);) T = N(Bc(R), 17), _ ? P = T.d.i : P = T.c.i, ui($ke(d.a, P)) === ui($ke(d.a, m)) && (V = U.a.yc(P, U), V == null);
                return U;
              }
              function CIg(d, m, _) {
                var T, R;
                T = LT(_.q.getTime()), cx(T, 0) < 0 ? (R = xJ - cd(Eli(_J(T), xJ)), R == xJ && (R = 0)) : R = cd(Eli(T, xJ)), m == 1 ? (R = l.Math.min((R + 50) / 100 | 0, 9), Nie(d, 48 + R & Cv)) : m == 2 ? (R = l.Math.min((R + 5) / 10 | 0, 99), Kj(d, R, 2)) : (Kj(d, R, 3), m > 3 && Kj(d, 0, m - 3));
              }
              function TIg(d) {
                var m, _, T, R;
                return ui(pt(d, (Cr(), qwe))) === ui((HK(), $J)) ? !d.e && ui(pt(d, A2t)) !== ui((fqe(), S2t)) : (T = N(pt(d, Pgi), 302), R = is(ts(pt(d, Lgi))) || ui(pt(d, cpt)) === ui((Mdt(), b2t)), m = N(pt(d, bVr), 15).a, _ = d.a.c.length, !R && T != (fqe(), S2t) && (m == 0 || m > _));
              }
              function EIg(d, m) {
                var _, T, R, P, U, V, J;
                for (R = d.Jc(); R.Ob();) for (T = N(R.Pb(), 9), V = new fI(), X0(V, T), d_(V, (Rr(), bc)), Ei(V, (Vi(), Qmn), (Ca(), !0)), U = m.Jc(); U.Ob();) P = N(U.Pb(), 9), J = new fI(), X0(J, P), d_(J, za), Ei(J, Qmn, !0), _ = new Cge(), Ei(_, Qmn, !0), oS(_, V), $b(_, J);
              }
              function IIg(d) {
                var m, _;
                for (_ = 0; _ < d.c.length && !(Zic((Bo(_, d.c.length), N(d.c[_], 113))) > 0); _++);
                if (_ > 0 && _ < d.c.length - 1) return _;
                for (m = 0; m < d.c.length && !(Zic((Bo(m, d.c.length), N(d.c[m], 113))) > 0); m++);
                return m > 0 && _ < d.c.length - 1 ? m : d.c.length / 2 | 0;
              }
              function C_c(d, m) {
                var _, T, R, P, U, V, J;
                for (R = 0, U = new Lt(m.a); U.a < U.c.c.length;) for (P = N(Rt(U), 9), R += P.o.b + P.d.a + P.d.d + d.e, T = new ja(Za(Nf(P).a.Jc(), new M())); Cl(T);) _ = N(Bc(T), 17), _.c.i.k == (Pa(), hx) && (J = _.c.i, V = N(pt(J, (Vi(), wp)), 9), R += V.o.b + V.d.a + V.d.d);
                return R;
              }
              function xIg(d, m) {
                var _, T, R, P;
                m.Tg("Min Size Preprocessing", 1), T = _4r(d), Ig(d) && (_ = ($ce(), new Tie(Ig(d))), P = new Fln(Ig(d) ? new Tie(Ig(d)) : null, d), R = s8r(_, P, !1, !0), T.a = l.Math.max(T.a, R.a), T.b = l.Math.max(T.b, R.b)), Gp(d, (Xj(), Rpt), T.a), Gp(d, Bgn, T.b), m.Ug();
              }
              function T_c(d, m) {
                var _, T;
                if (m != d.Cb || d.Db >> 16 != 6 && m) {
                  if (Lqe(d, m)) throw Gt(new Ga(Iht + Ovc(d)));
                  T = null, d.Cb && (T = (_ = d.Db >> 16, _ >= 0 ? k6r(d, T) : d.Cb.Qh(d, -1 - _, null, T))), m && (T = RBe(m, d, 6, T)), T = lFr(d, m, T), T && T.mj();
                } else (d.Db & 4) != 0 && (d.Db & 1) == 0 && sp(d, new eb(d, 1, 6, m, m));
              }
              function Ehn(d, m) {
                var _, T;
                if (m != d.Cb || d.Db >> 16 != 3 && m) {
                  if (Lqe(d, m)) throw Gt(new Ga(Iht + Eyc(d)));
                  T = null, d.Cb && (T = (_ = d.Db >> 16, _ >= 0 ? E6r(d, T) : d.Cb.Qh(d, -1 - _, null, T))), m && (T = RBe(m, d, 12, T)), T = cFr(d, m, T), T && T.mj();
                } else (d.Db & 4) != 0 && (d.Db & 1) == 0 && sp(d, new eb(d, 1, 3, m, m));
              }
              function tUr(d, m) {
                var _, T;
                if (m != d.Cb || d.Db >> 16 != 9 && m) {
                  if (Lqe(d, m)) throw Gt(new Ga(Iht + wbc(d)));
                  T = null, d.Cb && (T = (_ = d.Db >> 16, _ >= 0 ? C6r(d, T) : d.Cb.Qh(d, -1 - _, null, T))), m && (T = RBe(m, d, 9, T)), T = uFr(d, m, T), T && T.mj();
                } else (d.Db & 4) != 0 && (d.Db & 1) == 0 && sp(d, new eb(d, 1, 9, m, m));
              }
              function Wqe(d) {
                var m, _, T, R, P;
                if (T = n5(d), P = d.j, P == null && T) return d.Hk() ? null : T.gk();
                if (wn(T, 159)) {
                  if (_ = T.hk(), _ && (R = _.ti(), R != d.i)) {
                    if (m = N(T, 159), m.lk()) try {
                      d.g = R.qi(m, P);
                    } catch (U) {
                      if (U = jf(U), wn(U, 80)) d.g = null;else throw Gt(U);
                    }
                    d.i = R;
                  }
                  return d.g;
                }
                return null;
              }
              function E_c(d) {
                var m;
                return m = new vr(), fr(m, new q3e(new sr(d.c, d.d), new sr(d.c + d.b, d.d))), fr(m, new q3e(new sr(d.c, d.d), new sr(d.c, d.d + d.a))), fr(m, new q3e(new sr(d.c + d.b, d.d + d.a), new sr(d.c + d.b, d.d))), fr(m, new q3e(new sr(d.c + d.b, d.d + d.a), new sr(d.c, d.d + d.a))), m;
              }
              function AIg(d) {
                var m, _, T, R;
                for (T = d.a.d.j, R = d.c.d.j, _ = new Lt(d.i.d); _.a < _.c.c.length;) m = N(Rt(_), 70), Ei(m, (Cr(), fRe), null);
                T == (Rr(), qa) ? mJ(d, qa, (Q9(), Lze), d.a) : R == qa ? mJ(d, qa, (Q9(), Nze), d.c) : T == Ol ? mJ(d, Ol, (Q9(), Nze), d.a) : R == Ol && mJ(d, Ol, (Q9(), Lze), d.c);
              }
              function RIg(d) {
                var m, _, T;
                if (d == null) return uM;
                try {
                  return I0(d);
                } catch (R) {
                  if (R = jf(R), wn(R, 101)) return m = R, T = Bce(i2(d)) + "@" + (_ = (uJ(), n6r(d) >>> 0), _.toString(16)), okg(sbg(), (OVe(), "Exception during lenientFormat for " + T), m), "<" + T + " threw " + Bce(m.Pm) + ">";
                  throw Gt(R);
                }
              }
              function MIg(d) {
                var m, _, T, R, P, U, V, J, ie;
                for (T = !1, m = 336, _ = 0, P = new Wnc(d.length), V = d, J = 0, ie = V.length; J < ie; ++J) U = V[J], T = T | (Kie(U), !1), R = (Oie(U), U.a), fr(P.a, zu(R)), m &= R.wd(), _ = Ybg(_, R.xd());
                return N(N(Yrc(new Mo(null, dui(new No(t6r(P.a), 16), new w(), m, _)), new gza(d)), 677), 832);
              }
              function DIg(d, m, _, T) {
                var R, P, U, V;
                R = tmc(d, m, _), P = tmc(d, _, m), U = N(Da(d.c, m), 116), V = N(Da(d.c, _), 116), R < P ? new Yce((oU(), nCe), U, V, P - R) : P < R ? new Yce((oU(), nCe), V, U, R - P) : (R != 0 || !(!m.i || !_.i) && T[m.i.c][_.i.c]) && (new Yce((oU(), nCe), U, V, 0), new Yce(nCe, V, U, 0));
              }
              function PIg(d, m, _) {
                var T, R, P, U, V;
                for (_.Tg("Breaking Point Removing", 1), d.a = N(pt(m, (Cr(), QK)), 222), P = new Lt(m.b); P.a < P.c.c.length;) for (R = N(Rt(P), 25), V = new Lt(Xce(R.a)); V.a < V.c.c.length;) U = N(Rt(V), 9), Auc(U) && (T = N(pt(U, (Vi(), afe)), 317), !T.d && gSc(d, T));
                _.Ug();
              }
              function zdt() {
                zdt = K, CRe = new RPt("CANDIDATE_POSITION_LAST_PLACED_RIGHT", 0), b5e = new RPt("CANDIDATE_POSITION_LAST_PLACED_BELOW", 1), Lpt = new RPt("CANDIDATE_POSITION_WHOLE_DRAWING_RIGHT", 2), Ppt = new RPt("CANDIDATE_POSITION_WHOLE_DRAWING_BELOW", 3), q2t = new RPt("WHOLE_DRAWING", 4);
              }
              function LIg(d) {
                var m, _, T, R;
                for (T = new cwe(new Tke(d.b).a); T.b;) _ = AAe(T), R = N(_.jd(), 12), m = N(_.kd(), 9), Ei(m, (Vi(), wp), R), Ei(R, MP, m), Ei(R, T2t, (Ca(), !0)), d_(R, N(pt(m, Q1), 64)), pt(m, Q1), Ei(R.i, (Cr(), mf), (wb(), cKe)), N(pt(tb(R.i), px), 22).Ec((Kk(), Wze));
              }
              function NIg(d) {
                var m, _, T, R, P, U, V;
                for (P = new im(), R = new Lt(d.d.a); R.a < R.c.c.length;) T = N(Rt(R), 124), T.b.a.c.length == 0 && Xg(P, T, P.c.b, P.c);
                if (P.b > 1) for (m = gge((_ = new Fce(), ++d.b, _), d.d), V = Lu(P, 0); V.b != V.d.c;) U = N(Du(V), 124), e6(W9(H9(G9($9(new KB(), 1), 0), m), U));
              }
              function Ihn(d, m) {
                var _, T;
                if (m != d.Cb || d.Db >> 16 != 11 && m) {
                  if (Lqe(d, m)) throw Gt(new Ga(Iht + kUr(d)));
                  T = null, d.Cb && (T = (_ = d.Db >> 16, _ >= 0 ? I6r(d, T) : d.Cb.Qh(d, -1 - _, null, T))), m && (T = RBe(m, d, 10, T)), T = CFr(d, m, T), T && T.mj();
                } else (d.Db & 4) != 0 && (d.Db & 1) == 0 && sp(d, new eb(d, 1, 11, m, m));
              }
              function OIg(d, m, _) {
                var T, R, P, U, V, J;
                if (P = 0, U = 0, d.c) for (J = new Lt(d.d.i.j); J.a < J.c.c.length;) V = N(Rt(J), 12), P += V.e.c.length;else P = 1;
                if (d.d) for (J = new Lt(d.c.i.j); J.a < J.c.c.length;) V = N(Rt(J), 12), U += V.g.c.length;else U = 1;
                return R = sS(eLt(U - P)), T = (_ + m) / 2 + (_ - m) * (.4 * R), T;
              }
              function FIg(d, m) {
                var _, T, R, P, U, V;
                for (m.Tg("Partition postprocessing", 1), T = new Lt(d.b); T.a < T.c.c.length;) for (_ = N(Rt(T), 25), P = new Lt(_.a); P.a < P.c.c.length;) for (R = N(Rt(P), 9), V = new Lt(R.j); V.a < V.c.c.length;) U = N(Rt(V), 12), is(ts(pt(U, (Vi(), Qmn)))) && Jut(V);
                m.Ug();
              }
              function BIg(d) {
                fwe();
                var m, _;
                if (d.Gc((Rr(), n1))) throw Gt(new Ga("Port sides must not contain UNDEFINED"));
                switch (d.gc()) {
                  case 1:
                    return _2t;
                  case 2:
                    return m = d.Gc(bc) && d.Gc(za), _ = d.Gc(qa) && d.Gc(Ol), m || _ ? Umn : Bmn;
                  case 3:
                    return Fmn;
                  case 4:
                    return Omn;
                  default:
                    return null;
                }
              }
              function I_c(d, m, _) {
                return Gqe(), Vci(d, m) && Vci(d, _) ? !1 : sdi(new sr(d.c, d.d), new sr(d.c + d.b, d.d), m, _) || sdi(new sr(d.c + d.b, d.d), new sr(d.c + d.b, d.d + d.a), m, _) || sdi(new sr(d.c + d.b, d.d + d.a), new sr(d.c, d.d + d.a), m, _) || sdi(new sr(d.c, d.d + d.a), new sr(d.c, d.d), m, _);
              }
              function nUr(d, m) {
                var _, T, R, P;
                if (!d.dc()) {
                  for (_ = 0, T = d.gc(); _ < T; ++_) if (P = td(d.Xb(_)), P == null ? m == null : Eo(P.substr(0, 3), "!##") ? m != null && (R = m.length, !Eo(P.substr(P.length - R, R), m) || P.length != m.length + 3) && !Eo(yle, m) : Eo(P, Upi) && !Eo(yle, m) || Eo(P, m)) return !0;
                }
                return !1;
              }
              function UIg(d, m, _, T) {
                var R, P, U, V, J, ie;
                for (U = d.j.c.length, J = gi(ZNg, P8r, 318, U, 0, 1), V = 0; V < U; V++) P = N(Fr(d.j, V), 12), P.p = V, J[V] = XTg(zvc(P), _, T);
                for (dxg(d, J, _, m, T), ie = new Xl(), R = 0; R < J.length; R++) J[R] && oh(ie, N(Fr(d.j, R), 12), J[R]);
                ie.f.c + ie.i.c != 0 && (Ei(d, (Vi(), Jht), ie), S1g(d, J));
              }
              function $Ig(d, m, _) {
                var T, R, P;
                for (R = new Lt(d.a.b); R.a < R.c.c.length;) if (T = N(Rt(R), 60), P = yAe(T), P && P.k == (Pa(), mv)) switch (N(pt(P, (Vi(), Q1)), 64).g) {
                  case 4:
                    P.n.a = m.a;
                    break;
                  case 2:
                    P.n.a = _.a - (P.o.a + P.d.c);
                    break;
                  case 1:
                    P.n.b = m.b;
                    break;
                  case 3:
                    P.n.b = _.b - (P.o.b + P.d.a);
                }
              }
              function HIg(d, m, _) {
                var T, R, P;
                for (_.Tg("Processor determine the height for each level", 1), d.a = m.b.b == 0 ? 1 : m.b.b, R = null, T = Lu(m.b, 0); !R && T.b != T.d.c;) P = N(Du(T), 40), is(ts(pt(P, (Sm(), yre)))) && (R = P);
                R && fyc(d, K9(zt(Vt(xgn, 1), Ipn, 40, 0, [R])), _, N(pt(m, (z1(), gfe)), 86)), _.Ug();
              }
              function WIg(d) {
                var m, _, T, R, P, U;
                for (T = (xie(), P = new lut(), P), mNt(T, d), _ = new el((!d.a && (d.a = new Bi(vd, d, 10, 11)), d.a)); _.e != _.i.gc();) m = N(ll(_), 26), U = (R = new lut(), R), Ihn(U, T), pge(U, m.g, m.f), dqe(U, m.k), l3(U, m.i, m.j), Pu((!T.a && (T.a = new Bi(vd, T, 10, 11)), T.a), U), mNt(U, m);
                return T;
              }
              function GIg(d, m, _) {
                var T, R, P, U, V;
                return R = N(Zi(m, (vhn(), YKr)), 15), !R && (R = zi(0)), P = N(Zi(_, YKr), 15), !P && (P = zi(0)), R.a > P.a ? -1 : R.a < P.a ? 1 : d.a && (T = Up(m.j, _.j), T != 0 || (T = Up(m.i, _.i), T != 0)) ? T : (U = m.g * m.f, V = _.g * _.f, Up(U, V));
              }
              function jIg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge;
                if (++d.e, J = d.d == null ? 0 : d.d.length, m > J) {
                  for (ae = d.d, d.d = gi(bXr, OHr, 67, 2 * J + 4, 0, 1), P = 0; P < J; ++P) if (ie = ae[P], ie) for (T = ie.g, ge = ie.i, V = 0; V < ge; ++V) R = N(T[V], 136), U = dFr(d, R.yi()), _ = d.d[U], !_ && (_ = d.d[U] = d.bk()), _.Ec(R);
                  return !0;
                } else return !1;
              }
              function VIg(d, m, _) {
                var T, R, P, U, V, J;
                if (R = _, P = R.Jk(), jK(d.e, P)) {
                  if (P.Qi()) {
                    for (T = N(d.g, 122), U = 0; U < d.i; ++U) if (V = T[U], lp(V, R) && U != m) throw Gt(new Ga(n2t));
                  }
                } else for (J = QA(d.e.Ah(), P), T = N(d.g, 122), U = 0; U < d.i; ++U) if (V = T[U], J.$l(V.Jk())) throw Gt(new Ga(a2t));
                Adt(d, m, _);
              }
              function x_c(d, m) {
                var _, T, R, P, U, V;
                for (_ = N(pt(m, (Vi(), XK)), 22), U = N(Ip((ldi(), rm), _), 22), V = N(Ip(Yd, _), 22), P = U.Jc(); P.Ob();) if (T = N(P.Pb(), 22), !N(Ip(d.b, T), 16).dc()) return !1;
                for (R = V.Jc(); R.Ob();) if (T = N(R.Pb(), 22), !N(Ip(d.b, T), 16).dc()) return !1;
                return !0;
              }