Sn = class {
    constructor(e) {
      this.repository = e;
      this.enabled = !1;
      this.disposable = it;
      this.disposables = [];
      V(g.workspace.onDidChangeConfiguration, i => i.affectsConfiguration("git", g.Uri.file(this.repository.root)))(i => this.updateEnablement(), null, this.disposables), this.updateEnablement(), this.repository.onDidChangeOperations(() => {
        this.repository.sourceControl.inputBox.enabled = !this.repository.operations.isRunning("Commit");
      }, null, this.disposables);
    }
    updateEnablement() {
      g.workspace.getConfiguration("git", g.Uri.file(this.repository.root)).get("showProgress") ? this.enable() : this.disable();
    }
    enable() {
      if (this.enabled) return;
      let e = wt(V(this.repository.onDidChangeOperations, () => this.repository.operations.shouldShowProgress())),
        t = wt(V(na(this.repository.onDidChangeOperations, 300), () => !this.repository.operations.shouldShowProgress())),
        i = () => {
          this.disposable = e(() => {
            let r = qe(t).then(() => i());
            g.window.withProgress({
              location: g.ProgressLocation.SourceControl
            }, () => r);
          });
        };
      i(), this.enabled = !0;
    }
    disable() {
      this.enabled && (this.disposable.dispose(), this.disposable = it, this.enabled = !1);
    }
    dispose() {
      this.disable(), j(this.disposables);
    }
  },
  kn = class {
    constructor(e, t, i) {
      this.onWorkspaceWorkingTreeFileChange = e;
      this.onDotGitFileChange = t;
      this.logger = i;
      this.eventDisposable = it;
      this.logLevelDisposable = it;
      this.logLevelDisposable = i.onDidChangeLogLevel(this.onDidChangeLogLevel, this), this.onDidChangeLogLevel(i.logLevel);
    }
    onDidChangeLogLevel(e) {
      this.eventDisposable.dispose(), !(e > g.LogLevel.Debug) && (this.eventDisposable = _t([this.onWorkspaceWorkingTreeFileChange(t => this.logger.debug(`[FileEventLogger][onWorkspaceWorkingTreeFileChange] ${t.fsPath}`)), this.onDotGitFileChange(t => this.logger.debug(`[FileEventLogger][onDotGitFileChange] ${t.fsPath}`))]));
    }
    dispose() {
      this.eventDisposable.dispose(), this.logLevelDisposable.dispose();
    }
  },
  Tn = class {
    constructor(e, t) {
      this.repository = e;
      this.logger = t;
      this.emitter = new g.EventEmitter();
      this.transientDisposables = [];
      this.disposables = [];
      let i = xn(e.dotGit.path);
      this.disposables.push(i);
      let r = V(i.event, o => o.scheme === "file" && !/\/\.git(\/index\.lock|\/worktrees\/[^/]+\/index\.lock)?$|\/\.watchman-cookie-/.test(o.path));
      this.event = je(r, this.emitter.event), e.onDidRunGitStatus(this.updateTransientWatchers, this, this.disposables), this.updateTransientWatchers();
    }
    updateTransientWatchers() {
      if (this.transientDisposables = j(this.transientDisposables), !this.repository.HEAD || !this.repository.HEAD.upstream) return;
      this.transientDisposables = j(this.transientDisposables);
      let {
          name: e,
          remote: t
        } = this.repository.HEAD.upstream,
        i = se.join(this.repository.dotGit.commonPath ?? this.repository.dotGit.path, "refs", "remotes", t, e);
      try {
        let r = xn(i);
        this.transientDisposables.push(r), r.event(this.emitter.fire, this.emitter, this.transientDisposables);
      } catch {
        this.logger.warn(`[DotGitWatcher][updateTransientWatchers] Failed to watch ref '${i}', is most likely packed.`);
      }
    }
    dispose() {
      this.emitter.dispose(), this.transientDisposables = j(this.transientDisposables), this.disposables = j(this.disposables);
    }
  },
  Vd = {},
  zd = {
    override: !1
  },
  An = class {
    constructor(e) {
      this.repository = e;
    }
    resolveDefaultCommand(e) {
      return g.workspace.getConfiguration("git", g.Uri.file(this.repository.root)).get("openDiffOnClick", !0) ? this.resolveChangeCommand(e) : this.resolveFileCommand(e);
    }
    resolveFileCommand(e) {
      return {
        command: "vscode.open",
        title: g.l10n.t("Open"),
        arguments: [e.resourceUri]
      };
    }
    resolveChangeCommand(e) {
      let t = this.getTitle(e);
      if (e.leftUri) return {
        command: "vscode.diff",
        title: g.l10n.t("Open"),
        arguments: [e.leftUri, e.rightUri, t]
      };
      {
        let i = e.type === m.BOTH_MODIFIED;
        return e.rightUri && g.workspace.getConfiguration("git").get("mergeEditor", !1) && (i || e.type === m.BOTH_ADDED) ? {
          command: this.repository.isWorktreeMigrating ? "git.openWorktreeMergeEditor" : "git.openMergeEditor",
          title: g.l10n.t("Open Merge"),
          arguments: [e.rightUri]
        } : {
          command: "vscode.open",
          title: g.l10n.t("Open"),
          arguments: [e.rightUri, i ? zd : Vd, t]
        };
      }
    }
    getResources(e) {
      for (let r of this.repository.submodules) if (se.join(this.repository.root, r.path) === e.resourceUri.fsPath) {
        let s = Z(e.resourceUri, e.resourceGroupType === 1 ? "index" : "wt", {
          submoduleOf: this.repository.root
        });
        return {
          left: void 0,
          right: s,
          original: void 0,
          modified: s
        };
      }
      let t = this.getLeftResource(e),
        i = this.getRightResource(e);
      return {
        left: t.original ?? t.modified,
        right: i.original ?? i.modified,
        original: t.original ?? i.original,
        modified: t.modified ?? i.modified
      };
    }
    getLeftResource(e) {
      switch (e.type) {
        case m.INDEX_MODIFIED:
        case m.INDEX_RENAMED:
        case m.INTENT_TO_RENAME:
        case m.TYPE_CHANGED:
          return {
            original: Z(e.original, "HEAD")
          };
        case m.MODIFIED:
          return {
            original: Z(e.resourceUri, "~")
          };
        case m.DELETED_BY_US:
        case m.DELETED_BY_THEM:
          return {
            original: Z(e.resourceUri, "~1")
          };
      }
      return {};
    }
    getRightResource(e) {
      switch (e.type) {
        case m.INDEX_MODIFIED:
        case m.INDEX_ADDED:
        case m.INDEX_COPIED:
        case m.INDEX_RENAMED:
          return {
            modified: Z(e.resourceUri, "")
          };
        case m.INDEX_DELETED:
        case m.DELETED:
          return {
            original: Z(e.resourceUri, "HEAD")
          };
        case m.DELETED_BY_US:
          return {
            original: Z(e.resourceUri, "~3")
          };
        case m.DELETED_BY_THEM:
          return {
            original: Z(e.resourceUri, "~2")
          };
        case m.MODIFIED:
        case m.UNTRACKED:
        case m.IGNORED:
        case m.INTENT_TO_ADD:
        case m.INTENT_TO_RENAME:
        case m.TYPE_CHANGED:
          {
            let t = e.resourceUri.toString(),
              [i] = this.repository.indexGroup.resourceStates.filter(r => r.resourceUri.toString() === t);
            return i && i.renameResourceUri ? {
              modified: i.renameResourceUri
            } : {
              modified: e.resourceUri
            };
          }
        case m.BOTH_ADDED:
        case m.BOTH_MODIFIED:
          return {
            modified: e.resourceUri
          };
      }
      return {};
    }
    getTitle(e) {
      let t = se.basename(e.resourceUri.fsPath);
      switch (e.type) {
        case m.INDEX_MODIFIED:
        case m.INDEX_RENAMED:
        case m.INDEX_ADDED:
          return g.l10n.t("{0} (Index)", t);
        case m.MODIFIED:
        case m.BOTH_ADDED:
        case m.BOTH_MODIFIED:
          return g.l10n.t("{0} (Working Tree)", t);
        case m.INDEX_DELETED:
        case m.DELETED:
          return g.l10n.t("{0} (Deleted)", t);
        case m.DELETED_BY_US:
          return g.l10n.t("{0} (Theirs)", t);
        case m.DELETED_BY_THEM:
          return g.l10n.t("{0} (Ours)", t);
        case m.UNTRACKED:
          return g.l10n.t("{0} (Untracked)", t);
        case m.INTENT_TO_ADD:
        case m.INTENT_TO_RENAME:
          return g.l10n.t("{0} (Intent to add)", t);
        case m.TYPE_CHANGED:
          return g.l10n.t("{0} (Type changed)", t);
        default:
          return "";
      }
    }
  }