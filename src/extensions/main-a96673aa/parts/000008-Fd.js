function Fd(n, e) {
  let t = `$memoize$${e}`;
  return function (...i) {
    return this.hasOwnProperty(t) || Object.defineProperty(this, t, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: n.apply(this, i)
    }), this[t];
  };
}
var gt = kr(Fd);
function Ud(n, e) {
  let t = `$throttle$current$${e}`,
    i = `$throttle$next$${e}`,
    r = function (...o) {
      if (this[i]) return this[i];
      if (this[t]) return this[i] = Mo(this[t]).then(() => (this[i] = void 0, r.apply(this, o))), this[i];
      this[t] = n.apply(this, o);
      let s = () => this[t] = void 0;
      return Mo(this[t]).then(s, s), this[t];
    };
  return r;
}
var Ne = kr(Ud);
function $d(n, e) {
  let t = `__$sequence$${e}`;
  return function (...i) {
    let r = this[t] || Promise.resolve(null),
      o = async () => await n.apply(this, i);
    return this[t] = r.then(o, o), this[t];
  };
}
var Tr = kr($d);
function ot(n) {
  return kr((e, t) => {
    let i = `$debounce$${t}`;
    return function (...r) {
      clearTimeout(this[i]), this[i] = setTimeout(() => e.apply(this, r), n);
    };
  });
}
var re = require("vscode");
var Ir = require("vscode");
var dl = require("util"),
  Wd = /:([-+_a-z0-9]+):/g,
  Ar,
  vn;
async function oi() {
  Ar === void 0 && (vn === void 0 && (vn = Kd()), await vn);
}
async function Kd() {
  let n = Rn(),
    e = Ir.Uri.joinPath(n.extensionUri, "resources", "emojis.json");
  Ar = JSON.parse(new dl.TextDecoder("utf8").decode(await Ir.workspace.fs.readFile(e)));
}
function Gt(n) {
  return Ar === void 0 ? n : n.replace(Wd, (e, t) => Ar?.[t] || e);
}
async function ni(n, e, t) {
  for (let i of n.getSourceControlHistoryItemDetailsProviders()) {
    let r = await i.provideAvatar(new Ee(e), t);
    if (r) return r;
  }
}
async function Br(n, e) {
  for (let t of n.getSourceControlHistoryItemDetailsProviders()) {
    let i = await t.provideHoverCommands(new Ee(e));
    if (i) return i;
  }
}
async function si(n, e, t) {
  for (let i of n.getSourceControlHistoryItemDetailsProviders()) {
    let r = await i.provideMessageLinks(new Ee(e), t);
    if (r) return r;
  }
}
function jd(n, e) {
  let t = o => o.id.startsWith("refs/heads/") ? 1 : o.id.startsWith("refs/remotes/") ? 2 : o.id.startsWith("refs/tags/") ? 3 : 99,
    i = t(n),
    r = t(e);
  return i !== r ? i - r : n.name.localeCompare(e.name);
}
var Ai = class {
  constructor(e, t, i) {
    this.historyItemDetailProviderRegistry = e;
    this.repository = t;
    this.logger = i;
    this._onDidChangeDecorations = new re.EventEmitter();
    this.onDidChangeFileDecorations = this._onDidChangeDecorations.event;
    this._onDidChangeCurrentHistoryItemRefs = new re.EventEmitter();
    this.onDidChangeCurrentHistoryItemRefs = this._onDidChangeCurrentHistoryItemRefs.event;
    this._onDidChangeHistoryItemRefs = new re.EventEmitter();
    this.onDidChangeHistoryItemRefs = this._onDidChangeHistoryItemRefs.event;
    this._historyItemRefs = [];
    this.commitShortHashLength = 7;
    this.historyItemDecorations = new Map();
    this.disposables = [];
    this.disposables.push(re.workspace.onDidChangeConfiguration(this.onDidChangeConfiguration)), this.onDidChangeConfiguration();
    let r = V(t.onDidRunOperation, o => !o.operation.readOnly);
    this.disposables.push(r(this.onDidRunWriteOperation, this)), this.disposables.push(re.window.registerFileDecorationProvider(this));
  }
  get currentHistoryItemRef() {
    return this._currentHistoryItemRef;
  }
  get currentHistoryItemRemoteRef() {
    return this._currentHistoryItemRemoteRef;
  }
  get currentHistoryItemBaseRef() {
    return this._currentHistoryItemBaseRef;
  }
  onDidChangeConfiguration(e) {
    if (e && !e.affectsConfiguration("git.commitShortHashLength")) return;
    let t = re.workspace.getConfiguration("git", re.Uri.file(this.repository.root));
    this.commitShortHashLength = t.get("commitShortHashLength", 7);
  }
  async onDidRunWriteOperation(e) {
    if (!this.repository.HEAD) {
      this.logger.trace("[GitHistoryProvider][onDidRunWriteOperation] repository.HEAD is undefined"), this._currentHistoryItemRef = this._currentHistoryItemRemoteRef = this._currentHistoryItemBaseRef = void 0, this._onDidChangeCurrentHistoryItemRefs.fire();
      return;
    }
    let t = this.repository.refs.map(l => this.toSourceControlHistoryItemRef(l)).sort((l, u) => l.id.localeCompare(u.id)),
      i = da(this._historyItemRefs, t);
    this._historyItemRefs = t;
    let r = "",
      o = "";
    switch (this.repository.HEAD.type) {
      case L.Head:
        {
          if (this.repository.HEAD.name !== void 0) {
            if (r = `refs/heads/${this.repository.HEAD.name}`, o = this.repository.HEAD.name, this.repository.HEAD.upstream ? this.repository.HEAD.upstream.remote === "." ? this._currentHistoryItemRemoteRef = {
              id: `refs/heads/${this.repository.HEAD.upstream.name}`,
              name: this.repository.HEAD.upstream.name,
              revision: this.repository.HEAD.upstream.commit,
              icon: new re.ThemeIcon("gi-branch")
            } : this._currentHistoryItemRemoteRef = {
              id: `refs/remotes/${this.repository.HEAD.upstream.remote}/${this.repository.HEAD.upstream.name}`,
              name: `${this.repository.HEAD.upstream.remote}/${this.repository.HEAD.upstream.name}`,
              revision: this.repository.HEAD.upstream.commit,
              icon: new re.ThemeIcon("cloud")
            } : this._currentHistoryItemRemoteRef = void 0, this._HEAD?.name !== this.repository.HEAD.name) {
              let l = await this.resolveHEADMergeBase();
              this._currentHistoryItemBaseRef = l && l.name && l.remote && (l.remote !== this.repository.HEAD.upstream?.remote || l.name !== this.repository.HEAD.upstream?.name) ? {
                id: `refs/remotes/${l.remote}/${l.name}`,
                name: `${l.remote}/${l.name}`,
                revision: l.commit,
                icon: new re.ThemeIcon("cloud")
              } : void 0;
            } else {
              let l = i.modified.find(u => u.id === this._currentHistoryItemBaseRef?.id);
              this._currentHistoryItemBaseRef && l && (this._currentHistoryItemBaseRef = {
                ...this._currentHistoryItemBaseRef,
                revision: l.revision
              });
            }
          } else r = this.repository.HEAD.commit ?? "", o = this.repository.HEAD.commit ?? "", this._currentHistoryItemRemoteRef = void 0, this._currentHistoryItemBaseRef = void 0;
          break;
        }
      case L.Tag:
        {
          r = `refs/tags/${this.repository.HEAD.name}`, o = this.repository.HEAD.name ?? this.repository.HEAD.commit ?? "", this._currentHistoryItemRemoteRef = void 0, this._currentHistoryItemBaseRef = void 0;
          break;
        }
    }
    this._HEAD = this.repository.HEAD, this._currentHistoryItemRef = {
      id: r,
      name: o,
      revision: this.repository.HEAD.commit,
      icon: new re.ThemeIcon("target")
    }, this._onDidChangeCurrentHistoryItemRefs.fire(), this.logger.trace(`[GitHistoryProvider][onDidRunWriteOperation] currentHistoryItemRef: ${JSON.stringify(this._currentHistoryItemRef)}`), this.logger.trace(`[GitHistoryProvider][onDidRunWriteOperation] currentHistoryItemRemoteRef: ${JSON.stringify(this._currentHistoryItemRemoteRef)}`), this.logger.trace(`[GitHistoryProvider][onDidRunWriteOperation] currentHistoryItemBaseRef: ${JSON.stringify(this._currentHistoryItemBaseRef)}`);
    let s = e.operation.kind === "Fetch" && e.operation.showProgress === !1;
    this._onDidChangeHistoryItemRefs.fire({
      ...i,
      silent: s
    });
    let a = {
      added: i.added.map(l => l.id),
      modified: i.modified.map(l => l.id),
      removed: i.removed.map(l => l.id),
      silent: s
    };
    this.logger.trace(`[GitHistoryProvider][onDidRunWriteOperation] historyItemRefs: ${JSON.stringify(a)}`);
  }
  async provideHistoryItemRefs(e) {
    let t = await this.repository.getRefs({
        pattern: e
      }),
      i = [],
      r = [],
      o = [];
    for (let s of t) switch (s.type) {
      case L.RemoteHead:
        r.push(this.toSourceControlHistoryItemRef(s));
        break;
      case L.Tag:
        o.push(this.toSourceControlHistoryItemRef(s));
        break;
      default:
        i.push(this.toSourceControlHistoryItemRef(s));
        break;
    }
    return [...i, ...r, ...o];
  }
  async provideHistoryItems(e) {
    if (!this.currentHistoryItemRef || !e.historyItemRefs) return [];
    let i = {
      refNames: Array.from(new Set(e.historyItemRefs)),
      shortStats: !0
    };
    try {
      if (e.limit === void 0 || typeof e.limit == "number") i = {
        ...i,
        maxEntries: e.limit ?? 50
      };else if (typeof e.limit.id == "string") {
        let l = await this.repository.getCommit(e.limit.id),
          u = l.parents.length > 0 ? l.parents[0] : await this.repository.getEmptyTree();
        i = {
          ...i,
          range: `${u}..`
        };
      }
      typeof e.skip == "number" && (i = {
        ...i,
        skip: e.skip
      });
      let r = await this.repository.log({
          ...i,
          silent: !0
        }),
        o = {
          commits: r.map(l => ({
            hash: l.hash,
            authorName: l.authorName,
            authorEmail: l.authorEmail
          })),
          size: 20
        },
        s = await ni(this.historyItemDetailProviderRegistry, this.repository, o);
      await oi();
      let a = [];
      for (let l of r) {
        let u = Gt(l.message),
          d = (await si(this.historyItemDetailProviderRegistry, this.repository, u)) ?? u,
          h = u.indexOf(`
`),
          p = h !== -1 ? `${u.substring(0, h)}\u2026` : u,
          f = s?.get(l.hash),
          y = this._resolveHistoryItemRefs(l);
        a.push({
          id: l.hash,
          parentIds: l.parents,
          subject: p,
          message: d,
          author: l.authorName,
          authorEmail: l.authorEmail,
          authorIcon: f ? re.Uri.parse(f) : new re.ThemeIcon("account"),
          displayId: ht(l.hash, this.commitShortHashLength, !1),
          timestamp: l.authorDate?.getTime(),
          statistics: l.shortStat ?? {
            files: 0,
            insertions: 0,
            deletions: 0
          },
          references: y.length !== 0 ? y : void 0
        });
      }
      return a;
    } catch (r) {
      return this.logger.error(`[GitHistoryProvider][provideHistoryItems] Failed to get history items with options '${JSON.stringify(e)}': ${r}`), [];
    }
  }
  async provideHistoryItemChanges(e, t) {
    t = t ?? (await this.repository.getEmptyTree());
    let i = [],
      r = [],
      o = await this.repository.diffTrees(t, e);
    for (let s of o) {
      let a = s.uri.with({
        query: `ref=${e}`
      });
      r.push({
        uri: a,
        ...ii(s, t, e)
      });
      let l = Q.getStatusLetter(s.status),
        u = Q.getStatusText(s.status),
        d = Q.getStatusColor(s.status),
        h = new re.FileDecoration(l, u, d);
      this.historyItemDecorations.set(a.toString(), h), i.push(a);
    }
    return this._onDidChangeDecorations.fire(i), r;
  }
  async resolveHistoryItemRefsCommonAncestor(e) {
    try {
      if (e.length === 0) return;
      if (e.length === 1 && e[0] === this.currentHistoryItemRef?.id) {
        if (this.currentHistoryItemRemoteRef) return await this.repository.getMergeBase(e[0], this.currentHistoryItemRemoteRef.id);
        if (this.currentHistoryItemBaseRef) return await this.repository.getMergeBase(e[0], this.currentHistoryItemBaseRef.id);
        let t = await this.repository.log({
          maxParents: 0,
          refNames: ["HEAD"]
        });
        if (t.length > 0) return t[0].hash;
      } else if (e.length > 1) return await this.repository.getMergeBase(e[0], e[1], ...e.slice(2));
    } catch (t) {
      this.logger.error(`[GitHistoryProvider][resolveHistoryItemRefsCommonAncestor] Failed to resolve common ancestor for ${e.join(",")}: ${t}`);
    }
  }
  provideFileDecoration(e) {
    return this.historyItemDecorations.get(e.toString());
  }
  _resolveHistoryItemRefs(e) {
    let t = [];
    for (let i of e.refNames) if (i !== "refs/remotes/origin/HEAD") switch (!0) {
      case i.startsWith("HEAD -> refs/heads/"):
        t.push({
          id: i.substring(8),
          name: i.substring(19),
          revision: e.hash,
          category: re.l10n.t("branches"),
          icon: new re.ThemeIcon("target")
        });
        break;
      case i.startsWith("refs/heads/"):
        t.push({
          id: i,
          name: i.substring(11),
          revision: e.hash,
          category: re.l10n.t("branches"),
          icon: new re.ThemeIcon("git-branch")
        });
        break;
      case i.startsWith("refs/remotes/"):
        t.push({
          id: i,
          name: i.substring(13),
          revision: e.hash,
          category: re.l10n.t("remote branches"),
          icon: new re.ThemeIcon("cloud")
        });
        break;
      case i.startsWith("tag: refs/tags/"):
        t.push({
          id: i.substring(5),
          name: i.substring(15),
          revision: e.hash,
          category: re.l10n.t("tags"),
          icon: new re.ThemeIcon("tag")
        });
        break;
    }
    return t.sort(jd);
  }
  async resolveHEADMergeBase() {
    try {
      return this.repository.HEAD?.type !== L.Head || !this.repository.HEAD?.name ? void 0 : await this.repository.getBranchBase(this.repository.HEAD.name);
    } catch (e) {
      this.logger.error(`[GitHistoryProvider][resolveHEADMergeBase] Failed to resolve merge base for ${this.repository.HEAD?.name}: ${e}`);
      return;
    }
  }
  toSourceControlHistoryItemRef(e) {
    switch (e.type) {
      case L.RemoteHead:
        return {
          id: `refs/remotes/${e.name}`,
          name: e.name ?? "",
          description: e.commit ? re.l10n.t("Remote branch at {0}", ht(e.commit, this.commitShortHashLength, !1)) : void 0,
          revision: e.commit,
          icon: new re.ThemeIcon("cloud"),
          category: re.l10n.t("remote branches")
        };
      case L.Tag:
        return {
          id: `refs/tags/${e.name}`,
          name: e.name ?? "",
          description: e.commit ? re.l10n.t("Tag at {0}", ht(e.commit, this.commitShortHashLength, !1)) : void 0,
          revision: e.commit,
          icon: new re.ThemeIcon("tag"),
          category: re.l10n.t("tags")
        };
      default:
        return {
          id: `refs/heads/${e.name}`,
          name: e.name ?? "",
          description: e.commit ? ht(e.commit, this.commitShortHashLength, !1) : void 0,
          revision: e.commit,
          icon: new re.ThemeIcon("git-branch"),
          category: re.l10n.t("branches")
        };
    }
  }
  dispose() {
    j(this.disposables);
  }
};
b([Ne], Ai.prototype, "onDidRunWriteOperation", 1);
var ae = require("vscode");
var _r = class {
    constructor(e) {
      this._repositoryResolver = e;
    }
    getCommands(e) {
      let t = this._repositoryResolver.getRepository(e.rootUri);
      if (!t) return [];
      let i = ae.workspace.getConfiguration("git", ae.Uri.file(t.root)),
        r = t.isBranchProtected(),
        o = i.get("branchProtectionPrompt"),
        s = r && o === "alwaysPrompt",
        a = r && o === "alwaysCommitToNewBranch",
        l = t.operations.isRunning("Commit") || t.operations.isRunning("PostCommitCommand"),
        u = l ? "$(sync~spin)" : s ? "$(lock)" : a ? "$(git-branch)" : void 0,
        d = a ? ae.l10n.t("Commit to New Branch & Push Changes") : ae.l10n.t("Commit & Push Changes"),
        h = a ? ae.l10n.t("Commit to New Branch & Synchronize Changes") : ae.l10n.t("Commit & Sync Changes");
      return l && (d = a ? ae.l10n.t("Committing to New Branch & Pushing Changes...") : ae.l10n.t("Committing & Pushing Changes..."), h = a ? ae.l10n.t("Committing to New Branch & Synchronizing Changes...") : ae.l10n.t("Committing & Synchronizing Changes...")), [{
        command: "git.push",
        title: ae.l10n.t("{0} Commit & Push", u ?? "$(arrow-up)"),
        tooltip: d
      }, {
        command: "git.sync",
        title: ae.l10n.t("{0} Commit & Sync", u ?? "$(sync)"),
        tooltip: h
      }];
    }
  },
  Or = class {
    constructor(e, t, i) {
      this.globalState = e;
      this.repository = t;
      this.postCommitCommandsProviderRegistry = i;
      this._onDidChange = new ae.EventEmitter();
      this.disposables = [];
      let r = ae.Uri.file(t.root);
      this.migratePostCommitCommandStorage().then(() => {
        let o = async () => {
          ae.workspace.getConfiguration("git", r).get("rememberPostCommitCommand") || (await this.globalState.update(this.getGlobalStateKey(), void 0));
        };
        this.disposables.push(ae.workspace.onDidChangeConfiguration(s => {
          s.affectsConfiguration("git.rememberPostCommitCommand", r) && o();
        })), o(), this.disposables.push(i.onDidChangePostCommitCommandsProviders(() => this._onDidChange.fire()));
      });
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    set postCommitCommand(e) {
      e !== void 0 && this.globalState.update(this.getGlobalStateKey(), e).then(() => this._onDidChange.fire());
    }
    getPrimaryCommand() {
      let e = this.getSecondaryCommands().map(r => r).flat(),
        t = e.find(r => r.arguments?.length === 2 && r.arguments[1] === this.getPostCommitCommandStringFromStorage()),
        i = e.find(r => r.arguments?.length === 2 && r.arguments[1] === this.getPostCommitCommandStringFromSetting());
      return t ?? i ?? this.getCommitCommands()[0];
    }
    getSecondaryCommands() {
      let e = [];
      for (let t of this.postCommitCommandsProviderRegistry.getPostCommitCommandsProviders()) {
        let i = t.getCommands(new Ee(this.repository));
        e.push((i ?? []).map(r => ({
          command: "git.commit",
          title: r.title,
          tooltip: r.tooltip,
          arguments: [this.repository.sourceControl, r.command]
        })));
      }
      return e.length > 0 && e.splice(0, 0, this.getCommitCommands()), e;
    }
    async executePostCommitCommand(e) {
      try {
        if (e === null) return;
        if (e === void 0) {
          let t = this.getPrimaryCommand();
          e = t.arguments?.length === 2 ? t.arguments[1] : null;
        }
        e !== null && (await ae.commands.executeCommand(e.toString(), new Ee(this.repository)));
      } catch (t) {
        throw t;
      } finally {
        this.isRememberPostCommitCommandEnabled() || (await this.globalState.update(this.getGlobalStateKey(), void 0), this._onDidChange.fire());
      }
    }
    getGlobalStateKey() {
      return `postCommitCommand:${this.repository.root}`;
    }
    getCommitCommands() {
      let e = ae.workspace.getConfiguration("git", ae.Uri.file(this.repository.root)),
        t = this.repository.isBranchProtected(),
        i = e.get("branchProtectionPrompt"),
        r = t && i === "alwaysPrompt",
        o = t && i === "alwaysCommitToNewBranch",
        s = r ? "$(lock)" : o ? "$(git-branch)" : void 0,
        a = this.repository.HEAD?.name,
        l = o ? ae.l10n.t("Commit Changes to New Branch") : a ? ae.l10n.t('Commit Changes on "{0}"', a) : ae.l10n.t("Commit Changes");
      return this.repository.operations.isRunning("Commit") && (l = o ? ae.l10n.t("Committing Changes to New Branch...") : ae.l10n.t("Committing Changes...")), [{
        command: "git.commit",
        title: ae.l10n.t("{0} Commit", s ?? "$(check)"),
        tooltip: l,
        arguments: [this.repository.sourceControl, null]
      }, {
        command: "git.commitAmend",
        title: ae.l10n.t("{0} Commit (Amend)", s ?? "$(check)"),
        tooltip: l,
        arguments: [this.repository.sourceControl, null]
      }];
    }
    getPostCommitCommandStringFromSetting() {
      let t = ae.workspace.getConfiguration("git", ae.Uri.file(this.repository.root)).get("postCommitCommand");
      return t === "push" || t === "sync" ? `git.${t}` : void 0;
    }
    getPostCommitCommandStringFromStorage() {
      return this.globalState.get(this.getGlobalStateKey());
    }
    async migratePostCommitCommandStorage() {
      let e = this.globalState.get(this.repository.root);
      e !== void 0 && (await this.globalState.update(this.getGlobalStateKey(), e), await this.globalState.update(this.repository.root, void 0));
    }
    isRememberPostCommitCommandEnabled() {
      return ae.workspace.getConfiguration("git", ae.Uri.file(this.repository.root)).get("rememberPostCommitCommand") === !0;
    }
    dispose() {
      this.disposables = j(this.disposables);
    }
  };
var xe = require("vscode");
var En = class {
    constructor(e) {
      this.repository = e;
      this._onDidChange = new xe.EventEmitter();
      this.disposables = [];
      this._state = {
        isCheckoutRunning: !1,
        isCommitRunning: !1,
        isSyncRunning: !1
      }, e.onDidChangeOperations(this.onDidChangeOperations, this, this.disposables), e.onDidRunGitStatus(this._onDidChange.fire, this._onDidChange, this.disposables), e.onDidChangeBranchProtection(this._onDidChange.fire, this._onDidChange, this.disposables);
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    get state() {
      return this._state;
    }
    set state(e) {
      this._state = e, this._onDidChange.fire();
    }
    get command() {
      let e = [...this.repository.operations.getOperations("Checkout"), ...this.repository.operations.getOperations("CheckoutTracking")],
        t = !!this.repository.rebaseCommit,
        i = e[0]?.refLabel ?? `${this.repository.headLabel}${t ? ` (${xe.l10n.t("Rebasing")})` : ""}`;
      return {
        command: this.state.isCheckoutRunning || this.state.isCommitRunning || this.state.isSyncRunning ? "" : "git.checkout",
        tooltip: `${i}, ${this.getTooltip()}`,
        title: `${this.getIcon()} ${i}`,
        arguments: [this.repository.sourceControl]
      };
    }
    getIcon() {
      let e = this.repository.HEAD;
      return e ? this.state.isCheckoutRunning ? "$(loading~spin)" : e.type === L.Head && e.name ? this.repository.isBranchProtected() ? "$(lock)" : "$(git-branch)" : e.type === L.Tag ? "$(tag)" : "$(git-commit)" : "";
    }
    getTooltip() {
      return this.state.isCheckoutRunning ? xe.l10n.t("Checking Out Branch/Tag...") : this.state.isCommitRunning ? xe.l10n.t("Committing Changes...") : this.state.isSyncRunning ? xe.l10n.t("Synchronizing Changes...") : xe.l10n.t("Checkout Branch/Tag...");
    }
    onDidChangeOperations() {
      let e = this.repository.operations.isRunning("Commit"),
        t = this.repository.operations.isRunning("Checkout") || this.repository.operations.isRunning("CheckoutTracking"),
        i = this.repository.operations.isRunning("Sync") || this.repository.operations.isRunning("Push") || this.repository.operations.isRunning("Pull");
      this.state.isCheckoutRunning === t && this.state.isCommitRunning === e && this.state.isSyncRunning === i || (this.state = {
        ...this.state,
        isCheckoutRunning: t,
        isCommitRunning: e,
        isSyncRunning: i
      });
    }
    dispose() {
      this.disposables.forEach(e => e.dispose());
    }
  },
  Dn = class {
    constructor(e, t) {
      this.repository = e;
      this.remoteSourcePublisherRegistry = t;
      this._onDidChange = new xe.EventEmitter();
      this.disposables = [];
      this._state = {
        enabled: !0,
        isCheckoutRunning: !1,
        isCommitRunning: !1,
        isSyncRunning: !1,
        hasRemotes: !1,
        HEAD: void 0,
        remoteSourcePublishers: t.getRemoteSourcePublishers()
      }, e.onDidRunGitStatus(this.onDidRunGitStatus, this, this.disposables), e.onDidChangeOperations(this.onDidChangeOperations, this, this.disposables), je(t.onDidAddRemoteSourcePublisher, t.onDidRemoveRemoteSourcePublisher)(this.onDidChangeRemoteSourcePublishers, this, this.disposables), V(xe.workspace.onDidChangeConfiguration, r => r.affectsConfiguration("git.enableStatusBarSync"))(this.updateEnablement, this, this.disposables), this.updateEnablement();
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    get state() {
      return this._state;
    }
    set state(e) {
      this._state = e, this._onDidChange.fire();
    }
    updateEnablement() {
      let t = xe.workspace.getConfiguration("git", xe.Uri.file(this.repository.root)).get("enableStatusBarSync", !0);
      this.state = {
        ...this.state,
        enabled: t
      };
    }
    onDidChangeOperations() {
      let e = this.repository.operations.isRunning("Commit"),
        t = this.repository.operations.isRunning("Checkout") || this.repository.operations.isRunning("CheckoutTracking"),
        i = this.repository.operations.isRunning("Sync") || this.repository.operations.isRunning("Push") || this.repository.operations.isRunning("Pull");
      this.state.isCheckoutRunning === t && this.state.isCommitRunning === e && this.state.isSyncRunning === i || (this.state = {
        ...this.state,
        isCheckoutRunning: t,
        isCommitRunning: e,
        isSyncRunning: i
      });
    }
    onDidRunGitStatus() {
      this.state = {
        ...this.state,
        hasRemotes: this.repository.remotes.length > 0,
        HEAD: this.repository.HEAD
      };
    }
    onDidChangeRemoteSourcePublishers() {
      this.state = {
        ...this.state,
        remoteSourcePublishers: this.remoteSourcePublisherRegistry.getRemoteSourcePublishers()
      };
    }
    get command() {
      if (!this.state.enabled) return;
      if (!this.state.hasRemotes) {
        if (this.state.remoteSourcePublishers.length === 0) return;
        let s = this.state.isCheckoutRunning || this.state.isCommitRunning ? "" : "git.publish",
          a = this.state.isCheckoutRunning ? xe.l10n.t("Checking Out Changes...") : this.state.isCommitRunning ? xe.l10n.t("Committing Changes...") : this.state.remoteSourcePublishers.length === 1 ? xe.l10n.t("Publish to {0}", this.state.remoteSourcePublishers[0].name) : xe.l10n.t("Publish to...");
        return {
          command: s,
          title: "$(cloud-upload)",
          tooltip: a,
          arguments: [this.repository.sourceControl]
        };
      }
      let e = this.state.HEAD,
        t = "$(sync)",
        i = "",
        r = "",
        o = "";
      return e && e.name && e.commit ? e.upstream ? ((e.ahead || e.behind) && (i += this.repository.syncLabel), r = "git.sync", o = this.repository.syncTooltip) : (t = "$(cloud-upload)", r = "git.publish", o = xe.l10n.t("Publish Branch")) : (r = "", o = ""), this.state.isCheckoutRunning && (r = "", o = xe.l10n.t("Checking Out Changes...")), this.state.isCommitRunning && (r = "", o = xe.l10n.t("Committing Changes...")), this.state.isSyncRunning && (t = "$(sync~spin)", r = "", o = xe.l10n.t("Synchronizing Changes...")), {
        command: r,
        title: [t, i].join(" ").trim(),
        tooltip: o,
        arguments: [this.repository.sourceControl]
      };
    }
    dispose() {
      this.disposables.forEach(e => e.dispose());
    }
  },
  Mr = class {
    constructor(e, t) {
      this.disposables = [];
      this.syncStatusBar = new Dn(e, t), this.checkoutStatusBar = new En(e), this.onDidChange = je(this.syncStatusBar.onDidChange, this.checkoutStatusBar.onDidChange);
    }
    get commands() {
      return [this.checkoutStatusBar.command, this.syncStatusBar.command].filter(e => !!e);
    }
    dispose() {
      this.syncStatusBar.dispose(), this.checkoutStatusBar.dispose(), this.disposables = j(this.disposables);
    }
  };
var Lr = require("vscode");
function xn(n) {
  let e = Lr.workspace.createFileSystemWatcher(new Lr.RelativePattern(n, "*"));
  return new class {
    constructor() {
      this.event = je(e.onDidCreate, e.onDidChange, e.onDidDelete);
    }
    dispose() {
      e.dispose();
    }
  }();
}
var hl = n => new Promise(e => setTimeout(e, n)),
  Jd = se.join(se.dirname(__dirname), "resources", "icons");
function Fe(n, e) {
  return g.Uri.file(se.join(Jd, e, `${n}.svg`));
}