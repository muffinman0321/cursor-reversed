var h1,
  ul,
  BZe = g({
    "menubar.js"() {
      "use strict";

      p(), le(), Nt(), Ta(), oe(), Se(), Le(), fh(), ot(), ze(), Vt(), te(), FZe(), qi(), ht(), Cr(), Po(), Fi(), gt(), Wu(), j(), Xge(), h1 = "menu", ul = class extends Y {
        constructor(e, t, n, r, s, i, a, o, l, d, u, m) {
          super(), this.updateService = e, this.configurationService = t, this.windowsMainService = n, this.environmentMainService = r, this.workspacesHistoryMainService = s, this.stateService = i, this.lifecycleMainService = a, this.logService = o, this.nativeHostMainService = l, this.productService = d, this.auxiliaryWindowsMainService = u, this.fallbackHandlersProvider = m, this.fallbackMenuHandlers = Object.create(null), this.menuUpdater = new Br(() => this.doUpdateMenu(), 0), this.menuGC = new Br(() => {
            this.oldMenus = [];
          }, 1e4), this.menubarMenus = Object.create(null), this.keybindings = Object.create(null), (q || Ec(t)) && this.restoreCachedMenubarData(), this.addFallbackHandlers(), this.closedLastWindow = !1, this.noActiveMainWindow = !1, this.focusedWindowIsGlass = !1, this.oldMenus = [], this.install(), this.registerListeners();
        }
        restoreCachedMenubarData() {
          const e = this.stateService.getItem(ul.lastKnownMenubarStorageKey);
          e && (e.menus && (this.menubarMenus = e.menus), e.keybindings && (this.keybindings = e.keybindings));
        }
        addFallbackHandlers() {
          this.fallbackMenuHandlers["workbench.action.files.newUntitledFile"] = (n, r, s) => {
            this.runActionInRenderer({
              type: "commandId",
              commandId: "workbench.action.files.newUntitledFile"
            }) || this.windowsMainService.openEmptyWindow({
              context: 2,
              contextWindowId: r?.id
            });
          }, this.fallbackMenuHandlers["workbench.action.newWindow"] = (n, r, s) => this.windowsMainService.openEmptyWindow({
            context: 2,
            contextWindowId: r?.id
          }), this.fallbackMenuHandlers["workbench.action.files.openFileFolder"] = (n, r, s) => this.nativeHostMainService.pickFileFolderAndOpen(void 0, {
            forceNewWindow: this.isOptionClick(s),
            telemetryExtraData: {
              from: h1
            }
          }), this.fallbackMenuHandlers["workbench.action.files.openFolder"] = (n, r, s) => this.nativeHostMainService.pickFolderAndOpen(void 0, {
            forceNewWindow: this.isOptionClick(s),
            telemetryExtraData: {
              from: h1
            }
          }), this.fallbackMenuHandlers["workbench.action.openWorkspace"] = (n, r, s) => this.nativeHostMainService.pickWorkspaceAndOpen(void 0, {
            forceNewWindow: this.isOptionClick(s),
            telemetryExtraData: {
              from: h1
            }
          }), Object.assign(this.fallbackMenuHandlers, this.fallbackHandlersProvider.createHandlers()), this.fallbackMenuHandlers["workbench.action.clearRecentFiles"] = () => this.workspacesHistoryMainService.clearRecentlyOpened({
            confirm: !0
          });
          const e = this.productService.reportIssueUrl;
          if (e) {
            const n = () => this.openUrl(e);
            this.fallbackMenuHandlers["workbench.action.openIssueReporter"] = n, this.fallbackMenuHandlers["aiFeedback.action.open"] = n;
          }
          const t = this.productService.licenseUrl;
          t && (this.fallbackMenuHandlers["workbench.action.openLicenseUrl"] = () => {
            if (As) {
              const n = t.indexOf("?") > 0 ? "&" : "?";
              this.openUrl(`${t}${n}lang=${As}`);
            } else this.openUrl(t);
          });
        }
        registerListeners() {
          this._register(this.lifecycleMainService.onWillShutdown(() => this.willShutdown = !0)), this._register(this.windowsMainService.onDidChangeWindowsCount(e => this.onDidChangeWindowsCount(e))), this._register(this.nativeHostMainService.onDidBlurMainWindow(() => this.onDidChangeWindowFocus())), this._register(this.nativeHostMainService.onDidFocusMainWindow(() => this.onDidChangeWindowFocus()));
        }
        get currentEnableMenuBarMnemonics() {
          return !1;
        }
        get currentEnableNativeTabs() {
          return _k(this.configurationService.getValue("window"), {
            isGlassWindow: this.focusedWindowIsGlass
          });
        }
        updateMenu(e, t) {
          this.menubarMenus = e.menus, this.keybindings = e.keybindings, this.stateService.setItem(ul.lastKnownMenubarStorageKey, e), this.scheduleUpdateMenu();
        }
        scheduleUpdateMenu() {
          this.menuUpdater.schedule();
        }
        doUpdateMenu() {
          this.willShutdown || setTimeout(() => {
            this.willShutdown || this.install();
          }, 10);
        }
        onDidChangeWindowsCount(e) {
          q && (e.oldCount === 0 && e.newCount > 0 || e.oldCount > 0 && e.newCount === 0) && (this.closedLastWindow = e.newCount === 0, this.scheduleUpdateMenu());
        }
        onDidChangeWindowFocus() {
          q && (this.refreshFocusDerivedState(), this.scheduleUpdateMenu());
        }
        refreshFocusDerivedState() {
          const e = p1.getFocusedWindow();
          if (this.noActiveMainWindow = !e || !!this.auxiliaryWindowsMainService.getWindowByWebContents(e.webContents), e) {
            const t = this.windowsMainService.getWindowById(e.id);
            this.focusedWindowIsGlass = t?.config?.glass === !0;
          } else this.focusedWindowIsGlass = !1;
        }
        install() {
          const e = Vn.getApplicationMenu();
          if (e && this.oldMenus.push(e), this.refreshFocusDerivedState(), Object.keys(this.menubarMenus).length === 0) {
            this.doSetApplicationMenu(q ? new Vn() : null);
            return;
          }
          const t = new Vn();
          let n;
          if (q) {
            const s = new Vn();
            n = new bt({
              label: this.productService.nameShort,
              submenu: s
            }), this.setMacApplicationMenu(s), t.append(n);
          }
          if (this.shouldDrawMenu("File")) {
            const s = new Vn(),
              i = new bt({
                label: this.mnemonicLabel(E(2121, null)),
                submenu: s
              });
            this.setMenuById(s, "File"), t.append(i);
          }
          if (this.shouldDrawMenu("Edit")) {
            const s = new Vn(),
              i = new bt({
                label: this.mnemonicLabel(E(2122, null)),
                submenu: s
              });
            this.setMenuById(s, "Edit"), t.append(i);
          }
          if (this.shouldDrawMenu("Selection")) {
            const s = new Vn(),
              i = new bt({
                label: this.mnemonicLabel(E(2123, null)),
                submenu: s
              });
            this.setMenuById(s, "Selection"), t.append(i);
          }
          if (this.shouldDrawMenu("View")) {
            const s = new Vn(),
              i = new bt({
                label: this.mnemonicLabel(E(2124, null)),
                submenu: s
              });
            this.setMenuById(s, "View"), t.append(i);
          }
          if (this.shouldDrawMenu("Go")) {
            const s = new Vn(),
              i = new bt({
                label: this.mnemonicLabel(E(2125, null)),
                submenu: s
              });
            this.setMenuById(s, "Go"), t.append(i);
          }
          if (this.shouldDrawMenu("Run")) {
            const s = new Vn(),
              i = new bt({
                label: this.mnemonicLabel(E(2126, null)),
                submenu: s
              });
            this.setMenuById(s, "Run"), t.append(i);
          }
          if (this.shouldDrawMenu("Terminal")) {
            const s = new Vn(),
              i = new bt({
                label: this.mnemonicLabel(E(2127, null)),
                submenu: s
              });
            this.setMenuById(s, "Terminal"), t.append(i);
          }
          let r;
          if (this.shouldDrawMenu("Window")) {
            const s = new Vn();
            r = new bt({
              label: this.mnemonicLabel(E(2128, null)),
              submenu: s,
              role: "window"
            }), this.setMacWindowMenu(s);
          }
          if (r && t.append(r), this.shouldDrawMenu("Help")) {
            const s = new Vn();
            this.setMenuById(s, "Help");
            const i = new bt({
              label: this.mnemonicLabel(E(2129, null)),
              submenu: s,
              role: "help"
            });
            t.append(i);
          }
          t.items && t.items.length > 0 ? this.doSetApplicationMenu(t) : this.doSetApplicationMenu(null), this.menuGC.schedule();
        }
        doSetApplicationMenu(e) {
          if (Vn.setApplicationMenu(e), e) for (const t of this.auxiliaryWindowsMainService.getWindows()) t.win?.setMenu(null);
        }
        setMacApplicationMenu(e) {
          const t = this.createMenuItem(E(2130, null, this.productService.nameLong), "workbench.action.showAboutDialog"),
            n = this.getUpdateMenuItems();
          let r;
          if (this.shouldDrawMenu("Preferences")) {
            const f = new Vn();
            this.setMenuById(f, "Preferences"), r = new bt({
              label: this.mnemonicLabel(E(2131, null)),
              submenu: f
            });
          }
          const s = new Vn(),
            i = new bt({
              label: E(2132, null),
              role: "services",
              submenu: s
            }),
            a = new bt({
              label: E(2133, null, this.productService.nameLong),
              role: "hide",
              accelerator: "Command+H"
            }),
            o = new bt({
              label: E(2134, null),
              role: "hideOthers",
              accelerator: "Command+Alt+H"
            }),
            l = new bt({
              label: E(2135, null),
              role: "unhide"
            }),
            d = this.likeAction("workbench.action.quit", {
              label: E(2136, null, this.productService.nameLong),
              click: async (f, v, T) => {
                const S = this.windowsMainService.getLastActiveWindow();
                (this.windowsMainService.getWindowCount() === 0 || p1.getFocusedWindow() || S?.win?.isMinimized()) && (await this.confirmBeforeQuit(T)) && this.nativeHostMainService.quit(void 0);
              }
            });
          this.windowsMainService.getWindowCount() === 0 && !d.accelerator && (d.accelerator = "Command+Q");
          const u = new bt(d),
            m = [t];
          if (m.push(...n), r) m.push(sa(), r);else if (this.focusedWindowIsGlass) {
            const f = this.menubarMenus.GlassMacApplication,
              v = f?.items?.length ? f.items : [];
            if (v.length > 0) {
              m.push(sa());
              for (const T of v) zge(T) && m.push(this.createMenuItem(T.label, T.id));
            }
          }
          m.push(sa(), i, sa(), a, o, l, sa(), u), m.forEach(f => e.append(f));
        }
        async confirmBeforeQuit(e) {
          if (this.windowsMainService.getWindowCount() === 0) return !0;
          const t = this.configurationService.getValue("window.confirmBeforeClose");
          if (t === "always" || t === "keyboardOnly" && this.isKeyboardEvent(e)) {
            const {
              response: n
            } = await this.nativeHostMainService.showMessageBox(this.windowsMainService.getFocusedWindow()?.id, {
              type: "question",
              buttons: [E(2137, null), E(2138, null)],
              message: E(2139, null)
            });
            return n === 0;
          }
          return !0;
        }
        shouldDrawMenu(e) {
          if (!q && !Ec(this.configurationService)) return !1;
          if (this.focusedWindowIsGlass) {
            if (q && e === "Window") {
              const n = this.windowsMainService.getWindowCount();
              return n === 0 && this.closedLastWindow || n > 0;
            }
            if (this.menubarMenus.Window) return !1;
            const t = this.menubarMenus[e];
            return !!t && t.items.length > 0;
          }
          switch (e) {
            case "File":
            case "Help":
              if (q) return this.windowsMainService.getWindowCount() === 0 && this.closedLastWindow || this.windowsMainService.getWindowCount() > 0 && this.noActiveMainWindow || !!this.menubarMenus && !!this.menubarMenus[e];
            case "Window":
              if (q) return this.windowsMainService.getWindowCount() === 0 && this.closedLastWindow || this.windowsMainService.getWindowCount() > 0 && this.noActiveMainWindow || !!this.menubarMenus;
            default:
              return this.windowsMainService.getWindowCount() > 0 && !!this.menubarMenus && !!this.menubarMenus[e];
          }
        }
        setMenu(e, t) {
          t.forEach(n => {
            if (qge(n)) e.append(sa());else if (Hge(n)) {
              const r = new Vn(),
                s = new bt({
                  label: this.mnemonicLabel(n.label),
                  submenu: r
                });
              this.setMenu(r, n.submenu.items), e.append(s);
            } else Kge(n) ? e.append(this.createOpenRecentMenuItem(n)) : zge(n) && (n.id === "workbench.action.showAboutDialog" && this.insertCheckForUpdatesItems(e), q ? this.windowsMainService.getWindowCount() === 0 && this.closedLastWindow || this.windowsMainService.getWindowCount() > 0 && this.noActiveMainWindow ? this.fallbackMenuHandlers[n.id] ? e.append(new bt(this.likeAction(n.id, {
              label: this.mnemonicLabel(n.label),
              click: this.fallbackMenuHandlers[n.id]
            }))) : e.append(this.createMenuItem(n.label, n.id, !1, n.checked)) : e.append(this.createMenuItem(n.label, n.id, n.enabled !== !1, !!n.checked)) : e.append(this.createMenuItem(n.label, n.id, n.enabled !== !1, !!n.checked)));
          });
        }
        setMenuById(e, t) {
          const r = t === "File" && q && this.windowsMainService.getWindowCount() === 0 && this.closedLastWindow ? this.menubarMenus[Yge] ?? this.menubarMenus[t] : this.menubarMenus[t];
          r && this.setMenu(e, r.items);
        }
        insertCheckForUpdatesItems(e) {
          const t = this.getUpdateMenuItems();
          t.length && (t.forEach(n => e.append(n)), e.append(sa()));
        }
        createOpenRecentMenuItem(e) {
          const t = F.revive(e.uri),
            n = e.id,
            r = n === "openRecentFile" ? {
              fileUri: t
            } : n === "openRecentWorkspace" ? {
              workspaceUri: t
            } : {
              folderUri: t
            };
          return new bt(this.likeAction(n, {
            label: e.label,
            click: async (s, i, a) => {
              const o = this.isOptionClick(a);
              (await this.windowsMainService.open({
                context: 2,
                cli: this.environmentMainService.args,
                urisToOpen: [r],
                forceNewWindow: o,
                gotoLineMode: !1,
                remoteAuthority: e.remoteAuthority
              })).length > 0 || (await this.workspacesHistoryMainService.removeRecentlyOpened([t]));
            }
          }, !1));
        }
        isOptionClick(e) {
          return !!(e && (!q && (e.ctrlKey || e.shiftKey) || q && (e.metaKey || e.altKey)));
        }
        isKeyboardEvent(e) {
          return !!(e.triggeredByAccelerator || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey);
        }
        createRoleMenuItem(e, t, n) {
          const r = {
            label: this.mnemonicLabel(e),
            role: n,
            enabled: !0
          };
          return new bt(this.withKeybinding(t, r));
        }
        setMacWindowMenu(e) {
          const t = new bt({
              label: E(2140, null),
              role: "minimize",
              accelerator: "Command+M",
              enabled: this.windowsMainService.getWindowCount() > 0
            }),
            n = new bt({
              label: E(2141, null),
              role: "zoom",
              enabled: this.windowsMainService.getWindowCount() > 0
            }),
            r = new bt({
              label: E(2142, null),
              role: "front",
              enabled: this.windowsMainService.getWindowCount() > 0
            }),
            s = this.createMenuItem(E(2143, null), "workbench.action.switchWindow"),
            i = [];
          this.currentEnableNativeTabs && (i.push(sa()), i.push(this.createMenuItem(E(2144, null), "workbench.action.newWindowTab")), i.push(this.createRoleMenuItem(E(2145, null), "workbench.action.showPreviousWindowTab", "selectPreviousTab")), i.push(this.createRoleMenuItem(E(2146, null), "workbench.action.showNextWindowTab", "selectNextTab")), i.push(this.createRoleMenuItem(E(2147, null), "workbench.action.moveWindowTabToNewWindow", "moveTabToNewWindow")), i.push(this.createRoleMenuItem(E(2148, null), "workbench.action.mergeAllWindowTabs", "mergeAllWindows"))), [t, n, sa(), s, ...i, sa(), r].forEach(a => e.append(a));
        }
        getUpdateMenuItems() {
          switch (this.updateService.state.type) {
            case "idle":
              return [new bt({
                label: this.mnemonicLabel(E(2149, null)),
                click: () => setTimeout(() => {
                  this.updateService.checkForUpdates(!0);
                }, 0)
              })];
            case "checking for updates":
              return [new bt({
                label: E(2150, null),
                enabled: !1
              })];
            case "available for download":
              return [new bt({
                label: this.mnemonicLabel(E(2151, null)),
                click: () => {
                  this.updateService.downloadUpdate();
                }
              })];
            case "downloading":
              return [new bt({
                label: E(2152, null),
                enabled: !1
              })];
            case "downloaded":
              return q ? [] : [new bt({
                label: this.mnemonicLabel(E(2153, null)),
                click: () => {
                  this.updateService.applyUpdate();
                }
              })];
            case "updating":
              return [new bt({
                label: E(2154, null),
                enabled: !1
              })];
            case "ready":
              return [new bt({
                label: this.mnemonicLabel(E(2155, null)),
                click: () => {
                  this.updateService.quitAndInstall();
                }
              })];
            default:
              return [];
          }
        }
        createMenuItem(e, t, n, r) {
          const s = this.mnemonicLabel(e),
            i = typeof t == "function" ? t : (u, m, f) => {
              const v = u ? u.userSettingsLabel : null;
              let T = t;
              Array.isArray(t) && (T = this.isOptionClick(f) ? t[1] : t[0]), v && f.triggeredByAccelerator ? this.runActionInRenderer({
                type: "keybinding",
                userSettingsLabel: v
              }) : this.runActionInRenderer({
                type: "commandId",
                commandId: T
              });
            },
            a = typeof n == "boolean" ? n : this.windowsMainService.getWindowCount() > 0,
            o = typeof r == "boolean" ? r : !1,
            l = {
              label: s,
              click: i,
              enabled: a
            };
          o && (l.type = "checkbox", l.checked = o);
          let d;
          return typeof t == "string" ? d = t : Array.isArray(t) && (d = t[0]), q && (d === "editor.action.clipboardCutAction" || d === "glass.osEditCut" ? l.role = "cut" : d === "editor.action.clipboardCopyAction" || d === "glass.osEditCopy" ? l.role = "copy" : d === "editor.action.clipboardPasteAction" || d === "glass.osEditPaste" ? l.role = "paste" : d === "glass.osEditSelectAll" && (l.role = "selectAll"), d === "undo" ? l.click = this.makeContextAwareClickHandler(i, {
            inDevTools: u => u.undo(),
            inNoWindow: () => Vn.sendActionToFirstResponder("undo:")
          }) : d === "redo" ? l.click = this.makeContextAwareClickHandler(i, {
            inDevTools: u => u.redo(),
            inNoWindow: () => Vn.sendActionToFirstResponder("redo:")
          }) : d === "editor.action.selectAll" && (l.click = this.makeContextAwareClickHandler(i, {
            inDevTools: u => u.selectAll(),
            inNoWindow: () => Vn.sendActionToFirstResponder("selectAll:")
          }))), new bt(this.withKeybinding(d, l));
        }
        makeContextAwareClickHandler(e, t) {
          return (n, r, s) => {
            const i = p1.getFocusedWindow();
            if (!i) return t.inNoWindow();
            if (i.webContents.isDevToolsFocused() && i.webContents.devToolsWebContents) return t.inDevTools(i.webContents.devToolsWebContents);
            e(n, r || i, s);
          };
        }
        runActionInRenderer(e) {
          let t = p1.getFocusedWindow();
          if (t) {
            const r = this.auxiliaryWindowsMainService.getWindowByWebContents(t.webContents);
            r && (t = this.windowsMainService.getWindowById(r.parentId)?.win ?? null);
          }
          if (!t) {
            const r = this.windowsMainService.getLastActiveWindow();
            r?.win?.isMinimized() && (t = r.win);
          }
          const n = t ? this.windowsMainService.getWindowById(t.id) : void 0;
          if (n) {
            if (this.logService.trace("menubar#runActionInRenderer", e), q && !this.environmentMainService.isBuilt && !n.isReady && (e.type === "commandId" && e.commandId === "workbench.action.toggleDevTools" || e.type !== "commandId" && e.userSettingsLabel === "alt+cmd+i")) return !1;
            if (e.type === "commandId") {
              const r = {
                id: e.commandId,
                from: "menu"
              };
              n.sendWhenReady("vscode:runAction", Ae.None, r);
            } else {
              const r = {
                userSettingsLabel: e.userSettingsLabel
              };
              n.sendWhenReady("vscode:runKeybinding", Ae.None, r);
            }
            return !0;
          } else return this.logService.trace("menubar#runActionInRenderer: no active window found", e), !1;
        }
        withKeybinding(e, t) {
          const n = typeof e == "string" ? this.keybindings[e] : void 0;
          if (n?.label) {
            if (n.isNative !== !1) t.accelerator = n.label, t.userSettingsLabel = n.userSettingsLabel;else if (typeof t.label == "string") {
              const r = t.label.indexOf("[");
              r >= 0 ? t.label = `${t.label.substr(0, r)} [${n.label}]` : t.label = `${t.label} [${n.label}]`;
            }
          } else t.accelerator = void 0;
          return t;
        }
        likeAction(e, t, n = !t.accelerator) {
          return n && (t = this.withKeybinding(e, t)), t;
        }
        openUrl(e) {
          this.nativeHostMainService.openExternal(void 0, e);
        }
        mnemonicLabel(e) {
          return J3(e, !this.currentEnableMenuBarMnemonics);
        }
      }, ul.lastKnownMenubarStorageKey = "lastKnownMenubarData", ul = W([w(0, ll), w(1, lt), w(2, dt), w(3, je), w(4, Fu), w(5, _r), w(6, ft), w(7, Z), w(8, Ss), w(9, Qe), w(10, Bc), w(11, VO)], ul);
    }
  }),
  $O,
  g1,
  GZe = g({
    "menubarMainService.js"() {
      "use strict";

      p(), ne(), Vt(), te(), BZe(), j(), $O = Q("menubarMainService"), g1 = class extends Y {
        constructor(e, t, n) {
          super(), this.instantiationService = e, this.lifecycleMainService = t, this.logService = n, this.menubar = this.installMenuBarAfterWindowOpen();
        }
        async installMenuBarAfterWindowOpen() {
          return await this.lifecycleMainService.when(3), this._register(this.instantiationService.createInstance(ul));
        }
        async updateMenubar(e, t) {
          this.logService.trace("menubarService#updateMenubar", e), (await this.menubar).updateMenu(t, e);
        }
      }, g1 = W([w(0, oi), w(1, ft), w(2, Z)], g1);
    }
  }),
  f1,
  jO = g({
    "devBundleStamp.js"() {
      "use strict";

      p(), ne(), f1 = Q("devBundleStampProvider");
    }
  }),
  HO,
  Qge = g({
    "windowButtonPlacement.js"() {
      "use strict";

      p(), ne(), HO = Q("windowButtonPlacement");
    }
  }),
  qO,
  Zge = g({
    "windowOpenRoutingPolicy.js"() {
      "use strict";

      p(), ne(), qO = Q("windowOpenRoutingPolicy");
    }
  });
import { createHash as VZe } from "crypto";
import { promises as KO } from "fs";
function $Ze(e) {
  return VZe("sha1").update(e).digest("hex");
}
async function jZe(e) {
  try {
    const [t, n, r] = await Promise.all([KO.stat(L(e, zO)), KO.readFile(L(e, efe), "utf8"), KO.readFile(L(e, tfe))]),
      {
        entrySha1: s
      } = JSON.parse(n);
    return s === $Ze(r) ? Math.round(t.mtimeMs) : void 0;
  } catch {
    return;
  }
}
var zO,
  efe,
  tfe,
  nfe,
  HZe = g({
    "glass-dev-bundle-stamp.js"() {
      "use strict";

      p(), be(), zO = "out/vs/workbench/workbench.glass.main.bundle.js", efe = `${zO}.stamp.json`, tfe = "out/vs/workbench/workbench.glass.main.js", nfe = class {
        readStamp(e) {
          return jZe(e);
        }
      };
    }
  }),
  rfe,
  sfe,
  qZe = g({
    "glassModeConstants.js"() {
      "use strict";

      p(), rfe = "cursor.openOrFocusGlassWindow", sfe = "cursor.openOrFocusEditorWindow";
    }
  }),
  ife,
  afe,
  ofe,
  cfe,
  lfe,
  dfe,
  KZe = g({
    "glass-menubar-command-ids.js"() {
      "use strict";

      p(), qZe(), ife = "openIde", afe = `glass.${ife}`, ofe = "newAgentFromKeyboard", cfe = `glass.${ofe}`, lfe = "openWorkspace", dfe = `glass.${lfe}`;
    }
  }),
  ufe,
  _1,
  zZe = g({
    "glass-menubar-fallback-handlers.js"() {
      "use strict";

      p(), Nt(), ze(), te(), qi(), gt(), KZe(), ufe = [cfe, dfe], _1 = class {
        constructor(e, t, n, r) {
          this.windowsMainService = e, this.nativeHostMainService = t, this.environmentMainService = n, this.logService = r;
        }
        createHandlers() {
          const e = Object.create(null);
          e[rfe] = () => {
            this.openOrFocusGlassWindowForMenu().catch(n => {
              this.logService.error("[glassMenubarFallback] Failed to open or focus Glass window", n);
            });
          };
          const t = (n, r) => {
            this.nativeHostMainService.cursorFocusOrOpenEditorWindow(r?.id).catch(s => {
              this.logService.error("[glassMenubarFallback] Failed to open or focus editor window", s);
            });
          };
          e[afe] = t, e[sfe] = t;
          for (const n of ufe) e[n] = () => this.openGlassWindowAndRunCommand(n);
          return e;
        }
        openOrFocusGlassWindowForMenu() {
          const e = this.windowsMainService.getWindows().find(t => t.config?.glass === !0);
          return e ? (this.windowsMainService.openExistingWindow(e, {
            context: 2,
            cli: this.environmentMainService.args
          }), Promise.resolve(e)) : (this.pendingGlassWindowOpen ??= this.doOpenGlassWindowForMenu().finally(() => {
            this.pendingGlassWindowOpen = void 0;
          }), this.pendingGlassWindowOpen);
        }
        async doOpenGlassWindowForMenu() {
          const {
              classic: e,
              ...t
            } = this.environmentMainService.args,
            n = await this.windowsMainService.open({
              context: 2,
              cli: {
                ...t,
                glass: !0,
                "new-window": !0
              },
              forceNewWindow: !0,
              forceEmpty: !0
            });
          return n.find(r => r.config?.glass === !0) ?? n.at(0);
        }
        openGlassWindowAndRunCommand(e) {
          const t = {
            id: e,
            from: "menu"
          };
          this.openOrFocusGlassWindowForMenu().then(n => {
            n?.sendWhenReady("vscode:runAction", Ae.None, t);
          }).catch(n => {
            this.logService.error(`[glassMenubarFallback] Failed to open Glass window for ${e}`, n);
          });
        }
      }, _1 = W([w(0, dt), w(1, Ss), w(2, je), w(3, Z)], _1);
    }
  }),
  mfe,
  pfe,
  YZe = g({
    "constants.js"() {
      "use strict";

      p(), oe(), mfe = 40, pfe = 8;
    }
  }),
  hfe,
  gfe,
  JZe = g({
    "glass-window-button-placement.js"() {
      "use strict";

      p(), YZe(), hfe = {
        titlebarHeight: mfe,
        inset: pfe
      }, gfe = class {
        forWindow(e) {
          return e.isGlassWindow === !0 ? hfe : void 0;
        }
      };
    }
  });
function XZe(e) {
  return Array.isArray(e) ? e.length > 0 : !!e;
}
function QZe(e) {
  return _fe.some(t => XZe(e[t]));
}
function ffe(e) {
  return !QZe(e.cli) && e.cursorForceNewWindow !== !0 && e.forceNewTabbedWindow !== !0 && e.forceProfile === void 0 && e.forceTempProfile !== !0;
}
function ZZe(e) {
  return e.openContext === 0 && e.positionalArgCount === 1 && ffe({
    cli: e.cli
  }) && e.lastActiveIsGlass && e.isExistingDirectory;
}
var _fe,
  eet = g({
    "glass-cli-folder-open-routing.js"() {
      "use strict";

      p(), _fe = ["new-window", "reuse-window", "classic", "add", "remove", "diff", "merge", "wait", "goto", "remote", "folder-uri", "file-uri", "extensionDevelopmentPath", "extensionTestsPath", "extensionDevelopmentKind", "extensionEnvironment", "debugId", "debugRenderer", "enable-smoke-test-driver", "smoke-test-use-real-agent-http", "smoke-test-nal-stream-timeout-ms", "smoke-test-nal-endless-retries", "smoke-test-nal-retry-delay-ms", "debug-slow-window-unload-ms", "headless", "test-backend-url", "test-feature-flags", "test-experiments", "test-dynamic-configs", "test-layers", "test-composer-chat-script"];
    }
  });
function tet(e) {
  return sr(e?.workspace);
}
function net(e) {
  if (!e.source || !e.hasDefaultPathOpenIntent || e.routesToClassicWindow || e.isExtensionDevelopment || e.isSmokeTest || e.resolvedOpenTargets.length !== 1) return;
  const t = e.resolvedOpenTargets[0];
  if (!(!tet(t) || t.transient === !0 || t.remoteAuthority !== void 0 || t.workspace.configPath.scheme !== $.file || !mo(t.workspace.configPath.path)) && !(!nge(e.preference) && !e.lastActiveIsGlass)) return t;
}
var ret = g({
    "glass-external-workspace-open-policy.js"() {
      "use strict";

      p(), $e(), Ou(), Cn();
    }
  }),
  vfe,
  set = g({
    "glass-window-open-routing-policy.js"() {
      "use strict";

      p(), eet(), ret(), vfe = class {
        shouldRouteCliFolderOpenToAgentsWindow(e) {
          return ZZe({
            openContext: e.openContext,
            positionalArgCount: e.positionalArgCount,
            cli: e.cli,
            lastActiveIsGlass: e.lastActiveWindowIsAgentsWindow,
            isExistingDirectory: e.isExistingDirectory
          });
        }
        selectExternalWorkspaceHandoff(e) {
          return net({
            source: e.source,
            hasDefaultPathOpenIntent: ffe({
              cli: e.cli,
              cursorForceNewWindow: e.cursorForceNewWindow,
              forceNewTabbedWindow: e.forceNewTabbedWindow,
              forceProfile: e.forceProfile,
              forceTempProfile: e.forceTempProfile
            }),
            resolvedOpenTargets: e.resolvedOpenTargets,
            preference: e.preference,
            lastActiveIsGlass: e.lastActiveWindowIsAgentsWindow,
            routesToClassicWindow: e.routesToClassicWindow,
            isExtensionDevelopment: e.isExtensionDevelopment,
            isSmokeTest: e.isSmokeTest
          });
        }
      };
    }
  });
import { join as Tfe } from "path";
function iet(e) {
  return o5({
    isDevBuild: !e.isBuilt,
    internalBuild: e.internalBuild,
    cliOptIn: e.cliOptIn,
    argvOptIn: SFe(e.argvJsonText),
    smokeTestDriver: e.smokeTestDriver,
    cliOptOut: e.cliOptOut
  });
}
function aet(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function oet(e) {
  const t = typeof e.pinnedCommit == "string" && e.pinnedCommit.length > 0 ? e.pinnedCommit : void 0,
    n = cet(e.stampText)?.commit;
  return t === void 0 || n === void 0 ? {
    kind: "unknown"
  } : n === t ? {
    kind: "match",
    cacheCommit: n
  } : {
    kind: "mismatch",
    cacheCommit: n,
    pinnedCommit: t
  };
}
function cet(e) {
  if (e === void 0) return;
  const t = ma(e);
  if (aet(t)) return {
    commit: typeof t.commit == "string" ? t.commit : void 0,
    commitDate: typeof t.commitDate == "string" ? t.commitDate : void 0,
    builtAt: typeof t.builtAt == "string" ? t.builtAt : void 0,
    manifestVersion: typeof t.manifestVersion == "string" ? t.manifestVersion : void 0
  };
}
function det(e) {
  const t = Tfe(e.appRoot, "vendor", "react-devtools", "unpacked");
  return e.isBuilt ? [t, Tfe(e.userDataPath, "reactDevTools", "unpacked")] : [t];
}
var kfe,
  uet = g({
    "glass-react-devtools-gate.js"() {
      "use strict";

      p(), ei(), uR(), kfe = "cursor-react-devtools-cache.json";
    }
  }),
  Sfe,
  yfe,
  met = g({
    "react-devtools-version.js"() {
      "use strict";

      p(), Sfe = "6c0e1047e392da04bccb36e84c04e1d1412901d6", yfe = "2026-09-08T13:31:40+02:00";
    }
  });
import { session as YO } from "electron";
import { promises as pet } from "fs";
import { join as wfe } from "path";
async function het(e, t) {
  const n = e.isBuilt,
    r = e.args[dR];
  if (!iet({
    isBuilt: n,
    internalBuild: Qn.internalBuild === !0,
    cliOptIn: r,
    argvJsonText: r !== !0 ? await JO(e.argvResource.fsPath) : void 0,
    smokeTestDriver: e.args["enable-smoke-test-driver"] === !0,
    cliOptOut: e.args[Jv] === !0
  })) return;
  const i = det({
    isBuilt: n,
    appRoot: e.appRoot,
    userDataPath: e.userDataPath
  });
  let a, o;
  for (const m of i) if (o = await JO(wfe(m, "manifest.json")), o !== void 0) {
    a = m;
    break;
  }
  const l = i[i.length - 1],
    d = n ? `run \`node scripts/build-react-devtools.mjs --into "${l}"\` from a vscode checkout` : "run `npm run build-react-devtools` in vscode/";
  if (a === void 0) {
    (n ? t.info : t.trace).call(t, `[React DevTools] no extension found at ${i.join(" or ")}; ${d} to enable the Components/Profiler DevTools tabs.`);
    return;
  }
  const u = oet({
    pinnedCommit: Sfe,
    stampText: await JO(wfe(a, kfe))
  });
  u.kind === "mismatch" && t.warn(`[React DevTools] cached extension was built from facebook/react commit ${u.cacheCommit} but the repo pins ${u.pinnedCommit} (${yfe}, react-devtools-version.ts); ${d} to update. Loading the stale cache anyway.`);
  try {
    const m = await YO.defaultSession.extensions.loadExtension(a, {
        allowFileAccess: !0
      }),
      f = m.manifest;
    if (f?.manifest_version === 3 && f.background?.service_worker !== void 0 && !get(m.url)) {
      let v = !1;
      for (let T = 0; T < 3 && !v; T++) try {
        await YO.defaultSession.serviceWorkers.startWorkerForScope(m.url), v = !0;
      } catch {
        await Rn(300);
      }
      v || t.warn("[React DevTools] could not start the extension service worker; the Components/Profiler tabs may need an app restart to appear");
    }
    t.info(`[React DevTools] loaded ${m.name} ${m.version} into the default session from ${a}`);
  } catch (m) {
    t.error("[React DevTools] failed to load the extension; continuing without it", m);
  }
}
function get(e) {
  return Object.values(YO.defaultSession.serviceWorkers.getAllRunning()).some(t => t.scope.startsWith(e));
}
async function JO(e) {
  try {
    return await pet.readFile(e, "utf8");
  } catch {
    return;
  }
}
var fet = g({
  "glass-react-devtools.js"() {
    "use strict";

    p(), le(), Ja(), uR(), uet(), met();
  }
});
function _et(e) {
  e.set(qO, new me(vfe)), e.set(VO, new me(_1)), e.set(f1, new me(nfe)), e.set(HO, new me(gfe));
}