var qYt,
  FPn = L({
    "aiFileInfoService.js"() {
      "use strict";

      E(), XFe(), ju(), qu(), za(), uM(), qt(), $Ce(), Ve(), Yi(), Sn(), A0(), qc(), Js(), Pm(), ds(), ur(), Vi(), fs(), Un(), UC(), er(), wr(), cd(), ple(), Hl(), iS(), Llt(), xv(), wR(), ex(), x2(), Nd(), $o(), bs(), sh(), If(), Ult(), YT(), NPi(), fT(), zo(), Hwl(), qYt = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
          super(), this.editorGroupsService = t, this.workspaceContextService = e, this.textModelService = n, this.editorService = i, this.cursorIgnoreService = r, this.remoteAgentService = s, this.fileService = o, this.pathService = a, this.appLayoutService = l, this.composerEventService = c, this.composerDataService = u, this.experimentService = d, this.configurationService = h, this.storageService = p, this.terminalService = f, this.terminalGroupService = g, this.viewsService = _, this.contextKeyService = b, this.commandService = y, this._onDidChangeActiveEditor = this._register(new Ze()), this.onDidChangeActiveEditor = this._onDidChangeActiveEditor.event, this._onDidChangeVisibleEditors = this._register(new Ze()), this.onDidChangeVisibleEditors = this._onDidChangeVisibleEditors.event, this._onDidChangeIdeEditorsState = this._register(new Ze()), this.onDidChangeIdeEditorsState = this._onDidChangeIdeEditorsState.event, this.lastActiveGroups = [], this._didSetupActiveGroupTracking = !1, this._isPersistingIdeState = !1, this._hasPendingPersist = !1, this._setupActiveGroupTracking(), this._setupEditorChangeListeners(), this._setupAgentLayoutPaneListener(), this._setupTerminalChangeListeners(), this.updateIdeEditorsStateAsync();
        }
        get controlProvider() {
          return this._controlProvider;
        }
        registerControlProvider(t, e) {
          if (this._controlProvider) throw new Error("ControlProvider already registered");
          return this._controlProvider = e, On(() => {
            this._controlProvider = void 0;
          });
        }
        async getCurrentFileInfo(t, e) {
          if (e?.actuallyReadFromOverrideURI === !0 && t !== void 0) {
            if (this.cursorIgnoreService.shouldBlockUriFromReading(t)) return;
            let o;
            try {
              o = await this.textModelService.createModelReference(t);
              const a = o.object.textEditorModel,
                l = a.getValue(),
                c = a.getLanguageIdAtPosition(1, 1) ?? "";
              return new nI({
                cursorPosition: void 0,
                selection: void 0,
                relativeWorkspacePath: this.workspaceContextService.asRelativePath(t),
                contents: l,
                contentsStartAtLine: 1,
                languageId: c,
                alternativeVersionId: a.getAlternativeVersionId(),
                totalNumberOfLines: a.getLineCount(),
                workspaceRootPath: this.workspaceContextService.getWorkspaceFolder(t)?.uri.fsPath ?? ""
              });
            } finally {
              o?.dispose();
            }
          }
          const n = this.getCurrentFileInfoSyncWithoutDataframes(t);
          if (n === void 0) return n;
          if (n.relativeWorkspacePath === "") return;
          const i = n.relativeWorkspacePath,
            r = i.match(/^[a-zA-Z]:\\/) ? st.file(i) : this.workspaceContextService.resolveRelativePath(RIt(i));
          if (this.cursorIgnoreService.shouldBlockUriFromReading(r)) return;
          let s = await this.getDataframesFromNotebook();
          return s || (s = []), n.dataframes = s, n;
        }
        async getDataframesFromNotebook() {
          const t = this.editorService.activeEditorPane?.input?.resource;
          if (!t || !t.path.endsWith(".ipynb")) return;
          if (!t) return [];
          const e = await this.controlProvider?.getDataframeSummary(t);
          return e ? e.map(n => new Rwr({
            name: n.name,
            shape: n.shape,
            dataDimensionality: n.dataDimensionality,
            columns: n.columns.map(i => new b9o({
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
            const t = this.editorService.visibleEditorPanes;
            this._onDidChangeVisibleEditors.fire(t);
          })), this._register(this.editorService.onDidActiveEditorChange(() => {
            this.updateIdeEditorsState();
            const t = this.getLastActiveFileEditor();
            this._onDidChangeActiveEditor.fire(t), this._persistIdeStateLite();
          }));
        }
        _setupTerminalChangeListeners() {
          this.terminalService && this._register(this.terminalService.onDidChangeActiveInstance(() => {
            this.updateIdeEditorsState();
          })), this._register(this.viewsService.onDidChangeViewVisibility(t => {
            t.id === OA && this.updateIdeEditorsState();
          }));
        }
        _setupActiveGroupTracking() {
          const t = e => {
            e !== void 0 && (this.lastActiveGroups = this.lastActiveGroups.filter(n => n !== e), this.lastActiveGroups.push(e));
          };
          this._register(this.editorGroupsService.mainPart.onDidLayout(() => {
            if (this._didSetupActiveGroupTracking) return;
            this._didSetupActiveGroupTracking = !0;
            const e = this.editorGroupsService.groups.map(n => n.id);
            this.lastActiveGroups = e.filter(n => !this.lastActiveGroups.includes(n)).concat(this.lastActiveGroups), t(this.editorGroupsService.activeGroup.id), this.updateIdeEditorsStateAsync();
          })), this._register(this.editorGroupsService.onDidChangeActiveGroup(e => {
            t(e.id);
          }));
        }
        getLastActiveFileEditor() {
          let t = this.editorService.activeEditorPane;
          if (t?.input?.resource && xdl(t.input.resource.scheme)) return t;
          for (const e of this.lastActiveGroups.slice().reverse()) if (t = this.editorGroupsService.getGroup(e)?.activeEditorPane, !(!t?.input?.resource || !xdl(t.input.resource.scheme))) break;
          return t;
        }
        getCurrentFileInfoSyncWithoutDataframes(t) {
          const e = this.getLastActiveFileEditor(),
            n = e?.getControl();
          let i = t ?? $m.getOriginalUri(e?.input);
          if (i?.scheme === Mt.aiChat) return;
          const r = WYt(e);
          let s = "",
            o,
            a,
            l;
          if (r) {
            const g = r.getCellsInRange();
            let _ = r.getActiveCell()?.id,
              b = g.findIndex(I => I.id === _);
            const y = g.map(I => I.getText()),
              k = g.map(I => I.model.outputs).map(I => {
                const A = I.map(P => P.outputs.map(N => {
                  if (N.mime === "text/plain") return N.data.toString();
                  if (N.mime === "application/vnd.code.notebook.error") {
                    const O = N.data.toString();
                    let U = JSON.parse(O);
                    const j = U.stack.replace(/\x1B\[([0-9]{1,2}(;[0-9]{1,2})?)?[m|K]/g, "").replace(/\u001b\[0/g, "");
                    return U = {
                      ...U,
                      stack: j
                    }, JSON.stringify(U, null, 2);
                  } else if (N.mime === "application/vnd.code.notebook.stderr") return N.data.toString();
                  return "";
                }).join(`

`)).join(`

`);
                return A.length > 400 ? A.slice(0, 200) + `
...output cropped...
` + A.slice(-200) : A;
              });
            let w = 0;
            s = y.map((I, A) => {
              if (I === "" || I === void 0) return "";
              const P = `in[${A}]: ${I}`;
              if (k[A] === "" || k[A] === void 0) return P;
              const M = `out[${A}]: ${k[A]}`;
              return `${P}

${M}`;
            }).map((I, A) => (A < b && (w = w + I.split(`
`).length + 2), I)).join(`

`), i = r.textModel?.uri ?? i, o = new rr(w + 1, 1), a = new zt(o.lineNumber, 1, o.lineNumber, 1);
          } else {
            const g = e?.getControl();
            if (o = g?.getPosition() ?? new rr(1, 1), a = g?.getSelection() ?? new zt(o.lineNumber, o.column, o.lineNumber, o.column), Gj(g)) {
              const b = g.getModel(),
                y = b?.original.getValue(),
                S = b?.modified.getValue();
              s = `Original File:
${y}
Modified File:
${S}`, i = b?.modified.uri;
            } else if (R_1(g)) s = "";else {
              const _ = g?.getModel();
              s = _?.getValue() ?? "", l = _?.getAlternativeVersionId();
            }
          }
          let c = "";
          Z1(n) && (c = n.getModel()?.getLanguageIdAtPosition(o.lineNumber, o.column) ?? "");
          const u = new pW({
              line: vg(o.lineNumber - 1),
              column: vg(o.column - 1)
            }),
            d = new Pte({
              startPosition: new pW({
                line: vg(a.startLineNumber - 1),
                column: vg(a.startColumn - 1)
              }),
              endPosition: new pW({
                line: vg(a.endLineNumber - 1),
                column: vg(a.endColumn - 1)
              })
            }),
            h = s.split(`
`).length;
          let p = 1;
          if (s.length > 100 * 2e4) {
            const _ = s.split(`
`),
              b = u.line;
            let y = Math.max(0, b - Math.floor(2e3 / 2)),
              S = Math.min(_.length, b + Math.ceil(2e3 / 2));
            S - y < 2e3 && (y === 0 ? S = Math.min(_.length, y + 2e3) : S === _.length && (y = Math.max(0, S - 2e3))), p = y + 1, s = _.slice(y, S).join(`
`), u.line -= y, d.startPosition.line -= y, d.endPosition.line -= y;
          }
          return new nI({
            cursorPosition: u,
            selection: d,
            relativeWorkspacePath: i ? this.workspaceContextService.asRelativePath(i) : "",
            contents: s,
            contentsStartAtLine: p,
            languageId: c,
            alternativeVersionId: l,
            totalNumberOfLines: h
          });
        }
        _setupAgentLayoutPaneListener() {
          this._register(this.composerEventService.onDidUpdateAgentLayoutPane(t => {
            switch (t.type) {
              case "code-selection":
                {
                  const e = t.relativePath,
                    n = this.remoteAgentService.getConnection() !== null,
                    i = new JBt({
                      relativePath: e,
                      absolutePath: iR(this.workspaceContextService.resolveRelativePath(e), !0, n)
                    }),
                    r = this.ideEditorsState?.recentlyViewedFiles ?? [],
                    s = new ZBt({
                      visibleFiles: [i],
                      recentlyViewedFiles: r
                    });
                  this.ideEditorsState = s, this._onDidChangeIdeEditorsState.fire(s);
                  break;
                }
              case "cleared":
                {
                  const e = this.ideEditorsState?.recentlyViewedFiles ?? [],
                    n = new ZBt({
                      visibleFiles: [],
                      recentlyViewedFiles: e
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
          const e = this.composerDataService.selectedComposer?.gitWorktree?.worktreePath;
          return e && typeof e == "string" && e.length > 0 ? e : void 0;
        }
        normalizePathString(t) {
          if (!t) return "";
          let e = t.replace(/\\/g, "/");
          return e.endsWith("/") && (e = e.slice(0, -1)), e;
        }
        normalizeUriPath(t) {
          const e = t.scheme === Mt.vscodeRemote ? t.path : t.fsPath;
          return this.normalizePathString(e || t.path);
        }
        isUriInWorkspace(t) {
          const e = this.workspaceContextService.getWorkspaceFolder(t);
          if (!e) return !1;
          const n = this.normalizeUriPath(t),
            i = this.normalizeUriPath(e.uri);
          return !n || !i ? !1 : n === i || n.startsWith(`${i}/`);
        }
        isUriInCurrentWorktree(t) {
          const e = this.getCurrentWorktreePath();
          if (!e) return !1;
          const n = this.normalizeUriPath(t),
            i = this.normalizePathString(e);
          return !n || !i ? !1 : n === i || n.startsWith(`${i}/`);
        }
        toIdeEditorsStateFile(t, e) {
          if (t.isTerminal) return new JBt({
            relativePath: t.path,
            absolutePath: t.path
          });
          const n = t.resolvedUri ?? this.workspaceContextService.resolveRelativePath(t.path);
          if (n) return new JBt({
            relativePath: t.path,
            absolutePath: iR(n, !0, e)
          });
        }
        shouldIncludeFileInAgent(t, e) {
          return !e || !this.isUriInWorkspace(e) ? !1 : this.getCurrentWorktreePath() ? this.isUriInCurrentWorktree(e) : !k_0(t);
        }
        async _updateIdeEditorsState() {
          const e = [...[Mt.file, Mt.vscodeRemote, Mt.vscodeNotebook, Mt.git], Mt.vscodeTerminal],
            n = [];
          for (const p of this.editorService.visibleEditors) {
            const f = p.resource;
            if (!f || !e.includes(f.scheme)) continue;
            if (f.scheme === Mt.vscodeTerminal) {
              const b = await this.terminalService.getTerminalFilePathFromResource(f);
              n.push({
                path: b,
                isTerminal: !0,
                resolvedUri: void 0
              });
              continue;
            }
            const g = this.workspaceContextService.asRelativePath(f);
            if (!g) continue;
            const _ = this.workspaceContextService.resolveRelativePath(g);
            _ && n.push({
              path: g,
              isTerminal: !1,
              resolvedUri: _
            });
          }
          const i = [],
            r = new Set();
          for (const p of n) {
            if (p.isTerminal) {
              r.has(p.path) || (r.add(p.path), i.push(p));
              continue;
            }
            const f = p.resolvedUri;
            this.isUriInWorkspace(f) && (this.cursorIgnoreService.shouldBlockUriFromReading(f) || this.shouldIncludeFileInAgent(p.path, f) && (r.has(p.path) || (r.add(p.path), i.push(p))));
          }
          if (this.contextKeyService.getContextKeyValue(is.viewShowing.key)) {
            const p = this.terminalGroupService.activeGroup;
            if (p) {
              for (const f of p.terminalInstances) if (f.instanceId !== void 0 && f.target === Jb.Panel) {
                if (f.resource.scheme !== Mt.vscodeTerminal) continue;
                const g = await this.terminalService.getTerminalFilePathFromResource(f.resource);
                r.has(g) || (r.add(g), i.push({
                  path: g,
                  isTerminal: !0,
                  resolvedUri: void 0
                }));
              }
            }
          }
          let a = (this.ideEditorsState?.recentlyViewedFiles ?? []).map(p => {
            const f = p.relativePath,
              _ = JCt(f) !== null,
              b = _ ? void 0 : this.workspaceContextService.resolveRelativePath(f);
            return {
              path: f,
              isTerminal: _,
              resolvedUri: b
            };
          });
          a = a.filter(p => {
            if (p.isTerminal) return !0;
            const f = p.resolvedUri;
            return f ? this.shouldIncludeFileInAgent(p.path, f) : !1;
          });
          const l = this.editorService.activeEditor?.resource;
          let c;
          if (l && e.includes(l.scheme)) if (l.scheme === Mt.vscodeTerminal) c = {
            path: await this.terminalService.getTerminalFilePathFromResource(l),
            isTerminal: !0,
            resolvedUri: void 0
          };else {
            const p = this.workspaceContextService.asRelativePath(l);
            if (p) {
              const f = this.workspaceContextService.resolveRelativePath(p);
              f && this.isUriInWorkspace(f) && (c = {
                path: p,
                isTerminal: !1,
                resolvedUri: f
              });
            }
          }
          let u = [...a];
          if (c && u.at(-1)?.path !== c.path) if (c.isTerminal) u = u.filter(f => f.path !== c.path), u.push(c);else {
            const f = c.resolvedUri;
            f && !this.cursorIgnoreService.shouldBlockUriFromReading(f) && this.shouldIncludeFileInAgent(c.path, f) && (u = u.filter(g => g.path !== c.path), u.push(c));
          }
          u.length > 10 && (u = u.slice(-10));
          const d = this.remoteAgentService.getConnection() !== null,
            h = new ZBt({
              visibleFiles: i.map(p => this.toIdeEditorsStateFile(p, d)).filter(p => !!p),
              recentlyViewedFiles: u.map(p => this.toIdeEditorsStateFile(p, d)).filter(p => !!p)
            });
          this.ideEditorsState = h, this._onDidChangeIdeEditorsState.fire(h);
        }
        async _persistIdeStateLite() {
          if (this._isPersistingIdeState) {
            this._hasPendingPersist = !0;
            return;
          }
          this._isPersistingIdeState = !0;
          try {
            const t = this.editorService.activeEditor?.resource,
              e = this.remoteAgentService.getConnection() !== null;
            if (!t || !xdl(t.scheme)) return;
            const n = this.workspaceContextService.asRelativePath(t);
            if (!n) return;
            const i = this.workspaceContextService.resolveRelativePath(n);
            if (!i || !this.isUriInWorkspace(i) || this.cursorIgnoreService.shouldBlockUriFromReading(i)) return;
            const r = iR(i, !0, e);
            if (!r) return;
            const s = await this.pathService.userHome({
                preferLocal: !1
              }),
              o = st.joinPath(s, ".cursor"),
              a = st.joinPath(o, "ide_state.json");
            let l = [];
            try {
              if (await this.fileService.exists(a)) {
                const p = (await this.fileService.readFile(a)).value.toString();
                l = itl.fromJsonString(p).recentlyViewedFiles;
              }
            } catch {}
            let c = l;
            c = c.filter(h => h.absolutePath !== r), c.unshift(new ntl({
              relativePath: n,
              absolutePath: r
            })), c.length > 10 && (c = c.slice(0, 10));
            const d = new itl({
              recentlyViewedFiles: c
            }).toJsonString();
            try {
              (await this.fileService.exists(o)) || (await this.fileService.createFolder(o));
            } catch {
              await this.fileService.createFolder(o);
            }
            await this.fileService.writeFile(a, Ar.fromString(d));
          } catch {} finally {
            this._isPersistingIdeState = !1, this._hasPendingPersist && (this._hasPendingPersist = !1, this._persistIdeStateLite());
          }
        }
      }, Ae([CZ(1e4)], qYt.prototype, "_persistIdeStateLite", null), qYt = Ae([F(0, wa), F(1, kr), F(2, zh), F(3, mr), F(4, NE), F(5, Fh), F(6, Vr), F(7, yd), F(8, EG), F(9, Xb), F(10, no), F(11, Pr), F(12, fi), F(13, yi), F(14, uy), F(15, IV), F(16, bb), F(17, Dr), F(18, sr)], qYt), Cn(PIt, qYt, 1);
    }
  }),
  LPi,
  jGf,
  tgs = L({
    "diffingService.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), LPi = gl("diffingService"), jGf = class extends at {
        constructor() {
          super(), this._diffingProvider = void 0;
        }
        async wordDiff(t, e) {
          return this._diffingProvider ? this._diffingProvider.wordDiff(t, e) : (console.error("No diffing provider registered"), {
            changes: [{
              value: e,
              added: !0
            }, {
              value: t,
              removed: !0
            }]
          });
        }
        registerDiffingProvider(t) {
          this._diffingProvider = t;
        }
        unregisterDiffingProvider() {
          this._diffingProvider = void 0;
        }
      }, Cn(LPi, jGf, 1, 1);
    }
  }),
  fVe,
  jlt = L({
    "fastContextService.js"() {
      "use strict";

      E(), kt(), fVe = Qn("fastContextService");
    }
  });
function w_0(t) {
  try {
    const n = new URL(t).pathname.split("/").filter(i => i);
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
function ngs(t) {
  try {
    const n = new URL(t).pathname.split("/").filter(Boolean);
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
function C_0(t) {
  return t.replace(/\x1b\[[0-9;]*m/g, "").replace(/\[[\d;]*m/g, "").replace(/##\[error\]/g, "\u274C ERROR:").replace(/##\[warning\]/g, "\u26A0\uFE0F WARNING:").replace(/##\[notice\]/g, "\u2139\uFE0F NOTICE:").replace(/##\[group\]/g, "\u25B6 ").replace(/##\[endgroup\]/g, "").replace(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d+Z\s*/gm, "").replace(/\n{3,}/g, `

`).trim();
}
var T_0 = L({
    "ciParsingUtils.js"() {
      "use strict";

      E();
    }
  }),
  Wwl,
  Ple,
  igs,
  SMe = L({
    "authentication.js"() {
      "use strict";

      E(), kt(), Wwl = "__", Ple = Qn("IAuthenticationService"), igs = Qn("IAuthenticationExtensionsService");
    }
  }),
  rgs,
  sgs,
  Gwl,
  ogs,
  $Gf = L({
    "GithubService.js"() {
      "use strict";

      E(), _a(), bi(), qt(), Ve(), Un(), kt(), SMe(), rgs = ["repo"], sgs = "github", Gwl = gl("githubService"), ogs = class extends at {
        constructor(t) {
          super(), this.authenticationService = t, this._onDidChangeGitHubConnection = this._register(new Ze()), this.onDidChangeGitHubConnection = this._onDidChangeGitHubConnection.event, this._onDidFinishGitHubLogin = this._register(new Ze()), this.onDidFinishGitHubLogin = this._onDidFinishGitHubLogin.event, this._refreshInFlight = !1, this._refreshPending = !1, this._register(this.authenticationService.onDidChangeSessions(e => {
            e.providerId !== "github" && e.providerId !== "cursor-github" || this._scheduleRefresh();
          })), this._register(this.authenticationService.onDidRegisterAuthenticationProvider(e => {
            e.id !== "github" && e.id !== "cursor-github" || this._scheduleRefresh();
          })), this._register(this.authenticationService.onDidUnregisterAuthenticationProvider(e => {
            e.id !== "github" && e.id !== "cursor-github" || this._scheduleRefresh();
          })), this._scheduleRefresh();
        }
        async hasGitHubConnection() {
          try {
            return (await this.authenticationService.getSessions(sgs, rgs, void 0, !0)).length > 0;
          } catch {
            return !1;
          }
        }
        async triggerGitHubLogin() {
          try {
            return (await this.authenticationService.createSession(sgs, rgs, {
              activateImmediate: !0
            }))?.accessToken ? (this._onDidChangeGitHubConnection.fire(!0), this._onDidFinishGitHubLogin.fire("success"), !0) : (this._onDidFinishGitHubLogin.fire("failed"), !1);
          } catch (t) {
            const e = Ra(t) ? "cancelled" : "failed";
            return this._onDidFinishGitHubLogin.fire(e), !1;
          }
        }
        async getGitHubAccessToken() {
          try {
            return (await this.authenticationService.getSessions(sgs, rgs, void 0, !0))[0]?.accessToken;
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
            const t = await this.hasGitHubConnection();
            this._store.isDisposed || this._onDidChangeGitHubConnection.fire(t);
          } finally {
            this._refreshInFlight = !1, this._refreshPending && !this._store.isDisposed && (this._refreshPending = !1, clearTimeout(this._refreshDebounceTimer), this._refreshDebounceTimer = setTimeout(() => this._scheduleRefresh(), 200));
          }
        }
        dispose() {
          clearTimeout(this._refreshDebounceTimer), super.dispose();
        }
      }, ogs = Ae([F(0, Ple)], ogs), Cn(Gwl, ogs, 1, 1);
    }
  }),
  qwl,
  HGf,
  ags,
  lgs,
  cgs,
  WGf = L({
    "githubRpcClient.js"() {
      "use strict";

      E(), Hu(), Gd(), Ve(), Un(), kt(), jc(), bs(), $Gf(), qwl = gl("githubRpcClient"), HGf = class extends Error {
        constructor() {
          super("No GitHub OAuth session available for the current user"), this.name = "NoGithubSessionError";
        }
      }, ags = class extends Error {
        constructor() {
          super("GithubRpcClient.request called while ide_make_github_request_enabled gate is off"), this.name = "GithubRpcClientGateOffError";
        }
      }, lgs = class extends Error {
        constructor(t) {
          super(`GithubRpc backend rejected MakeGithubRequest (code: ${tr[t]})`), this.code = t, this.name = "GithubRpcBackendDisabledError";
        }
      }, cgs = class extends at {
        constructor(t, e, n) {
          super(), this._aiService = t, this._githubService = e, this._experimentService = n;
        }
        isEnabled() {
          return this._experimentService.checkFeatureGate("ide_make_github_request_enabled", {
            disableExposureLog: !1
          });
        }
        async request(t) {
          if (!this._experimentService.checkFeatureGate("ide_make_github_request_enabled", {
            disableExposureLog: !0
          })) throw new ags();
          const i = t.tokenOverride !== void 0 && t.tokenOverride !== "" ? t.tokenOverride : await this._githubService.getGitHubAccessToken();
          if (i === void 0 || i === "") throw new HGf();
          const r = await this._aiService.backgroundComposerClient();
          let s;
          try {
            s = await r.makeGithubRequest(new MKa({
              method: t.method.toUpperCase(),
              path: t.path,
              bodyJson: t.body !== void 0 ? JSON.stringify(t.body) : void 0,
              githubUserToken: i,
              caller: t.caller,
              host: t.host,
              pathTemplate: t.pathTemplate,
              acceptHeader: t.acceptHeader
            }));
          } catch (o) {
            throw o instanceof Ts && (o.code === tr.Unimplemented || o.code === tr.Unavailable) ? new lgs(o.code) : o;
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
      }, cgs = Ae([F(0, Ql), F(1, Gwl), F(2, Pr)], cgs), Cn(qwl, cgs, 1, 1);
    }
  });
function ugs(t, e) {
  return e.statusText !== "" ? `${t} error: ${e.status} ${e.statusText}` : `${t} error: ${e.status}`;
}
function GGf(t) {
  return rqf.some(e => e.test(t)) ? !1 : iqf.some(e => e.test(t));
}
function zwl(t, e) {
  return /\.vercel\.app/i.test(e) ? "Vercel Preview" : /\.netlify\.(app|com)/i.test(e) ? "Netlify Preview" : /\.railway\.app/i.test(e) || /\.up\.railway\.app/i.test(e) ? "Railway Preview" : /\.onrender\.com/i.test(e) ? "Render Preview" : /\.herokuapp\.com/i.test(e) ? "Heroku Preview" : /\.amplifyapp\.com/i.test(e) ? "Amplify Preview" : /\.pages\.dev/i.test(e) || /\.workers\.dev/i.test(e) ? "Cloudflare Preview" : /\.surge\.sh/i.test(e) ? "Surge Preview" : /\.fly\.dev/i.test(e) ? "Fly.io Preview" : /\.deno\.dev/i.test(e) ? "Deno Preview" : t.replace(/[-_]/g, " ").trim() || "Preview";
}
function E_0(t, e) {
  const n = [];
  for (const s of t) s.__typename === "CheckRun" ? s.detailsUrl && GGf(s.detailsUrl) && n.push({
    name: zwl(s.name, s.detailsUrl),
    url: s.detailsUrl
  }) : s.__typename === "StatusContext" && s.targetUrl && GGf(s.targetUrl) && n.push({
    name: zwl(s.context, s.targetUrl),
    url: s.targetUrl
  });
  console.debug("[GithubPRService] Deployments received:", e.length);
  for (const s of e) {
    const o = s.latestStatus?.environmentUrl;
    if (o) {
      const a = zwl(s.environment, o);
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