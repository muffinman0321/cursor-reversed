var E2S = "inlineAgentTabsHostChanged",
  qne = class extends QAt {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D) {
      super("workbench.parts.auxiliarybar", {
        hasTitle: () => this.shouldRenderTitleArea(),
        borderWidth: () => aI(t, v) ? 0 : 1
      }, qne.activeViewSettingsKey, jZh.bindTo(l), LUn.bindTo(l), "auxiliarybar", "auxiliarybar", void 0, z6o, e, t, n, i, r, s, o, a, c, l, u, p, f, v, g), this.commandService = h, this.configurationService = g, this.labelService = b, this.workspaceContextService = y, this.agentLayoutService = w, this.editorService = E, this.editorGroupsService = x, this.chatEditorGroupService = A, this.embeddedAuxBarEditorPartService = M, this.aiServerConfigService = D, this.minimumHeight = 0, this.maximumHeight = Number.POSITIVE_INFINITY, this.titleWasCreatedOffDOM = !1, this.inlineControlsDisposables = this._register(new on()), this.agentTitleCustomizationDisposables = this._register(new on()), this.isDisposed = !1, this.isLayoutingEmbeddedPart = !1, this.configuration = this.resolveConfiguration(), this._register(g.onDidChangeConfiguration(F => {
        F.affectsConfiguration("workbench.secondarySideBar.showLabels") && (this.configuration = this.resolveConfiguration(), this.updateCompositeBar(!0));
      })), this._register(t.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(() => {
        this.handleUnificationFlagChange();
      })), this._register(_xt(() => {
        this.handleUnificationFlagChange();
      }));
      const L = new Set([nNe, ype.key]);
      this._register(l.onDidChangeContext(F => {
        F.affectsSome(L) && this.handleUnificationFlagChange();
      })), this._register(Rh(t, "unifiedAppLayout")).recomputeInitiallyAndOnChange(this._store, () => {
        this.handleUnificationFlagChange();
      }), this._register(i.onDidChangePartVisibility(() => {
        this.handleUnificationFlagChange();
      })), this._register(this.configurationService.onDidChangeConfiguration(F => {
        F.affectsConfiguration("workbench.sideBar.location") && this.handleUnificationFlagChange();
      })), this._register(this.workspaceContextService.onDidChangeWorkspaceName(() => {
        this.updateWorkspaceName();
      })), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
        this.updateWorkspaceName();
      })), this._register(iue(() => {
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
      const e = this.getActivePaneComposite();
      if (!e) return;
      const t = e.getOptimalWidth();
      if (typeof t == "number") return Math.max(t, 540);
    }
    isNoTitlebarLayoutActive() {
      return tat(this.contextKeyService);
    }
    shouldMountAgentTitleCompositeBar() {
      return aI(this.storageService, this.experimentService) || !this.isNoTitlebarLayoutActive() ? !1 : !this.layoutService.isVisible("workbench.parts.unifiedsidebar", rn);
    }
    shouldShowAgentTitleTabs() {
      return this.shouldMountAgentTitleCompositeBar() ? this.layoutService.isVisible("workbench.parts.auxiliarybar", rn) : !1;
    }
    shouldRenderTitleArea(e) {
      const t = this.layoutService.isVisible("workbench.parts.auxiliarybar", rn),
        n = this.layoutService.isVisible("workbench.parts.unifiedsidebar", rn);
      return aI(this.storageService, this.experimentService) ? this.isNoTitlebarLayoutActive() && t : this.isNoTitlebarLayoutActive() ? this.contextKeyService.getContextKeyValue(ype.key) === !0 && !n ? typeof e == "boolean" ? e : this.shouldShowAgentTitleTabs() : t : !0;
    }
    shouldCustomizeAgentTitleArea() {
      return !aI(this.storageService, this.experimentService);
    }
    getContainerForHoverHistoryIcon(e) {
      function t(o) {
        return cu(o) && o.isConnected ? o : null;
      }
      const n = e.querySelector(".composite-bar-container"),
        i = t(n),
        r = this.getContainer()?.querySelector(".inline-agent-tabs-container .composite-bar-container, .inline-agent-tabs-empty-chat-container .composite-bar-container") ?? null,
        s = t(r);
      return this.isNoTitlebarLayoutActive() ? s ?? i : i;
    }
    moveSidebarToggleToParentEdge(e, t, n) {
      (n ? e.parentElement === t && t.firstElementChild === e : e.parentElement === t && t.lastElementChild === e) || (n ? t.insertBefore(e, t.firstElementChild) : t.appendChild(e));
    }
    getEmbeddedAuxBarTabActionContainer(e) {
      const t = this.embeddedAuxBarEditorPartService.getFirstGroup(),
        n = e ? t?.leftActionsContainer : t?.layoutActionsContainer;
      return cu(n) && n.isConnected ? n : null;
    }
    insertAgentTitleActionsContainer(e, t) {
      const n = e.querySelector(".title-actions");
      cu(n) && (t.parentElement !== n || n.firstElementChild !== t) && n.insertBefore(t, n.firstChild);
    }
    insertSidebarToggleContainer(e, t) {
      const n = this.isNoTitlebarLayoutActive(),
        i = e.isConnected,
        r = this.layoutService.isAgentsSidebarOnLeft();
      if (aI(this.storageService, this.experimentService) && (!i || n)) {
        const a = this.getEmbeddedAuxBarTabActionContainer(r);
        if (a) {
          this.moveSidebarToggleToParentEdge(t, a, r);
          return;
        }
      }
      const o = this.getContainerForHoverHistoryIcon(e);
      if (o) {
        const a = n ? o : e;
        this.moveSidebarToggleToParentEdge(t, a, r);
        return;
      }
    }
    getSidebarToggleHistoryMenuAlignment() {
      return this.layoutService.isAgentsSidebarOnLeft() ? "left-edge-below" : "right-edge-below";
    }
    get priority() {
      return this.layoutService.isVisible("workbench.parts.editor", rn) ? S6e.Low : S6e.High;
    }
    create(e) {
      super.create(e), this.handleUnificationFlagChange();
      const t = this.getContainer();
      if (t) {
        const n = this._register(new sc(() => {
          this.isNoTitlebarLayoutActive() && this.updateAgentTitleAreaCustomization();
        }, 0));
        this._register(Yt(t, E2S, () => {
          n.schedule();
        })), this.widthStorageScheduler = this._register(new sc(() => {
          this.lastStoredClassicWidth !== void 0 && this.storageService.store("cursor/layout/editor.auxiliaryBar.width", String(this.lastStoredClassicWidth), 1, 0);
        }, 200));
        const i = new ResizeObserver(r => {
          for (const s of r) {
            const o = Number(s.contentRect?.width);
            !Number.isFinite(o) || o <= 0;
          }
        });
        i.observe(t), this._register({
          dispose: () => i.disconnect()
        });
      }
    }
    async handleUnificationFlagChange() {
      if (!this.element) return;
      this.updateInlineControls();
      const e = this.shouldShowAgentTitleTabs(),
        t = !this.shouldRenderTitleArea(e),
        n = this.getTitleArea(),
        i = this.getContainer();
      i && i.classList.toggle("auxiliary-bar-show-agent-tabs", !t), n && n.classList.toggle("inline-agent-tabs-detached", e), n && i && (t ? n.isConnected ? (n.remove(), this.titleWasCreatedOffDOM = !0) : xp(n) : (this.titleWasCreatedOffDOM && !n.isConnected && (BCe(i, n), this.titleWasCreatedOffDOM = !1), Jg(n))), this.updateEmbeddedEditorPartContainer(!0, i), this.updateAgentTitleAreaCustomization(), this.updateChatEditorGroupSidebarToggle(), this.clearEmbeddedEditorFallbackTitleRow(), this.element && this.updateCompositeBar(), this.updateStyles(), this._onDidChange.fire(void 0), this.workspaceHeaderContainer && this.isNoTitlebarLayoutActive() && (this.pendingHeaderPositioningTimeout !== void 0 && rn.clearTimeout(this.pendingHeaderPositioningTimeout), this.pendingHeaderPositioningTimeout = rn.setTimeout(() => {
        this.pendingHeaderPositioningTimeout = void 0, this.scheduleWorkspaceHeaderPositioning();
      }, 100));
    }
    updateEmbeddedEditorPartContainer(e, t) {
      if (!t) return;
      const n = t.querySelector(".content");
      if (!n) return;
      const i = aI(this.storageService, this.experimentService);
      if (e && i) {
        t.classList.add("using-embedded-editor-part"), this.dimension && this.contentPosition && this.layout(this.dimension.width, this.dimension.height, this.contentPosition.top, this.contentPosition.left), this.embeddedEditorPartContainer ? this.embeddedEditorPartContainer.isConnected || (n.style.position = "relative", n.appendChild(this.embeddedEditorPartContainer)) : (n.style.position = "relative", this.embeddedEditorPartContainer = ze(".embedded-aux-bar-editor-container"), this.embeddedEditorPartContainer.style.position = "absolute", this.embeddedEditorPartContainer.style.top = "0", this.embeddedEditorPartContainer.style.left = "0", this.embeddedEditorPartContainer.style.right = "0", this.embeddedEditorPartContainer.style.bottom = "0", n.appendChild(this.embeddedEditorPartContainer));
        const r = n.querySelector(".composite");
        cu(r) && (r.style.display = "none"), this.chatEditorGroupService.ensureEmbeddedPartContainer(this.embeddedEditorPartContainer);
      } else {
        t.classList.remove("using-embedded-editor-part"), this.embeddedEditorPartContainer && (this.chatEditorGroupService.disposeEmbeddedPart(), this.embeddedEditorPartContainer.remove(), this.embeddedEditorPartContainer = void 0), n.style.position = "", this.dimension && this.contentPosition && this.layout(this.dimension.width, this.dimension.height, this.contentPosition.top, this.contentPosition.left);
        const r = n.querySelector(".composite");
        cu(r) && (r.style.display = "");
      }
    }
    updateInlineControls() {
      const e = this.getContainer();
      if (!e) return;
      if (!this.isNoTitlebarLayoutActive()) {
        this.inlineControlsDisposables.clear(), this.workspaceHeaderContainer?.parentElement && this.workspaceHeaderContainer.remove(), this.workspaceHeaderContainer = void 0, this.workspaceNameElement = void 0;
        return;
      }
      if (this.inlineControlsDisposables.value) {
        this.workspaceHeaderContainer && !this.workspaceHeaderContainer.isConnected && (e.appendChild(this.workspaceHeaderContainer), this.updateWorkspaceName()), this.scheduleWorkspaceHeaderPositioning();
        return;
      }
      const i = new We();
      this.inlineControlsDisposables.value = i, this.workspaceHeaderContainer = ze(".auxiliary-bar-workspace-header"), this.workspaceNameElement = ze(".auxiliary-bar-workspace-name"), this.workspaceHeaderContainer.appendChild(this.workspaceNameElement), e.appendChild(this.workspaceHeaderContainer), this.updateWorkspaceName(), this.setupWorkspaceHeaderResizeObserver(), this.scheduleWorkspaceHeaderPositioning();
    }
    setupWorkspaceHeaderResizeObserver() {
      this.workspaceHeaderResizeObserver && (this.workspaceHeaderResizeObserver.disconnect(), this.workspaceHeaderResizeObserver = void 0);
      const e = this.getContainer();
      !e || !this.workspaceHeaderContainer || (this.workspaceHeaderResizeObserver = new ResizeObserver(() => {
        this.scheduleWorkspaceHeaderPositioning();
      }), this.workspaceHeaderResizeObserver.observe(e), this.inlineControlsDisposables.value?.add({
        dispose: () => {
          this.workspaceHeaderResizeObserver?.disconnect(), this.workspaceHeaderResizeObserver = void 0;
        }
      }));
    }
    scheduleWorkspaceHeaderPositioning() {
      this.workspaceHeaderPositioningScheduler || (this.workspaceHeaderPositioningScheduler = this._register(new sc(() => {
        this.updateWorkspaceHeaderVisibility();
      }, 50))), this.workspaceHeaderPositioningScheduler.schedule();
    }
    updateWorkspaceHeaderVisibility() {
      if (!this.workspaceHeaderContainer) return;
      const e = this.getContainer(),
        t = this.getTitleArea();
      if (!e || !t) {
        this.workspaceHeaderContainer.style.removeProperty("--aux-workspace-header-left-inset"), this.workspaceHeaderContainer.style.removeProperty("--aux-workspace-header-right-inset");
        return;
      }
      const n = e.getBoundingClientRect();
      if (n.width <= 0) return;
      const i = 100,
        r = 12,
        s = y => {
          if (!cu(y)) return;
          const w = rn.getComputedStyle(y);
          if (w.display === "none" || w.visibility === "hidden") return;
          const E = y.getBoundingClientRect();
          if (!(E.width <= 0 || E.height <= 0)) return E;
        },
        o = n.left + n.width / 2,
        a = y => y.flatMap(w => [...rn.document.querySelectorAll(w)]);
      let c = i,
        l = "min-side-inset",
        u = i;
      const h = [".part.titlebar .titlebar-left > .left-action-toolbar-container", ".part.titlebar .titlebar-left > .left-action-toolbar-container > .left-other-actions-container", ".part.titlebar .titlebar-left > .left-action-toolbar-container > .navigation-actions-container"];
      for (const y of a(h)) {
        const w = s(y);
        if (!w) continue;
        const E = w.right - n.left + r;
        E > u && (u = E, l = y.className || y.tagName.toLowerCase()), c = Math.max(c, Math.ceil(E));
      }
      let p = i,
        g = "min-side-inset",
        f = i;
      const v = [".part.titlebar .titlebar-right > .action-toolbar-container", ".part.titlebar .titlebar-right > .window-controls-container"];
      for (const y of a(v)) {
        const w = s(y);
        if (!w) continue;
        const E = n.right - w.left + r;
        E > f && (f = E, g = y.className || y.tagName.toLowerCase()), p = Math.max(p, Math.ceil(E));
      }
      const b = [".left-other-actions-container", ".left-actions-container", ".auxiliary-bar-title-sidebar-toggle", ".global-actions .action-item", ".auxiliary-bar-title-hide-toolbar .action-item"];
      for (const y of b.flatMap(w => [...t.querySelectorAll(w)])) {
        const w = s(y);
        if (!w) continue;
        const E = y.className || y.tagName.toLowerCase();
        if (w.right <= o) {
          const x = w.right - n.left + r;
          x > u && (u = x, l = E), c = Math.max(c, Math.ceil(x));
          continue;
        }
        if (w.left >= o) {
          const x = n.right - w.left + r;
          x > f && (f = x, g = E), p = Math.max(p, Math.ceil(x));
          continue;
        }
      }
      this.workspaceHeaderContainer.style.setProperty("--aux-workspace-header-left-inset", `${c}px`), this.workspaceHeaderContainer.style.setProperty("--aux-workspace-header-right-inset", `${p}px`);
    }
    createSidebarToggleToolbar(e) {
      return this.instantiationService.createInstance(MI, e, {
        actionViewItemProvider: (t, n) => {
          const i = {
              ...n,
              useEventAsContext: !0
            },
            r = this.instantiationService.createInstance(class extends TM {
              getTooltip() {
                return this.action.tooltip;
              }
              updateAriaLabel() {
                this.element && this.element.setAttribute("aria-label", this.action.label);
              }
            }, void 0, t, i),
            s = r.render.bind(r);
          return r.render = o => {
            s(o), o.setAttribute(VMe, t.id), o.setAttribute("data-history-menu-alignment", this.getSidebarToggleHistoryMenuAlignment());
          }, r;
        },
        orientation: p1.HORIZONTAL,
        hiddenItemStrategy: -1,
        getKeyBinding: t => this.keybindingService.lookupKeybinding(t.id),
        icon: !0,
        label: !1
      });
    }
    createSidebarToggleAction() {
      const e = k(3263, null),
        t = new dr("auxiliaryBar.showAgentsSidebar", e, "", !0, async () => {
          await this.hideComposerHistoryFlyout(), await this.commandService.executeCommand(yOe, {
            triggered_by: "mouse"
          });
        }),
        i = this.keybindingService.lookupKeybinding(fyr)?.getLabel();
      return t.tooltip = i ? k(3264, null, e, i) : e, this.updateSidebarToggleActionState(t), t;
    }
    updateSidebarToggleActionState(e) {
      const t = this.layoutService.isVisible("workbench.parts.unifiedsidebar", rn),
        n = this.layoutService.isAgentsSidebarOnLeft(),
        i = Ft.asClassName(n ? wWe : CWe),
        r = !t && !aI(this.storageService, this.experimentService);
      e.class = `${i}${r ? " auxiliary-bar-sidebar-toggle-icon-off" : ""}`;
    }
    disposeChatEditorGroupSidebarToggle() {
      this.chatEditorGroupSidebarToggleToolbar?.dispose(), this.chatEditorGroupSidebarToggleToolbar = void 0, this.chatEditorGroupSidebarToggleAction?.dispose(), this.chatEditorGroupSidebarToggleAction = void 0, this.chatEditorGroupSidebarToggleContainer?.parentElement && this.chatEditorGroupSidebarToggleContainer.remove(), this.chatEditorGroupSidebarToggleContainer = void 0;
    }
    updateChatEditorGroupSidebarToggle() {
      const e = this.getTitleArea(),
        t = this.layoutService.isVisible("workbench.parts.unifiedsidebar", rn);
      if (!(aI(this.storageService, this.experimentService) && !t && !!e) || !e) {
        this.disposeChatEditorGroupSidebarToggle();
        return;
      }
      if (!this.chatEditorGroupSidebarToggleContainer) {
        const i = this.chatEditorGroupSidebarToggleContainer = ze(".auxiliary-bar-title-sidebar-toggle"),
          r = this.chatEditorGroupSidebarToggleToolbar = this.createSidebarToggleToolbar(i),
          s = this.chatEditorGroupSidebarToggleAction = this.createSidebarToggleAction();
        r.setActions([s], []);
      }
      this.insertSidebarToggleContainer(e, this.chatEditorGroupSidebarToggleContainer), this.chatEditorGroupSidebarToggleAction && this.updateSidebarToggleActionState(this.chatEditorGroupSidebarToggleAction);
    }
    updateAgentTitleAreaCustomization() {
      const e = this.getTitleArea();
      if (!this.shouldCustomizeAgentTitleArea() || !e) {
        this.disposeAgentTitleAreaCustomization();
        return;
      }
      this.agentTitleCustomizationDisposables.value ? this.agentTitleActionsContainer && this.insertAgentTitleActionsContainer(e, this.agentTitleActionsContainer) : (this.disposeAgentTitleAreaCustomization(), this.createAgentTitleAreaCustomization(e));
      const t = this.isNoTitlebarLayoutActive();
      this.agentTitleSidebarToggleContainer && this.insertSidebarToggleContainer(e, this.agentTitleSidebarToggleContainer), e.classList.add("auxiliary-bar-title--agent-mode");
      const n = this.layoutService.isVisible("workbench.parts.unifiedsidebar", rn),
        i = this.contextKeyService.getContextKeyValue(ype.key) === !0,
        r = this.layoutService.isVisible("workbench.parts.sidebar", rn),
        s = this.layoutService.getSideBarPosition() === 1,
        o = t && i && (s && !r || !s && !n);
      if (this.agentTitleActions && this.agentTitleActionsToolbar) {
        const {
            newAgentAction: c,
            historyAction: l,
            menuAction: u
          } = this.agentTitleActions,
          h = [];
        o || (h.push(c), !n && l && h.push(l), h.push(u)), this.agentTitleActionsToolbar.setActions(OV(h), []);
      }
      this.agentTitleActionsContainer && (!o ? Jg(this.agentTitleActionsContainer) : xp(this.agentTitleActionsContainer));
      const a = !n;
      this.agentTitleSidebarToggleContainer && (a ? Jg(this.agentTitleSidebarToggleContainer) : xp(this.agentTitleSidebarToggleContainer)), this.hideComposerHistoryFlyout(), this.agentTitleSidebarToggleAction && this.updateSidebarToggleActionState(this.agentTitleSidebarToggleAction), this.toolBar && (xp(this.toolBar.getElement()), this.invalidateToolbarWidthCache());
    }
    createAgentTitleAreaCustomization(e) {
      this.agentTitleCustomizationDisposables.clear();
      const t = e.querySelector(".title-actions");
      if (!t) return;
      const n = new We();
      this.agentTitleCustomizationDisposables.value = n, e.classList.add("auxiliary-bar-title--agent-mode");
      const i = this.agentTitleActionsContainer = ze(".auxiliary-bar-title-hide-toolbar");
      t.insertBefore(i, t.firstChild);
      const r = this.agentTitleSidebarToggleContainer = ze(".auxiliary-bar-title-sidebar-toggle");
      this.insertSidebarToggleContainer(e, r);
      const s = this.agentTitleSidebarToggleToolbar = this.createSidebarToggleToolbar(r),
        o = this.agentTitleSidebarToggleAction = this.createSidebarToggleAction();
      s.setActions([o], []), n.add(o), n.add(s);
      const a = this.instantiationService.invokeFunction(M => M.get(Qs)),
        c = this.agentTitleActionsToolbar = this.instantiationService.createInstance(MI, i, {
          actionViewItemProvider: (M, D) => {
            const L = {
              ...D,
              useEventAsContext: !0
            };
            let O;
            M.id === xq ? O = this.instantiationService.createInstance(lSr, void 0, M, L, () => a.selectedComposerId) : O = this.instantiationService.createInstance(TM, void 0, M, L);
            const F = O.render.bind(O);
            return O.render = H => {
              F(H), H.setAttribute(VMe, M.id), M.id === xq && (H.setAttribute("data-history-surface", "auxiliarybar-header"), O.element?.setAttribute("data-history-surface", "auxiliarybar-header"));
            }, O;
          },
          orientation: p1.HORIZONTAL,
          hiddenItemStrategy: -1,
          getKeyBinding: M => this.keybindingService.lookupKeybinding(M.id),
          icon: !0,
          label: !1
        }),
        l = k(3265, null),
        u = new dr("auxiliaryBar.newAgentMenu", l, Ft.asClassName(Oe.addTwo), !0, async () => {
          await this.commandService.executeCommand(goe, {
            view: "pane",
            source: "composer_header"
          });
        });
      u.tooltip = l;
      const h = k(3266, null),
        p = new dr(xq, h, Ft.asClassName(Oe.historyTwo), !0, async () => {
          const M = this.instantiationService.invokeFunction(L => L.get(Hh)),
            D = a.selectedComposerId;
          if (D) {
            const L = await a.getComposerHandleById(D);
            L && (!!(L.data.shouldShowHistory || L.data.shouldShowHistoryEditor) ? M.hideComposerHistory(L) : M.showComposerHistory(L));
          }
        }),
        f = this.keybindingService.lookupKeybinding(xq)?.getLabel();
      p.tooltip = f ? k(3267, null, h, f) : h;
      const v = k(3268, null),
        b = new dr("auxiliaryBar.close", v, Ft.asClassName(Oe.close), !0, async () => {
          try {
            this.instantiationService.invokeFunction(D => D.get(Yo)).trackEvent("composer.close_chat_sidebar", {
              source: "close_sidebar_cross"
            });
          } catch {}
          this.layoutService.setPartHidden(!0, "workbench.parts.auxiliarybar");
        });
      b.tooltip = v;
      const y = k(3269, null),
        w = new dr(CWt, y, Ft.asClassName(Oe.ellipsisTwo), !0, async M => {
          await this.commandService.executeCommand(CWt, M);
        });
      w.tooltip = y, this.agentTitleActions = {
        newAgentAction: u,
        menuAction: w,
        historyAction: p,
        closeAction: b
      }, n.add(u), p && n.add(p), n.add(w), b && n.add(b);
      const E = [u];
      p && E.push(p), E.push(w), b && E.push(b), c.setActions(E), n.add(c);
      const x = this.agentTitleChatNameElement = ze("span.auxiliary-bar-chat-title");
      e.insertBefore(x, t), this.updateAgentChatTitle();
      const A = () => {
        this.updateAgentChatTitle();
        for (const M of [500, 2e3, 5e3]) {
          const D = Ii(e).setTimeout(() => this.updateAgentChatTitle(), M);
          n.add({
            dispose: () => Ii(e).clearTimeout(D)
          });
        }
      };
      n.add(a.onDidChangeLastFocusedComposerId(() => {
        A();
      }));
    }
    async hideComposerHistoryFlyout() {
      await this.setComposerHistoryFlyoutVisibility(!1);
    }
    async setComposerHistoryFlyoutVisibility(e) {
      const t = this.instantiationService.invokeFunction(o => o.get(Hh)),
        n = this.instantiationService.invokeFunction(o => o.get(Qs)),
        i = n.selectedComposerId;
      if (!i) return;
      const r = await n.getComposerHandleById(i);
      if (!(!r || !!(r.data.shouldShowHistory || r.data.shouldShowHistoryEditor) === e)) {
        if (e) {
          t.showComposerHistory(r);
          return;
        }
        t.hideComposerHistory(r);
      }
    }
    updateAgentChatTitle() {
      if (!this.agentTitleChatNameElement) return;
      const e = this.instantiationService.invokeFunction(c => c.get(Qs)),
        t = this.instantiationService.invokeFunction(c => c.get(ah)),
        n = this.getActivePaneComposite()?.getId(),
        i = n ? t.getViewContainerById(n) : void 0,
        r = i ? e.getComposerIdFromViewContainer(i) : void 0;
      if (!r) return;
      const s = r;
      let o = s ? e.getComposerTitle(s) : "";
      o.startsWith("[WORKTREE] ") && (o = o.substring(11));
      const a = o || "New Agent";
      this.agentTitleChatNameElement.textContent !== a && (this.agentTitleChatNameElement.textContent = a, this.agentTitleChatNameElement.title = o || "");
    }
    clearEmbeddedEditorFallbackTitleRow() {
      aI(this.storageService, this.experimentService) && (this.titleLabelElement && (this.titleLabelElement.textContent = "", this.titleLabelElement.removeAttribute("custom-hover")), this.toolBar?.setActions([], []), this.invalidateToolbarWidthCache());
    }
    disposeAgentTitleAreaCustomization() {
      const e = this.getTitleArea();
      e && e.classList.remove("auxiliary-bar-title--agent-mode"), this.toolBar && (Jg(this.toolBar.getElement()), this.invalidateToolbarWidthCache()), this.agentTitleCustomizationDisposables.clear(), this.agentTitleActionsToolbar?.dispose(), this.agentTitleActionsToolbar = void 0, this.agentTitleSidebarToggleToolbar?.dispose(), this.agentTitleSidebarToggleToolbar = void 0, this.agentTitleActionsContainer?.parentElement && this.agentTitleActionsContainer.remove(), this.agentTitleActionsContainer = void 0, this.agentTitleSidebarToggleContainer?.parentElement && this.agentTitleSidebarToggleContainer.remove(), this.agentTitleSidebarToggleContainer = void 0, this.agentTitleSidebarToggleAction = void 0, this.agentTitleActions = void 0, this.agentTitleChatNameElement?.parentElement && this.agentTitleChatNameElement.remove(), this.agentTitleChatNameElement = void 0;
    }
    createTitleArea(e) {
      const t = ze(".composite");
      return this.titleWasCreatedOffDOM = !0, super.createTitleArea(t);
    }
    resolveConfiguration() {
      const e = "default",
        n = this.configurationService.getValue("workbench.secondarySideBar.showLabels") !== !1;
      return {
        position: e,
        canShowLabels: !0,
        showLabels: n
      };
    }
    updateStyles() {
      super.updateStyles();
      const e = al(this.getContainer()),
        t = this.shouldShowAgentTitleTabs(),
        n = this.getColor(C2e) || this.getColor(hc) || "var(--cursor-stroke-primary)",
        i = this.layoutService.getSideBarPosition() === 1;
      t ? (e.style.backgroundColor = "", e.style.setProperty("--composer-pane-background", "var(--vscode-editor-background)"), e.style.background = "var(--composer-pane-background)", e.style.width = "100%") : (e.style.removeProperty("--composer-pane-background"), e.style.background = "", e.style.backgroundColor = "var(--vscode-editor-background)", e.style.width = ""), e.style.color = this.getColor(FXt) || "", e.style.borderLeftColor = n, e.style.borderRightColor = n;
      const r = this.contextKeyService.getContextKeyValue(ype.key) === !0,
        s = this.layoutService.isVisible("workbench.parts.editor", rn),
        o = !aI(this.storageService, this.experimentService) || !r && s,
        a = o && !i,
        c = o && i;
      e.style.borderLeftStyle = a ? "solid" : "none", e.style.borderRightStyle = c ? "solid" : "none", e.style.borderLeftWidth = a ? "1px" : "0px", e.style.borderRightWidth = c ? "1px" : "0px";
    }
    getCompositeBarOptions() {
      const e = this;
      return {
        partContainerClass: "auxiliarybar",
        pinnedViewContainersKey: qne.pinnedViewsKey,
        placeholderViewContainersKey: qne.placeholdeViewContainersKey,
        viewContainersWorkspaceStateKey: qne.viewContainersWorkspaceStateKey,
        initialViewContainersKey: qne.initialViewContainersKey,
        icon: !this.configuration.showLabels,
        orientation: p1.HORIZONTAL,
        recomputeSizes: !0,
        activityHoverOptions: {
          position: () => this.getCompositeBarPosition() === HH.BOTTOM ? Al.ABOVE : Al.BELOW
        },
        fillExtraContextMenuActions: t => {},
        compositeSize: 0,
        iconSize: 16,
        get overflowActionSize() {
          return e.getCompositeBarPosition() === HH.TITLE ? 40 : 30;
        },
        colors: t => {
          const i = e.shouldShowAgentTitleTabs() ? t.getColor(Fh) : t.getColor(cj);
          return {
            activeBackgroundColor: i,
            inactiveBackgroundColor: i,
            get activeBorderBottomColor() {
              return e.getCompositeBarPosition() === HH.TITLE ? t.getColor(j6o) : t.getColor($6o);
            },
            get activeForegroundColor() {
              return e.getCompositeBarPosition() === HH.TITLE ? t.getColor(Vrt) : t.getColor(jrt);
            },
            get inactiveForegroundColor() {
              return e.getCompositeBarPosition() === HH.TITLE ? t.getColor(G6o) : t.getColor(H6o);
            },
            badgeBackground: t.getColor(aHe),
            badgeForeground: t.getColor(cHe),
            get dragAndDropBorder() {
              return e.getCompositeBarPosition() === HH.TITLE ? t.getColor(V6o) : t.getColor(W6o);
            }
          };
        },
        compact: !0,
        scrollable: !0
      };
    }
    shouldShowCompositeBar() {
      return this.isNoTitlebarLayoutActive() ? this.shouldMountAgentTitleCompositeBar() : !this.layoutService.isVisible("workbench.parts.unifiedsidebar", rn);
    }
    layout(e, t, n, i) {
      let r = t;
      super.layout(e, r, n, i), this.layoutEmbeddedEditorPart(e, r, n, i), this.updateChatEditorGroupSidebarToggle(), this.workspaceHeaderContainer && this.isNoTitlebarLayoutActive() && this.scheduleWorkspaceHeaderPositioning();
    }
    layoutEmbeddedEditorPart(e, t, n, i) {
      if (this.isLayoutingEmbeddedPart || !aI(this.storageService, this.experimentService)) return;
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
        c = Math.max(0, t - a),
        l = n + a;
      s.layout(e, c, l, i);
    }
    onTitleAreaUpdate(e) {
      super.onTitleAreaUpdate(e), this.clearEmbeddedEditorFallbackTitleRow();
    }
    getCompositeBarPosition() {
      switch (this.configuration.position) {
        case "top":
          return HH.TOP;
        case "bottom":
          return HH.BOTTOM;
        case "hidden":
          return HH.TITLE;
        case "default":
          return HH.TITLE;
        default:
          return HH.TITLE;
      }
    }
    createHeaderArea() {
      const e = super.createHeaderArea(),
        t = ze(".auxiliary-bar-global-header"),
        n = this.headerFooterCompositeBarDispoables.add(this.instantiationService.createInstance(een, Le.AuxiliaryBarHeader, void 0, void 0)),
        i = this.headerFooterCompositeBarDispoables.add(this.instantiationService.createInstance(MI, t, {
          actionViewItemProvider: (r, s) => this.headerActionViewItemProvider(r, s),
          orientation: p1.HORIZONTAL,
          hiddenItemStrategy: -1,
          getKeyBinding: r => this.keybindingService.lookupKeybinding(r.id)
        }));
      return i.setActions(OV(n.getPrimaryActions())), this.headerFooterCompositeBarDispoables.add(n.onDidChange(() => i.setActions(OV(n.getPrimaryActions())))), e.appendChild(t), e;
    }
    updateWorkspaceName() {
      const e = this.workspaceContextService.getWorkspace(),
        t = this.labelService.getWorkspaceLabel(e, {
          verbose: 0
        }) || "";
      this.workspaceNameElement && (this.workspaceNameElement.textContent = t);
    }
    headerActionViewItemProvider(e, t) {
      const n = {
        ...t,
        useEventAsContext: !0
      };
      return this.instantiationService.createInstance(TM, void 0, e, n);
    }
    toJSON() {
      return {
        type: "workbench.parts.auxiliarybar"
      };
    }
    dispose() {
      this.isDisposed = !0, this.pendingHeaderPositioningTimeout !== void 0 && (rn.clearTimeout(this.pendingHeaderPositioningTimeout), this.pendingHeaderPositioningTimeout = void 0), this.disposeAgentTitleAreaCustomization(), this.disposeChatEditorGroupSidebarToggle(), this.workspaceHeaderResizeObserver?.disconnect(), this.workspaceHeaderResizeObserver = void 0, super.dispose();
    }
  };
qne.activeViewSettingsKey = "workbench.auxiliarybar.activepanelid", qne.pinnedViewsKey = "workbench.auxiliarybar.pinnedPanels", qne.placeholdeViewContainersKey = "workbench.auxiliarybar.placeholderPanels", qne.viewContainersWorkspaceStateKey = "workbench.auxiliarybar.viewContainersWorkspaceState", qne.initialViewContainersKey = "workbench.auxiliarybar.initialViewContainers", qne = re([C(0, pi), C(1, _n), C(2, Jo), C(3, Vc), C(4, Yr), C(5, _a), C(6, wt), C(7, Gr), C(8, ah), C(9, Tn), C(10, Ua), C(11, Wn), C(12, hu), C(13, qt), C(14, Yo), C(15, zr), C(16, pc), C(17, ei), C(18, LN), C(19, hn), C(20, ys), C(21, Fne), C(22, Fte), C(23, KS)], qne), I(), Jt(), tg(), Rb(), zo(), Ir(), ut(), mm(), ni(), wi(), Sn(), dn(), ka(), yu(), nt(), ao(), tr(), Vn(), oc(), us(), Id(), My(), bd(), ea(), Ks(), mc(), ep();