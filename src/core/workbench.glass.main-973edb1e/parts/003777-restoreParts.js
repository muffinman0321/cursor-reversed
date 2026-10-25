restoreParts() {
      const e = [],
        n = [];
      e.push((async () => {
        ad("code/willRestoreEditors"), await this.editorGroupService.whenReady, ad("code/restoreEditors/editorGroupsReady"), this.state.initialization.layout?.editors && this.editorGroupService.mainPart.applyLayout(this.state.initialization.layout.editors);
        const o = await this.state.initialization.editor.editorsToOpen;
        ad("code/restoreEditors/editorsToOpenResolved");
        let a;
        if (o.length) {
          const l = this.editorGroupService.mainPart.getGroups(2),
            c = new Map();
          for (const u of o) {
            const d = l[(u.viewColumn ?? 1) - 1];
            let h = c.get(d.id);
            h || (h = new Set(), c.set(d.id, h)), h.add(u.editor);
          }
          a = Promise.all(Array.from(c).map(async ([u, d]) => {
            try {
              await this.editorService.openEditors(Array.from(d), u, {
                validateTrust: !0
              });
            } catch (h) {
              this.logService.error(h);
            }
          }));
        }
        n.push(Promise.all([a?.finally(() => ad("code/restoreEditors/editorsOpened")), this.editorGroupService.whenRestored.finally(() => ad("code/restoreEditors/editorGroupsRestored"))]).finally(() => {
          ad("code/didRestoreEditors");
        }));
      })());
      const i = (async () => {
        if (this.state.initialization.views.defaults?.length) {
          ad("code/willOpenDefaultViews");
          const o = [],
            a = u => {
              const d = this.viewDescriptorService.getViewLocationById(u.id);
              if (d !== null) {
                const h = this.viewDescriptorService.getViewContainerByViewId(u.id);
                if (h) {
                  u.order >= (o?.[d]?.order ?? 0) && (o[d] = {
                    id: h.id,
                    order: u.order
                  });
                  const p = this.viewDescriptorService.getViewContainerModel(h);
                  return p.setCollapsed(u.id, !1), p.setVisible(u.id, !0), !0;
                }
              }
              return !1;
            },
            l = [...this.state.initialization.views.defaults].reverse().map((u, d) => ({
              id: u,
              order: d
            }));
          let c = l.length;
          for (; c;) c--, a(l[c]) && l.splice(c, 1);
          if (l.length) {
            await this.extensionService.whenInstalledExtensionsRegistered();
            let u = l.length;
            for (; u;) u--, a(l[u]) && l.splice(u, 1);
          }
          o[0] && (this.state.initialization.views.containerToRestore.sideBar = o[0].id), o[1] && (this.state.initialization.views.containerToRestore.panel = o[1].id), o[2] && (this.state.initialization.views.containerToRestore.auxiliaryBar = o[2].id), ad("code/didOpenDefaultViews");
        }
      })();
      e.push(i), e.push((async () => {
        if (await i, !this.state.initialization.views.containerToRestore.sideBar) return;
        ad("code/willRestoreViewlet"), (await this.paneCompositeService.openPaneComposite(this.state.initialization.views.containerToRestore.sideBar, 0)) || (await this.paneCompositeService.openPaneComposite(this.viewDescriptorService.getDefaultViewContainer(0)?.id, 0)), ad("code/didRestoreViewlet");
      })()), e.push((async () => {
        if (await i, !this.state.initialization.views.containerToRestore.panel) return;
        ad("code/willRestorePanel"), (await this.paneCompositeService.openPaneComposite(this.state.initialization.views.containerToRestore.panel, 1)) || (await this.paneCompositeService.openPaneComposite(this.viewDescriptorService.getDefaultViewContainer(1)?.id, 1)), ad("code/didRestorePanel");
      })()), e.push((async () => {
        await i, this.state.initialization.views.containerToRestore.auxiliaryBar && (await new Promise(o => {
          if (this.composerEventService.isComposerViewsServiceInitialized()) o(void 0);else {
            const a = this.composerEventService.onDidComposerViewsServiceFinishInitializing(() => {
              o(void 0), a.dispose();
            });
          }
        }), ad("code/willRestoreAuxiliaryBar"), ad("code/didRestoreAuxiliaryBar"));
      })());
      const r = this.isZenModeActive(),
        s = Xey(this.configurationService).restore;
      r && (this.setZenModeActive(!s), this.toggleZenMode(!1, !0)), this.stateModel.getRuntimeValue(Yl.MAIN_EDITOR_CENTERED) && this.centerMainEditorLayout(!0, !0), x_.settled(e).finally(() => {
        ad("code/didLayoutReady"), this.whenReadyPromise.complete(), x_.settled(n).finally(() => {
          this.restored = !0, this.whenRestoredPromise.complete();
        });
      });
    }
    registerPart(e) {
      const n = e.getId();
      return this.parts.set(n, e), On(() => this.parts.delete(n));
    }
    getPart(e) {
      const n = this.parts.get(e);
      if (!n) {
        const i = this.parent?.getAttribute?.("data-workbench-index") ?? "?",
          r = [...this.parts.keys()].join(", ") || "(none)";
        throw new Error(`Unknown part ${e} on layout wb${i}; have: ${r}`);
      }
      return n;
    }
    registerNotifications(e) {
      this._register(e.onDidChangeNotificationsVisibility(n => this._onDidChangeNotificationsVisibility.fire(n)));
    }
    hasFocus(e) {
      const n = this.getContainer(al(), e);
      if (!n) return !1;
      const i = Y0();
      return i ? Hl1(i, n) : !1;
    }
    _getFocusedPart() {
      for (const e of this.parts.keys()) if (this.hasFocus(e)) return e;
    }
    focusPart(e, n = Ut) {
      const i = this.getContainer(n, e) ?? this.mainContainer;
      switch (e) {
        case "workbench.parts.editor":
          this.editorGroupService.getPart(i).activeGroup.focus();
          break;
        case "workbench.parts.panel":
          {
            this.paneCompositeService.getActivePaneComposite(1)?.focus();
            break;
          }
        case "workbench.parts.sidebar":
          {
            this.paneCompositeService.getActivePaneComposite(0)?.focus();
            break;
          }
        case "workbench.parts.auxiliarybar":
          {
            this.paneCompositeService.getActivePaneComposite(2)?.focus();
            break;
          }
        case "workbench.parts.activitybar":
          this.activityBarDirection === "vertical" && this.getPart("workbench.parts.sidebar").focusActivityBar();
          break;
        case "workbench.parts.statusbar":
          this.statusBarService.getPart(i).focus();
          break;
        default:
          i?.focus();
      }
    }
    getContainer(e, n) {
      if (typeof n > "u") return this.getContainerFromDocument(e.document);
      if (e === Ut) return this.getPart(n).getContainer();
      let i;
      if (n === "workbench.parts.editor" ? i = this.editorGroupService.getPart(this.getContainerFromDocument(e.document)) : n === "workbench.parts.statusbar" ? i = this.statusBarService.getPart(this.getContainerFromDocument(e.document)) : n === "workbench.parts.titlebar" && (i = this.titleService.getPart(this.getContainerFromDocument(e.document))), i instanceof DUn) return i.getContainer();
    }
    isVisible(e, n = Ut) {
      if (n !== Ut && e === "workbench.parts.editor") return !0;
      if (!this.stateModel) return !1;
      if (this.initialized) switch (e) {
        case "workbench.parts.titlebar":
          return this.workbenchGrid.isViewVisible(this.titleBarPartView);
        case "workbench.parts.sidebar":
          return !this.stateModel.getRuntimeValue(Yl.SIDEBAR_HIDDEN);
        case "workbench.parts.panel":
          return !this.stateModel.getRuntimeValue(Yl.PANEL_HIDDEN);
        case "workbench.parts.auxiliarybar":
          return !this.stateModel.getRuntimeValue(Yl.AUXILIARYBAR_HIDDEN);
        case "workbench.parts.unifiedsidebar":
          return this.isUnifiedSidebarViewVisible();
        case "workbench.parts.statusbar":
          return !this.stateModel.getRuntimeValue(Yl.STATUSBAR_HIDDEN);
        case "workbench.parts.activitybar":
          return !this.stateModel.getRuntimeValue(Yl.ACTIVITYBAR_HIDDEN);
        case "workbench.parts.editor":
          return !this.stateModel.getRuntimeValue(Yl.EDITOR_HIDDEN);
        case "workbench.parts.banner":
          return this.workbenchGrid.isViewVisible(this.bannerPartView);
        default:
          return !1;
      }
      switch (e) {
        case "workbench.parts.titlebar":
          return this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, Ut);
        case "workbench.parts.sidebar":
          return !this.stateModel.getRuntimeValue(Yl.SIDEBAR_HIDDEN);
        case "workbench.parts.panel":
          return !this.stateModel.getRuntimeValue(Yl.PANEL_HIDDEN);
        case "workbench.parts.auxiliarybar":
          return !this.stateModel.getRuntimeValue(Yl.AUXILIARYBAR_HIDDEN);
        case "workbench.parts.statusbar":
          return !this.stateModel.getRuntimeValue(Yl.STATUSBAR_HIDDEN);
        case "workbench.parts.activitybar":
          return !this.stateModel.getRuntimeValue(Yl.ACTIVITYBAR_HIDDEN);
        case "workbench.parts.editor":
          return !this.stateModel.getRuntimeValue(Yl.EDITOR_HIDDEN);
        default:
          return !1;
      }
    }
    shouldShowBannerFirst() {
      return ih && !lIr();
    }
    focus() {
      this.focusPart("workbench.parts.editor", Qr(this.activeContainer));
    }
    focusPanelOrEditor() {
      const e = this.paneCompositeService.getActivePaneComposite(1);
      (this.hasFocus("workbench.parts.panel") || !this.isVisible("workbench.parts.editor")) && e ? e.focus() : this.focus();
    }
    getMaximumEditorDimensions(e) {
      const n = Qr(e),
        i = this.getContainerDimension(e);
      if (e === this.mainContainer) {
        const r = $4(this.getPanelPosition()),
          s = (this.isVisible("workbench.parts.activitybar") && this.activityBarPartView ? this.activityBarPartView.minimumWidth : 0) + (this.isVisible("workbench.parts.sidebar") ? this.sideBarPartView.minimumWidth : 0) + (this.isVisible("workbench.parts.panel") && !r ? this.panelPartView.minimumWidth : 0) + (this.isVisible("workbench.parts.auxiliarybar") ? this.auxiliaryBarPartView.minimumWidth : 0) + (this.isVisible("workbench.parts.unifiedsidebar") && this.unifiedSidebarPartView ? this.unifiedSidebarPartView.minimumWidth : 0),
          o = (this.isVisible("workbench.parts.titlebar", n) ? this.titleBarPartView.minimumHeight : 0) + (this.isVisible("workbench.parts.statusbar", n) ? this.statusBarPartView.minimumHeight : 0) + (this.isVisible("workbench.parts.panel") && r ? this.panelPartView.minimumHeight : 0),
          a = i.width - s,
          l = i.height - o;
        return {
          width: a,
          height: l
        };
      } else {
        const r = (this.isVisible("workbench.parts.titlebar", n) ? this.titleBarPartView.minimumHeight : 0) + (this.isVisible("workbench.parts.statusbar", n) ? this.statusBarPartView.minimumHeight : 0);
        return {
          width: i.width,
          height: i.height - r
        };
      }
    }
    isZenModeActive() {
      return this.stateModel.getRuntimeValue(Yl.ZEN_MODE_ACTIVE);
    }
    setZenModeActive(e) {
      this.stateModel.setRuntimeValue(Yl.ZEN_MODE_ACTIVE, e);
    }
    toggleZenMode(e, n = !1) {
      const i = this._getFocusedPart();
      this.setZenModeActive(!this.isZenModeActive()), this.state.runtime.zenMode.transitionDisposables.clearAndDisposeAll();
      const r = l => {
        for (const c of this.mainPartEditorService.visibleTextEditorControls) {
          if (!l && Z1(c) && c.hasModel()) {
            const u = c.getModel();
            l = this.configurationService.getValue("editor.lineNumbers", {
              resource: u.uri,
              overrideIdentifier: u.getLanguageId()
            });
          }
          l || (l = this.configurationService.getValue("editor.lineNumbers")), c.updateOptions({
            lineNumbers: l
          });
        }
      };
      let s = !1;
      const o = Xey(this.configurationService),
        a = this.stateModel.getRuntimeValue(Yl.ZEN_MODE_EXIT_INFO);
      this.isZenModeActive() ? (s = !this.state.runtime.mainWindowFullscreen && o.fullScreen && !pY, n || (a.transitionedToFullScreen = s, a.transitionedToCenteredEditorLayout = !this.isMainEditorLayoutCentered() && o.centerLayout, a.handleNotificationsDoNotDisturbMode = this.notificationService.getFilter() === LT.OFF, a.wasVisible.sideBar = this.isVisible("workbench.parts.sidebar"), a.wasVisible.panel = this.isVisible("workbench.parts.panel"), a.wasVisible.auxiliaryBar = this.isVisible("workbench.parts.auxiliarybar"), this.stateModel.setRuntimeValue(Yl.ZEN_MODE_EXIT_INFO, a)), this.setPanelHidden(!0, !0), this.setAuxiliaryBarHidden(!0, !0), this.setSideBarHidden(!0, !0), o.hideActivityBar && this.setActivityBarHidden(!0, !0), o.hideStatusBar && this.setStatusBarHidden(!0, !0), o.hideLineNumbers && (r("off"), this.state.runtime.zenMode.transitionDisposables.set("zenMode.hideLineNumbers", this.mainPartEditorService.onDidVisibleEditorsChange(() => r("off")))), o.showTabs !== this.editorGroupService.partOptions.showTabs && this.state.runtime.zenMode.transitionDisposables.set("zenMode.showTabs", this.editorGroupService.mainPart.enforcePartOptions({
        showTabs: o.showTabs
      })), o.silentNotifications && a.handleNotificationsDoNotDisturbMode && this.notificationService.setFilter(LT.ERROR), o.centerLayout && this.centerMainEditorLayout(!0, !0), this.state.runtime.zenMode.transitionDisposables.set("configurationChange", this.configurationService.onDidChangeConfiguration(l => {
        if (l.affectsConfiguration("zenMode.hideActivityBar")) {
          const c = this.configurationService.getValue("zenMode.hideActivityBar");
          this.setActivityBarHidden(c, !0);
        }
        if (l.affectsConfiguration("zenMode.hideStatusBar")) {
          const c = this.configurationService.getValue("zenMode.hideStatusBar");
          this.setStatusBarHidden(c, !0);
        }
        if (l.affectsConfiguration("zenMode.centerLayout")) {
          const c = this.configurationService.getValue("zenMode.centerLayout");
          this.centerMainEditorLayout(c, !0);
        }
        if (l.affectsConfiguration("zenMode.showTabs")) {
          const c = this.configurationService.getValue("zenMode.showTabs") ?? "multiple";
          this.state.runtime.zenMode.transitionDisposables.set("zenMode.showTabs", this.editorGroupService.mainPart.enforcePartOptions({
            showTabs: c
          }));
        }
        if (l.affectsConfiguration("zenMode.silentNotifications")) {
          const c = !!this.configurationService.getValue("zenMode.silentNotifications");
          a.handleNotificationsDoNotDisturbMode && this.notificationService.setFilter(c ? LT.ERROR : LT.OFF);
        }
        if (l.affectsConfiguration("zenMode.hideLineNumbers")) {
          const c = this.configurationService.getValue("zenMode.hideLineNumbers") ? "off" : void 0;
          r(c), this.state.runtime.zenMode.transitionDisposables.set("zenMode.hideLineNumbers", this.mainPartEditorService.onDidVisibleEditorsChange(() => r(c)));
        }
      }))) : (a.wasVisible.panel && this.setPanelHidden(!1, !0), a.wasVisible.auxiliaryBar && this.setAuxiliaryBarHidden(!1, !0), a.wasVisible.sideBar && this.setSideBarHidden(!1, !0), this.stateModel.getRuntimeValue(Yl.ACTIVITYBAR_HIDDEN, !0) || this.setActivityBarHidden(!1, !0), this.stateModel.getRuntimeValue(Yl.STATUSBAR_HIDDEN, !0) || this.setStatusBarHidden(!1, !0), a.transitionedToCenteredEditorLayout && this.centerMainEditorLayout(!1, !0), a.handleNotificationsDoNotDisturbMode && this.notificationService.setFilter(LT.OFF), r(), s = a.transitionedToFullScreen && this.state.runtime.mainWindowFullscreen), e || this.layout(), s && this.hostService.toggleFullScreen(Ut), i && this.isVisible(i, Qr(this.activeContainer)) ? aLk(i) ? this.focusPart(i, Qr(this.activeContainer)) : this.focusPart(i) : this.focus(), this._onDidChangeZenMode.fire(this.isZenModeActive());
    }
    setStatusBarHidden(e, n) {
      this.stateModel.setRuntimeValue(Yl.STATUSBAR_HIDDEN, e), this.configurationService.updateValue("workbench.statusBar.visible", !e), e ? this.mainContainer.classList.add("nostatusbar") : this.mainContainer.classList.remove("nostatusbar"), this.workbenchGrid && this.statusBarPartView && this.workbenchGrid.setViewVisible(this.statusBarPartView, !e), this._onDidChangePartVisibility.fire(), this.handleContainerDidLayout(this.mainContainer, this._mainContainerDimension);
    }
    getDummyActivityBarView() {
      return {
        element: document.createElement("div"),
        maximumHeight: 0,
        minimumHeight: 0,
        maximumWidth: 0,
        minimumWidth: 0,
        toJSON: () => ({
          type: "workbench.parts.activitybar"
        }),
        onDidChange: sn.None,
        layout: () => {},
        onDidVisibilityChange: sn.None
      };
    }
    createWorkbenchLayout() {
      const e = this.getPart("workbench.parts.titlebar"),
        n = this.getPart("workbench.parts.banner"),
        i = this.getPart("workbench.parts.editor"),
        r = this.activityBarDirection === "vertical" ? this.getPart("workbench.parts.activitybar") : this.getDummyActivityBarView(),
        s = this.getPart("workbench.parts.panel"),
        o = this.getPart("workbench.parts.auxiliarybar"),
        a = this.getPart("workbench.parts.unifiedsidebar"),
        l = this.getPart("workbench.parts.sidebar"),
        c = this.getPart("workbench.parts.statusbar");
      this.titleBarPartView = e, this.bannerPartView = n, this.sideBarPartView = l, this.activityBarPartView = r, this.editorPartView = i, this.panelPartView = s, this.auxiliaryBarPartView = o, this.unifiedSidebarPartView = a, this.statusBarPartView = c;
      const u = {
          "workbench.parts.activitybar": this.activityBarPartView,
          "workbench.parts.banner": this.bannerPartView,
          "workbench.parts.titlebar": this.titleBarPartView,
          "workbench.parts.editor": this.editorPartView,
          "workbench.parts.panel": this.panelPartView,
          "workbench.parts.sidebar": this.sideBarPartView,
          "workbench.parts.statusbar": this.statusBarPartView,
          "workbench.parts.auxiliarybar": this.auxiliaryBarPartView,
          "workbench.parts.unifiedsidebar": this.unifiedSidebarPartView
        },
        d = ({
          type: f
        }) => u[f],
        h = QUc.deserialize(this.createGridDescriptor(), {
          fromJSON: d
        }, {
          proportionalLayout: !1
        });
      this.mainContainer.prepend(h.element), this.mainContainer.setAttribute("role", "application"), this.workbenchGrid = h, this.workbenchGrid.edgeSnapping = this.state.runtime.mainWindowFullscreen, this.updateUnifiedSidebarVisibleContextKey(), this.stateModel.getRuntimeValue(Yl.EDITOR_HIDDEN) && this.isUnifiedMode() ? (this.agentChatMaximizedContext?.set(!0), this.wasMaximized = !0, this.mainContainer.classList.add("agentmode"), this.editorPartView && (this.workbenchGrid.setViewVisible(this.editorPartView, !0), this.workbenchGrid.setViewVisible(this.editorPartView, !1))) : this.mainContainer.classList.remove("agentmode");
      for (const f of [e, i, r, s, l, c, o, n, a]) f && this._register(f.onDidVisibilityChange(g => {
        f === l ? this.setSideBarHidden(!g, !0) : f === s ? this.setPanelHidden(!g, !0) : f === o ? this.setAuxiliaryBarHidden(!g, !0) : f === a ? this.setUnifiedSidebarHidden(!g, !0) : f === i && this.setEditorHidden(!g, !0), this._onDidChangePartVisibility.fire(), this.handleContainerDidLayout(this.mainContainer, this._mainContainerDimension);
      }));
      this._register(this.storageService.onWillSaveState(f => {
        const g = this.workbenchGrid.getViewSize(this.sideBarPartView).width,
          _ = this.workbenchGrid.getViewCachedVisibleSize(this.sideBarPartView),
          b = this.stateModel.getInitializationValue(Yl.SIDEBAR_SIZE),
          y = this.stateModel.getRuntimeValue(Yl.SIDEBAR_HIDDEN) ? _ : g,
          S = this.stateModel.getRuntimeValue(Yl.SIDEBAR_HIDDEN),
          k = this.stateModel.getRuntimeValue(Yl.EDITOR_HIDDEN),
          w = this.stateModel.getRuntimeValue(Yl.PANEL_HIDDEN),
          T = this.stateModel.getRuntimeValue(Yl.AUXILIARYBAR_HIDDEN),
          I = this.isUnifiedMode();
        let A = y;
        const P = typeof g == "number" && g <= this.sideBarPartView.minimumWidth + 1;
        !S && I && k && w && !T && P && typeof b == "number" && b > g && (A = b), this.stateModel.setInitializationValue(Yl.SIDEBAR_SIZE, A);
        const M = this.stateModel.getRuntimeValue(Yl.PANEL_HIDDEN) ? this.workbenchGrid.getViewCachedVisibleSize(this.panelPartView) : $4(this.stateModel.getRuntimeValue(Yl.PANEL_POSITION)) ? this.workbenchGrid.getViewSize(this.panelPartView).height : this.workbenchGrid.getViewSize(this.panelPartView).width;
        this.stateModel.setInitializationValue(Yl.PANEL_SIZE, M);
        const N = this.isUnifiedMode(),
          O = this.stateModel.getRuntimeValue(Yl.AUXILIARYBAR_HIDDEN) ? this.workbenchGrid.getViewCachedVisibleSize(this.auxiliaryBarPartView) : this.workbenchGrid.getViewSize(this.auxiliaryBarPartView).width;
        if (this.stateModel.setInitializationValue(Yl.AUXILIARYBAR_SIZE, O), this.isUnifiedSidebarViewVisible() && N) {
          const j = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView).width;
          typeof j == "number" && Number.isFinite(j) && j > 0 && this.storageService.store("workbench.unifiedSidebar.size", String(j), 1, 1);
        }
        this.stateModel.save(!0, !0);
      }));
    }
    layout() {
      if (!this.disposed && this.workbenchGrid) {
        const e = ehe(this.state.runtime.mainWindowFullscreen ? Ut.document.body : this.parent, Vey),
          {
            top: n,
            right: i,
            bottom: r,
            left: s
          } = this.state.runtime.workbenchInsets,
          o = Math.max(0, e.width - s - i),
          a = Math.max(0, e.height - n - r),
          l = o,
          c = a;
        this._mainContainerDimension = new ed(l, c), this.logService.trace(`Layout#layout, height: ${this._mainContainerDimension.height}, width: ${this._mainContainerDimension.width}`), RXd(this.mainContainer, n, i, r, s, "relative"), Qoi(this.mainContainer, o, a), this.workbenchGrid.layout(l, c), this.initialized = !0, this.handleContainerDidLayout(this.mainContainer, this._mainContainerDimension);
      }
    }
    isMainEditorLayoutCentered() {
      return this.stateModel.getRuntimeValue(Yl.MAIN_EDITOR_CENTERED);
    }
    centerMainEditorLayout(e, n) {
      this.stateModel.setRuntimeValue(Yl.MAIN_EDITOR_CENTERED, e);
      const r = xm(this.editorGroupService.mainPart.groups.map(l => l.activeEditor)).some(l => l instanceof DP ? this.configurationService.getValue("diffEditor.renderSideBySide") : !!l?.hasCapability(256)),
        s = this.editorGroupService.getLayout();
      let o = !1;
      s.orientation === 0 ? o = s.groups.length > 1 : o = s.groups.some(l => l.groups && l.groups.length > 1), this.configurationService.getValue("workbench.editor.centeredLayoutAutoResize") && (o && !this.editorGroupService.mainPart.hasMaximizedGroup() || r) && (e = !1), this.editorGroupService.mainPart.isLayoutCentered() !== e && (this.editorGroupService.mainPart.centerLayout(e), n || this.layout()), this._onDidChangeMainEditorCenteredLayout.fire(this.stateModel.getRuntimeValue(Yl.MAIN_EDITOR_CENTERED));
    }
    getSize(e) {
      return this.workbenchGrid ? this.workbenchGrid.getViewSize(this.getPart(e)) : {
        width: 0,
        height: 0
      };
    }
    getCachedVisibleSize(e) {
      if (!this.workbenchGrid) return;
      let n;
      switch (e) {
        case "workbench.parts.sidebar":
          n = this.workbenchGrid.getViewCachedVisibleSize(this.sideBarPartView);
          break;
        case "workbench.parts.panel":
          n = this.workbenchGrid.getViewCachedVisibleSize(this.panelPartView);
          break;
        case "workbench.parts.auxiliarybar":
          n = this.workbenchGrid.getViewCachedVisibleSize(this.auxiliaryBarPartView);
          break;
        default:
          return;
      }
      return n;
    }
    setSize(e, n) {
      this.workbenchGrid.resizeView(this.getPart(e), n);
    }
    resizePart(e, n, i) {
      const r = Math.sign(n) * PIr(al(), Math.abs(n)),
        s = Math.sign(i) * PIr(al(), Math.abs(i));
      let o;
      switch (e) {
        case "workbench.parts.sidebar":
          if (!this.sideBarPartView) return;
          o = this.workbenchGrid.getViewSize(this.sideBarPartView), this.workbenchGrid.resizeView(this.sideBarPartView, {
            width: o.width + r,
            height: o.height
          });
          break;
        case "workbench.parts.panel":
          if (!this.panelPartView) return;
          o = this.workbenchGrid.getViewSize(this.panelPartView), this.workbenchGrid.resizeView(this.panelPartView, {
            width: o.width + ($4(this.getPanelPosition()) ? 0 : r),
            height: o.height + ($4(this.getPanelPosition()) ? s : 0)
          });
          break;
        case "workbench.parts.auxiliarybar":
          if (!this.auxiliaryBarPartView) return;
          o = this.workbenchGrid.getViewSize(this.auxiliaryBarPartView), this.workbenchGrid.resizeView(this.auxiliaryBarPartView, {
            width: o.width + r,
            height: o.height
          });
          break;
        case "workbench.parts.editor":
          if (!this.editorPartView) return;
          if (o = this.workbenchGrid.getViewSize(this.editorPartView), this.editorGroupService.mainPart.count === 1) this.workbenchGrid.resizeView(this.editorPartView, {
            width: o.width + r,
            height: o.height + s
          });else {
            const a = this.editorGroupService.mainPart.activeGroup,
              {
                width: l,
                height: c
              } = this.editorGroupService.mainPart.getSize(a);
            this.editorGroupService.mainPart.setSize(a, {
              width: l + r,
              height: c + s
            });
            const {
              width: u,
              height: d
            } = this.editorGroupService.mainPart.getSize(a);
            (s && c === d || r && l === u) && this.workbenchGrid.resizeView(this.editorPartView, {
              width: o.width + (r && l === u ? r : 0),
              height: o.height + (s && c === d ? s : 0)
            });
          }
          break;
        default:
          return;
      }
    }
    setActivityBarHidden(e, n) {
      this.activityBarPartView && (this.stateModel.setRuntimeValue(Yl.ACTIVITYBAR_HIDDEN, e), this.workbenchGrid.setViewVisible(this.activityBarPartView, !e));
    }
    setBannerHidden(e) {
      !this.workbenchGrid || !this.bannerPartView || this.workbenchGrid.setViewVisible(this.bannerPartView, !e);
    }
    setEditorHidden(e, n) {
      this.stateModel.setRuntimeValue(Yl.EDITOR_HIDDEN, e), this.isUnifiedMode() && (this.agentChatMaximizedContext?.set(e), this.wasMaximized = e, e ? this.mainContainer.classList.add("agentmode") : this.mainContainer.classList.remove("agentmode")), e ? this.mainContainer.classList.add("nomaineditorarea") : this.mainContainer.classList.remove("nomaineditorarea"), this.workbenchGrid && this.editorPartView && this.workbenchGrid.setViewVisible(this.editorPartView, !e);
      const i = this.isUnifiedMode();
      if (e && !this.isVisible("workbench.parts.panel") && !i && this.setPanelHidden(!1, !0), e && i) {
        const r = this.stateModel.getRuntimeValue(Yl.EDITOR_HIDDEN),
          s = this.stateModel.getRuntimeValue(Yl.PANEL_HIDDEN);
        if (r && s) {
          this.isVisible("workbench.parts.auxiliarybar") || this.setAuxiliaryBarHidden(!1, !0);
          const o = this.isVisible("workbench.parts.sidebar") ? this.getSize("workbench.parts.sidebar").width : 0,
            a = this.isVisible("workbench.parts.unifiedsidebar") ? this.getSize("workbench.parts.unifiedsidebar").width : 0,
            l = this.isVisible("workbench.parts.activitybar") ? this.getSize("workbench.parts.activitybar").width : 0,
            c = Math.max(this.auxiliaryBarPartView.minimumWidth, this.mainContainerDimension.width - o - a - l);
          this.setSize("workbench.parts.auxiliarybar", {
            width: c,
            height: this.getSize("workbench.parts.auxiliarybar").height
          });
        }
      }
      this.updatePanelMaximizedClass();
    }
    getLayoutClasses() {
      return xm([this.isVisible("workbench.parts.sidebar") ? void 0 : "nosidebar", this.isVisible("workbench.parts.sidebar") ? "sidebarvisible" : void 0, this.isVisible("workbench.parts.editor", Ut) ? void 0 : "nomaineditorarea", this.isVisible("workbench.parts.panel") ? void 0 : "nopanel", this.isPanelMaximized() ? "panelmaximized" : void 0, this.isVisible("workbench.parts.auxiliarybar") ? void 0 : "noauxiliarybar", this.isVisible("workbench.parts.statusbar") ? void 0 : "nostatusbar", this.state.runtime.mainWindowFullscreen ? "fullscreen" : void 0, hG(this.configurationService) ? "native-titlebar" : void 0]);
    }
    setSideBarHidden(e, n) {
      const i = !this.isVisible("workbench.parts.sidebar");
      this.isUnifiedMode() && (this.agentChatMaximizedContext?.get() === !0 || this.wasMaximized === !0) && !this.isTogglingUnifiedMaximization && i !== e && (this.sidebarVisibleBeforeMaximize = !e), this.stateModel.setRuntimeValue(Yl.SIDEBAR_HIDDEN, e), this.stateModel.save(!0, !1);
      const s = this.isUnifiedMode();
      if (e ? (this.mainContainer.classList.add("nosidebar"), this.mainContainer.classList.remove("sidebarvisible")) : (this.mainContainer.classList.remove("nosidebar"), this.mainContainer.classList.add("sidebarvisible")), e && this.paneCompositeService.getActivePaneComposite(0)) this.paneCompositeService.hideActivePaneComposite(0), s || this.isVisible("workbench.parts.unifiedsidebar") || this.focusPanelOrEditor();else if (!e && !this.paneCompositeService.getActivePaneComposite(0)) {
        const o = this.paneCompositeService.getLastActivePaneCompositeId(0);
        o && (this.paneCompositeService.openPaneComposite(o, 0, !0) || s || this.paneCompositeService.openPaneComposite(this.viewDescriptorService.getDefaultViewContainer(0)?.id, 0, !0));
      }
      if (this.workbenchGrid) {
        const o = this.isUnifiedSidebarViewVisible();
        let a;
        if (s && o) {
          const u = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView);
          typeof u.width == "number" && Number.isFinite(u.width) && u.width > 0 && (a = u.width);
        }
        const l = this.workbenchGrid.isViewVisible(this.sideBarPartView);
        this.workbenchGrid.setViewVisible(this.sideBarPartView, !e);
        const c = this.workbenchGrid.isViewVisible(this.sideBarPartView);
        if (l !== c && this._onDidChangePartVisibility.fire(), a !== void 0 && this.isUnifiedSidebarViewVisible()) {
          const u = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView);
          Math.abs(u.width - a) > 1 && this.workbenchGrid.resizeView(this.unifiedSidebarPartView, {
            width: a,
            height: u.height
          });
        }
      }
    }
    hasViews(e) {
      const n = this.viewDescriptorService.getViewContainerById(e);
      if (!n) return !1;
      const i = this.viewDescriptorService.getViewContainerModel(n);
      return i ? i.activeViewDescriptors.length >= 1 : !1;
    }
    adjustPartPositions(e, n, i) {
      const s = e,
        o = !$4(i),
        a = o || !(n === "center" || s === 0 && n === "right" || s === 1 && n === "left"),
        l = o || !(n === "center" || s === 1 && n === "right" || s === 0 && n === "left"),
        c = this.isVisible("workbench.parts.panel") ? this.workbenchGrid.getViewSize(this.panelPartView).width : H3e.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.panelPartView) ?? this.panelPartView.minimumWidth),
        u = this.isVisible("workbench.parts.panel") ? this.workbenchGrid.getViewSize(this.panelPartView).height : H3e.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.panelPartView) ?? this.panelPartView.minimumHeight),
        d = this.isVisible("workbench.parts.sidebar") ? this.workbenchGrid.getViewSize(this.sideBarPartView).width : H3e.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.sideBarPartView) ?? this.sideBarPartView.minimumWidth),
        h = this.isVisible("workbench.parts.auxiliarybar") ? this.workbenchGrid.getViewSize(this.auxiliaryBarPartView).width : H3e.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.auxiliaryBarPartView) ?? this.auxiliaryBarPartView.minimumWidth),
        p = this.isVisible("workbench.parts.unifiedsidebar") ? this.workbenchGrid.getViewSize(this.unifiedSidebarPartView).width : H3e.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.unifiedSidebarPartView) ?? this.unifiedSidebarPartView.minimumWidth),
        f = this.isVisible("workbench.parts.sidebar"),
        g = this.isVisible("workbench.parts.auxiliarybar"),
        _ = ["workbench.parts.panel", "workbench.parts.sidebar", "workbench.parts.auxiliarybar"].find(b => this.hasFocus(b));
      s === 0 ? (this.activityBarDirection === "vertical" && this.activityBarPartView ? (this.workbenchGrid.moveViewTo(this.activityBarPartView, [2, 0]), this.workbenchGrid.moveView(this.sideBarPartView, d, a ? this.editorPartView : this.activityBarPartView, a ? u3.Left : u3.Right)) : a ? this.workbenchGrid.moveView(this.sideBarPartView, d, this.editorPartView, u3.Left) : this.workbenchGrid.moveViewTo(this.sideBarPartView, [2, 0]), l ? this.workbenchGrid.moveView(this.auxiliaryBarPartView, h, this.editorPartView, u3.Right) : this.workbenchGrid.moveViewTo(this.auxiliaryBarPartView, [2, -1]), this.workbenchGrid.moveViewTo(this.unifiedSidebarPartView, [2, -1])) : (this.activityBarDirection === "vertical" && this.activityBarPartView ? (this.workbenchGrid.moveViewTo(this.activityBarPartView, [2, -1]), this.workbenchGrid.moveView(this.sideBarPartView, d, a ? this.editorPartView : this.activityBarPartView, a ? u3.Right : u3.Left)) : a ? this.workbenchGrid.moveView(this.sideBarPartView, d, this.editorPartView, u3.Right) : this.workbenchGrid.moveViewTo(this.sideBarPartView, [2, -1]), l ? this.workbenchGrid.moveView(this.auxiliaryBarPartView, h, this.editorPartView, u3.Left) : this.workbenchGrid.moveViewTo(this.auxiliaryBarPartView, [2, 0]), this.workbenchGrid.moveViewTo(this.unifiedSidebarPartView, [2, 0])), _ && this.focusPart(_), o && (this.workbenchGrid.moveView(this.panelPartView, c, this.editorPartView, i === 0 ? u3.Left : u3.Right), this.workbenchGrid.resizeView(this.panelPartView, {
        height: u,
        width: c
      })), this.isVisible("workbench.parts.sidebar") && this.workbenchGrid.resizeView(this.sideBarPartView, {
        height: this.workbenchGrid.getViewSize(this.sideBarPartView).height,
        width: d
      }), this.isVisible("workbench.parts.auxiliarybar") && this.workbenchGrid.resizeView(this.auxiliaryBarPartView, {
        height: this.workbenchGrid.getViewSize(this.auxiliaryBarPartView).height,
        width: h
      }), this.isVisible("workbench.parts.unifiedsidebar") && this.workbenchGrid.resizeView(this.unifiedSidebarPartView, {
        height: this.workbenchGrid.getViewSize(this.unifiedSidebarPartView).height,
        width: p
      }), !f && this.workbenchGrid.isViewVisible(this.sideBarPartView) && this.workbenchGrid.setViewVisible(this.sideBarPartView, !1), !g && this.workbenchGrid.isViewVisible(this.auxiliaryBarPartView) && this.workbenchGrid.setViewVisible(this.auxiliaryBarPartView, !1);
    }
    setPanelAlignment(e, n) {
      $4(this.getPanelPosition()) || this.setPanelPosition(2), this.stateModel.setRuntimeValue(Yl.PANEL_ALIGNMENT, e), this.adjustPartPositions(this.getSideBarPosition(), e, this.getPanelPosition()), this._onDidChangePanelAlignment.fire(e), this.updatePanelMaximizedClass();
    }