function lbc(d) {
                switch (d.g) {
                  case 0:
                    return new lqa();
                  case 1:
                    return new hqa();
                  case 3:
                    return new _Ja();
                  case 4:
                    return new dcn();
                  case 5:
                    return new znc();
                  case 6:
                    return new mqa();
                  case 2:
                    return new pqa();
                  case 7:
                    return new iqa();
                  case 8:
                    return new tqa();
                  default:
                    throw Gt(new Ga("No implementation is available for the layerer " + (d.f != null ? d.f : "" + d.g)));
                }
              }
              function mAg(d, m, _, T) {
                var R, P, U, V, J;
                for (R = !1, P = !1, V = new Lt(T.j); V.a < V.c.c.length;) U = N(Rt(V), 12), ui(pt(U, (Vi(), wp))) === ui(_) && (U.g.c.length == 0 ? U.e.c.length == 0 || (R = !0) : P = !0);
                return J = 0, R && R ^ P ? J = _.j == (Rr(), qa) ? -d.e[T.c.p][T.p] : m - d.e[T.c.p][T.p] : P && R ^ P ? J = d.e[T.c.p][T.p] + 1 : R && P && (J = _.j == (Rr(), qa) ? 0 : m / 2), J;
              }
              function Pui(d, m, _, T, R, P, U, V) {
                var J, ie, ae;
                for (J = 0, m != null && (J ^= yJ(m.toLowerCase())), _ != null && (J ^= yJ(_)), T != null && (J ^= yJ(T)), U != null && (J ^= yJ(U)), V != null && (J ^= yJ(V)), ie = 0, ae = P.length; ie < ae; ie++) J ^= yJ(P[ie]);
                d ? J |= 256 : J &= -257, R ? J |= 16 : J &= -17, this.f = J, this.i = m == null ? null : (ma(m), m), this.a = _, this.d = T, this.j = P, this.g = U, this.e = V;
              }
              function _Ur(d, m, _) {
                var T, R;
                switch (R = null, m.g) {
                  case 1:
                    R = (uD(), Pmi);
                    break;
                  case 2:
                    R = (uD(), Lmi);
                }
                switch (T = null, _.g) {
                  case 1:
                    T = (uD(), sGr);
                    break;
                  case 2:
                    T = (uD(), rGr);
                    break;
                  case 3:
                    T = (uD(), oGr);
                    break;
                  case 4:
                    T = (uD(), aGr);
                }
                return R && T ? rBe(d.j, new Uqa(new j1(zt(Vt($Ng, 1), da, 178, 0, [N(zu(R), 178), N(zu(T), 178)])))) : ($o(), $o(), lS);
              }
              function gAg(d) {
                var m, _, T;
                switch (m = N(pt(d, (Cr(), Vze)), 8), Ei(d, Vze, new sr(m.b, m.a)), N(pt(d, wW), 256).g) {
                  case 1:
                    Ei(d, wW, (Yj(), Ygn));
                    break;
                  case 2:
                    Ei(d, wW, (Yj(), zgn));
                    break;
                  case 3:
                    Ei(d, wW, (Yj(), K2t));
                    break;
                  case 4:
                    Ei(d, wW, (Yj(), Y2t));
                }
                (d.q ? d.q : ($o(), $o(), iV))._b(Zwe) && (_ = N(pt(d, Zwe), 8), T = _.a, _.a = _.b, _.b = T);
              }
              function ubc(d, m, _, T, R, P) {
                if (this.b = _, this.d = R, d >= m.length) throw Gt(new eA("Greedy SwitchDecider: Free layer not in graph."));
                this.c = m[d], this.e = new KPt(T), Bci(this.e, this.c, (Rr(), za)), this.i = new KPt(T), Bci(this.i, this.c, bc), this.f = new _rc(this.c), this.a = !P && R.i && !R.s && this.c[0].k == (Pa(), mv), this.a && O1g(this, d, m.length);
              }
              function dbc(d, m) {
                var _, T, R, P, U, V;
                P = !d.B.Gc((YL(), dOt)), U = d.B.Gc(Dvi), d.a = new Kpc(U, P, d.c), d.n && W3r(d.a.n, d.n), Esi(d.g, (lU(), lA), d.a), m || (T = new Ldt(1, P, d.c), T.n.a = d.k, lBe(d.p, (Rr(), qa), T), R = new Ldt(1, P, d.c), R.n.d = d.k, lBe(d.p, Ol, R), V = new Ldt(0, P, d.c), V.n.c = d.k, lBe(d.p, za, V), _ = new Ldt(0, P, d.c), _.n.b = d.k, lBe(d.p, bc, _));
              }
              function fAg(d) {
                var m, _, T;
                switch (m = N(pt(d.d, (Cr(), QK)), 222), m.g) {
                  case 2:
                    _ = rNg(d);
                    break;
                  case 3:
                    _ = (T = new vr(), yf(zh(nA(E0(E0(new Mo(null, new No(d.d.b, 16)), new kie()), new Dce()), new rJ()), new qB()), new DKa(T)), T);
                    break;
                  default:
                    throw Gt(new cC("Compaction not supported for " + m + " edges."));
                }
                xDg(d, _), By(new CK(d.g), new xKa(d));
              }
              function vAg(d, m) {
                var _, T, R, P, U, V, J;
                if (m.Tg("Process directions", 1), _ = N(pt(d, (z1(), gfe)), 86), _ != (wv(), Z7)) for (R = Lu(d.b, 0); R.b != R.d.c;) {
                  switch (T = N(Du(R), 40), V = N(pt(T, (Sm(), H2t)), 15).a, J = N(pt(T, W2t), 15).a, _.g) {
                    case 4:
                      J *= -1;
                      break;
                    case 1:
                      P = V, V = J, J = P;
                      break;
                    case 2:
                      U = V, V = -J, J = U;
                  }
                  Ei(T, H2t, zi(V)), Ei(T, W2t, zi(J));
                }
                m.Ug();
              }
              function _Ag(d) {
                var m, _, T, R, P, U, V, J;
                for (J = new xcc(), V = new Lt(d.a); V.a < V.c.c.length;) if (U = N(Rt(V), 9), U.k != (Pa(), mv)) {
                  for (TEg(J, U, new Jb()), P = new ja(Za(Dm(U).a.Jc(), new M())); Cl(P);) if (R = N(Bc(P), 17), !(R.c.i.k == mv || R.d.i.k == mv)) for (T = Lu(R.a, 0); T.b != T.d.c;) _ = N(Du(T), 8), m = _, Udt(J, new FVe(m.a, m.b));
                }
                return J;
              }
              function Lui() {
                Lui = K, MKr = new kp(spi), RKr = (yut(), z2t), AKr = new io(cpi, RKr), xKr = (OLt(), qgn), jPc = new io(iHr, xKr), IKr = (aNt(), rvi), GPc = new io(rHr, IKr), $Pc = new io(opi, null), EKr = (vLt(), jgn), WPc = new io(api, EKr), TKr = (zcn(), tvi), OPc = new io(sHr, TKr), FPc = new io(oHr, (Ca(), !1)), BPc = new io(aHr, zi(64)), UPc = new io(cHr, !0), HPc = ivi;
              }
              function hbc(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge;
                for (d.p = 1, R = d.c, ge = new $j(), ae = Nge(d, (zk(), uA)).Jc(); ae.Ob();) for (ie = N(ae.Pb(), 12), T = new Lt(ie.g); T.a < T.c.c.length;) _ = N(Rt(T), 17), J = _.d.i, d != J && (P = J.c, P.p <= R.p && (U = R.p + 1, U == m.b.c.length ? (V = new hI(m), V.p = U, fr(m.b, V), w_(J, V)) : (V = N(Fr(m.b, U), 25), w_(J, V)), ge.a.yc(J, ge)));
                return ge;
              }
              function pbc(d) {
                switch (d.g) {
                  case 0:
                    return new o3r();
                  case 1:
                    return new oqa();
                  case 2:
                    return new aqa();
                  case 3:
                    return new nqa();
                  case 4:
                    return new pec();
                  case 5:
                    return new gec();
                  case 6:
                    return new mec();
                  case 7:
                    return new rqa();
                  case 8:
                    return new sqa();
                  default:
                    throw Gt(new Ga("No implementation is available for the cycle breaker " + (d.f != null ? d.f : "" + d.g)));
                }
              }
              function bAg(d, m) {
                var _, T;
                if (_ = N(pt(d, (Sm(), ffi)), 16), !_ || _.gc() < 1) return null;
                if (_.gc() == 1) return N(_.Xb(0), 40);
                switch (T = null, m.g) {
                  case 2:
                    T = N(JN(aBe(_.Mc(), new uHa())), 40);
                    break;
                  case 1:
                    T = N(JN(zke(_.Mc(), new oHa())), 40);
                    break;
                  case 4:
                    T = N(JN(aBe(_.Mc(), new aHa())), 40);
                    break;
                  case 3:
                    T = N(JN(zke(_.Mc(), new cHa())), 40);
                }
                return T;
              }
              function mbc(d) {
                var m, _, T, R, P, U;
                if (d.a == null) if (d.a = gi(vM, dU, 30, d.c.b.c.length, 16, 1), d.a[0] = !1, gp(d.c, (Cr(), zgi))) for (T = N(pt(d.c, zgi), 16), _ = T.Jc(); _.Ob();) m = N(_.Pb(), 15).a, m > 0 && m < d.a.length && (d.a[m] = !1);else for (U = new Lt(d.c.b), U.a < U.c.c.length && Rt(U), R = 1; U.a < U.c.c.length;) P = N(Rt(U), 25), d.a[R++] = nIg(P);
              }
              function Xj() {
                Xj = K, Apt = new kp("additionalHeight"), eKe = new kp("drawingHeight"), _5e = new kp("drawingWidth"), Bgn = new kp("minHeight"), Rpt = new kp("minWidth"), Ugn = new kp("rows"), iCe = new kp("targetWidth"), qfi = new Zm("minRowIncrease", 0), QDc = new Zm("maxRowIncrease", 0), Vfi = new Zm("minRowDecrease", 0), ZDc = new Zm("maxRowDecrease", 0);
              }
              function gbc(d, m) {
                var _, T, R, P;
                switch (R = d.b, m) {
                  case 1:
                    {
                      d.b |= 1, d.b |= 4, d.b |= 8;
                      break;
                    }
                  case 2:
                    {
                      d.b |= 2, d.b |= 4, d.b |= 8;
                      break;
                    }
                  case 4:
                    {
                      d.b |= 1, d.b |= 2, d.b |= 4, d.b |= 8;
                      break;
                    }
                  case 3:
                    {
                      d.b |= 16, d.b |= 8;
                      break;
                    }
                  case 0:
                    {
                      d.b |= 32, d.b |= 16, d.b |= 8, d.b |= 1, d.b |= 2, d.b |= 4;
                      break;
                    }
                }
                if (d.b != R && d.c) for (T = new el(d.c); T.e != T.i.gc();) P = N(ll(T), 471), _ = WL(P), bwe(_, m);
              }
              function fbc(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                for (R = !1, U = m, V = 0, J = U.length; V < J; ++V) P = U[V], is((Ca(), !!P.e)) && !N(Fr(d.b, P.e.p), 218).s && (R = R | (ie = P.e, ae = N(Fr(d.b, ie.p), 218), ge = ae.e, Ie = rQa(_, ge.length), $e = ge[Ie][0], $e.k == (Pa(), mv) ? ge[Ie] = XIg(P, ge[Ie], _ ? (Rr(), za) : (Rr(), bc)) : ae.c.kg(ge, _), ot = vNt(d, ae, _, T), uUr(ae.e, ae.o, _), ot));
                return R;
              }
              function vbc(d, m) {
                var _, T, R, P, U;
                for (P = (!m.a && (m.a = new Bi(vd, m, 10, 11)), m.a).i, R = new el((!m.a && (m.a = new Bi(vd, m, 10, 11)), m.a)); R.e != R.i.gc();) T = N(ll(R), 26), ui(Zi(T, (Dd(), TRe))) !== ui((HK(), Gpt)) && (U = N(Zi(m, cCe), 144), _ = N(Zi(T, cCe), 144), (U == _ || U && xBr(U, _)) && (!T.a && (T.a = new Bi(vd, T, 10, 11)), T.a).i != 0 && (P += vbc(d, T)));
                return P;
              }
              function yAg(d) {
                var m, _, T, R, P;
                for (P = new iA(d.a.c.length), R = new Lt(d.a); R.a < R.c.c.length;) {
                  switch (T = N(Rt(R), 9), _ = N(pt(T, (Cr(), t1)), 165), m = null, _.g) {
                    case 1:
                    case 2:
                      m = (ile(), cRe);
                      break;
                    case 3:
                    case 4:
                      m = (ile(), Uze);
                  }
                  m ? (Ei(T, (Vi(), Xmn), (ile(), cRe)), m == Uze ? Ahn(T, _, (zk(), DP)) : m == cRe && Ahn(T, _, (zk(), uA))) : Wa(P.c, T);
                }
                return P;
              }
              function SAg(d) {
                var m, _, T, R, P, U, V;
                for (T = 0, V = 0, U = new Lt(d.d); U.a < U.c.c.length;) P = N(Rt(U), 107), R = N(IP(zh(new Mo(null, new No(P.j, 16)), new Yxe()), GL(new it(), new je(), new lt(), zt(Vt(hM, 1), Qi, 130, 0, [(v3(), dM)]))), 16), _ = null, T <= V ? (_ = (Rr(), qa), T += R.gc()) : V < T && (_ = (Rr(), Ol), V += R.gc()), m = _, yf(nA(R.Mc(), new kK()), new NKa(m));
              }
              function kAg(d, m) {
                var _;
                return _ = new Ti(), m && NT(_, N(Da(d.a, mOt), 105)), wn(m, 276) && NT(_, N(Da(d.a, gOt), 105)), wn(m, 362) ? (NT(_, N(Da(d.a, i1), 105)), _) : (wn(m, 84) && NT(_, N(Da(d.a, mu), 105)), wn(m, 206) ? (NT(_, N(Da(d.a, vd), 105)), _) : wn(m, 193) ? (NT(_, N(Da(d.a, QL), 105)), _) : (wn(m, 271) && NT(_, N(Da(d.a, gv), 105)), _));
              }
              function wAg(d) {
                var m, _, T, R, P, U, V, J;
                for (d.b = new dvc(new j1((Rr(), zt(Vt(hk, 1), CE, 64, 0, [n1, qa, bc, Ol, za]))), new j1((Mge(), zt(Vt(Hmi, 1), Qi, 368, 0, [ofe, pre, sfe])))), U = zt(Vt(hk, 1), CE, 64, 0, [n1, qa, bc, Ol, za]), V = 0, J = U.length; V < J; ++V) for (P = U[V], _ = zt(Vt(Hmi, 1), Qi, 368, 0, [ofe, pre, sfe]), T = 0, R = _.length; T < R; ++T) m = _[T], PCg(d.b, P, m, new vr());
              }
              function _bc(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge;
                if (U = N(N(Ip(d.r, m), 22), 83), V = d.u.Gc((AP(), Tre)), _ = d.u.Gc(zpt), T = d.u.Gc(qpt), ie = d.u.Gc(I5e), ge = d.B.Gc((YL(), ofn)), ae = !_ && !T && (ie || U.gc() == 2), Sxg(d, m), R = null, J = null, V) {
                  for (P = U.Jc(), R = N(P.Pb(), 115), J = R; P.Ob();) J = N(P.Pb(), 115);
                  R.d.b = 0, J.d.c = 0, ae && !R.a && (R.d.c = 0);
                }
                ge && (R0g(U), V && (R.d.b = 0, J.d.c = 0));
              }
              function bbc(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge;
                if (U = N(N(Ip(d.r, m), 22), 83), V = d.u.Gc((AP(), Tre)), _ = d.u.Gc(zpt), T = d.u.Gc(qpt), J = d.u.Gc(I5e), ge = d.B.Gc((YL(), ofn)), ie = !_ && !T && (J || U.gc() == 2), URg(d, m), ae = null, R = null, V) {
                  for (P = U.Jc(), ae = N(P.Pb(), 115), R = ae; P.Ob();) R = N(P.Pb(), 115);
                  ae.d.d = 0, R.d.a = 0, ie && !ae.a && (ae.d.a = 0);
                }
                ge && (M0g(U), V && (ae.d.d = 0, R.d.a = 0));
              }
              function ybc(d, m, _) {
                var T, R, P, U, V, J, ie, ae;
                if (R = m.k, m.p >= 0) return !1;
                if (m.p = _.b, fr(_.e, m), R == (Pa(), ev) || R == hx) {
                  for (U = new Lt(m.j); U.a < U.c.c.length;) for (P = N(Rt(U), 12), ae = (T = new Lt(new N3e(P).a.g), new ONr(T)); Y0(ae.a);) if (ie = N(Rt(ae.a), 17).d, V = ie.i, J = V.k, m.c != V.c && (J == ev || J == hx) && ybc(d, V, _)) return !0;
                }
                return !0;
              }
              function Lhn(d) {
                var m;
                return (d.Db & 64) != 0 ? O4r(d) : (m = new XB(O4r(d)), m.a += " (changeable: ", cJ(m, (d.Bb & n6) != 0), m.a += ", volatile: ", cJ(m, (d.Bb & nre) != 0), m.a += ", transient: ", cJ(m, (d.Bb & xwe) != 0), m.a += ", defaultValueLiteral: ", Rw(m, d.j), m.a += ", unsettable: ", cJ(m, (d.Bb & pD) != 0), m.a += ", derived: ", cJ(m, (d.Bb & mW) != 0), m.a += ")", m.a);
              }
              function CAg(d, m) {
                var _, T, R, P, U;
                return R = m.ni(d.a), R && (T = (!R.b && (R.b = new e2((Uo(), pk), J1, R)), R.b), _ = td(uU(T, Hy)), _ != null && (P = _.lastIndexOf("#"), U = P == -1 ? eFr(d, m.hk(), _) : P == 0 ? yLt(d, null, (Qa(1, _.length + 1), _.substr(1))) : yLt(d, (ty(0, P, _.length), _.substr(0, P)), (Qa(P + 1, _.length + 1), _.substr(P + 1))), wn(U, 159))) ? N(U, 159) : null;
              }
              function TAg(d, m) {
                var _, T, R, P, U;
                return T = m.ni(d.a), T && (_ = (!T.b && (T.b = new e2((Uo(), pk), J1, T)), T.b), P = td(uU(_, Bpi)), P != null && (R = P.lastIndexOf("#"), U = R == -1 ? eFr(d, m.hk(), P) : R == 0 ? yLt(d, null, (Qa(1, P.length + 1), P.substr(1))) : yLt(d, (ty(0, R, P.length), P.substr(0, R)), (Qa(R + 1, P.length + 1), P.substr(R + 1))), wn(U, 159))) ? N(U, 159) : null;
              }
              function EAg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie;
                for (m.Tg("Restoring reversed edges", 1), J = new Lt(d.b); J.a < J.c.c.length;) for (V = N(Rt(J), 25), ae = new Lt(V.a); ae.a < ae.c.c.length;) for (ie = N(Rt(ae), 9), Ie = new Lt(ie.j); Ie.a < Ie.c.c.length;) for (ge = N(Rt(Ie), 12), U = cW(ge.g), T = U, R = 0, P = T.length; R < P; ++R) _ = T[R], is(ts(pt(_, (Vi(), PJ)))) && IJ(_, !1);
                m.Ug();
              }
              function IAg(d, m, _, T) {
                var R, P, U, V, J;
                for (J = gi(Eb, lr, 108, (Rr(), zt(Vt(hk, 1), CE, 64, 0, [n1, qa, bc, Ol, za])).length, 0, 2), P = zt(Vt(hk, 1), CE, 64, 0, [n1, qa, bc, Ol, za]), U = 0, V = P.length; U < V; ++U) R = P[U], J[R.g] = gi(Eb, Pw, 30, d.c[R.g], 15, 1);
                return Igc(J, d, qa), Igc(J, d, Ol), Yli(J, d, qa, m, _, T), Yli(J, d, bc, m, _, T), Yli(J, d, Ol, m, _, T), Yli(J, d, za, m, _, T), J;
              }
              function xAg(d, m, _) {
                if (sx(d.a, m)) {
                  if (YB(N(Da(d.a, m), 47), _)) return 1;
                } else oh(d.a, m, new Qf());
                if (sx(d.a, _)) {
                  if (YB(N(Da(d.a, _), 47), m)) return -1;
                } else oh(d.a, _, new Qf());
                if (sx(d.b, m)) {
                  if (YB(N(Da(d.b, m), 47), _)) return -1;
                } else oh(d.b, m, new Qf());
                if (sx(d.b, _)) {
                  if (YB(N(Da(d.b, _), 47), m)) return 1;
                } else oh(d.b, _, new Qf());
                return 0;
              }
              function AAg(d) {
                var m, _, T, R, P, U;
                d.q == (wb(), uV) || d.q == SI || (R = d.f.n.d + Xln(N(Mw(d.b, (Rr(), qa)), 127)) + d.c, m = d.f.n.a + Xln(N(Mw(d.b, Ol), 127)) + d.c, T = N(Mw(d.b, bc), 127), U = N(Mw(d.b, za), 127), P = l.Math.max(0, T.n.d - R), P = l.Math.max(P, U.n.d - R), _ = l.Math.max(0, T.n.a - m), _ = l.Math.max(_, U.n.a - m), T.n.d = P, U.n.d = P, T.n.a = _, U.n.a = _);
              }
              function bUr(d, m, _, T) {
                var R, P, U, V, J, ie;
                if (_ == null) {
                  for (R = N(d.g, 122), V = 0; V < d.i; ++V) if (U = R[V], U.Jk() == m) return HS(d, U, T);
                }
                return P = (Ak(), N(m, 69).vk() ? N(_, 75) : zj(m, _)), QN(d.e) ? (ie = !YLt(d, m), T = oA(d, P, T), J = m.Hk() ? Fie(d, 3, m, null, _, zqe(d, m, _, wn(m, 103) && (N(m, 19).Bb & dk) != 0), ie) : Fie(d, 1, m, m.gk(), _, -1, ie), T ? T.lj(J) : T = J) : T = oA(d, P, T), T;
              }
              function Sbc() {
                this.b = new $ie(), this.d = new $ie(), this.e = new $ie(), this.c = new $ie(), this.a = new Xl(), this.f = new Xl(), bAe(nb, new UWa(), new $Wa()), bAe(WKr, new ZWa(), new QWa()), bAe(nGr, new JWa(), new eGa()), bAe(iGr, new tGa(), new nGa()), bAe(oNc, new iGa(), new rGa()), bAe(HNg, new HWa(), new WWa()), bAe(jNg, new GWa(), new jWa()), bAe(WNg, new VWa(), new qWa()), bAe(GNg, new zWa(), new KWa()), bAe(zNg, new YWa(), new XWa());
              }
              function Xdt(d, m) {
                var _, T, R, P, U;
                for (d = d == null ? uM : (ma(d), d), R = 0; R < m.length; R++) m[R] = RIg(m[R]);
                for (_ = new tAe(), U = 0, T = 0; T < m.length && (P = d.indexOf("%s", U), P != -1);) _.a += "" + QB(d == null ? uM : (ma(d), d), U, P), ix(_, m[T++]), U = P + 2;
                if (Aac(_, d, U, d.length), T < m.length) {
                  for (_.a += " [", ix(_, m[T++]); T < m.length;) _.a += aA, ix(_, m[T++]);
                  _.a += "]";
                }
                return _.a;
              }
              function yUr(d, m) {
                var _, T, R, P, U, V, J;
                for (_ = 0, J = new Lt(m); J.a < J.c.c.length;) {
                  for (V = N(Rt(J), 12), c9r(d.b, d.d[V.p]), U = 0, R = new P7(V.b); Y0(R.a) || Y0(R.b);) T = N(Y0(R.a) ? Rt(R.a) : Rt(R.b), 17), gsc(T) ? (P = T2r(d, V == T.c ? T.d : T.c), P > d.d[V.p] && (_ += wBr(d.b, P), Uie(d.a, zi(P)))) : ++U;
                  for (_ += d.b.d * U; !put(d.a);) i5r(d.b, N(cBe(d.a), 15).a);
                }
                return _;
              }
              function kbc(d) {
                var m, _, T, R, P, U;
                return P = 0, m = n5(d), m.ik() && (P |= 4), (d.Bb & pD) != 0 && (P |= 2), wn(d, 103) ? (_ = N(d, 19), R = Rk(_), (_.Bb & FT) != 0 && (P |= 32), R && (Tl(Jke(R)), P |= 8, U = R.t, (U > 1 || U == -1) && (P |= 16), (R.Bb & FT) != 0 && (P |= 64)), (_.Bb & dk) != 0 && (P |= nre), P |= n6) : wn(m, 459) ? P |= 512 : (T = m.ik(), T && (T.i & 1) != 0 && (P |= 256)), (d.Bb & 512) != 0 && (P |= 128), P;
              }
              function RAg(d, m) {
                var _;
                return d.f == qvi ? (_ = kge(dC((dD(), by), m)), d.e ? _ == 4 && m != (OBe(), R5e) && m != (OBe(), A5e) && m != (OBe(), zvi) && m != (OBe(), Kvi) : _ == 2) : d.d && (d.d.Gc(m) || d.d.Gc(mBe(dC((dD(), by), m))) || d.d.Gc(GAe((dD(), by), d.b, m))) ? !0 : d.f && nUr((dD(), d.f), rLt(dC(by, m))) ? (_ = kge(dC(by, m)), d.e ? _ == 4 : _ == 2) : !1;
              }
              function MAg(d, m) {
                var _, T, R, P, U, V, J, ie;
                for (P = new vr(), m.b.c.length = 0, _ = N(IP(iBr(new Mo(null, new No(new CK(d.a.b), 1))), GL(new it(), new je(), new lt(), zt(Vt(hM, 1), Qi, 130, 0, [(v3(), dM)]))), 16), R = _.Jc(); R.Ob();) if (T = N(R.Pb(), 15), U = fBr(d.a, T), U.b != 0) for (V = new hI(m), Wa(P.c, V), V.p = T.a, ie = Lu(U, 0); ie.b != ie.d.c;) J = N(Du(ie), 9), w_(J, V);
                Qv(m.b, P);
              }
              function Nui(d) {
                var m, _, T, R, P, U, V;
                for (V = new Xl(), T = new Lt(d.a.b); T.a < T.c.c.length;) m = N(Rt(T), 60), oh(V, m, new vr());
                for (R = new Lt(d.a.b); R.a < R.c.c.length;) for (m = N(Rt(R), 60), m.i = $_, U = m.c.Jc(); U.Ob();) P = N(U.Pb(), 60), N(K0(lC(V.f, P)), 16).Ec(m);
                for (_ = new Lt(d.a.b); _.a < _.c.c.length;) m = N(Rt(_), 60), m.c.$b(), m.c = N(K0(lC(V.f, m)), 16);
                G_c(d);
              }
              function Oui(d) {
                var m, _, T, R, P, U, V;
                for (V = new Xl(), T = new Lt(d.a.b); T.a < T.c.c.length;) m = N(Rt(T), 82), oh(V, m, new vr());
                for (R = new Lt(d.a.b); R.a < R.c.c.length;) for (m = N(Rt(R), 82), m.o = $_, U = m.f.Jc(); U.Ob();) P = N(U.Pb(), 82), N(K0(lC(V.f, P)), 16).Ec(m);
                for (_ = new Lt(d.a.b); _.a < _.c.c.length;) m = N(Rt(_), 82), m.f.$b(), m.f = N(K0(lC(V.f, m)), 16);
                D_c(d);
              }
              function DAg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie;
                for (J = tb(m.a), R = jn(Zn(pt(J, (Cr(), fre)))) * 2, ae = jn(Zn(pt(J, eCe))), ie = l.Math.max(R, ae), P = gi(Eb, Pw, 30, m.f - m.c + 1, 15, 1), T = -ie, _ = 0, V = m.b.Jc(); V.Ob();) U = N(V.Pb(), 9), T += d.a[U.c.p] + ie, P[_++] = T;
                for (T += d.a[m.a.c.p] + ie, P[_++] = T, Ie = new Lt(m.e); Ie.a < Ie.c.c.length;) ge = N(Rt(Ie), 9), T += d.a[ge.c.p] + ie, P[_++] = T;
                return P;
              }
              function PAg(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge, Ie;
                for (Ie = new lJ(new tYa(d)), V = zt(Vt(sV, 1), AJ, 9, 0, [m, _]), J = 0, ie = V.length; J < ie; ++J) for (U = V[J], ge = Idt(U, T).Jc(); ge.Ob();) for (ae = N(ge.Pb(), 12), P = new P7(ae.b); Y0(P.a) || Y0(P.b);) R = N(Y0(P.a) ? Rt(P.a) : Rt(P.b), 17), Uy(R) || (Ie.a.yc(ae, (Ca(), ure)) == null, gsc(R) && tLt(Ie, ae == R.c ? R.d : R.c));
                return zu(Ie), new EP(Ie);
              }
              function LAg(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge;
                return U = N(Zi(_, (Dd(), w5e)), 8), J = U.a, ae = U.b + d, R = l.Math.atan2(ae, J), R < 0 && (R += fle), R += m, R > fle && (R -= fle), V = N(Zi(T, w5e), 8), ie = V.a, ge = V.b + d, P = l.Math.atan2(ge, ie), P < 0 && (P += fle), P += m, P > fle && (P -= fle), x7(), X9(1e-10), l.Math.abs(R - P) <= 1e-10 || R == P || isNaN(R) && isNaN(P) ? 0 : R < P ? -1 : R > P ? 1 : Hce(isNaN(R), isNaN(P));
              }
              function SUr(d, m, _, T) {
                var R, P, U;
                m && (P = jn(Zn(pt(m, (Sm(), FJ)))) + T, U = _ + jn(Zn(pt(m, Rgn))) / 2, Ei(m, H2t, zi(cd(LT(l.Math.round(P))))), Ei(m, W2t, zi(cd(LT(l.Math.round(U))))), m.d.b == 0 || SUr(d, N(Rln((R = Lu(new EK(m).a.d, 0), new eAe(R))), 40), _ + jn(Zn(pt(m, Rgn))) + d.b, T + jn(Zn(pt(m, Jze)))), pt(m, kfi) != null && SUr(d, N(pt(m, kfi), 40), _, T));
              }
              function NAg(d, m) {
                var _, T, R, P;
                if (P = N(Zi(d, (Dd(), ARe)), 64).g - N(Zi(m, ARe), 64).g, P != 0) return P;
                if (_ = N(Zi(d, Cvi), 15), T = N(Zi(m, Cvi), 15), _ && T && (R = _.a - T.a, R != 0)) return R;
                switch (N(Zi(d, ARe), 64).g) {
                  case 1:
                    return Up(d.i, m.i);
                  case 2:
                    return Up(d.j, m.j);
                  case 3:
                    return Up(m.i, d.i);
                  case 4:
                    return Up(m.j, d.j);
                  default:
                    throw Gt(new cC(K8r));
                }
              }
              function kUr(d) {
                var m, _, T;
                return (d.Db & 64) != 0 ? gui(d) : (m = new bO(bHr), _ = d.k, _ ? Fd(Fd((m.a += ' "', m), _), '"') : (!d.n && (d.n = new Bi(i1, d, 1, 7)), d.n.i > 0 && (T = (!d.n && (d.n = new Bi(i1, d, 1, 7)), N(En(d.n, 0), 157)).a, !T || Fd(Fd((m.a += ' "', m), T), '"'))), Fd(uge(Fd(uge(Fd(uge(Fd(uge((m.a += " (", m), d.i), ","), d.j), " | "), d.g), ","), d.f), ")"), m.a);
              }
              function wbc(d) {
                var m, _, T;
                return (d.Db & 64) != 0 ? gui(d) : (m = new bO(yHr), _ = d.k, _ ? Fd(Fd((m.a += ' "', m), _), '"') : (!d.n && (d.n = new Bi(i1, d, 1, 7)), d.n.i > 0 && (T = (!d.n && (d.n = new Bi(i1, d, 1, 7)), N(En(d.n, 0), 157)).a, !T || Fd(Fd((m.a += ' "', m), T), '"'))), Fd(uge(Fd(uge(Fd(uge(Fd(uge((m.a += " (", m), d.i), ","), d.j), " | "), d.g), ","), d.f), ")"), m.a);
              }
              function OAg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                for ($e = -1, ot = 0, ae = m, ge = 0, Ie = ae.length; ge < Ie; ++ge) {
                  for (ie = ae[ge], U = ie, V = 0, J = U.length; V < J; ++V) for (P = U[V], _ = new YBr(d, $e == -1 ? m[0] : m[$e], N(pt(tb(P), (Cr(), oV)), 269), Sgc(P), is(ts(pt(tb(P), Mgi)))), T = 0; T < P.j.c.length; T++) for (R = T + 1; R < P.j.c.length; R++) Brc(_, N(Fr(P.j, T), 12), N(Fr(P.j, R), 12)) > 0 && ++ot;
                  ++$e;
                }
                return ot;
              }
              function FAg(d, m) {
                var _, T, R, P, U;
                for (m == (Cdt(), cfi) && cNt(N(Ip(d.a, (fwe(), _2t)), 16)), R = N(Ip(d.a, (fwe(), _2t)), 16).Jc(); R.Ob();) switch (T = N(R.Pb(), 107), _ = N(Fr(T.j, 0), 113).d.j, P = new EP(T.j), k_(P, new yke()), m.g) {
                  case 2:
                    cui(d, P, _, (Mge(), pre), 1);
                    break;
                  case 1:
                  case 0:
                    U = IIg(P), cui(d, new Bie(P, 0, U), _, (Mge(), pre), 0), cui(d, new Bie(P, U, P.c.length), _, pre, 1);
                }
              }
              function BAg(d) {
                var m, _, T, R, P, U, V;
                for (R = N(pt(d, (Vi(), cfe)), 9), T = d.j, _ = (Bo(0, T.c.length), N(T.c[0], 12)), U = new Lt(R.j); U.a < U.c.c.length;) if (P = N(Rt(U), 12), ui(P) === ui(pt(_, wp))) {
                  P.j == (Rr(), qa) && d.p > R.p ? (d_(P, Ol), P.d && (V = P.o.b, m = P.a.b, P.a.b = V - m)) : P.j == Ol && R.p > d.p && (d_(P, qa), P.d && (V = P.o.b, m = P.a.b, P.a.b = -(V - m)));
                  break;
                }
                return R;
              }
              function wUr(d, m) {
                var _, T, R, P, U, V, J;
                if (m == null || m.length == 0) return null;
                if (R = N(ox(d.a, m), 144), !R) {
                  for (T = (V = new TK(d.b).a.vc().Jc(), new Eke(V)); T.a.Ob();) if (_ = (P = N(T.a.Pb(), 45), N(P.kd(), 144)), U = _.c, J = m.length, Eo(U.substr(U.length - J, J), m) && (m.length == U.length || Fy(U, U.length - m.length - 1) == 46)) {
                    if (R) return null;
                    R = _;
                  }
                  R && uC(d.a, m, R);
                }
                return R;
              }
              function Vqe(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie;
                for (P = new sr(m, _), ae = new Lt(d.a); ae.a < ae.c.c.length;) for (ie = N(Rt(ae), 9), fp(ie.n, P), Ie = new Lt(ie.j); Ie.a < Ie.c.c.length;) for (ge = N(Rt(Ie), 12), R = new Lt(ge.g); R.a < R.c.c.length;) for (T = N(Rt(R), 17), awe(T.a, P), U = N(pt(T, (Cr(), mC)), 78), U && awe(U, P), J = new Lt(T.b); J.a < J.c.c.length;) V = N(Rt(J), 70), fp(V.n, P);
              }
              function UAg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie;
                for (P = new sr(m, _), ae = new Lt(d.a); ae.a < ae.c.c.length;) for (ie = N(Rt(ae), 9), fp(ie.n, P), Ie = new Lt(ie.j); Ie.a < Ie.c.c.length;) for (ge = N(Rt(Ie), 12), R = new Lt(ge.g); R.a < R.c.c.length;) for (T = N(Rt(R), 17), awe(T.a, P), U = N(pt(T, (Cr(), mC)), 78), U && awe(U, P), J = new Lt(T.b); J.a < J.c.c.length;) V = N(Rt(J), 70), fp(V.n, P);
              }
              function Cbc(d) {
                if ((!d.b && (d.b = new ha(mu, d, 4, 7)), d.b).i == 0) throw Gt(new G3e("Edges must have a source."));
                if ((!d.c && (d.c = new ha(mu, d, 5, 8)), d.c).i == 0) throw Gt(new G3e("Edges must have a target."));
                if (!d.b && (d.b = new ha(mu, d, 4, 7)), !(d.b.i <= 1 && (!d.c && (d.c = new ha(mu, d, 5, 8)), d.c.i <= 1))) throw Gt(new G3e("Hyperedges are not supported."));
              }
              function $Ag(d, m) {
                var _, T;
                m.Tg("Partition preprocessing", 1), T = N(IP(zh(new Mo(null, new No(d.a, 16)), new XN()), GL(new it(), new je(), new lt(), zt(Vt(hM, 1), Qi, 130, 0, [(v3(), dM)]))), 16), _ = N(IP(zh(E0(zh(new Mo(null, new No(d.a, 16)), new QH()), new nx()), new pKa(T)), GL(new it(), new je(), new lt(), zt(Vt(hM, 1), Qi, 130, 0, [dM]))), 16), yf(_.Mc(), new JH()), m.Ug();
              }
              function Tbc(d) {
                var m, _, T;
                gp(d, (Cr(), dfe)) && (T = N(pt(d, dfe), 22), !T.dc() && (_ = (m = N(nU(Jk), 10), new d3(m, N(V9(m, m.length), 10), 0)), T.Gc((ywe(), LO)) ? Z9(_, LO) : Z9(_, u6), T.Gc(c5) || Z9(_, c5), T.Gc(c6) ? Z9(_, d6) : T.Gc(eY) ? Z9(_, lV) : T.Gc(l6) && Z9(_, l5), T.Gc(d6) ? Z9(_, c6) : T.Gc(lV) ? Z9(_, eY) : T.Gc(l5) && Z9(_, l6), Ei(d, dfe, _)));
              }
              function Ebc(d, m) {
                var _, T;
                for (this.b = new vr(), this.e = new vr(), this.a = d, this.d = m, Akg(this), OSg(this), this.b.dc() ? this.c = d.c.p : this.c = N(this.b.Xb(0), 9).c.p, this.e.c.length == 0 ? this.f = d.c.p : this.f = N(Fr(this.e, this.e.c.length - 1), 9).c.p, T = N(pt(d, (Vi(), ept)), 16).Jc(); T.Ob();) if (_ = N(T.Pb(), 70), gp(_, (Cr(), sgn))) {
                  this.d = N(pt(_, sgn), 231);
                  break;
                }
              }
              function a2(d, m, _) {
                var T, R, P, U, V, J, ie, ae;
                for (T = N(Da(d.b, m), 47), P = N(Da(d.b, _), 47), R = N(Da(d.g, m), 47), U = N(Da(d.g, _), 47), T.a.yc(_, T), U.a.yc(m, U), ae = P.a.ec().Jc(); ae.Ob();) ie = N(ae.Pb(), 9), T.a.yc(ie, T), Jf(N(Da(d.g, ie), 47), m), aS(N(Da(d.g, ie), 47), R);
                for (J = R.a.ec().Jc(); J.Ob();) V = N(J.Pb(), 9), U.a.yc(V, U), Jf(N(Da(d.b, V), 47), _), aS(N(Da(d.b, V), 47), P);
              }
              function _Nt(d, m, _) {
                var T, R, P, U, V, J, ie, ae;
                for (T = N(Da(d.a, m), 47), P = N(Da(d.a, _), 47), R = N(Da(d.b, m), 47), U = N(Da(d.b, _), 47), T.a.yc(_, T), U.a.yc(m, U), ae = P.a.ec().Jc(); ae.Ob();) ie = N(ae.Pb(), 9), T.a.yc(ie, T), Jf(N(Da(d.b, ie), 47), m), aS(N(Da(d.b, ie), 47), R);
                for (J = R.a.ec().Jc(); J.Ob();) V = N(J.Pb(), 9), U.a.yc(V, U), Jf(N(Da(d.a, V), 47), _), aS(N(Da(d.a, V), 47), P);
              }
              function hW() {
                hW = K;
                var d;
                for (rmn = new LK(1, 1), ami = new LK(1, 10), $ht = new LK(0, 0), K1c = new LK(-1, 1), Y1c = zt(Vt(nRe, 1), lr, 91, 0, [$ht, rmn, new LK(1, 2), new LK(1, 3), new LK(1, 4), new LK(1, 5), new LK(1, 6), new LK(1, 7), new LK(1, 8), new LK(1, 9), ami]), smn = gi(nRe, lr, 91, 32, 0, 1), d = 0; d < smn.length; d++) smn[d] = wln(jj(1, d), 0) ? Yie(jj(1, d)) : edt(Yie(_J(jj(1, d))));
              }
              function Ibc(d, m, _, T, R, P, U) {
                if (d.c = T.Jf().a, d.d = T.Jf().b, R && (d.c += R.Jf().a, d.d += R.Jf().b), d.b = m.Kf().a, d.a = m.Kf().b, !R) _ ? d.c -= U + m.Kf().a : d.c += T.Kf().a + U;else switch (R.$f().g) {
                  case 0:
                  case 2:
                    d.c += R.Kf().a + U + P.a + U;
                    break;
                  case 4:
                    d.c -= U + P.a + U + m.Kf().a;
                    break;
                  case 1:
                    d.c += R.Kf().a + U, d.d -= U + P.b + U + m.Kf().b;
                    break;
                  case 3:
                    d.c += R.Kf().a + U, d.d += R.Kf().b + U + P.b + U;
                }
              }
              function HAg(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                if (P = _, _ < T) for (Ie = ($e = new FLt(d.p), ot = new FLt(d.p), aS($e.e, d.e), $e.q = d.q, $e.r = ot, gun($e), aS(ot.j, d.j), ot.r = $e, gun(ot), new uk($e, ot)), ge = N(Ie.a, 116), ae = N(Ie.b, 116), R = (Bo(P, m.c.length), N(m.c[P], 340)), U = ebc(d, ge, ae, R), ie = _ + 1; ie <= T; ie++) V = (Bo(ie, m.c.length), N(m.c[ie], 340)), J = ebc(d, ge, ae, V), xkg(V, J, R, U) && (R = V, U = J, P = ie);
                return P;
              }
              function WAg(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                for (U = N(En(m, 0), 26), VL(U, 0), qL(U, 0), Ie = new vr(), Wa(Ie.c, U), V = U, P = new JFr(d.a, U.g, U.f, (zdt(), q2t)), $e = 1; $e < m.i; $e++) ot = N(En(m, $e), 26), J = zui(d, CRe, ot, V, P, Ie, _), ie = zui(d, b5e, ot, V, P, Ie, _), ae = zui(d, Lpt, ot, V, P, Ie, _), ge = zui(d, Ppt, ot, V, P, Ie, _), R = _Dg(d, J, ie, ae, ge, ot, V, T), VL(ot, R.d), qL(ot, R.e), trg(R, q2t), P = R, V = ot, Wa(Ie.c, ot);
                return P;
              }
              function GAg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie;
                if (ae = null, Ie = m, ge = tdc(d, jac(_), Ie), dqe(ge, PK(Ie, yW)), U = Ige(Ie, kHr), T = new Cec(d, ge), ivc(T.a, T.b, U), V = Ige(Ie, Epi), R = new Tec(d, ge), rvc(R.a, R.b, V), (!ge.b && (ge.b = new ha(mu, ge, 4, 7)), ge.b).i == 0 || (!ge.c && (ge.c = new ha(mu, ge, 5, 8)), ge.c).i == 0) throw P = PK(Ie, yW), J = zCc + P, ie = J + Tze, Gt(new nW(ie));
                return mhn(Ie, ge), XLg(d, Ie, ge), ae = tli(d, Ie, ge), ae;
              }
              function jAg(d, m) {
                var _, T, R, P, U, V, J;
                for (R = gi(nd, lh, 30, d.e.a.c.length, 15, 1), U = new Lt(d.e.a); U.a < U.c.c.length;) P = N(Rt(U), 124), R[P.d] += P.b.a.c.length;
                for (V = ZPt(m); V.b != 0;) for (P = N(V.b == 0 ? null : (gl(V.b != 0), m3(V, V.a.a)), 124), T = bBe(new Lt(P.g.a)); T.Ob();) _ = N(T.Pb(), 217), J = _.e, J.e = l.Math.max(J.e, P.e + _.a), --R[J.d], R[J.d] == 0 && Xg(V, J, V.c.b, V.c);
              }
              function xbc(d) {
                var m, _, T, R, P, U, V, J, ie, ae, ge;
                for (_ = Gb, R = Ph, V = new Lt(d.e.a); V.a < V.c.c.length;) P = N(Rt(V), 124), R = l.Math.min(R, P.e), _ = l.Math.max(_, P.e);
                for (m = gi(nd, lh, 30, _ - R + 1, 15, 1), U = new Lt(d.e.a); U.a < U.c.c.length;) P = N(Rt(U), 124), P.e -= R, ++m[P.e];
                if (T = 0, d.k != null) for (ie = d.k, ae = 0, ge = ie.length; ae < ge && (J = ie[ae], m[T++] += J, m.length != T); ++ae);
                return m;
              }