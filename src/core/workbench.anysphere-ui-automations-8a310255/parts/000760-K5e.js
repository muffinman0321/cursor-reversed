function K5e(t, n) {
                  var o, c, d, f, y, v, S;
                  if (!ug(t)) throw _e(new Oc(iMn));
                  if (c = ug(t), f = c.g, d = c.f, f <= 0 && d <= 0) return Pt(), El;
                  switch (v = t.i, S = t.j, n.g) {
                    case 2:
                    case 1:
                      if (v < 0) return Pt(), ar;
                      if (v + t.g > f) return Pt(), ur;
                      break;
                    case 4:
                    case 3:
                      if (S < 0) return Pt(), ir;
                      if (S + t.f > d) return Pt(), Nr;
                  }
                  return y = (v + t.g / 2) / f, o = (S + t.f / 2) / d, y + o <= 1 && y - o <= 0 ? (Pt(), ar) : y + o >= 1 && y - o >= 0 ? (Pt(), ur) : o < .5 ? (Pt(), ir) : (Pt(), Nr);
                }
                i(K5e, "Bpd");
                function F8n(t, n, o, c, d) {
                  var f, y;
                  if (f = Xs(ss(n[0], Ec), ss(c[0], Ec)), t[0] = ri(f), f = Pv(f, 32), o >= d) {
                    for (y = 1; y < d; y++) f = Xs(f, Xs(ss(n[y], Ec), ss(c[y], Ec))), t[y] = ri(f), f = Pv(f, 32);
                    for (; y < o; y++) f = Xs(f, ss(n[y], Ec)), t[y] = ri(f), f = Pv(f, 32);
                  } else {
                    for (y = 1; y < o; y++) f = Xs(f, Xs(ss(n[y], Ec), ss(c[y], Ec))), t[y] = ri(f), f = Pv(f, 32);
                    for (; y < d; y++) f = Xs(f, ss(c[y], Ec)), t[y] = ri(f), f = Pv(f, 32);
                  }
                  gu(f, 0) != 0 && (t[y] = ri(f));
                }
                i(F8n, "Kib");
                function O8n(t, n) {
                  var o, c, d, f, y, v, S, T, N;
                  for (n.Tg("Layer constraint edge reversal", 1), y = new he(t.b); y.a < y.c.c.length;) {
                    for (f = h(fe(y), 25), N = -1, o = new Nt(), T = eD(f.a), d = 0; d < T.length; d++) c = h(ae(T[d], (_t(), wk)), 315), N == -1 ? c != (U1(), B9) && (N = d) : c == (U1(), B9) && (Go(T[d], null), j2(T[d], N++, f)), c == (U1(), WA) && er(o.c, T[d]);
                    for (S = new he(o); S.a < S.c.c.length;) v = h(fe(S), 9), Go(v, null), Go(v, f);
                  }
                  n.Ug();
                }
                i(O8n, "f4b");
                function Gx(t) {
                  qi();
                  var n, o, c, d, f, y;
                  if (t.e != 4 && t.e != 5) throw _e(new tr("Token#complementRanges(): must be RANGE: " + t.e));
                  for (f = t, n5(f), yR(f), c = f.b.length + 2, f.b[0] == 0 && (c -= 2), o = f.b[f.b.length - 1], o == YR && (c -= 2), d = (++eo, new em(4)), d.b = dt(ii, Ti, 30, c, 15, 1), y = 0, f.b[0] > 0 && (d.b[y++] = 0, d.b[y++] = f.b[0] - 1), n = 1; n < f.b.length - 2; n += 2) d.b[y++] = f.b[n] + 1, d.b[y++] = f.b[n + 1] - 1;
                  return o != YR && (d.b[y++] = o + 1, d.b[y] = YR), d.a = !0, d;
                }
                i(Gx, "wre");
                function z8n(t, n) {
                  var o, c, d, f, y, v, S, T, N;
                  for (n.Tg("Hierarchical port dummy size processing", 1), S = new Nt(), N = new Nt(), c = Qe(it(ae(t, (Mt(), j5)))), o = c * 2, f = new he(t.b); f.a < f.c.c.length;) {
                    for (d = h(fe(f), 25), S.c.length = 0, N.c.length = 0, v = new he(d.a); v.a < v.c.c.length;) y = h(fe(v), 9), y.k == (Xn(), To) && (T = h(ae(y, (_t(), Dl)), 64), T == (Pt(), ir) ? er(S.c, y) : T == Nr && er(N.c, y));
                    b1t(S, !0, o), b1t(N, !1, o);
                  }
                  n.Ug();
                }
                i(z8n, "U2b");
                function vce(t, n, o) {
                  var c, d, f, y, v, S, T, N;
                  if (c = o.gc(), c == 0) return !1;
                  if (t.Nj()) {
                    if (T = t.Oj(), qse(t, n, o), y = c == 1 ? t.Gj(3, null, o.Jc().Pb(), n, T) : t.Gj(5, null, o, n, T), t.Kj()) {
                      for (v = c < 100 ? null : new p2(c), f = n + c, d = n; d < f; ++d) N = t.g[d], v = t.Lj(N, v), v = t.Sj(N, v);
                      v ? (v.lj(y), v.mj()) : t.Hj(y);
                    } else t.Hj(y);
                  } else if (qse(t, n, o), t.Kj()) {
                    for (v = c < 100 ? null : new p2(c), f = n + c, d = n; d < f; ++d) S = t.g[d], v = t.Lj(S, v);
                    v && v.mj();
                  }
                  return !0;
                }
                i(vce, "pJd");
                function X5e(t, n, o, c) {
                  var d, f, y, v, S;
                  for (y = new he(t.k); y.a < y.c.c.length;) d = h(fe(y), 133), (!c || d.c == (Eh(), $_)) && (S = d.b, S.g < 0 && d.d > 0 && (Fne(S, S.d - d.d), d.c == (Eh(), $_) && Mon(S, S.a - d.d), S.d <= 0 && S.i > 0 && Ua(n, S, n.c.b, n.c)));
                  for (f = new he(t.f); f.a < f.c.c.length;) d = h(fe(f), 133), (!c || d.c == (Eh(), $_)) && (v = d.a, v.g < 0 && d.d > 0 && (eG(v, v.i - d.d), d.c == (Eh(), $_) && Pon(v, v.b - d.d), v.i <= 0 && v.d > 0 && Ua(o, v, o.c.b, o.c)));
                }
                i(X5e, "SOc");
                function B8n(t, n, o, c, d) {
                  var f, y, v, S, T, N, D, G, Y;
                  for (Nn(), Uo(t, new UUe()), y = zL(t), Y = new Nt(), G = new Nt(), v = null, S = 0; y.b != 0;) f = h(y.b == 0 ? null : (Sr(y.b != 0), Em(y, y.a.a)), 167), !v || $d(v) * Mp(v) / 2 < $d(f) * Mp(f) ? (v = f, er(Y.c, f)) : (S += $d(f) * Mp(f), er(G.c, f), G.c.length > 1 && (S > $d(v) * Mp(v) / 2 || y.b == 0) && (D = new BH(G), N = $d(v) / Mp(v), T = Oce(D, n, new k7(), o, c, d, N), ea(xh(D.e), T), v = D, er(Y.c, D), S = 0, G.c.length = 0));
                  return Mo(Y, G), Y;
                }
                i(B8n, "qod");
                function ru(t, n, o, c, d) {
                  V0();
                  var f, y, v, S, T, N, D;
                  if (Ave(t, "src"), Ave(o, "dest"), D = jp(t), S = jp(o), Q_e((D.i & 4) != 0, "srcType is not an array"), Q_e((S.i & 4) != 0, "destType is not an array"), N = D.c, y = S.c, Q_e((N.i & 1) != 0 ? N == y : (y.i & 1) == 0, "Array types don't match"), pwn(t, n, o, c, d), (N.i & 1) == 0 && D != S) {
                    if (T = i9(t), f = i9(o), ct(t) === ct(o) && n < c) for (n += d, v = c + d; v-- > c;) io(f, v, T[--n]);else for (v = c + d; c < v;) io(f, c++, T[n++]);
                  } else U6e(t, n, o, c, d, !0);
                }
                i(ru, "ohb");
                function Hyt(t, n) {
                  var o, c, d, f, y, v, S, T, N;
                  switch (n.Tg("Box layout", 2), d = rL(it(xt(t, (YV(), FGn)))), f = h(xt(t, DGn), 104), o = Bt(zt(xt(t, s9t))), c = Bt(zt(xt(t, c9t))), h(xt(t, SAe), 326).g) {
                    case 0:
                      y = (N = new Wd((!t.a && (t.a = new yt(ui, t, 10, 11)), t.a)), Nn(), Uo(N, new kXe(c)), N), v = A6e(t), S = it(xt(t, o9t)), (S == null || (Wn(S), S <= 0)) && (S = 1.3), T = I$n(y, d, f, v.a, v.b, o, (Wn(S), S)), ok(t, T.a, T.b, !1, !0);
                      break;
                    default:
                      bAn(t, d, f, o);
                  }
                  n.Ug();
                }
                i(Hyt, "pod");
                function q8n(t, n, o, c, d) {
                  var f, y, v, S, T, N, D, G, Y, ee;
                  for (G = jxn(t, o), S = 0; S < n; S++) {
                    for (ux(d, o), Y = new Nt(), ee = (Sr(c.b < c.d.gc()), h(c.d.Xb(c.c = c.b++), 410)), N = G + S; N < t.b; N++) v = ee, ee = (Sr(c.b < c.d.gc()), h(c.d.Xb(c.c = c.b++), 410)), It(Y, new _0t(v, ee, o));
                    for (D = G + S; D < t.b; D++) Sr(c.b > 0), c.a.Xb(c.c = --c.b), D > G + S && up(c);
                    for (y = new he(Y); y.a < y.c.c.length;) f = h(fe(y), 410), ux(c, f);
                    if (S < n - 1) for (T = G + S; T < t.b; T++) Sr(c.b > 0), c.a.Xb(c.c = --c.b);
                  }
                }
                i(q8n, "QQc");
                function U8n() {
                  qi();
                  var t, n, o, c, d, f;
                  if (lTe) return lTe;
                  for (t = (++eo, new em(4)), Hx(t, z2(aSe, !0)), _R(t, z2("M", !0)), _R(t, z2("C", !0)), f = (++eo, new em(4)), c = 0; c < 11; c++) bu(f, c, c);
                  return n = (++eo, new em(4)), Hx(n, z2("M", !0)), bu(n, 4448, 4607), bu(n, 65438, 65439), d = (++eo, new tN(2)), p_(d, t), p_(d, gz), o = (++eo, new tN(2)), o.Hm(OW(f, z2("L", !0))), o.Hm(n), o = (++eo, new xx(3, o)), o = (++eo, new $ve(d, o)), lTe = o, lTe;
                }
                i(U8n, "ere");
                function Wx(t, n) {
                  var o, c, d, f, y, v, S, T;
                  for (o = new RegExp(n, "g"), S = dt(Wt, Tt, 2, 0, 6, 1), c = 0, T = t, f = null;;) if (v = o.exec(T), v == null || T == "") {
                    S[c] = T;
                    break;
                  } else y = v.index, S[c] = (Es(0, y, T.length), T.substr(0, y)), T = df(T, y + v[0].length, T.length), o.lastIndex = 0, f == T && (S[c] = (Es(0, 1, T.length), T.substr(0, 1)), T = (sr(1, T.length + 1), T.substr(1))), f = T, ++c;
                  if (t.length > 0) {
                    for (d = S.length; d > 0 && S[d - 1] == "";) --d;
                    d < S.length && (S.length = d);
                  }
                  return S;
                }
                i(Wx, "Cgb");
                function xl() {
                  xl = W, SCt = new Iv(20), CCt = new Ss((hi(), c0), SCt), DEe = new Ss(J2, 20), ACt = new Ss(B9t, 3), Nqn = new Ss(SM, NR), Ede = new Ss(nX, kt(1)), zqn = new Ss(zAe, (Zn(), !0)), _Ct = JK, vCt = (Eo(), bb), g4 = new Ss(Tk, vCt), Rqn = eX, Mqn = RAe, jqn = $k, Lqn = U5, Dqn = aS, Fqn = R_, Pqn = iS, xCt = tX, Oqn = G5, $Ct = (Z6e(), Iqn), ECt = Tqn, Uqn = TM, Gqn = Vde, qqn = H5, Bqn = AM, TCt = (l9(), K5), new Ss(uT, TCt), J9 = Aqn, LEe = Eqn, p1 = $qn, wCt = Cqn, kCt = Sqn;
                }
                i(xl, "DXc");
                function G8n(t) {
                  var n, o, c, d, f, y, v, S, T, N, D, G, Y;
                  if (v = ja(t), G = F1t(t), n = h(xt(t, (hi(), cWn)), 15).a, v) {
                    for (D = Pi, N = As, c = new yr((!v.a && (v.a = new yt(ui, v, 10, 11)), v.a)); c.e != c.i.gc();) o = h(xr(c), 26), S = F1t(o), S > N && (N = S), S < D && (D = S);
                    for (T = g.Math.pow(4, n), N > T && (T = N), Y = (g.Math.log(T) - g.Math.log(1)) / n, f = g.Math.exp(Y), d = f, y = 0; y < n; y++) {
                      if (G < d) return g.Math.pow(2, y);
                      d *= f;
                    }
                    return g.Math.pow(2, n - 1);
                  } else return 1;
                }
                i(G8n, "Rnd");
                function W8n(t) {
                  var n, o, c, d, f, y, v, S, T, N, D;
                  for (D = new one(), D.d = 0, y = new he(t.b); y.a < y.c.c.length;) f = h(fe(y), 25), D.d += f.a.c.length;
                  for (c = 0, d = 0, D.a = dt(ii, Ti, 30, t.b.c.length, 15, 1), T = 0, N = 0, D.e = dt(ii, Ti, 30, D.d, 15, 1), o = new he(t.b); o.a < o.c.c.length;) for (n = h(fe(o), 25), n.p = c++, D.a[n.p] = d++, N = 0, S = new he(n.a); S.a < S.c.c.length;) v = h(fe(S), 9), v.p = T++, D.e[v.p] = N++;
                  return D.c = new KKe(D), D.b = Wb(D.d), l8n(D, t), D.f = Wb(D.d), u8n(D, t), D;
                }
                i(W8n, "ENc");
                function H8n(t) {
                  var n, o;
                  if (n = ni(xt(t, (hi(), sT))), !Cpt(n, t) && !Ah(t, W5) && ((!t.a && (t.a = new yt(ui, t, 10, 11)), t.a).i != 0 || Bt(zt(xt(t, QK))))) if (n == null || Ox(n).length == 0) {
                    if (!Cpt(Yn, t)) throw o = bi(bi(new Yp("Unable to load default layout algorithm "), Yn), " for unconfigured node "), CZ(t, o), _e(new U0(o.a));
                  } else throw o = bi(bi(new Yp("Layout algorithm '"), n), "' not found for "), CZ(t, o), _e(new U0(o.a));
                }
                i(H8n, "Jcd");
                function kce(t) {
                  var n, o, c, d, f, y, v, S, T, N, D, G, Y;
                  if (o = t.i, n = t.n, t.b == 0) for (Y = o.c + n.b, G = o.b - n.b - n.c, y = t.a, S = 0, N = y.length; S < N; ++S) d = y[S], BW(d, Y, G);else c = Aht(t, !1), BW(t.a[0], o.c + n.b, c[0]), BW(t.a[2], o.c + o.b - n.c - c[2], c[2]), D = o.b - n.b - n.c, c[0] > 0 && (D -= c[0] + t.c, c[0] += t.c), c[2] > 0 && (D -= c[2] + t.c), c[1] = g.Math.max(c[1], D), BW(t.a[1], o.c + n.b + c[0] - (c[1] - D) / 2, c[1]);
                  for (f = t.a, v = 0, T = f.length; v < T; ++v) d = f[v], Be(d, 337) && h(d, 337).hf();
                }
                i(kce, "AIb");
                function V8n(t) {
                  var n, o, c, d, f, y, v, S, T, N;
                  for (N = dt(ii, Ti, 30, t.b.c.length + 1, 15, 1), T = new mo(), c = 0, f = new he(t.b); f.a < f.c.c.length;) {
                    for (d = h(fe(f), 25), N[c++] = T.a.gc(), S = new he(d.a); S.a < S.c.c.length;) for (y = h(fe(S), 9), o = new nr(or(ba(y).a.Jc(), new L())); Ar(o);) n = h(hr(o), 17), T.a.yc(n, T);
                    for (v = new he(d.a); v.a < v.c.c.length;) for (y = h(fe(v), 9), o = new nr(or(oo(y).a.Jc(), new L())); Ar(o);) n = h(hr(o), 17), T.a.Ac(n) != null;
                  }
                  return N;
                }
                i(V8n, "Wlc");
                function Vyt(t, n) {
                  var o, c, d, f;
                  for (f = h(Dt(t.n, t.n.c.length - 1), 208).d, t.p = g.Math.min(t.p, n.g), t.r = g.Math.max(t.r, f), t.g = g.Math.max(t.g, n.g + (t.b.c.length == 1 ? 0 : t.i)), t.o = g.Math.min(t.o, n.f), t.e += n.f + (t.b.c.length == 1 ? 0 : t.i), t.f = g.Math.max(t.f, n.f), d = t.n.c.length > 0 ? (t.n.c.length - 1) * t.i : 0, c = new he(t.n); c.a < c.c.c.length;) o = h(fe(c), 208), d += o.a;
                  t.d = d, t.a = t.e / t.b.c.length - t.i * ((t.b.c.length - 1) / t.b.c.length), S4e(t.j);
                }
                i(Vyt, "t6c");
                function Zyt(t, n) {
                  var o, c, d, f, y, v, S, T, N, D;
                  if (N = zt(ae(n, (Jf(), qLn))), N == null || (Wn(N), N)) {
                    for (D = dt(zd, _g, 30, n.e.c.length, 16, 1), y = F5n(n), d = new la(), T = new he(n.e); T.a < T.c.c.length;) v = h(fe(T), 155), o = o5e(t, v, null, null, D, y), o && (Rl(o, n), Ua(d, o, d.c.b, d.c));
                    if (d.b > 1) for (c = Ur(d, 0); c.b != c.d.c;) for (o = h(Br(c), 235), f = 0, S = new he(o.e); S.a < S.c.c.length;) v = h(fe(S), 155), v.a = f++;
                    return d;
                  }
                  return Wf(xe(ke(api, 1), gNn, 235, 0, [n]));
                }
                i(Zyt, "SMb");
                function ab(t) {
                  var n, o, c, d, f, y, v;
                  if (!t.g) {
                    if (v = new Ine(), n = uz, y = n.a.yc(t, n), y == null) {
                      for (c = new yr(Kc(t)); c.e != c.i.gc();) o = h(xr(c), 29), Ka(v, ab(o));
                      n.a.Ac(t) != null, n.a.gc() == 0;
                    }
                    for (d = v.i, f = (!t.s && (t.s = new yt(Od, t, 21, 17)), new yr(t.s)); f.e != f.i.gc(); ++d) qon(h(xr(f), 451), d);
                    Ka(v, (!t.s && (t.s = new yt(Od, t, 21, 17)), t.s)), Nx(v), t.g = new omt(t, v), t.i = h(v.g, 255), t.i == null && (t.i = nTe), t.p = null, dp(t).b &= -5;
                  }
                  return t.g;
                }
                i(ab, "pWd");
                function Z8n(t, n) {
                  var o, c, d, f, y, v, S, T, N;
                  if (o = n.ni(t.a), o && (S = ni(Ih((!o.b && (o.b = new Rp((In(), dc), Fl, o)), o.b), "memberTypes")), S != null)) {
                    for (T = new Nt(), f = Wx(S, "\\w"), y = 0, v = f.length; y < v; ++y) d = f[y], c = d.lastIndexOf("#"), N = c == -1 ? l_e(t, n.hk(), d) : c == 0 ? lD(t, null, (sr(1, d.length + 1), d.substr(1))) : lD(t, (Es(0, c, d.length), d.substr(0, c)), (sr(c + 1, d.length + 1), d.substr(c + 1))), Be(N, 159) && It(T, h(N, 159));
                    return T;
                  }
                  return Nn(), Nn(), Js;
                }
                i(Z8n, "wce");
                function xce(t) {
                  var n, o, c, d, f, y, v, S, T, N, D, G, Y, ee;
                  if (c = t.i, o = t.n, t.b == 0) n = Eht(t, !1), qW(t.a[0], c.d + o.d, n[0]), qW(t.a[2], c.d + c.a - o.a - n[2], n[2]), G = c.a - o.d - o.a, D = G, n[0] > 0 && (n[0] += t.c, D -= n[0]), n[2] > 0 && (D -= n[2] + t.c), n[1] = g.Math.max(n[1], D), qW(t.a[1], c.d + o.d + n[0] - (n[1] - D) / 2, n[1]);else for (ee = c.d + o.d, Y = c.a - o.d - o.a, y = t.a, S = 0, N = y.length; S < N; ++S) d = y[S], qW(d, ee, Y);
                  for (f = t.a, v = 0, T = f.length; v < T; ++v) d = f[v], Be(d, 337) && h(d, 337).jf();
                }
                i(xce, "BIb");
                function K8n(t, n, o, c, d) {
                  var f, y, v;
                  if (o.f >= n.o && o.f <= n.f || n.a * .5 <= o.f && n.a * 1.5 >= o.f) {
                    if (y = h(Dt(n.n, n.n.c.length - 1), 208), y.e + y.d + o.g + d <= c && (f = h(Dt(n.n, n.n.c.length - 1), 208), f.f - t.f + o.f <= t.b || t.a.c.length == 1)) return Uxe(n, o), !0;
                    if (n.s + o.g <= c && n.t + n.d + o.f + d <= t.f + t.b) return It(n.b, o), v = h(Dt(n.n, n.n.c.length - 1), 208), It(n.n, new uH(n.s, v.f + v.a + n.i, n.i)), k4e(h(Dt(n.n, n.n.c.length - 1), 208), o), Vyt(n, o), !0;
                  }
                  return !1;
                }
                i(K8n, "B5c");
                function bZ(t, n, o, c) {
                  var d, f, y, v, S;
                  if (S = Vu(t.e.Ah(), n), d = h(t.g, 122), sc(), h(n, 69).vk()) {
                    for (y = 0; y < t.i; ++y) if (f = d[y], S.$l(f.Jk()) && Xi(f, o)) return !0;
                  } else if (o != null) {
                    for (v = 0; v < t.i; ++v) if (f = d[v], S.$l(f.Jk()) && Xi(o, f.kd())) return !0;
                    if (c) {
                      for (y = 0; y < t.i; ++y) if (f = d[y], S.$l(f.Jk()) && ct(o) === ct(yie(t, h(f.kd(), 57)))) return !0;
                    }
                  } else for (y = 0; y < t.i; ++y) if (f = d[y], S.$l(f.Jk()) && f.kd() == null) return !1;
                  return !1;
                }
                i(bZ, "bee");
                function X8n(t, n) {
                  var o, c, d, f, y, v;
                  if (o = n.ni(t.a), o && (v = ni(Ih((!o.b && (o.b = new Rp((In(), dc), Fl, o)), o.b), Nle)), v != null)) switch (d = pW(v, pd(35)), c = n.ok(), d == -1 ? (y = uN(t, nm(c)), f = v) : d == 0 ? (y = null, f = (sr(1, v.length + 1), v.substr(1))) : (y = (Es(0, d, v.length), v.substr(0, d)), f = (sr(d + 1, v.length + 1), v.substr(d + 1))), Fv(qc(t, n))) {
                    case 2:
                    case 3:
                      return gwn(t, c, y, f);
                    case 0:
                    case 4:
                    case 5:
                    case 6:
                      return bwn(t, c, y, f);
                  }
                  return null;
                }
                i(X8n, "uce");
                function Kyt(t, n, o, c) {
                  var d, f, y, v;
                  for (v = o, y = new he(n.a); y.a < y.c.c.length;) {
                    if (f = h(fe(y), 225), d = h(f.b, 68), Xv(t.b.c, d.b.c + d.b.b) <= 0 && Xv(d.b.c, t.b.c + t.b.b) <= 0 && Xv(t.b.d, d.b.d + d.b.a) <= 0 && Xv(d.b.d, t.b.d + t.b.a) <= 0) {
                      if (Xv(d.b.c, t.b.c + t.b.b) == 0 && c.a < 0 || Xv(d.b.c + d.b.b, t.b.c) == 0 && c.a > 0 || Xv(d.b.d, t.b.d + t.b.a) == 0 && c.b < 0 || Xv(d.b.d + d.b.a, t.b.d) == 0 && c.b > 0) {
                        v = 0;
                        break;
                      }
                    } else v = g.Math.min(v, Dbt(t, d, c));
                    v = g.Math.min(v, Kyt(t, f, v, c));
                  }
                  return v;
                }
                i(Kyt, "eMb");
                function Y5e(t, n) {
                  var o, c, d, f, y, v, S;
                  if (t.b < 2) throw _e(new tr("The vector chain must contain at least a source and a target point."));
                  for (d = (Sr(t.b != 0), h(t.a.a.c, 8)), AL(n, d.a, d.b), S = new L7((!n.a && (n.a = new So(zm, n, 5)), n.a)), y = Ur(t, 1); y.a < t.b - 1;) v = h(Br(y), 8), S.e != S.i.gc() ? o = h(xr(S), 372) : (o = (m2(), c = new ZU(), c), Rft(S, o)), rie(o, v.a, v.b);
                  for (; S.e != S.i.gc();) xr(S), tR(S);
                  f = (Sr(t.b != 0), h(t.c.b.c, 8)), EL(n, f.a, f.b);
                }
                i(Y5e, "ypd");
                function Xyt(t, n, o, c) {
                  var d, f, y, v, S, T;
                  if (T = Vu(t.e.Ah(), n), y = h(t.g, 122), Y1(t.e, n)) {
                    if (n.Qi() && (f = vA(t, n, c, Be(n, 103) && (h(n, 19).Bb & lc) != 0), f >= 0 && f != o)) throw _e(new tr(rK));
                    for (d = 0, S = 0; S < t.i; ++S) if (v = y[S], T.$l(v.Jk())) {
                      if (d == o) return h(Y6(t, S, (sc(), h(n, 69).vk() ? h(c, 75) : Yb(n, c))), 75);
                      ++d;
                    }
                    throw _e(new Au(OF + o + fk + d));
                  } else {
                    for (S = 0; S < t.i; ++S) if (v = y[S], T.$l(v.Jk())) return sc(), h(n, 69).vk() ? v : v.kd();
                    return null;
                  }
                }
                i(Xyt, "Cee");
                function Yyt(t, n) {
                  var o, c, d, f, y, v, S, T, N;
                  for (o = 0, d = new he(($n(0, t.c.length), h(t.c[0], 107)).g.b.j); d.a < d.c.c.length;) c = h(fe(d), 12), c.p = o++;
                  for (n == (Pt(), ir) ? Uo(t, new Wj()) : Uo(t, new PU()), v = 0, N = t.c.length - 1; v < N;) y = ($n(v, t.c.length), h(t.c[v], 107)), T = ($n(N, t.c.length), h(t.c[N], 107)), f = n == ir ? y.c : y.a, S = n == ir ? T.a : T.c, Y0(y, n, (Kf(), aM), f), Y0(T, n, iM, S), ++v, --N;
                  v == N && Y0(($n(v, t.c.length), h(t.c[v], 107)), n, (Kf(), C5), null);
                }
                i(Yyt, "Fjc");
                function Y8n(t, n, o, c) {
                  var d, f, y, v, S, T;
                  for (y = new E2t(t, n, o), S = new bs(c, 0), d = !1; S.b < S.d.gc();) v = (Sr(S.b < S.d.gc()), h(S.d.Xb(S.c = S.b++), 239)), v == n || v == o ? up(S) : !d && Qe(cg(v.g, v.d[0]).a) > Qe(cg(y.g, y.d[0]).a) ? (Sr(S.b > 0), S.a.Xb(S.c = --S.b), ux(S, y), d = !0) : v.e && v.e.gc() > 0 && (f = (!v.e && (v.e = new Nt()), v.e).Kc(n), T = (!v.e && (v.e = new Nt()), v.e).Kc(o), (f || T) && ((!v.e && (v.e = new Nt()), v.e).Ec(y), ++y.c));
                  d || er(c.c, y);
                }
                i(Y8n, "qFc");
                function J8n(t, n, o) {
                  var c, d, f, y, v, S, T, N, D, G, Y, ee, se, me, ve;
                  return D = t.a.i + t.a.g / 2, G = t.a.i + t.a.g / 2, ee = n.i + n.g / 2, me = n.j + n.f / 2, v = new Et(ee, me), T = h(xt(n, (hi(), cT)), 8), T.a = T.a + D, T.b = T.b + G, f = (v.b - T.b) / (v.a - T.a), c = v.b - f * v.a, se = o.i + o.g / 2, ve = o.j + o.f / 2, S = new Et(se, ve), N = h(xt(o, cT), 8), N.a = N.a + D, N.b = N.b + G, y = (S.b - N.b) / (S.a - N.a), d = S.b - y * S.a, Y = (c - d) / (y - f), T.a < Y && v.a < Y || Y < T.a && Y < v.a ? !1 : !(N.a < Y && S.a < Y || Y < N.a && Y < S.a);
                }
                i(J8n, "b0c");
                function Q8n(t, n, o) {
                  var c, d, f, y;
                  for (o.Tg(iRn, 1), t.a = n, t.c = new Nt(), f = g.Math.max(n.a.c.length, h(ae(n, (_t(), E_)), 15).a); y = new aut(t.c, t.d, t.b), CCn(y, n), S3n(y, n), t.d.b != 0;) {
                    for (t.rg(f, f * h(ae(n, SK), 15).a), d = new he(t.c); d.a < d.c.c.length;) c = h(fe(d), 17), uy(c, !1), ft(c.c.i, (Mt(), wO), kt(h(ae(c.c.i, wO), 15).a + 1)), ft(n, VA, (Zn(), !0));
                    Pp(t.d), Bl(t.b), t.c.c.length = 0;
                  }
                  o.Ug(), o.ah("Execution Time: " + o.Vg());
                }
                i(Q8n, "iCc");
                function Jyt(t, n, o, c) {
                  var d, f, y, v, S, T;
                  if (!kx(n)) {
                    if (T = o.dh((Be(n, 18) ? h(n, 18).gc() : Sh(n.Jc())) / t.a | 0), T.Tg(uRn, 1), S = new QBe(), v = 0, c == (Eo(), Jc) || c == rl) for (y = n.Jc(); y.Ob();) d = h(y.Pb(), 40), S = Am(xe(ke(wf, 1), Un, 20, 0, [S, new M1(d)])), v < d.f.a && (v = d.f.a);else for (y = n.Jc(); y.Ob();) d = h(y.Pb(), 40), S = Am(xe(ke(wf, 1), Un, 20, 0, [S, new M1(d)])), v < d.f.b && (v = d.f.b);
                    for (f = n.Jc(); f.Ob();) d = h(f.Pb(), 40), ft(d, (pa(), Sde), v);
                    T.Ug(), Jyt(t, S, o, c);
                  }
                }
                i(Jyt, "BVc");
                function J5e(t, n, o) {
                  var c, d, f, y, v, S, T, N;
                  this.a = t, this.b = n, this.c = o, this.e = Wf(xe(ke(npi, 1), Un, 177, 0, [new $7(t, n), new $7(n, o), new $7(o, t)])), this.f = Wf(xe(ke(us, 1), Tt, 8, 0, [t, n, o])), this.d = (c = Yo(Ks(this.b), this.a), d = Yo(Ks(this.c), this.a), f = Yo(Ks(this.c), this.b), y = c.a * (this.a.a + this.b.a) + c.b * (this.a.b + this.b.b), v = d.a * (this.a.a + this.c.a) + d.b * (this.a.b + this.c.b), S = 2 * (c.a * f.b - c.b * f.a), T = (d.b * y - c.b * v) / S, N = (c.a * v - d.a * y) / S, new Et(T, N));
                }
                i(J5e, "lEb");
                function uy(t, n) {
                  var o, c, d, f, y, v;
                  for (f = t.c, y = t.d, Bs(t, null), gs(t, null), n && Bt(zt(ae(y, (_t(), M8e)))) ? Bs(t, U5e(y.i, (hc(), Yu), (Pt(), ur))) : Bs(t, y), n && Bt(zt(ae(f, (_t(), j8e)))) ? gs(t, U5e(f.i, (hc(), vp), (Pt(), ar))) : gs(t, f), c = new he(t.b); c.a < c.c.c.length;) o = h(fe(c), 70), d = h(ae(o, (Mt(), d1)), 279), d == (fg(), IM) ? ft(o, d1, V5) : d == V5 && ft(o, d1, IM);
                  v = Bt(zt(ae(t, (_t(), H2)))), ft(t, H2, (Zn(), !v)), t.a = uxe(t.a);
                }
                i(uy, "wWb");
                function eEn(t, n) {
                  var o, c, d, f, y;
                  return o = oA(h(ae(n, (xl(), g4)), 86)), t.b.b == 0 ? null : (y = h(Hd($u(new En(null, new An(t.b, 16)), new Ko()), pp(new Ie(), new Ve(), new re(), xe(ke(jd, 1), Ct, 130, 0, [($m(), Pd)]))), 16), f = h(Hd(Oi(new En(null, new An(n.b, 16)), new YKe(y)), pp(new Ie(), new Ve(), new re(), xe(ke(jd, 1), Ct, 130, 0, [Pd]))), 16), d = it(Np(fx($u(f.Mc(), new JKe(o)), (Ov(), Ov(), vSe)))), c = h(Np(V1(Oi(f.Mc(), new Fet(o, d)))), 40), c);
                }
                i(eEn, "HSc");
                function tEn(t, n) {
                  var o, c, d, f, y, v, S, T, N, D, G, Y, ee, se, me;
                  o = Nv(new Fw(), t.f), T = t.i[n.c.i.p], Y = t.i[n.d.i.p], S = n.c, G = n.d, v = S.a.b, D = G.a.b, T.b || (v += S.n.b), Y.b || (D += G.n.b), N = zs(g.Math.max(0, v - D)), y = zs(g.Math.max(0, D - v)), ee = (se = g.Math.max(1, h(ae(n, (Mt(), nT)), 15).a), me = Tke(n.c.i.k, n.d.i.k), se * me), d = Yf(Of(Ff(Df(zf(new sf(), ee), y), o), h(Kn(t.k, n.c), 124))), f = Yf(Of(Ff(Df(zf(new sf(), ee), N), o), h(Kn(t.k, n.d), 124))), c = new Net(d, f), t.c[n.p] = c;
                }
                i(tEn, "RKc");
                function nEn(t, n, o) {
                  var c, d, f, y, v, S;
                  for (c = 0, f = new yr((!t.a && (t.a = new yt(ui, t, 10, 11)), t.a)); f.e != f.i.gc();) d = h(xr(f), 26), y = "", (!d.n && (d.n = new yt(Al, d, 1, 7)), d.n).i == 0 || (y = h(qe((!d.n && (d.n = new yt(Al, d, 1, 7)), d.n), 0), 157).a), v = new cnt(y), Rl(v, d), ft(v, (A2(), UA), d), v.a = c++, v.d.a = d.i + d.g / 2, v.d.b = d.j + d.f / 2, v.e.a = g.Math.max(d.g, 1), v.e.b = g.Math.max(d.f, 1), It(n.e, v), md(o.f, d, v), S = h(xt(d, (Jf(), rxt)), 102), S == (cs(), j_) && (S = yb);
                }
                i(nEn, "aNb");
                function Qyt(t) {
                  var n, o, c;
                  if (A6(h(ae(t, (Mt(), Qa)), 102))) for (o = new he(t.j); o.a < o.c.c.length;) n = h(fe(o), 12), n.j == (Pt(), El) && (c = h(ae(n, (_t(), _p)), 9), c ? Do(n, h(ae(c, Dl), 64)) : n.e.c.length - n.g.c.length < 0 ? Do(n, ur) : Do(n, ar));else {
                    for (o = new he(t.j); o.a < o.c.c.length;) n = h(fe(o), 12), c = h(ae(n, (_t(), _p)), 9), c ? Do(n, h(ae(c, Dl), 64)) : n.e.c.length - n.g.c.length < 0 ? Do(n, (Pt(), ur)) : Do(n, (Pt(), ar));
                    ft(t, Qa, (cs(), RM));
                  }
                }
                i(Qyt, "Iac");
                function rEn(t, n) {
                  var o, c, d, f, y, v, S;
                  n.Tg("Layer constraint postprocessing", 1), S = t.b, S.c.length != 0 && (c = ($n(0, S.c.length), h(S.c[0], 25)), y = h(Dt(S, S.c.length - 1), 25), o = new Jl(t), f = new Jl(t), GSn(t, c, y, o, f), o.a.c.length == 0 || (vx(0, S.c.length), zI(S.c, 0, o)), f.a.c.length == 0 || er(S.c, f)), Qi(t, (_t(), R8e)) && (d = new Jl(t), v = new Jl(t), P9n(t, d, v), d.a.c.length == 0 || (vx(0, S.c.length), zI(S.c, 0, d)), v.a.c.length == 0 || er(S.c, v)), n.Ug();
                }
                i(rEn, "K7b");
                function uF(t) {
                  var n, o, c;
                  switch (t) {
                    case 91:
                    case 93:
                    case 45:
                    case 94:
                    case 44:
                    case 92:
                      c = "\\" + String.fromCharCode(t & Io);
                      break;
                    case 12:
                      c = "\\f";
                      break;
                    case 10:
                      c = "\\n";
                      break;
                    case 13:
                      c = "\\r";
                      break;
                    case 9:
                      c = "\\t";
                      break;
                    case 27:
                      c = "\\e";
                      break;
                    default:
                      t < 32 ? (o = (n = t >>> 0, "0" + n.toString(16)), c = "\\x" + df(o, o.length - 2, o.length)) : t >= lc ? (o = (n = t >>> 0, "0" + n.toString(16)), c = "\\v" + df(o, o.length - 6, o.length)) : c = "" + String.fromCharCode(t & Io);
                  }
                  return c;
                }
                i(uF, "xre");
                function e2t(t, n) {
                  var o, c, d, f, y, v, S, T, N;
                  for (f = new he(t.b); f.a < f.c.c.length;) for (d = h(fe(f), 25), v = new he(d.a); v.a < v.c.c.length;) for (y = h(fe(v), 9), y.k == (Xn(), au) && (S = (T = h(hr(new nr(or(oo(y).a.Jc(), new L()))), 17), N = h(hr(new nr(or(ba(y).a.Jc(), new L()))), 17), !Bt(zt(ae(T, (_t(), H2)))) || !Bt(zt(ae(N, H2))) ? n : Jpt(n)), k9(y, S)), c = new nr(or(ba(y).a.Jc(), new L())); Ar(c);) o = h(hr(c), 17), S = Bt(zt(ae(o, (_t(), H2)))) ? Jpt(n) : n, Gpt(o, S);
                }
                i(e2t, "z7b");
                function Q5e(t) {
                  var n, o, c, d, f, y;
                  for (this.e = new Nt(), this.a = new Nt(), o = t.b - 1; o < 3; o++) fE(t, 0, h(tu(t, 0), 8));
                  if (t.b < 4) throw _e(new tr("At (least dimension + 1) control points are necessary!"));
                  for (this.b = 3, this.d = !0, this.c = !1, MCn(this, t.b + this.b - 1), y = new Nt(), f = new he(this.e), n = 0; n < this.b - 1; n++) It(y, it(fe(f)));
                  for (d = Ur(t, 0); d.b != d.d.c;) c = h(Br(d), 8), It(y, it(fe(f))), It(this.a, new Kot(c, y)), $n(0, y.c.length), y.c.splice(0, 1);
                }
                i(Q5e, "SQc");
                function t2t(t, n, o) {
                  var c, d, f, y;
                  return t.Nj() ? (d = null, f = t.Oj(), c = t.Gj(1, y = roe(t, n, o), o, n, f), t.Kj() && !(t.Wi() && y != null ? Xi(y, o) : ct(y) === ct(o)) ? (y != null && (d = t.Mj(y, d)), d = t.Lj(o, d), t.Rj() && (d = t.Uj(y, o, d)), d ? (d.lj(c), d.mj()) : t.Hj(c)) : (t.Rj() && (d = t.Uj(y, o, d)), d ? (d.lj(c), d.mj()) : t.Hj(c)), y) : (y = roe(t, n, o), t.Kj() && !(t.Wi() && y != null ? Xi(y, o) : ct(y) === ct(o)) && (d = null, y != null && (d = t.Mj(y, null)), d = t.Lj(o, d), d && d.mj()), y);
                }
                i(t2t, "zJd");
                function iEn(t, n) {
                  var o, c, d, f, y;
                  if (n.Tg("Path-Like Graph Wrapping", 1), t.b.c.length == 0) {
                    n.Ug();
                    return;
                  }
                  if (d = new Y6e(t), y = (d.i == null && (d.i = U3e(d, new Zj())), Qe(d.i) * d.f), o = y / (d.i == null && (d.i = U3e(d, new Zj())), Qe(d.i)), d.b > o) {
                    n.Ug();
                    return;
                  }
                  switch (h(ae(t, (Mt(), aEe)), 350).g) {
                    case 2:
                      f = new G3();
                      break;
                    case 0:
                      f = new Vj();
                      break;
                    default:
                      f = new m7();
                  }
                  if (c = f.mg(t, d), !f.ng()) switch (h(ae(t, ude), 351).g) {
                    case 2:
                      c = Fbt(d, c);
                      break;
                    case 1:
                      c = Tgt(d, c);
                  }
                  QEn(t, d, c), n.Ug();
                }
                i(iEn, "hnc");
                function fR(t, n) {
                  var o, c, d, f, y, v, S, T;
                  n %= 24, t.q.getHours() != n && (c = new g.Date(t.q.getTime()), c.setDate(c.getDate() + 1), v = t.q.getTimezoneOffset() - c.getTimezoneOffset(), v > 0 && (S = v / 60 | 0, T = v % 60, d = t.q.getDate(), o = t.q.getHours(), o + S >= 24 && ++d, f = new g.Date(t.q.getFullYear(), t.q.getMonth(), d, n + S, t.q.getMinutes() + T, t.q.getSeconds(), t.q.getMilliseconds()), t.q.setTime(f.getTime()))), y = t.q.getTime(), t.q.setTime(y + 36e5), t.q.getHours() != n && t.q.setTime(y);
                }
                i(fR, "eB");
                function aEn(t, n) {
                  var o, c, d, f;
                  if (Ogn(t.d, t.e), t.c.a.$b(), Qe(it(ae(n.j, (Mt(), $K)))) != 0 || Qe(it(ae(n.j, $K))) != 0) for (o = A9, ct(ae(n.j, s0)) !== ct((X1(), T_)) && ft(n.j, (_t(), S_), (Zn(), !0)), f = h(ae(n.j, xO), 15).a, d = 0; d < f && (c = yEn(t, n), !(c < o && (o = c, upt(t), o == 0))); d++);else for (o = Pi, ct(ae(n.j, s0)) !== ct((X1(), T_)) && ft(n.j, (_t(), S_), (Zn(), !0)), f = h(ae(n.j, xO), 15).a, d = 0; d < f && (c = a2t(t, n), !(c < o && (o = c, upt(t), o == 0))); d++);
                }
                i(aEn, "pGc");
                function oEn(t, n) {
                  var o, c, d, f, y, v, S, T;
                  for (y = new Nt(), v = 0, o = 0, S = 0; v < n.c.length - 1 && o < t.gc();) {
                    for (c = h(t.Xb(o), 15).a + S; ($n(v + 1, n.c.length), h(n.c[v + 1], 15)).a < c;) ++v;
                    for (T = 0, f = c - ($n(v, n.c.length), h(n.c[v], 15)).a, d = ($n(v + 1, n.c.length), h(n.c[v + 1], 15)).a - c, f > d && ++T, It(y, ($n(v + T, n.c.length), h(n.c[v + T], 15))), S += ($n(v + T, n.c.length), h(n.c[v + T], 15)).a - c, ++o; o < t.gc() && h(t.Xb(o), 15).a + S <= ($n(v + T, n.c.length), h(n.c[v + T], 15)).a;) ++o;
                    v += 1 + T;
                  }
                  return y;
                }
                i(oEn, "lnc");
                function sEn(t, n) {
                  var o, c, d, f, y;
                  for (y = new nr(or(oo(n).a.Jc(), new L())); Ar(y);) if (f = h(hr(y), 17), t.f.b == 0 ? (d = f.c.i.k == (Xn(), Ja) && !!f.c.i.c && f.c.i.c.p == t.c, Ar(new nr(or(oo(f.c.i).a.Jc(), new L()))) ? (o = h(hr(new nr(or(oo(f.c.i).a.Jc(), new L()))), 17).c.i.c, c = f.c.i.k == au && !!o && o.p == t.c) : c = !1) : (d = f.c.i.k == (Xn(), Ja) && f.c.i.p == t.c, c = f.c.i.k == au && h(hr(new nr(or(oo(f.c.i).a.Jc(), new L()))), 17).c.i.p == t.c), d || c) return !0;
                  return !1;
                }
                i(sEn, "$Cc");
                function cEn(t, n, o, c, d) {
                  var f, y, v, S, T, N, D, G, Y, ee, se, me, ve, Pe, Oe;
                  for (G = new Nt(), ve = yH(c), me = n * t.a, D = 0, ee = 0, f = new mo(), y = new mo(), v = new Nt(), Pe = 0, Oe = 0, Y = 0, se = 0, T = 0, N = 0; ve.a.gc() != 0;) S = E_n(ve, d, y), S && (ve.a.Ac(S) != null, er(v.c, S), f.a.yc(S, f), ee = t.f[S.p], Pe += t.e[S.p] - ee * t.b, D = t.c[S.p], Oe += D * t.b, N += ee * t.b, se += t.e[S.p]), (!S || ve.a.gc() == 0 || Pe >= me && t.e[S.p] > ee * t.b || Oe >= o * me) && (er(G.c, v), v = new Nt(), qs(y, f), f.a.$b(), T -= N, Y = g.Math.max(Y, T * t.b + se), T += Oe, Pe = Oe, Oe = 0, N = 0, se = 0);
                  return new ic(Y, G);
                }
                i(cEn, "IDc");