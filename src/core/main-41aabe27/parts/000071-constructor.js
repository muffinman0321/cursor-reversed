constructor(e, t, n, r, s, i, a, o, l, d, u, m, f, v) {
          super(), this.windowsMainService = e, this.auxiliaryWindowsMainService = t, this.dialogMainService = n, this.lifecycleMainService = r, this.environmentMainService = s, this.logService = i, this.productService = a, this.themeMainService = o, this.workspacesManagementMainService = l, this.configurationService = d, this.requestService = u, this.proxyAuthService = m, this.instantiationService = f, this.cssDevelopmentService = v, this._onDidChangeCssModules = this._register(new N()), this.onDidChangeCssModules = this._onDidChangeCssModules.event, this._onDidChangePassword = this._register(new N()), this.onDidChangePassword = this._onDidChangePassword.event, this.heicConversionFolderPath = L(nM(), "cursor-heic-conversion"), this.heicCleanupDone = !1, v.isEnabled && this._register(v.onDidChangeCssModules(T => {
            this._onDidChangeCssModules.fire(Object.fromEntries(T));
          }));
          {
            this.onDidOpenMainWindow = O.map(this.windowsMainService.onDidOpenWindow, k => k.id), this.onDidTriggerWindowSystemContextMenu = O.any(O.map(this.windowsMainService.onDidTriggerSystemContextMenu, ({
              window: k,
              x: y,
              y: b
            }) => ({
              windowId: k.id,
              x: y,
              y: b
            })), O.map(this.auxiliaryWindowsMainService.onDidTriggerSystemContextMenu, ({
              window: k,
              x: y,
              y: b
            }) => ({
              windowId: k.id,
              x: y,
              y: b
            }))), this.onDidMaximizeWindow = O.any(O.map(this.windowsMainService.onDidMaximizeWindow, k => k.id), O.map(this.auxiliaryWindowsMainService.onDidMaximizeWindow, k => k.id)), this.onDidUnmaximizeWindow = O.any(O.map(this.windowsMainService.onDidUnmaximizeWindow, k => k.id), O.map(this.auxiliaryWindowsMainService.onDidUnmaximizeWindow, k => k.id)), this.onDidChangeWindowFullScreen = O.any(O.map(this.windowsMainService.onDidChangeFullScreen, k => ({
              windowId: k.window.id,
              fullscreen: k.fullscreen
            })), O.map(this.auxiliaryWindowsMainService.onDidChangeFullScreen, k => ({
              windowId: k.window.id,
              fullscreen: k.fullscreen
            }))), this.onDidBlurMainWindow = O.filter(O.fromNodeEventEmitter(pi, "browser-window-blur", (k, y) => y.id), k => !!this.windowsMainService.getWindowById(k)), this.onDidFocusMainWindow = O.any(O.map(O.filter(O.map(this.windowsMainService.onDidChangeWindowsCount, () => this.windowsMainService.getLastActiveWindow()), k => !!k), k => k.id), O.filter(O.fromNodeEventEmitter(pi, "browser-window-focus", (k, y) => y.id), k => !!this.windowsMainService.getWindowById(k))), this.onDidBlurMainOrAuxiliaryWindow = O.any(this.onDidBlurMainWindow, O.map(O.filter(O.fromNodeEventEmitter(pi, "browser-window-blur", (k, y) => this.auxiliaryWindowsMainService.getWindowByWebContents(y.webContents)), k => !!k), k => k.id)), this.onDidFocusMainOrAuxiliaryWindow = O.any(this.onDidFocusMainWindow, O.map(O.filter(O.fromNodeEventEmitter(pi, "browser-window-focus", (k, y) => this.auxiliaryWindowsMainService.getWindowByWebContents(y.webContents)), k => !!k), k => k.id)), this.onDidSuspendOS = O.fromNodeEventEmitter(ZA, "suspend"), this.onDidResumeOS = O.fromNodeEventEmitter(ZA, "resume");
            const T = new zHe(),
              S = T.pipe(YHe(() => {
                const k = kh.getAllWindows().find(y => !y.isDestroyed());
                return k ? new qHe(y => {
                  const I = _$(k, "query-session-end").pipe($He(B => B.reasons.includes("shutdown") || B.reasons.includes("logoff"))).subscribe(y);
                  return I.add(_$(k, "closed").subscribe(() => T.next())), I;
                }) : HHe;
              }), jHe(() => {}), JHe(1), KHe());
            this.onWillShutdownOS = O.any(O.fromNodeEventEmitter(ZA, "shutdown"), O.fromRxJS(S)), pi.on("browser-window-created", () => T.next()), T.next(), this.onDidChangeColorScheme = O.map(this.themeMainService.onDidChangeColorScheme, () => this.themeMainService.getOSColorScheme()), this.onDidChangeDisplay = O.debounce(O.any(O.filter(O.fromNodeEventEmitter(yh, "display-metrics-changed", (k, y, b) => b), k => !(Array.isArray(k) && k.length === 1 && k[0] === "workArea")), O.fromNodeEventEmitter(yh, "display-added"), O.fromNodeEventEmitter(yh, "display-removed")), () => {}, 100);
          }
        }
        get windowId() {
          throw new Error("Not implemented in electron-main");
        }
        async getWindows(e, t) {
          const n = this.windowsMainService.getWindows().map(s => ({
              id: s.id,
              workspace: s.openedWorkspace ?? Sk(s.backupPath, s.isExtensionDevelopmentHost),
              title: s.win?.getTitle() ?? "",
              filename: s.getRepresentedFilename(),
              dirty: s.isDocumentEdited(),
              parentWindowId: s.parentWindowId,
              remoteAuthority: s.remoteAuthority,
              isGlass: s.config?.glass === !0
            })),
            r = [];
          return t.includeAuxiliaryWindows && r.push(...this.auxiliaryWindowsMainService.getWindows().map(s => ({
            id: s.id,
            parentId: s.parentId,
            title: s.win?.getTitle() ?? "",
            filename: s.getRepresentedFilename()
          }))), [...n, ...r];
        }
        async getWindowCount(e) {
          return this.windowsMainService.getWindowCount();
        }
        async getActiveWindowId(e) {
          const t = this.windowsMainService.getFocusedWindow() || this.windowsMainService.getLastActiveWindow();
          if (t) return t.id;
        }
        async getActiveWindowPosition() {
          const e = this.windowsMainService.getFocusedWindow() || this.windowsMainService.getLastActiveWindow();
          if (e) return e.getBounds();
        }
        async getNativeWindowHandle(e, t) {
          const n = this.windowById(t, e);
          if (n?.win) return ie.wrap(n.win.getNativeWindowHandle());
        }
        openWindow(e, t, n) {
          return Array.isArray(t) ? this.doOpenWindow(e, t, n) : this.doOpenEmptyWindow(e, t);
        }
        async doOpenWindow(e, t, n = Object.create(null)) {
          return t.length > 0 ? (await this.windowsMainService.open({
            context: 5,
            contextWindowId: e,
            urisToOpen: t,
            cli: this.environmentMainService.args,
            forceNewWindow: n.forceNewWindow,
            cursorForceNewWindow: n.cursorForceNewWindow,
            forceReuseWindow: n.forceReuseWindow,
            preferNewWindow: n.preferNewWindow,
            diffMode: n.diffMode,
            mergeMode: n.mergeMode,
            addMode: n.addMode,
            removeMode: n.removeMode,
            gotoLineMode: n.gotoLineMode,
            noRecentEntry: n.noRecentEntry,
            waitMarkerFileURI: n.waitMarkerFileURI,
            remoteAuthority: n.remoteAuthority || void 0,
            forceProfile: n.forceProfile,
            forceTempProfile: n.forceTempProfile,
            windowInWindow: n.windowInWindow ? this.potentiallyGetParentWindowId(e) : void 0,
            windowInWindowBodyClass: n.windowInWindowBodyClass,
            shadowWindowForWorkspaceId: n.shadowWindowForWorkspaceId
          })).map(r => ({
            windowId: r.id,
            parentWindowId: r.parentWindowId
          })) : [];
        }
        async doOpenEmptyWindow(e, t) {
          return (await this.windowsMainService.openEmptyWindow({
            context: 5,
            contextWindowId: e
          }, t)).map(n => ({
            windowId: n.id,
            parentWindowId: n.parentWindowId
          }));
        }
        async isFullScreen(e, t) {
          return this.windowById(t?.targetWindowId, e)?.isFullScreen ?? !1;
        }
        async toggleFullScreen(e, t) {
          this.windowById(t?.targetWindowId, e)?.toggleFullScreen();
        }
        async getCursorScreenPoint(e) {
          const t = yh.getCursorScreenPoint(),
            n = yh.getDisplayNearestPoint(t);
          return {
            point: t,
            display: n.bounds
          };
        }
        async isMaximized(e, t) {
          return this.windowById(t?.targetWindowId, e)?.win?.isMaximized() ?? !1;
        }
        async maximizeWindow(e, t) {
          this.windowById(t?.targetWindowId, e)?.win?.maximize();
        }
        async unmaximizeWindow(e, t) {
          this.windowById(t?.targetWindowId, e)?.win?.unmaximize();
        }
        async minimizeWindow(e, t) {
          this.windowById(t?.targetWindowId, e)?.win?.minimize();
        }
        async moveWindowTop(e, t) {
          this.windowById(t?.targetWindowId, e)?.win?.moveTop();
        }
        async positionWindow(e, t, n) {
          const r = this.windowById(n?.targetWindowId, e);
          if (r?.win) {
            if (r.win.isFullScreen()) {
              const s = O.toPromise(O.once(O.fromNodeEventEmitter(r.win, "leave-full-screen")));
              r.win.setFullScreen(!1), await s;
            }
            r.win.setBounds(t);
          }
        }
        async revealAboutWindow(e, t) {
          return this.auxiliaryWindowsMainService.revealAboutWindow(t);
        }
        async fitAboutWindow(e, t) {
          return this.auxiliaryWindowsMainService.fitAboutWindow(t);
        }
        async updateAboutWindowControls(e, t) {
          return this.auxiliaryWindowsMainService.updateAboutWindowControls(t);
        }
        async updateWindowControls(e, t) {
          this.windowById(t.targetWindowId ?? e)?.updateWindowControls(t);
        }
        async focusWindow(e, t) {
          const n = this.windowById(t?.targetWindowId, e);
          n?.focus({
            force: t?.force ?? !1
          }), t?.webContents && n?.webContents?.focus();
        }
        async setMinimumSize(e, t, n) {
          const r = this.codeWindowById(e);
          if (r?.win) {
            const [s, i] = r.win.getSize(),
              [a, o] = r.win.getMinimumSize(),
              [l, d] = [t ?? a, n ?? o],
              [u, m] = [Math.max(s, l), Math.max(i, d)];
            (a !== l || o !== d) && r.win.setMinimumSize(l, d), (s !== u || i !== m) && r.win.setSize(u, m);
          }
        }
        async saveWindowSplash(e, t) {
          const n = this.codeWindowById(e);
          this.themeMainService.saveWindowSplash(e, n?.openedWorkspace, t);
        }
        async saveGlassSplash(e, t) {
          this.themeMainService.saveGlassSplash(e, t);
        }
        async getWindowInWindows(e) {
          const t = this.codeWindowById(e),
            n = this.windowsMainService.getWindows(),
            r = t?.parentWindowId ? n.find(a => a.id === t.parentWindowId) : t;
          if (!r) return [];
          const s = n.filter(a => a.parentWindowId === r.id),
            i = s.some(a => a.isBrowserViewVisible);
          return [{
            windowId: r.id,
            isRoot: !0,
            isVisible: !i,
            remoteAuthority: r.remoteAuthority,
            lastShownAtUnixMs: r.lastShownAtUnixMs
          }, ...s.map(a => ({
            windowId: a.id,
            isRoot: !1,
            isVisible: a.isBrowserViewVisible,
            remoteAuthority: a.remoteAuthority,
            lastShownAtUnixMs: a.lastShownAtUnixMs
          }))];
        }
        potentiallyGetParentWindowId(e) {
          const t = this.codeWindowById(e);
          return t?.parentWindowId ? t.parentWindowId : e;
        }
        async showWindowInWindow(e, t) {
          const n = this.codeWindowById(t.windowId);
          if (n === void 0) throw new Error("Window not found");
          const r = n.parentWindowId;
          if (r !== void 0 && e !== void 0 && r !== e) {
            const o = this.codeWindowById(e);
            o && n.attachToParent(o);
          }
          const i = (await this.getWindowInWindows(t.windowId)).find(o => o.isVisible);
          if (n.lastShownAtUnixMs = Date.now(), t.explicitBounds && n.browserView && (n.windowInWindowExplicitBounds = t.explicitBounds, n.browserView.setBounds(t.explicitBounds)), n.browserView && n.id !== i?.windowId) {
            if (n.parentWindowId) {
              const o = this.codeWindowById(n.parentWindowId);
              if (o?.win && o.win.contentView.addChildView(n.browserView), t.explicitBounds) n.windowInWindowExplicitBounds = t.explicitBounds, n.browserView.setBounds(t.explicitBounds);else if (n.windowInWindowExplicitBounds = void 0, o?.win) {
                const l = o.win.contentView.getBounds();
                n.browserView.setBounds({
                  x: 0,
                  y: 0,
                  width: l.width,
                  height: l.height
                });
              }
            }
            n.isBrowserViewVisible = !0;
          }
          if (i && i.windowId !== n.id) {
            const o = this.codeWindowById(i.windowId);
            if (o?.browserView) {
              if (o.parentWindowId) {
                const l = this.codeWindowById(o.parentWindowId);
                l?.win && l.win.contentView.removeChildView(o.browserView);
              }
              o.isBrowserViewVisible = !1;
            }
            if (o) {
              const l = {
                id: D6,
                from: "menu",
                args: [{
                  windowId: o.id
                }]
              };
              o.sendWhenReady("vscode:runAction", Ae.None, l);
            }
          }
          t.doNotFocus || n.webContents?.focus();
          const a = {
            id: N6,
            from: "menu",
            args: [{
              windowId: t.windowId,
              forceZoomLevel: t.forceZoomLevel
            }]
          };
          n.sendWhenReady("vscode:runAction", Ae.None, a);
        }
        async runActionInWindow(e, t) {
          const n = this.codeWindowById(t.windowId);
          if (!n) return;
          if (!t.waitForResult) {
            const a = {
              id: t.actionId,
              from: "menu",
              args: [{
                windowId: t.windowId,
                ...t.args
              }]
            };
            n.sendWhenReady("vscode:runAction", Ae.None, a);
            return;
          }
          const r = `vscode:runActionResult:${St()}`,
            s = new Promise((a, o) => {
              const l = (u, m) => {
                  if (clearTimeout(d), !oWe(m)) {
                    a(void 0);
                    return;
                  }
                  if (!m.ok) {
                    o(new Error(m.error));
                    return;
                  }
                  a(m.value);
                },
                d = setTimeout(() => {
                  ke.removeListener(r, l), a(void 0);
                }, 5e3);
              ke.once(r, l);
            }),
            i = {
              id: t.actionId,
              from: "menu",
              args: [{
                windowId: t.windowId,
                ...t.args
              }],
              replyChannel: r
            };
          return n.sendWhenReady("vscode:runAction", Ae.None, i), s;
        }
        async restoreShellCommand() {
          if (ee) {
            const e = xn(this.environmentMainService.appRoot, "codeBin"),
              t = xn(this.environmentMainService.appRoot, "restoreCode.bat"),
              n = await Promise.allSettled([Vc(vh)(t, {
                shell: "cmd.exe",
                windowsHide: !0,
                env: {
                  ...process.env,
                  codeBinDir: e
                }
              }), Jt.promises.unlink(xn(this.environmentMainService.appRoot, "bin", "code")), Jt.promises.unlink(xn(this.environmentMainService.appRoot, "bin", "code.cmd")), Jt.promises.unlink(xn(this.environmentMainService.appRoot, "bin", "code.sh")), Jt.promises.unlink(xn(this.environmentMainService.appRoot, "bin", "server-env-setup"))]);
            let r = !1;
            for (const s of n) if (s.status === "rejected") {
              if (s.reason instanceof Error && "code" in s.reason && s.reason.code === "ENOENT") continue;
              r = !0, this.logService.error("Error removing old code command from the path", s.reason);
            }
            if (r) {
              const s = xn(this.environmentMainService.appRoot, "bin", "code") + "*";
              throw new Error(`Unable to restore the \`code\` command to the path. Please manually remove '${e}' from the PATH environment variable and delete ${s}.`);
            }
            return;
          }
          throw new Error("Unable to restore the `code` command to the path. Please open the VSCode command palette and run the 'Shell Command: Install 'code' command in PATH' command.");
        }
        async replaceShellCommand(e) {
          if (ee) {
            const s = xn(this.environmentMainService.appRoot, "codeBin");
            this.logService.info(`Replacing shell command on windows. Adding ${s} to the front of the path`);
            const i = xn(this.environmentMainService.appRoot, "replaceCode.bat");
            try {
              await Vc(vh)(i, {
                shell: "cmd.exe",
                windowsHide: !0,
                env: {
                  ...process.env,
                  codeBinDir: s
                }
              });
            } catch (a) {
              throw this.logService.error("Error replacing the `code` command on the path", a), new Error(E(2156, null));
            }
            return;
          }
          const t = async () => {
              const s = xn(this.environmentMainService.appRoot, "bin", "code"),
                i = "/usr/local/bin/code";
              if (!(await ae.exists(s))) throw new Error(E(2157, null, s));
              return {
                source: i,
                target: s
              };
            },
            {
              source: n,
              target: r
            } = await t();
          try {
            const {
              symbolicLink: s
            } = await er.stat(n);
            if (s && !s.dangling) {
              const i = await PS(n);
              if (r === i) return;
            }
            await Jt.promises.unlink(n);
          } catch (s) {
            if (s.code !== "EACCES" && s.code !== "ENOENT") throw s;
          }
          try {
            await Jt.promises.symlink(r, n);
          } catch (s) {
            if (s.code !== "EACCES" && s.code !== "ENOENT" && s.code !== "EEXIST") throw s;
            const {
              response: i
            } = await this.showMessageBox(e, {
              type: "info",
              message: E(2158, null, this.productService.nameShort),
              buttons: [E(2159, null), E(2160, null)]
            });
            if (i === 0) try {
              const a = `osascript -e "do shell script \\"mkdir -p /usr/local/bin && ln -sf '${r}' '${n}'\\" with administrator privileges"`;
              await Vc(vh)(a);
            } catch {
              throw new Error(E(2161, null, n));
            }
          }
        }
        async installShellCommand(e) {
          const {
            source: t,
            target: n
          } = await this.getShellCommandLink();
          try {
            const {
              symbolicLink: r
            } = await er.stat(t);
            if (r && !r.dangling) {
              const s = await PS(t);
              if (n === s) return;
            }
            await Jt.promises.unlink(t);
          } catch (r) {
            if (r.code !== "EACCES" && r.code !== "ENOENT") throw r;
          }
          try {
            await Jt.promises.symlink(n, t);
          } catch (r) {
            if (r.code !== "EACCES" && r.code !== "ENOENT" && r.code !== "EEXIST") throw r;
            const {
              response: s
            } = await this.showMessageBox(e, {
              type: "info",
              message: E(2162, null, this.productService.nameShort),
              buttons: [E(2163, null), E(2164, null)]
            });
            if (s === 1) throw new ct();
            try {
              const i = `osascript -e "do shell script \\"mkdir -p /usr/local/bin && ln -sf '${n}' '${t}'\\" with administrator privileges"`;
              await Vc(vh)(i);
            } catch {
              throw new Error(E(2165, null, t));
            }
          }
        }
        async uninstallShellCommand(e) {
          const {
            source: t
          } = await this.getShellCommandLink();
          try {
            await Jt.promises.unlink(t);
          } catch (n) {
            switch (n.code) {
              case "EACCES":
                {
                  const {
                    response: r
                  } = await this.showMessageBox(e, {
                    type: "info",
                    message: E(2166, null, this.productService.nameShort),
                    buttons: [E(2167, null), E(2168, null)]
                  });
                  if (r === 1) throw new ct();
                  try {
                    const s = `osascript -e "do shell script \\"rm '${t}'\\" with administrator privileges"`;
                    await Vc(vh)(s);
                  } catch {
                    throw new Error(E(2169, null, t));
                  }
                  break;
                }
              case "ENOENT":
                break;
              default:
                throw n;
            }
          }
        }
        async getShellCommandLink() {
          const e = xn(this.environmentMainService.appRoot, "bin", "code"),
            t = `/usr/local/bin/${this.productService.applicationName}`;
          if (!(await ae.exists(e))) throw new Error(E(2170, null, e));
          return {
            source: t,
            target: e
          };
        }
        async showMessageBox(e, t) {
          const n = this.windowById(t?.targetWindowId, e);
          let r = n?.win ?? void 0;
          if (n && "browserView" in n && n.browserView !== void 0) {
            const s = n;
            if (s.isBrowserViewVisible || t.showOverHiddenWindowInWindow) {
              const i = this.codeWindowById(s.parentWindowId);
              i && (r = i.win ?? void 0);
            } else throw new Error("Dialogs are skipped in hidden window-in-windows");
          }
          return this.dialogMainService.showMessageBox(t, r);
        }
        async showSaveDialog(e, t) {
          const n = this.windowById(t?.targetWindowId, e);
          return this.dialogMainService.showSaveDialog(t, n?.win ?? void 0);
        }
        async showOpenDialog(e, t) {
          const n = this.windowById(t?.targetWindowId, e);
          return this.dialogMainService.showOpenDialog(t, n?.win ?? void 0);
        }
        async pickFileFolderAndOpen(e, t) {
          const n = await this.dialogMainService.pickFileFolder(t);
          n && (await this.doOpenPicked(await Promise.all(n.map(async r => (await er.existsDirectory(r)) ? {
            folderUri: F.file(r)
          } : {
            fileUri: F.file(r)
          })), t, e));
        }
        async pickFolderAndOpen(e, t) {
          const n = await this.dialogMainService.pickFolder(t);
          n && (await this.doOpenPicked(n.map(r => ({
            folderUri: F.file(r)
          })), t, e));
        }
        async pickFolder(e, t) {
          return await this.dialogMainService.pickFolder(t);
        }
        async pickFileAndOpen(e, t) {
          const n = await this.dialogMainService.pickFile(t);
          n && (await this.doOpenPicked(n.map(r => ({
            fileUri: F.file(r)
          })), t, e));
        }
        async pickWorkspaceAndOpen(e, t) {
          const n = await this.dialogMainService.pickWorkspace(t);
          n && (await this.doOpenPicked(n.map(r => ({
            workspaceUri: F.file(r)
          })), t, e));
        }
        async doOpenPicked(e, t, n) {
          await this.windowsMainService.open({
            context: 3,
            contextWindowId: n,
            cli: this.environmentMainService.args,
            urisToOpen: e,
            forceNewWindow: t.forceNewWindow,
            cursorForceNewWindow: t.cursorForceNewWindow
          });
        }
        async showItemInFolder(e, t) {
          eM.showItemInFolder(t);
        }
        async setRepresentedFilename(e, t, n) {
          this.windowById(n?.targetWindowId, e)?.setRepresentedFilename(t);
        }
        async setDocumentEdited(e, t, n) {
          this.windowById(n?.targetWindowId, e)?.setDocumentEdited(t);
        }
        async openExternal(e, t, n) {
          this.environmentMainService.unsetSnapExportedVariables();
          try {
            const r = n ?? this.configurationService.getValue("workbench.externalBrowser");
            return GF(t, $.http, $.https) && r ? await this.openExternalBrowser(e, t, r) : (this.doOpenShellExternal(e, t), !0);
          } finally {
            this.environmentMainService.restoreSnapExportedVariables();
          }
        }
        async openExternalBrowser(e, t, n) {
          if ((n.includes(Ue.sep) || n.includes(zt.sep)) && !(await ae.exists(n))) return this.logService.error(`Configured external browser path does not exist: ${n}`), this.doOpenShellExternal(e, t);
          try {
            const {
                default: r
              } = await import("open"),
              s = await r(t, {
                app: {
                  name: Object.hasOwn(r.apps, n) ? r.apps[n] : n
                }
              });
            return await IHe(s), ee || s.stderr?.once("data", i => (this.logService.error(`Error opening external URL '${t}' using browser '${n}': ${i.toString()}`), this.doOpenShellExternal(e, t))), !0;
          } catch (r) {
            return this.logService.error(`Unable to open external URL '${t}' using browser '${n}' due to ${r}.`), this.doOpenShellExternal(e, t);
          }
        }
        async doOpenShellExternal(e, t) {
          try {
            return await eM.openExternal(t), !0;
          } catch (n) {
            return this.reportShellExternalFailure(e, t, n), !1;
          }
        }
        async reportShellExternalFailure(e, t, n) {
          let r, s;
          GF(t, $.http, $.https) ? (r = !0, s = E(2171, null)) : (r = !1, s = E(2172, null)), this.logService.error(`Unable to open external ${r ? "link" : "program"} using the default handler due to ${n}.`);
          try {
            const {
              response: i
            } = await this.showMessageBox(e, {
              type: "error",
              message: s,
              detail: n.message,
              buttons: r ? [E(2173, null), E(2174, null)] : [E(2175, null)],
              showOverHiddenWindowInWindow: !0
            });
            r && i === 0 && (await this.writeClipboardText(e, t));
          } catch (i) {
            this.logService.error(`Unable to offer a fallback for a failed external ${r ? "link" : "program"} open due to ${i}.`);
          }
        }
        async hasExternalProtocolHandler(e, t) {
          return pi.getApplicationNameForProtocol(t).length > 0;
        }
        moveItemToTrash(e, t) {
          return eM.trashItem(t);
        }
        async isAdmin() {
          let e;
          return ee ? e = (await import("native-is-elevated")).default() : e = process.getuid?.() === 0, e;
        }
        async writeElevated(e, t, n, r) {
          const s = await import("@vscode/sudo-prompt"),
            i = lc(this.environmentMainService.userDataPath, "code-elevated");
          await ae.writeFile(i, JSON.stringify({
            source: t.fsPath,
            target: n.fsPath
          }));
          try {
            await new Promise((a, o) => {
              const l = [`"${this.cliPath}"`];
              r?.unlock && l.push("--file-chmod"), l.push("--file-write", `"${i}"`);
              const d = {
                name: this.productService.nameLong.replace("-", ""),
                icns: q && this.environmentMainService.isBuilt ? L(it(this.environmentMainService.appRoot), `${this.productService.nameShort}.icns`) : void 0
              };
              this.logService.trace(`[sudo-prompt] running command: ${l.join(" ")}`), s.exec(l.join(" "), d, (u, m, f) => {
                m && this.logService.trace(`[sudo-prompt] received stdout: ${m}`), f && this.logService.error(`[sudo-prompt] received stderr: ${f}`), u ? o(u) : a(void 0);
              });
            });
          } finally {
            await Jt.promises.unlink(i);
          }
        }
        async isRunningUnderARM64Translation() {
          return Be || ee ? !1 : pi.runningUnderARM64Translation;
        }
        get cliPath() {
          return ee ? this.environmentMainService.isBuilt ? L(it(process.execPath), "bin", `${this.productService.applicationName}.cmd`) : L(this.environmentMainService.appRoot, "scripts", "code-cli.bat") : Be ? this.environmentMainService.isBuilt ? L(it(process.execPath), "bin", `${this.productService.applicationName}`) : L(this.environmentMainService.appRoot, "scripts", "code-cli.sh") : this.environmentMainService.isBuilt ? L(this.environmentMainService.appRoot, "bin", "code") : L(this.environmentMainService.appRoot, "scripts", "code-cli.sh");
        }
        async getOSStatistics() {
          return {
            totalmem: GHe(),
            freemem: xHe(),
            loadavg: FHe()
          };
        }
        async getOSProperties() {
          return {
            arch: LHe(),
            platform: WHe(),
            release: BHe(),
            type: VHe(),
            cpus: UHe()
          };
        }
        async getOSVirtualMachineHint() {
          return NS.value();
        }
        async getOSColorScheme() {
          return this.themeMainService.getOSColorScheme();
        }
        async hasWSLFeatureInstalled() {
          return ee && ZV();
        }
        async getWSLDistros() {
          return ee ? mHe() : [];
        }
        async hasDockerInstalled() {
          return sHe();
        }
        async getVolumeDiskSpace(e, t) {
          const n = await Jt.promises.statfs(t);
          return {
            availableBytes: n.bavail * n.bsize,
            totalBytes: n.blocks * n.bsize
          };
        }
        async getDirectorySize(e, t) {
          return this.calculateDirectorySizeRecursive(t);
        }
        async getRemoteAuthorityForWorkspaceConfigPath(e, t) {
          const n = F.revive(t);
          return n.scheme !== $.file ? void 0 : (await this.workspacesManagementMainService.resolveLocalWorkspace(n))?.remoteAuthority;
        }
        async calculateDirectorySizeRecursive(e) {
          let t = 0;
          try {
            const n = await Jt.promises.lstat(e);
            if (n.isSymbolicLink()) return 0;
            if (!n.isDirectory()) return n.size;
            const r = await Jt.promises.readdir(e, {
              withFileTypes: !0
            });
            for (const s of r) {
              const i = L(e, s.name);
              try {
                const a = await Jt.promises.lstat(i);
                if (a.isSymbolicLink()) continue;
                a.isDirectory() ? t += await this.calculateDirectorySizeRecursive(i) : t += a.size;
              } catch {}
            }
          } catch {}
          return t;
        }
        async getScreenshot(e, t) {
          const n = this.windowById(t?.targetWindowId, e);
          if (!n?.win) return;
          let r = await YA(n.win.webContents);
          const {
              width: s,
              height: i
            } = r.getSize(),
            a = r.toBitmap(),
            o = this.themeMainService.getBackgroundColor({
              isGlass: this.themeMainService.isWindowGlassMode(n.win)
            });
          return a.length === s * i * 4 && RHe(a, o) && (r = XA.createFromBitmap(a, {
            width: s,
            height: i
          })), ie.wrap(r.toJPEG(95));
        }
        async getApplicationIcon(e) {
          const t = this.resolveApplicationIconPath();
          if (!(!t || !Jt.existsSync(t))) {
            try {
              const n = XA.createFromPath(t);
              if (!n.isEmpty()) return ie.wrap(n.toPNG());
            } catch (n) {
              this.logService.trace("[NativeHost] getApplicationIcon createFromPath failed", n);
            }
            if (q && /\.icns$/i.test(t)) return this.readIcnsAsPngViaSips(t);
          }
        }
        resolveApplicationIconPath() {
          const e = pi.isPackaged ? L(pi.getAppPath(), "resources") : L(this.environmentMainService.appRoot, "resources");
          if (Be) return L(e, "linux/code.png");
          if (ee) return L(e, "win32/code_150x150.png");
          if (q) return pi.isPackaged ? L(it(pi.getAppPath()), `${this.productService.nameShort}.icns`) : L(e, "darwin/code.icns");
        }
        async readIcnsAsPngViaSips(e) {
          const t = await Jt.promises.mkdtemp(L(nM(), "cursor-app-icon-")),
            n = L(t, "icon.png");
          try {
            await Vc(Th)("sips", ["-s", "format", "png", e, "--out", n], {
              timeout: 3e4,
              windowsHide: !0
            });
            const r = await Jt.promises.readFile(n);
            return r.length > 0 ? ie.wrap(r) : void 0;
          } catch (r) {
            this.logService.trace("[NativeHost] getApplicationIcon sips failed", r);
            return;
          } finally {
            await Jt.promises.rm(t, {
              recursive: !0,
              force: !0
            }).catch(() => {});
          }
        }
        async captureWebviewScreenshot(e, t, n, r) {
          if (typeof t != "number") return;
          const s = tM.fromId(t);
          if (!s) return;
          const i = await YA(s, n),
            a = r === "jpeg" ? i.toJPEG(80) : i.toPNG();
          return ie.wrap(a);
        }
        async captureWebviewFrame(e, t) {
          const n = typeof t == "number" ? tM.fromId(t) : void 0;
          if (!n || n.isDestroyed()) return;
          const r = await YA(n),
            s = r.getScaleFactors()[0] ?? 1,
            {
              width: i,
              height: a
            } = r.getSize(s),
            o = r.toBitmap({
              scaleFactor: s
            });
          if (!(i === 0 || a === 0 || o.length !== i * a * 4)) return [i, a, ie.wrap(o)];
        }
        async getProcessId(e) {
          return this.windowById(void 0, e)?.win?.webContents.getOSProcessId();
        }
        async killProcess(e, t, n) {
          process.kill(t, n);
        }
        async readClipboardText(e, t) {
          return ba.readText(t);
        }
        async readImage() {
          return ba.readImage().toPNG();
        }
        async writeClipboardImage(e, t) {
          const n = XA.createFromBuffer(Buffer.from(t));
          ba.writeImage(n);
        }
        async cleanupOrphanedHeicFiles() {
          if (!this.heicCleanupDone) {
            this.heicCleanupDone = !0;
            try {
              const e = await Jt.promises.readdir(this.heicConversionFolderPath);
              for (const t of e) try {
                await Jt.promises.unlink(L(this.heicConversionFolderPath, t)), this.logService.trace("[heic] Cleaned up orphaned file");
              } catch (n) {
                this.logService.trace("[heic] Failed to cleanup orphaned file", n);
              }
            } catch {}
          }
        }
        async convertHeicToPng(e, t) {
          if (!q) throw new Error("HEIC/HEIF conversion is only supported on macOS.");
          await this.cleanupOrphanedHeicFiles(), await Jt.promises.mkdir(this.heicConversionFolderPath, {
            recursive: !0
          });
          const n = `${lc(this.heicConversionFolderPath, "input")}.heic`,
            r = `${lc(this.heicConversionFolderPath, "output")}.png`;
          try {
            await ae.writeFile(n, Buffer.from(t.buffer)), await Vc(Th)("sips", ["-s", "format", "png", n, "--out", r], {
              timeout: 3e4,
              windowsHide: !0
            });
            const s = await Jt.promises.readFile(r);
            return ie.wrap(s);
          } catch (s) {
            throw this.logService.error("[heic] Failed converting image to PNG", s), s;
          } finally {
            try {
              await Jt.promises.unlink(n);
            } catch {
              this.logService.trace("[heic] Failed to cleanup input file");
            }
            try {
              await Jt.promises.unlink(r);
            } catch {
              this.logService.trace("[heic] Failed to cleanup output file");
            }
          }
        }