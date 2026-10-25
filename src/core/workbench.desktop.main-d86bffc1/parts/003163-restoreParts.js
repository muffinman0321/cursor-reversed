restoreParts() {
      const t = [],
        n = [];
      t.push((async () => {
        Vl("code/willRestoreEditors"), await this.editorGroupService.whenReady, Vl("code/restoreEditors/editorGroupsReady"), this.state.initialization.layout?.editors && this.editorGroupService.mainPart.applyLayout(this.state.initialization.layout.editors);
        const o = await this.state.initialization.editor.editorsToOpen;
        Vl("code/restoreEditors/editorsToOpenResolved");
        let a;
        if (o.length) {
          const c = this.editorGroupService.mainPart.getGroups(2),
            l = new Map();
          for (const u of o) {
            const h = c[(u.viewColumn ?? 1) - 1];
            let p = l.get(h.id);
            p || (p = new Set(), l.set(h.id, p)), p.add(u.editor);
          }
          a = Promise.all(Array.from(l).map(async ([u, h]) => {
            try {
              await this.editorService.openEditors(Array.from(h), u, {
                validateTrust: !0
              });
            } catch (p) {
              this.logService.error(p);
            }
          }));
        }
        n.push(Promise.all([a?.finally(() => Vl("code/restoreEditors/editorsOpened")), this.editorGroupService.whenRestored.finally(() => Vl("code/restoreEditors/editorGroupsRestored"))]).finally(() => {
          Vl("code/didRestoreEditors");
        }));
      })());
      const i = (async () => {
        if (this.state.initialization.views.defaults?.length) {
          Vl("code/willOpenDefaultViews");
          const o = [],
            a = u => {
              const h = this.viewDescriptorService.getViewLocationById(u.id);
              if (h !== null) {
                const p = this.viewDescriptorService.getViewContainerByViewId(u.id);
                if (p) {
                  u.order >= (o?.[h]?.order ?? 0) && (o[h] = {
                    id: p.id,
                    order: u.order
                  });
                  const g = this.viewDescriptorService.getViewContainerModel(p);
                  return g.setCollapsed(u.id, !1), g.setVisible(u.id, !0), !0;
                }
              }
              return !1;
            },
            c = [...this.state.initialization.views.defaults].reverse().map((u, h) => ({
              id: u,
              order: h
            }));
          let l = c.length;
          for (; l;) l--, a(c[l]) && c.splice(l, 1);
          if (c.length) {
            await this.extensionService.whenInstalledExtensionsRegistered();
            let u = c.length;
            for (; u;) u--, a(c[u]) && c.splice(u, 1);
          }
          o[0] && (this.state.initialization.views.containerToRestore.sideBar = o[0].id), o[1] && (this.state.initialization.views.containerToRestore.panel = o[1].id), o[2] && (this.state.initialization.views.containerToRestore.auxiliaryBar = o[2].id), Vl("code/didOpenDefaultViews");
        }
      })();
      t.push(i), t.push((async () => {
        if (await i, !this.state.initialization.views.containerToRestore.sideBar) return;
        Vl("code/willRestoreViewlet"), (await this.paneCompositeService.openPaneComposite(this.state.initialization.views.containerToRestore.sideBar, 0)) || (await this.paneCompositeService.openPaneComposite(this.viewDescriptorService.getDefaultViewContainer(0)?.id, 0)), Vl("code/didRestoreViewlet");
      })()), t.push((async () => {
        if (await i, !this.state.initialization.views.containerToRestore.panel) return;
        Vl("code/willRestorePanel"), (await this.paneCompositeService.openPaneComposite(this.state.initialization.views.containerToRestore.panel, 1)) || (await this.paneCompositeService.openPaneComposite(this.viewDescriptorService.getDefaultViewContainer(1)?.id, 1)), Vl("code/didRestorePanel");
      })()), t.push((async () => {
        await i, this.state.initialization.views.containerToRestore.auxiliaryBar && (await new Promise(o => {
          if (this.composerEventService.isComposerViewsServiceInitialized()) o(void 0);else {
            const a = this.composerEventService.onDidComposerViewsServiceFinishInitializing(() => {
              o(void 0), a.dispose();
            });
          }
        }), Vl("code/willRestoreAuxiliaryBar"), Vl("code/didRestoreAuxiliaryBar"));
      })());
      const r = this.isZenModeActive(),
        s = l$m(this.configurationService).restore;
      r && (this.setZenModeActive(!s), this.toggleZenMode(!1, !0)), this.stateModel.getRuntimeValue(Sa.MAIN_EDITOR_CENTERED) && this.centerMainEditorLayout(!0, !0), Lm.settled(t).finally(() => {
        Vl("code/didLayoutReady"), this.whenReadyPromise.complete(), Lm.settled(n).finally(() => {
          this.restored = !0, this.whenRestoredPromise.complete();
        });
      });
    }
    registerPart(t) {
      const n = t.getId();
      return this.parts.set(n, t), en(() => this.parts.delete(n));
    }
    getPart(t) {
      const n = this.parts.get(t);
      if (!n) {
        const i = this.parent?.getAttribute?.("data-workbench-index") ?? "?",
          r = [...this.parts.keys()].join(", ") || "(none)";
        throw new Error(`Unknown part ${t} on layout wb${i}; have: ${r}`);
      }
      return n;
    }
    registerNotifications(t) {
      this._register(t.onDidChangeNotificationsVisibility(n => this._onDidChangeNotificationsVisibility.fire(n)));
    }
    hasFocus(t) {
      const n = this.getContainer(ua(), t);
      if (!n) return !1;
      const i = mS();
      return i ? p7g(i, n) : !1;
    }
    _getFocusedPart() {
      for (const t of this.parts.keys()) if (this.hasFocus(t)) return t;
    }
    focusPart(t, n = rn) {
      const i = this.getContainer(n, t) ?? this.mainContainer;
      switch (t) {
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
    getContainer(t, n) {
      if (typeof n > "u") return this.getContainerFromDocument(t.document);
      if (t === rn) return this.getPart(n).getContainer();
      let i;
      if (n === "workbench.parts.editor" ? i = this.editorGroupService.getPart(this.getContainerFromDocument(t.document)) : n === "workbench.parts.statusbar" ? i = this.statusBarService.getPart(this.getContainerFromDocument(t.document)) : n === "workbench.parts.titlebar" && (i = this.titleService.getPart(this.getContainerFromDocument(t.document))), i instanceof eat) return i.getContainer();
    }
    isVisible(t, n = rn) {
      if (n !== rn && t === "workbench.parts.editor") return !0;
      if (!this.stateModel) return !1;
      if (this.initialized) switch (t) {
        case "workbench.parts.titlebar":
          return this.workbenchGrid.isViewVisible(this.titleBarPartView);
        case "workbench.parts.sidebar":
          return !this.stateModel.getRuntimeValue(Sa.SIDEBAR_HIDDEN);
        case "workbench.parts.panel":
          return !this.stateModel.getRuntimeValue(Sa.PANEL_HIDDEN);
        case "workbench.parts.auxiliarybar":
          return !this.stateModel.getRuntimeValue(Sa.AUXILIARYBAR_HIDDEN);
        case "workbench.parts.unifiedsidebar":
          return this.isUnifiedSidebarViewVisible();
        case "workbench.parts.statusbar":
          return !this.stateModel.getRuntimeValue(Sa.STATUSBAR_HIDDEN);
        case "workbench.parts.activitybar":
          return !this.stateModel.getRuntimeValue(Sa.ACTIVITYBAR_HIDDEN);
        case "workbench.parts.editor":
          return !this.stateModel.getRuntimeValue(Sa.EDITOR_HIDDEN);
        case "workbench.parts.banner":
          return this.workbenchGrid.isViewVisible(this.bannerPartView);
        default:
          return !1;
      }
      switch (t) {
        case "workbench.parts.titlebar":
          return this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, rn);
        case "workbench.parts.sidebar":
          return !this.stateModel.getRuntimeValue(Sa.SIDEBAR_HIDDEN);
        case "workbench.parts.panel":
          return !this.stateModel.getRuntimeValue(Sa.PANEL_HIDDEN);
        case "workbench.parts.auxiliarybar":
          return !this.stateModel.getRuntimeValue(Sa.AUXILIARYBAR_HIDDEN);
        case "workbench.parts.statusbar":
          return !this.stateModel.getRuntimeValue(Sa.STATUSBAR_HIDDEN);
        case "workbench.parts.activitybar":
          return !this.stateModel.getRuntimeValue(Sa.ACTIVITYBAR_HIDDEN);
        case "workbench.parts.editor":
          return !this.stateModel.getRuntimeValue(Sa.EDITOR_HIDDEN);
        default:
          return !1;
      }
    }
    shouldShowBannerFirst() {
      return Fl && !Vyi();
    }
    focus() {
      this.focusPart("workbench.parts.editor", Ii(this.activeContainer));
    }
    focusPanelOrEditor() {
      const t = this.paneCompositeService.getActivePaneComposite(1);
      (this.hasFocus("workbench.parts.panel") || !this.isVisible("workbench.parts.editor")) && t ? t.focus() : this.focus();
    }
    getMaximumEditorDimensions(t) {
      const n = Ii(t),
        i = this.getContainerDimension(t);
      if (t === this.mainContainer) {
        const r = U2(this.getPanelPosition()),
          s = (this.isVisible("workbench.parts.activitybar") && this.activityBarPartView ? this.activityBarPartView.minimumWidth : 0) + (this.isVisible("workbench.parts.sidebar") ? this.sideBarPartView.minimumWidth : 0) + (this.isVisible("workbench.parts.panel") && !r ? this.panelPartView.minimumWidth : 0) + (this.isVisible("workbench.parts.auxiliarybar") ? this.auxiliaryBarPartView.minimumWidth : 0) + (this.isVisible("workbench.parts.unifiedsidebar") && this.unifiedSidebarPartView ? this.unifiedSidebarPartView.minimumWidth : 0),
          o = (this.isVisible("workbench.parts.titlebar", n) ? this.titleBarPartView.minimumHeight : 0) + (this.isVisible("workbench.parts.statusbar", n) ? this.statusBarPartView.minimumHeight : 0) + (this.isVisible("workbench.parts.panel") && r ? this.panelPartView.minimumHeight : 0),
          a = i.width - s,
          c = i.height - o;
        return {
          width: a,
          height: c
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
      return this.stateModel.getRuntimeValue(Sa.ZEN_MODE_ACTIVE);
    }
    setZenModeActive(t) {
      this.stateModel.setRuntimeValue(Sa.ZEN_MODE_ACTIVE, t);
    }
    toggleZenMode(t, n = !1) {
      const i = this._getFocusedPart();
      this.setZenModeActive(!this.isZenModeActive()), this.state.runtime.zenMode.transitionDisposables.clearAndDisposeAll();
      const r = c => {
        for (const l of this.mainPartEditorService.visibleTextEditorControls) {
          if (!c && Wp(l) && l.hasModel()) {
            const u = l.getModel();
            c = this.configurationService.getValue("editor.lineNumbers", {
              resource: u.uri,
              overrideIdentifier: u.getLanguageId()
            });
          }
          c || (c = this.configurationService.getValue("editor.lineNumbers")), l.updateOptions({
            lineNumbers: c
          });
        }
      };
      let s = !1;
      const o = l$m(this.configurationService),
        a = this.stateModel.getRuntimeValue(Sa.ZEN_MODE_EXIT_INFO);
      this.isZenModeActive() ? (s = !this.state.runtime.mainWindowFullscreen && o.fullScreen && !tN, n || (a.transitionedToFullScreen = s, a.transitionedToCenteredEditorLayout = !this.isMainEditorLayoutCentered() && o.centerLayout, a.handleNotificationsDoNotDisturbMode = this.notificationService.getFilter() === Ok.OFF, a.wasVisible.sideBar = this.isVisible("workbench.parts.sidebar"), a.wasVisible.panel = this.isVisible("workbench.parts.panel"), a.wasVisible.auxiliaryBar = this.isVisible("workbench.parts.auxiliarybar"), this.stateModel.setRuntimeValue(Sa.ZEN_MODE_EXIT_INFO, a)), this.setPanelHidden(!0, !0), this.setAuxiliaryBarHidden(!0, !0), this.setSideBarHidden(!0, !0), o.hideActivityBar && this.setActivityBarHidden(!0, !0), o.hideStatusBar && this.setStatusBarHidden(!0, !0), o.hideLineNumbers && (r("off"), this.state.runtime.zenMode.transitionDisposables.set("zenMode.hideLineNumbers", this.mainPartEditorService.onDidVisibleEditorsChange(() => r("off")))), o.showTabs !== this.editorGroupService.partOptions.showTabs && this.state.runtime.zenMode.transitionDisposables.set("zenMode.showTabs", this.editorGroupService.mainPart.enforcePartOptions({
        showTabs: o.showTabs
      })), o.silentNotifications && a.handleNotificationsDoNotDisturbMode && this.notificationService.setFilter(Ok.ERROR), o.centerLayout && this.centerMainEditorLayout(!0, !0), this.state.runtime.zenMode.transitionDisposables.set("configurationChange", this.configurationService.onDidChangeConfiguration(c => {
        if (c.affectsConfiguration("zenMode.hideActivityBar")) {
          const l = this.configurationService.getValue("zenMode.hideActivityBar");
          this.setActivityBarHidden(l, !0);
        }
        if (c.affectsConfiguration("zenMode.hideStatusBar")) {
          const l = this.configurationService.getValue("zenMode.hideStatusBar");
          this.setStatusBarHidden(l, !0);
        }
        if (c.affectsConfiguration("zenMode.centerLayout")) {
          const l = this.configurationService.getValue("zenMode.centerLayout");
          this.centerMainEditorLayout(l, !0);
        }
        if (c.affectsConfiguration("zenMode.showTabs")) {
          const l = this.configurationService.getValue("zenMode.showTabs") ?? "multiple";
          this.state.runtime.zenMode.transitionDisposables.set("zenMode.showTabs", this.editorGroupService.mainPart.enforcePartOptions({
            showTabs: l
          }));
        }
        if (c.affectsConfiguration("zenMode.silentNotifications")) {
          const l = !!this.configurationService.getValue("zenMode.silentNotifications");
          a.handleNotificationsDoNotDisturbMode && this.notificationService.setFilter(l ? Ok.ERROR : Ok.OFF);
        }
        if (c.affectsConfiguration("zenMode.hideLineNumbers")) {
          const l = this.configurationService.getValue("zenMode.hideLineNumbers") ? "off" : void 0;
          r(l), this.state.runtime.zenMode.transitionDisposables.set("zenMode.hideLineNumbers", this.mainPartEditorService.onDidVisibleEditorsChange(() => r(l)));
        }
      }))) : (a.wasVisible.panel && this.setPanelHidden(!1, !0), a.wasVisible.auxiliaryBar && this.setAuxiliaryBarHidden(!1, !0), a.wasVisible.sideBar && this.setSideBarHidden(!1, !0), this.stateModel.getRuntimeValue(Sa.ACTIVITYBAR_HIDDEN, !0) || this.setActivityBarHidden(!1, !0), this.stateModel.getRuntimeValue(Sa.STATUSBAR_HIDDEN, !0) || this.setStatusBarHidden(!1, !0), a.transitionedToCenteredEditorLayout && this.centerMainEditorLayout(!1, !0), a.handleNotificationsDoNotDisturbMode && this.notificationService.setFilter(Ok.OFF), r(), s = a.transitionedToFullScreen && this.state.runtime.mainWindowFullscreen), t || this.layout(), s && this.hostService.toggleFullScreen(rn), i && this.isVisible(i, Ii(this.activeContainer)) ? wa_(i) ? this.focusPart(i, Ii(this.activeContainer)) : this.focusPart(i) : this.focus(), this._onDidChangeZenMode.fire(this.isZenModeActive());
    }
    setStatusBarHidden(t, n) {
      this.stateModel.setRuntimeValue(Sa.STATUSBAR_HIDDEN, t), this.configurationService.updateValue("workbench.statusBar.visible", !t), t ? this.mainContainer.classList.add("nostatusbar") : this.mainContainer.classList.remove("nostatusbar"), this.workbenchGrid && this.statusBarPartView && this.workbenchGrid.setViewVisible(this.statusBarPartView, !t), this._onDidChangePartVisibility.fire(), this.handleContainerDidLayout(this.mainContainer, this._mainContainerDimension);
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
        onDidChange: It.None,
        layout: () => {},
        onDidVisibilityChange: It.None
      };
    }
    createWorkbenchLayout() {
      const t = this.getPart("workbench.parts.titlebar"),
        n = this.getPart("workbench.parts.banner"),
        i = this.getPart("workbench.parts.editor"),
        r = this.activityBarDirection === "vertical" ? this.getPart("workbench.parts.activitybar") : this.getDummyActivityBarView(),
        s = this.getPart("workbench.parts.panel"),
        o = this.getPart("workbench.parts.auxiliarybar"),
        a = this.getPart("workbench.parts.unifiedsidebar"),
        c = this.getPart("workbench.parts.sidebar"),
        l = this.getPart("workbench.parts.statusbar");
      this.titleBarPartView = t, this.bannerPartView = n, this.sideBarPartView = c, this.activityBarPartView = r, this.editorPartView = i, this.panelPartView = s, this.auxiliaryBarPartView = o, this.unifiedSidebarPartView = a, this.statusBarPartView = l;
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
        h = ({
          type: f
        }) => u[f],
        p = Vna.deserialize(this.createGridDescriptor(), {
          fromJSON: h
        }, {
          proportionalLayout: !1
        });
      this.mainContainer.prepend(p.element), this.mainContainer.setAttribute("role", "application"), this.workbenchGrid = p, this.workbenchGrid.edgeSnapping = this.state.runtime.mainWindowFullscreen, this.updateUnifiedSidebarVisibleContextKey(), this.stateModel.getRuntimeValue(Sa.EDITOR_HIDDEN) && this.isUnifiedMode() ? (this.agentChatMaximizedContext?.set(!0), this.wasMaximized = !0, this.mainContainer.classList.add("agentmode"), this.editorPartView && (this.workbenchGrid.setViewVisible(this.editorPartView, !0), this.workbenchGrid.setViewVisible(this.editorPartView, !1))) : this.mainContainer.classList.remove("agentmode");
      for (const f of [t, i, r, s, c, l, o, n, a]) f && this._register(f.onDidVisibilityChange(v => {
        f === c ? this.setSideBarHidden(!v, !0) : f === s ? this.setPanelHidden(!v, !0) : f === o ? this.setAuxiliaryBarHidden(!v, !0) : f === a ? this.setUnifiedSidebarHidden(!v, !0) : f === i && this.setEditorHidden(!v, !0), this._onDidChangePartVisibility.fire(), this.handleContainerDidLayout(this.mainContainer, this._mainContainerDimension);
      }));
      this._register(this.storageService.onWillSaveState(f => {
        const v = this.workbenchGrid.getViewSize(this.sideBarPartView).width,
          b = this.workbenchGrid.getViewCachedVisibleSize(this.sideBarPartView),
          y = this.stateModel.getInitializationValue(Sa.SIDEBAR_SIZE),
          w = this.stateModel.getRuntimeValue(Sa.SIDEBAR_HIDDEN) ? b : v,
          E = this.stateModel.getRuntimeValue(Sa.SIDEBAR_HIDDEN),
          x = this.stateModel.getRuntimeValue(Sa.EDITOR_HIDDEN),
          A = this.stateModel.getRuntimeValue(Sa.PANEL_HIDDEN),
          M = this.stateModel.getRuntimeValue(Sa.AUXILIARYBAR_HIDDEN),
          D = this.isUnifiedMode();
        let L = w;
        const O = typeof v == "number" && v <= this.sideBarPartView.minimumWidth + 1;
        !E && D && x && A && !M && O && typeof y == "number" && y > v && (L = y), this.stateModel.setInitializationValue(Sa.SIDEBAR_SIZE, L);
        const F = this.stateModel.getRuntimeValue(Sa.PANEL_HIDDEN) ? this.workbenchGrid.getViewCachedVisibleSize(this.panelPartView) : U2(this.stateModel.getRuntimeValue(Sa.PANEL_POSITION)) ? this.workbenchGrid.getViewSize(this.panelPartView).height : this.workbenchGrid.getViewSize(this.panelPartView).width;
        this.stateModel.setInitializationValue(Sa.PANEL_SIZE, F);
        const H = this.isUnifiedMode(),
          B = this.stateModel.getRuntimeValue(Sa.AUXILIARYBAR_HIDDEN) ? this.workbenchGrid.getViewCachedVisibleSize(this.auxiliaryBarPartView) : this.workbenchGrid.getViewSize(this.auxiliaryBarPartView).width;
        if (this.stateModel.setInitializationValue(Sa.AUXILIARYBAR_SIZE, B), this.isUnifiedSidebarViewVisible() && H) {
          const j = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView).width;
          typeof j == "number" && Number.isFinite(j) && j > 0 && this.storageService.store("workbench.unifiedSidebar.size", String(j), 1, 1);
        }
        this.stateModel.save(!0, !0);
      }));
    }
    layout() {
      if (!this.disposed && this.workbenchGrid) {
        const t = wV(this.state.runtime.mainWindowFullscreen ? rn.document.body : this.parent, o$m),
          {
            top: n,
            right: i,
            bottom: r,
            left: s
          } = this.state.runtime.workbenchInsets,
          o = Math.max(0, t.width - s - i),
          a = Math.max(0, t.height - n - r),
          c = o,
          l = a;
        this._mainContainerDimension = new Pc(c, l), this.logService.trace(`Layout#layout, height: ${this._mainContainerDimension.height}, width: ${this._mainContainerDimension.width}`), J7c(this.mainContainer, n, i, r, s, "relative"), y3t(this.mainContainer, o, a), this.workbenchGrid.layout(c, l), this.initialized = !0, this.handleContainerDidLayout(this.mainContainer, this._mainContainerDimension);
      }
    }
    isMainEditorLayoutCentered() {
      return this.stateModel.getRuntimeValue(Sa.MAIN_EDITOR_CENTERED);
    }
    centerMainEditorLayout(t, n) {
      this.stateModel.setRuntimeValue(Sa.MAIN_EDITOR_CENTERED, t);
      const r = id(this.editorGroupService.mainPart.groups.map(c => c.activeEditor)).some(c => c instanceof rI ? this.configurationService.getValue("diffEditor.renderSideBySide") : !!c?.hasCapability(256)),
        s = this.editorGroupService.getLayout();
      let o = !1;
      s.orientation === 0 ? o = s.groups.length > 1 : o = s.groups.some(c => c.groups && c.groups.length > 1), this.configurationService.getValue("workbench.editor.centeredLayoutAutoResize") && (o && !this.editorGroupService.mainPart.hasMaximizedGroup() || r) && (t = !1), this.editorGroupService.mainPart.isLayoutCentered() !== t && (this.editorGroupService.mainPart.centerLayout(t), n || this.layout()), this._onDidChangeMainEditorCenteredLayout.fire(this.stateModel.getRuntimeValue(Sa.MAIN_EDITOR_CENTERED));
    }
    getSize(t) {
      return this.workbenchGrid ? this.workbenchGrid.getViewSize(this.getPart(t)) : {
        width: 0,
        height: 0
      };
    }
    getCachedVisibleSize(t) {
      if (!this.workbenchGrid) return;
      let n;
      switch (t) {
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
    setSize(t, n) {
      this.workbenchGrid.resizeView(this.getPart(t), n);
    }
    resizePart(t, n, i) {
      const r = Math.sign(n) * BSi(ua(), Math.abs(n)),
        s = Math.sign(i) * BSi(ua(), Math.abs(i));
      let o;
      switch (t) {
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
            width: o.width + (U2(this.getPanelPosition()) ? 0 : r),
            height: o.height + (U2(this.getPanelPosition()) ? s : 0)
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
                width: c,
                height: l
              } = this.editorGroupService.mainPart.getSize(a);
            this.editorGroupService.mainPart.setSize(a, {
              width: c + r,
              height: l + s
            });
            const {
              width: u,
              height: h
            } = this.editorGroupService.mainPart.getSize(a);
            (s && l === h || r && c === u) && this.workbenchGrid.resizeView(this.editorPartView, {
              width: o.width + (r && c === u ? r : 0),
              height: o.height + (s && l === h ? s : 0)
            });
          }
          break;
        default:
          return;
      }
    }
    setActivityBarHidden(t, n) {
      this.activityBarPartView && (this.stateModel.setRuntimeValue(Sa.ACTIVITYBAR_HIDDEN, t), this.workbenchGrid.setViewVisible(this.activityBarPartView, !t));
    }
    setBannerHidden(t) {
      !this.workbenchGrid || !this.bannerPartView || this.workbenchGrid.setViewVisible(this.bannerPartView, !t);
    }
    setEditorHidden(t, n) {
      this.stateModel.setRuntimeValue(Sa.EDITOR_HIDDEN, t), this.isUnifiedMode() && (this.agentChatMaximizedContext?.set(t), this.wasMaximized = t, t ? this.mainContainer.classList.add("agentmode") : this.mainContainer.classList.remove("agentmode")), t ? this.mainContainer.classList.add("nomaineditorarea") : this.mainContainer.classList.remove("nomaineditorarea"), this.workbenchGrid && this.editorPartView && this.workbenchGrid.setViewVisible(this.editorPartView, !t);
      const i = this.isUnifiedMode();
      if (t && !this.isVisible("workbench.parts.panel") && !i && this.setPanelHidden(!1, !0), t && i) {
        const r = this.stateModel.getRuntimeValue(Sa.EDITOR_HIDDEN),
          s = this.stateModel.getRuntimeValue(Sa.PANEL_HIDDEN);
        if (r && s) {
          this.isVisible("workbench.parts.auxiliarybar") || this.setAuxiliaryBarHidden(!1, !0);
          const o = this.isVisible("workbench.parts.sidebar") ? this.getSize("workbench.parts.sidebar").width : 0,
            a = this.isVisible("workbench.parts.unifiedsidebar") ? this.getSize("workbench.parts.unifiedsidebar").width : 0,
            c = this.isVisible("workbench.parts.activitybar") ? this.getSize("workbench.parts.activitybar").width : 0,
            l = Math.max(this.auxiliaryBarPartView.minimumWidth, this.mainContainerDimension.width - o - a - c);
          this.setSize("workbench.parts.auxiliarybar", {
            width: l,
            height: this.getSize("workbench.parts.auxiliarybar").height
          });
        }
      }
      this.updatePanelMaximizedClass();
    }
    getLayoutClasses() {
      return id([this.isVisible("workbench.parts.sidebar") ? void 0 : "nosidebar", this.isVisible("workbench.parts.sidebar") ? "sidebarvisible" : void 0, this.isVisible("workbench.parts.editor", rn) ? void 0 : "nomaineditorarea", this.isVisible("workbench.parts.panel") ? void 0 : "nopanel", this.isPanelMaximized() ? "panelmaximized" : void 0, this.isVisible("workbench.parts.auxiliarybar") ? void 0 : "noauxiliarybar", this.isVisible("workbench.parts.statusbar") ? void 0 : "nostatusbar", this.state.runtime.mainWindowFullscreen ? "fullscreen" : void 0, E8(this.configurationService) ? "native-titlebar" : void 0]);
    }
    setSideBarHidden(t, n) {
      const i = !this.isVisible("workbench.parts.sidebar");
      this.isUnifiedMode() && (this.agentChatMaximizedContext?.get() === !0 || this.wasMaximized === !0) && !this.isTogglingUnifiedMaximization && i !== t && (this.sidebarVisibleBeforeMaximize = !t), this.stateModel.setRuntimeValue(Sa.SIDEBAR_HIDDEN, t), this.stateModel.save(!0, !1);
      const s = this.isUnifiedMode();
      if (t ? (this.mainContainer.classList.add("nosidebar"), this.mainContainer.classList.remove("sidebarvisible")) : (this.mainContainer.classList.remove("nosidebar"), this.mainContainer.classList.add("sidebarvisible")), t && this.paneCompositeService.getActivePaneComposite(0)) this.paneCompositeService.hideActivePaneComposite(0), s || this.isVisible("workbench.parts.unifiedsidebar") || this.focusPanelOrEditor();else if (!t && !this.paneCompositeService.getActivePaneComposite(0)) {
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
        const c = this.workbenchGrid.isViewVisible(this.sideBarPartView);
        this.workbenchGrid.setViewVisible(this.sideBarPartView, !t);
        const l = this.workbenchGrid.isViewVisible(this.sideBarPartView);
        if (c !== l && this._onDidChangePartVisibility.fire(), a !== void 0 && this.isUnifiedSidebarViewVisible()) {
          const u = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView);
          Math.abs(u.width - a) > 1 && this.workbenchGrid.resizeView(this.unifiedSidebarPartView, {
            width: a,
            height: u.height
          });
        }
      }
    }
    hasViews(t) {
      const n = this.viewDescriptorService.getViewContainerById(t);
      if (!n) return !1;
      const i = this.viewDescriptorService.getViewContainerModel(n);
      return i ? i.activeViewDescriptors.length >= 1 : !1;
    }
    adjustPartPositions(t, n, i) {
      const s = t,
        o = !U2(i),
        a = o || !(n === "center" || s === 0 && n === "right" || s === 1 && n === "left"),
        c = o || !(n === "center" || s === 1 && n === "right" || s === 0 && n === "left"),
        l = this.isVisible("workbench.parts.panel") ? this.workbenchGrid.getViewSize(this.panelPartView).width : bSe.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.panelPartView) ?? this.panelPartView.minimumWidth),
        u = this.isVisible("workbench.parts.panel") ? this.workbenchGrid.getViewSize(this.panelPartView).height : bSe.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.panelPartView) ?? this.panelPartView.minimumHeight),
        h = this.isVisible("workbench.parts.sidebar") ? this.workbenchGrid.getViewSize(this.sideBarPartView).width : bSe.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.sideBarPartView) ?? this.sideBarPartView.minimumWidth),
        p = this.isVisible("workbench.parts.auxiliarybar") ? this.workbenchGrid.getViewSize(this.auxiliaryBarPartView).width : bSe.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.auxiliaryBarPartView) ?? this.auxiliaryBarPartView.minimumWidth),
        g = this.isVisible("workbench.parts.unifiedsidebar") ? this.workbenchGrid.getViewSize(this.unifiedSidebarPartView).width : bSe.Invisible(this.workbenchGrid.getViewCachedVisibleSize(this.unifiedSidebarPartView) ?? this.unifiedSidebarPartView.minimumWidth),
        f = this.isVisible("workbench.parts.sidebar"),
        v = this.isVisible("workbench.parts.auxiliarybar"),
        b = ["workbench.parts.panel", "workbench.parts.sidebar", "workbench.parts.auxiliarybar"].find(y => this.hasFocus(y));
      s === 0 ? (this.activityBarDirection === "vertical" && this.activityBarPartView ? (this.workbenchGrid.moveViewTo(this.activityBarPartView, [2, 0]), this.workbenchGrid.moveView(this.sideBarPartView, h, a ? this.editorPartView : this.activityBarPartView, a ? WA.Left : WA.Right)) : a ? this.workbenchGrid.moveView(this.sideBarPartView, h, this.editorPartView, WA.Left) : this.workbenchGrid.moveViewTo(this.sideBarPartView, [2, 0]), c ? this.workbenchGrid.moveView(this.auxiliaryBarPartView, p, this.editorPartView, WA.Right) : this.workbenchGrid.moveViewTo(this.auxiliaryBarPartView, [2, -1]), this.workbenchGrid.moveViewTo(this.unifiedSidebarPartView, [2, -1])) : (this.activityBarDirection === "vertical" && this.activityBarPartView ? (this.workbenchGrid.moveViewTo(this.activityBarPartView, [2, -1]), this.workbenchGrid.moveView(this.sideBarPartView, h, a ? this.editorPartView : this.activityBarPartView, a ? WA.Right : WA.Left)) : a ? this.workbenchGrid.moveView(this.sideBarPartView, h, this.editorPartView, WA.Right) : this.workbenchGrid.moveViewTo(this.sideBarPartView, [2, -1]), c ? this.workbenchGrid.moveView(this.auxiliaryBarPartView, p, this.editorPartView, WA.Left) : this.workbenchGrid.moveViewTo(this.auxiliaryBarPartView, [2, 0]), this.workbenchGrid.moveViewTo(this.unifiedSidebarPartView, [2, 0])), b && this.focusPart(b), o && (this.workbenchGrid.moveView(this.panelPartView, l, this.editorPartView, i === 0 ? WA.Left : WA.Right), this.workbenchGrid.resizeView(this.panelPartView, {
        height: u,
        width: l
      })), this.isVisible("workbench.parts.sidebar") && this.workbenchGrid.resizeView(this.sideBarPartView, {
        height: this.workbenchGrid.getViewSize(this.sideBarPartView).height,
        width: h
      }), this.isVisible("workbench.parts.auxiliarybar") && this.workbenchGrid.resizeView(this.auxiliaryBarPartView, {
        height: this.workbenchGrid.getViewSize(this.auxiliaryBarPartView).height,
        width: p
      }), this.isVisible("workbench.parts.unifiedsidebar") && this.workbenchGrid.resizeView(this.unifiedSidebarPartView, {
        height: this.workbenchGrid.getViewSize(this.unifiedSidebarPartView).height,
        width: g
      }), !f && this.workbenchGrid.isViewVisible(this.sideBarPartView) && this.workbenchGrid.setViewVisible(this.sideBarPartView, !1), !v && this.workbenchGrid.isViewVisible(this.auxiliaryBarPartView) && this.workbenchGrid.setViewVisible(this.auxiliaryBarPartView, !1);
    }
    setPanelAlignment(t, n) {
      U2(this.getPanelPosition()) || this.setPanelPosition(2), this.stateModel.setRuntimeValue(Sa.PANEL_ALIGNMENT, t), this.adjustPartPositions(this.getSideBarPosition(), t, this.getPanelPosition()), this._onDidChangePanelAlignment.fire(t), this.updatePanelMaximizedClass();
    }