var PZb = 250,
  E2x = 150,
  jlu = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      super(), this._experimentService = a, this._onDidChange = this._register(new Ze()), this._onDidDecideEditorPanelVisibilityForAgent = this._register(new Ze()), this._onDidChangeEditorPanelByUserNavigation = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.onDidDecideEditorPanelVisibilityForAgent = this._onDidDecideEditorPanelVisibilityForAgent.event, this.onDidChangeEditorPanelByUserNavigation = this._onDidChangeEditorPanelByUserNavigation.event, this._sidebarOverlayMode = !1, this._editorPanelDisallowed = !1, this._forceSidebarVisible = !1, this._routeForceSidebarVisible = !1, this._landingAheadOfRoute = !1, this._sidebarAutoHidden = !1, this._editorPanelAutoHidden = !1, this._editorPanelOpenedAtWidth = void 0, this._settingsActive = !1, this._overlaySidebarVisible = void 0, this._sidebarPeek = "closed", this._sidebarPeekTimeout = this._register(new ei()), this._editorPanelPendingResize = !1, this._editorPanelWindowResizeInFlight = !1, this._centerPanelFixedWidth = void 0, this._frozenIsNarrow = null, this._windowWidthBeforeEditorPanelGrow = null, this._editorPanelProgrammaticResizeTargetWidth = null, this._overlayExitTimeout = this._register(new ei()), this._storageService = t, this._hostService = e, this._logService = n, this._analyticsService = r, this._keybindingRouterService = s, this._glassActiveAgentService = i, this._agentRepositoryService = o, this._editorPanelVisibilityAgentId = i.getActiveAgentId() ?? uh, this._sidebarVisible = this._readBool({
        key: Uh.SIDEBAR_VISIBLE,
        defaultValue: !0
      }), this._globalEditorPanelIntent = this._readEditorPanelVisibilityIntent({
        scope: "global"
      }), this._logicalEditorPanelVisible = kQ.pickNewer(this._globalEditorPanelIntent, this._readEditorPanelVisibilityIntent({
        scope: "local",
        agentId: this._editorPanelVisibilityAgentId
      })).visible;
      const l = this._readNumber({
        key: Dye.storageKey,
        defaultValue: Dye.defaultPx,
        validate: u => Number.isFinite(u) && u > 0
      });
      this._storedSidebarWidth = Math.min(Dye.maxPx, Math.max(Dye.minPx, l)), this._editorPanelRatio = this._readNumber({
        key: Rme.storageKey,
        defaultValue: Rme.defaultRatio,
        validate: u => u > 0 && u < 1
      }), this._editorPanelFullscreenPreference = this._readEditorPanelFullscreenForAgent(this._editorPanelVisibilityAgentId), this._fullscreenPromptHidden = this._readBool({
        key: Uh.EDITOR_PANEL_FULLSCREEN_PROMPT_HIDDEN,
        defaultValue: !1
      }), this._prevViewportWidth = Ut.innerWidth, this._snapshot = this._buildSnapshot(), this._reconcileOverlayMode();
      const c = () => this._onViewportResize();
      Ut.addEventListener("resize", c), this._register({
        dispose: () => Ut.removeEventListener("resize", c)
      }), this._register(Zde(u => {
        u === fD(Ut) && (TY(Ut) || this._onViewportResize({
          allowAutoHide: !0
        }));
      })), this._register(s.onDidReceiveUnclaimedEscape(() => {
        this._snapshot.editorPanelFullscreen ? this.setEditorPanelFullscreen(!1, {
          entrypoint: "command"
        }) : this.toggleEditorPanelByUserIntent();
      }));
    }
    getLastEditorPanelVisibilityDecision() {
      return this._lastEditorPanelVisibilityDecision;
    }
    getSnapshot() {
      return this._snapshot;
    }
    get _editorPanelVisible() {
      return this._logicalEditorPanelVisible && !this._editorPanelDisallowed;
    }
    get _dockedSidebarVisible() {
      return this._sidebarVisible || this._forceSidebarVisible;
    }
    _isOverlaySidebarWorld() {
      return this._calculateLayout({
        sidebarVisible: !0,
        currentOverlayMode: !1
      }).sidebarOverlayMode;
    }
    get _effectiveSidebarVisible() {
      return this._forceSidebarVisible && this._overlaySidebarVisible !== void 0 && this._isOverlaySidebarWorld() ? this._overlaySidebarVisible : this._dockedSidebarVisible;
    }
    get _usesTemporaryOverlaySidebarState() {
      return this._forceSidebarVisible && (this._sidebarOverlayMode || this._isOverlaySidebarWorld());
    }
    get _editorPanelFullscreen() {
      return this._isEditorPanelFullscreenAvailable() && this._editorPanelFullscreenPreference;
    }
    get _editorPanelFullscreenShown() {
      return this._editorPanelFullscreen && this._editorPanelVisible;
    }
    _getMaxLeftSidebarWidth() {
      return Y8e.clampStoredPaneSize(Pq.docked, Y8e.getMaxPaneSize(Pq.docked, this._getSidebarBoundsContext()));
    }
    _clampSidebarResizeWidth(t) {
      return Y8e.clampStoredPaneSize(Pq.docked, Y8e.clampPaneSize(Pq.docked, t, this._getSidebarBoundsContext()));
    }
    _getEffectiveDockedSidebarWidth(t) {
      return Y8e.getEffectivePaneSize({
        storedSize: t,
        visible: this._effectiveSidebarVisible,
        overlayMode: this._sidebarOverlayMode
      });
    }
    _getEditorPanelAvailableSpace(t) {
      return this._spaceBesideSidebar({
        dockedSidebarWidth: this._getEffectiveDockedSidebarWidth(t),
        editorPanelVisible: !0
      });
    }
    _getMaxEditorPanelWidth(t) {
      return Y8e.getMaxPaneSize(Pq.ratio, this._getEditorPanelBoundsContext(t));
    }
    _getSidebarBoundsContext() {
      return {
        viewportSize: this._paneViewport({
          dockedSidebarWidth: this._storedSidebarWidth,
          editorPanelVisible: this._editorPanelVisible
        }),
        activePaneNames: this._editorPanelVisible ? [Pq.docked, Pq.fill, Pq.ratio] : [Pq.docked, Pq.fill]
      };
    }
    _getEditorPanelBoundsContext(t) {
      return {
        viewportSize: this._getEditorPanelAvailableSpace(t),
        activePaneNames: [Pq.fill, Pq.ratio]
      };
    }
    _buildSnapshot() {
      const t = this._calculateLayout(),
        e = this._getMaxLeftSidebarWidth(),
        n = this._getMaxEditorPanelWidth(t.leftSidebarWidth),
        i = this._editorPanelFullscreenShown,
        r = i ? this._getEditorPanelAvailableSpace(t.leftSidebarWidth) : t.editorPanelWidth,
        s = i ? r < RZb : t.isNarrow,
        o = this._editorPanelPendingResize && this._frozenIsNarrow !== null ? this._frozenIsNarrow : s;
      return {
        sidebarVisible: this._effectiveSidebarVisible,
        sidebarAutoHidden: this._sidebarAutoHidden,
        sidebarOverlayMode: this._sidebarOverlayMode,
        sidebarPeek: this._sidebarPeek,
        editorPanelVisible: this._editorPanelVisible,
        editorPanelAutoHidden: this._editorPanelAutoHidden,
        editorPanelDisallowed: this._editorPanelDisallowed,
        editorPanelFullscreen: i,
        editorPanelFullscreenAgentId: i ? this._editorPanelVisibilityAgentId : void 0,
        editorPanelFullscreenAllowed: this._isEditorPanelFullscreenAvailable(),
        fullscreenPromptHidden: this._fullscreenPromptHidden,
        leftSidebarWidth: t.leftSidebarWidth,
        maxLeftSidebarWidth: e,
        editorPanelWidth: r,
        maxEditorPanelWidth: n,
        isNarrow: o,
        editorPanelPendingResize: this._editorPanelPendingResize,
        centerPanelFixedWidth: this._centerPanelFixedWidth,
        historyLanding: this._historyLanding !== void 0,
        historyLandingHidesEditorPanel: this._historyLanding?.hidesEditorPanel === !0
      };
    }
    _isEditorPanelFullscreenAvailable() {
      return !this._settingsActive;
    }
    _recomputeAndEmit() {
      this._effectiveSidebarVisible && (this._overlayExitTimeout.clear(), this._sidebarPeekTimeout.clear(), this._sidebarPeek = "closed");
      const t = this._buildSnapshot();
      this._snapshot = t, this._keybindingRouterService.setContext(zys.key, t.sidebarVisible), this._keybindingRouterService.setContext(u7.key, t.editorPanelVisible), this._keybindingRouterService.setContext(zXt.key, t.editorPanelFullscreen), this._keybindingRouterService.setContext(VDi.key, this._isEditorPanelFullscreenAvailable()), this._onDidChange.fire(t);
    }
    _reconcileOverlayMode({
      allowAutoHide: t = !0
    } = {}) {
      this._recomputeAndEmit();
      const e = this._calculateLayout(),
        n = e.sidebarOverlayMode !== this._sidebarOverlayMode,
        i = t && (e.shouldHideEditorPanel || e.shouldHideSidebar);
      (n || i) && (this._applyResponsiveLayoutChanges(e, t), this._recomputeAndEmit());
    }
    _applyResponsiveLayoutChanges(t, e = !0) {
      e && (t.shouldHideEditorPanel && this._editorPanelVisible && !this._editorPanelFullscreen && !(this._isEditorPanelOpenStanding() && this._keepOpenedEditorPanelInView()) && this._autoHideEditorPanel(), !this._forceSidebarVisible && t.shouldHideSidebar && this._effectiveSidebarVisible && this._autoHideSidebar()), t.sidebarOverlayMode !== this._sidebarOverlayMode && (!t.sidebarOverlayMode && this._sidebarOverlayMode && !this._effectiveSidebarVisible ? this._overlayExitTimeout.value = $l(() => {
        this._sidebarOverlayMode = !1, this._clearOverlaySidebarVisibilityAfterExitOverlayMode(), this._recomputeAndEmit();
      }, PZb) : (this._overlayExitTimeout.clear(), t.sidebarOverlayMode && !this._sidebarOverlayMode && (this._forceSidebarVisible ? this._overlaySidebarVisible = this._effectiveSidebarVisible : this._effectiveSidebarVisible && this._autoHideSidebar()), !t.sidebarOverlayMode && this._sidebarOverlayMode && this._clearOverlaySidebarVisibilityAfterExitOverlayMode(), this._sidebarOverlayMode = t.sidebarOverlayMode));
    }
    _onViewportResize(t) {
      const e = Ut.innerWidth,
        n = this._prevViewportWidth;
      this._prevViewportWidth = e;
      const i = this._editorPanelProgrammaticResizeTargetWidth;
      i !== null && e === i ? (this._editorPanelProgrammaticResizeTargetWidth = null, this._floatingPanels && (this._frozenIsNarrow = null, this._centerPanelFixedWidth = void 0, this._editorPanelPendingResize = !1)) : e !== n && !this._editorPanelWindowResizeInFlight && (this._windowWidthBeforeEditorPanelGrow = null, this._editorPanelProgrammaticResizeTargetWidth = null, this._editorPanelWidthBeforeSidebarShow = void 0), this._maybeRestoreAutoHiddenSidebar(Ut.innerWidth), this._maybeRestoreAutoHiddenEditorPanel(Ut.innerWidth);
      const s = this._calculateLayout(),
        o = e < n,
        a = t?.allowAutoHide ?? o;
      this._applyResponsiveLayoutChanges(s, a), this._recomputeAndEmit();
    }
    _clearOverlaySidebarVisibilityAfterExitOverlayMode() {
      this._forceSidebarVisible && (this._overlaySidebarVisible = void 0);
    }
    _readBool({
      key: t,
      defaultValue: e
    }) {
      const n = this._storageService.get(t, qo.APPLICATION);
      if (n === void 0) return e;
      try {
        const i = JSON.parse(n);
        return typeof i == "boolean" ? i : e;
      } catch {
        return e;
      }
    }
    _writeBool({
      key: t,
      value: e
    }) {
      this._storageService.store(t, JSON.stringify(e), qo.APPLICATION, qg.USER);
    }
    _writeEditorPanelVisibilityIntent(t) {
      const e = t.agentId === void 0 ? Uh.EDITOR_PANEL_VISIBILITY_GLOBAL : cog(t.agentId);
      this._storageService.store(e, t.intent.toStorageString(), qo.APPLICATION, qg.USER);
    }
    _readEditorPanelVisibilityIntent(t) {
      switch (t.scope) {
        case "global":
          {
            const e = this._storageService.get(Uh.EDITOR_PANEL_VISIBILITY_GLOBAL, qo.APPLICATION);
            return kQ.fromStorage(e);
          }
        case "local":
          {
            const {
              agentId: e
            } = t;
            if (!e) return kQ.defaultIntent;
            const n = this._storageService.get(cog(e), qo.APPLICATION);
            if (n !== void 0 && n !== "") return kQ.fromStorage(n);
            const i = this._storageService.get(yx0(e), qo.APPLICATION);
            return kQ.parseFromLegacyRightPaneBoolean(i, this._globalEditorPanelIntent.updatedAtMs) ?? kQ.defaultIntent;
          }
        default:
          {
            const e = t;
            throw new Error(`Unhandled read editor panel visibility intent scope: ${e}`);
          }
      }
    }
    _readEditorPanelFullscreenForAgent(t) {
      const e = this._readBool({
        key: Uh.EDITOR_PANEL_FULLSCREEN,
        defaultValue: !1
      });
      return this._readBool({
        key: RRl(t ?? uh),
        defaultValue: e
      });
    }
    _writeEditorPanelFullscreenForAgent(t, e) {
      this._writeBool({
        key: RRl(t ?? uh),
        value: e
      });
    }
    _hasPersistedEditorPanelFullscreenForAgent(t) {
      const e = this._storageService.get(RRl(t), qo.APPLICATION);
      return e !== void 0 && e !== "";
    }
    _syncEditorPanelFullscreenForAgent(t) {
      this._editorPanelFullscreenPreference = this._readEditorPanelFullscreenForAgent(t);
    }
    _editorPanelIntentSnapshot(t) {
      return {
        visible: t.visible,
        updatedAtMs: t.updatedAtMs
      };
    }
    _readNumber({
      key: t,
      defaultValue: e,
      validate: n
    }) {
      const i = this._storageService.getNumber(t, qo.APPLICATION);
      return i === void 0 || n && !n(i) ? e : i;
    }
    _writeNumber({
      key: t,
      value: e
    }) {
      this._storageService.store(t, e, qo.APPLICATION, qg.USER);
    }
    _setSidebarVisible(t) {
      this._sidebarAutoHidden = !1, this._sidebarVisible = t, this._writeBool({
        key: Uh.SIDEBAR_VISIBLE,
        value: t
      });
    }
    _autoHideSidebar() {
      this._sidebarVisible = !1, this._sidebarAutoHidden = !0;
    }
    _maybeRestoreAutoHiddenSidebar(t) {
      if (!this._sidebarAutoHidden || this._sidebarVisible || this._forceSidebarVisible) return;
      const e = this._calculateLayout({
        sidebarVisible: !0,
        currentOverlayMode: !1
      }, t);
      e.shouldHideSidebar || e.sidebarOverlayMode || e.shouldHideEditorPanel && this._editorPanelVisible && !this._editorPanelFullscreen && this._isEditorPanelOpenStanding() || (this._sidebarAutoHidden = !1, this._sidebarVisible = !0, this._sidebarOverlayMode && (this._overlayExitTimeout.clear(), this._clearOverlaySidebarVisibilityAfterExitOverlayMode(), this._sidebarOverlayMode = !1));
    }
    _autoHideEditorPanel() {
      this._logicalEditorPanelVisible = !1, this._editorPanelAutoHidden = !0, this._editorPanelOpenedAtWidth = void 0;
    }
    _isEditorPanelOpenStanding() {
      return this._editorPanelOpenedAtWidth !== void 0 && Ut.innerWidth >= this._editorPanelOpenedAtWidth;
    }
    _keepOpenedEditorPanelInView() {
      return this._canSidebarMakeRoomForEditorPanel() ? (this._autoHideSidebar(), !0) : this._isEditorPanelFullscreenAvailable() ? (this._editorPanelFullscreenPreference = !0, this._writeEditorPanelFullscreenForAgent(this._editorPanelVisibilityAgentId, !0), this._trackEditorPanelFullscreenToggled({
        fullscreen: !0,
        entrypoint: "service",
        wasEditorPanelVisible: !0
      }), !0) : !1;
    }
    _canSidebarMakeRoomForEditorPanel() {
      return this._forceSidebarVisible || !this._effectiveSidebarVisible || this._sidebarOverlayMode ? !1 : !this._calculateLayout({
        sidebarVisible: !1,
        editorPanelVisible: !0,
        currentOverlayMode: !1
      }).shouldHideEditorPanel;
    }
    _maybeRestoreAutoHiddenEditorPanel(t) {
      if (!this._editorPanelAutoHidden || this._logicalEditorPanelVisible || this._editorPanelPendingResize) return;
      const e = this._calculateLayout({
        editorPanelVisible: !0
      }, t);
      e.shouldHideEditorPanel || e.enteringOverlayMode || (this._editorPanelAutoHidden = !1, this._logicalEditorPanelVisible = !0);
    }
    _setLogicalEditorPanelVisible(t, e) {
      const n = this._logicalEditorPanelVisible;
      this._editorPanelAutoHidden = !1, this._logicalEditorPanelVisible = t, t || (this._editorPanelOpenedAtWidth = void 0);
      const i = this._editorPanelVisibilityAgentId;
      this._writeEditorPanelVisibilityIntent({
        agentId: i,
        intent: kQ.withFreshTimestamp(t)
      }), t && !n && e?.clearFullscreenOnOpen !== !1 && this._clearPersistedFullscreenForVisibilityScope(i);
    }
    _clearPersistedFullscreenForVisibilityScope(t) {
      this._editorPanelFullscreenPreference = !1, this._writeEditorPanelFullscreenForAgent(t, !1);
    }
    _trackEditorPanelFullscreenToggled({
      fullscreen: t,
      entrypoint: e,
      wasEditorPanelVisible: n
    }) {
      this._analyticsService.trackEvent("agent_layout.editor_panel_fullscreen_toggled", {
        isFullscreen: t,
        entrypoint: e,
        wasEditorPanelVisible: n
      });
    }
    _isEditorPanelVisibilityMutationBlocked() {
      return this._editorPanelDisallowed || this._editorPanelPendingResize || this._editorPanelWindowResizeInFlight;
    }
    isEditorPanelIntendedVisibleForAgent(t) {
      const e = this._readEditorPanelVisibilityIntent({
        scope: "local",
        agentId: t ?? uh
      });
      return kQ.pickNewer(this._globalEditorPanelIntent, e).visible;
    }
    toggleSidebar(t = "mouse") {
      const n = !this._effectiveSidebarVisible;
      if (!n && this._forceSidebarVisible && !this._usesTemporaryOverlaySidebarState) return;
      if (this._analyticsService.trackEvent("unified_sidebar.toggle", {
        is_visible: n,
        triggered_by: t
      }), this._usesTemporaryOverlaySidebarState) {
        this._sidebarAutoHidden = !1, this._overlaySidebarVisible = n, n && !this._sidebarOverlayMode && (this._sidebarOverlayMode = !0), this._recomputeAndEmit();
        const o = this._calculateLayout();
        o.sidebarOverlayMode !== this._sidebarOverlayMode && (this._applyResponsiveLayoutChanges(o), this._recomputeAndEmit());
        return;
      }
      const i = this._buildSnapshot(),
        r = this._panelCards;
      if (n && !this._sidebarOverlayMode) {
        const o = k2x({
          viewportWidth: Ut.innerWidth,
          paneGap: this._paneGap,
          storedSidebarWidth: this._storedSidebarWidth,
          currentEditorPanelWidth: r ? this._calculateLayout().editorPanelWidth : i.editorPanelWidth,
          editorPanelVisible: this._editorPanelVisible,
          keepEditorPanelWidth: r
        });
        switch (o.action) {
          case "setEditorPanelRatio":
            r && (this._editorPanelWidthBeforeSidebarShow = this._calculateLayout().editorPanelWidth), this._editorPanelRatio = o.newRatio;
            break;
          case "enterOverlayMode":
            this._sidebarOverlayMode = !0;
            break;
          case "none":
            break;
          default:
            {
              const a = o;
              throw new Error(`Unhandled adjustment action: ${a}`);
            }
        }
      } else if (!n && !this._sidebarOverlayMode && this._editorPanelVisible) if (r) this._keepEditorPanelWidthOnSidebarHide();else {
        const o = Ut.innerWidth,
          a = i.editorPanelWidth,
          l = a + this._storedSidebarWidth,
          c = o - VLn,
          u = Math.min(l, c);
        u > a && (this._editorPanelRatio = c5i(u, o));
      }
      this._setSidebarVisible(n), n || this._maybeRestoreAutoHiddenEditorPanel(Ut.innerWidth), this._recomputeAndEmit();
      const s = this._calculateLayout();
      s.sidebarOverlayMode !== this._sidebarOverlayMode && (this._applyResponsiveLayoutChanges(s), this._recomputeAndEmit());
    }
    setSidebarPeek(t) {
      if (t) {
        if (this._effectiveSidebarVisible || !this._floatingPanels) return;
        this._sidebarPeekTimeout.clear(), this._sidebarPeek !== "open" && (this._sidebarPeek = "open", this._recomputeAndEmit());
        return;
      }
      this._sidebarPeek === "open" && (this._sidebarPeek = "closing", this._recomputeAndEmit(), this._sidebarPeekTimeout.value = $l(() => {
        this._sidebarPeek = "closed", this._recomputeAndEmit();
      }, PZb));
    }
    releaseSidebarPeek() {
      this._sidebarPeek !== "open" || this._sidebarPeekTimeout.value !== void 0 || (this._sidebarPeekTimeout.value = $l(() => this.setSidebarPeek(!1), E2x));
    }
    toggleEditorPanelByUserIntent() {
      if (this._isEditorPanelVisibilityMutationBlocked()) return;
      const t = !this._editorPanelVisible;
      this.setEditorPanelVisibleByUserNavigation({
        source: "global-user-intent",
        visible: t
      });
    }
    setEditorPanelVisibleByUserNavigation(t) {
      const e = this._editorPanelVisible;
      this.setEditorPanelVisibility(t), this._editorPanelVisible !== e && this._onDidChangeEditorPanelByUserNavigation.fire();
    }
    setEditorPanelVisibility(t) {
      if (this._isEditorPanelVisibilityMutationBlocked()) return;
      const {
        source: e,
        visible: n
      } = t;
      switch (e) {
        case "global-user-intent":
          {
            this._pendingNewAgentDeferredClose = void 0;
            const i = kQ.withFreshTimestamp(n);
            this._globalEditorPanelIntent = i, this._writeEditorPanelVisibilityIntent({
              intent: i
            });
            const r = this._editorPanelVisibilityAgentId ?? this._glassActiveAgentService.getActiveAgentId();
            r !== void 0 && this._writeEditorPanelVisibilityIntent({
              agentId: r,
              intent: kQ.withCarriedOverTimestamp(n, i.updatedAtMs)
            });
            break;
          }
        case "local-user-intent":
          {
            const i = this._glassActiveAgentService.getActiveAgentId();
            if (i !== void 0 && (this._writeEditorPanelVisibilityIntent({
              agentId: i,
              intent: kQ.withFreshTimestamp(n)
            }), this._editorPanelVisibilityAgentId !== i)) return;
            break;
          }
        case "transient":
          break;
        default:
          {
            const i = e;
            throw new Error(`Unhandled setEditorPanelVisibility source: ${i}`);
          }
      }
      this._applyEditorPanelVisibility(n, {
        preserveFullscreen: this._panelCards && (n ? e !== "transient" : e === "global-user-intent")
      });
    }
    _applyEditorPanelVisibility(t, e) {
      if (t === this._editorPanelVisible) {
        this._editorPanelAutoHidden && !t && (this._editorPanelAutoHidden = !1, this._recomputeAndEmit());
        return;
      }
      t ? this._handleEditorPanelOpen({
        preserveFullscreenOnOpen: e?.preserveFullscreen
      }) : this._handleEditorPanelClose({
        restoreAutoHiddenSidebar: e?.restoreAutoHiddenSidebar,
        preserveFullscreen: e?.preserveFullscreen
      });
    }
    syncEditorPanelVisibilityForAgent(t) {
      const e = t ?? uh,
        n = this._editorPanelFullscreen;
      this._syncEditorPanelFullscreenForAgent(e);
      const i = this._readEditorPanelVisibilityIntent({
        scope: "local",
        agentId: e
      });
      let r;
      const s = kQ.pickNewer(this._globalEditorPanelIntent, i);
      switch (s.source) {
        case "local-user-intent":
          r = Ulu.LocalIntentNewer;
          break;
        case "global-user-intent":
          r = Ulu.GlobalIntentNewer;
          break;
        default:
          {
            const f = s.source;
            throw new Error(`Unhandled pickNewer source for editor panel visibility: ${f}`);
          }
      }
      const o = s.visible,
        a = s.source,
        l = s.source === "global-user-intent" ? kQ.withCarriedOverTimestamp(s.visible, this._globalEditorPanelIntent.updatedAtMs) : kQ.withFreshTimestamp(s.visible);
      this._writeEditorPanelVisibilityIntent({
        agentId: e,
        intent: l
      });
      const c = {
        agentId: e,
        nextVisible: o,
        reason: r,
        localIntent: this._editorPanelIntentSnapshot(i),
        globalIntent: this._editorPanelIntentSnapshot(this._globalEditorPanelIntent),
        chosenEditorPanelIntentSource: a
      };
      this._lastEditorPanelVisibilityDecision = c, this._onDidDecideEditorPanelVisibilityForAgent.fire(c);
      const u = this._logicalEditorPanelVisible !== c.nextVisible,
        d = this._editorPanelFullscreen !== n,
        h = this._editorPanelAutoHidden,
        p = this._snapshot.editorPanelFullscreenAgentId !== void 0 && this._snapshot.editorPanelFullscreenAgentId !== e;
      this._editorPanelAutoHidden = !1, this._editorPanelOpenedAtWidth = void 0, this._editorPanelVisibilityAgentId = e, this._logicalEditorPanelVisible = c.nextVisible, !(!u && !d && !h && !p) && this._reconcileOverlayMode();
    }
    persistEditorPanelVisibility(t) {
      if (!t) return;
      let e = this._logicalEditorPanelVisible || this._editorPanelAutoHidden;
      if (this._editorPanelFullscreen) {
        const n = this._readEditorPanelVisibilityIntent({
          scope: "local",
          agentId: this._editorPanelVisibilityAgentId
        });
        e = kQ.pickNewer(this._globalEditorPanelIntent, n).visible;
      }
      this._writeEditorPanelVisibilityIntent({
        agentId: t,
        intent: kQ.withFreshTimestamp(e)
      }), (t === this._editorPanelVisibilityAgentId || !this._hasPersistedEditorPanelFullscreenForAgent(t)) && this._writeEditorPanelFullscreenForAgent(t, this._editorPanelFullscreen);
    }
    clearPersistedEditorPanelFullscreenForAgent(t) {
      this._writeEditorPanelFullscreenForAgent(t, !1), t === this._editorPanelVisibilityAgentId && this._editorPanelFullscreenPreference && (this._editorPanelFullscreenPreference = !1, this._reconcileOverlayMode());
    }
    setEditorPanelVisibilityForAgent(t, e) {
      this._isEditorPanelVisibilityMutationBlocked() || (t === uh && (this._pendingNewAgentDeferredClose = void 0), this._writeEditorPanelVisibilityIntent({
        agentId: t,
        intent: kQ.withFreshTimestamp(e)
      }), this._editorPanelVisibilityAgentId === t && this._applyEditorPanelVisibility(e, {
        restoreAutoHiddenSidebar: !1
      }));
    }
    setEditorPanelVisibilityForHistoryLanding(t, e) {
      if (this._writeEditorPanelVisibilityIntent({
        agentId: t,
        intent: kQ.withFreshTimestamp(e)
      }), this._editorPanelVisibilityAgentId === t) {
        if (this._isEditorPanelVisibilityMutationBlocked()) {
          this._agentAwaitingHistoryLandingApply = t;
          return;
        }
        this._applyEditorPanelVisibility(e);
      }
    }
    _applyBlockedHistoryLanding() {
      const t = this._agentAwaitingHistoryLandingApply;
      t === void 0 || this._isEditorPanelVisibilityMutationBlocked() || (this._agentAwaitingHistoryLandingApply = void 0, t === this._editorPanelVisibilityAgentId && this._applyEditorPanelVisibility(this.isEditorPanelIntendedVisibleForAgent(t)));
    }
    computePendingEditorPanelVisibility(t) {
      const e = this._glassTabPersistenceIfWorkspaceReady(t.resolvedAgentReference),
        n = this._editorPanelVisible ? e?.getFocusedEditorPanelTabKind() ?? null : null,
        i = Dx0(n);
      return {
        shouldOpenEditorPanel: t.shouldOpenEditorPanel,
        keepPaneForFocusedTab: i,
        resolvedAgentReference: t.resolvedAgentReference
      };
    }
    syncEditorPanelVisibility(t) {
      const {
          shouldOpenEditorPanel: e,
          keepPaneForFocusedTab: n
        } = t,
        i = e || n;
      if (this._writeEditorPanelFullscreenForAgent(uh, !1), this.syncEditorPanelVisibilityForAgent(void 0), this._pendingNewAgentDeferredClose = void 0, i) this._clearPersistedFullscreenForVisibilityScope(void 0), this.setEditorPanelVisibility({
        source: "local-user-intent",
        visible: !0
      }), this._recomputeAndEmit();else {
        this.setEditorPanelVisibility({
          source: "local-user-intent",
          visible: !1
        }), this._clearPersistedFullscreenForVisibilityScope(void 0);
        const r = {};
        this._pendingNewAgentDeferredClose = r, Ut.requestAnimationFrame(() => {
          this._pendingNewAgentDeferredClose === r && (this._pendingNewAgentDeferredClose = void 0, this.setEditorPanelVisibility({
            source: "local-user-intent",
            visible: !1
          }));
        });
      }
      n && t.resolvedAgentReference && queueMicrotask(() => {
        this._runEditorPanelTabOperation(t.resolvedAgentReference, r => r.requestRefocusForActiveEditorPanelTab());
      });
    }
    syncEditorPanelDisallowed(t) {
      this._editorPanelDisallowed !== t && (this._editorPanelDisallowed = t, this._reconcileOverlayMode(), this._applyBlockedHistoryLanding());
    }
    syncForceSidebarVisible(t) {
      this._routeForceSidebarVisible = t;
      const e = this._landingAheadOfRoute;
      if (this._landingAheadOfRoute = !1, this._forceSidebarVisible === t) {
        e && this._reconcileOverlayMode();
        return;
      }
      this._applyForceSidebarVisible(t), this._reconcileOverlayMode();
    }
    beginHistoryLanding({
      forceSidebarVisible: t,
      hidesEditorPanel: e
    }) {
      if (!this._floatingPanels) return at.None;
      const n = {
        forceSidebarVisible: t,
        hidesEditorPanel: e
      };
      return this._historyLanding = n, this._forceSidebarVisible === t ? this._recomputeAndEmit() : (this._applyForceSidebarVisible(t), this._landingAheadOfRoute = !0, this._reconcileOverlayMode({
        allowAutoHide: !1
      })), On(() => {
        this._historyLanding === n && (this._historyLanding = void 0, this._landingAheadOfRoute ? (this._landingAheadOfRoute = !1, this._applyForceSidebarVisible(this._routeForceSidebarVisible), this._reconcileOverlayMode()) : this._recomputeAndEmit());
      });
    }
    _applyForceSidebarVisible(t) {
      this._forceSidebarVisible = t, t || (this._overlaySidebarVisible = void 0);
    }
    syncSettingsActive(t) {
      this._settingsActive !== t && (this._settingsActive = t, this._reconcileOverlayMode());
    }
    _glassTabPersistenceIfWorkspaceReady(t) {
      if (!t || t.isDisposed || !t.workspaceFactory) return;
      const e = t.workspaceFactory.workspace.value;
      return e ? t9(e, dh) : void 0;
    }
    _runEditorPanelTabOperation(t, e, n) {
      const i = this._glassTabPersistenceIfWorkspaceReady(t);
      try {
        i && e(i);
      } finally {
        n?.();
      }
    }
    async _handleEditorPanelOpen(t) {
      const e = this._buildSnapshot();
      if (this._editorPanelFullscreen) {
        t?.preserveFullscreenOnOpen ? (this._editorPanelAutoHidden = !1, this._logicalEditorPanelVisible = !0) : this._setLogicalEditorPanelVisible(!0), this._reconcileOverlayMode();
        return;
      }
      const n = t?.preserveFullscreenOnOpen !== !0,
        i = this._getEffectiveDockedSidebarWidth(this._storedSidebarWidth),
        r = T2x({
          viewportWidth: this._paneViewport({
            dockedSidebarWidth: i,
            editorPanelVisible: !0
          }),
          dockedSidebarWidth: i
        });
      if (r.needsResize) {
        const o = this._spaceBesideSidebar({
            dockedSidebarWidth: i,
            editorPanelVisible: !1
          }),
          a = Ut.innerWidth;
        this._setLogicalEditorPanelVisible(!0, {
          clearFullscreenOnOpen: n
        }), this._frozenIsNarrow = e.isNarrow, this._centerPanelFixedWidth = o, this._editorPanelPendingResize = !0, this._editorPanelWindowResizeInFlight = !0, this._recomputeAndEmit();
        try {
          const [l, c] = await Promise.all([this._hostService.cursorGetWindowPosition(), this._hostService.getCursorScreenPoint()]);
          if (l && c) {
            const u = c.display,
              d = u.x + u.width - l.x,
              h = Math.min(l.width + r.additionalWidth + this._paneGap, d);
            if (h > l.width) {
              const p = h - l.width;
              this._windowWidthBeforeEditorPanelGrow = l.width, this._editorPanelProgrammaticResizeTargetWidth = h;
              const f = c5i(p - this._paneGap, this._spaceBesideSidebar({
                dockedSidebarWidth: i,
                editorPanelVisible: !0,
                windowWidth: h
              }));
              this._editorPanelOpenedAtWidth = a, this._floatingPanels && (this._editorPanelRatio = f), await this._hostService.cursorPositionWindow({
                x: l.x,
                y: l.y,
                width: h,
                height: l.height
              }), this._editorPanelRatio = f;
            }
          }
        } catch (l) {
          this._logService.error("Failed to resize window for editor panel open:", l);
        } finally {
          this._frozenIsNarrow = null, this._centerPanelFixedWidth = void 0, this._editorPanelPendingResize = !1, this._editorPanelWindowResizeInFlight = !1, this._recomputeAndEmit(), this._applyBlockedHistoryLanding();
        }
        return;
      }
      this._setLogicalEditorPanelVisible(!0, {
        clearFullscreenOnOpen: n
      }), this._recomputeAndEmit();
      const s = this._calculateLayout();
      s.sidebarOverlayMode !== this._sidebarOverlayMode && (this._applyResponsiveLayoutChanges(s), this._recomputeAndEmit());
    }
    async _handleEditorPanelClose(t) {
      const e = this._buildSnapshot(),
        n = this._editorPanelFullscreenShown && t?.preserveFullscreen !== !0,
        i = this._windowWidthBeforeEditorPanelGrow,
        r = t?.restoreAutoHiddenSidebar !== !1;
      if (i === null || e.editorPanelWidth <= 0) {
        this._setLogicalEditorPanelVisible(!1), n && this._clearPersistedFullscreenForVisibilityScope(this._editorPanelVisibilityAgentId), r && this._maybeRestoreAutoHiddenSidebar(Ut.innerWidth), this._recomputeAndEmit();
        const l = this._calculateLayout();
        l.sidebarOverlayMode !== this._sidebarOverlayMode && (this._applyResponsiveLayoutChanges(l), this._recomputeAndEmit());
        return;
      }
      const s = this._getEffectiveDockedSidebarWidth(this._storedSidebarWidth),
        o = Math.max(0, Ut.innerWidth - i),
        a = this._spaceBesideSidebar({
          dockedSidebarWidth: s,
          editorPanelVisible: !1,
          windowWidth: Ut.innerWidth - o
        });
      this._setLogicalEditorPanelVisible(!1), n && this._clearPersistedFullscreenForVisibilityScope(this._editorPanelVisibilityAgentId), this._frozenIsNarrow = e.isNarrow, this._centerPanelFixedWidth = a, this._editorPanelPendingResize = !0, this._editorPanelWindowResizeInFlight = !0, this._recomputeAndEmit();
      try {
        const l = await this._hostService.cursorGetWindowPosition();
        if (l) {
          const c = VLn + s,
            u = Math.max(c, i);
          u < l.width && (this._editorPanelProgrammaticResizeTargetWidth = u, await this._hostService.cursorPositionWindow({
            x: l.x,
            y: l.y,
            width: u,
            height: l.height
          }));
        }
      } catch (l) {
        this._logService.error("Failed to resize window for editor panel close:", l);
      } finally {
        this._frozenIsNarrow = null, this._windowWidthBeforeEditorPanelGrow = null, this._centerPanelFixedWidth = void 0, this._editorPanelPendingResize = !1, this._editorPanelWindowResizeInFlight = !1, this._recomputeAndEmit(), this._applyBlockedHistoryLanding();
      }
    }
    get _floatingPanels() {
      return oVv(this._experimentService);
    }
    get _panelCards() {
      return suC(this._experimentService);
    }
    get _paneGap() {
      return this._panelCards ? Dsc : 0;
    }
    _paneViewport({
      dockedSidebarWidth: t,
      editorPanelVisible: e,
      windowWidth: n = Ut.innerWidth
    }) {
      return Y8e.paneViewportSize({
        viewportSize: n,
        dockedPaneSize: t,
        ratioPaneVisible: e,
        paneGap: this._paneGap
      });
    }
    _spaceBesideSidebar(t) {
      return this._paneViewport(t) - t.dockedSidebarWidth;
    }
    _calculateLayout(t = {}, e = Ut.innerWidth) {
      return C2x({
        storedSidebarWidth: t.storedSidebarWidth ?? this._storedSidebarWidth,
        editorPanelRatio: t.editorPanelRatio ?? this._editorPanelRatio,
        sidebarVisible: t.sidebarVisible ?? this._effectiveSidebarVisible,
        editorPanelVisible: t.editorPanelVisible ?? this._editorPanelVisible,
        currentOverlayMode: t.currentOverlayMode ?? this._sidebarOverlayMode,
        viewportWidth: e,
        paneGap: this._paneGap
      });
    }
    _keepEditorPanelWidthOnSidebarHide() {
      const t = this._spaceBesideSidebar({
          dockedSidebarWidth: 0,
          editorPanelVisible: !0
        }),
        e = Math.min(this._editorPanelWidthBeforeSidebarShow ?? this._calculateLayout().editorPanelWidth, t - VLn);
      this._editorPanelWidthBeforeSidebarShow = void 0, this._editorPanelRatio = c5i(e, t);
    }
    onLeftSidebarResize(t) {
      this._editorPanelWidthBeforeSidebarShow = void 0, this._storedSidebarWidth = this._clampSidebarResizeWidth(t), this._recomputeAndEmit();
    }
    onEditorPanelResize(t) {
      this._editorPanelWidthBeforeSidebarShow = void 0;
      const e = this._getEditorPanelBoundsContext(this._storedSidebarWidth),
        n = Y8e.clampPaneSize(Pq.ratio, t, e),
        i = e.viewportSize;
      this._editorPanelRatio = c5i(n, i), this._recomputeAndEmit();
    }
    onLeftSidebarResizeEnd(t) {
      const e = this._clampSidebarResizeWidth(t);
      this._storedSidebarWidth = e, this._writeNumber({
        key: Dye.storageKey,
        value: e
      }), this._recomputeAndEmit();
    }
    onEditorPanelResizeEnd(t) {
      const e = this._getEditorPanelBoundsContext(this._storedSidebarWidth),
        n = Y8e.clampPaneSize(Pq.ratio, t, e),
        i = e.viewportSize,
        r = c5i(n, i);
      this._editorPanelRatio = r, this._writeNumber({
        key: Rme.storageKey,
        value: r
      }), this._recomputeAndEmit();
    }
    resetLeftSidebarWidth() {
      this._storedSidebarWidth = Dye.defaultPx, this._writeNumber({
        key: Dye.storageKey,
        value: Dye.defaultPx
      }), this._recomputeAndEmit();
    }
    resetEditorPanelWidth() {
      this._editorPanelRatio = Rme.defaultRatio, this._writeNumber({
        key: Rme.storageKey,
        value: Rme.defaultRatio
      }), this._recomputeAndEmit();
    }
    toggleEditorPanelFullscreen(t = {}) {
      if (!this._isEditorPanelFullscreenAvailable()) return;
      const e = this._editorPanelVisibilityAgentId;
      this._syncEditorPanelFullscreenForAgent(e);
      const n = this._panelCards ? this._editorPanelFullscreenShown : this._editorPanelFullscreen;
      this.setEditorPanelFullscreen(!n, t);
    }
    setEditorPanelFullscreen(t, e = {}) {
      const n = this._editorPanelVisibilityAgentId;
      if (t && !this._isEditorPanelFullscreenAvailable()) return;
      if (this._syncEditorPanelFullscreenForAgent(n), this._editorPanelFullscreenPreference === t) {
        t && !this._editorPanelVisible && this._handleEditorPanelOpen({
          preserveFullscreenOnOpen: !0
        });
        return;
      }
      const i = this._editorPanelVisible;
      if (this._editorPanelFullscreenPreference = t, this._writeEditorPanelFullscreenForAgent(n, t), this._trackEditorPanelFullscreenToggled({
        fullscreen: t,
        entrypoint: e.entrypoint ?? "service",
        wasEditorPanelVisible: i
      }), t && !this._editorPanelVisible) {
        this._handleEditorPanelOpen({
          preserveFullscreenOnOpen: !0
        });
        return;
      }
      if (!t) {
        const r = this._editorPanelVisibilityAgentId,
          s = this._readEditorPanelVisibilityIntent({
            scope: "local",
            agentId: r
          });
        if (!kQ.pickNewer(this._globalEditorPanelIntent, s).visible && this._editorPanelVisible) {
          this._handleEditorPanelClose();
          return;
        }
        this._editorPanelOpenedAtWidth = void 0, this._onViewportResize({
          allowAutoHide: !0
        });
        return;
      }
      this._reconcileOverlayMode();
    }
    setFullscreenPromptHidden(t) {
      this._fullscreenPromptHidden !== t && (this._fullscreenPromptHidden = t, this._writeBool({
        key: Uh.EDITOR_PANEL_FULLSCREEN_PROMPT_HIDDEN,
        value: t
      }), this._recomputeAndEmit());
    }
  };