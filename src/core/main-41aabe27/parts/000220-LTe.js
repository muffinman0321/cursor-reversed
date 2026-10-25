LTe,
  Sst = g({
    "windowTracker.js"() {
      "use strict";

      p(), le(), re(), j(), LTe = class extends Y {
        constructor({
          onDidOpenMainWindow: e,
          onDidFocusMainWindow: t,
          getActiveWindowId: n
        }) {
          super(), this.disposables = this._register(new Te()), O.latch(O.any(e, t))(this.setActiveWindow, this, this.disposables), this.firstActiveWindowIdPromise = Zl(() => n()), (async () => {
            try {
              const s = await this.firstActiveWindowIdPromise;
              this.activeWindowId = typeof this.activeWindowId == "number" ? this.activeWindowId : s;
            } catch {} finally {
              this.firstActiveWindowIdPromise = void 0;
            }
          })();
        }
        setActiveWindow(e) {
          this.firstActiveWindowIdPromise && (this.firstActiveWindowIdPromise.cancel(), this.firstActiveWindowIdPromise = void 0), this.activeWindowId = e;
        }
        async getActiveClientId() {
          return `window:${this.firstActiveWindowIdPromise ? await this.firstActiveWindowIdPromise : this.activeWindowId}`;
        }
      };
    }
  }),
  rE,
  yst = g({
    "workspacesMainService.js"() {
      "use strict";

      p(), lh(), gt(), Wu(), Wc(), rE = class {
        constructor(e, t, n, r) {
          this.workspacesManagementMainService = e, this.windowsMainService = t, this.workspacesHistoryMainService = n, this.backupMainService = r, this.onDidChangeRecentlyOpened = this.workspacesHistoryMainService.onDidChangeRecentlyOpened;
        }
        async enterWorkspace(e, t) {
          const n = this.windowsMainService.getWindowById(e);
          if (n) return this.workspacesManagementMainService.enterWorkspace(n, this.windowsMainService.getWindows(), t);
        }
        createUntitledWorkspace(e, t, n) {
          return this.workspacesManagementMainService.createUntitledWorkspace(t, n);
        }
        deleteUntitledWorkspace(e, t) {
          return this.workspacesManagementMainService.deleteUntitledWorkspace(t);
        }
        getWorkspaceIdentifier(e, t) {
          return this.workspacesManagementMainService.getWorkspaceIdentifier(t);
        }
        getSingleFolderWorkspaceIdentifier(e, t) {
          return this.workspacesManagementMainService.getSingleFolderWorkspaceIdentifier(t);
        }
        getRecentlyOpened(e) {
          return this.workspacesHistoryMainService.getRecentlyOpened();
        }
        addRecentlyOpened(e, t) {
          return this.workspacesHistoryMainService.addRecentlyOpened(t);
        }
        removeRecentlyOpened(e, t) {
          return this.workspacesHistoryMainService.removeRecentlyOpened(t);
        }
        clearRecentlyOpened(e) {
          return this.workspacesHistoryMainService.clearRecentlyOpened();
        }
        async getDirtyWorkspaces() {
          return this.backupMainService.getDirtyWorkspaces();
        }
      }, rE = W([w(0, fo), w(1, dt), w(2, Fu), w(3, Wd)], rE);
    }
  })