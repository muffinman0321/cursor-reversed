var FOe = {
    NonEditorEditable: 1,
    EditorFindWidgetFocused: 2,
    TranscriptFocused: 4,
    PromptInputEmpty: 8,
    AuxiliaryWindow: 16
  },
  qca = Zu("glassKeybindingRouterService"),
  HVn = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._environmentService = e, this._glassActiveAgentService = t, this._agentRepositoryService = n, this._keybindingService = i, this._commandService = r, this._contextKeyService = s, this._consumers = new Map(), this._onDidExecuteKeybinding = this._register(new be()), this.onDidExecuteKeybinding = this._onDidExecuteKeybinding.event, this._onDidChangeContextKeys = this._register(new be()), this.onDidChangeContextKeys = this._onDidChangeContextKeys.event, this._onDidReceiveUnclaimedEscape = this._register(new be()), this.onDidReceiveUnclaimedEscape = this._onDidReceiveUnclaimedEscape.event, this._unclaimedEscapeHandlers = [], this._dispatchContextOverrides = new Map(), this._effectiveDispatchOverrides = new Map(), this._emptyWorkspaceDispatchContextServices = new WeakMap(), this._activeAgentEnvironmentSubscription = this._register(new on()), this._unclaimedEscapeListener = this._register(new on()), this._focusedPromptInputs = [], this._promptInputsWithCursorInList = new Set(), this._emptyWorkspaceContextKeyService = this._contextKeyService.createOverlay([[nI.key, !0], [loS.key, !1], [coS.key, !0]]), this._environmentService.isGlass && (this._register(this._keybindingService.onDidDispatchKeybinding(({
        commandId: o
      }) => {
        this.reportEventDispatch(o, "empty");
      })), this._register(this._glassActiveAgentService.onDidChangeActiveAgentId(() => {
        const o = this._glassActiveAgentService.getActiveAgentId();
        o === void 0 ? JoS(this._agentRepositoryService) : o !== sne && Drm({
          agentRepositoryService: this._agentRepositoryService,
          glassActiveAgentService: this._glassActiveAgentService
        }), this._syncActiveAgentContextOverrides();
      })), this._register(this._agentRepositoryService.onDidLoadAgent(o => {
        this._glassActiveAgentService.getActiveAgentId() === o && Drm({
          agentRepositoryService: this._agentRepositoryService,
          glassActiveAgentService: this._glassActiveAgentService
        }, o);
      })), this._register(this._agentRepositoryService.agents.onChange(() => {
        this._syncActiveAgentContextOverrides();
      })), this._register(It.runAndSubscribe(TU, ({
        window: o,
        disposables: a
      }) => {
        a.add(this._registerWindowKeydownListener(o)), a.add(this._registerWindowKeyupListener(o)), a.add(this._registerXtermFocusSyncListeners(o)), a.add(this._registerHistoryOwnerFocusListener(o));
      }, {
        window: rn,
        disposables: this._store
      })), this._syncGlobalXtermFocusInAnyDispatchOverride(), this._syncActiveAgentContextOverrides());
    }
    registerConsumer(e, t) {
      return this._consumers.set(e, t), en(() => {
        this._consumers.get(e) === t && this._consumers.delete(e);
      });
    }
    reportEventDispatch(e, t) {
      this._onDidExecuteKeybinding.fire({
        eventName: e,
        workspaceKind: t
      });
    }
    setContext(e, t) {
      const n = this._dispatchContextOverrides.get(e);
      Object.is(n, t) || (this._dispatchContextOverrides.set(e, t), this._effectiveDispatchOverrides.clear(), this.reportContextKeyChange());
    }
    deleteContext(e) {
      this._dispatchContextOverrides.has(e) && (this._dispatchContextOverrides.delete(e), this._effectiveDispatchOverrides.clear(), this.reportContextKeyChange());
    }
    getContextOverride(e) {
      return this._dispatchContextOverrides.get(e);
    }
    reportContextKeyChange() {
      this._onDidChangeContextKeys.fire();
    }
    _syncActiveAgentContextOverrides() {
      const e = this._glassActiveAgentService.getActiveAgentId(),
        n = (e ? this._agentRepositoryService.getAgentHeader(e) : void 0)?.environment;
      n !== this._activeAgentEnvironmentSource && (this._activeAgentEnvironmentSource = n, this._activeAgentEnvironmentSubscription.value = n?.onChange(() => {
        this._syncActiveAgentContextOverrides();
      }));
      const i = n?.value;
      this.setContext(aoS.key, F8(i)), this.setContext(ooS.key, i !== void 0 && ujy(i));
    }
    registerPromptInputFocusSource(e) {
      const t = Symbol("glassPromptInputFocusSource"),
        n = {
          isEmpty: e?.isEmpty
        };
      let i = !1,
        r = !1,
        s = !1;
      const o = () => {
          if (!i) {
            this._forgetFocusedPromptInput(n);
            return;
          }
          this._focusedPromptInputs.includes(n) || this._focusedPromptInputs.push(n), e?.getRootElement && Ass(e.getRootElement());
        },
        a = () => {
          i && r ? this._promptInputsWithCursorInList.add(t) : this._promptInputsWithCursorInList.delete(t), this._promptInputsWithCursorInList.size > 0 ? this.setContext(brm.key, !0) : this.deleteContext(brm.key);
        };
      return {
        setFocused: c => {
          s || i === c || (i = c, o(), Prm({
            isFocused: this._hasFocusedPromptInput(),
            setContext: (l, u) => this.setContext(l, u),
            deleteContext: l => this.deleteContext(l)
          }), a());
        },
        setCursorInList: c => {
          s || r === c || (r = c, a());
        },
        dispose: () => {
          s || (s = !0, r = !1, a(), i && (i = !1, this._forgetFocusedPromptInput(n), Prm({
            isFocused: this._hasFocusedPromptInput(),
            setContext: (c, l) => this.setContext(c, l),
            deleteContext: c => this.deleteContext(c)
          })));
        }
      };
    }
    runLastFocusedPromptHistory(e) {
      const t = EWc(ua().document);
      return t ? IWc(t, e) : !1;
    }
    contextMatchesRules(e, t) {
      switch (e) {
        case UVn.EMPTY_WORKSPACE:
          return this._getEmptyWorkspaceDispatchContextService().contextMatchesRules(t);
        case UVn.AGENT_WORKSPACE:
          {
            const n = this._resolveActiveAgentWorkspaceId();
            return n ? this._consumers.get(n)?.contextMatchesRules(t, this._getRootDispatchContextOverrides()) ?? !1 : !1;
          }
        default:
          {
            const n = e;
            throw new Error(`Unknown GlassCommandScope: ${n}`);
          }
      }
    }
    lookupKeybindingLabel(e) {
      const t = Vca.getCommand(e);
      if (t) {
        const n = this._keybindingService.lookupKeybinding(e),
          i = this._keybindingService.lookupDefaultKeybindingItems(e);
        let r;
        for (let s = i.length - 1; s >= 0; s--) if (i[s].resolvedKeybinding === n) {
          r = i[s];
          break;
        }
        return r && !r.isDefault ? r.resolvedKeybinding?.getLabel() ?? void 0 : t.keybindingCommandId !== void 0 ? this.lookupKeybindingLabel(t.keybindingCommandId) : this._labelsForCommandRules(t).find(s => i.some(o => o.resolvedKeybinding?.getLabel() === s));
      }
      return soS(this._keybindingService, e)[0]?.getLabel() ?? void 0;
    }
    getAvailableKeybindingLabels(e) {
      const t = Vca.getCommand(e);
      return t ? this._labelsForCommandRules(t) : [];
    }
    _labelsForCommandRules(e) {
      const t = e.glassKeybindingRules;
      if (!t?.length) return [];
      const n = [];
      for (const i of t) i.availableWhen !== void 0 && !this.contextMatchesRules(e.scope, i.availableWhen) || n.push(...this._labelsForPlatformBoundKeybinding(i));
      return n;
    }
    _labelsForPlatformBoundKeybinding(e) {
      const t = $$c(e);
      if (!t) return [];
      const n = [];
      if (t.primary && n.push(t.primary), Array.isArray(t.secondary)) for (const r of t.secondary) n.push(r);
      const i = [];
      for (const r of n) {
        const s = XFt(r, dp);
        if (s !== null) for (const o of this._keybindingService.resolveKeybinding(s)) {
          if (frm(o)) continue;
          const a = o.getLabel();
          if (a) {
            i.push(a);
            break;
          }
        }
      }
      return i;
    }
    getCommandTitle(e) {
      const t = Vca.getCommand(e);
      if (t) switch (t.scope) {
        case UVn.EMPTY_WORKSPACE:
          return this._resolveCommandTitleInContext(t, this._getEmptyWorkspaceDispatchContextService());
        case UVn.AGENT_WORKSPACE:
          {
            const n = this._resolveActiveAgentWorkspaceId();
            return n ? this._consumers.get(n)?.getCommandTitle(t, this._getRootDispatchContextOverrides()) ?? t.title : t.title;
          }
        default:
          {
            const n = t.scope;
            throw new Error(`Unknown GlassCommandScope: ${n}`);
          }
      }
    }
    dispose() {
      this._consumers.clear(), super.dispose();
    }
    _registerWindowKeydownListener(e) {
      return Yt(e, On.KEY_DOWN, t => this._onKeyDown(t, e), {
        capture: !0
      });
    }
    _registerWindowKeyupListener(e) {
      return Yt(e, On.KEY_UP, () => this._keybindingService.resetKeybindingHoldMode());
    }
    _registerXtermFocusSyncListeners(e) {
      const t = new We();
      return t.add(Yt(e, On.FOCUS_IN, () => {
        this._syncGlobalXtermFocusInAnyDispatchOverride();
      }, !0)), t.add(Yt(e, On.FOCUS_OUT, () => {
        queueMicrotask(() => this._syncGlobalXtermFocusInAnyDispatchOverride());
      }, !0)), t.add(Yt(e, On.BLUR, () => {
        this._syncGlobalXtermFocusInAnyDispatchOverride();
      })), t;
    }
    _registerHistoryOwnerFocusListener(e) {
      return Yt(e, On.FOCUS_IN, t => Ass(t.target), !0);
    }
    _onKeyDown(e, t) {
      if (this._keybindingService.inKeybindingHoldMode) {
        e.preventDefault();
        return;
      }
      const n = bwr(e.target);
      if (daS(e.target, e)) return;
      const i = n !== void 0 && n.closest(".monaco-editor") === null;
      if (haS(t.document, e.key)) return;
      const r = paS(e, "find-widget"),
        s = cu(e.target) && e.target.closest('[data-component="agent-conversation-composer"]') !== null,
        o = new Cu(e),
        a = this._getContextTarget(e, t);
      let c = "unhandled";
      if (this._handlePromptInterruptShortcut(e, n, t)) {
        o.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), this.reportEventDispatch("glass.promptInput.interrupt", "agent");
        return;
      }
      const l = eee(t),
        u = this._computeEffectiveDispatchOverrides({
          isNonEditorEditable: i,
          isEditorFindWidgetFocused: r,
          isTranscriptFocused: s,
          isPromptInputEmpty: this._isFocusedPromptInputEmpty(),
          fromAuxiliaryWindow: l
        }),
        h = l ? void 0 : this._resolveActiveAgentWorkspaceId();
      if (h && !this._isModalOpen() && this._consumers.has(h) && (c = this._dispatchInActiveWorkspace(h, o, a, u)), c === "unhandled" && (c = this._dispatchInEmptyWorkspace(o, a, u)), c === "unhandled") {
        if (n) {
          if (this._handleNativeInputShortcut(e, n, t)) return;
          if (i && laS(e, n)) {
            e.preventDefault();
            return;
          }
        } else if (this._handleAuxiliaryWindowCopy(e, t)) return;
      }
      switch (c) {
        case "glass":
          o.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation();
          break;
        case "terminal":
          {
            this._reportFallbackDispatch(o, "terminal");
            break;
          }
        case "unhandled":
          {
            this._reportFallbackDispatch(o, "passed"), this._reportEscapeIfUnclaimed(e, t);
            break;
          }
        default:
          {
            const p = c;
            throw new Error(`Unknown GlassKeybindingDispatchResult: ${p}`);
          }
      }
    }
    _reportEscapeIfUnclaimed(e, t) {
      if (!faS(e) || eee(t)) return;
      const n = bwr(e.target);
      n !== void 0 && n.closest('[data-editor-releases-escape="true"]') === null || this._isModalOpen() || _aS(t.document) || (this._unclaimedEscapeListener.value = Yt(t, On.KEY_DOWN, r => {
        this._unclaimedEscapeListener.clear(), r === e && !r.defaultPrevented && (Lrm(e.target, n) ? t.getSelection()?.removeAllRanges() : this._unclaimedEscapeHandlers.findLast(o => o.handle()) === void 0 && this._onDidReceiveUnclaimedEscape.fire());
      }));
    }
    pushUnclaimedEscapeHandler(e) {
      const t = {
        handle: e
      };
      return this._unclaimedEscapeHandlers.push(t), en(() => {
        const n = this._unclaimedEscapeHandlers.indexOf(t);
        n !== -1 && this._unclaimedEscapeHandlers.splice(n, 1);
      });
    }
    _isModalOpen() {
      return this._dispatchContextOverrides.get(_rm.key) === !1;
    }
    _handleNativeInputShortcut(e, t, n) {
      if (!(Di ? e.metaKey : e.ctrlKey) || e.altKey) return !1;
      const r = e.key.toLowerCase();
      if (r === "a" && !e.shiftKey) {
        e.preventDefault();
        const o = t.tagName;
        return o === "INPUT" || o === "TEXTAREA" ? t.select() : t.ownerDocument.defaultView?.getSelection()?.selectAllChildren(t), !0;
      }
      const s = uaS(e, r, {
        auxiliaryWindow: eee(n)
      });
      return s !== void 0 && t.ownerDocument.execCommand(s) ? (e.preventDefault(), !0) : !1;
    }
    _handleAuxiliaryWindowCopy(e, t) {
      if (!Di || !eee(t) || !e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.key.toLowerCase() !== "c") return !1;
      const n = t.getSelection();
      return !n || n.isCollapsed ? !1 : t.document.execCommand("copy") ? (e.preventDefault(), !0) : !1;
    }
    _handlePromptInterruptShortcut(e, t, n) {
      return !baS(e) || yaS(t) || Lrm(e.target, t) || Xvp(n) === void 0 ? !1 : (this._commandService.executeCommand(mrm).catch(Vr), !0);
    }
    _computeEffectiveDispatchOverrides({
      isNonEditorEditable: e,
      isEditorFindWidgetFocused: t,
      isTranscriptFocused: n,
      isPromptInputEmpty: i,
      fromAuxiliaryWindow: r
    }) {
      return this._effectiveDispatchOverridesFor((e ? FOe.NonEditorEditable : 0) | (t ? FOe.EditorFindWidgetFocused : 0) | (n ? FOe.TranscriptFocused : 0) | (i ? FOe.PromptInputEmpty : 0) | (r ? FOe.AuxiliaryWindow : 0));
    }
    _effectiveDispatchOverridesFor(e) {
      const t = this._effectiveDispatchOverrides.get(e);
      if (t !== void 0) return t;
      const n = new Map(this._dispatchContextOverrides);
      e & FOe.NonEditorEditable && (n.set(mn.editorTextFocus.key, !1), n.set(mn.focus.key, !1), n.set(mn.textInputFocus.key, !1), n.set(VU.key, !0)), e & FOe.EditorFindWidgetFocused && n.set(hoS.key, !0), e & FOe.TranscriptFocused && n.set(poS.key, !0), e & FOe.PromptInputEmpty && n.set(doS.key, !0);
      const i = (e & FOe.AuxiliaryWindow) !== 0;
      return n.set(_T.key, i), i && n.set(_rm.key, !0), this._effectiveDispatchOverrides.set(e, n), n;
    }
    _dispatchInActiveWorkspace(e, t, n, i) {
      return this._consumers.get(e)?.dispatchEvent({
        event: t,
        target: n,
        rootDispatchContextOverrides: i
      }) ?? "unhandled";
    }
    _dispatchInEmptyWorkspace(e, t, n) {
      if (!this._keybindingService.mightDispatch(e)) return "unhandled";
      const i = this._getEmptyWorkspaceDispatchContextService(n).getContext(t);
      return this._keybindingService.dispatchEventWithContext(e, i) ? "glass" : "unhandled";
    }
    _getEmptyWorkspaceDispatchContextService(e = this._getRootDispatchContextOverrides()) {
      if (e.size === 0) return this._emptyWorkspaceContextKeyService;
      let t = this._emptyWorkspaceDispatchContextServices.get(e);
      return t === void 0 && (t = this._emptyWorkspaceContextKeyService.createOverlay(e), this._emptyWorkspaceDispatchContextServices.set(e, t)), t;
    }
    _getRootDispatchContextOverrides() {
      return this._effectiveDispatchOverridesFor(0);
    }
    _forgetFocusedPromptInput(e) {
      const t = this._focusedPromptInputs.indexOf(e);
      t !== -1 && this._focusedPromptInputs.splice(t, 1);
    }
    _hasFocusedPromptInput() {
      return this._focusedPromptInputs.length > 0;
    }
    _isFocusedPromptInputEmpty() {
      for (let e = 0; e < this._focusedPromptInputs.length; e++) if (this._focusedPromptInputs[e].isEmpty?.()) return !0;
      return !1;
    }
    _resolveCommandTitleInContext(e, t) {
      for (const n of e.dynamicTitle) if (!n.when || t.contextMatchesRules(n.when)) return n.title;
      return e.title;
    }
    _getContextTarget(e, t) {
      return cu(e.target) ? e.target : t.document.body ?? t.document.documentElement;
    }
    _reportFallbackDispatch(e, t) {
      this._onDidExecuteKeybinding.hasListeners() && this.reportEventDispatch(this._resolveDiagnosticEventName(e), t);
    }
    _resolveDiagnosticEventName(e) {
      return this._keybindingService.resolveKeyboardEvent(e).getUserSettingsLabel() ?? e.code;
    }
    _resolveActiveAgentWorkspaceId() {
      const e = this._glassActiveAgentService.getActiveAgentId();
      if (e) {
        const t = this._agentRepositoryService.getMaterializedWorkspaceId(e) ?? this._agentRepositoryService.getAgentHeader(e)?.environment.value.id;
        if (t) return t;
      }
      return this._resolveDraftWorkspaceId();
    }
    _resolveDraftWorkspaceId() {
      try {
        const e = this._agentRepositoryService.getEmptyStateDraft();
        return e && (SaS(e) ?? e.workspaceIdentifier?.id);
      } catch (e) {
        if (e instanceof LAt) return;
        Vr(e);
        return;
      }
    }
    _syncGlobalXtermFocusInAnyDispatchOverride() {
      let e = !1;
      const t = Array.from(TV()),
        n = t.filter(({
          window: a
        }) => a.document.hasFocus()),
        i = n.length > 0 ? n : t;
      for (const {
        window: a
      } of i) {
        const c = a.document.activeElement;
        if (cu(c) && c.closest(HVn._xtermFocusWithinSelector) !== null) {
          e = !0;
          break;
        }
      }
      const r = Or.focusInAny.key,
        s = Or.focus.key,
        o = VXi.key;
      e ? (this.setContext(r, !0), this.setContext(s, !0), this.setContext(o, !1)) : (this.deleteContext(r), this.deleteContext(s), this.deleteContext(o));
    }
  };
HVn._xtermFocusWithinSelector = ".terminal-wrapper .xterm", HVn = re([C(0, Hoa), C(1, B8), C(2, $f), C(3, Eca), C(4, mwr), C(5, vrm)], HVn), un(qca, HVn, 0, 1);
var zca = class {
  constructor(e) {
    this.keybindingRouterService = e;
  }
  registerPromptInputFocusSource(e) {
    return this.keybindingRouterService.registerPromptInputFocusSource(e);
  }
};
zca = re([C(0, qca)], zca), un(grm, zca, 1, 1);
function Nrm(e) {
  const t = noS(6),
    n = qi(Eca),
    i = qi(qca);
  let r;
  t[0] !== i.onDidChangeContextKeys || t[1] !== n.onDidUpdateKeybindings ? (r = It.any(n.onDidUpdateKeybindings, i.onDidChangeContextKeys), t[0] = i.onDidChangeContextKeys, t[1] = n.onDidUpdateKeybindings, t[2] = r) : r = t[2];
  const s = r;
  let o;
  return t[3] !== e || t[4] !== i ? (o = () => i.lookupKeybindingLabel(e), t[3] = e, t[4] = i, t[5] = o) : o = t[5], zx(s, o);
}
I();
var Orm = {
  "add-to-stack": "Add to stack",
  "save-note": "Save note",
  "send-note": "Send note"
};
function ywr(e) {
  return Object.hasOwn(Orm, e);
}
I();
import { c as kaS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Frm, jsxs as waS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yat = {
    stroke: {
      kDwRjp: "glass-bh8q5q",
      kjVXCG: "glass-73je2i",
      kfJifR: "glass-vlca1e",
      kU5bRw: "glass-1owpc8m",
      kJdQPc: "glass-1f6yumg",
      k1ekBW: "glass-jmndxi",
      kIyJzY: "glass-1bqoo3p glass-12w9bfk",
      kAMwcw: "glass-ptf4uz",
      $$css: !0
    },
    arrowUpFirst: {
      kcBbQ8: "glass-4at2wg",
      $$css: !0
    },
    arrowUpSecond: {
      kcBbQ8: "glass-bfdia7",
      $$css: !0
    },
    plusFirst: {
      kcBbQ8: "glass-1b0kj84",
      $$css: !0
    },
    plusSecond: {
      kcBbQ8: "glass-bfdia7",
      $$css: !0
    },
    checkFirst: {
      kcBbQ8: "glass-j4yinu",
      $$css: !0
    },
    checkSecond: {
      kcBbQ8: "glass-bdpot6",
      $$css: !0
    }
  },
  CaS = {
    "send-note": [yat.arrowUpFirst, yat.arrowUpSecond],
    "add-to-stack": [yat.plusFirst, yat.plusSecond],
    "save-note": [yat.checkFirst, yat.checkSecond]
  };
function TaS(e) {
  const t = kaS(12),
    {
      action: n
    } = e,
    [i, r] = CaS[n];
  let s;
  t[0] !== i ? (s = tce(yat.stroke, i), t[0] = i, t[1] = s) : s = t[1];
  let o;
  t[2] !== s ? (o = Frm("path", {
    ...s
  }), t[2] = s, t[3] = o) : o = t[3];
  let a;
  t[4] !== r ? (a = tce(yat.stroke, r), t[4] = r, t[5] = a) : a = t[5];
  let c;
  t[6] !== a ? (c = Frm("path", {
    ...a
  }), t[6] = a, t[7] = c) : c = t[7];
  let l;
  return t[8] !== n || t[9] !== o || t[10] !== c ? (l = waS("svg", {
    "aria-hidden": !0,
    "data-action": n,
    viewBox: "0 0 16 16",
    className: "glass-1jw3ynk glass-vle69y glass-2lah0s glass-1rea2x4",
    children: [o, c]
  }), t[8] = n, t[9] = o, t[10] = c, t[11] = l) : l = t[11], l;
}
import { jsx as Tk, Fragment as Brm, jsxs as rtn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var EaS = 250,
  Kca = {
    circleRadius: {
      kaIpWk: "glass-1jo21u1",
      $$css: !0
    }
  },
  IaS = {
    queue: "Queue",
    steer: "Steer",
    send: "Send"
  };
function xaS(e) {
  switch (e) {
    case "plan":
      return "yellow";
    case "debug":
      return "red";
    case "chat":
      return "green";
    default:
      return;
  }
}
function Urm(e) {
  const t = itn(4),
    {
      primarySubmitAction: n,
      isEditing: i
    } = e;
  if (!i && ywr(n)) {
    let o;
    return t[0] !== n ? (o = Tk(TaS, {
      action: n
    }), t[0] = n, t[1] = o) : o = t[1], o;
  }
  const r = i ? "check" : "arrow-up";
  let s;
  return t[2] !== r ? (s = Tk(ki, {
    "aria-hidden": !0,
    name: r,
    size: "base",
    variant: "filled"
  }), t[2] = r, t[3] = s) : s = t[3], s;
}
function Yca(e) {
  const t = itn(55),
    {
      activeMode: n,
      canSubmitWhenEmpty: i,
      submitTooltipShortcut: r,
      forceDisabled: s,
      showProcessingSpinner: o,
      hasContent: a,
      primarySubmitAction: c,
      isEditing: l
    } = e,
    u = i === void 0 ? !1 : i,
    h = l === void 0 ? !1 : l,
    p = Z_e.useContext(),
    g = a ?? p.hasContent,
    f = p.isRunning,
    v = Nrm(mrm),
    b = p.onSubmit,
    y = p.onStop,
    w = p.getSubmitData,
    E = g || u,
    x = f && !E;
  let A;
  t[0] !== E || t[1] !== y || t[2] !== b || t[3] !== w || t[4] !== x || t[5] !== o ? (A = () => {
    if (!o) {
      if (x) y?.();else if (E && b) {
        const ee = w();
        ee.submitEntry = "click", b(ee);
      }
    }
  }, t[0] = E, t[1] = y, t[2] = b, t[3] = w, t[4] = x, t[5] = o, t[6] = A) : A = t[6];
  const M = A,
    D = !o && x,
    L = o || s || !f && !E,
    O = L ? "disabled" : D ? "stop" : E ? "active" : "disabled";
  let F, H, B, G, j, q, z;
  if (t[7] !== n || t[8] !== E || t[9] !== p.isExpanded || t[10] !== p.variant || t[11] !== O || t[12] !== L || t[13] !== h || t[14] !== D || t[15] !== c || t[16] !== o) {
    F = D ? void 0 : xaS(n), z = L && !o, H = tce(W$t({
      variant: p.variant,
      isExpanded: p.isExpanded,
      size: "md",
      state: O,
      color: F
    }));
    const ee = ywr(c);
    B = h ? "Save" : ee ? Orm[c] : E ? IaS[c] : "Send", G = L || void 0, j = D ? "Stop generation" : o ? "Processing voice input\u2026" : h ? "Save edit" : ee ? B : `${B} message`, q = ri("ui-prompt-input-submit-button", H.className), t[7] = n, t[8] = E, t[9] = p.isExpanded, t[10] = p.variant, t[11] = O, t[12] = L, t[13] = h, t[14] = D, t[15] = c, t[16] = o, t[17] = F, t[18] = H, t[19] = B, t[20] = G, t[21] = j, t[22] = q, t[23] = z;
  } else F = t[17], H = t[18], B = t[19], G = t[20], j = t[21], q = t[22], z = t[23];
  let Y;
  t[24] !== H.style ? (Y = {
    ...H.style
  }, t[24] = H.style, t[25] = Y) : Y = t[25];
  let Z;
  t[26] !== h || t[27] !== D || t[28] !== c || t[29] !== o ? (Z = D ? Tk(JUs, {
    kind: "stop"
  }) : o ? Tk(xx, {
    className: "glass-1wd3ewq",
    indeterminate: !0,
    size: "sm"
  }) : Tk(Urm, {
    isEditing: h,
    primarySubmitAction: c
  }), t[26] = h, t[27] = D, t[28] = c, t[29] = o, t[30] = Z) : Z = t[30];
  let X;
  t[31] !== F || t[32] !== O || t[33] !== M || t[34] !== G || t[35] !== j || t[36] !== q || t[37] !== Y || t[38] !== Z || t[39] !== z ? (X = Tk("button", {
    "aria-disabled": G,
    "aria-label": j,
    className: q,
    "data-color": F,
    "data-size": "md",
    "data-state": O,
    disabled: z,
    onClick: M,
    style: Y,
    type: "button",
    children: Z
  }), t[31] = F, t[32] = O, t[33] = M, t[34] = G, t[35] = j, t[36] = q, t[37] = Y, t[38] = Z, t[39] = z, t[40] = X) : X = t[40];
  const K = X;
  if (o) {
    let ee;
    t[41] === Symbol.for("react.memo_cache_sentinel") ? (ee = Tk(cy, {
      title: "Processing voice input\u2026"
    }), t[41] = ee) : ee = t[41];
    let ne;
    return t[42] !== K ? (ne = Tk(Zh, {
      content: ee,
      offset: 6,
      placement: "top",
      sameAxisOnly: !0,
      children: K
    }), t[42] = K, t[43] = ne) : ne = t[43], ne;
  }
  if (D) {
    let ee;
    t[44] !== v ? (ee = Tk(cy, {
      shortcut: v,
      title: "Stop"
    }), t[44] = v, t[45] = ee) : ee = t[45];
    let ne;
    return t[46] !== K || t[47] !== ee ? (ne = Tk(Zh, {
      content: ee,
      offset: 6,
      placement: "top",
      sameAxisOnly: !0,
      children: K
    }), t[46] = K, t[47] = ee, t[48] = ne) : ne = t[48], ne;
  }
  if (!r) return K;
  let Q;
  t[49] !== B || t[50] !== r ? (Q = Tk(cy, {
    shortcut: r,
    title: B
  }), t[49] = B, t[50] = r, t[51] = Q) : Q = t[51];
  let te;
  return t[52] !== K || t[53] !== Q ? (te = Tk(Zh, {
    content: Q,
    offset: 6,
    placement: "top",
    sameAxisOnly: !0,
    children: K
  }), t[52] = K, t[53] = Q, t[54] = te) : te = t[54], te;
}
function AaS(e) {
  return !e.isPrimary || e.buttons !== 0 && e.buttons !== 1 ? !1 : e.button === 0 ? !0 : e.button === -1 && e.buttons === 1;
}
function $rm(e) {
  (e.key === "Enter" || e.key === " ") && e.preventDefault();
}
function RaS(e) {
  const t = itn(24),
    {
      enabled: n,
      onClick: i,
      onHoldEnd: r,
      onHoldStart: s
    } = e,
    o = NVn(void 0),
    a = NVn(void 0),
    c = NVn(void 0),
    l = NVn(!1),
    u = NVn(void 0);
  let h;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    a.current !== void 0 && (clearTimeout(a.current), a.current = void 0);
  }, t[0] = h) : h = t[0];
  const p = h;
  let g;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (g = () => {
    c.current !== void 0 && (clearTimeout(c.current), c.current = void 0);
  }, t[1] = g) : g = t[1];
  const f = g;
  let v;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (v = () => {
    f(), l.current = !0, c.current = setTimeout(() => {
      l.current = !1, c.current = void 0;
    }, 0);
  }, t[2] = v) : v = t[2];
  const b = v;
  let y;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    const X = u.current;
    X !== void 0 && (X.targetWindow.removeEventListener("pointerup", X.pointerUp), X.targetWindow.removeEventListener("pointercancel", X.pointerCancel), X.targetWindow.removeEventListener("blur", X.blur), u.current = void 0);
  }, t[3] = y) : y = t[3];
  const w = y,
    E = MaS;
  let x;
  t[4] !== r ? (x = X => {
    const K = o.current;
    K === void 0 || X !== void 0 && X !== K.pointerId || (o.current = void 0, E(K), w(), p(), K.didStartHold && (b(), r()));
  }, t[4] = r, t[5] = x) : x = t[5];
  const A = x;
  let M;
  t[6] !== A ? (M = X => {
    w();
    const K = {
      blur: () => A(),
      pointerCancel: Q => A(Q.pointerId),
      pointerUp: Q => A(Q.pointerId),
      targetWindow: X
    };
    u.current = K, X.addEventListener("pointerup", K.pointerUp), X.addEventListener("pointercancel", K.pointerCancel), X.addEventListener("blur", K.blur);
  }, t[6] = A, t[7] = M) : M = t[7];
  const D = M;
  let L;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (L = () => {
    const X = o.current;
    p(), X !== void 0 && (o.current = void 0, E(X), w());
  }, t[8] = L) : L = t[8];
  const O = L;
  let F;
  t[9] !== D || t[10] !== n || t[11] !== s ? (F = X => {
    if (!n || !AaS(X)) return;
    O();
    const K = X.currentTarget.ownerDocument.defaultView ?? rn;
    o.current = {
      button: X.currentTarget,
      didStartHold: !1,
      pointerId: X.pointerId
    }, X.currentTarget.setPointerCapture(X.pointerId), D(K), a.current = setTimeout(() => {
      const Q = o.current;
      Q === void 0 || Q.pointerId !== X.pointerId || Q.didStartHold || (a.current = void 0, Q.didStartHold = !0, s());
    }, EaS);
  }, t[9] = D, t[10] = n, t[11] = s, t[12] = F) : F = t[12];
  const H = F;
  let B;
  t[13] !== A ? (B = X => {
    A(X.pointerId);
  }, t[13] = A, t[14] = B) : B = t[14];
  const G = B;
  let j;
  t[15] !== n || t[16] !== i ? (j = () => {
    if (l.current) {
      l.current = !1, f();
      return;
    }
    n && i();
  }, t[15] = n, t[16] = i, t[17] = j) : j = t[17];
  const q = j;
  let z, Y;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (z = () => () => {
    O(), f();
  }, Y = [O, f], t[18] = z, t[19] = Y) : (z = t[18], Y = t[19]), crS(z, Y);
  let Z;
  return t[20] !== G || t[21] !== q || t[22] !== H ? (Z = {
    onClick: q,
    onPointerCancel: G,
    onPointerDown: H,
    onPointerUp: G
  }, t[20] = G, t[21] = q, t[22] = H, t[23] = Z) : Z = t[23], Z;
}
function MaS(e) {
  e.button.hasPointerCapture(e.pointerId) && e.button.releasePointerCapture(e.pointerId);
}
function DaS(e) {
  const t = itn(7),
    {
      onCancelClick: n,
      onStopClick: i
    } = e,
    r = n ?? i;
  let s;
  t[0] !== r ? (s = Tk(rp, {
    "aria-label": "Cancel recording",
    icon: "x",
    onClick: r,
    rootStyle: Kca.circleRadius,
    rounded: !0,
    size: "md",
    iconSize: "base"
  }), t[0] = r, t[1] = s) : s = t[1];
  let o;
  t[2] !== i ? (o = Tk(rp, {
    "aria-label": "Send voice input",
    icon: "check",
    onClick: i,
    rootStyle: Kca.circleRadius,
    rounded: !0,
    size: "md",
    iconSize: "base"
  }), t[2] = i, t[3] = o) : o = t[3];
  let a;
  return t[4] !== s || t[5] !== o ? (a = rtn(Brm, {
    children: [s, o]
  }), t[4] = s, t[5] = o, t[6] = a) : a = t[6], a;
}
function Hrm(e) {
  const t = itn(46),
    {
      disabled: n,
      isActivating: i,
      isPrimary: r,
      pointerHandlers: s
    } = e,
    o = Z_e.useContext(),
    a = Nrm(JsS),
    c = n ? void 0 : s;
  let l;
  t[0] !== n || t[1] !== a ? (l = n ? Tk(cy, {
    title: "Voice input unavailable"
  }) : a ? Tk(cy, {
    children: rtn($s, {
      color: "primary",
      size: "md",
      weight: "regular",
      children: ["Click or hold ", Tk(rDi, {
        shortcut: a,
        size: "sm"
      }), " to dictate"]
    })
  }) : Tk(cy, {
    title: "Dictate"
  }), t[0] = n, t[1] = a, t[2] = l) : l = t[2];
  const u = l,
    h = n ? "disabled" : i ? "activating" : "idle";
  if (r || h === "activating") {
    const x = h === "activating",
      A = h === "activating" ? "Starting voice input\u2026" : h === "disabled" ? "Voice input unavailable" : "Start voice input",
      M = h === "disabled" || x ? "disabled" : "active";
    let D, L, O, F, H, B, G;
    t[3] !== A || t[4] !== o.isExpanded || t[5] !== o.variant || t[6] !== M || t[7] !== u || t[8] !== h ? (L = tce(W$t({
      variant: o.variant,
      isExpanded: o.isExpanded,
      size: "md",
      state: M,
      color: void 0
    })), D = Zh, B = u, G = "top", O = h !== "idle" || void 0, F = A, H = ri("ui-prompt-input-submit-button", L.className), t[3] = A, t[4] = o.isExpanded, t[5] = o.variant, t[6] = M, t[7] = u, t[8] = h, t[9] = D, t[10] = L, t[11] = O, t[12] = F, t[13] = H, t[14] = B, t[15] = G) : (D = t[9], L = t[10], O = t[11], F = t[12], H = t[13], B = t[14], G = t[15]);
    const j = n ? $rm : void 0;
    let q;
    t[16] !== L.style ? (q = {
      ...L.style
    }, t[16] = L.style, t[17] = q) : q = t[17];
    let z;
    t[18] !== x ? (z = x ? rtn("span", {
      className: "glass-rvj5dj glass-6s0dn4 glass-1o2pa38",
      children: [Tk(ki, {
        "aria-hidden": !0,
        className: "glass-1agbcgv glass-1gxh9p glass-crlgei glass-1d1dmfs glass-j126i5 glass-1jcdnqa glass-1esw782 glass-1x1c4bx glass-1u6ievf",
        name: "mic",
        size: "base",
        variant: "filled"
      }), Tk(xx, {
        className: "glass-1wd3ewq glass-1agbcgv glass-1gxh9p glass-crlgei glass-1d1dmfs glass-lshs6z glass-qw2su glass-1jcdnqa glass-1esw782 glass-1x1c4bx glass-1u6ievf",
        indeterminate: !0,
        size: "sm"
      })]
    }) : Tk(ki, {
      "aria-hidden": !0,
      name: "mic",
      size: "base",
      variant: "filled"
    }), t[18] = x, t[19] = z) : z = t[19];
    let Y;
    t[20] !== M || t[21] !== c || t[22] !== O || t[23] !== F || t[24] !== H || t[25] !== j || t[26] !== q || t[27] !== z ? (Y = Tk("button", {
      "aria-disabled": O,
      "aria-label": F,
      className: H,
      "data-size": "md",
      "data-state": M,
      ...c,
      onKeyDown: j,
      style: q,
      type: "button",
      children: z
    }), t[20] = M, t[21] = c, t[22] = O, t[23] = F, t[24] = H, t[25] = j, t[26] = q, t[27] = z, t[28] = Y) : Y = t[28];
    let Z;
    return t[29] !== D || t[30] !== Y || t[31] !== B || t[32] !== G ? (Z = Tk(D, {
      content: B,
      placement: G,
      children: Y
    }), t[29] = D, t[30] = Y, t[31] = B, t[32] = G, t[33] = Z) : Z = t[33], Z;
  }
  const g = n ? !0 : void 0,
    f = n ? "Voice input unavailable" : "Start voice input",
    v = n ? "" : void 0;
  let b;
  t[34] !== n || t[35] !== c ? (b = n ? {} : c, t[34] = n, t[35] = c, t[36] = b) : b = t[36];
  const y = n ? $rm : void 0;
  let w;
  t[37] !== g || t[38] !== f || t[39] !== v || t[40] !== b || t[41] !== y ? (w = Tk(rp, {
    "aria-disabled": g,
    "aria-label": f,
    "data-disabled": v,
    disabled: !1,
    icon: "mic",
    iconVariant: "filled",
    ...b,
    onKeyDown: y,
    rootStyle: Kca.circleRadius,
    rounded: !0,
    size: "md",
    iconSize: "base"
  }), t[37] = g, t[38] = f, t[39] = v, t[40] = b, t[41] = y, t[42] = w) : w = t[42];
  let E;
  return t[43] !== w || t[44] !== u ? (E = Tk(Zh, {
    content: u,
    placement: "top",
    children: w
  }), t[43] = w, t[44] = u, t[45] = E) : E = t[45], E;
}