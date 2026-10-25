function Np(e, n, t, a, s, i, o, l, c, u, p, d) {
        e.cancelPendingCommit = null;
        do {
          Op();
        } while (0 !== Qu);
        if (6 & vu) throw Error(r(327));
        if (null !== n) {
          if (n === e.current) throw Error(r(177));
          e === ju && (Cu = ju = null, Su = 0), Xu = n, Zu = e, Ku = t, Ju = s, ep = a, function (e, n, t, a, r, s, i) {
            var o = n.lanes | n.childLanes;
            if (Yu = o, function (e, n, t, a, r, s) {
              var i = e.pendingLanes;
              e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
              var o = e.entanglements,
                l = e.expirationTimes,
                c = e.hiddenUpdates;
              for (t = i & ~t; 0 < t;) {
                var u = 31 - Re(t),
                  p = 1 << u;
                o[u] = 0, l[u] = -1;
                var d = c[u];
                if (null !== d) for (c[u] = null, u = 0; u < d.length; u++) {
                  var m = d[u];
                  null !== m && (m.lane &= -536870913);
                }
                t &= ~p;
              }
              0 !== a && We(e, a, 0), 0 !== s && 0 === r && 0 !== e.tag && (e.suspendedLanes |= s & ~(i & ~n));
            }(e, t, o |= Ya, a, r, s), tp = null, (335544064 & t) === t ? (ap = function (e) {
              var n = e.transitionTypes;
              return e.transitionTypes = null, n;
            }(e), a = 10262) : (ap = null, a = 10256), n.subtreeFlags & a || n.flags & a ? (e.callbackNode = null, e.callbackPriority = 0, function (e, n) {
              fe(e, n);
            }(je, (function () {
              return zp(), null;
            }))) : (e.callbackNode = null, e.callbackPriority = 0), uc = !1, a = !!(13878 & n.flags), !!(13878 & n.subtreeFlags) || a) {
              a = W.T, W.T = null, r = Q.p, Q.p = 2, s = vu, vu |= 4;
              try {
                !function (e, n, t) {
                  if (e = e.containerInfo, Td = yg, $a(e = wa(e))) {
                    if ("selectionStart" in e) var a = {
                      start: e.selectionStart,
                      end: e.selectionEnd
                    };else e: {
                      var r = (a = (a = e.ownerDocument) && a.defaultView || window).getSelection && a.getSelection();
                      if (r && 0 !== r.rangeCount) {
                        a = r.anchorNode;
                        var s = r.anchorOffset,
                          i = r.focusNode;
                        r = r.focusOffset;
                        try {
                          a.nodeType, i.nodeType;
                        } catch (e) {
                          a = null;
                          break e;
                        }
                        var o = 0,
                          l = -1,
                          c = -1,
                          u = 0,
                          p = 0,
                          d = e,
                          m = null;
                        n: for (;;) {
                          for (var g; d !== a || 0 !== s && 3 !== d.nodeType || (l = o + s), d !== i || 0 !== r && 3 !== d.nodeType || (c = o + r), 3 === d.nodeType && (o += d.nodeValue.length), null !== (g = d.firstChild);) m = d, d = g;
                          for (;;) {
                            if (d === e) break n;
                            if (m === a && ++u === s && (l = o), m === i && ++p === r && (c = o), null !== (g = d.nextSibling)) break;
                            m = (d = m).parentNode;
                          }
                          d = g;
                        }
                        a = -1 === l || -1 === c ? null : {
                          start: l,
                          end: c
                        };
                      } else a = null;
                    }
                    a = a || {
                      start: 0,
                      end: 0
                    };
                  } else a = null;
                  for (Fd = {
                    focusedElem: e,
                    selectionRange: a
                  }, yg = !1, Pc = n, n = (t = (335544064 & t) === t) ? 9270 : 1024; null !== Pc;) {
                    if (e = Pc, t && null !== (a = e.deletions)) for (s = 0; s < a.length; s++) t && wc(a[s]);
                    if (null === e.alternate && 2 & e.flags) t && dc(e), qc(t);else {
                      if (22 === e.tag) {
                        if (a = e.alternate, null !== e.memoizedState) {
                          null !== a && null === a.memoizedState && t && wc(a), qc(t);
                          continue;
                        }
                        if (null !== a && null !== a.memoizedState) {
                          t && dc(e), qc(t);
                          continue;
                        }
                      }
                      a = e.child, e.subtreeFlags & n && null !== a ? (a.return = e, Pc = a) : (t && $c(e), qc(t));
                    }
                  }
                  pc = null;
                }(e, n, t);
              } finally {
                vu = s, Q.p = r, W.T = a;
              }
            }
            Qu = 1, uc ? np = function (e, n, t, a, r, s, i, o, l) {
              var c = 9 === n.nodeType ? n : n.ownerDocument;
              try {
                var u = c.startViewTransition({
                  update: function () {
                    var n = c.defaultView,
                      t = n.navigation && n.navigation.transition,
                      i = c.fonts.status;
                    a();
                    var o = [];
                    if ("loaded" === i && (function (e) {
                      e.documentElement.clientHeight;
                    }(c), "loading" === c.fonts.status && o.push(c.fonts.ready)), i = o.length, null !== e) for (var l = e.suspenseyImages, u = 0, p = 0; p < l.length; p++) {
                      var d = l[p];
                      if (!d.complete) {
                        var m = d.getBoundingClientRect();
                        if (0 < m.bottom && 0 < m.right && m.top < n.innerHeight && m.left < n.innerWidth) {
                          if ((u += eg(d)) > tg) {
                            o.length = i;
                            break;
                          }
                          d = new Promise(Jd.bind(d)), o.push(d);
                        }
                      }
                    }
                    return 0 < o.length ? (n = Promise.race([Promise.all(o), new Promise((function (e) {
                      return setTimeout(e, 500);
                    }))]).then(r, r), (t ? Promise.allSettled([t.finished, n]) : n).then(s, s)) : (r(), t ? t.finished.then(s, s) : void s());
                  },
                  types: t
                });
                c.__reactViewTransition = u;
                var p = [];
                return u.ready.then((function () {
                  for (var e = c.documentElement.getAnimations({
                      subtree: !0
                    }), n = 0; n < e.length; n++) {
                    var t = e[n],
                      a = t.effect,
                      r = a.pseudoElement;
                    if (null != r && r.startsWith("::view-transition")) {
                      p.push(t), t = a.getKeyframes();
                      for (var s = r = void 0, o = !0, l = 0; l < t.length; l++) {
                        var u = t[l],
                          d = u.width;
                        if (void 0 === r) r = d;else if (r !== d) {
                          o = !1;
                          break;
                        }
                        if (d = u.height, void 0 === s) s = d;else if (s !== d) {
                          o = !1;
                          break;
                        }
                        delete u.width, delete u.height, "none" === u.transform && delete u.transform;
                      }
                      o && void 0 !== r && void 0 !== s && (a.setKeyframes(t), (o = getComputedStyle(a.target, a.pseudoElement)).width !== r || o.height !== s) && ((o = t[0]).width = r, o.height = s, (o = t[t.length - 1]).width = r, o.height = s, a.setKeyframes(t));
                    }
                  }
                  i();
                }), (function (e) {
                  c.__reactViewTransition === u && (c.__reactViewTransition = null);
                  try {
                    if ("object" == typeof e && null !== e && "InvalidStateError" === e.name) "View transition was skipped because document visibility state is hidden." !== e.message && "Skipping view transition because document visibility state has become hidden." !== e.message && "Skipping view transition because viewport size changed." !== e.message && "Transition was aborted because of invalid state" !== e.message || (e = null);
                    null !== e && l(e);
                  } finally {
                    a(), r(), i();
                  }
                })), u.finished.finally((function () {
                  for (var e = 0; e < p.length; e++) p[e].cancel();
                  c.__reactViewTransition === u && (c.__reactViewTransition = null), o();
                })), u;
              } catch (e) {
                return a(), r(), i(), null;
              }
            }(i, e.containerInfo, ap, Rp, Pp, Fp, Lp, zp, Tp) : (Rp(), Pp(), Lp());
          }(e, n, t, o, l, c, d);
        }
      }
      function Tp(e) {
        0 !== Qu && (0, Zu.onRecoverableError)(e, {
          componentStack: null
        });
      }
      function Fp() {
        3 === Qu && (Qu = 0, ru(Xu, Zu), Qu = 4);
      }
      function Rp() {
        if (1 === Qu) {
          Qu = 0;
          var e = Zu,
            n = Xu,
            t = Ku,
            a = !!(13878 & n.flags);
          if (13878 & n.subtreeFlags || a) {
            a = W.T, W.T = null;
            var r = Q.p;
            Q.p = 2;
            var s = vu;
            vu |= 4;
            try {
              Ic = Oc = !1, eu(n, e, t), t = Fd;
              var i = wa(e.containerInfo),
                o = t.focusedElem,
                l = t.selectionRange;
              if (i !== o && o && o.ownerDocument && ka(o.ownerDocument.documentElement, o)) {
                if (null !== l && $a(o)) {
                  var c = l.start,
                    u = l.end;
                  if (void 0 === u && (u = c), "selectionStart" in o) o.selectionStart = c, o.selectionEnd = Math.min(u, o.value.length);else {
                    var p = o.ownerDocument || document,
                      d = p && p.defaultView || window;
                    if (d.getSelection) {
                      var m = d.getSelection(),
                        g = o.textContent.length,
                        h = Math.min(l.start, g),
                        b = void 0 === l.end ? h : Math.min(l.end, g);
                      !m.extend && h > b && (i = b, b = h, h = i);
                      var f = xa(o, h),
                        y = xa(o, b);
                      if (f && y && (1 !== m.rangeCount || m.anchorNode !== f.node || m.anchorOffset !== f.offset || m.focusNode !== y.node || m.focusOffset !== y.offset)) {
                        var _ = p.createRange();
                        _.setStart(f.node, f.offset), m.removeAllRanges(), h > b ? (m.addRange(_), m.extend(y.node, y.offset)) : (_.setEnd(y.node, y.offset), m.addRange(_));
                      }
                    }
                  }
                }
                for (p = [], m = o; m = m.parentNode;) 1 === m.nodeType && p.push({
                  element: m,
                  left: m.scrollLeft,
                  top: m.scrollTop
                });
                for ("function" == typeof o.focus && o.focus(), o = 0; o < p.length; o++) {
                  var x = p[o];
                  x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
                }
              }
              yg = !!Td, Fd = Td = null;
            } finally {
              vu = s, Q.p = r, W.T = a;
            }
          }
          e.current = n, Qu = 2;
        }
      }
      function Pp() {
        if (2 === Qu) {
          Qu = 0;
          var e = Zu,
            n = Xu,
            t = !!(8772 & n.flags);
          if (8772 & n.subtreeFlags || t) {
            t = W.T, W.T = null;
            var a = Q.p;
            Q.p = 2;
            var r = vu;
            vu |= 4;
            try {
              Mc(e, n.alternate, n);
            } finally {
              vu = r, Q.p = a, W.T = t;
            }
          }
          Qu = 3;
        }
      }
      function Lp() {
        if (4 === Qu || 3 === Qu) {
          Qu = 0;
          var e = np;
          np = null, xe();
          var n = Zu,
            t = Xu,
            a = Ku,
            r = ep,
            s = (335544064 & a) === a ? 10262 : 10256;
          if (t.subtreeFlags & s || t.flags & s ? Qu = 5 : (Qu = 0, Xu = Zu = null, Ip(n, n.pendingLanes)), 0 === (s = n.pendingLanes) && (Wu = null), Ke(a), t = t.stateNode, Te && "function" == typeof Te.onCommitFiberRoot) try {
            Te.onCommitFiberRoot(Ne, t, void 0, !(128 & ~t.current.flags));
          } catch (e) {}
          if (null !== r) {
            t = W.T, s = Q.p, Q.p = 2, W.T = null;
            try {
              for (var i = n.onRecoverableError, o = 0; o < r.length; o++) {
                var l = r[o];
                i(l.value, {
                  componentStack: l.stack
                });
              }
            } finally {
              W.T = t, Q.p = s;
            }
          }
          if (i = ap, ap = null, null !== (r = tp) && (tp = null, null === i && (i = []), null !== e)) for (l = 0; l < r.length; l++) void 0 !== (t = (0, r[l])(i)) && e.finished.finally(t);
          3 & Ku && Op(), ed(n), s = n.pendingLanes, 261930 & a && 42 & s ? n === sp ? rp++ : (rp = 0, sp = n) : (rp = 0, sp = null), nd(0, !1);
        }
      }
      function Ip(e, n) {
        0 == (e.pooledCacheLanes &= n) && null != (n = e.pooledCache) && (e.pooledCache = null, cs(n));
      }
      function Op() {
        return null !== np && (np.skipTransition(), np = null), Rp(), Pp(), Lp(), zp();
      }
      function zp() {
        if (5 !== Qu) return !1;
        var e = Zu,
          n = Yu;
        Yu = 0;
        var t = Ke(Ku),
          a = W.T,
          s = Q.p;
        try {
          Q.p = 32 > t ? 32 : t, W.T = null, t = Ju, Ju = null;
          var i = Zu,
            o = Ku;
          if (Qu = 0, Xu = Zu = null, Ku = 0, 6 & vu) throw Error(r(331));
          var l = vu;
          if (vu |= 4, _u(i.current), pu(i, i.current, o, t), vu = l, nd(0, !1), Te && "function" == typeof Te.onPostCommitFiberRoot) try {
            Te.onPostCommitFiberRoot(Ne, i);
          } catch (e) {}
          return !0;
        } finally {
          Q.p = s, W.T = a, Ip(e, n);
        }
      }
      function qp(e, n, t) {
        n = fr(t, n), null !== (e = Hs(e, n = tl(e.stateNode, n, 2), 2)) && (Ve(e, 2), ed(e));
      }
      function Mp(e, n, t) {
        if (3 === e.tag) qp(e, e, t);else for (; null !== n;) {
          if (3 === n.tag) {
            qp(n, e, t);
            break;
          }
          if (1 === n.tag) {
            var a = n.stateNode;
            if ("function" == typeof n.type.getDerivedStateFromError || "function" == typeof a.componentDidCatch && (null === Wu || !Wu.has(a))) {
              e = fr(t, e), null !== (a = Hs(n, t = al(2), 2)) && (rl(t, a, n, e), Ve(a, 2), ed(a));
              break;
            }
          }
          n = n.return;
        }
      }
      function Gp(e, n, t) {
        var a = e.pingCache;
        if (null === a) {
          a = e.pingCache = new $u();
          var r = new Set();
          a.set(n, r);
        } else void 0 === (r = a.get(n)) && (r = new Set(), a.set(n, r));
        r.has(t) || (Fu = !0, r.add(t), e = Dp.bind(null, e, n, t), n.then(e, e));
      }
      function Dp(e, n, t) {
        var a = e.pingCache;
        null !== a && a.delete(n), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, ju === e && (Su & t) === t && (4 === Pu || 3 === Pu && (62914560 & Su) === Su && 300 > ke() - Bu ? 2 & vu ? Ou |= t : bp(e, 0) : Ou |= t, qu === Su && (qu = 0)), ed(e);
      }
      function Bp(e, n) {
        0 === n && (n = He()), null !== (e = tr(e, n)) && (Ve(e, n), ed(e));
      }
      function Hp(e) {
        var n = e.memoizedState,
          t = 0;
        null !== n && (t = n.retryLane), Bp(e, t);
      }
      function Up(e, n) {
        var t = 0;
        switch (e.tag) {
          case 31:
          case 13:
            var a = e.stateNode,
              s = e.memoizedState;
            null !== s && (t = s.retryLane);
            break;
          case 19:
            a = e.stateNode;
            break;
          case 22:
            a = e.stateNode._retryCache;
            break;
          default:
            throw Error(r(314));
        }
        null !== a && a.delete(n), Bp(e, t);
      }
      var Vp,
        Wp,
        Qp = null,
        Zp = null,
        Xp = !1,
        Kp = !1,
        Yp = !1,
        Jp = 0;
      function ed(e) {
        e !== Zp && null === e.next && (null === Zp ? Qp = Zp = e : Zp = Zp.next = e), Kp = !0, Xp || (Xp = !0, Bd((function () {
          6 & vu ? fe($e, td) : ad();
        })));
      }
      function nd(e, n) {
        if (!Yp && Kp) {
          Yp = !0;
          do {
            for (var t = !1, a = Qp; null !== a;) {
              if (!n) if (0 !== e) {
                var r = a.pendingLanes;
                if (0 === r) var s = 0;else {
                  var i = a.suspendedLanes,
                    o = a.pingedLanes;
                  s = (1 << 31 - Re(42 | e) + 1) - 1, s = 201326741 & (s &= r & ~(i & ~o)) ? 201326741 & s | 1 : s ? 2 | s : 0;
                }
                0 !== s && (t = !0, id(a, s));
              } else s = Su, !(3 & (s = Me(a, a === ju ? s : 0, null !== a.cancelPendingCommit || -1 !== a.timeoutHandle))) || Ge(a, s) || (t = !0, id(a, s));
              a = a.next;
            }
          } while (t);
          Yp = !1;
        }
      }
      function td() {
        ad();
      }
      function ad() {
        Kp = Xp = !1;
        var e = 0;
        0 !== Jp && function () {
          var e = window.event;
          if (e && "popstate" === e.type) return e !== zd && (zd = e, !0);
          return zd = null, !1;
        }() && (e = Jp);
        for (var n = ke(), t = null, a = Qp; null !== a;) {
          var r = a.next,
            s = rd(a, n);
          0 === s ? (a.next = null, null === t ? Qp = r : t.next = r, null === r && (Zp = t)) : (t = a, (0 !== e || 3 & s) && (Kp = !0)), a = r;
        }
        0 !== Qu && 5 !== Qu || nd(e, !1), 0 !== Jp && (Jp = 0);
      }
      function rd(e, n) {
        for (var t = e.suspendedLanes, a = e.pingedLanes, r = e.expirationTimes, s = -62914561 & e.pendingLanes; 0 < s;) {
          var i = 31 - Re(s),
            o = 1 << i,
            l = r[i];
          -1 === l ? o & t && !(o & a) || (r[i] = Be(o, n)) : l <= n && (e.expiredLanes |= o), s &= ~o;
        }
        if (t = Su, t = Me(e, e === (n = ju) ? t : 0, null !== e.cancelPendingCommit || -1 !== e.timeoutHandle), a = e.callbackNode, 0 === t || e === n && (2 === Eu || 9 === Eu) || null !== e.cancelPendingCommit) return null !== a && null !== a && ye(a), e.callbackNode = null, e.callbackPriority = 0;
        if (!(3 & t) || Ge(e, t)) {
          if ((n = t & -t) === e.callbackPriority) return n;
          switch (null !== a && ye(a), Ke(t)) {
            case 2:
            case 8:
              t = ve;
              break;
            case 32:
            default:
              t = je;
              break;
            case 268435456:
              t = Se;
          }
          return a = sd.bind(null, e), t = fe(t, a), e.callbackPriority = n, e.callbackNode = t, n;
        }
        return null !== a && null !== a && ye(a), e.callbackPriority = 2, e.callbackNode = null, 2;
      }
      function sd(e, n) {
        if (0 !== Qu && 5 !== Qu) return e.callbackNode = null, e.callbackPriority = 0, null;
        var t = e.callbackNode;
        if (Op() && e.callbackNode !== t) return null;
        var a = Su;
        return 0 === (a = Me(e, e === ju ? a : 0, null !== e.cancelPendingCommit || -1 !== e.timeoutHandle)) ? null : (up(e, a, n), rd(e, ke()), null != e.callbackNode && e.callbackNode === t ? sd.bind(null, e) : null);
      }
      function id(e, n) {
        if (Op()) return null;
        up(e, n, !0);
      }
      function od() {
        if (0 === Jp) {
          var e = gs;
          0 === e && (e = Ie, !(261888 & (Ie <<= 1)) && (Ie = 256)), Jp = e;
        }
        return Jp;
      }
      function ld(e) {
        return null == e || "symbol" == typeof e || "boolean" == typeof e ? null : "function" == typeof e ? e : Zn(e);
      }
      for (Wp = 0; Wp < Ba.length; Wp++) Ha((Vp = Ba[Wp]).toLowerCase(), "on" + (Vp[0].toUpperCase() + Vp.slice(1)));
      Ha(La, "onAnimationEnd"), Ha(Ia, "onAnimationIteration"), Ha(Oa, "onAnimationStart"), Ha("dblclick", "onDoubleClick"), Ha("focusin", "onFocus"), Ha("focusout", "onBlur"), Ha(za, "onTransitionRun"), Ha(qa, "onTransitionStart"), Ha(Ma, "onTransitionCancel"), Ha(Ga, "onTransitionEnd"), kn("onMouseEnter", ["mouseout", "mouseover"]), kn("onMouseLeave", ["mouseout", "mouseover"]), kn("onPointerEnter", ["pointerout", "pointerover"]), kn("onPointerLeave", ["pointerout", "pointerover"]), xn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), xn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), xn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), xn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), xn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), xn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var cd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        ud = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cd));
      function pd(e, n) {
        n = !!(4 & n);
        for (var t = 0; t < e.length; t++) {
          var a = e[t],
            r = a.event;
          a = a.listeners;
          e: {
            var s = void 0;
            if (n) for (var i = a.length - 1; 0 <= i; i--) {
              var o = a[i],
                l = o.instance,
                c = o.currentTarget;
              if (o = o.listener, l !== s && r.isPropagationStopped()) break e;
              s = o, r.currentTarget = c;
              try {
                s(r);
              } catch (e) {
                Za(e);
              }
              r.currentTarget = null, s = l;
            } else for (i = 0; i < a.length; i++) {
              if (l = (o = a[i]).instance, c = o.currentTarget, o = o.listener, l !== s && r.isPropagationStopped()) break e;
              s = o, r.currentTarget = c;
              try {
                s(r);
              } catch (e) {
                Za(e);
              }
              r.currentTarget = null, s = l;
            }
          }
        }
      }
      function dd(e, n) {
        var t = n[rn];
        void 0 === t && (t = n[rn] = new Set());
        var a = e + "__bubble";
        t.has(a) || (bd(n, e, 2, !1), t.add(a));
      }
      function md(e, n, t) {
        var a = 0;
        n && (a |= 4), bd(t, e, a, n);
      }
      var gd = "_reactListening" + Math.random().toString(36).slice(2);
      function hd(e) {
        if (!e[gd]) {
          e[gd] = !0, yn.forEach((function (n) {
            "selectionchange" !== n && (ud.has(n) || md(n, !1, e), md(n, !0, e));
          }));
          var n = 9 === e.nodeType ? e : e.ownerDocument;
          null === n || n[gd] || (n[gd] = !0, md("selectionchange", !1, n));
        }
      }
      function bd(e, n, t, a) {
        switch (jg(n)) {
          case 2:
            var r = _g;
            break;
          case 8:
            r = xg;
            break;
          default:
            r = kg;
        }
        t = r.bind(null, n, t, e), r = void 0, !ot || "touchstart" !== n && "touchmove" !== n && "wheel" !== n || (r = !0), a ? void 0 !== r ? e.addEventListener(n, t, {
          capture: !0,
          passive: r
        }) : e.addEventListener(n, t, !0) : void 0 !== r ? e.addEventListener(n, t, {
          passive: r
        }) : e.addEventListener(n, t, !1);
      }
      function fd(e, n, t, a, r) {
        var s = a;
        if (!(1 & n || 2 & n || null === a)) e: for (;;) {
          if (null === a) return;
          var o = a.tag;
          if (3 === o || 4 === o) {
            var l = a.stateNode.containerInfo;
            if (l === r) break;
            if (4 === o) for (o = a.return; null !== o;) {
              var c = o.tag;
              if ((3 === c || 4 === c) && o.stateNode.containerInfo === r) return;
              o = o.return;
            }
            for (; null !== l;) {
              if (null === (o = dn(l))) return;
              if (5 === (c = o.tag) || 6 === c || 26 === c || 27 === c) {
                a = s = o;
                continue e;
              }
              l = l.parentNode;
            }
          }
          a = a.return;
        }
        at((function () {
          var a = s,
            r = Yn(t),
            o = [];
          e: {
            var l = Da.get(e);
            if (void 0 !== l) {
              var c = xt,
                u = e;
              switch (e) {
                case "keypress":
                  if (0 === dt(t)) break e;
                case "keydown":
                case "keyup":
                  c = Lt;
                  break;
                case "focusin":
                  u = "focus", c = Ct;
                  break;
                case "focusout":
                  u = "blur", c = Ct;
                  break;
                case "beforeblur":
                case "afterblur":
                  c = Ct;
                  break;
                case "click":
                  if (2 === t.button) break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  c = vt;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  c = jt;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  c = zt;
                  break;
                case La:
                case Ia:
                case Oa:
                  c = St;
                  break;
                case Ga:
                  c = qt;
                  break;
                case "scroll":
                case "scrollend":
                  c = wt;
                  break;
                case "wheel":
                  c = Mt;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  c = Et;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  c = It;
                  break;
                case "submit":
                  c = Ot;
                  break;
                case "toggle":
                case "beforetoggle":
                  c = Gt;
              }
              var p = !!(4 & n),
                d = !p && ("scroll" === e || "scrollend" === e),
                m = p ? null !== l ? l + "Capture" : null : l;
              p = [];
              for (var g, h = a; null !== h;) {
                var b = h;
                if (g = b.stateNode, 5 !== (b = b.tag) && 26 !== b && 27 !== b || null === g || null === m || null != (b = rt(h, m)) && p.push(yd(h, b, g)), d) break;
                h = h.return;
              }
              0 < p.length && (l = new c(l, u, null, t, r), o.push({
                event: l,
                listeners: p
              }));
            }
          }
          if (!(7 & n)) {
            if (l = "mouseout" === e || "pointerout" === e, (c = "mouseover" === e || "pointerover" === e) && t !== Kn && (u = t.relatedTarget || t.fromElement) && (dn(u) || u[an]) || (l || c) && (u = r.window === r ? r : (c = r.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (l = a, null !== (c = (c = t.relatedTarget || t.toElement) ? dn(c) : null) && (d = i(c), p = c.tag, c !== d || 5 !== p && 27 !== p && 6 !== p) && (c = null)) : (l = null, c = a), l !== c && (p = vt, b = "onMouseLeave", m = "onMouseEnter", h = "mouse", "pointerout" !== e && "pointerover" !== e || (p = It, b = "onPointerLeave", m = "onPointerEnter", h = "pointer"), d = null == l ? u : gn(l), g = null == c ? u : gn(c), (u = new p(b, h + "leave", l, t, r)).target = d, u.relatedTarget = g, b = null, dn(r) === a && ((p = new p(m, h + "enter", c, t, r)).target = g, p.relatedTarget = d, b = p), d = b, p = l && c ? w(l, c, xd) : null, null !== l && kd(o, u, l, p, !1), null !== c && null !== d && kd(o, d, c, p, !0))), "select" === (c = (l = a ? gn(a) : window).nodeName && l.nodeName.toLowerCase()) || "input" === c && "file" === l.type) var f = sa;else if (Jt(l)) {
              if (ca) f = ha;else {
                f = ma;
                var y = da;
              }
            } else !(c = l.nodeName) || "input" !== c.toLowerCase() || "checkbox" !== l.type && "radio" !== l.type ? a && Vn(a.elementType) && (f = sa) : f = ga;
            switch (f && (f = f(e, a)) ? ea(o, f, t, r) : y && y(e, l, a), y = a ? gn(a) : window, e) {
              case "focusin":
                (Jt(y) || "true" === y.contentEditable) && (ja = y, Ca = a, Sa = null);
                break;
              case "focusout":
                Sa = Ca = ja = null;
                break;
              case "mousedown":
                Ea = !0;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Ea = !1, Aa(o, t, r);
                break;
              case "selectionchange":
                if (va) break;
              case "keydown":
              case "keyup":
                Aa(o, t, r);
            }
            var _;
            if (Bt) e: {
              switch (e) {
                case "compositionstart":
                  var x = "onCompositionStart";
                  break e;
                case "compositionend":
                  x = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  x = "onCompositionUpdate";
                  break e;
              }
              x = void 0;
            } else Kt ? Zt(e, t) && (x = "onCompositionEnd") : "keydown" === e && 229 === t.keyCode && (x = "onCompositionStart");
            x && (Vt && "ko" !== t.locale && (Kt || "onCompositionStart" !== x ? "onCompositionEnd" === x && Kt && (_ = pt()) : (ct = "value" in (lt = r) ? lt.value : lt.textContent, Kt = !0)), 0 < (y = _d(a, x)).length && (x = new At(x, e, null, t, r), o.push({
              event: x,
              listeners: y
            }), _ ? x.data = _ : null !== (_ = Xt(t)) && (x.data = _))), (_ = Ut ? function (e, n) {
              switch (e) {
                case "compositionend":
                  return Xt(n);
                case "keypress":
                  return 32 !== n.which ? null : (Qt = !0, Wt);
                case "textInput":
                  return (e = n.data) === Wt && Qt ? null : e;
                default:
                  return null;
              }
            }(e, t) : function (e, n) {
              if (Kt) return "compositionend" === e || !Bt && Zt(e, n) ? (e = pt(), ut = ct = lt = null, Kt = !1, e) : null;
              switch (e) {
                case "paste":
                default:
                  return null;
                case "keypress":
                  if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
                    if (n.char && 1 < n.char.length) return n.char;
                    if (n.which) return String.fromCharCode(n.which);
                  }
                  return null;
                case "compositionend":
                  return Vt && "ko" !== n.locale ? null : n.data;
              }
            }(e, t)) && 0 < (x = _d(a, "onBeforeInput")).length && (y = new At("onBeforeInput", "beforeinput", null, t, r), o.push({
              event: y,
              listeners: x
            }), y.data = _), function (e, n, t, a, r) {
              if ("submit" === n && t && t.stateNode === r) {
                var s = ld((r[tn] || null).action),
                  i = a.submitter;
                i && null !== (n = (n = i[tn] || null) ? ld(n.formAction) : i.getAttribute("formAction")) && (s = n, i = null);
                var o = new xt("action", "action", null, a, r);
                e.push({
                  event: o,
                  listeners: [{
                    instance: null,
                    listener: function () {
                      if (a.defaultPrevented) {
                        if (0 !== Jp) {
                          var e = new FormData(r, i);
                          Eo(t, {
                            pending: !0,
                            data: e,
                            method: r.method,
                            action: s
                          }, null, e);
                        }
                      } else "function" == typeof s && (o.preventDefault(), e = new FormData(r, i), Eo(t, {
                        pending: !0,
                        data: e,
                        method: r.method,
                        action: s
                      }, s, e));
                    },
                    currentTarget: r
                  }]
                });
              }
            }(o, e, a, t, r);
          }
          pd(o, n);
        }));
      }
      function yd(e, n, t) {
        return {
          instance: e,
          listener: n,
          currentTarget: t
        };
      }
      function _d(e, n) {
        for (var t = n + "Capture", a = []; null !== e;) {
          var r = e,
            s = r.stateNode;
          if (5 !== (r = r.tag) && 26 !== r && 27 !== r || null === s || (null != (r = rt(e, t)) && a.unshift(yd(e, r, s)), null != (r = rt(e, n)) && a.push(yd(e, r, s))), 3 === e.tag) return a;
          e = e.return;
        }
        return [];
      }
      function xd(e) {
        if (null === e) return null;
        do {
          e = e.return;
        } while (e && 5 !== e.tag && 27 !== e.tag);
        return e || null;
      }
      function kd(e, n, t, a, r) {
        for (var s = n._reactName, i = []; null !== t && t !== a;) {
          var o = t,
            l = o.alternate,
            c = o.stateNode;
          if (o = o.tag, null !== l && l === a) break;
          5 !== o && 26 !== o && 27 !== o || null === c || (l = c, r ? null != (c = rt(t, s)) && i.unshift(yd(t, c, l)) : r || null != (c = rt(t, s)) && i.push(yd(t, c, l))), t = t.return;
        }
        0 !== i.length && e.push({
          event: n,
          listeners: i
        });
      }
      var wd = /\r\n?/g,
        $d = /\u0000|\uFFFD/g;
      function vd(e) {
        return ("string" == typeof e ? e : "" + e).replace(wd, "\n").replace($d, "");
      }
      function jd(e, n) {
        return n = vd(n), vd(e) === n;
      }