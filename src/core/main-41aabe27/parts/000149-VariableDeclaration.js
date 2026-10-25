var jge,
  BO,
  u1,
  xZe = g({
    "launchMainService.js"() {
      "use strict";

      p(), $n(), oe(), Se(), fn(), ot(), wh(), ne(), te(), ht(), Fge(), WO(), gt(), jge = "launchMainService", BO = Q(jge), u1 = class {
        constructor(e, t, n, r, s) {
          this.logService = e, this.windowsMainService = t, this.urlService = n, this.configurationService = r, this.productService = s;
        }
        async start(e, t) {
          this.logService.trace("Received data from other instance: ", e, t), q && UZe.focus({
            steal: !0
          });
          const n = this.parseOpenUrl(e);
          if (n.length) {
            let r = Promise.resolve();
            if (!n.every(({
              uri: a
            }) => d1({
              uri: a,
              urlProtocol: this.productService.urlProtocol,
              targetedWindowIsGlass: void 0
            })) && UO(this.windowsMainService) === void 0) {
              const a = this.windowsMainService.getWindows().find(cl);
              if (a) r = a.ready();else {
                const o = (await this.windowsMainService.openEmptyWindow({
                  context: 4
                })).at(0);
                o && (r = o.ready());
              }
            }
            await r;
            const i = UO(this.windowsMainService);
            for (const {
              uri: a,
              originalUrl: o
            } of n) try {
              const l = Gge(a, this.productService.urlProtocol, i);
              await this.urlService.open(a, {
                originalUrl: o,
                targetWindowId: l
              });
            } catch (l) {
              this.logService.error("LaunchMainService#start(): failed to handle URL", l);
            }
          } else return this.startOpenWindow(e, t);
        }
        parseOpenUrl(e) {
          return e["open-url"] && e._urls && e._urls.length > 0 ? bn(e._urls.map(t => {
            try {
              return {
                uri: F.parse(t),
                originalUrl: t
              };
            } catch {
              return null;
            }
          })) : [];
        }
        async startOpenWindow(e, t) {
          const n = jc(t) ? 0 : 4;
          let r = [];
          const s = e.wait && e.waitMarkerFilePath ? F.file(e.waitMarkerFilePath) : void 0,
            i = e.remote || void 0,
            a = {
              context: n,
              cli: e,
              userEnv: e["preserve-env"] || n === 0 ? t : void 0,
              waitMarkerFileURI: s,
              remoteAuthority: i,
              forceProfile: e.profile,
              forceTempProfile: e["profile-temp"]
            };
          if (e.extensionDevelopmentPath) await this.windowsMainService.openExtensionDevelopmentHostWindow(e.extensionDevelopmentPath, a);else if (!e._.length && !e["folder-uri"] && !e["file-uri"]) {
            let o = !1;
            if (e["new-window"] || a.forceProfile || a.forceTempProfile) o = !0;else if (e["reuse-window"]) o = !1;else switch (this.configurationService.getValue("window")?.openWithoutArgumentsInNewWindow || "default") {
              case "on":
                o = !0;
                break;
              case "off":
                o = !1;
                break;
              default:
                o = !q;
            }
            if (o) r = await this.windowsMainService.open({
              ...a,
              forceNewWindow: !0,
              forceEmpty: !0
            });else {
              const l = this.windowsMainService.getLastActiveWindow();
              l ? (this.windowsMainService.openExistingWindow(l, a), r = [l]) : r = await this.windowsMainService.open({
                ...a,
                forceEmpty: !0
              });
            }
          } else r = await this.windowsMainService.open({
            ...a,
            forceNewWindow: e["new-window"],
            preferNewWindow: !e["reuse-window"] && !e.wait,
            forceReuseWindow: e["reuse-window"],
            diffMode: e.diff,
            mergeMode: e.merge,
            addMode: e.add,
            removeMode: e.remove,
            noRecentEntry: !!e["skip-add-to-recently-opened"],
            gotoLineMode: e.goto
          });
          if (s && r.length === 1 && r[0]) return Promise.race([r[0].whenClosedOrLoaded, N6e(s.fsPath)]).then(() => {}, () => {});
        }
        async getMainProcessId() {
          return this.logService.trace("Received request for process ID from other instance."), process.pid;
        }
      }, u1 = W([w(0, Z), w(1, dt), w(2, ff), w(3, lt), w(4, Qe)], u1);
    }
  });
function Hge(e) {
  return e.submenu !== void 0;
}
function qge(e) {
  return e.id === "vscode.menubar.separator";
}
function Kge(e) {
  return e.uri !== void 0;
}
function zge(e) {
  return !Hge(e) && !qge(e) && !Kge(e);
}
var Yge,
  FZe = g({
    "menubar.js"() {
      "use strict";

      p(), Yge = "GlassNoWindowFile";
    }
  });
function WZe(e, t) {
  return e === "deb" ? `sudo apt-get update && sudo apt-get install --only-upgrade ${t}` : `sudo dnf upgrade ${t}`;
}
var xe,
  ll,
  dl,
  Jge,
  Po = g({
    "update.js"() {
      "use strict";

      p(), tt(), ne(), xe = {
        Uninitialized: {
          type: "uninitialized"
        },
        Disabled: e => ({
          type: "disabled",
          reason: e
        }),
        Idle: (e, t) => ({
          type: "idle",
          updateType: e,
          error: t
        }),
        CheckingForUpdates: e => ({
          type: "checking for updates",
          explicit: e
        }),
        AvailableForDownload: e => ({
          type: "available for download",
          update: e
        }),
        PackageUpdateAvailable: (e, t) => ({
          type: "available for download",
          update: e,
          packageManager: t
        }),
        Downloading: {
          type: "downloading"
        },
        Downloaded: e => ({
          type: "downloaded",
          update: e
        }),
        Updating: e => ({
          type: "updating",
          update: e
        }),
        Ready: e => ({
          type: "ready",
          update: e
        })
      }, ll = Q("updateService"), dl = "cursor.update.events", Jge = "cursor.update.lastInstallFailed";
    }
  });
import { app as m1 } from "electron";
var Fu,
  GO,
  Pr,
  Wu = g({
    "workspacesHistoryMainService.js"() {
      "use strict";

      p(), $n(), re(), Ta(), j(), $e(), oe(), Ft(), Se(), Le(), ne(), Vt(), te(), zn(), ES(), Cn(), Wc(), mr(), Ea(), t1(), Fu = Q("workspacesHistoryMainService"), GO = ["COMMIT_EDITMSG", "MERGE_MSG", "git-rebase-todo"], Pr = class extends Y {
        constructor(e, t, n, r, s) {
          super(), this.logService = e, this.workspacesManagementMainService = t, this.lifecycleMainService = n, this.applicationStorageMainService = r, this.dialogMainService = s, this._onDidChangeRecentlyOpened = this._register(new N()), this.onDidChangeRecentlyOpened = this._onDidChangeRecentlyOpened.event, this.registerListeners();
        }
        registerListeners() {
          this.lifecycleMainService.when(4).then(() => this.handleWindowsJumpList()), this._register(this.workspacesManagementMainService.onDidEnterWorkspace(e => this.addRecentlyOpened([{
            workspace: e.workspace,
            remoteAuthority: e.window.remoteAuthority
          }])));
        }
        async addRecentlyOpened(e) {
          let t = [],
            n = [];
          for (const s of e) if (Na(s.remoteAuthority) === void 0) if (yS(s)) !this.workspacesManagementMainService.isUntitledWorkspace(s.workspace) && !this.containsWorkspace(t, s.workspace) && t.push(s);else if (wS(s)) this.containsFolder(t, s.folderUri) || t.push(s);else {
            const i = this.containsFile(n, s.fileUri),
              a = s.fileUri.scheme === $.file && Pr.COMMON_FILES_FILTER.indexOf(Oi(s.fileUri)) >= 0;
            !i && !a && (n.push(s), ee && s.fileUri.scheme === $.file && m1.addRecentDocument(s.fileUri.fsPath));
          }
          const r = await this.mergeEntriesFromStorage({
            workspaces: t,
            files: n
          });
          t = r.workspaces, n = r.files, t.length > Pr.MAX_TOTAL_RECENT_ENTRIES && (t.length = Pr.MAX_TOTAL_RECENT_ENTRIES), n.length > Pr.MAX_TOTAL_RECENT_ENTRIES && (n.length = Pr.MAX_TOTAL_RECENT_ENTRIES), await this.saveRecentlyOpened({
            workspaces: t,
            files: n
          }), this._onDidChangeRecentlyOpened.fire();
        }
        async removeRecentlyOpened(e) {
          const t = i => {
              const a = this.location(i);
              for (const o of e) if (yt.isEqual(o, a)) return !1;
              return !0;
            },
            n = await this.getRecentlyOpened(),
            r = n.workspaces.filter(t),
            s = n.files.filter(t);
          (r.length !== n.workspaces.length || s.length !== n.files.length) && (await this.saveRecentlyOpened({
            files: s,
            workspaces: r
          }), this._onDidChangeRecentlyOpened.fire());
        }
        async clearRecentlyOpened(e) {
          if (e?.confirm) {
            const {
              response: t
            } = await this.dialogMainService.showMessageBox({
              type: "warning",
              buttons: [E(2693, null), E(2694, null)],
              message: E(2695, null),
              detail: E(2696, null),
              cancelId: 1
            });
            if (t !== 0) return;
          }
          await this.saveRecentlyOpened({
            workspaces: [],
            files: []
          }), m1.clearRecentDocuments(), this._onDidChangeRecentlyOpened.fire();
        }
        async getRecentlyOpened() {
          return this.mergeEntriesFromStorage();
        }
        async mergeEntriesFromStorage(e) {
          const t = new Xn(s => yt.getComparisonKey(s));
          if (e?.workspaces) for (const s of e.workspaces) t.set(this.location(s), s);
          const n = new Xn(s => yt.getComparisonKey(s));
          if (e?.files) for (const s of e.files) n.set(this.location(s), s);
          const r = await this.getRecentlyOpenedFromStorage();
          for (const s of r.workspaces) {
            if (Na(s.remoteAuthority) !== void 0) continue;
            const i = t.get(this.location(s));
            i ? i.label = i.label ?? s.label : t.set(this.location(s), s);
          }
          for (const s of r.files) {
            const i = n.get(this.location(s));
            i ? i.label = i.label ?? s.label : n.set(this.location(s), s);
          }
          return {
            workspaces: [...t.values()],
            files: [...n.values()]
          };
        }
        async getRecentlyOpenedFromStorage() {
          await this.applicationStorageMainService.whenReady;
          let e;
          const t = this.applicationStorageMainService.get(Pr.RECENTLY_OPENED_STORAGE_KEY, -1);
          if (typeof t == "string") try {
            e = JSON.parse(t);
          } catch (n) {
            this.logService.error("Unexpected error parsing opened paths list", n);
          }
          return L$e(e, this.logService);
        }
        async saveRecentlyOpened(e) {
          await this.applicationStorageMainService.whenReady, this.applicationStorageMainService.store(Pr.RECENTLY_OPENED_STORAGE_KEY, JSON.stringify(U$e(e)), -1, 1);
        }
        location(e) {
          return wS(e) ? e.folderUri : I$e(e) ? e.fileUri : e.workspace.configPath;
        }
        containsWorkspace(e, t) {
          return !!e.find(n => yS(n) && n.workspace.id === t.id);
        }
        containsFolder(e, t) {
          return !!e.find(n => wS(n) && yt.isEqual(n.folderUri, t));
        }
        containsFile(e, t) {
          return !!e.find(n => yt.isEqual(n.fileUri, t));
        }
        async handleWindowsJumpList() {
          ee && (await this.updateWindowsJumpList(), this._register(this.onDidChangeRecentlyOpened(() => this.updateWindowsJumpList())));
        }
        async updateWindowsJumpList() {
          if (!ee) return;
          const e = [];
          if (e.push({
            type: "tasks",
            items: [{
              type: "task",
              title: E(2697, null),
              description: E(2698, null),
              program: process.execPath,
              args: "-n",
              iconPath: process.execPath,
              iconIndex: 0
            }]
          }), (await this.getRecentlyOpened()).workspaces.length > 0) {
            const t = [];
            for (const s of m1.getJumpListSettings().removedItems) {
              const i = s.args;
              if (i) {
                const a = /^--(folder|file)-uri\s+"([^"]+)"$/.exec(i);
                a && t.push(F.parse(a[2]));
              }
            }
            await this.removeRecentlyOpened(t);
            let n = !1;
            const r = bn((await this.getRecentlyOpened()).workspaces.slice(0, Pr.MAX_WINDOWS_JUMP_LIST_ENTRIES).map(s => {
              const i = yS(s) ? s.workspace : s.folderUri,
                {
                  title: a,
                  description: o
                } = this.getWindowsJumpListLabel(i, s.label);
              let l;
              return F.isUri(i) ? l = `--folder-uri "${i.toString()}"` : (n = !0, l = `--file-uri "${i.configPath.toString()}"`), {
                type: "task",
                title: a.substr(0, 255),
                description: o.substr(0, 255),
                program: process.execPath,
                args: l,
                iconPath: "explorer.exe",
                iconIndex: 0
              };
            }));
            r.length > 0 && e.push({
              type: "custom",
              name: E(n ? 2699 : 2700, null),
              items: r
            });
          }
          e.push({
            type: "recent"
          });
          try {
            const t = m1.setJumpList(e);
            t && t !== "ok" && this.logService.warn(`updateWindowsJumpList#setJumpList unexpected result: ${t}`);
          } catch (t) {
            this.logService.warn("updateWindowsJumpList#setJumpList", t);
          }
        }
        getWindowsJumpListLabel(e, t) {
          if (t) return {
            title: E6e(t).name,
            description: t
          };
          if (F.isUri(e)) return {
            title: Oi(e),
            description: this.renderJumpListPathDescription(e)
          };
          if (this.workspacesManagementMainService.isUntitledWorkspace(e)) return {
            title: E(2701, null),
            description: ""
          };
          let n = Oi(e.configPath);
          return n.endsWith(xp) && (n = n.substr(0, n.length - xp.length - 1)), {
            title: E(2702, null, n),
            description: this.renderJumpListPathDescription(e.configPath)
          };
        }
        renderJumpListPathDescription(e) {
          return e.scheme === "file" ? I0(e.fsPath) : e.toString();
        }
      }, Pr.MAX_TOTAL_RECENT_ENTRIES = 500, Pr.RECENTLY_OPENED_STORAGE_KEY = "history.recentlyOpenedPathsList", Pr.MAX_WINDOWS_JUMP_LIST_ENTRIES = 7, Pr.COMMON_FILES_FILTER = GO, Pr = W([w(0, Z), w(1, fo), w(2, ft), w(3, vn), w(4, ui)], Pr);
    }
  }),
  VO,
  Xge = g({
    "menubarFallbackHandlers.js"() {
      "use strict";

      p(), ne(), VO = Q("menubarFallbackHandlersProvider");
    }
  });
import { BrowserWindow as p1, Menu as Vn, MenuItem as bt } from "electron";
function sa() {
  return new bt({
    type: "separator"
  });
}