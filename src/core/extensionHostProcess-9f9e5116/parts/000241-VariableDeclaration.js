var kmt = class {
    constructor(e, n, a, r, s) {
      this._extension = e, this._sourceControlHandle = r, this._documentUri = s, this._value = "", this._onDidChange = new w(), this._placeholder = "", this._enabled = !0, this._visible = !0, this.#a = n, this.#e = a;
    }
    #e;
    #a;
    get value() {
      return this._value;
    }
    set value(e) {
      e = e ?? "", this.#e.$setInputBoxValue(this._sourceControlHandle, e), this.updateValue(e);
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(e) {
      this.#e.$setInputBoxPlaceholder(this._sourceControlHandle, e), this._placeholder = e;
    }
    get validateInput() {
      return Q(this._extension, "scmValidation"), this._validateInput;
    }
    set validateInput(e) {
      if (Q(this._extension, "scmValidation"), e && typeof e != "function") throw new Error(`[${this._extension.identifier.value}]: Invalid SCM input box validation function`);
      this._validateInput = e, this.#e.$setValidationProviderIsEnabled(this._sourceControlHandle, !!e);
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(e) {
      e = !!e, this._enabled !== e && (this._enabled = e, this.#e.$setInputBoxEnablement(this._sourceControlHandle, e));
    }
    get visible() {
      return this._visible;
    }
    set visible(e) {
      e = !!e, this._visible !== e && (this._visible = e, this.#e.$setInputBoxVisibility(this._sourceControlHandle, e));
    }
    get document() {
      return Q(this._extension, "scmTextDocument"), this.#a.getDocument(this._documentUri);
    }
    showValidationMessage(e, n) {
      Q(this._extension, "scmValidation"), this.#e.$showValidationMessage(this._sourceControlHandle, e, n);
    }
    $onInputBoxValueChange(e) {
      this.updateValue(e);
    }
    updateValue(e) {
      this._value = e, this._onDidChange.fire(e);
    }
  },
  Bde = class lTe {
    constructor(n, a, r, s, o, i, l) {
      this._proxy = n, this._commands = a, this._sourceControlHandle = r, this._id = s, this._label = o, this.multiDiffEditorEnableViewChanges = i, this._extension = l, this._resourceHandlePool = 0, this._resourceStates = [], this._resourceStatesMap = new Map(), this._resourceStatesCommandsMap = new Map(), this._resourceStatesDisposablesMap = new Er(), this._onDidUpdateResourceStates = new w(), this.onDidUpdateResourceStates = this._onDidUpdateResourceStates.event, this._disposed = !1, this._onDidDispose = new w(), this.onDidDispose = this._onDidDispose.event, this._handlesSnapshot = [], this._resourceSnapshot = [], this._contextValue = void 0, this._hideWhenEmpty = void 0, this.handle = lTe._handlePool++;
    }
    get disposed() {
      return this._disposed;
    }
    get id() {
      return this._id;
    }
    get label() {
      return this._label;
    }
    set label(n) {
      this._label = n, this._proxy.$updateGroupLabel(this._sourceControlHandle, this.handle, n);
    }
    get contextValue() {
      return this._contextValue;
    }
    set contextValue(n) {
      this._contextValue = n, this._proxy.$updateGroup(this._sourceControlHandle, this.handle, this.features);
    }
    get hideWhenEmpty() {
      return this._hideWhenEmpty;
    }
    set hideWhenEmpty(n) {
      this._hideWhenEmpty = n, this._proxy.$updateGroup(this._sourceControlHandle, this.handle, this.features);
    }
    get features() {
      return {
        contextValue: this.contextValue,
        hideWhenEmpty: this.hideWhenEmpty
      };
    }
    get resourceStates() {
      return [...this._resourceStates];
    }
    set resourceStates(n) {
      this._resourceStates = [...n], this._onDidUpdateResourceStates.fire();
    }
    getResourceState(n) {
      return this._resourceStatesMap.get(n);
    }
    $executeResourceCommand(n, a) {
      const r = this._resourceStatesCommandsMap.get(n);
      return r ? at(() => this._commands.executeCommand(r.command, ...(r.arguments || []), a)) : Promise.resolve(void 0);
    }
    _takeResourceStateSnapshot() {
      const n = [...this._resourceStates].sort(xde),
        r = cB(this._resourceSnapshot, n, xde).map(i => {
          const l = i.toInsert.map(m => {
            const d = this._resourceHandlePool++;
            this._resourceStatesMap.set(d, m);
            const u = cmt(m.resourceUri);
            let p;
            if (m.command) if (m.command.command === "vscode.open" || m.command.command === "vscode.diff" || m.command.command === "vscode.changes") {
              const q = new ke();
              p = this._commands.converter.toInternal(m.command, q), this._resourceStatesDisposablesMap.set(d, q);
            } else this._resourceStatesCommandsMap.set(d, m.command);
            const _ = rt(this._extension, "scmMultiDiffEditor"),
              g = _ ? m.multiDiffEditorOriginalUri : void 0,
              v = _ ? m.multiFileDiffEditorModifiedUri : void 0,
              R = JG(m.decorations),
              E = m.decorations && JG(m.decorations.light) || R,
              S = m.decorations && JG(m.decorations.dark) || R,
              C = [E, S],
              I = m.decorations && m.decorations.tooltip || "",
              M = m.decorations && !!m.decorations.strikeThrough,
              N = m.decorations && !!m.decorations.faded,
              U = m.contextValue || "";
            return {
              rawResource: [d, u, C, I, M, N, U, p, g, v],
              handle: d
            };
          });
          return {
            start: i.start,
            deleteCount: i.deleteCount,
            toInsert: l
          };
        }),
        s = r.map(({
          start: i,
          deleteCount: l,
          toInsert: m
        }) => [i, l, m.map(d => d.rawResource)]),
        o = r.reverse();
      for (const {
        start: i,
        deleteCount: l,
        toInsert: m
      } of o) {
        const d = m.map(p => p.handle),
          u = this._handlesSnapshot.splice(i, l, ...d);
        for (const p of u) this._resourceStatesMap.delete(p), this._resourceStatesCommandsMap.delete(p), this._resourceStatesDisposablesMap.deleteAndDispose(p);
      }
      return this._resourceSnapshot = n, s;
    }
    dispose() {
      this._disposed = !0, this._resourceStatesDisposablesMap.dispose(), this._onDidDispose.fire();
    }
  };
Bde._handlePool = 0;
var vmt = Bde,
  ex = 500;
function Fde(e, n = ex) {
  if (e.length === 0) return [];
  const a = Math.max(1, n);
  let r = 0;
  for (const [, p] of e) for (const [,, _] of p) r += _.length;
  if (r <= a) return [e];
  const s = [];
  let o = [],
    i = 0;
  const l = new Map(),
    m = new Map(),
    d = () => {
      if (o.length !== 0) {
        for (const [p, _] of m) l.set(p, (l.get(p) ?? 0) + _);
        m.clear(), s.push(o), o = [], i = 0;
      }
    },
    u = (p, _) => {
      const g = o.length > 0 ? o[o.length - 1] : void 0;
      g && g[0] === p ? g[1].push(_) : o.push([p, [_]]);
    };
  for (const [p, _] of e) for (const [g, v, R] of _) {
    let E = 0,
      S = v,
      C = !0;
    for (;;) {
      i >= a && d();
      const I = l.get(p) ?? 0,
        M = a - i,
        N = Math.min(M, R.length - E),
        U = N > 0 ? R.slice(E, E + N) : [],
        B = C ? g : g + v,
        q = S;
      if (u(p, [B + I, q, U]), m.set(p, (m.get(p) ?? 0) + (U.length - q)), i += U.length, E += N, S = 0, C = !1, E >= R.length) break;
    }
  }
  return d(), s;
}
var RI = class mTe {
  constructor(n, a, r, s, o, i, l) {
    this._extension = n, this._commands = s, this._id = o, this._label = i, this._rootUri = l, imt(this, ba), this._groups = new Map(), this._splicesSequencer = new EF(), this._count = void 0, this._remotes = void 0, this._quickDiffProvider = void 0, this._historyProviderDisposable = new va(), this._commitTemplate = void 0, this._acceptInputDisposables = new va(), this._acceptInputCommand = void 0, this._actionButtonDisposables = new va(), this._statusBarDisposables = new va(), this._statusBarCommands = void 0, this._selected = !1, this._onDidChangeSelection = new w(), this.onDidChangeSelection = this._onDidChangeSelection.event, this.handle = mTe._handlePool++, this.createdResourceGroups = new Map(), this.updatedResourceGroups = new Set(), lmt(this, ba, r);
    const m = A.from({
      scheme: ue.vscodeSourceControl,
      path: `${o}/scm${this.handle}/input`,
      query: l ? `rootUri=${encodeURIComponent(l.toString())}` : void 0
    });
    this._inputBox = new kmt(n, a, Qa(this, ba), this.handle, m), Qa(this, ba).$registerSourceControl(this.handle, o, i, l, m);
  }
  get id() {
    return this._id;
  }
  get label() {
    return this._label;
  }
  get rootUri() {
    return this._rootUri;
  }
  get inputBox() {
    return this._inputBox;
  }
  get count() {
    return this._count;
  }
  set count(n) {
    this._count !== n && (this._count = n, Qa(this, ba).$updateSourceControl(this.handle, {
      count: n
    }));
  }
  get remotes() {
    return this._remotes;
  }
  set remotes(n) {
    this._remotes = n, Qa(this, ba).$updateSourceControl(this.handle, {
      remotes: n
    });
  }
  get quickDiffProvider() {
    return this._quickDiffProvider;
  }
  set quickDiffProvider(n) {
    this._quickDiffProvider = n;
    let a;
    rt(this._extension, "quickDiffProvider") && (a = n?.label), Qa(this, ba).$updateSourceControl(this.handle, {
      hasQuickDiffProvider: !!n,
      quickDiffLabel: a
    });
  }
  get historyProvider() {
    return Q(this._extension, "scmHistoryProvider"), this._historyProvider;
  }
  set historyProvider(n) {
    Q(this._extension, "scmHistoryProvider"), this._historyProvider = n, this._historyProviderDisposable.value = new ke(), Qa(this, ba).$updateSourceControl(this.handle, {
      hasHistoryProvider: !!n
    }), n && (this._historyProviderDisposable.value.add(n.onDidChangeCurrentHistoryItemRefs(() => {
      const a = QG(n?.currentHistoryItemRef),
        r = QG(n?.currentHistoryItemRemoteRef),
        s = QG(n?.currentHistoryItemBaseRef);
      Qa(this, ba).$onDidChangeHistoryProviderCurrentHistoryItemRefs(this.handle, a, r, s);
    })), this._historyProviderDisposable.value.add(n.onDidChangeHistoryItemRefs(a => {
      a.added.length === 0 && a.modified.length === 0 && a.removed.length === 0 || Qa(this, ba).$onDidChangeHistoryProviderHistoryItemRefs(this.handle, {
        silent: a.silent
      });
    })));
  }
  get commitTemplate() {
    return this._commitTemplate;
  }
  set commitTemplate(n) {
    n !== this._commitTemplate && (this._commitTemplate = n, Qa(this, ba).$updateSourceControl(this.handle, {
      commitTemplate: n
    }));
  }
  get acceptInputCommand() {
    return this._acceptInputCommand;
  }
  set acceptInputCommand(n) {
    this._acceptInputDisposables.value = new ke(), this._acceptInputCommand = n;
    const a = this._commands.converter.toInternal(n, this._acceptInputDisposables.value);
    Qa(this, ba).$updateSourceControl(this.handle, {
      acceptInputCommand: a
    });
  }
  get actionButton() {
    return Q(this._extension, "scmActionButton"), this._actionButton;
  }
  set actionButton(n) {
    if (Q(this._extension, "scmActionButton"), XG(this._actionButton, n)) return;
    this._actionButton = n, this._actionButtonDisposables.value = new ke();
    const a = n !== void 0 ? {
      command: {
        ...this._commands.converter.toInternal(n.command, this._actionButtonDisposables.value),
        shortTitle: n.command.shortTitle
      },
      secondaryCommands: n.secondaryCommands?.map(r => r.map(s => this._commands.converter.toInternal(s, this._actionButtonDisposables.value))),
      enabled: n.enabled
    } : void 0;
    Qa(this, ba).$updateSourceControl(this.handle, {
      actionButton: a ?? null
    });
  }
  get statusBarCommands() {
    return this._statusBarCommands;
  }
  set statusBarCommands(n) {
    if (this._statusBarCommands && n && gmt(this._statusBarCommands, n)) return;
    this._statusBarDisposables.value = new ke(), this._statusBarCommands = n;
    const a = (n || []).map(r => this._commands.converter.toInternal(r, this._statusBarDisposables.value));
    Qa(this, ba).$updateSourceControl(this.handle, {
      statusBarCommands: a
    });
  }
  get selected() {
    return this._selected;
  }
  createResourceGroup(n, a, r) {
    const s = rt(this._extension, "scmMultiDiffEditor") && r?.multiDiffEditorEnableViewChanges === !0,
      o = new vmt(Qa(this, ba), this._commands, this.handle, n, a, s, this._extension),
      i = De.once(o.onDidDispose)(() => this.createdResourceGroups.delete(o));
    return this.createdResourceGroups.set(o, i), this.eventuallyAddResourceGroups(), o;
  }
  eventuallyAddResourceGroups() {
    const n = [],
      a = [];
    for (const [r, s] of this.createdResourceGroups) {
      s.dispose();
      const o = r.onDidUpdateResourceStates(() => {
        this.updatedResourceGroups.add(r), this.eventuallyUpdateResourceStates();
      });
      De.once(r.onDidDispose)(() => {
        this.updatedResourceGroups.delete(r), o.dispose(), this._groups.delete(r.handle), Qa(this, ba).$unregisterGroup(this.handle, r.handle);
      }), n.push([r.handle, r.id, r.label, r.features, r.multiDiffEditorEnableViewChanges]);
      const i = r._takeResourceStateSnapshot();
      i.length > 0 && a.push([r.handle, i]), this._groups.set(r.handle, r);
    }
    this.createdResourceGroups.clear(), this._splicesSequencer.queue(() => this._sendRegisterGroups(n, a));
  }
  async _sendRegisterGroups(n, a) {
    const r = Fde(a, ex),
      s = r.length > 0 ? r[0] : [];
    await Qa(this, ba).$registerGroups(this.handle, n, s);
    for (let o = 1; o < r.length; o++) await Qa(this, ba).$spliceResourceStates(this.handle, r[o]);
  }
  eventuallyUpdateResourceStates() {
    const n = [];
    this.updatedResourceGroups.forEach(a => {
      const r = a._takeResourceStateSnapshot();
      r.length !== 0 && n.push([a.handle, r]);
    }), n.length > 0 && this._splicesSequencer.queue(() => this._sendResourceSplices(n)), this.updatedResourceGroups.clear();
  }
  async _sendResourceSplices(n) {
    const a = Fde(n, ex);
    for (const r of a) await Qa(this, ba).$spliceResourceStates(this.handle, r);
  }
  getResourceGroup(n) {
    return this._groups.get(n);
  }
  setSelectionState(n) {
    this._selected = n, this._onDidChangeSelection.fire(n);
  }
  dispose() {
    this._acceptInputDisposables.dispose(), this._actionButtonDisposables.dispose(), this._statusBarDisposables.dispose(), this._groups.forEach(n => n.dispose()), Qa(this, ba).$unregisterSourceControl(this.handle);
  }
};
ba = new WeakMap(), RI._handlePool = 0, J([Fh(100)], RI.prototype, "eventuallyAddResourceGroups", null), J([Fh(100)], RI.prototype, "eventuallyUpdateResourceStates", null);
var hmt = RI,
  sk = class {
    constructor(e, n, a, r) {
      this._commands = n, this._extHostDocuments = a, this.logService = r, this._sourceControls = new Map(), this._sourceControlsByExtension = new $l(), this.gitContextProvider = void 0, this.gitIgnoreProvider = void 0, this._onDidChangeActiveProvider = new w(), this._proxy = e.getProxy(Te.MainThreadSCM), this._cursorProxy = e.getProxy(Te.MainThreadCursor), n.registerArgumentProcessor({
        processArgument: s => {
          if (s && s.$mid === Vn.ScmResource) {
            const o = this._sourceControls.get(s.sourceControlHandle);
            if (!o) return s;
            const i = o.getResourceGroup(s.groupHandle);
            return i ? i.getResourceState(s.handle) : s;
          } else if (s && s.$mid === Vn.ScmResourceGroup) {
            const o = this._sourceControls.get(s.sourceControlHandle);
            return o ? o.getResourceGroup(s.groupHandle) : s;
          } else if (s && s.$mid === Vn.ScmProvider) {
            const o = this._sourceControls.get(s.handle);
            return o || s;
          }
          return s;
        }
      }), this._extensionIsolationEnabled = this._cursorProxy.$getCursorExtensionsIsolationEnabled().catch(() => !1);
    }
    get onDidChangeActiveProvider() {
      return this._onDidChangeActiveProvider.event;
    }
    registerGitContextProvider(e) {
      return this.gitContextProvider = e, this._proxy.$registerGitContextProvider(), de(() => {
        this._proxy.$unregisterGitContextProvider(), this.gitContextProvider = void 0;
      });
    }
    registerGitIgnoreProvider(e) {
      return this.gitIgnoreProvider = e, this._proxy.$registerGitIgnoreProvider(), de(() => {
        this._proxy.$unregisterGitIgnoreProvider(), this.gitIgnoreProvider = void 0;
      });
    }
    gitStatusWasRun(e) {
      this._proxy.$gitStatusWasRun(e);
    }
    gitPushWasRun(e) {
      this._proxy.$gitPushWasRun(e);
    }
    gitCommitWasRun(e) {
      this._proxy.$gitCommitWasRun(e);
    }
    gitHeadChanged(e) {
      this._proxy.$gitHeadChanged(e);
    }
    async $getFullCommit(e, n) {
      return this.gitContextProvider && (await this.gitContextProvider.getFullCommit(e, n));
    }
    async $getCommitMetadataOnly(e, n) {
      return this.gitContextProvider?.getCommitMetadataOnly ? await this.gitContextProvider.getCommitMetadataOnly(e, n) : this.gitContextProvider && (await this.gitContextProvider.getFullCommit(e, n));
    }
    async $getSingleFileDiff(e, n, a) {
      if (this.gitContextProvider?.getSingleFileDiff) return await this.gitContextProvider.getSingleFileDiff(e, n, a);
    }
    async $searchAllCommits(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getCommits(e));
    }
    async $getCommitDetails(e, n, a, r) {
      return this.gitContextProvider && (await this.gitContextProvider.getCommitDetails(e, n, a, r));
    }
    async $searchPRs(e, n) {
      return this.gitContextProvider && (await this.gitContextProvider.getPullRequests(e, n));
    }
    async $getBranchPullRequests(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getBranchPullRequests(e));
    }
    async $getFullPR(e, n, a) {
      return this.gitContextProvider && (await this.gitContextProvider.getFullPullRequest(e, n, a));
    }
    async $getIssues(e, n) {
      return this.gitContextProvider && (await this.gitContextProvider.getIssues(e, n));
    }
    async $getFullIssue(e, n) {
      return this.gitContextProvider && (await this.gitContextProvider.getFullIssue(e, n));
    }
    async $getCurrentDiff(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getCurrentDiff({
        cwd: e
      }));
    }
    async $getDiffToMain(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getBranchDiff(e));
    }
    async $getDiffRaw() {
      return this.gitContextProvider && (await this.gitContextProvider.getDiffRaw());
    }
    async $getGitRoot(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getGitRoot(e));
    }
    async $getLastCommit() {
      return this.gitContextProvider && (await this.gitContextProvider.getLastCommit());
    }
    async $revertFile(e, n, a) {
      return this.gitContextProvider ? await this.gitContextProvider.revertFile(e, n, a) : !1;
    }
    async $getMergeBase(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.getMergeBase(e);
    }
    async $getLastCommits(e, n, a, r) {
      const s = this.gitContextProvider && (await this.gitContextProvider.getLastCommits(e, n, a, r));
      return s === void 0 ? [] : s;
    }
    async $getEarlyCommitHash() {
      return this.gitContextProvider && (await this.gitContextProvider.getEarlyCommitHash());
    }
    async $getFilenamesInCommit(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getFilenamesInCommit(e)) || [];
    }
    async $getFilesChangedSinceCommit(e, n, a) {
      return this.gitContextProvider && (await this.gitContextProvider.getFilesChangedSinceCommit(e, n, a));
    }
    async $getGitLineBlame(e, n, a) {
      return this.gitContextProvider && this.gitContextProvider.getGitLineBlame(e, n, a);
    }
    async $getSubmodules(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getSubmodules(e)) || [];
    }
    async $getDiff(e) {
      if (!this.gitContextProvider) return;
      const n = await this.gitContextProvider.getDiff(zd.fromJsonString(e));
      if (n) return new Yd(n).toJsonString();
    }
    async $checkoutAndPull(e, n) {
      return this.gitContextProvider && (await this.gitContextProvider.checkoutAndPull(e, n));
    }
    async $checkoutAndFastForward(e) {
      return this.gitContextProvider && (await this.gitContextProvider.checkoutAndFastForward(e));
    }
    async $getGitFileBlame(e, n, a) {
      return this.gitContextProvider && this.gitContextProvider.getGitFileBlame(e, n, a);
    }
    async $getGitFileLineBlame(e, n) {
      return this.gitContextProvider && this.gitContextProvider.getGitFileLineBlame(e, n);
    }
    async $getGitUpstreamURL(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getGitUpstreamURL(e));
    }
    async $getCommitRawByCommitHash(e, n, a, r, s) {
      return this.gitContextProvider && (await this.gitContextProvider.getCommitRawByCommitHash(e, n, a, r, s));
    }
    async $getFileContentAtRef(e, n, a) {
      return this.gitContextProvider && (await this.gitContextProvider.getFileContentAtRef(e, n, a));
    }
    async $createWorktree(e, n) {
      return this.gitContextProvider && (await this.gitContextProvider.createWorktree(e, n));
    }
    async $createWorktreeWithBranch(e) {
      return this.gitContextProvider && (await this.gitContextProvider.createWorktreeWithBranch(e));
    }
    async $generateUniqueWorktreePath() {
      if (!this.gitContextProvider) throw new Error("No git context provider registered");
      return await this.gitContextProvider.generateUniqueWorktreePath();
    }
    async $stageAllChanges(e) {
      return this.gitContextProvider && (await this.gitContextProvider.stageAllChanges(e));
    }
    async $commitChanges(e, n) {
      return this.gitContextProvider && (await this.gitContextProvider.commitChanges(e, n));
    }
    async $pushBranch(e, n, a) {
      return this.gitContextProvider && (await this.gitContextProvider.pushBranch(e, n, a));
    }
    async $removeWorktree(e, n) {
      return this.gitContextProvider && (await this.gitContextProvider.removeWorktree(e, n));
    }
    async $getCurrentBranch(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getCurrentBranch(e));
    }
    async $hasUnpushedCommits(e) {
      return this.gitContextProvider ? await this.gitContextProvider.hasUnpushedCommits(e) : !1;
    }
    async $getDefaultBranch(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getDefaultBranch(e));
    }
    async $getAllBranchNames(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getAllBranchNames(e));
    }
    async $getRemoteNames(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getRemoteNames(e));
    }
    async $createAndCheckoutBranch(e) {
      return this.gitContextProvider ? await this.gitContextProvider.createAndCheckoutBranch(e) : {
        status: "failed"
      };
    }
    async $getClosestRemoteRef(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getClosestRemoteRef(e));
    }
    async $getBranchDivergenceStatus(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getBranchDivergenceStatus(e));
    }
    async $getGitUser(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getGitUser(e));
    }
    async $getUserCommits(e, n) {
      return this.gitContextProvider && (await this.gitContextProvider.getUserCommits(e, n));
    }
    async $getUntrackedFiles(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getUntrackedFiles(e));
    }
    async $getGitStatusRaw() {
      return this.gitContextProvider && (await this.gitContextProvider.getGitStatusRaw());
    }
    async $areFilesCheckedInToRemote(e) {
      return this.gitContextProvider && (await this.gitContextProvider.areFilesCheckedInToRemote(e)) || {};
    }
    async $gitFetch(e) {
      return this.gitContextProvider && (await this.gitContextProvider.gitFetch(e));
    }
    async $generateAndApplyPatch(e, n, a) {
      if (!this.gitContextProvider || !this.gitContextProvider.generateAndApplyPatch) throw new Error("git context provider not initialized or generateAndApplyPatch not available");
      return await this.gitContextProvider.generateAndApplyPatch(e, n, a);
    }
    async $executeGitCommand(e, n, a) {
      if (!this.gitContextProvider || !this.gitContextProvider.executeGitCommand) throw new Error("git context provider not initialized or executeGitCommand not available");
      return await this.gitContextProvider.executeGitCommand(e, n, a);
    }
    async $createTempIndexFile() {
      if (!this.gitContextProvider || !this.gitContextProvider.createTempIndexFile) throw new Error("git context provider not initialized or createTempIndexFile not available");
      return await this.gitContextProvider.createTempIndexFile();
    }
    async $deleteTempIndexFile(e) {
      if (!this.gitContextProvider || !this.gitContextProvider.deleteTempIndexFile) throw new Error("git context provider not initialized or deleteTempIndexFile not available");
      return await this.gitContextProvider.deleteTempIndexFile(e);
    }
    async $getGitTelemetryAttributes(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getGitTelemetryAttributes(e)) || {};
    }
    async $areIgnored(e) {
      if (await this._extensionIsolationEnabled) {
        if (!this.gitIgnoreProvider) throw new Error("git ignore provider not initialized");
        return await this.gitIgnoreProvider.areIgnored(e);
      } else {
        if (!this.gitContextProvider) throw new Error("git context provider not initialized");
        return await this.gitContextProvider.areIgnored(e);
      }
    }
    async $isGithubRepo() {
      return this.gitContextProvider ? await this.gitContextProvider.isGithubRepo() : !1;
    }
    async $getGitProcessStats() {
      return this.gitContextProvider?.getGitProcessStats ? await this.gitContextProvider.getGitProcessStats() : {
        spawnedGitProcessCount: 0,
        runningGitProcessCount: 0
      };
    }
    async $getDiffFileEntries(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.getDiffFileEntries(e);
    }
    async $getDiffFilesPatch(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.getDiffFilesPatch(e);
    }
    async $resolveGitRevision(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.resolveGitRevision(e);
    }
    async $getUntrackedFilePatch(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.getUntrackedFilePatch(e);
    }
    async $getFileContentForDiffScope(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.getFileContentForDiffScope(e);
    }
    async $stageFiles(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.stageFiles(e);
    }
    async $unstageFiles(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.unstageFiles(e);
    }
    async $unstageAllChanges(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.unstageAllChanges(e);
    }
    async $restoreFiles(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.restoreFiles(e);
    }
    async $restoreStagedAndWorkingFiles(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.restoreStagedAndWorkingFiles(e);
    }
    async $hardReset(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.hardReset(e);
    }
    async $resolveSubmoduleCommitShas(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.resolveSubmoduleCommitShas(e);
    }
    async $getRevListCount(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.getRevListCount(e);
    }
    async $getMergedInTips(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.getMergedInTips(e);
    }
    createSourceControl(e, n, a, r) {
      this.logService.trace("ExtHostSCM#createSourceControl", e.identifier.value, n, a, r);
      const s = sk._handlePool++,
        o = new hmt(e, this._extHostDocuments, this._proxy, this._commands, n, a, r);
      this._sourceControls.set(s, o);
      const i = this._sourceControlsByExtension.get(e.identifier) || [];
      return i.push(o), this._sourceControlsByExtension.set(e.identifier, i), o;
    }
    getLastInputBox(e) {
      this.logService.trace("ExtHostSCM#getLastInputBox", e.identifier.value);
      const n = this._sourceControlsByExtension.get(e.identifier),
        a = n && n[n.length - 1];
      return a && a.inputBox;
    }
    $provideOriginalResource(e, n, a) {
      const r = A.revive(n);
      this.logService.trace("ExtHostSCM#$provideOriginalResource", e, r.toString());
      const s = this._sourceControls.get(e);
      return !s || !s.quickDiffProvider || !s.quickDiffProvider.provideOriginalResource ? Promise.resolve(null) : at(() => s.quickDiffProvider.provideOriginalResource(r, a)).then(o => o || null);
    }
    $onInputBoxValueChange(e, n) {
      this.logService.trace("ExtHostSCM#$onInputBoxValueChange", e);
      const a = this._sourceControls.get(e);
      return a && a.inputBox.$onInputBoxValueChange(n), Promise.resolve(void 0);
    }
    $executeResourceCommand(e, n, a, r) {
      this.logService.trace("ExtHostSCM#$executeResourceCommand", e, n, a);
      const s = this._sourceControls.get(e);
      if (!s) return Promise.resolve(void 0);
      const o = s.getResourceGroup(n);
      return o ? o.$executeResourceCommand(a, r) : Promise.resolve(void 0);
    }
    $validateInput(e, n, a) {
      this.logService.trace("ExtHostSCM#$validateInput", e);
      const r = this._sourceControls.get(e);
      return !r || !r.inputBox.validateInput ? Promise.resolve(void 0) : at(() => r.inputBox.validateInput(n, a)).then(s => {
        if (!s) return Promise.resolve(void 0);
        const o = fn.fromStrict(s.message);
        return o ? Promise.resolve([o, s.type]) : Promise.resolve(void 0);
      });
    }
    $setSelectedSourceControl(e) {
      return this.logService.trace("ExtHostSCM#$setSelectedSourceControl", e), e !== void 0 && this._sourceControls.get(e)?.setSelectionState(!0), this._selectedSourceControlHandle !== void 0 && this._sourceControls.get(this._selectedSourceControlHandle)?.setSelectionState(!1), this._selectedSourceControlHandle = e, Promise.resolve(void 0);
    }
    async $resolveHistoryItemRefsCommonAncestor(e, n, a) {
      try {
        return (await this._sourceControls.get(e)?.historyProvider?.resolveHistoryItemRefsCommonAncestor(n, a)) ?? void 0;
      } catch (r) {
        this.logService.error("ExtHostSCM#$resolveHistoryItemRefsCommonAncestor", r);
        return;
      }
    }
    async $provideHistoryItemRefs(e, n, a) {
      try {
        return (await this._sourceControls.get(e)?.historyProvider?.provideHistoryItemRefs(n, a))?.map(o => ({
          ...o,
          icon: EI(o.icon)
        })) ?? void 0;
      } catch (r) {
        this.logService.error("ExtHostSCM#$provideHistoryItemRefs", r);
        return;
      }
    }
    async $provideHistoryItems(e, n, a) {
      try {
        return (await this._sourceControls.get(e)?.historyProvider?.provideHistoryItems(n, a))?.map(o => dmt(o)) ?? void 0;
      } catch (r) {
        this.logService.error("ExtHostSCM#$provideHistoryItems", r);
        return;
      }
    }
    async $provideHistoryItemChanges(e, n, a, r) {
      try {
        return (await this._sourceControls.get(e)?.historyProvider?.provideHistoryItemChanges(n, a, r)) ?? void 0;
      } catch (s) {
        this.logService.error("ExtHostSCM#$provideHistoryItemChanges", s);
        return;
      }
    }
  };
sk._handlePool = 0, sk = J([omt(3, en)], sk), T();
var qde = class cTe {
  constructor(n, a) {
    this.uriTransformer = a, this.providers = new Map(), this.proxy = n.getProxy(Te.MainThreadShare);
  }
  async $provideShare(n, a, r) {
    return (await this.providers.get(n)?.provideShare({
      selection: se.to(a.selection),
      resourceUri: A.revive(a.resourceUri)
    }, r)) ?? void 0;
  }
  registerShareProvider(n, a) {
    const r = cTe.handlePool++;
    return this.providers.set(r, a), this.proxy.$registerShareProvider(r, Id.from(n, this.uriTransformer), a.id, a.label, a.priority), {
      dispose: () => {
        this.proxy.$unregisterShareProvider(r), this.providers.delete(r);
      }
    };
  }
};
qde.handlePool = 0;
var fmt = qde;
T();
var Hde = _e("IExtHostShellExecService");
T();
var Vde = class dTe {
  constructor(n) {
    this.providers = new Map(), this.sessions = new Map(), this.synthesizers = new Map(), this.proxy = n.getProxy(Te.MainThreadSpeech);
  }
  async $createSpeechToTextSession(n, a, r) {
    const s = this.providers.get(n);
    if (!s) return;
    const o = new ke(),
      i = new on();
    this.sessions.set(a, i);
    const l = await s.provideSpeechToTextSession(i.token, r ? {
      language: r
    } : void 0);
    l && (o.add(l.onDidChange(m => {
      i.token.isCancellationRequested || this.proxy.$emitSpeechToTextEvent(a, m);
    })), o.add(i.token.onCancellationRequested(() => o.dispose())));
  }
  async $cancelSpeechToTextSession(n) {
    this.sessions.get(n)?.dispose(!0), this.sessions.delete(n);
  }
  async $createTextToSpeechSession(n, a, r) {
    const s = this.providers.get(n);
    if (!s) return;
    const o = new ke(),
      i = new on();
    this.sessions.set(a, i);
    const l = await s.provideTextToSpeechSession(i.token, r ? {
      language: r
    } : void 0);
    l && (this.synthesizers.set(a, l), o.add(l.onDidChange(m => {
      i.token.isCancellationRequested || this.proxy.$emitTextToSpeechEvent(a, m);
    })), o.add(i.token.onCancellationRequested(() => o.dispose())));
  }
  async $synthesizeSpeech(n, a) {
    this.synthesizers.get(n)?.synthesize(a);
  }
  async $cancelTextToSpeechSession(n) {
    this.sessions.get(n)?.dispose(!0), this.sessions.delete(n), this.synthesizers.delete(n);
  }
  async $createKeywordRecognitionSession(n, a) {
    const r = this.providers.get(n);
    if (!r) return;
    const s = new ke(),
      o = new on();
    this.sessions.set(a, o);
    const i = await r.provideKeywordRecognitionSession(o.token);
    i && (s.add(i.onDidChange(l => {
      o.token.isCancellationRequested || this.proxy.$emitKeywordRecognitionEvent(a, l);
    })), s.add(o.token.onCancellationRequested(() => s.dispose())));
  }
  async $cancelKeywordRecognitionSession(n) {
    this.sessions.get(n)?.dispose(!0), this.sessions.delete(n);
  }
  registerProvider(n, a, r) {
    const s = dTe.ID_POOL++;
    return this.providers.set(s, r), this.proxy.$registerProvider(s, a, {
      extension: n,
      displayName: n.value
    }), de(() => {
      this.proxy.$unregisterProvider(s), this.providers.delete(s);
    });
  }
};
Vde.ID_POOL = 1;
var Emt = Vde;
T();