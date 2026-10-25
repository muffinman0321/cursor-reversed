var Gei = class extends $ne {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le, ue, de, pe, fe, me, Ce) {
    super(rn, void 0, ue, g), this.editorService = e, this.editorGroupService = t, this.configurationService = n, this.titleService = i, this.themeService = r, this.notificationService = s, this.commandService = o, this.keybindingService = a, this.workspaceEditingService = c, this.fileService = l, this.menuService = u, this.lifecycleService = h, this.integrityService = p, this.nativeEnvironmentService = g, this.accessibilityService = f, this.contextService = v, this.openerService = b, this.nativeHostService = y, this.tunnelService = w, this.layoutService = E, this.workingCopyService = x, this.filesConfigurationService = A, this.productService = M, this.remoteAuthorityResolverService = D, this.dialogService = L, this.storageService = O, this.logService = F, this.instantiationService = H, this.sharedProcessService = B, this.mcpProcessService = G, this.progressService = j, this.labelService = q, this.bannerService = z, this.uriIdentityService = Y, this.preferencesService = Z, this.utilityProcessWorkerWorkbenchService = X, this.onFirstStartupService = K, this.composerDataService = Q, this.reactiveStorageService = te, this.trayService = ee, this.trayMenuContributionService = ne, this.analyticsService = oe, this.prettyDialogService = ce, this.backgroundWorkService = le, this.agentRepositoryService = de, this.cloudAgentRepositoryService = pe, this.cursorAuthenticationService = fe, this.windowQuitConfirmationOverrideService = me, this.structuredLogService = Ce, this.customTitleContextMenuDisposable = this._register(new We()), this.addRemoveFoldersScheduler = this._register(new sc(() => this.doAddRemoveFolders(), 100)), this.pendingFoldersToAdd = [], this.pendingFoldersToRemove = [], this.isDocumentedEdited = !1, this.touchBarDisposables = this._register(new We()), this.mapWindowIdToZoomStatusEntry = this._register(new fo()), this.onFirstStartupService.activate(), this.configuredWindowZoomLevel = this.resolveConfiguredWindowZoomLevel(), this.registerListeners(), this.create();
  }
  registerListeners() {
    this._register(Yt(rn, On.RESIZE, () => this.layoutService.layout())), this._register(this.editorService.onDidActiveEditorChange(() => this.updateTouchbarMenu()));
    for (const o of [On.DRAG_OVER, On.DROP]) this._register(Yt(rn.document.body, o, a => {
      Xc.stop(a);
    }));
    $h.on("vscode:runAction", async (o, a) => {
      const c = a.args || [];
      if (a.from === "touchbar") {
        const l = this.editorService.activeEditor;
        if (l) {
          const u = Cd.getOriginalUri(l, {
            supportSideBySide: Qd.PRIMARY
          });
          u && c.push(u);
        }
      } else c.push({
        from: a.from
      });
      try {
        const l = await this.commandService.executeCommand(a.id, ...c);
        if (a.replyChannel !== void 0) {
          const u = {
            ok: !0,
            value: l
          };
          $h.send(a.replyChannel, u);
        }
      } catch (l) {
        if (this.notificationService.error(l), a.replyChannel !== void 0) {
          const h = {
            ok: !1,
            error: l instanceof Error ? l.message : String(l)
          };
          $h.send(a.replyChannel, h);
        }
      }
    }), $h.on("vscode:runKeybinding", (o, a) => {
      const c = mS();
      c && this.keybindingService.dispatchByUserSettingsLabel(a.userSettingsLabel, c);
    }), $h.on("vscode:reportSharedProcessCrash", (o, a) => {
      this.notificationService.prompt(_i.Error, k(12035, null), [{
        label: k(12036, null),
        run: () => this.nativeHostService.relaunch()
      }], {
        priority: Cy.URGENT
      });
    }), $h.on("vscode:openFiles", (o, a) => {
      this.onOpenFiles(a);
    }), $h.on("vscode:addRemoveFolders", (o, a) => this.onAddRemoveFoldersRequest(a)), $h.on("vscode:showInfoMessage", (o, a) => this.notificationService.info(a)), $h.on("vscode:showResolveShellEnvError", (o, a) => {
      this.notificationService.prompt(_i.Error, a, [{
        label: k(12037, null),
        run: () => this.nativeHostService.relaunch()
      }, {
        label: k(12038, null),
        run: () => this.preferencesService.openUserSettings({
          query: "application.shellEnvironmentResolutionTimeout"
        })
      }, {
        label: k(12039, null),
        run: () => this.openerService.open("https://go.microsoft.com/fwlink/?linkid=2149667")
      }]);
    });
    const e = () => {
        this.trayMenuContributionService.pushContribution(rn.vscodeWindowId);
      },
      t = this._register(new sc(e, 150)),
      n = () => t.schedule();
    this._register(this.trayMenuContributionService.onDidChangeContribution(n));
    const i = async o => {
      if (await this.trayMenuContributionService.pushContribution(rn.vscodeWindowId), o !== "engagement") {
        try {
          o === "power" ? await this.cloudAgentRepositoryService.refreshAndWait() : await this.cloudAgentRepositoryService.refreshIfDue();
        } catch (a) {
          this.logService.warn(`Tray refresh (${o}) failed to reload cloud agents`, a);
        }
        await this.trayMenuContributionService.pushContribution(rn.vscodeWindowId);
      }
    };
    $h.on("vscode:trayRequestRefresh", (o, a) => {
      this.logService.trace(`Tray contribution refresh requested (${a?.reason ?? "unknown"})`), a?.isCloudRefreshTarget === !0 ? i(a.reason) : this.trayMenuContributionService.pushContribution(rn.vscodeWindowId);
    }), this._register(this.hostService.onDidChangeFocus(() => {
      n();
    })), e(), $h.on("vscode:openComposer", async (o, a) => {
      a.composerId && (this.nativeEnvironmentService.isGlass ? await this.commandService.executeCommand("glass.openAgentById", a.composerId) : await this.commandService.executeCommand("composer.openComposer", a.composerId));
    }), $h.on("vscode:createNewComposer", async (o, a) => {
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
    }), $h.on("vscode:clearAllNotifications", async o => {
      if (ik.clearAllBadges(), this.nativeEnvironmentService.isGlass) {
        const a = this.agentRepositoryService.agents.value.filter(l => l.hasUnreadMessages.value),
          c = await Promise.allSettled(a.map(l => this.agentRepositoryService.markAgentRead(l.id)));
        for (const [l, u] of c.entries()) u.status === "rejected" && this.logService.error(`Failed to clear tray notification for agent ${a[l]?.id}`, u.reason);
      } else {
        const a = (this.composerDataService.allComposersData.allComposers || []).filter(c => c.hasUnreadMessages === !0).map(c => c.composerId);
        if (a.length > 0) {
          this.composerDataService.setAllComposersData("allComposers", l => l.hasUnreadMessages === !0, {
            hasUnreadMessages: !1
          });
          const c = await Promise.allSettled(a.map(async l => {
            const u = this.composerDataService.getHandleIfLoaded(l);
            u && this.composerDataService.updateComposerData(u, {
              hasUnreadMessages: !1
            });
          }));
          for (const [l, u] of c.entries()) u.status === "rejected" && this.logService.error(`Failed to clear unread state for composer ${a[l]}`, u.reason);
        }
      }
      await this.trayMenuContributionService.pushContribution(rn.vscodeWindowId);
    }), $h.on("vscode:trayLogIn", async () => {
      try {
        await this.cursorAuthenticationService.login("login");
      } catch (o) {
        this.logService.error("Failed to start tray login flow", o);
      }
    }), $h.on("vscode:traySignUp", async () => {
      try {
        await this.cursorAuthenticationService.signup();
      } catch (o) {
        this.logService.error("Failed to start tray signup flow", o);
      }
    }), $h.on("vscode:openSettings", async o => {
      this.nativeEnvironmentService.isGlass ? await this.commandService.executeCommand("glass.settings") : await this.commandService.executeCommand("aiSettings.action.open");
    }), $h.on("vscode:trayAnalytics", async (o, a) => {
      this.analyticsService.trackEvent(a.eventName, void 0);
    }), $h.on("vscode:agentHostUpdaterFailure", (o, a) => {
      this.structuredLogService.warn("agent_host_updater", "agent_host.updater.failure", a, {
        disableConsoleFallback: !0
      });
    }), $h.on("vscode:osFileAssociationOpen", (o, a) => {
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
    })), r(), $h.on("vscode:showCredentialsError", (o, a) => {
      this.notificationService.prompt(_i.Error, k(12040, null, a), [{
        label: k(12041, null),
        run: () => this.openerService.open("https://go.microsoft.com/fwlink/?linkid=2190713")
      }]);
    }), $h.on("vscode:showTranslatedBuildWarning", () => {
      this.notificationService.prompt(_i.Warning, k(12042, null, this.productService.nameLong), [{
        label: k(12043, null),
        run: () => {
          this.openerService.open("https://cursor.com/downloads");
        }
      }], {
        priority: Cy.URGENT
      });
    }), $h.on("vscode:showArgvParseWarning", (o, a) => {
      this.nativeEnvironmentService.suppressPopupsOnStartup || this.notificationService.prompt(_i.Warning, k(12044, null), [{
        label: k(12045, null),
        run: () => this.editorService.openEditor({
          resource: this.nativeEnvironmentService.argvResource
        })
      }], {
        priority: Cy.URGENT
      });
    }), $h.on("vscode:enterFullScreen", () => l_n(!0, rn)), $h.on("vscode:leaveFullScreen", () => l_n(!1, rn)), $h.on("vscode:openProxyAuthenticationDialog", async (o, a) => {
      const c = "window.rememberProxyCredentials",
        l = this.storageService.getBoolean(c, -1),
        u = await this.dialogService.input({
          type: "warning",
          message: k(12046, null),
          primaryButton: k(12047, null),
          inputs: [{
            placeholder: k(12048, null),
            value: a.username
          }, {
            placeholder: k(12049, null),
            type: "password",
            value: a.password
          }],
          detail: k(12050, null, `${a.authInfo.host}:${a.authInfo.port}`),
          checkbox: {
            label: k(12051, null),
            checked: l
          }
        });
      if (!u.confirmed || !u.values) $h.send(a.replyChannel);else {
        u.checkboxChecked ? this.storageService.store(c, !0, -1, 1) : this.storageService.remove(c, -1);
        const [h, p] = u.values;
        $h.send(a.replyChannel, {
          username: h,
          password: p,
          remember: !!u.checkboxChecked
        });
      }
    }), $h.on("vscode:accessibilitySupportChanged", (o, a) => {
      this.accessibilityService.setAccessibilitySupport(a ? 2 : 1);
    }), $h.on("vscode:configureAllowedUNCHost", async (o, a) => {
      if (!Ho) return;
      const c = new Set(),
        l = this.configurationService.getValue("security.allowedUNCHosts") ?? [];
      if (Array.isArray(l)) for (const u of l) typeof u == "string" && c.add(u);
      c.has(a) || (c.add(a), await dEt(M1t.ID).ready, this.configurationService.updateValue("security.allowedUNCHosts", [...c.values()], 2));
    }), $h.on("vscode:disablePromptForProtocolHandling", (o, a) => {
      const c = a === "local" ? "security.promptForLocalFileProtocolHandling" : "security.promptForRemoteFileProtocolHandling";
      this.configurationService.updateValue(c, !1);
    }), this._register(this.configurationService.onDidChangeConfiguration(o => {
      o.affectsConfiguration("window.zoomLevel") || o.affectsConfiguration("window.zoomPerWindow") && this.configurationService.getValue("window.zoomPerWindow") === !1 ? this.onDidChangeConfiguredWindowZoomLevel() : (o.affectsConfiguration("keyboard.touchbar.enabled") || o.affectsConfiguration("keyboard.touchbar.ignored")) && this.updateTouchbarMenu();
    })), this._register(tYe(o => this.handleOnDidChangeZoomLevel(o)));
    for (const o of this.editorGroupService.parts) this.createWindowZoomStatusEntry(o);
    this._register(this.editorGroupService.onDidCreateAuxiliaryEditorPart(o => this.createWindowZoomStatusEntry(o))), this._register(It.debounce(this.editorService.onDidVisibleEditorsChange, () => {}, 0, void 0, void 0, void 0, this._store)(() => this.maybeCloseWindow()));
    const s = this.nativeEnvironmentService.filesToWait;
    if (s && this.trackClosedWaitFiles(s.waitMarkerFileUri, id(s.paths.map(o => o.fileUri))), Di) {
      for (const o of this.editorGroupService.parts) this.handleRepresentedFilename(o);
      this._register(this.editorGroupService.onDidCreateAuxiliaryEditorPart(o => this.handleRepresentedFilename(o)));
    }
    this._register(this.workingCopyService.onDidChangeDirty(o => {
      const a = o.isDirty();
      a && !(o.capabilities & 2) && this.filesConfigurationService.hasShortAutoSaveDelay(o.resource) || this.updateDocumentEdited(a ? !0 : void 0);
    })), this.updateDocumentEdited(void 0), this._register(It.any(It.map(It.filter(this.nativeHostService.onDidMaximizeWindow, o => !!Ngt(o)), o => ({
      maximized: !0,
      windowId: o
    })), It.map(It.filter(this.nativeHostService.onDidUnmaximizeWindow, o => !!Ngt(o)), o => ({
      maximized: !1,
      windowId: o
    })))(o => this.layoutService.updateWindowMaximizedState(dee(o.windowId).window, o.maximized))), this.layoutService.updateWindowMaximizedState(rn, this.nativeEnvironmentService.window.maximized ?? !1), this._register(this.layoutService.onDidChangePanelPosition(o => this.onDidChangePanelPosition(EBn(o)))), this.onDidChangePanelPosition(this.layoutService.getPanelPosition()), this._register(this.lifecycleService.onBeforeShutdown(o => this.onBeforeShutdown(o))), this._register(this.lifecycleService.onBeforeShutdownError(o => this.onBeforeShutdownError(o))), this._register(this.lifecycleService.onWillShutdown(o => this.onWillShutdown(o)));
  }
  handleRepresentedFilename(e) {
    const t = new We();
    It.once(e.onWillDispose)(() => t.dispose());
    const n = this.editorGroupService.getScopedInstantiationService(e).invokeFunction(i => i.get(hn));
    t.add(n.onDidActiveEditorChange(() => this.updateRepresentedFilename(n, e.windowId)));
  }
  updateRepresentedFilename(e, t) {
    const n = Cd.getOriginalUri(e.activeEditor, {
      supportSideBySide: Qd.PRIMARY,
      filterByScheme: ft.file
    });
    this.nativeHostService.setRepresentedFilename(n?.fsPath ?? "", {
      targetWindowId: t
    }), t === rn.vscodeWindowId && this.provideCustomTitleContextMenu(n?.fsPath);
  }
  registerDebugSlowUnloadVetoIfConfigured(e) {
    if (this.nativeEnvironmentService.isBuilt && !this.nativeEnvironmentService.isExtensionDevelopment) return;
    const t = this.nativeEnvironmentService.debugSlowWindowUnloadMs;
    t !== void 0 && e($l(t).then(() => !1), "debug.slowWindowUnload");
  }
  onBeforeShutdown({
    veto: e,
    reason: t
  }) {
    this.registerDebugSlowUnloadVetoIfConfigured(e);
    const n = t === 2 || t === 1 || t === 3 || t === 4,
      i = t === 1 ? this.configurationService.getValue("window.confirmBeforeClose") : "never",
      r = i === "always" || i === "keyboardOnly" && UCe.getInstance().isModifierPressed;
    if (n || r) return e((async () => {
      const s = await this.resolveShutdownReason(t);
      if (n) {
        const o = B7m(this.composerDataService, this.backgroundWorkService, this.agentRepositoryService);
        if (o.length > 0) {
          const a = await this.nativeHostService.getActiveWindowId(),
            c = a !== void 0 && a !== this.nativeHostService.windowId;
          if (!(await this.confirmQuitWhileChatStreaming(s, o, c))) return !0;
        } else if (eFa(this.backgroundWorkService).shellCount > 0) {
          const c = await this.nativeHostService.getActiveWindowId(),
            l = c !== void 0 && c !== this.nativeHostService.windowId;
          if (!(await this.confirmQuitWhileBackgroundTerminalsRunning(s, l))) return !0;
        }
      }
      return r && !(await this.instantiationService.invokeFunction(a => Gei.confirmOnShutdown(a, s))) ? !0 : (this.progressOnBeforeShutdown(t), !1);
    })(), "veto.confirmBeforeCloseOrStreamingChat");
    this.progressOnBeforeShutdown(t);
  }
  async resolveShutdownReason(e) {
    return e === 1 && !Di && (await this.nativeHostService.getWindowCount()) === 1 ? 2 : e;
  }
  async confirmQuitWhileChatStreaming(e, t, n) {
    n && (await this.nativeHostService.focusWindow({
      force: !0,
      webContents: !0
    }));
    const i = this.windowQuitConfirmationOverrideService.tryConfirm({
      kind: "streamingAgents",
      shutdownKind: this.toShutdownActionKind(e)
    });
    if (i !== void 0) return i;
    const {
        title: r,
        detail: s
      } = jqk(t.length),
      o = this.getShutdownProceedButtonId(e);
    return (await this.prettyDialogService.openDialog({
      title: r,
      message: this.toStreamingAgentDialogMessage(s, t),
      cancelButton: {
        id: "keep-streaming",
        label: k(12052, null)
      },
      primaryButton: {
        id: o,
        label: this.toForceShutdownLabel(e)
      }
    })) === o;
  }
  toStreamingAgentDialogMessage(e, t) {
    if (t.length === 0) return e;
    const n = [{
        message: e
      }],
      i = (r, s) => {
        for (const o of r) n.push({
          type: "callout",
          message: s > 0 ? `\u21B3 ${o.title}` : o.title,
          icon: Oe.loading
        }), o.children.length > 0 && i(o.children, s + 1);
      };
    return i(Gqk(t), 0), n;
  }
  async confirmQuitWhileBackgroundTerminalsRunning(e, t) {
    t && (await this.nativeHostService.focusWindow({
      force: !0,
      webContents: !0
    }));
    const n = this.windowQuitConfirmationOverrideService.tryConfirm({
      kind: "backgroundTerminals",
      primaryLabel: this.toForceShutdownLabel(e)
    });
    if (n !== void 0) return n;
    const i = Jqk(this.backgroundWorkService, this.composerDataService);
    if (i.length === 0) return !0;
    const {
        title: r,
        detail: s
      } = Qqk(i.length),
      o = this.getShutdownProceedButtonId(e);
    return (await this.prettyDialogService.openDialog({
      title: r,
      message: s,
      cancelButton: {
        id: "keep-background-tasks-running",
        label: k(12053, null)
      },
      primaryButton: {
        id: o,
        label: this.toForceShutdownLabel(e)
      }
    })) === o;
  }
  getShutdownProceedButtonId(e) {
    switch (e) {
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
  progressOnBeforeShutdown(e) {
    this.progressService.withProgress({
      ...(this.nativeEnvironmentService.isGlass ? {
        location: 15,
        priority: Cy.DEFAULT
      } : {
        location: 10
      }),
      delay: 800,
      title: this.toShutdownLabel(e, !1)
    }, () => It.toPromise(It.any(this.lifecycleService.onDidShutdown, this.lifecycleService.onShutdownVeto, this.dialogService.onWillShowDialog)));
  }
  onBeforeShutdownError({
    error: e,
    reason: t
  }) {
    this.dialogService.error(this.toShutdownLabel(t, !0), k(12054, null, Rg(e)));
  }
  onWillShutdown({
    reason: e,
    force: t,
    joiners: n
  }) {
    const i = new sc(() => {
      const r = n();
      this.progressService.withProgress({
        location: 20,
        buttons: [this.toForceShutdownLabel(e)],
        cancellable: !1,
        sticky: !0,
        title: this.toShutdownLabel(e, !1),
        detail: r.length > 0 ? k(12055, null, r.map(s => `- ${s.label}`).join(`
`)) : void 0
      }, () => It.toPromise(this.lifecycleService.onDidShutdown), () => {
        t();
      });
    }, 1200);
    i.schedule(), It.once(this.lifecycleService.onDidShutdown)(() => i.dispose());
  }
  toShutdownLabel(e, t) {
    if (t) switch (e) {
      case 1:
        return k(12056, null);
      case 2:
        return k(12057, null);
      case 3:
        return k(12058, null);
      case 4:
        return k(12059, null);
    }
    switch (e) {
      case 1:
        return k(12060, null);
      case 2:
        return k(12061, null);
      case 3:
        return k(12062, null);
      case 4:
        return k(12063, null);
    }
  }
  toShutdownActionKind(e) {
    switch (e) {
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
  toForceShutdownLabel(e) {
    return qqk(this.toShutdownActionKind(e), {
      autoContinueEnabled: !1
    }).label;
  }
  updateDocumentEdited(e) {
    let t;
    typeof e == "boolean" ? t = e : t = this.workingCopyService.hasDirty, (!this.isDocumentedEdited && t || this.isDocumentedEdited && !t) && (this.isDocumentedEdited = t, this.nativeHostService.setDocumentEdited(t));
  }
  getWindowMinimumWidth(e = this.layoutService.getPanelPosition()) {
    return this.nativeEnvironmentService.isGlass ? mqt.WIDTH_GLASS : e === 0 || e === 1 ? mqt.WIDTH_WITH_VERTICAL_PANEL : mqt.WIDTH;
  }
  onDidChangePanelPosition(e) {
    const t = this.getWindowMinimumWidth(e);
    this.nativeHostService.setMinimumSize(t, void 0);
  }
  maybeCloseWindow() {
    if (this.configurationService.getValue("window.closeWhenEmpty") || this.nativeEnvironmentService.args.wait) for (const t of this.editorGroupService.parts) t.groups.some(n => !n.isEmpty) || t === this.editorGroupService.mainPart && (this.contextService.getWorkbenchState() !== 1 || this.environmentService.isExtensionDevelopment || this.editorService.visibleEditors.length > 0) || (t === this.editorGroupService.mainPart ? this.nativeHostService.closeWindow() : t.removeGroup(t.activeGroup));
  }
  provideCustomTitleContextMenu(e) {
    if (this.customTitleContextMenuDisposable.clear(), !e || E8(this.configurationService)) return;
    const t = e.split(su.sep);
    for (let n = t.length; n > 0; n--) {
      const i = n === t.length;
      let r = n;
      i || r++;
      const s = Ae.file(t.slice(0, r).join(su.sep));
      let o;
      i ? o = this.labelService.getUriBasenameLabel(s) : o = this.labelService.getUriBasenameLabel(fl(s));
      const a = `workbench.action.revealPathInFinder${n}`;
      this.customTitleContextMenuDisposable.add(xi.registerCommand(a, () => this.nativeHostService.showItemInFolder(s.fsPath))), this.customTitleContextMenuDisposable.add(Fn.appendMenuItem(Le.TitleBarTitleContext, {
        command: {
          id: a,
          title: o || su.sep
        },
        order: -n,
        group: "1_file"
      }));
    }
  }
  create() {
    this.setupOpenHandlers(), this.lifecycleService.when(2).then(() => this.nativeHostService.notifyReady()), this.lifecycleService.when(3).then(() => {
      this.sharedProcessService.notifyRestored(), this.utilityProcessWorkerWorkbenchService.notifyRestored(), this.mcpProcessService.notifyRestored();
    }), this.handleWarnings(), this.updateTouchbarMenu(), this.environmentService.enableSmokeTestDriver && this.setupDriver(), this.nativeHostService.onDidChangeCssModules(e => {
      for (const [t, n] of Object.entries(e)) {
        const i = rn.document.querySelector(`link[rel="stylesheet"][id="${t.replace(".css", "")}"]`);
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
      const t = await this.nativeHostService.isAdmin(),
        {
          isPure: n
        } = await this.integrityService.isPure();
      this.titleService.updateProperties({
        isPure: n,
        isAdmin: t
      }), t && !Ho && this.notificationService.warn(k(12064, null, this.productService.nameShort));
    })(), this.environmentService.isBuilt) {
      let t;
      Di ? t = fl(fl(fl(Ae.file(this.nativeEnvironmentService.appRoot)))) : t = fl(fl(Ae.file(this.nativeEnvironmentService.appRoot)));
      for (const n of this.contextService.getWorkspace().folders) if (this.uriIdentityService.extUri.isEqualOrParent(n.uri, t)) {
        this.bannerService.show({
          id: "appRootWarning.banner",
          message: k(12065, null, this.labelService.getUriLabel(t)),
          icon: Oe.warning
        });
        break;
      }
    }
    if (Di) {
      const t = this.nativeEnvironmentService.os.release.split(".")[0],
        n = new Map([["19", "macOS Catalina"]]);
      if (n.has(t)) {
        const i = k(12066, null, this.productService.nameLong, n.get(t));
        this.notificationService.prompt(_i.Warning, i, [{
          label: k(12067, null),
          run: () => this.openerService.open(Ae.parse("https://aka.ms/vscode-faq-old-macOS"))
        }], {
          neverShowAgain: {
            id: "macoseol",
            isSecondary: !0,
            scope: mue.APPLICATION
          },
          priority: Cy.URGENT,
          sticky: !0
        });
      }
    }
    const e = X2.shellEnv();
    this.progressService.withProgress({
      title: k(12068, null),
      location: 10,
      delay: 1600,
      buttons: [k(12069, null)]
    }, () => e, () => this.openerService.open("https://go.microsoft.com/fwlink/?linkid=2149667"));
  }
  setupDriver() {
    const e = this;
    let t = !1;
    PYk(this.instantiationService, {
      async exitApplication() {
        if (t) {
          e.logService.info("[driver] not handling exitApplication() due to pending quit() call");
          return;
        }
        return e.logService.info("[driver] handling exitApplication()"), t = !0, e.nativeHostService.quit();
      }
    });
  }
  async resolveExternalUri(e, t) {
    let n;
    if (t?.allowTunneling) {
      const i = NZi(e),
        r = Oo_(e);
      if (r && (n = await this.openTunnel(r.address, r.port), n && typeof n != "string")) {
        if (n.tunnelRemotePort !== r.port) n.dispose(), n = void 0;else if (!i) {
          const s = n;
          return {
            resolved: e,
            dispose: () => s.dispose()
          };
        }
      }
      if (i) {
        const s = await this.openTunnel(i.address, i.port);
        if (s && typeof s != "string") {
          const o = Ae.parse(s.localAddress).with({
            path: e.path
          });
          return {
            resolved: o.scheme.startsWith(e.scheme) ? o : e.with({
              authority: s.localAddress
            }),
            dispose() {
              s.dispose(), n && typeof n != "string" && n.dispose();
            }
          };
        }
      }
    }
    if (!t?.openExternal && (await this.fileService.canHandleResource(e))) return {
      resolved: Ae.from({
        scheme: this.productService.urlProtocol,
        path: "workspace",
        query: e.toString()
      }),
      dispose() {}
    };
  }
  async openTunnel(e, t) {
    const n = this.environmentService.remoteAuthority,
      i = n ? {
        getAddress: async () => (await this.remoteAuthorityResolverService.resolveAuthority(n)).authority
      } : void 0,
      r = await this.tunnelService.getExistingTunnel(e, t);
    return !r || typeof r == "string" ? this.tunnelService.openTunnel(i, e, t) : r;
  }
  setupOpenHandlers() {
    this.openerService.setDefaultExternalOpener({
      openExternal: async e => {
        if (!(await this.nativeHostService.openExternal(e, this.configurationService.getValue("workbench.externalBrowser")))) {
          const n = Ae.parse(e);
          n.scheme === ft.file && (await this.nativeHostService.showItemInFolder(n.fsPath));
        }
        return !0;
      }
    }), this.openerService.registerExternalUriResolver({
      resolveExternalUri: async (e, t) => this.resolveExternalUri(e, t)
    });
  }
  updateTouchbarMenu() {
    if (!Di) return;
    this.touchBarDisposables.clear(), this.touchBarMenu = void 0;
    const e = this.touchBarDisposables.add(new sc(() => this.doUpdateTouchbarMenu(e), 300));
    e.schedule();
  }
  doUpdateTouchbarMenu(e) {
    if (!this.touchBarMenu) {
      const a = this.editorService.activeEditorPane?.scopedContextKeyService || this.editorGroupService.activeGroup?.scopedContextKeyService;
      if (!a) return;
      this.touchBarMenu = this.menuService.createMenu(Le.TouchBarContext, a), this.touchBarDisposables.add(this.touchBarMenu), this.touchBarDisposables.add(this.touchBarMenu.onDidChange(() => e.schedule()));
    }
    const t = this.configurationService.getValue("keyboard.touchbar.enabled") === !1,
      n = this.configurationService.getValue("keyboard.touchbar.ignored"),
      i = Array.isArray(n) ? n : [],
      r = HY(this.touchBarMenu.getActions()),
      s = [];
    let o = [];
    if (!t) {
      for (const a of r) if (a instanceof iv) {
        if (i.indexOf(a.item.id) >= 0) continue;
        o.push(a.item);
      } else a instanceof Jc && (o.length && s.push(o), o = []);
      o.length && s.push(o);
    }
    Wd(this.lastInstalledTouchedBar, s) || (this.lastInstalledTouchedBar = s, this.nativeHostService.updateTouchBar(s));
  }
  onAddRemoveFoldersRequest(e) {
    this.pendingFoldersToAdd.push(...e.foldersToAdd.map(t => Ae.revive(t))), this.pendingFoldersToRemove.push(...e.foldersToRemove.map(t => Ae.revive(t))), this.addRemoveFoldersScheduler.isScheduled() || this.addRemoveFoldersScheduler.schedule();
  }
  async doAddRemoveFolders() {
    const e = this.pendingFoldersToAdd.map(n => ({
        uri: n
      })),
      t = this.pendingFoldersToRemove.slice(0);
    this.pendingFoldersToAdd = [], this.pendingFoldersToRemove = [], e.length && (await this.workspaceEditingService.addFolders(e)), t.length && (await this.workspaceEditingService.removeFolders(t));
  }
  async onOpenFiles(e) {
    const t = !!(e.filesToDiff && e.filesToDiff.length === 2),
      n = !!(e.filesToMerge && e.filesToMerge.length === 4);
    if (FYk(this.nativeEnvironmentService.isGlass, e)) {
      const r = UYk(e);
      if (r.length) {
        for (const s of r) await this.commandService.executeCommand("glass.openFileInStableTab", {
          uri: s.fileUri,
          selection: s.selection,
          missingFile: s.missingFile
        });
        return;
      }
    }
    const i = id(await $Ei(n ? e.filesToMerge : t ? e.filesToDiff : e.filesToOpenOrCreate, this.fileService, this.logService));
    if (i.length) {
      const r = await this.openResources(i, t, n);
      if (e.filesToWait) return r.length ? this.trackClosedWaitFiles(Ae.revive(e.filesToWait.waitMarkerFileUri), id(e.filesToWait.paths.map(s => Ae.revive(s.fileUri)))) : this.fileService.del(Ae.revive(e.filesToWait.waitMarkerFileUri));
    }
  }
  async trackClosedWaitFiles(e, t) {
    await this.instantiationService.invokeFunction(n => aW_(n, t)), await this.fileService.del(e);
  }
  async openResources(e, t, n) {
    const i = [];
    if (n && A$(e[0]) && A$(e[1]) && A$(e[2]) && A$(e[3])) {
      const r = {
        input1: {
          resource: e[0].resource
        },
        input2: {
          resource: e[1].resource
        },
        base: {
          resource: e[2].resource
        },
        result: {
          resource: e[3].resource
        },
        options: {
          pinned: !0
        }
      };
      i.push(r);
    } else if (t && A$(e[0]) && A$(e[1])) {
      const r = {
        original: {
          resource: e[0].resource
        },
        modified: {
          resource: e[1].resource
        },
        options: {
          pinned: !0
        }
      };
      i.push(r);
    } else i.push(...e);
    return this.editorService.openEditors(i, void 0, {
      validateTrust: !0
    });
  }
  resolveConfiguredWindowZoomLevel() {
    const e = this.configurationService.getValue("window.zoomLevel");
    return typeof e == "number" ? e : 0;
  }
  handleOnDidChangeZoomLevel(e) {
    if (this.updateWindowZoomStatusEntry(e), e === rn.vscodeWindowId) {
      const t = Yre(rn);
      let n;
      this.configuredWindowZoomLevel !== t && (n = t), $h.invoke("vscode:notifyZoomLevel", n);
    }
  }
  createWindowZoomStatusEntry(e) {
    const t = new We();
    t.add(It.once(e.onWillDispose)(() => this.mapWindowIdToZoomStatusEntry.deleteAndDispose(e.windowId)));
    const n = this.editorGroupService.getScopedInstantiationService(e),
      i = t.add(n.createInstance(CFa));
    this.mapWindowIdToZoomStatusEntry.set(e.windowId, {
      entry: i,
      dispose: () => t.dispose()
    }), this.updateWindowZoomStatusEntry(e.windowId);
  }
  updateWindowZoomStatusEntry(e) {
    const t = dee(e),
      n = this.mapWindowIdToZoomStatusEntry.get(e)?.entry;
    if (n && t) {
      const i = Yre(t.window);
      let r;
      i < this.configuredWindowZoomLevel ? r = "$(zoom-out)" : i > this.configuredWindowZoomLevel && (r = "$(zoom-in)"), n.updateZoomEntry(r ?? !1, e);
    }
  }
  onDidChangeConfiguredWindowZoomLevel() {
    this.configuredWindowZoomLevel = this.resolveConfiguredWindowZoomLevel();
    let e = !1;
    for (const {
      window: t
    } of TV()) if (Yre(t) !== this.configuredWindowZoomLevel) {
      e = !0;
      break;
    }
    e && Gon(this.configuredWindowZoomLevel, Tlt.ALL_WINDOWS);
    for (const [t] of this.mapWindowIdToZoomStatusEntry) this.updateWindowZoomStatusEntry(t);
  }
};
Gei = re([C(0, hn), C(1, ys), C(2, qt), C(3, men), C(4, OF), C(5, pi), C(6, Wn), C(7, Yr), C(8, bae), C(9, Mi), C(10, hu), C(11, Ed), C(12, _$m), C(13, yv), C(14, Cm), C(15, ei), C(16, zs), C(17, yd), C(18, hL), C(19, Vc), C(20, VM), C(21, Zw), C(22, Ko), C(23, F2), C(24, Mc), C(25, _n), C(26, Gn), C(27, wt), C(28, zje), C(29, xDt), C(30, Om), C(31, pc), C(32, Uat), C(33, xa), C(34, sg), C(35, y$m), C(36, S$m), C(37, Qs), C(38, Co), C(39, nRr), C(40, T$m), C(41, Yo), C(42, m0), C(43, Zq), C(44, ec), C(45, $f), C(46, kz), C(47, Xs), C(48, F7m), C(49, Yh)], Gei);