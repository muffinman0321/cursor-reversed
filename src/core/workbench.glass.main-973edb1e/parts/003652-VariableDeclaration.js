var CBb = {
    conversation: {
      icon: "agent",
      defaultLabel: "New Agent",
      schema: VLI.conversation,
      renderer: KLI
    }
  },
  Q$n = Yzr(CBb),
  YLI = class extends toc {},
  XLI = _Vr(),
  Nmt = "project-conversations",
  TBb = "project-conversations-root",
  EBb = "project-conversation-pane",
  QLI = 300,
  ZLI = 20,
  JLI = class {
    constructor(t, e, n = Gnu({
      rootAgentId: t,
      deps: e
    })) {
      this.projectAgentId = t, this.profile = n, this.scrollRestoreStore = xJt(), this._disposed = !1, this._attached = !1, this._mountedSurfaces = 0, this._panelCovered = !1, this._reconcilingTabs = !1, this._programmaticTransferDepth = 0, this._recentlyClosedConversations = [], this._onDidChangeRecentlyClosedConversations = new Ze(), this.onDidChangeRecentlyClosedConversations = this._onDidChangeRecentlyClosedConversations.event, this._attachedStateUnsubscribes = [], this._unsubscribes = [], this._tabsSeenMidTurn = new Set(), this._tabStatusWatch = new ei(), this._watchedTabIds = "", this._persistedTabIds = [], this._onDidChangePromptFocusPane = new Ze(), this.onDidChangePromptFocusPane = this._onDidChangePromptFocusPane.event, this._deps = e, this.paneRoot = {
        agentId: t,
        isProject: n.isProject
      }, this.manager = new YLI(CBb), this.panes = new eoc({
        manager: this.manager,
        rootGroupId: Nmt,
        paneGroupName: EBb,
        isTabVisibleInActiveContext: () => !0,
        schedulePersist: () => this._schedulePersist(),
        runWhileRestoring: r => r(),
        splitSizing: "preserve-relative-areas"
      }), this.manager.registerGroup({
        name: TBb,
        groupId: Nmt
      }), this._restore(), this._watchTabStatuses(), this._unsubscribes.push(this.manager.subscribeAll(() => this._schedulePersist()), this.manager.subscribeAll(() => this._watchTabStatuses()), this.panes.tilingManager.subscribe("panel-focused", ({
        panelId: r
      }) => {
        r !== this._promptFocusPaneId && this._setPromptFocusPane(void 0);
      }), this.manager.subscribe("activeTabIdChanged", ({
        groupId: r
      }) => {
        this.consumePromptFocus(r);
      }), this.manager.subscribe("tabClosed", ({
        tabId: r,
        isTransfer: s
      }) => {
        if (s || r === this.projectAgentId || this._reconcilingTabs) return;
        const o = this._tabsSeenMidTurn.delete(r),
          a = this._pendingCloseIntent,
          l = a?.source ?? "close_button",
          c = a?.batchSize ?? 1;
        a !== void 0 && (a.remaining--, a.remaining <= 0 && (this._pendingCloseIntent = void 0));
        const u = RFv();
        if (this.profile.onTabClosed !== void 0) {
          this._rememberClosedConversation(r, u), this.profile.onTabClosed(r);
          return;
        }
        const d = this._deps.agentRepositoryService.getAgentHeader(r),
          h = d !== void 0 && y1(d) ? "fork" : "plain",
          p = h === "fork",
          f = d?.conversationState.value?.turns.length,
          g = (f ?? 0) > 0 || f === void 0 && (o || d !== void 0 && wBb(d.status.value));
        g && !p && this._rememberClosedConversation(r, u), this.profile.openState.close({
          parentAgentId: this.projectAgentId,
          subagentId: r
        }), this._deps.agentRepositoryService.discardSubagentIfEmpty(r).then(_ => {
          !_ && p && g && this._rememberClosedConversation(r, u), this.profile.analytics.trackEvent("glass.projects.thread_closed", {
            projectId: this.projectAgentId,
            threadId: r,
            ...(f !== void 0 ? {
              turnCountAtClose: f
            } : {}),
            surface: "panel_panes",
            threadKind: h,
            outcome: _ ? "discarded_empty" : "hidden",
            batchSize: c,
            source: l
          });
        }).catch(_ => {
          p && g && this._rememberClosedConversation(r, u), Sr(_);
        });
      }), this.manager.subscribe("tabMoved", ({
        tabId: r
      }) => {
        this._reconcilingTabs || (this.profile.analytics.trackEvent("glass.projects.tab_reordered", {
          surface: "panel_panes",
          paneCount: this.panes.tilingManager.getPanelIds().length,
          tabCount: this.manager.getAllTabs().length
        }), this._pinOnUserMove(r));
      }), this.manager.subscribe("tabTransferred", r => {
        if (this._reconcilingTabs || this._programmaticTransferDepth > 0 || r.sourceGroupId === r.targetGroupId) return;
        const s = this._pendingPaneDropAction;
        this.profile.analytics.trackEvent("glass.projects.pane_layout_changed", {
          action: s?.kind ?? "transfer",
          direction: s?.direction ?? "none",
          paneCountAfter: this.panes.tilingManager.getPanelIds().length
        }), this._pinOnUserMove(r.tabId);
      }));
      const i = this._deps.agentRepositoryService.onDidArchiveAgent(({
        agentId: r
      }) => {
        r === this.projectAgentId && nOI(this) || this._onDidChangeRecentlyClosedConversations.fire();
      });
      this._unsubscribes.push(() => i.dispose());
    }
    dispose() {
      this.setAttached(!1), this._disposed = !0, mue.get(this.projectAgentId) === this && mue.delete(this.projectAgentId);
      for (const t of this._unsubscribes.splice(0)) t();
      this._tabStatusWatch.dispose(), this._persistTimer !== void 0 && (clearTimeout(this._persistTimer), this._persistTimer = void 0), this._onDidChangeRecentlyClosedConversations.dispose(), this._onDidChangePromptFocusPane.dispose(), this._persistNow();
    }
    get isAttached() {
      return this._attached;
    }
    get hasMountedSurface() {
      return this._mountedSurfaces > 0;
    }
    retainSurface() {
      return this._mountedSurfaces += 1, On(() => {
        this._mountedSurfaces -= 1;
      });
    }
    get isPanelCovered() {
      return this._panelCovered;
    }
    setPanelCovered(t) {
      this._panelCovered = t;
    }
    setAttached(t) {
      if (this._attached !== t) {
        this._attached = t;
        for (const e of this._attachedStateUnsubscribes.splice(0)) e();
        if (this._setPromptFocusPane(void 0), t) {
          const e = () => LFv();
          this._attachedStateUnsubscribes.push(this.manager.subscribeAll(e), this.panes.tilingManager.subscribeAll(e));
          const n = this._pendingDetachedActivationId;
          this._pendingDetachedActivationId = void 0, n !== void 0 && this.profile.openState.getOpenSubagentIds(this.projectAgentId).includes(n) && this.openConversation(n);
          const i = RBb(this.projectAgentId);
          i !== void 0 && (i.agentId === this.projectAgentId || i.permanence === "temporary" || i.opensWithoutDurableOpen || this.profile.openState.getOpenSubagentIds(this.projectAgentId).includes(i.agentId)) && this.openConversation(i.agentId, {
            forceSplit: i.forceSplit,
            ...(i.permanence !== void 0 ? {
              permanence: i.permanence
            } : {})
          });
        }
        LFv();
      }
    }
    runTabReconciliation(t) {
      this._reconcilingTabs = !0;
      try {
        t();
      } finally {
        this._reconcilingTabs = !1;
      }
    }
    reconcileTabs(t) {
      this.ensureParentTab();
      const e = new Set(t),
        n = s => this._deps.agentRepositoryService.getAgentHeader(s),
        i = s => {
          const o = n(s);
          return o !== void 0 && !o.isArchived.value;
        },
        r = s => e.has(s) && i(s);
      this.runTabReconciliation(() => {
        for (const s of this.manager.getAllTabs()) {
          const o = this.manager.findGroupIdForTab(s.id);
          if (o === void 0) continue;
          const a = X$n(s);
          if (!qLI({
            tabId: s.id,
            projectAgentId: this.projectAgentId,
            temporary: a,
            durablyOpen: e.has(s.id),
            hasLiveHeader: i(s.id),
            headerMissing: n(s.id) === void 0
          })) {
            this.manager.closeTabs({
              groupId: o,
              tabIds: [s.id],
              force: !0
            });
            continue;
          }
          a && e.has(s.id) && this.pinConversationTab(s.id);
          const l = this.getConversationLabel(s.id);
          s.label !== l && this.manager.setLabel({
            groupId: o,
            tabId: s.id,
            label: l
          });
        }
        for (const s of t) r(s) && this.ensureConversationTab(s);
        this.panes.redistributeClaimedTabs();
      });
    }
    beginPaneDrop(t) {
      this._pendingPaneDropAction = t;
    }
    endPaneDrop() {
      this._pendingPaneDropAction = void 0;
    }
    recordCloseIntent(t) {
      const e = this.manager.getGroup(t.paneId)?.tabs ?? [],
        n = e.findIndex(o => o.id === t.tabId),
        i = o => o.closable === !0 && o.id !== this.projectAgentId,
        r = e.filter(i);
      let s = 1;
      switch (t.intent.action) {
        case "close":
          break;
        case "close_others":
          s = r.filter(o => o.id !== t.tabId).length;
          break;
        case "close_to_right":
          s = e.filter((o, a) => a > n && i(o)).length;
          break;
        case "close_all":
          s = r.length;
          break;
      }
      s <= 0 || (this._pendingCloseIntent = {
        source: t.intent.source,
        batchSize: s,
        remaining: s
      });
    }
    markConversationRead(t) {
      (t !== this.projectAgentId || this._deps.agentRepositoryService.getAgentHeader(t)?.hasUnreadMessages.value) && this._deps.agentRepositoryService.markAgentRead(t).catch(Sr);
    }
    trackThreadOpened(t, e, n = !1, i = !1) {
      const r = this._deps.agentRepositoryService.getAgentHeader(t);
      this.profile.analytics.trackEvent("glass.projects.thread_opened", {
        projectId: this.projectAgentId,
        threadId: t,
        source: e,
        threadKind: r !== void 0 && y1(r) ? "fork" : "plain",
        childEnvironment: _dt({
          agentId: t,
          header: r
        }),
        surface: "panel_panes",
        forcedSplit: n,
        firstOpen: i
      });
    }
    _getOpenThreadCount() {
      const t = new Set(this.profile.openState.getOpenSubagentIds(this.projectAgentId));
      for (const e of this.manager.getAllTabs()) e.id !== this.projectAgentId && t.add(e.id);
      return t.size;
    }
    _trackThreadCreated(t) {
      this.profile.analytics.trackEvent("glass.projects.thread_created", {
        projectId: this.projectAgentId,
        threadId: t.threadId,
        threadKind: t.threadKind,
        surface: "panel_panes",
        source: t.source,
        openThreadCount: this._getOpenThreadCount()
      });
    }
    _runProgrammaticTransfer(t) {
      this._programmaticTransferDepth++;
      try {
        return t();
      } finally {
        this._programmaticTransferDepth--;
      }
    }
    _getActiveConversationTab() {
      const t = this.panes.getActiveGroupId(),
        e = this.manager.getGroup(t),
        n = e?.tabs.find(i => i.id === e.activeTabId);
      return n === void 0 ? void 0 : {
        groupId: t,
        tab: n
      };
    }
    getActiveConversationId() {
      return this._getActiveConversationTab()?.tab.id;
    }
    isActiveConversationClosable() {
      return this._getActiveConversationTab()?.tab.closable === !0;
    }
    _watchTabStatuses() {
      const t = [...new Set(this.manager.getAllTabs().map(i => i.id))].filter(i => i !== this.projectAgentId).sort(),
        e = t.join(`
`);
      if (e === this._watchedTabIds) return;
      this._watchedTabIds = e;
      const n = () => {
        for (const i of t) {
          const r = this._deps.agentRepositoryService.getAgentHeader(i)?.status;
          r !== void 0 && wBb(r.value) && this._tabsSeenMidTurn.add(i);
        }
      };
      n(), this._tabStatusWatch.value = tBi(this._deps.agentRepositoryService, t, n);
    }
    closeActiveConversation(t) {
      const e = this._getActiveConversationTab();
      return e === void 0 || !e.tab.closable ? !1 : (this._pendingCloseIntent = {
        source: t,
        batchSize: 1,
        remaining: 1
      }, this.manager.close({
        groupId: e.groupId,
        tabId: e.tab.id
      }), !0);
    }
    _rememberClosedConversation(t, e) {
      const n = this._recentlyClosedConversations;
      let i = n.length;
      for (; i > 0 && n[i - 1].sequence > e;) i--;
      n.splice(i, 0, {
        agentId: t,
        sequence: e
      });
      const r = n.length - ZLI;
      r > 0 && n.splice(0, r), this._onDidChangeRecentlyClosedConversations.fire();
    }
    setNewestEditorTabSequence(t) {
      this._newestEditorTabSequence !== t && (this._newestEditorTabSequence = t, this._onDidChangeRecentlyClosedConversations.fire());
    }
    canReopenClosedConversation() {
      const t = this._newestRestorableClosedConversationSequence();
      return t !== void 0 && (this._newestEditorTabSequence === void 0 || t > this._newestEditorTabSequence);
    }
    _newestRestorableClosedConversationSequence() {
      for (let t = this._recentlyClosedConversations.length - 1; t >= 0; t--) {
        const {
          agentId: e,
          sequence: n
        } = this._recentlyClosedConversations[t];
        if (this._isRestorableClosedConversation(e)) return n;
      }
    }
    _isRestorableClosedConversation(t) {
      const e = this._deps.agentRepositoryService.getAgentHeader(t);
      return this.manager.findGroupIdForTab(t) === void 0 && e !== void 0 && e.isArchived.value !== !0;
    }
    reopenLastClosedConversation() {
      for (; this._recentlyClosedConversations.length > 0;) {
        const t = this._recentlyClosedConversations.pop();
        if (this._onDidChangeRecentlyClosedConversations.fire(), !(t === void 0 || !this._isRestorableClosedConversation(t.agentId))) return this.openConversation(t.agentId, {
          source: "reopen_menu",
          permanence: "permanent"
        }), !0;
      }
      return !1;
    }
    activateNextConversation() {
      return this._navigateConversation(1);
    }
    activatePreviousConversation() {
      return this._navigateConversation(-1);
    }
    _navigateConversation(t) {
      const e = this.panes.getActiveGroupId(),
        n = this.manager.getGroup(e),
        i = n?.tabs ?? [];
      if (i.length < 2) return !1;
      const r = n?.activeTabId,
        s = r === void 0 ? -1 : i.findIndex(l => l.id === r),
        o = s === -1 ? 0 : (s + t + i.length) % i.length,
        a = i[o];
      return this.manager.setActive({
        groupId: e,
        tabId: a.id
      }), this.panes.tilingManager.setFocusedPanel(e), this.markConversationRead(a.id), !0;
    }
    get promptFocusPaneId() {
      return this._promptFocusPaneId;
    }
    requestPromptFocus(t) {
      const e = this.manager.findGroupIdForTab(t);
      return e === void 0 || this.manager.getGroup(e)?.activeTabId !== t ? !1 : (this._setPromptFocusPane(e), !0);
    }
    consumePromptFocus(t) {
      this._promptFocusPaneId === t && this._setPromptFocusPane(void 0);
    }
    _setPromptFocusPane(t) {
      this._promptFocusPaneId !== t && (this._promptFocusPaneId = t, this._onDidChangePromptFocusPane.fire());
    }
    focusNextPane() {
      return this._focusPaneInCycle(fBb(this._paneCycle()));
    }
    focusPreviousPane() {
      return this._focusPaneInCycle(gBb(this._paneCycle()));
    }
    _paneCycle() {
      return {
        getPanelIds: () => this.panes.tilingManager.getPanelIds(),
        focusedPanelId: this.panes.getActiveGroupId()
      };
    }
    _focusPaneInCycle(t) {
      if (t === void 0) return !1;
      this._setPromptFocusPane(t), this.panes.tilingManager.setFocusedPanel(t);
      const e = this.manager.getGroup(t)?.activeTabId ?? void 0;
      return e !== void 0 && this.markConversationRead(e), !0;
    }
    getConversationLabel(t) {
      const e = this._deps.agentRepositoryService.getAgentHeader(t),
        n = e?.name.value.trim(),
        i = e !== void 0 && y1(e) && rSr(n);
      return n && !i ? n : this.profile.getFallbackLabel(t);
    }
    _pushConversationTab(t, e) {
      this.manager.push({
        groupId: e.groupId,
        tabId: t,
        kind: "conversation",
        props: e.permanence === "temporary" ? {
          agentId: t,
          temporary: !0
        } : {
          agentId: t
        },
        label: this.getConversationLabel(t),
        closable: t !== this.projectAgentId,
        activate: e.activate,
        targetIndex: e.targetIndex
      });
    }
    ensureParentTab() {
      this.manager.findGroupIdForTab(this.projectAgentId) === void 0 && this._pushConversationTab(this.projectAgentId, {
        groupId: Nmt,
        activate: this.manager.getAllTabs().length === 0
      });
    }
    ensureConversationTab(t) {
      if (this.manager.findGroupIdForTab(t) !== void 0) return;
      const e = this.manager.getGroup(Nmt)?.tabs ?? [];
      this._pushConversationTab(t, {
        groupId: Nmt,
        activate: !1,
        targetIndex: kBb({
          persistedTabAgentIds: this._persistedTabIds,
          existingTabIds: e.map(n => n.id),
          agentId: t
        })
      });
    }
    openConversation(t, e) {
      if (this._placeConversation(t, e), e?.focusPrompt !== !0) return;
      const n = this.manager.findGroupIdForTab(t);
      n !== void 0 && this._setPromptFocusPane(n);
    }
    _placeConversation(t, e) {
      if ((e?.permanence ?? this._defaultPermanenceFor(t, e?.forceSplit === !0)) === "temporary") {
        this._openTemporaryConversation(t, e);
        return;
      }
      this.markConversationRead(t);
      const i = t !== this.projectAgentId && !this.profile.openState.getOpenSubagentIds(this.projectAgentId).includes(t),
        r = () => {
          t !== this.projectAgentId && e?.source !== void 0 && this.trackThreadOpened(t, e.source, e.forceSplit === !0, i);
        };
      if (t !== this.projectAgentId && this.profile.openState.open({
        parentAgentId: this.projectAgentId,
        subagentId: t
      }), t !== this.projectAgentId && e?.paneId === void 0) {
        e?.forceSplit === !0 ? this._openBesideProjectMain(t) : (this.ensureParentTab(), this._openInCurrentPane(t)), r();
        return;
      }
      const s = this.manager.findGroupIdForTab(t);
      if (s !== void 0) {
        this.manager.setActive({
          groupId: s,
          tabId: t
        }), this.panes.tilingManager.setFocusedPanel(s), r();
        return;
      }
      const o = e?.paneId ?? this.panes.getActiveGroupId();
      this._pushConversationTab(t, {
        groupId: o,
        activate: !0
      }), this.panes.tilingManager.setFocusedPanel(o), r();
    }
    _defaultPermanenceFor(t, e) {
      return t === this.projectAgentId || e || this.profile.openState.getOpenSubagentIds(this.projectAgentId).includes(t) ? "permanent" : "temporary";
    }
    _openTemporaryConversation(t, e) {
      this.markConversationRead(t);
      const n = !this.profile.openState.getOpenSubagentIds(this.projectAgentId).includes(t);
      this.ensureParentTab(), this._openTemporaryTab({
        tabId: t,
        paneId: this.manager.findGroupIdForTab(t) ?? e?.paneId ?? this.panes.getActiveGroupId(),
        pushTemporaryTab: (i, r) => this._pushConversationTab(t, {
          groupId: i,
          activate: !0,
          targetIndex: r,
          permanence: "temporary"
        })
      }), e?.source !== void 0 && this.trackThreadOpened(t, e.source, !1, n);
    }
    _openTemporaryTab(t) {
      const {
          tabId: e,
          paneId: n
        } = t,
        i = this.manager.getGroup(n)?.tabs ?? [],
        r = Atc({
          tabs: i,
          isTarget: s => s.id === e,
          isTemporary: X$n
        });
      switch (r.kind) {
        case "reveal-existing":
          this.manager.setActive({
            groupId: n,
            tabId: e
          });
          break;
        case "replace":
          {
            const s = i.findIndex(o => o.id === r.evictTabId);
            this.runTabReconciliation(() => {
              this.manager.closeTabs({
                groupId: n,
                tabIds: [r.evictTabId],
                force: !0
              });
            }), t.pushTemporaryTab(n, s);
            break;
          }
        case "append":
          t.pushTemporaryTab(n, void 0);
          break;
        default:
          QL(r, "Unexpected temporary tab placement");
      }
      this.panes.tilingManager.setFocusedPanel(n);
    }
    pinConversationTab(t) {
      const e = this.manager.findGroupIdForTab(t);
      if (e === void 0) return;
      const n = this.manager.getTab({
        groupId: e,
        tabId: t
      });
      n === void 0 || !X$n(n) || (this.manager.replace({
        groupId: e,
        tabId: t,
        kind: "conversation",
        props: {
          agentId: n.props.agentId
        }
      }), this.profile.openState.open({
        parentAgentId: this.projectAgentId,
        subagentId: n.props.agentId
      }));
    }
    _pinOnUserMove(t) {
      this.pinConversationTab(t), this._persistNow();
    }
    dropConversation(t, e, n) {
      t !== this.projectAgentId && this.profile.openState.open({
        parentAgentId: this.projectAgentId,
        subagentId: t
      });
      const i = this.manager.getGroup(e) !== void 0 ? e : this.panes.getActiveGroupId(),
        r = this.manager.findGroupIdForTab(t);
      if (n === "center") {
        r === void 0 ? this._pushConversationTab(t, {
          groupId: i,
          activate: !0,
          targetIndex: this.manager.getGroup(i)?.tabs.length
        }) : (this.panes.transferTabToPane({
          paneId: i,
          tabId: t,
          activate: !0
        }), this.manager.setActive({
          groupId: i,
          tabId: t
        })), this.panes.tilingManager.setFocusedPanel(i);
        return;
      }
      r === void 0 && this._pushConversationTab(t, {
        groupId: i,
        activate: !1
      }), this._splitPaneAndActivateConversation({
        paneId: i,
        agentId: t,
        zone: n
      });
    }
    _activatePlacedConversation(t) {
      const e = this.manager.findGroupIdForTab(t);
      e !== void 0 && (this.manager.setActive({
        groupId: e,
        tabId: t
      }), this.panes.tilingManager.setFocusedPanel(e));
    }
    _splitPaneAndActivateConversation({
      paneId: t,
      agentId: e,
      zone: n
    }) {
      this.beginPaneDrop({
        kind: "split",
        direction: n === "left" || n === "right" ? "horizontal" : "vertical"
      });
      try {
        this.panes.splitPaneWithTab({
          targetPaneId: t,
          zone: n,
          tabId: e
        });
      } finally {
        this.endPaneDrop();
      }
      this._activatePlacedConversation(e);
    }
    _openBesideProjectMain(t) {
      this.ensureParentTab();
      const e = this.manager.findGroupIdForTab(this.projectAgentId) ?? Nmt,
        n = iBi(this.panes.tilingManager.root, e);
      if (n === void 0) {
        const r = this.manager.findGroupIdForTab(t);
        r === void 0 ? this._pushConversationTab(t, {
          groupId: e,
          activate: !1
        }) : r !== e && this._runProgrammaticTransfer(() => this.panes.transferTabToPane({
          paneId: e,
          tabId: t,
          activate: !1
        })), this._runProgrammaticTransfer(() => this.panes.splitPaneWithTab({
          targetPaneId: e,
          zone: "right",
          tabId: t
        })), this._activatePlacedConversation(t);
        return;
      }
      const i = this.manager.findGroupIdForTab(t);
      if (i === n) {
        this.manager.setActive({
          groupId: n,
          tabId: t
        }), this.panes.tilingManager.setFocusedPanel(n);
        return;
      }
      if (i !== void 0) {
        this._runProgrammaticTransfer(() => this.panes.transferTabToPane({
          paneId: n,
          tabId: t,
          activate: !0
        }));
        return;
      }
      this._pushConversationTab(t, {
        groupId: n,
        activate: !0
      }), this.panes.tilingManager.setFocusedPanel(n);
    }
    _openInCurrentPane(t) {
      const e = this.panes.getActiveGroupId(),
        n = this.manager.findGroupIdForTab(t);
      if (n === e) {
        this.manager.setActive({
          groupId: e,
          tabId: t
        }), this.panes.tilingManager.setFocusedPanel(e);
        return;
      }
      if (n !== void 0) {
        this.manager.setActive({
          groupId: n,
          tabId: t
        }), this.panes.tilingManager.setFocusedPanel(n);
        return;
      }
      this._pushConversationTab(t, {
        groupId: e,
        activate: !0
      }), this.panes.tilingManager.setFocusedPanel(e);
    }
    async _createThread() {
      if (!this.profile.canCreateThreads) return;
      const t = await this._deps.agentRepositoryService.createProjectSubagent(this.projectAgentId);
      if (this._disposed) {
        this._deps.agentRepositoryService.discardSubagentIfEmpty(t).catch(Sr);
        return;
      }
      return this._attached ? {
        subagentId: t,
        attached: !0
      } : (this.profile.openState.open({
        parentAgentId: this.projectAgentId,
        subagentId: t
      }), this._pendingDetachedActivationId = t, {
        subagentId: t,
        attached: !1
      });
    }
    async createThread(t) {
      const e = await this._createThread();
      return e?.attached && this.openConversation(e.subagentId, {
        paneId: t?.paneId,
        permanence: "permanent"
      }), e !== void 0 && t?.source !== void 0 && this._trackThreadCreated({
        threadId: e.subagentId,
        threadKind: "plain",
        source: t.source
      }), e?.subagentId;
    }
    async splitActivePaneWithNewThread(t, e) {
      const n = await this._createThread();
      if (!n?.attached) return n !== void 0 && this._trackThreadCreated({
        threadId: n.subagentId,
        threadKind: "plain",
        source: e
      }), n?.subagentId;
      const {
          subagentId: i
        } = n,
        r = this.panes.getActiveGroupId();
      return this.profile.openState.open({
        parentAgentId: this.projectAgentId,
        subagentId: i
      }), this._pushConversationTab(i, {
        groupId: r,
        activate: !1
      }), this._splitPaneAndActivateConversation({
        paneId: r,
        agentId: i,
        zone: t === "horizontal" ? "right" : "bottom"
      }), this._trackThreadCreated({
        threadId: i,
        threadKind: "plain",
        source: e
      }), i;
    }
    _storageKey() {
      return `${this.profile.storageKeyPrefix}${this.projectAgentId}`;
    }
    _restore() {
      const t = WLI(this._deps.storageService, this._storageKey());
      this._persistedTabIds = t?.tabAgentIds ?? [];
      const e = this.profile.getRestorableIds();
      for (const s of this._persistedTabIds) e.has(s) && this.ensureConversationTab(s);
      this.ensureParentTab();
      const n = t?.panels;
      this.panes.initializeFromPersisted(n);
      const i = t?.activeTabId;
      if (i !== void 0) {
        const s = this.manager.findGroupIdForTab(i);
        s !== void 0 && this.manager.setActive({
          groupId: s,
          tabId: i
        });
      }
      const r = this.panes.tilingManager.focusedPanelId;
      for (const s of this.panes.tilingManager.getPanelIds()) {
        const o = this.manager.getGroup(s);
        o !== void 0 && o.activeTabId === null && o.ensureActiveTab();
      }
      r !== null && this.panes.tilingManager.setFocusedPanel(r);
    }
    _schedulePersist() {
      this._disposed || this._persistTimer !== void 0 || (this._persistTimer = setTimeout(() => {
        this._persistTimer = void 0, this._persistNow();
      }, QLI));
    }
    _persistNow() {
      if (this._reconcilingTabs) return;
      const t = this.manager.getGroup(this.panes.getActiveGroupId()),
        e = this.panes.getTabsInPaneOrder().filter(s => !X$n(s)),
        n = new Set(this.profile.openState.getOpenSubagentIds(this.projectAgentId));
      n.add(this.projectAgentId);
      const i = zLI({
        persistedTabAgentIds: this._persistedTabIds,
        currentTabAgentIds: e.map(s => s.id),
        retainIds: n
      });
      this._persistedTabIds = i;
      const r = t?.activeTabId ?? void 0;
      GLI(this._deps.storageService, this._storageKey(), {
        version: 1,
        tabAgentIds: i,
        activeTabId: r !== void 0 && i.includes(r) ? r : void 0,
        panels: this.panes.buildPersistedPanels()
      });
    }
  },
  eOI = 12,
  tOI = 24,
  mue = new Map();
function IBb({
  keepAgentId: t,
  limit: e,
  isEvictable: n
}) {
  for (const [i, r] of mue) {
    if (mue.size <= e) return;
    i !== t && !r.isAttached && !r.hasMountedSurface && n(r) && (r.dispose(), mue.delete(i));
  }
}
function nOI(t) {
  return t.isAttached || t.hasMountedSurface || mue.get(t.projectAgentId) !== t ? !1 : (mue.delete(t.projectAgentId), t.dispose(), !0);
}
function xBb(t, e, n = Gnu({
  rootAgentId: t,
  deps: e
})) {
  const i = mue.get(t);
  i !== void 0 && i.profile.isProject !== n.isProject && (i.dispose(), mue.delete(t));
  const r = mue.get(t) ?? new JLI(t, e, n);
  return mue.delete(t), mue.set(t, r), IBb({
    keepAgentId: t,
    limit: eOI,
    isEvictable: s => !s.manager.getAllTabs().some(X$n)
  }), IBb({
    keepAgentId: t,
    limit: tOI,
    isEvictable: () => !0
  }), r;
}
function uZi(t) {
  return mue.get(t);
}
function iOI(t) {
  for (const e of mue.values()) if (e.isAttached && e.requestPromptFocus(t)) return !0;
  return !1;
}
function rOI({
  editorPanelFocused: t,
  terminalFocused: e,
  instance: n,
  direction: i
}) {
  return t || e || n === void 0 || !n.isAttached || n.isPanelCovered ? !1 : i === 1 ? n.activateNextConversation() : n.activatePreviousConversation();
}
var _Js;
function ABb(t, e = "restore-last-active") {
  const n = Z$n({
    projectAgentId: t,
    agentId: t,
    queueIfDetached: e === "open-coordinator"
  });
  return n !== "opened" && e === "restore-last-active" && RBb(t), n === "opened";
}
function RBb(t) {
  if (_Js?.projectAgentId !== t) return;
  const e = _Js;
  return _Js = void 0, e;
}
function Z$n(t) {
  const e = uZi(t.projectAgentId);
  return e?.isAttached === !0 ? (e.openConversation(t.agentId, {
    forceSplit: t.forceSplit === !0,
    focusPrompt: t.focusPrompt === !0,
    ...(t.source !== void 0 ? {
      source: t.source
    } : {}),
    ...(t.permanence !== void 0 ? {
      permanence: t.permanence
    } : {})
  }), "opened") : t.queueIfDetached !== !0 ? "unhandled" : (_Js = {
    projectAgentId: t.projectAgentId,
    agentId: t.agentId,
    forceSplit: t.forceSplit === !0,
    ...(t.permanence !== void 0 ? {
      permanence: t.permanence
    } : {}),
    opensWithoutDurableOpen: t.opensWithoutDurableOpen === !0
  }, "queued");
}
function sOI({
  panesRootAgentId: t,
  renderedPanesRootAgentId: e,
  agentId: n,
  forceSplit: i,
  permanence: r
}) {
  const s = t === e,
    o = Z$n({
      projectAgentId: t,
      agentId: n,
      forceSplit: i,
      queueIfDetached: s || r === "temporary",
      opensWithoutDurableOpen: !0,
      permanence: r
    });
  return o === "opened" || o === "queued" && s;
}
function oOI(t) {
  const e = mue.get(t);
  if (e?.isAttached) return e.getActiveConversationId();
}
Vt0(oOI), iqw(t => mue.get(t)?.getActiveConversationId()), E(), E(), Rt(), mp(), bi(), xS(), zx(), AJt(), Hl(), ul(), O_(), oS(), gv(), Ss(), s_(), Rs(), Bh(), F_(), Av(), Bm(), o5n();
import { c as J$n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as aOI, memo as lOI, Suspense as cOI, useEffect as Aon, useLayoutEffect as uOI, useRef as PBb, useState as VQe, useSyncExternalStore as dOI } from "./react-runtime/react/esm-index-production.js";
E(), Ns(), uP();
function qnu() {
  const t = Ut.__glassHillclimb;
  if (t) return t;
  const e = {
    agentPanelMounts: 0,
    lastSelectAgentId: void 0,
    lastSelectStartedAt: void 0,
    lastSelectPresentedAt: void 0
  };
  return Ut.__glassHillclimb = e, e;
}
function hOI() {
  const t = qnu();
  t.agentPanelMounts += 1, ad("code/glass/agentPanelMount");
}
function pOI(t) {
  const e = qnu();
  e.lastSelectAgentId = t, e.lastSelectStartedAt = Ut.performance.now(), e.lastSelectPresentedAt = void 0, ad("code/glass/willSelectAgent");
}
function mOI(t) {
  const e = qnu();
  e.lastSelectAgentId === t && e.lastSelectPresentedAt === void 0 && (e.lastSelectPresentedAt = Ut.performance.now(), ad("code/glass/didPresentSelectedAgent"));
}
E(), oS(), E(), Hu(), oS(), ZB(), eRn();
function Ron(t) {
  return t === "new-agent" || t === "new-project";
}
function fOI({
  showsAgentSelector: t,
  selectedAgentStatus: e,
  selectedAgentId: n,
  hasAgentReference: i,
  hasSelectedDraftAgent: r,
  activeSidebarAction: s,
  skipPersistAdopt: o = !1
}) {
  return s === "main-bot" ? "main-bot" : t ? o || Ron(s) ? "empty-state" : e === "loading" ? "loading" : e === "error" ? "error" : i && !r ? "agent" : !n || r ? "empty-state" : "sidebar-placeholder" : "sidebar-placeholder";
}
function gOI({
  isTilesetModeActive: t,
  panelViewMode: e,
  skipPersistAdopt: n = !1,
  hasStandaloneTilesetManager: i = !1
}) {
  return e === "sidebar-placeholder" || e === "main-bot" || n ? !1 : t ? !0 : i && (e === "agent" || e === "loading");
}
function vOI({
  selectedAgentId: t,
  isProjectConversation: e
}) {
  return t === void 0 || lN(t) ? !1 : !e;
}
function znu(t) {
  return t === "agent" || t === "loading" || t === "error";
}
function _OI({
  panelViewMode: t,
  hasAutomationRunOrigin: e,
  automationRunLookupPending: n,
  hasLocalScheduledTaskRunOrigin: i
}) {
  return znu(t) && (e || n || i);
}
function bOI(t, e) {
  return t === void 0 || y1(t) || jf(t) ? !1 : !(e.automationRuns && t.cloudSource === Ll.AUTOMATIONS || e.localScheduledTaskRuns && t.createdFromLocalScheduledTask !== void 0);
}
function yOI({
  hasConversationParent: t,
  projectPanesActive: e,
  isTilesetModeActive: n,
  showsRunBreadcrumb: i,
  panelViewMode: r
}) {
  return !t || n || i && !e ? !1 : r === "agent" || r === "loading" || r === "error";
}
function SOI({
  hasTiledConversation: t,
  hasConversationPanes: e,
  hasSelectedAgent: n
}) {
  return t ? "tiled" : e ? "panes" : n ? "keep-alive-pool" : "loading";
}
function kOI({
  editorPanelFullscreen: t,
  editorPanelFullscreenAgentId: e,
  fullscreenDraftAgentId: n,
  activeSidebarAction: i,
  selectedAgentId: r,
  skipPersistAdopt: s = !1
}) {
  return !t || i === "main-bot" ? !0 : n !== void 0 && n === e ? !1 : s || Ron(i) ? !0 : r === void 0 || lN(r);
}
function wOI({
  activeSidebarAction: t,
  sidebarEditorPanelType: e
}) {
  return t !== "main-bot" || e === "main-bot";
}
function COI({
  conversationPanesActive: t,
  focusedPaneShowsSubagent: e,
  focusedPaneAgentReference: n,
  displayedConversationAgentReference: i
}) {
  return t ? e ? n : n ?? i : i;
}
function TOI({
  isTilesetModeActive: t,
  projectPanesActive: e,
  conversationTitleStripActive: n = !1,
  panelViewMode: i
}) {
  return !(t || i === "main-bot" || (e || n) && i !== "sidebar-placeholder");
}
function EOI({
  activeSidebarAction: t
}) {
  return t === "settings";
}
var bJs = !1;
function IOI(t) {
  bJs = !0, t?.markSkipPersistAdopt();
}
function Pon(t) {
  return bJs || t?.hasSkipPersistAdopt() === !0;
}
function MBb(t) {
  const e = bJs;
  bJs = !1;
  const n = t?.consumeSkipPersistAdopt() === !0;
  return e || n;
}
function dZi(t) {
  return t !== void 0 && t !== uh;
}
function xOI({
  persistActiveAgentId: t,
  activeSidebarAction: e,
  skipPersistAdopt: n
}) {
  return n ? "new-agent-chrome" : Ron(e) ? "skip" : dZi(t) ? "adopt" : "wait";
}
function AOI(t) {
  const e = t?.surface;
  return e === "sidebar" || e === "command" || e === "deeplink" || e === "new-agent" || e === "handoff";
}
function ROI({
  persistActiveAgentId: t,
  lastRealAgentId: e
}) {
  if (dZi(t)) return t;
  if (dZi(e)) return e;
}
function DBb(t, e, n) {
  if (!dZi(t)) return !1;
  const i = e?.surface;
  return i === "window-initial" || i === "mirror" ? !0 : AOI(e) ? !1 : n !== void 0 && t === n;
}
function POI(t, e, n) {
  return dZi(t) && !DBb(t, e, n);
}
function MOI({
  agentId: t,
  origin: e,
  skipPersistAdopt: n,
  preserveSidebarAction: i,
  restoreAgentId: r
}) {
  return i === !0 ? !0 : n && DBb(t, e, r);
}
ZWi(), o6(), t1e(), k1(), E(), Dw();
import { c as DOI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), vb();
var NBb = "glass_convert_cloud_agent_to_project_child";
function LBb(t) {
  return t.source === "cloud" && t.isProject?.value !== !0 && !t.subagentParentId?.trim() && !t.isArchived.value && !gpl(t.targetEnvironment);
}