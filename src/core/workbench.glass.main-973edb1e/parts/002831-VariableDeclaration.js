var bZv,
  yZv = L({
    "desired-selection-generation.js"() {
      "use strict";

      E(), bZv = class {
        constructor(t) {
          this.generation = 0, this.latestDesiredId = t;
        }
        get value() {
          return this.generation;
        }
        get desiredId() {
          return this.latestDesiredId;
        }
        claim(t) {
          return t !== this.latestDesiredId && (this.latestDesiredId = t, this.generation += 1), this.generation;
        }
        invalidate() {
          return this.latestDesiredId = void 0, this.generation += 1, this.generation;
        }
        isCurrent(t) {
          return a_C({
            capturedGeneration: t,
            latestGeneration: this.generation
          });
        }
      };
    }
  }),
  kFn,
  F6s,
  B6s = L({
    "glass-desired-selection-service.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), gv(), yZv(), kFn = gl("glassDesiredSelectionService"), F6s = class extends at {
        constructor(t) {
          super(), this.state = new bZv(t.getActiveAgentId()), this.lastMirroredActiveId = this.state.desiredId, this._register(t.onDidChangeActiveAgentId(e => {
            this.state.desiredId === this.lastMirroredActiveId && this.claim(e), this.lastMirroredActiveId = e;
          }));
        }
        get desiredId() {
          return this.state.desiredId;
        }
        get desiredSubComposerId() {
          return this._desiredSubComposerId;
        }
        get value() {
          return this.state.value;
        }
        claim(t) {
          return t !== this.state.desiredId && (this._desiredSubComposerId = void 0), this.state.claim(t);
        }
        setDesiredSubComposerId(t) {
          this._desiredSubComposerId = t;
        }
        invalidate() {
          return this._desiredSubComposerId = void 0, this.state.invalidate();
        }
        isCurrent(t) {
          return this.state.isCurrent(t);
        }
      }, F6s = Ae([F(0, Jp)], F6s), Cn(kFn, F6s, 1, 1);
    }
  });
function l_C(t) {
  return t.kind === "local-list" || t.kind === "local-runs" || t.kind === "local-task";
}
var c_C = L({
  "agentWindowNavigation.js"() {
    "use strict";

    E();
  }
});
function u_C(t) {
  return kZv.has(t);
}
function SZv(t, e) {
  if (!t) return {
    open: !1
  };
  const n = e?.activeTabId,
    i = e?.previewFile;
  return n === void 0 ? {
    open: !0
  } : i === void 0 ? {
    open: !0,
    activeTabId: n
  } : {
    open: !0,
    activeTabId: n,
    previewFile: i
  };
}
function d_C(t, e) {
  return t === void 0 || e === void 0 ? t === e : !t.open || !e.open ? t.open === e.open : t.activeTabId === e.activeTabId && t.previewFile === e.previewFile;
}
function Hdt(t, {
  selectedSubComposerId: e,
  previewSubagentId: n,
  panel: i
} = {}) {
  return {
    kind: "agent",
    agentId: t,
    ...(e !== void 0 && {
      selectedSubComposerId: e
    }),
    ...(n !== void 0 && {
      previewSubagentId: n
    }),
    ...(i !== void 0 && {
      panel: i
    })
  };
}
function h_C(t) {
  return t.kind === "sidebar" && L$g(t.actionId);
}
function p_C(t) {
  return t.kind === "agent" && t.panel?.open === !0 ? t.panel.activeTabId : void 0;
}
function wFn(t, e) {
  return t.kind !== e.kind ? !1 : t.kind === "agent" && e.kind === "agent" ? t.agentId === e.agentId && t.selectedSubComposerId === e.selectedSubComposerId && t.previewSubagentId === e.previewSubagentId && d_C(t.panel, e.panel) : t.kind === "sidebar" && e.kind === "sidebar" ? t.actionId === e.actionId : t.kind === "automations" && e.kind === "automations" ? f_C(t.view, e.view) : t.kind === "customize" && e.kind === "customize" ? m_C(t.view, e.view) : !1;
}
function m_C(t, e) {
  if (t.kind !== e.kind) return !1;
  switch (t.kind) {
    case "browse":
      return !0;
    case "manage":
      return e.kind === "manage" && t.tab === e.tab && t.scope === e.scope;
    case "detail":
      return e.kind === "detail" && t.pluginId === e.pluginId && (t.returnTo ?? "marketplace") === (e.returnTo ?? "marketplace");
  }
}
function f_C(t, e) {
  if (t.kind !== e.kind) return !1;
  switch (t.kind) {
    case "list":
      return e.kind === "list" && t.tab === e.tab;
    case "local-list":
    case "local-runs":
      return !0;
    case "local-task":
      return e.kind === "local-task" && t.taskId === e.taskId && t.tab === e.tab;
    case "templates":
      return !0;
    case "new":
      return e.kind === "new" && t.templateId === e.templateId && t.prefillKey === e.prefillKey && t.prefillWorkflowDataJson === e.prefillWorkflowDataJson;
    case "edit":
    case "view":
    case "automation-runs":
      return e.kind === t.kind && t.automationId === e.automationId;
    case "all-runs":
      return e.kind === "all-runs" && t.automationId === e.automationId && t.runFilter === e.runFilter;
    case "evals-list":
    case "evals-new":
      return !0;
    case "evals-settings":
    case "evals-runs":
      return e.kind === t.kind && t.definitionId === e.definitionId;
  }
}
var CFn,
  kZv,
  U6s,
  TFn = L({
    "glass-navigation-history.types.js"() {
      "use strict";

      E(), c_C(), zO(), CFn = l_C, kZv = new Set(["automations", "marketplace", "settings", "main-bot"]), U6s = (t => (t[t.SwitchAgent = 0] = "SwitchAgent", t))(U6s || {});
    }
  });
function wZv(t) {
  if (t.kind === "agent") return `${t.agentId ?? ""}\0${t.selectedSubComposerId ?? ""}\0${t.previewSubagentId ?? ""}`;
}
function g_C({
  target: t,
  incoming: e
}) {
  return e === void 0 ? !0 : t === void 0 || !t.open || !e.open ? t?.open === e.open : e.activeTabId === void 0 || e.activeTabId === t.activeTabId && (e.previewFile === void 0 || e.previewFile === t.previewFile);
}
function v_C(t, e) {
  return e.agentId === t.agentId && e.previewSubagentId === void 0 && (e.selectedSubComposerId === void 0 || e.selectedSubComposerId === t.selectedSubComposerId) && g_C({
    target: t.panel,
    incoming: e.panel
  });
}
function __C(t, e) {
  return t.kind === "agent" && e.kind === "agent" && t.agentId === e.agentId && t.selectedSubComposerId === e.selectedSubComposerId && t.previewSubagentId === e.previewSubagentId;
}
var SEe,
  j6s,
  $6s,
  e3e = L({
    "glass-navigation-history-service.js"() {
      "use strict";

      E(), _I(), B6s(), _i(), qt(), Ve(), sp(), Un(), kt(), ul(), oS(), gv(), rBi(), TFn(), SEe = gl("glassNavigationHistoryService"), j6s = 50, $6s = class extends at {
        constructor(t, e, n, i) {
          super(), this._glassActiveAgentService = t, this._workbenchEnvironmentService = e, this._agentRepositoryService = n, this._desiredSelectionService = i, this.stack = [], this.steps = [], this.cursor = -1, this._landDirection = -1, this.beforeHistoryNavigationHandlers = new Set(), this.nestedSelectionWatch = this._register(new ei()), this.projectConversationPanesWatch = this._register(new ei()), this._onDidChangeNavigation = this._register(new Ze()), this.onDidChangeNavigation = this._onDidChangeNavigation.event, this._onDidNavigateToStep = this._register(new Ze()), this.onDidNavigateToStep = this._onDidNavigateToStep.event, this._onDidRequestAutomationsNavigation = this._register(new Ze()), this.onDidRequestAutomationsNavigation = this._onDidRequestAutomationsNavigation.event, this._onDidRequestCustomizeNavigation = this._register(new Ze()), this.onDidRequestCustomizeNavigation = this._onDidRequestCustomizeNavigation.event, this.isGlass = this._workbenchEnvironmentService.isGlass ?? !1, this.isGlass && (this._registerActiveAgentChangeListener(), this._register(this._agentRepositoryService.onDidPromoteEmptyStateDraft(r => {
            r.remainOnEmptyState || this._rewriteEmptyStateAgentStep(r.draftAgentId);
          })));
        }
        dispose() {
          this._clearNestedSelectionWatch(), this._clearProjectConversationPanesWatch(), super.dispose();
        }
        _normalizeAgentId(t) {
          return t === uh ? void 0 : t;
        }
        _normalizeSelectedSubComposerId(t, e) {
          const n = e?.trim();
          if (!(!n || n === t)) return n;
        }
        _clearNestedSelectionWatch() {
          this.nestedSelectionWatch.clear(), this.watchedAgentReference?.dispose(), this.watchedAgentReference = void 0;
        }
        _clearProjectConversationPanesWatch() {
          this.projectConversationPanesWatch.clear();
        }
        _attachProjectConversationPanesWatch(t) {
          this._clearProjectConversationPanesWatch(), t !== void 0 && (this.projectConversationPanesWatch.value = On(roc(() => {
            const e = dRi(t);
            if (e === void 0) return;
            const n = this._normalizeSelectedSubComposerId(t, e),
              i = this.pendingNavTarget;
            if (i?.kind === "agent" && i.agentId === t && i.selectedSubComposerId !== void 0 && i.selectedSubComposerId !== n) return;
            const s = Hdt(t, {
              selectedSubComposerId: n,
              panel: this._carriedPanel(t)
            });
            if (this.landing?.agentId === t) {
              this.landing.awaitsChild || (this.landing = void 0), this._amendCurrentStep(s);
              return;
            }
            this._tryPushStep(s);
          })));
        }
        _carriedPanel(t) {
          const e = this.currentStep;
          return e?.kind === "agent" && e.agentId === t ? e.panel : void 0;
        }
        _liveNestedId(t) {
          return this._normalizeSelectedSubComposerId(t, this.watchedAgentReference?.composerDataHandle.data.selectedSubComposerId);
        }
        _shownNestedId(t) {
          return this._liveNestedId(t) ?? this._normalizeSelectedSubComposerId(t, dRi(t));
        }
        _attachNestedSelectionWatch(t) {
          if (this._clearNestedSelectionWatch(), t === void 0) return;
          const e = this._agentRepositoryService.getAgent(t);
          if (e === void 0) {
            this.nestedSelectionWatch.value = this._agentRepositoryService.onDidLoadAgent(i => {
              i === t && this._normalizeAgentId(this._glassActiveAgentService.getActiveAgentId()) === t && this._attachNestedSelectionWatch(t);
            });
            return;
          }
          this.watchedAgentReference = e;
          const n = Mx(i => (jn(q_(() => e.composerDataHandle.data.selectedSubComposerId, r => {
            const s = this._normalizeSelectedSubComposerId(t, r);
            if (s === void 0 && this._shownNestedId(t) !== void 0) return;
            const o = Hdt(t, {
              selectedSubComposerId: s,
              panel: this._carriedPanel(t)
            });
            if (this.landing?.agentId === t && this.landing.awaitsChild && s !== void 0) {
              this.landing = void 0, this._amendCurrentStep(o);
              return;
            }
            this._tryPushStep(o);
          }, {
            defer: !0
          })), i));
          this.nestedSelectionWatch.value = On(n);
        }
        _registerActiveAgentChangeListener() {
          let t = this._normalizeAgentId(this._glassActiveAgentService.getActiveAgentId());
          this.steps.push({
            kind: "agent",
            agentId: t
          }), this.cursor = 0, this._attachNestedSelectionWatch(t), this._attachProjectConversationPanesWatch(t), this._register(this._glassActiveAgentService.onDidChangeActiveAgentId(e => {
            this.push({
              kind: U6s.SwitchAgent,
              payload: {
                priorAgentId: t
              }
            });
            const n = this._normalizeAgentId(e);
            if (t = n, e === uh || n === void 0 && this._showsMainBot()) {
              this._attachNestedSelectionWatch(void 0), this._attachProjectConversationPanesWatch(void 0);
              return;
            }
            const i = this.pendingNavTarget !== void 0;
            this._tryPushStep(Hdt(n, {
              panel: this._carriedPanel(n)
            })), this.landing = i || n === void 0 ? void 0 : {
              agentId: n,
              awaitsChild: this._desiredSelectionService.desiredId === e && this._desiredSelectionService.desiredSubComposerId !== void 0
            }, this._attachNestedSelectionWatch(n), this._attachProjectConversationPanesWatch(n);
          }));
        }
        pushSidebarStep(t) {
          if (this.isGlass) {
            if (t === void 0 && this._showsMainBot() && !this.isAgentSwitchInFlight()) {
              this.lastObservedSidebar = void 0, this._tryPushStep(Hdt(void 0));
              return;
            }
            this.lastObservedSidebar !== t && (this.lastObservedSidebar = t, t !== void 0 && this._tryPushStep({
              kind: "sidebar",
              actionId: t
            }));
          }
        }
        noteMainBot() {
          const t = this.currentStep;
          !this.isGlass || t?.kind !== "agent" || t.agentId !== void 0 || (this.lastObservedSidebar = "main-bot", this._amendCurrentStep({
            kind: "sidebar",
            actionId: "main-bot"
          }));
        }
        _showsMainBot() {
          const t = this.currentStep;
          return t?.kind === "sidebar" && t.actionId === "main-bot";
        }
        pushAutomationsStep(t) {
          this.isGlass && this._tryPushStep({
            kind: "automations",
            view: t
          });
        }
        pushCustomizeStep(t) {
          this.isGlass && this._tryPushStep({
            kind: "customize",
            view: t
          });
        }
        pushSubagentPreviewStep(t, e) {
          if (!this.isGlass) return;
          const n = this._normalizeAgentId(this._glassActiveAgentService.getActiveAgentId());
          if (n === void 0 || this.isAgentSwitchInFlight()) return;
          const i = this._liveNestedId(n);
          t !== n && t !== i || this._tryPushStep(Hdt(n, {
            selectedSubComposerId: i,
            previewSubagentId: this._normalizeSelectedSubComposerId(t, e),
            panel: this._carriedPanel(n)
          }));
        }
        isAgentSwitchInFlight() {
          return this._normalizeAgentId(this._glassActiveAgentService.getActiveAgentId()) !== this._normalizeAgentId(this._desiredSelectionService.desiredId);
        }
        _currentStepForPanelReport(t) {
          if (!this.isGlass || t !== this._normalizeAgentId(this._glassActiveAgentService.getActiveAgentId())) return;
          const e = this.currentStep;
          return e?.kind === "agent" && e.agentId === t ? e : void 0;
        }
        pushPanelStep({
          agentId: t,
          panel: e
        }) {
          const n = this._currentStepForPanelReport(t);
          if (n === void 0) return;
          const i = this._shownNestedId(t);
          this._tryPushStep(Hdt(t, {
            selectedSubComposerId: i,
            previewSubagentId: n.selectedSubComposerId === i ? n.previewSubagentId : void 0,
            panel: e
          }));
        }
        notePanel({
          agentId: t,
          panel: e
        }) {
          const n = this._currentStepForPanelReport(t);
          n !== void 0 && this._amendCurrentStep({
            ...n,
            panel: e
          });
        }
        dropSteps(t) {
          this.isGlass && this._compactSteps(t) && this._onDidChangeNavigation.fire();
        }
        retargetTab(t, e, n) {
          if (!this.isGlass || t === e) return;
          let i = !1;
          for (const [r, s] of this.steps.entries()) s.kind !== "agent" || s.agentId === void 0 || s.panel?.open !== !0 || s.panel.activeTabId !== t || !n(s.agentId) || (this.steps[r] = Hdt(s.agentId, {
            selectedSubComposerId: s.selectedSubComposerId,
            previewSubagentId: s.previewSubagentId,
            panel: {
              ...s.panel,
              activeTabId: e
            }
          }), i = !0);
          i && (this._compactSteps(), this._onDidChangeNavigation.fire());
        }
        releaseUnrecordedTab(t, e) {
          if (!this.isGlass) return;
          const n = l => l.kind === "agent" && l.agentId !== void 0 && e(l.agentId) && p_C(l) === t,
            i = new Set();
          for (const [l, c] of this.steps.entries()) if (l === this.cursor || !n(c)) {
            const u = wZv(c);
            u !== void 0 && i.add(u);
          }
          const r = new Set(),
            s = [];
          let o = this.cursor,
            a = !1;
          for (const [l, c] of this.steps.entries()) {
            const u = l === this.cursor;
            if (!u && n(c)) {
              a = !0;
              const d = wZv(c);
              if (d !== void 0 && (i.has(d) || r.has(d))) continue;
              d !== void 0 && r.add(d), s.push(Hdt(c.agentId, {
                selectedSubComposerId: c.selectedSubComposerId,
                previewSubagentId: c.previewSubagentId,
                panel: {
                  open: !0
                }
              }));
              continue;
            }
            s.push(c), u && (o = s.length - 1);
          }
          a && (this.steps.splice(0, this.steps.length, ...s), this.cursor = Math.max(0, o), this._compactSteps(), this._onDidChangeNavigation.fire());
        }
        keepClosedTabAndShowSuccessor({
          agentId: t,
          panel: e
        }) {
          const n = this._currentStepForPanelReport(t);
          if (n === void 0) return;
          const i = this._shownNestedId(t),
            r = Hdt(t, {
              selectedSubComposerId: i,
              previewSubagentId: n.selectedSubComposerId === i ? n.previewSubagentId : void 0,
              panel: e
            });
          if (wFn(n, r)) return;
          const s = this.steps[this.cursor + 1];
          if (s !== void 0 && wFn(s, r)) {
            this.cursor++, this._onDidChangeNavigation.fire();
            return;
          }
          for (this.steps.splice(this.cursor + 1, 0, r), this.cursor++; this.steps.length > j6s;) this.cursor > 1 ? (this.steps.shift(), this.cursor--) : this.steps.pop();
          this._onDidChangeNavigation.fire();
        }
        skipUnrestorableStep() {
          if (!this.isGlass || this.steps[this.cursor] === void 0) return;
          if (this.steps.splice(this.cursor, 1), this.landing = void 0, this.pendingNavTarget = void 0, this.steps.length === 0) {
            this.cursor = 0, this._onDidChangeNavigation.fire();
            return;
          }
          this._landDirection === 1 ? this.cursor >= this.steps.length && (this.cursor = this.steps.length - 1) : this.cursor = Math.max(0, this.cursor - 1);
          const t = this.steps[this.cursor];
          return this._onDidChangeNavigation.fire(), this._onDidNavigateToStep.fire(t), t;
        }
        _compactSteps(t = () => !1) {
          const e = [];
          let n = this.cursor;
          for (const [i, r] of this.steps.entries()) {
            const s = i === this.cursor;
            if (!s && t(r)) continue;
            const o = e[e.length - 1];
            (o === void 0 || !wFn(o, r)) && e.push(r), s && (n = e.length - 1);
          }
          return e.length === this.steps.length ? !1 : (this.steps.splice(0, this.steps.length, ...e), this.cursor = n, !0);
        }
        _amendCurrentStep(t) {
          const e = this.steps[this.cursor];
          e === void 0 || wFn(e, t) || (this.steps[this.cursor] = t, this._compactSteps(), this._onDidChangeNavigation.fire());
        }
        get currentStep() {
          return this.steps[this.cursor];
        }
        consumeEmptyStateStep(t) {
          if (!this.isGlass) return;
          const e = this._normalizeAgentId(t);
          if (e === void 0) return;
          const n = this.steps[this.cursor];
          if (n?.kind === "agent" && n.agentId === e) {
            const i = this.cursor - 1,
              r = this.steps[i];
            if (r?.kind === "agent" && r.agentId === void 0) this.steps.splice(i, 1), this.cursor--;else return;
          } else if (n?.kind === "agent" && n.agentId === void 0) this.steps[this.cursor] = {
            ...n,
            agentId: e
          };else return;
          this.steps.splice(this.cursor + 1), this._onDidChangeNavigation.fire();
        }
        requestAutomationsNavigation(t) {
          this.isGlass && (this.pendingAutomationsNavigation = t, this._onDidRequestAutomationsNavigation.fire());
        }
        requestCustomizeNavigation(t) {
          this.isGlass && (this.pendingCustomizeNavigation = t, this._onDidRequestCustomizeNavigation.fire());
        }
        consumePendingAutomationsNavigation() {
          const t = this.pendingAutomationsNavigation;
          return this.pendingAutomationsNavigation = void 0, t;
        }
        peekPendingAutomationsNavigation() {
          return this.pendingAutomationsNavigation;
        }
        consumePendingCustomizeNavigation() {
          const t = this.pendingCustomizeNavigation;
          return this.pendingCustomizeNavigation = void 0, t;
        }
        registerBeforeHistoryNavigationHandler(t) {
          return this.isGlass ? (this.beforeHistoryNavigationHandlers.add(t), On(() => {
            this.beforeHistoryNavigationHandlers.delete(t);
          })) : at.None;
        }
        _confirmBeforeHistoryNavigationSync() {
          for (const t of this.beforeHistoryNavigationHandlers) {
            const e = t();
            if (e instanceof Promise || !e) return !1;
          }
          return !0;
        }
        async _confirmBeforeHistoryNavigation() {
          for (const t of this.beforeHistoryNavigationHandlers) if (!(await t())) return !1;
          return !0;
        }
        _tryPushStep(t) {
          if (this.pendingNavTarget !== void 0) {
            if (wFn(this.pendingNavTarget, t)) {
              this.pendingNavTarget = void 0;
              return;
            }
            if (this._isExpectedNavSideEffect(this.pendingNavTarget, t)) return;
            this.pendingNavTarget = void 0;
          }
          this._pushStep(t);
        }
        _isExpectedNavSideEffect(t, e) {
          return t.kind === "sidebar" && e.kind === "agent" && e.agentId === void 0 || t.kind === "automations" && e.kind === "sidebar" && e.actionId === "automations" || t.kind === "automations" && e.kind === "agent" && e.agentId === void 0 || t.kind === "customize" && e.kind === "sidebar" && e.actionId === "marketplace" || t.kind === "customize" && e.kind === "agent" && e.agentId === void 0 || t.kind === "agent" && e.kind === "agent" && v_C(t, e);
        }
        _pushStep(t) {
          if (!(this.cursor >= 0 && wFn(this.steps[this.cursor], t))) {
            for (this.landing = void 0, this.steps.splice(this.cursor + 1), this.steps.push(t), this.cursor = this.steps.length - 1; this.steps.length > j6s;) this.steps.shift(), this.cursor--;
            this._onDidChangeNavigation.fire();
          }
        }
        canGoBack(t) {
          return this.isGlass ? this._findBackCursor(t) !== void 0 : !1;
        }
        canGoForward(t) {
          return this.isGlass ? this._findForwardCursor(t) !== void 0 : !1;
        }
        _findBackCursor(t) {
          for (let e = this.cursor - 1; e >= 0; e--) if (t === void 0 || t(this.steps[e])) return e;
        }
        _findForwardCursor(t) {
          for (let e = this.cursor + 1; e < this.steps.length; e++) if (t === void 0 || t(this.steps[e])) return e;
        }
        goBack() {
          if (this.canGoBack() && this._confirmBeforeHistoryNavigationSync()) return this._landDirection = -1, this._landOn(this.cursor - 1);
        }
        goForward() {
          if (this.canGoForward() && this._confirmBeforeHistoryNavigationSync()) return this._landDirection = 1, this._landOn(this.cursor + 1);
        }
        async goBackWithConfirmation(t) {
          const e = this._findBackCursor(t);
          if (e !== void 0 && (await this._confirmBeforeHistoryNavigation())) return this._landDirection = -1, this._landOn(e);
        }
        async goForwardWithConfirmation(t) {
          const e = this._findForwardCursor(t);
          if (e !== void 0 && (await this._confirmBeforeHistoryNavigation())) return this._landDirection = 1, this._landOn(e);
        }
        _landOn(t) {
          const e = this.steps[this.cursor];
          this.landing = void 0, this.cursor = t;
          const n = this.steps[t];
          return this.pendingNavTarget = e !== void 0 && __C(e, n) ? void 0 : n, this._onDidChangeNavigation.fire(), this._onDidNavigateToStep.fire(n), this.steps[this.cursor];
        }
        _rewriteEmptyStateAgentStep(t) {
          const e = this._normalizeAgentId(t);
          if (e === void 0) return;
          const n = this.cursor + 1,
            i = this.cursor - 1,
            r = this.cursor;
          for (const s of [n, i, r]) {
            if (s < 0 || s >= this.steps.length) continue;
            const o = this.steps[s];
            if (o?.kind === "agent" && o.agentId === void 0) {
              this.steps[s] = {
                ...o,
                agentId: e
              }, this._onDidChangeNavigation.fire();
              return;
            }
          }
        }
        push(t) {
          if (!this.isGlass) return;
          const e = this.stack[this.stack.length - 1];
          if (!(e !== void 0 && Jh(e, t))) for (this.stack.push(t); this.stack.length > j6s;) this.stack.shift();
        }
        peek(t) {
          if (!this.isGlass) return;
          const {
            kind: e
          } = t;
          for (let n = this.stack.length - 1; n >= 0; n--) {
            const i = this.stack[n];
            if (i.kind === e) return i.payload;
          }
        }
      }, $6s = Ae([F(0, Jp), F(1, jC), F(2, oa), F(3, kFn)], $6s), Cn(SEe, $6s, 1, 1);
    }
  });
function b_C(t, e) {
  return `
(function() {
	const GENERIC_TAGS = new Set(['body', 'html']);

	const raw = document.elementFromPoint(${t}, ${e});
	if (!raw) return null;

	const picker = window.__cursorPicker;
	const el = picker ? picker.bubbleToMeaningfulElement(raw) : raw;
	const tag = el.tagName.toLowerCase();
	if (GENERIC_TAGS.has(tag)) return null;
	if (el.id === 'root' || el.id === '__next') return null;
	const rect = el.getBoundingClientRect();
	const vpArea = window.innerWidth * window.innerHeight;
	if (rect.width * rect.height > vpArea * 0.8) return null;

	if (picker) return picker.buildPayload(el);

	const className = typeof el.className === 'string'
		? el.className
		: (el.className && el.className.baseVal) || '';
	const cs = window.getComputedStyle(el);
	return {
		tagName: el.tagName,
		id: el.id || '',
		uniqueId: '',
		className: className,
		innerText: el.innerText ? el.innerText.substring(0, 200) : '',
		path: '',
		attributes: [],
		rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
		styles: {
			color: cs.color,
			backgroundColor: cs.backgroundColor,
			fontSize: cs.fontSize,
			fontFamily: cs.fontFamily,
			display: cs.display,
			position: cs.position,
		},
	};
})();
`;
}
var y_C = L({
    "browser-center-element-script.js"() {
      "use strict";

      E();
    }
  }),
  CZv,
  TZv,
  EZv = L({
    "design-mode-hue-palette.js"() {
      "use strict";

      E(), ice(), ice(), CZv = JSON.stringify(KKg), TZv = JSON.stringify(wEs);
    }
  }),
  IZv,
  S_C = L({
    "design-mode-picker-message-coalescer.js"() {
      "use strict";

      E(), qn(), Ve(), Sdt(), IZv = class extends at {
        constructor(t) {
          super(), this.getManager = t, this.pendingHover = null, this.pendingScrolls = [], this.scheduled = this._register(new ei());
        }
        scheduleHover(t, e, n) {
          this.pendingHover = {
            x: e,
            y: n
          }, this.ensureScheduled(t);
        }
        scheduleScroll(t, e, n, i, r) {
          this.pendingScrolls.push({
            x: e,
            y: n,
            deltaX: i,
            deltaY: r
          }), this.ensureScheduled(t);
        }
        cancelPendingHover() {
          this.pendingHover = null;
        }
        cancelPendingScrolls() {
          this.pendingScrolls = [];
        }
        flushPendingScroll() {
          const t = this.takePendingScrollMessages();
          t.length > 0 && this.send(t);
        }
        takePendingScrollMessages() {
          const t = this.pendingScrolls;
          return this.pendingScrolls = [], t.map(e => ({
            type: "scroll-by-at",
            ...e
          }));
        }
        ensureScheduled(t) {
          this.scheduled.value || (this.scheduled.value = sT(t, () => {
            this.scheduled.clear(), this.flushAll();
          }));
        }
        flushAll() {
          const t = this.takePendingScrollMessages();
          this.pendingHover && (t.push({
            type: "hover-at",
            ...this.pendingHover
          }), this.pendingHover = null), t.length > 0 && this.send(t);
        }
        send(t) {
          const e = this.getManager();
          e && J4v(e, t).catch(() => {});
        }
        dispose() {
          this.pendingHover = null, this.pendingScrolls = [], super.dispose();
        }
      };
    }
  }),
  xZv,
  AZv,
  k_C = L({
    "design-mode-picker-request-gate.js"() {
      "use strict";

      E(), Xn(), Ve(), xZv = 5e3, AZv = class extends at {
        constructor(t) {
          super(), this.nextRequestId = 0, this.active = null, this.restoreTimeout = this._register(new ei()), this.onPendingChange = t.onPendingChange, this.scheduleRestoreTimeout = t.scheduleRestoreTimeout ?? (e => $l(e, xZv));
        }
        get isPending() {
          return this.active !== null;
        }
        get isPickPending() {
          return this.active?.kind === "pick";
        }
        beginPick() {
          const t = ++this.nextRequestId;
          return this.restoreTimeout.clear(), this.setActive({
            id: t,
            kind: "pick"
          }), t;
        }
        beginRestore(t) {
          const e = ++this.nextRequestId;
          return this.setActive({
            id: e,
            kind: "restore"
          }), this.restoreTimeout.value = this.scheduleRestoreTimeout(() => {
            this.active?.id !== e || this.active.kind !== "restore" || (this.restoreTimeout.clear(), this.setActive(null), t());
          }), e;
        }
        resolvePick(t) {
          return t === void 0 ? this.active === null : this.active?.id !== t || this.active.kind !== "pick" ? !1 : (this.setActive(null), !0);
        }
        resolveRestore(t) {
          return this.active?.id !== t || this.active.kind !== "restore" ? !1 : (this.restoreTimeout.clear(), this.setActive(null), !0);
        }
        clearIfActive(t) {
          return this.active?.id !== t ? !1 : (this.restoreTimeout.clear(), this.setActive(null), !0);
        }
        clearStale() {
          this.restoreTimeout.clear(), this.setActive(null);
        }
        dispose() {
          this.active = null, super.dispose();
        }
        setActive(t) {
          const e = this.active !== null;
          this.active = t;
          const n = this.active !== null;
          e !== n && this.onPendingChange(n);
        }
      };
    }
  });
function Apc({
  draftAgentId: t,
  targetAgentId: e,
  tabPersistenceService: n,
  layoutService: i,
  selectAgent: r,
  consumeEmptyStateStep: s
}) {
  n.scheduleDraftPromotion(t, e), i.persistEditorPanelVisibility(e), r(e), s(e);
}
var Rpc = L({
  "promote-draft-tabs-and-select-agent.js"() {
    "use strict";

    E();
  }
});
import { useCallback as $E, useEffect as H6s, useLayoutEffect as RZv, useMemo as w_C, useRef as t3, useState as l7e } from "./react-runtime/react/esm-index-production.js";
function PZv() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
function W6s(t, e) {
  return Roc(t, e ? h5n(e) : 1);
}
function Ppc(t, e) {
  return {
    ...t,
    hasContent: e?.hasContent ?? t.hasContent,
    text: e?.text ?? t.text,
    richText: e?.richText ?? t.richText
  };
}
function C_C(t) {
  const e = dbe(t.baseRichText, t.baseText),
    n = dbe(t.draft.richText, t.draft.text);
  return n.content.some(i => i.content?.length) ? e.content.some(i => i.content?.length) ? JSON.stringify({
    ...e,
    content: [...e.content, ...n.content]
  }) : JSON.stringify(n) : JSON.stringify(e);
}