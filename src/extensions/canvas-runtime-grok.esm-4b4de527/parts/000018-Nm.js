function Nm(e, n, t, a, i, s, o, l, c, u, m, d) {
        e.cancelPendingCommit = null;
        do {
          Mm();
        } while (0 !== Vu);
        if (6 & vu) throw Error(r(327));
        if (null !== n) {
          if (n === e.current) throw Error(r(177));
          e === ju && (Cu = ju = null, Eu = 0), Yu = n, Ku = e, Qu = t, Ju = i, em = a, function (e, n, t, a, r, i, s) {
            var o = n.lanes | n.childLanes;
            if (Zu = o, function (e, n, t, a, r, i) {
              var s = e.pendingLanes;
              e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
              var o = e.entanglements,
                l = e.expirationTimes,
                c = e.hiddenUpdates;
              for (t = s & ~t; 0 < t;) {
                var u = 31 - Le(t),
                  m = 1 << u;
                o[u] = 0, l[u] = -1;
                var d = c[u];
                if (null !== d) for (c[u] = null, u = 0; u < d.length; u++) {
                  var p = d[u];
                  null !== p && (p.lane &= -536870913);
                }
                t &= ~m;
              }
              0 !== a && Ue(e, a, 0), 0 !== i && 0 === r && 0 !== e.tag && (e.suspendedLanes |= i & ~(s & ~n));
            }(e, t, o |= Za, a, r, i), tm = null, (335544064 & t) === t ? (am = function (e) {
              var n = e.transitionTypes;
              return e.transitionTypes = null, n;
            }(e), a = 10262) : (am = null, a = 10256), n.subtreeFlags & a || n.flags & a ? (e.callbackNode = null, e.callbackPriority = 0, function (e, n) {
              fe(e, n);
            }(je, (function () {
              return Fm(), null;
            }))) : (e.callbackNode = null, e.callbackPriority = 0), uc = !1, a = !!(13878 & n.flags), !!(13878 & n.subtreeFlags) || a) {
              a = U.T, U.T = null, r = V.p, V.p = 2, i = vu, vu |= 4;
              try {
                !function (e, n, t) {
                  if (e = e.containerInfo, Td = _b, wa(e = $a(e))) {
                    if ("selectionStart" in e) var a = {
                      start: e.selectionStart,
                      end: e.selectionEnd
                    };else e: {
                      var r = (a = (a = e.ownerDocument) && a.defaultView || window).getSelection && a.getSelection();
                      if (r && 0 !== r.rangeCount) {
                        a = r.anchorNode;
                        var i = r.anchorOffset,
                          s = r.focusNode;
                        r = r.focusOffset;
                        try {
                          a.nodeType, s.nodeType;
                        } catch (e) {
                          a = null;
                          break e;
                        }
                        var o = 0,
                          l = -1,
                          c = -1,
                          u = 0,
                          m = 0,
                          d = e,
                          p = null;
                        n: for (;;) {
                          for (var b; d !== a || 0 !== i && 3 !== d.nodeType || (l = o + i), d !== s || 0 !== r && 3 !== d.nodeType || (c = o + r), 3 === d.nodeType && (o += d.nodeValue.length), null !== (b = d.firstChild);) p = d, d = b;
                          for (;;) {
                            if (d === e) break n;
                            if (p === a && ++u === i && (l = o), p === s && ++m === r && (c = o), null !== (b = d.nextSibling)) break;
                            p = (d = p).parentNode;
                          }
                          d = b;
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
                  for (Pd = {
                    focusedElem: e,
                    selectionRange: a
                  }, _b = !1, Ic = n, n = (t = (335544064 & t) === t) ? 9270 : 1024; null !== Ic;) {
                    if (e = Ic, t && null !== (a = e.deletions)) for (i = 0; i < a.length; i++) t && $c(a[i]);
                    if (null === e.alternate && 2 & e.flags) t && dc(e), Dc(t);else {
                      if (22 === e.tag) {
                        if (a = e.alternate, null !== e.memoizedState) {
                          null !== a && null === a.memoizedState && t && $c(a), Dc(t);
                          continue;
                        }
                        if (null !== a && null !== a.memoizedState) {
                          t && dc(e), Dc(t);
                          continue;
                        }
                      }
                      a = e.child, e.subtreeFlags & n && null !== a ? (a.return = e, Ic = a) : (t && wc(e), Dc(t));
                    }
                  }
                  mc = null;
                }(e, n, t);
              } finally {
                vu = i, V.p = r, U.T = a;
              }
            }
            Vu = 1, uc ? nm = function (e, n, t, a, r, i, s, o, l) {
              var c = 9 === n.nodeType ? n : n.ownerDocument;
              try {
                var u = c.startViewTransition({
                  update: function () {
                    var n = c.defaultView,
                      t = n.navigation && n.navigation.transition,
                      s = c.fonts.status;
                    a();
                    var o = [];
                    if ("loaded" === s && (function (e) {
                      e.documentElement.clientHeight;
                    }(c), "loading" === c.fonts.status && o.push(c.fonts.ready)), s = o.length, null !== e) for (var l = e.suspenseyImages, u = 0, m = 0; m < l.length; m++) {
                      var d = l[m];
                      if (!d.complete) {
                        var p = d.getBoundingClientRect();
                        if (0 < p.bottom && 0 < p.right && p.top < n.innerHeight && p.left < n.innerWidth) {
                          if ((u += eb(d)) > tb) {
                            o.length = s;
                            break;
                          }
                          d = new Promise(Jd.bind(d)), o.push(d);
                        }
                      }
                    }
                    return 0 < o.length ? (n = Promise.race([Promise.all(o), new Promise((function (e) {
                      return setTimeout(e, 500);
                    }))]).then(r, r), (t ? Promise.allSettled([t.finished, n]) : n).then(i, i)) : (r(), t ? t.finished.then(i, i) : void i());
                  },
                  types: t
                });
                c.__reactViewTransition = u;
                var m = [];
                return u.ready.then((function () {
                  for (var e = c.documentElement.getAnimations({
                      subtree: !0
                    }), n = 0; n < e.length; n++) {
                    var t = e[n],
                      a = t.effect,
                      r = a.pseudoElement;
                    if (null != r && r.startsWith("::view-transition")) {
                      m.push(t), t = a.getKeyframes();
                      for (var i = r = void 0, o = !0, l = 0; l < t.length; l++) {
                        var u = t[l],
                          d = u.width;
                        if (void 0 === r) r = d;else if (r !== d) {
                          o = !1;
                          break;
                        }
                        if (d = u.height, void 0 === i) i = d;else if (i !== d) {
                          o = !1;
                          break;
                        }
                        delete u.width, delete u.height, "none" === u.transform && delete u.transform;
                      }
                      o && void 0 !== r && void 0 !== i && (a.setKeyframes(t), (o = getComputedStyle(a.target, a.pseudoElement)).width !== r || o.height !== i) && ((o = t[0]).width = r, o.height = i, (o = t[t.length - 1]).width = r, o.height = i, a.setKeyframes(t));
                    }
                  }
                  s();
                }), (function (e) {
                  c.__reactViewTransition === u && (c.__reactViewTransition = null);
                  try {
                    if ("object" == typeof e && null !== e && "InvalidStateError" === e.name) "View transition was skipped because document visibility state is hidden." !== e.message && "Skipping view transition because document visibility state has become hidden." !== e.message && "Skipping view transition because viewport size changed." !== e.message && "Transition was aborted because of invalid state" !== e.message || (e = null);
                    null !== e && l(e);
                  } finally {
                    a(), r(), s();
                  }
                })), u.finished.finally((function () {
                  for (var e = 0; e < m.length; e++) m[e].cancel();
                  c.__reactViewTransition === u && (c.__reactViewTransition = null), o();
                })), u;
              } catch (e) {
                return a(), r(), s(), null;
              }
            }(s, e.containerInfo, am, Lm, Im, Pm, Rm, Fm, Tm) : (Lm(), Im(), Rm());
          }(e, n, t, o, l, c, d);
        }
      }
      function Tm(e) {
        0 !== Vu && (0, Ku.onRecoverableError)(e, {
          componentStack: null
        });
      }
      function Pm() {
        3 === Vu && (Vu = 0, ru(Yu, Ku), Vu = 4);
      }
      function Lm() {
        if (1 === Vu) {
          Vu = 0;
          var e = Ku,
            n = Yu,
            t = Qu,
            a = !!(13878 & n.flags);
          if (13878 & n.subtreeFlags || a) {
            a = U.T, U.T = null;
            var r = V.p;
            V.p = 2;
            var i = vu;
            vu |= 4;
            try {
              Oc = Mc = !1, eu(n, e, t), t = Pd;
              var s = $a(e.containerInfo),
                o = t.focusedElem,
                l = t.selectionRange;
              if (s !== o && o && o.ownerDocument && ka(o.ownerDocument.documentElement, o)) {
                if (null !== l && wa(o)) {
                  var c = l.start,
                    u = l.end;
                  if (void 0 === u && (u = c), "selectionStart" in o) o.selectionStart = c, o.selectionEnd = Math.min(u, o.value.length);else {
                    var m = o.ownerDocument || document,
                      d = m && m.defaultView || window;
                    if (d.getSelection) {
                      var p = d.getSelection(),
                        b = o.textContent.length,
                        g = Math.min(l.start, b),
                        h = void 0 === l.end ? g : Math.min(l.end, b);
                      !p.extend && g > h && (s = h, h = g, g = s);
                      var f = xa(o, g),
                        _ = xa(o, h);
                      if (f && _ && (1 !== p.rangeCount || p.anchorNode !== f.node || p.anchorOffset !== f.offset || p.focusNode !== _.node || p.focusOffset !== _.offset)) {
                        var y = m.createRange();
                        y.setStart(f.node, f.offset), p.removeAllRanges(), g > h ? (p.addRange(y), p.extend(_.node, _.offset)) : (y.setEnd(_.node, _.offset), p.addRange(y));
                      }
                    }
                  }
                }
                for (m = [], p = o; p = p.parentNode;) 1 === p.nodeType && m.push({
                  element: p,
                  left: p.scrollLeft,
                  top: p.scrollTop
                });
                for ("function" == typeof o.focus && o.focus(), o = 0; o < m.length; o++) {
                  var x = m[o];
                  x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
                }
              }
              _b = !!Td, Pd = Td = null;
            } finally {
              vu = i, V.p = r, U.T = a;
            }
          }
          e.current = n, Vu = 2;
        }
      }
      function Im() {
        if (2 === Vu) {
          Vu = 0;
          var e = Ku,
            n = Yu,
            t = !!(8772 & n.flags);
          if (8772 & n.subtreeFlags || t) {
            t = U.T, U.T = null;
            var a = V.p;
            V.p = 2;
            var r = vu;
            vu |= 4;
            try {
              Gc(e, n.alternate, n);
            } finally {
              vu = r, V.p = a, U.T = t;
            }
          }
          Vu = 3;
        }
      }
      function Rm() {
        if (4 === Vu || 3 === Vu) {
          Vu = 0;
          var e = nm;
          nm = null, xe();
          var n = Ku,
            t = Yu,
            a = Qu,
            r = em,
            i = (335544064 & a) === a ? 10262 : 10256;
          if (t.subtreeFlags & i || t.flags & i ? Vu = 5 : (Vu = 0, Yu = Ku = null, Om(n, n.pendingLanes)), 0 === (i = n.pendingLanes) && (Uu = null), Qe(a), t = t.stateNode, Te && "function" == typeof Te.onCommitFiberRoot) try {
            Te.onCommitFiberRoot(Ne, t, void 0, !(128 & ~t.current.flags));
          } catch (e) {}
          if (null !== r) {
            t = U.T, i = V.p, V.p = 2, U.T = null;
            try {
              for (var s = n.onRecoverableError, o = 0; o < r.length; o++) {
                var l = r[o];
                s(l.value, {
                  componentStack: l.stack
                });
              }
            } finally {
              U.T = t, V.p = i;
            }
          }
          if (s = am, am = null, null !== (r = tm) && (tm = null, null === s && (s = []), null !== e)) for (l = 0; l < r.length; l++) void 0 !== (t = (0, r[l])(s)) && e.finished.finally(t);
          3 & Qu && Mm(), ed(n), i = n.pendingLanes, 261930 & a && 42 & i ? n === im ? rm++ : (rm = 0, im = n) : (rm = 0, im = null), nd(0, !1);
        }
      }
      function Om(e, n) {
        0 == (e.pooledCacheLanes &= n) && null != (n = e.pooledCache) && (e.pooledCache = null, ci(n));
      }
      function Mm() {
        return null !== nm && (nm.skipTransition(), nm = null), Lm(), Im(), Rm(), Fm();
      }
      function Fm() {
        if (5 !== Vu) return !1;
        var e = Ku,
          n = Zu;
        Zu = 0;
        var t = Qe(Qu),
          a = U.T,
          i = V.p;
        try {
          V.p = 32 > t ? 32 : t, U.T = null, t = Ju, Ju = null;
          var s = Ku,
            o = Qu;
          if (Vu = 0, Yu = Ku = null, Qu = 0, 6 & vu) throw Error(r(331));
          var l = vu;
          if (vu |= 4, yu(s.current), mu(s, s.current, o, t), vu = l, nd(0, !1), Te && "function" == typeof Te.onPostCommitFiberRoot) try {
            Te.onPostCommitFiberRoot(Ne, s);
          } catch (e) {}
          return !0;
        } finally {
          V.p = i, U.T = a, Om(e, n);
        }
      }
      function Dm(e, n, t) {
        n = fr(t, n), null !== (e = Xi(e, n = tl(e.stateNode, n, 2), 2)) && (We(e, 2), ed(e));
      }
      function Gm(e, n, t) {
        if (3 === e.tag) Dm(e, e, t);else for (; null !== n;) {
          if (3 === n.tag) {
            Dm(n, e, t);
            break;
          }
          if (1 === n.tag) {
            var a = n.stateNode;
            if ("function" == typeof n.type.getDerivedStateFromError || "function" == typeof a.componentDidCatch && (null === Uu || !Uu.has(a))) {
              e = fr(t, e), null !== (a = Xi(n, t = al(2), 2)) && (rl(t, a, n, e), We(a, 2), ed(a));
              break;
            }
          }
          n = n.return;
        }
      }
      function qm(e, n, t) {
        var a = e.pingCache;
        if (null === a) {
          a = e.pingCache = new wu();
          var r = new Set();
          a.set(n, r);
        } else void 0 === (r = a.get(n)) && (r = new Set(), a.set(n, r));
        r.has(t) || (Pu = !0, r.add(t), e = zm.bind(null, e, n, t), n.then(e, e));
      }
      function zm(e, n, t) {
        var a = e.pingCache;
        null !== a && a.delete(n), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, ju === e && (Eu & t) === t && (4 === Iu || 3 === Iu && (62914560 & Eu) === Eu && 300 > ke() - Bu ? 2 & vu ? Mu |= t : hm(e, 0) : Mu |= t, Du === Eu && (Du = 0)), ed(e);
      }
      function Bm(e, n) {
        0 === n && (n = Xe()), null !== (e = tr(e, n)) && (We(e, n), ed(e));
      }
      function Xm(e) {
        var n = e.memoizedState,
          t = 0;
        null !== n && (t = n.retryLane), Bm(e, t);
      }
      function Hm(e, n) {
        var t = 0;
        switch (e.tag) {
          case 31:
          case 13:
            var a = e.stateNode,
              i = e.memoizedState;
            null !== i && (t = i.retryLane);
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
        null !== a && a.delete(n), Bm(e, t);
      }
      var Wm,
        Um,
        Vm = null,
        Km = null,
        Ym = !1,
        Qm = !1,
        Zm = !1,
        Jm = 0;
      function ed(e) {
        e !== Km && null === e.next && (null === Km ? Vm = Km = e : Km = Km.next = e), Qm = !0, Ym || (Ym = !0, Bd((function () {
          6 & vu ? fe(we, td) : ad();
        })));
      }
      function nd(e, n) {
        if (!Zm && Qm) {
          Zm = !0;
          do {
            for (var t = !1, a = Vm; null !== a;) {
              if (!n) if (0 !== e) {
                var r = a.pendingLanes;
                if (0 === r) var i = 0;else {
                  var s = a.suspendedLanes,
                    o = a.pingedLanes;
                  i = (1 << 31 - Le(42 | e) + 1) - 1, i = 201326741 & (i &= r & ~(s & ~o)) ? 201326741 & i | 1 : i ? 2 | i : 0;
                }
                0 !== i && (t = !0, sd(a, i));
              } else i = Eu, !(3 & (i = Ge(a, a === ju ? i : 0, null !== a.cancelPendingCommit || -1 !== a.timeoutHandle))) || qe(a, i) || (t = !0, sd(a, i));
              a = a.next;
            }
          } while (t);
          Zm = !1;
        }
      }
      function td() {
        ad();
      }
      function ad() {
        Qm = Ym = !1;
        var e = 0;
        0 !== Jm && function () {
          var e = window.event;
          if (e && "popstate" === e.type) return e !== Fd && (Fd = e, !0);
          return Fd = null, !1;
        }() && (e = Jm);
        for (var n = ke(), t = null, a = Vm; null !== a;) {
          var r = a.next,
            i = rd(a, n);
          0 === i ? (a.next = null, null === t ? Vm = r : t.next = r, null === r && (Km = t)) : (t = a, (0 !== e || 3 & i) && (Qm = !0)), a = r;
        }
        0 !== Vu && 5 !== Vu || nd(e, !1), 0 !== Jm && (Jm = 0);
      }
      function rd(e, n) {
        for (var t = e.suspendedLanes, a = e.pingedLanes, r = e.expirationTimes, i = -62914561 & e.pendingLanes; 0 < i;) {
          var s = 31 - Le(i),
            o = 1 << s,
            l = r[s];
          -1 === l ? o & t && !(o & a) || (r[s] = Be(o, n)) : l <= n && (e.expiredLanes |= o), i &= ~o;
        }
        if (t = Eu, t = Ge(e, e === (n = ju) ? t : 0, null !== e.cancelPendingCommit || -1 !== e.timeoutHandle), a = e.callbackNode, 0 === t || e === n && (2 === Su || 9 === Su) || null !== e.cancelPendingCommit) return null !== a && null !== a && _e(a), e.callbackNode = null, e.callbackPriority = 0;
        if (!(3 & t) || qe(e, t)) {
          if ((n = t & -t) === e.callbackPriority) return n;
          switch (null !== a && _e(a), Qe(t)) {
            case 2:
            case 8:
              t = ve;
              break;
            case 32:
            default:
              t = je;
              break;
            case 268435456:
              t = Ee;
          }
          return a = id.bind(null, e), t = fe(t, a), e.callbackPriority = n, e.callbackNode = t, n;
        }
        return null !== a && null !== a && _e(a), e.callbackPriority = 2, e.callbackNode = null, 2;
      }
      function id(e, n) {
        if (0 !== Vu && 5 !== Vu) return e.callbackNode = null, e.callbackPriority = 0, null;
        var t = e.callbackNode;
        if (Mm() && e.callbackNode !== t) return null;
        var a = Eu;
        return 0 === (a = Ge(e, e === ju ? a : 0, null !== e.cancelPendingCommit || -1 !== e.timeoutHandle)) ? null : (um(e, a, n), rd(e, ke()), null != e.callbackNode && e.callbackNode === t ? id.bind(null, e) : null);
      }
      function sd(e, n) {
        if (Mm()) return null;
        um(e, n, !0);
      }
      function od() {
        if (0 === Jm) {
          var e = bi;
          0 === e && (e = Oe, !(261888 & (Oe <<= 1)) && (Oe = 256)), Jm = e;
        }
        return Jm;
      }
      function ld(e) {
        return null == e || "symbol" == typeof e || "boolean" == typeof e ? null : "function" == typeof e ? e : Kn(e);
      }
      for (Um = 0; Um < Ba.length; Um++) Xa((Wm = Ba[Um]).toLowerCase(), "on" + (Wm[0].toUpperCase() + Wm.slice(1)));
      Xa(Ra, "onAnimationEnd"), Xa(Oa, "onAnimationIteration"), Xa(Ma, "onAnimationStart"), Xa("dblclick", "onDoubleClick"), Xa("focusin", "onFocus"), Xa("focusout", "onBlur"), Xa(Fa, "onTransitionRun"), Xa(Da, "onTransitionStart"), Xa(Ga, "onTransitionCancel"), Xa(qa, "onTransitionEnd"), kn("onMouseEnter", ["mouseout", "mouseover"]), kn("onMouseLeave", ["mouseout", "mouseover"]), kn("onPointerEnter", ["pointerout", "pointerover"]), kn("onPointerLeave", ["pointerout", "pointerover"]), xn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), xn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), xn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), xn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), xn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), xn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var cd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        ud = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cd));
      function md(e, n) {
        n = !!(4 & n);
        for (var t = 0; t < e.length; t++) {
          var a = e[t],
            r = a.event;
          a = a.listeners;
          e: {
            var i = void 0;
            if (n) for (var s = a.length - 1; 0 <= s; s--) {
              var o = a[s],
                l = o.instance,
                c = o.currentTarget;
              if (o = o.listener, l !== i && r.isPropagationStopped()) break e;
              i = o, r.currentTarget = c;
              try {
                i(r);
              } catch (e) {
                Ka(e);
              }
              r.currentTarget = null, i = l;
            } else for (s = 0; s < a.length; s++) {
              if (l = (o = a[s]).instance, c = o.currentTarget, o = o.listener, l !== i && r.isPropagationStopped()) break e;
              i = o, r.currentTarget = c;
              try {
                i(r);
              } catch (e) {
                Ka(e);
              }
              r.currentTarget = null, i = l;
            }
          }
        }
      }
      function dd(e, n) {
        var t = n[rn];
        void 0 === t && (t = n[rn] = new Set());
        var a = e + "__bubble";
        t.has(a) || (hd(n, e, 2, !1), t.add(a));
      }
      function pd(e, n, t) {
        var a = 0;
        n && (a |= 4), hd(t, e, a, n);
      }
      var bd = "_reactListening" + Math.random().toString(36).slice(2);
      function gd(e) {
        if (!e[bd]) {
          e[bd] = !0, _n.forEach((function (n) {
            "selectionchange" !== n && (ud.has(n) || pd(n, !1, e), pd(n, !0, e));
          }));
          var n = 9 === e.nodeType ? e : e.ownerDocument;
          null === n || n[bd] || (n[bd] = !0, pd("selectionchange", !1, n));
        }
      }
      function hd(e, n, t, a) {
        switch (jb(n)) {
          case 2:
            var r = yb;
            break;
          case 8:
            r = xb;
            break;
          default:
            r = kb;
        }
        t = r.bind(null, n, t, e), r = void 0, !ot || "touchstart" !== n && "touchmove" !== n && "wheel" !== n || (r = !0), a ? void 0 !== r ? e.addEventListener(n, t, {
          capture: !0,
          passive: r
        }) : e.addEventListener(n, t, !0) : void 0 !== r ? e.addEventListener(n, t, {
          passive: r
        }) : e.addEventListener(n, t, !1);
      }
      function fd(e, n, t, a, r) {
        var i = a;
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
                a = i = o;
                continue e;
              }
              l = l.parentNode;
            }
          }
          a = a.return;
        }
        at((function () {
          var a = i,
            r = Zn(t),
            o = [];
          e: {
            var l = za.get(e);
            if (void 0 !== l) {
              var c = xt,
                u = e;
              switch (e) {
                case "keypress":
                  if (0 === dt(t)) break e;
                case "keydown":
                case "keyup":
                  c = Rt;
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
                  c = Ft;
                  break;
                case Ra:
                case Oa:
                case Ma:
                  c = Et;
                  break;
                case qa:
                  c = Dt;
                  break;
                case "scroll":
                case "scrollend":
                  c = $t;
                  break;
                case "wheel":
                  c = Gt;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  c = St;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  c = Ot;
                  break;
                case "submit":
                  c = Mt;
                  break;
                case "toggle":
                case "beforetoggle":
                  c = qt;
              }
              var m = !!(4 & n),
                d = !m && ("scroll" === e || "scrollend" === e),
                p = m ? null !== l ? l + "Capture" : null : l;
              m = [];
              for (var b, g = a; null !== g;) {
                var h = g;
                if (b = h.stateNode, 5 !== (h = h.tag) && 26 !== h && 27 !== h || null === b || null === p || null != (h = rt(g, p)) && m.push(_d(g, h, b)), d) break;
                g = g.return;
              }
              0 < m.length && (l = new c(l, u, null, t, r), o.push({
                event: l,
                listeners: m
              }));
            }
          }
          if (!(7 & n)) {
            if (l = "mouseout" === e || "pointerout" === e, (c = "mouseover" === e || "pointerover" === e) && t !== Qn && (u = t.relatedTarget || t.fromElement) && (dn(u) || u[an]) || (l || c) && (u = r.window === r ? r : (c = r.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (l = a, null !== (c = (c = t.relatedTarget || t.toElement) ? dn(c) : null) && (d = s(c), m = c.tag, c !== d || 5 !== m && 27 !== m && 6 !== m) && (c = null)) : (l = null, c = a), l !== c && (m = vt, h = "onMouseLeave", p = "onMouseEnter", g = "mouse", "pointerout" !== e && "pointerover" !== e || (m = Ot, h = "onPointerLeave", p = "onPointerEnter", g = "pointer"), d = null == l ? u : bn(l), b = null == c ? u : bn(c), (u = new m(h, g + "leave", l, t, r)).target = d, u.relatedTarget = b, h = null, dn(r) === a && ((m = new m(p, g + "enter", c, t, r)).target = b, m.relatedTarget = d, h = m), d = h, m = l && c ? $(l, c, xd) : null, null !== l && kd(o, u, l, m, !1), null !== c && null !== d && kd(o, d, c, m, !0))), "select" === (c = (l = a ? bn(a) : window).nodeName && l.nodeName.toLowerCase()) || "input" === c && "file" === l.type) var f = ia;else if (Jt(l)) {
              if (ca) f = ga;else {
                f = pa;
                var _ = da;
              }
            } else !(c = l.nodeName) || "input" !== c.toLowerCase() || "checkbox" !== l.type && "radio" !== l.type ? a && Wn(a.elementType) && (f = ia) : f = ba;
            switch (f && (f = f(e, a)) ? ea(o, f, t, r) : _ && _(e, l, a), _ = a ? bn(a) : window, e) {
              case "focusin":
                (Jt(_) || "true" === _.contentEditable) && (ja = _, Ca = a, Ea = null);
                break;
              case "focusout":
                Ea = Ca = ja = null;
                break;
              case "mousedown":
                Sa = !0;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Sa = !1, Aa(o, t, r);
                break;
              case "selectionchange":
                if (va) break;
              case "keydown":
              case "keyup":
                Aa(o, t, r);
            }
            var y;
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
            } else Qt ? Kt(e, t) && (x = "onCompositionEnd") : "keydown" === e && 229 === t.keyCode && (x = "onCompositionStart");
            x && (Wt && "ko" !== t.locale && (Qt || "onCompositionStart" !== x ? "onCompositionEnd" === x && Qt && (y = mt()) : (ct = "value" in (lt = r) ? lt.value : lt.textContent, Qt = !0)), 0 < (_ = yd(a, x)).length && (x = new At(x, e, null, t, r), o.push({
              event: x,
              listeners: _
            }), y ? x.data = y : null !== (y = Yt(t)) && (x.data = y))), (y = Ht ? function (e, n) {
              switch (e) {
                case "compositionend":
                  return Yt(n);
                case "keypress":
                  return 32 !== n.which ? null : (Vt = !0, Ut);
                case "textInput":
                  return (e = n.data) === Ut && Vt ? null : e;
                default:
                  return null;
              }
            }(e, t) : function (e, n) {
              if (Qt) return "compositionend" === e || !Bt && Kt(e, n) ? (e = mt(), ut = ct = lt = null, Qt = !1, e) : null;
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
                  return Wt && "ko" !== n.locale ? null : n.data;
              }
            }(e, t)) && 0 < (x = yd(a, "onBeforeInput")).length && (_ = new At("onBeforeInput", "beforeinput", null, t, r), o.push({
              event: _,
              listeners: x
            }), _.data = y), function (e, n, t, a, r) {
              if ("submit" === n && t && t.stateNode === r) {
                var i = ld((r[tn] || null).action),
                  s = a.submitter;
                s && null !== (n = (n = s[tn] || null) ? ld(n.formAction) : s.getAttribute("formAction")) && (i = n, s = null);
                var o = new xt("action", "action", null, a, r);
                e.push({
                  event: o,
                  listeners: [{
                    instance: null,
                    listener: function () {
                      if (a.defaultPrevented) {
                        if (0 !== Jm) {
                          var e = new FormData(r, s);
                          So(t, {
                            pending: !0,
                            data: e,
                            method: r.method,
                            action: i
                          }, null, e);
                        }
                      } else "function" == typeof i && (o.preventDefault(), e = new FormData(r, s), So(t, {
                        pending: !0,
                        data: e,
                        method: r.method,
                        action: i
                      }, i, e));
                    },
                    currentTarget: r
                  }]
                });
              }
            }(o, e, a, t, r);
          }
          md(o, n);
        }));
      }
      function _d(e, n, t) {
        return {
          instance: e,
          listener: n,
          currentTarget: t
        };
      }
      function yd(e, n) {
        for (var t = n + "Capture", a = []; null !== e;) {
          var r = e,
            i = r.stateNode;
          if (5 !== (r = r.tag) && 26 !== r && 27 !== r || null === i || (null != (r = rt(e, t)) && a.unshift(_d(e, r, i)), null != (r = rt(e, n)) && a.push(_d(e, r, i))), 3 === e.tag) return a;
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
        for (var i = n._reactName, s = []; null !== t && t !== a;) {
          var o = t,
            l = o.alternate,
            c = o.stateNode;
          if (o = o.tag, null !== l && l === a) break;
          5 !== o && 26 !== o && 27 !== o || null === c || (l = c, r ? null != (c = rt(t, i)) && s.unshift(_d(t, c, l)) : r || null != (c = rt(t, i)) && s.push(_d(t, c, l))), t = t.return;
        }
        0 !== s.length && e.push({
          event: n,
          listeners: s
        });
      }
      var $d = /\r\n?/g,
        wd = /\u0000|\uFFFD/g;
      function vd(e) {
        return ("string" == typeof e ? e : "" + e).replace($d, "\n").replace(wd, "");
      }
      function jd(e, n) {
        return n = vd(n), vd(e) === n;
      }