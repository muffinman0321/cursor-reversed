setPanelHidden(e, n) {
      if (!this.workbenchGrid) return;
      const i = this.isUnifiedMode(),
        r = !this.isVisible("workbench.parts.panel"),
        s = i && (this.agentChatMaximizedContext?.get() === !0 || this.wasMaximized === !0) && !this.isVisible("workbench.parts.editor", Ut) && this.isVisible("workbench.parts.auxiliarybar");
      if (!e && r && s) {
        this.setUnifiedMaximizeState(!1, {
          skipHideSidebar: !0
        }).then(() => {
          this.setPanelHidden(!1, n);
        });
        return;
      }
      this.stateModel.setRuntimeValue(Yl.PANEL_HIDDEN, e), this.stateModel.save(!0, !1), e ? this.mainContainer.classList.add("nopanel") : this.mainContainer.classList.remove("nopanel");
      let o = !1;
      if (e && this.paneCompositeService.getActivePaneComposite(1)) this.paneCompositeService.hideActivePaneComposite(1), o = i ? !1 : !pY;else if (!e && !this.paneCompositeService.getActivePaneComposite(1)) {
        let a = this.paneCompositeService.getLastActivePaneCompositeId(1);
        if ((!a || !this.hasViews(a)) && (a = this.viewDescriptorService.getViewContainersByLocation(1).find(l => this.hasViews(l.id))?.id), a) {
          const l = !n;
          this.paneCompositeService.openPaneComposite(a, 1, l) || this.paneCompositeService.openPaneComposite(this.viewDescriptorService.getDefaultViewContainer(1)?.id, 1, l);
        }
      }
      r !== e && (this.workbenchGrid.setViewVisible(this.panelPartView, !e), !e && r && this.restorePanelSizeAfterRevealIfNeeded(), o && this.editorGroupService.mainPart.activeGroup.focus());
    }
    restorePanelSizeAfterRevealIfNeeded() {
      const e = $4(this.getPanelPosition()),
        n = this.getSize("workbench.parts.panel"),
        i = e ? n.height : n.width,
        r = e ? this.panelPartView.minimumHeight : this.panelPartView.minimumWidth;
      if (i > r * 1.5) return;
      const s = e ? this.mainContainerDimension.height : this.mainContainerDimension.width,
        o = e ? this.stateModel.getRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_HEIGHT) : this.stateModel.getRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_WIDTH),
        a = e ? s / 3 : s / 4,
        l = o || a,
        c = Math.min(s * .6, Math.max(s * .2, l));
      this.setSize("workbench.parts.panel", {
        width: e ? n.width : c,
        height: e ? c : n.height
      });
    }
    setAuxiliaryBarHidden(e, n, i) {
      if (e && !this.isZenModeActive() && this.isUnifiedMode() && uR0({
        layoutService: this,
        storageService: this.storageService
      }) && this.setUnifiedMaximizeState(!1), this.stateModel.setRuntimeValue(Yl.AUXILIARYBAR_HIDDEN, e), this.stateModel.save(!0, !1), e ? this.mainContainer.classList.add("noauxiliarybar") : this.mainContainer.classList.remove("noauxiliarybar"), e && !i && this.paneCompositeService.getActivePaneComposite(2)) this.paneCompositeService.hideActivePaneComposite(2), this.focusPanelOrEditor();else if (!e && !this.paneCompositeService.getActivePaneComposite(2)) {
        let a = this.paneCompositeService.getLastActivePaneCompositeId(2);
        if ((!a || !this.hasViews(a)) && (a = this.viewDescriptorService.getViewContainersByLocation(2).find(l => this.hasViews(l.id))?.id), a) {
          const l = !n;
          this.paneCompositeService.openPaneComposite(a, 2, l) || this.paneCompositeService.openPaneComposite(this.viewDescriptorService.getDefaultViewContainer(2)?.id, 2, l);
        }
      }
      if (!this.workbenchGrid || !this.auxiliaryBarPartView) return;
      const r = this.isUnifiedMode(),
        s = this.isUnifiedSidebarViewVisible();
      let o;
      if (r && s) {
        const a = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView);
        typeof a.width == "number" && Number.isFinite(a.width) && a.width > 0 && (o = a.width);
      }
      if (this.workbenchGrid.setViewVisible(this.auxiliaryBarPartView, !e), o !== void 0 && this.isUnifiedSidebarViewVisible()) {
        const a = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView);
        Math.abs(a.width - o) > 1 && this.workbenchGrid.resizeView(this.unifiedSidebarPartView, {
          width: o,
          height: a.height
        });
      }
      this.updateUnifiedSidebarVisibleContextKey();
    }
    updateUnifiedSidebarVisibleContextKey() {
      if (this.unifiedSidebarVisibleContextKey && this.agentSurfaceVisibleContextKey && this.workbenchGrid) {
        const e = this.isVisible("workbench.parts.unifiedsidebar");
        this.unifiedSidebarVisibleContextKey.set(e);
        const n = e || this.isVisible("workbench.parts.auxiliarybar");
        this.agentSurfaceVisibleContextKey.set(n);
      }
    }
    isExpectedUnifiedSidebarGridError(e) {
      const n = e instanceof Error ? e.message : String(e);
      return ["View not found", "Invalid from location", "Invalid location", "Invalid index", "Index out of bounds"].some(r => n.includes(r));
    }
    isUnifiedSidebarViewVisible() {
      try {
        return this.workbenchGrid.isViewVisible(this.unifiedSidebarPartView);
      } catch (e) {
        return this.isExpectedUnifiedSidebarGridError(e) || this.logService.warn("Unexpected error checking unified sidebar visibility:", e), !1;
      }
    }
    setUnifiedSidebarHidden(e, n) {
      if (!this.workbenchGrid) return;
      if (this.agentLayoutService?.isTogglingUnificationMode() || this.storageService.store("workbench.unifiedSidebar.hidden", e ? "true" : "false", 1, 1), e && this.isUnifiedSidebarViewVisible()) {
        const s = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView).width;
        typeof s == "number" && Number.isFinite(s) && s > 0 && this.storageService.store("workbench.unifiedSidebar.size", String(s), 1, 1);
      }
      try {
        this.workbenchGrid.setViewVisible(this.unifiedSidebarPartView, !e);
      } catch (r) {
        this.isExpectedUnifiedSidebarGridError(r) || this.logService.warn("Unexpected error toggling unified sidebar visibility:", r);
      }
      this.updateUnifiedSidebarVisibleContextKey();
    }
    setAuxiliaryBarHiddenWithoutClosingComposite(e) {
      this.setAuxiliaryBarHidden(e, void 0, !0);
    }
    setPartHidden(e, n, i = Ut) {
      if (!(e && this.wouldLeaveOnlyStatusBarVisible(n)) && !(!this.isUnifiedMode() && e && n === "workbench.parts.editor")) {
        switch (n) {
          case "workbench.parts.activitybar":
            this.setActivityBarHidden(e);
            break;
          case "workbench.parts.sidebar":
            this.setSideBarHidden(e);
            break;
          case "workbench.parts.editor":
            this.setEditorHidden(e);
            break;
          case "workbench.parts.banner":
            this.setBannerHidden(e);
            break;
          case "workbench.parts.auxiliarybar":
            this.setAuxiliaryBarHidden(e);
            break;
          case "workbench.parts.panel":
            this.setPanelHidden(e);
            break;
          case "workbench.parts.unifiedsidebar":
            this.setUnifiedSidebarHidden(e);
            break;
        }
        e && (n === "workbench.parts.editor" || n === "workbench.parts.panel" || n === "workbench.parts.auxiliarybar") && this.ensureMainContentAreaVisibleInvariant();
      }
    }
    ensureMainContentAreaVisibleInvariant() {
      const e = this.isVisible("workbench.parts.editor", Ut),
        n = this.isVisible("workbench.parts.panel"),
        i = this.isVisible("workbench.parts.auxiliarybar");
      if (!e && !n && !i) {
        if (this.isUnifiedMode() && (this.agentChatMaximizedContext?.get() === !0 || this.wasMaximized === !0)) {
          this.setUnifiedMaximizeState(!1);
          return;
        }
        this.setEditorHidden(!1, !0);
      }
    }
    hasMainWindowBorder() {
      return this.state.runtime.mainWindowBorder;
    }
    getMainWindowBorderRadius() {
      return this.state.runtime.mainWindowBorder && vr ? "10px" : void 0;
    }
    isPanelMaximized() {
      return (this.getPanelAlignment() === "center" || !$4(this.getPanelPosition())) && !this.isVisible("workbench.parts.editor", Ut);
    }
    updatePanelMaximizedClass() {
      this.isPanelMaximized() ? this.mainContainer.classList.add("panelmaximized") : this.mainContainer.classList.remove("panelmaximized");
    }
    getSideBarPosition() {
      return this.stateModel.getRuntimeValue(Yl.SIDEBAR_POSITION);
    }
    isAgentsSidebarOnLeft() {
      const e = this.contextKeyService.getContextKeyValue(nAn);
      return e === "left" ? !0 : e === "right" ? !1 : this.getSideBarPosition() === 1;
    }
    getPanelAlignment() {
      return this.stateModel.getRuntimeValue(Yl.PANEL_ALIGNMENT);
    }
    updateMenubarVisibility(e) {
      const n = this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, Ut);
      !e && this.workbenchGrid && n !== this.isVisible("workbench.parts.titlebar", Ut) && this.workbenchGrid.setViewVisible(this.titleBarPartView, n);
    }
    updateCustomTitleBarVisibility() {
      const e = this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, Ut),
        n = this.isVisible("workbench.parts.titlebar");
      this.workbenchGrid && e !== n && this.workbenchGrid.setViewVisible(this.titleBarPartView, e);
    }
    shouldShowTitleBar(e, n) {
      return !!Vil(this.configurationService, n, e);
    }
    toggleMenuBar() {
      let e = Sat(this.configurationService);
      typeof e != "string" && (e = "classic");
      let n;
      e === "visible" || e === "classic" ? n = hG(this.configurationService) ? "toggle" : "compact" : n = "classic", this.configurationService.updateValue("window.menuBarVisibility", n);
    }
    getPanelPosition() {
      return this.stateModel.getRuntimeValue(Yl.PANEL_POSITION);
    }
    setPanelPosition(e) {
      this.isVisible("workbench.parts.panel") || this.setPanelHidden(!1);
      const n = this.getPart("workbench.parts.panel"),
        i = a4e(this.getPanelPosition()),
        r = a4e(e),
        s = Pd(n.getContainer());
      s.classList.remove(i), s.classList.add(r), n.updateStyles();
      const o = this.workbenchGrid.getViewSize(this.panelPartView),
        a = this.workbenchGrid.getViewSize(this.sideBarPartView),
        l = this.workbenchGrid.getViewSize(this.auxiliaryBarPartView);
      let c = !this.isVisible("workbench.parts.editor", Ut);
      r !== i && !c && ($4(e) ? this.stateModel.setRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_WIDTH, o.width) : $4(KEi(i)) && this.stateModel.setRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_HEIGHT, o.height)), $4(e) && this.getPanelAlignment() !== "center" && c && (this.toggleMaximizedPanel(), c = !1), this.stateModel.setRuntimeValue(Yl.PANEL_POSITION, e);
      const u = this.isVisible("workbench.parts.sidebar"),
        d = this.isVisible("workbench.parts.auxiliarybar"),
        h = this.hasFocus("workbench.parts.panel");
      e === 2 ? this.workbenchGrid.moveView(this.panelPartView, c ? o.height : this.stateModel.getRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_HEIGHT), this.editorPartView, u3.Down) : e === 3 ? this.workbenchGrid.moveView(this.panelPartView, c ? o.height : this.stateModel.getRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_HEIGHT), this.editorPartView, u3.Up) : e === 1 ? this.workbenchGrid.moveView(this.panelPartView, c ? o.width : this.stateModel.getRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_WIDTH), this.editorPartView, u3.Right) : this.workbenchGrid.moveView(this.panelPartView, c ? o.width : this.stateModel.getRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_WIDTH), this.editorPartView, u3.Left), this.updatePanelMaximizedClass(), h && this.focusPart("workbench.parts.panel"), this.workbenchGrid.resizeView(this.sideBarPartView, a), u || this.setSideBarHidden(!0), this.workbenchGrid.resizeView(this.auxiliaryBarPartView, l), d || this.setAuxiliaryBarHidden(!0), $4(e) && this.adjustPartPositions(this.getSideBarPosition(), this.getPanelAlignment(), e), this._onDidChangePanelPosition.fire(r);
    }
    isWindowMaximized(e) {
      return this.state.runtime.maximized.has(fD(e));
    }
    updateWindowMaximizedState(e, n) {
      this.mainContainer.classList.toggle("maximized", n);
      const i = fD(e);
      n !== this.state.runtime.maximized.has(i) && (n ? this.state.runtime.maximized.add(i) : this.state.runtime.maximized.delete(i), this.updateWindowsBorder(), this._onDidChangeWindowMaximized.fire({
        windowId: i,
        maximized: n
      }));
    }
    getVisibleNeighborPart(e, n) {
      if (!this.workbenchGrid || !this.isVisible(e, Ut)) return;
      const i = this.workbenchGrid.getNeighborViews(this.getPart(e), n, !1);
      if (i) for (const r of i) {
        const s = ["workbench.parts.activitybar", "workbench.parts.editor", "workbench.parts.panel", "workbench.parts.auxiliarybar", "workbench.parts.sidebar", "workbench.parts.statusbar", "workbench.parts.titlebar"].find(o => (o !== "workbench.parts.activitybar" || this.activityBarPartView) && this.getPart(o) === r && this.isVisible(o, Ut));
        if (s !== void 0) return s;
      }
    }
    updateWorkbenchInsets(e) {
      if (!(e.top !== void 0 && e.top !== this.state.runtime.workbenchInsets.top || e.right !== void 0 && e.right !== this.state.runtime.workbenchInsets.right || e.bottom !== void 0 && e.bottom !== this.state.runtime.workbenchInsets.bottom || e.left !== void 0 && e.left !== this.state.runtime.workbenchInsets.left)) return;
      const i = !!this.workbenchGrid;
      e.top !== void 0 && (this.state.runtime.workbenchInsets.top = e.top), e.right !== void 0 && (this.state.runtime.workbenchInsets.right = e.right), e.bottom !== void 0 && (this.state.runtime.workbenchInsets.bottom = e.bottom), e.left !== void 0 && (this.state.runtime.workbenchInsets.left = e.left), this._onDidChangeWorkbenchInsets.fire(this.state.runtime.workbenchInsets), i && this.layout();
    }
    getWorkbenchInsets() {
      return {
        ...this.state.runtime.workbenchInsets
      };
    }
    onDidChangeWCO() {
      const e = this.workbenchGrid.getNeighborViews(this.titleBarPartView, u3.Up, !1).length > 0,
        n = this.shouldShowBannerFirst();
      e !== n && this.workbenchGrid.moveView(this.bannerPartView, H3e.Distribute, this.titleBarPartView, n ? u3.Up : u3.Down), this.workbenchGrid.setViewVisible(this.titleBarPartView, this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, Ut));
    }
    arrangeEditorNodes(e, n, i) {
      if (!e.sideBar && !e.auxiliaryBar) return e.editor.size = n, e.editor;
      const r = [e.editor];
      return e.editor.size = i, e.sideBar && (this.stateModel.getRuntimeValue(Yl.SIDEBAR_POSITION) === 0 ? r.splice(0, 0, e.sideBar) : r.push(e.sideBar), e.editor.size -= this.stateModel.getRuntimeValue(Yl.SIDEBAR_HIDDEN) ? 0 : e.sideBar.size), e.auxiliaryBar && (this.stateModel.getRuntimeValue(Yl.SIDEBAR_POSITION) === 1 ? r.splice(0, 0, e.auxiliaryBar) : r.push(e.auxiliaryBar), e.editor.size -= this.stateModel.getRuntimeValue(Yl.AUXILIARYBAR_HIDDEN) ? 0 : e.auxiliaryBar.size), {
        type: "branch",
        data: r,
        size: n
      };
    }
    arrangeMiddleSectionNodes(e, n, i) {
      const r = !e.activityBar || this.stateModel.getRuntimeValue(Yl.ACTIVITYBAR_HIDDEN) ? 0 : e.activityBar.size,
        s = this.stateModel.getRuntimeValue(Yl.SIDEBAR_HIDDEN) ? 0 : e.sideBar.size,
        o = !e.auxiliaryBar || this.stateModel.getRuntimeValue(Yl.AUXILIARYBAR_HIDDEN) ? 0 : e.auxiliaryBar.size,
        a = this.stateModel.getInitializationValue(Yl.PANEL_SIZE) ? 0 : e.panel.size,
        l = this.stateModel.getRuntimeValue(Yl.PANEL_POSITION),
        c = this.stateModel.getRuntimeValue(Yl.SIDEBAR_POSITION),
        u = [];
      if (!$4(l)) u.push(e.editor), e.editor.size = n - r - s - a - o, l === 1 ? u.push(e.panel) : u.splice(0, 0, e.panel), c === 0 ? (e.auxiliaryBar && u.push(e.auxiliaryBar), u.splice(0, 0, e.sideBar), e.activityBar && u.splice(0, 0, e.activityBar)) : (e.auxiliaryBar && u.splice(0, 0, e.auxiliaryBar), u.push(e.sideBar), e.activityBar && u.push(e.activityBar));else {
        const d = this.stateModel.getRuntimeValue(Yl.PANEL_ALIGNMENT),
          h = !(d === "center" || c === 0 && d === "right" || c === 1 && d === "left"),
          p = e.auxiliaryBar ? !(d === "center" || c === 1 && d === "right" || c === 0 && d === "left") : !1,
          f = n - r - (h ? 0 : s) - (p ? 0 : o),
          g = this.arrangeEditorNodes({
            editor: e.editor,
            sideBar: h ? e.sideBar : void 0,
            auxiliaryBar: p ? e.auxiliaryBar : void 0
          }, i - a, f);
        u.push({
          type: "branch",
          data: l === 2 ? [g, e.panel] : [e.panel, g],
          size: f
        }), h || (c === 0 ? u.splice(0, 0, e.sideBar) : u.push(e.sideBar)), e.auxiliaryBar && !p && (c === 1 ? u.splice(0, 0, e.auxiliaryBar) : u.push(e.auxiliaryBar)), e.activityBar && (c === 0 ? u.splice(0, 0, e.activityBar) : u.push(e.activityBar));
      }
      return u;
    }
    createGridDescriptor() {
      const {
          width: e,
          height: n
        } = this._mainContainerDimension,
        i = this.stateModel.getInitializationValue(Yl.SIDEBAR_SIZE),
        r = this.stateModel.getInitializationValue(Yl.UNIFIED_SIDEBAR_SIZE),
        s = this.stateModel.getInitializationValue(Yl.AUXILIARYBAR_SIZE),
        o = this.stateModel.getInitializationValue(Yl.PANEL_SIZE),
        a = this.isUnifiedMode(),
        l = this.stateModel.getRuntimeValue(Yl.EDITOR_HIDDEN),
        c = Math.max(r, kWn.minimumWidth),
        u = this.storageService.get(Key, 1) === "true",
        d = this.contextService.getWorkbenchState() === 1;
      let h = s;
      if (this.onboardingAgentIntroLayoutOnStartup ? h = Math.floor(e * .6) : !u && !d && (a ? h = (e - c) * .45 : h = Math.min(s, e * .25)), a && l) {
        const Y = Math.max(this.auxiliaryBarPartView.minimumWidth, e - i - c);
        h = Math.min(h, Y);
      }
      this.storageService.store(Key, "true", 1, 1);
      const f = this.isNoTitlebarLayoutActive() ? 0 : this.titleBarPartView.minimumHeight,
        g = this.bannerPartView.minimumHeight,
        _ = this.statusBarPartView.minimumHeight,
        b = this.activityBarPartView?.minimumWidth ?? 0,
        y = n - f - _,
        S = [{
          type: "leaf",
          data: {
            type: "workbench.parts.titlebar"
          },
          size: f,
          visible: this.isVisible("workbench.parts.titlebar", Ut)
        }, {
          type: "leaf",
          data: {
            type: "workbench.parts.banner"
          },
          size: g,
          visible: !1
        }],
        k = this.activityBarPartView ? {
          type: "leaf",
          data: {
            type: "workbench.parts.activitybar"
          },
          size: b,
          visible: !this.stateModel.getRuntimeValue(Yl.ACTIVITYBAR_HIDDEN)
        } : void 0,
        w = this.stateModel.getRuntimeValue(Yl.SIDEBAR_HIDDEN),
        T = {
          type: "leaf",
          data: {
            type: "workbench.parts.sidebar"
          },
          size: i,
          visible: !w && !this.environmentService.isGlass
        },
        I = this.storageService.get("workbench.unifiedSidebar.hidden", 1) === "true",
        A = this.isUnifiedMode(),
        P = this.contextService.getWorkbenchState() === 1,
        N = {
          type: "leaf",
          data: {
            type: "workbench.parts.unifiedsidebar"
          },
          size: r,
          visible: (A && !P ? !I : !1) && !this.environmentService.isGlass
        },
        O = N.visible ? N.size : 0,
        U = {
          type: "leaf",
          data: {
            type: "workbench.parts.auxiliarybar"
          },
          size: h,
          visible: this.isVisible("workbench.parts.auxiliarybar") && !this.environmentService.isGlass
        },
        j = {
          type: "leaf",
          data: {
            type: "workbench.parts.editor"
          },
          size: 0,
          visible: !this.stateModel.getRuntimeValue(Yl.EDITOR_HIDDEN)
        },
        $ = {
          type: "leaf",
          data: {
            type: "workbench.parts.panel"
          },
          size: o,
          visible: !this.stateModel.getRuntimeValue(Yl.PANEL_HIDDEN)
        },
        H = Math.max(0, e - O),
        W = this.arrangeMiddleSectionNodes({
          activityBar: k,
          auxiliaryBar: U,
          editor: j,
          panel: $,
          sideBar: T
        }, H, y);
      if (this.isUnifiedMode()) {
        const Y = W.findIndex(Q => Q?.data?.type === "workbench.parts.auxiliarybar");
        if (Y !== -1) {
          const [Q] = W.splice(Y, 1),
            X = this.getSideBarPosition() === 0,
            ee = W.length,
            te = X ? ee : 0;
          W.splice(te, 0, Q);
        }
      }
      return this.getSideBarPosition() === 0 ? W.push(N) : W.splice(0, 0, N), {
        root: {
          type: "branch",
          size: e,
          data: [...(this.shouldShowBannerFirst() ? S.reverse() : S), {
            type: "branch",
            data: W,
            size: y
          }, {
            type: "leaf",
            data: {
              type: "workbench.parts.statusbar"
            },
            size: _,
            visible: !this.stateModel.getRuntimeValue(Yl.STATUSBAR_HIDDEN)
          }]
        },
        orientation: D_.VERTICAL,
        width: e,
        height: n
      };
    }
    dispose() {
      super.dispose(), this.disposed = !0;
    }