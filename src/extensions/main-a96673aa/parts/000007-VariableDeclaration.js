var P = require("vscode");
var nt = ie(require("fs")),
  se = ie(require("path")),
  Pn = ie(al()),
  ai = ie(require("vscode")),
  g = require("vscode");
var de = require("vscode");
var Ld = new Set(["Branch", "Commit", "RebaseContinue", "Merge", "Rebase", "CherryPick", "Pull", "DeleteRemoteRef", "Push", "Sync", "Checkout", "CheckoutTracking", "Clean", "SubmoduleUpdate", "Worktree"]);
function ll(n) {
  return Ld.has(n) ? "allow-hooks" : "block";
}
var A = {
    Add: n => ({
      kind: "Add",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: n
    }),
    Apply: {
      kind: "Apply",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Blame: n => ({
      kind: "Blame",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: n
    }),
    Branch: {
      kind: "Branch",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    CheckIgnore: {
      kind: "CheckIgnore",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    CherryPick: {
      kind: "CherryPick",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Checkout: n => ({
      kind: "Checkout",
      blocking: !0,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0,
      refLabel: n
    }),
    CheckoutTracking: n => ({
      kind: "CheckoutTracking",
      blocking: !0,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0,
      refLabel: n
    }),
    Clean: n => ({
      kind: "Clean",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: n
    }),
    Commit: {
      kind: "Commit",
      blocking: !0,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Config: n => ({
      kind: "Config",
      blocking: !1,
      readOnly: n,
      remote: !1,
      retry: !1,
      showProgress: !1
    }),
    DeleteBranch: {
      kind: "DeleteBranch",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    DeleteRef: {
      kind: "DeleteRef",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    DeleteRemoteRef: {
      kind: "DeleteRemoteRef",
      blocking: !1,
      readOnly: !1,
      remote: !0,
      retry: !1,
      showProgress: !0
    },
    DeleteTag: {
      kind: "DeleteTag",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    DeleteWorktree: {
      kind: "DeleteWorktree",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Diff: {
      kind: "Diff",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    Fetch: n => ({
      kind: "Fetch",
      blocking: !1,
      readOnly: !1,
      remote: !0,
      retry: !0,
      showProgress: n
    }),
    FindTrackingBranches: {
      kind: "GetTracking",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    GetCommitFilesStats: {
      kind: "GetCommitFilesStats",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    BatchIsIgnored: {
      kind: "BatchIsIgnored",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    GetInitialCommits: {
      kind: "GetInitialCommits",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    GetBranch: {
      kind: "GetBranch",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    GetBranches: {
      kind: "GetBranches",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    GetCommitTemplate: {
      kind: "GetCommitTemplate",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    GetObjectDetails: {
      kind: "GetObjectDetails",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    GetObjectFiles: {
      kind: "GetObjectFiles",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    GetRefs: {
      kind: "GetRefs",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    GetWorktrees: {
      kind: "GetWorktrees",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    GetRemoteRefs: {
      kind: "GetRemoteRefs",
      blocking: !1,
      readOnly: !0,
      remote: !0,
      retry: !1,
      showProgress: !1
    },
    HashObject: {
      kind: "HashObject",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Ignore: {
      kind: "Ignore",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Log: n => ({
      kind: "Log",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: n
    }),
    LogFile: {
      kind: "LogFile",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    Merge: {
      kind: "Merge",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    MergeAbort: {
      kind: "MergeAbort",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    MergeBase: {
      kind: "MergeBase",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Move: {
      kind: "Move",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    PostCommitCommand: {
      kind: "PostCommitCommand",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Pull: {
      kind: "Pull",
      blocking: !0,
      readOnly: !1,
      remote: !0,
      retry: !0,
      showProgress: !0
    },
    Push: {
      kind: "Push",
      blocking: !0,
      readOnly: !1,
      remote: !0,
      retry: !1,
      showProgress: !0
    },
    Remote: {
      kind: "Remote",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    RenameBranch: {
      kind: "RenameBranch",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Remove: {
      kind: "Remove",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Reset: {
      kind: "Reset",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Rebase: {
      kind: "Rebase",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    RebaseAbort: {
      kind: "RebaseAbort",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    RebaseContinue: {
      kind: "RebaseContinue",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Refresh: {
      kind: "Refresh",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    RevertFiles: n => ({
      kind: "RevertFiles",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: n
    }),
    RevList: {
      kind: "RevList",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    RevParse: {
      kind: "RevParse",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    SetBranchUpstream: {
      kind: "SetBranchUpstream",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Show: {
      kind: "Show",
      blocking: !1,
      readOnly: !0,
      remote: !1,
      retry: !1,
      showProgress: !1
    },
    Stage: {
      kind: "Stage",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Status: {
      kind: "Status",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Stash: {
      kind: "Stash",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    SubmoduleUpdate: {
      kind: "SubmoduleUpdate",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Sync: {
      kind: "Sync",
      blocking: !0,
      readOnly: !1,
      remote: !0,
      retry: !0,
      showProgress: !0
    },
    Tag: {
      kind: "Tag",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    },
    Worktree: {
      kind: "Worktree",
      blocking: !1,
      readOnly: !1,
      remote: !1,
      retry: !1,
      showProgress: !0
    }
  },
  Dr = class {
    constructor(e) {
      this.logger = e;
      this.operations = new Map();
    }
    start(e) {
      this.operations.has(e.kind) ? this.operations.get(e.kind).add(e) : this.operations.set(e.kind, new Set([e])), this.logger.trace(`[OperationManager][start] ${e.kind} (blocking: ${e.blocking}, readOnly: ${e.readOnly}; retry: ${e.retry}; showProgress: ${e.showProgress})`);
    }
    end(e) {
      let t = this.operations.get(e.kind);
      t && (t.delete(e), t.size === 0 && this.operations.delete(e.kind)), this.logger.trace(`[OperationManager][end] ${e.kind} (blocking: ${e.blocking}, readOnly: ${e.readOnly}; retry: ${e.retry}; showProgress: ${e.showProgress})`);
    }
    getOperations(e) {
      let t = this.operations.get(e);
      return t ? Array.from(t) : [];
    }
    isIdle() {
      let e = this.operations.values();
      for (let t of e) for (let i of t) if (!i.readOnly) return !1;
      return !0;
    }
    isRunning(e) {
      return this.operations.has(e);
    }
    shouldDisableCommands() {
      let e = this.operations.values();
      for (let t of e) for (let i of t) if (i.blocking) return !0;
      return !1;
    }
    shouldShowProgress() {
      let e = this.operations.values();
      for (let t of e) for (let i of t) if (i.showProgress) return !0;
      return !1;
    }
  };
function Gd(n, e) {
  return n.HEAD?.name === e.HEAD?.name && n.HEAD?.commit === e.HEAD?.commit && n.HEAD?.remote === e.HEAD?.remote && n.HEAD?.type === e.HEAD?.type && n.HEAD?.ahead === e.HEAD?.ahead && n.HEAD?.behind === e.HEAD?.behind && n.HEAD?.upstream?.name === e.HEAD?.upstream?.name && n.HEAD?.upstream?.remote === e.HEAD?.upstream?.remote && n.HEAD?.upstream?.commit === e.HEAD?.upstream?.commit && n.isCheckoutInProgress === e.isCheckoutInProgress && n.isCommitInProgress === e.isCommitInProgress && n.isMergeInProgress === e.isMergeInProgress && n.isRebaseInProgress === e.isRebaseInProgress && n.isSyncInProgress === e.isSyncInProgress && n.repositoryHasChangesToCommit === e.repositoryHasChangesToCommit && n.repositoryHasUnresolvedConflicts === e.repositoryHasUnresolvedConflicts;
}
var xr = class {
  constructor(e, t, i) {
    this.repository = e;
    this.postCommitCommandCenter = t;
    this.logger = i;
    this._onDidChange = new de.EventEmitter();
    this.disposables = [];
    this._state = {
      HEAD: void 0,
      isCheckoutInProgress: !1,
      isCommitInProgress: !1,
      isMergeInProgress: !1,
      isRebaseInProgress: !1,
      isSyncInProgress: !1,
      repositoryHasChangesToCommit: !1,
      repositoryHasUnresolvedConflicts: !1
    }, e.onDidRunGitStatus(this.onDidRunGitStatus, this, this.disposables), e.onDidChangeOperations(this.onDidChangeOperations, this, this.disposables), this.disposables.push(e.onDidChangeBranchProtection(() => this._onDidChange.fire())), this.disposables.push(t.onDidChange(() => this._onDidChange.fire()));
    let r = de.Uri.file(e.root);
    this.disposables.push(de.workspace.onDidChangeConfiguration(o => {
      (o.affectsConfiguration("git.enableSmartCommit", r) || o.affectsConfiguration("git.smartCommitChanges", r) || o.affectsConfiguration("git.suggestSmartCommit", r)) && this.onDidChangeSmartCommitSettings(), (o.affectsConfiguration("git.branchProtectionPrompt", r) || o.affectsConfiguration("git.postCommitCommand", r) || o.affectsConfiguration("git.rememberPostCommitCommand", r) || o.affectsConfiguration("git.showActionButton", r)) && this._onDidChange.fire();
    }));
  }
  get onDidChange() {
    return this._onDidChange.event;
  }
  get state() {
    return this._state;
  }
  set state(e) {
    Gd(this._state, e) || (this.logger.trace(`[ActionButton][setState] ${JSON.stringify(e)}`), this._state = e, this._onDidChange.fire());
  }
  get button() {
    if (!this.state.HEAD) return;
    let e;
    return this.state.repositoryHasChangesToCommit && (e = this.getCommitActionButton()), e = e ?? this.getPublishBranchActionButton() ?? this.getSyncChangesActionButton() ?? this.getCommitActionButton(), this.logger.trace(`[ActionButton][getButton] ${JSON.stringify({
      command: e?.command.command,
      title: e?.command.title,
      enabled: e?.enabled
    })}`), e;
  }
  getCommitActionButton() {
    return de.workspace.getConfiguration("git", de.Uri.file(this.repository.root)).get("showActionButton", {
      commit: !0
    }).commit ? {
      command: this.getCommitActionButtonPrimaryCommand(),
      secondaryCommands: this.getCommitActionButtonSecondaryCommands(),
      enabled: (this.state.repositoryHasChangesToCommit || this.state.isRebaseInProgress && !this.state.repositoryHasUnresolvedConflicts || this.state.isMergeInProgress && !this.state.repositoryHasUnresolvedConflicts) && !this.state.isCommitInProgress
    } : void 0;
  }
  getCommitActionButtonPrimaryCommand() {
    return this.state.isRebaseInProgress ? {
      command: "git.commit",
      title: de.l10n.t("{0} Continue", "$(check)"),
      tooltip: this.state.isCommitInProgress ? de.l10n.t("Continuing Rebase...") : de.l10n.t("Continue Rebase"),
      arguments: [this.repository.sourceControl, null]
    } : this.state.isMergeInProgress ? {
      command: "git.commit",
      title: de.l10n.t("{0} Continue", "$(check)"),
      tooltip: this.state.isCommitInProgress ? de.l10n.t("Continuing Merge...") : de.l10n.t("Continue Merge"),
      arguments: [this.repository.sourceControl, null]
    } : this.state.HEAD?.type === L.Tag || !this.state.HEAD?.name ? {
      command: "git.commit",
      title: de.l10n.t("{0} Commit", "$(check)"),
      tooltip: this.state.isCommitInProgress ? de.l10n.t("Committing Changes...") : de.l10n.t("Commit Changes"),
      arguments: [this.repository.sourceControl, null]
    } : this.postCommitCommandCenter.getPrimaryCommand();
  }
  getCommitActionButtonSecondaryCommands() {
    if (this.state.isRebaseInProgress) return [];
    if (this.state.isMergeInProgress) return [];
    if (this.state.HEAD?.type === L.Tag || !this.state.HEAD?.name) return [];
    let e = [];
    for (let t of this.postCommitCommandCenter.getSecondaryCommands()) e.push(t.map(i => ({
      command: i.command,
      title: i.title,
      tooltip: i.tooltip,
      arguments: i.arguments
    })));
    return e;
  }
  getPublishBranchActionButton() {
    let t = de.workspace.getConfiguration("git", de.Uri.file(this.repository.root)).get("showActionButton", {
      publish: !0
    });
    if (this.state.HEAD?.type === L.Tag || !this.state.HEAD?.name || this.state.HEAD?.upstream || this.state.isCommitInProgress || this.state.isMergeInProgress || this.state.isRebaseInProgress || !t.publish) return;
    let i = this.state.isSyncInProgress ? "$(sync~spin)" : "$(cloud-upload)";
    return {
      command: {
        command: "git.publish",
        title: de.l10n.t({
          message: "{0} Publish Branch",
          args: [i],
          comment: ['{Locked="Branch"}', 'Do not translate "Branch" as it is a git term']
        }),
        tooltip: this.state.isSyncInProgress ? this.state.HEAD?.name ? de.l10n.t({
          message: 'Publishing Branch "{0}"...',
          args: [this.state.HEAD.name],
          comment: ['{Locked="Branch"}', 'Do not translate "Branch" as it is a git term']
        }) : de.l10n.t({
          message: "Publishing Branch...",
          comment: ['{Locked="Branch"}', 'Do not translate "Branch" as it is a git term']
        }) : this.repository.HEAD?.name ? de.l10n.t({
          message: 'Publish Branch "{0}"',
          args: [this.state.HEAD?.name],
          comment: ['{Locked="Branch"}', 'Do not translate "Branch" as it is a git term']
        }) : de.l10n.t({
          message: "Publish Branch",
          comment: ['{Locked="Branch"}', 'Do not translate "Branch" as it is a git term']
        }),
        arguments: [this.repository.sourceControl]
      },
      enabled: !this.state.isCheckoutInProgress && !this.state.isSyncInProgress
    };
  }
  getSyncChangesActionButton() {
    let t = de.workspace.getConfiguration("git", de.Uri.file(this.repository.root)).get("showActionButton", {
        sync: !0
      }),
      i = (this.state.HEAD?.behind ?? 0) > 0 || (this.state.HEAD?.ahead ?? 0) > 0;
    if (!this.state.HEAD?.upstream || !i || this.state.isCommitInProgress || this.state.isMergeInProgress || this.state.isRebaseInProgress || !t.sync) return;
    let r = this.state.HEAD.ahead ? ` ${this.state.HEAD.ahead}$(arrow-up)` : "",
      o = this.state.HEAD.behind ? ` ${this.state.HEAD.behind}$(arrow-down)` : "",
      s = this.state.isSyncInProgress ? "$(sync~spin)" : "$(sync)";
    return {
      command: {
        command: "git.sync",
        title: de.l10n.t("{0} Sync Changes{1}{2}", s, o, r),
        shortTitle: `${s}${o}${r}`,
        tooltip: this.state.isSyncInProgress ? de.l10n.t("Synchronizing Changes...") : this.repository.syncTooltip,
        arguments: [this.repository.sourceControl]
      },
      enabled: !this.state.isCheckoutInProgress && !this.state.isSyncInProgress
    };
  }
  onDidChangeOperations() {
    let e = this.repository.operations.isRunning("Checkout") || this.repository.operations.isRunning("CheckoutTracking"),
      t = this.repository.operations.isRunning("Commit") || this.repository.operations.isRunning("PostCommitCommand") || this.repository.operations.isRunning("RebaseContinue"),
      i = this.repository.operations.isRunning("Sync") || this.repository.operations.isRunning("Push") || this.repository.operations.isRunning("Pull");
    this.state = {
      ...this.state,
      isCheckoutInProgress: e,
      isCommitInProgress: t,
      isSyncInProgress: i
    };
  }
  onDidChangeSmartCommitSettings() {
    this.state = {
      ...this.state,
      repositoryHasChangesToCommit: this.repositoryHasChangesToCommit()
    };
  }
  onDidRunGitStatus() {
    this.state = {
      ...this.state,
      HEAD: this.repository.HEAD,
      isMergeInProgress: this.repository.mergeInProgress,
      isRebaseInProgress: !!this.repository.rebaseCommit,
      repositoryHasChangesToCommit: this.repositoryHasChangesToCommit(),
      repositoryHasUnresolvedConflicts: this.repository.mergeGroup.resourceStates.length > 0
    };
  }
  repositoryHasChangesToCommit() {
    let e = de.workspace.getConfiguration("git", de.Uri.file(this.repository.root)),
      t = e.get("enableSmartCommit") === !0,
      i = e.get("suggestSmartCommit") === !0,
      r = e.get("smartCommitChanges", "all"),
      o = [...this.repository.indexGroup.resourceStates];
    return (t && r === "all" || !t && i) && o.push(...this.repository.workingTreeGroup.resourceStates), t && r === "tracked" && o.push(...this.repository.workingTreeGroup.resourceStates.filter(s => s.type !== m.UNTRACKED)), o.length !== 0;
  }
  dispose() {
    this.disposables = j(this.disposables);
  }
};
var Je = require("vscode");
function et(n) {
  return /^git$/.test(n.scheme);
}
function He(n) {
  return JSON.parse(n.query);
}
function Z(n, e, t = {}) {
  let i = {
    path: n.fsPath,
    ref: e
  };
  t.submoduleOf && (i.submoduleOf = t.submoduleOf);
  let r = n.path;
  return t.replaceFileExtension ? r = `${r}.git` : t.submoduleOf && (r = `${r}.diff`), n.with({
    scheme: t.scheme ?? "git",
    path: r,
    query: JSON.stringify(i)
  });
}
function gn(n) {
  return {
    base: Z(n, ":1"),
    ours: Z(n, ":2"),
    theirs: Z(n, ":3")
  };
}
function ii(n, e, t) {
  switch (n.status) {
    case m.INDEX_ADDED:
      return {
        originalUri: void 0,
        modifiedUri: Z(n.uri, t)
      };
    case m.DELETED:
      return {
        originalUri: Z(n.uri, e),
        modifiedUri: void 0
      };
    case m.INDEX_RENAMED:
      return {
        originalUri: Z(n.originalUri, e),
        modifiedUri: Z(n.uri, t)
      };
    default:
      return {
        originalUri: Z(n.uri, e),
        modifiedUri: Z(n.uri, t)
      };
  }
}
var cl = require("vscode"),
  Lt = class {
    static getAPI() {
      if (!this._gitBaseApi) {
        let e = cl.extensions.getExtension("vscode.git-base").exports,
          t = i => {
            this._gitBaseApi = i ? e.getAPI(1) : void 0;
          };
        if (e.onDidChangeEnablement(t), t(e.enabled), !this._gitBaseApi) throw new Error("vscode.git-base extension is not enabled.");
      }
      return this._gitBaseApi;
    }
  };
var fn = class {
    #e;
    constructor(e) {
      this.#e = e;
    }
    set value(e) {
      this.#e.value = e;
    }
    get value() {
      return this.#e.value;
    }
  },
  ri = class {
    #e;
    constructor(e) {
      this.#e = e;
    }
    get uri() {
      return this.#e.resourceUri;
    }
    get originalUri() {
      return this.#e.original;
    }
    get renameUri() {
      return this.#e.renameResourceUri;
    }
    get status() {
      return this.#e.type;
    }
  },
  yn = class {
    #e;
    constructor(e) {
      this.#e = e, this.onDidChange = this.#e.onDidRunGitStatus;
    }
    get HEAD() {
      return this.#e.HEAD;
    }
    get refs() {
      return console.warn("Deprecated. Use ApiRepository.getRefs() instead."), [];
    }
    get remotes() {
      return [...this.#e.remotes];
    }
    get submodules() {
      return [...this.#e.submodules];
    }
    get rebaseCommit() {
      return this.#e.rebaseCommit;
    }
    get mergeChanges() {
      return this.#e.mergeGroup.resourceStates.map(e => new ri(e));
    }
    get indexChanges() {
      return this.#e.indexGroup.resourceStates.map(e => new ri(e));
    }
    get workingTreeChanges() {
      return this.#e.workingTreeGroup.resourceStates.map(e => new ri(e));
    }
    get untrackedChanges() {
      return this.#e.untrackedGroup.resourceStates.map(e => new ri(e));
    }
  },
  bn = class {
    #e;
    constructor(e) {
      this.#e = e, this.onDidChange = St(this.#e.onDidChangeSelection, () => null);
    }
    get selected() {
      return this.#e.selected;
    }
  },
  Ee = class {
    #e;
    constructor(e) {
      this.#e = e, this.rootUri = Je.Uri.file(this.#e.root), this.inputBox = new fn(this.#e.inputBox), this.state = new yn(this.#e), this.ui = new bn(this.#e.sourceControl), this.onDidCommit = St(V(this.#e.onDidRunOperation, t => t.operation.kind === "Commit"), () => null), this.onDidCheckout = St(V(this.#e.onDidRunOperation, t => t.operation.kind === "Checkout" || t.operation.kind === "CheckoutTracking"), () => null);
    }
    apply(e, t) {
      return this.#e.apply(e, t);
    }
    getConfigs() {
      return this.#e.getConfigs();
    }
    getConfig(e) {
      return this.#e.getConfig(e);
    }
    setConfig(e, t) {
      return this.#e.setConfig(e, t);
    }
    unsetConfig(e) {
      return this.#e.unsetConfig(e);
    }
    getGlobalConfig(e) {
      return this.#e.getGlobalConfig(e);
    }
    getObjectDetails(e, t) {
      return this.#e.getObjectDetails(e, t);
    }
    detectObjectType(e) {
      return this.#e.detectObjectType(e);
    }
    buffer(e, t) {
      return this.#e.buffer(e, t);
    }
    show(e, t) {
      return this.#e.show(e, t);
    }
    getCommit(e) {
      return this.#e.getCommit(e);
    }
    add(e) {
      return this.#e.add(e.map(t => Je.Uri.file(t)));
    }
    revert(e) {
      return this.#e.revert(e.map(t => Je.Uri.file(t)));
    }
    clean(e) {
      return this.#e.clean(e.map(t => Je.Uri.file(t)));
    }
    diff(e) {
      return this.#e.diff(e);
    }
    diffWithHEAD(e) {
      return this.#e.diffWithHEAD(e);
    }
    diffWith(e, t) {
      return this.#e.diffWith(e, t);
    }
    diffIndexWithHEAD(e) {
      return this.#e.diffIndexWithHEAD(e);
    }
    diffIndexWith(e, t) {
      return this.#e.diffIndexWith(e, t);
    }
    diffBlobs(e, t) {
      return this.#e.diffBlobs(e, t);
    }
    diffBetween(e, t, i) {
      return this.#e.diffBetween(e, t, i);
    }
    getCommitFilesStats(e) {
      return this.#e.getCommitFilesStats(e);
    }
    batchIsIgnored(e) {
      return this.#e.batchIsIgnored(e);
    }
    getInitialCommits() {
      return this.#e.getInitialCommits();
    }
    hashObject(e) {
      return this.#e.hashObject(e);
    }
    createBranch(e, t, i) {
      return this.#e.branch(e, t, i);
    }
    deleteBranch(e, t) {
      return this.#e.deleteBranch(e, t);
    }
    getBranch(e) {
      return this.#e.getBranch(e);
    }
    getBranches(e, t) {
      return this.#e.getBranches(e, t);
    }
    getBranchBase(e) {
      return this.#e.getBranchBase(e);
    }
    setBranchUpstream(e, t) {
      return this.#e.setBranchUpstream(e, t);
    }
    getRefs(e, t) {
      return this.#e.getRefs(e, t);
    }
    checkIgnore(e) {
      return this.#e.checkIgnore(e);
    }
    getMergeBase(e, t) {
      return this.#e.getMergeBase(e, t);
    }
    tag(e, t, i) {
      return this.#e.tag({
        name: e,
        message: t,
        ref: i
      });
    }
    deleteTag(e) {
      return this.#e.deleteTag(e);
    }
    status() {
      return this.#e.status();
    }
    checkout(e) {
      return this.#e.checkout(e);
    }
    addRemote(e, t) {
      return this.#e.addRemote(e, t);
    }
    removeRemote(e) {
      return this.#e.removeRemote(e);
    }
    renameRemote(e, t) {
      return this.#e.renameRemote(e, t);
    }
    fetch(e, t, i, r) {
      return e !== void 0 && typeof e != "string" ? this.#e.fetch(e) : this.#e.fetch({
        remote: e,
        ref: t,
        depth: i,
        prune: r
      });
    }
    pull(e) {
      return this.#e.pull(void 0, e);
    }
    push(e, t, i = !1, r) {
      return this.#e.pushTo(e, t, i, r);
    }
    blame(e) {
      return this.#e.blame(e);
    }
    log(e) {
      return this.#e.log(e);
    }
    commit(e, t) {
      return this.#e.commit(e, {
        ...t,
        postCommitCommand: null
      });
    }
    get remotes() {
      return this.#e.remotes;
    }
    getUpdatedRemotes() {
      return this.#e.getRemotes();
    }
    merge(e) {
      return this.#e.merge(e);
    }
    mergeAbort() {
      return this.#e.mergeAbort();
    }
    applyStash(e) {
      return this.#e.applyStash(e);
    }
    popStash(e) {
      return this.#e.popStash(e);
    }
    dropStash(e) {
      return this.#e.dropStash(e);
    }
  },
  Cn = class {
    #e;
    constructor(e) {
      this.#e = e;
    }
    get path() {
      return this.#e.git.path;
    }
    get env() {
      return this._env === void 0 && (this._env = Object.freeze(this.#e.git.env)), this._env;
    }
  },
  wn = class {
    #e;
    constructor(e) {
      this.#e = e;
    }
    exec(e, t, i) {
      return this.#e.exec(e, t, {
        ...i,
        repoConfigExecution: "block"
      });
    }
  },
  Pr = class {
    #e;
    constructor(e) {
      this.#e = e, this.git = new Cn(this.#e), this.rawGit = new wn(this.#e.git);
    }
    get state() {
      return this.#e.state;
    }
    get onDidChangeState() {
      return this.#e.onDidChangeState;
    }
    get onDidPublish() {
      return this.#e.onDidPublish;
    }
    get onDidOpenRepository() {
      return St(this.#e.onDidOpenRepository, e => new Ee(e));
    }
    get onDidCloseRepository() {
      return St(this.#e.onDidCloseRepository, e => new Ee(e));
    }
    get repositories() {
      return this.#e.repositories.map(e => new Ee(e));
    }
    toGitUri(e, t) {
      return Z(e, t);
    }
    getRepository(e) {
      let t = this.#e.getRepository(e);
      return t ? new Ee(t) : null;
    }
    async init(e, t) {
      let i = e.fsPath;
      return await this.#e.git.init(i, t), await this.#e.openRepository(i), this.getRepository(e) || null;
    }
    async openRepository(e) {
      return e.scheme !== "file" ? null : (await this.#e.openRepository(e.fsPath), this.getRepository(e) || null);
    }
    registerRemoteSourceProvider(e) {
      let t = [];
      return e.publishRepository && t.push(this.#e.registerRemoteSourcePublisher(e)), t.push(Lt.getAPI().registerRemoteSourceProvider(e)), _t(t);
    }
    registerRemoteSourcePublisher(e) {
      return this.#e.registerRemoteSourcePublisher(e);
    }
    registerCredentialsProvider(e) {
      return this.#e.registerCredentialsProvider(e);
    }
    registerPostCommitCommandsProvider(e) {
      return this.#e.registerPostCommitCommandsProvider(e);
    }
    registerPushErrorHandler(e) {
      return this.#e.registerPushErrorHandler(e);
    }
    registerSourceControlHistoryItemDetailsProvider(e) {
      return this.#e.registerSourceControlHistoryItemDetailsProvider(e);
    }
    registerBranchProtectionProvider(e, t) {
      return this.#e.registerBranchProtectionProvider(e, t);
    }
  };
function Hd(n) {
  switch (n) {
    case L.Head:
      return "Head";
    case L.RemoteHead:
      return "RemoteHead";
    case L.Tag:
      return "Tag";
  }
  return "unknown";
}
function Nd(n) {
  switch (n) {
    case m.INDEX_MODIFIED:
      return "INDEX_MODIFIED";
    case m.INDEX_ADDED:
      return "INDEX_ADDED";
    case m.INDEX_DELETED:
      return "INDEX_DELETED";
    case m.INDEX_RENAMED:
      return "INDEX_RENAMED";
    case m.INDEX_COPIED:
      return "INDEX_COPIED";
    case m.MODIFIED:
      return "MODIFIED";
    case m.DELETED:
      return "DELETED";
    case m.UNTRACKED:
      return "UNTRACKED";
    case m.IGNORED:
      return "IGNORED";
    case m.INTENT_TO_ADD:
      return "INTENT_TO_ADD";
    case m.INTENT_TO_RENAME:
      return "INTENT_TO_RENAME";
    case m.TYPE_CHANGED:
      return "TYPE_CHANGED";
    case m.ADDED_BY_US:
      return "ADDED_BY_US";
    case m.ADDED_BY_THEM:
      return "ADDED_BY_THEM";
    case m.DELETED_BY_US:
      return "DELETED_BY_US";
    case m.DELETED_BY_THEM:
      return "DELETED_BY_THEM";
    case m.BOTH_ADDED:
      return "BOTH_ADDED";
    case m.BOTH_DELETED:
      return "BOTH_DELETED";
    case m.BOTH_MODIFIED:
      return "BOTH_MODIFIED";
  }
  return "UNKNOWN";
}
function ul(n) {
  let e = [];
  return e.push(Je.commands.registerCommand("git.api.checkIgnore", async (t, i) => {
    let o = n.getAPI(1).getRepository(Je.Uri.parse(t));
    return o ? [...(await o.checkIgnore(i))] : null;
  })), e.push(Je.commands.registerCommand("git.api.getRepositories", () => n.getAPI(1).repositories.map(i => i.rootUri.toString()))), e.push(Je.commands.registerCommand("git.api.getRepositoryState", t => {
    let r = n.getAPI(1).getRepository(Je.Uri.parse(t));
    if (!r) return null;
    let o = r.state,
      s = l => l && {
        ...l,
        type: Hd(l.type)
      },
      a = l => ({
        uri: l.uri.toString(),
        originalUri: l.originalUri.toString(),
        renameUri: l.renameUri?.toString(),
        status: Nd(l.status)
      });
    return {
      HEAD: s(o.HEAD),
      refs: o.refs.map(s),
      remotes: o.remotes,
      submodules: o.submodules,
      rebaseCommit: o.rebaseCommit,
      mergeChanges: o.mergeChanges.map(a),
      indexChanges: o.indexChanges.map(a),
      workingTreeChanges: o.workingTreeChanges.map(a)
    };
  })), e.push(Je.commands.registerCommand("git.api.getRemoteSources", t => Je.commands.executeCommand("git-base.api.getRemoteSources", t))), Je.Disposable.from(...e);
}
var De = require("vscode");
var ki = class n {
  constructor(e, t) {
    this.repository = e;
    this.globalState = t;
    this._onDidChange = new De.EventEmitter();
    this.onDidChange = this._onDidChange.event;
    this._enabled = !1;
    this._fetchAll = !1;
    this.disposables = [];
    De.workspace.onDidChangeConfiguration(this.onConfiguration, this, this.disposables), this.onConfiguration();
    let i = V(e.onDidRunOperation, ({
      operation: o,
      error: s
    }) => !s && o.remote);
    wt(i)(this.onFirstGoodRemoteOperation, this, this.disposables);
  }
  static {
    this.DidInformUser = "autofetch.didInformUser";
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(e) {
    this._enabled = e, this._onDidChange.fire(e);
  }
  async onFirstGoodRemoteOperation() {
    let e = !this.globalState.get(n.DidInformUser);
    if (this.enabled && !e && this.globalState.update(n.DidInformUser, !0), !(!this.enabled && e)) return;
    let i = {
        title: De.l10n.t("Yes")
      },
      r = {
        isCloseAffordance: !0,
        title: De.l10n.t("No")
      },
      o = {
        title: De.l10n.t("Ask Me Later")
      },
      s = await De.window.showInformationMessage(De.l10n.t('Would you like {0} to [periodically run "git fetch"]({1})?', De.env.appName, "https://go.microsoft.com/fwlink/?linkid=865294"), i, r, o);
    s !== o && (s === i && De.workspace.getConfiguration("git", De.Uri.file(this.repository.root)).update("autofetch", !0, De.ConfigurationTarget.Global), this.globalState.update(n.DidInformUser, !0));
  }
  onConfiguration(e) {
    if (e !== void 0 && !e.affectsConfiguration("git.autofetch")) return;
    switch (De.workspace.getConfiguration("git", De.Uri.file(this.repository.root)).get("autofetch")) {
      case !0:
        this._fetchAll = !1, this.enable();
        break;
      case "all":
        this._fetchAll = !0, this.enable();
        break;
      case !1:
      default:
        this._fetchAll = !1, this.disable();
        break;
    }
  }
  enable() {
    this.enabled || (this.enabled = !0, this.run());
  }
  disable() {
    this.enabled = !1;
  }
  async run() {
    for (; this.enabled;) {
      if (await this.repository.whenIdleAndFocused(), !this.enabled) return;
      try {
        this._fetchAll ? await this.repository.fetchAll({
          silent: !0
        }) : await this.repository.fetchDefault({
          silent: !0
        });
      } catch (r) {
        r.gitErrorCode === T.AuthenticationFailed && this.disable();
      }
      if (!this.enabled) return;
      let e = De.workspace.getConfiguration("git", De.Uri.file(this.repository.root)).get("autofetchPeriod", 180) * 1e3,
        t = new Promise(r => setTimeout(r, e)),
        i = qe(V(this.onDidChange, r => !r));
      await Promise.race([t, i]);
    }
  }
  dispose() {
    this.disable(), this.disposables.forEach(e => e.dispose());
  }
};
var Ti = require("vscode");
var Sr = class {
  constructor(e) {
    this.repositoryRoot = e;
    this._onDidChangeBranchProtection = new Ti.EventEmitter();
    this.onDidChangeBranchProtection = this._onDidChangeBranchProtection.event;
    this.disposables = [];
    V(Ti.workspace.onDidChangeConfiguration, i => i.affectsConfiguration("git.branchProtection", e))(this.updateBranchProtection, this, this.disposables), this.updateBranchProtection();
  }
  provideBranchProtection() {
    return [this.branchProtection];
  }
  updateBranchProtection() {
    let t = Ti.workspace.getConfiguration("git", this.repositoryRoot).get("branchProtection") ?? [],
      r = (Array.isArray(t) ? t : [t]).map(o => typeof o == "string" ? o.trim() : "").filter(o => o !== "");
    this.branchProtection = {
      remote: "",
      rules: [{
        include: r
      }]
    }, this._onDidChangeBranchProtection.fire(this.repositoryRoot);
  }
  dispose() {
    this.disposables = j(this.disposables);
  }
};
function kr(n) {
  return (e, t, i) => {
    let r = null,
      o = null;
    if (typeof i.value == "function" ? (r = "value", o = i.value) : typeof i.get == "function" && (r = "get", o = i.get), !o || !r) throw new Error("not supported");
    i[r] = n(o, t);
  };
}