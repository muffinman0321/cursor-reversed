"use strict";

      var w = Zo(),
        Ol = Xo(),
        pt = Qo();
      function S(l) {
        var t = "https://react.dev/errors/" + l;
        if (1 < arguments.length) {
          t += "?args[]=" + encodeURIComponent(arguments[1]);
          for (var u = 2; u < arguments.length; u++) t += "&args[]=" + encodeURIComponent(arguments[u]);
        }
        return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      function Wa(l) {
        return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
      }
      function _t(l) {
        for (var t = l, u = t; u && !u.alternate;) t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
        for (; t.return;) t = t.return;
        return t.tag === 3 ? l : null;
      }
      function Fa(l) {
        if (l.tag === 13) {
          var t = l.memoizedState;
          if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
        }
        return null;
      }
      function $l(l) {
        if (l.tag === 31) {
          var t = l.memoizedState;
          if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
        }
        return null;
      }
      function et(l) {
        if (_t(l) !== l) throw Error(S(188));
      }
      function Bf(l) {
        var t = l.alternate;
        if (!t) {
          if (t = _t(l), t === null) throw Error(S(188));
          return t !== l ? null : l;
        }
        for (var u = l, a = t;;) {
          var e = u.return;
          if (e === null) break;
          var n = e.alternate;
          if (n === null) {
            if (a = e.return, a !== null) {
              u = a;
              continue;
            }
            break;
          }
          if (e.child === n.child) {
            for (n = e.child; n;) {
              if (n === u) return et(e), l;
              if (n === a) return et(e), t;
              n = n.sibling;
            }
            throw Error(S(188));
          }
          if (u.return !== a.return) u = e, a = n;else {
            for (var f = !1, c = e.child; c;) {
              if (c === u) {
                f = !0, u = e, a = n;
                break;
              }
              if (c === a) {
                f = !0, a = e, u = n;
                break;
              }
              c = c.sibling;
            }
            if (!f) {
              for (c = n.child; c;) {
                if (c === u) {
                  f = !0, u = n, a = e;
                  break;
                }
                if (c === a) {
                  f = !0, a = n, u = e;
                  break;
                }
                c = c.sibling;
              }
              if (!f) throw Error(S(189));
            }
          }
          if (u.alternate !== a) throw Error(S(190));
        }
        if (u.tag !== 3) throw Error(S(188));
        return u.stateNode.current === u ? l : t;
      }
      function Al(l) {
        var t = l.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6) return l;
        for (l = l.child; l !== null;) {
          if (t = Al(l), t !== null) return t;
          l = l.sibling;
        }
        return null;
      }
      function Q(l, t, u, a, e, n) {
        for (; l !== null;) {
          if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && u(l, a, e, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && Q(l.child, t, u, a, e, n)) return !0;
          l = l.sibling;
        }
        return !1;
      }
      function nt(l) {
        for (l = l.return; l !== null;) {
          if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
          l = l.return;
        }
        return null;
      }
      function wt(l) {
        var t = !1;
        for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27));) l = l.return;
        return t;
      }
      function $t(l) {
        var t = [null, null],
          u = nt(l);
        return u === null || Iu(t, l, u.child, {
          foundSelf: !1
        }), t;
      }
      function Iu(l, t, u, a) {
        for (; u !== null;) {
          if (u === t) a.foundSelf = !0;else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
            if (a.foundSelf) return l[1] = u, !0;
            l[0] = u;
          } else if ((u.tag !== 22 || u.memoizedState === null) && Iu(l, t, u.child, a)) return !0;
          u = u.sibling;
        }
        return !1;
      }
      function tl(l) {
        switch (l.tag) {
          case 5:
          case 27:
          case 6:
            return l.stateNode;
          case 3:
            return l.stateNode.containerInfo;
          default:
            throw Error(S(559));
        }
      }
      var Dt = null,
        ku = null;
      function Pu(l, t, u) {
        return l === u ? !0 : l === t ? (Dt = l, !0) : !1;
      }
      function Ia(l, t, u) {
        return l === u ? (ku = l, !1) : l === t ? (ku !== null && (Dt = l), !0) : !1;
      }
      function Mt(l) {
        if (l === null) return null;
        do l = l === null ? null : l.return; while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
        return l || null;
      }
      function Ut(l, t, u) {
        for (var a = 0, e = l; e; e = u(e)) a++;
        e = 0;
        for (var n = t; n; n = u(n)) e++;
        for (; 0 < a - e;) l = u(l), a--;
        for (; 0 < e - a;) t = u(t), e--;
        for (; a--;) {
          if (l === t || t !== null && l === t.alternate) return l;
          l = u(l), t = u(t);
        }
        return null;
      }
      var Z = Object.assign,
        We = Symbol.for("react.element"),
        Du = Symbol.for("react.transitional.element"),
        Ht = Symbol.for("react.portal"),
        Yl = Symbol.for("react.fragment"),
        la = Symbol.for("react.strict_mode"),
        ta = Symbol.for("react.profiler"),
        ua = Symbol.for("react.consumer"),
        b = Symbol.for("react.context"),
        H = Symbol.for("react.forward_ref"),
        D = Symbol.for("react.suspense"),
        k = Symbol.for("react.suspense_list"),
        ul = Symbol.for("react.memo"),
        Gl = Symbol.for("react.lazy");
      Symbol.for("react.scope");
      var Wt = Symbol.for("react.activity"),
        ka = Symbol.for("react.legacy_hidden");
      Symbol.for("react.tracing_marker");
      var Ct = Symbol.for("react.memo_cache_sentinel"),
        Ft = Symbol.for("react.view_transition"),
        Zy = Symbol.for("react.recoverable"),
        dv = Symbol.iterator;
      function Pa(l) {
        return l === null || typeof l != "object" ? null : (l = dv && l[dv] || l["@@iterator"], typeof l == "function" ? l : null);
      }
      var Vy = Symbol.for("react.client.reference");
      function Rf(l) {
        if (l == null) return null;
        if (typeof l == "function") return l.$$typeof === Vy ? null : l.displayName || l.name || null;
        if (typeof l == "string") return l;
        switch (l) {
          case Yl:
            return "Fragment";
          case ta:
            return "Profiler";
          case la:
            return "StrictMode";
          case D:
            return "Suspense";
          case k:
            return "SuspenseList";
          case Wt:
            return "Activity";
          case Ft:
            return "ViewTransition";
        }
        if (typeof l == "object") switch (l.$$typeof) {
          case Ht:
            return "Portal";
          case b:
            return l.displayName || "Context";
          case ua:
            return (l._context.displayName || "Context") + ".Consumer";
          case H:
            var t = l.render;
            return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
          case ul:
            return t = l.displayName || null, t !== null ? t : Rf(l.type) || "Memo";
          case Gl:
            t = l._payload, l = l._init;
            try {
              return Rf(l(t));
            } catch {}
        }
        return null;
      }
      var le = Array.isArray,
        _ = Ol.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        X = pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        Mu = {
          pending: !1,
          data: null,
          method: null,
          action: null
        },
        qf = [],
        aa = -1;
      function ht(l) {
        return {
          current: l
        };
      }
      function gl(l) {
        0 > aa || (l.current = qf[aa], qf[aa] = null, aa--);
      }
      function W(l, t) {
        aa++, qf[aa] = l.current, l.current = t;
      }
      var dt = ht(null),
        te = ht(null),
        It = ht(null),
        Fe = ht(null);
      function Ie(l, t) {
        switch (W(It, t), W(te, l), W(dt, null), t.nodeType) {
          case 9:
          case 11:
            l = (l = t.documentElement) && (l = l.namespaceURI) ? $1(l) : 0;
            break;
          default:
            if (l = t.tagName, t = t.namespaceURI) t = $1(t), l = W1(t, l);else switch (l) {
              case "svg":
                l = 1;
                break;
              case "math":
                l = 2;
                break;
              default:
                l = 0;
            }
        }
        gl(dt), W(dt, l);
      }
      function ea() {
        gl(dt), gl(te), gl(It);
      }
      function Yf(l) {
        var t = l.memoizedState;
        t !== null && (pa._currentValue = t.memoizedState, W(Fe, l)), t = dt.current;
        var u = W1(t, l.type);
        t !== u && (W(te, l), W(dt, u));
      }
      function ke(l) {
        te.current === l && (gl(dt), gl(te)), Fe.current === l && (gl(Fe), pa._currentValue = Mu);
      }
      var Gf, ov;
      function kt(l) {
        if (Gf === void 0) try {
          throw Error();
        } catch (u) {
          var t = u.stack.trim().match(/\n( *(at )?)/);
          Gf = t && t[1] || "", ov = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
        return `
` + Gf + l + ov;
      }
      var Qf = !1;
      function Xf(l, t) {
        if (!l || Qf) return "";
        Qf = !0;
        var u = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          var a = {
            DetermineComponentFrameRoot: function () {
              try {
                if (t) {
                  var T = function () {
                    throw Error();
                  };
                  if (Object.defineProperty(T.prototype, "props", {
                    set: function () {
                      throw Error();
                    }
                  }), typeof Reflect == "object" && Reflect.construct) {
                    try {
                      Reflect.construct(T, []);
                    } catch (s) {
                      var m = s;
                    }
                    Reflect.construct(l, [], T);
                  } else {
                    try {
                      T.call();
                    } catch (s) {
                      m = s;
                    }
                    T = !1;
                    try {
                      var o = Object.getOwnPropertyDescriptor(l.prototype, "props");
                      Object.defineProperty(l.prototype, "props", {
                        configurable: !0,
                        set: function () {
                          throw Error();
                        }
                      }), T = !0, new l();
                    } finally {
                      T && (o !== void 0 ? Object.defineProperty(l.prototype, "props", o) : delete l.prototype.props);
                    }
                  }
                } else {
                  try {
                    throw Error();
                  } catch (s) {
                    m = s;
                  }
                  (T = l()) && typeof T.catch == "function" && T.catch(function () {});
                }
              } catch (s) {
                if (s && m && typeof s.stack == "string") return [s.stack, m.stack];
              }
              return [null, null];
            }
          };
          a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
          var e = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
          e && e.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot"
          });
          var n = a.DetermineComponentFrameRoot(),
            f = n[0],
            c = n[1];
          if (f && c) {
            var i = f.split(`
`),
              h = c.split(`
`);
            for (e = a = 0; a < i.length && !i[a].includes("DetermineComponentFrameRoot");) a++;
            for (; e < h.length && !h[e].includes("DetermineComponentFrameRoot");) e++;
            if (a === i.length || e === h.length) for (a = i.length - 1, e = h.length - 1; 1 <= a && 0 <= e && i[a] !== h[e];) e--;
            for (; 1 <= a && 0 <= e; a--, e--) if (i[a] !== h[e]) {
              if (a !== 1 || e !== 1) do if (a--, e--, 0 > e || i[a] !== h[e]) {
                var g = `
` + i[a].replace(" at new ", " at ");
                return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
              } while (1 <= a && 0 <= e);
              break;
            }
          }
        } finally {
          Qf = !1, Error.prepareStackTrace = u;
        }
        return (u = l ? l.displayName || l.name : "") ? kt(u) : "";
      }
      function Ky(l, t) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            return kt(l.type);
          case 16:
            return kt("Lazy");
          case 13:
            return l.child !== t && t !== null ? kt("Suspense Fallback") : kt("Suspense");
          case 19:
            return kt("SuspenseList");
          case 0:
          case 15:
            return Xf(l.type, !1);
          case 11:
            return Xf(l.type.render, !1);
          case 1:
            return Xf(l.type, !0);
          case 31:
            return kt("Activity");
          case 30:
            return kt("ViewTransition");
          default:
            return "";
        }
      }
      function gv(l) {
        try {
          var t = "",
            u = null;
          do t += Ky(l, u), u = l, l = l.return; while (l);
          return t;
        } catch (a) {
          return `
Error generating stack: ` + a.message + `
` + a.stack;
        }
      }
      var jf = Object.prototype.hasOwnProperty,
        Zf = w.unstable_scheduleCallback,
        Vf = w.unstable_cancelCallback,
        xy = w.unstable_shouldYield,
        Ly = w.unstable_requestPaint,
        Ql = w.unstable_now,
        Jy = w.unstable_getCurrentPriorityLevel,
        Sv = w.unstable_ImmediatePriority,
        zv = w.unstable_UserBlockingPriority,
        Pe = w.unstable_NormalPriority,
        py = w.unstable_LowPriority,
        Tv = w.unstable_IdlePriority,
        wy = w.log,
        $y = w.unstable_setDisableYieldValue,
        ue = null,
        Xl = null;
      function Pt(l) {
        if (typeof wy == "function" && $y(l), Xl && typeof Xl.setStrictMode == "function") try {
          Xl.setStrictMode(ue, l);
        } catch {}
      }
      var jl = Math.clz32 ? Math.clz32 : Iy,
        Wy = Math.log,
        Fy = Math.LN2;
      function Iy(l) {
        return l >>>= 0, l === 0 ? 32 : 31 - (Wy(l) / Fy | 0) | 0;
      }
      var ln = 256,
        tn = 262144,
        un = 4194304;
      function Uu(l) {
        var t = l & 42;
        if (t !== 0) return t;
        switch (l & -l) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
            return 64;
          case 128:
            return 128;
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
            return l & -l;
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return l & 3932160;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return l & 62914560;
          case 67108864:
            return 67108864;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 0;
          default:
            return l;
        }
      }
      function an(l, t, u) {
        var a = l.pendingLanes;
        if (a === 0) return 0;
        var e = 0,
          n = l.suspendedLanes,
          f = l.pingedLanes;
        l = l.warmLanes;
        var c = a & 134217727;
        return c !== 0 ? (a = c & ~n, a !== 0 ? e = Uu(a) : (f &= c, f !== 0 ? e = Uu(f) : u || (u = c & ~l, u !== 0 && (e = Uu(u))))) : (c = a & ~n, c !== 0 ? e = Uu(c) : f !== 0 ? e = Uu(f) : u || (u = a & ~l, u !== 0 && (e = Uu(u)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : e;
      }
      function ae(l, t) {
        return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
      }
      function sv(l, t) {
        (t & 8) !== 0 && (t |= t & 32);
        var u = l.entangledLanes;
        if (u !== 0) for (l = l.entanglements, u &= t; 0 < u;) {
          var a = 31 - jl(u),
            e = 1 << a;
          t |= l[a], u &= ~e;
        }
        return t;
      }
      function ky(l, t) {
        switch (l) {
          case 1:
          case 2:
          case 4:
          case 8:
          case 64:
            return t + 250;
          case 16:
          case 32:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return t + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return -1;
          case 67108864:
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function bv() {
        var l = un;
        return un <<= 1, (un & 62914560) === 0 && (un = 4194304), l;
      }
      function Kf(l) {
        for (var t = [], u = 0; 31 > u; u++) t.push(l);
        return t;
      }
      function ee(l, t) {
        l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
      }
      function Py(l, t, u, a, e, n) {
        var f = l.pendingLanes;
        l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
        var c = l.entanglements,
          i = l.expirationTimes,
          h = l.hiddenUpdates;
        for (u = f & ~u; 0 < u;) {
          var g = 31 - jl(u),
            T = 1 << g;
          c[g] = 0, i[g] = -1;
          var m = h[g];
          if (m !== null) for (h[g] = null, g = 0; g < m.length; g++) {
            var o = m[g];
            o !== null && (o.lane &= -536870913);
          }
          u &= ~T;
        }
        a !== 0 && Ev(l, a, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
      }
      function Ev(l, t, u) {
        l.pendingLanes |= t, l.suspendedLanes &= ~t;
        var a = 31 - jl(t);
        l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | u & 261930;
      }
      function Ov(l, t) {
        var u = l.entangledLanes |= t;
        for (l = l.entanglements; u;) {
          var a = 31 - jl(u),
            e = 1 << a;
          e & t | l[a] & t && (l[a] |= t), u &= ~e;
        }
      }
      function Nv(l, t) {
        var u = t & -t;
        return u = (u & 42) !== 0 ? 1 : xf(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
      }
      function xf(l) {
        switch (l) {
          case 2:
            l = 1;
            break;
          case 8:
            l = 4;
            break;
          case 32:
            l = 16;
            break;
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            l = 128;
            break;
          case 268435456:
            l = 134217728;
            break;
          default:
            l = 0;
        }
        return l;
      }
      function Lf(l) {
        return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
      }
      function Av() {
        var l = X.p;
        return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Ry(l.type));
      }
      function _v(l, t) {
        var u = X.p;
        try {
          return X.p = l, t();
        } finally {
          X.p = u;
        }
      }
      var rt = Math.random().toString(36).slice(2),
        Sl = "__reactFiber$" + rt,
        Hl = "__reactProps$" + rt,
        na = "__reactContainer$" + rt,
        Dv = "__reactEvents$" + rt,
        lh = "__reactListeners$" + rt,
        th = "__reactHandles$" + rt,
        Mv = "__reactResources$" + rt,
        ne = "__reactMarker$" + rt,
        en = "__reactLoad$" + rt;
      function nn(l) {
        delete l[Sl], delete l[Hl], delete l[lh], delete l[th];
      }
      function Hu(l) {
        var t;
        if (t = l[Sl]) return t;
        for (var u = l.parentNode; u;) {
          if (t = u[na] || u[Sl]) {
            if (u = t.alternate, t.child !== null || u !== null && u.child !== null) for (l = dy(l); l !== null;) {
              if (u = l[Sl]) return u;
              l = dy(l);
            }
            return t;
          }
          l = u, u = l.parentNode;
        }
        return null;
      }
      function fa(l) {
        if (l = l[Sl] || l[na]) {
          var t = l.tag;
          if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return l;
        }
        return null;
      }
      function fe(l) {
        var t = l.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
        throw Error(S(33));
      }
      function ca(l) {
        var t = l[Mv];
        return t || (t = l[Mv] = {
          hoistableStyles: new Map(),
          hoistableScripts: new Map()
        }), t;
      }
      function yl(l) {
        l[ne] = !0;
      }
      function Uv(l) {
        l[en] = void 0;
      }
      var Hv = new Set(),
        Cv = {};
      function Cu(l, t) {
        ia(l, t), ia(l + "Capture", t);
      }
      function ia(l, t) {
        for (Cv[l] = t, l = 0; l < t.length; l++) Hv.add(t[l]);
      }
      var uh = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
        rv = {},
        Bv = {};
      function ah(l) {
        return jf.call(Bv, l) ? !0 : jf.call(rv, l) ? !1 : uh.test(l) ? Bv[l] = !0 : (rv[l] = !0, !1);
      }
      var G = !1;
      function Rv() {
        var l = G;
        return G = !1, l;
      }
      function fn(l, t, u) {
        if (ah(t)) if (u === null) l.removeAttribute(t);else {
          switch (typeof u) {
            case "undefined":
            case "function":
            case "symbol":
              l.removeAttribute(t);
              return;
            case "boolean":
              var a = t.toLowerCase().slice(0, 5);
              if (a !== "data-" && a !== "aria-") {
                l.removeAttribute(t);
                return;
              }
          }
          l.setAttribute(t, u);
        }
      }
      function cn(l, t, u) {
        if (u === null) l.removeAttribute(t);else {
          switch (typeof u) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
              l.removeAttribute(t);
              return;
          }
          l.setAttribute(t, u);
        }
      }
      function Bt(l, t, u, a) {
        if (a === null) l.removeAttribute(u);else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
              l.removeAttribute(u);
              return;
          }
          l.setAttributeNS(t, u, a);
        }
      }
      function Zl(l) {
        switch (typeof l) {
          case "bigint":
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return l;
          case "object":
            return l;
          default:
            return "";
        }
      }
      function qv(l) {
        var t = l.type;
        return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
      }
      function eh(l, t, u) {
        var a = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
        if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
          var e = a.get,
            n = a.set;
          return Object.defineProperty(l, t, {
            configurable: !0,
            get: function () {
              return e.call(this);
            },
            set: function (f) {
              u = "" + f, n.call(this, f);
            }
          }), Object.defineProperty(l, t, {
            enumerable: a.enumerable
          }), {
            getValue: function () {
              return u;
            },
            setValue: function (f) {
              u = "" + f;
            },
            stopTracking: function () {
              l._valueTracker = null, delete l[t];
            }
          };
        }
      }
      function Jf(l) {
        if (!l._valueTracker) {
          var t = qv(l) ? "checked" : "value";
          l._valueTracker = eh(l, t, "" + l[t]);
        }
      }
      function Yv(l) {
        if (!l) return !1;
        var t = l._valueTracker;
        if (!t) return !0;
        var u = t.getValue(),
          a = "";
        return l && (a = qv(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== u ? (t.setValue(l), !0) : !1;
      }
      var nh = /[\n"\\]/g;
      function Wl(l) {
        return l.replace(nh, function (t) {
          return "\\" + t.charCodeAt(0).toString(16) + " ";
        });
      }
      function pf(l, t, u, a, e, n, f, c) {
        l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + Zl(t)) : l.value !== "" + Zl(t) && (l.value = "" + Zl(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? wf(l, Zl(l.value)) : wf(l, Zl(t)) : u != null ? wf(l, Zl(u)) : a != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + Zl(c) : l.removeAttribute("name");
      }
      function Gv(l, t, u, a, e, n, f, c) {
        if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
          if (!(n !== "submit" && n !== "reset" || t != null)) {
            Jf(l);
            return;
          }
          u = u != null ? "" + Zl(u) : "", t = t != null ? "" + Zl(t) : u, c || t === l.value || (l.value = t), l.defaultValue = t;
        }
        a = a ?? e, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), Jf(l);
      }
      function wf(l, t) {
        l.defaultValue !== "" + t && (l.defaultValue = "" + t);
      }
      function va(l, t, u, a) {
        if (l = l.options, t) {
          t = {};
          for (var e = 0; e < u.length; e++) t["$" + u[e]] = !0;
          for (u = 0; u < l.length; u++) e = t.hasOwnProperty("$" + l[u].value), l[u].selected !== e && (l[u].selected = e), e && a && (l[u].defaultSelected = !0);
        } else {
          for (u = "" + Zl(u), t = null, e = 0; e < l.length; e++) {
            if (l[e].value === u) {
              l[e].selected = !0, a && (l[e].defaultSelected = !0);
              return;
            }
            t !== null || l[e].disabled || (t = l[e]);
          }
          t !== null && (t.selected = !0);
        }
      }
      function Qv(l, t, u) {
        if (t != null && (t = "" + Zl(t), t !== l.value && (l.value = t), u == null)) {
          l.defaultValue !== t && (l.defaultValue = t);
          return;
        }
        l.defaultValue = u != null ? "" + Zl(u) : "";
      }
      function Xv(l, t, u, a) {
        if (t == null) {
          if (a != null) {
            if (u != null) throw Error(S(92));
            if (le(a)) {
              if (1 < a.length) throw Error(S(93));
              a = a[0];
            }
            u = a;
          }
          u == null && (u = ""), t = u;
        }
        u = Zl(t), l.defaultValue = u, a = l.textContent, a === u && a !== "" && a !== null && (l.value = a), Jf(l);
      }
      function ma(l, t) {
        if (t) {
          var u = l.firstChild;
          if (u && u === l.lastChild && u.nodeType === 3) {
            u.nodeValue = t;
            return;
          }
        }
        l.textContent = t;
      }
      var fh = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
      function jv(l, t, u) {
        var a = t.indexOf("--") === 0;
        u == null || typeof u == "boolean" || u === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, u) : typeof u != "number" || u === 0 || fh.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
      }
      function Zv(l, t, u) {
        if (t != null && typeof t != "object") throw Error(S(62));
        if (l = l.style, u != null) {
          for (var a in u) !u.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", G = !0);
          for (var e in t) a = t[e], t.hasOwnProperty(e) && u[e] !== a && (jv(l, e, a), G = !0);
        } else for (var n in t) t.hasOwnProperty(n) && jv(l, n, t[n]);
      }
      function $f(l) {
        if (l.indexOf("-") === -1) return !1;
        switch (l) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return !1;
          default:
            return !0;
        }
      }
      var ch = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["maskType", "mask-type"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]),
        ih = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
      function vn(l) {
        return ih.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
      }
      function ot() {}
      var Wf = null;
      function Ff(l) {
        return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
      }
      var ya = null,
        ha = null;