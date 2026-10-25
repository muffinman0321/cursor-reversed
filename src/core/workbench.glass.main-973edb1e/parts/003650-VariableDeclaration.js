var oZi = class extends _fe {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re, se, oe, le, ce, ae, de) {
    super(Ut, void 0, se, p), this.editorService = t, this.editorGroupService = e, this.configurationService = n, this.titleService = i, this.themeService = r, this.notificationService = s, this.commandService = o, this.keybindingService = a, this.workspaceEditingService = l, this.fileService = c, this.menuService = u, this.lifecycleService = d, this.integrityService = h, this.nativeEnvironmentService = p, this.accessibilityService = f, this.contextService = g, this.openerService = _, this.nativeHostService = b, this.tunnelService = y, this.layoutService = S, this.workingCopyService = k, this.filesConfigurationService = w, this.productService = T, this.remoteAuthorityResolverService = I, this.dialogService = A, this.storageService = P, this.logService = M, this.instantiationService = N, this.sharedProcessService = O, this.mcpProcessService = U, this.progressService = j, this.labelService = $, this.bannerService = H, this.uriIdentityService = W, this.preferencesService = z, this.utilityProcessWorkerWorkbenchService = K, this.onFirstStartupService = G, this.composerDataService = Y, this.reactiveStorageService = Q, this.trayService = X, this.trayMenuContributionService = ee, this.analyticsService = te, this.prettyDialogService = ie, this.backgroundWorkService = re, this.agentRepositoryService = oe, this.cloudAgentRepositoryService = le, this.cursorAuthenticationService = ce, this.windowQuitConfirmationOverrideService = ae, this.structuredLogService = de, this.customTitleContextMenuDisposable = this._register(new Pt()), this.addRemoveFoldersScheduler = this._register(new Wu(() => this.doAddRemoveFolders(), 100)), this.pendingFoldersToAdd = [], this.pendingFoldersToRemove = [], this.isDocumentedEdited = !1, this.touchBarDisposables = this._register(new Pt()), this.mapWindowIdToZoomStatusEntry = this._register(new ua()), this.onFirstStartupService.activate(), this.configuredWindowZoomLevel = this.resolveConfiguredWindowZoomLevel(), this.registerListeners(), this.create();
  }
  registerListeners() {
    this._register(si(Ut, Mr.RESIZE, () => this.layoutService.layout())), this._register(this.editorService.onDidActiveEditorChange(() => this.updateTouchbarMenu()));
    for (const o of [Mr.DRAG_OVER, Mr.DROP]) this._register(si(Ut.document.body, o, a => {
      Md.stop(a);
    }));
    Cm.on("vscode:runAction", async (o, a) => {
      const l = a.args || [];
      if (a.from === "touchbar") {
        const c = this.editorService.activeEditor;
        if (c) {
          const u = $m.getOriginalUri(c, {
            supportSideBySide: Mm.PRIMARY
          });
          u && l.push(u);
        }
      } else l.push({
        from: a.from
      });
      try {
        const c = await this.commandService.executeCommand(a.id, ...l);
        if (a.replyChannel !== void 0) {
          const u = {
            ok: !0,
            value: c
          };
          Cm.send(a.replyChannel, u);
        }
      } catch (c) {
        if (this.notificationService.error(c), a.replyChannel !== void 0) {
          const d = {
            ok: !1,
            error: c instanceof Error ? c.message : String(c)
          };
          Cm.send(a.replyChannel, d);
        }
      }
    }), Cm.on("vscode:runKeybinding", (o, a) => {
      const l = Y0();
      l && this.keybindingService.dispatchByUserSettingsLabel(a.userSettingsLabel, l);
    }), Cm.on("vscode:reportSharedProcessCrash", (o, a) => {
      this.notificationService.prompt(ii.Error, D(12035, null), [{
        label: D(12036, null),
        run: () => this.nativeHostService.relaunch()
      }], {
        priority: $S.URGENT
      });
    }), Cm.on("vscode:openFiles", (o, a) => {
      this.onOpenFiles(a);
    }), Cm.on("vscode:addRemoveFolders", (o, a) => this.onAddRemoveFoldersRequest(a)), Cm.on("vscode:showInfoMessage", (o, a) => this.notificationService.info(a)), Cm.on("vscode:showResolveShellEnvError", (o, a) => {
      this.notificationService.prompt(ii.Error, a, [{
        label: D(12037, null),
        run: () => this.nativeHostService.relaunch()
      }, {
        label: D(12038, null),
        run: () => this.preferencesService.openUserSettings({
          query: "application.shellEnvironmentResolutionTimeout"
        })
      }, {
        label: D(12039, null),
        run: () => this.openerService.open("https://go.microsoft.com/fwlink/?linkid=2149667")
      }]);
    });
    const t = () => {
        this.trayMenuContributionService.pushContribution(Ut.vscodeWindowId);
      },
      e = this._register(new Wu(t, 150)),
      n = () => e.schedule();
    this._register(this.trayMenuContributionService.onDidChangeContribution(n));
    const i = async o => {
      if (await this.trayMenuContributionService.pushContribution(Ut.vscodeWindowId), o !== "engagement") {
        try {
          o === "power" ? await this.cloudAgentRepositoryService.refreshAndWait() : await this.cloudAgentRepositoryService.refreshIfDue();
        } catch (a) {
          this.logService.warn(`Tray refresh (${o}) failed to reload cloud agents`, a);
        }
        await this.trayMenuContributionService.pushContribution(Ut.vscodeWindowId);
      }
    };
    Cm.on("vscode:trayRequestRefresh", (o, a) => {
      this.logService.trace(`Tray contribution refresh requested (${a?.reason ?? "unknown"})`), a?.isCloudRefreshTarget === !0 ? i(a.reason) : this.trayMenuContributionService.pushContribution(Ut.vscodeWindowId);
    }), this._register(this.hostService.onDidChangeFocus(() => {
      n();
    })), t(), Cm.on("vscode:openComposer", async (o, a) => {
      a.composerId && (this.nativeEnvironmentService.isGlass ? await this.commandService.executeCommand("glass.openAgentById", a.composerId) : await this.commandService.executeCommand("composer.openComposer", a.composerId));
    }), Cm.on("vscode:createNewComposer", async (o, a) => {
      if (this.nativeEnvironmentService.isGlass) {
        if (a && typeof a.folderUri == "string" && a.folderUri.length > 0) {
          await this.commandService.executeCommand("glass.newAgent", {
            folderUri: a.folderUri,
            source: "cli"
          });
          return;
        }
        await this.commandService.executeCommand("glass.newAgent");
      } else await this.commandService.executeCommand("composer.createNew");
    }), Cm.on("vscode:clearAllNotifications", async o => {
      if (cw.clearAllBadges(), this.nativeEnvironmentService.isGlass) {
        const a = this.agentRepositoryService.agents.value.filter(c => c.hasUnreadMessages.value),
          l = await Promise.allSettled(a.map(c => this.agentRepositoryService.markAgentRead(c.id)));
        for (const [c, u] of l.entries()) u.status === "rejected" && this.logService.error(`Failed to clear tray notification for agent ${a[c]?.id}`, u.reason);
      } else {
        const a = (this.composerDataService.allComposersData.allComposers || []).filter(l => l.hasUnreadMessages === !0).map(l => l.composerId);
        if (a.length > 0) {
          this.composerDataService.setAllComposersData("allComposers", c => c.hasUnreadMessages === !0, {
            hasUnreadMessages: !1
          });
          const l = await Promise.allSettled(a.map(async c => {
            const u = this.composerDataService.getHandleIfLoaded(c);
            u && this.composerDataService.updateComposerData(u, {
              hasUnreadMessages: !1
            });
          }));
          for (const [c, u] of l.entries()) u.status === "rejected" && this.logService.error(`Failed to clear unread state for composer ${a[c]}`, u.reason);
        }
      }
      await this.trayMenuContributionService.pushContribution(Ut.vscodeWindowId);
    }), Cm.on("vscode:trayLogIn", async () => {
      try {
        await this.cursorAuthenticationService.login("login");
      } catch (o) {
        this.logService.error("Failed to start tray login flow", o);
      }
    }), Cm.on("vscode:traySignUp", async () => {
      try {
        await this.cursorAuthenticationService.signup();
      } catch (o) {
        this.logService.error("Failed to start tray signup flow", o);
      }
    }), Cm.on("vscode:openSettings", async o => {
      this.nativeEnvironmentService.isGlass ? await this.commandService.executeCommand("glass.settings") : await this.commandService.executeCommand("aiSettings.action.open");
    }), Cm.on("vscode:trayAnalytics", async (o, a) => {
      this.analyticsService.trackEvent(a.eventName, void 0);
    }), Cm.on("vscode:agentHostUpdaterFailure", (o, a) => {
      this.structuredLogService.warn("agent_host_updater", "agent_host.updater.failure", a, {
        disableConsoleFallback: !0
      });
    }), Cm.on("vscode:osFileAssociationOpen", (o, a) => {
      this.analyticsService.trackEvent("os_file_association_open", {
        source: a.source,
        file_count: a.fileCount
      });
    });
    const r = () => {
      const o = this.reactiveStorageService.applicationUserPersistentStorage.systemTrayEnabled ?? !0;
      this.trayService.setEnabled(o);
    };
    this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.systemTrayEnabled],
      onChange: () => {
        r();
      }
    })), r(), Cm.on("vscode:showCredentialsError", (o, a) => {
      this.notificationService.prompt(ii.Error, D(12040, null, a), [{
        label: D(12041, null),
        run: () => this.openerService.open("https://go.microsoft.com/fwlink/?linkid=2190713")
      }]);
    }), Cm.on("vscode:showTranslatedBuildWarning", () => {
      this.notificationService.prompt(ii.Warning, D(12042, null, this.productService.nameLong), [{
        label: D(12043, null),
        run: () => {
          this.openerService.open("https://cursor.com/downloads");
        }
      }], {
        priority: $S.URGENT
      });
    }), Cm.on("vscode:showArgvParseWarning", (o, a) => {
      this.nativeEnvironmentService.suppressPopupsOnStartup || this.notificationService.prompt(ii.Warning, D(12044, null), [{
        label: D(12045, null),
        run: () => this.editorService.openEditor({
          resource: this.nativeEnvironmentService.argvResource
        })
      }], {
        priority: $S.URGENT
      });
    }), Cm.on("vscode:enterFullScreen", () => Uoi(!0, Ut)), Cm.on("vscode:leaveFullScreen", () => Uoi(!1, Ut)), Cm.on("vscode:openProxyAuthenticationDialog", async (o, a) => {
      const l = "window.rememberProxyCredentials",
        c = this.storageService.getBoolean(l, -1),
        u = await this.dialogService.input({
          type: "warning",
          message: D(12046, null),
          primaryButton: D(12047, null),
          inputs: [{
            placeholder: D(12048, null),
            value: a.username
          }, {
            placeholder: D(12049, null),
            type: "password",
            value: a.password
          }],
          detail: D(12050, null, `${a.authInfo.host}:${a.authInfo.port}`),
          checkbox: {
            label: D(12051, null),
            checked: c
          }
        });
      if (!u.confirmed || !u.values) Cm.send(a.replyChannel);else {
        u.checkboxChecked ? this.storageService.store(l, !0, -1, 1) : this.storageService.remove(l, -1);
        const [d, h] = u.values;
        Cm.send(a.replyChannel, {
          username: d,
          password: h,
          remember: !!u.checkboxChecked
        });
      }
    }), Cm.on("vscode:accessibilitySupportChanged", (o, a) => {
      this.accessibilityService.setAccessibilitySupport(a ? 2 : 1);
    }), Cm.on("vscode:configureAllowedUNCHost", async (o, a) => {
      if (!La) return;
      const l = new Set(),
        c = this.configurationService.getValue("security.allowedUNCHosts") ?? [];
      if (Array.isArray(c)) for (const u of c) typeof u == "string" && l.add(u);
      l.has(a) || (l.add(a), await f9t(bKt.ID).ready, this.configurationService.updateValue("security.allowedUNCHosts", [...l.values()], 2));
    }), Cm.on("vscode:disablePromptForProtocolHandling", (o, a) => {
      const l = a === "local" ? "security.promptForLocalFileProtocolHandling" : "security.promptForRemoteFileProtocolHandling";
      this.configurationService.updateValue(l, !1);
    }), this._register(this.configurationService.onDidChangeConfiguration(o => {
      o.affectsConfiguration("window.zoomLevel") || o.affectsConfiguration("window.zoomPerWindow") && this.configurationService.getValue("window.zoomPerWindow") === !1 ? this.onDidChangeConfiguredWindowZoomLevel() : (o.affectsConfiguration("keyboard.touchbar.enabled") || o.affectsConfiguration("keyboard.touchbar.ignored")) && this.updateTouchbarMenu();
    })), this._register(GAe(o => this.handleOnDidChangeZoomLevel(o)));
    for (const o of this.editorGroupService.parts) this.createWindowZoomStatusEntry(o);
    this._register(this.editorGroupService.onDidCreateAuxiliaryEditorPart(o => this.createWindowZoomStatusEntry(o))), this._register(sn.debounce(this.editorService.onDidVisibleEditorsChange, () => {}, 0, void 0, void 0, void 0, this._store)(() => this.maybeCloseWindow()));
    const s = this.nativeEnvironmentService.filesToWait;
    if (s && this.trackClosedWaitFiles(s.waitMarkerFileUri, xm(s.paths.map(o => o.fileUri))), vr) {
      for (const o of this.editorGroupService.parts) this.handleRepresentedFilename(o);
      this._register(this.editorGroupService.onDidCreateAuxiliaryEditorPart(o => this.handleRepresentedFilename(o)));
    }
    this._register(this.workingCopyService.onDidChangeDirty(o => {
      const a = o.isDirty();
      a && !(o.capabilities & 2) && this.filesConfigurationService.hasShortAutoSaveDelay(o.resource) || this.updateDocumentEdited(a ? !0 : void 0);
    })), this.updateDocumentEdited(void 0), this._register(sn.any(sn.map(sn.filter(this.nativeHostService.onDidMaximizeWindow, o => !!v7t(o)), o => ({
      maximized: !0,
      windowId: o
    })), sn.map(sn.filter(this.nativeHostService.onDidUnmaximizeWindow, o => !!v7t(o)), o => ({
      maximized: !1,
      windowId: o
    })))(o => this.layoutService.updateWindowMaximizedState(the(o.windowId).window, o.maximized))), this.layoutService.updateWindowMaximizedState(Ut, this.nativeEnvironmentService.window.maximized ?? !1), this._register(this.layoutService.onDidChangePanelPosition(o => this.onDidChangePanelPosition(KEi(o)))), this.onDidChangePanelPosition(this.layoutService.getPanelPosition()), this._register(this.lifecycleService.onBeforeShutdown(o => this.onBeforeShutdown(o))), this._register(this.lifecycleService.onBeforeShutdownError(o => this.onBeforeShutdownError(o))), this._register(this.lifecycleService.onWillShutdown(o => this.onWillShutdown(o)));
  }
  handleRepresentedFilename(t) {
    const e = new Pt();
    sn.once(t.onWillDispose)(() => e.dispose());
    const n = this.editorGroupService.getScopedInstantiationService(t).invokeFunction(i => i.get(mr));
    e.add(n.onDidActiveEditorChange(() => this.updateRepresentedFilename(n, t.windowId)));
  }
  updateRepresentedFilename(t, e) {
    const n = $m.getOriginalUri(t.activeEditor, {
      supportSideBySide: Mm.PRIMARY,
      filterByScheme: Mt.file
    });
    this.nativeHostService.setRepresentedFilename(n?.fsPath ?? "", {
      targetWindowId: e
    }), e === Ut.vscodeWindowId && this.provideCustomTitleContextMenu(n?.fsPath);
  }
  registerDebugSlowUnloadVetoIfConfigured(t) {
    if (this.nativeEnvironmentService.isBuilt && !this.nativeEnvironmentService.isExtensionDevelopment) return;
    const e = this.nativeEnvironmentService.debugSlowWindowUnloadMs;
    e !== void 0 && t(pd(e).then(() => !1), "debug.slowWindowUnload");
  }
  onBeforeShutdown({
    veto: t,
    reason: e
  }) {
    this.registerDebugSlowUnloadVetoIfConfigured(t);
    const n = e === 2 || e === 1 || e === 3 || e === 4,
      i = e === 1 ? this.configurationService.getValue("window.confirmBeforeClose") : "never",
      r = i === "always" || i === "keyboardOnly" && Pve.getInstance().isModifierPressed;
    if (n || r) return t((async () => {
      const s = await this.resolveShutdownReason(e);
      if (n) {
        const o = Asc(this.composerDataService, this.backgroundWorkService, this.agentRepositoryService);
        if (o.length > 0) {
          const a = await this.nativeHostService.getActiveWindowId(),
            l = a !== void 0 && a !== this.nativeHostService.windowId;
          if (!(await this.confirmQuitWhileChatStreaming(s, o, l))) return !0;
        } else if (Rsc(this.backgroundWorkService).shellCount > 0) {
          const l = await this.nativeHostService.getActiveWindowId(),
            c = l !== void 0 && l !== this.nativeHostService.windowId;
          if (!(await this.confirmQuitWhileBackgroundTerminalsRunning(s, c))) return !0;
        }
      }
      return r && !(await this.instantiationService.invokeFunction(a => oZi.confirmOnShutdown(a, s))) ? !0 : (this.progressOnBeforeShutdown(e), !1);
    })(), "veto.confirmBeforeCloseOrStreamingChat");
    this.progressOnBeforeShutdown(e);
  }
  async resolveShutdownReason(t) {
    return t === 1 && !vr && (await this.nativeHostService.getWindowCount()) === 1 ? 2 : t;
  }
  async confirmQuitWhileChatStreaming(t, e, n) {
    n && (await this.nativeHostService.focusWindow({
      force: !0,
      webContents: !0
    }));
    const i = this.windowQuitConfirmationOverrideService.tryConfirm({
      kind: "streamingAgents",
      shutdownKind: this.toShutdownActionKind(t)
    });
    if (i !== void 0) return i;
    const {
        title: r,
        detail: s
      } = xsc(e.length),
      o = this.getShutdownProceedButtonId(t);
    return (await this.prettyDialogService.openDialog({
      title: r,
      message: this.toStreamingAgentDialogMessage(s, e),
      cancelButton: {
        id: "keep-streaming",
        label: D(12052, null)
      },
      primaryButton: {
        id: o,
        label: this.toForceShutdownLabel(t)
      }
    })) === o;
  }
  toStreamingAgentDialogMessage(t, e) {
    if (e.length === 0) return t;
    const n = [{
        message: t
      }],
      i = (r, s) => {
        for (const o of r) n.push({
          type: "callout",
          message: s > 0 ? `\u21B3 ${o.title}` : o.title,
          icon: yt.loading
        }), o.children.length > 0 && i(o.children, s + 1);
      };
    return i(Q6v(e), 0), n;
  }
  async confirmQuitWhileBackgroundTerminalsRunning(t, e) {
    e && (await this.nativeHostService.focusWindow({
      force: !0,
      webContents: !0
    }));
    const n = this.windowQuitConfirmationOverrideService.tryConfirm({
      kind: "backgroundTerminals",
      primaryLabel: this.toForceShutdownLabel(t)
    });
    if (n !== void 0) return n;
    const i = t5v(this.backgroundWorkService, this.composerDataService);
    if (i.length === 0) return !0;
    const {
        title: r,
        detail: s
      } = e5v(i.length),
      o = this.getShutdownProceedButtonId(t);
    return (await this.prettyDialogService.openDialog({
      title: r,
      message: s,
      cancelButton: {
        id: "keep-background-tasks-running",
        label: D(12053, null)
      },
      primaryButton: {
        id: o,
        label: this.toForceShutdownLabel(t)
      }
    })) === o;
  }
  getShutdownProceedButtonId(t) {
    switch (t) {
      case 1:
        return "force-close";
      case 2:
        return "force-quit";
      case 3:
        return "force-reload";
      case 4:
        return "force-load";
    }
  }
  progressOnBeforeShutdown(t) {
    this.progressService.withProgress({
      ...(this.nativeEnvironmentService.isGlass ? {
        location: 15,
        priority: $S.DEFAULT
      } : {
        location: 10
      }),
      delay: 800,
      title: this.toShutdownLabel(t, !1)
    }, () => sn.toPromise(sn.any(this.lifecycleService.onDidShutdown, this.lifecycleService.onShutdownVeto, this.dialogService.onWillShowDialog)));
  }
  onBeforeShutdownError({
    error: t,
    reason: e
  }) {
    this.dialogService.error(this.toShutdownLabel(e, !0), D(12054, null, Gg(t)));
  }
  onWillShutdown({
    reason: t,
    force: e,
    joiners: n
  }) {
    const i = new Wu(() => {
      const r = n();
      this.progressService.withProgress({
        location: 20,
        buttons: [this.toForceShutdownLabel(t)],
        cancellable: !1,
        sticky: !0,
        title: this.toShutdownLabel(t, !1),
        detail: r.length > 0 ? D(12055, null, r.map(s => `- ${s.label}`).join(`
`)) : void 0
      }, () => sn.toPromise(this.lifecycleService.onDidShutdown), () => {
        e();
      });
    }, 1200);
    i.schedule(), sn.once(this.lifecycleService.onDidShutdown)(() => i.dispose());
  }
  toShutdownLabel(t, e) {
    if (e) switch (t) {
      case 1:
        return D(12056, null);
      case 2:
        return D(12057, null);
      case 3:
        return D(12058, null);
      case 4:
        return D(12059, null);
    }
    switch (t) {
      case 1:
        return D(12060, null);
      case 2:
        return D(12061, null);
      case 3:
        return D(12062, null);
      case 4:
        return D(12063, null);
    }
  }
  toShutdownActionKind(t) {
    switch (t) {
      case 1:
        return "close";
      case 2:
        return "quit";
      case 3:
        return "reload";
      case 4:
        return "load";
    }
  }
  toForceShutdownLabel(t) {
    return Z6v(this.toShutdownActionKind(t), {
      autoContinueEnabled: !1
    }).label;
  }
  updateDocumentEdited(t) {
    let e;
    typeof t == "boolean" ? e = t : e = this.workingCopyService.hasDirty, (!this.isDocumentedEdited && e || this.isDocumentedEdited && !e) && (this.isDocumentedEdited = e, this.nativeHostService.setDocumentEdited(e));
  }
  getWindowMinimumWidth(t = this.layoutService.getPanelPosition()) {
    return this.nativeEnvironmentService.isGlass ? rAn.WIDTH_GLASS : t === 0 || t === 1 ? rAn.WIDTH_WITH_VERTICAL_PANEL : rAn.WIDTH;
  }
  onDidChangePanelPosition(t) {
    const e = this.getWindowMinimumWidth(t);
    this.nativeHostService.setMinimumSize(e, void 0);
  }
  maybeCloseWindow() {
    if (this.configurationService.getValue("window.closeWhenEmpty") || this.nativeEnvironmentService.args.wait) for (const e of this.editorGroupService.parts) e.groups.some(n => !n.isEmpty) || e === this.editorGroupService.mainPart && (this.contextService.getWorkbenchState() !== 1 || this.environmentService.isExtensionDevelopment || this.editorService.visibleEditors.length > 0) || (e === this.editorGroupService.mainPart ? this.nativeHostService.closeWindow() : e.removeGroup(e.activeGroup));
  }
  provideCustomTitleContextMenu(t) {
    if (this.customTitleContextMenuDisposable.clear(), !t || hG(this.configurationService)) return;
    const e = t.split(Cd.sep);
    for (let n = e.length; n > 0; n--) {
      const i = n === e.length;
      let r = n;
      i || r++;
      const s = st.file(e.slice(0, r).join(Cd.sep));
      let o;
      i ? o = this.labelService.getUriBasenameLabel(s) : o = this.labelService.getUriBasenameLabel(Dc(s));
      const a = `workbench.action.revealPathInFinder${n}`;
      this.customTitleContextMenuDisposable.add(us.registerCommand(a, () => this.nativeHostService.showItemInFolder(s.fsPath))), this.customTitleContextMenuDisposable.add(Gi.appendMenuItem(Nt.TitleBarTitleContext, {
        command: {
          id: a,
          title: o || Cd.sep
        },
        order: -n,
        group: "1_file"
      }));
    }
  }
  create() {
    this.setupOpenHandlers(), this.lifecycleService.when(2).then(() => this.nativeHostService.notifyReady()), this.lifecycleService.when(3).then(() => {
      this.sharedProcessService.notifyRestored(), this.utilityProcessWorkerWorkbenchService.notifyRestored(), this.mcpProcessService.notifyRestored();
    }), this.handleWarnings(), this.updateTouchbarMenu(), this.environmentService.enableSmokeTestDriver && this.setupDriver(), this.nativeHostService.onDidChangeCssModules(t => {
      for (const [e, n] of Object.entries(t)) {
        const i = Ut.document.querySelector(`link[rel="stylesheet"][id="${e.replace(".css", "")}"]`);
        if (i) {
          const r = i,
            s = new URL(r.href);
          s.searchParams.set("hash", n), r.href = s.toString();
        }
      }
    });
  }
  async handleWarnings() {
    if (await this.lifecycleService.when(3), (async () => {
      const e = await this.nativeHostService.isAdmin(),
        {
          isPure: n
        } = await this.integrityService.isPure();
      this.titleService.updateProperties({
        isPure: n,
        isAdmin: e
      }), e && !La && this.notificationService.warn(D(12064, null, this.productService.nameShort));
    })(), this.environmentService.isBuilt) {
      let e;
      vr ? e = Dc(Dc(Dc(st.file(this.nativeEnvironmentService.appRoot)))) : e = Dc(Dc(st.file(this.nativeEnvironmentService.appRoot)));
      for (const n of this.contextService.getWorkspace().folders) if (this.uriIdentityService.extUri.isEqualOrParent(n.uri, e)) {
        this.bannerService.show({
          id: "appRootWarning.banner",
          message: D(12065, null, this.labelService.getUriLabel(e)),
          icon: yt.warning
        });
        break;
      }
    }
    if (vr) {
      const e = this.nativeEnvironmentService.os.release.split(".")[0],
        n = new Map([["19", "macOS Catalina"]]);
      if (n.has(e)) {
        const i = D(12066, null, this.productService.nameLong, n.get(e));
        this.notificationService.prompt(ii.Warning, i, [{
          label: D(12067, null),
          run: () => this.openerService.open(st.parse("https://aka.ms/vscode-faq-old-macOS"))
        }], {
          neverShowAgain: {
            id: "macoseol",
            isSecondary: !0,
            scope: Vte.APPLICATION
          },
          priority: $S.URGENT,
          sticky: !0
        });
      }
    }
    const t = YF.shellEnv();
    this.progressService.withProgress({
      title: D(12068, null),
      location: 10,
      delay: 1600,
      buttons: [D(12069, null)]
    }, () => t, () => this.openerService.open("https://go.microsoft.com/fwlink/?linkid=2149667"));
  }
  setupDriver() {
    const t = this;
    let e = !1;
    YNI(this.instantiationService, {
      async exitApplication() {
        if (e) {
          t.logService.info("[driver] not handling exitApplication() due to pending quit() call");
          return;
        }
        return t.logService.info("[driver] handling exitApplication()"), e = !0, t.nativeHostService.quit();
      }
    });
  }
  async resolveExternalUri(t, e) {
    let n;
    if (e?.allowTunneling) {
      const i = Vrs(t),
        r = ENk(t);
      if (r && (n = await this.openTunnel(r.address, r.port), n && typeof n != "string")) {
        if (n.tunnelRemotePort !== r.port) n.dispose(), n = void 0;else if (!i) {
          const s = n;
          return {
            resolved: t,
            dispose: () => s.dispose()
          };
        }
      }
      if (i) {
        const s = await this.openTunnel(i.address, i.port);
        if (s && typeof s != "string") {
          const o = st.parse(s.localAddress).with({
            path: t.path
          });
          return {
            resolved: o.scheme.startsWith(t.scheme) ? o : t.with({
              authority: s.localAddress
            }),
            dispose() {
              s.dispose(), n && typeof n != "string" && n.dispose();
            }
          };
        }
      }
    }
    if (!e?.openExternal && (await this.fileService.canHandleResource(t))) return {
      resolved: st.from({
        scheme: this.productService.urlProtocol,
        path: "workspace",
        query: t.toString()
      }),
      dispose() {}
    };
  }
  async openTunnel(t, e) {
    const n = this.environmentService.remoteAuthority,
      i = n ? {
        getAddress: async () => (await this.remoteAuthorityResolverService.resolveAuthority(n)).authority
      } : void 0,
      r = await this.tunnelService.getExistingTunnel(t, e);
    return !r || typeof r == "string" ? this.tunnelService.openTunnel(i, t, e) : r;
  }
  setupOpenHandlers() {
    this.openerService.setDefaultExternalOpener({
      openExternal: async t => {
        if (!(await this.nativeHostService.openExternal(t, this.configurationService.getValue("workbench.externalBrowser")))) {
          const n = st.parse(t);
          n.scheme === Mt.file && (await this.nativeHostService.showItemInFolder(n.fsPath));
        }
        return !0;
      }
    }), this.openerService.registerExternalUriResolver({
      resolveExternalUri: async (t, e) => this.resolveExternalUri(t, e)
    });
  }
  updateTouchbarMenu() {
    if (!vr) return;
    this.touchBarDisposables.clear(), this.touchBarMenu = void 0;
    const t = this.touchBarDisposables.add(new Wu(() => this.doUpdateTouchbarMenu(t), 300));
    t.schedule();
  }
  doUpdateTouchbarMenu(t) {
    if (!this.touchBarMenu) {
      const a = this.editorService.activeEditorPane?.scopedContextKeyService || this.editorGroupService.activeGroup?.scopedContextKeyService;
      if (!a) return;
      this.touchBarMenu = this.menuService.createMenu(Nt.TouchBarContext, a), this.touchBarDisposables.add(this.touchBarMenu), this.touchBarDisposables.add(this.touchBarMenu.onDidChange(() => t.schedule()));
    }
    const e = this.configurationService.getValue("keyboard.touchbar.enabled") === !1,
      n = this.configurationService.getValue("keyboard.touchbar.ignored"),
      i = Array.isArray(n) ? n : [],
      r = Vnt(this.touchBarMenu.getActions()),
      s = [];
    let o = [];
    if (!e) {
      for (const a of r) if (a instanceof cF) {
        if (i.indexOf(a.item.id) >= 0) continue;
        o.push(a.item);
      } else a instanceof Qh && (o.length && s.push(o), o = []);
      o.length && s.push(o);
    }
    Jh(this.lastInstalledTouchedBar, s) || (this.lastInstalledTouchedBar = s, this.nativeHostService.updateTouchBar(s));
  }
  onAddRemoveFoldersRequest(t) {
    this.pendingFoldersToAdd.push(...t.foldersToAdd.map(e => st.revive(e))), this.pendingFoldersToRemove.push(...t.foldersToRemove.map(e => st.revive(e))), this.addRemoveFoldersScheduler.isScheduled() || this.addRemoveFoldersScheduler.schedule();
  }
  async doAddRemoveFolders() {
    const t = this.pendingFoldersToAdd.map(n => ({
        uri: n
      })),
      e = this.pendingFoldersToRemove.slice(0);
    this.pendingFoldersToAdd = [], this.pendingFoldersToRemove = [], t.length && (await this.workspaceEditingService.addFolders(t)), e.length && (await this.workspaceEditingService.removeFolders(e));
  }
  async onOpenFiles(t) {
    const e = !!(t.filesToDiff && t.filesToDiff.length === 2),
      n = !!(t.filesToMerge && t.filesToMerge.length === 4);
    if (Y9b(this.nativeEnvironmentService.isGlass, t)) {
      const r = X9b(t);
      if (r.length) {
        for (const s of r) await this.commandService.executeCommand("glass.openFileInStableTab", {
          uri: s.fileUri,
          selection: s.selection,
          missingFile: s.missingFile
        });
        return;
      }
    }
    const i = xm(await mMr(n ? t.filesToMerge : e ? t.filesToDiff : t.filesToOpenOrCreate, this.fileService, this.logService));
    if (i.length) {
      const r = await this.openResources(i, e, n);
      if (t.filesToWait) return r.length ? this.trackClosedWaitFiles(st.revive(t.filesToWait.waitMarkerFileUri), xm(t.filesToWait.paths.map(s => st.revive(s.fileUri)))) : this.fileService.del(st.revive(t.filesToWait.waitMarkerFileUri));
    }
  }
  async trackClosedWaitFiles(t, e) {
    await this.instantiationService.invokeFunction(n => Ay0(n, e)), await this.fileService.del(t);
  }
  async openResources(t, e, n) {
    const i = [];
    if (n && jY(t[0]) && jY(t[1]) && jY(t[2]) && jY(t[3])) {
      const r = {
        input1: {
          resource: t[0].resource
        },
        input2: {
          resource: t[1].resource
        },
        base: {
          resource: t[2].resource
        },
        result: {
          resource: t[3].resource
        },
        options: {
          pinned: !0
        }
      };
      i.push(r);
    } else if (e && jY(t[0]) && jY(t[1])) {
      const r = {
        original: {
          resource: t[0].resource
        },
        modified: {
          resource: t[1].resource
        },
        options: {
          pinned: !0
        }
      };
      i.push(r);
    } else i.push(...t);
    return this.editorService.openEditors(i, void 0, {
      validateTrust: !0
    });
  }
  resolveConfiguredWindowZoomLevel() {
    const t = this.configurationService.getValue("window.zoomLevel");
    return typeof t == "number" ? t : 0;
  }
  handleOnDidChangeZoomLevel(t) {
    if (this.updateWindowZoomStatusEntry(t), t === Ut.vscodeWindowId) {
      const e = Ave(Ut);
      let n;
      this.configuredWindowZoomLevel !== e && (n = e), Cm.invoke("vscode:notifyZoomLevel", n);
    }
  }
  createWindowZoomStatusEntry(t) {
    const e = new Pt();
    e.add(sn.once(t.onWillDispose)(() => this.mapWindowIdToZoomStatusEntry.deleteAndDispose(t.windowId)));
    const n = this.editorGroupService.getScopedInstantiationService(t),
      i = e.add(n.createInstance(Nnu));
    this.mapWindowIdToZoomStatusEntry.set(t.windowId, {
      entry: i,
      dispose: () => e.dispose()
    }), this.updateWindowZoomStatusEntry(t.windowId);
  }
  updateWindowZoomStatusEntry(t) {
    const e = the(t),
      n = this.mapWindowIdToZoomStatusEntry.get(t)?.entry;
    if (n && e) {
      const i = Ave(e.window);
      let r;
      i < this.configuredWindowZoomLevel ? r = "$(zoom-out)" : i > this.configuredWindowZoomLevel && (r = "$(zoom-in)"), n.updateZoomEntry(r ?? !1, t);
    }
  }
  onDidChangeConfiguredWindowZoomLevel() {
    this.configuredWindowZoomLevel = this.resolveConfiguredWindowZoomLevel();
    let t = !1;
    for (const {
      window: e
    } of qte()) if (Ave(e) !== this.configuredWindowZoomLevel) {
      t = !0;
      break;
    }
    t && Eon(this.configuredWindowZoomLevel, wNt.ALL_WINDOWS);
    for (const [e] of this.mapWindowIdToZoomStatusEntry) this.updateWindowZoomStatusEntry(e);
  }
};
oZi = Ae([F(0, mr), F(1, wa), F(2, fi), F(3, BUn), F(4, M$), F(5, $r), F(6, sr), F(7, Nl), F(8, pTe), F(9, Vr), F(10, Db), F(11, Cp), F(12, G9b), F(13, wb), F(14, Q1), F(15, kr), F(16, oc), F(17, Ah), F(18, e5), F(19, Td), F(20, i5), F(21, gT), F(22, _c), F(23, EF), F(24, ud), F(25, yi), F(26, Ni), F(27, _n), F(28, GQe), F(29, kNt), F(30, HS), F(31, Kp), F(32, mzs), F(33, rh), F(34, xy), F(35, Enu), F(36, q9b), F(37, no), F(38, ia), F(39, E9i), F(40, K9b), F(41, Zr), F(42, r0), F(43, WD), F(44, Ec), F(45, oa), F(46, BC), F(47, ts), F(48, t3s), F(49, qh)], oZi);