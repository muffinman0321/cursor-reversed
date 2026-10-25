var hnv,
  IBe,
  fC,
  jLn,
  gIs,
  ax = L({
    "glass-keybinding-router-service.js"() {
      "use strict";

      E(), _I(), qn(), iT(), Ns(), bi(), qt(), Jke(), Ve(), Ri(), Cai(), hf(), A_(), Un(), kt(), NT(), ug(), F4(), nRt(), snv(), ex(), ARl(), ul(), i1(), gv(), oWl(), IR(), Av(), Bm(), QRl(), aWl(), oS(), mm(), Dp(), s0(), Jtw(), SDe(), tnw(), hnv = '[role="dialog"], [role="alertdialog"], [role="menu"], [aria-modal="true"], dialog[open]', IBe = {
        NonEditorEditable: 1,
        EditorFindWidgetFocused: 2,
        TranscriptFocused: 4,
        PromptInputEmpty: 8,
        AuxiliaryWindow: 16
      }, fC = gl("glassKeybindingRouterService"), jLn = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._environmentService = t, this._glassActiveAgentService = e, this._agentRepositoryService = n, this._keybindingService = i, this._commandService = r, this._contextKeyService = s, this._consumers = new Map(), this._onDidExecuteKeybinding = this._register(new Ze()), this.onDidExecuteKeybinding = this._onDidExecuteKeybinding.event, this._onDidChangeContextKeys = this._register(new Ze()), this.onDidChangeContextKeys = this._onDidChangeContextKeys.event, this._onDidReceiveUnclaimedEscape = this._register(new Ze()), this.onDidReceiveUnclaimedEscape = this._onDidReceiveUnclaimedEscape.event, this._unclaimedEscapeHandlers = [], this._dispatchContextOverrides = new Map(), this._effectiveDispatchOverrides = new Map(), this._emptyWorkspaceDispatchContextServices = new WeakMap(), this._activeAgentEnvironmentSubscription = this._register(new ei()), this._unclaimedEscapeListener = this._register(new ei()), this._focusedPromptInputs = [], this._promptInputsWithCursorInList = new Set(), this._emptyWorkspaceContextKeyService = this._contextKeyService.createOverlay([[BA.key, !0], [zDi.key, !1], [CDn.key, !0]]), this._environmentService.isGlass && (this._register(this._keybindingService.onDidDispatchKeybinding(({
            commandId: o
          }) => {
            this.reportEventDispatch(o, "empty");
          })), this._register(this._glassActiveAgentService.onDidChangeActiveAgentId(() => {
            const o = this._glassActiveAgentService.getActiveAgentId();
            o === void 0 ? sag(this._agentRepositoryService) : o !== uh && oag({
              agentRepositoryService: this._agentRepositoryService,
              glassActiveAgentService: this._glassActiveAgentService
            }), this._syncActiveAgentContextOverrides();
          })), this._register(this._agentRepositoryService.onDidLoadAgent(o => {
            this._glassActiveAgentService.getActiveAgentId() === o && oag({
              agentRepositoryService: this._agentRepositoryService,
              glassActiveAgentService: this._glassActiveAgentService
            }, o);
          })), this._register(this._agentRepositoryService.agents.onChange(() => {
            this._syncActiveAgentContextOverrides();
          })), this._register(sn.runAndSubscribe(kW, ({
            window: o,
            disposables: a
          }) => {
            a.add(this._registerWindowKeydownListener(o)), a.add(this._registerWindowKeyupListener(o)), a.add(this._registerXtermFocusSyncListeners(o)), a.add(this._registerHistoryOwnerFocusListener(o));
          }, {
            window: Ut,
            disposables: this._store
          })), this._syncGlobalXtermFocusInAnyDispatchOverride(), this._syncActiveAgentContextOverrides());
        }
        registerConsumer(t, e) {
          return this._consumers.set(t, e), On(() => {
            this._consumers.get(t) === e && this._consumers.delete(t);
          });
        }
        reportEventDispatch(t, e) {
          this._onDidExecuteKeybinding.fire({
            eventName: t,
            workspaceKind: e
          });
        }
        setContext(t, e) {
          const n = this._dispatchContextOverrides.get(t);
          Object.is(n, e) || (this._dispatchContextOverrides.set(t, e), this._effectiveDispatchOverrides.clear(), this.reportContextKeyChange());
        }
        deleteContext(t) {
          this._dispatchContextOverrides.has(t) && (this._dispatchContextOverrides.delete(t), this._effectiveDispatchOverrides.clear(), this.reportContextKeyChange());
        }
        getContextOverride(t) {
          return this._dispatchContextOverrides.get(t);
        }
        reportContextKeyChange() {
          this._onDidChangeContextKeys.fire();
        }
        _syncActiveAgentContextOverrides() {
          const t = this._glassActiveAgentService.getActiveAgentId(),
            n = (t ? this._agentRepositoryService.getAgentHeader(t) : void 0)?.environment;
          n !== this._activeAgentEnvironmentSource && (this._activeAgentEnvironmentSource = n, this._activeAgentEnvironmentSubscription.value = n?.onChange(() => {
            this._syncActiveAgentContextOverrides();
          }));
          const i = n?.value;
          this.setContext(qys.key, _b(i)), this.setContext(wDn.key, i !== void 0 && YCs(i));
        }
        registerPromptInputFocusSource(t) {
          const e = Symbol("glassPromptInputFocusSource"),
            n = {
              isEmpty: t?.isEmpty
            };
          let i = !1,
            r = !1,
            s = !1;
          const o = () => {
              if (!i) {
                this._forgetFocusedPromptInput(n);
                return;
              }
              this._focusedPromptInputs.includes(n) || this._focusedPromptInputs.push(n), t?.getRootElement && MKo(t.getRootElement());
            },
            a = () => {
              i && r ? this._promptInputsWithCursorInList.add(e) : this._promptInputsWithCursorInList.delete(e), this._promptInputsWithCursorInList.size > 0 ? this.setContext(Vys.key, !0) : this.deleteContext(Vys.key);
            };
          return {
            setFocused: l => {
              s || i === l || (i = l, o(), cnv({
                isFocused: this._hasFocusedPromptInput(),
                setContext: (c, u) => this.setContext(c, u),
                deleteContext: c => this.deleteContext(c)
              }), a());
            },
            setCursorInList: l => {
              s || r === l || (r = l, a());
            },
            dispose: () => {
              s || (s = !0, r = !1, a(), i && (i = !1, this._forgetFocusedPromptInput(n), cnv({
                isFocused: this._hasFocusedPromptInput(),
                setContext: (l, c) => this.setContext(l, c),
                deleteContext: l => this.deleteContext(l)
              })));
            }
          };
        }
        runLastFocusedPromptHistory(t) {
          const e = bZd(al().document);
          return e ? yZd(e, t) : !1;
        }
        contextMatchesRules(t, e) {
          switch (t) {
            case wl.EMPTY_WORKSPACE:
              return this._getEmptyWorkspaceDispatchContextService().contextMatchesRules(e);
            case wl.AGENT_WORKSPACE:
              {
                const n = this._resolveActiveAgentWorkspaceId();
                return n ? this._consumers.get(n)?.contextMatchesRules(e, this._getRootDispatchContextOverrides()) ?? !1 : !1;
              }
            default:
              {
                const n = t;
                throw new Error(`Unknown GlassCommandScope: ${n}`);
              }
          }
        }
        lookupKeybindingLabel(t) {
          const e = DTe.getCommand(t);
          if (e) {
            const n = this._keybindingService.lookupKeybinding(t),
              i = this._keybindingService.lookupDefaultKeybindingItems(t);
            let r;
            for (let s = i.length - 1; s >= 0; s--) if (i[s].resolvedKeybinding === n) {
              r = i[s];
              break;
            }
            return r && !r.isDefault ? r.resolvedKeybinding?.getLabel() ?? void 0 : e.keybindingCommandId !== void 0 ? this.lookupKeybindingLabel(e.keybindingCommandId) : this._labelsForCommandRules(e).find(s => i.some(o => o.resolvedKeybinding?.getLabel() === s));
          }
          return anv(this._keybindingService, t)[0]?.getLabel() ?? void 0;
        }
        getAvailableKeybindingLabels(t) {
          const e = DTe.getCommand(t);
          return e ? this._labelsForCommandRules(e) : [];
        }
        _labelsForCommandRules(t) {
          const e = t.glassKeybindingRules;
          if (!e?.length) return [];
          const n = [];
          for (const i of e) i.availableWhen !== void 0 && !this.contextMatchesRules(t.scope, i.availableWhen) || n.push(...this._labelsForPlatformBoundKeybinding(i));
          return n;
        }
        _labelsForPlatformBoundKeybinding(t) {
          const e = iQd(t);
          if (!e) return [];
          const n = [];
          if (e.primary && n.push(e.primary), Array.isArray(e.secondary)) for (const r of e.secondary) n.push(r);
          const i = [];
          for (const r of n) {
            const s = wvn(r, Hf);
            if (s !== null) for (const o of this._keybindingService.resolveKeybinding(s)) {
              if (onv(o)) continue;
              const a = o.getLabel();
              if (a) {
                i.push(a);
                break;
              }
            }
          }
          return i;
        }
        getCommandTitle(t) {
          const e = DTe.getCommand(t);
          if (e) switch (e.scope) {
            case wl.EMPTY_WORKSPACE:
              return this._resolveCommandTitleInContext(e, this._getEmptyWorkspaceDispatchContextService());
            case wl.AGENT_WORKSPACE:
              {
                const n = this._resolveActiveAgentWorkspaceId();
                return n ? this._consumers.get(n)?.getCommandTitle(e, this._getRootDispatchContextOverrides()) ?? e.title : e.title;
              }
            default:
              {
                const n = e.scope;
                throw new Error(`Unknown GlassCommandScope: ${n}`);
              }
          }
        }
        dispose() {
          this._consumers.clear(), super.dispose();
        }
        _registerWindowKeydownListener(t) {
          return si(t, Mr.KEY_DOWN, e => this._onKeyDown(e, t), {
            capture: !0
          });
        }
        _registerWindowKeyupListener(t) {
          return si(t, Mr.KEY_UP, () => this._keybindingService.resetKeybindingHoldMode());
        }
        _registerXtermFocusSyncListeners(t) {
          const e = new Pt();
          return e.add(si(t, Mr.FOCUS_IN, () => {
            this._syncGlobalXtermFocusInAnyDispatchOverride();
          }, !0)), e.add(si(t, Mr.FOCUS_OUT, () => {
            queueMicrotask(() => this._syncGlobalXtermFocusInAnyDispatchOverride());
          }, !0)), e.add(si(t, Mr.BLUR, () => {
            this._syncGlobalXtermFocusInAnyDispatchOverride();
          })), e;
        }
        _registerHistoryOwnerFocusListener(t) {
          return si(t, Mr.FOCUS_IN, e => MKo(e.target), !0);
        }
        _onKeyDown(t, e) {
          if (this._keybindingService.inKeybindingHoldMode) {
            t.preventDefault();
            return;
          }
          const n = fIs(t.target);
          if (inw(t.target, t)) return;
          const i = n !== void 0 && n.closest(".monaco-editor") === null;
          if (rnw(e.document, t.key)) return;
          const r = snw(t, "find-widget"),
            s = Vc(t.target) && t.target.closest('[data-component="agent-conversation-composer"]') !== null,
            o = new tv(t),
            a = this._getContextTarget(t, e);
          let l = "unhandled";
          if (this._handlePromptInterruptShortcut(t, n, e)) {
            o.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation(), this.reportEventDispatch("glass.promptInput.interrupt", "agent");
            return;
          }
          const c = Mse(e),
            u = this._computeEffectiveDispatchOverrides({
              isNonEditorEditable: i,
              isEditorFindWidgetFocused: r,
              isTranscriptFocused: s,
              isPromptInputEmpty: this._isFocusedPromptInputEmpty(),
              fromAuxiliaryWindow: c
            }),
            d = c ? void 0 : this._resolveActiveAgentWorkspaceId();
          if (d && !this._isModalOpen() && this._consumers.has(d) && (l = this._dispatchInActiveWorkspace(d, o, a, u)), l === "unhandled" && (l = this._dispatchInEmptyWorkspace(o, a, u)), l === "unhandled") {
            if (n) {
              if (this._handleNativeInputShortcut(t, n, e)) return;
              if (i && enw(t, n)) {
                t.preventDefault();
                return;
              }
            } else if (this._handleAuxiliaryWindowCopy(t, e)) return;
          }
          switch (l) {
            case "glass":
              o.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation();
              break;
            case "terminal":
              {
                this._reportFallbackDispatch(o, "terminal");
                break;
              }
            case "unhandled":
              {
                this._reportFallbackDispatch(o, "passed"), this._reportEscapeIfUnclaimed(t, e);
                break;
              }
            default:
              {
                const h = l;
                throw new Error(`Unknown GlassKeybindingDispatchResult: ${h}`);
              }
          }
        }
        _reportEscapeIfUnclaimed(t, e) {
          if (!lnw(t) || Mse(e)) return;
          const n = fIs(t.target);
          n !== void 0 && n.closest('[data-editor-releases-escape="true"]') === null || this._isModalOpen() || cnw(e.document) || (this._unclaimedEscapeListener.value = si(e, Mr.KEY_DOWN, r => {
            this._unclaimedEscapeListener.clear(), r === t && !r.defaultPrevented && (dnv(t.target, n) ? e.getSelection()?.removeAllRanges() : this._unclaimedEscapeHandlers.findLast(o => o.handle()) === void 0 && this._onDidReceiveUnclaimedEscape.fire());
          }));
        }
        pushUnclaimedEscapeHandler(t) {
          const e = {
            handle: t
          };
          return this._unclaimedEscapeHandlers.push(e), On(() => {
            const n = this._unclaimedEscapeHandlers.indexOf(e);
            n !== -1 && this._unclaimedEscapeHandlers.splice(n, 1);
          });
        }
        _isModalOpen() {
          return this._dispatchContextOverrides.get(jVe.key) === !1;
        }
        _handleNativeInputShortcut(t, e, n) {
          if (!(vr ? t.metaKey : t.ctrlKey) || t.altKey) return !1;
          const r = t.key.toLowerCase();
          if (r === "a" && !t.shiftKey) {
            t.preventDefault();
            const o = e.tagName;
            return o === "INPUT" || o === "TEXTAREA" ? e.select() : e.ownerDocument.defaultView?.getSelection()?.selectAllChildren(e), !0;
          }
          const s = nnw(t, r, {
            auxiliaryWindow: Mse(n)
          });
          return s !== void 0 && e.ownerDocument.execCommand(s) ? (t.preventDefault(), !0) : !1;
        }
        _handleAuxiliaryWindowCopy(t, e) {
          if (!vr || !Mse(e) || !t.metaKey || t.ctrlKey || t.altKey || t.shiftKey || t.key.toLowerCase() !== "c") return !1;
          const n = e.getSelection();
          return !n || n.isCollapsed ? !1 : e.document.execCommand("copy") ? (t.preventDefault(), !0) : !1;
        }
        _handlePromptInterruptShortcut(t, e, n) {
          return !unw(t) || dnw(e) || dnv(t.target, e) || hEs(n) === void 0 ? !1 : (this._commandService.executeCommand(wHl).catch(Sr), !0);
        }
        _computeEffectiveDispatchOverrides({
          isNonEditorEditable: t,
          isEditorFindWidgetFocused: e,
          isTranscriptFocused: n,
          isPromptInputEmpty: i,
          fromAuxiliaryWindow: r
        }) {
          return this._effectiveDispatchOverridesFor((t ? IBe.NonEditorEditable : 0) | (e ? IBe.EditorFindWidgetFocused : 0) | (n ? IBe.TranscriptFocused : 0) | (i ? IBe.PromptInputEmpty : 0) | (r ? IBe.AuxiliaryWindow : 0));
        }
        _effectiveDispatchOverridesFor(t) {
          const e = this._effectiveDispatchOverrides.get(t);
          if (e !== void 0) return e;
          const n = new Map(this._dispatchContextOverrides);
          t & IBe.NonEditorEditable && (n.set(ui.editorTextFocus.key, !1), n.set(ui.focus.key, !1), n.set(ui.textInputFocus.key, !1), n.set(uW.key, !0)), t & IBe.EditorFindWidgetFocused && n.set(Yys.key, !0), t & IBe.TranscriptFocused && n.set(TRl.key, !0), t & IBe.PromptInputEmpty && n.set(CRl.key, !0);
          const i = (t & IBe.AuxiliaryWindow) !== 0;
          return n.set(FE.key, i), i && n.set(jVe.key, !0), this._effectiveDispatchOverrides.set(t, n), n;
        }
        _dispatchInActiveWorkspace(t, e, n, i) {
          return this._consumers.get(t)?.dispatchEvent({
            event: e,
            target: n,
            rootDispatchContextOverrides: i
          }) ?? "unhandled";
        }
        _dispatchInEmptyWorkspace(t, e, n) {
          if (!this._keybindingService.mightDispatch(t)) return "unhandled";
          const i = this._getEmptyWorkspaceDispatchContextService(n).getContext(e);
          return this._keybindingService.dispatchEventWithContext(t, i) ? "glass" : "unhandled";
        }
        _getEmptyWorkspaceDispatchContextService(t = this._getRootDispatchContextOverrides()) {
          if (t.size === 0) return this._emptyWorkspaceContextKeyService;
          let e = this._emptyWorkspaceDispatchContextServices.get(t);
          return e === void 0 && (e = this._emptyWorkspaceContextKeyService.createOverlay(t), this._emptyWorkspaceDispatchContextServices.set(t, e)), e;
        }
        _getRootDispatchContextOverrides() {
          return this._effectiveDispatchOverridesFor(0);
        }
        _forgetFocusedPromptInput(t) {
          const e = this._focusedPromptInputs.indexOf(t);
          e !== -1 && this._focusedPromptInputs.splice(e, 1);
        }
        _hasFocusedPromptInput() {
          return this._focusedPromptInputs.length > 0;
        }
        _isFocusedPromptInputEmpty() {
          for (let t = 0; t < this._focusedPromptInputs.length; t++) if (this._focusedPromptInputs[t].isEmpty?.()) return !0;
          return !1;
        }
        _resolveCommandTitleInContext(t, e) {
          for (const n of t.dynamicTitle) if (!n.when || e.contextMatchesRules(n.when)) return n.title;
          return t.title;
        }
        _getContextTarget(t, e) {
          return Vc(t.target) ? t.target : e.document.body ?? e.document.documentElement;
        }
        _reportFallbackDispatch(t, e) {
          this._onDidExecuteKeybinding.hasListeners() && this.reportEventDispatch(this._resolveDiagnosticEventName(t), e);
        }
        _resolveDiagnosticEventName(t) {
          return this._keybindingService.resolveKeyboardEvent(t).getUserSettingsLabel() ?? t.code;
        }
        _resolveActiveAgentWorkspaceId() {
          const t = this._glassActiveAgentService.getActiveAgentId();
          if (t) {
            const e = this._agentRepositoryService.getMaterializedWorkspaceId(t) ?? this._agentRepositoryService.getAgentHeader(t)?.environment.value.id;
            if (e) return e;
          }
          return this._resolveDraftWorkspaceId();
        }
        _resolveDraftWorkspaceId() {
          try {
            const t = this._agentRepositoryService.getEmptyStateDraft();
            return t && (hnw(t) ?? t.workspaceIdentifier?.id);
          } catch (t) {
            if (t instanceof Oxt) return;
            Sr(t);
            return;
          }
        }
        _syncGlobalXtermFocusInAnyDispatchOverride() {
          let t = !1;
          const e = Array.from(qte()),
            n = e.filter(({
              window: a
            }) => a.document.hasFocus()),
            i = n.length > 0 ? n : e;
          for (const {
            window: a
          } of i) {
            const l = a.document.activeElement;
            if (Vc(l) && l.closest(jLn._xtermFocusWithinSelector) !== null) {
              t = !0;
              break;
            }
          }
          const r = is.focusInAny.key,
            s = is.focus.key,
            o = cEi.key;
          t ? (this.setContext(r, !0), this.setContext(s, !0), this.setContext(o, !1)) : (this.deleteContext(r), this.deleteContext(s), this.deleteContext(o));
        }
      }, jLn._xtermFocusWithinSelector = ".terminal-wrapper .xterm", jLn = Ae([F(0, jC), F(1, Jp), F(2, oa), F(3, Pye), F(4, iu), F(5, QD)], jLn), Cn(fC, jLn, 0, 1), gIs = class {
        constructor(t) {
          this.keybindingRouterService = t;
        }
        registerPromptInputFocusSource(t) {
          return this.keybindingRouterService.registerPromptInputFocusSource(t);
        }
      }, gIs = Ae([F(0, fC)], gIs), Cn(sWl, gIs, 1, 1);
    }
  });
import { c as pnv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as pnw, useState as mnw } from "./react-runtime/react/esm-index-production.js";
function mnv() {
  const t = pnv(9),
    e = Qe(Pye),
    n = Qe(fC),
    [, i] = mnw(0);
  let r;
  t[0] !== n || t[1] !== e || t[2] !== i ? (r = () => {
    const a = () => i(fnw),
      l = e.onDidUpdateKeybindings(a),
      c = n.onDidChangeContextKeys(a);
    return () => {
      l.dispose(), c.dispose();
    };
  }, t[0] = n, t[1] = e, t[2] = i, t[3] = r) : r = t[3];
  let s;
  t[4] !== n || t[5] !== e ? (s = [e, n], t[4] = n, t[5] = e, t[6] = s) : s = t[6], pnw(r, s);
  let o;
  return t[7] !== n ? (o = a => n.lookupKeybindingLabel(a), t[7] = n, t[8] = o) : o = t[8], o;
}
function fnw(t) {
  return t + 1;
}
function Op(t) {
  const e = pnv(6),
    n = Qe(Pye),
    i = Qe(fC);
  let r;
  e[0] !== i.onDidChangeContextKeys || e[1] !== n.onDidUpdateKeybindings ? (r = sn.any(n.onDidUpdateKeybindings, i.onDidChangeContextKeys), e[0] = i.onDidChangeContextKeys, e[1] = n.onDidUpdateKeybindings, e[2] = r) : r = e[2];
  const s = r;
  let o;
  return e[3] !== t || e[4] !== i ? (o = () => i.lookupKeybindingLabel(t), e[3] = t, e[4] = i, e[5] = o) : o = e[5], Lp(s, o);
}
var Uk = L({
  "use-keybinding-label.react.js"() {
    "use strict";

    E(), qt(), SDe(), ax(), Yn(), w_();
  }
});
function vIs(t) {
  return Object.hasOwn(lWl, t);
}
function fnv({
  sendImmediately: t,
  isOnStack: e
}) {
  return t ? "send-note" : e ? "save-note" : "add-to-stack";
}
var lWl,
  cWl = L({
    "design-note-submit-action.js"() {
      "use strict";

      E(), lWl = {
        "add-to-stack": "Add to stack",
        "save-note": "Save note",
        "send-note": "Send note"
      };
    }
  });
import { c as gnw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as gnv, jsxs as vnw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vnv(t) {
  const e = gnw(12),
    {
      action: n
    } = t,
    [i, r] = _nv[n];
  let s;
  e[0] !== i ? (s = Ma(xut.stroke, i), e[0] = i, e[1] = s) : s = e[1];
  let o;
  e[2] !== s ? (o = gnv("path", {
    ...s
  }), e[2] = s, e[3] = o) : o = e[3];
  let a;
  e[4] !== r ? (a = Ma(xut.stroke, r), e[4] = r, e[5] = a) : a = e[5];
  let l;
  e[6] !== a ? (l = gnv("path", {
    ...a
  }), e[6] = a, e[7] = l) : l = e[7];
  let c;
  return e[8] !== n || e[9] !== o || e[10] !== l ? (c = vnw("svg", {
    "aria-hidden": !0,
    "data-action": n,
    viewBox: "0 0 16 16",
    className: "glass-1jw3ynk glass-vle69y glass-2lah0s glass-1rea2x4",
    children: [o, l]
  }), e[8] = n, e[9] = o, e[10] = l, e[11] = c) : c = e[11], c;
}
var xut,
  _nv,
  bnv = L({
    "design-note-submit-glyph.react.js"() {
      "use strict";

      E(), nf(), xut = {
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
      }, _nv = {
        "send-note": [xut.arrowUpFirst, xut.arrowUpSecond],
        "add-to-stack": [xut.plusFirst, xut.plusSecond],
        "save-note": [xut.checkFirst, xut.checkSecond]
      };
    }
  });
import { c as $Ln } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as _nw, useRef as n5i } from "./react-runtime/react/esm-index-production.js";
import { jsx as gC, Fragment as ynv, jsxs as HLn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bnw(t) {
  switch (t) {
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
function Snv(t) {
  const e = $Ln(4),
    {
      primarySubmitAction: n,
      isEditing: i
    } = t;
  if (!i && vIs(n)) {
    let o;
    return e[0] !== n ? (o = gC(vnv, {
      action: n
    }), e[0] = n, e[1] = o) : o = e[1], o;
  }
  const r = i ? "check" : "arrow-up";
  let s;
  return e[2] !== r ? (s = gC($t, {
    "aria-hidden": !0,
    name: r,
    size: "base",
    variant: "filled"
  }), e[2] = r, e[3] = s) : s = e[3], s;
}
function uWl(t) {
  const e = $Ln(55),
    {
      activeMode: n,
      canSubmitWhenEmpty: i,
      submitTooltipShortcut: r,
      forceDisabled: s,
      showProcessingSpinner: o,
      hasContent: a,
      primarySubmitAction: l,
      isEditing: c
    } = t,
    u = i === void 0 ? !1 : i,
    d = c === void 0 ? !1 : c,
    h = uk.useContext(),
    p = a ?? h.hasContent,
    f = h.isRunning,
    g = Op(wHl),
    _ = h.onSubmit,
    b = h.onStop,
    y = h.getSubmitData,
    S = p || u,
    k = f && !S;
  let w;
  e[0] !== S || e[1] !== b || e[2] !== _ || e[3] !== y || e[4] !== k || e[5] !== o ? (w = () => {
    if (!o) {
      if (k) b?.();else if (S && _) {
        const X = y();
        X.submitEntry = "click", _(X);
      }
    }
  }, e[0] = S, e[1] = b, e[2] = _, e[3] = y, e[4] = k, e[5] = o, e[6] = w) : w = e[6];
  const T = w,
    I = !o && k,
    A = o || s || !f && !S,
    P = A ? "disabled" : I ? "stop" : S ? "active" : "disabled";
  let M, N, O, U, j, $, H;
  if (e[7] !== n || e[8] !== S || e[9] !== h.isExpanded || e[10] !== h.variant || e[11] !== P || e[12] !== A || e[13] !== d || e[14] !== I || e[15] !== l || e[16] !== o) {
    M = I ? void 0 : bnw(n), H = A && !o, N = Ma(Dwt({
      variant: h.variant,
      isExpanded: h.isExpanded,
      size: "md",
      state: P,
      color: M
    }));
    const X = vIs(l);
    O = d ? "Save" : X ? lWl[l] : S ? Tnv[l] : "Send", U = A || void 0, j = I ? "Stop generation" : o ? "Processing voice input\u2026" : d ? "Save edit" : X ? O : `${O} message`, $ = pi("ui-prompt-input-submit-button", N.className), e[7] = n, e[8] = S, e[9] = h.isExpanded, e[10] = h.variant, e[11] = P, e[12] = A, e[13] = d, e[14] = I, e[15] = l, e[16] = o, e[17] = M, e[18] = N, e[19] = O, e[20] = U, e[21] = j, e[22] = $, e[23] = H;
  } else M = e[17], N = e[18], O = e[19], U = e[20], j = e[21], $ = e[22], H = e[23];
  let W;
  e[24] !== N.style ? (W = {
    ...N.style
  }, e[24] = N.style, e[25] = W) : W = e[25];
  let z;
  e[26] !== d || e[27] !== I || e[28] !== l || e[29] !== o ? (z = I ? gC(Azr, {
    kind: "stop"
  }) : o ? gC(Ig, {
    className: "glass-1wd3ewq",
    indeterminate: !0,
    size: "sm"
  }) : gC(Snv, {
    isEditing: d,
    primarySubmitAction: l
  }), e[26] = d, e[27] = I, e[28] = l, e[29] = o, e[30] = z) : z = e[30];
  let K;
  e[31] !== M || e[32] !== P || e[33] !== T || e[34] !== U || e[35] !== j || e[36] !== $ || e[37] !== W || e[38] !== z || e[39] !== H ? (K = gC("button", {
    "aria-disabled": U,
    "aria-label": j,
    className: $,
    "data-color": M,
    "data-size": "md",
    "data-state": P,
    disabled: H,
    onClick: T,
    style: W,
    type: "button",
    children: z
  }), e[31] = M, e[32] = P, e[33] = T, e[34] = U, e[35] = j, e[36] = $, e[37] = W, e[38] = z, e[39] = H, e[40] = K) : K = e[40];
  const G = K;
  if (o) {
    let X;
    e[41] === Symbol.for("react.memo_cache_sentinel") ? (X = gC(to, {
      title: "Processing voice input\u2026"
    }), e[41] = X) : X = e[41];
    let ee;
    return e[42] !== G ? (ee = gC(Cs, {
      content: X,
      offset: 6,
      placement: "top",
      sameAxisOnly: !0,
      children: G
    }), e[42] = G, e[43] = ee) : ee = e[43], ee;
  }
  if (I) {
    let X;
    e[44] !== g ? (X = gC(to, {
      shortcut: g,
      title: "Stop"
    }), e[44] = g, e[45] = X) : X = e[45];
    let ee;
    return e[46] !== G || e[47] !== X ? (ee = gC(Cs, {
      content: X,
      offset: 6,
      placement: "top",
      sameAxisOnly: !0,
      children: G
    }), e[46] = G, e[47] = X, e[48] = ee) : ee = e[48], ee;
  }
  if (!r) return G;
  let Y;
  e[49] !== O || e[50] !== r ? (Y = gC(to, {
    shortcut: r,
    title: O
  }), e[49] = O, e[50] = r, e[51] = Y) : Y = e[51];
  let Q;
  return e[52] !== G || e[53] !== Y ? (Q = gC(Cs, {
    content: Y,
    offset: 6,
    placement: "top",
    sameAxisOnly: !0,
    children: G
  }), e[52] = G, e[53] = Y, e[54] = Q) : Q = e[54], Q;
}
function ynw(t) {
  return !t.isPrimary || t.buttons !== 0 && t.buttons !== 1 ? !1 : t.button === 0 ? !0 : t.button === -1 && t.buttons === 1;
}
function knv(t) {
  (t.key === "Enter" || t.key === " ") && t.preventDefault();
}
function Snw(t) {
  const e = $Ln(24),
    {
      enabled: n,
      onClick: i,
      onHoldEnd: r,
      onHoldStart: s
    } = t,
    o = n5i(void 0),
    a = n5i(void 0),
    l = n5i(void 0),
    c = n5i(!1),
    u = n5i(void 0);
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = () => {
    a.current !== void 0 && (clearTimeout(a.current), a.current = void 0);
  }, e[0] = d) : d = e[0];
  const h = d;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
    l.current !== void 0 && (clearTimeout(l.current), l.current = void 0);
  }, e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = () => {
    f(), c.current = !0, l.current = setTimeout(() => {
      c.current = !1, l.current = void 0;
    }, 0);
  }, e[2] = g) : g = e[2];
  const _ = g;
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    const K = u.current;
    K !== void 0 && (K.targetWindow.removeEventListener("pointerup", K.pointerUp), K.targetWindow.removeEventListener("pointercancel", K.pointerCancel), K.targetWindow.removeEventListener("blur", K.blur), u.current = void 0);
  }, e[3] = b) : b = e[3];
  const y = b,
    S = knw;
  let k;
  e[4] !== r ? (k = K => {
    const G = o.current;
    G === void 0 || K !== void 0 && K !== G.pointerId || (o.current = void 0, S(G), y(), h(), G.didStartHold && (_(), r()));
  }, e[4] = r, e[5] = k) : k = e[5];
  const w = k;
  let T;
  e[6] !== w ? (T = K => {
    y();
    const G = {
      blur: () => w(),
      pointerCancel: Y => w(Y.pointerId),
      pointerUp: Y => w(Y.pointerId),
      targetWindow: K
    };
    u.current = G, K.addEventListener("pointerup", G.pointerUp), K.addEventListener("pointercancel", G.pointerCancel), K.addEventListener("blur", G.blur);
  }, e[6] = w, e[7] = T) : T = e[7];
  const I = T;
  let A;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (A = () => {
    const K = o.current;
    h(), K !== void 0 && (o.current = void 0, S(K), y());
  }, e[8] = A) : A = e[8];
  const P = A;
  let M;
  e[9] !== I || e[10] !== n || e[11] !== s ? (M = K => {
    if (!n || !ynw(K)) return;
    P();
    const G = K.currentTarget.ownerDocument.defaultView ?? Ut;
    o.current = {
      button: K.currentTarget,
      didStartHold: !1,
      pointerId: K.pointerId
    }, K.currentTarget.setPointerCapture(K.pointerId), I(G), a.current = setTimeout(() => {
      const Y = o.current;
      Y === void 0 || Y.pointerId !== K.pointerId || Y.didStartHold || (a.current = void 0, Y.didStartHold = !0, s());
    }, Cnv);
  }, e[9] = I, e[10] = n, e[11] = s, e[12] = M) : M = e[12];
  const N = M;
  let O;
  e[13] !== w ? (O = K => {
    w(K.pointerId);
  }, e[13] = w, e[14] = O) : O = e[14];
  const U = O;
  let j;
  e[15] !== n || e[16] !== i ? (j = () => {
    if (c.current) {
      c.current = !1, f();
      return;
    }
    n && i();
  }, e[15] = n, e[16] = i, e[17] = j) : j = e[17];
  const $ = j;
  let H, W;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (H = () => () => {
    P(), f();
  }, W = [P, f], e[18] = H, e[19] = W) : (H = e[18], W = e[19]), _nw(H, W);
  let z;
  return e[20] !== U || e[21] !== $ || e[22] !== N ? (z = {
    onClick: $,
    onPointerCancel: U,
    onPointerDown: N,
    onPointerUp: U
  }, e[20] = U, e[21] = $, e[22] = N, e[23] = z) : z = e[23], z;
}
function knw(t) {
  t.button.hasPointerCapture(t.pointerId) && t.button.releasePointerCapture(t.pointerId);
}
function wnw(t) {
  const e = $Ln(7),
    {
      onCancelClick: n,
      onStopClick: i
    } = t,
    r = n ?? i;
  let s;
  e[0] !== r ? (s = gC(co, {
    "aria-label": "Cancel recording",
    icon: "x",
    onClick: r,
    rootStyle: _Is.circleRadius,
    rounded: !0,
    size: "md",
    iconSize: "base"
  }), e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] !== i ? (o = gC(co, {
    "aria-label": "Send voice input",
    icon: "check",
    onClick: i,
    rootStyle: _Is.circleRadius,
    rounded: !0,
    size: "md",
    iconSize: "base"
  }), e[2] = i, e[3] = o) : o = e[3];
  let a;
  return e[4] !== s || e[5] !== o ? (a = HLn(ynv, {
    children: [s, o]
  }), e[4] = s, e[5] = o, e[6] = a) : a = e[6], a;
}