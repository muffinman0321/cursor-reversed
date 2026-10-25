function DPT(t) {
  const e = PPT(16),
    {
      composerDataHandle: n,
      topActionableTrayId: i,
      analyticsService: r,
      composerModesService: s,
      enabled: o
    } = t,
    a = o === void 0 ? !0 : o,
    l = zl(n, U8_);
  let c;
  e[0] !== r || e[1] !== n || e[2] !== s || e[3] !== l || e[4] !== i ? (c = () => {
    if (i !== "switch-mode" || !n || !l) return;
    const g = T$i(n);
    if (!g) return;
    const _ = j8_(n, l);
    _?.toModeId === "plan" && r.trackEvent("composer.plan_mode.switch_to_plan.accept", {
      fromModeId: _.fromModeId || s.getComposerUnifiedMode(n.composerId),
      composerId: n.composerId
    }), g.acceptToolCall(l);
  }, e[0] = r, e[1] = n, e[2] = s, e[3] = l, e[4] = i, e[5] = c) : c = e[5];
  const u = c;
  let d;
  e[6] !== a ? (d = {
    enabled: a
  }, e[6] = a, e[7] = d) : d = e[7], du("trayPrimaryActionRequested", u, d);
  let h;
  e[8] !== r || e[9] !== n || e[10] !== s || e[11] !== l || e[12] !== i ? (h = () => {
    if (i !== "switch-mode" || !n || !l) return;
    const g = T$i(n);
    if (!g) return;
    const _ = j8_(n, l);
    _?.toModeId === "plan" && r.trackEvent("composer.plan_mode.switch_to_plan.reject", {
      fromModeId: _.fromModeId || s.getComposerUnifiedMode(n.composerId),
      composerId: n.composerId
    }), g.rejectToolCall(l, {
      skipReason: "user"
    });
  }, e[8] = r, e[9] = n, e[10] = s, e[11] = l, e[12] = i, e[13] = h) : h = e[13];
  const p = h;
  let f;
  e[14] !== a ? (f = {
    enabled: a
  }, e[14] = a, e[15] = f) : f = e[15], du("traySecondaryActionRequested", p, f);
}
var $8_ = L({
  "use-pending-switch-mode.react.js"() {
    "use strict";

    E(), Lu(), $7s(), k1(), zf();
  }
});
import { c as NPT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as LPT } from "./react-runtime/react/esm-index-production.js";
function H8_(t) {
  const e = NPT(5),
    {
      enabled: n,
      target: i,
      topActionableTrayId: r
    } = t,
    s = n === void 0 ? !0 : n;
  let o, a;
  e[0] !== s || e[1] !== i || e[2] !== r ? (o = () => {
    if (!(!s || !i)) return i.setContext(GJ.key, r), () => {
      i.deleteContext(GJ.key);
    };
  }, a = [s, i, r], e[0] = s, e[1] = i, e[2] = r, e[3] = o, e[4] = a) : (o = e[3], a = e[4]), LPT(o, a);
}
var W8_ = L({
  "use-top-actionable-tray-context.react.js"() {
    "use strict";

    E(), Av();
  }
});
import { c as G8_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as OPT, useLayoutEffect as FPT } from "./react-runtime/react/esm-index-production.js";
function q8_(t, e) {
  t.current = e;
}
function Bjs(t, e, n) {
  const i = G8_(5);
  let r, s;
  i[0] !== t || i[1] !== e || i[2] !== n ? (r = () => {
    if (t) return t.setContext(e, n), () => {
      t.deleteContext(e);
    };
  }, s = [t, e, n], i[0] = t, i[1] = e, i[2] = n, i[3] = r, i[4] = s) : (r = i[3], s = i[4]), OPT(r, s);
}
function oPc(t) {
  const e = G8_(18),
    {
      state: n
    } = t,
    i = Qe(Zr),
    r = Qe(hk),
    s = Np(n.agentWorkspace, lht);
  let o;
  e[0] !== s ? (o = g => {
    s?.setContext(Ect.key, g);
  }, e[0] = s, e[1] = o) : o = e[1];
  const a = o;
  let l, c;
  e[2] !== a || e[3] !== n.setQueueRowFocusedContextRef ? (l = () => {
    const g = n.setQueueRowFocusedContextRef;
    return q8_(g, a), () => {
      g.current === a && q8_(g, void 0);
    };
  }, c = [a, n.setQueueRowFocusedContextRef], e[2] = a, e[3] = n.setQueueRowFocusedContextRef, e[4] = l, e[5] = c) : (l = e[4], c = e[5]), FPT(l, c);
  let u;
  e[6] !== s || e[7] !== n.topActionableTrayId ? (u = {
    target: s,
    topActionableTrayId: n.topActionableTrayId,
    enabled: !0
  }, e[6] = s, e[7] = n.topActionableTrayId, e[8] = u) : u = e[8], H8_(u), Bjs(s, wRl.key, n.hasLatestPlan);
  const d = n.agentReference?.composerDataHandle;
  let h;
  e[9] !== i || e[10] !== r || e[11] !== n.topActionableTrayId || e[12] !== d ? (h = {
    composerDataHandle: d,
    topActionableTrayId: n.topActionableTrayId,
    analyticsService: i,
    composerModesService: r,
    enabled: !0
  }, e[9] = i, e[10] = r, e[11] = n.topActionableTrayId, e[12] = d, e[13] = h) : h = e[13], DPT(h);
  let p;
  e[14] !== n.pluginTrayPrimaryActionEnabled ? (p = {
    enabled: n.pluginTrayPrimaryActionEnabled
  }, e[14] = n.pluginTrayPrimaryActionEnabled, e[15] = p) : p = e[15], du("trayPrimaryActionRequested", n.handlePluginTrayPrimaryActionRequested, p);
  let f;
  return e[16] !== n.pluginTrayCancelActionEnabled ? (f = {
    enabled: n.pluginTrayCancelActionEnabled
  }, e[16] = n.pluginTrayCancelActionEnabled, e[17] = f) : f = e[17], du("trayCancelRequested", n.handlePluginTrayCancelRequested, f), Bjs(s, Ect.key, n.hasKeyboardFocusedQueueRow), Bjs(s, "composerShellToolPendingKeybindingsActive", n.shellToolState.pending), Bjs(s, "composerShellToolAllowlistShortcutActive", n.shellToolState.allowlist), du("queueRowEditRequested", n.editActiveQueueRow), du("queueRowSendRequested", n.sendActiveQueueRow), du("queueRowRemoveRequested", n.removeActiveQueueRow), du("queueRowFocusPreviousRequested", n.focusPreviousQueueRow), du("queueRowFocusNextRequested", n.focusNextQueueRow), du("queueRowFocusExitRequested", n.exitQueueRowFocus), null;
}
var aPc = L({
  "panel-followup-keyboard-bridges.react.js"() {
    "use strict";

    E(), ME(), Ss(), Av(), k1(), $8_(), Yn(), W8_(), rnn();
  }
});
import { useState as z8_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as Ujs, jsxs as BPT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UPT({
  chrome: t,
  enterFromEmpty: e,
  isActiveSurface: n,
  keyboardBridgeEnabled: i,
  promptInput: r
}) {
  const {
      followup: s,
      target: o
    } = m2c(),
    {
      layout: a
    } = uDt(),
    l = iPc(r.isPolledLimitHitHardBlock, t.hasActiveHardBlockLimitHitBubble),
    c = r.access.isReadOnly || l,
    u = t.pendingQuestionnaireState.pendingQuestionnaire && r.pendingQuestionnairePlaceholderEnabled ? "Add more optional details..." : r.placeholder,
    d = r.followupLocked ? r.lockedPlaceholder : l ? Ojs : u,
    [h] = z8_(e),
    p = h ? {
      className: "glass-1qhudzo glass-1aquc0h glass-4afe7t glass-rmiu4m glass-1u6ievf"
    } : void 0,
    f = t.pendingQuestionnaireState.pendingQuestionnaire !== null,
    g = r.followupLocked && !f,
    _ = r.followupLocked ? Y8_ : sPt,
    b = o.agentReference?.header.source === "local",
    y = Qyc(o.agentWorkspace, hf_(o.agentReference?.composerDataHandle)),
    S = pf_({
      privateInference: cFn() && b,
      showLocalLoop: y === "local" && b
    }),
    [k, w] = z8_(null);
  return BPT("div", {
    className: pi(YHi, r.followupLocked && "glass-67bb7w glass-t0e3qv glass-87ps6o glass-zwvu4p glass-glgqmv glass-1qhsnrg", p?.className),
    ref: r.container.ref,
    style: {
      ...r.container.style,
      ...p?.style
    },
    children: [i ? Ujs(oPc, {
      state: t.panelKeyboardBridgeState
    }) : null, Ujs("div", {
      className: pi(sPc, g && "glass-lshs6z"),
      "data-followup-header-slot": !0,
      ref: w
    }), Ujs(X7i, {
      ...r.baseProps,
      ariaLabelKind: shC(a, o.followupTargetAgentReference.header),
      armWindowInitialMenuAccessContext: n,
      containerBorderTone: S,
      enableFocusOnType: r.enableFocusOnType,
      focusTreatment: "highlight",
      promptInputStylexStyles: K8_,
      blockingFollowupTrayActive: t.blockingTrayActive,
      hasNestedComposerInput: t.hasNestedComposerInput,
      capabilities: _,
      images: r.mode === "loading" ? [] : s.images,
      ...r.access,
      isReadOnly: c,
      onEditorReady: r.mode === "loading" ? void 0 : r.onEditorReady,
      onEscape: qhc({
        promptEscape: r.baseProps.onEscape,
        trayEscape: t.handleManagedTrayEscape
      }),
      onFurtherArrowDown: t.handlePromptArrowDown,
      onFurtherArrowUp: t.handlePromptArrowUp,
      onStop: c ? void 0 : r.onStop,
      onSubmit: c ? () => {} : t.handleFollowupPromptSubmit,
      onTextChange: t.handleFollowupEditorTextChange,
      onVideoRemove: r.mode === "loading" ? void 0 : r.onVideoRemove,
      placeholder: d,
      compactPlaceholder: d === lPc ? "Follow up" : void 0,
      preferProvidedPlaceholder: r.preferProvidedPlaceholder,
      slashCommands: r.slashCommands,
      statusReactive: r.mode === "agent" ? r.statusReactive : void 0,
      videos: r.mode === "loading" ? void 0 : r.videos,
      children: t.followupHeaderContent ? Ujs(uk.Header, {
        container: k,
        children: t.followupHeaderContent
      }) : null
    }), r.renderStatusArea({
      branchMismatchMoveToCloudController: t.branchMismatchMoveToCloudController,
      contextTrayExpanded: t.contextTrayExpanded,
      onContextTrayToggle: t.handleContextTrayToggle,
      onUsageCardOpen: t.handleUsageCardOpen,
      usageCardExpanded: t.usageCardExpanded
    })]
  });
}
var lPc,
  V8_,
  K8_,
  Y8_,
  jPT = L({
    "agent-surface-followup-prompt-input.react.js"() {
      "use strict";

      E(), Rt(), VHi(), uFn(), n7n(), AXe(), q7i(), Fdt(), Q7i(), K7e(), Jyc(), aPc(), H7i(), lPc = "Send follow-up", V8_ = {
        overlayStacking: {
          kY2c9j: "glass-1vjfegm",
          $$css: !0
        }
      }, K8_ = {
        root: [c7n.root, V8_.overlayStacking]
      }, Y8_ = {
        ...sPt,
        modes: !1
      };
    }
  });
function $PT(t) {
  switch (t) {
    case HDn.CONTAINER:
      return "container";
    case HDn.HOST:
      return "host";
    case HDn.POD_VM:
    case HDn.UNSPECIFIED:
      return "pod";
    default:
      return "pod";
  }
}
function HPT(t) {
  return t === O2l.HIGH ? "high" : "none";
}
function WPT(t) {
  return {
    scope: $PT(t.scope),
    memoryLimitBytes: Number(t.memoryLimitBytes),
    cpuLimitMcores: t.cpuLimitMcores,
    diskLimitBytes: Number(t.diskLimitBytes),
    displayLabel: t.displayLabel?.trim() || void 0
  };
}
function X8_(t) {
  return {
    sampledAtMs: Number(t.sampledAtMs),
    memoryUsedBytes: Number(t.memoryUsedBytes),
    memoryAvailableBytes: Number(t.memoryAvailableBytes),
    cpuUsedMcores: t.cpuUsedMcores,
    diskUsedBytes: Number(t.diskUsedBytes),
    pressure: HPT(t.pressure)
  };
}
function GPT(t, e, n) {
  if (e.limits === void 0 || e.current === void 0) return;
  const i = X8_(e.current),
    r = i.sampledAtMs - Wjs,
    s = new Map();
  for (const a of t?.history ?? []) s.set(a.sampledAtMs, a);
  for (const a of e.history) {
    const l = X8_(a);
    s.set(l.sampledAtMs, l);
  }
  s.set(i.sampledAtMs, i);
  const o = [...s.values()].filter(a => a.sampledAtMs >= r).sort((a, l) => a.sampledAtMs - l.sampledAtMs);
  return {
    machine: n,
    limits: WPT(e.limits),
    current: i,
    history: o
  };
}
function qPT(t) {
  const e = (t / Gjs).toFixed(1);
  return e.endsWith(".0") ? e.slice(0, -2) : e;
}
function jjs(t) {
  return t >= Gjs ? `${qPT(t)} GB` : `${Math.round(t / tU_)} MB`;
}
function Q8_(t) {
  return `${Math.ceil(t / Gjs - .01)} GB`;
}
function cPc(t) {
  return t.limits.memoryLimitBytes <= 0 ? 0 : Math.min(100, Math.round(t.current.memoryUsedBytes / t.limits.memoryLimitBytes * 100));
}
function Z8_(t) {
  return `${jjs(t.current.memoryUsedBytes)} of ${Q8_(t.limits.memoryLimitBytes)}`;
}
function zPT(t) {
  return `${Z8_(t)} \xB7 ${cPc(t)}%`;
}
function J8_(t) {
  return t.limits.cpuLimitMcores <= 0 ? 0 : Math.min(100, Math.round(t.current.cpuUsedMcores / t.limits.cpuLimitMcores * 100));
}
function VPT(t) {
  const e = (t.current.cpuUsedMcores / 1e3).toFixed(1),
    n = Math.round(t.limits.cpuLimitMcores / 1e3);
  return `${e} of ${n} vCPU \xB7 ${J8_(t)}%`;
}
function eU_(t) {
  return t.limits.diskLimitBytes <= 0 ? 0 : Math.min(100, Math.round(t.current.diskUsedBytes / t.limits.diskLimitBytes * 100));
}
function KPT(t) {
  return `${jjs(t.current.diskUsedBytes)} of ${jjs(t.limits.diskLimitBytes)} \xB7 ${eU_(t)}%`;
}
function YPT({
  sampledAtMs: t,
  nowMs: e
}) {
  const n = Math.max(0, Math.round((e - t) / 1e3));
  if (n < 10) return "just now";
  if (n < 60) return `${n}s ago`;
  const i = Math.floor(n / 60);
  return i < 60 ? `${i}m ago` : `${Math.floor(i / 60)}h ago`;
}
function XPT(t) {
  return `Updated ${YPT(t)} \xB7 sampled every ${Math.round(Hjs / 1e3)} s`;
}
function QPT(t) {
  return `${Math.round(t.cpuLimitMcores / 1e3)} vCPU \xB7 ${Q8_(t.memoryLimitBytes)} memory \xB7 ${jjs(t.diskLimitBytes)} disk`;
}
function $js(t) {
  return t === "host";
}
function ZPT(t) {
  if (t.machine === "pod") return "Cloud machine";
  const e = t.limits.displayLabel;
  return e ? `Self-hosted worker \xB7 ${e}` : "Self-hosted worker";
}
function JPT(t) {
  return $js(t) ? "Machine memory" : "Memory";
}
function uPc(t) {
  return $js(t) ? `Machine memory is above ${dPc}%.` : `Memory is above ${dPc}% of the limit.`;
}
function eMT(t) {
  return $js(t) ? "Memory in use is for the whole machine, including other applications; size is exact." : "Memory in use is the agent's container working set (reclaimable file cache excluded); size and limits are exact.";
}
function tMT(t) {
  const e = cPc(t);
  return $js(t.limits.scope) ? `Machine memory at ${e}%` : `Memory at ${e}% of limit`;
}
function nMT(t) {
  const e = t?.trim();
  return e ? `\u201C${e}\u201D` : "This agent";
}
function iMT({
  agentName: t,
  headline: e,
  otherAgents: n = 0
}) {
  const i = nMT(t);
  return `${n > 0 ? `${i} +${n} more` : i} \xB7 ${e}`;
}
function rMT(t) {
  return `${Z8_(t)} in use`;
}
var Hjs,
  Wjs,
  XHi,
  Gjs,
  tU_,
  dPc,
  nU_,
  QHi = L({
    "machineResources.js"() {
      "use strict";

      E(), W2l(), Hjs = 5e3, Wjs = 900 * 1e3, XHi = .9, Gjs = 1024 * 1024 * 1024, tU_ = 1024 * 1024, dPc = Math.round(XHi * 100), nU_ = "View Machine Metrics";
    }
  });
function hPc(t) {
  return vr ? t.metaKey : t.ctrlKey;
}
function iU_(t) {
  return {
    onAuxClick: e => {
      e.button === 1 && (e.preventDefault(), t());
    },
    onMouseDown: e => {
      e.button === 1 && e.preventDefault();
    }
  };
}
var rU_ = L({
  "pull-request-external-click.js"() {
    "use strict";

    E(), Ri();
  }
});
function sMT(t) {
  switch (t.findDetails($Bm)[0]?.reason) {
    case tzt.POD_HIBERNATED:
      return "asleep";
    case tzt.WORKER_NOT_CONNECTED:
      return "worker-offline";
    case tzt.NOT_READY:
      return "no-machine";
    case tzt.UNREACHABLE:
    case tzt.UNSPECIFIED:
    case void 0:
    default:
      return "error";
  }
}
function oMT(t) {
  const e = Ts.from(t);
  switch (e.code) {
    case tr.Unimplemented:
    case tr.FailedPrecondition:
      return "not-enabled";
    case tr.PermissionDenied:
      return "gate-off";
    case tr.NotFound:
    case tr.InvalidArgument:
    case tr.Unauthenticated:
      return "no-machine";
    case tr.Unavailable:
      return sMT(e);
    default:
      return "error";
  }
}
function aMT(t, e) {
  switch (t) {
    case "live":
      return Hjs;
    case "worker-offline":
    case "error":
      return fPc[Math.min(e, fPc.length) - 1] ?? gPc;
    case "asleep":
      return gPc;
    case "gate-off":
    case "not-enabled":
    case "no-machine":
    case "loading":
      return aU_;
  }
}
function lMT(t) {
  return Math.min(lU_ * 2 ** Math.max(t - 1, 0), cU_);
}
function cMT(t, {
  consecutiveAsleep: e,
  afterTurnChange: n
}) {
  switch (t) {
    case "not-enabled":
    case "gate-off":
      return !0;
    case "asleep":
      return e >= (n ? uU_ : 1);
    case "loading":
    case "live":
    case "worker-offline":
    case "no-machine":
    case "error":
      return !1;
  }
}
function pPc(t) {
  if (t === void 0) return !1;
  switch (t.status.value) {
    case "in_progress":
      return !0;
    case "needs_attention":
      return t.hasPendingInteraction?.value === !0;
    case "done":
    case "error":
      return !1;
  }
}
function qjs(t) {
  return t === void 0 ? "unlisted" : `${t.status.value}:${t.hasPendingInteraction?.value === !0}`;
}
function uMT(t) {
  return `${_Pc}${t}`;
}
function sU_(t) {
  return t.startsWith(_Pc);
}
var u7n,
  mPc,
  oU_,
  fPc,
  gPc,
  aU_,
  lU_,
  cU_,
  uU_,
  vPc,
  dU_,
  _Pc,
  zjs,
  bPc = L({
    "glass-machine-resources-service.js"() {
      "use strict";

      E(), Gd(), Hu(), Kg(), bi(), qt(), Ve(), Un(), kt(), QHi(), vT(), jc(), u7n = gl("glassMachineResourcesService"), mPc = {
        usage: void 0,
        availability: "loading"
      }, oU_ = 300 * 1e3, fPc = [5e3, 1e4, 15e3], gPc = 15e3, aU_ = 3e4, lU_ = 3e4, cU_ = 300 * 1e3, uU_ = 3, vPc = 1e4, dU_ = class extends at {
        constructor(t, e, n, i, r) {
          super(), this.key = t, this._fetch = e, this._describeError = n, this._isTopLevel = i, this._events = r, this._state = mPc, this._cursor = "", this._members = new Map(), this._wakeAfterTick = !1, this._parked = !1, this._consecutiveAsleep = 0, this._afterTurnChange = !1, this._loop = this._register(new ei());
        }
        get current() {
          return this._state;
        }
        get hasMembers() {
          return this._members.size > 0;
        }
        get bcIds() {
          const t = [...this._members.keys()],
            e = t.filter(i => this._members.get(i)?.live === !0),
            n = e.find(this._isTopLevel) ?? e[0] ?? t.find(this._isTopLevel) ?? t[0];
          return n === void 0 ? t : [n, ...t.filter(i => i !== n)];
        }
        get primaryBcId() {
          return this.bcIds[0];
        }
        hasMember(t) {
          return this._members.has(t);
        }
        isMemberWanted(t) {
          const e = this._members.get(t);
          return e !== void 0 && (e.listeners.size > 0 || e.watchers > 0);
        }
        _member(t, e) {
          let n = this._members.get(t);
          return n === void 0 && (n = {
            listeners: new Set(),
            watchers: 0,
            live: e
          }, this._members.set(t, n)), n;
        }
        addListener(t, e, n) {
          const i = this._hasListeners;
          this._member(t, e).listeners.add(n), !i && this._parked && this._unpark("tab-opened"), this._sync(i ? "none" : "always");
        }
        removeListener(t, e) {
          this._members.get(t)?.listeners.delete(e), this._sync("none");
        }
        addWatcher(t, {
          live: e,
          afterTurnChange: n
        }) {
          this._member(t, e).watchers += 1, n && this._unpark("turn-changed"), this._sync("none");
        }
        removeWatcher(t) {
          const e = this._members.get(t);
          e !== void 0 && (e.watchers -= 1), this._sync("none");
        }
        setLive(t, {
          live: e,
          turnChanged: n
        }) {
          const i = this._members.get(t);
          i !== void 0 && (i.live = e), n && this._unpark("turn-changed"), this._sync("if-away");
        }
        resumeIfParked() {
          this._parked && (this._unpark("turn-changed"), this._sync("none"));
        }
        removeMember(t) {
          this._members.delete(t), this._sync("none");
        }
        adoptMembers(t) {
          const e = this._hasListeners;
          for (const [i, r] of t._members) {
            const s = this._member(i, r.live);
            s.live = r.live, s.watchers += r.watchers;
            for (const o of r.listeners) s.listeners.add(o), o(this._state);
          }
          t._members.clear();
          const n = !e && this._hasListeners;
          n && this._parked && this._unpark("tab-opened"), this._sync(n ? "always" : "if-away-and-idle");
        }
        track(t) {
          this._register(t);
        }
        get _hasListeners() {
          for (const t of this._members.values()) if (t.listeners.size > 0) return !0;
          return !1;
        }
        _unpark(t) {
          this._parked = !1, this._consecutiveAsleep = 0, this._afterTurnChange = t === "turn-changed";
        }
        get _shouldRun() {
          if (this._parked) return !1;
          for (const t of this._members.values()) if (t.listeners.size > 0 || t.watchers > 0 && t.live) return !0;
          return !1;
        }
        _sync(t) {
          if (!this._store.isDisposed) {
            if (!this._shouldRun) {
              this._loop.value !== void 0 && (this._loop.clear(), this._wakeAfterTick = !1, this._events.onPause(this));
              return;
            }
            if (this._loop.value === void 0) {
              const e = new Jns(n => this._tick(n), {
                computeNextDelayMs: ({
                  consecutiveFailures: n
                }) => {
                  if (this._wakeAfterTick) return this._wakeAfterTick = !1, 0;
                  const i = aMT(this._state.availability, n);
                  return this._hasListeners ? i : Math.max(i, lMT(n));
                }
              });
              this._loop.value = e, e.start();
              return;
            }
            t === "always" ? this._pollSoon() : t === "if-away" ? this.pollNow() : t === "if-away-and-idle" && !this._loop.value.isTickInFlight && this.pollNow();
          }
        }
        pollNow() {
          this._loop.value !== void 0 && this._state.availability !== "live" && this._pollSoon();
        }
        _pollSoon() {
          const t = this._loop.value;
          if (t !== void 0) {
            if (t.isTickInFlight) {
              this._wakeAfterTick = !0;
              return;
            }
            t.reschedule(0);
          }
        }
        _setState(t) {
          this._state = t;
          for (const e of this._members.values()) for (const n of e.listeners) n(t);
        }
        async _tick(t) {
          const e = !this._hasListeners;
          let n;
          try {
            n = await this._fetchFrom(this._cursor, e, t);
          } catch (r) {
            if (t.aborted) throw r;
            const s = this._describeError(r);
            throw this._consecutiveAsleep = s === "asleep" ? this._consecutiveAsleep + 1 : 0, this._setState({
              usage: this._state.usage,
              availability: s
            }), !this._wakeAfterTick && cMT(s, {
              consecutiveAsleep: this._consecutiveAsleep,
              afterTurnChange: this._afterTurnChange
            }) && (this._parked = !0, this._afterTurnChange = !1, this._sync("none")), r;
          }
          if (t.aborted) return;
          this._consecutiveAsleep = 0, this._afterTurnChange = !1;
          const i = GPT(this._state.usage, n.response, n.machine);
          if (i === void 0) throw this._setState({
            usage: this._state.usage,
            availability: "error"
          }), new Error("GetResourceUsage answered without limits or a sample");
          e || (this._cursor = n.response.nextCursor), this._setState({
            usage: i,
            availability: "live"
          }), this._events.onSample(this, i);
        }
        async _fetchFrom(t, e, n) {
          try {
            return await this._fetch(this, {
              cursor: t,
              omitHistory: e
            }, n);
          } catch (i) {
            if (t === "" || n.aborted || Ts.from(i).code !== tr.InvalidArgument) throw i;
            return this._cursor = "", await this._fetch(this, {
              cursor: "",
              omitHistory: e
            }, n);
          }
        }
      }, _Pc = "agent:", zjs = class extends at {
        constructor(t, e) {
          super(), this._aiService = t, this._cloudAgentRepositoryService = e, this._pollers = this._register(new ua()), this._pollerByBcId = new Map(), this._agentTracking = this._register(new ua()), this._machineIdentities = new Map(), this._machineIdentityEpochs = new Map(), this._knownScopeByMachine = new Map(), this._onDidChangePressure = this._register(new Ze()), this.onDidChangePressure = this._onDidChangePressure.event, this._onDidChangeKnownScope = this._register(new Ze()), this.onDidChangeKnownScope = this._onDidChangeKnownScope.event;
        }
        observe(t, e) {
          return this._join(t).addListener(t, this._isLive(t), e), On(() => {
            this._pollerByBcId.get(t)?.removeListener(t, e), this._releaseIfUnwanted(t);
          });
        }
        watch(t) {
          return this._watch(t, {
            afterTurnChange: !1
          });
        }
        _watch(t, {
          afterTurnChange: e
        }) {
          return this._join(t).addWatcher(t, {
            live: this._isLive(t),
            afterTurnChange: e
          }), On(() => {
            this._pollerByBcId.get(t)?.removeWatcher(t), this._releaseIfUnwanted(t);
          });
        }
        watchLiveAgents() {
          const t = new Pt(),
            e = new Map(),
            n = (r, {
              turnChanged: s
            }) => {
              const o = e.get(r);
              if (o === void 0) return;
              const a = this._cloudAgentRepositoryService.getAgentHeader(r),
                l = a !== void 0 && !a.isArchived.value && pPc(a);
              l && o.watch === void 0 ? o.watch = this._watch(r, {
                afterTurnChange: s
              }) : !l && o.watch !== void 0 && (o.watch.dispose(), o.watch = void 0);
            },
            i = () => {
              const r = new Set();
              for (const s of this._cloudAgentRepositoryService.agents.value) {
                if (s.source !== "cloud") continue;
                r.add(s.id);
                let o = e.get(s.id);
                o === void 0 && (o = {
                  subscriptions: new Pt(),
                  header: void 0,
                  watch: void 0
                }, e.set(s.id, o));
                let a = !1;
                if (o.header !== s) {
                  a = o.header !== void 0 && qjs(o.header) !== qjs(s), o.header = s, o.subscriptions.clear();
                  const l = () => n(s.id, {
                    turnChanged: !0
                  });
                  o.subscriptions.add(s.status.onChange(l)), o.subscriptions.add(s.isArchived.onChange(() => n(s.id, {
                    turnChanged: !1
                  }))), s.hasPendingInteraction !== void 0 && o.subscriptions.add(s.hasPendingInteraction.onChange(l));
                }
                n(s.id, {
                  turnChanged: a
                });
              }
              for (const [s, o] of e) r.has(s) || (o.subscriptions.dispose(), o.watch?.dispose(), e.delete(s));
            };
          return i(), t.add(this._cloudAgentRepositoryService.agents.onChange(i)), t.add(On(() => {
            for (const r of e.values()) r.subscriptions.dispose(), r.watch?.dispose();
            e.clear();
          })), t;
        }
        getState(t) {
          return this._pollerByBcId.get(t)?.current ?? mPc;
        }
        getPressure(t) {
          return this._pollerByBcId.get(t)?.pressure;
        }
        getMachinePressure(t) {
          return this._pollers.get(t)?.pressure;
        }
        currentMachinePressures() {
          const t = [];
          for (const [e, n] of this._pollers) n.pressure === void 0 || sU_(e) || t.push({
            machine: e,
            bcIds: n.bcIds,
            pressure: n.pressure,
            usage: n.current.usage
          });
          return t;
        }
        getKnownScope(t) {
          const e = this._pollerByBcId.get(t)?.key;
          return e === void 0 ? void 0 : this._knownScopeByMachine.get(e);
        }
        _join(t) {
          let e = this._pollerByBcId.get(t);
          return e !== void 0 || (e = this._createPoller(uMT(t)), this._pollers.set(e.key, e), this._pollerByBcId.set(t, e), this._forgetMachineIdentity(t), this._trackAgent(t)), e;
        }
        _createPoller(t) {
          return new dU_(t, (e, n, i) => this._fetch(e, n, i), oMT, e => {
            const n = this._cloudAgentRepositoryService.getAgentHeader(e);
            return n !== void 0 && n.subagentParentId === void 0;
          }, {
            onSample: (e, n) => {
              this._recordScope(e, n), this._setPressure(e, n.current.pressure, n);
            },
            onPause: e => this._forgetPressure(e)
          });
        }
        _releaseIfUnwanted(t) {
          const e = this._pollerByBcId.get(t);
          if (e === void 0 || e.isMemberWanted(t)) return;
          const n = e.pressure !== void 0;
          e.removeMember(t), this._pollerByBcId.delete(t), this._agentTracking.deleteAndDispose(t), e.hasMembers || this._pollers.deleteAndDispose(e.key), n && this._onDidChangePressure.fire({
            machine: e.key,
            bcIds: [t],
            pressure: void 0
          });
        }
        _forgetPressure(t) {
          if (t.pressure === void 0) return;
          t.pressure = void 0;
          const e = t.bcIds;
          e.length > 0 && this._onDidChangePressure.fire({
            machine: t.key,
            bcIds: e,
            pressure: void 0
          });
        }
        _trackAgent(t) {
          const e = new Pt(),
            n = e.add(new ei()),
            i = e.add(new ei()),
            r = e.add(new ei());
          let s,
            o,
            a,
            l = !0,
            c = qjs(this._cloudAgentRepositoryService.getAgentHeader(t));
          const u = () => {
              this._forgetMachineIdentity(t);
              const h = this._cloudAgentRepositoryService.getAgentHeader(t),
                p = qjs(h),
                f = p !== c;
              c = p, this._pollerByBcId.get(t)?.setLive(t, {
                live: pPc(h),
                turnChanged: f
              });
            },
            d = () => {
              const h = this._cloudAgentRepositoryService.getAgentHeader(t);
              let p = !1;
              h?.status !== s && (s = h?.status, n.value = s?.onChange(u), p = !0), h?.hasPendingInteraction !== o && (o = h?.hasPendingInteraction, i.value = o?.onChange(u), p = !0), h?.lastUpdatedAt !== a && (a = h?.lastUpdatedAt, r.value = a?.onChange(() => this._pollerByBcId.get(t)?.resumeIfParked())), !l && p && u(), l = !1;
            };
          d(), e.add(this._cloudAgentRepositoryService.agents.onChange(d)), this._agentTracking.set(t, e);
        }
        _isLive(t) {
          return pPc(this._cloudAgentRepositoryService.getAgentHeader(t));
        }
        _recordScope(t, e) {
          const n = e.limits.scope;
          this._knownScopeByMachine.get(t.key) !== n && (this._knownScopeByMachine.set(t.key, n), this._onDidChangeKnownScope.fire({
            machine: t.key,
            bcIds: t.bcIds,
            scope: n
          }));
        }
        _setPressure(t, e, n) {
          t.pressure !== e && (t.pressure = e, this._onDidChangePressure.fire({
            machine: t.key,
            bcIds: t.bcIds,
            pressure: e,
            usage: n
          }));
        }
        async _fetch(t, {
          cursor: e,
          omitHistory: n
        }, i) {
          const r = t.primaryBcId;
          if (r === void 0) throw new Mc();
          const s = await this._resolveMachineIdentity(r, i);
          if (i.aborted) throw new Mc();
          if (this._adoptMachine(t, s.key) !== t) throw new Mc();
          const o = await this._aiService.backgroundComposerClient();
          try {
            const a = await o.getMachineResourceUsage({
              bcId: r,
              cursor: e,
              omitHistory: n
            }, {
              timeoutMs: vPc,
              signal: i
            });
            return {
              machine: s.kind,
              response: a
            };
          } catch (a) {
            const l = Ts.from(a).code;
            throw (l === tr.NotFound || l === tr.Unauthenticated) && this._forgetMachineIdentity(r), a;
          }
        }
        _adoptMachine(t, e) {
          if (t.key === e) return t;
          const n = this._pollers.get(e),
            i = t.key,
            r = t.bcIds;
          for (const o of r) o !== t.primaryBcId && this._forgetMachineIdentity(o);
          const s = o => {
            sU_(i) || this._onDidChangePressure.fire({
              machine: i,
              bcIds: r,
              pressure: void 0,
              replacedBy: o
            });
          };
          if (n === void 0) return t.pressure = void 0, this._pollers.deleteAndLeak(i), t.key = e, this._pollers.set(e, t), s(e), t;
          n.adoptMembers(t);
          for (const o of r) this._pollerByBcId.set(o, n);
          return this._pollers.deleteAndDispose(i), s(n.key), n.pressure !== void 0 && this._onDidChangePressure.fire({
            machine: n.key,
            bcIds: n.bcIds,
            pressure: n.pressure
          }), n;
        }
        async _resolveMachineIdentity(t, e) {
          const n = this._machineIdentities.get(t);
          if (n && Date.now() - n.fetchedAtMs < oU_) return n;
          const i = this._machineIdentityEpochs.get(t) ?? 0,
            o = (await (await this._aiService.backgroundComposerClient()).getMachine({
              bcId: t
            }, {
              timeoutMs: vPc,
              signal: e
            })).machine?.reference;
          let a;
          switch (o?.case) {
            case "pod":
              a = {
                key: `pod:${o.value.podId}`,
                kind: "pod"
              };
              break;
            case "worker":
              a = {
                key: `worker:${o.value.workerId}`,
                kind: "worker"
              };
              break;
            default:
              throw new Ts("Cloud agent has no machine reference", tr.NotFound);
          }
          return (this._machineIdentityEpochs.get(t) ?? 0) === i && this._machineIdentities.set(t, {
            ...a,
            fetchedAtMs: Date.now()
          }), a;
        }
        _forgetMachineIdentity(t) {
          this._machineIdentities.delete(t), this._machineIdentityEpochs.set(t, (this._machineIdentityEpochs.get(t) ?? 0) + 1);
        }
      }, zjs = Ae([F(0, Ql), F(1, BC)], zjs), Cn(u7n, zjs, 1, 1);
    }
  });
import { c as yPc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as SPc } from "./react-runtime/react/esm-index-production.js";
function dMT(t) {
  const e = yPc(6),
    n = Qe(u7n);
  let i;
  e[0] !== t || e[1] !== n ? (i = a => {
    const l = n.observe(t, a);
    return () => l.dispose();
  }, e[0] = t, e[1] = n, e[2] = i) : i = e[2];
  const r = i;
  let s;
  e[3] !== t || e[4] !== n ? (s = () => n.getState(t), e[3] = t, e[4] = n, e[5] = s) : s = e[5];
  const o = s;
  return SPc(r, o, o);
}
function hU_(t) {
  const e = yPc(5),
    n = Qe(u7n);
  let i;
  e[0] !== n ? (i = a => {
    const l = n.onDidChangePressure(a);
    return () => l.dispose();
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== t || e[3] !== n ? (s = () => t === void 0 ? void 0 : n.getPressure(t), e[2] = t, e[3] = n, e[4] = s) : s = e[4];
  const o = s;
  return SPc(r, o, o);
}
function hMT(t) {
  const e = yPc(5),
    n = Qe(u7n);
  let i;
  e[0] !== n ? (i = a => {
    const l = n.onDidChangeKnownScope(a);
    return () => l.dispose();
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== t || e[3] !== n ? (s = () => t === void 0 ? void 0 : n.getKnownScope(t), e[2] = t, e[3] = n, e[4] = s) : s = e[4];
  const o = s;
  return SPc(r, o, o);
}
var pU_ = L({
  "use-machine-resources.react.js"() {
    "use strict";

    E(), Yn(), bPc();
  }
});
import { c as pMT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsxs as kPc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mMT(t) {
  const e = pMT(7),
    {
      additions: n,
      deletions: i
    } = t;
  let r;
  e[0] !== n ? (r = n > 0 ? kPc("span", {
    className: "glass-t1zr94",
    children: ["+", n]
  }) : null, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = i > 0 ? kPc("span", {
    className: "glass-r243le",
    children: ["-", i]
  }) : null, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = kPc("span", {
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-pkkfsy glass-ss6m8b glass-1ja60sm",
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
var fMT = L({
  "changes-count-badge.react.js"() {
    "use strict";

    E();
  }
});
import { c as gMT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as vMT, useState as _MT } from "./react-runtime/react/esm-index-production.js";
function ZHi(t) {
  const e = gMT(4),
    [n, i] = _MT(t),
    r = n !== t;
  let s, o;
  return e[0] !== n || e[1] !== t ? (s = () => {
    n !== t && i(t);
  }, o = [n, t], e[0] = n, e[1] = t, e[2] = s, e[3] = o) : (s = e[2], o = e[3]), vMT(s, o), r;
}
var Vjs = L({
  "use-animation-suppression-on-change.react.js"() {
    "use strict";

    E();
  }
});
import { Component as bMT } from "./react-runtime/react/esm-index-production.js";