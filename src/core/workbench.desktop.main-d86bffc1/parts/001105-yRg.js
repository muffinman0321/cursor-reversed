function yRg(d) {
                var m, _, T, R, P;
                switch (R = N(Fr(d.a, 0), 9), m = new F7(d), fr(d.a, m), m.o.a = l.Math.max(1, R.o.a), m.o.b = l.Math.max(1, R.o.b), m.n.a = R.n.a, m.n.b = R.n.b, N(pt(R, (Vi(), Q1)), 64).g) {
                  case 4:
                    m.n.a += 2;
                    break;
                  case 1:
                    m.n.b += 2;
                    break;
                  case 2:
                    m.n.a -= 2;
                    break;
                  case 3:
                    m.n.b -= 2;
                }
                return T = new fI(), X0(T, m), _ = new Cge(), P = N(Fr(R.j, 0), 12), oS(_, P), $b(_, T), fp(iU(T.n), P.n), fp(iU(T.a), P.a), m;
              }
              function y3(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge, Ie, $e;
                for (R = m, V = _, T < 0 && (R = _, V = m), P = N(Da(d.a, R), 47), J = N(Da(d.a, V), 47), U = N(Da(d.e, R), 47), ie = N(Da(d.e, V), 47), P.a.yc(V, P), ie.a.yc(R, ie), $e = J.a.ec().Jc(); $e.Ob();) Ie = N($e.Pb(), 12), P.a.yc(Ie, P), Jf(N(Da(d.e, Ie), 47), R), aS(N(Da(d.e, Ie), 47), U);
                for (ge = U.a.ec().Jc(); ge.Ob();) ae = N(ge.Pb(), 12), ie.a.yc(ae, ie), Jf(N(Da(d.a, ae), 47), V), aS(N(Da(d.a, ae), 47), J);
              }
              function SRg(d, m, _) {
                var T, R, P, U, V;
                for (P = 0, R = new el((!d.a && (d.a = new Bi(vd, d, 10, 11)), d.a)); R.e != R.i.gc();) T = N(ll(R), 26), U = "", (!T.n && (T.n = new Bi(i1, T, 1, 7)), T.n).i == 0 || (U = N(En((!T.n && (T.n = new Bi(i1, T, 1, 7)), T.n), 0), 157).a), V = new nli(P++, m, U), NT(V, T), Ei(V, (Sm(), Ept), T), V.e.b = T.j + T.f / 2, V.f.a = l.Math.max(T.g, 1), V.e.a = T.i + T.g / 2, V.f.b = l.Math.max(T.f, 1), Bd(m.b, V), lM(_.f, T, V);
              }
              function PUr(d, m, _) {
                var T, R, P, U;
                if (m[0] >= d.length) return _.o = 0, !0;
                switch (Fy(d, m[0])) {
                  case 43:
                    R = 1;
                    break;
                  case 45:
                    R = -1;
                    break;
                  default:
                    return _.o = 0, !0;
                }
                if (++m[0], P = m[0], U = yhn(d, m), U == 0 && m[0] == P) return !1;
                if (m[0] < d.length && Fy(d, m[0]) == 58) {
                  if (T = U * 60, ++m[0], P = m[0], U = yhn(d, m), U == 0 && m[0] == P) return !1;
                  T += U;
                } else T = U, T < 24 && m[0] - P <= 2 ? T *= 60 : T = T % 100 + (T / 100 | 0) * 60;
                return T *= R, _.o = -T, !0;
              }
              function kRg(d) {
                var m, _, T, R, P, U, V, J, ie;
                for (U = new vr(), T = new ja(Za(Dm(d.b).a.Jc(), new M())); Cl(T);) _ = N(Bc(T), 17), Uy(_) && fr(U, new Ucc(_, Elc(d, _.c), Elc(d, _.d)));
                for (ie = (P = new TK(d.e).a.vc().Jc(), new Eke(P)); ie.a.Ob();) V = (m = N(ie.a.Pb(), 45), N(m.kd(), 113)), V.d.p = 0;
                for (J = (R = new TK(d.e).a.vc().Jc(), new Eke(R)); J.a.Ob();) V = (m = N(J.a.Pb(), 45), N(m.kd(), 113)), V.d.p == 0 && fr(d.d, iRg(d, V));
              }
              function wRg(d, m) {
                var _, T, R, P, U, V, J, ie, ae;
                for (U = new Lt(m.b); U.a < U.c.c.length;) for (P = N(Rt(U), 25), ie = new Lt(P.a); ie.a < ie.c.c.length;) {
                  for (J = N(Rt(ie), 9), ae = new vr(), V = 0, T = new ja(Za(Nf(J).a.Jc(), new M())); Cl(T);) _ = N(Bc(T), 17), !(Uy(_) || !Uy(_) && _.c.i.c == _.d.i.c) && (R = N(pt(_, (Cr(), v5e)), 15).a, R > V && (V = R, ae.c.length = 0), R == V && fr(ae, new uk(_.c.i, _)));
                  $o(), k_(ae, d.c), Wce(d.b, J.p, ae);
                }
              }
              function CRg(d, m) {
                var _, T, R, P, U, V, J, ie, ae;
                for (U = new Lt(m.b); U.a < U.c.c.length;) for (P = N(Rt(U), 25), ie = new Lt(P.a); ie.a < ie.c.c.length;) {
                  for (J = N(Rt(ie), 9), ae = new vr(), V = 0, T = new ja(Za(Dm(J).a.Jc(), new M())); Cl(T);) _ = N(Bc(T), 17), !(Uy(_) || !Uy(_) && _.c.i.c == _.d.i.c) && (R = N(pt(_, (Cr(), v5e)), 15).a, R > V && (V = R, ae.c.length = 0), R == V && fr(ae, new uk(_.d.i, _)));
                  $o(), k_(ae, d.c), Wce(d.f, J.p, ae);
                }
              }
              function TRg(d) {
                var m, _, T, R, P, U, V;
                for (P = M7(d), R = new el((!d.e && (d.e = new ha(gv, d, 7, 4)), d.e)); R.e != R.i.gc();) if (T = N(ll(R), 85), V = GC(N(En((!T.c && (T.c = new ha(mu, T, 5, 8)), T.c), 0), 84)), !swe(V, P)) return !0;
                for (_ = new el((!d.d && (d.d = new ha(gv, d, 8, 5)), d.d)); _.e != _.i.gc();) if (m = N(ll(_), 85), U = GC(N(En((!m.b && (m.b = new ha(mu, m, 4, 7)), m.b), 0), 84)), !swe(U, P)) return !0;
                return !1;
              }
              function ERg(d) {
                var m, _, T, R, P;
                T = N(pt(d, (Vi(), wp)), 26), P = N(Zi(T, (Cr(), Ile)), 182).Gc((o2(), Nle)), d.e || (R = N(pt(d, px), 22), m = new sr(d.f.a + d.d.b + d.d.c, d.f.b + d.d.d + d.d.a), R.Gc((Kk(), T3)) ? (Gp(T, mf, (wb(), SI)), jge(T, m.a, m.b, !1, !0)) : is(ts(Zi(T, Hgi))) || jge(T, m.a, m.b, !0, !0)), P ? Gp(T, Ile, Us(Nle)) : Gp(T, Ile, (_ = N(nU(Kpt), 10), new d3(_, N(V9(_, _.length), 10), 0)));
              }
              function IRg(d, m) {
                var _, T, R, P, U, V, J, ie;
                if (ie = ts(pt(m, (z1(), dDc))), ie == null || (ma(ie), ie)) {
                  for (nEg(d, m), R = new vr(), J = Lu(m.b, 0); J.b != J.d.c;) U = N(Du(J), 40), _ = f4r(d, U, null), _ && (NT(_, m), Wa(R.c, _));
                  if (d.a = null, d.b = null, R.c.length > 1) for (T = new Lt(R); T.a < T.c.c.length;) for (_ = N(Rt(T), 120), P = 0, V = Lu(_.b, 0); V.b != V.d.c;) U = N(Du(V), 40), U.g = P++;
                  return R;
                }
                return K9(zt(Vt(o2g, 1), Hkc, 120, 0, [m]));
              }
              function xRg(d, m) {
                var _, T, R, P, U, V;
                for (R = new Lt(m.a); R.a < R.c.c.length;) T = N(Rt(R), 9), P = pt(T, (Vi(), wp)), wn(P, 12) && (U = N(P, 12), V = oyc(m, T, U.o.a, U.o.b), U.n.a = V.a, U.n.b = V.b, d_(U, N(pt(T, Q1), 64)));
                _ = new sr(m.f.a + m.d.b + m.d.c, m.f.b + m.d.d + m.d.a), N(pt(m, (Vi(), px)), 22).Gc((Kk(), T3)) ? (Ei(d, (Cr(), mf), (wb(), SI)), N(pt(tb(d), px), 22).Ec(Wze), qyc(d, _, !1)) : qyc(d, _, !0);
              }
              function ARg(d) {
                var m, _, T, R, P, U, V, J;
                for (J = new $L(), m = Lu(d, 0), V = null, _ = N(Du(m), 8), R = N(Du(m), 8); m.b != m.d.c;) V = _, _ = R, R = N(Du(m), 8), P = Fuc(U_(new sr(V.a, V.b), _)), U = Fuc(U_(new sr(R.a, R.b), _)), T = 10, T = l.Math.min(T, l.Math.abs(P.a + P.b) / 2), T = l.Math.min(T, l.Math.abs(U.a + U.b) / 2), P.a = eLt(P.a) * T, P.b = eLt(P.b) * T, U.a = eLt(U.a) * T, U.b = eLt(U.b) * T, Bd(J, fp(P, _)), Bd(J, fp(U, _));
                return J;
              }
              function RRg(d, m, _) {
                var T, R, P, U, V, J;
                if (_.Tg("Minimize Crossings " + d.a, 1), T = m.b.c.length == 0 || !DVe(zh(new Mo(null, new No(m.b, 16)), new CVe(new r$a()))).zd((Uce(), t5e)), J = m.b.c.length == 1 && N(Fr(m.b, 0), 25).a.c.length == 1, P = ui(pt(m, (Cr(), qwe))) === ui((HK(), $J)), T || J && !P) {
                  _.Ug();
                  return;
                }
                R = yxg(d, m), U = (V = N(gI(R, 0), 218), V.c.ig() ? V.c.cg() ? new XKa(d) : new ZKa(d) : new YKa(d)), Hbg(R, U), fyg(d), _.Ug();
              }
              function AO(d, m, _, T) {
                var R, P, U, V, J;
                return U = d.Mh(), J = d.Gh(), R = null, J ? m && (Bui(d, m, _).Bb & dk) == 0 ? (T = HS(J.Cl(), d, T), d.ai(null), R = m.Nh()) : J = null : (U && (J = U.Nh()), m && (R = m.Nh())), J != R && J && J.Gl(d), V = d.Ch(), d.yh(m, _), J != R && R && R.Fl(d), d.sh() && d.th() && (U && V >= 0 && V != _ && (P = new eb(d, 1, V, U, null), T ? T.lj(P) : T = P), _ >= 0 && (P = new eb(d, 1, _, V == _ ? U : null, m), T ? T.lj(P) : T = P)), T;
              }
              function Hbc(d) {
                var m, _, T;
                if (d.b == null) {
                  if (T = new aJ(), d.i != null && (Rw(T, d.i), T.a += ":"), (d.f & 256) != 0) {
                    for ((d.f & 256) != 0 && d.a != null && ($hg(d.i) || (T.a += "//"), Rw(T, d.a)), d.d != null && (T.a += "/", Rw(T, d.d)), (d.f & 16) != 0 && (T.a += "/"), m = 0, _ = d.j.length; m < _; m++) m != 0 && (T.a += "/"), Rw(T, d.j[m]);
                    d.g != null && (T.a += "?", Rw(T, d.g));
                  } else Rw(T, d.a);
                  d.e != null && (T.a += "#", Rw(T, d.e)), d.b = T.a;
                }
                return d.b;
              }
              function MRg(d, m, _, T, R) {
                var P, U, V, J;
                P = new F7(d), wK(P, (Pa(), hx)), Ei(P, (Cr(), mf), (wb(), SI)), Ei(P, (Vi(), wp), m.c.i), U = new fI(), Ei(U, wp, m.c), d_(U, R), X0(U, P), Ei(m.c, MP, P), V = new F7(d), wK(V, hx), Ei(V, mf, SI), Ei(V, wp, m.d.i), J = new fI(), Ei(J, wp, m.d), d_(J, R), X0(J, V), Ei(m.d, MP, V), oS(m, U), $b(m, J), ewe(0, _.c.length), Tut(_.c, 0, P), Wa(T.c, V), Ei(P, Ymn, zi(1)), Ei(V, Ymn, zi(1));
              }
              function DRg(d, m, _, T) {
                var R, P, U, V, J;
                if (J = cd(cS(Jj, qj(cd(cS(m == null ? 0 : Mm(m), eV)), 15))), R = cd(cS(Jj, qj(cd(cS(_ == null ? 0 : Mm(_), eV)), 15))), V = bdt(d, m, J), U = _dt(d, _, R), V && R == V.a && RK(_, V.g)) return _;
                if (U && !T) throw Gt(new Ga("key already present: " + _));
                return V && $Ae(d, V), U && $Ae(d, U), P = new _un(_, R, m, J), uNt(d, P, U), U && (U.e = null, U.c = null), V && (V.e = null, V.c = null), xgc(d), V ? V.g : null;
              }
              function Wbc(d, m, _) {
                var T, R, P, U, V;
                for (P = 0; P < m; P++) {
                  for (T = 0, V = P + 1; V < m; V++) T = $S($S(cS(kb(d[P], Yk), kb(d[V], Yk)), kb(_[P + V], Yk)), kb(cd(T), Yk)), _[P + V] = cd(T), T = Vce(T, 32);
                  _[P + m] = cd(T);
                }
                for (k_g(_, _, m << 1), T = 0, R = 0, U = 0; R < m; ++R, U++) T = $S($S(cS(kb(d[R], Yk), kb(d[R], Yk)), kb(_[U], Yk)), kb(cd(T), Yk)), _[U] = cd(T), T = Vce(T, 32), ++U, T = $S(T, kb(_[U], Yk)), _[U] = cd(T), T = Vce(T, 32);
                return _;
              }
              function Gbc(d, m, _) {
                var T, R, P, U, V, J, ie, ae;
                if (!twe(m)) {
                  for (J = jn(Zn(pwe(_.c, (Cr(), hpt)))), ie = N(pwe(_.c, P2t), 140), !ie && (ie = new cut()), T = _.a, R = null, V = m.Jc(); V.Ob();) U = N(V.Pb(), 12), ae = 0, R ? (ae = J, ae += R.o.b) : ae = ie.d, P = gge(yPt(new Fce(), U), d.f), oh(d.k, U, P), e6(W9(H9($9(G9(new KB(), 0), sS(l.Math.ceil(ae))), T), P)), R = U, T = P;
                  e6(W9(H9($9(G9(new KB(), 0), sS(l.Math.ceil(ie.a + R.o.b))), T), _.d));
                }
              }
              function PRg(d, m, _, T, R, P, U, V) {
                var J, ie, ae, ge, Ie, $e;
                return $e = !1, Ie = P - _.s, ae = _.t - m.f + (ie = nht(_, Ie, !1), ie.a), T.g + V > Ie ? !1 : (ge = (J = nht(T, Ie, !1), J.a), ae + V + ge <= m.b && (bLt(_, P - _.s), _.c = !0, bLt(T, P - _.s), QLt(T, _.s, _.t + _.d + V), T.k = !0, F5r(_.q, T), $e = !0, R && (pdn(m, T), T.j = m, d.c.length > U && (nNt((Bo(U, d.c.length), N(d.c[U], 186)), T), (Bo(U, d.c.length), N(d.c[U], 186)).a.c.length == 0 && fJ(d, U)))), $e);
              }
              function LRg(d, m) {
                var _, T, R, P, U, V;
                if (m.Tg("Partition midprocessing", 1), R = new Tge(), yf(zh(new Mo(null, new No(d.a, 16)), new GB()), new hKa(R)), R.d != 0) {
                  for (V = N(IP(iBr((P = R.i, new Mo(null, (P || (R.i = new fAe(R, R.c))).Lc()))), GL(new it(), new je(), new lt(), zt(Vt(hM, 1), Qi, 130, 0, [(v3(), dM)]))), 16), T = V.Jc(), _ = N(T.Pb(), 15); T.Ob();) U = N(T.Pb(), 15), EIg(N(Ip(R, _), 22), N(Ip(R, U), 22)), _ = U;
                  m.Ug();
                }
              }
              function Qdt(d, m) {
                var _, T, R, P, U;
                if (d.Ab) {
                  if (d.Ab) {
                    if (U = d.Ab.i, U > 0) {
                      if (R = N(d.Ab.g, 1995), m == null) {
                        for (P = 0; P < U; ++P) if (_ = R[P], _.d == null) return _;
                      } else for (P = 0; P < U; ++P) if (_ = R[P], Eo(m, _.d)) return _;
                    }
                  } else if (m == null) {
                    for (T = new el(d.Ab); T.e != T.i.gc();) if (_ = N(ll(T), 587), _.d == null) return _;
                  } else for (T = new el(d.Ab); T.e != T.i.gc();) if (_ = N(ll(T), 587), Eo(m, _.d)) return _;
                }
                return null;
              }
              function jbc(d, m, _, T, R) {
                var P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un;
                $e = Ogg(d, G5r(m), R), I5r($e, PK(R, yW)), f = null, ot = R, yt = adt(ot, qCc), At = new YYa($e), _fc(At.a, yt), jt = adt(ot, "endPoint"), fn = new JYa($e), vfc(fn.a, jt), kn = Ige(ot, Npn), Un = new nXa($e), jgc(Un.a, kn), ge = PK(R, CHr), P = new Eec(d, $e), eic(P.a, P.b, ge), Ie = PK(R, wHr), U = new Iec(d, $e), tic(U.a, U.b, Ie), ie = Ige(R, EHr), V = new xec(_, $e), mgc(V.b, V.a, ie), ae = Ige(R, THr), J = new Aec(T, $e), ggc(J.b, J.a, ae);
              }
              function Vbc(d, m, _) {
                var T, R, P, U, V, J, ie, ae;
                if (m.p == 0) {
                  for (m.p = 1, U = _, U || (R = new vr(), P = (T = N(nU(hk), 10), new d3(T, N(V9(T, T.length), 10), 0)), U = new uk(R, P)), N(U.a, 16).Ec(m), m.k == (Pa(), mv) && N(U.b, 22).Ec(N(pt(m, (Vi(), Q1)), 64)), J = new Lt(m.j); J.a < J.c.c.length;) for (V = N(Rt(J), 12), ae = Vj(g3(zt(Vt(C3, 1), da, 20, 0, [new TVe(V), new N3e(V)]))); Cl(ae);) ie = N(Bc(ae), 12), Vbc(d, ie.i, U);
                  return U;
                }
                return null;
              }
              function LUr(d, m, _) {
                var T, R, P, U, V;
                switch (V = null, m.g) {
                  case 1:
                    for (R = new Lt(d.j); R.a < R.c.c.length;) if (T = N(Rt(R), 12), is(ts(pt(T, (Vi(), ygi))))) return T;
                    V = new fI(), Ei(V, (Vi(), ygi), (Ca(), !0));
                    break;
                  case 2:
                    for (U = new Lt(d.j); U.a < U.c.c.length;) if (P = N(Rt(U), 12), is(ts(pt(P, (Vi(), kgi))))) return P;
                    V = new fI(), Ei(V, (Vi(), kgi), (Ca(), !0));
                }
                return V && (X0(V, d), d_(V, _), Ukg(V.n, d.o, _)), V;
              }
              function qbc(d, m) {
                var _, T, R, P, U, V;
                for (V = -1, U = new im(), T = new P7(d.b); Y0(T.a) || Y0(T.b);) {
                  for (_ = N(Y0(T.a) ? Rt(T.a) : Rt(T.b), 17), V = l.Math.max(V, jn(Zn(pt(_, (Cr(), LJ))))), _.c == d ? yf(zh(new Mo(null, new No(_.b, 16)), new zl()), new tKa(U)) : yf(zh(new Mo(null, new No(_.b, 16)), new th()), new nKa(U)), P = Lu(U, 0); P.b != P.d.c;) R = N(Du(P), 70), gp(R, (Vi(), l5e)) || Ei(R, l5e, _);
                  Qv(m, U), n2(U);
                }
                return V;
              }
              function Gge(d, m, _, T, R) {
                var P, U, V, J, ie;
                V = R ? T.b : T.a, !YB(d.a, T) && (ie = V > _.s && V < _.c, J = !1, _.e.b != 0 && _.j.b != 0 && (J = J | (l.Math.abs(V - jn(Zn(HVe(_.e)))) < vW && l.Math.abs(V - jn(Zn(HVe(_.j)))) < vW), J = J | (l.Math.abs(V - jn(Zn(j9(_.e)))) < vW && l.Math.abs(V - jn(Zn(j9(_.j)))) < vW)), (ie || J) && (U = N(pt(m, (Cr(), mC)), 78), U || (U = new $L(), Ei(m, mC, U)), P = new BS(T), Xg(U, P, U.c.b, U.c), Jf(d.a, P)));
              }
              function NRg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge;
                for (_.Tg("Processor set coordinates", 1), d.a = m.b.b == 0 ? 1 : m.b.b, ie = null, T = Lu(m.b, 0); !ie && T.b != T.d.c;) ge = N(Du(T), 40), is(ts(pt(ge, (Sm(), yre)))) && (ie = ge, J = ge.e, J.a = N(pt(ge, H2t), 15).a, J.b = N(pt(ge, W2t), 15).a);
                V = Xci(ie), ae = 1;
                do V = i1g((R = V, _.dh(ae), R)), ae = V.b / d.a | 0; while (V.b != 0);
                for (U = Lu(m.b, 0); U.b != U.d.c;) P = N(Du(U), 40), U_(P.e, new sr(P.f.a / 2, P.f.b / 2));
                _.Ug();
              }
              function ORg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt;
                for (_ = !1, ae = jn(Zn(pt(m, (Cr(), Rle)))), ot = ire * ae, R = new Lt(m.b); R.a < R.c.c.length;) for (T = N(Rt(R), 25), ie = new Lt(T.a), P = N(Rt(ie), 9), ge = m3r(d.a[P.p]); ie.a < ie.c.c.length;) V = N(Rt(ie), 9), Ie = m3r(d.a[V.p]), ge != Ie && ($e = pAe(d.b, P, V), U = P.n.b + P.o.b + P.d.a + ge.a + $e, J = V.n.b - V.d.d + Ie.a, U > J + ot && (yt = ge.g + Ie.g, Ie.a = (Ie.g * Ie.a + ge.g * ge.a) / yt, Ie.g = yt, ge.f = Ie, _ = !0)), P = V, ge = Ie;
                return _;
              }
              function FRg(d, m, _) {
                var T, R, P, U, V, J, ie, ae;
                for (_.Tg(Lwc, 1), kE(d.b), kE(d.a), V = null, P = Lu(m.b, 0); !V && P.b != P.d.c;) ie = N(Du(P), 40), is(ts(pt(ie, (Sm(), yre)))) && (V = ie);
                for (J = new im(), Xg(J, V, J.c.b, J.c), ySc(d, J), ae = Lu(m.b, 0); ae.b != ae.d.c;) ie = N(Du(ae), 40), U = td(pt(ie, (Sm(), Tpt))), R = ox(d.b, U) != null ? N(ox(d.b, U), 15).a : 0, Ei(ie, _fi, zi(R)), T = 1 + (ox(d.a, U) != null ? N(ox(d.a, U), 15).a : 0), Ei(ie, Xqr, zi(T));
                _.Ug();
              }
              function zbc(d) {
                Lke(d, new Uge(Dke(Ake(Mke(Rke(new age(), Jge), "ELK Box"), "Algorithm for packing of unconnected boxes, i.e. graphs without edges."), new sGa()))), ar(d, Jge, Mwe, KKr), ar(d, Jge, Rwe, 15), ar(d, Jge, WNt, zi(0)), ar(d, Jge, uHr, Nr(VKr)), ar(d, Jge, KAe, Nr(oLc)), ar(d, Jge, KBe, Nr(aLc)), ar(d, Jge, cze, rCc), ar(d, Jge, mht, Nr(qKr)), ar(d, Jge, YBe, Nr(zKr)), ar(d, Jge, dHr, Nr(hvi)), ar(d, Jge, kpn, Nr(sLc));
              }
              function Kbc(d, m) {
                var _, T, R, P, U, V, J, ie, ae;
                if (R = d.i, U = R.o.a, P = R.o.b, U <= 0 && P <= 0) return Rr(), n1;
                switch (ie = d.n.a, ae = d.n.b, V = d.o.a, _ = d.o.b, m.g) {
                  case 2:
                  case 1:
                    if (ie < 0) return Rr(), za;
                    if (ie + V > U) return Rr(), bc;
                    break;
                  case 4:
                  case 3:
                    if (ae < 0) return Rr(), qa;
                    if (ae + _ > P) return Rr(), Ol;
                }
                return J = (ie + V / 2) / U, T = (ae + _ / 2) / P, J + T <= 1 && J - T <= 0 ? (Rr(), za) : J + T >= 1 && J - T >= 0 ? (Rr(), bc) : T < .5 ? (Rr(), qa) : (Rr(), Ol);
              }
              function Ybc(d, m, _, T, R, P, U) {
                var V, J, ie, ae, ge, Ie;
                for (Ie = new Z3e(), ie = m.Jc(); ie.Ob();) for (V = N(ie.Pb(), 837), ge = new Lt(V.Pf()); ge.a < ge.c.c.length;) ae = N(Rt(ge), 187), ui(ae.mf((Dd(), vvi))) === ui((N7(), oKe)) && (Ibc(Ie, ae, !1, T, R, P, U), Hdt(d, Ie));
                for (J = _.Jc(); J.Ob();) for (V = N(J.Pb(), 837), ge = new Lt(V.Pf()); ge.a < ge.c.c.length;) ae = N(Rt(ge), 187), ui(ae.mf((Dd(), vvi))) === ui((N7(), uCe)) && (Ibc(Ie, ae, !0, T, R, P, U), Hdt(d, Ie));
              }
              function BRg(d, m, _) {
                var T, R, P, U, V, J, ie;
                for (U = new el((!d.a && (d.a = new Bi(vd, d, 10, 11)), d.a)); U.e != U.i.gc();) for (P = N(ll(U), 26), R = new ja(Za(Jie(P).a.Jc(), new M())); Cl(R);) T = N(Bc(R), 85), !Vdt(T) && !Vdt(T) && !$ge(T) && (J = N(K0(lC(_.f, P)), 40), ie = N(Da(_, GC(N(En((!T.c && (T.c = new ha(mu, T, 5, 8)), T.c), 0), 84))), 40), J && ie && (V = new G3r(J, ie), Ei(V, (Sm(), Ept), T), NT(V, T), Bd(J.d, V), Bd(ie.b, V), Bd(m.a, V)));
              }
              function URg(d, m) {
                var _, T, R, P, U, V, J, ie;
                for (J = N(N(Ip(d.r, m), 22), 83).Jc(); J.Ob();) V = N(J.Pb(), 115), R = V.c ? Xic(V.c) : 0, R > 0 ? V.a ? (ie = V.b.Kf().b, R > ie && (d.v || V.c.d.c.length == 1 ? (U = (R - ie) / 2, V.d.d = U, V.d.a = U) : (_ = N(Fr(V.c.d, 0), 187).Kf().b, T = (_ - ie) / 2, V.d.d = l.Math.max(0, T), V.d.a = R - T - ie))) : V.d.a = d.t + R : Zut(d.u) && (P = Q6r(V.b), P.d < 0 && (V.d.d = -P.d), P.d + P.a > V.b.Kf().b && (V.d.a = P.d + P.a - V.b.Kf().b));
              }
              function t6() {
                t6 = K, i5e = new ey((Dd(), tOt), zi(1)), pmn = new ey(UJ, 80), mEc = new ey(CYr, 5), rEc = new ey(tKe, aze), hEc = new ey(Evi, zi(1)), pEc = new ey(Ivi, (Ca(), !0)), $Wr = new mge(50), uEc = new ey(aV, $Wr), FWr = J2t, HWr = $pt, sEc = new ey(fvi, !1), UWr = eOt, cEc = oCe, lEc = Sre, aEc = Ple, oEc = IRe, dEc = aCe, BWr = (c4r(), ZTc), kmi = tEc, hmn = XTc, Smi = QTc, WWr = eEc, vEc = rKe, _Ec = Qgn, fEc = lCe, gEc = iKe, GWr = (EBe(), hCe), new ey(T5e, GWr);
              }
              function $Rg(d, m) {
                var _;
                switch (xLt(d)) {
                  case 6:
                    return Sb(m);
                  case 7:
                    return Bke(m);
                  case 8:
                    return Fke(m);
                  case 3:
                    return Array.isArray(m) && (_ = xLt(m), !(_ >= 14 && _ <= 16));
                  case 11:
                    return m != null && typeof m === hdi;
                  case 12:
                    return m != null && (typeof m === INt || typeof m == hdi);
                  case 0:
                    return Fli(m, d.__elementTypeId$);
                  case 2:
                    return _ai(m) && m.Rm !== X;
                  case 1:
                    return _ai(m) && m.Rm !== X || Fli(m, d.__elementTypeId$);
                  default:
                    return !0;
                }
              }
              function HRg(d) {
                var m, _, T, R;
                T = d.o, Wke(), d.A.dc() || lp(d.A, DWr) ? R = T.a : (d.D ? R = l.Math.max(T.a, Gdt(d.f)) : R = Gdt(d.f), d.A.Gc((o2(), lOt)) && !d.B.Gc((YL(), Ypt)) && (R = l.Math.max(R, Gdt(N(Mw(d.p, (Rr(), qa)), 253))), R = l.Math.max(R, Gdt(N(Mw(d.p, Ol), 253)))), m = jdc(d), m && (R = l.Math.max(R, m.a))), is(ts(d.e.Rf().mf((Dd(), oCe)))) ? T.a = l.Math.max(T.a, R) : T.a = R, _ = d.f.i, _.c = 0, _.b = R, jui(d.f);
              }
              function Xbc(d, m) {
                var _, T, R, P;
                return T = l.Math.min(l.Math.abs(d.c - (m.c + m.b)), l.Math.abs(d.c + d.b - m.c)), P = l.Math.min(l.Math.abs(d.d - (m.d + m.a)), l.Math.abs(d.d + d.a - m.d)), _ = l.Math.abs(d.c + d.b / 2 - (m.c + m.b / 2)), _ > d.b / 2 + m.b / 2 || (R = l.Math.abs(d.d + d.a / 2 - (m.d + m.a / 2)), R > d.a / 2 + m.a / 2) ? 1 : _ == 0 && R == 0 ? 0 : _ == 0 ? P / R + 1 : R == 0 ? T / _ + 1 : l.Math.min(T / _, P / R) + 1;
              }
              function WRg(d, m) {
                var _, T, R, P, U, V, J;
                for (P = 0, V = 0, J = 0, R = new Lt(d.f.e); R.a < R.c.c.length;) T = N(Rt(R), 155), m != T && (U = d.i[m.a][T.a], P += U, _ = Hie(m.d, T.d), _ > 0 && d.d != (hdt(), Tmi) && (V += U * (T.d.a + d.a[m.a][T.a] * (m.d.a - T.d.a) / _)), _ > 0 && d.d != (hdt(), wmi) && (J += U * (T.d.b + d.a[m.a][T.a] * (m.d.b - T.d.b) / _)));
                switch (d.d.g) {
                  case 1:
                    return new sr(V / P, m.d.b);
                  case 2:
                    return new sr(m.d.a, J / P);
                  default:
                    return new sr(V / P, J / P);
                }
              }
              function Zbc(d) {
                var m, _, T, R, P, U;
                for (_ = (!d.a && (d.a = new kv(FO, d, 5)), d.a).i + 2, U = new iA(_), fr(U, new sr(d.j, d.k)), yf(new Mo(null, (!d.a && (d.a = new kv(FO, d, 5)), new No(d.a, 16))), new VYa(U)), fr(U, new sr(d.b, d.c)), m = 1; m < U.c.length - 1;) T = (Bo(m - 1, U.c.length), N(U.c[m - 1], 8)), R = (Bo(m, U.c.length), N(U.c[m], 8)), P = (Bo(m + 1, U.c.length), N(U.c[m + 1], 8)), T.a == R.a && R.a == P.a || T.b == R.b && R.b == P.b ? fJ(U, m) : ++m;
                return U;
              }
              function Qbc(d, m) {
                bqe();
                var _, T, R, P, U;
                if (U = N(pt(d.i, (Cr(), mf)), 102), P = d.j.g - m.j.g, P != 0 || !(U == (wb(), Lle) || U == uV || U == SI)) return 0;
                if (U == (wb(), Lle) && (_ = N(pt(d, NJ), 15), T = N(pt(m, NJ), 15), _ && T && (R = _.a - T.a, R != 0))) return R;
                switch (d.j.g) {
                  case 1:
                    return Up(d.n.a, m.n.a);
                  case 2:
                    return Up(d.n.b, m.n.b);
                  case 3:
                    return Up(m.n.a, d.n.a);
                  case 4:
                    return Up(m.n.b, d.n.b);
                  default:
                    throw Gt(new cC(K8r));
                }
              }
              function Jbc(d, m) {
                var _, T, R, P, U, V, J;
                for (_ = anc(pJa(dJa(hJa(new KNr(), m), new Tun(m.e)), dIc), d.a), m.j.c.length == 0 || Jlc(N(Fr(m.j, 0), 60).a, _), J = new msi(), oh(d.e, _, J), U = new Qf(), V = new Qf(), P = new Lt(m.k); P.a < P.c.c.length;) R = N(Rt(P), 17), Jf(U, R.c), Jf(V, R.d);
                T = U.a.gc() - V.a.gc(), T < 0 ? ($Lt(J, !0, (wv(), gC)), $Lt(J, !1, jC)) : T > 0 && ($Lt(J, !1, (wv(), gC)), $Lt(J, !0, jC)), rA(m.g, new GJa(d, _)), oh(d.g, m, _);
              }
              function NUr() {
                NUr = K, aPc = new io(G$r, (Ca(), !1)), zi(-1), ePc = new io(j$r, zi(-1)), zi(-1), tPc = new io(V$r, zi(-1)), nPc = new io(q$r, !1), iPc = new io(z$r, !1), Kzr = (Gun(), Zfi), dPc = new io(K$r, Kzr), hPc = new io(Y$r, -1), zzr = (Hdn(), zfi), uPc = new io(X$r, zzr), lPc = new io(Z$r, !0), Vzr = (Qun(), Qfi), oPc = new io(Q$r, Vzr), sPc = new io(J$r, !1), zi(1), rPc = new io(eHr, zi(1)), qzr = (Odn(), Jfi), cPc = new io(tHr, qzr);
              }
              function eyc() {
                eyc = K;
                var d;
                for (hWr = zt(Vt(nd, 1), lh, 30, 15, [-1, -1, 30, 19, 15, 13, 11, 11, 10, 9, 9, 8, 8, 8, 8, 7, 7, 7, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 5]), smi = gi(nd, lh, 30, 37, 15, 1), V1c = zt(Vt(nd, 1), lh, 30, 15, [-1, -1, 63, 40, 32, 28, 25, 23, 21, 20, 19, 19, 18, 18, 17, 17, 16, 16, 16, 15, 15, 15, 15, 14, 14, 14, 14, 14, 14, 13, 13, 13, 13, 13, 13, 13, 13]), pWr = gi(yfe, pkc, 30, 37, 14, 1), d = 2; d <= 36; d++) smi[d] = sS(l.Math.pow(d, hWr[d])), pWr[d] = rNt(MNt, smi[d]);
              }
              function GRg(d) {
                var m;
                if ((!d.a && (d.a = new Bi(Qm, d, 6, 6)), d.a).i != 1) throw Gt(new Ga(RCc + (!d.a && (d.a = new Bi(Qm, d, 6, 6)), d.a).i));
                return m = new $L(), Yci(N(En((!d.b && (d.b = new ha(mu, d, 4, 7)), d.b), 0), 84)) && aS(m, BSc(d, Yci(N(En((!d.b && (d.b = new ha(mu, d, 4, 7)), d.b), 0), 84)), !1)), Yci(N(En((!d.c && (d.c = new ha(mu, d, 5, 8)), d.c), 0), 84)) && aS(m, BSc(d, Yci(N(En((!d.c && (d.c = new ha(mu, d, 5, 8)), d.c), 0), 84)), !0)), m;
              }
              function tyc(d, m) {
                var _, T, R, P, U;
                for (m.d ? R = d.a.c == (oW(), mfe) ? Nf(m.b) : Dm(m.b) : R = d.a.c == (oW(), OJ) ? Nf(m.b) : Dm(m.b), P = !1, T = new ja(Za(R.a.Jc(), new M())); Cl(T);) if (_ = N(Bc(T), 17), U = is(d.a.f[d.a.g[m.b.p].p]), !(!U && !Uy(_) && _.c.i.c == _.d.i.c) && !(is(d.a.n[d.a.g[m.b.p].p]) || is(d.a.n[d.a.g[m.b.p].p])) && (P = !0, YB(d.b, d.a.g[hwg(_, m.b).p]))) return m.c = !0, m.a = _, m;
                return m.c = P, m.a = null, m;
              }
              function OUr(d, m, _) {
                var T, R, P, U, V, J, ie;
                if (T = _.gc(), T == 0) return !1;
                if (d.Nj()) {
                  if (J = d.Oj(), G9r(d, m, _), U = T == 1 ? d.Gj(3, null, _.Jc().Pb(), m, J) : d.Gj(5, null, _, m, J), d.Kj()) {
                    for (V = T < 100 ? null : new Iie(T), P = m + T, R = m; R < P; ++R) ie = d.vj(R), V = d.Lj(ie, V), V = V;
                    V ? (V.lj(U), V.mj()) : d.Hj(U);
                  } else d.Hj(U);
                } else if (G9r(d, m, _), d.Kj()) {
                  for (V = T < 100 ? null : new Iie(T), P = m + T, R = m; R < P; ++R) V = d.Lj(d.vj(R), V);
                  V && V.mj();
                }
                return !0;
              }
              function nyc(d, m, _) {
                var T, R, P, U, V;
                return d.Nj() ? (R = null, P = d.Oj(), T = d.Gj(1, V = (U = d.Bj(m, d.Xi(m, _)), U), _, m, P), d.Kj() && !(d.Wi() && V ? lp(V, _) : ui(V) === ui(_)) && (V && (R = d.Mj(V, R)), R = d.Lj(_, R)), R ? (R.lj(T), R.mj()) : d.Hj(T), V) : (V = (U = d.Bj(m, d.Xi(m, _)), U), d.Kj() && !(d.Wi() && V ? lp(V, _) : ui(V) === ui(_)) && (R = null, V && (R = d.Mj(V, null)), R = d.Lj(_, R), R && R.mj()), V);
              }
              function FUr(d, m) {
                var _, T, R, P, U, V, J, ie, ae;
                if (d.e = m, d.f = N(pt(m, (Wie(), mmn)), 234), L0g(m), d.d = l.Math.max(m.e.c.length * 16 + m.c.c.length, 256), !is(ts(pt(m, (t6(), FWr))))) for (ae = d.e.e.c.length, J = new Lt(m.e); J.a < J.c.c.length;) V = N(Rt(J), 155), ie = V.d, ie.a = lai(d.f) * ae, ie.b = lai(d.f) * ae;
                for (_ = m.b, P = new Lt(m.c); P.a < P.c.c.length;) if (R = N(Rt(P), 291), T = N(pt(R, WWr), 15).a, T > 0) {
                  for (U = 0; U < T; U++) fr(_, new Xrc(R));
                  Rvc(R);
                }
              }
              function jRg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge;
                for (m.Tg("Hypernodes processing", 1), R = new Lt(d.b); R.a < R.c.c.length;) for (T = N(Rt(R), 25), V = new Lt(T.a); V.a < V.c.c.length;) if (U = N(Rt(V), 9), is(ts(pt(U, (Cr(), agn)))) && U.j.c.length <= 2) {
                  for (ge = 0, ae = 0, _ = 0, P = 0, ie = new Lt(U.j); ie.a < ie.c.c.length;) switch (J = N(Rt(ie), 12), J.j.g) {
                    case 1:
                      ++ge;
                      break;
                    case 2:
                      ++ae;
                      break;
                    case 3:
                      ++_;
                      break;
                    case 4:
                      ++P;
                  }
                  ge == 0 && _ == 0 && ZLg(d, U, P <= ae);
                }
                m.Ug();
              }
              function iyc(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                if (Ie = new Xke(d.Yg()), Y9(m, Lh, Ie), _ && !d.Wg().a.dc()) for (ae = new Nce(), Y9(m, "logs", ae), V = 0, ot = new Jxe(d.Wg().b.Jc()); ot.b.Ob();) $e = td(ot.b.Pb()), ge = new Xke($e), rwe(ae, V), nci(ae, V, ge), ++V;
                if (T && (ie = new bcn(d.Vg()), Y9(m, "executionTime", ie)), !d.Xg().a.dc()) for (U = new Nce(), Y9(m, Tpi, U), V = 0, P = new Jxe(d.Xg().b.Jc()); P.b.Ob();) R = N(P.b.Pb(), 852), J = new H3e(), rwe(U, V), nci(U, V, J), iyc(R, J, _, T), ++V;
              }
              function BUr() {
                BUr = K, $si(), k2c = new HVa(), zt(Vt(x5e, 2), lr, 376, 0, [zt(Vt(x5e, 1), Jpn, 589, 0, [new fPt(d1c)])]), zt(Vt(x5e, 2), lr, 376, 0, [zt(Vt(x5e, 1), Jpn, 589, 0, [new fPt(qHr)])]), zt(Vt(x5e, 2), lr, 376, 0, [zt(Vt(x5e, 1), Jpn, 589, 0, [new fPt(h1c)]), zt(Vt(x5e, 1), Jpn, 589, 0, [new fPt(qHr)])]), new Die("-1"), zt(Vt(x5e, 2), lr, 376, 0, [zt(Vt(x5e, 1), Jpn, 589, 0, [new fPt("\\c+")])]), new Die("0"), new Die("0"), new Die("1"), new Die("0"), new Die(_1c);
              }
              function VRg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge;
                for (_.Tg("Hyperedge merging", 1), SEg(d, m), J = new Hb(m.b, 0); J.b < J.d.gc();) if (V = (gl(J.b < J.d.gc()), N(J.d.Xb(J.c = J.b++), 25)), ae = V.a, ae.c.length != 0) for (T = null, R = null, P = null, U = null, ie = 0; ie < ae.c.length; ie++) T = (Bo(ie, ae.c.length), N(ae.c[ie], 9)), R = T.k, R == (Pa(), ev) && U == ev && (ge = HMg(T, P), ge.a && (Vxg(T, P, ge.b, ge.c), Bo(ie, ae.c.length), C2r(ae.c, ie, 1), --ie, T = P, R = U)), P = T, U = R;
                _.Ug();
              }
              function qRg(d, m, _, T, R) {
                var P, U, V, J, ie, ae, ge;
                for (U = new Lt(m); U.a < U.c.c.length;) {
                  if (P = N(Rt(U), 17), J = P.c, _.a._b(J)) ie = (Ege(), bre);else if (T.a._b(J)) ie = (Ege(), yRe);else throw Gt(new Ga("Source port must be in one of the port sets."));
                  if (ae = P.d, _.a._b(ae)) ge = (Ege(), bre);else if (T.a._b(ae)) ge = (Ege(), yRe);else throw Gt(new Ga("Target port must be in one of the port sets."));
                  V = new qfc(P, ie, ge), oh(d.b, P, V), Wa(R.c, V);
                }
              }
              function Ohn(d) {
                var m, _;
                return d.c && d.c.Sh() && (_ = N(d.c, 52), d.c = N(zie(d, _), 143), d.c != _ && ((d.Db & 4) != 0 && (d.Db & 1) == 0 && sp(d, new eb(d, 9, 2, _, d.c)), wn(d.Cb, 403) ? d.Db >> 16 == -15 && d.Cb.Vh() && wci(new _ci(d.Cb, 9, 13, _, d.c, TJ(jL(N(d.Cb, 62)), d))) : wn(d.Cb, 88) && d.Db >> 16 == -23 && d.Cb.Vh() && (m = d.c, wn(m, 88) || (m = (Uo(), m5)), wn(_, 88) || (_ = (Uo(), m5)), wci(new _ci(d.Cb, 9, 10, _, m, TJ(mI(N(d.Cb, 29)), d)))))), d.c;
              }
              function ryc(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot;
                if (m == _) return !0;
                if (m = $4r(d, m), _ = $4r(d, _), T = jli(m), T) {
                  if (ae = jli(_), ae != T) return ae ? (J = T.kk(), ot = ae.kk(), J == ot && J != null) : !1;
                  if (U = (!m.d && (m.d = new kv(ew, m, 1)), m.d), P = U.i, Ie = (!_.d && (_.d = new kv(ew, _, 1)), _.d), P == Ie.i) {
                    for (ie = 0; ie < P; ++ie) if (R = N(En(U, ie), 87), ge = N(En(Ie, ie), 87), !ryc(d, R, ge)) return !1;
                  }
                  return !0;
                } else return V = m.e, $e = _.e, V == $e;
              }
              function syc(d, m, _, T) {
                var R, P, U, V, J, ie, ae, ge;
                if (jK(d.e, m)) {
                  for (ge = QA(d.e.Ah(), m), P = N(d.g, 122), ae = null, J = -1, V = -1, R = 0, ie = 0; ie < d.i; ++ie) U = P[ie], ge.$l(U.Jk()) && (R == _ && (J = ie), R == T && (V = ie, ae = U.kd()), ++R);
                  if (J == -1) throw Gt(new eA(xpi + _ + _le + R));
                  if (V == -1) throw Gt(new eA(Api + T + _le + R));
                  return Rdt(d, J, V), QN(d.e) && EVe(d, Fie(d, 7, m, zi(T), ae, _, !0)), ae;
                } else throw Gt(new Ga("The feature must be many-valued to support move"));
              }
              function oyc(d, m, _, T) {
                var R, P, U, V, J;
                switch (J = new BS(m.n), J.a += m.o.a / 2, J.b += m.o.b / 2, V = jn(Zn(pt(m, (Cr(), Ywe)))), P = d.f, U = d.d, R = d.c, N(pt(m, (Vi(), Q1)), 64).g) {
                  case 1:
                    J.a += U.b + R.a - _ / 2, J.b = -T - V, m.n.b = -(U.d + V + R.b);
                    break;
                  case 2:
                    J.a = P.a + U.b + U.c + V, J.b += U.d + R.b - T / 2, m.n.a = P.a + U.c + V - R.a;
                    break;
                  case 3:
                    J.a += U.b + R.a - _ / 2, J.b = P.b + U.d + U.a + V, m.n.b = P.b + U.a + V - R.b;
                    break;
                  case 4:
                    J.a = -_ - V, J.b += U.d + R.b - T / 2, m.n.a = -(U.b + V + R.a);
                }
                return J;
              }
              function zRg(d, m, _) {
                var T, R;
                T = m.c.i, R = _.d.i, T.k == (Pa(), ev) ? (Ei(d, (Vi(), fU), N(pt(T, fU), 12)), Ei(d, a5, N(pt(T, a5), 12)), Ei(d, jwe, ts(pt(T, jwe)))) : T.k == TE ? (Ei(d, (Vi(), fU), N(pt(T, fU), 12)), Ei(d, a5, N(pt(T, a5), 12)), Ei(d, jwe, (Ca(), !0))) : R.k == TE ? (Ei(d, (Vi(), fU), N(pt(R, fU), 12)), Ei(d, a5, N(pt(R, a5), 12)), Ei(d, jwe, (Ca(), !0))) : (Ei(d, (Vi(), fU), m.c), Ei(d, a5, _.d));
              }
              function KRg(d) {
                var m, _, T, R, P, U, V;
                for (d.o = new mAe(), T = new im(), U = new Lt(d.e.a); U.a < U.c.c.length;) P = N(Rt(U), 124), MAe(P).c.length == 1 && Xg(T, P, T.c.b, T.c);
                for (; T.b != 0;) P = N(T.b == 0 ? null : (gl(T.b != 0), m3(T, T.a.a)), 124), MAe(P).c.length != 0 && (m = N(Fr(MAe(P), 0), 217), _ = P.g.a.c.length > 0, V = $dn(m, P), jOr(_ ? V.b : V.g, m), MAe(V).c.length == 1 && Xg(T, V, T.c.b, T.c), R = new uk(P, m), Uie(d.o, R), oM(d.e.a, P));
              }