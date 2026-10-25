function Hvo(m, v, C) {
                var R, B, q, Z, ne, he;
                if (v.l == 0 && v.m == 0 && v.h == 0) throw an(new dqn("divide by zero"));
                if (m.l == 0 && m.m == 0 && m.h == 0) return C && (Age = k3(0, 0, 0)), k3(0, 0, 0);
                if (v.h == qun && v.m == 0 && v.l == 0) return BPy(m, C);
                if (he = !1, v.h >> 19 != 0 && (v = xgt(v), he = !he), Z = X5y(v), q = !1, B = !1, R = !1, m.h == qun && m.m == 0 && m.l == 0) {
                  if (B = !0, q = !0, Z == -1) m = XRu((_gt(), V1o)), R = !0, he = !he;else return ne = Dgo(m, Z), he && Ulr(ne), C && (Age = k3(0, 0, 0)), ne;
                } else m.h >> 19 != 0 && (q = !0, m = xgt(m), R = !0, he = !he);
                return Z != -1 ? o2y(m, Z, he, q, C) : _fo(m, v) < 0 ? (C && (q ? Age = xgt(m) : Age = k3(m.l, m.m, m.h)), k3(0, 0, 0)) : G9y(R ? m : k3(m.l, m.m, m.h), v, he, q, B, C);
              }
              function $ur(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke, Be, et, _t, wt;
                if (Z = m.e, he = v.e, Z == 0) return v;
                if (he == 0) return m;
                if (q = m.d, ne = v.d, q + ne == 2) return C = NS(m.a[0], VC), R = NS(v.a[0], VC), Z == he ? (ke = mw(C, R), wt = Rh(ke), _t = Rh(gSe(ke, 32)), _t == 0 ? new nse(Z, wt) : new vSe(Z, 2, hn(dn(Th, 1), Zp, 30, 15, [wt, _t]))) : ($Q(), Jqn(Z < 0 ? cj(R, C) : cj(C, R), 0) ? fge(Z < 0 ? cj(R, C) : cj(C, R)) : XOt(fge(zue(Z < 0 ? cj(R, C) : cj(C, R)))));
                if (Z == he) et = Z, Be = q >= ne ? Jar(m.a, q, v.a, ne) : Jar(v.a, ne, m.a, q);else {
                  if (B = q != ne ? q > ne ? 1 : -1 : Qpo(m.a, v.a, q), B == 0) return $Q(), O5t;
                  B == 1 ? (et = Z, Be = Qar(m.a, q, v.a, ne)) : (et = he, Be = Qar(v.a, ne, m.a, q));
                }
                return ve = new vSe(et, Be.length, Be), n6t(ve), ve;
              }
              function p8y(m, v) {
                var C, R, B, q, Z, ne, he;
                if (!(m.g > v.f || v.g > m.f)) {
                  for (C = 0, R = 0, Z = m.w.a.ec().Jc(); Z.Ob();) B = V(Z.Pb(), 12), Jlr(wx(hn(dn(gS, 1), ms, 8, 0, [B.i.n, B.n, B.a])).b, v.g, v.f) && ++C;
                  for (ne = m.r.a.ec().Jc(); ne.Ob();) B = V(ne.Pb(), 12), Jlr(wx(hn(dn(gS, 1), ms, 8, 0, [B.i.n, B.n, B.a])).b, v.g, v.f) && --C;
                  for (he = v.w.a.ec().Jc(); he.Ob();) B = V(he.Pb(), 12), Jlr(wx(hn(dn(gS, 1), ms, 8, 0, [B.i.n, B.n, B.a])).b, m.g, m.f) && ++R;
                  for (q = v.r.a.ec().Jc(); q.Ob();) B = V(q.Pb(), 12), Jlr(wx(hn(dn(gS, 1), ms, 8, 0, [B.i.n, B.n, B.a])).b, m.g, m.f) && --R;
                  C < R ? new SVn(m, v, R - C) : R < C ? new SVn(v, m, C - R) : (new SVn(v, m, 0), new SVn(m, v, 0));
                }
              }
              function m8y(m) {
                var v, C, R, B, q, Z, ne, he, ve, ke;
                for (v = new Lrr(), C = new Lrr(), ve = Fa(fdn, (B = K6t(m.b, hp), B ? Ch(Kq((!B.b && (B.b = new r4((il(), Yw), mA, B)), B.b), hj)) : null)), he = 0; he < m.i; ++he) ne = V(m.g[he], 179), ai(ne, 103) ? (Z = V(ne, 19), (Z.Bb & eR) != 0 ? ((Z.Bb & WQ) == 0 || !ve && (q = K6t(Z, hp), (q ? Ch(Kq((!q.b && (q.b = new r4((il(), Yw), mA, q)), q.b), hXn)) : null) == null)) && Kd(v, Z) : (ke = CC(Z), ke && (ke.Bb & eR) != 0 || ((Z.Bb & WQ) == 0 || !ve && (R = K6t(Z, hp), (R ? Ch(Kq((!R.b && (R.b = new r4((il(), Yw), mA, R)), R.b), hXn)) : null) == null)) && Kd(C, Z))) : (wC(), V(ne, 69).vk() && (ne.qk() || (Kd(v, ne), Kd(C, ne))));
                pLe(v), pLe(C), m.a = V(v.g, 255), V(C.g, 255);
              }
              function XUe(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be;
                if (Wv(v, C) >= 0) return C;
                switch (YIe(uE(m, C))) {
                  case 2:
                    {
                      if (Fa("", Xue(m, C.ok()).ve())) {
                        if (he = fcn(uE(m, C)), ne = cgt(uE(m, C)), ke = Ugo(m, v, he, ne), ke) return ke;
                        for (B = fvo(m, v), Z = 0, Be = B.gc(); Z < Be; ++Z) if (ke = V(B.Xb(Z), 179), zgo(sar(uE(m, ke)), he)) return ke;
                      }
                      return null;
                    }
                  case 4:
                    {
                      if (Fa("", Xue(m, C.ok()).ve())) {
                        for (R = C; R; R = uEy(uE(m, R))) if (ve = fcn(uE(m, R)), ne = cgt(uE(m, R)), ke = jgo(m, v, ve, ne), ke) return ke;
                        if (he = fcn(uE(m, C)), Fa(qSe, he)) return kfo(m, v);
                        for (q = Cur(m, v), Z = 0, Be = q.gc(); Z < Be; ++Z) if (ke = V(q.Xb(Z), 179), zgo(sar(uE(m, ke)), he)) return ke;
                      }
                      return null;
                    }
                  default:
                    return null;
                }
              }
              function f8y(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke;
                if (C.gc() == 0) return !1;
                if (ne = (wC(), V(v, 69).vk()), q = ne ? C : new txe(C.gc()), hse(m.e, v)) {
                  if (v.Qi()) for (ve = C.Jc(); ve.Ob();) he = ve.Pb(), pYn(m, v, he, ai(v, 103) && (V(v, 19).Bb & Vw) != 0) || (B = tte(v, he), q.Gc(B) || q.Ec(B));else if (!ne) for (ve = C.Jc(); ve.Ob();) he = ve.Pb(), B = tte(v, he), q.Ec(B);
                } else {
                  if (C.gc() > 1) throw an(new cc(_dn));
                  for (ke = C3(m.e.Ah(), v), R = V(m.g, 122), Z = 0; Z < m.i; ++Z) if (B = R[Z], ke.$l(B.Jk())) {
                    if (C.Gc(ne ? B : B.kd())) return !1;
                    for (ve = C.Jc(); ve.Ob();) he = ve.Pb(), V($Ue(m, Z, ne ? V(he, 75) : tte(v, he)), 75);
                    return !0;
                  }
                  ne || (B = tte(v, C.Jc().Pb()), q.Ec(B));
                }
                return nb(m, q);
              }
              function g8y(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke;
                for (ke = new bg(), ne = (ve = new Vre(m.c).a.vc().Jc(), new ANe(ve)); ne.a.Ob();) q = (B = V(ne.a.Pb(), 45), V(B.kd(), 456)), q.b == 0 && E_(ke, q, ke.c.b, ke.c);
                for (; ke.b != 0;) for (q = V(ke.b == 0 ? null : (Eu(ke.b != 0), Q7(ke, ke.a.a)), 456), q.a == null && (q.a = 0), R = new Zt(q.d); R.a < R.c.c.length;) C = V(Qt(R), 652), C.b.a == null ? C.b.a = Ii(q.a) + C.a : v.o == (BK(), nke) ? C.b.a = c.Math.min(Ii(C.b.a), Ii(q.a) + C.a) : C.b.a = c.Math.max(Ii(C.b.a), Ii(q.a) + C.a), --C.b.b, C.b.b == 0 && kp(ke, C.b);
                for (Z = (he = new Vre(m.c).a.vc().Jc(), new ANe(he)); Z.a.Ob();) q = (B = V(Z.a.Pb(), 45), V(B.kd(), 456)), v.i[q.c.p] = q.a;
              }
              function v8y(m, v, C, R) {
                var B, q, Z, ne, he, ve, ke, Be, et, _t, wt;
                for (ke = C + v.c.c.a, _t = new Zt(v.j); _t.a < _t.c.c.length;) {
                  if (et = V(Qt(_t), 12), B = wx(hn(dn(gS, 1), ms, 8, 0, [et.i.n, et.n, et.a])), v.k == (rc(), tM) && (ne = V(At(et, (jr(), Mf)), 12), B.a = wx(hn(dn(gS, 1), ms, 8, 0, [ne.i.n, ne.n, ne.a])).a, v.n.a = B.a), Z = new ls(0, B.b), et.j == (Os(), Rc)) Z.a = ke;else if (et.j == pc) Z.a = C;else continue;
                  if (wt = c.Math.abs(B.a - Z.a), !(wt <= R && !A3y(v))) for (q = et.g.c.length + et.e.c.length > 1, ve = new $K(et.b); yx(ve.a) || yx(ve.b);) he = V(yx(ve.a) ? Qt(ve.a) : Qt(ve.b), 17), Be = he.c == et ? he.d : he.c, c.Math.abs(wx(hn(dn(gS, 1), ms, 8, 0, [Be.i.n, Be.n, Be.a])).b - Z.b) > 1 && ZFy(m, he, Z, q, et);
                }
              }
              function _8y(m) {
                var v, C, R, B, q, Z;
                if (B = new nk(m.e, 0), R = new nk(m.a, 0), m.d) for (C = 0; C < m.b; C++) Eu(B.b < B.d.gc()), B.d.Xb(B.c = B.b++);else for (C = 0; C < m.b - 1; C++) Eu(B.b < B.d.gc()), B.d.Xb(B.c = B.b++), W5(B);
                for (v = Ii((Eu(B.b < B.d.gc()), Bi(B.d.Xb(B.c = B.b++)))); m.f - v > Dhr;) {
                  for (q = v, Z = 0; c.Math.abs(v - q) < Dhr;) ++Z, v = Ii((Eu(B.b < B.d.gc()), Bi(B.d.Xb(B.c = B.b++)))), Eu(R.b < R.d.gc()), R.d.Xb(R.c = R.b++);
                  Z < m.b && (Eu(B.b > 0), B.a.Xb(B.c = --B.b), RBy(m, m.b - Z, q, R, B), Eu(B.b < B.d.gc()), B.d.Xb(B.c = B.b++)), Eu(R.b > 0), R.a.Xb(R.c = --R.b);
                }
                if (!m.d) for (C = 0; C < m.b - 1; C++) Eu(B.b < B.d.gc()), B.d.Xb(B.c = B.b++), W5(B);
                m.d = !0, m.c = !0;
              }
              function rg() {
                rg = G, Oxo = (dlo(), tR).b, Gsd = V(ci(Fr(tR.b), 0), 38), lke = V(ci(Fr(tR.b), 1), 38), Wsd = V(ci(Fr(tR.b), 2), 38), Bje = tR.bb, V(ci(Fr(tR.bb), 0), 38), V(ci(Fr(tR.bb), 1), 38), Uje = tR.fb, QFt = V(ci(Fr(tR.fb), 0), 38), V(ci(Fr(tR.fb), 1), 38), V(ci(Fr(tR.fb), 2), 19), zxe = tR.qb, nod = V(ci(Fr(tR.qb), 0), 38), V(ci(Fr(tR.qb), 1), 19), V(ci(Fr(tR.qb), 2), 19), Nhn = V(ci(Fr(tR.qb), 3), 38), Lhn = V(ci(Fr(tR.qb), 4), 38), JFt = V(ci(Fr(tR.qb), 6), 38), ZFt = V(ci(Fr(tR.qb), 5), 19), qsd = tR.j, zsd = tR.k, Vsd = tR.q, Ksd = tR.w, Ysd = tR.B, Xsd = tR.A, Qsd = tR.C, Zsd = tR.D, Jsd = tR._, eod = tR.cb, tod = tR.hb;
              }
              function b8y(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be, et, _t;
                m.c = 0, m.b = 0, R = 2 * v.c.a.c.length + 1;
                e: for (Be = C.Jc(); Be.Ob();) {
                  if (ke = V(Be.Pb(), 12), ne = ke.j == (Os(), hc) || ke.j == Ku, _t = 0, ne) {
                    if (et = V(At(ke, (jr(), w6)), 9), !et) continue;
                    _t += H4y(m, R, ke, et);
                  } else {
                    for (ve = new Zt(ke.g); ve.a < ve.c.c.length;) if (he = V(Qt(ve), 17), B = he.d, B.i.c == v.c) {
                      Es(m.a, ke);
                      continue e;
                    } else _t += m.g[B.p];
                    for (Z = new Zt(ke.e); Z.a < Z.c.c.length;) if (q = V(Qt(Z), 17), B = q.c, B.i.c == v.c) {
                      Es(m.a, ke);
                      continue e;
                    } else _t -= m.g[B.p];
                  }
                  ke.e.c.length + ke.g.c.length > 0 ? (m.f[ke.p] = _t / (ke.e.c.length + ke.g.c.length), m.c = c.Math.min(m.c, m.f[ke.p]), m.b = c.Math.max(m.b, m.f[ke.p])) : ne && (m.f[ke.p] = _t);
                }
              }
              function y8y(m) {
                m.b = null, m.bb = null, m.fb = null, m.qb = null, m.a = null, m.c = null, m.d = null, m.e = null, m.f = null, m.n = null, m.M = null, m.L = null, m.Q = null, m.R = null, m.K = null, m.db = null, m.eb = null, m.g = null, m.i = null, m.j = null, m.k = null, m.gb = null, m.o = null, m.p = null, m.q = null, m.r = null, m.$ = null, m.ib = null, m.S = null, m.T = null, m.t = null, m.s = null, m.u = null, m.v = null, m.w = null, m.B = null, m.A = null, m.C = null, m.D = null, m.F = null, m.G = null, m.H = null, m.I = null, m.J = null, m.P = null, m.Z = null, m.U = null, m.V = null, m.W = null, m.X = null, m.Y = null, m._ = null, m.ab = null, m.cb = null, m.hb = null, m.nb = null, m.lb = null, m.mb = null, m.ob = null, m.pb = null, m.jb = null, m.kb = null, m.N = !1, m.O = !1;
              }
              function S8y(m, v, C) {
                var R, B, q, Z;
                for (C.Tg("Graph transformation (" + m.a + ")", 1), Z = SSe(v.a), q = new Zt(v.b); q.a < q.c.c.length;) B = V(Qt(q), 25), zy(Z, B.a);
                if (R = V(At(v, (Ps(), dwo)), 419), R == (jcn(), vQn)) switch (V(At(v, $9), 86).g) {
                  case 2:
                    r6t(v, Z);
                    break;
                  case 3:
                    A6t(v, Z);
                    break;
                  case 4:
                    m.a == (kgt(), Idn) ? (A6t(v, Z), jar(v, Z)) : (jar(v, Z), A6t(v, Z));
                } else if (m.a == (kgt(), Idn)) switch (V(At(v, $9), 86).g) {
                  case 2:
                    r6t(v, Z), jar(v, Z);
                    break;
                  case 3:
                    A6t(v, Z), r6t(v, Z);
                    break;
                  case 4:
                    r6t(v, Z), A6t(v, Z);
                } else switch (V(At(v, $9), 86).g) {
                  case 2:
                    r6t(v, Z), jar(v, Z);
                    break;
                  case 3:
                    r6t(v, Z), A6t(v, Z);
                    break;
                  case 4:
                    A6t(v, Z), r6t(v, Z);
                }
                C.Ug();
              }
              function k8y(m) {
                var v, C, R, B, q, Z, ne, he;
                for (q = new Zt(m.a.b); q.a < q.c.c.length;) B = V(Qt(q), 82), B.b.c = B.g.c, B.b.d = B.g.d;
                for (he = new ls(I_, I_), v = new ls(Y1, Y1), R = new Zt(m.a.b); R.a < R.c.c.length;) C = V(Qt(R), 82), he.a = c.Math.min(he.a, C.g.c), he.b = c.Math.min(he.b, C.g.d), v.a = c.Math.max(v.a, C.g.c + C.g.b), v.b = c.Math.max(v.b, C.g.d + C.g.a);
                for (ne = zzn(m.c).a.nc(); ne.Ob();) Z = V(ne.Pb(), 49), C = V(Z.b, 82), he.a = c.Math.min(he.a, C.g.c), he.b = c.Math.min(he.b, C.g.d), v.a = c.Math.max(v.a, C.g.c + C.g.b), v.b = c.Math.max(v.b, C.g.d + C.g.a);
                m.d = mzn(new ls(he.a, he.b)), m.e = K1(new ls(v.a, v.b), he), m.a.a.c.length = 0, m.a.b.c.length = 0;
              }
              function w8y(m) {
                c6t();
                var v, C, R, B, q, Z, ne;
                for (ne = new UEu(), C = new Zt(m); C.a < C.c.c.length;) v = V(Qt(C), 146), (!ne.b || v.c >= ne.b.c) && (ne.b = v), (!ne.c || v.c <= ne.c.c) && (ne.d = ne.c, ne.c = v), (!ne.e || v.d >= ne.e.d) && (ne.e = v), (!ne.f || v.d <= ne.f.d) && (ne.f = v);
                return R = new AKn((Igt(), Pxe)), wcn(m, NXu, new sA(hn(dn(Tdn, 1), Fl, 377, 0, [R]))), Z = new AKn($Le), wcn(m, DXu, new sA(hn(dn(Tdn, 1), Fl, 377, 0, [Z]))), B = new AKn(jLe), wcn(m, MXu, new sA(hn(dn(Tdn, 1), Fl, 377, 0, [B]))), q = new AKn(uje), wcn(m, PXu, new sA(hn(dn(Tdn, 1), Fl, 377, 0, [q]))), pur(R.c, Pxe), pur(B.c, jLe), pur(q.c, uje), pur(Z.c, $Le), ne.a.c.length = 0, zy(ne.a, R.c), zy(ne.a, c4(B.c)), zy(ne.a, q.c), zy(ne.a, c4(Z.c)), ne;
              }
              function C8y(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke, Be, et, _t, wt;
                for (v.Tg(Wqu, 1), _t = Ii(Bi(Yr(m, (rte(), oOe)))), Z = Ii(Bi(Yr(m, (KK(), xFt)))), ne = V(Yr(m, IFt), 104), ypo((!m.a && (m.a = new Br(Xh, m, 10, 11)), m.a)), ke = THu((!m.a && (m.a = new Br(Xh, m, 10, 11)), m.a), _t, Z), !m.a && (m.a = new Br(Xh, m, 10, 11)), ve = new Zt(ke); ve.a < ve.c.c.length;) for (he = V(Qt(ve), 186), B = new Zt(he.a); B.a < B.c.c.length;) R = V(Qt(B), 173), et = new Udo(R.s, R.t, Ii(Bi(Yr(m, xFt)))), Ipo(et, R), Es(he.d, et);
                Be = h7u(ke, Z), wt = c.Math.max(Be.a, Ii(Bi(Yr(m, EFt))) - (ne.b + ne.c)), q = c.Math.max(Be.b, Ii(Bi(Yr(m, mZn))) - (ne.d + ne.a)), C = q - Be.b, ig(m, TFt, C), ig(m, _et, wt), ig(m, u_t, q + C), ig(m, fZn, ke), v.Ug();
              }
              function T8y(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be, et, _t, wt, Dt;
                for (ve = new Kee(), ke = new Kee(), wt = new Kee(), Dt = new Kee(), he = Ii(Bi(At(v, (Ps(), tke)))), q = Ii(Bi(At(v, YH))), ne = new Zt(C); ne.a < ne.c.c.length;) if (Z = V(Qt(ne), 9), Be = V(At(Z, (jr(), pA)), 64), Be == (Os(), hc)) for (ke.a.yc(Z, ke), B = new uc(gc(db(Z).a.Jc(), new T())); Du(B);) R = V(Hc(B), 17), Wb(ve, R.c.i);else if (Be == Ku) for (Dt.a.yc(Z, Dt), B = new uc(gc(db(Z).a.Jc(), new T())); Du(B);) R = V(Hc(B), 17), Wb(wt, R.c.i);
                ve.a.gc() != 0 && (et = new aar(2, q), _t = zvo(et, v, ve, ke, -he - v.c.b), _t > 0 && (m.a = he + (_t - 1) * q, v.c.b += m.a, v.f.b += m.a)), wt.a.gc() != 0 && (et = new aar(1, q), _t = zvo(et, v, wt, Dt, v.f.b + he - v.c.b), _t > 0 && (v.f.b += he + (_t - 1) * q));
              }
              function MHu(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be, et, _t, wt, Dt, Kt, cn, ti, oi, ki;
                for (ke = Ii(Bi(At(m, (Ps(), eke)))), R = Ii(Bi(At(m, $wo))), et = new Mrr(), Tr(et, eke, ke + R), ve = v, cn = ve.d, Dt = ve.c.i, ti = ve.d.i, Kt = uco(Dt.c), oi = uco(ti.c), B = new xs(), Be = Kt; Be <= oi; Be++) ne = new qK(m), qre(ne, (rc(), Gb)), Tr(ne, (jr(), Mf), ve), Tr(ne, W_, (LS(), oP)), Tr(ne, GQn, et), _t = V(Vs(m.b, Be), 25), Be == Kt ? gge(ne, _t.a.c.length - C, _t) : I1(ne, _t), ki = Ii(Bi(At(ve, lde))), ki < 0 && (ki = 0, Tr(ve, lde, ki)), ne.o.b = ki, wt = c.Math.floor(ki / 2), Z = new tP(), u1(Z, (Os(), pc)), Sx(Z, ne), Z.n.b = wt, he = new tP(), u1(he, Rc), Sx(he, ne), he.n.b = wt, tk(ve, Z), q = new QIe(), ZA(q, ve), Tr(q, pE, null), U0(q, he), tk(q, cn), M3y(ne, ve, q), lc(B.c, q), ve = q;
                return B;
              }
              function E8y(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke, Be, et, _t, wt, Dt, Kt, cn, ti, oi;
                if (Dt = v.b.c.length, !(Dt < 3)) {
                  for (_t = lr(Th, Zp, 30, Dt, 15, 1), Be = 0, ke = new Zt(v.b); ke.a < ke.c.c.length;) ve = V(Qt(ke), 25), _t[Be++] = ve.a.c.length;
                  for (et = new nk(v.b, 2), R = 1; R < Dt - 1; R++) for (C = (Eu(et.b < et.d.gc()), V(et.d.Xb(et.c = et.b++), 25)), wt = new Zt(C.a), q = 0, ne = 0, he = 0; he < _t[R + 1]; he++) if (oi = V(Qt(wt), 9), he == _t[R + 1] - 1 || tgo(m, oi, R + 1, R)) {
                    for (Z = _t[R] - 1, tgo(m, oi, R + 1, R) && (Z = m.c.e[V(V(V(Vs(m.c.b, oi.p), 16).Xb(0), 49).a, 9).p]); ne <= he;) {
                      if (ti = V(Vs(C.a, ne), 9), !tgo(m, ti, R + 1, R)) for (cn = V(Vs(m.c.b, ti.p), 16).Jc(); cn.Ob();) Kt = V(cn.Pb(), 49), B = m.c.e[V(Kt.a, 9).p], (B < q || B > Z) && Wb(m.b, V(Kt.b, 17));
                      ++ne;
                    }
                    q = Z;
                  }
                }
              }
              function Hur(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke, Be, et, _t, wt, Dt, Kt, cn, ti, oi;
                for (he = V(ede(m, (Os(), pc)).Jc().Pb(), 12).e, _t = V(ede(m, Rc).Jc().Pb(), 12).g, ne = he.c.length, oi = jK(V(Vs(m.j, 0), 12)); ne-- > 0;) {
                  for (Dt = (nl(0, he.c.length), V(he.c[0], 17)), B = (nl(0, _t.c.length), V(_t.c[0], 17)), ti = B.d.e, q = kx(ti, B, 0), FEy(Dt, B.d, q), U0(B, null), tk(B, null), wt = Dt.a, v && kp(wt, new hw(oi)), R = Yd(B.a, 0); R.b != R.d.c;) C = V(Vd(R), 8), kp(wt, new hw(C));
                  for (cn = Dt.b, et = new Zt(B.b); et.a < et.c.c.length;) Be = V(Qt(et), 70), lc(cn.c, Be);
                  if (Kt = V(At(Dt, (Ps(), pE)), 78), Z = V(At(B, pE), 78), Z) for (Kt || (Kt = new H5(), Tr(Dt, pE, Kt)), ke = Yd(Z, 0); ke.b != ke.d.c;) ve = V(Vd(ke), 8), kp(Kt, new hw(ve));
                }
              }
              function I8y(m, v) {
                var C, R, B, q, Z, ne, he, ve;
                for (v.Tg("Sort By Input Model " + At(m, (Ps(), mte)), 1), q = 0, B = new Zt(m.b); B.a < B.c.c.length;) {
                  for (R = V(Qt(B), 25), R.p = q, ve = q == 0 ? 0 : q - 1, he = V(Vs(m.b, ve), 25), C = new Apo(m, he, V(At(m, mte), 269), V(At(m, ffr), 352), (V(At(m, nFt), 329), !0)), JUu(R.a, C), ne = new Zt(R.a); ne.a < ne.c.c.length;) Z = V(Qt(ne), 9), ir(At(Z, W_)) !== ir((LS(), ske)) && ir(At(Z, W_)) !== ir(oP) && (ol(), E1(Z.j, new T9u(m, he, V(At(m, mte), 269), p7u(Z), uo(oo(At(m, gfr))))), v.ah("Node " + Z + " ports: " + Z.j));
                  C = new Apo(m, he, V(At(m, mte), 269), V(At(m, ffr), 352), (V(At(m, nFt), 329), !1)), JUu(R.a, C), v.ah("Layer " + q + ": " + R), ++q;
                }
                v.Ug();
              }
              function Wvo(m, v) {
                var C;
                if (v == null || Fa(v, DN) || v.length == 0 && m.k != (LSe(), yet)) return null;
                switch (m.k.g) {
                  case 1:
                    return CKn(v, Avt) ? (Zl(), Uvt) : CKn(v, Qhr) ? (Zl(), Rge) : null;
                  case 2:
                    try {
                      return zr(O9(v, rk, _m));
                    } catch (R) {
                      if (R = xb(R), ai(R, 131)) return null;
                      throw an(R);
                    }
                  case 4:
                    try {
                      return yLe(v);
                    } catch (R) {
                      if (R = xb(R), ai(R, 131)) return null;
                      throw an(R);
                    }
                  case 3:
                    return v;
                  case 5:
                    return F4u(m), cUu(m, v);
                  case 6:
                    return F4u(m), P5y(m, m.a, v);
                  case 7:
                    try {
                      return C = B6y(m), C.ag(v), C;
                    } catch (R) {
                      if (R = xb(R), ai(R, 32)) return null;
                      throw an(R);
                    }
                  default:
                    throw an(new aE("Invalid type set for this layout option."));
                }
              }
              function Gvo(m) {
                var v;
                switch (m.d) {
                  case 1:
                    {
                      if (m.Qj()) return m.o != -2;
                      break;
                    }
                  case 2:
                    {
                      if (m.Qj()) return m.o == -2;
                      break;
                    }
                  case 3:
                  case 5:
                  case 4:
                  case 6:
                  case 7:
                    return m.o > -2;
                  default:
                    return !1;
                }
                switch (v = m.Pj(), m.p) {
                  case 0:
                    return v != null && uo(oo(v)) != MOt(m.k, 0);
                  case 1:
                    return v != null && V(v, 221).a != Rh(m.k) << 24 >> 24;
                  case 2:
                    return v != null && V(v, 180).a != (Rh(m.k) & _y);
                  case 6:
                    return v != null && MOt(V(v, 190).a, m.k);
                  case 5:
                    return v != null && V(v, 15).a != Rh(m.k);
                  case 7:
                    return v != null && V(v, 191).a != Rh(m.k) << 16 >> 16;
                  case 3:
                    return v != null && Ii(Bi(v)) != m.j;
                  case 4:
                    return v != null && V(v, 164).a != m.j;
                  default:
                    return v == null ? m.n != null : !ff(v, m.n);
                }
              }
              function Lun(m, v, C) {
                var R, B, q, Z;
                return m.ml() && m.ll() && (Z = ear(m, V(C, 57)), ir(Z) !== ir(C)) ? (m.vj(v), m.Bj(v, y6u(m, v, Z)), m.$k() && (q = (B = V(C, 52), m.kl() ? m.il() ? B.Qh(m.b, CC(V(Tl(xN(m.b), m.Jj()), 19)).n, V(Tl(xN(m.b), m.Jj()).Fk(), 29).ik(), null) : B.Qh(m.b, Wv(B.Ah(), CC(V(Tl(xN(m.b), m.Jj()), 19))), null, null) : B.Qh(m.b, -1 - m.Jj(), null, null)), !V(Z, 52).Mh() && (q = (R = V(Z, 52), m.kl() ? m.il() ? R.Oh(m.b, CC(V(Tl(xN(m.b), m.Jj()), 19)).n, V(Tl(xN(m.b), m.Jj()).Fk(), 29).ik(), q) : R.Oh(m.b, Wv(R.Ah(), CC(V(Tl(xN(m.b), m.Jj()), 19))), null, q) : R.Oh(m.b, -1 - m.Jj(), null, q))), q && q.mj()), n4(m.b) && m.Hj(m.Gj(9, C, Z, v, !1)), Z) : C;
              }
              function DHu(m) {
                var v, C, R, B, q, Z, ne, he, ve, ke;
                for (R = new xs(), Z = new Zt(m.e.a); Z.a < Z.c.c.length;) {
                  for (B = V(Qt(Z), 124), ke = 0, B.k.c.length = 0, C = new Zt(BUe(B)); C.a < C.c.c.length;) v = V(Qt(C), 217), v.f && (Es(B.k, v), ++ke);
                  ke == 1 && lc(R.c, B);
                }
                for (q = new Zt(R); q.a < q.c.c.length;) for (B = V(Qt(q), 124); B.k.c.length == 1;) {
                  for (ve = V(Qt(new Zt(B.k)), 217), m.b[ve.c] = ve.g, ne = ve.d, he = ve.e, C = new Zt(BUe(B)); C.a < C.c.c.length;) v = V(Qt(C), 217), ff(v, ve) || (v.f ? ne == v.d || he == v.e ? m.b[ve.c] -= m.b[v.c] - v.g : m.b[ve.c] += m.b[v.c] - v.g : B == ne ? v.d == B ? m.b[ve.c] += v.g : m.b[ve.c] -= v.g : v.d == B ? m.b[ve.c] -= v.g : m.b[ve.c] += v.g);
                  AN(ne.k, ve), AN(he.k, ve), ne == B ? B = ve.e : B = ve.d;
                }
              }
              function NHu(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke, Be, et, _t;
                if (C = V(xT(m.b, v), 127), he = V(V(Of(m.r, v), 22), 83), he.dc()) {
                  C.n.b = 0, C.n.c = 0;
                  return;
                }
                for (ve = m.u.Gc((S6(), wse)), Z = 0, ne = he.Jc(), ke = null, Be = 0, et = 0; ne.Ob();) R = V(ne.Pb(), 115), B = Ii(Bi(R.b.mf((dzn(), jXn)))), q = R.b.Kf().a, m.A.Gc((u4(), oke)) && u$u(m, v), ke ? (_t = et + ke.d.c + m.w + R.d.b, Z = c.Math.max(Z, (OK(), UH(XK), c.Math.abs(Be - B) <= XK || Be == B || isNaN(Be) && isNaN(B) ? 0 : _t / (B - Be)))) : m.C && m.C.b > 0 && (Z = c.Math.max(Z, EFu(m.C.b + R.d.b, B))), ke = R, Be = B, et = q;
                m.C && m.C.c > 0 && (_t = et + m.C.c, ve && (_t += ke.d.c), Z = c.Math.max(Z, (OK(), UH(XK), c.Math.abs(Be - 1) <= XK || Be == 1 || isNaN(Be) && isNaN(1) ? 0 : _t / (1 - Be)))), C.n.b = 0, C.a.a = Z;
              }
              function LHu(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke, Be, et, _t;
                if (C = V(xT(m.b, v), 127), he = V(V(Of(m.r, v), 22), 83), he.dc()) {
                  C.n.d = 0, C.n.a = 0;
                  return;
                }
                for (ve = m.u.Gc((S6(), wse)), Z = 0, m.A.Gc((u4(), oke)) && d$u(m, v), ne = he.Jc(), ke = null, et = 0, Be = 0; ne.Ob();) R = V(ne.Pb(), 115), q = Ii(Bi(R.b.mf((dzn(), jXn)))), B = R.b.Kf().b, ke ? (_t = Be + ke.d.a + m.w + R.d.d, Z = c.Math.max(Z, (OK(), UH(XK), c.Math.abs(et - q) <= XK || et == q || isNaN(et) && isNaN(q) ? 0 : _t / (q - et)))) : m.C && m.C.d > 0 && (Z = c.Math.max(Z, EFu(m.C.d + R.d.d, q))), ke = R, et = q, Be = B;
                m.C && m.C.a > 0 && (_t = Be + m.C.a, ve && (_t += ke.d.a), Z = c.Math.max(Z, (OK(), UH(XK), c.Math.abs(et - 1) <= XK || et == 1 || isNaN(et) && isNaN(1) ? 0 : _t / (1 - et)))), C.n.d = 0, C.a.b = Z;
              }
              function OHu(m, v, C) {
                var R, B, q, Z, ne, he;
                for (this.g = m, ne = v.d.length, he = C.d.length, this.d = lr(pte, ide, 9, ne + he, 0, 1), Z = 0; Z < ne; Z++) this.d[Z] = v.d[Z];
                for (q = 0; q < he; q++) this.d[ne + q] = C.d[q];
                if (v.e) {
                  if (this.e = lcn(v.e), this.e.Kc(C), C.e) for (B = C.e.Jc(); B.Ob();) R = V(B.Pb(), 239), R != v && (this.e.Gc(R) ? --R.c : this.e.Ec(R));
                } else C.e && (this.e = lcn(C.e), this.e.Kc(v));
                this.f = v.f + C.f, this.a = v.a + C.a, this.a > 0 ? glr(this, this.f / this.a) : FK(v.g, v.d[0]).a != null && FK(C.g, C.d[0]).a != null ? glr(this, (Ii(FK(v.g, v.d[0]).a) + Ii(FK(C.g, C.d[0]).a)) / 2) : FK(v.g, v.d[0]).a != null ? glr(this, FK(v.g, v.d[0]).a) : FK(C.g, C.d[0]).a != null && glr(this, FK(C.g, C.d[0]).a);
              }
              function x8y(m, v, C, R, B, q, Z, ne) {
                var he, ve, ke, Be, et, _t, wt, Dt, Kt, cn;
                if (wt = !1, ve = Vgo(C.q, v.f + v.b - C.q.f), _t = R.f > v.b && ne, cn = B - (C.q.e + ve - Z), Be = (he = Z6t(R, cn, !1), he.a), _t && Be > R.f) return !1;
                if (_t) {
                  for (et = 0, Kt = new Zt(v.d); Kt.a < Kt.c.c.length;) Dt = V(Qt(Kt), 319), et += Vgo(Dt, R.f) + Z;
                  cn = B - et;
                }
                return cn < R.g || (ke = q == m.c.length - 1 && cn >= (nl(q, m.c.length), V(m.c[q], 186)).e, !_t && Be > v.b && !ke) ? !1 : ((ke || _t || Be <= v.b) && (ke && Be > v.b ? (C.d = Be, Rcn(C, v8u(C, Be))) : (M7u(C.q, ve), C.c = !0), Rcn(R, B - (C.s + C.r)), cun(R, C.q.e + C.q.d, v.f), WVn(v, R), m.c.length > q && (pun((nl(q, m.c.length), V(m.c[q], 186)), R), (nl(q, m.c.length), V(m.c[q], 186)).a.c.length == 0 && Gue(m, q)), wt = !0), wt);
              }
              function A8y(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke, Be;
                for (m.a = new e3u(t2y(FFt)), R = new Zt(v.a); R.a < R.c.c.length;) {
                  for (C = V(Qt(R), 839), ne = new fcr(hn(dn(dmr, 1), Fl, 82, 0, [])), Es(m.a.a, ne), ve = new Zt(C.d); ve.a < ve.c.c.length;) he = V(Qt(ve), 119), ke = new Oco(m, he), Vvo(ke, V(At(C.c, (jr(), _se)), 22)), KP(m.g, C) || (Wp(m.g, C, new ls(he.c, he.d)), Wp(m.f, C, ke)), Es(m.a.b, ke), Uar(ne, ke);
                  for (Z = new Zt(C.b); Z.a < Z.c.c.length;) q = V(Qt(Z), 591), ke = new Oco(m, q.Bf()), Wp(m.b, q, new zw(ne, ke)), Vvo(ke, V(At(C.c, (jr(), _se)), 22)), q.zf() && (Be = new Kmo(m, q.zf(), 1), Vvo(Be, V(At(C.c, _se), 22)), B = new fcr(hn(dn(dmr, 1), Fl, 82, 0, [])), Uar(B, Be), Ba(m.c, q.yf(), new zw(ne, Be)));
                }
                return m.a;
              }
              function R8y(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be, et, _t;
                for (C.Tg("Breadth-first cycle removal", 1), m.c = v, Be = v.a, m.a = new bg(), m.e = new Hb(), m.d = new Hb(), m.f = lr(jN, Yq, 30, Be.c.length, 16, 1), m.b = new xs(), ne = 0, ke = new Zt(Be); ke.a < ke.c.c.length;) ve = V(Qt(ke), 9), ve.p = ne, rLe(db(ve)) && Wb(m.e, ve), rLe(Wg(ve)) && Wb(m.d, ve), ++ne;
                for (_t = m.e.a.ec().Jc(); _t.Ob();) et = V(_t.Pb(), 9), kp(m.a, et), vdo(m);
                for (vdo(m), R = !0; R;) {
                  for (R = !1, Z = 0; Z < Be.c.length; Z++) if (!m.f[Z]) {
                    he = (nl(Z, Be.c.length), V(Be.c[Z], 9)), kp(m.a, he), R = !0;
                    break;
                  }
                  vdo(m);
                }
                for (q = new Zt(m.b); q.a < q.c.c.length;) B = V(Qt(q), 17), tde(B, !0), Tr(v, (jr(), aet), (Zl(), !0));
                m.e = null, m.f = null, m.a = null, m.b = null, C.Ug();
              }
              function P8y(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be, et, _t, wt, Dt, Kt;
                if (Z = C.Jk(), ai(Z, 103) && (V(Z, 19).Bb & Vw) != 0 && (et = V(C.kd(), 52), Dt = pge(m.e, et), Dt != et)) {
                  if (ke = tte(Z, Dt), BOt(m, v, zcr(m, v, ke)), Be = null, n4(m.e) && (R = XUe((zL(), Vk), m.e.Ah(), Z), R != Tl(m.e.Ah(), m.c))) {
                    for (Kt = C3(m.e.Ah(), Z), ne = 0, q = V(m.g, 122), he = 0; he < v; ++he) B = q[he], Kt.$l(B.Jk()) && ++ne;
                    Be = new Gar(m.e, 9, R, et, Dt, ne, !1), Be.lj(new sse(m.e, 9, m.c, C, ke, v, !1));
                  }
                  return wt = V(Z, 19), _t = CC(wt), _t ? (Be = et.Qh(m.e, Wv(et.Ah(), _t), null, Be), Be = V(Dt, 52).Oh(m.e, Wv(Dt.Ah(), _t), null, Be)) : (wt.Bb & eR) != 0 && (ve = -1 - Wv(m.e.Ah(), wt), Be = et.Qh(m.e, ve, null, null), !V(Dt, 52).Mh() && (Be = V(Dt, 52).Oh(m.e, ve, null, Be))), Be && Be.mj(), ke;
                }
                return C;
              }
              function FHu(m) {
                var v;
                this.a = m, v = (rc(), hn(dn(vmr, 1), Xr, 249, 0, [H_, Gb, ry, tM, XR, tY, Edn, H5t])).length, this.b = KNe(Ygr, [ms, lyo], [590, 147], 0, [v, v], 2), this.c = KNe(Ygr, [ms, lyo], [590, 147], 0, [v, v], 2), Ear(this, H_, (Ps(), tke), iOe), g6t(this, H_, Gb, eke, Oge), gcn(this, H_, tM, eke), gcn(this, H_, ry, eke), g6t(this, H_, XR, tke, iOe), Ear(this, Gb, YH, tOe), gcn(this, Gb, tM, YH), gcn(this, Gb, ry, YH), g6t(this, Gb, XR, eke, Oge), d2u(this, tM, YH), gcn(this, tM, ry, YH), gcn(this, tM, XR, xfr), d2u(this, ry, lFt), g6t(this, ry, XR, s_t, r_t), Ear(this, XR, YH, YH), Ear(this, tY, YH, tOe), g6t(this, tY, H_, eke, Oge), g6t(this, tY, XR, eke, Oge), g6t(this, tY, Gb, eke, Oge);
              }
              function M8y(m, v, C, R, B, q) {
                var Z;
                if (!(v == null || !acr(v, fxo, gxo))) throw an(new cc("invalid scheme: " + v));
                if (!m && !(C != null && DQ(C, PN(35)) == -1 && C.length > 0 && (vc(0, C.length), C.charCodeAt(0) != 47))) throw an(new cc("invalid opaquePart: " + C));
                if (m && !(v != null && hOt(zZn, v.toLowerCase())) && !(C == null || !acr(C, KFt, YFt))) throw an(new cc(wVu + C));
                if (m && v != null && hOt(zZn, v.toLowerCase()) && !xNy(C)) throw an(new cc(wVu + C));
                if (!NPy(R)) throw an(new cc("invalid device: " + R));
                if (!M2y(B)) throw Z = B == null ? "invalid segments: null" : "invalid segment: " + E2y(B), an(new cc(Z));
                if (!(q == null || DQ(q, PN(35)) == -1)) throw an(new cc("invalid query: " + q));
              }
              function BHu(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be, et, _t, wt, Dt, Kt, cn;
                if (et = new hw(m.o), cn = v.a / et.a, ne = v.b / et.b, Dt = v.a - et.a, q = v.b - et.b, C) for (B = ir(At(m, (Ps(), W_))) === ir((LS(), oP)), wt = new Zt(m.j); wt.a < wt.c.c.length;) switch (_t = V(Qt(wt), 12), _t.j.g) {
                  case 1:
                    B || (_t.n.a *= cn);
                    break;
                  case 2:
                    _t.n.a += Dt, B || (_t.n.b *= ne);
                    break;
                  case 3:
                    B || (_t.n.a *= cn), _t.n.b += q;
                    break;
                  case 4:
                    B || (_t.n.b *= ne);
                }
                for (ve = new Zt(m.b); ve.a < ve.c.c.length;) he = V(Qt(ve), 70), ke = he.n.a + he.o.a / 2, Be = he.n.b + he.o.b / 2, Kt = ke / et.a, Z = Be / et.b, Kt + Z >= 1 && (Kt - Z > 0 && Be >= 0 ? (he.n.a += Dt, he.n.b += q * Z) : Kt - Z < 0 && ke >= 0 && (he.n.a += Dt * Kt, he.n.b += q));
                m.o.a = v.a, m.o.b = v.b, Tr(m, (Ps(), ZSe), (u4(), R = V(jq(GFt), 10), new K7(R, V(NH(R, R.length), 10), 0)));
              }
              function D8y(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be, et, _t, wt, Dt, Kt, cn;
                if (C.Tg("Network simplex layering", 1), m.b = v, cn = V(At(v, (Ps(), cFt)), 15).a * 4, Kt = m.b.a, Kt.c.length < 1) {
                  C.Ug();
                  return;
                }
                for (q = E9y(m, Kt), Dt = null, B = Yd(q, 0); B.b != B.d.c;) {
                  for (R = V(Vd(B), 16), ne = cn * B0(c.Math.sqrt(R.gc())), Z = j9y(R), Tur(rlo(j_y(slo(Nor(Z), ne), Dt), !0), C.dh(1)), et = m.b.b, wt = new Zt(Z.a); wt.a < wt.c.c.length;) {
                    for (_t = V(Qt(wt), 124); et.c.length <= _t.e;) pSe(et, et.c.length, new Q2(m.b));
                    ke = V(_t.f, 9), I1(ke, V(Vs(et, _t.e), 25));
                  }
                  if (q.b > 1) for (Dt = lr(Th, Zp, 30, m.b.b.c.length, 15, 1), Be = 0, ve = new Zt(m.b.b); ve.a < ve.c.c.length;) he = V(Qt(ve), 25), Dt[Be++] = he.a.c.length;
                }
                Kt.c.length = 0, m.a = null, m.b = null, m.c = null, C.Ug();
              }
              function N8y(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke, Be;
                for (ke = new xs(), Be = new SUe(), q = null, B = 0, R = 0; R < v.length; ++R) switch (C = v[R], g2y(q, C) && (B = Amo(m, Be, ke, eZn, B)), Sf(C, (jr(), Lxe)) && (q = V(At(C, Lxe), 9)), C.k.g) {
                  case 0:
                    for (he = hco(iJe(Cx(C, (Os(), hc)), new e4())); Slr(he);) Z = V(Who(he), 12), m.d[Z.p] = B++, lc(ke.c, Z);
                    for (B = Amo(m, Be, ke, eZn, B), ve = hco(iJe(Cx(C, Ku), new e4())); Slr(ve);) Z = V(Who(ve), 12), m.d[Z.p] = B++, lc(ke.c, Z);
                    break;
                  case 3:
                    Cx(C, CCo).dc() || (Z = V(Cx(C, CCo).Xb(0), 12), m.d[Z.p] = B++, lc(ke.c, Z)), Cx(C, eZn).dc() || sge(Be, C);
                    break;
                  case 1:
                    for (ne = Cx(C, (Os(), pc)).Jc(); ne.Ob();) Z = V(ne.Pb(), 12), m.d[Z.p] = B++, lc(ke.c, Z);
                    Cx(C, Rc).Ic(new jAu(Be, C));
                }
                return Amo(m, Be, ke, eZn, B), ke;
              }