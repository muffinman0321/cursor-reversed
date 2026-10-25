function I$n(t, n, o, c, d, f, y) {
                  var v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe, mt, pt, Ot, un, sn, Dn, jn, gr, Gr, Ba;
                  for (Y = 0, Dn = 0, S = new he(t); S.a < S.c.c.length;) v = h(fe(S), 26), q2t(v), Y = g.Math.max(Y, v.g), Dn += v.g * v.f;
                  for (ee = Dn / t.c.length, sn = C3n(t, ee), Dn += t.c.length * sn, Dn += g.Math.sqrt(Dn) * (o.a + o.d), Dn += g.Math.sqrt(Dn) * o.c, Y = g.Math.max(Y, g.Math.sqrt(Dn * y)) + o.b, Gr = o.b, Ba = o.d, G = 0, N = o.b + o.c, un = new la(), yi(un, kt(0)), pt = new la(), T = new bs(t, 0); T.b < T.d.gc();) v = (Sr(T.b < T.d.gc()), h(T.d.Xb(T.c = T.b++), 26)), gr = v.g, D = v.f, Gr + gr > Y && (f && (Vs(pt, G), Vs(un, kt(T.b - 1))), Gr = o.b, Ba += G + n, G = 0, N = g.Math.max(N, o.b + o.c + gr)), fp(v, Gr), hp(v, Ba), N = g.Math.max(N, Gr + gr + o.c), G = g.Math.max(G, D), Gr += gr + n;
                  if (N = g.Math.max(N, c), jn = Ba + G + o.a, jn < d && (G += d - jn, jn = d), f) for (Gr = o.b, T = new bs(t, 0), Vs(un, kt(t.c.length)), Ot = Ur(un, 0), ve = h(Br(Ot), 15).a, Vs(pt, G), mt = Ur(pt, 0), Xe = 0; T.b < T.d.gc();) T.b == ve && (Gr = o.b, Xe = Qe(it(Br(mt))), ve = h(Br(Ot), 15).a), v = (Sr(T.b < T.d.gc()), h(T.d.Xb(T.c = T.b++), 26)), Pe = v.f, Wv(v, Xe), se = Xe, T.b == ve && (me = N - Gr - o.c, Oe = v.g, Hv(v, me), $6e(v, new Et(me, se), new Et(Oe, Pe))), Gr += v.g + n;
                  return new Et(N, jn);
                }
                i(I$n, "tod");
                function N$n(t, n, o) {
                  var c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe, mt, pt, Ot, un, sn, Dn, jn, gr;
                  if (o.Tg("Spline edge routing", 1), n.b.c.length == 0) {
                    n.f.a = 0, o.Ug();
                    return;
                  }
                  Pe = Qe(it(ae(n, (Mt(), D5)))), v = Qe(it(ae(n, A_))), y = Qe(it(ae(n, j5))), ve = h(ae(n, K8e), 349), un = ve == (XE(), TO), Ot = Qe(it(ae(n, q6t))), t.d = n, t.j.c.length = 0, t.a.c.length = 0, Bl(t.k), S = h(Dt(n.b, 0), 25), N = nW(S.a, (dZ(), OK)), ee = h(Dt(n.b, n.b.c.length - 1), 25), D = nW(ee.a, OK), se = new he(n.b), me = null, gr = 0;
                  do {
                    for (Oe = se.a < se.c.c.length ? h(fe(se), 25) : null, u$n(t, me, Oe), j8n(t), sn = Zsn(y2n(QW(Oi(new En(null, new An(t.i, 16)), new GU()), new wne()))), jn = 0, Xe = gr, G = !me || N && me == S, Y = !Oe || D && Oe == ee, sn > 0 ? (T = 0, me && (T += v), T += (sn - 1) * y, Oe && (T += v), un && Oe && (T = g.Math.max(T, Z7n(Oe, y, Pe, Ot))), T < Pe && !G && !Y && (jn = (Pe - T) / 2, T = Pe), Xe += T) : !G && !Y && (Xe += Pe), Oe && oCe(Oe, Xe), pt = new he(t.i); pt.a < pt.c.c.length;) mt = h(fe(pt), 132), mt.a.c = gr, mt.a.b = Xe - gr, mt.F = jn, mt.p = !me;
                    Mo(t.a, t.i), gr = Xe, Oe && (gr += Oe.c.a), me = Oe, G = Y;
                  } while (Oe);
                  for (d = new he(t.j); d.a < d.c.c.length;) c = h(fe(d), 17), f = a2n(t, c), ft(c, (_t(), W9), f), Dn = c9n(t, c), ft(c, _k, Dn);
                  n.f.a = gr, t.d = null, o.Ug();
                }
                i(N$n, "oRc");
                function R$n(t, n) {
                  var o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe, mt, pt, Ot, un, sn, Dn;
                  for (t.b = n, t.a = h(ae(n, (Mt(), G6t)), 15).a, t.c = h(ae(n, H6t), 15).a, t.c == 0 && (t.c = Pi), me = new bs(n.b, 0); me.b < me.d.gc();) {
                    for (se = (Sr(me.b < me.d.gc()), h(me.d.Xb(me.c = me.b++), 25)), v = new Nt(), N = -1, Xe = -1, Oe = new he(se.a); Oe.a < Oe.c.c.length;) Pe = h(fe(Oe), 9), Sh((FL(), new nr(or(tb(Pe).a.Jc(), new L())))) >= t.a && (c = uEn(t, Pe), N = g.Math.max(N, c.b), Xe = g.Math.max(Xe, c.d), It(v, new ic(Pe, c)));
                    for (un = new Nt(), T = 0; T < N; ++T) Uw(un, 0, (Sr(me.b > 0), me.a.Xb(me.c = --me.b), sn = new Jl(t.b), ux(me, sn), Sr(me.b < me.d.gc()), me.d.Xb(me.c = me.b++), sn));
                    for (y = new he(v); y.a < y.c.c.length;) if (d = h(fe(y), 49), Y = h(d.b, 566).a, !!Y) for (G = new he(Y); G.a < G.c.c.length;) D = h(fe(G), 9), I4e(t, D, due, un);
                    for (o = new Nt(), S = 0; S < Xe; ++S) It(o, (Dn = new Jl(t.b), ux(me, Dn), Dn));
                    for (f = new he(v); f.a < f.c.c.length;) if (d = h(fe(f), 49), Ot = h(d.b, 566).c, !!Ot) for (pt = new he(Ot); pt.a < pt.c.c.length;) mt = h(fe(pt), 9), I4e(t, mt, pue, o);
                  }
                  for (ve = new bs(n.b, 0); ve.b < ve.d.gc();) ee = (Sr(ve.b < ve.d.gc()), h(ve.d.Xb(ve.c = ve.b++), 25)), ee.a.c.length == 0 && up(ve);
                }
                i(R$n, "F3b");
                function pwt(t, n) {
                  var o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe;
                  if (se = t.i != 0, Oe = !1, ve = null, Ip(t.e)) {
                    if (N = n.gc(), N > 0) {
                      for (G = N < 100 ? null : new p2(N), T = new W3e(n), ee = T.g, ve = dt(ii, Ti, 30, N, 15, 1), c = 0, Xe = new Gv(N), d = 0; d < t.i; ++d) {
                        v = t.g[d], Y = v;
                        e: for (Pe = 0; Pe < 2; ++Pe) {
                          for (S = N; --S >= 0;) if (Y != null ? Xi(Y, ee[S]) : ct(Y) === ct(ee[S])) {
                            ve.length <= c && (me = ve, ve = dt(ii, Ti, 30, 2 * ve.length, 15, 1), ru(me, 0, ve, 0, c)), ve[c++] = d, qr(Xe, ee[S]);
                            break e;
                          }
                          if (Y = Y, ct(Y) === ct(v)) break;
                        }
                      }
                      if (T = Xe, ee = Xe.g, N = c, c > ve.length && (me = ve, ve = dt(ii, Ti, 30, c, 15, 1), ru(me, 0, ve, 0, c)), c > 0) {
                        for (Oe = !0, f = 0; f < c; ++f) Y = ee[f], G = Yrt(t, h(Y, 75), G);
                        for (y = c; --y >= 0;) f9(t, ve[y]);
                        if (c != N) {
                          for (d = N; --d >= c;) f9(T, d);
                          me = ve, ve = dt(ii, Ti, 30, c, 15, 1), ru(me, 0, ve, 0, c);
                        }
                        n = T;
                      }
                    }
                  } else for (n = p3n(t, n), d = t.i; --d >= 0;) n.Gc(t.g[d]) && (f9(t, d), Oe = !0);
                  if (Oe) {
                    if (ve != null) {
                      for (o = n.gc(), D = o == 1 ? _N(t, 4, n.Jc().Pb(), null, ve[0], se) : _N(t, 6, n, ve, ve[0], se), G = o < 100 ? null : new p2(o), d = n.Jc(); d.Ob();) Y = d.Pb(), G = P_e(t, h(Y, 75), G);
                      G ? (G.lj(D), G.mj()) : Vi(t.e, D);
                    } else {
                      for (G = vdn(n.gc()), d = n.Jc(); d.Ob();) Y = d.Pb(), G = P_e(t, h(Y, 75), G);
                      G && G.mj();
                    }
                    return !0;
                  } else return !1;
                }
                i(pwt, "yJd");
                function M$n(t, n) {
                  var o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe;
                  for (o = new bht(n), o.a || o8n(n), T = iSn(n), S = new Bv(), me = new T0t(), se = new he(n.a); se.a < se.c.c.length;) for (ee = h(fe(se), 9), d = new nr(or(ba(ee).a.Jc(), new L())); Ar(d);) c = h(hr(d), 17), (c.c.i.k == (Xn(), To) || c.d.i.k == To) && (N = xTn(t, c, T, me), Sn(S, pse(N.d), N.a));
                  for (y = new Nt(), Oe = h(ae(o.c, (_t(), gy)), 22).Jc(); Oe.Ob();) {
                    switch (Pe = h(Oe.Pb(), 64), Y = me.c[Pe.g], G = me.b[Pe.g], v = me.a[Pe.g], f = null, ve = null, Pe.g) {
                      case 4:
                        f = new Uf(t.d.a, Y, T.b.a - t.d.a, G - Y), ve = new Uf(t.d.a, Y, v, G - Y), Mv(T, new Et(f.c + f.b, f.d)), Mv(T, new Et(f.c + f.b, f.d + f.a));
                        break;
                      case 2:
                        f = new Uf(T.a.a, Y, t.c.a - T.a.a, G - Y), ve = new Uf(t.c.a - v, Y, v, G - Y), Mv(T, new Et(f.c, f.d)), Mv(T, new Et(f.c, f.d + f.a));
                        break;
                      case 1:
                        f = new Uf(Y, t.d.b, G - Y, T.b.b - t.d.b), ve = new Uf(Y, t.d.b, G - Y, v), Mv(T, new Et(f.c, f.d + f.a)), Mv(T, new Et(f.c + f.b, f.d + f.a));
                        break;
                      case 3:
                        f = new Uf(Y, T.a.b, G - Y, t.c.b - T.a.b), ve = new Uf(Y, t.c.b - v, G - Y, v), Mv(T, new Et(f.c, f.d)), Mv(T, new Et(f.c + f.b, f.d));
                    }
                    f && (D = new NYe(), D.d = Pe, D.b = f, D.c = ve, D.a = yae(h(na(S, pse(Pe)), 22)), er(y.c, D));
                  }
                  return Mo(o.b, y), o.d = Wwn(jAn(T)), o;
                }
                i(M$n, "JUb");
                function mwt(t, n, o) {
                  var c, d, f, y, v, S, T, N, D, G, Y, ee, se;
                  if (o.p[n.p] == null) {
                    v = !0, o.p[n.p] = 0, y = n, se = o.o == (lg(), Ak) ? rs : Va;
                    do d = t.b.e[y.p], f = y.c.a.c.length, o.o == Ak && d > 0 || o.o == mb && d < f - 1 ? (S = null, T = null, o.o == mb ? S = h(Dt(y.c.a, d + 1), 9) : S = h(Dt(y.c.a, d - 1), 9), T = o.g[S.p], mwt(t, T, o), se = t.e.vg(se, n, y), o.j[n.p] == n && (o.j[n.p] = o.j[T.p]), o.j[n.p] == o.j[T.p] ? (ee = I6(t.d, y, S), o.o == mb ? (c = Qe(o.p[n.p]), D = Qe(o.p[T.p]) + Qe(o.d[S.p]) - S.d.d - ee - y.d.a - y.o.b - Qe(o.d[y.p]), v ? (v = !1, o.p[n.p] = g.Math.min(D, se)) : o.p[n.p] = g.Math.min(c, g.Math.min(D, se))) : (c = Qe(o.p[n.p]), D = Qe(o.p[T.p]) + Qe(o.d[S.p]) + S.o.b + S.d.a + ee + y.d.d - Qe(o.d[y.p]), v ? (v = !1, o.p[n.p] = g.Math.max(D, se)) : o.p[n.p] = g.Math.max(c, g.Math.max(D, se)))) : (ee = Qe(it(ae(t.a, (Mt(), Ek)))), Y = lpt(t, o.j[n.p]), N = lpt(t, o.j[T.p]), o.o == mb ? (G = Qe(o.p[n.p]) + Qe(o.d[y.p]) + y.o.b + y.d.a + ee - (Qe(o.p[T.p]) + Qe(o.d[S.p]) - S.d.d), Pst(Y, N, G)) : (G = Qe(o.p[n.p]) + Qe(o.d[y.p]) - y.d.d - Qe(o.p[T.p]) - Qe(o.d[S.p]) - S.o.b - S.d.a - ee, Pst(Y, N, G)))) : se = t.e.vg(se, n, y), y = o.a[y.p]; while (y != n);
                    wsn(t.e, n);
                  }
                }
                i(mwt, "jNc");
                function P$n(t) {
                  var n, o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe, mt, pt, Ot, un, sn;
                  if (o = Qe(it(ae(t.a.j, (Mt(), L6t)))), o < -1 || !t.a.i || z7(h(ae(t.a.o, Qa), 102)) || hl(t.a.o, (Pt(), ur)).gc() < 2 && hl(t.a.o, ar).gc() < 2) return !0;
                  if (t.a.c.ig()) return !1;
                  for (mt = 0, Xe = 0, Oe = new Nt(), S = t.a.e, T = 0, N = S.length; T < N; ++T) {
                    for (v = S[T], G = v, Y = 0, se = G.length; Y < se; ++Y) {
                      if (D = G[Y], D.k == (Xn(), ju)) {
                        er(Oe.c, D);
                        continue;
                      }
                      for (c = t.b[D.c.p][D.p], D.k == To ? (c.b = 1, h(ae(D, (_t(), ra)), 12).j == (Pt(), ur) && (Xe += c.a)) : (sn = hl(D, (Pt(), ar)), sn.dc() || !uie(sn, new zte()) ? c.c = 1 : (d = hl(D, ur), (d.dc() || !uie(d, new Ote())) && (mt += c.a))), y = new nr(or(ba(D).a.Jc(), new L())); Ar(y);) f = h(hr(y), 17), mt += c.c, Xe += c.b, un = f.d.i, t3e(t, c, un);
                      for (ve = Am(xe(ke(wf, 1), Un, 20, 0, [hl(D, (Pt(), ir)), hl(D, Nr)])), Ot = new nr(new Ywe(ve.a.length, ve.a)); Ar(Ot);) pt = h(hr(Ot), 12), Pe = h(ae(pt, (_t(), _p)), 9), Pe && (mt += c.c, Xe += c.b, t3e(t, c, Pe));
                    }
                    for (ee = new he(Oe); ee.a < ee.c.c.length;) for (D = h(fe(ee), 9), c = t.b[D.c.p][D.p], y = new nr(or(ba(D).a.Jc(), new L())); Ar(y);) f = h(hr(y), 17), mt += c.c, Xe += c.b, un = f.d.i, t3e(t, c, un);
                    Oe.c.length = 0;
                  }
                  return n = mt + Xe, me = n == 0 ? Va : (mt - Xe) / n, me >= o;
                }
                i(P$n, "eHc");
                function j$n(t) {
                  var n, o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe, mt, pt, Ot, un, sn, Dn;
                  for (Oe = t.a, Xe = 0, mt = Oe.length; Xe < mt; ++Xe) {
                    for (Pe = Oe[Xe], T = Pi, N = Pi, ee = new he(Pe.e); ee.a < ee.c.c.length;) G = h(fe(ee), 9), y = G.c ? ml(G.c.a, G, 0) : -1, y > 0 ? (D = h(Dt(G.c.a, y - 1), 9), un = I6(t.b, G, D), me = G.n.b - G.d.d - (D.n.b + D.o.b + D.d.a + un)) : me = G.n.b - G.d.d, T = g.Math.min(me, T), y < G.c.a.c.length - 1 ? (D = h(Dt(G.c.a, y + 1), 9), un = I6(t.b, G, D), ve = D.n.b - D.d.d - (G.n.b + G.o.b + G.d.a + un)) : ve = 2 * G.n.b, N = g.Math.min(ve, N);
                    for (S = Pi, f = !1, d = h(Dt(Pe.e, 0), 9), Dn = new he(d.j); Dn.a < Dn.c.c.length;) for (sn = h(fe(Dn), 12), se = d.n.b + sn.n.b + sn.a.b, c = new he(sn.e); c.a < c.c.c.length;) o = h(fe(c), 17), pt = o.c, n = pt.i.n.b + pt.n.b + pt.a.b - se, g.Math.abs(n) < g.Math.abs(S) && g.Math.abs(n) < (n < 0 ? T : N) && (S = n, f = !0);
                    for (v = h(Dt(Pe.e, Pe.e.c.length - 1), 9), Ot = new he(v.j); Ot.a < Ot.c.c.length;) for (pt = h(fe(Ot), 12), se = v.n.b + pt.n.b + pt.a.b, c = new he(pt.g); c.a < c.c.c.length;) o = h(fe(c), 17), sn = o.d, n = sn.i.n.b + sn.n.b + sn.a.b - se, g.Math.abs(n) < g.Math.abs(S) && g.Math.abs(n) < (n < 0 ? T : N) && (S = n, f = !0);
                    if (f && S != 0) for (Y = new he(Pe.e); Y.a < Y.c.c.length;) G = h(fe(Y), 9), G.n.b += S;
                  }
                }
                i(j$n, "kKc");
                function L$n(t, n, o) {
                  var c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe, mt, pt, Ot, un, sn, Dn, jn, gr;
                  for (Oe = n, Pe = new Bv(), Xe = new Bv(), N = Uv(Oe, z9e), c = new _ot(t, o, Pe, Xe), lbt(c.a, c.b, c.c, c.d, N), S = (Ot = Pe.i, Ot || (Pe.i = new M6(Pe, Pe.c))), sn = S.Jc(); sn.Ob();) for (un = h(sn.Pb(), 170), d = h(na(Pe, un), 22), se = d.Jc(); se.Ob();) if (ee = se.Pb(), mt = h(B6(t.f, ee), 170), mt) v = (!un.e && (un.e = new qn(Sa, un, 10, 9)), un.e), qr(v, mt);else throw y = z1(Oe, s1), G = xMn + ee + CMn + y, Y = G + KR, _e(new Zg(Y));
                  for (T = (pt = Xe.i, pt || (Xe.i = new M6(Xe, Xe.c))), jn = T.Jc(); jn.Ob();) for (Dn = h(jn.Pb(), 170), f = h(na(Xe, Dn), 22), ve = f.Jc(); ve.Ob();) if (me = ve.Pb(), mt = h(B6(t.f, me), 170), mt) D = (!Dn.g && (Dn.g = new qn(Sa, Dn, 9, 10)), Dn.g), qr(D, mt);else throw y = z1(Oe, s1), G = xMn + me + CMn + y, Y = G + KR, _e(new Zg(Y));
                  !o.b && (o.b = new qn(Or, o, 4, 7)), o.b.i != 0 && (!o.c && (o.c = new qn(Or, o, 5, 8)), o.c.i != 0) && (!o.b && (o.b = new qn(Or, o, 4, 7)), o.b.i <= 1 && (!o.c && (o.c = new qn(Or, o, 5, 8)), o.c.i <= 1)) && (!o.a && (o.a = new yt(Sa, o, 6, 6)), o.a).i == 1 && (gr = h(qe((!o.a && (o.a = new yt(Sa, o, 6, 6)), o.a), 0), 170), !bse(gr) && !yse(gr) && (KH(gr, h(qe((!o.b && (o.b = new qn(Or, o, 4, 7)), o.b), 0), 84)), XH(gr, h(qe((!o.c && (o.c = new qn(Or, o, 5, 8)), o.c), 0), 84))));
                }
                i(L$n, "WBd");
                function D$n(t, n, o) {
                  var c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve;
                  if (c = new Nt(), d = Pi, f = Pi, y = Pi, o) for (d = t.f.a, se = new he(n.j); se.a < se.c.c.length;) for (ee = h(fe(se), 12), S = new he(ee.g); S.a < S.c.c.length;) v = h(fe(S), 17), v.a.b != 0 && (N = h(hE(v.a), 8), N.a < d && (f = d - N.a, y = Pi, c.c.length = 0, d = N.a), N.a <= d && (er(c.c, v), v.a.b > 1 && (y = g.Math.min(y, g.Math.abs(h(tu(v.a, 1), 8).b - N.b)))));else for (se = new he(n.j); se.a < se.c.c.length;) for (ee = h(fe(se), 12), S = new he(ee.e); S.a < S.c.c.length;) v = h(fe(S), 17), v.a.b != 0 && (G = h(Bf(v.a), 8), G.a > d && (f = G.a - d, y = Pi, c.c.length = 0, d = G.a), G.a >= d && (er(c.c, v), v.a.b > 1 && (y = g.Math.min(y, g.Math.abs(h(tu(v.a, v.a.b - 2), 8).b - G.b)))));
                  if (c.c.length != 0 && f > n.o.a / 2 && y > n.o.b / 2) {
                    for (Y = new nu(), pl(Y, n), Do(Y, (Pt(), ir)), Y.n.a = n.o.a / 2, ve = new nu(), pl(ve, n), Do(ve, Nr), ve.n.a = n.o.a / 2, ve.n.b = n.o.b, S = new he(c); S.a < S.c.c.length;) v = h(fe(S), 17), o ? (T = h(Mie(v.a), 8), me = v.a.b == 0 ? dg(v.d) : h(hE(v.a), 8), me.b >= T.b ? Bs(v, ve) : Bs(v, Y)) : (T = h($mn(v.a), 8), me = v.a.b == 0 ? dg(v.c) : h(Bf(v.a), 8), me.b >= T.b ? gs(v, ve) : gs(v, Y)), D = h(ae(v, (Mt(), Yc)), 78), D && Mx(D, T, !0);
                    n.n.a = d - n.o.a / 2;
                  }
                }
                i(D$n, "b4b");
                function F$n(t, n, o) {
                  var c, d, f, y, v, S, T, N, D, G;
                  for (v = Ur(t.b, 0); v.b != v.d.c;) if (y = h(Br(v), 40), !Cn(y.c, vle)) for (T = pCn(y, t), n == (Eo(), Jc) || n == rl ? Uo(T, new hqe()) : Uo(T, new vqe()), S = T.c.length, c = 0; c < S; c++) N = ($n(c, T.c.length), h(T.c[c], 65)).c, Cn(N.c, "n11"), !(Bt(zt(ae(y, (pa(), dCt)))) && !umt(($n(c, T.c.length), h(T.c[c], 65)), t)) && (d = S == 1 ? .5 : (c + 1) / (S + 1), n == Jc ? (f = Qe(it(ae(y, Eg))), G = y.e.b + y.f.b * d, S6(($n(c, T.c.length), h(T.c[c], 65)).a, new Et(g.Math.min(f, y.e.a - o), G)), S6(($n(c, T.c.length), h(T.c[c], 65)).a, new Et(y.e.a, G))) : n == rl ? (f = Qe(it(ae(y, Lh))) + o, G = y.e.b + y.f.b * d, S6(($n(c, T.c.length), h(T.c[c], 65)).a, new Et(f, G)), S6(($n(c, T.c.length), h(T.c[c], 65)).a, new Et(y.e.a + y.f.a, G))) : n == vf ? (f = Qe(it(ae(y, Eg))), D = y.e.a + y.f.a * d, S6(($n(c, T.c.length), h(T.c[c], 65)).a, new Et(D, g.Math.min(y.e.b - o, f))), S6(($n(c, T.c.length), h(T.c[c], 65)).a, new Et(D, y.e.b))) : (f = Qe(it(ae(y, Lh))) + o, D = y.e.a + y.f.a * d, S6(($n(c, T.c.length), h(T.c[c], 65)).a, new Et(D, f)), S6(($n(c, T.c.length), h(T.c[c], 65)).a, new Et(D, y.e.b + y.f.b))));
                }
                i(F$n, "$Yc");
                function fF(t, n, o, c, d, f, y, v, S) {
                  var T, N, D, G, Y, ee, se;
                  switch (Y = o, N = new gg(S), I1(N, (Xn(), To)), ft(N, (_t(), B4t), y), ft(N, (Mt(), Qa), (cs(), ku)), se = Qe(it(t.mf(R5))), ft(N, R5, se), D = new nu(), pl(D, N), n != yb && n != j_ || (c >= 0 ? Y = u9(v) : Y = DD(u9(v)), t.of(gM, Y)), T = new Cs(), G = !1, t.nf(f4) ? (a_e(T, h(t.mf(f4), 8)), G = !0) : eun(T, y.a / 2, y.b / 2), Y.g) {
                    case 4:
                      ft(N, Sl, (Lp(), by)), ft(N, Wue, (i_(), O9)), N.o.b = y.b, se < 0 && (N.o.a = -se), Do(D, (Pt(), ur)), G || (T.a = y.a), T.a -= y.a;
                      break;
                    case 2:
                      ft(N, Sl, (Lp(), vk)), ft(N, Wue, (i_(), lM)), N.o.b = y.b, se < 0 && (N.o.a = -se), Do(D, (Pt(), ar)), G || (T.a = 0);
                      break;
                    case 1:
                      ft(N, wk, (U1(), B9)), N.o.a = y.a, se < 0 && (N.o.b = -se), Do(D, (Pt(), Nr)), G || (T.b = y.b), T.b -= y.b;
                      break;
                    case 3:
                      ft(N, wk, (U1(), WA)), N.o.a = y.a, se < 0 && (N.o.b = -se), Do(D, (Pt(), ir)), G || (T.b = 0);
                  }
                  if (a_e(D.n, T), ft(N, f4, T), n == Ik || n == d0 || n == ku) {
                    if (ee = 0, n == Ik && t.nf(Z2)) switch (Y.g) {
                      case 1:
                      case 2:
                        ee = h(t.mf(Z2), 15).a;
                        break;
                      case 3:
                      case 4:
                        ee = -h(t.mf(Z2), 15).a;
                    } else switch (Y.g) {
                      case 4:
                      case 2:
                        ee = f.b, n == d0 && (ee /= d.b);
                        break;
                      case 1:
                      case 3:
                        ee = f.a, n == d0 && (ee /= d.a);
                    }
                    ft(N, u4, ee);
                  }
                  return ft(N, Dl, Y), N;
                }
                i(fF, "GXb");
                function O$n() {
                  $2e();
                  function t(c) {
                    var d = this;
                    this.dispatch = function (f) {
                      var y = f.data;
                      switch (y.cmd) {
                        case "algorithms":
                          var v = Qxe((Nn(), new X8(new R1(Rk.b))));
                          c.postMessage({
                            id: y.id,
                            data: v
                          });
                          break;
                        case "categories":
                          var S = Qxe((Nn(), new X8(new R1(Rk.c))));
                          c.postMessage({
                            id: y.id,
                            data: S
                          });
                          break;
                        case "options":
                          var T = Qxe((Nn(), new X8(new R1(Rk.d))));
                          c.postMessage({
                            id: y.id,
                            data: T
                          });
                          break;
                        case "register":
                          pAn(y.algorithms), c.postMessage({
                            id: y.id
                          });
                          break;
                        case "layout":
                          aAn(y.graph, y.layoutOptions || {}, y.options || {}), c.postMessage({
                            id: y.id,
                            data: y.graph
                          });
                          break;
                      }
                    }, this.saveDispatch = function (f) {
                      try {
                        d.dispatch(f);
                      } catch (y) {
                        c.postMessage({
                          id: f.data.id,
                          error: y
                        });
                      }
                    };
                  }
                  i(t, "h");
                  function n(c) {
                    var d = this;
                    this.dispatcher = new t({
                      postMessage: i(function (f) {
                        d.onmessage({
                          data: f
                        });
                      }, "postMessage")
                    }), this.postMessage = function (f) {
                      setTimeout(function () {
                        d.dispatcher.saveDispatch({
                          data: f
                        });
                      }, 0);
                    };
                  }
                  if (i(n, "j"), typeof document === i7e && typeof self !== i7e) {
                    var o = new t(self);
                    self.onmessage = o.saveDispatch;
                  } else typeof p !== i7e && p.exports && (Object.defineProperty(m, "__esModule", {
                    value: !0
                  }), p.exports = {
                    default: n,
                    Worker: n
                  });
                }
                i(O$n, "QGd");
                function Oce(t, n, o, c, d, f, y) {
                  var v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe, mt, pt, Ot, un, sn, Dn, jn, gr, Gr, Ba;
                  for (se = 0, Dn = 0, T = new he(t.b); T.a < T.c.c.length;) S = h(fe(T), 167), S.c && q2t(S.c), se = g.Math.max(se, $d(S)), Dn += $d(S) * Mp(S);
                  for (me = Dn / t.b.c.length, sn = exn(t.b, me), Dn += t.b.c.length * sn, se = g.Math.max(se, g.Math.sqrt(Dn * y)) + o.b, Gr = o.b, Ba = o.d, Y = 0, D = o.b + o.c, un = new la(), yi(un, kt(0)), pt = new la(), N = new bs(t.b, 0), ee = null, v = new Nt(); N.b < N.d.gc();) S = (Sr(N.b < N.d.gc()), h(N.d.Xb(N.c = N.b++), 167)), gr = $d(S), G = Mp(S), Gr + gr > se && (f && (Vs(pt, Y), Vs(un, kt(N.b - 1)), It(t.d, ee), v.c.length = 0), Gr = o.b, Ba += Y + n, Y = 0, D = g.Math.max(D, o.b + o.c + gr)), er(v.c, S), dht(S, Gr, Ba), D = g.Math.max(D, Gr + gr + o.c), Y = g.Math.max(Y, G), Gr += gr + n, ee = S;
                  if (Mo(t.a, v), It(t.d, h(Dt(v, v.c.length - 1), 167)), D = g.Math.max(D, c), jn = Ba + Y + o.a, jn < d && (Y += d - jn, jn = d), f) for (Gr = o.b, N = new bs(t.b, 0), Vs(un, kt(t.b.c.length)), Ot = Ur(un, 0), Pe = h(Br(Ot), 15).a, Vs(pt, Y), mt = Ur(pt, 0), Xe = 0; N.b < N.d.gc();) N.b == Pe && (Gr = o.b, Xe = Qe(it(Br(mt))), Pe = h(Br(Ot), 15).a), S = (Sr(N.b < N.d.gc()), h(N.d.Xb(N.c = N.b++), 167)), Uft(S, Xe), N.b == Pe && (ve = D - Gr - o.c, Oe = $d(S), Gft(S, ve), dft(S, (ve - Oe) / 2, 0)), Gr += $d(S) + n;
                  return new Et(D, jn);
                }
                i(Oce, "vod");
                function z$n(t) {
                  t.N || (t.N = !0, t.b = kl(t, 0), Ha(t.b, 0), Ha(t.b, 1), Ha(t.b, 2), t.bb = kl(t, 1), Ha(t.bb, 0), Ha(t.bb, 1), t.fb = kl(t, 2), Ha(t.fb, 3), Ha(t.fb, 4), wa(t.fb, 5), t.qb = kl(t, 3), Ha(t.qb, 0), wa(t.qb, 1), wa(t.qb, 2), Ha(t.qb, 3), Ha(t.qb, 4), wa(t.qb, 5), Ha(t.qb, 6), t.a = Ii(t, 4), t.c = Ii(t, 5), t.d = Ii(t, 6), t.e = Ii(t, 7), t.f = Ii(t, 8), t.g = Ii(t, 9), t.i = Ii(t, 10), t.j = Ii(t, 11), t.k = Ii(t, 12), t.n = Ii(t, 13), t.o = Ii(t, 14), t.p = Ii(t, 15), t.q = Ii(t, 16), t.s = Ii(t, 17), t.r = Ii(t, 18), t.t = Ii(t, 19), t.u = Ii(t, 20), t.v = Ii(t, 21), t.w = Ii(t, 22), t.B = Ii(t, 23), t.A = Ii(t, 24), t.C = Ii(t, 25), t.D = Ii(t, 26), t.F = Ii(t, 27), t.G = Ii(t, 28), t.H = Ii(t, 29), t.J = Ii(t, 30), t.I = Ii(t, 31), t.K = Ii(t, 32), t.M = Ii(t, 33), t.L = Ii(t, 34), t.P = Ii(t, 35), t.Q = Ii(t, 36), t.R = Ii(t, 37), t.S = Ii(t, 38), t.T = Ii(t, 39), t.U = Ii(t, 40), t.V = Ii(t, 41), t.X = Ii(t, 42), t.W = Ii(t, 43), t.Y = Ii(t, 44), t.Z = Ii(t, 45), t.$ = Ii(t, 46), t._ = Ii(t, 47), t.ab = Ii(t, 48), t.cb = Ii(t, 49), t.db = Ii(t, 50), t.eb = Ii(t, 51), t.gb = Ii(t, 52), t.hb = Ii(t, 53), t.ib = Ii(t, 54), t.jb = Ii(t, 55), t.kb = Ii(t, 56), t.lb = Ii(t, 57), t.mb = Ii(t, 58), t.nb = Ii(t, 59), t.ob = Ii(t, 60), t.pb = Ii(t, 61));
                }
                i(z$n, "xle");
                function B$n(t, n) {
                  var o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe;
                  if (Pe = 0, n.f.a == 0) for (me = new he(t); me.a < me.c.c.length;) ee = h(fe(me), 9), Pe = g.Math.max(Pe, ee.n.a + ee.o.a + ee.d.c);else Pe = n.f.a - n.c.a;
                  for (Pe -= n.c.a, se = new he(t); se.a < se.c.c.length;) {
                    switch (ee = h(fe(se), 9), kI(ee.n, Pe - ee.o.a), eve(ee.f), Bht(ee), (ee.q ? ee.q : (Nn(), Nn(), i0))._b((Mt(), P5)) && kI(h(ae(ee, P5), 8), Pe - ee.o.a), h(ae(ee, u1), 256).g) {
                      case 1:
                        ft(ee, u1, (Qb(), XK));
                        break;
                      case 2:
                        ft(ee, u1, (Qb(), KK));
                    }
                    for (ve = ee.o, Xe = new he(ee.j); Xe.a < Xe.c.c.length;) {
                      for (Oe = h(fe(Xe), 12), kI(Oe.n, ve.a - Oe.o.a), kI(Oe.a, Oe.o.a), Do(Oe, ypt(Oe.j)), y = h(ae(Oe, Z2), 15), y && ft(Oe, Z2, kt(-y.a)), f = new he(Oe.g); f.a < f.c.c.length;) {
                        for (d = h(fe(f), 17), c = Ur(d.a, 0); c.b != c.d.c;) o = h(Br(c), 8), o.a = Pe - o.a;
                        if (T = h(ae(d, Yc), 78), T) for (S = Ur(T, 0); S.b != S.d.c;) v = h(Br(S), 8), v.a = Pe - v.a;
                        for (G = new he(d.b); G.a < G.c.c.length;) N = h(fe(G), 70), kI(N.n, Pe - N.o.a);
                      }
                      for (Y = new he(Oe.f); Y.a < Y.c.c.length;) N = h(fe(Y), 70), kI(N.n, Oe.o.a - N.o.a);
                    }
                    for (ee.k == (Xn(), To) && (ft(ee, (_t(), Dl), ypt(h(ae(ee, Dl), 64))), G4n(ee)), D = new he(ee.b); D.a < D.c.c.length;) N = h(fe(D), 70), Bht(N), kI(N.n, ve.a - N.o.a);
                  }
                }
                i(B$n, "c2b");
                function q$n(t, n) {
                  var o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe;
                  if (Pe = 0, n.f.b == 0) for (me = new he(t); me.a < me.c.c.length;) ee = h(fe(me), 9), Pe = g.Math.max(Pe, ee.n.b + ee.o.b + ee.d.a);else Pe = n.f.b - n.c.b;
                  for (Pe -= n.c.b, se = new he(t); se.a < se.c.c.length;) {
                    switch (ee = h(fe(se), 9), vI(ee.n, Pe - ee.o.b), tve(ee.f), qht(ee), (ee.q ? ee.q : (Nn(), Nn(), i0))._b((Mt(), P5)) && vI(h(ae(ee, P5), 8), Pe - ee.o.b), h(ae(ee, u1), 256).g) {
                      case 3:
                        ft(ee, u1, (Qb(), qde));
                        break;
                      case 4:
                        ft(ee, u1, (Qb(), Gde));
                    }
                    for (ve = ee.o, Xe = new he(ee.j); Xe.a < Xe.c.c.length;) {
                      for (Oe = h(fe(Xe), 12), vI(Oe.n, ve.b - Oe.o.b), vI(Oe.a, Oe.o.b), Do(Oe, wpt(Oe.j)), y = h(ae(Oe, Z2), 15), y && ft(Oe, Z2, kt(-y.a)), f = new he(Oe.g); f.a < f.c.c.length;) {
                        for (d = h(fe(f), 17), c = Ur(d.a, 0); c.b != c.d.c;) o = h(Br(c), 8), o.b = Pe - o.b;
                        if (T = h(ae(d, Yc), 78), T) for (S = Ur(T, 0); S.b != S.d.c;) v = h(Br(S), 8), v.b = Pe - v.b;
                        for (G = new he(d.b); G.a < G.c.c.length;) N = h(fe(G), 70), vI(N.n, Pe - N.o.b);
                      }
                      for (Y = new he(Oe.f); Y.a < Y.c.c.length;) N = h(fe(Y), 70), vI(N.n, Oe.o.b - N.o.b);
                    }
                    for (ee.k == (Xn(), To) && (ft(ee, (_t(), Dl), wpt(h(ae(ee, Dl), 64))), x_n(ee)), D = new he(ee.b); D.a < D.c.c.length;) N = h(fe(D), 70), qht(N), vI(N.n, ve.b - N.o.b);
                  }
                }
                i(q$n, "f2b");
                function U$n(t, n) {
                  var o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe, Xe, mt, pt, Ot, un, sn, Dn, jn, gr, Gr;
                  for (Pe = new bs(t.b, 0), N = n.Jc(), ee = 0, T = h(N.Pb(), 15).a, mt = 0, o = new mo(), Ot = new Gb(); Pe.b < Pe.d.gc();) {
                    for (ve = (Sr(Pe.b < Pe.d.gc()), h(Pe.d.Xb(Pe.c = Pe.b++), 25)), Xe = new he(ve.a); Xe.a < Xe.c.c.length;) {
                      for (Oe = h(fe(Xe), 9), Y = new nr(or(ba(Oe).a.Jc(), new L())); Ar(Y);) D = h(hr(Y), 17), Ot.a.yc(D, Ot);
                      for (G = new nr(or(oo(Oe).a.Jc(), new L())); Ar(G);) D = h(hr(G), 17), Ot.a.Ac(D) != null;
                    }
                    if (ee + 1 == T) {
                      for (d = new Jl(t), ux(Pe, d), f = new Jl(t), ux(Pe, f), sn = Ot.a.ec().Jc(); sn.Ob();) un = h(sn.Pb(), 17), o.a._b(un) || (++mt, o.a.yc(un, o)), y = new gg(t), ft(y, (Mt(), Qa), (cs(), RM)), Go(y, d), I1(y, (Xn(), pb)), se = new nu(), pl(se, y), Do(se, (Pt(), ar)), Dn = new nu(), pl(Dn, y), Do(Dn, ur), c = new gg(t), ft(c, Qa, RM), Go(c, f), I1(c, pb), me = new nu(), pl(me, c), Do(me, ar), jn = new nu(), pl(jn, c), Do(jn, ur), pt = new zv(), Bs(pt, un.c), gs(pt, se), ft(pt, (_t(), ya), h(ae(un, ya), 15)), Gr = new zv(), Bs(Gr, Dn), gs(Gr, me), ft(Gr, ya, h(ae(un, ya), 15)), Bs(un, jn), v = new Ake(y, c, pt, Gr, un), ft(y, c4, v), ft(c, c4, v), gr = pt.c.i, gr.k == pb && (S = h(ae(gr, c4), 317), S.d = v, v.g = S);
                      if (N.Ob()) T = h(N.Pb(), 15).a;else break;
                    }
                    ++ee;
                  }
                  return kt(mt);
                }
                i(U$n, "Vlc");
                function G$n(t) {
                  var n, o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me;
                  for (se = new Nt(), G = new he(t.d.b); G.a < G.c.c.length;) for (D = h(fe(G), 25), ee = new he(D.a); ee.a < ee.c.c.length;) {
                    for (Y = h(fe(ee), 9), d = h(Kn(t.f, Y), 60), S = new nr(or(ba(Y).a.Jc(), new L())); Ar(S);) if (y = h(hr(S), 17), c = Ur(y.a, 0), T = !0, N = null, c.b != c.d.c) {
                      for (n = h(Br(c), 8), o = null, y.c.j == (Pt(), ir) && (me = new hR(n, new Et(n.a, d.d.d), d, y), me.f.a = !0, me.a = y.c, er(se.c, me)), y.c.j == Nr && (me = new hR(n, new Et(n.a, d.d.d + d.d.a), d, y), me.f.d = !0, me.a = y.c, er(se.c, me)); c.b != c.d.c;) o = h(Br(c), 8), g3e(n.b, o.b) || (N = new hR(n, o, null, y), er(se.c, N), T && (T = !1, o.b < d.d.d ? N.f.a = !0 : o.b > d.d.d + d.d.a ? N.f.d = !0 : (N.f.d = !0, N.f.a = !0))), c.b != c.d.c && (n = o);
                      N && (f = h(Kn(t.f, y.d.i), 60), n.b < f.d.d ? N.f.a = !0 : n.b > f.d.d + f.d.a ? N.f.d = !0 : (N.f.d = !0, N.f.a = !0));
                    }
                    for (v = new nr(or(oo(Y).a.Jc(), new L())); Ar(v);) y = h(hr(v), 17), y.a.b != 0 && (n = h(Bf(y.a), 8), y.d.j == (Pt(), ir) && (me = new hR(n, new Et(n.a, d.d.d), d, y), me.f.a = !0, me.a = y.d, er(se.c, me)), y.d.j == Nr && (me = new hR(n, new Et(n.a, d.d.d + d.d.a), d, y), me.f.d = !0, me.a = y.d, er(se.c, me)));
                  }
                  return se;
                }
                i(G$n, "gec");
                function W$n(t, n, o) {
                  var c, d, f, y, v, S, T, N, D, G;
                  for (S = new Nt(), D = n.length, y = nxe(o), T = 0; T < D; ++T) {
                    switch (N = Vwe(n, pd(61), T), c = h_n(y, (Es(T, N, n.length), n.substr(T, N - T))), d = Soe(c), f = d.hk().ti(), Ps(n, ++N)) {
                      case 39:
                        {
                          v = mE(n, 39, ++N), It(S, new eW(c, mae((Es(N, v, n.length), n.substr(N, v - N)), f, d))), T = v + 1;
                          break;
                        }
                      case 34:
                        {
                          v = mE(n, 34, ++N), It(S, new eW(c, mae((Es(N, v, n.length), n.substr(N, v - N)), f, d))), T = v + 1;
                          break;
                        }
                      case 91:
                        {
                          G = new Nt(), It(S, new eW(c, G));
                          e: for (;;) {
                            switch (Ps(n, ++N)) {
                              case 39:
                                {
                                  v = mE(n, 39, ++N), It(G, mae((Es(N, v, n.length), n.substr(N, v - N)), f, d)), N = v + 1;
                                  break;
                                }
                              case 34:
                                {
                                  v = mE(n, 34, ++N), It(G, mae((Es(N, v, n.length), n.substr(N, v - N)), f, d)), N = v + 1;
                                  break;
                                }
                              case 110:
                                {
                                  if (++N, n.indexOf("ull", N) == N) G.c.push(null);else throw _e(new ll(fMn));
                                  N += 3;
                                  break;
                                }
                            }
                            if (N < D) switch (sr(N, n.length), n.charCodeAt(N)) {
                              case 44:
                                break;
                              case 93:
                                break e;
                              default:
                                throw _e(new ll("Expecting , or ]"));
                            } else break;
                          }
                          T = N + 1;
                          break;
                        }
                      case 110:
                        {
                          if (++N, n.indexOf("ull", N) == N) It(S, new eW(c, null));else throw _e(new ll(fMn));
                          T = N + 3;
                          break;
                        }
                    }
                    if (T < D) {
                      if (sr(T, n.length), n.charCodeAt(T) != 44) throw _e(new ll("Expecting ,"));
                    } else break;
                  }
                  return I9n(t, S, o);
                }
                i(W$n, "Wsd");