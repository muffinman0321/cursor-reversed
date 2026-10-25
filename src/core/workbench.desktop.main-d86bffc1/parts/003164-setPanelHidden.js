setPanelHidden(t, n) {
      if (!this.workbenchGrid) return;
      const i = this.isUnifiedMode(),
        r = !this.isVisible("workbench.parts.panel"),
        s = i && (this.agentChatMaximizedContext?.get() === !0 || this.wasMaximized === !0) && !this.isVisible("workbench.parts.editor", rn) && this.isVisible("workbench.parts.auxiliarybar");
      if (!t && r && s) {
        this.setUnifiedMaximizeState(!1, {
          skipHideSidebar: !0
        }).then(() => {
          this.setPanelHidden(!1, n);
        });
        return;
      }
      this.stateModel.setRuntimeValue(Sa.PANEL_HIDDEN, t), this.stateModel.save(!0, !1), t ? this.mainContainer.classList.add("nopanel") : this.mainContainer.classList.remove("nopanel");
      let o = !1;
      if (t && this.paneCompositeService.getActivePaneComposite(1)) this.paneCompositeService.hideActivePaneComposite(1), o = i ? !1 : !tN;else if (!t && !this.paneCompositeService.getActivePaneComposite(1)) {
        let a = this.paneCompositeService.getLastActivePaneCompositeId(1);
        if ((!a || !this.hasViews(a)) && (a = this.viewDescriptorService.getViewContainersByLocation(1).find(c => this.hasViews(c.id))?.id), a) {
          const c = !n;
          this.paneCompositeService.openPaneComposite(a, 1, c) || this.paneCompositeService.openPaneComposite(this.viewDescriptorService.getDefaultViewContainer(1)?.id, 1, c);
        }
      }
      r !== t && (this.workbenchGrid.setViewVisible(this.panelPartView, !t), !t && r && this.restorePanelSizeAfterRevealIfNeeded(), o && this.editorGroupService.mainPart.activeGroup.focus());
    }
    restorePanelSizeAfterRevealIfNeeded() {
      const t = U2(this.getPanelPosition()),
        n = this.getSize("workbench.parts.panel"),
        i = t ? n.height : n.width,
        r = t ? this.panelPartView.minimumHeight : this.panelPartView.minimumWidth;
      if (i > r * 1.5) return;
      const s = t ? this.mainContainerDimension.height : this.mainContainerDimension.width,
        o = t ? this.stateModel.getRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_HEIGHT) : this.stateModel.getRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_WIDTH),
        a = t ? s / 3 : s / 4,
        c = o || a,
        l = Math.min(s * .6, Math.max(s * .2, c));
      this.setSize("workbench.parts.panel", {
        width: t ? n.width : l,
        height: t ? l : n.height
      });
    }
    setAuxiliaryBarHidden(t, n, i) {
      if (t && !this.isZenModeActive() && this.isUnifiedMode() && L4b({
        layoutService: this,
        storageService: this.storageService
      }) && this.setUnifiedMaximizeState(!1), this.stateModel.setRuntimeValue(Sa.AUXILIARYBAR_HIDDEN, t), this.stateModel.save(!0, !1), t ? this.mainContainer.classList.add("noauxiliarybar") : this.mainContainer.classList.remove("noauxiliarybar"), t && !i && this.paneCompositeService.getActivePaneComposite(2)) this.paneCompositeService.hideActivePaneComposite(2), this.focusPanelOrEditor();else if (!t && !this.paneCompositeService.getActivePaneComposite(2)) {
        let a = this.paneCompositeService.getLastActivePaneCompositeId(2);
        if ((!a || !this.hasViews(a)) && (a = this.viewDescriptorService.getViewContainersByLocation(2).find(c => this.hasViews(c.id))?.id), a) {
          const c = !n;
          this.paneCompositeService.openPaneComposite(a, 2, c) || this.paneCompositeService.openPaneComposite(this.viewDescriptorService.getDefaultViewContainer(2)?.id, 2, c);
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
      if (this.workbenchGrid.setViewVisible(this.auxiliaryBarPartView, !t), o !== void 0 && this.isUnifiedSidebarViewVisible()) {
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
        const t = this.isVisible("workbench.parts.unifiedsidebar");
        this.unifiedSidebarVisibleContextKey.set(t);
        const n = t || this.isVisible("workbench.parts.auxiliarybar");
        this.agentSurfaceVisibleContextKey.set(n);
      }
    }
    isExpectedUnifiedSidebarGridError(t) {
      const n = t instanceof Error ? t.message : String(t);
      return ["View not found", "Invalid from location", "Invalid location", "Invalid index", "Index out of bounds"].some(r => n.includes(r));
    }
    isUnifiedSidebarViewVisible() {
      try {
        return this.workbenchGrid.isViewVisible(this.unifiedSidebarPartView);
      } catch (t) {
        return this.isExpectedUnifiedSidebarGridError(t) || this.logService.warn("Unexpected error checking unified sidebar visibility:", t), !1;
      }
    }
    setUnifiedSidebarHidden(t, n) {
      if (!this.workbenchGrid) return;
      if (this.agentLayoutService?.isTogglingUnificationMode() || this.storageService.store("workbench.unifiedSidebar.hidden", t ? "true" : "false", 1, 1), t && this.isUnifiedSidebarViewVisible()) {
        const s = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView).width;
        typeof s == "number" && Number.isFinite(s) && s > 0 && this.storageService.store("workbench.unifiedSidebar.size", String(s), 1, 1);
      }
      try {
        this.workbenchGrid.setViewVisible(this.unifiedSidebarPartView, !t);
      } catch (r) {
        this.isExpectedUnifiedSidebarGridError(r) || this.logService.warn("Unexpected error toggling unified sidebar visibility:", r);
      }
      this.updateUnifiedSidebarVisibleContextKey();
    }
    setAuxiliaryBarHiddenWithoutClosingComposite(t) {
      this.setAuxiliaryBarHidden(t, void 0, !0);
    }
    setPartHidden(t, n, i = rn) {
      if (!(t && this.wouldLeaveOnlyStatusBarVisible(n)) && !(!this.isUnifiedMode() && t && n === "workbench.parts.editor")) {
        switch (n) {
          case "workbench.parts.activitybar":
            this.setActivityBarHidden(t);
            break;
          case "workbench.parts.sidebar":
            this.setSideBarHidden(t);
            break;
          case "workbench.parts.editor":
            this.setEditorHidden(t);
            break;
          case "workbench.parts.banner":
            this.setBannerHidden(t);
            break;
          case "workbench.parts.auxiliarybar":
            this.setAuxiliaryBarHidden(t);
            break;
          case "workbench.parts.panel":
            this.setPanelHidden(t);
            break;
          case "workbench.parts.unifiedsidebar":
            this.setUnifiedSidebarHidden(t);
            break;
        }
        t && (n === "workbench.parts.editor" || n === "workbench.parts.panel" || n === "workbench.parts.auxiliarybar") && this.ensureMainContentAreaVisibleInvariant();
      }
    }
    ensureMainContentAreaVisibleInvariant() {
      const t = this.isVisible("workbench.parts.editor", rn),
        n = this.isVisible("workbench.parts.panel"),
        i = this.isVisible("workbench.parts.auxiliarybar");
      if (!t && !n && !i) {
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
      return this.state.runtime.mainWindowBorder && Di ? "10px" : void 0;
    }
    isPanelMaximized() {
      return (this.getPanelAlignment() === "center" || !U2(this.getPanelPosition())) && !this.isVisible("workbench.parts.editor", rn);
    }
    updatePanelMaximizedClass() {
      this.isPanelMaximized() ? this.mainContainer.classList.add("panelmaximized") : this.mainContainer.classList.remove("panelmaximized");
    }
    getSideBarPosition() {
      return this.stateModel.getRuntimeValue(Sa.SIDEBAR_POSITION);
    }
    isAgentsSidebarOnLeft() {
      const t = this.contextKeyService.getContextKeyValue(hqt);
      return t === "left" ? !0 : t === "right" ? !1 : this.getSideBarPosition() === 1;
    }
    getPanelAlignment() {
      return this.stateModel.getRuntimeValue(Sa.PANEL_ALIGNMENT);
    }
    updateMenubarVisibility(t) {
      const n = this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, rn);
      !t && this.workbenchGrid && n !== this.isVisible("workbench.parts.titlebar", rn) && this.workbenchGrid.setViewVisible(this.titleBarPartView, n);
    }
    updateCustomTitleBarVisibility() {
      const t = this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, rn),
        n = this.isVisible("workbench.parts.titlebar");
      this.workbenchGrid && t !== n && this.workbenchGrid.setViewVisible(this.titleBarPartView, t);
    }
    shouldShowTitleBar(t, n) {
      return !!JSo(this.configurationService, n, t);
    }
    toggleMenuBar() {
      let t = I7e(this.configurationService);
      typeof t != "string" && (t = "classic");
      let n;
      t === "visible" || t === "classic" ? n = E8(this.configurationService) ? "toggle" : "compact" : n = "classic", this.configurationService.updateValue("window.menuBarVisibility", n);
    }
    getPanelPosition() {
      return this.stateModel.getRuntimeValue(Sa.PANEL_POSITION);
    }
    setPanelPosition(t) {
      this.isVisible("workbench.parts.panel") || this.setPanelHidden(!1);
      const n = this.getPart("workbench.parts.panel"),
        i = GTe(this.getPanelPosition()),
        r = GTe(t),
        s = al(n.getContainer());
      s.classList.remove(i), s.classList.add(r), n.updateStyles();
      const o = this.workbenchGrid.getViewSize(this.panelPartView),
        a = this.workbenchGrid.getViewSize(this.sideBarPartView),
        c = this.workbenchGrid.getViewSize(this.auxiliaryBarPartView);
      let l = !this.isVisible("workbench.parts.editor", rn);
      r !== i && !l && (U2(t) ? this.stateModel.setRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_WIDTH, o.width) : U2(EBn(i)) && this.stateModel.setRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_HEIGHT, o.height)), U2(t) && this.getPanelAlignment() !== "center" && l && (this.toggleMaximizedPanel(), l = !1), this.stateModel.setRuntimeValue(Sa.PANEL_POSITION, t);
      const u = this.isVisible("workbench.parts.sidebar"),
        h = this.isVisible("workbench.parts.auxiliarybar"),
        p = this.hasFocus("workbench.parts.panel");
      t === 2 ? this.workbenchGrid.moveView(this.panelPartView, l ? o.height : this.stateModel.getRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_HEIGHT), this.editorPartView, WA.Down) : t === 3 ? this.workbenchGrid.moveView(this.panelPartView, l ? o.height : this.stateModel.getRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_HEIGHT), this.editorPartView, WA.Up) : t === 1 ? this.workbenchGrid.moveView(this.panelPartView, l ? o.width : this.stateModel.getRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_WIDTH), this.editorPartView, WA.Right) : this.workbenchGrid.moveView(this.panelPartView, l ? o.width : this.stateModel.getRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_WIDTH), this.editorPartView, WA.Left), this.updatePanelMaximizedClass(), p && this.focusPart("workbench.parts.panel"), this.workbenchGrid.resizeView(this.sideBarPartView, a), u || this.setSideBarHidden(!0), this.workbenchGrid.resizeView(this.auxiliaryBarPartView, c), h || this.setAuxiliaryBarHidden(!0), U2(t) && this.adjustPartPositions(this.getSideBarPosition(), this.getPanelAlignment(), t), this._onDidChangePanelPosition.fire(r);
    }
    isWindowMaximized(t) {
      return this.state.runtime.maximized.has(CU(t));
    }
    updateWindowMaximizedState(t, n) {
      this.mainContainer.classList.toggle("maximized", n);
      const i = CU(t);
      n !== this.state.runtime.maximized.has(i) && (n ? this.state.runtime.maximized.add(i) : this.state.runtime.maximized.delete(i), this.updateWindowsBorder(), this._onDidChangeWindowMaximized.fire({
        windowId: i,
        maximized: n
      }));
    }
    getVisibleNeighborPart(t, n) {
      if (!this.workbenchGrid || !this.isVisible(t, rn)) return;
      const i = this.workbenchGrid.getNeighborViews(this.getPart(t), n, !1);
      if (i) for (const r of i) {
        const s = ["workbench.parts.activitybar", "workbench.parts.editor", "workbench.parts.panel", "workbench.parts.auxiliarybar", "workbench.parts.sidebar", "workbench.parts.statusbar", "workbench.parts.titlebar"].find(o => (o !== "workbench.parts.activitybar" || this.activityBarPartView) && this.getPart(o) === r && this.isVisible(o, rn));
        if (s !== void 0) return s;
      }
    }
    updateWorkbenchInsets(t) {
      if (!(t.top !== void 0 && t.top !== this.state.runtime.workbenchInsets.top || t.right !== void 0 && t.right !== this.state.runtime.workbenchInsets.right || t.bottom !== void 0 && t.bottom !== this.state.runtime.workbenchInsets.bottom || t.left !== void 0 && t.left !== this.state.runtime.workbenchInsets.left)) return;
      const i = !!this.workbenchGrid;
      t.top !== void 0 && (this.state.runtime.workbenchInsets.top = t.top), t.right !== void 0 && (this.state.runtime.workbenchInsets.right = t.right), t.bottom !== void 0 && (this.state.runtime.workbenchInsets.bottom = t.bottom), t.left !== void 0 && (this.state.runtime.workbenchInsets.left = t.left), this._onDidChangeWorkbenchInsets.fire(this.state.runtime.workbenchInsets), i && this.layout();
    }
    getWorkbenchInsets() {
      return {
        ...this.state.runtime.workbenchInsets
      };
    }
    onDidChangeWCO() {
      const t = this.workbenchGrid.getNeighborViews(this.titleBarPartView, WA.Up, !1).length > 0,
        n = this.shouldShowBannerFirst();
      t !== n && this.workbenchGrid.moveView(this.bannerPartView, bSe.Distribute, this.titleBarPartView, n ? WA.Up : WA.Down), this.workbenchGrid.setViewVisible(this.titleBarPartView, this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, rn));
    }
    arrangeEditorNodes(t, n, i) {
      if (!t.sideBar && !t.auxiliaryBar) return t.editor.size = n, t.editor;
      const r = [t.editor];
      return t.editor.size = i, t.sideBar && (this.stateModel.getRuntimeValue(Sa.SIDEBAR_POSITION) === 0 ? r.splice(0, 0, t.sideBar) : r.push(t.sideBar), t.editor.size -= this.stateModel.getRuntimeValue(Sa.SIDEBAR_HIDDEN) ? 0 : t.sideBar.size), t.auxiliaryBar && (this.stateModel.getRuntimeValue(Sa.SIDEBAR_POSITION) === 1 ? r.splice(0, 0, t.auxiliaryBar) : r.push(t.auxiliaryBar), t.editor.size -= this.stateModel.getRuntimeValue(Sa.AUXILIARYBAR_HIDDEN) ? 0 : t.auxiliaryBar.size), {
        type: "branch",
        data: r,
        size: n
      };
    }
    arrangeMiddleSectionNodes(t, n, i) {
      const r = !t.activityBar || this.stateModel.getRuntimeValue(Sa.ACTIVITYBAR_HIDDEN) ? 0 : t.activityBar.size,
        s = this.stateModel.getRuntimeValue(Sa.SIDEBAR_HIDDEN) ? 0 : t.sideBar.size,
        o = !t.auxiliaryBar || this.stateModel.getRuntimeValue(Sa.AUXILIARYBAR_HIDDEN) ? 0 : t.auxiliaryBar.size,
        a = this.stateModel.getInitializationValue(Sa.PANEL_SIZE) ? 0 : t.panel.size,
        c = this.stateModel.getRuntimeValue(Sa.PANEL_POSITION),
        l = this.stateModel.getRuntimeValue(Sa.SIDEBAR_POSITION),
        u = [];
      if (!U2(c)) u.push(t.editor), t.editor.size = n - r - s - a - o, c === 1 ? u.push(t.panel) : u.splice(0, 0, t.panel), l === 0 ? (t.auxiliaryBar && u.push(t.auxiliaryBar), u.splice(0, 0, t.sideBar), t.activityBar && u.splice(0, 0, t.activityBar)) : (t.auxiliaryBar && u.splice(0, 0, t.auxiliaryBar), u.push(t.sideBar), t.activityBar && u.push(t.activityBar));else {
        const h = this.stateModel.getRuntimeValue(Sa.PANEL_ALIGNMENT),
          p = !(h === "center" || l === 0 && h === "right" || l === 1 && h === "left"),
          g = t.auxiliaryBar ? !(h === "center" || l === 1 && h === "right" || l === 0 && h === "left") : !1,
          f = n - r - (p ? 0 : s) - (g ? 0 : o),
          v = this.arrangeEditorNodes({
            editor: t.editor,
            sideBar: p ? t.sideBar : void 0,
            auxiliaryBar: g ? t.auxiliaryBar : void 0
          }, i - a, f);
        u.push({
          type: "branch",
          data: c === 2 ? [v, t.panel] : [t.panel, v],
          size: f
        }), p || (l === 0 ? u.splice(0, 0, t.sideBar) : u.push(t.sideBar)), t.auxiliaryBar && !g && (l === 1 ? u.splice(0, 0, t.auxiliaryBar) : u.push(t.auxiliaryBar)), t.activityBar && (l === 0 ? u.splice(0, 0, t.activityBar) : u.push(t.activityBar));
      }
      return u;
    }
    createGridDescriptor() {
      const {
          width: t,
          height: n
        } = this._mainContainerDimension,
        i = this.stateModel.getInitializationValue(Sa.SIDEBAR_SIZE),
        r = this.stateModel.getInitializationValue(Sa.UNIFIED_SIDEBAR_SIZE),
        s = this.stateModel.getInitializationValue(Sa.AUXILIARYBAR_SIZE),
        o = this.stateModel.getInitializationValue(Sa.PANEL_SIZE),
        a = this.isUnifiedMode(),
        c = this.stateModel.getRuntimeValue(Sa.EDITOR_HIDDEN),
        l = Math.max(r, Fon.minimumWidth),
        u = this.storageService.get(a$m, 1) === "true",
        h = this.contextService.getWorkbenchState() === 1;
      let p = s;
      if (this.onboardingAgentIntroLayoutOnStartup ? p = Math.floor(t * .6) : !u && !h && (a ? p = (t - l) * .45 : p = Math.min(s, t * .25)), a && c) {
        const Q = Math.max(this.auxiliaryBarPartView.minimumWidth, t - i - l);
        p = Math.min(p, Q);
      }
      this.storageService.store(a$m, "true", 1, 1);
      const f = this.isNoTitlebarLayoutActive() ? 0 : this.titleBarPartView.minimumHeight,
        v = this.bannerPartView.minimumHeight,
        b = this.statusBarPartView.minimumHeight,
        y = this.activityBarPartView?.minimumWidth ?? 0,
        w = n - f - b,
        E = [{
          type: "leaf",
          data: {
            type: "workbench.parts.titlebar"
          },
          size: f,
          visible: this.isVisible("workbench.parts.titlebar", rn)
        }, {
          type: "leaf",
          data: {
            type: "workbench.parts.banner"
          },
          size: v,
          visible: !1
        }],
        x = this.activityBarPartView ? {
          type: "leaf",
          data: {
            type: "workbench.parts.activitybar"
          },
          size: y,
          visible: !this.stateModel.getRuntimeValue(Sa.ACTIVITYBAR_HIDDEN)
        } : void 0,
        A = this.stateModel.getRuntimeValue(Sa.SIDEBAR_HIDDEN),
        M = {
          type: "leaf",
          data: {
            type: "workbench.parts.sidebar"
          },
          size: i,
          visible: !A && !this.environmentService.isGlass
        },
        D = this.storageService.get("workbench.unifiedSidebar.hidden", 1) === "true",
        L = this.isUnifiedMode(),
        O = this.contextService.getWorkbenchState() === 1,
        H = {
          type: "leaf",
          data: {
            type: "workbench.parts.unifiedsidebar"
          },
          size: r,
          visible: (L && !O ? !D : !1) && !this.environmentService.isGlass
        },
        B = H.visible ? H.size : 0,
        G = {
          type: "leaf",
          data: {
            type: "workbench.parts.auxiliarybar"
          },
          size: p,
          visible: this.isVisible("workbench.parts.auxiliarybar") && !this.environmentService.isGlass
        },
        j = {
          type: "leaf",
          data: {
            type: "workbench.parts.editor"
          },
          size: 0,
          visible: !this.stateModel.getRuntimeValue(Sa.EDITOR_HIDDEN)
        },
        q = {
          type: "leaf",
          data: {
            type: "workbench.parts.panel"
          },
          size: o,
          visible: !this.stateModel.getRuntimeValue(Sa.PANEL_HIDDEN)
        },
        z = Math.max(0, t - B),
        Y = this.arrangeMiddleSectionNodes({
          activityBar: x,
          auxiliaryBar: G,
          editor: j,
          panel: q,
          sideBar: M
        }, z, w);
      if (this.isUnifiedMode()) {
        const Q = Y.findIndex(te => te?.data?.type === "workbench.parts.auxiliarybar");
        if (Q !== -1) {
          const [te] = Y.splice(Q, 1),
            ee = this.getSideBarPosition() === 0,
            ne = Y.length,
            oe = ee ? ne : 0;
          Y.splice(oe, 0, te);
        }
      }
      return this.getSideBarPosition() === 0 ? Y.push(H) : Y.splice(0, 0, H), {
        root: {
          type: "branch",
          size: t,
          data: [...(this.shouldShowBannerFirst() ? E.reverse() : E), {
            type: "branch",
            data: Y,
            size: w
          }, {
            type: "leaf",
            data: {
              type: "workbench.parts.statusbar"
            },
            size: b,
            visible: !this.stateModel.getRuntimeValue(Sa.STATUSBAR_HIDDEN)
          }]
        },
        orientation: Ap.VERTICAL,
        width: t,
        height: n
      };
    }
    dispose() {
      super.dispose(), this.disposed = !0;
    }