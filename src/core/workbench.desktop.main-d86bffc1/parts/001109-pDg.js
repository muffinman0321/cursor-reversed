function pDg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At;
                if (!_.dc()) {
                  for (V = 0, Ie = 0, T = _.Jc(), ot = N(T.Pb(), 15).a; V < m.f;) {
                    if (V == ot && (Ie = 0, T.Ob() ? ot = N(T.Pb(), 15).a : ot = m.f + 1), V != Ie) {
                      for (At = N(Fr(d.b, V), 25), $e = N(Fr(d.b, Ie), 25), yt = Xce(At.a), ge = new Lt(yt); ge.a < ge.c.c.length;) if (ae = N(Rt(ge), 9), Xie(ae, $e.a.c.length, $e), Ie == 0) for (U = Xce(Nf(ae)), P = new Lt(U); P.a < P.c.c.length;) R = N(Rt(P), 17), IJ(R, !0), Ei(d, (Vi(), c5e), (Ca(), !0)), $yc(d, R, 1);
                    }
                    ++Ie, ++V;
                  }
                  for (J = new Hb(d.b, 0); J.b < J.d.gc();) ie = (gl(J.b < J.d.gc()), N(J.d.Xb(J.c = J.b++), 25)), ie.a.c.length == 0 && HL(J);
                }
              }
              function mDg(d, m, _) {
                var T, R, P;
                if (R = N(pt(m, (Cr(), ngn)), 283), R != (Bqe(), Xht)) {
                  switch (_.Tg("Horizontal Compaction", 1), d.a = m, P = new nuc(), T = new Svc((P.d = m, P.c = N(pt(P.d, QK), 222), cAg(P), _Pg(P), fAg(P), P.a)), usg(T, d.b), N(pt(m, gVr), 422).g) {
                    case 1:
                      QZa(T, new Cdc(d.a));
                      break;
                    default:
                      QZa(T, (X3r(), gTc));
                  }
                  switch (R.g) {
                    case 1:
                      qdt(T);
                      break;
                    case 2:
                      qdt(Ghn(T, (wv(), jC)));
                      break;
                    case 3:
                      qdt(ZZa(Ghn(qdt(T), (wv(), jC)), new lk()));
                      break;
                    case 4:
                      qdt(ZZa(Ghn(qdt(T), (wv(), jC)), new wKa(P)));
                      break;
                    case 5:
                      qdt(lsg(T, lIc));
                  }
                  Ghn(T, (wv(), gC)), T.e = !0, dLg(P), _.Ug();
                }
              }
              function gDg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn;
                for (U = m.b, ae = U.o, J = U.d, T = jn(Zn(Qdn(U, (Cr(), o6)))), R = jn(Zn(Qdn(U, vRe))), ie = jn(Zn(Qdn(U, jgi))), V = new _si(), GFr(V, J.d, J.c, J.a, J.b), Ie = IAg(m, T, R, ie), jt = new Lt(m.d); jt.a < jt.c.c.length;) {
                  for (At = N(Rt(jt), 107), ot = At.f.a.ec().Jc(); ot.Ob();) $e = N(ot.Pb(), 341), P = $e.a, ge = C0g($e), _ = (fn = new $L(), wfc($e, $e.c, Ie, fn), Pxg($e, ge, Ie, fn), wfc($e, $e.d, Ie, fn), fn), _ = d.lg($e, ge, _), n2(P.a), aS(P.a, _), yf(new Mo(null, new No(_, 16)), new qJa(ae, V));
                  yt = At.i, yt && (Uxg(At, yt, Ie, R), kn = new BS(yt.g), i6r(ae, V, kn), fp(kn, yt.j), i6r(ae, V, kn));
                }
                GFr(J, V.d, V.c, V.a, V.b);
              }
              function fDg(d, m) {
                Gqe();
                var _, T, R, P, U, V;
                return P = m.c - (d.c + d.b), R = d.c - (m.c + m.b), U = d.d - (m.d + m.a), _ = m.d - (d.d + d.a), T = l.Math.max(R, P), V = l.Math.max(U, _), x7(), X9(bW), (l.Math.abs(T) <= bW || T == 0 || isNaN(T) && isNaN(0) ? 0 : T < 0 ? -1 : T > 0 ? 1 : Hce(isNaN(T), isNaN(0))) >= 0 ^ (X9(bW), (l.Math.abs(V) <= bW || V == 0 || isNaN(V) && isNaN(0) ? 0 : V < 0 ? -1 : V > 0 ? 1 : Hce(isNaN(V), isNaN(0))) >= 0) ? l.Math.max(V, T) : (X9(bW), (l.Math.abs(T) <= bW || T == 0 || isNaN(T) && isNaN(0) ? 0 : T < 0 ? -1 : T > 0 ? 1 : Hce(isNaN(T), isNaN(0))) > 0 ? l.Math.sqrt(V * V + T * T) : -l.Math.sqrt(V * V + T * T));
              }
              function vDg(d) {
                var m, _, T, R;
                R = d.o, Wke(), d.A.dc() || lp(d.A, DWr) ? m = R.b : (d.D ? m = l.Math.max(R.b, Wdt(d.f)) : m = Wdt(d.f), d.A.Gc((o2(), lOt)) && !d.B.Gc((YL(), Ypt)) && (m = l.Math.max(m, Wdt(N(Mw(d.p, (Rr(), bc)), 253))), m = l.Math.max(m, Wdt(N(Mw(d.p, za), 253)))), _ = jdc(d), _ && (m = l.Math.max(m, _.b)), d.A.Gc(uOt) && (d.q == (wb(), uV) || d.q == SI) && (m = l.Math.max(m, Xln(N(Mw(d.b, (Rr(), bc)), 127))), m = l.Math.max(m, Xln(N(Mw(d.b, za), 127))))), is(ts(d.e.Rf().mf((Dd(), oCe)))) ? R.b = l.Math.max(R.b, m) : R.b = m, T = d.f.i, T.d = 0, T.a = m, Vui(d.f);
              }
              function _Dg(d, m, _, T, R, P, U, V) {
                var J, ie, ae, ge;
                switch (J = K9(zt(Vt(l2g, 1), da, 238, 0, [m, _, T, R])), ge = null, d.b.g) {
                  case 1:
                    ge = K9(zt(Vt(oKr, 1), da, 523, 0, [new Kri(), new qri(), new zri()]));
                    break;
                  case 0:
                    ge = K9(zt(Vt(oKr, 1), da, 523, 0, [new zri(), new qri(), new Kri()]));
                    break;
                  case 2:
                    ge = K9(zt(Vt(oKr, 1), da, 523, 0, [new qri(), new Kri(), new zri()]));
                }
                for (ae = new Lt(ge); ae.a < ae.c.c.length;) ie = N(Rt(ae), 523), J.c.length > 1 && (J = ie.Gg(J, d.a, V));
                return J.c.length == 1 ? N(Fr(J, J.c.length - 1), 238) : J.c.length == 2 ? rDg((Bo(0, J.c.length), N(J.c[0], 238)), (Bo(1, J.c.length), N(J.c[1], 238)), U, P) : null;
              }
              function bDg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                R = new cPt(d), P = new Uvc(), T = (mLt(P.n), mLt(P.p), kE(P.c), mLt(P.f), mLt(P.o), kE(P.q), kE(P.d), kE(P.g), kE(P.k), kE(P.e), kE(P.i), kE(P.j), kE(P.r), kE(P.b), Ie = lvc(P, R, null), u_c(P, R), Ie), m && (J = new cPt(m), U = FMg(J), a4r(T, zt(Vt(UKr, 1), da, 524, 0, [U]))), ge = !1, ae = !1, _ && (J = new cPt(_), Bpn in J.a && (ge = DK(J, Bpn).oe().a), t0c in J.a && (ae = DK(J, t0c).oe().a)), ie = sQa(edc(new $3e(), ge), ae), E1g(new DWa(), T, ie), Bpn in R.a && Y9(R, Bpn, null), (ge || ae) && (V = new H3e(), iyc(ie, V, ge, ae), Y9(R, Bpn, V)), $e = new lXa(P), Ahc(new Ioi(T), $e), ot = new uXa(P), Ahc(new Ioi(T), ot);
              }
              function yDg(d, m, _) {
                var T, R, P, U, V, J, ie;
                for (_.Tg("Find roots", 1), d.a.c.length = 0, R = Lu(m.b, 0); R.b != R.d.c;) T = N(Du(R), 40), T.b.b == 0 && (Ei(T, (Sm(), yre), (Ca(), !0)), fr(d.a, T));
                switch (d.a.c.length) {
                  case 0:
                    P = new nli(0, m, "DUMMY_ROOT"), Ei(P, (Sm(), yre), (Ca(), !0)), Ei(P, vfi, !0), Bd(m.b, P);
                    break;
                  case 1:
                    break;
                  default:
                    for (U = new nli(0, m, Epn), J = new Lt(d.a); J.a < J.c.c.length;) V = N(Rt(J), 40), ie = new G3r(U, V), Ei(ie, (Sm(), vfi), (Ca(), !0)), Bd(U.a.a, ie), Bd(U.d, ie), Bd(V.b, ie), Ei(V, yre, !1);
                    Ei(U, (Sm(), yre), (Ca(), !0)), Ei(U, vfi, !0), Bd(m.b, U);
                }
                _.Ug();
              }
              function Oyc(d) {
                var m, _, T, R, P, U;
                for (rA(d.a, new Nn()), _ = new Lt(d.a); _.a < _.c.c.length;) m = N(Rt(_), 225), T = U_(US(N(d.b, 68).c), N(m.b, 68).c), YTc ? (U = N(d.b, 68).b, P = N(m.b, 68).b, l.Math.abs(T.a) >= l.Math.abs(T.b) ? (T.b = 0, P.d + P.a > U.d && P.d < U.d + U.a && qln(T, l.Math.max(U.c - (P.c + P.b), P.c - (U.c + U.b)))) : (T.a = 0, P.c + P.b > U.c && P.c < U.c + U.b && qln(T, l.Math.max(U.d - (P.d + P.a), P.d - (U.d + U.a))))) : qln(T, ayc(N(d.b, 68), N(m.b, 68))), R = l.Math.sqrt(T.a * T.a + T.b * T.b), R = Kgc(Wht, m, R, T), qln(T, R), hai(N(m.b, 68), T), rA(m.a, new DNr(T)), N(Wht.b, 68), WBr(Wht, PWr, m);
              }
              function SDg(d) {
                var m, _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                for (d.f = new fsi(), ie = 0, R = 0, U = new Lt(d.e.b); U.a < U.c.c.length;) for (P = N(Rt(U), 25), J = new Lt(P.a); J.a < J.c.c.length;) {
                  for (V = N(Rt(J), 9), V.p = ie++, T = new ja(Za(Dm(V).a.Jc(), new M())); Cl(T);) _ = N(Bc(T), 17), _.p = R++;
                  for (m = Qui(V), Ie = new Lt(V.j); Ie.a < Ie.c.c.length;) ge = N(Rt(Ie), 12), m && (ot = ge.a.b, ot != l.Math.floor(ot) && (ae = ot - Qce(LT(l.Math.round(ot))), ge.a.b -= ae)), $e = ge.n.b + ge.a.b, $e != l.Math.floor($e) && (ae = $e - Qce(LT(l.Math.round($e))), ge.n.b -= ae);
                }
                d.g = ie, d.b = R, d.i = gi(s2g, da, 405, ie, 0, 1), d.c = gi(r2g, da, 644, R, 0, 1), d.d.a.$b();
              }
              function wu(d) {
                var m, _, T, R, P, U, V, J, ie;
                if (d.Nj()) {
                  if (J = d.Oj(), d.i > 0) {
                    if (m = new dOr(d.i, d.g), _ = d.i, P = _ < 100 ? null : new Iie(_), d.Rj()) for (T = 0; T < d.i; ++T) U = d.g[T], P = d.Tj(U, P);
                    if (ddt(d), R = _ == 1 ? d.Gj(4, En(m, 0), null, 0, J) : d.Gj(6, m, null, -1, J), d.Kj()) {
                      for (T = new eBe(m); T.e != T.i.gc();) P = d.Mj(Oli(T), P);
                      P ? (P.lj(R), P.mj()) : d.Hj(R);
                    } else P ? (P.lj(R), P.mj()) : d.Hj(R);
                  } else ddt(d), d.Hj(d.Gj(6, ($o(), lS), null, -1, J));
                } else if (d.Kj()) {
                  if (d.i > 0) {
                    for (V = d.g, ie = d.i, ddt(d), P = ie < 100 ? null : new Iie(ie), T = 0; T < ie; ++T) U = V[T], P = d.Mj(U, P);
                    P && P.mj();
                  } else ddt(d);
                } else ddt(d);
              }
              function XUr(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie;
                for (shc(this), _ == (Ege(), bre) ? Jf(this.r, d) : Jf(this.w, d), ae = Zg, ie = $_, U = m.a.ec().Jc(); U.Ob();) R = N(U.Pb(), 49), V = N(R.a, 454), T = N(R.b, 17), J = T.c, J == d && (J = T.d), V == bre ? Jf(this.r, J) : Jf(this.w, J), Ie = (Rr(), mM).Gc(J.j) ? jn(Zn(pt(J, (Vi(), Gze)))) : Q0(zt(Vt(nb, 1), lr, 8, 0, [J.i.n, J.n, J.a])).b, ae = l.Math.min(ae, Ie), ie = l.Math.max(ie, Ie);
                for (ge = (Rr(), mM).Gc(d.j) ? jn(Zn(pt(d, (Vi(), Gze)))) : Q0(zt(Vt(nb, 1), lr, 8, 0, [d.i.n, d.n, d.a])).b, gfc(this, ge, ae, ie), P = m.a.ec().Jc(); P.Ob();) R = N(P.Pb(), 49), Rfc(this, N(R.b, 17));
                this.o = !1;
              }
              function kDg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa, Zo, Uc;
                return _ = d.l & 8191, T = d.l >> 13 | (d.m & 15) << 9, R = d.m >> 4 & 8191, P = d.m >> 17 | (d.h & 255) << 5, U = (d.h & 1048320) >> 8, V = m.l & 8191, J = m.l >> 13 | (m.m & 15) << 9, ie = m.m >> 4 & 8191, ae = m.m >> 17 | (m.h & 255) << 5, ge = (m.h & 1048320) >> 8, js = _ * V, Fs = T * V, oa = R * V, Zo = P * V, Uc = U * V, J != 0 && (Fs += _ * J, oa += T * J, Zo += R * J, Uc += P * J), ie != 0 && (oa += _ * ie, Zo += T * ie, Uc += R * ie), ae != 0 && (Zo += _ * ae, Uc += T * ae), ge != 0 && (Uc += _ * ge), $e = js & XL, ot = (Fs & 511) << 13, Ie = $e + ot, At = js >> 22, jt = Fs >> 9, fn = (oa & 262143) << 4, kn = (Zo & 31) << 17, yt = At + jt + fn + kn, Ci = oa >> 18, bi = Zo >> 5, $r = (Uc & 4095) << 8, Un = Ci + bi + $r, yt += Ie >> 22, Ie &= XL, Un += yt >> 22, yt &= XL, Un &= qK, XA(Ie, yt, Un);
              }
              function Fyc(d) {
                var m, _, T, R, P, U, V;
                if (V = N(Fr(d.j, 0), 12), V.g.c.length != 0 && V.e.c.length != 0) throw Gt(new cC("Interactive layout does not support NORTH/SOUTH ports with incoming _and_ outgoing edges."));
                if (V.g.c.length != 0) {
                  for (P = Zg, _ = new Lt(V.g); _.a < _.c.c.length;) m = N(Rt(_), 17), U = m.d.i, T = N(pt(U, (Cr(), ugn)), 140), P = l.Math.min(P, U.n.a - T.b);
                  return new _cn(zu(P));
                }
                if (V.e.c.length != 0) {
                  for (R = $_, _ = new Lt(V.e); _.a < _.c.c.length;) m = N(Rt(_), 17), U = m.c.i, T = N(pt(U, (Cr(), ugn)), 140), R = l.Math.max(R, U.n.a + U.o.a + T.c);
                  return new _cn(zu(R));
                }
                return uut(), uut(), Ypi;
              }
              function wDg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At;
                for (_.Tg("Interactive cycle breaking", 1), ge = new vr(), $e = new Lt(m.a); $e.a < $e.c.c.length;) for (Ie = N(Rt($e), 9), Ie.p = 1, ot = N6r(Ie).a, ae = Nge(Ie, (zk(), uA)).Jc(); ae.Ob();) for (ie = N(ae.Pb(), 12), P = new Lt(ie.g); P.a < P.c.c.length;) T = N(Rt(P), 17), yt = T.d.i, yt != Ie && (At = N6r(yt).a, At < ot && Wa(ge.c, T));
                for (U = new Lt(ge); U.a < U.c.c.length;) T = N(Rt(U), 17), IJ(T, !0);
                for (ge.c.length = 0, J = new Lt(m.a); J.a < J.c.c.length;) V = N(Rt(J), 9), V.p > 0 && Nfc(d, V, ge);
                for (R = new Lt(ge); R.a < R.c.c.length;) T = N(Rt(R), 17), IJ(T, !0);
                ge.c.length = 0, _.Ug();
              }
              function Byc(d, m) {
                var _, T, R, P, U, V, J;
                if (d.ml()) {
                  if (d.i > 4) if (d.dk(m)) {
                    if (d.$k()) {
                      if (R = N(m, 52), T = R.Bh(), J = T == d.e && (d.kl() ? R.vh(R.Ch(), d.gl()) == d.hl() : -1 - R.Ch() == d.Jj()), d.ll() && !J && !T && R.Gh()) {
                        for (P = 0; P < d.i; ++P) if (_ = d.nl(N(d.g[P], 57)), ui(_) === ui(m)) return !0;
                      }
                      return J;
                    } else if (d.kl() && !d.jl()) {
                      if (U = N(m, 57).Jh(Rk(N(d.Jk(), 19))), ui(U) === ui(d.e)) return !0;
                      if (U == null || !N(U, 57).Sh()) return !1;
                    }
                  } else return !1;
                  if (V = Oqe(d, m), d.ll() && !V) {
                    for (P = 0; P < d.i; ++P) if (R = d.nl(N(d.g[P], 57)), ui(R) === ui(m)) return !0;
                  }
                  return V;
                } else return Oqe(d, m);
              }
              function CDg(d, m) {
                var _, T, R, P, U, V, J, ie, ae;
                for (_ = 0, ae = new vr(), V = new Lt(m); V.a < V.c.c.length;) {
                  switch (U = N(Rt(V), 12), c9r(d.b, d.d[U.p]), ae.c.length = 0, U.i.k.g) {
                    case 0:
                      T = N(pt(U, (Vi(), MP)), 9), rA(T.j, new iYa(ae));
                      break;
                    case 1:
                      Vog($K(zh(new Mo(null, new No(U.i.j, 16)), new rYa(U))), new sYa(ae));
                      break;
                    case 3:
                      R = N(pt(U, (Vi(), wp)), 12), fr(ae, new uk(R, zi(U.e.c.length + U.g.c.length)));
                  }
                  for (ie = new Lt(ae); ie.a < ie.c.c.length;) J = N(Rt(ie), 49), P = T2r(d, N(J.a, 12)), P > d.d[U.p] && (_ += wBr(d.b, P) * N(J.b, 15).a, Uie(d.a, zi(P)));
                  for (; !put(d.a);) i5r(d.b, N(cBe(d.a), 15).a);
                }
                return _;
              }
              function TDg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At;
                for (m.Tg(Awc, 1), $e = new vr(), ae = l.Math.max(d.a.c.length, N(pt(d, (Vi(), gre)), 15).a), _ = ae * N(pt(d, C2t), 15).a, V = ui(pt(d, (Cr(), g5e))) === ui((jie(), Gwe)), yt = new Lt(d.a); yt.a < yt.c.c.length;) for (ot = N(Rt(yt), 9), T = new Qxe(), J = V ? FBe(T, ot, _, ae) : LBe(T, ot, ae), Ie = Nge(ot, (zk(), uA)).Jc(); Ie.Ob();) for (ge = N(Ie.Pb(), 12), U = new Lt(ge.g); U.a < U.c.c.length;) R = N(Rt(U), 17), At = R.d.i, ie = V ? FBe(T, At, _, ae) : LBe(T, At, ae), ie < J && Wa($e.c, R);
                for (P = new Lt($e); P.a < P.c.c.length;) R = N(Rt(P), 17), IJ(R, !0), Ei(d, c5e, (Ca(), !0));
                $e.c.length = 0, m.Ug();
              }
              function EDg(d) {
                var m, _, T;
                for (TBe(Ole, zt(Vt(n5e, 1), da, 148, 0, [new aNr()])), _ = new pNr(d), T = 0; T < _.a.length; ++T) m = rwe(_, T).re().a, Eo(m, "layered") ? TBe(Ole, zt(Vt(n5e, 1), da, 148, 0, [new gqa()])) : Eo(m, "force") ? TBe(Ole, zt(Vt(n5e, 1), da, 148, 0, [new GVa()])) : Eo(m, "stress") ? TBe(Ole, zt(Vt(n5e, 1), da, 148, 0, [new VVa()])) : Eo(m, "mrtree") ? TBe(Ole, zt(Vt(n5e, 1), da, 148, 0, [new Sqa()])) : Eo(m, "radial") ? TBe(Ole, zt(Vt(n5e, 1), da, 148, 0, [new Cqa()])) : Eo(m, "sporeOverlap") || Eo(m, "sporeCompaction") ? TBe(Ole, zt(Vt(n5e, 1), da, 148, 0, [new Dqa()])) : Eo(m, "rectpacking") && TBe(Ole, zt(Vt(n5e, 1), da, 148, 0, [new Rqa()]));
              }
              function IDg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge;
                if (ae = N(pt(d, (Vi(), Q1)), 64), T = N(Fr(d.j, 0), 12), ae == (Rr(), qa) ? d_(T, Ol) : ae == Ol && d_(T, qa), N(pt(m, (Cr(), Ile)), 182).Gc((o2(), Nle))) {
                  if (J = jn(Zn(pt(d, Kze))), ie = jn(Zn(pt(d, Yze))), U = jn(Zn(pt(d, Jwe))), V = N(pt(m, Xwe), 22), V.Gc((AP(), tY))) for (_ = ie, ge = d.o.a / 2 - T.n.a, P = new Lt(T.f); P.a < P.c.c.length;) R = N(Rt(P), 70), R.n.b = _, R.n.a = ge - R.o.a / 2, _ += R.o.b + U;else if (V.Gc(Tre)) for (P = new Lt(T.f); P.a < P.c.c.length;) R = N(Rt(P), 70), R.n.a = J + d.o.a - T.n.a;
                  Bmg(new kcn((_ut(), new Pai(m, !1, !1, new ta()))), new Gln(null, d, !1));
                }
              }
              function xDg(d, m) {
                var _, T, R, P, U, V, J, ie, ae;
                if (m.c.length != 0) {
                  for ($o(), aai(m.c, m.c.length, null), R = new Lt(m), T = N(Rt(R), 156); R.a < R.c.c.length;) _ = N(Rt(R), 156), a5r(T.e.c, _.e.c) && !(Z9r(Dnc(T.e).b, _.e.d) || Z9r(Dnc(_.e).b, T.e.d)) ? T = (Qv(T.k, _.k), Qv(T.b, _.b), Qv(T.c, _.c), aS(T.i, _.i), Qv(T.d, _.d), Qv(T.j, _.j), P = l.Math.min(T.e.c, _.e.c), U = l.Math.min(T.e.d, _.e.d), V = l.Math.max(T.e.c + T.e.b, _.e.c + _.e.b), J = V - P, ie = l.Math.max(T.e.d + T.e.a, _.e.d + _.e.a), ae = ie - U, Hic(T.e, P, U, J, ae), Gmg(T.f, _.f), !T.a && (T.a = _.a), Qv(T.g, _.g), fr(T.g, _), T) : (Jbc(d, T), T = _);
                  Jbc(d, T);
                }
              }
              function ADg(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci;
                for (J = new vr(), P = new Lt(m.a); P.a < P.c.c.length;) for (R = N(Rt(P), 9), V = new Lt(R.j); V.a < V.c.c.length;) {
                  for (U = N(Rt(V), 12), ae = null, kn = cW(U.g), Un = 0, Ci = kn.length; Un < Ci; ++Un) fn = kn[Un], pqe(fn.d.i, _) || (jt = Jui(d, m, _, fn, fn.c, (zk(), uA), ae), jt != ae && Wa(J.c, jt), jt.c && (ae = jt));
                  for (ie = null, ot = cW(U.e), yt = 0, At = ot.length; yt < At; ++yt) $e = ot[yt], pqe($e.c.i, _) || (jt = Jui(d, m, _, $e, $e.d, (zk(), DP), ie), jt != ie && Wa(J.c, jt), jt.c && (ie = jt));
                }
                for (Ie = new Lt(J); Ie.a < Ie.c.c.length;) ge = N(Rt(Ie), 444), Z0(m.a, ge.a, 0) != -1 || fr(m.a, ge.a), ge.c && Wa(T.c, ge);
              }
              function RDg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e;
                for (V = new Lt(m); V.a < V.c.c.length;) P = N(Rt(V), 239), P.e = null, P.c = 0;
                for (J = null, U = new Lt(m); U.a < U.c.c.length;) if (P = N(Rt(U), 239), ge = P.d[0], !(_ && ge.k != (Pa(), pf))) {
                  for ($e = N(pt(ge, (Vi(), u5e)), 16).Jc(); $e.Ob();) Ie = N($e.Pb(), 9), (!_ || Ie.k == (Pa(), pf)) && ((!P.e && (P.e = new vr()), P.e).Ec(d.b[Ie.c.p][Ie.p]), ++d.b[Ie.c.p][Ie.p].c);
                  if (!_ && ge.k == (Pa(), pf)) {
                    if (J) for (ae = N(Ip(d.d, J), 22).Jc(); ae.Ob();) for (ie = N(ae.Pb(), 9), R = N(Ip(d.d, ge), 22).Jc(); R.Ob();) T = N(R.Pb(), 9), sug(d.b[ie.c.p][ie.p]).Ec(d.b[T.c.p][T.p]), ++d.b[T.c.p][T.p].c;
                    J = ge;
                  }
                }
              }
              function MDg(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At;
                for (ge = new BS(N(Zi(d, (vhn(), zKr)), 8)), ge.a = l.Math.max(ge.a - _.b - _.c, 0), ge.b = l.Math.max(ge.b - _.d - _.a, 0), R = Zn(Zi(d, jKr)), (R == null || (ma(R), R <= 0)) && (R = 1.3), V = new vr(), ot = new el((!d.a && (d.a = new Bi(vd, d, 10, 11)), d.a)); ot.e != ot.i.gc();) $e = N(ll(ot), 26), U = new bnc($e), Wa(V.c, U);
                switch (Ie = N(Zi(d, hvi), 326), Ie.g) {
                  case 3:
                    At = pRg(V, m, ge.a, ge.b, (ie = T, ma(R), ie));
                    break;
                  case 1:
                    At = tMg(V, m, ge.a, ge.b, (ae = T, ma(R), ae));
                    break;
                  default:
                    At = PDg(V, m, ge.a, ge.b, (J = T, ma(R), J));
                }
                P = new adn(At), yt = adi(P, m, _, ge.a, ge.b, T, (ma(R), R)), jge(d, yt.a, yt.b, !1, !0);
              }
              function DDg(d, m, _, T) {
                var R, P, U, V, J, ie;
                if (V = d.j, V == (Rr(), n1) && m != (wb(), J7) && m != (wb(), Cre) && (V = Kbc(d, _), d_(d, V), !(d.q ? d.q : ($o(), $o(), iV))._b((Cr(), Ywe)) && V != n1 && (d.n.a != 0 || d.n.b != 0) && Ei(d, Ywe, Kwg(d, V))), m == (wb(), uV)) {
                  switch (ie = 0, V.g) {
                    case 1:
                    case 3:
                      P = d.i.o.a, P > 0 && (ie = d.n.a / P);
                      break;
                    case 2:
                    case 4:
                      R = d.i.o.b, R > 0 && (ie = d.n.b / R);
                  }
                  Ei(d, (Vi(), lfe), ie);
                }
                if (J = d.o, U = d.a, T) U.a = T.a, U.b = T.b, d.d = !0;else if (m != J7 && m != Cre && V != n1) switch (V.g) {
                  case 1:
                    U.a = J.a / 2;
                    break;
                  case 2:
                    U.a = J.a, U.b = J.b / 2;
                    break;
                  case 3:
                    U.a = J.a / 2, U.b = J.b;
                    break;
                  case 4:
                    U.b = J.b / 2;
                } else U.a = J.a / 2, U.b = J.b / 2;
              }
              function rht(d) {
                var m, _, T, R, P, U, V, J, ie, ae;
                if (d.Nj()) {
                  if (ae = d.Cj(), J = d.Oj(), ae > 0) {
                    if (m = new O5r(d.nj()), _ = ae, P = _ < 100 ? null : new Iie(_), jPt(d, _, m.g), R = _ == 1 ? d.Gj(4, En(m, 0), null, 0, J) : d.Gj(6, m, null, -1, J), d.Kj()) {
                      for (T = new el(m); T.e != T.i.gc();) P = d.Mj(ll(T), P);
                      P ? (P.lj(R), P.mj()) : d.Hj(R);
                    } else P ? (P.lj(R), P.mj()) : d.Hj(R);
                  } else jPt(d, d.Cj(), d.Dj()), d.Hj(d.Gj(6, ($o(), lS), null, -1, J));
                } else if (d.Kj()) {
                  if (ae = d.Cj(), ae > 0) {
                    for (V = d.Dj(), ie = ae, jPt(d, ae, V), P = ie < 100 ? null : new Iie(ie), T = 0; T < ie; ++T) U = V[T], P = d.Mj(U, P);
                    P && P.mj();
                  } else jPt(d, d.Cj(), d.Dj());
                } else jPt(d, d.Cj(), d.Dj());
              }
              function PDg(d, m, _, T, R) {
                var P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At;
                for (V = gi(Eb, Pw, 30, d.c.length, 15, 1), Ie = new uun(new uGa()), y6r(Ie, d), ie = 0, yt = new vr(); Ie.b.c.length != 0;) if (U = N(Ie.b.c.length == 0 ? null : Fr(Ie.b, 0), 167), ie > 1 && cD(U) * t2(U) / 2 > V[0]) {
                  for (P = 0; P < yt.c.length - 1 && cD(U) * t2(U) / 2 > V[P];) ++P;
                  ot = new Bie(yt, 0, P + 1), ge = new adn(ot), ae = cD(U) / t2(U), J = adi(ge, m, new U3e(), _, T, R, ae), fp(iU(ge.e), J), sBe(Fqe(Ie, ge), ize), $e = new Bie(yt, P + 1, yt.c.length), y6r(Ie, $e), yt.c.length = 0, ie = 0, brc(V, V.length, 0);
                } else At = Ie.b.c.length == 0 ? null : Fr(Ie.b, 0), At != null && Fci(Ie, 0), ie > 0 && (V[ie] = V[ie - 1]), V[ie] += cD(U) * t2(U), ++ie, Wa(yt.c, U);
                return yt;
              }
              function LDg(d, m) {
                var _, T, R, P;
                _ = m.b, P = new EP(_.j), R = 0, T = _.j, T.c.length = 0, bge(N(tle(d.b, (Rr(), qa), (Mge(), ofe)), 16), _), R = JLt(P, R, new Hs(), T), bge(N(tle(d.b, qa, pre), 16), _), R = JLt(P, R, new wl(), T), bge(N(tle(d.b, qa, sfe), 16), _), bge(N(tle(d.b, bc, ofe), 16), _), bge(N(tle(d.b, bc, pre), 16), _), R = JLt(P, R, new Dh(), T), bge(N(tle(d.b, bc, sfe), 16), _), bge(N(tle(d.b, Ol, ofe), 16), _), R = JLt(P, R, new Xm(), T), bge(N(tle(d.b, Ol, pre), 16), _), R = JLt(P, R, new bf(), T), bge(N(tle(d.b, Ol, sfe), 16), _), bge(N(tle(d.b, za, ofe), 16), _), R = JLt(P, R, new zxe(), T), bge(N(tle(d.b, za, pre), 16), _), bge(N(tle(d.b, za, sfe), 16), _);
              }
              function NDg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt;
                for (m.Tg("Layer size calculation", 1), ae = Zg, ie = $_, R = !1, V = new Lt(d.b); V.a < V.c.c.length;) if (U = N(Rt(V), 25), J = U.c, J.a = 0, J.b = 0, U.a.c.length != 0) {
                  for (R = !0, Ie = new Lt(U.a); Ie.a < Ie.c.c.length;) ge = N(Rt(Ie), 9), ot = ge.o, $e = ge.d, J.a = l.Math.max(J.a, ot.a + $e.b + $e.c);
                  T = N(Fr(U.a, 0), 9), yt = T.n.b - T.d.d, T.k == (Pa(), mv) && (yt -= N(pt(d, (Cr(), P2t)), 140).d), P = N(Fr(U.a, U.a.c.length - 1), 9), _ = P.n.b + P.o.b + P.d.a, P.k == mv && (_ += N(pt(d, (Cr(), P2t)), 140).a), J.b = _ - yt, ae = l.Math.min(ae, yt), ie = l.Math.max(ie, _);
                }
                R || (ae = 0, ie = 0), d.f.b = ie - ae, d.c.b -= ae, m.Ug();
              }
              function Uyc(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie;
                for (U = m.d, V = _.d; U.a - V.a == 0 && U.b - V.b == 0;) J = !1, wn(m, 251) && wn(_, 251) && !J ? (ie = N(m, 251).a, ae = U_(new BS(g5r(ie)), m5r(ie)), T = 2, R = new sr(ae.a / l.Math.sqrt(ae.a * ae.a + ae.b * ae.b) * T, -ae.b / l.Math.sqrt(ae.a * ae.a + ae.b * ae.b) * T), fp(U, R), ge = N(_, 251).a, Ie = U_(new BS(g5r(ge)), m5r(ge)), T = ae == Ie ? -2 : 2, P = new sr(Ie.a / l.Math.sqrt(Ie.a * Ie.a + Ie.b * Ie.b) * T, -(Ie.b / l.Math.sqrt(Ie.a * Ie.a + Ie.b * Ie.b)) * T), fp(U, P), J = !0) : (U.a += KL(d, 26) * aht + KL(d, 27) * cht - .5, U.b += KL(d, 26) * aht + KL(d, 27) * cht - .5, V.a += KL(d, 26) * aht + KL(d, 27) * cht - .5, V.b += KL(d, 26) * aht + KL(d, 27) * cht - .5);
              }
              function ODg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt;
                for (ie = _1g(m), At = N(pt(m, (Cr(), cpt)), 301), By(ie, new jza(At)), jt = N(pt(m, A2t), 302), By(ie, new Vza(jt)), yt = 0, ae = new vr(), P = new rdt(ie); P.a != P.b;) R = N(Ldn(P), 37), Zyc(d.c, R), Ie = N(pt(R, (Vi(), wgi)), 16), yt += Ie.gc(), T = Ie.Jc(), fr(ae, new uk(R, T));
                for (_.Tg("Recursive hierarchical layout", yt), ot = 0, $e = N(N(Fr(ae, ae.c.length - 1), 49).b, 50); $e.Ob();) for (J = new Lt(ae); J.a < J.c.c.length;) for (V = N(Rt(J), 49), Ie = N(V.b, 50), U = N(V.a, 37); Ie.Ob();) if (ge = N(Ie.Pb(), 43), wn(ge, 453)) {
                  if (U.e) break;
                  ge.If(U, _.dh(1)), ++ot;
                  break;
                } else ge.If(U, _.dh(1)), ++ot;
                _.Ug();
              }
              function ZUr(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt;
                for (P = 0, U = 0, ie = new Lt(d.a); ie.a < ie.c.c.length;) V = N(Rt(ie), 9), P = l.Math.max(P, V.d.b), U = l.Math.max(U, V.d.c);
                for (J = new Lt(d.a); J.a < J.c.c.length;) {
                  switch (V = N(Rt(J), 9), _ = N(pt(V, (Cr(), wW)), 256), _.g) {
                    case 1:
                      ot = 0;
                      break;
                    case 2:
                      ot = 1;
                      break;
                    case 5:
                      ot = .5;
                      break;
                    default:
                      for (T = 0, ge = 0, $e = new Lt(V.j); $e.a < $e.c.c.length;) Ie = N(Rt($e), 12), Ie.e.c.length == 0 || ++T, Ie.g.c.length == 0 || ++ge;
                      T + ge == 0 ? ot = .5 : ot = ge / (T + ge);
                  }
                  At = d.c, ae = V.o.a, jt = (At.a - ae) * ot, ot > .5 ? jt -= U * 2 * (ot - .5) : ot < .5 && (jt += P * 2 * (.5 - ot)), R = V.d.b, jt < R && (jt = R), yt = V.d.c, jt > At.a - yt - ae && (jt = At.a - yt - ae), V.n.a = m + jt;
                }
              }
              function FDg(d) {
                var m, _, T, R, P;
                if (T = N(pt(d, (Cr(), t1)), 165), T == (r2(), ZK)) {
                  for (_ = new ja(Za(Nf(d).a.Jc(), new M())); Cl(_);) if (m = N(Bc(_), 17), !Lcc(m)) throw Gt(new oJ(rhi + eNt(d) + "' has its layer constraint set to FIRST_SEPARATE, but has at least one incoming edge. FIRST_SEPARATE nodes must not have incoming edges."));
                } else if (T == Tle) {
                  for (P = new ja(Za(Dm(d).a.Jc(), new M())); Cl(P);) if (R = N(Bc(P), 17), !Lcc(R)) throw Gt(new oJ(rhi + eNt(d) + "' has its layer constraint set to LAST_SEPARATE, but has at least one outgoing edge. LAST_SEPARATE nodes must not have outgoing edges."));
                }
              }
              function wNt(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                if (d.e && d.c.c < d.f) throw Gt(new cC("Expected " + d.f + " phases to be configured; only found " + d.c.c));
                for (ae = N(nU(d.g), 10), $e = Hj(d.f), P = ae, V = 0, ie = P.length; V < ie; ++V) T = P[V], ge = N(CLt(d, T.g), 188), ge ? fr($e, N(Hpc(d, ge), 95)) : $e.c.push(null);
                for (ot = new Gf(), yf(zh(nA(zh(new Mo(null, new No($e, 16)), new PWa()), new UYa(m)), new LWa()), new $Ya(ot)), EO(ot, d.a), _ = new vr(), R = ae, U = 0, J = R.length; U < J; ++U) T = R[U], Qv(_, uhc(d, $ai(N(CLt(ot, T.g), 20)))), Ie = N(Fr($e, T.g), 95), Ie && Wa(_.c, Ie);
                return Qv(_, uhc(d, $ai(N(CLt(ot, ae[ae.length - 1].g + 1), 20)))), _;
              }
              function BDg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un;
                for (Ie = new vr(), R = new vr(), yt = null, V = m.Jc(); V.Ob();) U = N(V.Pb(), 15), P = new $Ka(U.a), Wa(R.c, P), yt && (P.d = yt, yt.e = P), yt = P;
                for (kn = aMg(d), ae = 0; ae < R.c.length; ++ae) {
                  for ($e = null, At = FBr((Bo(0, R.c.length), N(R.c[0], 650))), _ = null, T = Zg, ge = 1; ge < d.b.c.length; ++ge) jt = At ? l.Math.abs(At.b - ge) : l.Math.abs(ge - $e.b) + 1, ot = $e ? l.Math.abs(ge - $e.b) : jt + 1, ot < jt ? (ie = $e, J = ot) : (ie = At, J = jt), fn = (Un = jn(Zn(pt(d, (Cr(), tqr)))), kn[ge] + l.Math.pow(J, Un)), fn < T && (T = fn, _ = ie, _.c = ge), At && ge == At.b && ($e = At, At = $dg(At));
                  _ && (fr(Ie, zi(_.c)), _.a = !0, Lyg(_));
                }
                return $o(), aai(Ie.c, Ie.c.length, null), Ie;
              }
              function QUr(d, m, _) {
                var T, R, P, U, V, J;
                if (m.l == 0 && m.m == 0 && m.h == 0) throw Gt(new Ncn("divide by zero"));
                if (d.l == 0 && d.m == 0 && d.h == 0) return _ && (lre = XA(0, 0, 0)), XA(0, 0, 0);
                if (m.h == LNt && m.m == 0 && m.l == 0) return uSg(d, _);
                if (J = !1, m.h >> 19 != 0 && (m = _qe(m), J = !J), U = kIg(m), P = !1, R = !1, T = !1, d.h == LNt && d.m == 0 && d.l == 0) {
                  if (R = !0, P = !0, U == -1) d = rtc((cqe(), iWr)), T = !0, J = !J;else return V = G4r(d, U), J && eli(V), _ && (lre = XA(0, 0, 0)), V;
                } else d.h >> 19 != 0 && (P = !0, d = _qe(d), T = !0, J = !J);
                return U != -1 ? Dbg(d, U, J, P, _) : x6r(d, m) < 0 ? (_ && (P ? lre = _qe(d) : lre = XA(d.l, d.m, d.h)), XA(0, 0, 0)) : fRg(T ? d : XA(d.l, d.m, d.h), m, J, P, R, _);
              }
              function ndi(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                if (U = d.e, J = m.e, U == 0) return m;
                if (J == 0) return d;
                if (P = d.d, V = m.d, P + V == 2) return _ = kb(d.a[0], Yk), T = kb(m.a[0], Yk), U == J ? (ae = $S(_, T), ot = cd(ae), $e = cd(Vce(ae, 32)), $e == 0 ? new LK(U, ot) : new qce(U, 2, zt(Vt(nd, 1), lh, 30, 15, [ot, $e]))) : (hW(), wln(U < 0 ? e5(T, _) : e5(_, T), 0) ? Yie(U < 0 ? e5(T, _) : e5(_, T)) : edt(Yie(_J(U < 0 ? e5(T, _) : e5(_, T)))));
                if (U == J) Ie = U, ge = P >= V ? mci(d.a, P, m.a, V) : mci(m.a, V, d.a, P);else {
                  if (R = P != V ? P > V ? 1 : -1 : a9r(d.a, m.a, P), R == 0) return hW(), $ht;
                  R == 1 ? (Ie = U, ge = hci(d.a, P, m.a, V)) : (Ie = J, ge = hci(m.a, V, d.a, P));
                }
                return ie = new qce(Ie, ge.length, ge), odt(ie), ie;
              }
              function UDg(d, m) {
                var _, T, R, P, U, V, J;
                if (!(d.g > m.f || m.g > d.f)) {
                  for (_ = 0, T = 0, U = d.w.a.ec().Jc(); U.Ob();) R = N(U.Pb(), 12), mli(Q0(zt(Vt(nb, 1), lr, 8, 0, [R.i.n, R.n, R.a])).b, m.g, m.f) && ++_;
                  for (V = d.r.a.ec().Jc(); V.Ob();) R = N(V.Pb(), 12), mli(Q0(zt(Vt(nb, 1), lr, 8, 0, [R.i.n, R.n, R.a])).b, m.g, m.f) && --_;
                  for (J = m.w.a.ec().Jc(); J.Ob();) R = N(J.Pb(), 12), mli(Q0(zt(Vt(nb, 1), lr, 8, 0, [R.i.n, R.n, R.a])).b, d.g, d.f) && ++T;
                  for (P = m.r.a.ec().Jc(); P.Ob();) R = N(P.Pb(), 12), mli(Q0(zt(Vt(nb, 1), lr, 8, 0, [R.i.n, R.n, R.a])).b, d.g, d.f) && --T;
                  _ < T ? new Vun(d, m, T - _) : T < _ ? new Vun(m, d, _ - T) : (new Vun(m, d, 0), new Vun(d, m, 0));
                }
              }
              function $Dg(d) {
                var m, _, T, R, P, U, V, J, ie, ae;
                for (m = new Qri(), _ = new Qri(), ie = Eo(r2t, (R = Qdt(d.b, Rd), R ? td(uU((!R.b && (R.b = new e2((Uo(), pk), J1, R)), R.b), i5)) : null)), J = 0; J < d.i; ++J) V = N(d.g[J], 179), wn(V, 103) ? (U = N(V, 19), (U.Bb & FT) != 0 ? ((U.Bb & mW) == 0 || !ie && (P = Qdt(U, Rd), (P ? td(uU((!P.b && (P.b = new e2((Uo(), pk), J1, P)), P.b), Opn)) : null) == null)) && Pu(m, U) : (ae = Rk(U), ae && (ae.Bb & FT) != 0 || ((U.Bb & mW) == 0 || !ie && (T = Qdt(U, Rd), (T ? td(uU((!T.b && (T.b = new e2((Uo(), pk), J1, T)), T.b), Opn)) : null) == null)) && Pu(_, U))) : (Ak(), N(V, 69).vk() && (V.qk() || (Pu(m, V), Pu(_, V))));
                uwe(m), uwe(_), d.a = N(m.g, 255), N(_.g, 255);
              }
              function GAe(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge;
                if (xg(m, _) >= 0) return _;
                switch (kge(dC(d, _))) {
                  case 2:
                    {
                      if (Eo("", kJ(d, _.ok()).ve())) {
                        if (J = rLt(dC(d, _)), V = JVe(dC(d, _)), ae = Y4r(d, m, J, V), ae) return ae;
                        for (R = TUr(d, m), U = 0, ge = R.gc(); U < ge; ++U) if (ae = N(R.Xb(U), 179), nUr(Sai(dC(d, ae)), J)) return ae;
                      }
                      return null;
                    }
                  case 4:
                    {
                      if (Eo("", kJ(d, _.ok()).ve())) {
                        for (T = _; T; T = Omg(dC(d, T))) if (ie = rLt(dC(d, T)), V = JVe(dC(d, T)), ae = X4r(d, m, ie, V), ae) return ae;
                        if (J = rLt(dC(d, _)), Eo(yle, J)) return D6r(d, m);
                        for (P = Uui(d, m), U = 0, ge = P.gc(); U < ge; ++U) if (ae = N(P.Xb(U), 179), nUr(Sai(dC(d, ae)), J)) return ae;
                      }
                      return null;
                    }
                  default:
                    return null;
                }
              }
              function HDg(d, m, _) {
                var T, R, P, U, V, J, ie, ae;
                if (_.gc() == 0) return !1;
                if (V = (Ak(), N(m, 69).vk()), P = V ? _ : new xge(_.gc()), jK(d.e, m)) {
                  if (m.Qi()) for (ie = _.Jc(); ie.Ob();) J = ie.Pb(), Fhn(d, m, J, wn(m, 103) && (N(m, 19).Bb & dk) != 0) || (R = zj(m, J), P.Gc(R) || P.Ec(R));else if (!V) for (ie = _.Jc(); ie.Ob();) J = ie.Pb(), R = zj(m, J), P.Ec(R);
                } else {
                  if (_.gc() > 1) throw Gt(new Ga(a2t));
                  for (ae = QA(d.e.Ah(), m), T = N(d.g, 122), U = 0; U < d.i; ++U) if (R = T[U], ae.$l(R.Jk())) {
                    if (_.Gc(V ? R : R.kd())) return !1;
                    for (ie = _.Jc(); ie.Ob();) J = ie.Pb(), N(LAe(d, U, V ? N(J, 75) : zj(m, J)), 75);
                    return !0;
                  }
                  V || (R = zj(m, _.Jc().Pb()), P.Ec(R));
                }
                return Sf(d, P);
              }