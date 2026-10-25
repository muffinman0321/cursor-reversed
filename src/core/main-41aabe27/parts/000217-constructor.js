constructor(e, t, n, r, s, i, a, o, l, d, u, m, f, v, T, S, k, y, b, I, B, x, X, G, z, H, ue, Ce) {
          super(), this.machineId = e, this.macMachineId = t, this.sqmId = n, this.devDeviceId = r, this.initialUserEnv = s, this.logService = i, this.loggerService = a, this.policyService = l, this.environmentMainService = d, this.userDataProfilesMainService = u, this.lifecycleMainService = m, this.backupMainService = f, this.configurationService = v, this.workspacesHistoryMainService = T, this.workspacesManagementMainService = S, this.instantiationService = k, this.dialogMainService = y, this.fileService = b, this.protocolMainService = I, this.themeMainService = B, this.auxiliaryWindowsMainService = x, this.firstWindowStartupMainService = X, this.applicationStorageMainService = G, this.storageMainService = z, this.cssDevelopmentService = H, this.windowOpenRoutingPolicy = ue, this.devBundleStampProvider = Ce, this._onDidOpenWindow = this._register(new N()), this.onDidOpenWindow = this._onDidOpenWindow.event, this._onDidSignalReadyWindow = this._register(new N()), this.onDidSignalReadyWindow = this._onDidSignalReadyWindow.event, this._onDidDestroyWindow = this._register(new N()), this.onDidDestroyWindow = this._onDidDestroyWindow.event, this._onDidChangeWindowsCount = this._register(new N()), this.onDidChangeWindowsCount = this._onDidChangeWindowsCount.event, this._onDidMaximizeWindow = this._register(new N()), this.onDidMaximizeWindow = this._onDidMaximizeWindow.event, this._onDidUnmaximizeWindow = this._register(new N()), this.onDidUnmaximizeWindow = this._onDidUnmaximizeWindow.event, this._onDidChangeFullScreen = this._register(new N()), this.onDidChangeFullScreen = this._onDidChangeFullScreen.event, this._onDidTriggerSystemContextMenu = this._register(new N()), this.onDidTriggerSystemContextMenu = this._onDidTriggerSystemContextMenu.event, this.windows = new Map(), this.windowsStateHandler = this._register(new Fa(this, o, this.lifecycleMainService, this.logService, this.configurationService)), this.registerListeners();
        }
        registerListeners() {
          this._register(this.workspacesManagementMainService.onDidEnterWorkspace(e => this._onDidSignalReadyWindow.fire(e.window))), this._register(this.onDidSignalReadyWindow(e => {
            if (e.config?.extensionDevelopmentPath || e.config?.extensionTestsPath) {
              const t = new Te();
              if (t.add(O.any(e.onDidClose, e.onDidDestroy)(() => t.dispose())), e.config.extensionDevelopmentPath) for (const n of e.config.extensionDevelopmentPath) t.add(this.protocolMainService.addValidFileRoot(n));
              e.config.extensionTestsPath && t.add(this.protocolMainService.addValidFileRoot(e.config.extensionTestsPath));
            }
          }));
        }
        openEmptyWindow(e, t) {
          const {
              glass: n,
              classic: r,
              ...s
            } = this.environmentMainService.args,
            i = s,
            a = t?.remoteAuthority || void 0,
            o = !0,
            l = t?.forceReuseWindow,
            d = !l;
          return this.open({
            ...e,
            cli: i,
            forceEmpty: o,
            forceNewWindow: d,
            forceReuseWindow: l,
            remoteAuthority: a,
            forceTempProfile: t?.forceTempProfile,
            forceProfile: t?.forceProfile
          });
        }
        async openOnWarmDockActivation() {
          const e = await this.resolveOpenAgentsWindowOnStartupPreference(),
            t = this.windowsStateHandler.getRestorableLastWindow();
          return this.logService.trace(`windowsManager#openOnWarmDockActivation preference=${e}`), pst(e, t, this);
        }
        openExistingWindow(e, t) {
          e.focus(), this.handleWaitMarkerFile(t, [e]);
        }
        shouldHonorGlassOpenRequest(e) {
          if (e.cursorForceNewWindow && (e.urisToOpen?.length ?? 0) > 0) return !0;
          if (!df(e)) return !1;
          const t = this.getContextWindow(e);
          return t !== void 0 && t.config?.glass !== !0;
        }
        getContextWindow(e) {
          const t = e.contextWindowId;
          return typeof t == "number" ? this.getWindowById(t) : void 0;
        }
        shouldForceClassicWindowForProtocolLink(e) {
          if (e.context !== 6) return !1;
          const t = e.urisToOpen;
          return !t || t.length === 0 ? !1 : t.some(n => C$e(Fc(this.resourceFromOpenable(n))) === "ssh-remote");
        }
        shouldApplyGlassWindowRestrictions(e) {
          return e.cli?.glass !== !0 || e.cli?.classic === !0 || e.allowAdditionalGlassWindow === !0 ? !1 : !this.shouldHonorGlassOpenRequest(e);
        }
        getEffectiveCli(e) {
          return this.shouldForceClassicWindowForProtocolLink(e) || this.shouldHonorGlassOpenRequest(e) ? this.cliForClassicWindow(e.cli) : e.cli;
        }
        cliForClassicWindow(e) {
          return {
            ...e,
            classic: !0,
            glass: !1
          };
        }
        async resolveGlassCliFolderTarget(e) {
          const t = e.cli;
          if (!t) return;
          const n = this.isLastActiveWindowGlass(),
            r = t._?.length === 1 ? h0(ln(t._[0]), Ci()) : void 0;
          let s = !1;
          if (r) try {
            s = (await DTe.promises.stat(r)).isDirectory();
          } catch {
            s = !1;
          }
          if (!(!this.windowOpenRoutingPolicy.shouldRouteCliFolderOpenToAgentsWindow({
            openContext: e.context,
            positionalArgCount: t._?.length ?? 0,
            cli: t,
            lastActiveWindowIsAgentsWindow: n,
            isExistingDirectory: s
          }) || !r)) return F.file(r);
        }
        static getExternalWorkspaceOpenSource(e) {
          if (e.context === 0 && (e.urisToOpen?.length ?? 0) === 0 && e.cli._.length === 1 && (e.cli["folder-uri"]?.length ?? 0) === 0 && (e.cli["file-uri"]?.length ?? 0) === 0) return "cliPath";
          if (e.context === 1 && e.urisToOpen?.length === 1 && fk(e.urisToOpen[0])) return "dockWorkspace";
        }
        async resolveExternalWorkspaceGlassHandoff(e, t) {
          const n = await this.resolveOpenAgentsWindowOnStartupPreference(),
            r = this.isLastActiveWindowGlass();
          return this.windowOpenRoutingPolicy.selectExternalWorkspaceHandoff({
            source: qu.getExternalWorkspaceOpenSource(e),
            cli: e.cli,
            cursorForceNewWindow: e.cursorForceNewWindow,
            forceNewTabbedWindow: e.forceNewTabbedWindow,
            forceProfile: e.forceProfile,
            forceTempProfile: e.forceTempProfile,
            resolvedOpenTargets: t,
            preference: n,
            lastActiveWindowIsAgentsWindow: r,
            routesToClassicWindow: this.getEffectiveCli(e)?.classic === !0,
            isExtensionDevelopment: this.environmentMainService.isExtensionDevelopment,
            isSmokeTest: this.environmentMainService.args["enable-smoke-test-driver"] === !0
          });
        }
        static createExternalWorkspaceGlassOpenConfig(e) {
          return {
            ...e,
            cli: {
              ...e.cli,
              _: [],
              "folder-uri": void 0,
              "file-uri": void 0,
              "new-window": !0,
              classic: !1,
              glass: !0
            },
            urisToOpen: void 0,
            forceEmpty: !0,
            forceNewWindow: !0
          };
        }
        async doOpenExternalWorkspaceInGlass(e, t) {
          let n = this.getExistingGlassWindow();
          return n ? n.focus() : n = await this.doOpenEmpty(qu.createExternalWorkspaceGlassOpenConfig(e), !0, void 0, void 0), this.logService.trace("windowsManager#open: routing external workspace open into glass window", t.workspace.configPath.toString()), this.sendGlassIdeWorkspaceHandoff(n, t.workspace), n;
        }
        sendGlassIdeWorkspaceHandoff(e, t) {
          const n = {
            id: "glass.applyIdeWorkspaceHandoff",
            from: "menu",
            args: [{
              workspaceIdentifier: {
                id: t.id,
                configPath: t.configPath.toJSON()
              }
            }]
          };
          e.sendWhenReady("vscode:runAction", Ae.None, n);
        }
        getExistingGlassWindow() {
          const e = this.getLastActiveWindow();
          return e?.config?.glass === !0 ? e : this.getWindows().find(t => t.config?.glass === !0);
        }
        async open(e) {
          this.logService.trace("windowsManager#open");
          const t = this.getFirstWindowExplicitIntentSnapshot();
          let n;
          e.initialStartup && (n = this.createInitialFirstWindowStartupContext(!0, t, e), this.initialFirstWindowStartupContext = n);
          const r = this.shouldForceClassicWindowForProtocolLink(e);
          r && this.logService.trace("windowsManager#open: forcing non-glass routing for remote protocol link");
          const s = await this.resolveGlassCliFolderTarget(e);
          if (s) {
            const G = {
                folderUri: s.toString()
              },
              z = this.getExistingGlassWindow();
            if (z) return this.logService.trace("windowsManager#open: routing CLI folder open into existing glass window", s.toString()), z.focus(), z.sendWhenReady("vscode:createNewComposer", Ae.None, G), this.handleWaitMarkerFile(e, [z]), [z];
            this.logService.trace("windowsManager#open: cold-start routing CLI folder open to glass", s.toString()), e.cli._ = [];
            let H = !1;
            const ue = this._register(new Te()),
              Ce = pe => {
                H || (H = !0, pe.sendWhenReady("vscode:createNewComposer", Ae.None, G), this._store.delete(ue));
              };
            ue.add(this.onDidSignalReadyWindow(pe => {
              pe.config?.glass === !0 && Ce(pe);
            })), Wn(() => {
              if (H) {
                this._store.delete(ue);
                return;
              }
              this._store.delete(ue), this.logService.trace("windowsManager#open: glass cold-start timed out; opening folder in classic window", s.toString()), this.open({
                ...e,
                initialStartup: !1,
                cli: {
                  ...e.cli,
                  _: [s.fsPath],
                  classic: !0,
                  glass: !1
                }
              });
            }, 12e4, ue);
          }
          if (this.shouldApplyGlassWindowRestrictions(e)) {
            const G = this.getExistingGlassWindow();
            if (G && !df(e)) return this.logService.trace("windowsManager#open: glass mode - focusing existing glass window instead of opening new one"), G.focus(), this.handleWaitMarkerFile(e, [G]), [G];
          }
          if ((e.addMode || e.removeMode) && (e.initialStartup || !this.getLastActiveWindow()) && (e.addMode = !1, e.removeMode = !1), e.initialStartup) {
            const G = await this.ensureInitialFirstWindowStartupResolved();
            FQe(e, G, t);
          }
          const i = [],
            a = [],
            o = [],
            l = [],
            d = [],
            u = [];
          let m,
            f = !1;
          const {
            pathsToOpen: v,
            resolvedOpenTargets: T
          } = await this.getPathsToOpen(e);
          this.logService.trace("windowsManager#open pathsToOpen", v);
          const S = await this.resolveExternalWorkspaceGlassHandoff(e, T);
          for (const G of v) Hu(G) ? e.addMode ? i.push(G) : e.removeMode ? a.push(G) : o.push(G) : Mf(G) ? l.push(G) : G.fileUri ? (m || (m = {
            filesToOpenOrCreate: [],
            filesToDiff: [],
            filesToMerge: [],
            remoteAuthority: G.remoteAuthority
          }), m.filesToOpenOrCreate.push(G)) : G.backupPath ? u.push({
            backupFolder: kt(G.backupPath),
            remoteAuthority: G.remoteAuthority
          }) : f = !0;
          e.diffMode && m && m.filesToOpenOrCreate.length >= 2 && (m.filesToDiff = m.filesToOpenOrCreate.slice(0, 2), m.filesToOpenOrCreate = []), e.mergeMode && m && m.filesToOpenOrCreate.length === 4 && (m.filesToMerge = m.filesToOpenOrCreate.slice(0, 4), m.filesToOpenOrCreate = [], m.filesToDiff = []), m && e.waitMarkerFileURI && (m.filesToWait = {
            paths: bn([...m.filesToDiff, m.filesToMerge[3], ...m.filesToOpenOrCreate]),
            waitMarkerFileUri: e.waitMarkerFileURI
          });
          const k = Jw(this.firstWindowStartupMainService.getInitialStartupDecision());
          e.initialStartup && !k ? (d.push(...this.workspacesManagementMainService.getUntitledWorkspaces()), l.push(...d), u.push(...this.backupMainService.getEmptyWindowBackups())) : e.initialStartup || (u.length = 0);
          const y = S ? l.filter(G => G.workspace.id !== S.workspace.id) : l,
            {
              windows: b,
              filesOpenedInWindow: I
            } = await this.doOpen(e, y, o, u, f, m, i, a, r);
          let B;
          if (S) {
            B = await this.doOpenExternalWorkspaceInGlass(e, S);
            const G = B;
            b.includes(G) || b.push(G);
          }
          if (this.logService.trace(`windowsManager#open used window count ${b.length} (workspacesToOpen: ${l.length}, foldersToOpen: ${o.length}, emptyToRestore: ${u.length}, maybeOpenEmptyWindow: ${f})`), b.length > 1) {
            const G = I ?? B;
            if (G) G.focus();else {
              const z = this.windowsStateHandler.state.lastActiveWindow && !e.forceEmpty && !df(e);
              let H = !0,
                ue = !0;
              if (z) {
                const Ce = b.filter(pe => this.windowsStateHandler.state.lastActiveWindow && pe.backupPath === this.windowsStateHandler.state.lastActiveWindow.backupPath);
                Ce.length && (Ce[0].focus(), H = !1, ue = !1);
              }
              if (H) for (let Ce = b.length - 1; Ce >= 0; Ce--) {
                const pe = b[Ce];
                if (!(pe.openedWorkspace && d.some(Ht => pe.openedWorkspace && Ht.workspace.id === pe.openedWorkspace.id) || pe.backupPath && u.some(Ht => pe.backupPath && Ht.backupFolder === kt(pe.backupPath)))) {
                  pe.focus(), ue = !1;
                  break;
                }
              }
              ue && b[b.length - 1].focus();
            }
          }
          const x = m && m.filesToDiff.length > 0,
            X = m && m.filesToMerge.length > 0;
          if (!b.some(G => G.isExtensionDevelopmentHost) && !x && !X && !e.noRecentEntry) {
            const G = [];
            for (const z of v) Mf(z) && z.workspace.id !== S?.workspace.id && !z.transient ? G.push({
              label: z.label,
              workspace: z.workspace,
              remoteAuthority: z.remoteAuthority
            }) : Hu(z) ? G.push({
              label: z.label,
              folderUri: z.workspace.uri,
              remoteAuthority: z.remoteAuthority
            }) : z.fileUri && G.push({
              label: z.label,
              fileUri: z.fileUri,
              remoteAuthority: z.remoteAuthority
            });
            this.workspacesHistoryMainService.addRecentlyOpened(G);
          }
          return this.handleWaitMarkerFile(e, b), b;
        }
        handleWaitMarkerFile(e, t) {
          const n = e.waitMarkerFileURI;
          e.context === 0 && n && t.length === 1 && t[0] && (async () => {
            await t[0].whenClosedOrLoaded;
            try {
              await this.fileService.del(n);
            } catch {}
          })();
        }
        async doOpen(e, t, n, r, s, i, a, o, l) {
          const d = [];
          let u;
          function m(G, z) {
            d.push(G), z && (u = G, i = void 0);
          }
          let {
            openFolderInNewWindow: f,
            openFilesInNewWindow: v
          } = this.shouldOpenNewWindow(e);
          l && (f = !0, v = !0);
          const T = this.getContextWindow(e),
            S = T !== void 0 && T.config?.glass !== !0,
            k = T?.config?.glass === !0 && e.forceNewWindow === !0,
            y = e.cursorForceNewWindow === !0 && (e.urisToOpen?.length ?? 0) > 0,
            b = l || S || k || y ? this.getWindows().filter(G => G.config?.glass !== !0) : this.getWindows();
          if (!e.initialStartup && (a.length > 0 || o.length > 0)) {
            const G = a.at(0)?.remoteAuthority ?? o.at(0)?.remoteAuthority,
              z = this.getLastActiveWindowForAuthority(G);
            z && m(this.doAddRemoveFoldersInExistingWindow(z, a.map(H => H.workspace.uri), o.map(H => H.workspace.uri)));
          }
          const I = n.length + t.length + r.length;
          if (i && I === 0) {
            const G = i.filesToOpenOrCreate[0] || i.filesToDiff[0] || i.filesToMerge[3],
              z = b.filter(ue => i && Wr(ue.remoteAuthority, i.remoteAuthority));
            let H;
            G?.fileUri && !v && ((e.context === 4 || e.context === 0 || e.context === 1 || e.context === 6) && (H = await T$e(z, G.fileUri, async ue => ue.configPath.scheme === $.file ? this.workspacesManagementMainService.resolveLocalWorkspace(ue.configPath) : void 0)), H || (H = this.doGetLastActiveWindow(z))), H ? sr(H.openedWorkspace) ? t.push({
              workspace: H.openedWorkspace,
              remoteAuthority: H.remoteAuthority
            }) : ts(H.openedWorkspace) ? n.push({
              workspace: H.openedWorkspace,
              remoteAuthority: H.remoteAuthority
            }) : m(this.doOpenFilesInExistingWindow(e, H, i), !0) : m(await this.openInBrowserWindow({
              userEnv: e.userEnv,
              cli: this.getEffectiveCli(e),
              initialStartup: e.initialStartup,
              shadowWindowForWorkspaceId: e.shadowWindowForWorkspaceId,
              windowInWindow: e.windowInWindow,
              windowInWindowBodyClass: e.windowInWindowBodyClass,
              filesToOpen: i,
              forceNewWindow: !0,
              remoteAuthority: i.remoteAuthority,
              forceNewTabbedWindow: e.forceNewTabbedWindow,
              forceProfile: e.forceProfile,
              forceTempProfile: e.forceTempProfile,
              glassLaunchIntent: e.glassLaunchIntent
            }), !0);
          }
          const B = si(t, G => G.workspace.id);
          if (B.length > 0) {
            const G = bn(B.map(z => Bd(b, z.workspace.configPath)));
            if (G.length > 0) {
              const z = G[0],
                H = Wr(i?.remoteAuthority, z.remoteAuthority) ? i : void 0;
              m(this.doOpenFilesInExistingWindow(e, z, H), !!H), f = !0;
            }
            for (const z of B) {
              if (G.some(Ce => Ce.openedWorkspace && Ce.openedWorkspace.id === z.workspace.id)) continue;
              const H = z.remoteAuthority,
                ue = Wr(i?.remoteAuthority, H) ? i : void 0;
              m(await this.doOpenFolderOrWorkspace(e, z, f, ue), !!ue), f = !0;
            }
          }
          const x = si(n, G => yt.getComparisonKey(G.workspace.uri));
          if (x.length > 0) {
            const G = bn(x.map(z => Bd(b, z.workspace.uri)));
            if (G.length > 0) {
              const z = G[0],
                H = Wr(i?.remoteAuthority, z.remoteAuthority) ? i : void 0;
              m(this.doOpenFilesInExistingWindow(e, z, H), !!H), f = !0;
            }
            for (const z of x) {
              if (G.some(Ce => ts(Ce.openedWorkspace) && yt.isEqual(Ce.openedWorkspace.uri, z.workspace.uri))) continue;
              const H = z.remoteAuthority,
                ue = Wr(i?.remoteAuthority, H) ? i : void 0;
              m(await this.doOpenFolderOrWorkspace(e, z, f, ue), !!ue), f = !0;
            }
          }
          const X = si(r, G => G.backupFolder);
          if (X.length > 0) for (const G of X) {
            const z = G.remoteAuthority,
              H = Wr(i?.remoteAuthority, z) ? i : void 0;
            m(await this.doOpenEmpty(e, !0, z, H, G), !!H), f = !0;
          }
          if (i || s && (e.forceEmpty || d.length === 0)) {
            const G = i ? i.remoteAuthority : e.remoteAuthority;
            m(await this.doOpenEmpty(e, f, G, i), !!i);
          }
          return {
            windows: si(d),
            filesOpenedInWindow: u
          };
        }
        doOpenFilesInExistingWindow(e, t, n) {
          this.logService.trace("windowsManager#doOpenFilesInExistingWindow", {
            filesToOpen: n
          }), this.focusMainOrChildWindow(t);
          const r = {
            filesToOpenOrCreate: n?.filesToOpenOrCreate,
            filesToDiff: n?.filesToDiff,
            filesToMerge: n?.filesToMerge,
            filesToWait: n?.filesToWait,
            termProgram: e?.userEnv?.TERM_PROGRAM
          };
          return t.sendWhenReady("vscode:openFiles", Ae.None, r), t;
        }
        focusMainOrChildWindow(e) {
          let t = e;
          const n = nE.getFocusedWindow();
          if (n && n.id !== e.id) {
            const r = this.auxiliaryWindowsMainService.getWindowByWebContents(n.webContents);
            r && r.parentId === e.id && (t = r);
          }
          t.focus();
        }
        doAddRemoveFoldersInExistingWindow(e, t, n) {
          this.logService.trace("windowsManager#doAddRemoveFoldersToExistingWindow", {
            foldersToAdd: t,
            foldersToRemove: n
          }), e.focus();
          const r = {
            foldersToAdd: t,
            foldersToRemove: n
          };
          return e.sendWhenReady("vscode:addRemoveFolders", Ae.None, r), e;
        }
        doOpenEmpty(e, t, n, r, s) {
          this.logService.trace("windowsManager#doOpenEmpty", {
            restore: !!s,
            remoteAuthority: n,
            filesToOpen: r,
            forceNewWindow: t
          });
          let i;
          return !t && typeof e.contextWindowId == "number" && (i = this.getWindowById(e.contextWindowId)), this.openInBrowserWindow({
            userEnv: e.userEnv,
            cli: this.getEffectiveCli(e),
            initialStartup: e.initialStartup,
            remoteAuthority: n,
            forceNewWindow: t,
            forceNewTabbedWindow: e.forceNewTabbedWindow,
            shadowWindowForWorkspaceId: e.shadowWindowForWorkspaceId,
            windowInWindow: e.windowInWindow,
            windowInWindowBodyClass: e.windowInWindowBodyClass,
            filesToOpen: r,
            windowToUse: i,
            emptyWindowBackupInfo: s,
            forceProfile: e.forceProfile,
            forceTempProfile: e.forceTempProfile,
            glassLaunchIntent: e.glassLaunchIntent,
            allowAdditionalGlassWindow: e.allowAdditionalGlassWindow
          });
        }
        doOpenFolderOrWorkspace(e, t, n, r, s) {
          return this.logService.trace("windowsManager#doOpenFolderOrWorkspace", {
            folderOrWorkspace: t,
            filesToOpen: r
          }), !n && !s && typeof e.contextWindowId == "number" && (s = this.getWindowById(e.contextWindowId)), this.openInBrowserWindow({
            workspace: t.workspace,
            userEnv: e.userEnv,
            cli: this.getEffectiveCli(e),
            initialStartup: e.initialStartup,
            remoteAuthority: t.remoteAuthority,
            forceNewWindow: n,
            forceNewTabbedWindow: e.forceNewTabbedWindow,
            filesToOpen: r,
            windowToUse: s,
            shadowWindowForWorkspaceId: e.shadowWindowForWorkspaceId,
            windowInWindow: e.windowInWindow,
            windowInWindowBodyClass: e.windowInWindowBodyClass,
            forceProfile: e.forceProfile,
            forceTempProfile: e.forceTempProfile
          });
        }
        async getPathsToOpen(e) {
          let t,
            n = [],
            r = !1,
            s = !1;
          if (e.urisToOpen && e.urisToOpen.length > 0 ? (t = await this.doExtractPathsFromAPI(e), n = [...t], r = !0) : e.forceEmpty ? t = [Pf] : e.cli._.length || e.cli["folder-uri"] || e.cli["file-uri"] ? (t = await this.doExtractPathsFromCLI(e.cli), n = [...t], t.length === 0 && t.push(Pf), r = !0) : this.shouldApplyGlassWindowRestrictions(e) ? (this.logService.trace("windowsManager#getPathsToOpen: glass mode - forcing empty window"), t = [Pf]) : (t = await this.doGetPathsFromLastSession(), t.length === 0 && t.push(Pf), s = !0), !e.addMode && !e.removeMode && r) {
            const a = t.filter(o => Hu(o));
            if (a.length > 1) {
              const o = a[0].remoteAuthority;
              if (a.every(l => Wr(l.remoteAuthority, o))) {
                let l;
                const d = await this.doGetWorkspaceMatchingFoldersFromLastSession(o, a);
                d ? l = d : l = await this.workspacesManagementMainService.createUntitledWorkspace(a.map(u => ({
                  uri: u.workspace.uri
                }))), t.push({
                  workspace: l,
                  remoteAuthority: o
                }), t = t.filter(u => !Hu(u));
              }
            }
          }
          const i = Jw(this.firstWindowStartupMainService.getInitialStartupDecision());
          if (e.initialStartup && !s && !i && this.configurationService.getValue("window")?.restoreWindows === "preserve") {
            const a = await this.doGetPathsFromLastSession();
            t.unshift(...a.filter(o => Mf(o) || Hu(o) || o.backupPath));
          }
          return {
            pathsToOpen: t,
            resolvedOpenTargets: n
          };
        }
        async doExtractPathsFromAPI(e) {
          const t = {
              gotoLineMode: e.gotoLineMode,
              remoteAuthority: e.remoteAuthority
            },
            n = await Promise.all(bn(e.urisToOpen || []).map(async r => {
              const s = await this.resolveOpenable(r, t);
              if (s) return s.label = r.label, s;
              const i = this.resourceFromOpenable(r);
              this.dialogMainService.showMessageBox({
                type: "info",
                buttons: [E(2681, null)],
                message: i.scheme === $.file ? E(2682, null) : E(2683, null),
                detail: i.scheme === $.file ? E(2684, null, nd(i, {
                  os: ds,
                  tildify: this.environmentMainService
                })) : E(2685, null, i.toString(!0))
              }, nE.getFocusedWindow() ?? void 0);
            }));
          return bn(n);
        }
        async doExtractPathsFromCLI(e) {
          const t = [],
            n = {
              ignoreFileNotFound: !0,
              gotoLineMode: e.goto,
              remoteAuthority: e.remote || void 0,
              forceOpenWorkspaceAsFile: e.diff && e._.length === 2 || e.merge && e._.length === 4
            },
            r = e["folder-uri"];
          if (r) {
            const a = await Promise.all(r.map(o => {
              const l = this.cliArgToUri(o);
              if (l) return this.resolveOpenable({
                folderUri: l
              }, n);
            }));
            t.push(...bn(a));
          }
          const s = e["file-uri"];
          if (s) {
            const a = await Promise.all(s.map(o => {
              const l = this.cliArgToUri(o);
              if (l) return this.resolveOpenable(mo(o) ? {
                workspaceUri: l
              } : {
                fileUri: l
              }, n);
            }));
            t.push(...bn(a));
          }
          const i = await Promise.all(e._.map(a => n.remoteAuthority ? this.doResolveRemotePath(a, n) : this.doResolveFilePath(a, n)));
          return t.push(...bn(i)), t;
        }
        cliArgToUri(e) {
          try {
            const t = F.parse(e);
            if (!t.scheme) {
              this.logService.error(`Invalid URI input string, scheme missing: ${e}`);
              return;
            }
            return t.path ? t : t.with({
              path: "/"
            });
          } catch (t) {
            this.logService.error(`Invalid URI input string: ${e}, ${t.message}`);
          }
        }
        async doGetPathsFromLastSession() {
          const e = this.getRestoreWindowsSetting();
          switch (e) {
            case "none":
              return [];
            case "one":
            case "all":
            case "preserve":
            case "folders":
              {
                const t = [];
                e !== "one" && t.push(...this.windowsStateHandler.state.openedWindows), this.windowsStateHandler.state.lastActiveWindow && t.push(this.windowsStateHandler.state.lastActiveWindow);
                const n = await Promise.all(t.map(async r => {
                  if (r.workspace) {
                    const s = await this.resolveOpenable({
                      workspaceUri: r.workspace.configPath
                    }, {
                      remoteAuthority: r.remoteAuthority,
                      rejectTransientWorkspaces: !0
                    });
                    if (Mf(s)) return s;
                  } else if (r.folderUri) {
                    const s = await this.resolveOpenable({
                      folderUri: r.folderUri
                    }, {
                      remoteAuthority: r.remoteAuthority
                    });
                    if (Hu(s)) return s;
                  } else if (e !== "folders" && r.backupPath) return {
                    backupPath: r.backupPath,
                    remoteAuthority: r.remoteAuthority
                  };
                }));
                return bn(n);
              }
          }
        }
        getRestoreWindowsSetting() {
          let e;
          return this.lifecycleMainService.wasRestarted ? e = "all" : (e = this.configurationService.getValue("window")?.restoreWindows || "all", ["preserve", "all", "folders", "one", "none"].includes(e) || (e = "all")), e;
        }
        async doGetWorkspaceMatchingFoldersFromLastSession(e, t) {
          const n = (await this.doGetPathsFromLastSession()).filter(s => Mf(s)),
            r = t.map(s => s.workspace.uri);
          for (const {
            workspace: s
          } of n) {
            const i = await this.workspacesManagementMainService.resolveLocalWorkspace(s.configPath);
            if (!i || i.remoteAuthority !== e || i.transient || i.folders.length !== t.length) continue;
            const a = new AR(r, o => yt.getComparisonKey(o));
            if (i.folders.every(o => a.has(o.uri))) return i;
          }
        }
        async resolveOpenable(e, t = Object.create(null)) {
          const n = this.resourceFromOpenable(e);
          return n.scheme === $.file ? (z8(e) && (t = {
            ...t,
            forceOpenWorkspaceAsFile: !0
          }), this.doResolveFilePath(n.fsPath, t)) : this.doResolveRemoteOpenable(e, t);
        }
        doResolveRemoteOpenable(e, t) {
          let n = this.resourceFromOpenable(e);
          const r = Fc(n) || t.remoteAuthority;
          if (n = L3(T0(n)), z8(e)) {
            if (t.gotoLineMode) {
              const {
                path: s,
                line: i,
                column: a
              } = bT(n.path);
              return {
                fileUri: n.with({
                  path: s
                }),
                options: {
                  selection: i ? {
                    startLineNumber: i,
                    startColumn: a || 1
                  } : void 0
                },
                remoteAuthority: r
              };
            }
            return {
              fileUri: n,
              remoteAuthority: r
            };
          } else if (fk(e)) return {
            workspace: Uc(n),
            remoteAuthority: r
          };
          return {
            workspace: dh(n),
            remoteAuthority: r
          };
        }
        resourceFromOpenable(e) {
          return fk(e) ? e.workspaceUri : K8(e) ? e.folderUri : e.fileUri;
        }
        async doResolveFilePath(e, t, n) {
          let r, s;
          t.gotoLineMode && ({
            path: e,
            line: r,
            column: s
          } = bT(e)), e = h0(ln(e), Ci());
          try {
            const i = await DTe.promises.stat(e);
            if (i.isFile()) {
              if (!t.forceOpenWorkspaceAsFile) {
                const a = await this.workspacesManagementMainService.resolveLocalWorkspace(F.file(e));
                if (a) return a.transient && t.rejectTransientWorkspaces ? void 0 : {
                  workspace: {
                    id: a.id,
                    configPath: a.configPath
                  },
                  type: qn.File,
                  exists: !0,
                  remoteAuthority: a.remoteAuthority,
                  transient: a.transient
                };
              }
              return {
                fileUri: F.file(e),
                type: qn.File,
                exists: !0,
                options: {
                  selection: r ? {
                    startLineNumber: r,
                    startColumn: s || 1
                  } : void 0
                }
              };
            } else {
              if (i.isDirectory()) return {
                workspace: dh(F.file(e), i),
                type: qn.Directory,
                exists: !0
              };
              if (!ee && e === "/dev/null") return {
                fileUri: F.file(e),
                type: qn.File,
                exists: !0
              };
            }
          } catch (i) {
            if (i.code === "ERR_UNC_HOST_NOT_ALLOWED" && !n) return this.onUNCHostNotAllowed(e, t);
            const a = F.file(e);
            if (this.workspacesHistoryMainService.removeRecentlyOpened([a]), t.ignoreFileNotFound && i.code === "ENOENT") return {
              fileUri: a,
              type: qn.File,
              exists: !1
            };
            this.logService.error(`Invalid path provided: ${e}, ${i.message}`);
          }
        }
        async onUNCHostNotAllowed(e, t) {
          const n = F.file(e),
            {
              response: r,
              checkboxChecked: s
            } = await this.dialogMainService.showMessageBox({
              type: "warning",
              buttons: [E(2686, null), E(2687, null), E(2688, null)],
              message: E(2689, null, n.authority),
              detail: E(2690, null, nd(n, {
                os: ds,
                tildify: this.environmentMainService
              })),
              checkboxLabel: E(2691, null, n.authority),
              cancelId: 1
            });
          if (r === 0) {
            if (Dm(n.authority), s) {
              const i = {
                channel: "vscode:configureAllowedUNCHost",
                args: n.authority
              };
              this.sendToFocused(i.channel, i.args), this.sendToOpeningWindow(i.channel, i.args);
            }
            return this.doResolveFilePath(e, t, !0);
          }
          if (r === 2) return fst.openExternal("https://aka.ms/vscode-windows-unc"), this.onUNCHostNotAllowed(e, t);
        }
        doResolveRemotePath(e, t) {
          const n = e.charCodeAt(0),
            r = t.remoteAuthority;
          let s, i;
          t.gotoLineMode && ({
            path: e,
            line: s,
            column: i
          } = bT(e)), n !== Xe.Slash && (p0(n) && e.charCodeAt(e.charCodeAt(1)) === Xe.Colon && (e = Ql(e)), e = `/${e}`);
          const a = F.from({
            scheme: $.vscodeRemote,
            authority: r,
            path: e
          });
          if (e.charCodeAt(e.length - 1) !== Xe.Slash) {
            if (mo(e)) return t.forceOpenWorkspaceAsFile ? {
              fileUri: a,
              options: {
                selection: s ? {
                  startLineNumber: s,
                  startColumn: i || 1
                } : void 0
              },
              remoteAuthority: t.remoteAuthority
            } : {
              workspace: Uc(a),
              remoteAuthority: r
            };
            if (t.gotoLineMode || Ue.basename(e).indexOf(".") !== -1) return {
              fileUri: a,
              options: {
                selection: s ? {
                  startLineNumber: s,
                  startColumn: i || 1
                } : void 0
              },
              remoteAuthority: r
            };
          }
          return {
            workspace: dh(a),
            remoteAuthority: r
          };
        }