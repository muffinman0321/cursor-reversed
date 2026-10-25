shouldOpenNewWindow(e) {
          const t = this.configurationService.getValue("window"),
            n = t?.openFoldersInNewWindow || "default",
            r = t?.openFilesInNewWindow || "off";
          let s = (e.preferNewWindow || e.forceNewWindow) && !e.forceReuseWindow;
          !e.forceNewWindow && !e.forceReuseWindow && (n === "on" || n === "off") && (s = n === "on");
          let i = !1;
          return e.forceNewWindow || e.forceReuseWindow ? i = !!e.forceNewWindow && !e.forceReuseWindow : (q ? e.context === 1 && (i = !0) : e.context !== 3 && e.context !== 2 && !(e.userEnv && e.userEnv.TERM_PROGRAM === "vscode") && (i = !0), !e.cli.extensionDevelopmentPath && (r === "on" || r === "off") && (i = r === "on")), {
            openFolderInNewWindow: !!s,
            openFilesInNewWindow: i
          };
        }
        async openExtensionDevelopmentHostWindow(e, t) {
          const n = k$e(this.getWindows(), e);
          if (n) return this.lifecycleMainService.reload(n, t.cli), n.focus(), [n];
          let r = t.cli["folder-uri"] || [],
            s = t.cli["file-uri"] || [],
            i = t.cli._;
          if (!i.length && !r.length && !s.length && !t.cli.extensionTestsPath) {
            const l = this.windowsStateHandler.state.lastPluginDevelopmentHostWindow,
              d = l?.workspace ?? l?.folderUri;
            d && (F.isUri(d) ? d.scheme === $.file ? i = [d.fsPath] : r = [d.toString()] : d.configPath.scheme === $.file ? i = [ms(d.configPath)] : s = [d.configPath.toString()]);
          }
          let a = t.remoteAuthority;
          for (const l of e) if (l.match(/^[a-zA-Z][a-zA-Z0-9\+\-\.]+:/)) {
            const d = F.parse(l),
              u = Fc(d);
            u && (a ? Wr(u, a) || this.logService.error("more than one extension development path authority") : a = u);
          }
          i = i.filter(l => {
            const d = F.file(l);
            return Bd(this.getWindows(), d) ? !1 : Wr(Fc(d), a);
          }), r = r.filter(l => {
            const d = this.cliArgToUri(l);
            return d && Bd(this.getWindows(), d) ? !1 : d ? Wr(Fc(d), a) : !1;
          }), s = s.filter(l => {
            const d = this.cliArgToUri(l);
            return d && Bd(this.getWindows(), d) ? !1 : d ? Wr(Fc(d), a) : !1;
          }), t.cli._ = i, t.cli["folder-uri"] = r, t.cli["file-uri"] = s;
          const o = {
            context: t.context,
            cli: t.cli,
            forceNewWindow: !0,
            forceEmpty: !i.length && !r.length && !s.length,
            userEnv: t.userEnv,
            noRecentEntry: !0,
            waitMarkerFileURI: t.waitMarkerFileURI,
            remoteAuthority: a,
            forceProfile: t.forceProfile,
            forceTempProfile: t.forceTempProfile
          };
          return this.open(o);
        }
        async openInBrowserWindow(e) {
          const t = this.configurationService.getValue("window"),
            n = this.getLastActiveWindow(),
            s = (t?.newWindowProfile ? this.userDataProfilesMainService.profiles.find(m => m.name === t.newWindowProfile) : void 0) ?? n?.profile ?? this.userDataProfilesMainService.defaultProfile;
          let i;
          !e.forceNewWindow && !e.forceNewTabbedWindow && (i = e.windowToUse || n, i && i.focus());
          const a = e.cli?.classic === !0,
            o = e.cli?.glass,
            l = !a && (o ?? !1),
            d = this.themeMainService.getOSColorScheme(),
            u = {
              ...this.environmentMainService.args,
              ...e.cli,
              glass: a ? !1 : o,
              machineId: this.machineId,
              macMachineId: this.macMachineId,
              sqmId: this.sqmId,
              devDeviceId: this.devDeviceId,
              cdpPort: L8({
                rawRemoteDebuggingPortSwitch: OTe.commandLine.getSwitchValue("remote-debugging-port"),
                applicationName: Qn.applicationName
              }),
              windowId: -1,
              shadowWindowForWorkspaceId: e.shadowWindowForWorkspaceId ?? this.environmentMainService.args["shadow-window-for-workspace-id"] ?? e.cli?.["shadow-window-for-workspace-id"],
              windowInWindow: e.windowInWindow,
              windowInWindowBodyClass: e.windowInWindowBodyClass,
              windowInWindowParentDimensions: (() => {
                if (e.windowInWindow !== void 0) {
                  const m = this.getWindowById(e.windowInWindow);
                  if (m) {
                    const f = m.win?.getBounds();
                    if (f) return {
                      width: f.width,
                      height: f.height
                    };
                  }
                }
              })(),
              mainPid: process.pid,
              appRoot: this.environmentMainService.appRoot,
              execPath: process.execPath,
              codeCachePath: this.environmentMainService.codeCachePath,
              backupPath: e.emptyWindowBackupInfo ? L(this.environmentMainService.backupHome, e.emptyWindowBackupInfo.backupFolder) : void 0,
              profiles: {
                home: this.userDataProfilesMainService.profilesHome,
                all: this.userDataProfilesMainService.profiles,
                profile: s
              },
              homeDir: this.environmentMainService.userHome.with({
                scheme: $.file
              }).fsPath,
              tmpDir: this.environmentMainService.tmpDir.with({
                scheme: $.file
              }).fsPath,
              userDataDir: this.environmentMainService.userDataPath,
              remoteAuthority: e.remoteAuthority,
              workspace: e.workspace,
              userEnv: {
                ...this.initialUserEnv,
                ...e.userEnv
              },
              nls: {
                messages: Qv(),
                language: Um()
              },
              filesToOpenOrCreate: e.filesToOpen?.filesToOpenOrCreate,
              filesToDiff: e.filesToOpen?.filesToDiff,
              filesToMerge: e.filesToOpen?.filesToMerge,
              filesToWait: e.filesToOpen?.filesToWait,
              logLevel: this.loggerService.getLogLevel(),
              loggers: this.loggerService.getGlobalLoggers(),
              logsPath: this.environmentMainService.logsHome.with({
                scheme: $.file
              }).fsPath,
              product: Qn,
              isInitialStartup: e.initialStartup,
              wasRestarted: !!e.initialStartup && this.lifecycleMainService.wasRestarted,
              perfMarks: aR(),
              os: {
                release: vst(),
                hostname: _st(),
                arch: Tst()
              },
              autoDetectHighContrast: t?.autoDetectHighContrast ?? !0,
              autoDetectColorScheme: t?.autoDetectColorScheme ?? yC,
              accessibilitySupport: OTe.accessibilitySupportEnabled,
              colorScheme: d,
              policiesData: this.policyService.serialize(),
              continueOn: this.environmentMainService.continueOn,
              cssModules: this.cssDevelopmentService.isEnabled ? await this.cssDevelopmentService.getCssModules() : void 0,
              devBundleMtime: this.cssDevelopmentService.isEnabled ? await this.devBundleStampProvider.readStamp(this.environmentMainService.appRoot) : void 0,
              glassLaunchIntent: e.glassLaunchIntent
            };
          if (i) {
            const m = i.config;
            !u.extensionDevelopmentPath && m?.extensionDevelopmentPath && (u.extensionDevelopmentPath = m.extensionDevelopmentPath, u.extensionDevelopmentKind = m.extensionDevelopmentKind, u["enable-proposed-api"] = m["enable-proposed-api"], u.verbose = m.verbose, u["inspect-extensions"] = m["inspect-extensions"], u["inspect-brk-extensions"] = m["inspect-brk-extensions"], u.debugId = m.debugId, u.extensionEnvironment = m.extensionEnvironment, u["extensions-dir"] = m["extensions-dir"], u["disable-extensions"] = m["disable-extensions"], u["disable-extension"] = m["disable-extension"]), u.loggers = u.loggers;
          } else {
            const m = this.windowsStateHandler.getNewWindowState(u);
            !a && m.glassMode && (u.glass = !0);
            const f = e.initialStartup === !0 ? this.initialFirstWindowStartupContext ?? this.createInitialFirstWindowStartupContext(!0, this.getFirstWindowExplicitIntentSnapshot()) : this.createInitialFirstWindowStartupContext(!1, this.getFirstWindowExplicitIntentSnapshot()),
              v = e.initialStartup === !0 ? this.firstWindowStartupMainService.getInitialStartupDecision() ?? (await this.firstWindowStartupMainService.resolveInitialWindowDecision(f)) : await this.firstWindowStartupMainService.resolveInitialWindowDecision(f);
            if (u.glass = Zrt({
              currentGlass: u.glass,
              decision: v,
              hasExplicitFirstWindowIntent: f.hasExplicitFirstWindowIntent,
              state: f.state
            }), this.shouldFocusExistingGlassForEmptyOpen(u, e)) {
              const y = this.getExistingGlassWindow();
              if (y) return this.logService.trace("windowsManager#openInBrowserWindow: focusing existing glass window instead of creating a second one"), y.focus(), y;
            }
            u.colorScheme = this.themeMainService.getOSColorScheme(), Pt("code/willCreateCodeWindow");
            const T = i = this.instantiationService.createInstance(tE, {
              state: m,
              extensionDevelopmentPath: u.extensionDevelopmentPath,
              isExtensionTestHost: !!u.extensionTestsPath,
              shadowWindowForWorkspaceId: u.shadowWindowForWorkspaceId,
              windowInWindow: e.windowInWindow,
              isGlassWindow: u.glass === !0
            });
            if (Pt("code/didCreateCodeWindow"), e.forceNewTabbedWindow && this.getLastActiveWindow()?.addTabbedWindow(T), e.windowInWindow !== void 0) {
              const y = this.getWindowById(e.windowInWindow);
              y && T.attachToParent(y);
            }
            this.windows.set(T.id, T), this._onDidOpenWindow.fire(T), this._onDidChangeWindowsCount.fire({
              oldCount: this.getWindowCount() - 1,
              newCount: this.getWindowCount()
            });
            const S = new Te();
            S.add(T.onDidSignalReady(() => this._onDidSignalReadyWindow.fire(T))), S.add(O.once(T.onDidClose)(() => this.onWindowClosed(T, S))), S.add(O.once(T.onDidDestroy)(() => this.onWindowDestroyed(T))), S.add(T.onDidMaximize(() => this._onDidMaximizeWindow.fire(T))), S.add(T.onDidUnmaximize(() => this._onDidUnmaximizeWindow.fire(T))), S.add(T.onDidEnterFullScreen(() => this._onDidChangeFullScreen.fire({
              window: T,
              fullscreen: !0
            }))), S.add(T.onDidLeaveFullScreen(() => this._onDidChangeFullScreen.fire({
              window: T,
              fullscreen: !1
            }))), S.add(T.onDidTriggerSystemContextMenu(({
              x: y,
              y: b
            }) => this._onDidTriggerSystemContextMenu.fire({
              window: T,
              x: y,
              y: b
            })));
            const k = Hl(T.webContents);
            k.removeAllListeners("devtools-reload-page"), S.add(O.fromNodeEventEmitter(k, "devtools-reload-page")(() => this.lifecycleMainService.reload(T))), this.lifecycleMainService.registerWindow(T);
          }
          return u.windowId = i.id, i.isReady ? this.lifecycleMainService.unload(i, 4).then(async m => {
            m || (await this.doOpenInBrowserWindow(i, u, e, s));
          }) : await this.doOpenInBrowserWindow(i, u, e, s), i;
        }
        async doOpenInBrowserWindow(e, t, n, r) {
          t.extensionDevelopmentPath || (sr(t.workspace) ? t.backupPath = this.backupMainService.registerWorkspaceBackup({
            workspace: t.workspace,
            remoteAuthority: t.remoteAuthority
          }) : ts(t.workspace) ? t.backupPath = this.backupMainService.registerFolderBackup({
            folderUri: t.workspace.uri,
            remoteAuthority: t.remoteAuthority
          }) : t.backupPath = this.backupMainService.registerEmptyWindowBackup({
            backupFolder: n.emptyWindowBackupInfo?.backupFolder ?? hA().id,
            remoteAuthority: t.remoteAuthority
          }));
          const s = t.workspace ?? Sk(t.backupPath, !1),
            i = this.resolveProfileForBrowserWindow(n, s, r),
            a = i instanceof Promise ? await i : i;
          t.profiles.profile = a, t.extensionDevelopmentPath || (await this.userDataProfilesMainService.setProfileForWorkspace(s, a)), e.load(t);
        }
        shouldFocusExistingGlassForEmptyOpen(e, t) {
          return e.glass === !0 && t.allowAdditionalGlassWindow !== !0 && t.workspace === void 0 && t.emptyWindowBackupInfo === void 0 && !this.hasFilesToOpen(t.filesToOpen);
        }
        hasFilesToOpen(e) {
          return e !== void 0 && ((e.filesToOpenOrCreate?.length ?? 0) > 0 || (e.filesToDiff?.length ?? 0) > 0 || (e.filesToMerge?.length ?? 0) > 0 || (e.filesToWait?.paths.length ?? 0) > 0);
        }
        resolveProfileForBrowserWindow(e, t, n) {
          return e.forceProfile ? this.userDataProfilesMainService.profiles.find(r => r.name === e.forceProfile) ?? this.userDataProfilesMainService.createNamedProfile(e.forceProfile) : e.forceTempProfile ? this.userDataProfilesMainService.createTransientProfile() : this.userDataProfilesMainService.getProfileForWorkspace(t) ?? n;
        }
        getFirstWindowExplicitIntentSnapshot() {
          const e = this.environmentMainService.args;
          return {
            processArgv: [...process.argv],
            launchArgs: {
              _: [...(e._ ?? [])],
              "file-uri": [...(e["file-uri"] ?? [])],
              "folder-uri": [...(e["folder-uri"] ?? [])],
              glass: e.glass,
              classic: e.classic
            }
          };
        }
        createInitialFirstWindowStartupContext(e, t, n) {
          const r = n ?? {
            cli: this.environmentMainService.args
          };
          return {
            initialStartup: e,
            openWindowCount: this.getWindowCount(),
            hasExplicitFirstWindowIntent: rge(r, t),
            state: {
              lastNormalWindowWasOpenOnShutdown: this.windowsStateHandler.state.lastNonExtensionWindowWasOpenOnShutdown,
              hasStoredNormalWindowState: this.windowsStateHandler.hasStoredNormalWindowState()
            },
            readOpenAgentsWindowOnStartupPreference: () => this.resolveOpenAgentsWindowOnStartupPreference(),
            readStoredAccessToken: () => this.resolveStoredAccessToken(),
            readApplicationStorage: () => this.resolveApplicationStorage()
          };
        }
        async ensureInitialFirstWindowStartupResolved() {
          const e = this.firstWindowStartupMainService.getInitialStartupDecision();
          if (e !== void 0) return e;
          const t = this.initialFirstWindowStartupContext ?? this.createInitialFirstWindowStartupContext(!0, this.getFirstWindowExplicitIntentSnapshot());
          return this.firstWindowStartupMainService.resolveInitialWindowDecision(t);
        }
        async resolveOpenAgentsWindowOnStartupPreference() {
          try {
            const e = await this.resolveApplicationStorage();
            return LQe(e);
          } catch (e) {
            return this.logService.warn("[WindowsMainService] Failed to read open-agents-window startup preference", e), "default";
          }
        }
        async resolveStoredAccessToken() {
          return (await this.resolveApplicationStorage()).get("cursorAuth/accessToken", -1);
        }
        async resolveApplicationStorage() {
          return await this.storageMainService.applicationStorage.init(), await this.applicationStorageMainService.whenReady, this.applicationStorageMainService;
        }
        onWindowClosed(e, t) {
          this.windows.delete(e.id), this._onDidChangeWindowsCount.fire({
            oldCount: this.getWindowCount() + 1,
            newCount: this.getWindowCount()
          }), t.dispose();
        }
        onWindowDestroyed(e) {
          this.windows.delete(e.id), this._onDidDestroyWindow.fire(e);
        }
        getFocusedWindow() {
          const e = nE.getFocusedWindow();
          if (e) return this.getWindowById(e.id);
        }
        getLastActiveWindow() {
          return this.doGetLastActiveWindow(this.getWindows().filter(e => !e.config?.shadowWindowForWorkspaceId));
        }
        getLastActiveWindowForAuthority(e) {
          return this.doGetLastActiveWindow(this.getWindows().filter(t => Wr(t.remoteAuthority, e)));
        }
        doGetLastActiveWindow(e) {
          return LC(e);
        }
        isLastActiveWindowGlass() {
          return mst(this.getLastActiveWindow(), this.windowsStateHandler.getRestorableLastWindow());
        }
        sendToFocused(e, ...t) {
          (this.getFocusedWindow() || this.getLastActiveWindow())?.sendWhenReady(e, Ae.None, ...t);
        }
        sendToOpeningWindow(e, ...t) {
          this._register(O.once(this.onDidSignalReadyWindow)(n => {
            n.sendWhenReady(e, Ae.None, ...t);
          }));
        }
        sendToAll(e, t, n) {
          for (const r of this.getWindows()) n && n.indexOf(r.id) >= 0 || r.sendWhenReady(e, Ae.None, t);
        }
        getWindows() {
          return Array.from(this.windows.values());
        }
        getWindowCount() {
          return this.windows.size;
        }
        getWindowById(e) {
          return this.windows.get(e);
        }
        getWindowByWebContents(e) {
          const t = nE.fromWebContents(e);
          if (t) {
            const n = this.getWindowById(t.id);
            if (n?.matches(e)) return n;
          }
          for (const n of this.getWindows()) if (n.matches(e)) return n;
        }