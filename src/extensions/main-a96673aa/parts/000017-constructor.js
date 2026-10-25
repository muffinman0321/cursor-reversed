constructor(e, t, i, r, o, s, a, l, u, d) {
      this.repository = e;
      this.repositoryResolver = t;
      this.pushErrorHandlerRegistry = i;
      this.branchProtectionProviderRegistry = s;
      this.logger = u;
      this.telemetryReporter = d;
      this._onDidChangeRepository = new g.EventEmitter();
      this.onDidChangeRepository = this._onDidChangeRepository.event;
      this._onDidChangeState = new g.EventEmitter();
      this.onDidChangeState = this._onDidChangeState.event;
      this._onDidChangeStatus = new g.EventEmitter();
      this.onDidRunGitStatus = this._onDidChangeStatus.event;
      this._onDidActuallyChangeStatus = new g.EventEmitter();
      this.onDidActuallyChangeStatus = this._onDidActuallyChangeStatus.event;
      this._onDidChangeOriginalResource = new g.EventEmitter();
      this.onDidChangeOriginalResource = this._onDidChangeOriginalResource.event;
      this._onRunOperation = new g.EventEmitter();
      this.onRunOperation = this._onRunOperation.event;
      this._onDidRunOperation = new g.EventEmitter();
      this.onDidRunOperation = this._onDidRunOperation.event;
      this._onDidChangeBranchProtection = new g.EventEmitter();
      this.onDidChangeBranchProtection = this._onDidChangeBranchProtection.event;
      this._refs = [];
      this._remotes = [];
      this._submodules = [];
      this._worktrees = [];
      this._rebaseCommit = void 0;
      this._mergeInProgress = !1;
      this._cherryPickInProgress = !1;
      this._isWorktreeMigrating = !1;
      this._state = 0;
      this.isRepositoryHuge = !1;
      this.didWarnAboutLimit = !1;
      this.unpublishedCommits = void 0;
      this.unsupportedCheckIgnorePaths = new Map();
      this.statusIgnorePathVerdicts = new Map();
      this.ignoredStatusDirs = new Set();
      this.pendingStatusIgnorePaths = new Set();
      this.statusIgnoreCacheGeneration = 0;
      this.branchProtection = new Map();
      this.resourceCommandResolver = new An(this);
      this.disposables = [];
      this._operations = new Dr(this.logger);
      let h = g.workspace.createFileSystemWatcher(new g.RelativePattern(g.Uri.file(e.root), "**"));
      this.disposables.push(h);
      let p = je(h.onDidChange, h.onDidCreate, h.onDidDelete),
        f = V(p, w => !/\.git($|\\|\/)/.test(Ot(e.root, w.fsPath))),
        y;
      try {
        let w = new Tn(this, u);
        y = w.event, this.disposables.push(w);
      } catch (w) {
        u.error(`Failed to watch path:'${this.dotGit.path}' or commonPath:'${this.dotGit.commonPath}', reverting to legacy API file watched. Some events might be lost.
${w.stack || w}`), y = V(p, Ae => /\.git($|\\|\/)/.test(Ae.path));
      }
      je(f, y)(this.onFileChange, this, this.disposables), y(this._onDidChangeRepository.fire, this._onDidChangeRepository, this.disposables);
      let S = se.join(e.dotGit.path, "HEAD");
      V(y, w => z(w.fsPath, S))(() => ai.scm.gitHeadChanged(e.root), this, this.disposables), this.disposables.push(new kn(f, y, u));
      let G = e.kind === "submodule" ? e.dotGit.superProjectPath : e.kind === "worktree" && e.dotGit.commonPath ? se.dirname(e.dotGit.commonPath) : void 0,
        I = this.repositoryResolver.getRepository(G)?.sourceControl,
        x = g.Uri.file(e.root);
      this._sourceControl = g.scm.createSourceControl("git", "Git", x), this._sourceControl.quickDiffProvider = this, this._historyProvider = new Ai(a, this, u), this._sourceControl.historyProvider = this._historyProvider, this.disposables.push(this._historyProvider), this._sourceControl.acceptInputCommand = {
        command: "git.commit",
        title: g.l10n.t("Commit"),
        arguments: [this._sourceControl]
      }, this._sourceControl.inputBox.validateInput = this.validateInput.bind(this), this.repository.getRemotes().then(w => {
        this._sourceControl.remotes = w;
      }), this.disposables.push(this._sourceControl), this.updateInputBoxPlaceholder(), this.disposables.push(this.onDidRunGitStatus(() => this.updateInputBoxPlaceholder())), this._mergeGroup = this._sourceControl.createResourceGroup("merge", g.l10n.t("Merge Changes")), this._indexGroup = this._sourceControl.createResourceGroup("index", g.l10n.t("Staged Changes"), {
        multiDiffEditorEnableViewChanges: !0
      }), this._workingTreeGroup = this._sourceControl.createResourceGroup("workingTree", g.l10n.t("Changes"), {
        multiDiffEditorEnableViewChanges: !0
      }), this._untrackedGroup = this._sourceControl.createResourceGroup("untracked", g.l10n.t("Untracked Changes"), {
        multiDiffEditorEnableViewChanges: !0
      });
      let M = () => {
        let w = g.workspace.getConfiguration("git", x);
        this.indexGroup.hideWhenEmpty = !w.get("alwaysShowStagedChangesResourceGroup");
      };
      V(g.workspace.onDidChangeConfiguration, w => w.affectsConfiguration("git.alwaysShowStagedChangesResourceGroup", x))(M, this, this.disposables), M(), g.workspace.onDidChangeConfiguration(w => {
        w.affectsConfiguration("git.mergeEditor") && (this.mergeGroup.resourceStates = this.mergeGroup.resourceStates.map(Ae => Ae.clone()));
      }, void 0, this.disposables), V(g.workspace.onDidChangeConfiguration, w => w.affectsConfiguration("git.branchSortOrder", x) || w.affectsConfiguration("git.untrackedChanges", x) || w.affectsConfiguration("git.ignoreSubmodules", x) || w.affectsConfiguration("git.openDiffOnClick", x) || w.affectsConfiguration("git.showActionButton", x) || w.affectsConfiguration("git.similarityThreshold", x))(() => this.updateModelState(), this, this.disposables);
      let W = () => {
        let w = g.workspace.getConfiguration("git", x);
        this._sourceControl.inputBox.visible = w.get("showCommitInput", !0);
      };
      if (V(g.workspace.onDidChangeConfiguration, w => w.affectsConfiguration("git.showCommitInput", x))(W, this, this.disposables), W(), this.mergeGroup.hideWhenEmpty = !0, this.untrackedGroup.hideWhenEmpty = !0, this.disposables.push(this.mergeGroup), this.disposables.push(this.indexGroup), this.disposables.push(this.workingTreeGroup), this.disposables.push(this.untrackedGroup), g.workspace.isTrusted) this.disposables.push(new ki(this, l));else {
        let w = g.workspace.onDidGrantWorkspaceTrust(() => {
          w.dispose(), this.disposables.push(new ki(this, l));
        });
        this.disposables.push(w);
      }
      V(this.onDidRunOperation, w => w.operation.kind === "Push" && !w.error)(() => {
        g.workspace.getConfiguration("git").get("showPushSuccessNotification") && g.window.showInformationMessage(g.l10n.t("Successfully pushed."));
      }, null, this.disposables);
      let q = V(this.branchProtectionProviderRegistry.onDidChangeBranchProtectionProviders, w => z(w.fsPath, x.fsPath));
      this.disposables.push(q(w => this.updateBranchProtectionMatchers(w)));
      let E = new Sr(x);
      this.disposables.push(E), this.disposables.push(this.branchProtectionProviderRegistry.registerBranchProtectionProvider(x, E));
      let oe = new Mr(this, r);
      this.disposables.push(oe), oe.onDidChange(() => this._sourceControl.statusBarCommands = oe.commands, null, this.disposables), this._sourceControl.statusBarCommands = oe.commands, this.commitCommandCenter = new Or(l, this, o), this.disposables.push(this.commitCommandCenter);
      let ne = new xr(this, this.commitCommandCenter, this.logger);
      this.disposables.push(ne), ne.onDidChange(() => this._sourceControl.actionButton = ne.button, this, this.disposables), this._sourceControl.actionButton = ne.button;
      let Ze = new Sn(this);
      this.disposables.push(Ze), V(g.workspace.onDidChangeConfiguration, w => w.affectsConfiguration("git.countBadge", x))(this.setCountBadge, this, this.disposables), this.setCountBadge();
    }
    get onDidChangeOperations() {
      return je(this.onRunOperation, this.onDidRunOperation);
    }
    get sourceControl() {
      return this._sourceControl;
    }
    get inputBox() {
      return this._sourceControl.inputBox;
    }
    get mergeGroup() {
      return this._mergeGroup;
    }
    get indexGroup() {
      return this._indexGroup;
    }
    get workingTreeGroup() {
      return this._workingTreeGroup;
    }
    get untrackedGroup() {
      return this._untrackedGroup;
    }
    get HEAD() {
      return this._HEAD;
    }
    get refs() {
      return this._refs;
    }
    get headShortName() {
      if (!this.HEAD) return;
      let e = this.HEAD;
      return e.name ? e.name : (e.commit || "").substr(0, 8);
    }
    get remotes() {
      return this._remotes;
    }
    get submodules() {
      return this._submodules;
    }
    get worktrees() {
      return this._worktrees;
    }
    set rebaseCommit(e) {
      this._rebaseCommit && !e ? this.inputBox.value = "" : e && (!this._rebaseCommit || this._rebaseCommit.hash !== e.hash) && (this.inputBox.value = e.message);
      let t = !!this._rebaseCommit != !!e;
      this._rebaseCommit = e, t && g.commands.executeCommand("setContext", "gitRebaseInProgress", !!this._rebaseCommit);
    }
    get rebaseCommit() {
      return this._rebaseCommit;
    }
    set mergeInProgress(e) {
      this._mergeInProgress !== e && (this._mergeInProgress = e, g.commands.executeCommand("setContext", "gitMergeInProgress", e));
    }
    get mergeInProgress() {
      return this._mergeInProgress;
    }
    set cherryPickInProgress(e) {
      this._cherryPickInProgress !== e && (this._cherryPickInProgress = e, g.commands.executeCommand("setContext", "gitCherryPickInProgress", e));
    }
    get cherryPickInProgress() {
      return this._cherryPickInProgress;
    }
    get isWorktreeMigrating() {
      return this._isWorktreeMigrating;
    }
    set isWorktreeMigrating(e) {
      this._isWorktreeMigrating = e;
    }
    get operations() {
      return this._operations;
    }
    get state() {
      return this._state;
    }
    set state(e) {
      this._state = e, this._onDidChangeState.fire(e), this._HEAD = void 0, this._remotes = [], this.mergeGroup.resourceStates = [], this.indexGroup.resourceStates = [], this.workingTreeGroup.resourceStates = [], this.untrackedGroup.resourceStates = [], this._sourceControl.count = 0;
    }
    get root() {
      return this.repository.root;
    }
    get rootRealPath() {
      return this.repository.rootRealPath;
    }
    get dotGit() {
      return this.repository.dotGit;
    }
    get kind() {
      return this.repository.kind;
    }
    get historyProvider() {
      return this._historyProvider;
    }
    static {
      this.MaxPendingStatusIgnorePaths = 5e3;
    }
    static {
      this.MaxStatusIgnorePathVerdicts = 2e4;
    }
    static {
      this.MaxIgnoredStatusDirs = 256;
    }
    validateInput(e, t) {
      if (this.isRepositoryHuge) return {
        message: g.l10n.t("Too many changes were detected. Only the first {0} changes will be shown below.", this.isRepositoryHuge.limit),
        type: g.SourceControlInputBoxValidationType.Warning
      };
      if (this.rebaseCommit && this.rebaseCommit.message !== e) return {
        message: g.l10n.t("It's not possible to change the commit message in the middle of a rebase. Please complete the rebase operation and use interactive rebase instead."),
        type: g.SourceControlInputBoxValidationType.Warning
      };
    }
    get label() {
      return g.l10n.t("Git local changes (working tree)");
    }
    provideOriginalResource(e) {
      if (e.scheme === "file") {
        if (this.repositoryResolver.getRepository(e) !== this) {
          this.logger.trace(`[Repository][provideOriginalResource] Resource is not part of the repository: ${e.toString()}`);
          return;
        }
        if (this.mergeGroup.resourceStates.some(t => z(t.resourceUri.fsPath, e.fsPath))) {
          this.logger.trace(`[Repository][provideOriginalResource] Resource is part of a merge group: ${e.toString()}`);
          return;
        }
        if (this.untrackedGroup.resourceStates.some(t => z(t.resourceUri.path, e.path)) || this.workingTreeGroup.resourceStates.some(t => z(t.resourceUri.path, e.path) && t.type === m.UNTRACKED)) {
          this.logger.trace(`[Repository][provideOriginalResource] Resource is untracked: ${e.toString()}`);
          return;
        }
        if (!ai.cursor.isGlass) {
          let t = g.window.tabGroups.activeTabGroup.activeTab?.input;
          if (t instanceof g.TabInputTextDiff && z(t.modified.fsPath, e.fsPath)) {
            this.logger.trace(`[Repository][provideOriginalResource] Resource is on the right-hand side of a diff editor: ${e.toString()}`);
            return;
          }
          if (t instanceof g.TabInputTextMultiDiff && t.textDiffs.some(i => z(i.modified.fsPath, e.fsPath))) {
            this.logger.trace(`[Repository][provideOriginalResource] Resource is on the right-hand side of a multi-file diff editor: ${e.toString()}`);
            return;
          }
        }
        return Z(e, "", {
          replaceFileExtension: !0
        });
      }
    }
    async getInputTemplate() {
      let e = (await Promise.all([this.repository.getMergeMessage(), this.repository.getSquashMessage()])).find(t => !!t);
      return e || (await this.repository.getCommitTemplate());
    }
    getConfigs() {
      return this.run(A.Config(!0), () => this.repository.getConfigs("local"));
    }
    getConfig(e) {
      return this.run(A.Config(!0), () => this.repository.config("get", "local", e));
    }
    getGlobalConfig(e) {
      return this.run(A.Config(!0), () => this.repository.config("get", "global", e));
    }
    setConfig(e, t) {
      return this.run(A.Config(!1), () => this.repository.config("add", "local", e, t));
    }
    unsetConfig(e) {
      return this.run(A.Config(!1), () => this.repository.config("unset", "local", e));
    }
    log(e) {
      let t = !e || e.silent !== !0;
      return this.run(A.Log(t), () => this.repository.log(e));
    }
    logFile(e, t) {
      return this.run(A.LogFile, () => this.repository.logFile(e, t));
    }
    async status() {
      await this.run(A.Status);
    }
    async refresh() {
      await this.run(A.Refresh);
    }
    diff(e) {
      return this.run(A.Diff, () => this.repository.diff(e));
    }
    diffWithHEAD(e) {
      return this.run(A.Diff, () => this.repository.diffWithHEAD(e));
    }
    diffWith(e, t) {
      return this.run(A.Diff, () => this.repository.diffWith(e, t));
    }
    async fullDiff(e) {
      return {
        changes: [],
        fullDiffText: await (async () => e === void 0 ? await this.diffWithHEAD(this.repository.root) : await this.diffWith(e, this.repository.root))()
      };
    }
    diffIndexWithHEAD(e) {
      return this.run(A.Diff, () => this.repository.diffIndexWithHEAD(e));
    }
    diffIndexWith(e, t) {
      return this.run(A.Diff, () => this.repository.diffIndexWith(e, t));
    }
    diffBlobs(e, t) {
      return this.run(A.Diff, () => this.repository.diffBlobs(e, t));
    }
    diffBetween(e, t, i) {
      return this.run(A.Diff, () => this.repository.diffBetween(e, t, i));
    }
    getCommitFilesStats(e) {
      return this.run(A.GetCommitFilesStats, () => this.repository.getCommitFilesStats(e));
    }
    batchIsIgnored(e) {
      return this.run(A.BatchIsIgnored, () => this.repository.batchIsIgnored(e));
    }
    getInitialCommits() {
      return this.run(A.GetInitialCommits, () => this.repository.getInitialCommits());
    }
    diffBetweenShortStat(e, t) {
      return this.run(A.Diff, () => this.repository.diffBetweenShortStat(e, t));
    }
    diffTrees(e, t) {
      let r = g.workspace.getConfiguration("git", g.Uri.file(this.root)).get("similarityThreshold", 50);
      return this.run(A.Diff, () => this.repository.diffTrees(e, t, {
        similarityThreshold: r
      }));
    }
    getMergeBase(e, t, ...i) {
      return this.run(A.MergeBase, () => this.repository.getMergeBase(e, t, ...i));
    }
    async hashObject(e) {
      return this.run(A.HashObject, () => this.repository.hashObject(e));
    }
    async add(e, t) {
      await this.run(A.Add(!this.optimisticUpdateEnabled()), async () => {
        await this.repository.add(e.map(i => i.fsPath), t), this.closeDiffEditors([], [...e.map(i => i.fsPath)]), g.commands.executeCommand("_chat.editSessions.accept", e);
      }, () => {
        let i = e.map(d => d.fsPath),
          r = this.indexGroup.resourceStates.map(d => d.resourceUri.fsPath),
          o = [];
        for (let d of [...this.mergeGroup.resourceStates, ...this.untrackedGroup.resourceStates, ...this.workingTreeGroup.resourceStates]) i.includes(d.resourceUri.fsPath) && !r.includes(d.resourceUri.fsPath) && o.push(d.clone(1));
        let s = [...this.indexGroup.resourceStates, ...o],
          a = this.mergeGroup.resourceStates.filter(d => !i.includes(d.resourceUri.fsPath)),
          l = this.workingTreeGroup.resourceStates.filter(d => !i.includes(d.resourceUri.fsPath)),
          u = this.untrackedGroup.resourceStates.filter(d => !i.includes(d.resourceUri.fsPath));
        return {
          indexGroup: s,
          mergeGroup: a,
          workingTreeGroup: l,
          untrackedGroup: u
        };
      });
    }
    async rm(e) {
      await this.run(A.Remove, () => this.repository.rm(e.map(t => t.fsPath)));
    }
    async stage(e, t, i) {
      await this.run(A.Stage, async () => {
        let r = await g.workspace.encode(t, {
          encoding: i
        });
        await this.repository.stage(e.fsPath, r), this._onDidChangeOriginalResource.fire(e), this.closeDiffEditors([], [...e.fsPath]);
      });
    }
    async revert(e) {
      await this.run(A.RevertFiles(!this.optimisticUpdateEnabled()), async () => {
        await this.repository.revert("HEAD", e.map(t => t.fsPath)), this.closeDiffEditors([...(e.length !== 0 ? e.map(t => t.fsPath) : this.indexGroup.resourceStates.map(t => t.resourceUri.fsPath))], []);
      }, () => {
        let i = g.workspace.getConfiguration("git", g.Uri.file(this.repository.root)).get("untrackedChanges"),
          r = i === "mixed" ? 2 : 3,
          o = e.length === 0 ? this.indexGroup.resourceStates.map(h => h.resourceUri.fsPath) : e.map(h => h.fsPath),
          s = [],
          a = [];
        for (let h of this.indexGroup.resourceStates) o.includes(h.resourceUri.fsPath) && (h.type === m.INDEX_ADDED ? a.push(h.clone(r)) : s.push(h.clone(2)));
        let l = this.indexGroup.resourceStates.filter(h => !o.includes(h.resourceUri.fsPath)),
          u = i === "mixed" ? [...this.workingTreeGroup.resourceStates, ...s, ...a] : [...this.workingTreeGroup.resourceStates, ...s],
          d = i === "separate" ? [...this.untrackedGroup.resourceStates, ...a] : void 0;
        return {
          indexGroup: l,
          workingTreeGroup: u,
          untrackedGroup: d
        };
      });
    }
    async commit(e, t = Object.create(null)) {
      let i = [...this.indexGroup.resourceStates.map(o => o.resourceUri.fsPath)],
        r = t.all && t.all !== "tracked" ? [...this.workingTreeGroup.resourceStates.map(o => o.resourceUri.fsPath)] : [];
      this.rebaseCommit ? await this.run(A.RebaseContinue, async () => {
        if (t.all) {
          let o = t.all === "tracked" ? {
            update: !0
          } : {};
          await this.repository.add([], o);
        }
        await this.repository.rebaseContinue(), await this.commitOperationCleanup(e, i, r);
      }, () => this.commitOperationGetOptimisticResourceGroups(t)) : (this.commitCommandCenter.postCommitCommand = t.postCommitCommand, await this.run(A.Commit, async () => {
        if (t.all) {
          let o = t.all === "tracked" ? {
            update: !0
          } : {};
          await this.repository.add([], o);
        }
        if (delete t.all, t.requireUserConfig === void 0 || t.requireUserConfig === null) {
          let o = g.workspace.getConfiguration("git", g.Uri.file(this.root));
          t.requireUserConfig = o.get("requireGitUserConfig");
        }
        await this.repository.commit(e, t), await this.commitOperationCleanup(e, i, r);
      }, () => this.commitOperationGetOptimisticResourceGroups(t)), await this.run(A.PostCommitCommand, async () => {
        await this.commitCommandCenter.executePostCommitCommand(t.postCommitCommand);
      }));
    }
    async commitOperationCleanup(e, t, i) {
      e && (this.inputBox.value = await this.getInputTemplate()), this.closeDiffEditors(t, i);
      let r = t.length !== 0 ? t.map(o => g.Uri.file(o)) : i.map(o => g.Uri.file(o));
      g.commands.executeCommand("_chat.editSessions.accept", r);
    }
    commitOperationGetOptimisticResourceGroups(e) {
      let t, i;
      return e.all === "tracked" ? i = this.workingTreeGroup.resourceStates.filter(r => r.type === m.UNTRACKED) : e.all && (t = i = []), {
        indexGroup: [],
        mergeGroup: [],
        untrackedGroup: t,
        workingTreeGroup: i
      };
    }
    async clean(e) {
      let i = g.workspace.getConfiguration("git").get("discardUntrackedChangesToTrash", !0) && !ur && !dr;
      await this.run(A.Clean(!this.optimisticUpdateEnabled()), async () => {
        let r = [],
          o = [],
          s = [],
          a = [...this.workingTreeGroup.resourceStates, ...this.untrackedGroup.resourceStates];
        if (e.forEach(l => {
          let u = l.fsPath;
          for (let p of this.submodules) if (se.join(this.root, p.path) === u) {
            s.push(u);
            return;
          }
          let d = l.toString(),
            h = aa(a, p => p.resourceUri.toString() === d);
          if (h) switch (h.type) {
            case m.UNTRACKED:
            case m.IGNORED:
              r.push(u);
              break;
            default:
              o.push(u);
              break;
          }
        }), r.length > 0) if (i) {
          let l = new Pt(5);
          await Promise.all(r.map(u => l.queue(async () => await g.workspace.fs.delete(g.Uri.file(u), {
            useTrash: !0
          }))));
        } else await this.repository.clean(r);
        if (o.length > 0) try {
          await this.repository.checkout("", o);
        } catch (l) {
          if (l.gitErrorCode !== T.BranchNotYetBorn) throw l;
        }
        s.length > 0 && (await this.repository.updateSubmodules(s)), this.closeDiffEditors([], [...r, ...o]);
      }, () => {
        let r = e.map(a => a.fsPath),
          o = this.workingTreeGroup.resourceStates.filter(a => !r.includes(a.resourceUri.fsPath)),
          s = this.untrackedGroup.resourceStates.filter(a => !r.includes(a.resourceUri.fsPath));
        return {
          workingTreeGroup: o,
          untrackedGroup: s
        };
      });
    }
    closeDiffEditors(e, t, i = !1) {
      if (!g.workspace.getConfiguration("git", g.Uri.file(this.root)).get("closeDiffOnOperation", !1) && !i) return;
      function o(a) {
        return !!(a.modified.scheme === "git" && (e === void 0 || e.some(l => z(l, a.modified.fsPath))) || a.modified.scheme === "file" && a.original.scheme === "git" && (t === void 0 || t.some(l => z(l, a.modified.fsPath))));
      }
      let s = g.window.tabGroups.all.flatMap(a => a.tabs).filter(({
        input: a
      }) => a instanceof g.TabInputTextDiff || a instanceof g.TabInputNotebookDiff ? o(a) : a instanceof g.TabInputTextMultiDiff ? a.textDiffs.every(o) : !1);
      g.window.tabGroups.close(s, !0);
    }
    async branch(e, t, i) {
      await this.run(A.Branch, () => this.repository.branch(e, t, i));
    }
    async deleteBranch(e, t) {
      return this.run(A.DeleteBranch, async () => {
        await this.repository.deleteBranch(e, t), await this.repository.config("unset", "local", `branch.${e}.vscode-merge-base`);
      });
    }
    async renameBranch(e) {
      await this.run(A.RenameBranch, () => this.repository.renameBranch(e));
    }
    async fastForwardBranch(e) {
      let t = await this.getBranch(e);
      if (!(!t.upstream?.remote || !t.upstream?.name || !t.name)) try {
        let i = {
          remote: t.upstream.remote,
          ref: `${t.upstream.name}:${t.name}`
        };
        await this.run(A.Fetch(!0), async () => this.repository.fetch(i));
      } catch (i) {
        if (i.gitErrorCode === T.BranchFastForwardRejected) return;
        throw i;
      }
    }
    async cherryPick(e) {
      await this.run(A.CherryPick, () => this.repository.cherryPick(e));
    }
    async cherryPickAbort() {
      await this.run(A.CherryPick, () => this.repository.cherryPickAbort());
    }
    async move(e, t) {
      await this.run(A.Move, () => this.repository.move(e, t));
    }
    async getBranch(e) {
      return await this.run(A.GetBranch, () => this.repository.getBranch(e));
    }
    async getBranches(e = {}, t) {
      return await this.run(A.GetBranches, async () => (await this.getRefs(e, t)).filter(r => r.type === L.Head || r.type === L.RemoteHead && e.remote));
    }
    async getBranchBase(e) {
      let i = `branch.${(await this.getBranch(e)).name}.vscode-merge-base`;
      try {
        let a = await this.getConfig(i),
          l = a !== "" ? await this.getBranch(a) : void 0;
        if (l && l.remote) return l;
      } catch {}
      let r = await this.getBranchBaseFromReflog(e),
        o;
      if (r?.type === L.RemoteHead ? o = r : r?.type === L.Head && (o = await this.getUpstreamBranch(r)), o) return await this.setConfig(i, `${o.remote}/${o.name}`), o;
      let s = await this.getDefaultBranch();
      if (s) return await this.setConfig(i, `${s.remote}/${s.name}`), s;
    }
    async getBranchBaseFromReflog(e) {
      try {
        let t = await this.repository.reflog(e, "branch: Created from *.");
        if (t.length !== 1) return;
        let i = t[0].match(/branch: Created from (?<name>.*)$/);
        if (i && i.length === 2 && i[1] !== "HEAD") return await this.getBranch(i[1]);
        let r = await this.repository.reflog("HEAD", `checkout: moving from .* to ${e.replace("refs/heads/", "")}`);
        if (r.length === 0) return;
        let o = r[r.length - 1].match(/checkout: moving from ([^\s]+)\s/);
        if (o && o.length === 2) return await this.getBranch(o[1]);
      } catch {}
    }
    async getDefaultBranch() {
      let e = this.getDefaultRemote();
      if (e) try {
        return await this.repository.getDefaultBranch(e.name);
      } catch (t) {
        this.logger.warn(`[Repository][getDefaultBranch] Failed to get default branch details: ${t.message}.`);
        return;
      }
    }
    async getUpstreamBranch(e) {
      if (e.upstream) try {
        return await this.getBranch(`refs/remotes/${e.upstream.remote}/${e.upstream.name}`);
      } catch (t) {
        this.logger.warn(`[Repository][getUpstreamBranch] Failed to get branch details for 'refs/remotes/${e.upstream.remote}/${e.upstream.name}': ${t.message}.`);
        return;
      }
    }
    async getRefs(e = {}, t) {
      let r = g.workspace.getConfiguration("git").get("branchSortOrder");
      return r !== "alphabetically" && r !== "committerdate" && (r = "alphabetically"), e = {
        ...e,
        sort: e?.sort ?? r
      }, await this.run(A.GetRefs, () => this.repository.getRefs(e, t));
    }
    async getWorktrees() {
      return await this.run(A.GetWorktrees, () => this.repository.getWorktrees());
    }
    async getRemoteRefs(e, t) {
      return await this.run(A.GetRemoteRefs, () => this.repository.getRemoteRefs(e, t));
    }
    async setBranchUpstream(e, t) {
      await this.run(A.SetBranchUpstream, () => this.repository.setBranchUpstream(e, t));
    }
    async getRemotes() {
      return await this.repository.getRemotes();
    }
    async merge(e) {
      await this.run(A.Merge, () => this.repository.merge(e));
    }
    async mergeAbort() {
      await this.run(A.MergeAbort, async () => await this.repository.mergeAbort());
    }
    async rebase(e) {
      await this.run(A.Rebase, () => this.repository.rebase(e));
    }
    async tag(e) {
      await this.run(A.Tag, () => this.repository.tag(e));
    }
    async deleteTag(e) {
      await this.run(A.DeleteTag, () => this.repository.deleteTag(e));
    }
    async addWorktree(e) {
      await this.run(A.Worktree, () => this.repository.addWorktree(e));
    }
    async deleteWorktree(e, t) {
      await this.run(A.Worktree, () => this.repository.deleteWorktree(e, t));
    }
    async deleteRemoteRef(e, t, i) {
      await this.run(A.DeleteRemoteRef, () => this.repository.deleteRemoteRef(e, t, i));
    }
    async checkout(e, t) {
      let i = t?.detached ? kt(g.Uri.file(this.root), e) : e;
      await this.run(A.Checkout(i), async () => {
        if (t?.pullBeforeCheckout && !t?.detached) try {
          await this.fastForwardBranch(e);
        } catch {}
        await this.repository.checkout(e, [], t);
      });
    }
    async checkoutTracking(e, t = {}) {
      let i = t.detached ? kt(g.Uri.file(this.root), e) : e;
      await this.run(A.CheckoutTracking(i), () => this.repository.checkout(e, [], {
        ...t,
        track: !0
      }));
    }
    async findTrackingBranches(e) {
      return await this.run(A.FindTrackingBranches, () => this.repository.findTrackingBranches(e));
    }
    async getCommit(e) {
      return await this.repository.getCommit(e);
    }
    async getEmptyTree() {
      if (!this._EMPTY_TREE) {
        let e = await this.repository.exec(["hash-object", "-t", "tree", "/dev/null"]);
        this._EMPTY_TREE = e.stdout.trim();
      }
      return this._EMPTY_TREE;
    }
    async reset(e, t) {
      await this.run(A.Reset, () => this.repository.reset(e, t));
    }
    async deleteRef(e) {
      await this.run(A.DeleteRef, () => this.repository.deleteRef(e));
    }
    getDefaultRemote() {
      if (this.remotes.length !== 0) return this.remotes.find(e => e.name === "origin") ?? this.remotes[0];
    }
    async addRemote(e, t) {
      await this.run(A.Remote, () => this.repository.addRemote(e, t));
    }
    async removeRemote(e) {
      await this.run(A.Remote, () => this.repository.removeRemote(e));
    }
    async renameRemote(e, t) {
      await this.run(A.Remote, () => this.repository.renameRemote(e, t));
    }
    async fetchDefault(e = {}) {
      await this._fetch({
        silent: e.silent
      });
    }
    async fetchPrune() {
      await this._fetch({
        prune: !0
      });
    }
    async fetchAll(e = {}, t) {
      await this._fetch({
        all: !0,
        silent: e.silent,
        cancellationToken: t
      });
    }
    async fetch(e) {
      await this._fetch(e);
    }
    async _fetch(e = {}) {
      if (!e.prune) {
        let i = g.workspace.getConfiguration("git", g.Uri.file(this.root)).get("pruneOnFetch");
        e.prune = i;
      }
      await this.run(A.Fetch(e.silent !== !0), async () => this.repository.fetch(e));
    }
    async pullWithRebase(e) {
      let t, i;
      return e && e.name && e.upstream && (t = e.upstream.remote, i = `${e.upstream.name}`), this.pullFrom(!0, t, i);
    }
    async pull(e, t) {
      let i, r;
      return e && e.name && e.upstream && (i = e.upstream.remote, r = `${e.upstream.name}`), this.pullFrom(!1, i, r, t);
    }
    async pullFrom(e, t, i, r) {
      await this.run(A.Pull, async () => {
        await this.maybeAutoStash(async () => {
          let o = g.workspace.getConfiguration("git", g.Uri.file(this.root)),
            s = o.get("autoStash"),
            a = o.get("fetchOnPull"),
            l = o.get("pullTags");
          a && (await this.fetchAll()), (await this.checkIfMaybeRebased(this.HEAD?.name)) && (await this._pullAndHandleTagConflict(e, t, i, {
            unshallow: r,
            tags: l,
            autoStash: s
          }));
        });
      });
    }
    async _pullAndHandleTagConflict(e, t, i, r = {}) {
      try {
        await this.repository.pull(e, t, i, r);
      } catch (o) {
        if (o.gitErrorCode !== T.TagConflict) throw o;
        (await this.handleTagConflict(t, o.stderr)) && (await this.repository.pull(e, t, i, r));
      }
    }
    async push(e, t) {
      let i, r;
      e && e.name && e.upstream && (i = e.upstream.remote, r = `${e.name}:${e.upstream.name}`), await this.run(A.Push, () => this._push(i, r, void 0, void 0, t));
    }
    async pushTo(e, t, i = !1, r) {
      await this.run(A.Push, () => this._push(e, t, i, void 0, r));
    }
    async pushFollowTags(e, t) {
      await this.run(A.Push, () => this._push(e, void 0, !1, !0, t));
    }
    async pushTags(e, t) {
      await this.run(A.Push, () => this._push(e, void 0, !1, !1, t, !0));
    }
    async blame(e) {
      return await this.run(A.Blame(!0), () => this.repository.blame(e));
    }
    async blame2(e, t, i) {
      return await this.run(A.Blame(!1), () => this.repository.blame2(e, t, i));
    }
    sync(e, t) {
      return this._sync(e, t);
    }
    async _sync(e, t) {
      let i, r, o;
      e.name && e.upstream && (i = e.upstream.remote, r = `${e.upstream.name}`, o = `${e.name}:${e.upstream.name}`), await this.run(A.Sync, async () => {
        await this.maybeAutoStash(async () => {
          let s = g.workspace.getConfiguration("git", g.Uri.file(this.root)),
            a = s.get("autoStash"),
            l = s.get("fetchOnPull"),
            u = s.get("pullTags"),
            d = s.get("followTagsWhenSync"),
            h = s.get("supportCancellation"),
            p = async C => {
              l && (await this.fetchAll({}, C)), (await this.checkIfMaybeRebased(this.HEAD?.name)) && (await this._pullAndHandleTagConflict(t, i, r, {
                tags: u,
                cancellationToken: C,
                autoStash: a
              }));
            };
          if (h) {
            let C = {
              location: g.ProgressLocation.Notification,
              title: g.l10n.t("Syncing. Cancelling may cause serious damages to the repository"),
              cancellable: !0
            };
            await g.window.withProgress(C, (S, k) => p(k));
          } else await p();
          let f = this.remotes.find(C => C.name === i);
          if (f && f.isReadOnly) return;
          this.HEAD && (typeof this.HEAD.ahead == "number" ? this.HEAD.ahead > 0 : !0) && (await this._push(i, o, !1, d));
        });
      });
    }
    async checkIfMaybeRebased(e) {
      let t = g.workspace.getConfiguration("git");
      if (t.get("ignoreRebaseWarning") === !0 || !(await this.run(A.Log(!0), async () => {
        try {
          let u = await this.repository.exec(["log", "--oneline", "--cherry", `${e ?? ""}...${e ?? ""}@{upstream}`, "--"]);
          return u.exitCode ? !1 : /^=/.test(u.stdout);
        } catch {
          return !1;
        }
      }))) return !0;
      let o = {
          title: g.l10n.t("Always Pull")
        },
        s = {
          title: g.l10n.t("Pull")
        },
        a = {
          title: g.l10n.t("Don't Pull")
        },
        l = await g.window.showWarningMessage(e ? g.l10n.t('It looks like the current branch "{0}" might have been rebased. Are you sure you still want to pull into it?', e) : g.l10n.t("It looks like the current branch might have been rebased. Are you sure you still want to pull into it?"), o, s, a);
      return l === s ? !0 : l === o ? (await t.update("ignoreRebaseWarning", !0, !0), !0) : !1;
    }
    async show(e, t) {
      return await this.run(A.Show, async () => {
        try {
          let i = await this.repository.buffer(e, t);
          return await g.workspace.decode(i, {
            uri: g.Uri.file(t)
          });
        } catch (i) {
          if (i.gitErrorCode === T.WrongCase) {
            let r = await this.repository.getGitFilePath(e, t),
              o = await this.repository.buffer(e, r);
            return await g.workspace.decode(o, {
              uri: g.Uri.file(t)
            });
          }
          throw i;
        }
      });
    }
    async buffer(e, t) {
      return this.run(A.Show, () => this.repository.buffer(e, t));
    }
    async execGit(e, t) {
      return await this.repository.git.exec(e, t);
    }
    getObjectFiles(e) {
      return this.run(A.GetObjectFiles, () => this.repository.lstree(e));
    }
    getObjectDetails(e, t) {
      return this.run(A.GetObjectDetails, () => this.repository.getObjectDetails(e, t));
    }
    detectObjectType(e) {
      return this.run(A.Show, () => this.repository.detectObjectType(e));
    }
    async apply(e, t) {
      return await this.run(A.Apply, () => this.repository.apply(e, t));
    }
    async getStashes() {
      return this.run(A.Stash, () => this.repository.getStashes());
    }