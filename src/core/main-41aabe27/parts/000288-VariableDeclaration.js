var Go,
  Tb,
  Sx,
  os,
  kb,
  Zpt = g({
    "trayMainService.js"() {
      "use strict";

      p(), re(), j(), le(), ss(), oe(), be(), Vt(), te(), gt(), ze(), ht(), Wu(), Nt(), wmt(), T1e(), hpt(), VL(), bpt(), pb(), zn(), Cr(), rs(), jpt(), Ypt(), vTe(), Go = "cursorAuth/accessToken", Tb = "cursorAuth/refreshToken", Sx = "cursor.tray.mainProcessCloudRefreshEnabled", os = {
        WINDOW_READY_DELAY_MS: 1e3,
        MENU_REBUILD_COALESCE_MS: 100,
        MENU_BAR_VISIBILITY_CHECK_DELAY_MS: 1e3,
        ICON_PATHS: {
          MACOS: {
            TEMPLATE: ["trayTemplate@2x.png", "trayTemplate.png"],
            NOTIFY: ["trayNotifyWhite@2x.png", "trayNotifyWhite.png"]
          },
          WINDOWS: {
            TEMPLATE: "win32/trayTemplate.ico",
            TEMPLATE_DARK: "win32/trayTemplateDark.ico",
            NOTIFY: "win32/trayNotifyWhite.ico",
            NOTIFY_DARK: "win32/trayNotifyDark.ico"
          },
          LINUX: {
            TEMPLATE: ["trayTemplate.png", "trayTemplate-24.png", "trayTemplate-22.png", "trayTemplate-16.png"],
            TEMPLATE_DARK: ["trayTemplateDark.png", "trayTemplateDark-24.png", "trayTemplateDark-22.png", "trayTemplateDark-16.png"],
            NOTIFY: ["trayNotifyWhite.png", "trayNotifyWhite-24.png", "trayNotifyWhite-22.png", "trayNotifyWhite-16.png"],
            NOTIFY_DARK: ["trayNotifyDark.png", "trayNotifyDark-24.png", "trayNotifyDark-22.png", "trayNotifyDark-16.png"]
          }
        }
      }, kb = class extends Y {
        constructor(e, t, n, r, s, i, a, o, l, d) {
          super(), this.lifecycleMainService = e, this.logService = t, this.windowsMainService = n, this.environmentMainService = r, this.productService = s, this.applicationStorageMainService = i, this.storageMainService = a, this.stateService = o, this.systemNotificationService = l, this.contributionLedger = new mUe(), this.mainCloudState = OUe(), this.composerToWindow = new Map(), this.composerToProfile = new Map(), this.composerPreferGlass = new Map(), this.menuPreferGlass = !1, this.hasAnyNotifications = !1, this.dockBadgeEnabled = !0, this.lastEngagementRefreshAt = 0, this.deferredContributions = new Map(), this.menuRebuildScheduler = this._register(new Br(() => this.rebuildContextMenu(), os.MENU_REBUILD_COALESCE_MS)), this.refreshTimer = this._register(new Ot()), this.refreshWhenWindowReady = !1, this.cloudRefreshQueue = new $3(), this.authenticationFence = new uUe(), this.clearedUnreadFence = new Map(), this.mainCloudConsecutiveFailures = 0, this._onDidChangeMenuBarVisibility = this._register(new N()), this.onDidChangeMenuBarVisibility = this._onDidChangeMenuBarVisibility.event, this.menuBarVisibility = "unknown", this.menuBarVisibilityCheck = this._register(new Ot()), this.legacyHiddenRecreateAttempted = !1, this.dockMenu = q ? this._register(new kUe(this.windowsMainService, d, f => {
            this.openComposerFromMenu(f, "dock.agent_opened");
          })) : void 0, this._register(this.lifecycleMainService.onWillShutdown(() => this.dispose()));
          const u = () => this.onAuthenticationChange();
          this.applicationStorageMainService.whenReady.then(() => {
            this._store.isDisposed || (u(), this._register(this.storageMainService.applicationStorage.onDidChangeStorage(f => {
              (f.key === Go || f.key === Tb) && u();
            })));
          }), this._register(this.windowsMainService.onDidDestroyWindow(f => {
            this.onWindowClosed(f.id);
          })), this._register(this.windowsMainService.onDidChangeWindowsCount(f => {
            f.newCount >= f.oldCount || this.contributionLedger.reconcileWindows(new Set(this.windowsMainService.getWindows().map(v => v.id))) && (this.getVisibleSnapshotWindows().length === 0 && (this.refreshWhenWindowReady = !0), this.onContributionLedgerChanged());
          })), this._register(this.windowsMainService.onDidSignalReadyWindow(f => {
            this.refreshWhenWindowReady && (this.refreshWhenWindowReady = !1, this.logService.trace(`[Tray] Window ${f.id} ready after empty set; requesting refresh`), this.requestSnapshotRefresh("poll"));
          }));
          const m = () => {
            this.tray && (Ept(), this.renderedMenuState = void 0, this.updateContextMenu(), (ee || Be) && this.updateIcon());
          };
          if (_b.on("updated", m), this._register(ge(() => _b.off("updated", m))), this.registerPowerListeners(), q) {
            const f = () => {
              this.tray && this.scheduleMenuBarVisibilityCheck();
            };
            mm.on("did-become-active", f), this._register(ge(() => mm.off("did-become-active", f)));
          }
        }
        registerPowerListeners() {
          try {
            const e = () => {
              this.currentView?.refresh.enablePower !== !1 && this.requestSnapshotRefresh("power");
            };
            vb.on("resume", e), vb.on("unlock-screen", e), this._register(ge(() => {
              vb.off("resume", e), vb.off("unlock-screen", e);
            }));
          } catch (e) {
            this.logService.warn("TrayMainService: Unable to observe power events", e);
          }
        }
        initialize() {
          if (!this.tray) {
            vpt(this.getResourcesRoot());
            try {
              const e = this.getIconPath(!1);
              if (!Il(e)) {
                this.logService.error(`TrayMainService: Icon file does not exist at path: ${e}`);
                return;
              }
              const t = xUe.createFromPath(e);
              q && t.setTemplateImage(!0), this.tray = new Jpt(t), this.tray.setToolTip(this.productService.nameShort || "Cursor"), q ? (this.tray.setIgnoreDoubleClickEvents(!0), this.tray.on("click", () => {
                this.trackEvent("tray.menu_opened"), this.onTrayEngagement();
              }), this.tray.on("right-click", () => {
                this.trackEvent("tray.menu_opened"), this.onTrayEngagement();
              })) : (this.tray.on("click", () => {
                this.onTrayEngagement(), this.toggleWindowVisibility();
              }), this.tray.on("right-click", () => {
                this.trackEvent("tray.menu_opened"), this.onTrayEngagement();
              })), (q || ee) && this.tray.on("mouse-enter", () => this.onTrayEngagement()), this.applyNotificationPresentation(), this.tray.setContextMenu(UUe.buildFromTemplate([{
                label: this.productService.nameShort || "Cursor",
                enabled: !1
              }])), this.applicationStorageMainService.whenReady.then(() => {
                !this._store.isDisposed && this.tray && (this.renderedMenuState = void 0, this.rebuildContextMenu(), this.requestSnapshotRefresh("poll"));
              }), q && this.scheduleMenuBarVisibilityCheck();
            } catch (e) {
              this.logService.error("TrayMainService: Failed to initialize tray", e);
            }
          }
        }
        scheduleMenuBarVisibilityCheck() {
          this.menuBarVisibilityCheck.value = Wn(() => {
            this.menuBarVisibilityCheck.clear(), this.checkMenuBarVisibility();
          }, os.MENU_BAR_VISIBILITY_CHECK_DELAY_MS);
        }
        checkMenuBarVisibility() {
          if (!this.tray) return;
          const e = ymt({
            bounds: this.tray.getBounds(),
            displays: FUe.getAllDisplays(),
            legacyVisibleDefault: Qpt.getUserDefault(zL, "string"),
            recreateAttempted: this.legacyHiddenRecreateAttempted
          });
          if (e.kind === "recreate") {
            this.logService.info(`[Tray] Menu bar icon hidden by legacy '${zL}' default; recreating`), this.legacyHiddenRecreateAttempted = !0, this.destroyTray(), this.initialize();
            return;
          }
          this.setMenuBarVisibility(e.visibility);
        }
        setMenuBarVisibility(e) {
          e !== this.menuBarVisibility && (this.logService.info(`[Tray] Menu bar visibility: ${this.menuBarVisibility} -> ${e}`), this.menuBarVisibility = e, this._onDidChangeMenuBarVisibility.fire(e));
        }
        async getMenuBarVisibility() {
          return q && this.tray && !this.menuBarVisibilityCheck.value && this.checkMenuBarVisibility(), this.menuBarVisibility;
        }
        async openMenuBarSettings() {
          q && (await Xpt.openExternal(f1e));
        }
        updateContextMenu() {
          this.tray && this.menuRebuildScheduler.schedule();
        }
        rebuildContextMenu() {
          if (!this.tray) return;
          const e = this.getContextMenuState();
          $s(e, this.renderedMenuState) || (this.renderedMenuState = e, this.tray.setContextMenu(this.createContextMenu(e)));
        }
        createComposerMenuItem(e, t) {
          return {
            id: e.statusIcon === "running" ? `tray-running-${e.composerId}` : `tray-composer-${e.composerId}`,
            label: e.name || t,
            toolTip: e.toolTip,
            icon: wpt(e.statusIcon),
            click: () => this.openComposerFromMenu(e, "tray.agent_opened")
          };
        }
        openComposerFromMenu(e, t) {
          this.trackEvent(t), this.sendMessageToWindow("vscode:openComposer", {
            composerId: e.composerId
          }, this.composerToWindow.get(e.composerId), this.composerToProfile.get(e.composerId), this.composerPreferGlass.get(e.composerId) ?? e.source !== "local");
        }
        getContextMenuState() {
          return this.hasLiveSession() ? {
            kind: "signed-in",
            newComposerActionLabel: this.currentView?.newComposerActionLabel ?? "New Agent",
            sections: this.currentView?.sections ?? [],
            overflowUnreadCount: px(this.currentView),
            hasAnyNotifications: this.hasAnyNotifications
          } : {
            kind: "signed-out"
          };
        }
        isAuthenticated() {
          return spt(this.applicationStorageMainService.get(Go, -1), this.applicationStorageMainService.get(Tb, -1));
        }
        hasRefreshToken() {
          const e = this.applicationStorageMainService.get(Tb, -1);
          return e !== void 0 && e.length > 0;
        }
        hasLiveSession() {
          return this.isAuthenticated() ? !0 : this.hasRefreshToken() && this.lastAcceptingAuthId !== void 0 && this.authenticationFence.accepts(this.lastAcceptingAuthId);
        }
        acceptsContributionIdentity(e) {
          if (this.authenticationFence.accepts(e)) return !0;
          const t = this.applicationStorageMainService.get(Go, -1);
          return !!((e === void 0 || e.length === 0) && Q1(t) === void 0 && this.hasRefreshToken() && this.lastAcceptingAuthId !== void 0 && this.authenticationFence.accepts(this.lastAcceptingAuthId));
        }
        onAuthenticationChange() {
          const e = this.applicationStorageMainService.get(Go, -1),
            t = this.hasRefreshToken(),
            n = this.isAuthenticated(),
            r = Q1(e) ?? null,
            s = !n && !t,
            i = s ? null : r ?? (t ? this.lastAcceptingAuthId ?? null : null),
            a = this.lastAcceptingAuthId,
            o = this.authenticationFence.updateIdentity(i);
          r !== null && !s && (this.lastAcceptingAuthId = r), (o || !n) && (this.cloudAuthorityKey = void 0), s && (this.lastAcceptingAuthId = void 0), (s || a !== void 0 && r !== null && a !== r) && this.clearAccountOwnedState(), this.renderedMenuState = void 0, this.hasLiveSession() && (this.flushDeferredContributions(), this.applyMergedSnapshot()), this.applyNotificationPresentation(), this.updateContextMenu(), this.scheduleSnapshotRefresh(!0), n && this.requestSnapshotRefresh("poll");
        }
        clearAccountOwnedState() {
          this.currentView = void 0, this.clearedUnreadFence.clear(), this.mainCloudConsecutiveFailures = 0, this.mainCloudRetryAfterUntilMs = void 0, this.contributionLedger.clear(), this.deferredContributions.clear(), this.clearMainCloudState(), this.composerToWindow.clear(), this.composerToProfile.clear(), this.composerPreferGlass.clear(), this.menuPreferGlass = !1, this.menuPresentationProfile = void 0, this.hasAnyNotifications = !1, this.dockBadgeEnabled = !0;
        }
        clearMainCloudState() {
          this.mainCloudState = OUe();
        }
        onTrayEngagement() {
          if (!this.isAuthenticated()) return;
          const e = this.currentView?.refresh;
          if (!e?.enableEngagement) return;
          const t = Date.now();
          t - this.lastEngagementRefreshAt < e.engagementThrottleMs || (this.lastEngagementRefreshAt = t, this.requestSnapshotRefresh("engagement"));
        }
        getResourcesRoot() {
          const e = mm.isPackaged ? L(mm.getAppPath(), "resources") : L(this.environmentMainService.appRoot, "resources");
          return this.logService.trace(`[Tray] Resources root: ${e}, isPackaged: ${mm.isPackaged}`), e;
        }
        findFirstExistingPath(e) {
          for (const t of e) if (Il(t)) return this.logService.trace(`[Tray] Using icon: ${t}`), t;
        }
        orderLinuxIconNamesByScale(e) {
          const t = FUe.getPrimaryDisplay().scaleFactor,
            n = t >= 1.75 ? [48, 32, 24, 22, 16] : t >= 1.25 ? [32, 24, 22, 16] : [24, 22, 16],
            r = [],
            s = i => {
              r.includes(i) || r.push(i);
            };
          for (const i of e) {
            const a = i.match(/^(.*?)(-(\d+))?(\.[^.]+)$/);
            if (a) {
              const o = a[1],
                l = a[4];
              for (const d of n) s(`${o}-${d}${l}`);
            }
            s(i);
          }
          return r;
        }
        getMacOSIconPath(e, t) {
          this.logService.info(`[Tray] getMacOSIconPath: hasNotifications: ${e}`);
          const r = (e ? os.ICON_PATHS.MACOS.NOTIFY : os.ICON_PATHS.MACOS.TEMPLATE).map(i => L(t, "darwin", i)),
            s = this.findFirstExistingPath(r);
          return s || (this.logService.warn(`[Tray] No macOS icon found. Tried: ${r.join(", ")}`), r[0]);
        }
        getWindowsIconPath(e, t) {
          const n = !_b.shouldUseDarkColors;
          let r;
          e ? r = n ? os.ICON_PATHS.WINDOWS.NOTIFY : os.ICON_PATHS.WINDOWS.NOTIFY_DARK : r = n ? os.ICON_PATHS.WINDOWS.TEMPLATE : os.ICON_PATHS.WINDOWS.TEMPLATE_DARK;
          const s = L(t, r);
          if (Il(s)) return this.logService.trace(`[Tray] Using Windows icon: ${s} (light mode: ${n})`), s;
          const i = L(t, "win32", "code.ico");
          return Il(i) ? (this.logService.warn(`[Tray] Using fallback Windows icon: ${i}. Consider adding tray-specific icons.`), i) : (this.logService.error(`[Tray] No Windows icon found at: ${s}`), s);
        }
        getLinuxIconPath(e, t) {
          const n = !_b.shouldUseDarkColors;
          let r;
          e ? r = n ? os.ICON_PATHS.LINUX.NOTIFY : os.ICON_PATHS.LINUX.NOTIFY_DARK : r = n ? os.ICON_PATHS.LINUX.TEMPLATE : os.ICON_PATHS.LINUX.TEMPLATE_DARK;
          const i = this.orderLinuxIconNamesByScale(r).map(o => L(t, "linux", o)),
            a = this.findFirstExistingPath(i);
          if (!a) {
            const o = L(t, "linux", "code.png");
            return Il(o) ? (this.logService.warn(`[Tray] Using fallback Linux icon: ${o}. Consider adding tray-specific icons.`), o) : (this.logService.warn(`[Tray] No Linux icon found. Tried: ${i.join(", ")} (light mode: ${n})`), i[0]);
          }
          return this.logService.trace(`[Tray] Using Linux icon (light mode: ${n})`), a;
        }
        getIconPath(e) {
          const t = this.getResourcesRoot();
          return q ? this.getMacOSIconPath(e, t) : ee ? this.getWindowsIconPath(e, t) : this.getLinuxIconPath(e, t);
        }
        async sendMessageToWindow(e, t, n, r, s = !1) {
          try {
            const i = this.windowsMainService.getWindows();
            if (n !== void 0) {
              const d = i.find(u => u.id === n);
              if (d) {
                d.sendWhenReady(e, Ae.None, t), d.focus();
                return;
              }
              this.logService.warn(`TrayMainService: Target window ${n} not found, using fallback`);
            }
            const a = d => r === void 0 || d.config?.profiles.profile.id === r.id,
              l = i.find(d => d.config?.glass === !0 === s && a(d)) ?? (s ? void 0 : i.find(a) ?? i[0]);
            if (l) l.sendWhenReady(e, Ae.None, t), l.focus();else {
              const d = s ? await this.windowsMainService.open({
                context: 2,
                cli: {
                  _: [],
                  glass: !0
                },
                forceProfile: r?.name
              }) : await this.windowsMainService.openEmptyWindow({
                context: 2
              }, {
                forceProfile: r?.name
              });
              d.length > 0 && setTimeout(() => {
                try {
                  d[0].sendWhenReady(e, Ae.None, t);
                } catch (u) {
                  this.logService.error(`TrayMainService: Failed to send message '${e}' to window`, u);
                }
              }, os.WINDOW_READY_DELAY_MS);
            }
          } catch (i) {
            this.logService.error("TrayMainService: Error during window message handling", i);
          }
        }
        sendMessageToAllWindows(e, t) {
          try {
            const n = this.windowsMainService.getWindows();
            for (const r of n) try {
              r.sendWhenReady(e, Ae.None, t);
            } catch (s) {
              this.logService.error(`TrayMainService: Failed to broadcast message '${e}' to window ${r.id}`, s);
            }
          } catch (n) {
            this.logService.error(`TrayMainService: Error broadcasting message '${e}'`, n);
          }
        }
        getVisibleSnapshotWindows() {
          return this.windowsMainService.getWindows().filter(e => e.win?.isVisible() === !0);
        }
        getCloudRefreshPlan(e) {
          const t = this.windowsMainService.getLastActiveWindow()?.id,
            n = this.windowsMainService.getFocusedWindow()?.id,
            r = this.getContributionRecords();
          return tpt({
            mainProcessCloudRefreshEnabled: LUe(r, this.applicationStorageMainService.getBoolean(Sx, -1, !1)),
            reason: e,
            windows: this.windowsMainService.getWindows().map(s => ({
              id: s.id,
              isVisible: s.win?.isVisible() === !0,
              isGlass: s.config?.glass === !0,
              isLastActive: s.id === t,
              rendererHasFocus: s.id === n
            }))
          });
        }
        requestSnapshotRefresh(e) {
          if (!(!this.tray || !this.isAuthenticated())) try {
            const t = this.windowsMainService.getWindows();
            this.reconcileCloudAuthority() && this.applyMergedSnapshot();
            const n = this.getCloudRefreshPlan(e);
            this.getVisibleSnapshotWindows().length === 0 && (this.refreshWhenWindowReady = !0);
            for (const r of t) {
              const s = {
                reason: e,
                isCloudRefreshTarget: n.kind === "renderer" && n.windowId === r.id
              };
              r.sendWhenReady("vscode:trayRequestRefresh", Ae.None, s);
            }
            this.logService.trace(`[Tray] Refreshing ${t.length} renderer contributions with ${n.kind} cloud owner (reason: ${e})`), n.kind === "main" ? this.refreshCloudProjection(e) : (this.mainCloudConsecutiveFailures = 0, this.mainCloudRetryAfterUntilMs = void 0);
          } catch (t) {
            this.logService.error("TrayMainService: Failed to request contribution refresh", t);
          } finally {
            this.scheduleSnapshotRefresh(!0);
          }
        }
        async refreshCloudProjection(e) {
          await this.cloudRefreshQueue.queue(async () => {
            this.tray && this.isAuthenticated() && (await this.doRefreshCloudProjection(e));
          });
        }
        async doRefreshCloudProjection(e) {
          try {
            await this.applicationStorageMainService.whenReady;
            const t = this.mainCloudRetryAfterRemainingMs();
            if (t !== void 0 && t > 0) {
              this.logService.trace(`[Tray] Main cloud refresh (${e}) held ${t}ms by a server rate limit`);
              return;
            }
            const n = this.getCloudRefreshPlan("poll");
            if (n.kind !== "main") {
              n.kind === "renderer" && this.requestSnapshotRefresh("poll");
              return;
            }
            const r = this.getContributionRecords(),
              s = mb(r);
            if (s.length === 0) return;
            const i = this.cloudAuthorityKey,
              a = this.applicationStorageMainService.get(Go, -1),
              o = this.environmentMainService.args["test-backend-url"],
              l = await xpt({
                accessToken: a,
                backendUrl: typeof o == "string" ? o : void 0,
                machineId: this.stateService.getItem(Ud),
                macMachineId: this.stateService.getItem(xd),
                clientVersion: this.productService.version,
                discoveryScopes: s,
                knownComposerIds: qpt(r, this.mainCloudState)
              }),
              d = this.mainCloudConsecutiveFailures > 0 || this.mainCloudRetryAfterUntilMs !== void 0;
            if (this.mainCloudConsecutiveFailures = 0, this.mainCloudRetryAfterUntilMs = void 0, d && this.scheduleSnapshotRefresh(!0), i !== this.cloudAuthorityKey || i !== this.getCloudAuthorityKey() || this.getCloudRefreshPlan("poll").kind !== "main") {
              this.requestSnapshotRefresh("poll");
              return;
            }
            if (l.kind === "unavailable") {
              this.logService.trace(`[Tray] Main cloud refresh (${e}) skipped without a usable token`);
              return;
            }
            this.mainCloudState = Kpt(this.mainCloudState, l);
            for (const u of this.mainCloudState.composers) u.isUnread && !this.mainCloudState.readAtByComposerId.has(u.composerId) && this.clearedUnreadFence.delete(u.composerId);
            this.logService.trace(`[Tray] Main cloud refresh (${e}) applied ${l.composers.length} composers`), this.applyMergedSnapshot();
          } catch (t) {
            this.mainCloudConsecutiveFailures += 1;
            const n = Fpt(t);
            n !== void 0 && (this.mainCloudRetryAfterUntilMs = Date.now() + n), this.logService.warn(`[Tray] Main cloud refresh (${e}) failed (${this.mainCloudConsecutiveFailures} consecutive)`, t), this.scheduleSnapshotRefresh(!0);
          }
        }
        mainCloudRetryAfterRemainingMs() {
          if (this.mainCloudRetryAfterUntilMs !== void 0) return Math.max(0, this.mainCloudRetryAfterUntilMs - Date.now());
        }
        scheduleSnapshotRefresh(e = !1) {
          if (!this.tray || !this.isAuthenticated()) {
            this.refreshTimer.clear(), this.scheduledRefreshIntervalMs = void 0;
            return;
          }
          const t = this.currentView;
          if (!t?.refresh.enablePoll) {
            this.refreshTimer.clear(), this.scheduledRefreshIntervalMs = void 0;
            return;
          }
          const n = t.sections.length === 0 ? t.refresh.emptyIntervalMs : t.hasRunningAgents ? t.refresh.activeIntervalMs : t.refresh.idleIntervalMs,
            r = npt({
              baseIntervalMs: n,
              consecutiveFailures: this.mainCloudConsecutiveFailures,
              retryAfterMs: this.mainCloudRetryAfterRemainingMs()
            });
          !e && this.refreshTimer.value && this.scheduledRefreshIntervalMs === r || (this.scheduledRefreshIntervalMs = r, this.refreshTimer.value = Wn(() => {
            this.refreshTimer.clear(), this.scheduledRefreshIntervalMs = void 0, this.onSnapshotRefreshTick();
          }, r));
        }
        onSnapshotRefreshTick() {
          this.requestSnapshotRefresh("poll");
        }
        focusOrOpenWindow() {
          try {
            const e = this.windowsMainService.getFocusedWindow() ?? this.windowsMainService.getLastActiveWindow();
            e ? e.focus() : this.windowsMainService.openEmptyWindow({
              context: 2
            });
          } catch (e) {
            this.logService.error("TrayMainService: Error during window focus", e);
          }
        }
        trackEvent(e) {
          try {
            const t = this.windowsMainService.getFocusedWindow() ?? this.windowsMainService.getLastActiveWindow();
            t && t.sendWhenReady("vscode:trayAnalytics", Ae.None, {
              eventName: e
            });
          } catch {}
        }
        createContextMenu(e) {
          const t = [];
          switch (e.kind) {
            case "signed-out":
              t.push({
                label: "Log In",
                click: () => {
                  this.trackEvent("tray.log_in_clicked"), this.sendMessageToWindow("vscode:trayLogIn", {});
                }
              }), t.push({
                label: "Sign Up",
                click: () => {
                  this.trackEvent("tray.sign_up_clicked"), this.sendMessageToWindow("vscode:traySignUp", {});
                }
              });
              break;
            case "signed-in":
              {
                if (e.sections.length > 0) {
                  for (const [n, r] of e.sections.entries()) n > 0 && t.push({
                    type: "separator"
                  }), t.push({
                    id: `tray-section-${r.id}`,
                    label: r.label,
                    enabled: !1
                  }), r.items.forEach((s, i) => {
                    t.push(this.createComposerMenuItem(s, `Agent ${i + 1}`));
                  });
                  e.overflowUnreadCount > 0 && t.push({
                    label: oUe(e.overflowUnreadCount),
                    click: () => {
                      this.trackEvent("tray.more_unread_clicked"), this.focusOrOpenWindow();
                    }
                  });
                } else t.push({
                  label: "No recent agents",
                  enabled: !1
                });
                t.push({
                  type: "separator"
                }), t.push({
                  label: e.newComposerActionLabel,
                  click: () => {
                    this.trackEvent("tray.new_agent_clicked"), this.sendMessageToWindow("vscode:createNewComposer", {}, void 0, this.menuPresentationProfile, this.menuPreferGlass);
                  }
                }), t.push({
                  label: "Clear All Notifications",
                  enabled: e.hasAnyNotifications,
                  click: () => {
                    this.trackEvent("tray.clear_all_notifications_clicked"), this.clearAllNotifications();
                  }
                });
                break;
              }
            default:
              return e;
          }
          return t.push({
            type: "separator"
          }), t.push({
            label: "Open Cursor",
            click: () => {
              this.trackEvent("tray.open_cursor_clicked"), this.focusOrOpenWindow();
            }
          }), t.push({
            label: "Settings",
            click: () => {
              this.trackEvent("tray.settings_opened"), this.sendMessageToWindow("vscode:openSettings", {}, void 0, this.menuPresentationProfile, this.menuPreferGlass);
            }
          }), t.push({
            label: "Quit",
            click: () => {
              mm.quit();
            }
          }), UUe.buildFromTemplate(t);
        }
        async clearAllNotifications() {
          const e = new Set(this.currentView?.notificationStates.filter(d => d.hasNotification).map(d => d.composerId) ?? []);
          for (const d of this.currentView?.sections ?? []) for (const u of d.items) (u.hasNotification || u.statusIcon === "unread") && e.add(u.composerId);
          const t = this.mainCloudState.composers.filter(d => d.isUnread || e.has(d.composerId)).map(d => d.composerId),
            n = new Map((this.currentView?.notificationStates ?? []).map(d => [d.composerId, d])),
            r = new Map();
          for (const d of this.currentView?.sections ?? []) for (const u of d.items) r.set(u.composerId, u.agentUpdatedAt);
          const s = this.windowsMainService.getWindows().map(d => d.id);
          for (const d of new Set([...e, ...t])) {
            const u = n.get(d);
            this.clearedUnreadFence.set(d, {
              agentUpdatedAt: Math.max(u?.agentUpdatedAt ?? 0, r.get(d) ?? 0),
              notificationRevision: u?.notificationRevision ?? 0,
              pendingAckWindowIds: new Set(s)
            });
          }
          if (this.contributionLedger.clearNotifications(), t.length > 0 && (this.mainCloudState = zpt(this.mainCloudState, new Set(t), Date.now())), this.applyMergedSnapshot(), this.sendMessageToAllWindows("vscode:clearAllNotifications", {}), await this.applicationStorageMainService.whenReady, t.length === 0) return;
          const i = this.cloudAuthorityKey,
            a = this.getContributionRecords(),
            o = this.applicationStorageMainService.get(Go, -1),
            l = mb(a);
          if (l.length !== 0) try {
            const d = this.environmentMainService.args["test-backend-url"],
              u = await Wpt({
                accessToken: o,
                backendUrl: typeof d == "string" ? d : void 0,
                machineId: this.stateService.getItem(Ud),
                macMachineId: this.stateService.getItem(xd),
                clientVersion: this.productService.version,
                discoveryScopes: l,
                composerIds: t
              });
            if (i !== this.cloudAuthorityKey || i !== this.getCloudAuthorityKey()) return;
            u || this.requestSnapshotRefresh("poll");
          } catch (d) {
            this.logService.warn("[Tray] Failed to clear cloud notifications", d), i === this.cloudAuthorityKey && i === this.getCloudAuthorityKey() && this.requestSnapshotRefresh("poll");
          }
        }
        toggleWindowVisibility() {
          const e = this.windowsMainService.getFocusedWindow() ?? this.windowsMainService.getLastActiveWindow();
          if (!e) this.windowsMainService.openEmptyWindow({
            context: 2
          });else {
            const t = e;
            t.win && (t.win.isVisible() ? t.win.hide() : (t.win.show(), t.focus()));
          }
        }
        updateIcon() {
          if (this.tray) try {
            const e = this.getIconPath(this.hasLiveSession() && this.hasAnyNotifications);
            if (!Il(e)) {
              this.logService.error(`TrayMainService: Icon not found at path: ${e}`);
              const n = this.getIconPath(!1);
              if (!Il(n)) {
                this.logService.error(`TrayMainService: Fallback icon also not found: ${n}`);
                return;
              }
            }
            const t = xUe.createFromPath(e);
            q && t.setTemplateImage(!0), this.tray.setImage(t);
          } catch (e) {
            this.logService.error("TrayMainService: Error updating icon", e);
          }
        }
        updateTooltip(e) {
          if (this.tray) try {
            this.tray.setToolTip(e);
          } catch (t) {
            this.logService.error("TrayMainService: Error updating tooltip", t);
          }
        }
        async updateSnapshot(e, t) {
          if (!this.windowsMainService.getWindows().some(n => n.id === e)) {
            this.logService.trace(`[Tray] Ignoring contribution from closed window ${e}`);
            return;
          }
          if (!this.acceptsContributionIdentity(t.authenticationIdentity)) {
            this.authenticationFence.isPending() ? this.deferredContributions.set(e, t) : this.logService.trace("[Tray] Ignoring contribution for a stale authentication identity");
            return;
          }
          this.deferredContributions.delete(e), this.contributionLedger.update(e, this.scrubClearedUnreadContribution(t, {
            ackWindowId: e
          })), this.applicationStorageMainService.store(Sx, LUe(this.getContributionRecords(), t.mainProcessCloudRefreshEnabled), -1, 1), this.onContributionLedgerChanged();
        }
        getContributionRecords() {
          return this.contributionLedger.records();
        }
        flushDeferredContributions() {
          const e = new Set(this.windowsMainService.getWindows().map(t => t.id));
          for (const [t, n] of [...this.deferredContributions]) {
            if (!e.has(t)) {
              this.deferredContributions.delete(t);
              continue;
            }
            if (!this.acceptsContributionIdentity(n.authenticationIdentity)) {
              this.authenticationFence.isPending() || this.deferredContributions.delete(t);
              continue;
            }
            this.deferredContributions.delete(t), this.contributionLedger.update(t, this.scrubClearedUnreadContribution(n, {
              ackWindowId: t
            }));
          }
        }
        acknowledgeClearedUnread(e, t) {
          const n = this.clearedUnreadFence.get(e);
          n && (n.pendingAckWindowIds.delete(t), n.pendingAckWindowIds.size === 0 && this.clearedUnreadFence.delete(e));
        }
        scrubClearedUnreadContribution(e, t) {
          if (this.clearedUnreadFence.size === 0) return e;
          let n = !1;
          const r = new Set(),
            s = e.notificationStates.map(a => {
              const o = this.clearedUnreadFence.get(a.composerId);
              return !o || !a.hasNotification ? a : a.agentUpdatedAt > o.agentUpdatedAt || a.notificationRevision > o.notificationRevision ? (this.clearedUnreadFence.delete(a.composerId), a) : (r.add(a.composerId), n = !0, {
                ...a,
                hasNotification: !1
              });
            }),
            i = e.sections.map(a => ({
              ...a,
              items: a.items.map(o => {
                const l = this.clearedUnreadFence.get(o.composerId);
                return !l || !o.hasNotification && o.statusIcon !== "unread" ? o : o.agentUpdatedAt > l.agentUpdatedAt ? (this.clearedUnreadFence.delete(o.composerId), o) : (r.add(o.composerId), n = !0, {
                  ...o,
                  hasNotification: !1,
                  statusIcon: o.statusIcon === "unread" ? "seen" : o.statusIcon
                });
              })
            }));
          if (t?.ackWindowId !== void 0) for (const a of [...this.clearedUnreadFence.keys()]) r.has(a) || this.acknowledgeClearedUnread(a, t.ackWindowId);
          return n ? {
            ...e,
            sections: i,
            notificationStates: s
          } : e;
        }
        applyMergedSnapshot() {
          const e = this.hasAnyNotifications,
            t = this.getContributionRecords().map(o => ({
              ...o,
              contribution: this.scrubClearedUnreadContribution(o.contribution)
            })),
            n = dpt({
              records: t,
              cloudComposers: this.mainCloudState.composers,
              missingCloudComposerIds: this.mainCloudState.missingComposerIds,
              admittedCloudComposerIds: this.mainCloudState.admittedComposerIds,
              cloudReadAtByComposerId: this.mainCloudState.readAtByComposerId
            }),
            r = n.view.notificationStates.map(o => o.hasNotification && this.clearedUnreadFence.has(o.composerId) ? {
              ...o,
              hasNotification: !1
            } : o),
            s = n.view.sections.map(o => ({
              ...o,
              items: o.items.map(l => !this.clearedUnreadFence.has(l.composerId) || !l.hasNotification && l.statusIcon !== "unread" ? l : {
                ...l,
                hasNotification: !1,
                statusIcon: l.statusIcon === "unread" ? "seen" : l.statusIcon
              })
            }));
          this.currentView = {
            ...n.view,
            sections: s,
            notificationStates: r
          }, this.hasAnyNotifications = aUe(this.currentView) > 0, this.composerToWindow = new Map(n.ownerWindowByComposerId), this.composerToProfile = new Map(n.profileByComposerId), this.composerPreferGlass = new Map(n.preferGlassByComposerId);
          const i = t.filter(o => o.ownerWindowId !== void 0),
            a = mx(i.length > 0 ? i : t);
          this.menuPreferGlass = a ? Ba(a.contribution.producerId) : !1, this.menuPresentationProfile = a ? {
            id: a.contribution.profileId,
            name: a.contribution.profileName
          } : void 0, this.dockBadgeEnabled = a?.contribution.systemNotificationsEnabled ?? !0, this.applyNotificationPresentation({
            skipIcon: e === this.hasAnyNotifications
          }), this.updateContextMenu(), this.scheduleSnapshotRefresh();
        }
        getCloudAuthorityKey() {
          const e = this.applicationStorageMainService.get(Go, -1);
          return `${Q1(e) ?? ""}\0${Hpt(this.getContributionRecords())}`;
        }
        reconcileCloudAuthority() {
          const e = this.getCloudAuthorityKey();
          if (e === this.cloudAuthorityKey) return !1;
          const t = this.cloudAuthorityKey !== void 0;
          return this.cloudAuthorityKey = e, t && (mb(this.getContributionRecords()).length === 0 ? this.mainCloudState = {
            composers: [],
            missingComposerIds: this.mainCloudState.missingComposerIds,
            admittedComposerIds: new Set(),
            readAtByComposerId: this.mainCloudState.readAtByComposerId
          } : this.clearMainCloudState()), !0;
        }
        onContributionLedgerChanged() {
          const e = this.reconcileCloudAuthority();
          this.applyMergedSnapshot(), e && this.tray && this.isAuthenticated() && this.requestSnapshotRefresh("poll");
        }
        applyNotificationPresentation(e) {
          const t = this.hasLiveSession(),
            n = t ? aUe(this.currentView) : 0;
          e?.skipIcon !== !0 && this.updateIcon();
          const r = this.productService.nameShort || "Cursor";
          this.updateTooltip(n > 0 ? `${r} (${n})` : r), q && this.tray && this.tray.setTitle(n > 0 ? ` ${n}` : ""), this.updateDockBadge(n), this.dockMenu?.setUnreadAgents(t ? v1e(this.currentView) : [], t ? px(this.currentView) : 0);
        }
        updateDockBadge(e) {
          this.systemNotificationService.setBadgeCount(this.dockBadgeEnabled ? e : 0).catch(t => this.logService.error("TrayMainService: Error updating dock badge", t));
        }
        onWindowClosed(e) {
          for (const t of [...this.clearedUnreadFence.keys()]) this.acknowledgeClearedUnread(t, e);
          this.contributionLedger.removeWindow(e) && (this.getVisibleSnapshotWindows().length === 0 && (this.refreshWhenWindowReady = !0), this.onContributionLedgerChanged());
        }
        async setEnabled(e) {
          e ? this.tray || this.initialize() : (this.destroyTray(), this.setMenuBarVisibility("unknown"));
        }
        destroyTray() {
          this.menuBarVisibilityCheck.clear(), this.menuRebuildScheduler.cancel(), this.refreshTimer.clear(), this.scheduledRefreshIntervalMs = void 0, this.renderedMenuState = void 0, this.tray && (this.tray.destroy(), this.tray = void 0);
        }
        dispose() {
          this.destroyTray(), super.dispose();
        }
      }, kb = W([w(0, ft), w(1, Z), w(2, dt), w(3, je), w(4, Qe), w(5, vn), w(6, js), w(7, _r), w(8, Qf), w(9, Fu)], kb);
    }
  }),
  Sb,
  eht,
  tht = g({
    "tray.js"() {
      "use strict";

      p(), ne(), Sb = Q("trayMainService"), eht = $3e("trayService");
    }
  });