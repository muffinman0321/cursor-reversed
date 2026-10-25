var Nnu = class extends at {
  constructor(t, e, n) {
    super(), this.statusbarService = t, this.commandService = e, this.keybindingService = n, this.disposable = this._register(new ei()), this.zoomLevelLabel = void 0;
  }
  updateZoomEntry(t, e) {
    typeof t == "string" ? (this.disposable.value || this.createZoomEntry(t), this.updateZoomLevelLabel(e)) : this.disposable.clear();
  }
  createZoomEntry(t) {
    const e = new Pt();
    this.disposable.value = e;
    const n = wi(".zoom-status"),
      i = wi(".zoom-status-left");
    n.appendChild(i);
    const r = e.add(new rl("workbench.action.zoomOut", D(12070, null), ni.asClassName(yt.remove), !0, () => this.commandService.executeCommand(r.id))),
      s = e.add(new rl("workbench.action.zoomIn", D(12071, null), ni.asClassName(yt.plus), !0, () => this.commandService.executeCommand(s.id))),
      o = e.add(new rl("workbench.action.zoomReset", D(12072, null), void 0, !0, () => this.commandService.executeCommand(o.id)));
    o.tooltip = D(12073, null, o.label, this.keybindingService.lookupKeybinding(o.id)?.getLabel());
    const a = e.add(new rl("workbench.action.openSettings", D(12074, null), ni.asClassName(yt.settingsGear), !0, () => this.commandService.executeCommand(a.id, "window.zoom"))),
      l = e.add(new rl("zoomLabel", void 0, void 0, !1));
    this.zoomLevelLabel = l, e.add(On(() => this.zoomLevelLabel = void 0));
    const c = e.add(new cR(i, {
      hoverDelegate: q2r
    }));
    c.push(r, {
      icon: !0,
      label: !1,
      keybinding: this.keybindingService.lookupKeybinding(r.id)?.getLabel()
    }), c.push(this.zoomLevelLabel, {
      icon: !1,
      label: !0
    }), c.push(s, {
      icon: !0,
      label: !1,
      keybinding: this.keybindingService.lookupKeybinding(s.id)?.getLabel()
    });
    const u = wi(".zoom-status-right");
    n.appendChild(u);
    const d = e.add(new cR(u, {
      hoverDelegate: q2r
    }));
    d.push(o, {
      icon: !1,
      label: !0
    }), d.push(a, {
      icon: !0,
      label: !1,
      keybinding: this.keybindingService.lookupKeybinding(a.id)?.getLabel()
    });
    const h = D(12075, null);
    e.add(this.statusbarService.addEntry({
      name: h,
      text: t,
      tooltip: n,
      ariaLabel: h,
      command: Gul,
      kind: "prominent"
    }, "status.windowZoom", 1, 102));
  }
  updateZoomLevelLabel(t) {
    if (this.zoomLevelLabel) {
      const e = the(t, !0).window,
        n = Math.round(E8(e) * 100),
        i = Ave(e);
      this.zoomLevelLabel.label = `${i}`, this.zoomLevelLabel.tooltip = D(12076, null, i, n);
    }
  }
};
Nnu = Ae([F(0, zD), F(1, sr), F(2, Nl)], Nnu), Bm(), wr(), E(), Un(), r5v();
var nLI = class {
  applyZoomLevel(t, e) {
    Eon(t, e);
  }
};
Cn(Psc, nLI, 0, 1), E(), Ns(), fTl(), Av();
import iLI from "./react-runtime/react/esm-index-production.js";
import rLI from "./react-runtime/react-dom/esm-client-production.js";
E(), Rt(), nf(), qn(), Cbe(), Ns(), Ve(), ym();
import { c as zQe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as Pmt, memo as sLI, Suspense as Q9b, useEffect as K$n, useLayoutEffect as Lnu, useRef as Y$n, useState as Mmt, useSyncExternalStore as Dmt } from "./react-runtime/react/esm-index-production.js";
Bg(), nce(), KKl(), wvs(), MP(), vTl(), xCs(), kwl(), ul(), O_(), Ss(), j1(), Rs(), E(), sJf(), Ve(), ym(), Un(), kt(), Xk(), Rs(), CF(), bs(), jp(), E();
var Onu = "cursor_private_inference_hard_stop",
  Z9b = "Cursor Private Inference is required",
  oLI = "Your company requires Cursor Private Inference. To continue, follow the setup instructions to install and sign in.",
  aLI = "View Setup Instructions",
  J9b = "Could not open setup instructions. Please try again.",
  lLI = "Quit Cursor";
function eBb(t) {
  if (typeof t != "string") return;
  const e = t.trim();
  return e.length === 0 ? void 0 : e;
}
function cLI(t) {
  const {
    current: e,
    candidate: n
  } = t;
  return n.generation !== e.generation ? n.generation > e.generation : e.pending && !n.pending;
}
function tBb(t) {
  return t.blocked;
}
var mJs = gl("privateInferenceHardStopService"),
  Fnu = class extends at {
    constructor(t, e, n, i) {
      if (super(), this.authenticationService = t, this.experimentService = e, this.experimentRefreshService = n, this.state = this._register(new Pb({
        blocked: !1
      })), this.quitPending = this._register(new Pb(!1)), this.latestQuitPendingMessage = {
        generation: 0,
        pending: !1
      }, this.globalQuitPending = !1, this.localShutdownPending = !1, Rl.localMode) return;
      this.quitPendingChannel = this._register(new gIl("cursor.privateInferenceHardStop.quitPending"));
      const r = () => this.reconcile();
      this.authenticationService.addLoginChangedListener(r), this._register({
        dispose: () => this.authenticationService.removeLoginChangedListener(r)
      }), this._register(this.authenticationService.onDidChangeAccessToken(r)), this._register(this.experimentRefreshService.onDidRefreshStatsigIdentity(r)), this._register(this.experimentService.onDidChangeGates(o => {
        (o.changedConfigs === void 0 || o.changedConfigs.has(Onu)) && r();
      })), this._register(this.quitPendingChannel.onDidReceiveData(o => this.applyQuitPendingMessage(o))), this._register(i.onBeforeShutdown(o => {
        if (o.reason === 2) {
          this.activeShutdownScope = "global", this.state.value.blocked && this.beginQuit();
          return;
        }
        this.activeShutdownScope = "local", this.state.value.blocked && (this.localShutdownPending = !0, this.syncQuitPending());
      }));
      const s = () => {
        const o = this.activeShutdownScope;
        if (this.activeShutdownScope = void 0, o === "local") {
          this.localShutdownPending = !1, this.syncQuitPending();
          return;
        }
        (o === "global" || this.globalQuitPending) && (this.localShutdownPending = !1, this.endQuit(), this.syncQuitPending());
      };
      this._register(i.onShutdownVeto(s)), this._register(i.onBeforeShutdownError(s)), this.reconcile();
    }
    beginQuit() {
      return Rl.localMode || this.globalQuitPending ? !1 : (this.publishQuitPendingMessage({
        generation: this.nextGeneration(),
        pending: !0
      }), !0);
    }
    endQuit() {
      if (Rl.localMode) return;
      const t = this.latestQuitPendingMessage;
      this.publishQuitPendingMessage({
        generation: t.pending ? t.generation : this.nextGeneration(),
        pending: !1
      });
    }
    nextGeneration() {
      return Math.max(this.latestQuitPendingMessage.generation + 1, Date.now() * 1e3);
    }
    publishQuitPendingMessage(t) {
      this.applyQuitPendingMessage(t), this.quitPendingChannel?.postData(t);
    }
    applyQuitPendingMessage(t) {
      !Number.isSafeInteger(t.generation) || t.generation <= 0 || !cLI({
        current: this.latestQuitPendingMessage,
        candidate: t
      }) || (this.latestQuitPendingMessage = t, this.globalQuitPending = t.pending, this.syncQuitPending());
    }
    syncQuitPending() {
      const t = this.globalQuitPending || this.localShutdownPending;
      this.quitPending.value !== t && this.quitPending.change(t);
    }
    reconcile() {
      if (Rl.localMode) {
        this.lastExposureKey = void 0, this.setState({
          blocked: !1
        });
        return;
      }
      if (!this.authenticationService.isAuthenticated()) {
        this.lastExposureKey = void 0, this.setState({
          blocked: !1
        });
        return;
      }
      const t = this.authenticationService.getCurrentAuthId();
      if (t === void 0 || !this.experimentRefreshService.isInitializedForIdentity(t)) {
        this.lastExposureKey = void 0, this.setState({
          blocked: !1
        });
        return;
      }
      const e = this.experimentService.getDynamicConfig(Onu, {
          disableExposureLog: !0
        }),
        n = e.enabled ? eBb(e.instructionsUrl) : void 0;
      this.setState({
        blocked: e.enabled,
        authId: t,
        instructionsUrl: n
      });
      const i = `${t}:${String(e.enabled)}:${n ?? ""}`;
      this.lastExposureKey !== i && (this.lastExposureKey = i, this.experimentService.getDynamicConfig(Onu, {
        disableExposureLog: !1
      }));
    }
    setState(t) {
      const e = this.state.value;
      e.blocked === t.blocked && e.authId === t.authId && e.instructionsUrl === t.instructionsUrl || this.state.change(t);
    }
  };
Fnu = Ae([F(0, ts), F(1, Pr), F(2, AO), F(3, Cp)], Fnu), Cn(mJs, Fnu, 0, 1), Yy(), Bh(), gdt(), E(), k1(), pu(), uee(), lK(), Yn(), Cu(), xc(), dy();
import { useCallback as nBb, useEffect as uLI, useRef as aZi, useState as dLI } from "./react-runtime/react/esm-index-production.js";
import { jsx as hLI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var pLI = 5,
  mLI = 1,
  fLI = 4500,
  gLI = "glass_agent_confetti_cannon";
function vLI(t) {
  const e = t?.trim();
  return e ? `From ${e}` : void 0;
}
function _LI() {
  const t = Qe(Lc),
    e = Qe(el),
    n = _l(gLI),
    i = _7("agentConfettiCannonEnabled") ?? !1,
    r = aK(),
    s = n && i && !r,
    o = aZi(null),
    a = aZi(void 0),
    l = aZi(0),
    c = aZi(!1),
    u = aZi(0),
    [d, h] = dLI(0),
    p = nBb(() => {
      if (!s) return;
      const g = a.current;
      if (!g) {
        l.current = Math.min(pLI, l.current + 1), c.current && (c.current = !1, u.current = 0, h(_ => _ + 1));
        return;
      }
      g.showConfetti();
    }, [s]),
    f = nBb(g => {
      if (!s) return;
      p();
      const _ = g?.message?.trim();
      _ && e.notify({
        severity: ii.Success,
        message: _,
        id: lm.agentConfetti,
        toastDescription: vLI(g?.from),
        toastDurationMs: fLI,
        closeNotificationOnToastDismiss: !0
      });
    }, [s, e, p]);
  return du("showConfettiRequested", f, {
    enabled: s
  }), uLI(() => {
    if (!s) {
      l.current = 0, c.current = !1, u.current = 0;
      return;
    }
    const g = o.current;
    if (!g) return;
    g.dataset.generation = String(d);
    let _ = !1;
    return (async () => {
      try {
        const {
          createEffectsWorkerClient: b
        } = await Promise.resolve().then(() => (LHw(), u5v));
        if (_) return;
        const y = await b(g);
        if (_) {
          y.dispose();
          return;
        }
        a.current = y, c.current = !1, u.current = 0;
        const S = l.current;
        l.current = 0;
        for (let k = 0; k < S; k++) y.showConfetti();
      } catch (b) {
        _ || (t.error("[EffectsWorker] Failed to initialize", b), u.current < mLI ? (u.current++, h(y => y + 1)) : c.current = !0);
      }
    })(), () => {
      _ = !0, a.current?.dispose(), a.current = void 0;
    };
  }, [d, s, t]), s ? hLI("canvas", {
    className: "glass-ixxii4 glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-h8yej3 glass-5yr21d glass-18ivbjn glass-47corl",
    "aria-hidden": !0,
    "data-component": "agent-confetti-cannon",
    ref: o
  }, d) : null;
}
E(), Rt(), Lt(), oBe(), STs();
import { c as lZi } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Hu(), Yi(), Sn(), Sd(), i1(), s_(), vdt(), Yn(), Bb(), _Fv(), mm();
import { c as bLI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iBb(t) {
  const e = t?.trim();
  if (!(!e || /^\d+$/.test(e))) return e;
}
function yLI(t) {
  const e = t.environment.value;
  if (!_b(e)) return;
  let n;
  if (Kl(e) ? n = e.uri : Eh(e) && (n = e.configPath), n?.scheme === Mt.vscodeRemote) {
    const i = c_(n.authority);
    if (i.type === "background-agent") return i.bcId;
  }
  return t.source === "cloud" ? t.id : void 0;
}
function SLI(t) {
  const e = bLI(10),
    n = Qe(eb),
    i = Qe(Fv),
    r = t.targetEnvironment?.type === "new" ? iBb(t.targetEnvironment.environment.logicalEnvironmentId) : void 0;
  let s;
  e[0] !== t ? (s = yLI(t), e[0] = t, e[1] = s) : s = e[1];
  const o = r === void 0;
  let a;
  e[2] !== o ? (a = {
    enabled: o
  }, e[2] = o, e[3] = a) : a = e[3];
  const l = _3s(s, a),
    c = i.getCredentials().websiteUrl?.trim() || "https://cursor.com",
    u = l.data,
    d = u !== void 0 && u.sourceKind !== cPe.REQUEST_OVERRIDE ? iBb(u.environmentPublicId) : void 0,
    h = gFv(c, r ?? d);
  let p;
  e[4] !== h || e[5] !== n ? (p = () => {
    n.open(st.parse(h), {
      openExternal: !0
    });
  }, e[4] = h, e[5] = n, e[6] = p) : p = e[6];
  let f;
  return e[7] !== h || e[8] !== p ? (f = {
    href: h,
    onActivate: p
  }, e[7] = h, e[8] = p, e[9] = f) : f = e[9], f;
}
_7l();
import { jsx as pue, Fragment as kLI, jsxs as wLI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var rBb = {
    surface: {
      ks0D6T: "glass-1jkqq1h",
      $$css: !0
    },
    voiceCallText: {
      kMwMTN: "glass-6m2qi5",
      k7Eaqz: "glass-euugli",
      $$css: !0
    }
  },
  CLI = [];
function TLI(t) {
  const e = lZi(16),
    {
      detailRows: n,
      header: i,
      isOnVoiceCall: r
    } = t;
  let s;
  e[0] !== i.name.value ? (s = i.name.value.trim(), e[0] = i.name.value, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n || e[3] !== i ? (a = n.some(ELI) ? pue(xLI, {
    header: i
  }) : void 0, e[2] = n, e[3] = i, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] !== o ? (c = o.length > 0 ? pue(T7l, {
    title: o
  }) : null, e[5] = o, e[6] = c) : c = e[6];
  let u;
  e[7] !== r ? (u = r ? pue(ILI, {}) : null, e[7] = r, e[8] = u) : u = e[8];
  let d;
  e[9] !== c || e[10] !== u ? (d = wLI(kLI, {
    children: [c, u]
  }), e[9] = c, e[10] = u, e[11] = d) : d = e[11];
  let h;
  return e[12] !== n || e[13] !== d || e[14] !== l ? (h = pue(yTs, {
    copyableMetadata: !0,
    detailRows: n,
    leading: d,
    trailing: l
  }), e[12] = n, e[13] = d, e[14] = l, e[15] = h) : h = e[15], h;
}
function ELI(t) {
  return t.id === "cloud";
}
function ILI() {
  const t = lZi(2);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = pue($t, {
    color: "success",
    name: "waveform",
    size: "sm"
  }), t[0] = e) : e = t[0];
  let n;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = pue(E7l, {
    icon: e,
    children: pue(Jt, {
      rootStyle: rBb.voiceCallText,
      size: "sm",
      truncate: !0,
      children: D("glass.agentMetadataTooltip.ongoingVoiceCall", "Ongoing voice call")
    })
  }), t[1] = n) : n = t[1], n;
}
function xLI(t) {
  const e = lZi(5),
    {
      header: n
    } = t,
    i = SLI(n);
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = D("glass.agentMetadataTooltip.manageEnvironment", "Manage Environment"), e[0] = r) : r = e[0];
  const s = r;
  let o, a;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = D("glass.agentMetadataTooltip.manageEnvironmentAria", "Manage Environment"), a = pue($t, {
    color: "tertiary",
    name: "arrow-right-up",
    size: "sm"
  }), e[1] = o, e[2] = a) : (o = e[1], a = e[2]);
  let l;
  return e[3] !== i.onActivate ? (l = pue(I7l, {
    ariaLabel: o,
    icon: a,
    onActivate: i.onActivate,
    text: s,
    title: s
  }), e[3] = i.onActivate, e[4] = l) : l = e[4], l;
}
function ALI(t) {
  const e = lZi(10),
    {
      header: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    includeClaudeCodeTranscriptPath: !0
  }, e[0] = i) : i = e[0];
  const r = v7l(n, i),
    s = OFl(n.id);
  if (r === void 0 && !s) return null;
  let o;
  e[1] !== n.name.value ? (o = n.name.value.trim(), e[1] = n.name.value, e[2] = o) : o = e[2];
  const a = o,
    l = a.length > 0 ? a : void 0,
    c = r ?? CLI;
  let u;
  e[3] !== n || e[4] !== s || e[5] !== c ? (u = pue(TLI, {
    detailRows: c,
    header: n,
    isOnVoiceCall: s
  }), e[3] = n, e[4] = s, e[5] = c, e[6] = u) : u = e[6];
  let d;
  return e[7] !== l || e[8] !== u ? (d = pue(zY.Popup, {
    ariaLabel: l,
    maxHeight: 400,
    surfaceClassName: "glass-agent-metadata-tooltip glass-agent-metadata-tooltip--interactive",
    surfaceStyle: rBb.surface,
    children: u
  }), e[7] = l, e[8] = u, e[9] = d) : d = e[9], d;
}
function sBb(t, e, n = !1) {
  return pue(zY, {
    closeDelay: 100,
    offset: 4,
    placement: "bottom-start",
    children: pue(Bnu, {
      disabled: n,
      header: t,
      children: e
    })
  });
}
function oBb(t) {
  return t === void 0 ? {} : {
    renderHoverTrigger: (e, n) => pue(Bnu, {
      disabled: n,
      header: t,
      children: e
    })
  };
}
function Bnu(t) {
  const e = lZi(7),
    {
      children: n,
      disabled: i,
      header: r,
      keepOpenOnPress: s
    } = t,
    o = i === void 0 ? !1 : i,
    a = s === void 0 ? !1 : s;
  let l;
  e[0] !== r ? (l = pue(ALI, {
    header: r
  }), e[0] = r, e[1] = l) : l = e[1];
  const c = l;
  let u;
  return e[2] !== n || e[3] !== c || e[4] !== o || e[5] !== a ? (u = pue(zY.Trigger, {
    content: c,
    contentKey: "glass-agent-metadata",
    disabled: o,
    keepOpenOnPress: a,
    children: n
  }), e[2] = n, e[3] = c, e[4] = o, e[5] = a, e[6] = u) : u = e[6], u;
}
E(), _a(), Rt(), Ng(), gE(), bi(), qt(), AJt(), Ve(), EFv(), AFv(), PFv(), bdt(), nBi(), RR(), E(), Rt(), vb(), oS(), xBe(), oS();
var fJs = 1e-9;
function cZi(t, e, n, i, r, s) {
  if (t.type === "leaf") {
    s.push({
      panelId: t.id,
      x: e,
      y: n,
      width: i,
      height: r
    });
    return;
  }
  if (t.direction === "horizontal") {
    const l = i * t.ratio,
      c = i - l;
    cZi(t.children[0], e, n, l, r, s), cZi(t.children[1], e + l, n, c, r, s);
    return;
  }
  const o = r * t.ratio,
    a = r - o;
  cZi(t.children[0], e, n, i, o, s), cZi(t.children[1], e, n + o, i, a, s);
}
function gJs(t, e, n, i) {
  return Math.max(0, Math.min(e, i) - Math.max(t, n));
}
function RLI(t, e, n) {
  let i,
    r = -1,
    s = Number.POSITIVE_INFINITY,
    o = Number.POSITIVE_INFINITY,
    a = Number.POSITIVE_INFINITY;
  const l = t.y + t.height,
    c = t.x + t.width;
  for (const u of e) {
    if (u.panelId === t.panelId) continue;
    const d = u.y,
      h = u.x,
      p = d + u.height,
      f = h + u.width,
      g = [d, h];
    let _ = Number.POSITIVE_INFINITY,
      b = 0;
    switch (n) {
      case "left":
        {
          if (f > t.x + fJs) continue;
          _ = t.x - f, b = gJs(t.y, l, d, p);
          break;
        }
      case "right":
        {
          if (h < c - fJs) continue;
          _ = h - c, b = gJs(t.y, l, d, p);
          break;
        }
      case "up":
        {
          if (p > t.y + fJs) continue;
          _ = t.y - p, b = gJs(t.x, c, h, h + u.width);
          break;
        }
      case "down":
        {
          if (d < l - fJs) continue;
          _ = d - l, b = gJs(t.x, c, h, h + u.width);
          break;
        }
      default:
        {
          const y = n;
          throw new Error(`unsupported direction: ${y}`);
        }
    }
    b < r || b === r && (_ > s || _ === s && (g[0] > o || g[0] === o && g[1] >= a)) || (r = b, s = _, o = g[0], a = g[1], i = u.panelId);
  }
  return i;
}
function aBb({
  agentId: t,
  isSelected: e,
  selectedAgentReference: n
}) {
  if (!(!e || n?.header.id !== t)) return n;
}
function PLI({
  agentId: t,
  isSelected: e,
  selectedAgentReference: n,
  loadedAgentReference: i
}) {
  return {
    agentReference: i ?? aBb({
      agentId: t,
      isSelected: e,
      selectedAgentReference: n
    }),
    isActiveSurface: e,
    focusPromptOnActivate: e
  };
}
function lBb(t, e) {
  const n = t.getPanelData(e);
  return n?.kind === "empty" ? n.draftId : void 0;
}
function cBb(t, e) {
  const n = t?.kind === "agent" ? t.agentId : t?.draftId;
  if (n === void 0) return;
  const i = e(n);
  if (i !== void 0) return i.source === "draft" ? i.targetEnvironment : tAi(i.targetEnvironment);
}
function uBb(t) {
  return {
    kept: {
      kind: "empty",
      draftId: uh
    },
    added: t ?? {
      kind: "empty",
      draftId: GEt()
    }
  };
}
var vJs = _Vr();
function dBb(t, e) {
  return {
    type: "leaf",
    id: t,
    data: e
  };
}
function MLI(t) {
  const e = t.length > 0 ? t.map((n, i) => dBb(`panel-${i + 1}`, {
    kind: "agent",
    agentId: n
  })) : [dBb("panel-1", {
    kind: "empty",
    draftId: GEt()
  })];
  return e.slice(1).reduce((n, i, r) => ({
    type: "branch",
    id: `branch-${r + 1}`,
    direction: "horizontal",
    ratio: (r + 1) / (r + 2),
    children: [n, i]
  }), e[0]);
}
function Unu({
  initialAgentIds: t,
  focusedAgentId: e
}) {
  const n = vJs.initialize({
    root: MLI(t),
    config: {
      minPanelSize: SIs
    }
  });
  if (e) {
    const i = CNt(n, e);
    i && n.setFocusedPanel(i);
  }
  return n;
}
function CNt(t, e) {
  return t.getPanelIds().find(n => {
    const i = t.getPanelData(n);
    return i?.kind === "agent" && i.agentId === e;
  });
}
function jnu(t, e) {
  return t.getPanelIds().find(n => {
    const i = t.getPanelData(n);
    return i?.kind === "empty" && i.draftId === e;
  });
}
function TNt(t) {
  return t.focusedPanelId ?? t.getPanelIds()[0];
}
function hBb(t) {
  let e = t.root;
  for (; e.type === "branch";) {
    const [n, i] = e.children,
      r = e.direction === "horizontal" ? i ?? n : n ?? i;
    if (!r) return;
    e = r;
  }
  return e.id;
}
function pBb(t) {
  let e = t.root;
  for (; e.type === "branch";) {
    const [n, i] = e.children,
      r = n ?? i;
    if (!r) return;
    e = r;
  }
  return e.id;
}
function DLI(t, e) {
  const n = t.getLayout(),
    i = [];
  cZi(n.root, 0, 0, 1, 1, i);
  const r = t.focusedPanelId ?? n.focusedPanelId ?? t.getPanelIds()[0];
  if (!r) return;
  const s = i.find(o => o.panelId === r);
  if (s) return RLI(s, i, e);
}
function mBb(t, e) {
  const n = t.getPanelIds();
  if (n.length < 2) return;
  const i = t.focusedPanelId,
    r = i !== null ? n.indexOf(i) : -1;
  return r === -1 ? e === 1 ? n[0] : n[n.length - 1] : n[(r + e + n.length) % n.length];
}
function fBb(t) {
  return mBb(t, 1);
}
function gBb(t) {
  return mBb(t, -1);
}
function vBb(t, e) {
  const n = i => {
    if (i.type === "leaf") {
      i.data.kind === "agent" && e.add(i.data.agentId);
      return;
    }
    for (const r of i.children) n(r);
  };
  n(t.root);
}
function $nu(t) {
  const e = [];
  for (const n of t.getPanelIds()) {
    const i = t.getPanelData(n);
    i?.kind === "agent" && e.push(i.agentId);
  }
  return e;
}
function _Bb(t, e) {
  const n = i => {
    if (i.type === "leaf") {
      i.data.kind === "empty" && e.add(i.data.draftId);
      return;
    }
    for (const r of i.children) n(r);
  };
  n(t.root);
}
function xon(t, e) {
  const n = t.focusedPanelId;
  if (n) {
    const i = t.getPanelData(n);
    if (i?.kind === "agent" && (!e || e(i.agentId))) return i.agentId;
  }
  for (const i of t.getPanelIds()) {
    const r = t.getPanelData(i);
    if (r?.kind === "agent" && (!e || e(r.agentId))) return r.agentId;
  }
}
function NLI(t) {
  const e = t.focusedPanelId,
    n = e === null ? void 0 : t.getPanelData(e);
  return n?.kind === "agent" ? n.agentId : void 0;
}
function LLI(t, e) {
  const n = t.focusedPanelId;
  return (n !== null ? t.getPanelData(n)?.kind : void 0) === "empty" ? !1 : xon(t) === e;
}
function Hnu(t) {
  switch (t) {
    case "left":
      return {
        direction: "horizontal",
        position: "before"
      };
    case "right":
      return {
        direction: "horizontal",
        position: "after"
      };
    case "top":
      return {
        direction: "vertical",
        position: "before"
      };
    case "bottom":
      return {
        direction: "vertical",
        position: "after"
      };
    case "center":
      return {
        direction: "horizontal",
        position: "after"
      };
    default:
      return t;
  }
}
function bBb({
  manager: t,
  agentId: e,
  targetPanelId: n,
  zone: i,
  isDraftId: r,
  splitPanel: s
}) {
  if (r?.(e)) return;
  const o = CNt(t, e),
    a = n && t.getPanelData(n) !== void 0 ? n : TNt(t);
  if (!a) return o;
  if (o) return o !== a && t.move(o, a, i), t.setFocusedPanel(o), o;
  if (!t.getPanelData(a)) return;
  if (i === "center") return t.setPanelData(a, {
    kind: "agent",
    agentId: e
  }) ? (t.setFocusedPanel(a), a) : void 0;
  const c = Hnu(i),
    u = s(t, a, c.direction, c.position, {
      kind: "agent",
      agentId: e
    });
  if (u) return t.setFocusedPanel(u), u;
}
function OLI(t, e) {
  const n = Wnu(t.root, e);
  if (n === void 0) return;
  const i = new Set(),
    r = o => {
      if (o.type === "leaf") {
        o.data.kind === "agent" && i.add(o.data.agentId);
        return;
      }
      for (const a of o.children) r(a);
    };
  r(n);
  const s = t.focusedPanelId && SBb(n, t.focusedPanelId) ? t.focusedPanelId : void 0;
  return {
    layout: {
      root: n,
      focusedPanelId: s
    },
    agentsRemaining: i.size
  };
}
function Wnu(t, e) {
  if (t.type === "leaf") return t.data.kind === "agent" && t.data.agentId === e ? {
    type: "leaf",
    id: t.id,
    data: {
      kind: "empty",
      draftId: GEt()
    }
  } : void 0;
  const [n, i] = t.children,
    r = Wnu(n, e);
  if (r !== void 0) return yBb(t, r, i);
  const s = Wnu(i, e);
  if (s !== void 0) return yBb(t, n, s);
}
function yBb(t, e, n) {
  const i = e.type === "leaf" && e.data.kind === "empty",
    r = n.type === "leaf" && n.data.kind === "empty";
  return i && !r ? n : r && !i ? e : {
    type: "branch",
    id: t.id,
    direction: t.direction,
    ratio: t.ratio,
    children: [e, n]
  };
}
function SBb(t, e) {
  if (t.type === "leaf") return t.id === e;
  for (const n of t.children) if (SBb(n, e)) return !0;
  return !1;
}
var FLI = class {
  constructor(t, e, n) {
    this._isDirty = !1, this._disposed = !1, this.tilesetId = t, this.manager = e, this._onFlush = n, this._unsubscribe = e.subscribeAll(i => {
      switch (i.type) {
        case "layout-changed":
        case "panel-focused":
        case "panel-data-changed":
          this._scheduleDirtyFlush();
          break;
        default:
          break;
      }
    });
  }
  flush() {
    this._debounceTimer !== void 0 && (clearTimeout(this._debounceTimer), this._debounceTimer = void 0), this._isDirty && (this._isDirty = !1, this._onFlush(this.tilesetId, this.manager.getLayout()));
  }
  dispose() {
    this._disposed = !0, this._unsubscribe?.(), this._unsubscribe = void 0, this.flush(), this._debounceTimer !== void 0 && (clearTimeout(this._debounceTimer), this._debounceTimer = void 0);
  }
  _scheduleDirtyFlush() {
    this._disposed || (this._isDirty = !0, this._debounceTimer === void 0 && (this._debounceTimer = setTimeout(() => {
      this._debounceTimer = void 0, this.flush();
    }, 300)));
  }
};
ioc(), h6n(), E(), Lt(), vb(), bdt(), Fb();
var BLI = "glass.projectConversationPanes.",
  ULI = "glass.agentConversationPanes.";
function Gnu({
  rootAgentId: t,
  deps: e
}) {
  return {
    isProject: !0,
    storageKeyPrefix: BLI,
    openState: e.subagentOpenStateService,
    analytics: e.analyticsService,
    canCreateThreads: !0,
    revealRequiresDurableOpen: !0,
    getRestorableIds: () => {
      const n = e.agentRepositoryService.agents.value;
      return new Set([t, ...AOi(n, t).map(i => i.id), ...DFv(n, t).map(i => i.id)].filter(Boolean));
    },
    getFallbackLabel: n => n !== t ? D("glass.agentPanel.projectNewAgentFallback", "New Agent") : D("glass.agentPanel.projectHeaderFallbackTitle", "New Project"),
    showsRootLeadingIcon: () => !0
  };
}
var jLI = {
  trackEvent: () => {}
};
function $LI({
  rootAgentId: t,
  agentRepositoryService: e,
  openState: n
}) {
  return {
    isProject: !1,
    storageKeyPrefix: ULI,
    openState: n,
    analytics: jLI,
    canCreateThreads: !1,
    revealRequiresDurableOpen: !1,
    getRestorableIds: () => new Set([t, ...n.getOpenSubagentIds(t).filter(i => {
      const r = e.getAgentHeader(i);
      return r !== void 0 && !r.isArchived.value;
    })]),
    getFallbackLabel: i => i === t ? wG : D("glass.agentPanel.agentPanesSubagentFallback", "Subagent"),
    showsRootLeadingIcon: i => i > 1,
    onTabClosed: i => n.close({
      parentAgentId: t,
      subagentId: i
    })
  };
}
E(), fu(), eBi();
function HLI(t) {
  if (typeof t != "object" || t === null || !("version" in t) || t.version !== 1 || !("tabAgentIds" in t) || !Array.isArray(t.tabAgentIds)) return;
  const e = t.tabAgentIds.filter(r => typeof r == "string"),
    n = "activeTabId" in t && typeof t.activeTabId == "string" ? t.activeTabId : void 0,
    i = "panels" in t && wFv(t.panels) ? t.panels : void 0;
  return {
    version: 1,
    tabAgentIds: e,
    activeTabId: n,
    panels: i
  };
}
function WLI(t, e) {
  try {
    const n = t.get(e, qo.PROFILE);
    return n ? HLI(JSON.parse(n)) : void 0;
  } catch {
    return;
  }
}
function GLI(t, e, n) {
  t.store(e, JSON.stringify(n), qo.PROFILE, qg.MACHINE);
}
rBi(), E();
function X$n(t) {
  return t.props.temporary === !0;
}
function qLI(t) {
  return t.tabId === t.projectAgentId || t.hasLiveHeader && (t.durablyOpen || t.temporary) ? !0 : t.durablyOpen && t.headerMissing === !0;
}
function kBb(t) {
  const e = t.persistedTabAgentIds;
  if (e === void 0 || e.length === 0) return;
  const n = e.indexOf(t.agentId);
  if (n === -1) return;
  const i = t.existingTabIds;
  for (let r = n - 1; r >= 0; r--) {
    const s = i.indexOf(e[r]);
    if (s !== -1) return s + 1;
  }
  for (let r = n + 1; r < e.length; r++) {
    const s = i.indexOf(e[r]);
    if (s !== -1) return s;
  }
}
function zLI(t) {
  const e = [...t.currentTabAgentIds],
    n = new Set(e);
  for (const i of t.persistedTabAgentIds) {
    if (n.has(i) || !t.retainIds.has(i)) continue;
    const r = kBb({
      persistedTabAgentIds: t.persistedTabAgentIds,
      existingTabIds: e,
      agentId: i
    }) ?? e.length;
    e.splice(r, 0, i), n.add(i);
  }
  return e;
}
rBi();
var VLI = {
  conversation: {
    agentId: Ge.string(),
    temporary: Ge.literal(!0).optional()
  }
};
function wBb(t) {
  return t === "in_progress" || t === "needs_attention";
}
function KLI() {
  return null;
}