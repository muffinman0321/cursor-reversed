function zLg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn;
                for (_ = new Nmc(m), _.a || yRg(m), ie = _Ag(m), J = new Tge(), At = new q_c(), yt = new Lt(m.a); yt.a < yt.c.c.length;) for (ot = N(Rt(yt), 9), R = new ja(Za(Dm(ot).a.Jc(), new M())); Cl(R);) T = N(Bc(R), 17), (T.c.i.k == (Pa(), mv) || T.d.i.k == mv) && (ae = FPg(d, T, ie, At), Io(J, Lli(ae.d), ae.a));
                for (U = new vr(), kn = N(pt(_.c, (Vi(), XK)), 22).Jc(); kn.Ob();) {
                  switch (fn = N(kn.Pb(), 64), $e = At.c[fn.g], Ie = At.b[fn.g], V = At.a[fn.g], P = null, jt = null, fn.g) {
                    case 4:
                      P = new q9(d.d.a, $e, ie.b.a - d.d.a, Ie - $e), jt = new q9(d.d.a, $e, V, Ie - $e), vge(ie, new sr(P.c + P.b, P.d)), vge(ie, new sr(P.c + P.b, P.d + P.a));
                      break;
                    case 2:
                      P = new q9(ie.a.a, $e, d.c.a - ie.a.a, Ie - $e), jt = new q9(d.c.a - V, $e, V, Ie - $e), vge(ie, new sr(P.c, P.d)), vge(ie, new sr(P.c, P.d + P.a));
                      break;
                    case 1:
                      P = new q9($e, d.d.b, Ie - $e, ie.b.b - d.d.b), jt = new q9($e, d.d.b, Ie - $e, V), vge(ie, new sr(P.c, P.d + P.a)), vge(ie, new sr(P.c + P.b, P.d + P.a));
                      break;
                    case 3:
                      P = new q9($e, ie.a.b, Ie - $e, d.c.b - ie.a.b), jt = new q9($e, d.c.b - V, Ie - $e, V), vge(ie, new sr(P.c, P.d)), vge(ie, new sr(P.c + P.b, P.d));
                  }
                  P && (ge = new ZXa(), ge.d = fn, ge.b = P, ge.c = jt, ge.a = $ai(N(Ip(J, Lli(fn)), 22)), Wa(U.c, ge));
                }
                return Qv(_.b, U), _.d = syg(YDg(ie)), _;
              }
              function MSc(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt;
                if (_.p[m.p] == null) {
                  V = !0, _.p[m.p] = 0, U = m, yt = _.o == (R7(), Mle) ? $_ : Zg;
                  do R = d.b.e[U.p], P = U.c.a.c.length, _.o == Mle && R > 0 || _.o == K7 && R < P - 1 ? (J = null, ie = null, _.o == K7 ? J = N(Fr(U.c.a, R + 1), 9) : J = N(Fr(U.c.a, R - 1), 9), ie = _.g[J.p], MSc(d, ie, _), yt = d.e.vg(yt, m, U), _.j[m.p] == m && (_.j[m.p] = _.j[ie.p]), _.j[m.p] == _.j[ie.p] ? (ot = pAe(d.d, U, J), _.o == K7 ? (T = jn(_.p[m.p]), ge = jn(_.p[ie.p]) + jn(_.d[J.p]) - J.d.d - ot - U.d.a - U.o.b - jn(_.d[U.p]), V ? (V = !1, _.p[m.p] = l.Math.min(ge, yt)) : _.p[m.p] = l.Math.min(T, l.Math.min(ge, yt))) : (T = jn(_.p[m.p]), ge = jn(_.p[ie.p]) + jn(_.d[J.p]) + J.o.b + J.d.a + ot + U.d.d - jn(_.d[U.p]), V ? (V = !1, _.p[m.p] = l.Math.max(ge, yt)) : _.p[m.p] = l.Math.max(T, l.Math.max(ge, yt)))) : (ot = jn(Zn(pt(d.a, (Cr(), Rle)))), $e = Idc(d, _.j[m.p]), ae = Idc(d, _.j[ie.p]), _.o == K7 ? (Ie = jn(_.p[m.p]) + jn(_.d[U.p]) + U.o.b + U.d.a + ot - (jn(_.p[ie.p]) + jn(_.d[J.p]) - J.d.d), Qoc($e, ae, Ie)) : (Ie = jn(_.p[m.p]) + jn(_.d[U.p]) - U.d.d - jn(_.p[ie.p]) - jn(_.d[J.p]) - J.o.b - J.d.a - ot, Qoc($e, ae, Ie)))) : yt = d.e.vg(yt, m, U), U = _.a[U.p]; while (U != m);
                  Prg(d.e, m);
                }
              }
              function KLg(d) {
                var m, _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs;
                if (_ = jn(Zn(pt(d.a.j, (Cr(), yVr)))), _ < -1 || !d.a.i || iBe(N(pt(d.a.o, mf), 102)) || J0(d.a.o, (Rr(), bc)).gc() < 2 && J0(d.a.o, za).gc() < 2) return !0;
                if (d.a.c.ig()) return !1;
                for (Ci = 0, Un = 0, kn = new vr(), J = d.a.e, ie = 0, ae = J.length; ie < ae; ++ie) {
                  for (V = J[ie], Ie = V, $e = 0, yt = Ie.length; $e < yt; ++$e) {
                    if (ge = Ie[$e], ge.k == (Pa(), hx)) {
                      Wa(kn.c, ge);
                      continue;
                    }
                    for (T = d.b[ge.c.p][ge.p], ge.k == mv ? (T.b = 1, N(pt(ge, (Vi(), wp)), 12).j == (Rr(), bc) && (Un += T.a)) : (Fs = J0(ge, (Rr(), za)), Fs.dc() || !Doi(Fs, new o$a()) ? T.c = 1 : (R = J0(ge, bc), (R.dc() || !Doi(R, new s$a())) && (Ci += T.a))), U = new ja(Za(Dm(ge).a.Jc(), new M())); Cl(U);) P = N(Bc(U), 17), Ci += T.c, Un += T.b, js = P.d.i, qBr(d, T, js);
                    for (jt = g3(zt(Vt(C3, 1), da, 20, 0, [J0(ge, (Rr(), qa)), J0(ge, Ol)])), $r = new ja(new WOr(jt.a.length, jt.a)); Cl($r);) bi = N(Bc($r), 12), fn = N(pt(bi, (Vi(), MP)), 9), fn && (Ci += T.c, Un += T.b, qBr(d, T, fn));
                  }
                  for (ot = new Lt(kn); ot.a < ot.c.c.length;) for (ge = N(Rt(ot), 9), T = d.b[ge.c.p][ge.p], U = new ja(Za(Dm(ge).a.Jc(), new M())); Cl(U);) P = N(Bc(U), 17), Ci += T.c, Un += T.b, js = P.d.i, qBr(d, T, js);
                  kn.c.length = 0;
                }
                return m = Ci + Un, At = m == 0 ? Zg : (Ci - Un) / m, At >= _;
              }
              function YLg(d) {
                var m, _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa;
                for (kn = d.a, Un = 0, Ci = kn.length; Un < Ci; ++Un) {
                  for (fn = kn[Un], ie = Ph, ae = Ph, ot = new Lt(fn.e); ot.a < ot.c.c.length;) Ie = N(Rt(ot), 9), U = Ie.c ? Z0(Ie.c.a, Ie, 0) : -1, U > 0 ? (ge = N(Fr(Ie.c.a, U - 1), 9), js = pAe(d.b, Ie, ge), At = Ie.n.b - Ie.d.d - (ge.n.b + ge.o.b + ge.d.a + js)) : At = Ie.n.b - Ie.d.d, ie = l.Math.min(At, ie), U < Ie.c.a.c.length - 1 ? (ge = N(Fr(Ie.c.a, U + 1), 9), js = pAe(d.b, Ie, ge), jt = ge.n.b - ge.d.d - (Ie.n.b + Ie.o.b + Ie.d.a + js)) : jt = 2 * Ie.n.b, ae = l.Math.min(jt, ae);
                  for (J = Ph, P = !1, R = N(Fr(fn.e, 0), 9), oa = new Lt(R.j); oa.a < oa.c.c.length;) for (Fs = N(Rt(oa), 12), yt = R.n.b + Fs.n.b + Fs.a.b, T = new Lt(Fs.e); T.a < T.c.c.length;) _ = N(Rt(T), 17), bi = _.c, m = bi.i.n.b + bi.n.b + bi.a.b - yt, l.Math.abs(m) < l.Math.abs(J) && l.Math.abs(m) < (m < 0 ? ie : ae) && (J = m, P = !0);
                  for (V = N(Fr(fn.e, fn.e.c.length - 1), 9), $r = new Lt(V.j); $r.a < $r.c.c.length;) for (bi = N(Rt($r), 12), yt = V.n.b + bi.n.b + bi.a.b, T = new Lt(bi.g); T.a < T.c.c.length;) _ = N(Rt(T), 17), Fs = _.d, m = Fs.i.n.b + Fs.n.b + Fs.a.b - yt, l.Math.abs(m) < l.Math.abs(J) && l.Math.abs(m) < (m < 0 ? ie : ae) && (J = m, P = !0);
                  if (P && J != 0) for ($e = new Lt(fn.e); $e.a < $e.c.c.length;) Ie = N(Rt($e), 9), Ie.n.b += J;
                }
              }
              function XLg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa, Zo, Uc;
                for (kn = m, fn = new Tge(), Un = new Tge(), ae = Ige(kn, Ipi), T = new Bsc(d, _, fn, Un), Ifc(T.a, T.b, T.c, T.d, ae), J = ($r = fn.i, $r || (fn.i = new fAe(fn, fn.c))), Fs = J.Jc(); Fs.Ob();) for (js = N(Fs.Pb(), 170), R = N(Ip(fn, js), 22), yt = R.Jc(); yt.Ob();) if (ot = yt.Pb(), Ci = N(CAe(d.f, ot), 170), Ci) V = (!js.e && (js.e = new ha(Qm, js, 10, 9)), js.e), Pu(V, Ci);else throw U = PK(kn, yW), Ie = KCc + ot + YCc + U, $e = Ie + Tze, Gt(new nW($e));
                for (ie = (bi = Un.i, bi || (Un.i = new fAe(Un, Un.c))), Zo = ie.Jc(); Zo.Ob();) for (oa = N(Zo.Pb(), 170), P = N(Ip(Un, oa), 22), jt = P.Jc(); jt.Ob();) if (At = jt.Pb(), Ci = N(CAe(d.f, At), 170), Ci) ge = (!oa.g && (oa.g = new ha(Qm, oa, 9, 10)), oa.g), Pu(ge, Ci);else throw U = PK(kn, yW), Ie = KCc + At + YCc + U, $e = Ie + Tze, Gt(new nW($e));
                !_.b && (_.b = new ha(mu, _, 4, 7)), _.b.i != 0 && (!_.c && (_.c = new ha(mu, _, 5, 8)), _.c.i != 0) && (!_.b && (_.b = new ha(mu, _, 4, 7)), _.b.i <= 1 && (!_.c && (_.c = new ha(mu, _, 5, 8)), _.c.i <= 1)) && (!_.a && (_.a = new Bi(Qm, _, 6, 6)), _.a).i == 1 && (Uc = N(En((!_.a && (_.a = new Bi(Qm, _, 6, 6)), _.a), 0), 170), !Uli(Uc) && !$li(Uc) && (gdn(Uc, N(En((!_.b && (_.b = new ha(mu, _, 4, 7)), _.b), 0), 84)), fdn(Uc, N(En((!_.c && (_.c = new ha(mu, _, 5, 8)), _.c), 0), 84))));
              }
              function ZLg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt;
                if (T = new vr(), R = Ph, P = Ph, U = Ph, _) for (R = d.f.a, yt = new Lt(m.j); yt.a < yt.c.c.length;) for (ot = N(Rt(yt), 12), J = new Lt(ot.g); J.a < J.c.c.length;) V = N(Rt(J), 17), V.a.b != 0 && (ae = N(HVe(V.a), 8), ae.a < R && (P = R - ae.a, U = Ph, T.c.length = 0, R = ae.a), ae.a <= R && (Wa(T.c, V), V.a.b > 1 && (U = l.Math.min(U, l.Math.abs(N(gI(V.a, 1), 8).b - ae.b)))));else for (yt = new Lt(m.j); yt.a < yt.c.c.length;) for (ot = N(Rt(yt), 12), J = new Lt(ot.e); J.a < J.c.c.length;) V = N(Rt(J), 17), V.a.b != 0 && (Ie = N(j9(V.a), 8), Ie.a > R && (P = Ie.a - R, U = Ph, T.c.length = 0, R = Ie.a), Ie.a >= R && (Wa(T.c, V), V.a.b > 1 && (U = l.Math.min(U, l.Math.abs(N(gI(V.a, V.a.b - 2), 8).b - Ie.b)))));
                if (T.c.length != 0 && P > m.o.a / 2 && U > m.o.b / 2) {
                  for ($e = new fI(), X0($e, m), d_($e, (Rr(), qa)), $e.n.a = m.o.a / 2, jt = new fI(), X0(jt, m), d_(jt, Ol), jt.n.a = m.o.a / 2, jt.n.b = m.o.b, J = new Lt(T); J.a < J.c.c.length;) V = N(Rt(J), 17), _ ? (ie = N(tai(V.a), 8), At = V.a.b == 0 ? D7(V.d) : N(HVe(V.a), 8), At.b >= ie.b ? oS(V, jt) : oS(V, $e)) : (ie = N(Gug(V.a), 8), At = V.a.b == 0 ? D7(V.c) : N(j9(V.a), 8), At.b >= ie.b ? $b(V, jt) : $b(V, $e)), ge = N(pt(V, (Cr(), mC)), 78), ge && hwe(ge, ie, !0);
                  m.n.a = R - m.o.a / 2;
                }
              }
              function QLg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie;
                for (V = Lu(d.b, 0); V.b != V.d.c;) if (U = N(Du(V), 40), !Eo(U.c, Epn)) for (ie = EEg(U, d), m == (wv(), gC) || m == jC ? k_(ie, new NHa()) : k_(ie, new HHa()), J = ie.c.length, T = 0; T < J; T++) ae = (Bo(T, ie.c.length), N(ie.c[T], 65)).c, Eo(ae.c, "n11"), !(is(ts(pt(U, (Sm(), Yqr)))) && !xhc((Bo(T, ie.c.length), N(ie.c[T], 65)), d)) && (R = J == 1 ? .5 : (T + 1) / (J + 1), m == gC ? (P = jn(Zn(pt(U, vU))), Ie = U.e.b + U.f.b * R, cAe((Bo(T, ie.c.length), N(ie.c[T], 65)).a, new sr(l.Math.min(P, U.e.a - _), Ie)), cAe((Bo(T, ie.c.length), N(ie.c[T], 65)).a, new sr(U.e.a, Ie))) : m == jC ? (P = jn(Zn(pt(U, a6))) + _, Ie = U.e.b + U.f.b * R, cAe((Bo(T, ie.c.length), N(ie.c[T], 65)).a, new sr(P, Ie)), cAe((Bo(T, ie.c.length), N(ie.c[T], 65)).a, new sr(U.e.a + U.f.a, Ie))) : m == E3 ? (P = jn(Zn(pt(U, vU))), ge = U.e.a + U.f.a * R, cAe((Bo(T, ie.c.length), N(ie.c[T], 65)).a, new sr(ge, l.Math.min(U.e.b - _, P))), cAe((Bo(T, ie.c.length), N(ie.c[T], 65)).a, new sr(ge, U.e.b))) : (P = jn(Zn(pt(U, a6))) + _, ge = U.e.a + U.f.a * R, cAe((Bo(T, ie.c.length), N(ie.c[T], 65)).a, new sr(ge, P)), cAe((Bo(T, ie.c.length), N(ie.c[T], 65)).a, new sr(ge, U.e.b + U.f.b))));
              }
              function TNt(d, m, _, T, R, P, U, V, J) {
                var ie, ae, ge, Ie, $e, ot, yt;
                switch ($e = _, ae = new F7(J), wK(ae, (Pa(), mv)), Ei(ae, (Vi(), Tjr), U), Ei(ae, (Cr(), mf), (wb(), SI)), yt = jn(Zn(d.mf(Ywe))), Ei(ae, Ywe, yt), ge = new fI(), X0(ge, ae), m != J7 && m != Cre || (T >= 0 ? $e = IBe(V) : $e = KLt(IBe(V)), d.of(qze, $e)), ie = new Jb(), Ie = !1, d.nf(pfe) ? (XOr(ie, N(d.mf(pfe), 8)), Ie = !0) : mag(ie, U.a / 2, U.b / 2), $e.g) {
                  case 4:
                    Ei(ae, t1, (r2(), ZK)), Ei(ae, Xmn, (ile(), cRe)), ae.o.b = U.b, yt < 0 && (ae.o.a = -yt), d_(ge, (Rr(), bc)), Ie || (ie.a = U.a), ie.a -= U.a;
                    break;
                  case 2:
                    Ei(ae, t1, (r2(), Tle)), Ei(ae, Xmn, (ile(), Uze)), ae.o.b = U.b, yt < 0 && (ae.o.a = -yt), d_(ge, (Rr(), za)), Ie || (ie.a = 0);
                    break;
                  case 1:
                    Ei(ae, wle, (OK(), uRe)), ae.o.a = U.a, yt < 0 && (ae.o.b = -yt), d_(ge, (Rr(), Ol)), Ie || (ie.b = U.b), ie.b -= U.b;
                    break;
                  case 3:
                    Ei(ae, wle, (OK(), o5e)), ae.o.a = U.a, yt < 0 && (ae.o.b = -yt), d_(ge, (Rr(), qa)), Ie || (ie.b = 0);
                }
                if (XOr(ge.n, ie), Ei(ae, pfe, ie), m == Lle || m == uV || m == SI) {
                  if (ot = 0, m == Lle && d.nf(NJ)) switch ($e.g) {
                    case 1:
                    case 2:
                      ot = N(d.mf(NJ), 15).a;
                      break;
                    case 3:
                    case 4:
                      ot = -N(d.mf(NJ), 15).a;
                  } else switch ($e.g) {
                    case 4:
                    case 2:
                      ot = P.b, m == uV && (ot /= R.b);
                      break;
                    case 1:
                    case 3:
                      ot = P.a, m == uV && (ot /= R.a);
                  }
                  Ei(ae, lfe, ot);
                }
                return Ei(ae, Q1, $e), ae;
              }
              function JLg() {
                y2r();
                function d(T) {
                  var R = this;
                  this.dispatch = function (P) {
                    var U = P.data;
                    switch (U.cmd) {
                      case "algorithms":
                        var V = j9r(($o(), new kVe(new TK(Ole.b))));
                        T.postMessage({
                          id: U.id,
                          data: V
                        });
                        break;
                      case "categories":
                        var J = j9r(($o(), new kVe(new TK(Ole.c))));
                        T.postMessage({
                          id: U.id,
                          data: J
                        });
                        break;
                      case "options":
                        var ie = j9r(($o(), new kVe(new TK(Ole.d))));
                        T.postMessage({
                          id: U.id,
                          data: ie
                        });
                        break;
                      case "register":
                        EDg(U.algorithms), T.postMessage({
                          id: U.id
                        });
                        break;
                      case "layout":
                        bDg(U.graph, U.layoutOptions || {}, U.options || {}), T.postMessage({
                          id: U.id,
                          data: U.graph
                        });
                        break;
                    }
                  }, this.saveDispatch = function (P) {
                    try {
                      R.dispatch(P);
                    } catch (U) {
                      T.postMessage({
                        id: P.data.id,
                        error: U
                      });
                    }
                  };
                }
                function m(T) {
                  var R = this;
                  this.dispatcher = new d({
                    postMessage: function (P) {
                      R.onmessage({
                        data: P
                      });
                    }
                  }), this.postMessage = function (P) {
                    setTimeout(function () {
                      R.dispatcher.saveDispatch({
                        data: P
                      });
                    }, 0);
                  };
                }
                if (typeof document === Vdi && typeof self !== Vdi) {
                  var _ = new d(self);
                  self.onmessage = _.saveDispatch;
                } else typeof o !== Vdi && o.exports && (Object.defineProperty(a, "__esModule", {
                  value: !0
                }), o.exports = {
                  default: m,
                  Worker: m
                });
              }
              function adi(d, m, _, T, R, P, U) {
                var V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa, Zo, Uc, Iu, Ng;
                for (yt = 0, oa = 0, ie = new Lt(d.b); ie.a < ie.c.c.length;) J = N(Rt(ie), 167), J.c && oSc(J.c), yt = l.Math.max(yt, cD(J)), oa += cD(J) * t2(J);
                for (At = oa / d.b.c.length, Fs = mCg(d.b, At), oa += d.b.c.length * Fs, yt = l.Math.max(yt, l.Math.sqrt(oa * U)) + _.b, Iu = _.b, Ng = _.d, $e = 0, ge = _.b + _.c, js = new im(), Bd(js, zi(0)), bi = new im(), ae = new Hb(d.b, 0), ot = null, V = new vr(); ae.b < ae.d.gc();) J = (gl(ae.b < ae.d.gc()), N(ae.d.Xb(ae.c = ae.b++), 167)), Uc = cD(J), Ie = t2(J), Iu + Uc > yt && (P && (FS(bi, $e), FS(js, zi(ae.b - 1)), fr(d.d, ot), V.c.length = 0), Iu = _.b, Ng += $e + m, $e = 0, ge = l.Math.max(ge, _.b + _.c + Uc)), Wa(V.c, J), Amc(J, Iu, Ng), ge = l.Math.max(ge, Iu + Uc + _.c), $e = l.Math.max($e, Ie), Iu += Uc + m, ot = J;
                if (Qv(d.a, V), fr(d.d, N(Fr(V, V.c.length - 1), 167)), ge = l.Math.max(ge, T), Zo = Ng + $e + _.a, Zo < R && ($e += R - Zo, Zo = R), P) for (Iu = _.b, ae = new Hb(d.b, 0), FS(js, zi(d.b.c.length)), $r = Lu(js, 0), fn = N(Du($r), 15).a, FS(bi, $e), Ci = Lu(bi, 0), Un = 0; ae.b < ae.d.gc();) ae.b == fn && (Iu = _.b, Un = jn(Zn(Du(Ci))), fn = N(Du($r), 15).a), J = (gl(ae.b < ae.d.gc()), N(ae.d.Xb(ae.c = ae.b++), 167)), amc(J, Un), ae.b == fn && (jt = ge - Iu - _.c, kn = cD(J), cmc(J, jt), Apc(J, (jt - kn) / 2, 0)), Iu += cD(J) + m;
                return new sr(ge, Zo);
              }
              function eNg(d) {
                d.N || (d.N = !0, d.b = q1(d, 0), df(d.b, 0), df(d.b, 1), df(d.b, 2), d.bb = q1(d, 1), df(d.bb, 0), df(d.bb, 1), d.fb = q1(d, 2), df(d.fb, 3), df(d.fb, 4), $m(d.fb, 5), d.qb = q1(d, 3), df(d.qb, 0), $m(d.qb, 1), $m(d.qb, 2), df(d.qb, 3), df(d.qb, 4), $m(d.qb, 5), df(d.qb, 6), d.a = Ch(d, 4), d.c = Ch(d, 5), d.d = Ch(d, 6), d.e = Ch(d, 7), d.f = Ch(d, 8), d.g = Ch(d, 9), d.i = Ch(d, 10), d.j = Ch(d, 11), d.k = Ch(d, 12), d.n = Ch(d, 13), d.o = Ch(d, 14), d.p = Ch(d, 15), d.q = Ch(d, 16), d.s = Ch(d, 17), d.r = Ch(d, 18), d.t = Ch(d, 19), d.u = Ch(d, 20), d.v = Ch(d, 21), d.w = Ch(d, 22), d.B = Ch(d, 23), d.A = Ch(d, 24), d.C = Ch(d, 25), d.D = Ch(d, 26), d.F = Ch(d, 27), d.G = Ch(d, 28), d.H = Ch(d, 29), d.J = Ch(d, 30), d.I = Ch(d, 31), d.K = Ch(d, 32), d.M = Ch(d, 33), d.L = Ch(d, 34), d.P = Ch(d, 35), d.Q = Ch(d, 36), d.R = Ch(d, 37), d.S = Ch(d, 38), d.T = Ch(d, 39), d.U = Ch(d, 40), d.V = Ch(d, 41), d.X = Ch(d, 42), d.W = Ch(d, 43), d.Y = Ch(d, 44), d.Z = Ch(d, 45), d.$ = Ch(d, 46), d._ = Ch(d, 47), d.ab = Ch(d, 48), d.cb = Ch(d, 49), d.db = Ch(d, 50), d.eb = Ch(d, 51), d.gb = Ch(d, 52), d.hb = Ch(d, 53), d.ib = Ch(d, 54), d.jb = Ch(d, 55), d.kb = Ch(d, 56), d.lb = Ch(d, 57), d.mb = Ch(d, 58), d.nb = Ch(d, 59), d.ob = Ch(d, 60), d.pb = Ch(d, 61));
              }
              function tNg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un;
                if (fn = 0, m.f.a == 0) for (At = new Lt(d); At.a < At.c.c.length;) ot = N(Rt(At), 9), fn = l.Math.max(fn, ot.n.a + ot.o.a + ot.d.c);else fn = m.f.a - m.c.a;
                for (fn -= m.c.a, yt = new Lt(d); yt.a < yt.c.c.length;) {
                  switch (ot = N(Rt(yt), 9), aut(ot.n, fn - ot.o.a), VFr(ot.f), sgc(ot), (ot.q ? ot.q : ($o(), $o(), iV))._b((Cr(), Zwe)) && aut(N(pt(ot, Zwe), 8), fn - ot.o.a), N(pt(ot, wW), 256).g) {
                    case 1:
                      Ei(ot, wW, (Yj(), Y2t));
                      break;
                    case 2:
                      Ei(ot, wW, (Yj(), K2t));
                  }
                  for (jt = ot.o, Un = new Lt(ot.j); Un.a < Un.c.c.length;) {
                    for (kn = N(Rt(Un), 12), aut(kn.n, jt.a - kn.o.a), aut(kn.a, kn.o.a), d_(kn, Odc(kn.j)), U = N(pt(kn, NJ), 15), U && Ei(kn, NJ, zi(-U.a)), P = new Lt(kn.g); P.a < P.c.c.length;) {
                      for (R = N(Rt(P), 17), T = Lu(R.a, 0); T.b != T.d.c;) _ = N(Du(T), 8), _.a = fn - _.a;
                      if (ie = N(pt(R, mC), 78), ie) for (J = Lu(ie, 0); J.b != J.d.c;) V = N(Du(J), 8), V.a = fn - V.a;
                      for (Ie = new Lt(R.b); Ie.a < Ie.c.c.length;) ae = N(Rt(Ie), 70), aut(ae.n, fn - ae.o.a);
                    }
                    for ($e = new Lt(kn.f); $e.a < $e.c.c.length;) ae = N(Rt($e), 70), aut(ae.n, kn.o.a - ae.o.a);
                  }
                  for (ot.k == (Pa(), mv) && (Ei(ot, (Vi(), Q1), Odc(N(pt(ot, Q1), 64))), r1g(ot)), ge = new Lt(ot.b); ge.a < ge.c.c.length;) ae = N(Rt(ge), 70), sgc(ae), aut(ae.n, jt.a - ae.o.a);
                }
              }
              function nNg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un;
                if (fn = 0, m.f.b == 0) for (At = new Lt(d); At.a < At.c.c.length;) ot = N(Rt(At), 9), fn = l.Math.max(fn, ot.n.b + ot.o.b + ot.d.a);else fn = m.f.b - m.c.b;
                for (fn -= m.c.b, yt = new Lt(d); yt.a < yt.c.c.length;) {
                  switch (ot = N(Rt(yt), 9), out(ot.n, fn - ot.o.b), qFr(ot.f), ogc(ot), (ot.q ? ot.q : ($o(), $o(), iV))._b((Cr(), Zwe)) && out(N(pt(ot, Zwe), 8), fn - ot.o.b), N(pt(ot, wW), 256).g) {
                    case 3:
                      Ei(ot, wW, (Yj(), zgn));
                      break;
                    case 4:
                      Ei(ot, wW, (Yj(), Ygn));
                  }
                  for (jt = ot.o, Un = new Lt(ot.j); Un.a < Un.c.c.length;) {
                    for (kn = N(Rt(Un), 12), out(kn.n, jt.b - kn.o.b), out(kn.a, kn.o.b), d_(kn, Fdc(kn.j)), U = N(pt(kn, NJ), 15), U && Ei(kn, NJ, zi(-U.a)), P = new Lt(kn.g); P.a < P.c.c.length;) {
                      for (R = N(Rt(P), 17), T = Lu(R.a, 0); T.b != T.d.c;) _ = N(Du(T), 8), _.b = fn - _.b;
                      if (ie = N(pt(R, mC), 78), ie) for (J = Lu(ie, 0); J.b != J.d.c;) V = N(Du(J), 8), V.b = fn - V.b;
                      for (Ie = new Lt(R.b); Ie.a < Ie.c.c.length;) ae = N(Rt(Ie), 70), out(ae.n, fn - ae.o.b);
                    }
                    for ($e = new Lt(kn.f); $e.a < $e.c.c.length;) ae = N(Rt($e), 70), out(ae.n, kn.o.b - ae.o.b);
                  }
                  for (ot.k == (Pa(), mv) && (Ei(ot, (Vi(), Q1), Fdc(N(pt(ot, Q1), 64))), Fyg(ot)), ge = new Lt(ot.b); ge.a < ge.c.c.length;) ae = N(Rt(ge), 70), ogc(ae), out(ae.n, jt.b - ae.o.b);
                }
              }
              function iNg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa, Zo, Uc, Iu;
                for (fn = new Hb(d.b, 0), ae = m.Jc(), ot = 0, ie = N(ae.Pb(), 15).a, Ci = 0, _ = new Qf(), $r = new $j(); fn.b < fn.d.gc();) {
                  for (jt = (gl(fn.b < fn.d.gc()), N(fn.d.Xb(fn.c = fn.b++), 25)), Un = new Lt(jt.a); Un.a < Un.c.c.length;) {
                    for (kn = N(Rt(Un), 9), $e = new ja(Za(Dm(kn).a.Jc(), new M())); Cl($e);) ge = N(Bc($e), 17), $r.a.yc(ge, $r);
                    for (Ie = new ja(Za(Nf(kn).a.Jc(), new M())); Cl(Ie);) ge = N(Bc(Ie), 17), $r.a.Ac(ge) != null;
                  }
                  if (ot + 1 == ie) {
                    for (R = new hI(d), Gke(fn, R), P = new hI(d), Gke(fn, P), Fs = $r.a.ec().Jc(); Fs.Ob();) js = N(Fs.Pb(), 17), _.a._b(js) || (++Ci, _.a.yc(js, _)), U = new F7(d), Ei(U, (Cr(), mf), (wb(), cKe)), w_(U, R), wK(U, (Pa(), z7)), yt = new fI(), X0(yt, U), d_(yt, (Rr(), za)), oa = new fI(), X0(oa, U), d_(oa, bc), T = new F7(d), Ei(T, mf, cKe), w_(T, P), wK(T, z7), At = new fI(), X0(At, T), d_(At, za), Zo = new fI(), X0(Zo, T), d_(Zo, bc), bi = new Cge(), oS(bi, js.c), $b(bi, yt), Ei(bi, (Vi(), km), N(pt(js, km), 15)), Iu = new Cge(), oS(Iu, oa), $b(Iu, At), Ei(Iu, km, N(pt(js, km), 15)), oS(js, Zo), V = new _Br(U, T, bi, Iu, js), Ei(U, afe, V), Ei(T, afe, V), Uc = bi.c.i, Uc.k == z7 && (J = N(pt(Uc, afe), 317), J.d = V, V.g = J);
                    if (ae.Ob()) ie = N(ae.Pb(), 15).a;else break;
                  }
                  ++ot;
                }
                return zi(Ci);
              }
              function rNg(d) {
                var m, _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At;
                for (yt = new vr(), Ie = new Lt(d.d.b); Ie.a < Ie.c.c.length;) for (ge = N(Rt(Ie), 25), ot = new Lt(ge.a); ot.a < ot.c.c.length;) {
                  for ($e = N(Rt(ot), 9), R = N(Da(d.f, $e), 60), J = new ja(Za(Dm($e).a.Jc(), new M())); Cl(J);) if (U = N(Bc(J), 17), T = Lu(U.a, 0), ie = !0, ae = null, T.b != T.d.c) {
                    for (m = N(Du(T), 8), _ = null, U.c.j == (Rr(), qa) && (At = new eht(m, new sr(m.a, R.d.d), R, U), At.f.a = !0, At.a = U.c, Wa(yt.c, At)), U.c.j == Ol && (At = new eht(m, new sr(m.a, R.d.d + R.d.a), R, U), At.f.d = !0, At.a = U.c, Wa(yt.c, At)); T.b != T.d.c;) _ = N(Du(T), 8), a5r(m.b, _.b) || (ae = new eht(m, _, null, U), Wa(yt.c, ae), ie && (ie = !1, _.b < R.d.d ? ae.f.a = !0 : _.b > R.d.d + R.d.a ? ae.f.d = !0 : (ae.f.d = !0, ae.f.a = !0))), T.b != T.d.c && (m = _);
                    ae && (P = N(Da(d.f, U.d.i), 60), m.b < P.d.d ? ae.f.a = !0 : m.b > P.d.d + P.d.a ? ae.f.d = !0 : (ae.f.d = !0, ae.f.a = !0));
                  }
                  for (V = new ja(Za(Nf($e).a.Jc(), new M())); Cl(V);) U = N(Bc(V), 17), U.a.b != 0 && (m = N(j9(U.a), 8), U.d.j == (Rr(), qa) && (At = new eht(m, new sr(m.a, R.d.d), R, U), At.f.a = !0, At.a = U.d, Wa(yt.c, At)), U.d.j == Ol && (At = new eht(m, new sr(m.a, R.d.d + R.d.a), R, U), At.f.d = !0, At.a = U.d, Wa(yt.c, At)));
                }
                return yt;
              }
              function sNg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie;
                for (J = new vr(), ge = m.length, U = z5r(_), ie = 0; ie < ge; ++ie) {
                  switch (ae = BOr(m, cM(61), ie), T = Ayg(U, (ty(ie, ae, m.length), m.substr(ie, ae - ie))), R = zci(T), P = R.hk().ti(), Fy(m, ++ae)) {
                    case 39:
                      {
                        V = UVe(m, 39, ++ae), fr(J, new yln(T, Nai((ty(ae, V, m.length), m.substr(ae, V - ae)), P, R))), ie = V + 1;
                        break;
                      }
                    case 34:
                      {
                        V = UVe(m, 34, ++ae), fr(J, new yln(T, Nai((ty(ae, V, m.length), m.substr(ae, V - ae)), P, R))), ie = V + 1;
                        break;
                      }
                    case 91:
                      {
                        Ie = new vr(), fr(J, new yln(T, Ie));
                        e: for (;;) {
                          switch (Fy(m, ++ae)) {
                            case 39:
                              {
                                V = UVe(m, 39, ++ae), fr(Ie, Nai((ty(ae, V, m.length), m.substr(ae, V - ae)), P, R)), ae = V + 1;
                                break;
                              }
                            case 34:
                              {
                                V = UVe(m, 34, ++ae), fr(Ie, Nai((ty(ae, V, m.length), m.substr(ae, V - ae)), P, R)), ae = V + 1;
                                break;
                              }
                            case 110:
                              {
                                if (++ae, m.indexOf("ull", ae) == ae) Ie.c.push(null);else throw Gt(new z0(UCc));
                                ae += 3;
                                break;
                              }
                          }
                          if (ae < ge) switch (Qa(ae, m.length), m.charCodeAt(ae)) {
                            case 44:
                              break;
                            case 93:
                              break e;
                            default:
                              throw Gt(new z0("Expecting , or ]"));
                          } else break;
                        }
                        ie = ae + 1;
                        break;
                      }
                    case 110:
                      {
                        if (++ae, m.indexOf("ull", ae) == ae) fr(J, new yln(T, null));else throw Gt(new z0(UCc));
                        ie = ae + 3;
                        break;
                      }
                  }
                  if (ie < ge) {
                    if (Qa(ie, m.length), m.charCodeAt(ie) != 44) throw Gt(new z0("Expecting ,"));
                  } else break;
                }
                return jxg(d, J, _);
              }
              function oNg(d) {
                var m, _, T, R, P;
                switch (m = d.c, P = null, m) {
                  case 6:
                    return d.Cm();
                  case 13:
                    return d.Dm();
                  case 23:
                    return d.um();
                  case 22:
                    return d.zm();
                  case 18:
                    return d.wm();
                  case 8:
                    Kh(d), P = (Xh(), ZXr);
                    break;
                  case 9:
                    return d.cm(!0);
                  case 19:
                    return d.dm();
                  case 10:
                    switch (d.a) {
                      case 100:
                      case 68:
                      case 119:
                      case 87:
                      case 115:
                      case 83:
                        return P = d.bm(d.a), Kh(d), P;
                      case 101:
                      case 102:
                      case 110:
                      case 114:
                      case 116:
                      case 117:
                      case 118:
                      case 120:
                        _ = d.am(), _ < dk ? P = (Xh(), Xh(), ++gf, new Gj(0, _)) : P = Rrc(A9r(_));
                        break;
                      case 99:
                        return d.mm();
                      case 67:
                        return d.hm();
                      case 105:
                        return d.pm();
                      case 73:
                        return d.im();
                      case 103:
                        return d.nm();
                      case 88:
                        return d.jm();
                      case 49:
                      case 50:
                      case 51:
                      case 52:
                      case 53:
                      case 54:
                      case 55:
                      case 56:
                      case 57:
                        return d.em();
                      case 80:
                      case 112:
                        if (P = M4r(d, d.a), !P) throw Gt(new hd(Sd((ed(), Dpi))));
                        break;
                      default:
                        P = Gic(d.a);
                    }
                    Kh(d);
                    break;
                  case 0:
                    if (d.a == 93 || d.a == 123 || d.a == 125) throw Gt(new hd(Sd((ed(), RHr))));
                    P = Gic(d.a), T = d.a, Kh(d), (T & 64512) == ONt && d.c == 0 && (d.a & 64512) == 56320 && (R = gi(A3, gW, 30, 2, 15, 1), R[0] = T & Cv, R[1] = d.a & Cv, P = vai(Rrc(t5(R, 0, R.length)), 0), Kh(d));
                    break;
                  default:
                    throw Gt(new hd(Sd((ed(), RHr))));
                }
                return P;
              }
              function aNg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa, Zo;
                for (Fs = new im(), bi = new im(), At = -1, J = new Lt(d); J.a < J.c.c.length;) {
                  for (U = N(Rt(J), 132), U.s = At--, ae = 0, kn = 0, P = new Lt(U.t); P.a < P.c.c.length;) T = N(Rt(P), 273), kn += T.c;
                  for (R = new Lt(U.i); R.a < R.c.c.length;) T = N(Rt(R), 273), ae += T.c;
                  U.n = ae, U.u = kn, kn == 0 ? Xg(bi, U, bi.c.b, bi.c) : ae == 0 && Xg(Fs, U, Fs.c.b, Fs.c);
                }
                for (Zo = Bun(d), ge = d.c.length, yt = ge + 1, jt = ge - 1, $e = new vr(); Zo.a.gc() != 0;) {
                  for (; bi.b != 0;) Ci = (gl(bi.b != 0), N(m3(bi, bi.a.a), 132)), Zo.a.Ac(Ci) != null, Ci.s = jt--, Q4r(Ci, Fs, bi);
                  for (; Fs.b != 0;) $r = (gl(Fs.b != 0), N(m3(Fs, Fs.a.a), 132)), Zo.a.Ac($r) != null, $r.s = yt++, Q4r($r, Fs, bi);
                  for (ot = Gb, ie = Zo.a.ec().Jc(); ie.Ob();) U = N(ie.Pb(), 132), fn = U.u - U.n, fn >= ot && (fn > ot && ($e.c.length = 0, ot = fn), Wa($e.c, U));
                  $e.c.length != 0 && (Ie = N(Fr($e, nhn(m, $e.c.length)), 132), Zo.a.Ac(Ie) != null, Ie.s = yt++, Q4r(Ie, Fs, bi), $e.c.length = 0);
                }
                for (Un = d.c.length + 1, V = new Lt(d); V.a < V.c.c.length;) U = N(Rt(V), 132), U.s < ge && (U.s += Un);
                for (js = new Lt(d); js.a < js.c.c.length;) for ($r = N(Rt(js), 132), _ = new Hb($r.t, 0); _.b < _.d.gc();) T = (gl(_.b < _.d.gc()), N(_.d.Xb(_.c = _.b++), 273)), oa = T.b, $r.s > oa.s && (HL(_), oM(oa.i, T), T.c > 0 && (T.a = oa, fr(oa.t, T), T.b = $r, fr($r.i, T)));
              }
              function DSc(d, m, _, T, R) {
                var P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa, Zo;
                for (yt = new iA(m.b), Un = new iA(m.b), Ie = new iA(m.b), js = new iA(m.b), At = new iA(m.b), $r = Lu(m, 0); $r.b != $r.d.c;) for (Ci = N(Du($r), 12), V = new Lt(Ci.g); V.a < V.c.c.length;) if (P = N(Rt(V), 17), P.c.i == P.d.i) {
                  if (Ci.j == P.d.j) {
                    Wa(js.c, P);
                    continue;
                  } else if (Ci.j == (Rr(), qa) && P.d.j == Ol) {
                    Wa(At.c, P);
                    continue;
                  }
                }
                for (J = new Lt(At); J.a < J.c.c.length;) P = N(Rt(J), 17), MRg(d, P, _, T, (Rr(), bc));
                for (U = new Lt(js); U.a < U.c.c.length;) P = N(Rt(U), 17), Fs = new F7(d), wK(Fs, (Pa(), hx)), Ei(Fs, (Cr(), mf), (wb(), SI)), Ei(Fs, (Vi(), wp), P), oa = new fI(), Ei(oa, wp, P.d), d_(oa, (Rr(), za)), X0(oa, Fs), Zo = new fI(), Ei(Zo, wp, P.c), d_(Zo, bc), X0(Zo, Fs), Ei(P.c, MP, Fs), Ei(P.d, MP, Fs), oS(P, null), $b(P, null), Wa(_.c, Fs), Ei(Fs, Ymn, zi(2));
                for (bi = Lu(m, 0); bi.b != bi.d.c;) Ci = N(Du(bi), 12), ie = Ci.e.c.length > 0, jt = Ci.g.c.length > 0, ie && jt ? Wa(Ie.c, Ci) : ie ? Wa(yt.c, Ci) : jt && Wa(Un.c, Ci);
                for (ot = new Lt(yt); ot.a < ot.c.c.length;) $e = N(Rt(ot), 12), fr(R, VUr(d, $e, null, _));
                for (kn = new Lt(Un); kn.a < kn.c.c.length;) fn = N(Rt(kn), 12), fr(R, VUr(d, null, fn, _));
                for (ge = new Lt(Ie); ge.a < ge.c.c.length;) ae = N(Rt(ge), 12), fr(R, VUr(d, ae, ae, _));
              }
              function cdi(d) {
                var m, _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn;
                for (Ie = Zg, $e = Zg, ae = 0, ge = 0, J = new vr(), V = new el((!d.b && (d.b = new Bi(gv, d, 12, 3)), d.b)); V.e != V.i.gc();) P = N(ll(V), 85), J = g3(zt(Vt(C3, 1), da, 20, 0, [J, (!P.n && (P.n = new Bi(i1, P, 1, 7)), P.n)]));
                for (kn = Vj(g3(zt(Vt(C3, 1), da, 20, 0, [(!d.n && (d.n = new Bi(i1, d, 1, 7)), d.n), (!d.a && (d.a = new Bi(vd, d, 10, 11)), d.a), J]))); Cl(kn);) fn = N(Bc(kn), 276), ie = N(fn.mf((Dd(), nKe)), 140), Ie > fn.mh() - ie.b && (Ie = fn.mh() - ie.b), $e > fn.nh() - ie.d && ($e = fn.nh() - ie.d), ae < fn.mh() + fn.lh() + ie.c && (ae = fn.mh() + fn.lh() + ie.c), ge < fn.nh() + fn.kh() + ie.a && (ge = fn.nh() + fn.kh() + ie.a);
                for (U = new el((!d.b && (d.b = new Bi(gv, d, 12, 3)), d.b)); U.e != U.i.gc();) for (P = N(ll(U), 85), jt = new el((!P.a && (P.a = new Bi(Qm, P, 6, 6)), P.a)); jt.e != jt.i.gc();) for (At = N(ll(jt), 170), ot = At.j, T = At.b, yt = At.k, R = At.c, Ie = l.Math.min(Ie, ot), Ie = l.Math.min(Ie, T), ae = l.Math.max(ae, ot), ae = l.Math.max(ae, T), $e = l.Math.min($e, yt), $e = l.Math.min($e, R), ge = l.Math.max(ge, yt), ge = l.Math.max(ge, R), _ = new el((!At.a && (At.a = new kv(FO, At, 5)), At.a)); _.e != _.i.gc();) m = N(ll(_), 372), Ie = l.Math.min(Ie, m.a), ae = l.Math.max(ae, m.a), $e = l.Math.min($e, m.b), ge = l.Math.max(ge, m.b);
                Gp(d, (Dd(), sCe), ae - Ie), Gp(d, rCe, ge - $e);
              }