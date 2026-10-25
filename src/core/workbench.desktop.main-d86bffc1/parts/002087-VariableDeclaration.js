var LYt,
  Var = W({
    "aiFileInfoService.js"() {
      "use strict";

      I(), _7e(), Nu(), Su(), Fo(), dw(), Ct(), Qhe(), we(), hi(), Qt(), Dv(), ya(), rr(), jl(), wi(), Sn(), dn(), Wi(), Mn(), Tw(), Vn(), di(), Nc(), uz(), rl(), EC(), Kg(), rg(), fT(), jI(), H2(), Gc(), $i(), Ks(), Tu(), Mp(), O$e(), Op(), jar(), Cw(), Il(), uBo(), LYt = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
          super(), this.editorGroupsService = e, this.workspaceContextService = t, this.textModelService = n, this.editorService = i, this.cursorIgnoreService = r, this.remoteAgentService = s, this.fileService = o, this.pathService = a, this.appLayoutService = c, this.composerEventService = l, this.composerDataService = u, this.experimentService = h, this.configurationService = p, this.storageService = g, this.terminalService = f, this.terminalGroupService = v, this.viewsService = b, this.contextKeyService = y, this.commandService = w, this._onDidChangeActiveEditor = this._register(new be()), this.onDidChangeActiveEditor = this._onDidChangeActiveEditor.event, this._onDidChangeVisibleEditors = this._register(new be()), this.onDidChangeVisibleEditors = this._onDidChangeVisibleEditors.event, this._onDidChangeIdeEditorsState = this._register(new be()), this.onDidChangeIdeEditorsState = this._onDidChangeIdeEditorsState.event, this.lastActiveGroups = [], this._didSetupActiveGroupTracking = !1, this._isPersistingIdeState = !1, this._hasPendingPersist = !1, this._setupActiveGroupTracking(), this._setupEditorChangeListeners(), this._setupAgentLayoutPaneListener(), this._setupTerminalChangeListeners(), this.updateIdeEditorsStateAsync();
        }
        get controlProvider() {
          return this._controlProvider;
        }
        registerControlProvider(e, t) {
          if (this._controlProvider) throw new Error("ControlProvider already registered");
          return this._controlProvider = t, en(() => {
            this._controlProvider = void 0;
          });
        }
        async getCurrentFileInfo(e, t) {
          if (t?.actuallyReadFromOverrideURI === !0 && e !== void 0) {
            if (this.cursorIgnoreService.shouldBlockUriFromReading(e)) return;
            let o;
            try {
              o = await this.textModelService.createModelReference(e);
              const a = o.object.textEditorModel,
                c = a.getValue(),
                l = a.getLanguageIdAtPosition(1, 1) ?? "";
              return new JC({
                cursorPosition: void 0,
                selection: void 0,
                relativeWorkspacePath: this.workspaceContextService.asRelativePath(e),
                contents: c,
                contentsStartAtLine: 1,
                languageId: l,
                alternativeVersionId: a.getAlternativeVersionId(),
                totalNumberOfLines: a.getLineCount(),
                workspaceRootPath: this.workspaceContextService.getWorkspaceFolder(e)?.uri.fsPath ?? ""
              });
            } finally {
              o?.dispose();
            }
          }
          const n = this.getCurrentFileInfoSyncWithoutDataframes(e);
          if (n === void 0) return n;
          if (n.relativeWorkspacePath === "") return;
          const i = n.relativeWorkspacePath,
            r = i.match(/^[a-zA-Z]:\\/) ? Ae.file(i) : this.workspaceContextService.resolveRelativePath(KTt(i));
          if (this.cursorIgnoreService.shouldBlockUriFromReading(r)) return;
          let s = await this.getDataframesFromNotebook();
          return s || (s = []), n.dataframes = s, n;
        }
        async getDataframesFromNotebook() {
          const e = this.editorService.activeEditorPane?.input?.resource;
          if (!e || !e.path.endsWith(".ipynb")) return;
          if (!e) return [];
          const t = await this.controlProvider?.getDataframeSummary(e);
          return t ? t.map(n => new iEi({
            name: n.name,
            shape: n.shape,
            dataDimensionality: n.dataDimensionality,
            columns: n.columns.map(i => new yms({
              key: i.key,
              type: i.type
            })),
            rowCount: n.rowCount,
            indexColumn: n.indexColumn
          })) : [];
        }
        _setupEditorChangeListeners() {
          this._register(this.editorService.onDidVisibleEditorsChange(() => {
            this.updateIdeEditorsState();
            const e = this.editorService.visibleEditorPanes;
            this._onDidChangeVisibleEditors.fire(e);
          })), this._register(this.editorService.onDidActiveEditorChange(() => {
            this.updateIdeEditorsState();
            const e = this.getLastActiveFileEditor();
            this._onDidChangeActiveEditor.fire(e), this._persistIdeStateLite();
          }));
        }
        _setupTerminalChangeListeners() {
          this.terminalService && this._register(this.terminalService.onDidChangeActiveInstance(() => {
            this.updateIdeEditorsState();
          })), this._register(this.viewsService.onDidChangeViewVisibility(e => {
            e.id === O1 && this.updateIdeEditorsState();
          }));
        }
        _setupActiveGroupTracking() {
          const e = t => {
            t !== void 0 && (this.lastActiveGroups = this.lastActiveGroups.filter(n => n !== t), this.lastActiveGroups.push(t));
          };
          this._register(this.editorGroupsService.mainPart.onDidLayout(() => {
            if (this._didSetupActiveGroupTracking) return;
            this._didSetupActiveGroupTracking = !0;
            const t = this.editorGroupsService.groups.map(n => n.id);
            this.lastActiveGroups = t.filter(n => !this.lastActiveGroups.includes(n)).concat(this.lastActiveGroups), e(this.editorGroupsService.activeGroup.id), this.updateIdeEditorsStateAsync();
          })), this._register(this.editorGroupsService.onDidChangeActiveGroup(t => {
            e(t.id);
          }));
        }
        getLastActiveFileEditor() {
          let e = this.editorService.activeEditorPane;
          if (e?.input?.resource && itr(e.input.resource.scheme)) return e;
          for (const t of this.lastActiveGroups.slice().reverse()) if (e = this.editorGroupsService.getGroup(t)?.activeEditorPane, !(!e?.input?.resource || !itr(e.input.resource.scheme))) break;
          return e;
        }
        getCurrentFileInfoSyncWithoutDataframes(e) {
          const t = this.getLastActiveFileEditor(),
            n = t?.getControl();
          let i = e ?? Cd.getOriginalUri(t?.input);
          if (i?.scheme === ft.aiChat) return;
          const r = zv(t);
          let s = "",
            o,
            a,
            c;
          if (r) {
            const v = r.getCellsInRange();
            let b = r.getActiveCell()?.id,
              y = v.findIndex(D => D.id === b);
            const w = v.map(D => D.getText()),
              x = v.map(D => D.model.outputs).map(D => {
                const L = D.map(O => O.outputs.map(H => {
                  if (H.mime === "text/plain") return H.data.toString();
                  if (H.mime === "application/vnd.code.notebook.error") {
                    const B = H.data.toString();
                    let G = JSON.parse(B);
                    const j = G.stack.replace(/\x1B\[([0-9]{1,2}(;[0-9]{1,2})?)?[m|K]/g, "").replace(/\u001b\[0/g, "");
                    return G = {
                      ...G,
                      stack: j
                    }, JSON.stringify(G, null, 2);
                  } else if (H.mime === "application/vnd.code.notebook.stderr") return H.data.toString();
                  return "";
                }).join(`

`)).join(`

`);
                return L.length > 400 ? L.slice(0, 200) + `
...output cropped...
` + L.slice(-200) : L;
              });
            let A = 0;
            s = w.map((D, L) => {
              if (D === "" || D === void 0) return "";
              const O = `in[${L}]: ${D}`;
              if (x[L] === "" || x[L] === void 0) return O;
              const F = `out[${L}]: ${x[L]}`;
              return `${O}

${F}`;
            }).map((D, L) => (L < y && (A = A + D.split(`
`).length + 2), D)).join(`

`), i = r.textModel?.uri ?? i, o = new Yn(A + 1, 1), a = new _t(o.lineNumber, 1, o.lineNumber, 1);
          } else {
            const v = t?.getControl();
            if (o = v?.getPosition() ?? new Yn(1, 1), a = v?.getSelection() ?? new _t(o.lineNumber, o.column, o.lineNumber, o.column), XP(v)) {
              const y = v.getModel(),
                w = y?.original.getValue(),
                E = y?.modified.getValue();
              s = `Original File:
${w}
Modified File:
${E}`, i = y?.modified.uri;
            } else if (NKg(v)) s = "";else {
              const b = v?.getModel();
              s = b?.getValue() ?? "", c = b?.getAlternativeVersionId();
            }
          }
          let l = "";
          Wp(n) && (l = n.getModel()?.getLanguageIdAtPosition(o.lineNumber, o.column) ?? "");
          const u = new L6({
              line: nm(o.lineNumber - 1),
              column: nm(o.column - 1)
            }),
            h = new GV({
              startPosition: new L6({
                line: nm(a.startLineNumber - 1),
                column: nm(a.startColumn - 1)
              }),
              endPosition: new L6({
                line: nm(a.endLineNumber - 1),
                column: nm(a.endColumn - 1)
              })
            }),
            p = s.split(`
`).length;
          let g = 1;
          if (s.length > 100 * 2e4) {
            const b = s.split(`
`),
              y = u.line;
            let w = Math.max(0, y - Math.floor(2e3 / 2)),
              E = Math.min(b.length, y + Math.ceil(2e3 / 2));
            E - w < 2e3 && (w === 0 ? E = Math.min(b.length, w + 2e3) : E === b.length && (w = Math.max(0, E - 2e3))), g = w + 1, s = b.slice(w, E).join(`
`), u.line -= w, h.startPosition.line -= w, h.endPosition.line -= w;
          }
          return new JC({
            cursorPosition: u,
            selection: h,
            relativeWorkspacePath: i ? this.workspaceContextService.asRelativePath(i) : "",
            contents: s,
            contentsStartAtLine: g,
            languageId: l,
            alternativeVersionId: c,
            totalNumberOfLines: p
          });
        }
        _setupAgentLayoutPaneListener() {
          this._register(this.composerEventService.onDidUpdateAgentLayoutPane(e => {
            switch (e.type) {
              case "code-selection":
                {
                  const t = e.relativePath,
                    n = this.remoteAgentService.getConnection() !== null,
                    i = new Wwt({
                      relativePath: t,
                      absolutePath: aR(this.workspaceContextService.resolveRelativePath(t), !0, n)
                    }),
                    r = this.ideEditorsState?.recentlyViewedFiles ?? [],
                    s = new jGt({
                      visibleFiles: [i],
                      recentlyViewedFiles: r
                    });
                  this.ideEditorsState = s, this._onDidChangeIdeEditorsState.fire(s);
                  break;
                }
              case "cleared":
                {
                  const t = this.ideEditorsState?.recentlyViewedFiles ?? [],
                    n = new jGt({
                      visibleFiles: [],
                      recentlyViewedFiles: t
                    });
                  this.ideEditorsState = n, this._onDidChangeIdeEditorsState.fire(n);
                  break;
                }
              case "multi-diff":
              default:
                break;
            }
          }));
        }
        getLastIdeEditorsState() {
          return this.ideEditorsState;
        }
        async getLastIdeEditorsStateGlass() {
          return this.ideEditorsState;
        }
        updateIdeEditorsState() {
          try {
            this._updateIdeEditorsState();
          } catch {
            console.error("Error updating ide editors state");
          }
        }
        async updateIdeEditorsStateAsync() {
          try {
            await this._updateIdeEditorsState();
          } catch {
            console.error("Error updating ide editors state async");
          }
        }
        getCurrentWorktreePath() {
          const t = this.composerDataService.selectedComposer?.gitWorktree?.worktreePath;
          return t && typeof t == "string" && t.length > 0 ? t : void 0;
        }
        normalizePathString(e) {
          if (!e) return "";
          let t = e.replace(/\\/g, "/");
          return t.endsWith("/") && (t = t.slice(0, -1)), t;
        }
        normalizeUriPath(e) {
          const t = e.scheme === ft.vscodeRemote ? e.path : e.fsPath;
          return this.normalizePathString(t || e.path);
        }
        isUriInWorkspace(e) {
          const t = this.workspaceContextService.getWorkspaceFolder(e);
          if (!t) return !1;
          const n = this.normalizeUriPath(e),
            i = this.normalizeUriPath(t.uri);
          return !n || !i ? !1 : n === i || n.startsWith(`${i}/`);
        }
        isUriInCurrentWorktree(e) {
          const t = this.getCurrentWorktreePath();
          if (!t) return !1;
          const n = this.normalizeUriPath(e),
            i = this.normalizePathString(t);
          return !n || !i ? !1 : n === i || n.startsWith(`${i}/`);
        }
        toIdeEditorsStateFile(e, t) {
          if (e.isTerminal) return new Wwt({
            relativePath: e.path,
            absolutePath: e.path
          });
          const n = e.resolvedUri ?? this.workspaceContextService.resolveRelativePath(e.path);
          if (n) return new Wwt({
            relativePath: e.path,
            absolutePath: aR(n, !0, t)
          });
        }
        shouldIncludeFileInAgent(e, t) {
          return !t || !this.isUriInWorkspace(t) ? !1 : this.getCurrentWorktreePath() ? this.isUriInCurrentWorktree(t) : !q7_(e);
        }
        async _updateIdeEditorsState() {
          const t = [...[ft.file, ft.vscodeRemote, ft.vscodeNotebook, ft.git], ft.vscodeTerminal],
            n = [];
          for (const g of this.editorService.visibleEditors) {
            const f = g.resource;
            if (!f || !t.includes(f.scheme)) continue;
            if (f.scheme === ft.vscodeTerminal) {
              const y = await this.terminalService.getTerminalFilePathFromResource(f);
              n.push({
                path: y,
                isTerminal: !0,
                resolvedUri: void 0
              });
              continue;
            }
            const v = this.workspaceContextService.asRelativePath(f);
            if (!v) continue;
            const b = this.workspaceContextService.resolveRelativePath(v);
            b && n.push({
              path: v,
              isTerminal: !1,
              resolvedUri: b
            });
          }
          const i = [],
            r = new Set();
          for (const g of n) {
            if (g.isTerminal) {
              r.has(g.path) || (r.add(g.path), i.push(g));
              continue;
            }
            const f = g.resolvedUri;
            this.isUriInWorkspace(f) && (this.cursorIgnoreService.shouldBlockUriFromReading(f) || this.shouldIncludeFileInAgent(g.path, f) && (r.has(g.path) || (r.add(g.path), i.push(g))));
          }
          if (this.contextKeyService.getContextKeyValue(Or.viewShowing.key)) {
            const g = this.terminalGroupService.activeGroup;
            if (g) {
              for (const f of g.terminalInstances) if (f.instanceId !== void 0 && f.target === Mf.Panel) {
                if (f.resource.scheme !== ft.vscodeTerminal) continue;
                const v = await this.terminalService.getTerminalFilePathFromResource(f.resource);
                r.has(v) || (r.add(v), i.push({
                  path: v,
                  isTerminal: !0,
                  resolvedUri: void 0
                }));
              }
            }
          }
          let a = (this.ideEditorsState?.recentlyViewedFiles ?? []).map(g => {
            const f = g.relativePath,
              b = Wtt(f) !== null,
              y = b ? void 0 : this.workspaceContextService.resolveRelativePath(f);
            return {
              path: f,
              isTerminal: b,
              resolvedUri: y
            };
          });
          a = a.filter(g => {
            if (g.isTerminal) return !0;
            const f = g.resolvedUri;
            return f ? this.shouldIncludeFileInAgent(g.path, f) : !1;
          });
          const c = this.editorService.activeEditor?.resource;
          let l;
          if (c && t.includes(c.scheme)) if (c.scheme === ft.vscodeTerminal) l = {
            path: await this.terminalService.getTerminalFilePathFromResource(c),
            isTerminal: !0,
            resolvedUri: void 0
          };else {
            const g = this.workspaceContextService.asRelativePath(c);
            if (g) {
              const f = this.workspaceContextService.resolveRelativePath(g);
              f && this.isUriInWorkspace(f) && (l = {
                path: g,
                isTerminal: !1,
                resolvedUri: f
              });
            }
          }
          let u = [...a];
          if (l && u.at(-1)?.path !== l.path) if (l.isTerminal) u = u.filter(f => f.path !== l.path), u.push(l);else {
            const f = l.resolvedUri;
            f && !this.cursorIgnoreService.shouldBlockUriFromReading(f) && this.shouldIncludeFileInAgent(l.path, f) && (u = u.filter(v => v.path !== l.path), u.push(l));
          }
          u.length > 10 && (u = u.slice(-10));
          const h = this.remoteAgentService.getConnection() !== null,
            p = new jGt({
              visibleFiles: i.map(g => this.toIdeEditorsStateFile(g, h)).filter(g => !!g),
              recentlyViewedFiles: u.map(g => this.toIdeEditorsStateFile(g, h)).filter(g => !!g)
            });
          this.ideEditorsState = p, this._onDidChangeIdeEditorsState.fire(p);
        }
        async _persistIdeStateLite() {
          if (this._isPersistingIdeState) {
            this._hasPendingPersist = !0;
            return;
          }
          this._isPersistingIdeState = !0;
          try {
            const e = this.editorService.activeEditor?.resource,
              t = this.remoteAgentService.getConnection() !== null;
            if (!e || !itr(e.scheme)) return;
            const n = this.workspaceContextService.asRelativePath(e);
            if (!n) return;
            const i = this.workspaceContextService.resolveRelativePath(n);
            if (!i || !this.isUriInWorkspace(i) || this.cursorIgnoreService.shouldBlockUriFromReading(i)) return;
            const r = aR(i, !0, t);
            if (!r) return;
            const s = await this.pathService.userHome({
                preferLocal: !1
              }),
              o = Ae.joinPath(s, ".cursor"),
              a = Ae.joinPath(o, "ide_state.json");
            let c = [];
            try {
              if (await this.fileService.exists(a)) {
                const g = (await this.fileService.readFile(a)).value.toString();
                c = kbo.fromJsonString(g).recentlyViewedFiles;
              }
            } catch {}
            let l = c;
            l = l.filter(p => p.absolutePath !== r), l.unshift(new Sbo({
              relativePath: n,
              absolutePath: r
            })), l.length > 10 && (l = l.slice(0, 10));
            const h = new kbo({
              recentlyViewedFiles: l
            }).toJsonString();
            try {
              (await this.fileService.exists(o)) || (await this.fileService.createFolder(o));
            } catch {
              await this.fileService.createFolder(o);
            }
            await this.fileService.writeFile(a, Ai.fromString(h));
          } catch {} finally {
            this._isPersistingIdeState = !1, this._hasPendingPersist && (this._hasPendingPersist = !1, this._persistIdeStateLite());
          }
        }
      }, re([FU(1e4)], LYt.prototype, "_persistIdeStateLite", null), LYt = re([C(0, ys), C(1, ei), C(2, wc), C(3, hn), C(4, iP), C(5, Jd), C(6, Mi), C(7, ql), C(8, d9), C(9, Qy), C(10, Qs), C(11, zr), C(12, qt), C(13, _n), C(14, Af), C(15, rP), C(16, Oc), C(17, Tn), C(18, Wn)], LYt), un(YTt, LYt, 1);
    }
  }),
  wUn,
  $Xh,
  qar = W({
    "diffingService.js"() {
      "use strict";

      I(), we(), Mn(), nt(), wUn = Zu("diffingService"), $Xh = class extends Ee {
        constructor() {
          super(), this._diffingProvider = void 0;
        }
        async wordDiff(e, t) {
          return this._diffingProvider ? this._diffingProvider.wordDiff(e, t) : (console.error("No diffing provider registered"), {
            changes: [{
              value: t,
              added: !0
            }, {
              value: e,
              removed: !0
            }]
          });
        }
        registerDiffingProvider(e) {
          this._diffingProvider = e;
        }
        unregisterDiffingProvider() {
          this._diffingProvider = void 0;
        }
      }, un(wUn, $Xh, 1, 1);
    }
  }),
  o2e,
  F$e = W({
    "fastContextService.js"() {
      "use strict";

      I(), nt(), o2e = vn("fastContextService");
    }
  });
function z7_(e) {
  try {
    const n = new URL(e).pathname.split("/").filter(i => i);
    if (n.length >= 7 && n[2] === "actions" && n[3] === "runs" && (n[5] === "jobs" || n[5] === "job")) {
      const i = n[0],
        r = n[1],
        s = parseInt(n[4], 10),
        o = parseInt(n[6], 10);
      if (i && r && !isNaN(o)) return {
        owner: i,
        repo: r,
        jobId: o,
        runId: isNaN(s) ? void 0 : s
      };
    }
    if (n.length >= 4 && n[2] === "runs") {
      const i = n[0],
        r = n[1],
        s = parseInt(n[3], 10);
      if (i && r && !isNaN(s)) return {
        owner: i,
        repo: r,
        jobId: s
      };
    }
  } catch {}
}
function zar(e) {
  try {
    const n = new URL(e).pathname.split("/").filter(Boolean);
    if (n.length >= 4 && n[2] === "pull") {
      const i = n[0],
        r = n[1],
        s = parseInt(n[3], 10);
      if (i && r && !isNaN(s)) return {
        owner: i,
        repo: r,
        prNumber: s
      };
    }
  } catch {}
}
function K7_(e) {
  return e.replace(/\x1b\[[0-9;]*m/g, "").replace(/\[[\d;]*m/g, "").replace(/##\[error\]/g, "\u274C ERROR:").replace(/##\[warning\]/g, "\u26A0\uFE0F WARNING:").replace(/##\[notice\]/g, "\u2139\uFE0F NOTICE:").replace(/##\[group\]/g, "\u25B6 ").replace(/##\[endgroup\]/g, "").replace(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d+Z\s*/gm, "").replace(/\n{3,}/g, `

`).trim();
}
var Y7_ = W({
    "ciParsingUtils.js"() {
      "use strict";

      I();
    }
  }),
  dBo,
  Cz,
  Kar,
  vpe = W({
    "authentication.js"() {
      "use strict";

      I(), nt(), dBo = "__", Cz = vn("IAuthenticationService"), Kar = vn("IAuthenticationExtensionsService");
    }
  }),
  Yar,
  Xar,
  hBo,
  Zar,
  HXh = W({
    "GithubService.js"() {
      "use strict";

      I(), Sc(), ii(), Ct(), we(), Mn(), nt(), vpe(), Yar = ["repo"], Xar = "github", hBo = Zu("githubService"), Zar = class extends Ee {
        constructor(e) {
          super(), this.authenticationService = e, this._onDidChangeGitHubConnection = this._register(new be()), this.onDidChangeGitHubConnection = this._onDidChangeGitHubConnection.event, this._onDidFinishGitHubLogin = this._register(new be()), this.onDidFinishGitHubLogin = this._onDidFinishGitHubLogin.event, this._refreshInFlight = !1, this._refreshPending = !1, this._register(this.authenticationService.onDidChangeSessions(t => {
            t.providerId !== "github" && t.providerId !== "cursor-github" || this._scheduleRefresh();
          })), this._register(this.authenticationService.onDidRegisterAuthenticationProvider(t => {
            t.id !== "github" && t.id !== "cursor-github" || this._scheduleRefresh();
          })), this._register(this.authenticationService.onDidUnregisterAuthenticationProvider(t => {
            t.id !== "github" && t.id !== "cursor-github" || this._scheduleRefresh();
          })), this._scheduleRefresh();
        }
        async hasGitHubConnection() {
          try {
            return (await this.authenticationService.getSessions(Xar, Yar, void 0, !0)).length > 0;
          } catch {
            return !1;
          }
        }
        async triggerGitHubLogin() {
          try {
            return (await this.authenticationService.createSession(Xar, Yar, {
              activateImmediate: !0
            }))?.accessToken ? (this._onDidChangeGitHubConnection.fire(!0), this._onDidFinishGitHubLogin.fire("success"), !0) : (this._onDidFinishGitHubLogin.fire("failed"), !1);
          } catch (e) {
            const t = Ia(e) ? "cancelled" : "failed";
            return this._onDidFinishGitHubLogin.fire(t), !1;
          }
        }
        async getGitHubAccessToken() {
          try {
            return (await this.authenticationService.getSessions(Xar, Yar, void 0, !0))[0]?.accessToken;
          } catch {
            return;
          }
        }
        _scheduleRefresh() {
          if (this._refreshInFlight) {
            this._refreshPending = !0;
            return;
          }
          this._doRefresh();
        }
        async _doRefresh() {
          this._refreshInFlight = !0, this._refreshPending = !1;
          try {
            const e = await this.hasGitHubConnection();
            this._store.isDisposed || this._onDidChangeGitHubConnection.fire(e);
          } finally {
            this._refreshInFlight = !1, this._refreshPending && !this._store.isDisposed && (this._refreshPending = !1, clearTimeout(this._refreshDebounceTimer), this._refreshDebounceTimer = setTimeout(() => this._scheduleRefresh(), 200));
          }
        }
        dispose() {
          clearTimeout(this._refreshDebounceTimer), super.dispose();
        }
      }, Zar = re([C(0, Cz)], Zar), un(hBo, Zar, 1, 1);
    }
  }),
  pBo,
  WXh,
  Qar,
  Jar,
  ecr,
  GXh = W({
    "githubRpcClient.js"() {
      "use strict";

      I(), Rp(), fm(), we(), Mn(), nt(), eh(), Ks(), HXh(), pBo = Zu("githubRpcClient"), WXh = class extends Error {
        constructor() {
          super("No GitHub OAuth session available for the current user"), this.name = "NoGithubSessionError";
        }
      }, Qar = class extends Error {
        constructor() {
          super("GithubRpcClient.request called while ide_make_github_request_enabled gate is off"), this.name = "GithubRpcClientGateOffError";
        }
      }, Jar = class extends Error {
        constructor(e) {
          super(`GithubRpc backend rejected MakeGithubRequest (code: ${ps[e]})`), this.code = e, this.name = "GithubRpcBackendDisabledError";
        }
      }, ecr = class extends Ee {
        constructor(e, t, n) {
          super(), this._aiService = e, this._githubService = t, this._experimentService = n;
        }
        isEnabled() {
          return this._experimentService.checkFeatureGate("ide_make_github_request_enabled", {
            disableExposureLog: !1
          });
        }
        async request(e) {
          if (!this._experimentService.checkFeatureGate("ide_make_github_request_enabled", {
            disableExposureLog: !0
          })) throw new Qar();
          const i = e.tokenOverride !== void 0 && e.tokenOverride !== "" ? e.tokenOverride : await this._githubService.getGitHubAccessToken();
          if (i === void 0 || i === "") throw new WXh();
          const r = await this._aiService.backgroundComposerClient();
          let s;
          try {
            s = await r.makeGithubRequest(new _ho({
              method: e.method.toUpperCase(),
              path: e.path,
              bodyJson: e.body !== void 0 ? JSON.stringify(e.body) : void 0,
              githubUserToken: i,
              caller: e.caller,
              host: e.host,
              pathTemplate: e.pathTemplate,
              acceptHeader: e.acceptHeader
            }));
          } catch (o) {
            throw o instanceof Wo && (o.code === ps.Unimplemented || o.code === ps.Unavailable) ? new Jar(o.code) : o;
          }
          return {
            status: s.status,
            statusText: s.statusText,
            headers: {
              ...s.headers
            },
            body: s.body
          };
        }
      }, ecr = re([C(0, ju), C(1, hBo), C(2, zr)], ecr), un(pBo, ecr, 1, 1);
    }
  });
function tcr(e, t) {
  return t.statusText !== "" ? `${e} error: ${t.status} ${t.statusText}` : `${e} error: ${t.status}`;
}
function jXh(e) {
  return rZh.some(t => t.test(e)) ? !1 : iZh.some(t => t.test(e));
}
function mBo(e, t) {
  return /\.vercel\.app/i.test(t) ? "Vercel Preview" : /\.netlify\.(app|com)/i.test(t) ? "Netlify Preview" : /\.railway\.app/i.test(t) || /\.up\.railway\.app/i.test(t) ? "Railway Preview" : /\.onrender\.com/i.test(t) ? "Render Preview" : /\.herokuapp\.com/i.test(t) ? "Heroku Preview" : /\.amplifyapp\.com/i.test(t) ? "Amplify Preview" : /\.pages\.dev/i.test(t) || /\.workers\.dev/i.test(t) ? "Cloudflare Preview" : /\.surge\.sh/i.test(t) ? "Surge Preview" : /\.fly\.dev/i.test(t) ? "Fly.io Preview" : /\.deno\.dev/i.test(t) ? "Deno Preview" : e.replace(/[-_]/g, " ").trim() || "Preview";
}
function X7_(e, t) {
  const n = [];
  for (const s of e) s.__typename === "CheckRun" ? s.detailsUrl && jXh(s.detailsUrl) && n.push({
    name: mBo(s.name, s.detailsUrl),
    url: s.detailsUrl
  }) : s.__typename === "StatusContext" && s.targetUrl && jXh(s.targetUrl) && n.push({
    name: mBo(s.context, s.targetUrl),
    url: s.targetUrl
  });
  console.debug("[GithubPRService] Deployments received:", t.length);
  for (const s of t) {
    const o = s.latestStatus?.environmentUrl;
    if (o) {
      const a = mBo(s.environment, o);
      n.push({
        name: a,
        url: o
      });
    }
  }
  const i = [],
    r = new Set();
  for (const s of n) r.has(s.url) || (r.add(s.url), i.push(s));
  return i;
}