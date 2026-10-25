b([gt], ke.prototype, "onDidChangeOperations", 1), b([Ne], ke.prototype, "status", 1), b([Ne], ke.prototype, "refresh", 1), b([Ne], ke.prototype, "fastForwardBranch", 1), b([Tr], ke.prototype, "getBranchBase", 1), b([Ne], ke.prototype, "fetchDefault", 1), b([Ne], ke.prototype, "fetchPrune", 1), b([Ne], ke.prototype, "fetchAll", 1), b([Ne], ke.prototype, "pullWithRebase", 1), b([Ne], ke.prototype, "pull", 1), b([Ne], ke.prototype, "push", 1), b([Ne], ke.prototype, "sync", 1), b([ot(500)], ke.prototype, "eventuallyClassifyPendingStatusIgnorePaths", 1), b([ot(1e3)], ke.prototype, "eventuallyUpdateWhenIdleAndWait", 1), b([Ne], ke.prototype, "updateWhenIdleAndWait", 1);
var Ii = ke,
  Hr = class {
    constructor(e) {
      this._repositoryResolver = e;
      this.visible = !1;
      this._disposables = [];
      this._disposables.push(g.window.registerQuickDiffProvider({
        scheme: "file"
      }, this, g.l10n.t("Git local changes (working tree + index)")));
    }
    provideOriginalResource(e) {
      let t = this._repositoryResolver.getRepository(e);
      if (t && t.indexGroup.resourceStates.some(i => z(i.resourceUri.fsPath, e.fsPath))) return Z(e, "HEAD", {
        replaceFileExtension: !0
      });
    }
    dispose() {
      this._disposables = j(this._disposables);
    }
  };
var ge = ie(require("path")),
  Qe = ie(require("fs")),
  In = ie(require("os")),
  ml = ie(require("vscode"));
var Bi = class {
  constructor(e, t) {
    this.repository = e;
    this.index = t;
  }
  get label() {
    return ge.basename(this.repository.root);
  }
  get description() {
    return [this.repository.headLabel, this.repository.syncLabel].filter(e => !!e).join(" ");
  }
};
b([gt], Bi.prototype, "label", 1), b([gt], Bi.prototype, "description", 1);
var Bn = class {
    constructor(e) {
      this.workspaceState = e;
      this._repositories = new Set(e.get("closedRepositories", [])), this.onDidChangeRepositories();
    }
    get repositories() {
      return [...this._repositories.values()];
    }
    addRepository(e) {
      this._repositories.add(e), this.onDidChangeRepositories();
    }
    deleteRepository(e) {
      let t = this._repositories.delete(e);
      return t && this.onDidChangeRepositories(), t;
    }
    isRepositoryClosed(e) {
      return this._repositories.has(e);
    }
    onDidChangeRepositories() {
      this.workspaceState.update("closedRepositories", [...this._repositories.values()]), P.commands.executeCommand("setContext", "git.closedRepositoryCount", this._repositories.size);
    }
  },
  _n = class {
    constructor(e) {
      this.globalState = e;
      this._repositories = new Set();
      this.onDidChangeRepositories();
    }
    get repositories() {
      return [...this._repositories.values()];
    }
    addRepository(e) {
      this._repositories.add(e), this.onDidChangeRepositories();
    }
    deleteRepository(e) {
      let t = this._repositories.delete(e);
      return t && this.onDidChangeRepositories(), t;
    }
    hasRepository(e) {
      return this._repositories.has(e);
    }
    openRepository(e) {
      this.globalState.update(`parentRepository:${e}`, !0), this.deleteRepository(e);
    }
    onDidChangeRepositories() {
      P.commands.executeCommand("setContext", "git.parentRepositoryCount", this._repositories.size);
    }
  },
  On = class {
    constructor() {
      this._repositories = new Map();
      this.onDidChangeRepositories();
    }
    get repositories() {
      return [...this._repositories.keys()];
    }
    addRepository(e, t) {
      this._repositories.set(e, t), this.onDidChangeRepositories();
    }
    deleteRepository(e) {
      let t = this._repositories.delete(e);
      return t && this.onDidChangeRepositories(), t;
    }
    getRepositoryPath(e) {
      return this._repositories.get(e);
    }
    hasRepository(e) {
      return this._repositories.has(e);
    }
    onDidChangeRepositories() {
      P.commands.executeCommand("setContext", "git.unsafeRepositoryCount", this._repositories.size);
    }
  },
  Ht = class {
    constructor(e, t, i, r, o, s) {
      this.git = e;
      this.askpass = t;
      this.globalState = i;
      this.workspaceState = r;
      this.logger = o;
      this.telemetryReporter = s;
      this._onDidOpenRepository = new P.EventEmitter();
      this.onDidOpenRepository = this._onDidOpenRepository.event;
      this._onDidCloseRepository = new P.EventEmitter();
      this.onDidCloseRepository = this._onDidCloseRepository.event;
      this._onDidChangeRepository = new P.EventEmitter();
      this.onDidChangeRepository = this._onDidChangeRepository.event;
      this._onDidChangeOriginalResource = new P.EventEmitter();
      this.onDidChangeOriginalResource = this._onDidChangeOriginalResource.event;
      this.openRepositories = [];
      this.possibleGitRepositoryPaths = new Set();
      this._onDidChangeState = new P.EventEmitter();
      this.onDidChangeState = this._onDidChangeState.event;
      this._onDidPublish = new P.EventEmitter();
      this.onDidPublish = this._onDidPublish.event;
      this._state = "uninitialized";
      this.remoteSourcePublishers = new Set();
      this._onDidAddRemoteSourcePublisher = new P.EventEmitter();
      this.onDidAddRemoteSourcePublisher = this._onDidAddRemoteSourcePublisher.event;
      this._onDidRemoveRemoteSourcePublisher = new P.EventEmitter();
      this.onDidRemoveRemoteSourcePublisher = this._onDidRemoveRemoteSourcePublisher.event;
      this.postCommitCommandsProviders = new Set();
      this._onDidChangePostCommitCommandsProviders = new P.EventEmitter();
      this.onDidChangePostCommitCommandsProviders = this._onDidChangePostCommitCommandsProviders.event;
      this.branchProtectionProviders = new Map();
      this._onDidChangeBranchProtectionProviders = new P.EventEmitter();
      this.onDidChangeBranchProtectionProviders = this._onDidChangeBranchProtectionProviders.event;
      this.pushErrorHandlers = new Set();
      this.historyItemDetailsProviders = new Set();
      this._workspaceFolders = new Map();
      this._initialStatusLimiter = new Pt(5);
      this.disposables = [];
      this._closedRepositoriesManager = new Bn(r), this._parentRepositoriesManager = new _n(i), this._unsafeRepositoriesManager = new On();
      let a = In.homedir();
      a && (this._cursorWorktreesDir = ge.normalize(ge.join(a, ".cursor", "worktrees"))), P.workspace.onDidChangeWorkspaceFolders(this.onDidChangeWorkspaceFolders, this, this.disposables), P.window.onDidChangeVisibleTextEditors(this.onDidChangeVisibleTextEditors, this, this.disposables), P.window.onDidChangeActiveTextEditor(this.onDidChangeActiveTextEditor, this, this.disposables), P.workspace.onDidChangeConfiguration(this.onDidChangeConfiguration, this, this.disposables);
      let l = P.workspace.createFileSystemWatcher("**");
      this.disposables.push(l), this.controlProvider = new Mn(this.logger), this.disposables.push(this.controlProvider);
      let u = je(l.onDidChange, l.onDidCreate, l.onDidDelete),
        d = V(u, p => /\/\.git/.test(p.path));
      V(d, p => !this.getRepository(p))(this.onPossibleGitRepositoryChange, this, this.disposables), this.setState("uninitialized"), this.doInitialScan().finally(() => this.setState("initialized"));
    }
    get repositories() {
      return this.openRepositories.filter(e => e.openEventFired).map(e => e.repository);
    }
    firePublishEvent(e, t) {
      this._onDidPublish.fire({
        repository: new Ee(e),
        branch: t
      });
    }
    get state() {
      return this._state;
    }
    setState(e) {
      this._state = e, this._onDidChangeState.fire(e), P.commands.executeCommand("setContext", "git.state", e);
    }
    get isInitialized() {
      return this._state === "initialized" ? Promise.resolve() : qe(V(this.onDidChangeState, e => e === "initialized"));
    }
    get unsafeRepositories() {
      return this._unsafeRepositoriesManager.repositories;
    }
    get parentRepositories() {
      return this._parentRepositoriesManager.repositories;
    }
    get closedRepositories() {
      return [...this._closedRepositoriesManager.repositories];
    }
    async doInitialScan() {
      this.logger.info("[Model][doInitialScan] Initial repository scan started");
      let e = P.workspace.getConfiguration("git"),
        t = e.get("autoRepositoryDetection"),
        i = e.get("openRepositoryInParentFolders", "prompt");
      this.logger.trace(`[Model][doInitialScan] Settings: autoRepositoryDetection=${t}, openRepositoryInParentFolders=${i}`);
      let r = () => Promise.all([this.onDidChangeWorkspaceFolders({
        added: P.workspace.workspaceFolders || [],
        removed: []
      }), this.onDidChangeVisibleTextEditors(P.window.visibleTextEditors), this.scanWorkspaceFolders()]);
      e.get("showProgress", !0) ? await P.window.withProgress({
        location: P.ProgressLocation.SourceControl
      }, r) : await r(), this.parentRepositories.length !== 0 && i === "prompt" ? this.showParentRepositoryNotification() : this.unsafeRepositories.length !== 0 && this.showUnsafeRepositoryNotification(), this.telemetryReporter.sendTelemetryEvent("git.repositoryInitialScan", {
        autoRepositoryDetection: String(t)
      }, {
        repositoryCount: this.openRepositories.length
      }), this.logger.info(`[Model][doInitialScan] Initial repository scan completed - repositories (${this.openRepositories.length}), closed repositories (${this.closedRepositories.length}), parent repositories (${this.parentRepositories.length}), unsafe repositories (${this.unsafeRepositories.length})`);
    }
    async rescanRepositories() {
      let e = () => Promise.all([this.onDidChangeWorkspaceFolders({
        added: P.workspace.workspaceFolders || [],
        removed: []
      }), this.onDidChangeVisibleTextEditors(P.window.visibleTextEditors), this.scanWorkspaceFolders()]);
      try {
        let i = ".cursor/worktrees",
          o = P.workspace.getConfiguration("git").get("showCursorWorktrees", !1) === !0,
          s = In.homedir();
        if (s && s.length > 0) {
          let a = ge.join(s, ...i.split("/")),
            l = ge.normalize(a);
          if (o) {
            for (let {
              repository: u
            } of this.openRepositories) try {
              await u.status();
            } catch {}
            try {
              let u = await Qe.promises.readdir(l, {
                  withFileTypes: !0
                }),
                d = [];
              for (let f of u) {
                if (!f.isDirectory()) continue;
                let y = ge.join(l, f.name);
                try {
                  let C = ge.join(y, ".git"),
                    S = await Qe.promises.stat(C);
                  if (S.isFile() || S.isDirectory()) {
                    d.push(y);
                    continue;
                  }
                } catch {}
                try {
                  let C = await Qe.promises.readdir(y, {
                    withFileTypes: !0
                  });
                  for (let S of C) {
                    if (!S.isDirectory()) continue;
                    let k = ge.join(y, S.name);
                    try {
                      let G = ge.join(k, ".git"),
                        I = await Qe.promises.stat(G);
                      (I.isFile() || I.isDirectory()) && d.push(k);
                    } catch {}
                  }
                } catch (C) {
                  this.logger.trace(`[Model][rescanRepositories] Failed to read directory ${y}: ${C}`);
                }
              }
              let h = new Set(this.openRepositories.map(f => ge.basename(f.repository.root).toLowerCase())),
                p = [];
              for (let f of d) {
                let C = ge.basename(ge.dirname(f)).toLowerCase();
                h.has(C) && p.push(f);
              }
              for (let f of p) this._closedRepositoriesManager.deleteRepository(f), await this.openRepository(f, !0, !0);
            } catch {}
          } else for (let {
            repository: u
          } of [...this.openRepositories]) (z(u.root, l) || me(l, u.root)) && this.close(u);
        }
      } catch {}
      P.workspace.getConfiguration("git").get("showProgress", !0) ? await P.window.withProgress({
        location: P.ProgressLocation.SourceControl
      }, e) : await e();
    }
    async scanWorkspaceFolders() {
      try {
        let e = P.workspace.getConfiguration("git"),
          t = e.get("autoRepositoryDetection");
        if (t !== !0 && t !== "subFolders") return;
        await Promise.all((P.workspace.workspaceFolders || []).map(async i => {
          let r = i.uri.fsPath;
          this.logger.trace(`[Model][scanWorkspaceFolders] Workspace folder: ${r}`);
          let o = (P.workspace.isTrusted ? P.workspace.getConfiguration("git", i.uri) : e).get("repositoryScanMaxDepth", 1),
            s = (P.workspace.isTrusted ? P.workspace.getConfiguration("git", i.uri) : e).get("repositoryScanIgnoredFolders", []),
            a = new Set(await this.traverseWorkspaceFolder(r, o, s)),
            l = (P.workspace.isTrusted ? P.workspace.getConfiguration("git", i.uri) : e).get("scanRepositories") || [];
          this.logger.trace(`[Model][scanWorkspaceFolders] Workspace scan settings: repositoryScanMaxDepth=${o}; repositoryScanIgnoredFolders=[${s.join(", ")}]; scanRepositories=[${l.join(", ")}]`);
          for (let u of l) {
            if (u === ".git") {
              this.logger.trace("[Model][scanWorkspaceFolders] '.git' not supported in 'git.scanRepositories' setting.");
              continue;
            }
            if (ge.isAbsolute(u)) {
              let d = P.l10n.t('Absolute paths not supported in "git.scanRepositories" setting.');
              this.logger.warn(`[Model][scanWorkspaceFolders] ${d}`), console.warn(d);
              continue;
            }
            a.add(ge.join(r, u));
          }
          this.logger.trace(`[Model][scanWorkspaceFolders] Workspace scan sub folders: [${[...a].join(", ")}]`), await Promise.all([...a].map(u => this.openRepository(u)));
        }));
      } catch (e) {
        this.logger.warn(`[Model][scanWorkspaceFolders] Error: ${e}`);
      }
    }
    async traverseWorkspaceFolder(e, t, i) {
      let r = [],
        o = [{
          path: e,
          depth: 0
        }];
      for (; o.length > 0;) {
        let s = o.shift(),
          a = [];
        try {
          a.push(...(await Qe.promises.readdir(s.path, {
            withFileTypes: !0
          }))), s.depth !== 0 && r.push(s.path);
        } catch (l) {
          this.logger.warn(`[Model][traverseWorkspaceFolder] Unable to read workspace folder '${s.path}': ${l}`);
          continue;
        }
        if (s.depth < t || t === -1) {
          let l = a.filter(u => u.isDirectory() && u.name !== ".git" && !i.find(d => z(u.name, d))).map(u => ge.join(s.path, u.name));
          o.push(...l.map(u => ({
            path: u,
            depth: s.depth + 1
          })));
        }
      }
      return r;
    }
    onPossibleGitRepositoryChange(e) {
      P.workspace.getConfiguration("git").get("autoRepositoryDetection") !== !1 && this.eventuallyScanPossibleGitRepository(e.fsPath.replace(/\.git.*$/, ""));
    }
    eventuallyScanPossibleGitRepository(e) {
      this.possibleGitRepositoryPaths.add(e), this.eventuallyScanPossibleGitRepositories();
    }
    eventuallyScanPossibleGitRepositories() {
      for (let e of this.possibleGitRepositoryPaths) this.openRepository(e, !1, !0);
      this.possibleGitRepositoryPaths.clear();
    }
    async onDidChangeWorkspaceFolders({
      added: e,
      removed: t
    }) {
      try {
        let i = e.filter(a => !this.getOpenRepository(a.uri)),
          r = P.window.visibleTextEditors.map(a => this.getRepository(a.document.uri)).filter(a => !!a),
          o = new Set(r);
        t.map(a => this.getOpenRepository(a.uri)).filter(a => !!a).filter(a => !o.has(a.repository)).filter(a => !(P.workspace.workspaceFolders || []).some(l => me(l.uri.fsPath, a.repository.root))).forEach(a => a.dispose()), this.logger.trace(`[Model][onDidChangeWorkspaceFolders] Workspace folders: [${i.map(a => a.uri.fsPath).join(", ")}]`), await Promise.all(i.map(a => this.openRepository(a.uri.fsPath)));
      } catch (i) {
        this.logger.warn(`[Model][onDidChangeWorkspaceFolders] Error: ${i}`);
      }
    }
    onDidChangeConfiguration() {
      let e = (P.workspace.workspaceFolders || []).filter(i => P.workspace.getConfiguration("git", i.uri).get("enabled") === !0).filter(i => !this.getOpenRepository(i.uri)),
        t = this.openRepositories.map(i => ({
          repository: i,
          root: P.Uri.file(i.repository.root)
        })).filter(({
          root: i
        }) => P.workspace.getConfiguration("git", i).get("enabled") !== !0).map(({
          repository: i
        }) => i);
      this.logger.trace(`[Model][onDidChangeConfiguration] Workspace folders: [${e.map(i => i.uri.fsPath).join(", ")}]`), e.forEach(i => this.openRepository(i.uri.fsPath)), t.forEach(i => i.dispose());
    }
    async onDidChangeVisibleTextEditors(e) {
      try {
        if (!P.workspace.isTrusted) {
          this.logger.trace("[Model][onDidChangeVisibleTextEditors] Workspace is not trusted.");
          return;
        }
        let i = P.workspace.getConfiguration("git").get("autoRepositoryDetection");
        if (i !== !0 && i !== "openEditors") return;
        await Promise.all(e.map(async r => {
          let o = r.document.uri;
          if (o.scheme !== "file") return;
          let s = this.getRepository(o);
          if (s) {
            this.logger.trace(`[Model][onDidChangeVisibleTextEditors] Repository for editor resource ${o.fsPath} already exists: ${s.root}`);
            return;
          }
          this.logger.trace(`[Model][onDidChangeVisibleTextEditors] Open repository for editor resource ${o.fsPath}`), await this.openRepository(ge.dirname(o.fsPath));
        }));
      } catch (t) {
        this.logger.warn(`[Model][onDidChangeVisibleTextEditors] Error: ${t}`);
      }
    }
    onDidChangeActiveTextEditor() {
      let e = P.window.activeTextEditor;
      if (e === void 0) {
        P.commands.executeCommand("setContext", "git.activeResourceHasUnstagedChanges", !1), P.commands.executeCommand("setContext", "git.activeResourceHasStagedChanges", !1);
        return;
      }
      let t = this.getRepository(e.document.uri);
      if (!t) {
        P.commands.executeCommand("setContext", "git.activeResourceHasUnstagedChanges", !1), P.commands.executeCommand("setContext", "git.activeResourceHasStagedChanges", !1);
        return;
      }
      let i = t.indexGroup.resourceStates.find(o => z(o.resourceUri.fsPath, e.document.uri.fsPath)),
        r = t.workingTreeGroup.resourceStates.find(o => z(o.resourceUri.fsPath, e.document.uri.fsPath));
      P.commands.executeCommand("setContext", "git.activeResourceHasStagedChanges", i !== void 0), P.commands.executeCommand("setContext", "git.activeResourceHasUnstagedChanges", r !== void 0);
    }
    async openRepository(e, t = !1, i = !1) {
      this.logger.trace(`[Model][openRepository] Repository: ${e}`);
      let r = await this.getRepositoryExact(e);
      if (r) {
        this.logger.trace(`[Model][openRepository] Repository for path ${e} already exists: ${r.root}`);
        return;
      }
      let o = P.workspace.getConfiguration("git", P.Uri.file(e));
      if (!(o.get("enabled") === !0)) {
        this.logger.trace("[Model][openRepository] Git is not enabled");
        return;
      }
      let a = o.get("showCursorWorktrees", !1) === !0;
      if (!this.shouldHideCursorWorktreePath(e, a)) {
        if (!P.workspace.isTrusted) try {
          Qe.accessSync(ge.join(e, "HEAD"), Qe.constants.F_OK);
          let l = await this.git.exec(e, ["-C", e, "rev-parse", "--show-cdup"]);
          if (l.stderr.trim() === "" && l.stdout.trim() === "") {
            this.logger.trace(`[Model][openRepository] Bare repository: ${e}`);
            return;
          }
        } catch {}
        try {
          let {
            repositoryRoot: l,
            unsafeRepositoryMatch: u
          } = await this.getRepositoryRoot(e);
          this.logger.trace(`[Model][openRepository] Repository root for path ${e} is: ${l}`);
          let d = await this.getRepositoryExact(l);
          if (d) {
            this.logger.trace(`[Model][openRepository] Repository for path ${l} already exists: ${d.root}`);
            return;
          }
          if (this.shouldRepositoryBeIgnored(l)) {
            this.logger.trace(`[Model][openRepository] Repository for path ${l} is ignored`);
            return;
          }
          let h = o.get("openRepositoryInParentFolders", "prompt");
          if (h !== "always" && this.globalState.get(`parentRepository:${l}`) !== !0) {
            let S = await this.isRepositoryOutsideWorkspace(l),
              k = this.isPathUnderCursorWorktrees(l);
            if (!i && S && !k) {
              this.logger.trace(`[Model][openRepository] Repository in parent folder: ${l}`), this._parentRepositoriesManager.hasRepository(l) || (this.state === "initialized" && h === "prompt" && this.showParentRepositoryNotification(), this._parentRepositoriesManager.addRepository(l));
              return;
            }
          }
          if (u && u.length === 3) {
            this.logger.trace(`[Model][openRepository] Unsafe repository: ${l}`), this._state === "initialized" && !this._unsafeRepositoriesManager.hasRepository(l) && this.showUnsafeRepositoryNotification(), this._unsafeRepositoriesManager.addRepository(l, u[2]);
            return;
          }
          if (!t && this._closedRepositoriesManager.isRepositoryClosed(l)) {
            this.logger.trace(`[Model][openRepository] Repository for path ${l} is closed`);
            return;
          }
          let [p, f] = await Promise.all([this.git.getRepositoryDotGit(l), this.getRepositoryRootRealPath(l)]),
            y = this.git.open(l, f, p, this.logger),
            C = new Ii(y, this, this, this, this, this, this, this.globalState, this.logger, this.telemetryReporter);
          this.open(C), this.controlProvider.addRepository(l, C), this._closedRepositoriesManager.deleteRepository(C.root), this.logger.info(`[Model][openRepository] Opened repository: ${C.root}`), this.logger.info(`[Model][openRepository] Opened repository (kind): ${y.kind}`), this._initialStatusLimiter.queue(async () => {
            let S = this.getOpenRepository(C);
            if (!S) {
              this.logger.trace(`[Model][openRepository] Repository was closed before its initial status ran: ${C.root}`);
              return;
            }
            S.openEventFired = !0, this._onDidOpenRepository.fire(C), await C.status();
          });
        } catch (l) {
          this.logger.trace(`[Model][openRepository] Opening repository for path='${e}' failed. Error:${l}`);
        }
      }
    }
    async openParentRepository(e) {
      this._parentRepositoriesManager.openRepository(e), await this.openRepository(e);
    }
    async getRepositoryRoot(e) {
      try {
        let t = await this.git.getRepositoryRoot(e);
        return {
          repositoryRoot: P.Uri.file(t).fsPath,
          unsafeRepositoryMatch: null
        };
      } catch (t) {
        let i = /^fatal: detected dubious ownership in repository at \'([^']+)\'[\s\S]*git config --global --add safe\.directory '?([^'\n]+)'?$/m.exec(t.stderr);
        if (i && i.length === 3) return {
          repositoryRoot: ge.normalize(i[1]),
          unsafeRepositoryMatch: i
        };
        throw t;
      }
    }
    async getRepositoryRootRealPath(e) {
      try {
        let t = await Qe.promises.realpath(e);
        return z(e, t) ? void 0 : t;
      } catch (t) {
        this.logger.warn(`[Model][getRepositoryRootRealPath] Failed to get repository realpath for "${e}": ${t}`);
        return;
      }
    }
    isPathUnderCursorWorktrees(e) {
      return this._cursorWorktreesDir ? z(e, this._cursorWorktreesDir) || me(this._cursorWorktreesDir, e) : !1;
    }
    isCurrentWorkspaceRepositoryCandidate(e) {
      return (P.workspace.workspaceFolders || []).some(t => {
        let i = t.uri.fsPath;
        return z(e, i) || me(i, e) || me(e, i);
      });
    }
    shouldHideCursorWorktreePath(e, t) {
      return t || !this.isPathUnderCursorWorktrees(e) ? !1 : !this.isCurrentWorkspaceRepositoryCandidate(e);
    }
    shouldRepositoryBeIgnored(e) {
      let t = P.workspace.getConfiguration("git"),
        i = t.get("ignoredRepositories") || [],
        r = t.get("showCursorWorktrees", !1) === !0;
      if (this.shouldHideCursorWorktreePath(e, r)) return !0;
      for (let o of i) if (ge.isAbsolute(o)) {
        if (z(o, e)) return !0;
      } else for (let s of P.workspace.workspaceFolders || []) if (z(ge.join(s.uri.fsPath, o), e)) return !0;
      return !1;
    }
    open(e) {
      this.logger.trace(`[Model][open] Repository: ${e.root}`);
      let i = V(e.onDidChangeState, x => x === 1)(() => G()),
        r = e.onDidChangeRepository(x => this._onDidChangeRepository.fire({
          repository: e,
          uri: x
        })),
        o = e.onDidChangeOriginalResource(x => this._onDidChangeOriginalResource.fire({
          repository: e,
          uri: x
        })),
        s = P.workspace.getConfiguration("git", P.Uri.file(e.root)).get("detectSubmodules"),
        a = P.workspace.getConfiguration("git", P.Uri.file(e.root)).get("detectSubmodulesLimit"),
        l = P.workspace.getConfiguration("git", P.Uri.file(e.root)).get("detectWorktrees"),
        u = P.workspace.getConfiguration("git", P.Uri.file(e.root)).get("detectWorktreesLimit"),
        d = () => {
          if (!s) {
            this.logger.trace("[Model][open] Automatic detection of git submodules is not enabled.");
            return;
          }
          e.submodules.slice(0, a).map(x => ge.join(e.root, x.path)).forEach(x => {
            this.logger.trace(`[Model][open] Opening submodule: '${x}'`), this.eventuallyScanPossibleGitRepository(x);
          });
        },
        h = () => {
          if (!l) {
            this.logger.trace("[Model][open] Automatic detection of git worktrees is not enabled.");
            return;
          }
          if (e.kind === "worktree") {
            this.logger.trace("[Model][open] Automatic detection of git worktrees is not skipped.");
            return;
          }
          let x = P.workspace.getConfiguration("git", P.Uri.file(e.root)).get("showCursorWorktrees", !1) === !0;
          e.worktrees.slice(0, u).filter(M => x || !this.isPathUnderCursorWorktrees(M.path)).forEach(M => {
            this.logger.trace(`[Model][open] Opening worktree: '${M.path}'`), this.eventuallyScanPossibleGitRepository(M.path);
          });
        },
        p = () => {
          let x = [];
          for (let {
            repository: M
          } of this.openRepositories.values()) for (let H of M.mergeGroup.resourceStates) x.push(H.resourceUri);
          P.commands.executeCommand("setContext", "git.mergeChanges", x);
        },
        f = e.onDidRunGitStatus(() => {
          d(), h(), p(), this.onDidChangeActiveTextEditor();
        }),
        y = e.onDidActuallyChangeStatus(() => {
          ml.scm.gitStatusWasRun(e.root);
        });
      d(), h(), this.onDidChangeActiveTextEditor();
      let C = () => {
          let x = !1;
          for (let {
            repository: M
          } of this.openRepositories.values()) M.operations.shouldDisableCommands() && (x = !0);
          P.commands.executeCommand("setContext", "operationInProgress", x);
        },
        k = je(e.onDidRunOperation, e.onRunOperation)(() => C());
      C();
      let G = () => {
          i.dispose(), r.dispose(), o.dispose(), f.dispose(), y.dispose(), k.dispose(), e.dispose(), this.openRepositories = this.openRepositories.filter(x => x !== I), this._onDidCloseRepository.fire(e);
        },
        I = {
          repository: e,
          openEventFired: !1,
          dispose: G
        };
      this.openRepositories.push(I), p();
    }
    close(e) {
      let t = this.getOpenRepository(e);
      t && (this.logger.info(`[Model][close] Repository: ${e.root}`), this._closedRepositoriesManager.addRepository(t.repository.root), t.dispose());
    }
    async pickRepository() {
      if (this.openRepositories.length === 0) throw new Error(P.l10n.t("There are no available repositories"));
      if (this.openRepositories.length === 1) return this.openRepositories[0].repository;
      let e = this.openRepositories.map((a, l) => new Bi(a.repository, l)),
        t = P.window.activeTextEditor,
        i = t && this.getRepository(t.document.fileName),
        r = e.findIndex(a => a.repository === i);
      r > -1 && e.unshift(...e.splice(r, 1));
      let o = P.l10n.t("Choose a repository"),
        s = await P.window.showQuickPick(e, {
          placeHolder: o
        });
      return s && s.repository;
    }
    getRepository(e) {
      let t = this.getOpenRepository(e);
      return t && t.repository;
    }
    async getRepositoryExact(e) {
      let t = this.openRepositories.find(i => z(i.repository.root, e));
      if (t) return t.repository;
      try {
        let i = await Qe.promises.realpath(e, {
          encoding: "utf8"
        });
        return this.openRepositories.find(o => z(o.repository.rootRealPath ?? o.repository.root, i))?.repository;
      } catch (i) {
        this.logger.warn(`[Model][getRepositoryExact] Failed to get repository realpath for: "${e}". Error:${i}`);
        return;
      }
    }
    getOpenRepository(e) {
      if (e) {
        if (e instanceof Ii) return this.openRepositories.filter(t => t.repository === e)[0];
        if (e instanceof Ee && (e = e.rootUri), typeof e == "string" && (e = P.Uri.file(e)), e instanceof P.Uri) {
          let t;
          e.scheme === "git" ? t = He(e).path : t = e.fsPath;
          e: for (let i of this.openRepositories.sort((r, o) => o.repository.root.length - r.repository.root.length)) if (me(i.repository.root, t)) {
            for (let r of i.repository.submodules) {
              let o = ge.join(i.repository.root, r.path);
              if (me(o, t)) continue e;
            }
            return i;
          }
          return;
        }
        for (let t of this.openRepositories) {
          let i = t.repository;
          if (e === i.sourceControl || e === i.mergeGroup || e === i.indexGroup || e === i.workingTreeGroup || e === i.untrackedGroup) return t;
        }
      }
    }
    getRepositoryForSubmodule(e) {
      for (let t of this.repositories) for (let i of t.submodules) if (ge.join(t.root, i.path) === e.fsPath) return t;
    }
    registerRemoteSourcePublisher(e) {
      return this.remoteSourcePublishers.add(e), this._onDidAddRemoteSourcePublisher.fire(e), _e(() => {
        this.remoteSourcePublishers.delete(e), this._onDidRemoveRemoteSourcePublisher.fire(e);
      });
    }
    getRemoteSourcePublishers() {
      return [...this.remoteSourcePublishers.values()];
    }
    registerBranchProtectionProvider(e, t) {
      let i = [];
      return this.branchProtectionProviders.set(e.toString(), (this.branchProtectionProviders.get(e.toString()) ?? new Set()).add(t)), i.push(t.onDidChangeBranchProtection(r => this._onDidChangeBranchProtectionProviders.fire(r))), this._onDidChangeBranchProtectionProviders.fire(e), _e(() => {
        let r = this.branchProtectionProviders.get(e.toString());
        r && r.has(t) && (r.delete(t), this.branchProtectionProviders.set(e.toString(), r), this._onDidChangeBranchProtectionProviders.fire(e)), j(i);
      });
    }
    getBranchProtectionProviders(e) {
      return [...(this.branchProtectionProviders.get(e.toString()) ?? new Set()).values()];
    }
    registerPostCommitCommandsProvider(e) {
      return this.postCommitCommandsProviders.add(e), this._onDidChangePostCommitCommandsProviders.fire(), _e(() => {
        this.postCommitCommandsProviders.delete(e), this._onDidChangePostCommitCommandsProviders.fire();
      });
    }
    getPostCommitCommandsProviders() {
      return [...this.postCommitCommandsProviders.values()];
    }
    registerCredentialsProvider(e) {
      return this.askpass.registerCredentialsProvider(e);
    }
    registerPushErrorHandler(e) {
      return this.pushErrorHandlers.add(e), _e(() => this.pushErrorHandlers.delete(e));
    }
    getPushErrorHandlers() {
      return [...this.pushErrorHandlers];
    }
    registerSourceControlHistoryItemDetailsProvider(e) {
      return this.historyItemDetailsProviders.add(e), _e(() => this.historyItemDetailsProviders.delete(e));
    }
    getSourceControlHistoryItemDetailsProviders() {
      return [...this.historyItemDetailsProviders];
    }
    getUnsafeRepositoryPath(e) {
      return this._unsafeRepositoriesManager.getRepositoryPath(e);
    }
    deleteUnsafeRepository(e) {
      return this._unsafeRepositoriesManager.deleteRepository(e);
    }
    async isRepositoryOutsideWorkspace(e) {
      let t = (P.workspace.workspaceFolders || []).filter(r => r.uri.scheme === "file");
      if (t.length === 0) return !0;
      let i = new Set([...t.map(r => r.uri.fsPath), ...(await Promise.all(t.map(r => this.getWorkspaceFolderRealPath(r))))]);
      return !Array.from(i).some(r => r && (z(r, e) || me(r, e)));
    }
    async getWorkspaceFolderRealPath(e) {
      let t = this._workspaceFolders.get(e.uri.fsPath);
      if (!t) try {
        t = await Qe.promises.realpath(e.uri.fsPath, {
          encoding: "utf8"
        }), this._workspaceFolders.set(e.uri.fsPath, t);
      } catch (i) {
        this.logger.trace(`[Model][getWorkspaceFolderRealPath] Failed to resolve workspace folder "${e.uri.fsPath}". Error:${i}`);
      }
      return t;
    }
    async showParentRepositoryNotification() {
      let e = this.parentRepositories.length === 1 ? P.l10n.t("A git repository was found in the parent folders of the workspace or the open file(s). Would you like to open the repository?") : P.l10n.t("Git repositories were found in the parent folders of the workspace or the open file(s). Would you like to open the repositories?"),
        t = P.l10n.t("Yes"),
        i = P.l10n.t("Always"),
        r = P.l10n.t("Never"),
        o = await P.window.showInformationMessage(e, t, i, r);
      if (o === t) P.commands.executeCommand("git.openRepositoriesInParentFolders");else if ((o === i || o === r) && (await P.workspace.getConfiguration("git").update("openRepositoryInParentFolders", o === i ? "always" : "never", !0), o === i)) for (let a of this.parentRepositories) await this.openParentRepository(a);
    }
    async showUnsafeRepositoryNotification() {
      if (this.repositories.length === 0) return;
      let e = this.unsafeRepositories.length === 1 ? P.l10n.t("The git repository in the current folder is potentially unsafe as the folder is owned by someone other than the current user.") : P.l10n.t("The git repositories in the current folder are potentially unsafe as the folders are owned by someone other than the current user."),
        t = P.l10n.t("Manage Unsafe Repositories"),
        i = P.l10n.t("Learn More"),
        r = await P.window.showErrorMessage(e, t, i);
      r === t ? P.commands.executeCommand("git.manageUnsafeRepositories") : r === i && P.commands.executeCommand("vscode.open", P.Uri.parse("https://aka.ms/vscode-git-unsafe-repository"));
    }
    dispose() {
      [...this.openRepositories].forEach(t => t.dispose()), this.openRepositories = [], this.possibleGitRepositoryPaths.clear(), this.disposables = j(this.disposables);
    }
  };
b([gt], Ht.prototype, "isInitialized", 1), b([ot(500)], Ht.prototype, "eventuallyScanPossibleGitRepositories", 1), b([Tr], Ht.prototype, "openRepository", 1);