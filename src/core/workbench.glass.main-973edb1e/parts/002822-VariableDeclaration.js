var rYv,
  ohc,
  P7i,
  qOs = L({
    "use-agent-followup.react.js"() {
      "use strict";

      E(), q$(), TP(), MCs(), Rt(), mp(), ba(), bi(), Sn(), ta(), Lt(), Ja(), Sd(), K2t(), LlC(), Ddt(), xS(), fNn(), UO(), yFl(), gNn(), C$(), Zpe(), Bie(), ME(), jTe(), KI(), OM(), ul(), Pms(), uZt(), O_(), Ss(), Rs(), yR(), bs(), qf(), IM(), BT(), zd(), Bh(), mBi(), Gme(), Cu(), xc(), fu(), dy(), kme(), wce(), WlC(), Y2t(), eFi(), Zuc(), gzv(), aRi(), RR(), _4v(), Fb(), G6i(), JlC(), ncC(), rcC(), sdc(), wzv(), mm(), CcC(), pdc(), o6(), t1e(), Hzv(), Qzv(), v7i(), kDe(), pu(), Tce(), fdC(), EKv(), xKv(), GG(), tVl(), wdC(), lVl(), kd(), e7e(), $X(), KdC(), Yn(), ZKv(), ZdC(), zf(), rYv = [], ohc = /^\/(add|remove)-plugin\s+(.+)$/, P7i = new Map();
    }
  });
import { c as ahc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as zOs, useContext as M7i, useSyncExternalStore as sYv } from "./react-runtime/react/esm-index-production.js";
import { jsx as lhc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function shC(t, e) {
  return t !== "tab" || qat(e.subagentParentId) ? "agent" : y1(e) ? "sideChat" : "subagent";
}
function oYv(t, e) {
  return t.length > 1 ? t.indexOf(e) + 1 : 0;
}
function aYv({
  ordinal: t,
  count: e
}) {
  return e > 1 && t > 0 ? D("glass.agentPanel.panel.ariaLabel", "Panel {0}", t) : D("glass.agentPanel.panel.singleAriaLabel", "Panel");
}
function ohC() {
  return D("glass.agentPanel.panel.actionsAriaLabel", "Panel actions");
}
function ahC() {
  return D("glass.agentPanel.panel.closeActionLabel", "Close Panel");
}
function lhC({
  ordinal: t,
  count: e
}) {
  return e > 1 && t > 0 ? D("glass.editorPanel.pane.ariaLabel", "Pane {0}", t) : D("glass.editorPanel.pane.singleAriaLabel", "Pane");
}
function chC() {
  return D("glass.editorPanel.pane.closeActionLabel", "Close Pane");
}
function lYv(t) {
  const e = ahc(11),
    {
      children: n,
      manager: i,
      panelId: r
    } = t;
  let s;
  e[0] !== i ? (s = _ => i.subscribe("layout-changed", _), e[0] = i, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== i || e[3] !== r ? (a = () => oYv(i.getPanelIds(), r), e[2] = i, e[3] = r, e[4] = a) : a = e[4];
  const l = a,
    c = sYv(o, l, l),
    u = M7i(VOs),
    d = u !== 0,
    h = d ? u : c,
    p = d ? c : 0;
  let f;
  e[5] !== n || e[6] !== p ? (f = lhc(chc, {
    value: p,
    children: n
  }), e[5] = n, e[6] = p, e[7] = f) : f = e[7];
  let g;
  return e[8] !== h || e[9] !== f ? (g = lhc(VOs, {
    value: h,
    children: f
  }), e[8] = h, e[9] = f, e[10] = g) : g = e[10], g;
}
function cYv(t) {
  const e = ahc(8),
    {
      children: n,
      paneId: i
    } = t,
    r = M7i(uhc);
  let s;
  e[0] !== r ? (s = d => r?.subscribe(d) ?? uhC, e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== r || e[3] !== i ? (a = () => r === void 0 ? 0 : oYv(r.getVisiblePaneIds(), i), e[2] = r, e[3] = i, e[4] = a) : a = e[4];
  const l = a,
    c = sYv(o, l, l);
  let u;
  return e[5] !== n || e[6] !== c ? (u = lhc(dhc, {
    value: c,
    children: n
  }), e[5] = n, e[6] = c, e[7] = u) : u = e[7], u;
}
function uhC() {}
function dhC(t) {
  const e = ahc(6),
    n = M7i(VOs),
    i = M7i(chc),
    r = M7i(dhc);
  let s, o;
  if (e[0] !== t || e[1] !== i || e[2] !== r || e[3] !== n) {
    o = Symbol.for("react.early_return_sentinel");
    e: {
      if (s = uYv[t](), n !== 0 && i !== 0) {
        o = D("glass.agentPanel.promptInput.panelPaneAriaLabel", "{0}, panel {1}, pane {2}", s, n, i);
        break e;
      }
      if (n !== 0) {
        o = D("glass.agentPanel.promptInput.panelAriaLabel", "{0}, panel {1}", s, n);
        break e;
      }
      if (r !== 0) {
        o = D("glass.agentPanel.promptInput.paneAriaLabel", "{0}, pane {1}", s, r);
        break e;
      }
    }
    e[0] = t, e[1] = i, e[2] = r, e[3] = n, e[4] = s, e[5] = o;
  } else s = e[4], o = e[5];
  return o !== Symbol.for("react.early_return_sentinel") ? o : s;
}
var uYv,
  VOs,
  chc,
  uhc,
  dhc,
  Fdt = L({
    "agent-prompt-input-name.react.js"() {
      "use strict";

      E(), Lt(), ZB(), eRn(), uYv = {
        agent: () => D("glass.agentPanel.promptInput.ariaLabel", "Prompt"),
        sideChat: () => D("glass.agentPanel.promptInput.sideChatAriaLabel", "Side chat prompt"),
        subagent: () => D("glass.agentPanel.promptInput.subagentAriaLabel", "Subagent prompt"),
        fullscreen: () => D("glass.agentPanel.promptInput.fullscreenAriaLabel", "Fullscreen prompt"),
        designMode: () => D("glass.agentPanel.promptInput.designModeAriaLabel", "Design mode prompt")
      }, VOs = zOs(0), chc = zOs(0), uhc = zOs(void 0), dhc = zOs(0);
    }
  }),
  xYe,
  KOs,
  S7,
  YOs,
  EL = L({
    "glass-dialog-service.js"() {
      "use strict";

      E(), _d(), Un(), kt(), xYe = Qn("glassDialogService"), KOs = class {
        constructor(t) {
          this._dialogService = t;
        }
        get vscodeService() {
          return this._dialogService;
        }
        confirm(t) {
          return this._dialogService.confirm(t);
        }
        error(t, e) {
          return this._dialogService.error(t, e);
        }
        about() {
          return this._dialogService.about();
        }
      }, KOs = Ae([F(0, ud)], KOs), Cn(xYe, KOs, 1), S7 = Qn("glassFileDialogService"), YOs = class {
        constructor(t) {
          this._fileDialogService = t;
        }
        get vscodeService() {
          return this._fileDialogService;
        }
        defaultFolderPath(t) {
          return this._fileDialogService.defaultFolderPath(t);
        }
        defaultWorkspacePath(t) {
          return this._fileDialogService.defaultWorkspacePath(t);
        }
        preferredHome(t) {
          return this._fileDialogService.preferredHome(t);
        }
        showSaveDialog(t) {
          return this._fileDialogService.showSaveDialog(t);
        }
        showOpenDialog(t) {
          return this._fileDialogService.showOpenDialog(t);
        }
      }, YOs = Ae([F(0, Zy)], YOs), Cn(S7, YOs, 1);
    }
  });
function hhC(t) {
  if (!t) return !1;
  const e = t.tagName;
  if (e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || Vc(t) && t.isContentEditable) return !0;
  const n = typeof t.closest == "function" ? t.closest.bind(t) : null;
  if (!n) return !1;
  const i = n("[contenteditable]");
  return Vc(i) && i.contentEditable !== "false" ? !0 : n('[role="textbox"]') !== null;
}
function phC(t) {
  return t.ctrlKey || t.metaKey || t.altKey ? !1 : t.key.length === 1;
}
var mhC = L({
  "keyboard-targets.js"() {
    "use strict";

    E(), qn();
  }
});
function fhC(t) {
  if (!Vc(t)) return !1;
  const e = t.getAttribute("role");
  return t.tagName === "BUTTON" || e === "button" || e === "tab" ? !0 : t.hasAttribute("aria-haspopup");
}
function dYv(t) {
  if (!t) return !1;
  const e = t.tagName;
  if (e === "IFRAME" || e === "WEBVIEW") return !0;
  if (!Vc(t)) return !1;
  if (t.classList.contains("webview")) return !0;
  const n = typeof t.closest == "function" ? t.closest.bind(t) : null;
  return n ? n(".webview, .mcp-app-frame, .mcp-app-view") !== null : !1;
}
function hYv(t) {
  return typeof t.querySelector == "function" && t.querySelector('[aria-modal="true"]:not([data-status="close"])') !== null;
}
function pYv(t) {
  const e = vr ? t.metaKey : t.ctrlKey;
  return t.key.toLowerCase() === "v" && e && !t.altKey;
}
function mYv(t) {
  return pYv(t) && t.shiftKey;
}
function ghC(t) {
  return !(t.event.defaultPrevented || hhC(t.activeElement) || dYv(t.activeElement) || t.eventTarget instanceof Element && dYv(t.eventTarget) || t.focusScopeContainsActiveElement === !1 || t.editorPanelFocused || !t.hasWindowFocus || (typeof t.hasOpenModal == "function" ? t.hasOpenModal() : t.hasOpenModal) === !0);
}
function vhC(t) {
  let e = 0;
  const n = {
      dynamicIslandActivation: "instant"
    },
    i = r => {
      const s = t.targetWindow.document,
        o = s.activeElement;
      return ghC({
        event: r,
        activeElement: o,
        eventTarget: r.target,
        editorPanelFocused: t.isEditorPanelFocused(),
        hasOpenModal: () => hYv(s),
        focusScopeContainsActiveElement: t.isActiveElementInScope?.(o),
        hasWindowFocus: s.hasFocus()
      });
    };
  return r => {
    if (t.isPromptHidden?.()) return;
    if (pYv(r)) {
      if (!i(r)) return;
      const a = t.getPromptInput();
      if (!a) return;
      const l = ++e,
        c = mYv(r);
      r.preventDefault(), a.focus(n), t.readClipboardText().then(async u => {
        if (l !== e || !u) return;
        let d = !1;
        if (!c && t.tryHandlePasteShortcut && (d = await t.tryHandlePasteShortcut(u).catch(() => !1)), l !== e || d) return;
        const h = c ? vDn(u) : u;
        h && a.editor?.commands.insertContent(h);
      }).catch(() => {});
      return;
    }
    if (e++, !phC(r) || r.key === " " && fhC(t.targetWindow.document.activeElement) || !i(r)) return;
    const s = t.getPromptInput();
    if (!s) return;
    const o = s.editor;
    o && (s.focus(n), o.commands.insertContent(r.key), r.preventDefault());
  };
}
var hhc = L({
  "prompt-focus-on-type-controller.js"() {
    "use strict";

    E(), qn(), Ri(), BDi(), mhC();
  }
});
import { c as _hC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function XOs(t) {
  if (t?.status !== void 0) return t.isKilled !== !0 && HKt({
    legacyStatus: t.status,
    workflowStatus: t.workflowStatus
  });
}
function fYv(t) {
  return zl(t, bhC);
}
function bhC(t) {
  return t?.header.source === "cloud" ? XOs(t.backgroundComposerData) : void 0;
}
function phc({
  source: t,
  isComposerGenerating: e,
  isHeaderInProgress: n,
  isCloudTurnActive: i
}) {
  return t === "local" ? e ?? n : e === !0 || (i ?? n);
}
function lFn(t) {
  const e = _hC(5),
    {
      agentReference: n,
      statusReactive: i
    } = t,
    r = zl(n?.composerDataHandle, yhC),
    s = zu(i ?? gYv) === "in_progress",
    o = fYv(n),
    a = n?.header.source;
  let l;
  return e[0] !== o || e[1] !== r || e[2] !== s || e[3] !== a ? (l = phc({
    source: a,
    isComposerGenerating: r,
    isHeaderInProgress: s,
    isCloudTurnActive: o
  }), e[0] = o, e[1] = r, e[2] = s, e[3] = a, e[4] = l) : l = e[4], l;
}
function yhC(t) {
  const e = t?.data.status;
  if (e !== void 0) return e === "generating";
}
var gYv,
  AYe = L({
    "use-agent-running-state.react.js"() {
      "use strict";

      E(), Qpe(), kd(), zf(), gYv = {
        value: "done",
        onChange: () => ({
          dispose: () => {}
        })
      };
    }
  });
function vYv() {
  return (_7("chatSubmitOnCmdEnter") ?? !1) === !0;
}
var _Yv = L({
  "use-chat-submit-on-cmd-enter.react.js"() {
    "use strict";

    E(), uee();
  }
});
import { c as ShC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as bYv } from "./react-runtime/react/esm-index-production.js";
function khC(t) {
  return t instanceof Ts ? tr[t.code] : void 0;
}
function whC(t) {
  const e = ShC(41),
    {
      enabled: n,
      useReplica: i,
      agentSource: r,
      targetKind: s
    } = t,
    o = Qe(ts),
    a = Qe(Gx),
    l = Qe(qh),
    c = Qe($C);
  let u;
  e[0] !== o ? (u = () => o.getCurrentAuthId(), e[0] = o, e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] !== o ? (h = () => o.getTeamId(), e[2] = o, e[3] = h) : h = e[3];
  const p = h,
    f = Lp(o.onDidChangeAccessToken, d),
    g = Lp(o.onDidChangeActiveTeamId, p);
  let _;
  e[4] !== f || e[5] !== o || e[6] !== n ? (_ = n && f !== void 0 && f.length > 0 && o.isAuthenticated(), e[4] = f, e[5] = o, e[6] = n, e[7] = _) : _ = e[7];
  const b = _;
  let y;
  e[8] !== f || e[9] !== g || e[10] !== i ? (y = ["glass-cloud-plugin-skill-commands", f, g, i], e[8] = f, e[9] = g, e[10] = i, e[11] = y) : y = e[11];
  const S = y,
    k = zYl(c);
  let w;
  e[12] !== r || e[13] !== l || e[14] !== s || e[15] !== i ? (w = (z, K) => {
    const G = SYv(z, K);
    return l.warn("background_composer", yYv, {
      connectErrorCode: khC(K),
      errorName: K.name,
      attempt: z + 1,
      willRetry: G,
      agentSource: r,
      targetKind: s,
      useReplica: i
    }), G;
  }, e[12] = r, e[13] = l, e[14] = s, e[15] = i, e[16] = w) : w = e[16];
  const T = w;
  let I;
  e[17] !== o || e[18] !== g || e[19] !== i ? (I = z => {
    const {
      signal: K
    } = z;
    return me0(o, {
      teamId: g,
      useReplica: i,
      signal: K
    });
  }, e[17] = o, e[18] = g, e[19] = i, e[20] = I) : I = e[20];
  let A;
  e[21] !== b || e[22] !== S || e[23] !== T || e[24] !== I ? (A = {
    queryKey: S,
    queryFn: I,
    enabled: b,
    staleTime: fhc,
    refetchOnWindowFocus: !1,
    retry: T
  }, e[21] = b, e[22] = S, e[23] = T, e[24] = I, e[25] = A) : A = e[25];
  const {
    data: P
  } = em(A, D7i);
  let M;
  e[26] !== b || e[27] !== S ? (M = () => {
    if (!b) return;
    const z = D7i.getQueryCache().find({
      queryKey: S,
      exact: !0
    });
    z === void 0 || z.state.fetchStatus !== "idle" || z.state.status !== "error" && !z.isStaleByTime(fhc) || D7i.refetchQueries({
      queryKey: S,
      exact: !0
    }, {
      cancelRefetch: !1
    });
  }, e[26] = b, e[27] = S, e[28] = M) : M = e[28];
  const N = M;
  let O, U;
  e[29] !== N || e[30] !== k ? (U = () => {
    k && N();
  }, O = [N, k], e[29] = N, e[30] = k, e[31] = O, e[32] = U) : (O = e[31], U = e[32]), bYv(U, O);
  let j, $;
  e[33] !== b || e[34] !== a || e[35] !== S ? (j = () => {
    if (!b) return;
    const z = () => {
        D7i.invalidateQueries({
          queryKey: S,
          exact: !0
        });
      },
      K = a.onDidPluginsChange(z),
      G = a.onDidPluginsChangeWithoutRefetch(z);
    return () => {
      K.dispose(), G.dispose();
    };
  }, $ = [b, a, S], e[33] = b, e[34] = a, e[35] = S, e[36] = j, e[37] = $) : (j = e[36], $ = e[37]), bYv(j, $);
  const H = b ? P ?? mhc : mhc;
  let W;
  return e[38] !== N || e[39] !== H ? (W = {
    cloudPluginSkillCommands: H,
    refreshCloudPluginSkillCommands: N
  }, e[38] = N, e[39] = H, e[40] = W) : W = e[40], W;
}
var mhc,
  fhc,
  yYv,
  D7i,
  SYv,
  ChC = L({
    "use-cloud-plugin-skill-commands-query.react.js"() {
      "use strict";

      E(), xh(), Gd(), jm(), pf(), Rs(), yR(), VYl(), ZAi(), ux(), Yn(), w_(), mhc = [], fhc = 3e4, yYv = "background_composer.cloud_plugin_skills.snapshot_failed", D7i = new ece(), SYv = rS(2, Cat);
    }
  });
import { c as ThC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as EhC, useRef as kYv, useState as IhC } from "./react-runtime/react/esm-index-production.js";
function xhC(t) {
  const e = ThC(24),
    {
      onToggleMCPServer: n,
      onConnectMCPServer: i
    } = t,
    r = Qe(el),
    s = Qe(eb),
    o = Qe(qh),
    a = Qe(Zr),
    l = Qe(Iw),
    c = Qe(Mh),
    u = Qe(k4e),
    d = Qe(ts);
  let h;
  e[0] !== n ? (h = (O, U) => {
    n?.(O, U);
  }, e[0] = n, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (f = {}, e[2] = f) : f = e[2];
  const [g, _] = IhC(f);
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = O => {
    _(U => {
      if (!(O in U)) return U;
      const j = {
        ...U
      };
      return delete j[O], j;
    });
  }, e[3] = b) : b = e[3];
  const y = b;
  let S, k;
  e[4] !== l ? (S = () => {
    const O = rlt(U => {
      _(j => tZk(j, U, {
        progressIdsForServerUrl: $ => eZk(l.allServers(), $)
      }));
    });
    return () => O.dispose();
  }, k = [l], e[4] = l, e[5] = S, e[6] = k) : (S = e[5], k = e[6]), EhC(S, k);
  let w;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (w = {}, e[7] = w) : w = e[7];
  const T = kYv(w);
  let I;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (I = {}, e[8] = I) : I = e[8];
  const A = kYv(I);
  let P;
  e[9] !== a || e[10] !== u || e[11] !== d || e[12] !== g || e[13] !== l || e[14] !== c || e[15] !== r || e[16] !== i || e[17] !== s || e[18] !== o ? (P = (O, U, j) => {
    if (O in g || T.current[O] !== void 0) {
      if (!j?.restartIfActive) return;
      T.current[O]?.abort();
    }
    const H = Mze(O);
    if (H !== void 0) {
      if (!U?.trim()) {
        r.notify({
          severity: ii.Error,
          message: "Authentication URL unavailable for this cloud MCP server.",
          id: lm.mcpAuthUrlUnavailable
        });
        return;
      }
      const G = PNo(U);
      if (G === void 0) {
        r.error("Only HTTPS authentication URLs are supported for cloud MCP servers.");
        return;
      }
      c.increment({
        stat: "mcp.login_click",
        tags: {
          source: "glass_plus_menu"
        }
      });
      const Y = Symbol(O);
      A.current[O] = Y, _(ee => ({
        ...ee,
        [O]: "openingAuthorization"
      }));
      const Q = () => {
          A.current[O] === Y && (delete A.current[O], _(ee => {
            if (ee[O] !== "openingAuthorization") return ee;
            const te = {
              ...ee
            };
            return delete te[O], te;
          }));
        },
        X = new URL(G).searchParams.get("state")?.trim() || void 0;
      Iml({
        authUrlToOpen: G,
        loopback: {
          service: u,
          cursorAuthenticationService: d
        },
        encodedState: X,
        stateId: X === void 0 ? void 0 : Ycs(X),
        open: () => s.open(G, {
          openExternal: !0,
          skipValidation: !0
        })
      }).catch(ee => {
        o.warn("background_composer", "Failed to open cloud MCP authorization URL", {
          serverId: H,
          error: ee instanceof Error ? ee : void 0
        }), r.notify({
          severity: ii.Error,
          message: ee instanceof Error ? ee.message : "Failed to open the MCP authentication flow.",
          id: lm.mcpAuthOpenFailed
        });
      }).finally(Q);
      return;
    }
    const W = new AbortController();
    T.current[O] = W;
    const z = G => {
      const Y = YQk(G.phase);
      Y !== void 0 && _(Q => ({
        ...Q,
        [O]: Y
      }));
    };
    (i?.({
      serverId: O,
      abortSignal: W.signal,
      onStateUpdate: z
    }) ?? BAi({
      serverIdentifier: O,
      mcpService: l,
      openerService: s,
      metricsService: c,
      analyticsService: a,
      structuredLogService: o,
      metricsSource: "glass_plus_menu",
      analyticsLocation: "composer",
      logSource: "glass_plus_menu",
      abortSignal: W.signal,
      onStateUpdate: z
    })).finally(() => {
      T.current[O] === W && (delete T.current[O], y(O));
    });
  }, e[9] = a, e[10] = u, e[11] = d, e[12] = g, e[13] = l, e[14] = c, e[15] = r, e[16] = i, e[17] = s, e[18] = o, e[19] = P) : P = e[19];
  const M = P;
  let N;
  return e[20] !== M || e[21] !== p || e[22] !== g ? (N = {
    mcpConnectProgressByServerId: g,
    setMcpConnectProgressByServerId: _,
    clearMCPServerProgress: y,
    handleMCPServerToggle: p,
    handleMCPServerConnect: M
  }, e[20] = M, e[21] = p, e[22] = g, e[23] = N) : N = e[23], N;
}
var AhC = L({
  "use-mcp-server-actions.react.js"() {
    "use strict";

    E(), jm(), zus(), xml(), KPe(), AEt(), Ss(), UAi(), DV(), rp(), Rs(), gze(), xc(), dy(), Bb(), Yn();
  }
});
function RhC(t) {
  return t.filter(e => tTp(e.modelPickerBadges)).map(e => e.name);
}
function PhC(t, e) {
  if (t.length === 0) return !1;
  const n = e ?? [];
  return t.some(i => !Bwn(n, i));
}
function MhC(t, e) {
  const n = [...new Set([...t, ...e])];
  if (n.length !== new Set(t).size) return n;
}
var DhC = L({
  "new-model-badges.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as NhC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function LhC(t) {
  const e = NhC(17),
    {
      modelConfigService: n,
      optOut: i,
      onOptOutChange: r,
      suppressed: s
    } = t,
    o = s === void 0 ? !1 : s,
    a = Qe(ia),
    l = _l("opt_devs_into_experimental_model_toggle");
  let c;
  e[0] !== n ? (c = S => S ? n.getExperimentalModelCatalog() : {
    modelId: void 0,
    displayName: void 0
  }, e[0] = n, e[1] = c) : c = e[1];
  const u = zl(a, c);
  let d;
  e[2] !== u.displayName || e[3] !== u.modelId ? (d = {
    modelId: u.modelId,
    displayName: u.displayName
  }, e[2] = u.displayName, e[3] = u.modelId, e[4] = d) : d = e[4];
  const h = d;
  let p;
  e[5] !== h || e[6] !== l || e[7] !== i || e[8] !== o ? (p = pPf({
    gateEnabled: l,
    catalog: h,
    optOut: i,
    suppressed: o
  }), e[5] = h, e[6] = l, e[7] = i, e[8] = o, e[9] = p) : p = e[9];
  const {
    showToggle: f,
    isEnabled: g
  } = p;
  let _;
  e[10] !== r ? (_ = S => {
    r(!S);
  }, e[10] = r, e[11] = _) : _ = e[11];
  const b = _;
  let y;
  return e[12] !== h || e[13] !== g || e[14] !== b || e[15] !== f ? (y = {
    showToggle: f,
    isEnabled: g,
    catalog: h,
    setEnabled: b
  }, e[12] = h, e[13] = g, e[14] = b, e[15] = f, e[16] = y) : y = e[16], y;
}
var OhC = L({
  "use-experimental-model-toggle.react.js"() {
    "use strict";

    E(), Ja(), a2n(), pu(), Yn(), zf();
  }
});
function cFn() {
  return Qe(zT).enablement === "enabled";
}
var uFn = L({
  "use-private-inference-enabled.react.js"() {
    "use strict";

    E(), uI(), Yn();
  }
});
import { c as FhC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as mre, useEffect as XDe, useMemo as rq, useRef as wYv, useState as QOs } from "./react-runtime/react/esm-index-production.js";
function BhC(t, e) {
  const n = FhC(3),
    i = cFn(),
    r = $y(i ? t : void 0, Om),
    s = zl(r, UhC);
  let o;
  n[0] !== i || n[1] !== e ? (o = i ? Rr0(e) : void 0, n[0] = i, n[1] = e, n[2] = o) : o = n[2];
  const a = o;
  return a === void 0 ? e : r !== void 0 && s ? r : a;
}
function UhC(t) {
  return t !== void 0 && t.getPrivateInferenceCatalog().kind !== "off";
}
function jhC(t) {
  if (!t || t === "default") return;
  const e = t.split(",")[0]?.trim();
  return e && e !== "default" ? e : void 0;
}
function $hC(t) {
  return t.unifiedMode === "background" || t.pendingBackgroundAgent === !0;
}
function Bdt(t, e, n, i) {
  return !!($hC(t) || e === "cloud" || i?.type === "new" || e === "draft" && _b(n));
}
function ghc(t) {
  return t.text.trim().length === 0 && (t.context.selectedImages?.length ?? 0) === 0;
}
function HhC(t, e) {
  return {
    catalogVersion: t.availableModelsCatalogRevision(),
    privateInferenceCatalog: e.getPrivateInferenceCatalog(),
    hasTokenBasedPricing: t.applicationUserPersistentStorage.hasTokenBasedPricing,
    persistedDisplayConfiguration: t.applicationUserPersistentStorage.modelPickerDisplayConfiguration,
    modelSelectionRestrictionMessage: t.applicationUserPersistentStorage.modelPickerDisplayConfiguration?.modelSelectionRestrictionMessage,
    hasAcceptedMaxModeConfirmation: t.applicationUserPersistentStorage.oneTimeSettings.hasAcceptedMaxModeConfirmation
  };
}