var JTc,
  lBn,
  gP_,
  oH,
  vP_,
  cBn,
  _P_,
  I5,
  bP_,
  M$i,
  yP_,
  $Mt,
  SP_,
  eEc,
  kP_,
  tEc,
  nEc,
  wP_,
  CP_,
  iEc,
  eA,
  FEe,
  TP_,
  rEc,
  EP_,
  sEc,
  IP_,
  oEc,
  xP_,
  aEc,
  AP_,
  RP_,
  lEc,
  PP_,
  MP_,
  cEc,
  _k,
  Pht,
  DP_,
  uEc,
  NP_,
  LP_,
  OP_,
  dEc,
  Knn,
  hEc,
  FP_,
  pEc,
  BP_,
  mEc,
  UP_,
  fEc,
  jP_,
  gEc,
  $P_,
  HP_,
  WP_,
  vEc,
  GP_,
  _Ec,
  qP_,
  bEc,
  zP_,
  yEc,
  VP_,
  Ynn,
  KP_,
  SEc,
  kEc,
  HMt,
  YP_,
  WMt,
  XP_,
  uBn,
  Xnn,
  QP_,
  ZP_,
  dBn,
  JP_,
  D$i,
  eM_,
  tM_,
  nM_,
  wEc,
  iM_,
  CEc,
  rM_,
  TEc,
  sM_,
  EEc,
  oM_,
  IEc,
  aM_,
  xEc,
  lM_,
  AEc,
  cM_,
  REc,
  uM_,
  dM_,
  hM_,
  pM_,
  mM_,
  fM_,
  JoT = L({
    "react-vnc.js"() {
      E(), JTc = {}, lBn = {}, oH = {}, cBn = {}, I5 = {}, M$i = {}, $Mt = {}, eEc = {}, tEc = {}, nEc = {}, iEc = {}, eA = {}, FEe = {}, rEc = {}, sEc = {}, oEc = {}, aEc = {}, lEc = {}, cEc = {}, _k = {}, Pht = {}, uEc = {}, dEc = {}, Knn = {}, hEc = {}, pEc = {}, mEc = {}, fEc = {}, gEc = {}, vEc = {}, _Ec = {}, bEc = {}, yEc = {}, Ynn = {}, SEc = {}, kEc = {}, HMt = {}, WMt = {}, uBn = {}, Xnn = {}, dBn = {}, D$i = {}, wEc = {}, CEc = {}, TEc = {}, EEc = {}, IEc = {}, xEc = {}, AEc = {}, REc = {}, hM_ = ZoT(), pM_ = _oT(hM_), mM_ = (t, e) => {
        const n = P$i(null),
          i = P$i(t.autoConnect ?? !0),
          r = P$i([]),
          s = P$i({}),
          o = P$i(null),
          [a, l] = foT(!0),
          {
            url: c,
            websocket: u,
            style: d,
            className: h,
            viewOnly: p,
            rfbOptions: f,
            focusOnClick: g,
            clipViewport: _,
            dragViewport: b,
            scaleViewport: y,
            resizeSession: S,
            showDotCursor: k,
            background: w,
            qualityLevel: T,
            compressionLevel: I,
            autoConnect: A = !0,
            retryDuration: P = 3e3,
            debug: M = !1,
            onConnect: N,
            onDisconnect: O,
            onCredentialsRequired: U,
            onSecurityFailure: j,
            onClipboard: $,
            onBell: H,
            onDesktopName: W,
            onCapabilities: z,
            onClippingViewport: K
          } = t,
          G = {
            log: (...Ee) => {
              M && console.log(...Ee);
            },
            info: (...Ee) => {
              M && console.info(...Ee);
            },
            error: (...Ee) => {
              M && console.error(...Ee);
            }
          },
          Y = () => n.current,
          Q = Ee => {
            n.current = Ee;
          },
          X = () => i.current,
          ee = Ee => {
            i.current = Ee;
          },
          te = Ee => {
            if (N) {
              N(Ee), l(!1);
              return;
            }
            G.info("Connected to remote VNC."), l(!1);
          },
          ie = Ee => {
            if (O) {
              O(Ee), l(!0);
              return;
            }
            X() && !u ? (G.info(`Unexpectedly disconnected from remote VNC, retrying in ${P / 1e3} seconds.`), r.current.push(setTimeout(le, P))) : G.info("Disconnected from remote VNC."), l(!0);
          },
          re = Ee => {
            var ye, Te, Ce;
            const De = Y();
            if (U) {
              U(Ee);
              return;
            }
            const Re = ((ye = f?.credentials) == null ? void 0 : ye.username) ?? "",
              Me = ((Te = f?.credentials) == null ? void 0 : Te.password) ?? "",
              Fe = ((Ce = f?.credentials) == null ? void 0 : Ce.target) ?? "";
            De?.sendCredentials({
              password: Me,
              username: Re,
              target: Fe
            });
          },
          se = Ee => {
            if (W) {
              W(Ee);
              return;
            }
            G.info(`Desktop name is ${Ee.detail.name}`);
          },
          oe = () => {
            const Ee = Y();
            try {
              if (!Ee) return;
              r.current.forEach(clearTimeout), Object.keys(s.current).forEach(ye => {
                s.current[ye] && (Ee.removeEventListener(ye, s.current[ye]), s.current[ye] = void 0);
              }), Ee.disconnect(), Q(null), ee(!1), ie(new CustomEvent("disconnect", {
                detail: {
                  clean: !0
                }
              }));
            } catch (ye) {
              G.error(ye), Q(null), ee(!1);
            }
          },
          le = () => {
            try {
              if (i && n && oe(), !o.current) return;
              if (!c && !u) {
                G.error("Either url or websocket must be provided");
                return;
              }
              o.current.replaceChildren();
              const Ee = new pM_(o.current, u || c, f);
              Ee.viewOnly = p ?? !1, Ee.focusOnClick = g ?? !1, Ee.clipViewport = _ ?? !1, Ee.dragViewport = b ?? !1, Ee.resizeSession = S ?? !1, Ee.scaleViewport = y ?? !1, Ee.showDotCursor = k ?? !1, Ee.background = w ?? "", Ee.qualityLevel = T ?? 6, Ee.compressionLevel = I ?? 2, Q(Ee), s.current.connect = te, s.current.disconnect = ie, s.current.credentialsrequired = re, s.current.securityfailure = j, s.current.clipboard = $, s.current.bell = H, s.current.desktopname = se, s.current.capabilities = z, s.current.clippingviewport = K, Object.keys(s.current).forEach(ye => {
                s.current[ye] && Ee.addEventListener(ye, s.current[ye]);
              }), ee(!0);
            } catch (Ee) {
              G.error(Ee);
            }
          },
          ce = Ee => {
            const ye = Y(),
              Te = {
                username: Ee?.username ?? "",
                password: Ee?.password ?? "",
                target: Ee?.target ?? ""
              };
            ye?.sendCredentials(Te);
          },
          ae = (Ee, ye, Te) => {
            const Ce = Y();
            Ce?.sendKey(Ee, ye, Te);
          },
          de = () => {
            const Ee = Y();
            Ee?.sendCtrlAltDel();
          },
          ue = () => {
            const Ee = Y();
            Ee?.focus();
          },
          pe = () => {
            const Ee = Y();
            Ee?.blur();
          },
          me = () => {
            const Ee = Y();
            Ee?.machineShutdown();
          },
          fe = () => {
            const Ee = Y();
            Ee?.machineReboot();
          },
          be = () => {
            const Ee = Y();
            Ee?.machineReset();
          },
          ge = Ee => {
            const ye = Y();
            ye?.clipboardPasteFrom(Ee);
          };
        goT(e, () => ({
          connect: le,
          disconnect: oe,
          connected: i.current,
          sendCredentials: ce,
          sendKey: ae,
          sendCtrlAltDel: de,
          focus: ue,
          blur: pe,
          machineShutdown: me,
          machineReboot: fe,
          machineReset: be,
          clipboardPaste: ge,
          rfb: n.current,
          loading: a,
          eventListeners: s.current
        })), voT(() => (A && le(), oe), []);
        const _e = () => {
          const Ee = Y();
          Ee && Ee.focus();
        };
        return poT("div", {
          style: d,
          className: h,
          ref: o,
          onMouseEnter: () => {
            document.activeElement && document.activeElement instanceof HTMLElement && document.activeElement.blur(), _e();
          },
          onMouseLeave: () => {
            const Ee = Y();
            Ee && Ee.blur();
          }
        });
      }, fM_ = moT(mM_);
    }
  });
import { c as eaT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { forwardRef as taT } from "./react-runtime/react/esm-index-production.js";
import { jsx as naT } from "./react-runtime/react/esm-jsx-runtime-production.js";
var PEc,
  iaT = L({
    "pausable-vnc-screen.react.js"() {
      "use strict";

      E(), JoT(), aRs(), PEc = taT(function (e, n) {
        const i = eaT(6);
        let r, s;
        i[0] !== e ? ({
          visible: s,
          ...r
        } = e, i[0] = e, i[1] = r, i[2] = s) : (r = i[1], s = i[2]);
        const o = s === void 0 ? !0 : s,
          a = oRs();
        if (!o || !a) return null;
        let l;
        return i[3] !== r || i[4] !== n ? (l = naT(fM_, {
          ref: n,
          ...r
        }), i[3] = r, i[4] = n, i[5] = l) : l = i[5], l;
      });
    }
  });
import { useState as raT } from "./react-runtime/react/esm-index-production.js";
function saT(t) {
  const {
      vncUrl: e,
      onReset: n
    } = t,
    [i, r] = raT(e);
  i !== e && (r(e), n());
}
var oaT = L({
  "use-reset-vnc-surface-state-on-url-change.react.js"() {
    "use strict";

    E();
  }
});
import { c as aaT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as laT } from "./react-runtime/react/esm-index-production.js";
function caT(t) {
  if (typeof t != "object" || t === null || !("detail" in t)) return null;
  const e = t.detail;
  return typeof e != "object" || e === null || !("text" in e) || typeof e.text != "string" ? null : e.text;
}
function gM_(t) {
  const e = aaT(10),
    {
      enabled: n,
      vncRef: i,
      clipboardService: r,
      wrapperRef: s
    } = t,
    o = laT(null);
  let a;
  e[0] !== r ? (a = h => {
    const p = caT(h),
      f = o.current;
    if (p === null || f === null) return;
    const g = f.resolveVmText(p);
    g !== null && r.writeText(g).catch(Sr);
  }, e[0] = r, e[1] = a) : a = e[1];
  const l = a;
  let c, u;
  e[2] !== r || e[3] !== n || e[4] !== i || e[5] !== s ? (c = h => {
    if (o.current = null, !n) return;
    const p = nwk();
    o.current = p, h.add(On(() => {
      o.current === p && (o.current = null);
    }));
    let f = 0;
    const g = () => {
        const A = s.current;
        if (A === null) return null;
        const P = A.closest(".ui-dialog--fullscreen");
        return P instanceof HTMLElement ? P : A;
      },
      _ = A => {
        const P = g();
        return A instanceof Node && P !== null && P.contains(A);
      },
      b = document.activeElement;
    let S = !(b !== null && b !== document.body && b.isConnected && !_(b));
    const k = async A => {
        if (A) {
          const N = Date.now();
          if (N - f < vM_) return;
          f = N;
        }
        const P = await r.readText();
        if (h.isDisposed || !p.shouldSendHostText(P)) return;
        const M = i.current;
        M === null || M.rfb === null || (M.clipboardPaste(P), p.commitHostText(P));
      },
      w = () => {
        k(!0).catch(Sr);
      },
      T = () => {
        S && w();
      },
      I = A => {
        S = _(A.target), S && w();
      };
    if (window.addEventListener("focus", T), h.add(On(() => {
      window.removeEventListener("focus", T);
    })), document.addEventListener("mousedown", I, !0), h.add(On(() => {
      document.removeEventListener("mousedown", I, !0);
    })), vr) {
      const A = P => {
        if (!S || !P.metaKey) return;
        const M = P.code,
          N = iwk({
            code: M,
            shiftKey: P.shiftKey
          });
        if (N === null) return;
        P.preventDefault(), P.stopImmediatePropagation();
        const O = () => {
          if (h.isDisposed) return;
          const U = i.current?.rfb;
          if (U) {
            for (const [j, $] of czm) try {
              U.sendKey(j, $, !1);
            } catch {}
            U.sendKey(aQa, "ControlLeft", !0), N.withShift && U.sendKey(lQa, "ShiftLeft", !0), U.sendKey(N.keysym, M, !0), U.sendKey(N.keysym, M, !1), N.withShift && U.sendKey(lQa, "ShiftLeft", !1), U.sendKey(aQa, "ControlLeft", !1);
          }
        };
        if (M === "KeyV") {
          k(!1).then(O).catch(Sr);
          return;
        }
        O();
      };
      document.addEventListener("keydown", A, !0), h.add(On(() => {
        document.removeEventListener("keydown", A, !0);
      }));
    }
    S && w();
  }, u = [r, n, i, s], e[2] = r, e[3] = n, e[4] = i, e[5] = s, e[6] = c, e[7] = u) : (c = e[6], u = e[7]), cx(c, u);
  let d;
  return e[8] !== l ? (d = {
    onClipboard: l
  }, e[8] = l, e[9] = d) : d = e[9], d;
}
var vM_,
  uaT = L({
    "use-vnc-clipboard-sync.react.js"() {
      "use strict";

      E(), zo(), bi(), Ve(), Ri(), WA(), vM_ = 200;
    }
  });
import { c as daT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as haT, useState as _M_ } from "./react-runtime/react/esm-index-production.js";
function paT(t) {
  return typeof t == "object" && t !== null && "flip" in t && typeof t.flip == "function";
}
function maT(t) {
  if (!t || !("_display" in t)) return;
  const e = t._display;
  return paT(e) ? e : void 0;
}
function faT(t) {
  const e = daT(11),
    {
      vncUrl: n,
      vncRef: i
    } = t,
    [r, s] = _M_(null),
    [o, a] = _M_(null);
  let l, c;
  e[0] !== o || e[1] !== i || e[2] !== n ? (l = () => {
    if (o === null || o.vncUrl !== n) return;
    let _ = !0,
      b = gaT;
    const y = () => {
        _ && (_ = !1, window.clearTimeout(S), b(), s(o.vncUrl));
      },
      S = window.setTimeout(y, bM_),
      k = maT(i.current?.rfb);
    if (k) {
      const w = k.flip,
        T = I => {
          w.call(k, I), y();
        };
      k.flip = T, b = () => {
        k.flip === T && (k.flip = w);
      };
    }
    return () => {
      _ = !1, window.clearTimeout(S), b();
    };
  }, c = [o, i, n], e[0] = o, e[1] = i, e[2] = n, e[3] = l, e[4] = c) : (l = e[3], c = e[4]), haT(l, c);
  let u;
  e[5] !== n ? (u = () => {
    s(null), a(n === null ? null : {
      vncUrl: n
    });
  }, e[5] = n, e[6] = u) : u = e[6];
  const d = u;
  let h;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    s(null), a(null);
  }, e[7] = h) : h = e[7];
  const p = h,
    f = n !== null && r === n;
  let g;
  return e[8] !== d || e[9] !== f ? (g = {
    hasRenderedFirstFrame: f,
    handleVncConnect: d,
    handleVncDisconnect: p
  }, e[8] = d, e[9] = f, e[10] = g) : g = e[10], g;
}
function gaT() {}
var bM_,
  vaT = L({
    "use-vnc-first-frame-ready.react.js"() {
      "use strict";

      E(), bM_ = 3e3;
    }
  });
import { c as _aT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as baT, useEffectEvent as yaT, useRef as SaT, useState as yM_ } from "./react-runtime/react/esm-index-production.js";
function kaT(t) {
  const e = _aT(22),
    {
      aiService: n,
      bcId: i,
      isAgentRunning: r
    } = t;
  let s;
  e[0] !== i ? (s = () => ({
    bcId: i,
    machine: null,
    isLoading: !!i,
    machineLoadFailure: null
  }), e[0] = i, e[1] = s) : s = e[1];
  const [o, a] = yM_(s),
    [l, c] = yM_(0);
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = new Map(), e[2] = u) : u = e[2];
  const d = SaT(u);
  let h;
  e[3] !== r ? (h = (w, T) => hoT(w, T, r), e[3] = r, e[4] = h) : h = e[4];
  const p = yaT(h);
  let f;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (f = (w, T) => {
    const I = d.current.get(w);
    if (I !== void 0) {
      d.current.delete(w);
      for (const A of I) A(T);
    }
  }, e[5] = f) : f = e[5];
  const g = f;
  let _;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => (a(waT), new Promise(w => {
    c(T => {
      const I = T + 1,
        A = d.current.get(I) ?? [];
      return A.push(w), d.current.set(I, A), I;
    });
  })), e[6] = _) : _ = e[6];
  const b = _;
  let y;
  e[7] !== n || e[8] !== i || e[9] !== p || e[10] !== l ? (y = () => {
    const w = l;
    if (!i) {
      g(w, {
        status: "error"
      });
      return;
    }
    let T = !1,
      I;
    const A = P => {
      n.backgroundComposerClient().then(M => M.getMachine({
        bcId: i,
        mintDesktopTicket: !0
      })).then(M => {
        if (T) return;
        const N = M.machine ?? null;
        a({
          bcId: i,
          machine: N,
          isLoading: !1,
          machineLoadFailure: null
        }), g(w, {
          status: "success",
          machine: N,
          desktop: mHv(N?.reference?.case === "worker" ? N.reference.value : N?.worker)
        });
      }).catch(M => {
        if (T) return;
        const N = coT(M),
          O = p(N, P);
        if (O !== null) {
          I = window.setTimeout(() => {
            I = void 0, A(P + 1);
          }, O);
          return;
        }
        a(U => ({
          bcId: i,
          machine: U.bcId === i ? U.machine : null,
          isLoading: !1,
          machineLoadFailure: N
        })), g(w, {
          status: "error"
        });
      });
    };
    return A(0), () => {
      T = !0, I !== void 0 && window.clearTimeout(I), g(w, {
        status: "superseded"
      });
    };
  }, e[7] = n, e[8] = i, e[9] = p, e[10] = l, e[11] = y) : y = e[11];
  let S;
  if (e[12] !== n || e[13] !== i || e[14] !== l ? (S = [n, i, l], e[12] = n, e[13] = i, e[14] = l, e[15] = S) : S = e[15], baT(y, S), o.bcId !== i) {
    a({
      bcId: i,
      machine: null,
      isLoading: !!i,
      machineLoadFailure: null
    });
    const w = !!i;
    let T;
    return e[16] !== w ? (T = {
      machine: null,
      isLoading: w,
      machineLoadFailure: null,
      refreshMachineInfo: b
    }, e[16] = w, e[17] = T) : T = e[17], T;
  }
  let k;
  return e[18] !== o.isLoading || e[19] !== o.machine || e[20] !== o.machineLoadFailure ? (k = {
    machine: o.machine,
    isLoading: o.isLoading,
    machineLoadFailure: o.machineLoadFailure,
    refreshMachineInfo: b
  }, e[18] = o.isLoading, e[19] = o.machine, e[20] = o.machineLoadFailure, e[21] = k) : k = e[21], k;
}
function waT(t) {
  return {
    ...t,
    isLoading: !0,
    machineLoadFailure: null
  };
}
var CaT = L({
    "use-vnc-machine-info.react.js"() {
      "use strict";

      E(), vcc(), rP_();
    }
  }),
  MEc = {};
fa(MEc, {
  VncControlPill: () => DEc,
  VncTabContent: () => NaT,
  WorkerDesktopSurface: () => wM_
});
import { c as Mht } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as b3e, useEffect as M7e, useEffectEvent as SM_, useLayoutEffect as d8s, useMemo as h8s, useRef as u1e, useState as D7e } from "./react-runtime/react/esm-index-production.js";
import { createPortal as TaT } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as lw, jsxs as hBn, Fragment as EaT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function IaT(t) {
  return typeof t == "object" && t !== null && "grab" in t && typeof t.grab == "function" && "ungrab" in t && typeof t.ungrab == "function" && "_target" in t && t._target instanceof EventTarget;
}
function xaT(t) {
  if (!t || !("_keyboard" in t)) return;
  const e = t._keyboard;
  return IaT(e) ? e : void 0;
}
function kM_(t) {
  const e = Mht(5),
    {
      enabled: n,
      wrapperRef: i,
      vncRef: r
    } = t;
  let s, o;
  e[0] !== n || e[1] !== r || e[2] !== i ? (s = () => {
    const a = n ? xaT(r.current?.rfb) : void 0,
      l = i.current;
    if (a === void 0 || l === null) return;
    const c = a._target;
    let u = !1;
    const d = () => {
        u || (a._target = document.body, a.grab(), u = !0);
      },
      h = () => {
        u && (a.ungrab(), u = !1);
      },
      p = f => {
        f.target instanceof Node && l.contains(f.target) ? d() : h();
      };
    return document.addEventListener("mousedown", p, !0), () => {
      document.removeEventListener("mousedown", p, !0), h(), a._target = c;
    };
  }, o = [n, r, i], e[0] = n, e[1] = r, e[2] = i, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), M7e(s, o);
}
function DEc(t) {
  const e = Mht(10);
  let n, i, r;
  e[0] !== t ? ({
    children: n,
    presentation: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = r === "inline" ? Qnn.controlPillInline : Qnn.controlPillVisible;
  let o;
  e[4] !== s ? (o = [Qnn.controlPill, Qnn.controlPillFrosted, s], e[4] = s, e[5] = o) : o = e[5];
  let a;
  return e[6] !== n || e[7] !== i || e[8] !== o ? (a = lw(DD, {
    ...i,
    appearance: "default",
    rootStyle: o,
    labelStyle: Qnn.controlPillLabel,
    variant: "ghost",
    children: n
  }), e[6] = n, e[7] = i, e[8] = o, e[9] = a) : a = e[9], a;
}
function AaT(t) {
  if (!t) return;
  const e = Kl(t) ? t.uri : Eh(t) ? t.configPath : void 0;
  return pF(e?.authority);
}
function NEc(t) {
  t && (t.scaleViewport = !1, t.scaleViewport = !0);
}
function RaT(t) {
  switch (t.kind) {
    case "forbidden":
      return {
        message: "You are not authorized to access this agent's desktop.",
        canRetry: !1
      };
    case "expired":
      return {
        message: "This session has expired.",
        canRetry: !1
      };
    case "on_coordinator":
      return {
        message: "This worker runs on its coordinator's machine. Open the coordinator's workspace instead.",
        canRetry: !1
      };
    case "unavailable":
    case "not_provisioned":
    case "preparing":
    case "load_failed":
      return {
        message: LEc,
        canRetry: !0
      };
    default:
      return t;
  }
}
function p8s(t) {
  const e = Mht(2);
  let n;
  return e[0] !== t ? (n = lw("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-euugli glass-2lwn1j",
    children: lw(yp, {
      ...t
    })
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function N$i(t) {
  const e = Mht(13),
    {
      fullTabActionLabel: n,
      isEmbed: i,
      message: r,
      onRetry: s,
      tooltipMessage: o
    } = t,
    a = o === void 0 ? r : o;
  if (i) {
    let u;
    e[0] !== a ? (u = lw(to, {
      title: a
    }), e[0] = a, e[1] = u) : u = e[1];
    let d;
    e[2] !== s ? (d = lw(Fn, {
      onClick: s,
      variant: "outline",
      children: "Reload"
    }), e[2] = s, e[3] = d) : d = e[3];
    let h;
    return e[4] !== u || e[5] !== d ? (h = lw("div", {
      "data-component": "vnc-embed-reload",
      className: "glass-6s0dn4 glass-78zum5 glass-5yr21d glass-l56j7k glass-h8yej3",
      children: lw(Cs, {
        content: u,
        placement: "top",
        children: d
      })
    }), e[4] = u, e[5] = d, e[6] = h) : h = e[6], h;
  }
  let l;
  e[7] !== n || e[8] !== s ? (l = {
    label: n,
    onClick: s
  }, e[7] = n, e[8] = s, e[9] = l) : l = e[9];
  let c;
  return e[10] !== r || e[11] !== l ? (c = lw(p8s, {
    body: r,
    cta: l
  }), e[10] = r, e[11] = l, e[12] = c) : c = e[12], c;
}
function PaT(t) {
  const e = Mht(4),
    {
      isReady: n
    } = t,
    {
      onOpenChange: i
    } = JVh();
  let r;
  e[0] !== i ? (r = () => {
    i(!1);
  }, e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  if (!n) return null;
  let o;
  return e[2] !== s ? (o = lw("div", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1vjfegm glass-47corl glass-lvsv26 glass-6o7n8i glass-4wkmsb glass-1s89933 glass-12w9bfk glass-q37rd9 glass-7v8fk2 glass-f1rc6 glass-hj7x8a glass-6my1t9 glass-foca87 glass-1hc1fzr glass-freuti",
    children: lw(DEc, {
      icon: "corners-in",
      onClick: s,
      presentation: "lightbox",
      children: "Stop Control"
    })
  }), e[2] = s, e[3] = o) : o = e[3], o;
}
function MaT(t) {
  const e = Mht(12),
    {
      children: n
    } = t,
    {
      animationSource: i,
      aspectRatio: r,
      onDialogOpenChange: s,
      open: o,
      resolveMotionPreset: a
    } = Mrt(),
    l = a("popup") === "reduced",
    c = a("backdrop") === "reduced",
    u = l ? UEc : BEc,
    d = c ? UEc : BEc;
  let h;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {
      className: "glass-h8yej3 glass-5yr21d glass-jbqb8w glass-78zum5 glass-1qjc9v5 glass-1szn6h9 glass-67bb7w glass-1plvlek glass-ryxfnj glass-108hz18 glass-1hc1fzr glass-wcsmn1 glass-thhhl7 glass-cztxrj glass-f1rc6"
    },
    1: {
      className: "glass-h8yej3 glass-5yr21d glass-jbqb8w glass-78zum5 glass-1qjc9v5 glass-1szn6h9 glass-67bb7w glass-1plvlek glass-ryxfnj glass-108hz18 glass-1hc1fzr glass-13b0p5u glass-1mq3mr6 glass-wji4o3 glass-1ahifba"
    }
  }, e[0] = h) : h = e[0];
  const p = h[!!l << 0];
  let f;
  e[1] !== n || e[2] !== p ? (f = lw("div", {
    ...p,
    children: n
  }), e[1] = n, e[2] = p, e[3] = f) : f = e[3];
  let g;
  return e[4] !== i || e[5] !== r || e[6] !== d || e[7] !== s || e[8] !== o || e[9] !== u || e[10] !== f ? (g = lw(xr, {
    "aria-label": "Cloud Desktop full screen controls",
    animationSource: i,
    aspectRatio: r,
    backdropStylexStyles: Dgi,
    closeOnBackdropClick: !0,
    fullscreenBackdropTransition: d,
    fullscreenMaxWidth: null,
    fullscreenTransition: u,
    fullscreenViewportPadding: TM_,
    onOpenChange: s,
    open: o,
    rootStylexStyles: Qnn.lightboxDialogRoot,
    size: "fullscreen",
    style: EM_,
    children: f
  }), e[4] = i, e[5] = r, e[6] = d, e[7] = s, e[8] = o, e[9] = u, e[10] = f, e[11] = g) : g = e[11], g;
}
function DaT(t) {
  const e = Mht(6),
    {
      children: n,
      takeControl: i
    } = t,
    {
      openFromElement: r
    } = Mrt();
  let s;
  e[0] !== r || e[1] !== i ? (s = l => {
    l.preventDefault(), l.stopPropagation(), i().then(c => {
      c !== null && r(c);
    });
  }, e[0] = r, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  return e[3] !== n || e[4] !== o ? (a = n(o), e[3] = n, e[4] = o, e[5] = a) : a = e[5], a;
}
function wM_({
  clipboardService: t,
  desktop: e,
  isActive: n,
  isEmbed: i,
  onRefreshTicket: r
}) {
  const s = u1e(null),
    o = u1e(null),
    [a, l] = D7e(e),
    [c, u] = D7e(!1),
    [d, h] = D7e(!1),
    [p, f] = D7e(!1),
    [g, _] = D7e(!1),
    {
      cancel: b,
      schedule: y
    } = Q8(),
    {
      cancel: S,
      schedule: k
    } = Q8(),
    w = u1e(new Set()),
    T = u1e(0),
    I = u1e(!1),
    [A, P] = D7e(!1),
    M = h8s(() => {
      const K = ["binary", `cursor-desktop-ticket.${a.sessionId}.${a.sessionSecret}`];
      return d && K.push("cursor-desktop-control"), {
        wsProtocols: K
      };
    }, [a.sessionId, a.sessionSecret, d]);
  M7e(() => {
    if (!(g || !A) && !w.current.has(a.sessionId)) return y(() => {
      const K = s.current;
      if (!(K === null || w.current.has(a.sessionId))) {
        if (T.current >= xM_) {
          _(!0);
          return;
        }
        w.current.add(a.sessionId), S(), K.connect();
      }
    }, IM_), b;
  }, [a.sessionId, b, S, d, g, A, y]), M7e(() => {
    s.current?.rfb && (s.current.rfb.viewOnly = !d);
  }, [d, c]), kM_({
    enabled: d && c,
    wrapperRef: o,
    vncRef: s
  });
  const {
      onClipboard: N
    } = gM_({
      enabled: d && c,
      vncRef: s,
      clipboardService: t,
      wrapperRef: o
    }),
    O = b3e(async () => {
      const K = await r();
      return K.status === "success" && K.desktop !== null && l(K.desktop), K;
    }, [r]),
    U = b3e(() => {
      O().then(K => {
        K.status !== "superseded" && (K.status !== "success" || K.desktop === null) && _(!0);
      });
    }, [O]),
    j = b3e(K => {
      s.current = K, P(K !== null), K !== null && I.current && (I.current = !1, U());
    }, [U]),
    $ = b3e(() => {
      S(), T.current = 0, u(!0);
    }, [S]),
    H = b3e(K => {
      K.detail.clean || (T.current += 1), u(!1), S(), k(() => {
        if (s.current === null) {
          I.current = !0;
          return;
        }
        U();
      }, AM_);
    }, [S, U, k]),
    W = b3e(() => {
      T.current = 0, _(!1), O();
    }, [O]),
    z = b3e(async () => {
      f(!0);
      try {
        const K = await O();
        K.status === "success" && K.desktop !== null && h(G => !G);
      } finally {
        f(!1);
      }
    }, [O]);
  return g ? lw(N$i, {
    fullTabActionLabel: "Retry",
    isEmbed: i,
    message: "Could not connect to the worker's desktop.",
    onRetry: W
  }) : hBn("div", {
    ref: o,
    className: "glass-1n2onr6 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-euugli glass-193iq5w glass-6ikm8r glass-10wlt62",
    children: [lw(PEc, {
      autoConnect: !1,
      background: "transparent",
      focusOnClick: !0,
      onClipboard: N,
      onConnect: $,
      onDisconnect: H,
      ref: j,
      rfbOptions: M,
      scaleViewport: !0,
      style: {
        width: "100%",
        height: "100%",
        pointerEvents: d ? "auto" : "none"
      },
      url: a.wsUrl,
      viewOnly: !d,
      visible: n
    }, `${a.sessionId}:${d ? "control" : "view"}`), !c && lw("div", {
      className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-78zum5 glass-6s0dn4 glass-l56j7k",
      children: lw(e6, {
        ariaLabel: "Connecting to Cloud Desktop"
      })
    }), c && a.controlAllowed && lw("div", {
      className: "glass-10l6tqk glass-e6tamo glass-a6qrhg glass-1vjfegm glass-lvsv26",
      children: lw(Fn, {
        disabled: p,
        onClick: () => void z(),
        size: "sm",
        variant: "secondary",
        children: d ? "Release control" : "Take control"
      })
    })]
  });
}
function NaT(t) {
  const e = Mht(7),
    {
      bcId: n,
      embedHost: i
    } = t;
  if (i) {
    let s;
    return e[0] !== i.agentReference || e[1] !== i.isActive || e[2] !== i.workspace || e[3] !== n ? (s = lw(CM_, {
      isActive: i.isActive,
      isEmbed: !0,
      propBcId: n,
      resolvedAgentReference: i.agentReference,
      workspace: i.workspace
    }), e[0] = i.agentReference, e[1] = i.isActive, e[2] = i.workspace, e[3] = n, e[4] = s) : s = e[4], s;
  }
  let r;
  return e[5] !== n ? (r = lw(LaT, {
    propBcId: n
  }), e[5] = n, e[6] = r) : r = e[6], r;
}
function LaT(t) {
  const e = Mht(5),
    {
      propBcId: n
    } = t,
    {
      workspace: i,
      resolvedAgentReference: r
    } = _f(),
    {
      isActive: s
    } = o$();
  let o;
  return e[0] !== s || e[1] !== n || e[2] !== r || e[3] !== i ? (o = lw(CM_, {
    isActive: s,
    isEmbed: !1,
    propBcId: n,
    resolvedAgentReference: r,
    workspace: i
  }), e[0] = s, e[1] = n, e[2] = r, e[3] = i, e[4] = o) : o = e[4], o;
}