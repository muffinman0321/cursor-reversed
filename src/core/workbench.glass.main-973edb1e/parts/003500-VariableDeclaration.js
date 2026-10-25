var ZoI = "inlineAgentTabsHostChanged",
  j1e = class extends qsn {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I) {
      super("workbench.parts.auxiliarybar", {
        hasTitle: () => this.shouldRenderTitleArea(),
        borderWidth: () => NP(e, g) ? 0 : 1
      }, j1e.activeViewSettingsKey, Hqf.bindTo(c), XPi.bindTo(c), "auxiliarybar", "auxiliarybar", void 0, $xl, t, e, n, i, r, s, o, a, l, c, u, h, f, g, p), this.commandService = d, this.configurationService = p, this.labelService = _, this.workspaceContextService = b, this.agentLayoutService = y, this.editorService = S, this.editorGroupsService = k, this.chatEditorGroupService = w, this.embeddedAuxBarEditorPartService = T, this.aiServerConfigService = I, this.minimumHeight = 0, this.maximumHeight = Number.POSITIVE_INFINITY, this.titleWasCreatedOffDOM = !1, this.inlineControlsDisposables = this._register(new ei()), this.agentTitleCustomizationDisposables = this._register(new ei()), this.isDisposed = !1, this.isLayoutingEmbeddedPart = !1, this.configuration = this.resolveConfiguration(), this._register(p.onDidChangeConfiguration(M => {
        M.affectsConfiguration("workbench.secondarySideBar.showLabels") && (this.configuration = this.resolveConfiguration(), this.updateCompositeBar(!0));
      })), this._register(e.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(() => {
        this.handleUnificationFlagChange();
      })), this._register(Yxt(() => {
        this.handleUnificationFlagChange();
      }));
      const A = new Set([Kqe, vTe.key]);
      this._register(c.onDidChangeContext(M => {
        M.affectsSome(A) && this.handleUnificationFlagChange();
      })), this._register(tp(e, "unifiedAppLayout")).recomputeInitiallyAndOnChange(this._store, () => {
        this.handleUnificationFlagChange();
      }), this._register(i.onDidChangePartVisibility(() => {
        this.handleUnificationFlagChange();
      })), this._register(this.configurationService.onDidChangeConfiguration(M => {
        M.affectsConfiguration("workbench.sideBar.location") && this.handleUnificationFlagChange();
      })), this._register(this.workspaceContextService.onDidChangeWorkspaceName(() => {
        this.updateWorkspaceName();
      })), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
        this.updateWorkspaceName();
      })), this._register(Zde(() => {
        this.isNoTitlebarLayoutActive() && this.scheduleWorkspaceHeaderPositioning();
      })), this._register(this.editorService.onDidVisibleEditorsChange(() => {
        this.isNoTitlebarLayoutActive() && this.scheduleWorkspaceHeaderPositioning();
      })), this._register(this.editorGroupsService.onDidAddGroup(() => {
        this.isNoTitlebarLayoutActive() && this.scheduleWorkspaceHeaderPositioning();
      })), this._register(this.editorGroupsService.onDidRemoveGroup(() => {
        this.isNoTitlebarLayoutActive() && this.scheduleWorkspaceHeaderPositioning();
      }));
    }
    get minimumWidth() {
      return 300;
    }
    get maximumWidth() {
      return Number.POSITIVE_INFINITY;
    }
    get preferredHeight() {
      return this.layoutService.mainContainerDimension.height * .4;
    }
    get snap() {
      return !1;
    }
    get preferredWidth() {
      const t = this.getActivePaneComposite();
      if (!t) return;
      const e = t.getOptimalWidth();
      if (typeof e == "number") return Math.max(e, 540);
    }
    isNoTitlebarLayoutActive() {
      return L3t(this.contextKeyService);
    }
    shouldMountAgentTitleCompositeBar() {
      return NP(this.storageService, this.experimentService) || !this.isNoTitlebarLayoutActive() ? !1 : !this.layoutService.isVisible("workbench.parts.unifiedsidebar", Ut);
    }
    shouldShowAgentTitleTabs() {
      return this.shouldMountAgentTitleCompositeBar() ? this.layoutService.isVisible("workbench.parts.auxiliarybar", Ut) : !1;
    }
    shouldRenderTitleArea(t) {
      const e = this.layoutService.isVisible("workbench.parts.auxiliarybar", Ut),
        n = this.layoutService.isVisible("workbench.parts.unifiedsidebar", Ut);
      return NP(this.storageService, this.experimentService) ? this.isNoTitlebarLayoutActive() && e : this.isNoTitlebarLayoutActive() ? this.contextKeyService.getContextKeyValue(vTe.key) === !0 && !n ? typeof t == "boolean" ? t : this.shouldShowAgentTitleTabs() : e : !0;
    }
    shouldCustomizeAgentTitleArea() {
      return !NP(this.storageService, this.experimentService);
    }
    getContainerForHoverHistoryIcon(t) {
      function e(o) {
        return Vc(o) && o.isConnected ? o : null;
      }
      const n = t.querySelector(".composite-bar-container"),
        i = e(n),
        r = this.getContainer()?.querySelector(".inline-agent-tabs-container .composite-bar-container, .inline-agent-tabs-empty-chat-container .composite-bar-container") ?? null,
        s = e(r);
      return this.isNoTitlebarLayoutActive() ? s ?? i : i;
    }
    moveSidebarToggleToParentEdge(t, e, n) {
      (n ? t.parentElement === e && e.firstElementChild === t : t.parentElement === e && e.lastElementChild === t) || (n ? e.insertBefore(t, e.firstElementChild) : e.appendChild(t));
    }
    getEmbeddedAuxBarTabActionContainer(t) {
      const e = this.embeddedAuxBarEditorPartService.getFirstGroup(),
        n = t ? e?.leftActionsContainer : e?.layoutActionsContainer;
      return Vc(n) && n.isConnected ? n : null;
    }
    insertAgentTitleActionsContainer(t, e) {
      const n = t.querySelector(".title-actions");
      Vc(n) && (e.parentElement !== n || n.firstElementChild !== e) && n.insertBefore(e, n.firstChild);
    }
    insertSidebarToggleContainer(t, e) {
      const n = this.isNoTitlebarLayoutActive(),
        i = t.isConnected,
        r = this.layoutService.isAgentsSidebarOnLeft();
      if (NP(this.storageService, this.experimentService) && (!i || n)) {
        const a = this.getEmbeddedAuxBarTabActionContainer(r);
        if (a) {
          this.moveSidebarToggleToParentEdge(e, a, r);
          return;
        }
      }
      const o = this.getContainerForHoverHistoryIcon(t);
      if (o) {
        const a = n ? o : t;
        this.moveSidebarToggleToParentEdge(e, a, r);
        return;
      }
    }
    getSidebarToggleHistoryMenuAlignment() {
      return this.layoutService.isAgentsSidebarOnLeft() ? "left-edge-below" : "right-edge-below";
    }
    get priority() {
      return this.layoutService.isVisible("workbench.parts.editor", Ut) ? U8t.Low : U8t.High;
    }
    create(t) {
      super.create(t), this.handleUnificationFlagChange();
      const e = this.getContainer();
      if (e) {
        const n = this._register(new Wu(() => {
          this.isNoTitlebarLayoutActive() && this.updateAgentTitleAreaCustomization();
        }, 0));
        this._register(si(e, ZoI, () => {
          n.schedule();
        })), this.widthStorageScheduler = this._register(new Wu(() => {
          this.lastStoredClassicWidth !== void 0 && this.storageService.store("cursor/layout/editor.auxiliaryBar.width", String(this.lastStoredClassicWidth), 1, 0);
        }, 200));
        const i = new ResizeObserver(r => {
          for (const s of r) {
            const o = Number(s.contentRect?.width);
            !Number.isFinite(o) || o <= 0;
          }
        });
        i.observe(e), this._register({
          dispose: () => i.disconnect()
        });
      }
    }
    async handleUnificationFlagChange() {
      if (!this.element) return;
      this.updateInlineControls();
      const t = this.shouldShowAgentTitleTabs(),
        e = !this.shouldRenderTitleArea(t),
        n = this.getTitleArea(),
        i = this.getContainer();
      i && i.classList.toggle("auxiliary-bar-show-agent-tabs", !e), n && n.classList.toggle("inline-agent-tabs-detached", t), n && i && (e ? n.isConnected ? (n.remove(), this.titleWasCreatedOffDOM = !0) : P1(n) : (this.titleWasCreatedOffDOM && !n.isConnected && (eHe(i, n), this.titleWasCreatedOffDOM = !1), bw(n))), this.updateEmbeddedEditorPartContainer(!0, i), this.updateAgentTitleAreaCustomization(), this.updateChatEditorGroupSidebarToggle(), this.clearEmbeddedEditorFallbackTitleRow(), this.element && this.updateCompositeBar(), this.updateStyles(), this._onDidChange.fire(void 0), this.workspaceHeaderContainer && this.isNoTitlebarLayoutActive() && (this.pendingHeaderPositioningTimeout !== void 0 && Ut.clearTimeout(this.pendingHeaderPositioningTimeout), this.pendingHeaderPositioningTimeout = Ut.setTimeout(() => {
        this.pendingHeaderPositioningTimeout = void 0, this.scheduleWorkspaceHeaderPositioning();
      }, 100));
    }
    updateEmbeddedEditorPartContainer(t, e) {
      if (!e) return;
      const n = e.querySelector(".content");
      if (!n) return;
      const i = NP(this.storageService, this.experimentService);
      if (t && i) {
        e.classList.add("using-embedded-editor-part"), this.dimension && this.contentPosition && this.layout(this.dimension.width, this.dimension.height, this.contentPosition.top, this.contentPosition.left), this.embeddedEditorPartContainer ? this.embeddedEditorPartContainer.isConnected || (n.style.position = "relative", n.appendChild(this.embeddedEditorPartContainer)) : (n.style.position = "relative", this.embeddedEditorPartContainer = wi(".embedded-aux-bar-editor-container"), this.embeddedEditorPartContainer.style.position = "absolute", this.embeddedEditorPartContainer.style.top = "0", this.embeddedEditorPartContainer.style.left = "0", this.embeddedEditorPartContainer.style.right = "0", this.embeddedEditorPartContainer.style.bottom = "0", n.appendChild(this.embeddedEditorPartContainer));
        const r = n.querySelector(".composite");
        Vc(r) && (r.style.display = "none"), this.chatEditorGroupService.ensureEmbeddedPartContainer(this.embeddedEditorPartContainer);
      } else {
        e.classList.remove("using-embedded-editor-part"), this.embeddedEditorPartContainer && (this.chatEditorGroupService.disposeEmbeddedPart(), this.embeddedEditorPartContainer.remove(), this.embeddedEditorPartContainer = void 0), n.style.position = "", this.dimension && this.contentPosition && this.layout(this.dimension.width, this.dimension.height, this.contentPosition.top, this.contentPosition.left);
        const r = n.querySelector(".composite");
        Vc(r) && (r.style.display = "");
      }
    }
    updateInlineControls() {
      const t = this.getContainer();
      if (!t) return;
      if (!this.isNoTitlebarLayoutActive()) {
        this.inlineControlsDisposables.clear(), this.workspaceHeaderContainer?.parentElement && this.workspaceHeaderContainer.remove(), this.workspaceHeaderContainer = void 0, this.workspaceNameElement = void 0;
        return;
      }
      if (this.inlineControlsDisposables.value) {
        this.workspaceHeaderContainer && !this.workspaceHeaderContainer.isConnected && (t.appendChild(this.workspaceHeaderContainer), this.updateWorkspaceName()), this.scheduleWorkspaceHeaderPositioning();
        return;
      }
      const i = new Pt();
      this.inlineControlsDisposables.value = i, this.workspaceHeaderContainer = wi(".auxiliary-bar-workspace-header"), this.workspaceNameElement = wi(".auxiliary-bar-workspace-name"), this.workspaceHeaderContainer.appendChild(this.workspaceNameElement), t.appendChild(this.workspaceHeaderContainer), this.updateWorkspaceName(), this.setupWorkspaceHeaderResizeObserver(), this.scheduleWorkspaceHeaderPositioning();
    }
    setupWorkspaceHeaderResizeObserver() {
      this.workspaceHeaderResizeObserver && (this.workspaceHeaderResizeObserver.disconnect(), this.workspaceHeaderResizeObserver = void 0);
      const t = this.getContainer();
      !t || !this.workspaceHeaderContainer || (this.workspaceHeaderResizeObserver = new ResizeObserver(() => {
        this.scheduleWorkspaceHeaderPositioning();
      }), this.workspaceHeaderResizeObserver.observe(t), this.inlineControlsDisposables.value?.add({
        dispose: () => {
          this.workspaceHeaderResizeObserver?.disconnect(), this.workspaceHeaderResizeObserver = void 0;
        }
      }));
    }
    scheduleWorkspaceHeaderPositioning() {
      this.workspaceHeaderPositioningScheduler || (this.workspaceHeaderPositioningScheduler = this._register(new Wu(() => {
        this.updateWorkspaceHeaderVisibility();
      }, 50))), this.workspaceHeaderPositioningScheduler.schedule();
    }
    updateWorkspaceHeaderVisibility() {
      if (!this.workspaceHeaderContainer) return;
      const t = this.getContainer(),
        e = this.getTitleArea();
      if (!t || !e) {
        this.workspaceHeaderContainer.style.removeProperty("--aux-workspace-header-left-inset"), this.workspaceHeaderContainer.style.removeProperty("--aux-workspace-header-right-inset");
        return;
      }
      const n = t.getBoundingClientRect();
      if (n.width <= 0) return;
      const i = 100,
        r = 12,
        s = b => {
          if (!Vc(b)) return;
          const y = Ut.getComputedStyle(b);
          if (y.display === "none" || y.visibility === "hidden") return;
          const S = b.getBoundingClientRect();
          if (!(S.width <= 0 || S.height <= 0)) return S;
        },
        o = n.left + n.width / 2,
        a = b => b.flatMap(y => [...Ut.document.querySelectorAll(y)]);
      let l = i,
        c = "min-side-inset",
        u = i;
      const d = [".part.titlebar .titlebar-left > .left-action-toolbar-container", ".part.titlebar .titlebar-left > .left-action-toolbar-container > .left-other-actions-container", ".part.titlebar .titlebar-left > .left-action-toolbar-container > .navigation-actions-container"];
      for (const b of a(d)) {
        const y = s(b);
        if (!y) continue;
        const S = y.right - n.left + r;
        S > u && (u = S, c = b.className || b.tagName.toLowerCase()), l = Math.max(l, Math.ceil(S));
      }
      let h = i,
        p = "min-side-inset",
        f = i;
      const g = [".part.titlebar .titlebar-right > .action-toolbar-container", ".part.titlebar .titlebar-right > .window-controls-container"];
      for (const b of a(g)) {
        const y = s(b);
        if (!y) continue;
        const S = n.right - y.left + r;
        S > f && (f = S, p = b.className || b.tagName.toLowerCase()), h = Math.max(h, Math.ceil(S));
      }
      const _ = [".left-other-actions-container", ".left-actions-container", ".auxiliary-bar-title-sidebar-toggle", ".global-actions .action-item", ".auxiliary-bar-title-hide-toolbar .action-item"];
      for (const b of _.flatMap(y => [...e.querySelectorAll(y)])) {
        const y = s(b);
        if (!y) continue;
        const S = b.className || b.tagName.toLowerCase();
        if (y.right <= o) {
          const k = y.right - n.left + r;
          k > u && (u = k, c = S), l = Math.max(l, Math.ceil(k));
          continue;
        }
        if (y.left >= o) {
          const k = n.right - y.left + r;
          k > f && (f = k, p = S), h = Math.max(h, Math.ceil(k));
          continue;
        }
      }
      this.workspaceHeaderContainer.style.setProperty("--aux-workspace-header-left-inset", `${l}px`), this.workspaceHeaderContainer.style.setProperty("--aux-workspace-header-right-inset", `${h}px`);
    }
    createSidebarToggleToolbar(t) {
      return this.instantiationService.createInstance(Soe, t, {
        actionViewItemProvider: (e, n) => {
          const i = {
              ...n,
              useEventAsContext: !0
            },
            r = this.instantiationService.createInstance(class extends Gve {
              getTooltip() {
                return this.action.tooltip;
              }
              updateAriaLabel() {
                this.element && this.element.setAttribute("aria-label", this.action.label);
              }
            }, void 0, e, i),
            s = r.render.bind(r);
          return r.render = o => {
            s(o), o.setAttribute(THe, e.id), o.setAttribute("data-history-menu-alignment", this.getSidebarToggleHistoryMenuAlignment());
          }, r;
        },
        orientation: hM.HORIZONTAL,
        hiddenItemStrategy: -1,
        getKeyBinding: e => this.keybindingService.lookupKeybinding(e.id),
        icon: !0,
        label: !1
      });
    }
    createSidebarToggleAction() {
      const t = D(3263, null),
        e = new rl("auxiliaryBar.showAgentsSidebar", t, "", !0, async () => {
          await this.hideComposerHistoryFlyout(), await this.commandService.executeCommand(V9e, {
            triggered_by: "mouse"
          });
        }),
        i = this.keybindingService.lookupKeybinding(hNi)?.getLabel();
      return e.tooltip = i ? D(3264, null, t, i) : t, this.updateSidebarToggleActionState(e), e;
    }
    updateSidebarToggleActionState(t) {
      const e = this.layoutService.isVisible("workbench.parts.unifiedsidebar", Ut),
        n = this.layoutService.isAgentsSidebarOnLeft(),
        i = ni.asClassName(n ? tKe : nKe),
        r = !e && !NP(this.storageService, this.experimentService);
      t.class = `${i}${r ? " auxiliary-bar-sidebar-toggle-icon-off" : ""}`;
    }
    disposeChatEditorGroupSidebarToggle() {
      this.chatEditorGroupSidebarToggleToolbar?.dispose(), this.chatEditorGroupSidebarToggleToolbar = void 0, this.chatEditorGroupSidebarToggleAction?.dispose(), this.chatEditorGroupSidebarToggleAction = void 0, this.chatEditorGroupSidebarToggleContainer?.parentElement && this.chatEditorGroupSidebarToggleContainer.remove(), this.chatEditorGroupSidebarToggleContainer = void 0;
    }
    updateChatEditorGroupSidebarToggle() {
      const t = this.getTitleArea(),
        e = this.layoutService.isVisible("workbench.parts.unifiedsidebar", Ut);
      if (!(NP(this.storageService, this.experimentService) && !e && !!t) || !t) {
        this.disposeChatEditorGroupSidebarToggle();
        return;
      }
      if (!this.chatEditorGroupSidebarToggleContainer) {
        const i = this.chatEditorGroupSidebarToggleContainer = wi(".auxiliary-bar-title-sidebar-toggle"),
          r = this.chatEditorGroupSidebarToggleToolbar = this.createSidebarToggleToolbar(i),
          s = this.chatEditorGroupSidebarToggleAction = this.createSidebarToggleAction();
        r.setActions([s], []);
      }
      this.insertSidebarToggleContainer(t, this.chatEditorGroupSidebarToggleContainer), this.chatEditorGroupSidebarToggleAction && this.updateSidebarToggleActionState(this.chatEditorGroupSidebarToggleAction);
    }
    updateAgentTitleAreaCustomization() {
      const t = this.getTitleArea();
      if (!this.shouldCustomizeAgentTitleArea() || !t) {
        this.disposeAgentTitleAreaCustomization();
        return;
      }
      this.agentTitleCustomizationDisposables.value ? this.agentTitleActionsContainer && this.insertAgentTitleActionsContainer(t, this.agentTitleActionsContainer) : (this.disposeAgentTitleAreaCustomization(), this.createAgentTitleAreaCustomization(t));
      const e = this.isNoTitlebarLayoutActive();
      this.agentTitleSidebarToggleContainer && this.insertSidebarToggleContainer(t, this.agentTitleSidebarToggleContainer), t.classList.add("auxiliary-bar-title--agent-mode");
      const n = this.layoutService.isVisible("workbench.parts.unifiedsidebar", Ut),
        i = this.contextKeyService.getContextKeyValue(vTe.key) === !0,
        r = this.layoutService.isVisible("workbench.parts.sidebar", Ut),
        s = this.layoutService.getSideBarPosition() === 1,
        o = e && i && (s && !r || !s && !n);
      if (this.agentTitleActions && this.agentTitleActionsToolbar) {
        const {
            newAgentAction: l,
            historyAction: c,
            menuAction: u
          } = this.agentTitleActions,
          d = [];
        o || (d.push(l), !n && c && d.push(c), d.push(u)), this.agentTitleActionsToolbar.setActions(phe(d), []);
      }
      this.agentTitleActionsContainer && (!o ? bw(this.agentTitleActionsContainer) : P1(this.agentTitleActionsContainer));
      const a = !n;
      this.agentTitleSidebarToggleContainer && (a ? bw(this.agentTitleSidebarToggleContainer) : P1(this.agentTitleSidebarToggleContainer)), this.hideComposerHistoryFlyout(), this.agentTitleSidebarToggleAction && this.updateSidebarToggleActionState(this.agentTitleSidebarToggleAction), this.toolBar && (P1(this.toolBar.getElement()), this.invalidateToolbarWidthCache());
    }
    createAgentTitleAreaCustomization(t) {
      this.agentTitleCustomizationDisposables.clear();
      const e = t.querySelector(".title-actions");
      if (!e) return;
      const n = new Pt();
      this.agentTitleCustomizationDisposables.value = n, t.classList.add("auxiliary-bar-title--agent-mode");
      const i = this.agentTitleActionsContainer = wi(".auxiliary-bar-title-hide-toolbar");
      e.insertBefore(i, e.firstChild);
      const r = this.agentTitleSidebarToggleContainer = wi(".auxiliary-bar-title-sidebar-toggle");
      this.insertSidebarToggleContainer(t, r);
      const s = this.agentTitleSidebarToggleToolbar = this.createSidebarToggleToolbar(r),
        o = this.agentTitleSidebarToggleAction = this.createSidebarToggleAction();
      s.setActions([o], []), n.add(o), n.add(s);
      const a = this.instantiationService.invokeFunction(T => T.get(no)),
        l = this.agentTitleActionsToolbar = this.instantiationService.createInstance(Soe, i, {
          actionViewItemProvider: (T, I) => {
            const A = {
              ...I,
              useEventAsContext: !0
            };
            let P;
            T.id === Jne ? P = this.instantiationService.createInstance(xNi, void 0, T, A, () => a.selectedComposerId) : P = this.instantiationService.createInstance(Gve, void 0, T, A);
            const M = P.render.bind(P);
            return P.render = N => {
              M(N), N.setAttribute(THe, T.id), T.id === Jne && (N.setAttribute("data-history-surface", "auxiliarybar-header"), P.element?.setAttribute("data-history-surface", "auxiliarybar-header"));
            }, P;
          },
          orientation: hM.HORIZONTAL,
          hiddenItemStrategy: -1,
          getKeyBinding: T => this.keybindingService.lookupKeybinding(T.id),
          icon: !0,
          label: !1
        }),
        c = D(3265, null),
        u = new rl("auxiliaryBar.newAgentMenu", c, ni.asClassName(yt.addTwo), !0, async () => {
          await this.commandService.executeCommand(Z_e, {
            view: "pane",
            source: "composer_header"
          });
        });
      u.tooltip = c;
      const d = D(3266, null),
        h = new rl(Jne, d, ni.asClassName(yt.historyTwo), !0, async () => {
          const T = this.instantiationService.invokeFunction(A => A.get(ep)),
            I = a.selectedComposerId;
          if (I) {
            const A = await a.getComposerHandleById(I);
            A && (!!(A.data.shouldShowHistory || A.data.shouldShowHistoryEditor) ? T.hideComposerHistory(A) : T.showComposerHistory(A));
          }
        }),
        f = this.keybindingService.lookupKeybinding(Jne)?.getLabel();
      h.tooltip = f ? D(3267, null, d, f) : d;
      const g = D(3268, null),
        _ = new rl("auxiliaryBar.close", g, ni.asClassName(yt.close), !0, async () => {
          try {
            this.instantiationService.invokeFunction(I => I.get(Zr)).trackEvent("composer.close_chat_sidebar", {
              source: "close_sidebar_cross"
            });
          } catch {}
          this.layoutService.setPartHidden(!0, "workbench.parts.auxiliarybar");
        });
      _.tooltip = g;
      const b = D(3269, null),
        y = new rl(gEn, b, ni.asClassName(yt.ellipsisTwo), !0, async T => {
          await this.commandService.executeCommand(gEn, T);
        });
      y.tooltip = b, this.agentTitleActions = {
        newAgentAction: u,
        menuAction: y,
        historyAction: h,
        closeAction: _
      }, n.add(u), h && n.add(h), n.add(y), _ && n.add(_);
      const S = [u];
      h && S.push(h), S.push(y), _ && S.push(_), l.setActions(S), n.add(l);
      const k = this.agentTitleChatNameElement = wi("span.auxiliary-bar-chat-title");
      t.insertBefore(k, e), this.updateAgentChatTitle();
      const w = () => {
        this.updateAgentChatTitle();
        for (const T of [500, 2e3, 5e3]) {
          const I = Qr(t).setTimeout(() => this.updateAgentChatTitle(), T);
          n.add({
            dispose: () => Qr(t).clearTimeout(I)
          });
        }
      };
      n.add(a.onDidChangeLastFocusedComposerId(() => {
        w();
      }));
    }
    async hideComposerHistoryFlyout() {
      await this.setComposerHistoryFlyoutVisibility(!1);
    }
    async setComposerHistoryFlyoutVisibility(t) {
      const e = this.instantiationService.invokeFunction(o => o.get(ep)),
        n = this.instantiationService.invokeFunction(o => o.get(no)),
        i = n.selectedComposerId;
      if (!i) return;
      const r = await n.getComposerHandleById(i);
      if (!(!r || !!(r.data.shouldShowHistory || r.data.shouldShowHistoryEditor) === t)) {
        if (t) {
          e.showComposerHistory(r);
          return;
        }
        e.hideComposerHistory(r);
      }
    }
    updateAgentChatTitle() {
      if (!this.agentTitleChatNameElement) return;
      const t = this.instantiationService.invokeFunction(l => l.get(no)),
        e = this.instantiationService.invokeFunction(l => l.get(KS)),
        n = this.getActivePaneComposite()?.getId(),
        i = n ? e.getViewContainerById(n) : void 0,
        r = i ? t.getComposerIdFromViewContainer(i) : void 0;
      if (!r) return;
      const s = r;
      let o = s ? t.getComposerTitle(s) : "";
      o.startsWith("[WORKTREE] ") && (o = o.substring(11));
      const a = o || "New Agent";
      this.agentTitleChatNameElement.textContent !== a && (this.agentTitleChatNameElement.textContent = a, this.agentTitleChatNameElement.title = o || "");
    }
    clearEmbeddedEditorFallbackTitleRow() {
      NP(this.storageService, this.experimentService) && (this.titleLabelElement && (this.titleLabelElement.textContent = "", this.titleLabelElement.removeAttribute("custom-hover")), this.toolBar?.setActions([], []), this.invalidateToolbarWidthCache());
    }
    disposeAgentTitleAreaCustomization() {
      const t = this.getTitleArea();
      t && t.classList.remove("auxiliary-bar-title--agent-mode"), this.toolBar && (bw(this.toolBar.getElement()), this.invalidateToolbarWidthCache()), this.agentTitleCustomizationDisposables.clear(), this.agentTitleActionsToolbar?.dispose(), this.agentTitleActionsToolbar = void 0, this.agentTitleSidebarToggleToolbar?.dispose(), this.agentTitleSidebarToggleToolbar = void 0, this.agentTitleActionsContainer?.parentElement && this.agentTitleActionsContainer.remove(), this.agentTitleActionsContainer = void 0, this.agentTitleSidebarToggleContainer?.parentElement && this.agentTitleSidebarToggleContainer.remove(), this.agentTitleSidebarToggleContainer = void 0, this.agentTitleSidebarToggleAction = void 0, this.agentTitleActions = void 0, this.agentTitleChatNameElement?.parentElement && this.agentTitleChatNameElement.remove(), this.agentTitleChatNameElement = void 0;
    }
    createTitleArea(t) {
      const e = wi(".composite");
      return this.titleWasCreatedOffDOM = !0, super.createTitleArea(e);
    }
    resolveConfiguration() {
      const t = "default",
        n = this.configurationService.getValue("workbench.secondarySideBar.showLabels") !== !1;
      return {
        position: t,
        canShowLabels: !0,
        showLabels: n
      };
    }
    updateStyles() {
      super.updateStyles();
      const t = Pd(this.getContainer()),
        e = this.shouldShowAgentTitleTabs(),
        n = this.getColor(dxt) || this.getColor(Id) || "var(--cursor-stroke-primary)",
        i = this.layoutService.getSideBarPosition() === 1;
      e ? (t.style.backgroundColor = "", t.style.setProperty("--composer-pane-background", "var(--vscode-editor-background)"), t.style.background = "var(--composer-pane-background)", t.style.width = "100%") : (t.style.removeProperty("--composer-pane-background"), t.style.background = "", t.style.backgroundColor = "var(--vscode-editor-background)", t.style.width = ""), t.style.color = this.getColor(sDi) || "", t.style.borderLeftColor = n, t.style.borderRightColor = n;
      const r = this.contextKeyService.getContextKeyValue(vTe.key) === !0,
        s = this.layoutService.isVisible("workbench.parts.editor", Ut),
        o = !NP(this.storageService, this.experimentService) || !r && s,
        a = o && !i,
        l = o && i;
      t.style.borderLeftStyle = a ? "solid" : "none", t.style.borderRightStyle = l ? "solid" : "none", t.style.borderLeftWidth = a ? "1px" : "0px", t.style.borderRightWidth = l ? "1px" : "0px";
    }
    getCompositeBarOptions() {
      const t = this;
      return {
        partContainerClass: "auxiliarybar",
        pinnedViewContainersKey: j1e.pinnedViewsKey,
        placeholderViewContainersKey: j1e.placeholdeViewContainersKey,
        viewContainersWorkspaceStateKey: j1e.viewContainersWorkspaceStateKey,
        initialViewContainersKey: j1e.initialViewContainersKey,
        icon: !this.configuration.showLabels,
        orientation: hM.HORIZONTAL,
        recomputeSizes: !0,
        activityHoverOptions: {
          position: () => this.getCompositeBarPosition() === hQ.BOTTOM ? $u.ABOVE : $u.BELOW
        },
        fillExtraContextMenuActions: e => {},
        compositeSize: 0,
        iconSize: 16,
        get overflowActionSize() {
          return t.getCompositeBarPosition() === hQ.TITLE ? 40 : 30;
        },
        colors: e => {
          const i = t.shouldShowAgentTitleTabs() ? e.getColor(Jk) : e.getColor(NMe);
          return {
            activeBackgroundColor: i,
            inactiveBackgroundColor: i,
            get activeBorderBottomColor() {
              return t.getCompositeBarPosition() === hQ.TITLE ? e.getColor(Uxl) : e.getColor(Lxl);
            },
            get activeForegroundColor() {
              return t.getCompositeBarPosition() === hQ.TITLE ? e.getColor(uxt) : e.getColor(cxt);
            },
            get inactiveForegroundColor() {
              return t.getCompositeBarPosition() === hQ.TITLE ? e.getColor(Bxl) : e.getColor(Oxl);
            },
            badgeBackground: e.getColor(dct),
            badgeForeground: e.getColor(hct),
            get dragAndDropBorder() {
              return t.getCompositeBarPosition() === hQ.TITLE ? e.getColor(jxl) : e.getColor(Fxl);
            }
          };
        },
        compact: !0,
        scrollable: !0
      };
    }
    shouldShowCompositeBar() {
      return this.isNoTitlebarLayoutActive() ? this.shouldMountAgentTitleCompositeBar() : !this.layoutService.isVisible("workbench.parts.unifiedsidebar", Ut);
    }
    layout(t, e, n, i) {
      let r = e;
      super.layout(t, r, n, i), this.layoutEmbeddedEditorPart(t, r, n, i), this.updateChatEditorGroupSidebarToggle(), this.workspaceHeaderContainer && this.isNoTitlebarLayoutActive() && this.scheduleWorkspaceHeaderPositioning();
    }
    layoutEmbeddedEditorPart(t, e, n, i) {
      if (this.isLayoutingEmbeddedPart || !NP(this.storageService, this.experimentService)) return;
      if (!this.embeddedAuxBarEditorPartService.getPart()) {
        const u = this.getContainer();
        if (u) {
          this.isLayoutingEmbeddedPart = !0;
          try {
            this.updateEmbeddedEditorPartContainer(!0, u);
          } finally {
            this.isLayoutingEmbeddedPart = !1;
          }
        }
      }
      const s = this.embeddedAuxBarEditorPartService.getPart();
      if (!s) return;
      const o = this.getTitleArea(),
        a = o && o.isConnected ? o.offsetHeight : 0,
        l = Math.max(0, e - a),
        c = n + a;
      s.layout(t, l, c, i);
    }
    onTitleAreaUpdate(t) {
      super.onTitleAreaUpdate(t), this.clearEmbeddedEditorFallbackTitleRow();
    }
    getCompositeBarPosition() {
      switch (this.configuration.position) {
        case "top":
          return hQ.TOP;
        case "bottom":
          return hQ.BOTTOM;
        case "hidden":
          return hQ.TITLE;
        case "default":
          return hQ.TITLE;
        default:
          return hQ.TITLE;
      }
    }
    createHeaderArea() {
      const t = super.createHeaderArea(),
        e = wi(".auxiliary-bar-global-header"),
        n = this.headerFooterCompositeBarDispoables.add(this.instantiationService.createInstance(TUn, Nt.AuxiliaryBarHeader, void 0, void 0)),
        i = this.headerFooterCompositeBarDispoables.add(this.instantiationService.createInstance(Soe, e, {
          actionViewItemProvider: (r, s) => this.headerActionViewItemProvider(r, s),
          orientation: hM.HORIZONTAL,
          hiddenItemStrategy: -1,
          getKeyBinding: r => this.keybindingService.lookupKeybinding(r.id)
        }));
      return i.setActions(phe(n.getPrimaryActions())), this.headerFooterCompositeBarDispoables.add(n.onDidChange(() => i.setActions(phe(n.getPrimaryActions())))), t.appendChild(e), t;
    }
    updateWorkspaceName() {
      const t = this.workspaceContextService.getWorkspace(),
        e = this.labelService.getWorkspaceLabel(t, {
          verbose: 0
        }) || "";
      this.workspaceNameElement && (this.workspaceNameElement.textContent = e);
    }
    headerActionViewItemProvider(t, e) {
      const n = {
        ...e,
        useEventAsContext: !0
      };
      return this.instantiationService.createInstance(Gve, void 0, t, n);
    }
    toJSON() {
      return {
        type: "workbench.parts.auxiliarybar"
      };
    }
    dispose() {
      this.isDisposed = !0, this.pendingHeaderPositioningTimeout !== void 0 && (Ut.clearTimeout(this.pendingHeaderPositioningTimeout), this.pendingHeaderPositioningTimeout = void 0), this.disposeAgentTitleAreaCustomization(), this.disposeChatEditorGroupSidebarToggle(), this.workspaceHeaderResizeObserver?.disconnect(), this.workspaceHeaderResizeObserver = void 0, super.dispose();
    }
  };
j1e.activeViewSettingsKey = "workbench.auxiliarybar.activepanelid", j1e.pinnedViewsKey = "workbench.auxiliarybar.pinnedPanels", j1e.placeholdeViewContainersKey = "workbench.auxiliarybar.placeholderPanels", j1e.viewContainersWorkspaceStateKey = "workbench.auxiliarybar.viewContainersWorkspaceState", j1e.initialViewContainersKey = "workbench.auxiliarybar.initialViewContainers", j1e = Ae([F(0, $r), F(1, yi), F(2, Og), F(3, Td), F(4, Nl), F(5, iv), F(6, _n), F(7, Ul), F(8, KS), F(9, Dr), F(10, nd), F(11, sr), F(12, Db), F(13, fi), F(14, Zr), F(15, Pr), F(16, Kp), F(17, kr), F(18, E$), F(19, mr), F(20, wa), F(21, zle), F(22, Ppe), F(23, Fy)], j1e), Yqe(), ug(), dk(), Ss(), Nd(), $o(), bs(), qf(), Iv(), YT(), tDe(), _L(), K9e(), jB(), Qqe(), ple(), xv(), g1(), F4(), Hl(), MRt(), E(), ba(), Ve();
var JoI = class extends at {
  constructor(t) {
    super(), this.host = t, this._perGroup = this._register(new ua());
  }
  get size() {
    return this._perGroup.size;
  }
  has(t) {
    return this._perGroup.has(t);
  }
  groupIds() {
    return this._perGroup.keys();
  }
  track(t) {
    const e = t.id;
    if (this._perGroup.has(e)) return;
    const n = new Pt();
    this._perGroup.set(e, n), this.host.syncComposerEditorsInGroup(t), n.add(t.onDidCloseEditor(i => {
      i.editor.typeId === iF && this.host.deregisterEditor(e, i.editor.resource.path);
    })), n.add(t.onWillOpenEditor(i => {
      i.editor?.typeId === iF && this.host.registerEditor(e, i.editor.resource.path);
    })), n.add(t.onDidModelChange(i => {
      i.kind === 13 && (!i.editor || i.editor.typeId !== iF || this.host.syncPinnedStorageFromEditorSticky(t, i.editor));
    })), n.add(t.onWillDispose(() => {
      this.host.onGroupWillDispose(e), this.release(e);
    }));
  }
  release(t) {
    this._perGroup.deleteAndDispose(t);
  }
};
iS(), E(), Ve(), ur(), Vi(), wg(), f1(), kt(), nu(), kc(), jl(), dk(), g1(), Hl(), C2(), $Sv();
var oqc = class extends lQe {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(e, n, i, r, s, o, a, l, c, u), this.composerService = d, this.composerDataService = h, this.composerViewsService = p, this._solidDisposable = this._register(new ei()), this._composerId = t;
  }
  renderBody(t) {
    super.renderBody(t), this._container = t, this.rerender(t);
  }
  focus() {
    super.focus(), this.composerViewsService.focus(this._composerId);
  }
  getActionsContext() {
    return {
      view: "pane",
      source: "composer_header"
    };
  }
  getComposerId() {
    return this._composerId;
  }
  rerender(t) {
    this._solidDisposable.value = BQl(t, this.instantiationService, "pane", this._composerId);
  }
};
oqc = Ae([F(2, Nl), F(3, Og), F(4, fi), F(5, Dr), F(6, KS), F(7, _n), F(8, oc), F(9, Ul), F(10, iv), F(11, ep), F(12, no), F(13, Uy)], oqc), C2(), Bg(), cI();