function z3v(t) {
  switch (t) {
    case "VoyageCode2":
      return M6.VOYAGE_CODE_2;
    case "TextEmbeddingsLarge3":
      return M6.TEXT_EMBEDDINGS_LARGE_3;
    case "Qwen1_5B_Custom":
      return M6.QWEN_1_5B_CUSTOM;
    case "Qwen1_5B_0618_Custom":
      return M6.QWEN_1_5B_0618_CUSTOM;
    case "Qwen1_5B_0618_FP8_MM_Custom":
      return M6.QWEN_1_5B_0618_FP8_MM_CUSTOM;
    case "MockChunkerError":
      return M6.MOCK_CHUNKER_ERROR;
    case "unspecified":
    default:
      return M6.UNSPECIFIED;
  }
}
var V3v,
  K3v,
  Y3v,
  X3v,
  lBw = L({
    "developer-config.helpers.js"() {
      "use strict";

      E(), _z(), qu(), ym(), V3v = "cursor.rpcFileLogger.enabled", K3v = "cursor.rpcFileLogger.folder", Y3v = [{
        value: "unspecified",
        label: "unspecified"
      }, {
        value: "quiet",
        label: "quiet"
      }, {
        value: "loud",
        label: "loud"
      }, {
        value: "op",
        label: "op"
      }], X3v = [M6.UNSPECIFIED, M6.VOYAGE_CODE_2, M6.TEXT_EMBEDDINGS_LARGE_3, M6.QWEN_1_5B_CUSTOM, M6.QWEN_1_5B_0618_CUSTOM, M6.QWEN_1_5B_0618_FP8_MM_CUSTOM].map(t => ({
        value: Kic(t),
        label: Kic(t)
      }));
    }
  });
import { c as cBw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as SDs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uBw(t) {
  return t.getFeatureFlagOverrides().size + t.getExperimentOverrides().size + t.getDynamicConfigOverrides().size;
}
function dBw(t) {
  return t === 0 ? "No local overrides are set. Feature flag, experiment, and dynamic config values all come from Statsig." : `${t} local ${t === 1 ? "override" : "overrides"} set. Resetting drops every feature flag, experiment, and dynamic config override so the values you are actually gated into apply again.`;
}
function hBw() {
  const t = cBw(13),
    e = Qe(Pr);
  let n;
  t[0] !== e ? (n = () => uBw(e), t[0] = e, t[1] = n) : n = t[1];
  const i = n,
    r = Lp(e.onDidChangeGates, i);
  let s;
  t[2] !== e ? (s = () => {
    e.clearAllOverrides();
  }, t[2] = e, t[3] = s) : s = t[3];
  const o = s;
  let a;
  t[4] !== r ? (a = dBw(r), t[4] = r, t[5] = a) : a = t[5];
  let l;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (l = ["feature flag", "flag", "gate", "override", "experiment", "dynamic config", "statsig", "reset", "clear"], t[6] = l) : l = t[6];
  const c = r === 0;
  let u;
  t[7] !== o || t[8] !== c ? (u = SDs(Fn, {
    disabled: c,
    onClick: o,
    size: "sm",
    variant: "secondary",
    children: "Reset"
  }), t[7] = o, t[8] = c, t[9] = u) : u = t[9];
  let d;
  return t[10] !== a || t[11] !== u ? (d = SDs(Cg, {
    title: "Feature Flags",
    children: SDs(Ys.Root, {
      accessibleLabel: "Feature Flags",
      children: SDs(Ys.Entry, {
        description: a,
        label: "Reset All Feature Flag Overrides",
        searchAliases: l,
        children: u
      })
    })
  }), t[10] = a, t[11] = u, t[12] = d) : d = t[12], d;
}
var pBw = L({
  "developer-overrides-section.react.js"() {
    "use strict";

    E(), Rt(), bs(), Nc(), vme();
  }
});
import { c as mBw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as fBw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gBw() {
  const t = mBw(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = fBw(EB, {
    "aria-hidden": "true",
    size: "sm",
    variant: "warn",
    children: "INTERNAL"
  }), t[0] = e) : e = t[0], e;
}
var vBw = L({
  "glass-internal-badge.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as _Bw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as bBw, useState as Q3v } from "./react-runtime/react/esm-index-production.js";
import { jsx as Z3v } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Yye(t) {
  const e = _Bw(21),
    {
      ariaLabel: n,
      placeholder: i,
      size: r,
      type: s,
      persistedValue: o,
      onCommit: a
    } = t,
    l = r === void 0 ? "md" : r,
    c = s === void 0 ? "text" : s,
    [u, d] = Q3v(o),
    [h, p] = Q3v(!1),
    f = bBw(!1);
  let g;
  e[0] !== h || e[1] !== o ? (g = {
    persistedValue: o,
    isFocused: h,
    onReseed: d
  }, e[0] = h, e[1] = o, e[2] = g) : g = e[2], kDv(g);
  let _;
  e[3] !== a || e[4] !== o ? (_ = N => {
    N !== o && a(N);
  }, e[3] = a, e[4] = o, e[5] = _) : _ = e[5];
  const b = _;
  let y;
  e[6] !== b || e[7] !== o ? (y = N => {
    if (p(!1), !f.current) {
      d(o);
      return;
    }
    f.current = !1;
    const O = N.currentTarget.value;
    d(O), b(O);
  }, e[6] = b, e[7] = o, e[8] = y) : y = e[8];
  const S = y,
    k = yBw,
    w = c === "password" ? "off" : void 0;
  let T;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (T = {
    className: "glass-13a6bvl"
  }, e[9] = T) : T = e[9];
  let I, A;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (I = N => {
    f.current = !0, d(N.currentTarget.value);
  }, A = () => {
    p(!0);
  }, e[10] = I, e[11] = A) : (I = e[10], A = e[11]);
  const P = c === "password" ? !1 : void 0;
  let M;
  return e[12] !== n || e[13] !== u || e[14] !== S || e[15] !== i || e[16] !== l || e[17] !== P || e[18] !== w || e[19] !== c ? (M = Z3v("div", {
    className: "glass-78zum5 glass-j1jc7a",
    children: Z3v(ww, {
      "aria-label": n,
      autoComplete: w,
      className: T.className,
      onBlur: S,
      onChange: I,
      onFocus: A,
      onKeyDown: k,
      placeholder: i,
      size: l,
      spellCheck: P,
      type: c,
      value: u
    })
  }), e[12] = n, e[13] = u, e[14] = S, e[15] = i, e[16] = l, e[17] = P, e[18] = w, e[19] = c, e[20] = M) : M = e[20], M;
}
function yBw(t) {
  t.key !== "Enter" && t.key !== "Escape" || (t.preventDefault(), t.currentTarget.blur());
}
var kDs = L({
  "settings-input-field.react.js"() {
    "use strict";

    E(), Rt(), wDv();
  }
});
import { c as Yic } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as SBw, useState as kBw, useSyncExternalStore as wBw } from "./react-runtime/react/esm-index-production.js";
import { jsx as _N, jsxs as T9i, Fragment as CBw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TBw() {
  const t = Yic(4),
    e = Qe(ia),
    n = SBw(0);
  let i;
  t[0] !== e ? (i = o => {
    const a = e.onChangeEffectManuallyDisposed({
      deps: [() => e.applicationUserPersistentStorage.shouldShowViewZoneWhenPreviewBoxIsClipped6, () => e.applicationUserPersistentStorage.cmdKEscapeFocusesEditorOnDiff, () => e.applicationUserPersistentStorage.forceViewZonesEnabled, () => e.applicationUserPersistentStorage.cppControlToken],
      onChange: () => {
        n.current = n.current + 1, o();
      }
    });
    return () => a.dispose();
  }, t[0] = e, t[1] = i) : i = t[1];
  let r, s;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = () => n.current, s = () => n.current, t[2] = r, t[3] = s) : (r = t[2], s = t[3]), wBw(i, r, s);
}
function Xic(t, e) {
  const n = Yic(11);
  let i;
  n[0] !== e || n[1] !== t ? (i = () => typeof localStorage > "u" ? !1 : e(localStorage.getItem(t)), n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  let s;
  n[3] !== r ? (s = () => r(), n[3] = r, n[4] = s) : s = n[4];
  const [o, a] = kBw(s);
  let l;
  n[5] !== e || n[6] !== t ? (l = d => {
    typeof localStorage > "u" || (localStorage.setItem(t, d ? "true" : "false"), a(e(localStorage.getItem(t))));
  }, n[5] = e, n[6] = t, n[7] = l) : l = n[7];
  const c = l;
  let u;
  return n[8] !== c || n[9] !== o ? (u = [o, c], n[8] = c, n[9] = o, n[10] = u) : u = n[10], u;
}
function J3v() {
  const t = Yic(45),
    e = Qe(sr),
    n = Qe(ia),
    i = Qe(bie),
    r = Qe(Vic),
    [s, o] = VX(idt, !1),
    [a, l] = VX(V3v, !1),
    [c, u] = VX(K3v, ""),
    [d, h] = Kye("disposableTrackingEnabled");
  let p;
  t[0] !== r.enabledOnLaunch ? (p = () => r.enabledOnLaunch, t[0] = r.enabledOnLaunch, t[1] = p) : p = t[1];
  const f = $M(p),
    g = $M(() => i.indexingData) ?? {
      preferredEmbeddingModel: z3v("unspecified")
    };
  TBw();
  const _ = n.applicationUserPersistentStorage;
  let b;
  t[2] !== e ? (b = () => {
    e.executeCommand("workbench.action.reloadWindow"), setTimeout(() => {
      e.executeCommand("workbench.action.reloadWindow");
    }, 500);
  }, t[2] = e, t[3] = b) : b = t[3];
  const y = b,
    [S, k] = Xic(H3v, xBw),
    [w, T] = Xic(R4o, IBw),
    [I, A] = Xic(uEd, EBw);
  let P;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (P = sBw(), t[4] = P) : P = t[4];
  const M = P,
    N = _.cppControlToken ?? Xke.UNSPECIFIED;
  let O, U;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (O = T9i("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-ehausa",
    children: ["Developer", _N(gBw, {})]
  }), U = _N(hBw, {}), t[5] = O, t[6] = U) : (O = t[5], U = t[6]);
  let j;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (j = ["rpc", "trace", "tracing", "devtools", "network", "performance", "local trace mode"], t[7] = j) : j = t[7];
  let $;
  t[8] !== s || t[9] !== o ? ($ = _N(Ys.Entry, {
    description: "Mirror VS Code RPCs into the DevTools Network tab and record local performance marks. Adds overhead, so leave it off unless you're debugging.",
    label: "Local Trace Mode",
    searchAliases: j,
    children: _N(Tv, {
      checked: s,
      onCheckedChange: o
    })
  }), t[8] = s, t[9] = o, t[10] = $) : $ = t[10];
  let H;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (H = ["rpc", "tracer", "recording", "perfetto", "extension rpc tracer", "extension host rpc recording", "continuous rpc file recording"], t[11] = H) : H = t[11];
  let W;
  t[12] !== a || t[13] !== l ? (W = _N(Ys.Entry, {
    description: "Log extension host RPC messages to JSON files viewable in Perfetto for performance analysis. Requires a restart to take effect.",
    label: "Continuous RPC File Recording",
    searchAliases: H,
    children: _N(Tv, {
      checked: a,
      onCheckedChange: l
    })
  }), t[12] = a, t[13] = l, t[14] = W) : W = t[14];
  let z;
  t[15] !== a || t[16] !== c || t[17] !== u ? (z = a ? _N(Ys.Entry, {
    description: "Optional folder for RPC logs (defaults to logs/exthost).",
    label: "RPC Log Folder",
    searchAliases: ["rpc", "logs", "folder", "perfetto"],
    children: _N(Yye, {
      ariaLabel: "RPC Log Folder",
      onCommit: u,
      persistedValue: c,
      placeholder: "Optional folder for RPC logs (defaults to logs/exthost)"
    })
  }) : null, t[15] = a, t[16] = c, t[17] = u, t[18] = z) : z = t[18];
  let K;
  t[19] !== $ || t[20] !== W || t[21] !== z ? (K = _N(Cg, {
    title: "Tracing",
    children: T9i(Ys.Root, {
      accessibleLabel: "Tracing",
      children: [$, W, z]
    })
  }), t[19] = $, t[20] = W, t[21] = z, t[22] = K) : K = t[22];
  let G;
  t[23] !== N || t[24] !== d || t[25] !== g || t[26] !== w || t[27] !== f || t[28] !== r || t[29] !== I || t[30] !== n || t[31] !== y || t[32] !== i.indexingData || t[33] !== h || t[34] !== T || t[35] !== A || t[36] !== k || t[37] !== S || t[38] !== _.cmdKEscapeFocusesEditorOnDiff || t[39] !== _.forceViewZonesEnabled || t[40] !== _.shouldShowViewZoneWhenPreviewBoxIsClipped6 ? (G = M ? _N(Cg, {
    title: "Development",
    children: T9i(Ys.Root, {
      accessibleLabel: "Development",
      children: [Rl.developmentTooling ? T9i(CBw, {
        children: [_N(Ys.Entry, {
          description: "Show a view zone when the preview box is clipped",
          label: "Show View Zone When Preview Box Is Clipped",
          searchAliases: ["view zone", "preview", "clipped"],
          children: _N(Tv, {
            checked: _.shouldShowViewZoneWhenPreviewBoxIsClipped6 ?? !1,
            onCheckedChange: Q => {
              n.setApplicationUserPersistentStorage("shouldShowViewZoneWhenPreviewBoxIsClipped6", Q);
            }
          })
        }), _N(Ys.Entry, {
          description: "Make escape focus editor instead of closing the prompt bar",
          label: "Cmd+K: Escape Focuses the Editor When You Have a Diff",
          searchAliases: ["cmd+k", "escape", "diff", "editor"],
          children: _N(Tv, {
            checked: _.cmdKEscapeFocusesEditorOnDiff ?? !1,
            onCheckedChange: Q => {
              n.setApplicationUserPersistentStorage("cmdKEscapeFocusesEditorOnDiff", Q);
            }
          })
        }), _N(Ys.Entry, {
          description: "Report disposables that are garbage-collected without being disposed. On by default in development builds; it captures a creation stack per disposable, so turn it off when profiling.",
          label: "Disposable Tracking",
          searchAliases: ["disposable", "tracking"],
          children: _N(Tv, {
            checked: d,
            onCheckedChange: Q => {
              h(Q);
            }
          })
        }), _N(Ys.Entry, {
          description: "Enable Solid Dev Tools",
          label: "Solid Dev Tools",
          searchAliases: ["solid", "dev tools"],
          children: _N(Tv, {
            checked: S,
            onCheckedChange: Q => {
              k(Q), y();
            }
          })
        }), _N(Ys.Entry, {
          description: "Load React Developer Tools so Chrome DevTools shows the Components and Profiler tabs. It slows every React commit, so it's off by default. Restarts Cursor.",
          label: "React DevTools",
          searchAliases: ["react", "devtools", "dev tools", "components", "profiler"],
          children: _N(Tv, {
            checked: f ?? !1,
            disabled: f === void 0,
            onCheckedChange: Q => {
              r.setEnabledAndRestart(Q);
            }
          })
        }), _N(Ys.Entry, {
          description: "Show React's component render tracks in the Chrome DevTools Performance panel. They cost time on every commit even when nothing is recording, so turn them on only to profile. Reloads the window.",
          label: "React Performance Tracks",
          searchAliases: ["react", "performance", "tracks", "profiling", "timeline"],
          children: _N(Tv, {
            checked: I,
            onCheckedChange: Q => {
              A(Q), y();
            }
          })
        }), _N(Ys.Entry, {
          description: "Enable leak detection console output",
          label: "Leak Detection",
          searchAliases: ["leak", "detection"],
          children: _N(Tv, {
            checked: w,
            onCheckedChange: Q => {
              T(Q), y();
            }
          })
        }), _N(Ys.Entry, {
          description: "Force the display of view zones in the editor",
          label: "Force View Zones",
          searchAliases: ["view zones", "force"],
          children: _N(Tv, {
            checked: _.forceViewZonesEnabled ?? !1,
            onCheckedChange: Q => {
              n.setApplicationUserPersistentStorage("forceViewZonesEnabled", Q);
            }
          })
        })]
      }) : null, Rl.enableEmbeddingsModelToggle ? _N(Ys.Entry, {
        description: "Select your preferred embedding model. Delete your index and reload to use it.",
        label: "Embedding Model",
        searchAliases: ["embedding", "model", "index"],
        children: _N(F1, {
          "aria-label": "Embedding Model",
          onValueChange: Q => {
            if (Q === null) return;
            const X = z3v(Q);
            g.preferredEmbeddingModel !== X && i.indexingData.set({
              preferredEmbeddingModel: X
            }, void 0);
          },
          options: X3v,
          placement: "bottom-end",
          value: Kic(g.preferredEmbeddingModel)
        })
      }) : null, Rl.enableCPPControlTokenToggle ? _N(Ys.Entry, {
        description: "Control tokens control how likely the model is to produce no-ops. Will be replaced with auto-selection",
        label: "Cpp Control Token",
        searchAliases: ["cpp", "control token"],
        children: _N(F1, {
          "aria-label": "Cpp Control Token",
          onValueChange: Q => {
            Q !== null && n.setApplicationUserPersistentStorage("cppControlToken", aBw(Q));
          },
          options: Y3v,
          placement: "bottom-end",
          value: oBw(N)
        })
      }) : null]
    })
  }) : null, t[23] = N, t[24] = d, t[25] = g, t[26] = w, t[27] = f, t[28] = r, t[29] = I, t[30] = n, t[31] = y, t[32] = i.indexingData, t[33] = h, t[34] = T, t[35] = A, t[36] = k, t[37] = S, t[38] = _.cmdKEscapeFocusesEditorOnDiff, t[39] = _.forceViewZonesEnabled, t[40] = _.shouldShowViewZoneWhenPreviewBoxIsClipped6, t[41] = G) : G = t[41];
  let Y;
  return t[42] !== K || t[43] !== G ? (Y = T9i(rK, {
    title: O,
    children: [U, K, G]
  }), t[42] = K, t[43] = G, t[44] = Y) : Y = t[44], Y;
}
function EBw(t) {
  return t === "true";
}
function IBw(t) {
  return t !== "false";
}
function xBw(t) {
  return t === "true";
}
var eNv = L({
  "developer-config.react.js"() {
    "use strict";

    E(), Rt(), _z(), ba(), ym(), h7(), Ja(), $Rt(), J9w(), Gpe(), W3v(), ven(), lBw(), pBw(), vBw(), kDs(), qye(), $De(), Nc(), ds();
  }
});
function ABw(t) {
  return t === "default" || t === "agentWindow" || t === "lastUsedWindows";
}
function RBw(t) {
  switch (t) {
    case "agentWindow":
    case "true":
      return "agentWindow";
    case "lastUsedWindows":
    case "false":
      return "lastUsedWindows";
    case "default":
    default:
      return "default";
  }
}
function PBw(t) {
  const e = t.get(wDs, -1);
  if (ABw(e)) return e;
  const n = t.get(CDs, -1),
    i = RBw(n);
  return tNv(t, i), i;
}
function tNv(t, e) {
  t.store(wDs, e, -1, 0), e === "default" ? t.remove(CDs, -1) : t.store(CDs, e === "agentWindow" ? "true" : "false", -1, 0);
}
var wDs,
  CDs,
  MBw = L({
    "firstWindowStartup.js"() {
      "use strict";

      E(), za(), wDs = "cursor/userWindowRestorationPreference", CDs = "cursor/userOpenAgentsWindowOnStartupPreference";
    }
  }),
  DBw,
  E9i,
  nNv = L({
    "tray.js"() {
      "use strict";

      E(), kt(), DBw = Qn("trayMainService"), E9i = gl("trayService");
    }
  }),
  iNv,
  _en,
  rNv,
  I9i = L({
    "devAutoLoginOptions.js"() {
      "use strict";

      E(), iNv = "Dev login failed. Try dev start backend.", _en = [{
        glassCommandId: "devAutoLoginFree",
        workbenchCommandId: "workbench.action.devAutoLoginFree",
        commandTitle: "Dev Auto Login (Free)",
        mode: "dev-free",
        settingsLabel: "Dev Login (Free)",
        settingsDescription: "Login with Free for local development",
        settingsButtonTitle: "Free Login",
        keywords: ["dev", "auto", "login", "free"]
      }, {
        glassCommandId: "devAutoLoginProTrial",
        workbenchCommandId: "workbench.action.devAutoLoginProTrial",
        commandTitle: "Dev Auto Login (Pro Trial)",
        mode: "dev-trial",
        settingsLabel: "Dev Login (Pro Trial)",
        settingsDescription: "Login with Pro Trial for local development",
        settingsButtonTitle: "Pro Trial Login",
        keywords: ["dev", "auto", "login", "pro", "trial"]
      }, {
        glassCommandId: "devAutoLoginPro",
        workbenchCommandId: "workbench.action.devAutoLoginPro",
        commandTitle: "Dev Auto Login (Pro)",
        mode: "dev-pro",
        settingsLabel: "Dev Login (Pro)",
        settingsDescription: "Login with Pro plan for local development",
        settingsButtonTitle: "Pro Login",
        keywords: ["dev", "auto", "login", "pro"]
      }, {
        glassCommandId: "devAutoLoginProPlusTrial",
        workbenchCommandId: "workbench.action.devAutoLoginProPlusTrial",
        commandTitle: "Dev Auto Login (Pro Plus Trial)",
        mode: "dev-pro-plus-trial",
        settingsLabel: "Dev Login (Pro Plus Trial)",
        settingsDescription: "Login with Pro Plus Trial for local development",
        settingsButtonTitle: "Pro Plus Trial Login",
        keywords: ["dev", "auto", "login", "pro plus", "trial"]
      }, {
        glassCommandId: "devAutoLoginProPlus",
        workbenchCommandId: "workbench.action.devAutoLoginProPlus",
        commandTitle: "Dev Auto Login (Pro Plus)",
        mode: "dev-pro-plus",
        settingsLabel: "Dev Login (Pro Plus)",
        settingsDescription: "Login with Pro Plus for local development",
        settingsButtonTitle: "Pro Plus Login",
        keywords: ["dev", "auto", "login", "pro plus"]
      }, {
        glassCommandId: "devAutoLoginUltra",
        workbenchCommandId: "workbench.action.devAutoLoginUltra",
        commandTitle: "Dev Auto Login (Ultra)",
        mode: "dev-ultra",
        settingsLabel: "Dev Login (Ultra)",
        settingsDescription: "Login with Ultra plan for local development",
        settingsButtonTitle: "Ultra Login",
        keywords: ["dev", "auto", "login", "ultra"]
      }, {
        glassCommandId: "devAutoLoginEnterprise",
        workbenchCommandId: "workbench.action.devAutoLoginEnterprise",
        commandTitle: "Dev Auto Login (Enterprise)",
        mode: "dev-enterprise",
        settingsLabel: "Dev Login (Enterprise)",
        settingsDescription: "Login with Enterprise (team) for local development",
        settingsButtonTitle: "Enterprise Login",
        keywords: ["dev", "auto", "login", "enterprise"]
      }], rNv = [..._en, {
        glassCommandId: "devAutoLoginFakeForTesting",
        workbenchCommandId: "workbench.action.devAutoLoginFakeForTesting",
        commandTitle: "Dev Auto Login (Fake Tokens for Testing)",
        keywords: ["dev", "auto", "login", "fake", "testing"]
      }];
    }
  });
import { c as NBw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as LBw } from "./react-runtime/react/esm-index-production.js";
function Qic(t, e) {
  const n = NBw(13),
    i = Qe(fi);
  let r;
  n[0] !== t || n[1] !== i || n[2] !== e ? (r = () => IMn(i, t, e), n[0] = t, n[1] = i, n[2] = e, n[3] = r) : r = n[3];
  const s = r;
  let o;
  n[4] !== t || n[5] !== i ? (o = d => {
    const h = i.onDidChangeConfiguration(p => {
      p.affectsConfiguration(t) && d();
    });
    return () => h.dispose();
  }, n[4] = t, n[5] = i, n[6] = o) : o = n[6];
  const a = LBw(o, s, s);
  let l;
  n[7] !== t || n[8] !== i ? (l = d => {
    i_s(i, t, d);
  }, n[7] = t, n[8] = i, n[9] = l) : l = n[9];
  const c = l;
  let u;
  return n[10] !== c || n[11] !== a ? (u = [a, c], n[10] = c, n[11] = a, n[12] = u) : u = n[12], u;
}
var sNv = L({
  "use-user-scoped-config-value.react.js"() {
    "use strict";

    E(), QIt(), Nc(), ur();
  }
});
import { useCallback as oNv, useState as OBw } from "./react-runtime/react/esm-index-production.js";
import { jsx as D6n, jsxs as FBw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function BBw({
  isGlass: t
}) {
  const e = Qe(Fx),
    n = Qe(Zy),
    i = Qe(Vr),
    r = Qe($r),
    s = Qe(O0),
    [o, a] = VX(vtt, !1),
    [l, c] = Qic(vtt, !1),
    [u, d] = VX(Q9t, ""),
    [h, p] = Qic(Q9t, ""),
    f = t ? l : o,
    g = t ? c : a,
    _ = t ? h : u,
    b = t ? p : d,
    [y, S] = OBw(!1),
    k = oNv(() => {
      y || (S(!0), (async () => {
        try {
          const T = _.trim();
          if (T !== "") {
            const I = st.joinPath(s.currentProfile.globalStorageHome, "customSounds");
            await i.createFolder(I);
            const A = T.toLowerCase().split(".").pop() || "mp3",
              P = st.joinPath(I, `custom-chime.${A}`);
            await i.copy(st.file(T), P, !0), await e.playCustomSound(P.fsPath, !0);
          } else await e.playSound(OT.done1, !0, sbn);
        } catch (T) {
          console.error("Error playing preview sound:", T), r.error("Failed to play sound. Please check the file path is valid and the file is a supported audio format (mp3, wav, ogg).");
        } finally {
          S(!1);
        }
      })());
    }, [e, _, i, y, r, s]),
    w = oNv(() => {
      (async () => {
        const T = await n.showOpenDialog({
          title: "Select Custom Chime Sound",
          filters: [{
            name: "Audio Files",
            extensions: ["mp3", "wav", "ogg", "aac", "m4a", "flac"]
          }, {
            name: "All Files",
            extensions: ["*"]
          }],
          canSelectMany: !1,
          canSelectFiles: !0,
          canSelectFolders: !1,
          availableFileSystems: [Mt.file]
        });
        T && T.length > 0 && b(T[0].fsPath);
      })();
    }, [n, b]);
  return D6n(Ys.Entry, {
    description: "Play a sound when agents finish or need attention",
    label: "Completion Sound",
    searchAliases: ["chime", "sound"],
    supplemental: f ? FBw("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-h8yej3 glass-1l7klhg glass-1om1abp",
      children: [D6n(Fn, {
        onClick: w,
        size: "md",
        variant: "outline",
        children: "Choose Custom Sound..."
      }), D6n(Fn, {
        disabled: y,
        onClick: k,
        size: "md",
        variant: "outline",
        children: "Preview"
      }), D6n("span", {
        className: "glass-fifm61 glass-efb0sa glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
        children: _ === "" ? "Default Sound" : _.split("/").pop()?.split("\\").pop() ?? "Default Sound"
      }), _ === "" ? null : D6n(co, {
        "aria-label": "Reset to default sound",
        icon: "close",
        onClick: () => b(""),
        rootStyle: aNv.resetButton,
        size: "sm"
      })]
    }) : void 0,
    children: D6n(Tv, {
      checked: f,
      onCheckedChange: g
    })
  });
}
var aNv,
  UBw = L({
    "completion-sound-entry.react.js"() {
      "use strict";

      E(), Rt(), ba(), Yi(), Sn(), p2(), Rw(), sNv(), $De(), Nc(), _d(), fs(), Gs(), aNv = {
        resetButton: {
          kSiTet: "glass-197sbye",
          kMwMTN: "glass-efb0sa",
          $$css: !0
        }
      };
    }
  });
import { c as jBw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as $Bw } from "./react-runtime/react/esm-index-production.js";
import { jsx as lNv, jsxs as HBw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function WBw(t) {
  const e = jBw(20),
    {
      isMerged: n,
      nextUpgrade: i
    } = t,
    r = Qe(ts),
    s = Qe(Y_),
    o = Qe(LG),
    a = Qe(RV),
    [l, c] = $Bw(!1);
  let u;
  e[0] !== n || e[1] !== i ? (u = Gws(n, i), e[0] = n, e[1] = i, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== r || e[4] !== d || e[5] !== s || e[6] !== o || e[7] !== a ? (h = () => {
    c(!0), qws(d, {
      usageDataService: a,
      unifiedSkuBillingService: o,
      startStripePro: () => nXt("pro", {
        cursorAuthenticationService: r,
        uiOverlayService: s
      }, w => r.pay(w, !1))
    }).finally(() => c(!1));
  }, e[3] = r, e[4] = d, e[5] = s, e[6] = o, e[7] = a, e[8] = h) : h = e[8];
  const p = h,
    f = d.kind === "stripePro" ? "Upgrade to Pro" : d.label,
    g = d.kind === "stripePro" ? cNv : d.description;
  let _;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (_ = ["upgrade", "pro", "plan"], e[9] = _) : _ = e[9];
  const b = l ? "loading" : "arrow-circle-up";
  let y;
  e[10] !== b ? (y = lNv($t, {
    "aria-hidden": !0,
    name: b
  }), e[10] = b, e[11] = y) : y = e[11];
  let S;
  e[12] !== p || e[13] !== l || e[14] !== y ? (S = HBw(Fn, {
    disabled: l,
    onClick: p,
    size: "sm",
    variant: "primary",
    children: [y, "Upgrade"]
  }), e[12] = p, e[13] = l, e[14] = y, e[15] = S) : S = e[15];
  let k;
  return e[16] !== g || e[17] !== f || e[18] !== S ? (k = lNv(Ys.Entry, {
    description: g,
    label: f,
    searchAliases: _,
    children: S
  }), e[16] = g, e[17] = f, e[18] = S, e[19] = k) : k = e[19], k;
}
var cNv,
  GBw = L({
    "general-account-upgrade-entry.react.js"() {
      "use strict";

      E(), Rt(), WTe(), LV(), xie(), nMn(), Rs(), Yy(), Nc(), cNv = "Entry-level plan with access to premium models, unlimited Tab completions, and more.";
    }
  });
import { c as qBw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as N6n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zBw() {
  const t = qBw(7),
    e = Qe(_c),
    n = Qe(ia),
    i = _l("extension_signature_verification"),
    r = t6(n, VBw),
    [s, o] = Kye("extensionSigningVerificationEnabled");
  if (!i) return null;
  const a = e.extensionsGallery?.serviceUrl ?? "";
  let l;
  t[0] !== a ? (l = uNv.some(d => a.startsWith(d)), t[0] = a, t[1] = l) : l = t[1];
  const c = l;
  let u;
  return t[2] !== r || t[3] !== o || t[4] !== c || t[5] !== s ? (u = N6n(Cg, {
    title: "Extension Security",
    children: N6n(Ys.Root, {
      accessibleLabel: "Extension Security",
      children: c ? N6n(Ys.Entry, {
        description: `Verify extension signatures when installing and loading extensions. May require an editor restart to take effect.${r ? " (controlled by admin)" : ""}`,
        disabled: r,
        label: "Verify Extension Signatures",
        searchAliases: ["extension", "signature", "verification", "security"],
        children: N6n(Tv, {
          checked: r || s,
          disabled: r,
          onCheckedChange: o
        })
      }) : N6n(Ys.Preview, {
        children: N6n("p", {
          className: "glass-dj266r glass-od5an3 glass-z9dl7a glass-yfqnmn glass-sag5q8 glass-nm25rq glass-1vm07il glass-mkeg23 glass-1y0btm7 glass-1w54iyz glass-1e1y6u3 glass-12l4cra glass-fifm61",
          children: "Extension signature verification is only available with the OpenVSX or Cursor marketplace. Your current marketplace does not support this feature."
        })
      })
    })
  }), t[2] = r, t[3] = o, t[4] = c, t[5] = s, t[6] = u) : u = t[6], u;
}
function VBw(t) {
  return t.teamAdminSettings?.extensionSigningSettings?.verificationEnabled ?? !1;
}
var uNv,
  KBw = L({
    "extension-security-section.react.js"() {
      "use strict";

      E(), Rt(), Ja(), ven(), au(), pN(), jDe(), Nc(), uNv = ["https://open-vsx.org", "https://marketplace.cursorapi.com"];
    }
  });
import { c as dNv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as yce, jsxs as TDs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YBw(t) {
  return t === void 0 ? void 0 : {
    paddingLeft: t
  };
}
function XBw() {
  const t = dNv(2);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = yce("svg", {
    className: "glass-1lliihq glass-1x862rh",
    fill: "none",
    height: "5",
    viewBox: "0 0 18 6",
    width: "14",
    children: yce("path", {
      d: Zic,
      fill: "white",
      opacity: "0.55"
    })
  }), t[0] = e) : e = t[0];
  let n;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = yce("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-1e1y6u3 glass-1fgtraw glass-10h3iyq glass-1pb4q2h glass-1im8l7k",
    "aria-hidden": !0,
    children: TDs("div", {
      className: "glass-78zum5 glass-dt5ytf glass-l56j7k glass-6s0dn4 glass-b3r6kr glass-9f619 glass-1bapvo7 glass-1691je0 glass-1qx5ct2 glass-1dkv9o9",
      children: [e, yce("svg", {
        className: "glass-1lliihq glass-pk2tj9 glass-1xr3403",
        fill: "none",
        height: "5",
        viewBox: "0 0 18 6",
        width: "14",
        children: yce("path", {
          d: Zic,
          fill: "white",
          opacity: "0.55"
        })
      }), yce("div", {
        className: "glass-r9ek0c glass-1i4c3av glass-smyaan glass-36qwtl glass-16abuhx glass-1ksfsxq"
      })]
    })
  }), t[1] = n) : n = t[1], n;
}
function QBw() {
  const t = dNv(3);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = TDs("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1a0b3ju glass-5yr21d glass-1xc55vz glass-f4egzd glass-7loc1 glass-9f619",
    children: [yce("div", {
      className: "glass-1i4c3av glass-1ftt334 glass-jm9jq1 glass-16abuhx"
    }), yce("div", {
      className: "glass-1i4c3av glass-1ftt334 glass-jm9jq1 glass-16abuhx"
    }), yce("div", {
      className: "glass-1i4c3av glass-1ftt334 glass-jm9jq1 glass-16abuhx"
    })]
  }), t[0] = e) : e = t[0];
  let n;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = yce("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1a0b3ju glass-1nj7uno glass-ftg0ou glass-ti2d7y glass-1wjhrq0 glass-7loc1 glass-9f619 glass-1iyjqo2",
    children: hNv.map(JBw)
  }), t[1] = n) : n = t[1];
  let i;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (i = yce("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-1e1y6u3 glass-1fgtraw glass-10h3iyq glass-1pb4q2h glass-1im8l7k",
    "aria-hidden": !0,
    children: TDs("div", {
      className: "glass-78zum5 glass-l56j7k glass-6s0dn4 glass-b3r6kr glass-9f619 glass-1bapvo7 glass-1691je0 glass-1qx5ct2 glass-1dkv9o9 glass-1q0g3np",
      children: [e, TDs("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1a0b3ju glass-1iyjqo2 glass-5yr21d glass-1k7wse1 glass-1ffv37p glass-k35gh9 glass-1uhho1l glass-9f619",
        children: [n, yce("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1a0b3ju glass-1nj7uno glass-1frzhxr glass-ti2d7y glass-1wjhrq0 glass-7loc1 glass-9f619 glass-1iyjqo2",
          children: pNv.map(ZBw)
        })]
      })]
    })
  }), t[2] = i) : i = t[2], i;
}
function ZBw(t, e) {
  return yce("div", {
    className: "glass-78zum5 glass-12mrbbr glass-wq05k6",
    children: yce("div", {
      className: "glass-1i4c3av glass-jm9jq1 glass-12peec7",
      style: {
        width: t
      }
    })
  }, e);
}
function JBw(t, e) {
  return yce("div", {
    className: "glass-78zum5 glass-12mrbbr glass-wq05k6",
    style: YBw(mNv[e]),
    children: t.map(e7w)
  }, e);
}
function e7w(t, e) {
  return yce("div", {
    className: "glass-1i4c3av glass-jm9jq1",
    style: {
      width: t.width,
      backgroundColor: t.color
    }
  }, e);
}
var hNv,
  pNv,
  mNv,
  Zic,
  t7w = L({
    "layout-preview-icons.react.js"() {
      "use strict";

      E(), hNv = [[{
        width: 5,
        color: "#31AF85"
      }, {
        width: 2,
        color: "#7C818E"
      }, {
        width: 2,
        color: "#DFAF49"
      }], [{
        width: 12,
        color: "#7C818E"
      }], [{
        width: 5,
        color: "#31AF85"
      }, {
        width: 2,
        color: "#ED4E71"
      }, {
        width: 2,
        color: "#7C818E"
      }], [{
        width: 5,
        color: "#31AF85"
      }, {
        width: 2,
        color: "#7C818E"
      }, {
        width: 2,
        color: "#DFAF49"
      }]], pNv = [12, 9], mNv = [void 0, 3, 6, 3], Zic = "M16.541 5.69629L14.835 4.5H1.5C0.671573 4.5 2.41598e-08 3.82843 0 3V1.5C0 0.671573 0.671573 2.41596e-08 1.5 0H16.5C17.3284 0 18 0.671573 18 1.5V3C18 3.82843 17.3284 4.5 16.5 4.5H16.541V5.69629Z";
    }
  });
import { c as n7w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as l2t, jsxs as EDs } from "./react-runtime/react/esm-jsx-runtime-production.js";