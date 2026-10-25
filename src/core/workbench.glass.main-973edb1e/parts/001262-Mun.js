function Mun(m) {
                var v, C, R;
                switch (m) {
                  case 91:
                  case 93:
                  case 45:
                  case 94:
                  case 44:
                  case 92:
                    R = "\\" + String.fromCharCode(m & _y);
                    break;
                  case 12:
                    R = "\\f";
                    break;
                  case 10:
                    R = "\\n";
                    break;
                  case 13:
                    R = "\\r";
                    break;
                  case 9:
                    R = "\\t";
                    break;
                  case 27:
                    R = "\\e";
                    break;
                  default:
                    m < 32 ? (C = (v = m >>> 0, "0" + v.toString(16)), R = "\\x" + aj(C, C.length - 2, C.length)) : m >= Vw ? (C = (v = m >>> 0, "0" + v.toString(16)), R = "\\v" + aj(C, C.length - 6, C.length)) : R = "" + String.fromCharCode(m & _y);
                }
                return R;
              }
              function uHu(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke;
                for (q = new Zt(m.b); q.a < q.c.c.length;) for (B = V(Qt(q), 25), ne = new Zt(B.a); ne.a < ne.c.c.length;) for (Z = V(Qt(ne), 9), Z.k == (rc(), XR) && (he = (ve = V(Hc(new uc(gc(db(Z).a.Jc(), new T()))), 17), ke = V(Hc(new uc(gc(Wg(Z).a.Jc(), new T()))), 17), !uo(oo(At(ve, (jr(), ade)))) || !uo(oo(At(ke, ade))) ? v : l4u(v)), BJe(Z, he)), R = new uc(gc(Wg(Z).a.Jc(), new T())); Du(R);) C = V(Hc(R), 17), he = uo(oo(At(C, (jr(), ade)))) ? l4u(v) : v, e4u(C, he);
              }
              function Nvo(m) {
                var v, C, R, B, q, Z;
                for (this.e = new xs(), this.a = new xs(), C = m.b - 1; C < 3; C++) Xft(m, 0, V(eP(m, 0), 8));
                if (m.b < 4) throw an(new cc("At (least dimension + 1) control points are necessary!"));
                for (this.b = 3, this.d = !0, this.c = !1, S5y(this, m.b + this.b - 1), Z = new xs(), q = new Zt(this.e), v = 0; v < this.b - 1; v++) Es(Z, Bi(Qt(q)));
                for (B = Yd(m, 0); B.b != B.d.c;) R = V(Vd(B), 8), Es(Z, Bi(Qt(q))), Es(this.a, new sNu(R, Z)), nl(0, Z.c.length), Z.c.splice(0, 1);
              }
              function dHu(m, v, C) {
                var R, B, q, Z;
                return m.Nj() ? (B = null, q = m.Oj(), R = m.Gj(1, Z = ulr(m, v, C), C, v, q), m.Kj() && !(m.Wi() && Z != null ? ff(Z, C) : ir(Z) === ir(C)) ? (Z != null && (B = m.Mj(Z, B)), B = m.Lj(C, B), m.Rj() && (B = m.Uj(Z, C, B)), B ? (B.lj(R), B.mj()) : m.Hj(R)) : (m.Rj() && (B = m.Uj(Z, C, B)), B ? (B.lj(R), B.mj()) : m.Hj(R)), Z) : (Z = ulr(m, v, C), m.Kj() && !(m.Wi() && Z != null ? ff(Z, C) : ir(Z) === ir(C)) && (B = null, Z != null && (B = m.Mj(Z, null)), B = m.Lj(C, B), B && B.mj()), Z);
              }
              function zBy(m, v) {
                var C, R, B, q, Z;
                if (v.Tg("Path-Like Graph Wrapping", 1), m.b.c.length == 0) {
                  v.Ug();
                  return;
                }
                if (B = new Mgo(m), Z = (B.i == null && (B.i = Cpo(B, new K2())), Ii(B.i) * B.f), C = Z / (B.i == null && (B.i = Cpo(B, new K2())), Ii(B.i)), B.b > C) {
                  v.Ug();
                  return;
                }
                switch (V(At(m, (Ps(), Pfr)), 350).g) {
                  case 2:
                    q = new Fq();
                    break;
                  case 0:
                    q = new BL();
                    break;
                  default:
                    q = new UL();
                }
                if (R = q.mg(m, B), !q.ng()) switch (V(At(m, qQn), 351).g) {
                  case 2:
                    R = K8u(B, R);
                    break;
                  case 1:
                    R = B7u(B, R);
                }
                $7y(m, B, R), v.Ug();
              }
              function Y6t(m, v) {
                var C, R, B, q, Z, ne, he, ve;
                v %= 24, m.q.getHours() != v && (R = new c.Date(m.q.getTime()), R.setDate(R.getDate() + 1), ne = m.q.getTimezoneOffset() - R.getTimezoneOffset(), ne > 0 && (he = ne / 60 | 0, ve = ne % 60, B = m.q.getDate(), C = m.q.getHours(), C + he >= 24 && ++B, q = new c.Date(m.q.getFullYear(), m.q.getMonth(), B, v + he, m.q.getMinutes() + ve, m.q.getSeconds(), m.q.getMilliseconds()), m.q.setTime(q.getTime()))), Z = m.q.getTime(), m.q.setTime(Z + 36e5), m.q.getHours() != v && m.q.setTime(Z);
              }
              function VBy(m, v) {
                var C, R, B, q;
                if (ITy(m.d, m.e), m.c.a.$b(), Ii(Bi(At(v.j, (Ps(), Udn)))) != 0 || Ii(Bi(At(v.j, Udn))) != 0) for (C = ije, ir(At(v.j, mte)) !== ir((dse(), Fge)) && Tr(v.j, (jr(), Nge), (Zl(), !0)), q = V(At(v.j, cFt), 15).a, B = 0; B < q && (R = o7y(m, v), !(R < C && (C = R, yFu(m), C == 0))); B++);else for (C = _m, ir(At(v.j, mte)) !== ir((dse(), Fge)) && Tr(v.j, (jr(), Nge), (Zl(), !0)), q = V(At(v.j, cFt), 15).a, B = 0; B < q && (R = fHu(m, v), !(R < C && (C = R, yFu(m), C == 0))); B++);
              }
              function KBy(m, v) {
                var C, R, B, q, Z, ne, he, ve;
                for (Z = new xs(), ne = 0, C = 0, he = 0; ne < v.c.length - 1 && C < m.gc();) {
                  for (R = V(m.Xb(C), 15).a + he; (nl(ne + 1, v.c.length), V(v.c[ne + 1], 15)).a < R;) ++ne;
                  for (ve = 0, q = R - (nl(ne, v.c.length), V(v.c[ne], 15)).a, B = (nl(ne + 1, v.c.length), V(v.c[ne + 1], 15)).a - R, q > B && ++ve, Es(Z, (nl(ne + ve, v.c.length), V(v.c[ne + ve], 15))), he += (nl(ne + ve, v.c.length), V(v.c[ne + ve], 15)).a - R, ++C; C < m.gc() && V(m.Xb(C), 15).a + he <= (nl(ne + ve, v.c.length), V(v.c[ne + ve], 15)).a;) ++C;
                  ne += 1 + ve;
                }
                return Z;
              }
              function YBy(m, v) {
                var C, R, B, q, Z;
                for (Z = new uc(gc(db(v).a.Jc(), new T())); Du(Z);) if (q = V(Hc(Z), 17), m.f.b == 0 ? (B = q.c.i.k == (rc(), H_) && !!q.c.i.c && q.c.i.c.p == m.c, Du(new uc(gc(db(q.c.i).a.Jc(), new T()))) ? (C = V(Hc(new uc(gc(db(q.c.i).a.Jc(), new T()))), 17).c.i.c, R = q.c.i.k == XR && !!C && C.p == m.c) : R = !1) : (B = q.c.i.k == (rc(), H_) && q.c.i.p == m.c, R = q.c.i.k == XR && V(Hc(new uc(gc(db(q.c.i).a.Jc(), new T()))), 17).c.i.p == m.c), B || R) return !0;
                return !1;
              }
              function XBy(m, v, C, R, B) {
                var q, Z, ne, he, ve, ke, Be, et, _t, wt, Dt, Kt, cn, ti, oi;
                for (et = new xs(), cn = mVn(R), Kt = v * m.a, Be = 0, wt = 0, q = new Hb(), Z = new Hb(), ne = new xs(), ti = 0, oi = 0, _t = 0, Dt = 0, ve = 0, ke = 0; cn.a.gc() != 0;) he = mPy(cn, B, Z), he && (cn.a.Ac(he) != null, lc(ne.c, he), q.a.yc(he, q), wt = m.f[he.p], ti += m.e[he.p] - wt * m.b, Be = m.c[he.p], oi += Be * m.b, ke += wt * m.b, Dt += m.e[he.p]), (!he || cn.a.gc() == 0 || ti >= Kt && m.e[he.p] > wt * m.b || oi >= C * Kt) && (lc(et.c, ne), ne = new xs(), j0(Z, q), q.a.$b(), ve -= ke, _t = c.Math.max(_t, ve * m.b + Dt), ve += oi, ti = oi, oi = 0, ke = 0, Dt = 0);
                return new zw(_t, et);
              }
              function Pur(m) {
                var v, C, R, B, q, Z, ne;
                if (!m.d) {
                  if (ne = new E1u(), v = XFt, q = v.a.yc(m, v), q == null) {
                    for (R = new ou(zE(m)); R.e != R.i.gc();) C = V(yu(R), 29), nb(ne, Pur(C));
                    v.a.Ac(m) != null, v.a.gc() == 0;
                  }
                  for (Z = ne.i, B = (!m.q && (m.q = new Br(Sj, m, 11, 10)), new ou(m.q)); B.e != B.i.gc(); ++Z) V(yu(B), 403);
                  nb(ne, (!m.q && (m.q = new Br(Sj, m, 11, 10)), m.q)), pLe(ne), m.d = new gUe((V(ci(Fr((ege(), ec).o), 9), 19), ne.i), ne.g), m.e = V(ne.g, 678), m.e == null && (m.e = Lsd), G5(m).b &= -17;
                }
                return m.d;
              }
              function ivt(m, v, C, R) {
                var B, q, Z, ne, he, ve;
                if (ve = C3(m.e.Ah(), v), he = 0, B = V(m.g, 122), wC(), V(v, 69).vk()) {
                  for (Z = 0; Z < m.i; ++Z) if (q = B[Z], ve.$l(q.Jk())) {
                    if (ff(q, C)) return he;
                    ++he;
                  }
                } else if (C != null) {
                  for (ne = 0; ne < m.i; ++ne) if (q = B[ne], ve.$l(q.Jk())) {
                    if (ff(C, q.kd())) return he;
                    ++he;
                  }
                  if (R) {
                    for (he = 0, Z = 0; Z < m.i; ++Z) if (q = B[Z], ve.$l(q.Jk())) {
                      if (ir(C) === ir(Cor(m, V(q.kd(), 57)))) return he;
                      ++he;
                    }
                  }
                } else for (Z = 0; Z < m.i; ++Z) if (q = B[Z], ve.$l(q.Jk())) {
                  if (q.kd() == null) return he;
                  ++he;
                }
                return -1;
              }
              function QBy(m, v, C, R) {
                var B, q, Z, ne, he, ve, ke, Be, et, _t, wt, Dt;
                if (C.Uh(v) && (ke = (_t = v, _t ? V(R, 52).di(_t) : null), ke)) if (Dt = C.Kh(v, m.a), wt = v.t, wt > 1 || wt == -1) {
                  if (Be = V(Dt, 72), et = V(ke, 72), Be.dc()) et.$b();else for (Z = !!CC(v), q = 0, ne = m.a ? Be.Jc() : Be.Gi(); ne.Ob();) ve = V(ne.Pb(), 57), B = V(HK(m, ve), 57), B ? (Z ? (he = et.bd(B), he == -1 ? et.Ei(q, B) : q != he && et.Si(q, B)) : et.Ei(q, B), ++q) : m.b && !Z && (et.Ei(q, ve), ++q);
                } else Dt == null ? ke.Wb(null) : (B = HK(m, Dt), B == null ? m.b && !CC(v) && ke.Wb(Dt) : ke.Wb(B));
              }
              function ZBy(m, v) {
                var C, R, B, q, Z, ne, he, ve;
                for (C = new _o(), B = new uc(gc(db(v).a.Jc(), new T())); Du(B);) if (R = V(Hc(B), 17), !y0(R) && (ne = R.c.i, Bfo(ne, VXn))) {
                  if (ve = ovo(m, ne, VXn, zXn), ve == -1) continue;
                  C.b = c.Math.max(C.b, ve), !C.a && (C.a = new xs()), Es(C.a, ne);
                }
                for (Z = new uc(gc(Wg(v).a.Jc(), new T())); Du(Z);) if (q = V(Hc(Z), 17), !y0(q) && (he = q.d.i, Bfo(he, zXn))) {
                  if (ve = ovo(m, he, zXn, VXn), ve == -1) continue;
                  C.d = c.Math.max(C.d, ve), !C.c && (C.c = new xs()), Es(C.c, he);
                }
                return C;
              }
              function JBy(m, v, C, R) {
                var B, q, Z, ne, he, ve, ke;
                if (C.d.i != v.i) {
                  for (B = new qK(m), qre(B, (rc(), Gb)), Tr(B, (jr(), Mf), C), Tr(B, (Ps(), W_), (LS(), oP)), lc(R.c, B), Z = new tP(), Sx(Z, B), u1(Z, (Os(), pc)), ne = new tP(), Sx(ne, B), u1(ne, Rc), ke = C.d, tk(C, Z), q = new QIe(), ZA(q, C), Tr(q, pE, null), U0(q, ne), tk(q, ke), ve = new nk(C.b, 0); ve.b < ve.d.gc();) he = (Eu(ve.b < ve.d.gc()), V(ve.d.Xb(ve.c = ve.b++), 70)), ir(At(he, JQ)) === ir((WK(), pOe)) && (Tr(he, cet, C), W5(ve), Es(q.b, he));
                  jUu(B, Z, ne);
                }
              }
              function e7y(m, v, C, R) {
                var B, q, Z, ne, he, ve, ke;
                if (C.c.i != v.i) for (B = new qK(m), qre(B, (rc(), Gb)), Tr(B, (jr(), Mf), C), Tr(B, (Ps(), W_), (LS(), oP)), lc(R.c, B), Z = new tP(), Sx(Z, B), u1(Z, (Os(), pc)), ne = new tP(), Sx(ne, B), u1(ne, Rc), tk(C, Z), q = new QIe(), ZA(q, C), Tr(q, pE, null), U0(q, ne), tk(q, v), jUu(B, Z, ne), ve = new nk(C.b, 0); ve.b < ve.d.gc();) he = (Eu(ve.b < ve.d.gc()), V(ve.d.Xb(ve.c = ve.b++), 70)), ke = V(At(he, JQ), 279), ke == (WK(), pOe) && (Sf(he, cet) || Tr(he, cet, C), W5(ve), Es(q.b, he));
              }
              function hHu(m) {
                evt();
                var v, C, R, B;
                if (v = B0(m), m < F5t.length) return F5t[v];
                if (m <= 50) return wun(($Q(), zpr), v);
                if (m <= nde) return fJe(wun(JJe[1], v), v);
                if (m > 1e6) throw an(new dqn("power of ten too big"));
                if (m <= _m) return fJe(wun(JJe[1], v), v);
                for (R = wun(JJe[1], _m), B = R, C = QA(m - _m), v = B0(m % _m); QP(C, _m) > 0;) B = xUe(B, R), C = cj(C, _m);
                for (B = xUe(B, wun(JJe[1], v)), B = fJe(B, _m), C = QA(m - _m); QP(C, _m) > 0;) B = fJe(B, _m), C = cj(C, _m);
                return B = fJe(B, v), B;
              }
              function pHu(m) {
                var v, C, R, B, q, Z, ne, he, ve, ke;
                for (he = new Zt(m.a); he.a < he.c.c.length;) if (ne = V(Qt(he), 9), ne.k == (rc(), ry) && (B = V(At(ne, (jr(), pA)), 64), B == (Os(), Rc) || B == pc)) for (R = new uc(gc(BQ(ne).a.Jc(), new T())); Du(R);) C = V(Hc(R), 17), v = C.a, v.b != 0 && (ve = C.c, ve.i == ne && (q = (Eu(v.b != 0), V(v.a.a.c, 8)), q.b = wx(hn(dn(gS, 1), ms, 8, 0, [ve.i.n, ve.n, ve.a])).b), ke = C.d, ke.i == ne && (Z = (Eu(v.b != 0), V(v.c.b.c, 8)), Z.b = wx(hn(dn(gS, 1), ms, 8, 0, [ke.i.n, ke.n, ke.a])).b));
              }
              function X6t(m, v, C, R) {
                var B, q, Z;
                if (this.j = new xs(), this.k = new xs(), this.b = new xs(), this.c = new xs(), this.e = new XZe(), this.i = new H5(), this.f = new Qrr(), this.d = new xs(), this.g = new xs(), Es(this.b, m), Es(this.b, v), this.e.c = c.Math.min(m.a, v.a), this.e.d = c.Math.min(m.b, v.b), this.e.b = c.Math.abs(m.a - v.a), this.e.a = c.Math.abs(m.b - v.b), B = V(At(R, (Ps(), pE)), 78), B) for (Z = Yd(B, 0); Z.b != Z.d.c;) q = V(Vd(Z), 8), Qho(q.a, m.a) && kp(this.i, q);
                C && Es(this.j, C), Es(this.k, R);
              }
              function t7y(m, v, C, R) {
                var B, q, Z, ne, he, ve, ke;
                for (ne = -1, ke = new Zt(m); ke.a < ke.c.c.length;) ve = V(Qt(ke), 116), ve.g = ne--, B = Rh(cVn(Yzn(Vm(new $a(null, new Ya(ve.f, 16)), new C9()), new Pue())).d), q = Rh(cVn(Yzn(Vm(new $a(null, new Ya(ve.k, 16)), new AQ()), new IH())).d), Z = B, he = q, R || (Z = Rh(cVn(Yzn(new $a(null, new Ya(ve.f, 16)), new Sh())).d), he = Rh(cVn(Yzn(new $a(null, new Ya(ve.k, 16)), new v0())).d)), ve.d = Z, ve.a = B, ve.i = he, ve.b = q, he == 0 ? E_(C, ve, C.c.b, C.c) : Z == 0 && E_(v, ve, v.c.b, v.c);
              }
              function BJe(m, v) {
                var C, R, B, q, Z, ne;
                if (m.k == (rc(), XR) && (C = m.k == XR && !Hft(Vm(V(At(m, (jr(), X5t)), 16).Mc(), new Nft(new kn()))).zd((uSe(), eet)) ? (L9(), fhn) : v, Tr(m, (jr(), det), C), C != (L9(), Hge))) for (R = V(At(m, Mf), 17), ne = Ii(Bi(At(R, (Ps(), lde)))), Z = 0, C == gte ? Z = m.o.b - c.Math.ceil(ne / 2) : C == fhn && (Z = c.Math.ceil(m.o.b - Ii(Bi(At(fS(m), Cje))) - ne) / 2, m.o.b -= Ii(Bi(At(fS(m), Cje))), m.o.b -= ne), q = new Zt(m.j); q.a < q.c.c.length;) B = V(Qt(q), 12), B.n.b = Z;
              }
              function mHu(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be;
                for (B = !0, Z = new Zt(m.b); Z.a < Z.c.c.length;) {
                  for (q = V(Qt(Z), 25), ve = Y1, ke = null, he = new Zt(q.a); he.a < he.c.c.length;) if (ne = V(Qt(he), 9), Be = Ii(v.p[ne.p]) + Ii(v.d[ne.p]) - ne.d.d, R = Ii(v.p[ne.p]) + Ii(v.d[ne.p]) + ne.o.b + ne.d.a, Be > ve && R > ve) ke = ne, ve = Ii(v.p[ne.p]) + Ii(v.d[ne.p]) + ne.o.b + ne.d.a;else {
                    B = !1, C.$g() && C.ah("bk node placement breaks on " + ne + " which should have been after " + ke);
                    break;
                  }
                  if (!B) break;
                }
                return C.$g() && C.ah(v + " is feasible: " + B), B;
              }
              function Lvo(m, v, C, R) {
                var B, q, Z, ne, he, ve, ke, Be, et;
                if (q = new qK(m), qre(q, (rc(), tM)), Tr(q, (Ps(), W_), (LS(), oP)), B = 0, v) {
                  for (Z = new tP(), Tr(Z, (jr(), Mf), v), Tr(q, Mf, v.i), u1(Z, (Os(), pc)), Sx(Z, q), et = FQ(v.e), ve = et, ke = 0, Be = ve.length; ke < Be; ++ke) he = ve[ke], tk(he, Z);
                  Tr(v, w6, q), ++B;
                }
                if (C) {
                  for (ne = new tP(), Tr(q, (jr(), Mf), C.i), Tr(ne, Mf, C), u1(ne, (Os(), Rc)), Sx(ne, q), et = FQ(C.g), ve = et, ke = 0, Be = ve.length; ke < Be; ++ke) he = ve[ke], U0(he, ne);
                  Tr(C, w6, q), ++B;
                }
                return Tr(q, (jr(), TQn), zr(B)), lc(R.c, q), q;
              }
              function n7y(m) {
                var v, C, R, B, q, Z, ne, he, ve, ke, Be, et, _t;
                for (C = (ve = new Vre(m.c.b).a.vc().Jc(), new ANe(ve)); C.a.Ob();) v = (ne = V(C.a.Pb(), 45), V(ne.kd(), 144)), B = v.a, B == null && (B = ""), R = U1y(m.c, B), !R && B.length == 0 && (R = Y2y(m)), R && !fLe(R.c, v, !1) && kp(R.c, v);
                for (Z = Yd(m.a, 0); Z.b != Z.d.c;) q = V(Vd(Z), 475), ke = Var(m.c, q.a), _t = Var(m.c, q.b), ke && _t && kp(ke.c, new zw(_t, q.c));
                for (o4(m.a), et = Yd(m.b, 0); et.b != et.d.c;) Be = V(Vd(et), 475), v = B1y(m.c, Be.a), he = Var(m.c, Be.b), v && he && bby(v, he, Be.c);
                o4(m.b);
              }
              function i7y(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be;
                for (Z = new S7u(), ve = hn(dn(Th, 1), Zp, 30, 15, [0]), B = -1, q = 0, R = 0, he = 0; he < m.b.c.length; ++he) if (ke = V(Vs(m.b, he), 434), ke.b > 0) {
                  if (B < 0 && ke.a && (B = he, q = ve[0], R = 0), B >= 0) {
                    if (ne = ke.b, he == B && (ne -= R++, ne == 0)) return 0;
                    if (!fWu(v, ve, ke, ne, Z)) {
                      he = B - 1, ve[0] = q;
                      continue;
                    }
                  } else if (B = -1, !fWu(v, ve, ke, 0, Z)) return 0;
                } else {
                  if (B = -1, _0(ke.c, 0) == 32) {
                    if (Be = ve[0], a5u(v, ve), ve[0] > Be) continue;
                  } else if (BCy(v, ke.c, ve[0])) {
                    ve[0] += ke.c.length;
                    continue;
                  }
                  return 0;
                }
                return zUy(Z, C) ? ve[0] : 0;
              }
              function r7y(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be, et;
                for (ke = new jzn(new Lwu(C)), ne = lr(jN, Yq, 30, m.f.e.c.length, 16, 1), ado(ne, ne.length), C[v.a] = 0, ve = new Zt(m.f.e); ve.a < ve.c.c.length;) he = V(Qt(ve), 155), he.a != v.a && (C[he.a] = _m), rJe(Vgt(ke, he), pvt);
                for (; ke.b.c.length != 0;) for (Be = V(plr(ke), 155), ne[Be.a] = !0, q = G2u(new bsr(m.b, Be), 0); q.c;) B = V(Kho(q), 291), et = UDy(B, Be), !ne[et.a] && (Sf(B, (hun(), qXn)) ? Z = Ii(Bi(At(B, qXn))) : Z = m.c, R = C[Be.a] + Z, R < C[et.a] && (C[et.a] = R, fFu(ke, et), rJe(Vgt(ke, et), pvt)));
              }
              function Ovo(m) {
                var v, C, R, B, q, Z, ne, he;
                C = uo(oo(At(m, (GH(), QYu)))), q = m.a.c.d, ne = m.a.d.d, C ? (Z = Xre(K1(new ls(ne.a, ne.b), q), .5), he = Xre(pw(m.e), .5), v = K1(kf(new ls(q.a, q.b), Z), he), jco(m.d, v)) : (B = Ii(Bi(At(m.a, oXu))), R = m.d, q.a >= ne.a ? q.b >= ne.b ? (R.a = ne.a + (q.a - ne.a) / 2 + B, R.b = ne.b + (q.b - ne.b) / 2 - B - m.e.b) : (R.a = ne.a + (q.a - ne.a) / 2 + B, R.b = q.b + (ne.b - q.b) / 2 + B) : q.b >= ne.b ? (R.a = q.a + (ne.a - q.a) / 2 + B, R.b = ne.b + (q.b - ne.b) / 2 + B) : (R.a = q.a + (ne.a - q.a) / 2 + B, R.b = q.b + (ne.b - q.b) / 2 - B - m.e.b));
              }
              function Q6t(m) {
                var v, C, R, B, q, Z, ne, he;
                if (!m.f) {
                  if (he = new Yoo(), ne = new Yoo(), v = XFt, Z = v.a.yc(m, v), Z == null) {
                    for (q = new ou(zE(m)); q.e != q.i.gc();) B = V(yu(q), 29), nb(he, Q6t(B));
                    v.a.Ac(m) != null, v.a.gc() == 0;
                  }
                  for (R = (!m.s && (m.s = new Br(UN, m, 21, 17)), new ou(m.s)); R.e != R.i.gc();) C = V(yu(R), 179), ai(C, 103) && Kd(ne, V(C, 19));
                  pLe(ne), m.r = new $Mu(m, (V(ci(Fr((ege(), ec).o), 6), 19), ne.i), ne.g), nb(he, m.r), pLe(he), m.f = new gUe((V(ci(Fr(ec.o), 5), 19), he.i), he.g), G5(m).b &= -3;
                }
                return m.f;
              }
              function mYn() {
                mYn = G, axo = hn(dn(h8, 1), GQ, 30, 15, [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 65, 66, 67, 68, 69, 70]), usd = new RegExp(`[ 	
\r\f]+`);
                try {
                  VFt = hn(dn(W$y, 1), Fl, 2076, 0, [new kln((aco(), SKn("yyyy-MM-dd'T'HH:mm:ss'.'SSSZ", icn((lqn(), lqn(), N5t))))), new kln(SKn("yyyy-MM-dd'T'HH:mm:ss'.'SSS", icn(N5t))), new kln(SKn("yyyy-MM-dd'T'HH:mm:ss", icn(N5t))), new kln(SKn("yyyy-MM-dd'T'HH:mm", icn(N5t))), new kln(SKn("yyyy-MM-dd", icn(N5t)))]);
                } catch (m) {
                  if (m = xb(m), !ai(m, 80)) throw an(m);
                }
              }
              function s7y(m) {
                var v, C, R, B, q, Z, ne;
                for (C = null, ne = null, R = V(At(m.b, (Ps(), yfr)), 348), R == (y6t(), Vdn) && (C = new xs(), ne = new xs()), Z = new Zt(m.d); Z.a < Z.c.c.length;) if (q = V(Qt(Z), 107), B = q.i, !!B) switch (q.e.g) {
                  case 0:
                    v = V(s6t(new WZe(q.b)), 64), R == Vdn && v == (Os(), hc) ? lc(C.c, q) : R == Vdn && v == (Os(), Ku) ? lc(ne.c, q) : O6y(q, v);
                    break;
                  case 1:
                    iFy(q);
                    break;
                  case 2:
                  case 3:
                    y9y(q);
                    break;
                  case 4:
                    gOy(q);
                }
                C && (C.c.length == 0 || aHu(C, (Os(), hc)), ne.c.length == 0 || aHu(ne, (Os(), Ku)));
              }
              function o7y(m, v) {
                var C, R, B, q;
                if (B = X5(m.d, 1) != 0, R = kvo(m, v), R == 0 && uo(oo(At(v.j, (jr(), Nge))))) return 0;
                !uo(oo(At(v.j, (jr(), Nge)))) && !uo(oo(At(v.j, bje))) || ir(At(v.j, (Ps(), mte))) === ir((dse(), Fge)) ? v.c.kg(v.e, B) : B = uo(oo(At(v.j, Nge))), xun(m, v, B, !0), uo(oo(At(v.j, bje))) && Tr(v.j, bje, (Zl(), !1)), uo(oo(At(v.j, Nge))) && (Tr(v.j, Nge, (Zl(), !1)), Tr(v.j, bje, !0)), C = kvo(m, v);
                do {
                  if (Spo(m), C == 0) return 0;
                  B = !B, q = C, xun(m, v, B, !1), C = kvo(m, v);
                } while (q > C);
                return q;
              }
              function fHu(m, v) {
                var C, R, B, q;
                if (B = X5(m.d, 1) != 0, R = YKn(m, v), R == 0 && uo(oo(At(v.j, (jr(), Nge))))) return 0;
                !uo(oo(At(v.j, (jr(), Nge)))) && !uo(oo(At(v.j, bje))) || ir(At(v.j, (Ps(), mte))) === ir((dse(), Fge)) ? v.c.kg(v.e, B) : B = uo(oo(At(v.j, Nge))), xun(m, v, B, !0), uo(oo(At(v.j, bje))) && Tr(v.j, bje, (Zl(), !1)), uo(oo(At(v.j, Nge))) && (Tr(v.j, Nge, (Zl(), !1)), Tr(v.j, bje, !0)), C = YKn(m, v);
                do {
                  if (Spo(m), C == 0) return 0;
                  B = !B, q = C, xun(m, v, B, !1), C = YKn(m, v);
                } while (q > C);
                return q;
              }
              function a7y(m, v, C) {
                var R, B, q, Z, ne;
                if (R = V(At(m, (Ps(), vfr)), 22), C.a > v.a && (R.Gc((NSe(), MFt)) ? m.c.a += (C.a - v.a) / 2 : R.Gc(DFt) && (m.c.a += C.a - v.a)), C.b > v.b && (R.Gc((NSe(), LFt)) ? m.c.b += (C.b - v.b) / 2 : R.Gc(NFt) && (m.c.b += C.b - v.b)), V(At(m, (jr(), nM)), 22).Gc((zC(), l8)) && (C.a > v.a || C.b > v.b)) for (ne = new Zt(m.a); ne.a < ne.c.c.length;) Z = V(Qt(ne), 9), Z.k == (rc(), ry) && (B = V(At(Z, pA), 64), B == (Os(), Rc) ? Z.n.a += C.a - v.a : B == Ku && (Z.n.b += C.b - v.b));
                q = m.d, m.f.a = C.a - q.b - q.c, m.f.b = C.b - q.d - q.a;
              }
              function l7y(m, v, C) {
                var R, B, q, Z, ne;
                if (R = V(At(m, (Ps(), vfr)), 22), C.a > v.a && (R.Gc((NSe(), MFt)) ? m.c.a += (C.a - v.a) / 2 : R.Gc(DFt) && (m.c.a += C.a - v.a)), C.b > v.b && (R.Gc((NSe(), LFt)) ? m.c.b += (C.b - v.b) / 2 : R.Gc(NFt) && (m.c.b += C.b - v.b)), V(At(m, (jr(), nM)), 22).Gc((zC(), l8)) && (C.a > v.a || C.b > v.b)) for (Z = new Zt(m.a); Z.a < Z.c.c.length;) q = V(Qt(Z), 9), q.k == (rc(), ry) && (B = V(At(q, pA), 64), B == (Os(), Rc) ? q.n.a += C.a - v.a : B == Ku && (q.n.b += C.b - v.b));
                ne = m.d, m.f.a = C.a - ne.b - ne.c, m.f.b = C.b - ne.d - ne.a;
              }
              function c7y(m) {
                var v, C, R, B, q, Z, ne, he, ve, ke, Be, et;
                for (v = TUu(m), ke = (ne = new zre(v).a.vc().Jc(), new QGn(ne)); ke.a.Ob();) {
                  for (ve = (B = V(ke.a.Pb(), 45), V(B.jd(), 9)), Be = 0, et = 0, Be = ve.d.d, et = ve.o.b + ve.d.a, m.d[ve.p] = 0, C = ve; (q = m.a[C.p]) != ve;) R = wMy(C, q), he = 0, m.c == (LQ(), ude) ? he = R.d.n.b + R.d.a.b - R.c.n.b - R.c.a.b : he = R.c.n.b + R.c.a.b - R.d.n.b - R.d.a.b, Z = Ii(m.d[C.p]) + he, m.d[q.p] = Z, Be = c.Math.max(Be, q.d.d - Z), et = c.Math.max(et, Z + q.o.b + q.d.a), C = q;
                  C = ve;
                  do m.d[C.p] = Ii(m.d[C.p]) + Be, C = m.a[C.p]; while (C != ve);
                  m.b[ve.p] = Be + et;
                }
              }
              function Fvo(m, v, C, R) {
                var B, q, Z, ne, he, ve, ke, Be, et;
                return he = K1(new ls(C.a, C.b), m), ve = he.a * v.b - he.b * v.a, ke = v.a * R.b - v.b * R.a, Be = (he.a * R.b - he.b * R.a) / ke, et = ve / ke, ke == 0 ? ve == 0 ? (B = kf(new ls(C.a, C.b), Xre(new ls(R.a, R.b), .5)), q = age(m, B), Z = age(kf(new ls(m.a, m.b), v), B), ne = c.Math.sqrt(R.a * R.a + R.b * R.b) * .5, q < Z && q <= ne ? new ls(m.a, m.b) : Z <= ne ? kf(new ls(m.a, m.b), v) : null) : null : Be >= 0 && Be <= 1 && et >= 0 && et <= 1 ? kf(new ls(m.a, m.b), Xre(new ls(v.a, v.b), Be)) : null;
              }
              function Z6t(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke, Be, et;
                for (q = 0, Z = m.t, B = 0, R = 0, he = 0, et = 0, Be = 0, C && (m.n.c.length = 0, Es(m.n, new oVn(m.s, m.t, m.i))), ne = 0, ke = new Zt(m.b); ke.a < ke.c.c.length;) ve = V(Qt(ke), 26), q + ve.g + (ne > 0 ? m.i : 0) > v && he > 0 && (q = 0, Z += he + m.i, B = c.Math.max(B, et), R += he + m.i, he = 0, et = 0, C && (++Be, Es(m.n, new oVn(m.s, Z, m.i))), ne = 0), et += ve.g + (ne > 0 ? m.i : 0), he = c.Math.max(he, ve.f), C && ifo(V(Vs(m.n, Be), 208), ve), q += ve.g + (ne > 0 ? m.i : 0), ++ne;
                return B = c.Math.max(B, et), R += he, C && (m.r = B, m.d = R, ofo(m.j)), new LH(m.s, m.t, B, R);
              }
              function fYn(m) {
                var v, C, R;
                return C = ir(Yr(m, (Ps(), get))) === ir((Cun(), Hmr)) || ir(Yr(m, get)) === ir(Fmr) || ir(Yr(m, get)) === ir(Bmr) || ir(Yr(m, get)) === ir(jmr) || ir(Yr(m, get)) === ir(Wmr) || ir(Yr(m, get)) === ir(Pdn), R = ir(Yr(m, BQn)) === ir((Eun(), Dfr)) || ir(Yr(m, BQn)) === ir(Lfr) || ir(Yr(m, $dn)) === ir((yge(), o_t)) || ir(Yr(m, $dn)) === ir((yge(), hFt)), v = ir(Yr(m, mte)) !== ir((dse(), Fge)) || uo(oo(Yr(m, e_t))) || ir(Yr(m, tFt)) !== ir((xJe(), $5t)) || Ii(Bi(Yr(m, Udn))) != 0 || Ii(Bi(Yr(m, mfr))) != 0, C || R || v;
              }
              function YUe(m) {
                var v, C, R, B, q, Z, ne, he;
                if (!m.a) {
                  if (m.o = null, he = new bEu(m), v = new T1u(), C = XFt, ne = C.a.yc(m, C), ne == null) {
                    for (Z = new ou(zE(m)); Z.e != Z.i.gc();) q = V(yu(Z), 29), nb(he, YUe(q));
                    C.a.Ac(m) != null, C.a.gc() == 0;
                  }
                  for (B = (!m.s && (m.s = new Br(UN, m, 21, 17)), new ou(m.s)); B.e != B.i.gc();) R = V(yu(B), 179), ai(R, 335) && Kd(v, V(R, 38));
                  pLe(v), m.k = new jMu(m, (V(ci(Fr((ege(), ec).o), 7), 19), v.i), v.g), nb(he, m.k), pLe(he), m.a = new gUe((V(ci(Fr(ec.o), 4), 19), he.i), he.g), G5(m).b &= -2;
                }
                return m.a;
              }
              function u7y(m) {
                var v, C, R, B, q, Z, ne, he, ve, ke, Be, et;
                if (ne = m.d, Be = V(At(m, (jr(), met)), 16), v = V(At(m, oet), 16), !(!Be && !v)) {
                  if (q = Ii(Bi(gLe(m, (Ps(), Ifr)))), Z = Ii(Bi(gLe(m, Uwo))), et = 0, Be) {
                    for (ve = 0, B = Be.Jc(); B.Ob();) R = V(B.Pb(), 9), ve = c.Math.max(ve, R.o.b), et += R.o.a;
                    et += q * (Be.gc() - 1), ne.d += ve + Z;
                  }
                  if (C = 0, v) {
                    for (ve = 0, B = v.Jc(); B.Ob();) R = V(B.Pb(), 9), ve = c.Math.max(ve, R.o.b), C += R.o.a;
                    C += q * (v.gc() - 1), ne.a += ve + Z;
                  }
                  he = c.Math.max(et, C), he > m.o.a && (ke = (he - m.o.a) / 2, ne.b = c.Math.max(ne.b, ke), ne.c = c.Math.max(ne.c, ke));
                }
              }
              function Bvo(m, v, C, R) {
                var B, q, Z, ne, he, ve, ke;
                if (ke = C3(m.e.Ah(), v), B = 0, q = V(m.g, 122), he = null, wC(), V(v, 69).vk()) {
                  for (ne = 0; ne < m.i; ++ne) if (Z = q[ne], ke.$l(Z.Jk())) {
                    if (ff(Z, C)) {
                      he = Z;
                      break;
                    }
                    ++B;
                  }
                } else if (C != null) {
                  for (ne = 0; ne < m.i; ++ne) if (Z = q[ne], ke.$l(Z.Jk())) {
                    if (ff(C, Z.kd())) {
                      he = Z;
                      break;
                    }
                    ++B;
                  }
                } else for (ne = 0; ne < m.i; ++ne) if (Z = q[ne], ke.$l(Z.Jk())) {
                  if (Z.kd() == null) {
                    he = Z;
                    break;
                  }
                  ++B;
                }
                return he && (n4(m.e) && (ve = v.Hk() ? new Gar(m.e, 4, v, C, null, B, !0) : ige(m, v.rk() ? 2 : 1, v, C, v.gk(), -1, !0), R ? R.lj(ve) : R = ve), R = Run(m, he, R)), R;
              }
              function Mur(m, v, C, R, B, q, Z) {
                var ne, he, ve, ke, Be, et, _t, wt, Dt;
                switch (wt = 0, Dt = 0, he = B.c, ne = B.b, ke = C.f, _t = C.g, v.g) {
                  case 0:
                    wt = R.i + R.g + Z, m.c ? Dt = VNy(wt, q, R, Z) : Dt = R.j, et = c.Math.max(he, wt + _t), ve = c.Math.max(ne, Dt + ke);
                    break;
                  case 1:
                    Dt = R.j + R.f + Z, m.c ? wt = zNy(Dt, q, R, Z) : wt = R.i, et = c.Math.max(he, wt + _t), ve = c.Math.max(ne, Dt + ke);
                    break;
                  case 2:
                    wt = he + Z, Dt = 0, et = he + Z + _t, ve = c.Math.max(ne, ke);
                    break;
                  case 3:
                    wt = 0, Dt = ne + Z, et = c.Math.max(he, _t), ve = ne + Z + ke;
                    break;
                  default:
                    throw an(new cc("IllegalPlacementOption."));
                }
                return Be = new Wmo(m.a, et, ve, v, wt, Dt), Be;
              }
              function d7y(m) {
                var v, C, R, B, q, Z, ne, he;
                for (q = new XNu(), Jby(q, (wJe(), $id)), R = (B = Tlr(m, lr(vo, ms, 2, 0, 6, 1)), new ZLt(new sA(new ysr(m, B).b))); R.b < R.d.gc();) C = (Eu(R.b < R.d.gc()), Ch(R.d.Xb(R.c = R.b++))), Z = qvo(ake, C), Z && (v = ese(m, C), v.re() ? ne = v.re().a : v.oe() ? ne = "" + v.oe().a : v.pe() ? ne = "" + v.pe().a : ne = v.Ib(), he = Wvo(Z, ne), he != null && ((HL(Z.j, (jQ(), Rb)) || HL(Z.j, xl)) && Zcn(mlr(q, Xh), Z, he), HL(Z.j, nz) && Zcn(mlr(q, sy), Z, he), HL(Z.j, hde) && Zcn(mlr(q, eF), Z, he), HL(Z.j, Sse) && Zcn(mlr(q, xx), Z, he)));
                return q;
              }
              function Dun(m, v, C) {
                var R, B, q, Z, ne, he, ve, ke;
                if (B = V(m.g, 122), hse(m.e, v)) return wC(), V(v, 69).vk() ? new xzn(v, m) : new Vln(v, m);
                for (ve = C3(m.e.Ah(), v), R = 0, ne = 0; ne < m.i; ++ne) {
                  if (q = B[ne], Z = q.Jk(), ve.$l(Z)) {
                    if (wC(), V(v, 69).vk()) return q;
                    if (Z == (LJe(), Pet) || Z == Ret) {
                      for (he = new I9(PI(q.kd())); ++ne < m.i;) q = B[ne], Z = q.Jk(), (Z == Pet || Z == Ret) && Sp(he, PI(q.kd()));
                      return huo(V(v.Fk(), 159), he.a);
                    } else return ke = q.kd(), ke != null && C && ai(v, 103) && (V(v, 19).Bb & Vw) != 0 && (ke = j6t(m, v, ne, R, ke)), ke;
                  }
                  ++R;
                }
                return v.gk();
              }
              function h7y(m) {
                var v, C, R, B, q, Z, ne, he;
                for (B = new Zt(m.b); B.a < B.c.c.length;) for (R = V(Qt(B), 25), Z = new Zt(SSe(R.a)); Z.a < Z.c.c.length;) if (q = V(Qt(Z), 9), k5u(q) && (C = V(At(q, (jr(), Nxe)), 317), !C.g && C.d)) for (v = C, he = C.d; he;) e$u(he.i, he.k, !1, !0), Dcn(v.a), Dcn(he.i), Dcn(he.k), Dcn(he.b), tk(he.c, v.c.d), tk(v.c, null), I1(v.a, null), I1(he.i, null), I1(he.k, null), I1(he.b, null), ne = new lho(v.i, he.a, v.e, he.j, he.f), ne.k = v.k, ne.n = v.n, ne.b = v.b, ne.c = he.c, ne.g = v.g, ne.d = he.d, Tr(v.i, Nxe, ne), Tr(he.a, Nxe, ne), he = he.d, v = ne;
              }
              function gYn(m, v, C, R) {
                var B, q, Z, ne, he, ve;
                if (he = C3(m.e.Ah(), v), q = V(m.g, 122), hse(m.e, v)) {
                  for (B = 0, ne = 0; ne < m.i; ++ne) if (Z = q[ne], he.$l(Z.Jk())) {
                    if (B == C) return wC(), V(v, 69).vk() ? Z : (ve = Z.kd(), ve != null && R && ai(v, 103) && (V(v, 19).Bb & Vw) != 0 && (ve = j6t(m, v, ne, B, ve)), ve);
                    ++B;
                  }
                  throw an(new ZM(T5t + C + WSe + B));
                } else {
                  for (B = 0, ne = 0; ne < m.i; ++ne) {
                    if (Z = q[ne], he.$l(Z.Jk())) return wC(), V(v, 69).vk() ? Z : (ve = Z.kd(), ve != null && R && ai(v, 103) && (V(v, 19).Bb & Vw) != 0 && (ve = j6t(m, v, ne, B, ve)), ve);
                    ++B;
                  }
                  return v.gk();
                }
              }
              function Dur() {
                Dur = G, HKu = hn(dn(Th, 1), Zp, 30, 15, [rk, 1162261467, n5t, 1220703125, 362797056, 1977326743, n5t, 387420489, EYn, 214358881, 429981696, 815730721, 1475789056, 170859375, 268435456, 410338673, 612220032, 893871739, 128e7, 1801088541, 113379904, 148035889, 191102976, 244140625, 308915776, 387420489, 481890304, 594823321, 729e6, 887503681, n5t, 1291467969, 1544804416, 1838265625, 60466176]), WKu = hn(dn(Th, 1), Zp, 30, 15, [-1, -1, 31, 19, 15, 13, 11, 11, 10, 9, 9, 8, 8, 8, 8, 7, 7, 7, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 5]);
              }
              function Nur(m, v) {
                var C, R, B, q, Z, ne, he, ve, ke, Be;
                if (Z = m.e, he = v.e, he == 0) return m;
                if (Z == 0) return v.e == 0 ? v : new vSe(-v.e, v.d, v.a);
                if (q = m.d, ne = v.d, q + ne == 2) return C = NS(m.a[0], VC), R = NS(v.a[0], VC), Z < 0 && (C = zue(C)), he < 0 && (R = zue(R)), $Q(), Jqn(cj(C, R), 0) ? fge(cj(C, R)) : XOt(fge(zue(cj(C, R))));
                if (B = q != ne ? q > ne ? 1 : -1 : Qpo(m.a, v.a, q), B == -1) Be = -he, ke = Z == he ? Qar(v.a, ne, m.a, q) : Jar(v.a, ne, m.a, q);else if (Be = Z, Z == he) {
                  if (B == 0) return $Q(), O5t;
                  ke = Qar(m.a, q, v.a, ne);
                } else ke = Jar(m.a, q, v.a, ne);
                return ve = new vSe(Be, ke.length, ke), n6t(ve), ve;
              }
              function p7y(m, v) {
                var C, R, B, q;
                if (q = tHu(v), !v.c && (v.c = new Br(eF, v, 9, 9)), tb(new $a(null, (!v.c && (v.c = new Br(eF, v, 9, 9)), new Ya(v.c, 16))), new Uwu(q)), B = V(At(q, (jr(), nM)), 22), cUy(v, B), B.Gc((zC(), l8))) for (R = new ou((!v.c && (v.c = new Br(eF, v, 9, 9)), v.c)); R.e != R.i.gc();) C = V(yu(R), 125), NUy(m, v, q, C);
                return V(Yr(v, (Ps(), ZSe)), 182).gc() != 0 && Hju(v, q), uo(oo(At(q, Nwo))) && B.Ec(wQn), Sf(q, Hdn) && MIu(new Emo(Ii(Bi(At(q, Hdn)))), q), ir(Yr(v, YLe)) === ir((cse(), mde)) ? n$y(m, v, q) : jUy(m, v, q), q;
              }