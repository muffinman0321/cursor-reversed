$xa = re([C(5, nu), C(6, jh), C(7, ec), C(8, qt), C(9, UC), C(10, ei), C(11, Ko), C(12, pi), C(13, Ed), C(14, xa), C(15, wt), C(16, Xds), C(17, nr), C(18, Gn), C(19, LS), C(20, XF), C(21, Cm)], $xa);
var pCk = class extends Ee {
  constructor() {
    super(...arguments), this.pendingCancellations = [], this.threadOps = this._register(new fo());
  }
  async run(e, t) {
    const n = new Set();
    this.pendingCancellations.push(n);
    const i = await e;
    if (!this._store.isDisposed) {
      for (let r = 0; r < this.pendingCancellations.length; r++) {
        const s = this.pendingCancellations[r];
        if (s === n) {
          this.pendingCancellations.splice(r, 1);
          break;
        } else for (const o of i) s.add(o);
      }
      n.has(void 0) || (await Promise.all(i.map(r => {
        if (n.has(r) || this._store.isDisposed) return;
        this.threadOps.get(r)?.cancel();
        const s = new So();
        return this.threadOps.set(r, s), t(r, s.token);
      })));
    }
  }
  cancel(e) {
    if (e) for (const t of e) {
      this.threadOps.get(t)?.cancel(), this.threadOps.deleteAndDispose(t);
      for (const n of this.pendingCancellations) n.add(t);
    } else {
      for (const [t, n] of this.threadOps) n.cancel();
      this.threadOps.clearAndDisposeAll();
      for (const t of this.pendingCancellations) t.add(void 0);
    }
  }
};
I(), zo(), gn(), Lr(), GS(), Ct(), we(), Zp(), ut(), wi(), Sn(), jc(), W_(), bp(), Vn(), I(), dn();
var bm;
(e => {
  e.MARKERS_CONTAINER_ID = "workbench.panel.markers", e.MARKERS_VIEW_ID = "workbench.panel.markers.view", e.MARKERS_VIEW_STORAGE_ID = "workbench.panel.markers", e.MARKER_COPY_ACTION_ID = "problems.action.copy", e.MARKER_COPY_MESSAGE_ACTION_ID = "problems.action.copyMessage", e.RELATED_INFORMATION_COPY_MESSAGE_ACTION_ID = "problems.action.copyRelatedInformationMessage", e.FOCUS_PROBLEMS_FROM_FILTER = "problems.action.focusProblemsFromFilter", e.MARKERS_VIEW_FOCUS_FILTER = "problems.action.focusFilter", e.MARKERS_VIEW_CLEAR_FILTER_TEXT = "problems.action.clearFilterText", e.MARKERS_VIEW_SHOW_MULTILINE_MESSAGE = "problems.action.showMultilineMessage", e.MARKERS_VIEW_SHOW_SINGLELINE_MESSAGE = "problems.action.showSinglelineMessage", e.MARKER_OPEN_ACTION_ID = "problems.action.open", e.MARKER_OPEN_SIDE_ACTION_ID = "problems.action.openToSide", e.MARKER_SHOW_PANEL_ID = "workbench.action.showErrorsWarnings", e.MARKER_SHOW_QUICK_FIX = "problems.action.showQuickFixes", e.TOGGLE_MARKERS_VIEW_ACTION_ID = "workbench.actions.view.toggleProblems";
})(bm || (bm = {}));
var qA;
(e => {
  e.MarkersViewModeContextKey = new Mt("problemsViewMode", "tree"), e.MarkersTreeVisibilityContextKey = new Mt("problemsVisibility", !1), e.MarkerFocusContextKey = new Mt("problemFocus", !1), e.MarkerViewFilterFocusContextKey = new Mt("problemsFilterFocus", !1), e.RelatedInformationFocusContextKey = new Mt("relatedInformationFocus", !1), e.ShowErrorsFilterContextKey = new Mt("problems.filter.errors", !0), e.ShowWarningsFilterContextKey = new Mt("problems.filter.warnings", !0), e.ShowInfoFilterContextKey = new Mt("problems.filter.info", !0), e.ShowActiveFileFilterContextKey = new Mt("problems.filter.activeFile", !1), e.ShowExcludedFilesFilterContextKey = new Mt("problems.filter.excludedFiles", !0);
})(qA || (qA = {})), Op();
var Hxa = (e, t) => It.once(It.filter(e, t)),
  sOm = "debug.taskerrorchoice",
  oOm = k(5844, null),
  mCk = k(5845, null),
  gCk = k(5846, null),
  Wxa = class {
    constructor(e, t, n, i, r, s, o, a) {
      this.taskService = e, this.markerService = t, this.configurationService = n, this.viewsService = i, this.dialogService = r, this.storageService = s, this.commandService = o, this.progressService = a, this.globalCancellation = new So();
    }
    cancel() {
      this.globalCancellation.dispose(!0), this.globalCancellation = new So();
    }
    dispose() {
      this.globalCancellation.dispose(!0);
    }
    async runTaskAndCheckErrors(e, t) {
      try {
        const n = await this.runTask(e, t, this.globalCancellation.token);
        if (n && (n.exitCode === void 0 || n.cancelled)) return 0;
        const i = t ? this.markerService.read({
            severities: ac.Error,
            take: 2
          }).length : 0,
          r = n && n.exitCode === 0,
          s = n && n.exitCode !== 0,
          o = this.configurationService.getValue("debug").onTaskErrors;
        if (r || o === "debugAnyway" || i === 0 && !s) return 1;
        if (o === "showErrors") return await this.viewsService.openView(bm.MARKERS_VIEW_ID, !0), Promise.resolve(0);
        if (o === "abort") return Promise.resolve(0);
        const a = typeof t == "string" ? t : t ? t.name : "",
          c = i > 1 ? k(5847, null, a) : i === 1 ? k(5848, null, a) : n && typeof n.exitCode == "number" ? k(5849, null, a, n.exitCode) : k(5850, null, a);
        let l;
        (f => {
          f[f.DebugAnyway = 1] = "DebugAnyway", f[f.ShowErrors = 2] = "ShowErrors", f[f.Cancel = 0] = "Cancel";
        })(l || (l = {}));
        const {
            result: u,
            checkboxChecked: h
          } = await this.dialogService.prompt({
            type: Ws.Warning,
            message: c,
            buttons: [{
              label: mCk,
              run: () => 1
            }, {
              label: k(5851, null),
              run: () => 2
            }],
            cancelButton: {
              label: oOm,
              run: () => 0
            },
            checkbox: {
              label: k(5852, null)
            }
          }),
          p = u === 1,
          g = u === 0;
        return h && this.configurationService.updateValue("debug.onTaskErrors", u === 1 ? "debugAnyway" : g ? "abort" : "showErrors"), g ? Promise.resolve(0) : p ? 1 : (await this.viewsService.openView(bm.MARKERS_VIEW_ID, !0), Promise.resolve(0));
      } catch (n) {
        const i = this.taskService.configureAction(),
          r = JSON.parse(this.storageService.get(sOm, 1, "{}"));
        let s = -1,
          o;
        if ((a => {
          a[a.DebugAnyway = 0] = "DebugAnyway", a[a.ConfigureTask = 1] = "ConfigureTask", a[a.Cancel = 2] = "Cancel";
        })(o || (o = {})), r[n.message] !== void 0) s = r[n.message];else {
          const {
            result: a,
            checkboxChecked: c
          } = await this.dialogService.prompt({
            type: Ws.Error,
            message: n.message,
            buttons: [{
              label: k(5853, null),
              run: () => 0
            }, {
              label: i.label,
              run: () => 1
            }],
            cancelButton: {
              run: () => 2
            },
            checkbox: {
              label: k(5854, null)
            }
          });
          s = a, c && (r[n.message] = s, this.storageService.store(sOm, JSON.stringify(r), 1, 1));
        }
        return s === 1 && (await i.run()), s === 0 ? 1 : 0;
      }
    }
    async runTask(e, t, n = this.globalCancellation.token) {
      if (!t) return Promise.resolve(null);
      if (!e) return Promise.reject(new Error(k(5855, null, typeof t == "string" ? t : t.type)));
      const i = await this.taskService.getTask(e, t);
      if (!i) {
        const p = typeof t == "string" ? k(5856, null, t) : k(5857, null);
        return Promise.reject(I3t(p, [new dr(DJt, hta, void 0, !0, () => this.commandService.executeCommand(DJt))]));
      }
      let r = !1;
      const s = new We(),
        o = p => p.getKey() ?? p.getMapKey(),
        a = o(i),
        c = new Promise(p => s.add(Hxa(this.taskService.onDidStateChange, g => (g.kind === xw.Inactive || g.kind === xw.ProcessEnded && g.exitCode === void 0) && o(g.__task) === a)(g => {
          r = !0, p(g.kind === xw.ProcessEnded ? {
            exitCode: g.exitCode
          } : null);
        })));
      s.add(Hxa(this.taskService.onDidStateChange, p => (p.kind === xw.Active || p.kind === xw.DependsOnStarted) && o(p.__task) === a)(() => {
        r = !0;
      }));
      const l = s.add(new be());
      s.add(Hxa(this.taskService.onDidStateChange, p => p.kind === xw.AcquiredInput && o(p.__task) === a)(() => l.fire()));
      const u = this.taskService.getActiveTasks().then(async p => {
          if (p.find(f => o(f) === a)) return l.fire(), (await this.taskService.getBusyTasks()).find(v => o(v) === a) ? (r = !0, c) : Promise.resolve(null);
          const g = this.taskService.run(i);
          return i.configurationProperties.isBackground ? c : g.then(f => f ?? null);
        }),
        h = new Promise((p, g) => {
          u.then(f => {
            r = !0, p(f);
          }, f => g(f)), s.add(n.onCancellationRequested(() => {
            p({
              exitCode: void 0,
              cancelled: !0
            }), this.taskService.terminate(i).catch(() => {});
          })), s.add(l.event(() => {
            const f = i.configurationProperties.isBackground ? 5e3 : 1e4;
            s.add(nl(() => {
              if (!r) {
                const b = k(5858, null, typeof t == "string" ? t : JSON.stringify(t));
                g({
                  severity: Ws.Error,
                  message: b
                });
              }
            }, f)), this.configurationService.getValue("debug").hideSlowPreLaunchWarning || s.add(nl(() => {
              const b = k(5859, null, i.configurationProperties.name),
                y = [gCk, oOm],
                w = i instanceof VR || i instanceof gj;
              w && y.splice(1, 0, k(5860, null)), this.progressService.withProgress({
                location: 15,
                title: b,
                buttons: y
              }, () => h.catch(() => {}), E => {
                E === void 0 || (E === 0 ? p({
                  exitCode: 0
                }) : (p({
                  exitCode: void 0,
                  cancelled: !0
                }), this.taskService.terminate(i).catch(() => {}), w && E === 1 && this.taskService.openConfig(i)));
              });
            }, 1e4));
          }));
        });
      return h.finally(() => s.dispose());
    }
  };
Wxa = re([C(0, dOe), C(1, tT), C(2, qt), C(3, Oc), C(4, Mc), C(5, _n), C(6, Wn), C(7, Om)], Wxa);