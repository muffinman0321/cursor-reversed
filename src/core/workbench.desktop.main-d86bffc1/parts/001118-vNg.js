function vNg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa, Zo, Uc, Iu, Ng, NP, fC, BO;
                for (_.Tg("Greedy cycle removal", 1), d.b = m, kn = m.a, BO = kn.c.length, d.a = gi(nd, lh, 30, BO, 15, 1), d.d = gi(nd, lh, 30, BO, 15, 1), d.c = gi(nd, lh, 30, BO, 15, 1), ie = 0, jt = new Lt(kn); jt.a < jt.c.c.length;) {
                  for (yt = N(Rt(jt), 9), yt.p = ie, Fs = new Lt(yt.j); Fs.a < Fs.c.c.length;) {
                    for (bi = N(Rt(Fs), 12), V = new Lt(bi.e); V.a < V.c.c.length;) T = N(Rt(V), 17), T.c.i != yt && (Uc = N(pt(T, (Cr(), zze)), 15).a, d.a[ie] += Uc > 0 ? Uc + 1 : 1);
                    for (U = new Lt(bi.g); U.a < U.c.c.length;) T = N(Rt(U), 17), T.d.i != yt && (Uc = N(pt(T, (Cr(), zze)), 15).a, d.d[ie] += Uc > 0 ? Uc + 1 : 1);
                  }
                  d.d[ie] == 0 ? Bd(d.f, yt) : d.a[ie] == 0 && Bd(d.g, yt), ++ie;
                }
                for (ot = -1, $e = 1, ge = new vr(), d.e = N(pt(m, (Vi(), h5e)), 234); BO > 0;) {
                  for (; d.f.b != 0;) Ng = N(tai(d.f), 9), d.c[Ng.p] = ot--, RUr(d, Ng), --BO;
                  for (; d.g.b != 0;) NP = N(tai(d.g), 9), d.c[NP.p] = $e++, RUr(d, NP), --BO;
                  if (BO > 0) {
                    for (Ie = Gb, fn = new Lt(kn); fn.a < fn.c.c.length;) yt = N(Rt(fn), 9), d.c[yt.p] == 0 && (Un = d.d[yt.p] - d.a[yt.p], Un >= Ie && (Un > Ie && (ge.c.length = 0, Ie = Un), Wa(ge.c, yt)));
                    ae = d.qg(ge), d.c[ae.p] = $e++, RUr(d, ae), --BO;
                  }
                }
                for (Iu = kn.c.length + 1, ie = 0; ie < kn.c.length; ie++) d.c[ie] < 0 && (d.c[ie] += Iu);
                for (At = new Lt(kn); At.a < At.c.c.length;) for (yt = N(Rt(At), 9), Zo = Lac(yt.j), $r = Zo, js = 0, oa = $r.length; js < oa; ++js) for (bi = $r[js], Ci = cW(bi.g), R = Ci, P = 0, J = R.length; P < J; ++P) T = R[P], fC = T.d.i.p, d.c[yt.p] > d.c[fC] && (IJ(T, !0), Ei(m, c5e, (Ca(), !0)));
                d.a = null, d.d = null, d.c = null, n2(d.g), n2(d.f), _.Ug();
              }
              function BSc(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi;
                for (Ci = N(En((!d.a && (d.a = new Bi(Qm, d, 6, 6)), d.a), 0), 170), ae = new $L(), Un = new Xl(), bi = Zbc(Ci), lM(Un.f, Ci, bi), Ie = new Xl(), T = new im(), ot = Vj(g3(zt(Vt(C3, 1), da, 20, 0, [(!m.d && (m.d = new ha(gv, m, 8, 5)), m.d), (!m.e && (m.e = new ha(gv, m, 7, 4)), m.e)]))); Cl(ot);) {
                  if ($e = N(Bc(ot), 85), (!d.a && (d.a = new Bi(Qm, d, 6, 6)), d.a).i != 1) throw Gt(new Ga(RCc + (!d.a && (d.a = new Bi(Qm, d, 6, 6)), d.a).i));
                  $e != d && (At = N(En((!$e.a && ($e.a = new Bi(Qm, $e, 6, 6)), $e.a), 0), 170), Xg(T, At, T.c.b, T.c), yt = N(K0(lC(Un.f, At)), 13), yt || (yt = Zbc(At), lM(Un.f, At, yt)), ge = _ ? U_(new BS(N(Fr(bi, bi.c.length - 1), 8)), N(Fr(yt, yt.c.length - 1), 8)) : U_(new BS((Bo(0, bi.c.length), N(bi.c[0], 8))), (Bo(0, yt.c.length), N(yt.c[0], 8))), lM(Ie.f, At, ge));
                }
                if (T.b != 0) for (jt = N(Fr(bi, _ ? bi.c.length - 1 : 0), 8), ie = 1; ie < bi.c.length; ie++) {
                  for (fn = N(Fr(bi, _ ? bi.c.length - 1 - ie : ie), 8), R = Lu(T, 0); R.b != R.d.c;) At = N(Du(R), 170), yt = N(K0(lC(Un.f, At)), 13), yt.c.length <= ie ? Rci(R) : (kn = fp(new BS(N(Fr(yt, _ ? yt.c.length - 1 - ie : ie), 8)), N(K0(lC(Ie.f, At)), 8)), (fn.a != kn.a || fn.b != kn.b) && (P = fn.a - jt.a, V = fn.b - jt.b, U = kn.a - jt.a, J = kn.b - jt.b, U * V == J * P && (P == 0 || isNaN(P) ? P : P < 0 ? -1 : 1) == (U == 0 || isNaN(U) ? U : U < 0 ? -1 : 1) && (V == 0 || isNaN(V) ? V : V < 0 ? -1 : 1) == (J == 0 || isNaN(J) ? J : J < 0 ? -1 : 1) ? (l.Math.abs(P) < l.Math.abs(U) || l.Math.abs(V) < l.Math.abs(J)) && Xg(ae, fn, ae.c.b, ae.c) : ie > 1 && Xg(ae, jt, ae.c.b, ae.c), Rci(R)));
                  jt = fn;
                }
                return ae;
              }
              function USc(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa;
                for (_.Tg(Uwc, 1), oa = N(IP(zh(new Mo(null, new No(m, 16)), new BHa()), GL(new it(), new je(), new lt(), zt(Vt(hM, 1), Qi, 130, 0, [(v3(), dM)]))), 16), ae = N(IP(zh(new Mo(null, new No(m, 16)), new AYa(m)), GL(new it(), new je(), new lt(), zt(Vt(hM, 1), Qi, 130, 0, [dM]))), 16), ot = N(IP(zh(new Mo(null, new No(m, 16)), new xYa(m)), GL(new it(), new je(), new lt(), zt(Vt(hM, 1), Qi, 130, 0, [dM]))), 16), yt = gi(xgn, Ipn, 40, m.gc(), 0, 1), U = 0; U < ae.gc(); U++) R = N(ae.Xb(U), 40), Fs = N(pt(R, (z1(), SRe)), 15).a, Fs >= 0 && Fs < ae.gc() && !yt[Fs] && (yt[Fs] = R, ae.ed(U), --U);
                for (V = 0; V < ae.gc(); V++) for (R = N(ae.Xb(V), 40), Fs = N(pt(R, (z1(), SRe)), 15).a, Ie = 0;; Ie++) {
                  if ($e = Fs + Ie, $e < yt.length && $e >= 0 && !yt[$e]) {
                    yt[$e] = R, ae.ed(V), --V;
                    break;
                  }
                  if ($e = Fs - Ie, $e < yt.length && $e >= 0 && !yt[$e]) {
                    yt[$e] = R, ae.ed(V), --V;
                    break;
                  }
                }
                for (ot.gd(new UHa()), J = yt.length - 1; J >= 0; J--) !yt[J] && !ot.dc() && (yt[J] = N(ot.Xb(0), 40), ot.ed(0));
                for (ie = 0; ie < yt.length; ie++) !yt[ie] && !oa.dc() && (yt[ie] = N(oa.Xb(0), 40), oa.ed(0));
                for (P = 0; P < yt.length; P++) Ei(yt[P], (Sm(), Ipt), zi(P));
                for (ge = N(CSg(zh(new Mo(null, new No(m, 16)), new $Ha()), new OHa()), 522), bi = ge, $r = 0, js = bi.length; $r < js; ++$r) {
                  for (Ci = bi[$r], T = Xci(Ci), USc(d, T, _.dh(1 / ge.length | 0)), $o(), ele(T, new hsi((Sm(), Ipt))), At = new im(), Un = Lu(T, 0); Un.b != Un.d.c;) for (kn = N(Du(Un), 40), fn = Lu(Ci.d, 0); fn.b != fn.d.c;) jt = N(Du(fn), 65), jt.c == kn && Xg(At, jt, At.c.b, At.c);
                  n2(Ci.d), aS(Ci.d, At);
                }
                _.Ug();
              }
              function $Sc(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un;
                for (kn = jn(Zn(Zi(m, (Xj(), iCe)))), $e = jn(Zn(Zi(m, Rpt))), Ie = jn(Zn(Zi(m, Bgn))), R5r((!m.a && (m.a = new Bi(vd, m, 10, 11)), m.a)), jt = Pyc((!m.a && (m.a = new Bi(vd, m, 10, 11)), m.a), kn, d.b), At = 0; At < jt.c.length; At++) if (J = (Bo(At, jt.c.length), N(jt.c[At], 186)), At != 0 && (ot = (Bo(At - 1, jt.c.length), N(jt.c[At - 1], 186)), Qhc(J, ot.f + ot.b + d.b)), yt = yNg(At, jt, kn, d.b, is(ts(Zi(m, ($7(), Yfi))))), is(ts(yt.b))) {
                  for (P = new Lt(J.a); P.a < P.c.c.length;) R = N(Rt(P), 173), R.c = !1, R.k = !1, Tyc(R);
                  J.d = new vr(), J.e = kn, --At;
                } else if (iCg(d, J), At + 1 < jt.c.length && (d.e = l.Math.max(J.e + d.b + N(Fr((Bo(At + 1, jt.c.length), N(jt.c[At + 1], 186)).a, 0), 173).r - kn, d.c), d.f = l.Math.min(J.e + d.b + N(Fr((Bo(At + 1, jt.c.length), N(jt.c[At + 1], 186)).a, 0), 173).r - kn, d.d), J.d.c.length != 0 && (d.c = l.Math.max(d.c, N(Fr(J.d, J.d.c.length - 1), 319).d + (J.d.c.length <= 1 ? 0 : d.b)), d.d = l.Math.min(d.c, N(Fr(J.d, J.d.c.length - 1), 319).d + (J.d.c.length <= 1 ? 0 : d.b)))), jt.c.length == 1) for (ge = N(Fr(J.d, J.d.c.length - 1), 319), ae = N(Fr(ge.a, ge.a.c.length - 1), 173), V = new Lt(ae.n); V.a < V.c.c.length;) U = N(Rt(V), 208), d.c = l.Math.max(d.c, ae.r - U.d), d.d = l.Math.min(d.d, ae.r - U.d), d.e = l.Math.max(d.e, U.d + d.b), d.f = l.Math.min(d.f, U.d + d.b);
                return fn = ygc(jt, d.b), Un = l.Math.max(fn.a, $e - (_.b + _.c)), ie = l.Math.max(fn.b, Ie - (_.d + _.a)), T = ie - fn.b, Gp(m, Apt, T), Gp(m, Ugn, jt), new JFr(d.a, Un, fn.b + T, (zdt(), q2t));
              }
              function _Ng(d) {
                var m, _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa, Zo, Uc;
                if ($r = N(pt(d, (Cr(), mf)), 102), $r != (wb(), J7) && $r != Cre) {
                  for (ot = d.b, $e = ot.c.length, ae = new iA((TO($e + 2, fdi), rdn($S($S(5, $e + 2), ($e + 2) / 10 | 0)))), yt = new iA((TO($e + 2, fdi), rdn($S($S(5, $e + 2), ($e + 2) / 10 | 0)))), fr(ae, new Xl()), fr(ae, new Xl()), fr(yt, new vr()), fr(yt, new vr()), bi = new vr(), m = 0; m < $e; m++) for (_ = (Bo(m, ot.c.length), N(ot.c[m], 25)), js = (Bo(m, ae.c.length), N(ae.c[m], 92)), At = new Xl(), Wa(ae.c, At), oa = (Bo(m, yt.c.length), N(yt.c[m], 16)), fn = new vr(), Wa(yt.c, fn), R = new Lt(_.a); R.a < R.c.c.length;) {
                    if (T = N(Rt(R), 9), T9r(T)) {
                      Wa(bi.c, T);
                      continue;
                    }
                    for (ie = new ja(Za(Nf(T).a.Jc(), new M())); Cl(ie);) V = N(Bc(ie), 17), Zo = V.c.i, T9r(Zo) && (Fs = N(js.xc(pt(Zo, (Vi(), wp))), 9), Fs || (Fs = ovc(d, Zo), js.yc(pt(Zo, wp), Fs), oa.Ec(Fs)), oS(V, N(Fr(Fs.j, 1), 12)));
                    for (J = new ja(Za(Dm(T).a.Jc(), new M())); Cl(J);) V = N(Bc(J), 17), Uc = V.d.i, T9r(Uc) && (jt = N(Da(At, pt(Uc, (Vi(), wp))), 9), jt || (jt = ovc(d, Uc), oh(At, pt(Uc, wp), jt), Wa(fn.c, jt)), $b(V, N(Fr(jt.j, 0), 12)));
                  }
                  for (ge = 0; ge < yt.c.length; ge++) if (kn = (Bo(ge, yt.c.length), N(yt.c[ge], 16)), !kn.dc()) for (Ie = null, ge == 0 ? (Ie = new hI(d), ewe(0, ot.c.length), Tut(ot.c, 0, Ie)) : ge == ae.c.length - 1 ? (Ie = new hI(d), Wa(ot.c, Ie)) : Ie = (Bo(ge - 1, ot.c.length), N(ot.c[ge - 1], 25)), U = kn.Jc(); U.Ob();) P = N(U.Pb(), 9), w_(P, Ie);
                  for (Ci = new Lt(bi); Ci.a < Ci.c.c.length;) Un = N(Rt(Ci), 9), w_(Un, null);
                  Ei(d, (Vi(), _gi), bi);
                }
              }
              function bNg(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci, bi, $r, js, Fs, oa, Zo, Uc, Iu, Ng, NP, fC;
                for (Ng = new vr(), ot = new Lt(m.b); ot.a < ot.c.c.length;) for (Ie = N(Rt(ot), 25), Ci = new Lt(Ie.a); Ci.a < Ci.c.c.length;) {
                  for (Un = N(Rt(Ci), 9), Un.p = -1, ge = Gb, js = Gb, oa = new Lt(Un.j); oa.a < oa.c.c.length;) {
                    for (Fs = N(Rt(oa), 12), R = new Lt(Fs.e); R.a < R.c.c.length;) _ = N(Rt(R), 17), Zo = N(pt(_, (Cr(), v5e)), 15).a, ge = l.Math.max(ge, Zo);
                    for (T = new Lt(Fs.g); T.a < T.c.c.length;) _ = N(Rt(T), 17), Zo = N(pt(_, (Cr(), v5e)), 15).a, js = l.Math.max(js, Zo);
                  }
                  Ei(Un, Tgn, zi(ge)), Ei(Un, Egn, zi(js));
                }
                for (jt = 0, $e = new Lt(m.b); $e.a < $e.c.c.length;) for (Ie = N(Rt($e), 25), Ci = new Lt(Ie.a); Ci.a < Ci.c.c.length;) Un = N(Rt(Ci), 9), Un.p < 0 && (Iu = new ZNr(), Iu.b = jt++, ybc(d, Un, Iu), Wa(Ng.c, Iu));
                for ($r = Hj(Ng.c.length), ae = Hj(Ng.c.length), U = 0; U < Ng.c.length; U++) fr($r, new vr()), fr(ae, zi(0));
                for (UPg(m, Ng, $r, ae), NP = N(O7(Ng, gi(fMc, Mwc, 263, Ng.c.length, 0, 1)), 838), bi = N(O7($r, gi(DO, Awe, 16, $r.c.length, 0, 1)), 198), ie = gi(nd, lh, 30, ae.c.length, 15, 1), V = 0; V < ie.length; V++) ie[V] = (Bo(V, ae.c.length), N(ae.c[V], 15)).a;
                for (fn = 0, kn = new vr(), J = 0; J < NP.length; J++) ie[J] == 0 && Wa(kn.c, NP[J]);
                for (At = gi(nd, lh, 30, NP.length, 15, 1); kn.c.length != 0;) for (Iu = N(fJ(kn, 0), 263), At[Iu.b] = fn++; !bi[Iu.b].dc();) fC = N(bi[Iu.b].ed(0), 263), --ie[fC.b], ie[fC.b] == 0 && Wa(kn.c, fC);
                for (d.a = gi(fMc, Mwc, 263, NP.length, 0, 1), P = 0; P < NP.length; P++) for (yt = NP[P], Uc = At[P], d.a[Uc] = yt, yt.b = Uc, Ci = new Lt(yt.e); Ci.a < Ci.c.c.length;) Un = N(Rt(Ci), 9), Un.p = Uc;
                return d.a;
              }
              function yNg(d, m, _, T, R) {
                var P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt;
                for (yt = !1, J = !1, Ie = d + 1, ot = (Bo(d, m.c.length), N(m.c[d], 186)), V = ot.a, ie = null, U = 0; U < ot.a.c.length; U++) if (P = (Bo(U, V.c.length), N(V.c[U], 173)), !P.c) {
                  if (P.b.c.length == 0) {
                    uJ(), nNt(ot, P), --U, yt = !0;
                    continue;
                  }
                  if (P.k || (ie && ohn(ie), ie = new Y3r(ie ? ie.e + ie.d + T : 0, ot.f, T), QLt(P, ie.e + ie.d, ot.f), fr(ot.d, ie), F5r(ie, P), P.k = !0), ae = null, ae = (jt = null, U < ot.a.c.length - 1 ? jt = N(Fr(ot.a, U + 1), 173) : Ie < m.c.length && (Bo(Ie, m.c.length), N(m.c[Ie], 186)).a.c.length != 0 && (jt = N(Fr((Bo(Ie, m.c.length), N(m.c[Ie], 186)).a, 0), 173)), jt), At = !1, ae && (At = !lp(ae.j, ot)), ae) {
                    if (ae.b.c.length != 0 && !is(ts(N(Fr(ae.b, 0), 26).mf(($7(), V2t))))) bLt(P, _ - P.s), ohn(P.q), yt = yt | o1g(ot, P, ae, _, T);else {
                      nNt(ot, ae);
                      break;
                    }
                    if (ae.b.c.length == 0) for (m.c.length > Ie && nNt((Bo(Ie, m.c.length), N(m.c[Ie], 186)), ae), ae = null; m.c.length > Ie && (Bo(Ie, m.c.length), N(m.c[Ie], 186)).a.c.length == 0;) oM(m, (Bo(Ie, m.c.length), m.c[Ie]));
                    if (!ae) {
                      --U;
                      continue;
                    }
                    if (!is(ts(N(Fr(ae.b, 0), 26).mf(($7(), V2t)))) && PRg(m, ot, P, ae, At, _, Ie, T)) {
                      yt = !0;
                      continue;
                    }
                    if (At) {
                      if ($e = ot.b, ge = ae.f, !is(ts(N(Fr(ae.b, 0), 26).mf(V2t))) && ePg(m, ot, P, ae, _, Ie, T, R)) {
                        if (yt = !0, $e < ge) {
                          J = !0, ae.j = ot;
                          break;
                        }
                        continue;
                      } else if (p9r(ot, P)) {
                        P.c = !0, yt = !0;
                        continue;
                      }
                    } else if (p9r(ot, P)) {
                      P.c = !0, yt = !0;
                      continue;
                    }
                    if (yt) continue;
                  }
                  if (p9r(ot, P)) {
                    P.c = !0, yt = !0, ae && (ae.k = !1);
                    continue;
                  } else ohn(P.q);
                }
                return new uk((Ca(), !!yt), !!J);
              }
              function Kh(d) {
                var m, _, T;
                if (d.d >= d.j) {
                  d.a = -1, d.c = 1;
                  return;
                }
                if (m = Fy(d.i, d.d++), d.a = m, d.b == 1) {
                  switch (m) {
                    case 92:
                      if (T = 10, d.d >= d.j) throw Gt(new hd(Sd((ed(), Upn))));
                      d.a = Fy(d.i, d.d++);
                      break;
                    case 45:
                      (d.e & 512) == 512 && d.d < d.j && Fy(d.i, d.d) == 91 ? (++d.d, T = 24) : T = 0;
                      break;
                    case 91:
                      if ((d.e & 512) != 512 && d.d < d.j && Fy(d.i, d.d) == 58) {
                        ++d.d, T = 20;
                        break;
                      }
                    default:
                      (m & 64512) == ONt && d.d < d.j && (_ = Fy(d.i, d.d), (_ & 64512) == 56320 && (d.a = dk + (m - ONt << 10) + _ - 56320, ++d.d)), T = 0;
                  }
                  d.c = T;
                  return;
                }
                switch (m) {
                  case 124:
                    T = 2;
                    break;
                  case 42:
                    T = 3;
                    break;
                  case 43:
                    T = 4;
                    break;
                  case 63:
                    T = 5;
                    break;
                  case 41:
                    T = 7;
                    break;
                  case 46:
                    T = 8;
                    break;
                  case 91:
                    T = 9;
                    break;
                  case 94:
                    T = 11;
                    break;
                  case 36:
                    T = 12;
                    break;
                  case 40:
                    if (T = 6, d.d >= d.j || Fy(d.i, d.d) != 63) break;
                    if (++d.d >= d.j) throw Gt(new hd(Sd((ed(), Mpi))));
                    switch (m = Fy(d.i, d.d++), m) {
                      case 58:
                        T = 13;
                        break;
                      case 61:
                        T = 14;
                        break;
                      case 33:
                        T = 15;
                        break;
                      case 91:
                        T = 19;
                        break;
                      case 62:
                        T = 18;
                        break;
                      case 60:
                        if (d.d >= d.j) throw Gt(new hd(Sd((ed(), Mpi))));
                        if (m = Fy(d.i, d.d++), m == 61) T = 16;else if (m == 33) T = 17;else throw Gt(new hd(Sd((ed(), r0c))));
                        break;
                      case 35:
                        for (; d.d < d.j && (m = Fy(d.i, d.d++), m != 41););
                        if (m != 41) throw Gt(new hd(Sd((ed(), s0c))));
                        T = 21;
                        break;
                      default:
                        if (m == 45 || 97 <= m && m <= 122 || 65 <= m && m <= 90) {
                          --d.d, T = 22;
                          break;
                        } else if (m == 40) {
                          T = 23;
                          break;
                        }
                        throw Gt(new hd(Sd((ed(), Mpi))));
                    }
                    break;
                  case 92:
                    if (T = 10, d.d >= d.j) throw Gt(new hd(Sd((ed(), Upn))));
                    d.a = Fy(d.i, d.d++);
                    break;
                  default:
                    T = 0;
                }
                d.c = T;
              }
              function SNg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At;
                if (_.Tg("Process compaction", 1), !!is(ts(pt(m, (z1(), izr))))) {
                  for (R = N(pt(m, gfe), 86), $e = jn(Zn(pt(m, Cfi))), qMg(d, m, R), NLg(m, $e / 2 / 2), ot = m.b, ele(ot, new SYa(R)), ie = Lu(ot, 0); ie.b != ie.d.c;) if (J = N(Du(ie), 40), !is(ts(pt(J, (Sm(), yre))))) {
                    if (T = bAg(J, R), yt = mMg(J, m), ge = 0, Ie = 0, T) switch (At = T.e, R.g) {
                      case 2:
                        ge = At.a - $e - J.f.a, yt.e.a - $e - J.f.a < ge && (ge = yt.e.a - $e - J.f.a), Ie = ge + J.f.a;
                        break;
                      case 1:
                        ge = At.a + T.f.a + $e, yt.e.a + $e > ge && (ge = yt.e.a + yt.f.a + $e), Ie = ge + J.f.a;
                        break;
                      case 4:
                        ge = At.b - $e - J.f.b, yt.e.b - $e - J.f.b < ge && (ge = yt.e.b - $e - J.f.b), Ie = ge + J.f.b;
                        break;
                      case 3:
                        ge = At.b + T.f.b + $e, yt.e.b + $e > ge && (ge = yt.e.b + yt.f.b + $e), Ie = ge + J.f.b;
                    } else if (yt) switch (R.g) {
                      case 2:
                        ge = yt.e.a - $e - J.f.a, Ie = ge + J.f.a;
                        break;
                      case 1:
                        ge = yt.e.a + yt.f.a + $e, Ie = ge + J.f.a;
                        break;
                      case 4:
                        ge = yt.e.b - $e - J.f.b, Ie = ge + J.f.b;
                        break;
                      case 3:
                        ge = yt.e.b + yt.f.b + $e, Ie = ge + J.f.b;
                    }
                    ui(pt(m, wfi)) === ui((wdt(), U2t)) ? (P = ge, U = Ie, V = $K(zh(new Mo(null, new No(d.a, 16)), new iec(P, U))), V.a != null ? R == (wv(), gC) || R == jC ? J.e.a = ge : J.e.b = ge : (R == (wv(), gC) || R == E3 ? V = $K(zh(Guc(new Mo(null, new No(d.a, 16))), new kYa(P))) : V = $K(zh(Guc(new Mo(null, new No(d.a, 16))), new wYa(P))), V.a != null && (R == gC || R == jC ? J.e.a = jn(Zn((gl(V.a != null), N(V.a, 49)).a)) : J.e.b = jn(Zn((gl(V.a != null), N(V.a, 49)).a)))), V.a != null && (ae = Z0(d.a, (gl(V.a != null), V.a), 0), ae > 0 && ae != N(pt(J, TW), 15).a && (Ei(J, Yqr, (Ca(), !0)), Ei(J, TW, zi(ae))))) : R == (wv(), gC) || R == jC ? J.e.a = ge : J.e.b = ge;
                  }
                  _.Ug();
                }
              }
              function kNg(d, m, _) {
                var T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un, Ci;
                if (_.Tg("Coffman-Graham Layering", 1), m.a.c.length == 0) {
                  _.Ug();
                  return;
                }
                for (Ci = N(pt(m, (Cr(), PVr)), 15).a, J = 0, U = 0, Ie = new Lt(m.a); Ie.a < Ie.c.c.length;) for (ge = N(Rt(Ie), 9), ge.p = J++, P = new ja(Za(Dm(ge).a.Jc(), new M())); Cl(P);) R = N(Bc(P), 17), R.p = U++;
                for (d.d = gi(vM, dU, 30, J, 16, 1), d.a = gi(vM, dU, 30, U, 16, 1), d.b = gi(nd, lh, 30, J, 15, 1), d.e = gi(nd, lh, 30, J, 15, 1), d.f = gi(nd, lh, 30, J, 15, 1), hdn(d.c), OCg(d, m), ot = new uun(new HKa(d)), Un = new Lt(m.a); Un.a < Un.c.c.length;) {
                  for (fn = N(Rt(Un), 9), P = new ja(Za(Nf(fn).a.Jc(), new M())); Cl(P);) R = N(Bc(P), 17), d.a[R.p] || ++d.b[fn.p];
                  d.b[fn.p] == 0 && sBe(Fqe(ot, fn), ize);
                }
                for (V = 0; ot.b.c.length != 0;) for (fn = N(xci(ot), 9), d.f[fn.p] = V++, P = new ja(Za(Dm(fn).a.Jc(), new M())); Cl(P);) R = N(Bc(P), 17), !d.a[R.p] && (At = R.d.i, --d.b[At.p], Io(d.c, At, zi(d.f[fn.p])), d.b[At.p] == 0 && sBe(Fqe(ot, At), ize));
                for ($e = new uun(new WKa(d)), kn = new Lt(m.a); kn.a < kn.c.c.length;) {
                  for (fn = N(Rt(kn), 9), P = new ja(Za(Dm(fn).a.Jc(), new M())); Cl(P);) R = N(Bc(P), 17), d.a[R.p] || ++d.e[fn.p];
                  d.e[fn.p] == 0 && sBe(Fqe($e, fn), ize);
                }
                for (ae = new vr(), T = Esc(m, ae); $e.b.c.length != 0;) for (jt = N(xci($e), 9), (T.a.c.length >= Ci || !FSg(jt, T)) && (T = Esc(m, ae)), w_(jt, T), P = new ja(Za(Nf(jt).a.Jc(), new M())); Cl(P);) R = N(Bc(P), 17), !d.a[R.p] && (yt = R.c.i, --d.e[yt.p], d.e[yt.p] == 0 && sBe(Fqe($e, yt), ize));
                for (ie = ae.c.length - 1; ie >= 0; --ie) fr(m.b, (Bo(ie, ae.c.length), N(ae.c[ie], 25)));
                m.a.c.length = 0, _.Ug();
              }
              function HSc(d) {
                var m, _, T, R, P, U, V, J, ie;
                for (d.b = 1, Kh(d), m = null, d.c == 0 && d.a == 94 ? (Kh(d), m = (Xh(), Xh(), ++gf, new kO(4)), lx(m, 0, Ize), V = (++gf, new kO(4))) : V = (Xh(), Xh(), ++gf, new kO(4)), R = !0; (ie = d.c) != 1;) {
                  if (ie == 0 && d.a == 93 && !R) {
                    m && (sht(m, V), V = m);
                    break;
                  }
                  if (_ = d.a, T = !1, ie == 10) switch (_) {
                    case 100:
                    case 68:
                    case 119:
                    case 87:
                    case 115:
                    case 83:
                      Twe(V, qqe(_)), T = !0;
                      break;
                    case 105:
                    case 73:
                    case 99:
                    case 67:
                      _ = (Twe(V, qqe(_)), -1), _ < 0 && (T = !0);
                      break;
                    case 112:
                    case 80:
                      if (J = M4r(d, _), !J) throw Gt(new hd(Sd((ed(), Dpi))));
                      Twe(V, J), T = !0;
                      break;
                    default:
                      _ = gUr(d);
                  } else if (ie == 24 && !R) {
                    if (m && (sht(m, V), V = m), P = HSc(d), sht(V, P), d.c != 0 || d.a != 93) throw Gt(new hd(Sd((ed(), m0c))));
                    break;
                  }
                  if (Kh(d), !T) {
                    if (ie == 0) {
                      if (_ == 91) throw Gt(new hd(Sd((ed(), DHr))));
                      if (_ == 93) throw Gt(new hd(Sd((ed(), PHr))));
                      if (_ == 45 && !R && d.a != 93) throw Gt(new hd(Sd((ed(), Ppi))));
                    }
                    if (d.c != 0 || d.a != 45 || _ == 45 && R) lx(V, _, _);else {
                      if (Kh(d), (ie = d.c) == 1) throw Gt(new hd(Sd((ed(), $pn))));
                      if (ie == 0 && d.a == 93) lx(V, _, _), lx(V, 45, 45);else {
                        if (ie == 0 && d.a == 93 || ie == 24) throw Gt(new hd(Sd((ed(), Ppi))));
                        if (U = d.a, ie == 0) {
                          if (U == 91) throw Gt(new hd(Sd((ed(), DHr))));
                          if (U == 93) throw Gt(new hd(Sd((ed(), PHr))));
                          if (U == 45) throw Gt(new hd(Sd((ed(), Ppi))));
                        } else ie == 10 && (U = gUr(d));
                        if (Kh(d), _ > U) throw Gt(new hd(Sd((ed(), v0c))));
                        lx(V, _, U);
                      }
                    }
                  }
                  R = !1;
                }
                if (d.c == 1) throw Gt(new hd(Sd((ed(), $pn))));
                return UAe(V), iht(V), d.b = 0, Kh(d), V;
              }
              function WSc(d, m) {
                var _, T, R, P, U, V, J, ie, ae, ge, Ie, $e, ot, yt, At, jt, fn, kn, Un;
                Un = !1;
                do for (Un = !1, P = m ? new CK(d.a.b).a.gc() - 2 : 1; m ? P >= 0 : P < new CK(d.a.b).a.gc(); P += m ? -1 : 1) for (R = fBr(d.a, zi(P)), $e = 0; $e < R.b; $e++) if (ge = N(gI(R, $e), 9), !!gp(ge, (Vi(), km)) && !(WCg(d.a, zi(P)) && d.r == (ere(), Xze) || GCg(d.a, zi(P)) && d.r == (ere(), fpt))) {
                  for (kn = !0, jt = 0; jt < R.b; jt++) At = N(gI(R, jt), 9), gp(At, km) && (m && N(pt(ge, km), 15).a < N(pt(At, km), 15).a || !m && N(pt(ge, km), 15).a > N(pt(At, km), 15).a) && (kn = !1);
                  if (kn) {
                    for (J = m ? P + 1 : P - 1, V = fBr(d.a, zi(J)), U = !1, fn = !0, T = !1, ae = Lu(V, 0); ae.b != ae.d.c;) ie = N(Du(ae), 9), gp(ie, km) ? ie.p != ge.p && (U = U | (m ? N(pt(ie, km), 15).a < N(pt(ge, km), 15).a : N(pt(ie, km), 15).a > N(pt(ge, km), 15).a), fn = !1) : !U && fn && ie.k == (Pa(), TE) && (T = !0, m ? Ie = N(Bc(new ja(Za(Nf(ie).a.Jc(), new M()))), 17).c.i : Ie = N(Bc(new ja(Za(Dm(ie).a.Jc(), new M()))), 17).d.i, Ie == ge && (m ? _ = N(Bc(new ja(Za(Dm(ie).a.Jc(), new M()))), 17).d.i : _ = N(Bc(new ja(Za(Nf(ie).a.Jc(), new M()))), 17).c.i, (m ? N($ke(d.a, _), 15).a - N($ke(d.a, Ie), 15).a : N($ke(d.a, Ie), 15).a - N($ke(d.a, _), 15).a) <= 2 && (fn = !1)));
                    if (T && fn && (m ? _ = N(Bc(new ja(Za(Dm(ge).a.Jc(), new M()))), 17).d.i : _ = N(Bc(new ja(Za(Nf(ge).a.Jc(), new M()))), 17).c.i, (m ? N($ke(d.a, _), 15).a - N($ke(d.a, ge), 15).a : N($ke(d.a, ge), 15).a - N($ke(d.a, _), 15).a) <= 2 && _.k == (Pa(), pf) && (fn = !1)), U || fn) {
                      for (yt = w_c(d, ge, m); yt.a.gc() != 0;) ot = N(yt.a.ec().Jc().Pb(), 9), yt.a.Ac(ot) != null, aS(yt, w_c(d, ot, m));
                      --$e, Un = !0;
                    }
                  }
                } while (Un);
              }
              function wNg(d) {
                Hu(d.c, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#decimal"])), Hu(d.d, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#integer"])), Hu(d.e, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#boolean"])), Hu(d.f, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "EBoolean", Lh, "EBoolean:Object"])), Hu(d.i, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#byte"])), Hu(d.g, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#hexBinary"])), Hu(d.j, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "EByte", Lh, "EByte:Object"])), Hu(d.n, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "EChar", Lh, "EChar:Object"])), Hu(d.t, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#double"])), Hu(d.u, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "EDouble", Lh, "EDouble:Object"])), Hu(d.F, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#float"])), Hu(d.G, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "EFloat", Lh, "EFloat:Object"])), Hu(d.I, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#int"])), Hu(d.J, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "EInt", Lh, "EInt:Object"])), Hu(d.N, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#long"])), Hu(d.O, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "ELong", Lh, "ELong:Object"])), Hu(d.Z, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#short"])), Hu(d.$, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "EShort", Lh, "EShort:Object"])), Hu(d._, Rd, zt(Vt(hs, 1), lr, 2, 6, [Hy, "http://www.w3.org/2001/XMLSchema#string"]));
              }
              function Cr() {
                Cr = K, Wgi = (Dd(), CLc), YVr = TLc, D2t = ELc, o6 = ILc, vRe = CYr, Ale = TYr, Jwe = EYr, Kze = IYr, Yze = xYr, Ggi = Zgn, Rle = UJ, jgi = xLc, hpt = MYr, mgn = C5e, M2t = (p8r(), DAc), Qwe = PAc, fre = LAc, eCe = NAc, SRc = new ey(tOt, zi(0)), zze = AAc, KVr = RAc, v5e = MAc, rqr = iRc, ZVr = BAc, QVr = HAc, qgi = KAc, JVr = jAc, eqr = qAc, ggn = aRc, zgi = rRc, nqr = JAc, tqr = ZAc, iqr = tRc, FVr = dAc, Bgi = aAc, lgn = oAc, Ugi = lAc, hfe = wAc, dpt = CAc, Ogi = Nxc, EVr = Fxc, ERc = rKe, IRc = Qgn, TRc = lCe, CRc = iKe, XVr = (EBe(), hCe), new ey(T5e, XVr), GVr = new mge(12), WVr = new ey(aV, GVr), wVr = (WK(), aKe), QK = new ey(tYr, wVr), Ywe = new ey(ZL, 0), kRc = new ey(Evi, zi(1)), egn = new ey(tKe, aze), xle = Xgn, mf = $pt, qze = ARe, mRc = Z2t, wW = dLc, qwe = TRe, wRc = new ey(Ivi, (Ca(), !0)), zwe = Q2t, Ele = _vi, Ile = Ple, pgn = Sre, Hgi = oCe, kVr = (wv(), Q7), PO = new ey(Dle, kVr), dfe = IRe, dgn = lYr, Xwe = aCe, yRc = Tvi, qVr = kYr, VVr = (PAe(), oOt), new ey(vYr, VVr), vRc = Svi, _Rc = kvi, bRc = wvi, fRc = yvi, Vgi = FAc, cgn = sAc, R2t = rAc, ppt = OAc, t1 = Zxc, f5e = Ixc, cpt = Exc, jze = dxc, bVr = hxc, Pgi = fxc, A2t = pxc, Lgi = Cxc, BVr = hAc, UVr = pAc, DVr = Vxc, hgn = IAc, $gi = fAc, Fgi = $xc, HVr = SAc, TVr = Pxc, Ngi = Lxc, Dgi = X2t, $Vr = mAc, ngn = zIc, gVr = qIc, tgn = VIc, AVr = Gxc, xVr = Wxc, RVr = jxc, Vze = xRe, mC = ERe, LJ = gLc, CW = vvi, fRe = fvi, yVr = _xc, NJ = Cvi, rpt = mLc, agn = vLc, pfe = bYr, jVr = yLc, Kwe = SLc, LVr = Jxc, NVr = tAc, Zwe = w5e, xgi = jIc, OVr = iAc, ogn = Rxc, sgn = Axc, ugn = nKe, PVr = Kxc, upt = _Ac, P2t = AYr, SVr = xxc, zVr = xAc, CVr = Mxc, dRc = yxc, hRc = Sxc, gRc = Xxc, pRc = kxc, MVr = bvi, lpt = Qxc, rgn = wxc, oV = uxc, Rgi = axc, x2t = YIc, Agi = XIc, ign = cxc, spt = KIc, Mgi = lxc, Vwe = oxc, apt = sxc, uRc = rxc, g5e = ZIc, opt = ixc, _Vr = nxc, fVr = QIc, vVr = exc, IVr = Hxc;
              }
              function CNg(d, m, _, T, R, P, U) {
                var V, J, ie, ae, ge, Ie, $e, ot;
                return Ie = N(T.a, 15).a, $e = N(T.b, 15).a, ge = d.b, ot = d.c, V = 0, ae = 0, m == (wv(), gC) || m == jC ? (ae = CPt(wpc(Zke(nA(new Mo(null, new No(_.b, 16)), new qHa()), new xHa()))), ge.e.b + ge.f.b / 2 > ae ? (ie = ++$e, V = jn(Zn(JN(zke(nA(new Mo(null, new No(_.b, 16)), new oec(R, ie)), new AHa()))))) : (J = ++Ie, V = jn(Zn(JN(aBe(nA(new Mo(null, new No(_.b, 16)), new aec(R, J)), new RHa())))))) : (ae = CPt(wpc(Zke(nA(new Mo(null, new No(_.b, 16)), new LHa()), new EHa()))), ge.e.a + ge.f.a / 2 > ae ? (ie = ++$e, V = jn(Zn(JN(zke(nA(new Mo(null, new No(_.b, 16)), new sec(R, ie)), new MHa()))))) : (J = ++Ie, V = jn(Zn(JN(aBe(nA(new Mo(null, new No(_.b, 16)), new rec(R, J)), new DHa())))))), m == gC ? (FS(d.a, new sr(jn(Zn(pt(ge, (Sm(), vU)))) - R, V)), FS(d.a, new sr(ot.e.a + ot.f.a + R + P, V)), FS(d.a, new sr(ot.e.a + ot.f.a + R + P, ot.e.b + ot.f.b / 2)), FS(d.a, new sr(ot.e.a + ot.f.a, ot.e.b + ot.f.b / 2))) : m == jC ? (FS(d.a, new sr(jn(Zn(pt(ge, (Sm(), a6)))) + R, ge.e.b + ge.f.b / 2)), FS(d.a, new sr(ge.e.a + ge.f.a + R, V)), FS(d.a, new sr(ot.e.a - R - P, V)), FS(d.a, new sr(ot.e.a - R - P, ot.e.b + ot.f.b / 2)), FS(d.a, new sr(ot.e.a, ot.e.b + ot.f.b / 2))) : m == E3 ? (FS(d.a, new sr(V, jn(Zn(pt(ge, (Sm(), vU)))) - R)), FS(d.a, new sr(V, ot.e.b + ot.f.b + R + P)), FS(d.a, new sr(ot.e.a + ot.f.a / 2, ot.e.b + ot.f.b + R + P)), FS(d.a, new sr(ot.e.a + ot.f.a / 2, ot.e.b + ot.f.b + R))) : (d.a.b == 0 || (N(j9(d.a), 8).b = jn(Zn(pt(ge, (Sm(), a6)))) + R * N(U.b, 15).a), FS(d.a, new sr(V, jn(Zn(pt(ge, (Sm(), a6)))) + R * N(U.b, 15).a)), FS(d.a, new sr(V, ot.e.b - R * N(U.a, 15).a - P))), new uk(zi(Ie), zi($e));
              }
              function TNg(d) {
                var m, _, T, R, P, U, V, J, ie, ae, ge, Ie, $e;
                if (U = !0, ge = null, T = null, R = null, m = !1, $e = xNc, ie = null, P = null, V = 0, J = Dli(d, V, TXr, EXr), J < d.length && (Qa(J, d.length), d.charCodeAt(J) == 58) && (ge = (ty(V, J, d.length), d.substr(V, J - V)), V = J + 1), _ = ge != null && fut(ffn, ge.toLowerCase()), _) {
                  if (J = d.lastIndexOf("!/"), J == -1) throw Gt(new Ga("no archive separator"));
                  U = !0, T = QB(d, V, ++J), V = J;
                } else V >= 0 && Eo(d.substr(V, 2), "//") ? (V += 2, J = Dli(d, V, Qpt, Jpt), T = (ty(V, J, d.length), d.substr(V, J - V)), V = J) : ge != null && (V == d.length || (Qa(V, d.length), d.charCodeAt(V) != 47)) && (U = !1, J = BOr(d, cM(35), V), J == -1 && (J = d.length), T = (ty(V, J, d.length), d.substr(V, J - V)), V = J);
                if (!_ && V < d.length && (Qa(V, d.length), d.charCodeAt(V) == 47) && (J = Dli(d, V + 1, Qpt, Jpt), ae = (ty(V + 1, J, d.length), d.substr(V + 1, J - (V + 1))), ae.length > 0 && Fy(ae, ae.length - 1) == 58 && (R = ae, V = J)), V < d.length && (Qa(V, d.length), d.charCodeAt(V) == 47) && (++V, m = !0), V < d.length && (Qa(V, d.length), d.charCodeAt(V) != 63) && (Qa(V, d.length), d.charCodeAt(V) != 35)) {
                  for (Ie = new vr(); V < d.length && (Qa(V, d.length), d.charCodeAt(V) != 63) && (Qa(V, d.length), d.charCodeAt(V) != 35);) J = Dli(d, V, Qpt, Jpt), fr(Ie, (ty(V, J, d.length), d.substr(V, J - V))), V = J, V < d.length && (Qa(V, d.length), d.charCodeAt(V) == 47) && (tyg(d, ++V) || Ie.c.push(""));
                  $e = gi(hs, lr, 2, Ie.c.length, 6, 1), O7(Ie, $e);
                }
                return V < d.length && (Qa(V, d.length), d.charCodeAt(V) == 63) && (J = UVe(d, 35, ++V), J == -1 && (J = d.length), ie = (ty(V, J, d.length), d.substr(V, J - V)), V = J), V < d.length && (P = T3r(d, ++V)), rPg(U, ge, T, R, $e, ie), new Pui(U, ge, T, R, m, $e, ie, P);
              }