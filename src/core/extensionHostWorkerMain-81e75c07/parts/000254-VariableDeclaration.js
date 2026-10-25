var ExtHostSCMInputBox = class {
    constructor(e, a, n, t, s) {
      this._extension = e, this._sourceControlHandle = t, this._documentUri = s, this._value = "", this._onDidChange = new Emitter(), this._placeholder = "", this._enabled = !0, this._visible = !0, this.#a = a, this.#e = n;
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
      return checkProposedApiEnabled(this._extension, "scmValidation"), this._validateInput;
    }
    set validateInput(e) {
      if (checkProposedApiEnabled(this._extension, "scmValidation"), e && typeof e != "function") throw new Error(`[${this._extension.identifier.value}]: Invalid SCM input box validation function`);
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
      return checkProposedApiEnabled(this._extension, "scmTextDocument"), this.#a.getDocument(this._documentUri);
    }
    showValidationMessage(e, a) {
      checkProposedApiEnabled(this._extension, "scmValidation"), this.#e.$showValidationMessage(this._sourceControlHandle, e, a);
    }
    $onInputBoxValueChange(e) {
      this.updateValue(e);
    }
    updateValue(e) {
      this._value = e, this._onDidChange.fire(e);
    }
  },
  _ExtHostSourceControlResourceGroup = class ws {
    constructor(a, n, t, s, r, o, i) {
      this._proxy = a, this._commands = n, this._sourceControlHandle = t, this._id = s, this._label = r, this.multiDiffEditorEnableViewChanges = o, this._extension = i, this._resourceHandlePool = 0, this._resourceStates = [], this._resourceStatesMap = new Map(), this._resourceStatesCommandsMap = new Map(), this._resourceStatesDisposablesMap = new DisposableMap(), this._onDidUpdateResourceStates = new Emitter(), this.onDidUpdateResourceStates = this._onDidUpdateResourceStates.event, this._disposed = !1, this._onDidDispose = new Emitter(), this.onDidDispose = this._onDidDispose.event, this._handlesSnapshot = [], this._resourceSnapshot = [], this._contextValue = void 0, this._hideWhenEmpty = void 0, this.handle = ws._handlePool++;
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
    set label(a) {
      this._label = a, this._proxy.$updateGroupLabel(this._sourceControlHandle, this.handle, a);
    }
    get contextValue() {
      return this._contextValue;
    }
    set contextValue(a) {
      this._contextValue = a, this._proxy.$updateGroup(this._sourceControlHandle, this.handle, this.features);
    }
    get hideWhenEmpty() {
      return this._hideWhenEmpty;
    }
    set hideWhenEmpty(a) {
      this._hideWhenEmpty = a, this._proxy.$updateGroup(this._sourceControlHandle, this.handle, this.features);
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
    set resourceStates(a) {
      this._resourceStates = [...a], this._onDidUpdateResourceStates.fire();
    }
    getResourceState(a) {
      return this._resourceStatesMap.get(a);
    }
    $executeResourceCommand(a, n) {
      const t = this._resourceStatesCommandsMap.get(a);
      return t ? asPromise(() => this._commands.executeCommand(t.command, ...(t.arguments || []), n)) : Promise.resolve(void 0);
    }
    _takeResourceStateSnapshot() {
      const a = [...this._resourceStates].sort(compareResourceStates),
        t = sortedDiff(this._resourceSnapshot, a, compareResourceStates).map(o => {
          const i = o.toInsert.map(l => {
            const m = this._resourceHandlePool++;
            this._resourceStatesMap.set(m, l);
            const d = toLeanUriComponents(l.resourceUri);
            let c;
            if (l.command) if (l.command.command === "vscode.open" || l.command.command === "vscode.diff" || l.command.command === "vscode.changes") {
              const U = new DisposableStore();
              c = this._commands.converter.toInternal(l.command, U), this._resourceStatesDisposablesMap.set(m, U);
            } else this._resourceStatesCommandsMap.set(m, l.command);
            const u = isProposedApiEnabled(this._extension, "scmMultiDiffEditor"),
              _ = u ? l.multiDiffEditorOriginalUri : void 0,
              T = u ? l.multiFileDiffEditorModifiedUri : void 0,
              v = getIconResource(l.decorations),
              g = l.decorations && getIconResource(l.decorations.light) || v,
              h = l.decorations && getIconResource(l.decorations.dark) || v,
              S = [g, h],
              y = l.decorations && l.decorations.tooltip || "",
              A = l.decorations && !!l.decorations.strikeThrough,
              C = l.decorations && !!l.decorations.faded,
              M = l.contextValue || "";
            return {
              rawResource: [m, d, S, y, A, C, M, c, _, T],
              handle: m
            };
          });
          return {
            start: o.start,
            deleteCount: o.deleteCount,
            toInsert: i
          };
        }),
        s = t.map(({
          start: o,
          deleteCount: i,
          toInsert: l
        }) => [o, i, l.map(m => m.rawResource)]),
        r = t.reverse();
      for (const {
        start: o,
        deleteCount: i,
        toInsert: l
      } of r) {
        const m = l.map(c => c.handle),
          d = this._handlesSnapshot.splice(o, i, ...m);
        for (const c of d) this._resourceStatesMap.delete(c), this._resourceStatesCommandsMap.delete(c), this._resourceStatesDisposablesMap.deleteAndDispose(c);
      }
      return this._resourceSnapshot = a, s;
    }
    dispose() {
      this._disposed = !0, this._resourceStatesDisposablesMap.dispose(), this._onDidDispose.fire();
    }
  };
_ExtHostSourceControlResourceGroup._handlePool = 0;
var ExtHostSourceControlResourceGroup = _ExtHostSourceControlResourceGroup,
  MAX_SPLICE_RESOURCES_PER_RPC = 500;
function chunkSCMRawResourceSplices(e, a = MAX_SPLICE_RESOURCES_PER_RPC) {
  if (e.length === 0) return [];
  const n = Math.max(1, a);
  let t = 0;
  for (const [, c] of e) for (const [,, u] of c) t += u.length;
  if (t <= n) return [e];
  const s = [];
  let r = [],
    o = 0;
  const i = new Map(),
    l = new Map(),
    m = () => {
      if (r.length !== 0) {
        for (const [c, u] of l) i.set(c, (i.get(c) ?? 0) + u);
        l.clear(), s.push(r), r = [], o = 0;
      }
    },
    d = (c, u) => {
      const _ = r.length > 0 ? r[r.length - 1] : void 0;
      _ && _[0] === c ? _[1].push(u) : r.push([c, [u]]);
    };
  for (const [c, u] of e) for (const [_, T, v] of u) {
    let g = 0,
      h = T,
      S = !0;
    for (;;) {
      o >= n && m();
      const y = i.get(c) ?? 0,
        A = n - o,
        C = Math.min(A, v.length - g),
        M = C > 0 ? v.slice(g, g + C) : [],
        b = S ? _ : _ + T,
        U = h;
      if (d(c, [b + y, U, M]), l.set(c, (l.get(c) ?? 0) + (M.length - U)), o += M.length, g += C, h = 0, S = !1, g >= v.length) break;
    }
  }
  return m(), s;
}
var _ExtHostSourceControl = class Gs {
  constructor(a, n, t, s, r, o, i) {
    this._extension = a, this._commands = s, this._id = r, this._label = o, this._rootUri = i, __privateAdd2(this, _proxy), this._groups = new Map(), this._splicesSequencer = new Sequencer(), this._count = void 0, this._remotes = void 0, this._quickDiffProvider = void 0, this._historyProviderDisposable = new MutableDisposable(), this._commitTemplate = void 0, this._acceptInputDisposables = new MutableDisposable(), this._acceptInputCommand = void 0, this._actionButtonDisposables = new MutableDisposable(), this._statusBarDisposables = new MutableDisposable(), this._statusBarCommands = void 0, this._selected = !1, this._onDidChangeSelection = new Emitter(), this.onDidChangeSelection = this._onDidChangeSelection.event, this.handle = Gs._handlePool++, this.createdResourceGroups = new Map(), this.updatedResourceGroups = new Set(), __privateSet2(this, _proxy, t);
    const l = URI.from({
      scheme: Schemas.vscodeSourceControl,
      path: `${r}/scm${this.handle}/input`,
      query: i ? `rootUri=${encodeURIComponent(i.toString())}` : void 0
    });
    this._inputBox = new ExtHostSCMInputBox(a, n, __privateGet2(this, _proxy), this.handle, l), __privateGet2(this, _proxy).$registerSourceControl(this.handle, r, o, i, l);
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
  set count(a) {
    this._count !== a && (this._count = a, __privateGet2(this, _proxy).$updateSourceControl(this.handle, {
      count: a
    }));
  }
  get remotes() {
    return this._remotes;
  }
  set remotes(a) {
    this._remotes = a, __privateGet2(this, _proxy).$updateSourceControl(this.handle, {
      remotes: a
    });
  }
  get quickDiffProvider() {
    return this._quickDiffProvider;
  }
  set quickDiffProvider(a) {
    this._quickDiffProvider = a;
    let n;
    isProposedApiEnabled(this._extension, "quickDiffProvider") && (n = a?.label), __privateGet2(this, _proxy).$updateSourceControl(this.handle, {
      hasQuickDiffProvider: !!a,
      quickDiffLabel: n
    });
  }
  get historyProvider() {
    return checkProposedApiEnabled(this._extension, "scmHistoryProvider"), this._historyProvider;
  }
  set historyProvider(a) {
    checkProposedApiEnabled(this._extension, "scmHistoryProvider"), this._historyProvider = a, this._historyProviderDisposable.value = new DisposableStore(), __privateGet2(this, _proxy).$updateSourceControl(this.handle, {
      hasHistoryProvider: !!a
    }), a && (this._historyProviderDisposable.value.add(a.onDidChangeCurrentHistoryItemRefs(() => {
      const n = toSCMHistoryItemRefDto(a?.currentHistoryItemRef),
        t = toSCMHistoryItemRefDto(a?.currentHistoryItemRemoteRef),
        s = toSCMHistoryItemRefDto(a?.currentHistoryItemBaseRef);
      __privateGet2(this, _proxy).$onDidChangeHistoryProviderCurrentHistoryItemRefs(this.handle, n, t, s);
    })), this._historyProviderDisposable.value.add(a.onDidChangeHistoryItemRefs(n => {
      n.added.length === 0 && n.modified.length === 0 && n.removed.length === 0 || __privateGet2(this, _proxy).$onDidChangeHistoryProviderHistoryItemRefs(this.handle, {
        silent: n.silent
      });
    })));
  }
  get commitTemplate() {
    return this._commitTemplate;
  }
  set commitTemplate(a) {
    a !== this._commitTemplate && (this._commitTemplate = a, __privateGet2(this, _proxy).$updateSourceControl(this.handle, {
      commitTemplate: a
    }));
  }
  get acceptInputCommand() {
    return this._acceptInputCommand;
  }
  set acceptInputCommand(a) {
    this._acceptInputDisposables.value = new DisposableStore(), this._acceptInputCommand = a;
    const n = this._commands.converter.toInternal(a, this._acceptInputDisposables.value);
    __privateGet2(this, _proxy).$updateSourceControl(this.handle, {
      acceptInputCommand: n
    });
  }
  get actionButton() {
    return checkProposedApiEnabled(this._extension, "scmActionButton"), this._actionButton;
  }
  set actionButton(a) {
    if (checkProposedApiEnabled(this._extension, "scmActionButton"), structuralEquals(this._actionButton, a)) return;
    this._actionButton = a, this._actionButtonDisposables.value = new DisposableStore();
    const n = a !== void 0 ? {
      command: {
        ...this._commands.converter.toInternal(a.command, this._actionButtonDisposables.value),
        shortTitle: a.command.shortTitle
      },
      secondaryCommands: a.secondaryCommands?.map(t => t.map(s => this._commands.converter.toInternal(s, this._actionButtonDisposables.value))),
      enabled: a.enabled
    } : void 0;
    __privateGet2(this, _proxy).$updateSourceControl(this.handle, {
      actionButton: n ?? null
    });
  }
  get statusBarCommands() {
    return this._statusBarCommands;
  }
  set statusBarCommands(a) {
    if (this._statusBarCommands && a && commandListEquals(this._statusBarCommands, a)) return;
    this._statusBarDisposables.value = new DisposableStore(), this._statusBarCommands = a;
    const n = (a || []).map(t => this._commands.converter.toInternal(t, this._statusBarDisposables.value));
    __privateGet2(this, _proxy).$updateSourceControl(this.handle, {
      statusBarCommands: n
    });
  }
  get selected() {
    return this._selected;
  }
  createResourceGroup(a, n, t) {
    const s = isProposedApiEnabled(this._extension, "scmMultiDiffEditor") && t?.multiDiffEditorEnableViewChanges === !0,
      r = new ExtHostSourceControlResourceGroup(__privateGet2(this, _proxy), this._commands, this.handle, a, n, s, this._extension),
      o = Event2.once(r.onDidDispose)(() => this.createdResourceGroups.delete(r));
    return this.createdResourceGroups.set(r, o), this.eventuallyAddResourceGroups(), r;
  }
  eventuallyAddResourceGroups() {
    const a = [],
      n = [];
    for (const [t, s] of this.createdResourceGroups) {
      s.dispose();
      const r = t.onDidUpdateResourceStates(() => {
        this.updatedResourceGroups.add(t), this.eventuallyUpdateResourceStates();
      });
      Event2.once(t.onDidDispose)(() => {
        this.updatedResourceGroups.delete(t), r.dispose(), this._groups.delete(t.handle), __privateGet2(this, _proxy).$unregisterGroup(this.handle, t.handle);
      }), a.push([t.handle, t.id, t.label, t.features, t.multiDiffEditorEnableViewChanges]);
      const o = t._takeResourceStateSnapshot();
      o.length > 0 && n.push([t.handle, o]), this._groups.set(t.handle, t);
    }
    this.createdResourceGroups.clear(), this._splicesSequencer.queue(() => this._sendRegisterGroups(a, n));
  }
  async _sendRegisterGroups(a, n) {
    const t = chunkSCMRawResourceSplices(n, MAX_SPLICE_RESOURCES_PER_RPC),
      s = t.length > 0 ? t[0] : [];
    await __privateGet2(this, _proxy).$registerGroups(this.handle, a, s);
    for (let r = 1; r < t.length; r++) await __privateGet2(this, _proxy).$spliceResourceStates(this.handle, t[r]);
  }
  eventuallyUpdateResourceStates() {
    const a = [];
    this.updatedResourceGroups.forEach(n => {
      const t = n._takeResourceStateSnapshot();
      t.length !== 0 && a.push([n.handle, t]);
    }), a.length > 0 && this._splicesSequencer.queue(() => this._sendResourceSplices(a)), this.updatedResourceGroups.clear();
  }
  async _sendResourceSplices(a) {
    const n = chunkSCMRawResourceSplices(a, MAX_SPLICE_RESOURCES_PER_RPC);
    for (const t of n) await __privateGet2(this, _proxy).$spliceResourceStates(this.handle, t);
  }
  getResourceGroup(a) {
    return this._groups.get(a);
  }
  setSelectionState(a) {
    this._selected = a, this._onDidChangeSelection.fire(a);
  }
  dispose() {
    this._acceptInputDisposables.dispose(), this._actionButtonDisposables.dispose(), this._statusBarDisposables.dispose(), this._groups.forEach(a => a.dispose()), __privateGet2(this, _proxy).$unregisterSourceControl(this.handle);
  }
};
_proxy = new WeakMap(), _ExtHostSourceControl._handlePool = 0, __decorate([debounce2(100)], _ExtHostSourceControl.prototype, "eventuallyAddResourceGroups", null), __decorate([debounce2(100)], _ExtHostSourceControl.prototype, "eventuallyUpdateResourceStates", null);
var ExtHostSourceControl = _ExtHostSourceControl,
  ExtHostSCM = class {
    constructor(e, a, n, t) {
      this._commands = a, this._extHostDocuments = n, this.logService = t, this._sourceControls = new Map(), this._sourceControlsByExtension = new ExtensionIdentifierMap(), this.gitContextProvider = void 0, this.gitIgnoreProvider = void 0, this._onDidChangeActiveProvider = new Emitter(), this._proxy = e.getProxy(MainContext.MainThreadSCM), this._cursorProxy = e.getProxy(MainContext.MainThreadCursor), a.registerArgumentProcessor({
        processArgument: s => {
          if (s && s.$mid === MarshalledId.ScmResource) {
            const r = this._sourceControls.get(s.sourceControlHandle);
            if (!r) return s;
            const o = r.getResourceGroup(s.groupHandle);
            return o ? o.getResourceState(s.handle) : s;
          } else if (s && s.$mid === MarshalledId.ScmResourceGroup) {
            const r = this._sourceControls.get(s.sourceControlHandle);
            return r ? r.getResourceGroup(s.groupHandle) : s;
          } else if (s && s.$mid === MarshalledId.ScmProvider) {
            const r = this._sourceControls.get(s.handle);
            return r || s;
          }
          return s;
        }
      }), this._extensionIsolationEnabled = this._cursorProxy.$getCursorExtensionsIsolationEnabled().catch(() => !1);
    }
    get onDidChangeActiveProvider() {
      return this._onDidChangeActiveProvider.event;
    }
    registerGitContextProvider(e) {
      return this.gitContextProvider = e, this._proxy.$registerGitContextProvider(), toDisposable(() => {
        this._proxy.$unregisterGitContextProvider(), this.gitContextProvider = void 0;
      });
    }
    registerGitIgnoreProvider(e) {
      return this.gitIgnoreProvider = e, this._proxy.$registerGitIgnoreProvider(), toDisposable(() => {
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
    async $getFullCommit(e, a) {
      return this.gitContextProvider && (await this.gitContextProvider.getFullCommit(e, a));
    }
    async $getCommitMetadataOnly(e, a) {
      return this.gitContextProvider?.getCommitMetadataOnly ? await this.gitContextProvider.getCommitMetadataOnly(e, a) : this.gitContextProvider && (await this.gitContextProvider.getFullCommit(e, a));
    }
    async $getSingleFileDiff(e, a, n) {
      if (this.gitContextProvider?.getSingleFileDiff) return await this.gitContextProvider.getSingleFileDiff(e, a, n);
    }
    async $searchAllCommits(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getCommits(e));
    }
    async $getCommitDetails(e, a, n, t) {
      return this.gitContextProvider && (await this.gitContextProvider.getCommitDetails(e, a, n, t));
    }
    async $searchPRs(e, a) {
      return this.gitContextProvider && (await this.gitContextProvider.getPullRequests(e, a));
    }
    async $getBranchPullRequests(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getBranchPullRequests(e));
    }
    async $getFullPR(e, a, n) {
      return this.gitContextProvider && (await this.gitContextProvider.getFullPullRequest(e, a, n));
    }
    async $getIssues(e, a) {
      return this.gitContextProvider && (await this.gitContextProvider.getIssues(e, a));
    }
    async $getFullIssue(e, a) {
      return this.gitContextProvider && (await this.gitContextProvider.getFullIssue(e, a));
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
    async $revertFile(e, a, n) {
      return this.gitContextProvider ? await this.gitContextProvider.revertFile(e, a, n) : !1;
    }
    async $getMergeBase(e) {
      if (!this.gitContextProvider) throw new Error("git context provider not initialized");
      return await this.gitContextProvider.getMergeBase(e);
    }
    async $getLastCommits(e, a, n, t) {
      const s = this.gitContextProvider && (await this.gitContextProvider.getLastCommits(e, a, n, t));
      return s === void 0 ? [] : s;
    }
    async $getEarlyCommitHash() {
      return this.gitContextProvider && (await this.gitContextProvider.getEarlyCommitHash());
    }
    async $getFilenamesInCommit(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getFilenamesInCommit(e)) || [];
    }
    async $getFilesChangedSinceCommit(e, a, n) {
      return this.gitContextProvider && (await this.gitContextProvider.getFilesChangedSinceCommit(e, a, n));
    }
    async $getGitLineBlame(e, a, n) {
      return this.gitContextProvider && this.gitContextProvider.getGitLineBlame(e, a, n);
    }
    async $getSubmodules(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getSubmodules(e)) || [];
    }
    async $getDiff(e) {
      if (!this.gitContextProvider) return;
      const a = await this.gitContextProvider.getDiff(GetDiffRequest.fromJsonString(e));
      if (a) return new GetDiffResponse(a).toJsonString();
    }
    async $checkoutAndPull(e, a) {
      return this.gitContextProvider && (await this.gitContextProvider.checkoutAndPull(e, a));
    }
    async $checkoutAndFastForward(e) {
      return this.gitContextProvider && (await this.gitContextProvider.checkoutAndFastForward(e));
    }
    async $getGitFileBlame(e, a, n) {
      return this.gitContextProvider && this.gitContextProvider.getGitFileBlame(e, a, n);
    }
    async $getGitFileLineBlame(e, a) {
      return this.gitContextProvider && this.gitContextProvider.getGitFileLineBlame(e, a);
    }
    async $getGitUpstreamURL(e) {
      return this.gitContextProvider && (await this.gitContextProvider.getGitUpstreamURL(e));
    }
    async $getCommitRawByCommitHash(e, a, n, t, s) {
      return this.gitContextProvider && (await this.gitContextProvider.getCommitRawByCommitHash(e, a, n, t, s));
    }
    async $getFileContentAtRef(e, a, n) {
      return this.gitContextProvider && (await this.gitContextProvider.getFileContentAtRef(e, a, n));
    }
    async $createWorktree(e, a) {
      return this.gitContextProvider && (await this.gitContextProvider.createWorktree(e, a));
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
    async $commitChanges(e, a) {
      return this.gitContextProvider && (await this.gitContextProvider.commitChanges(e, a));
    }
    async $pushBranch(e, a, n) {
      return this.gitContextProvider && (await this.gitContextProvider.pushBranch(e, a, n));
    }
    async $removeWorktree(e, a) {
      return this.gitContextProvider && (await this.gitContextProvider.removeWorktree(e, a));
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
    async $getUserCommits(e, a) {
      return this.gitContextProvider && (await this.gitContextProvider.getUserCommits(e, a));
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
    async $generateAndApplyPatch(e, a, n) {
      if (!this.gitContextProvider || !this.gitContextProvider.generateAndApplyPatch) throw new Error("git context provider not initialized or generateAndApplyPatch not available");
      return await this.gitContextProvider.generateAndApplyPatch(e, a, n);
    }
    async $executeGitCommand(e, a, n) {
      if (!this.gitContextProvider || !this.gitContextProvider.executeGitCommand) throw new Error("git context provider not initialized or executeGitCommand not available");
      return await this.gitContextProvider.executeGitCommand(e, a, n);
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
    createSourceControl(e, a, n, t) {
      this.logService.trace("ExtHostSCM#createSourceControl", e.identifier.value, a, n, t);
      const s = ExtHostSCM._handlePool++,
        r = new ExtHostSourceControl(e, this._extHostDocuments, this._proxy, this._commands, a, n, t);
      this._sourceControls.set(s, r);
      const o = this._sourceControlsByExtension.get(e.identifier) || [];
      return o.push(r), this._sourceControlsByExtension.set(e.identifier, o), r;
    }
    getLastInputBox(e) {
      this.logService.trace("ExtHostSCM#getLastInputBox", e.identifier.value);
      const a = this._sourceControlsByExtension.get(e.identifier),
        n = a && a[a.length - 1];
      return n && n.inputBox;
    }
    $provideOriginalResource(e, a, n) {
      const t = URI.revive(a);
      this.logService.trace("ExtHostSCM#$provideOriginalResource", e, t.toString());
      const s = this._sourceControls.get(e);
      return !s || !s.quickDiffProvider || !s.quickDiffProvider.provideOriginalResource ? Promise.resolve(null) : asPromise(() => s.quickDiffProvider.provideOriginalResource(t, n)).then(r => r || null);
    }
    $onInputBoxValueChange(e, a) {
      this.logService.trace("ExtHostSCM#$onInputBoxValueChange", e);
      const n = this._sourceControls.get(e);
      return n && n.inputBox.$onInputBoxValueChange(a), Promise.resolve(void 0);
    }
    $executeResourceCommand(e, a, n, t) {
      this.logService.trace("ExtHostSCM#$executeResourceCommand", e, a, n);
      const s = this._sourceControls.get(e);
      if (!s) return Promise.resolve(void 0);
      const r = s.getResourceGroup(a);
      return r ? r.$executeResourceCommand(n, t) : Promise.resolve(void 0);
    }
    $validateInput(e, a, n) {
      this.logService.trace("ExtHostSCM#$validateInput", e);
      const t = this._sourceControls.get(e);
      return !t || !t.inputBox.validateInput ? Promise.resolve(void 0) : asPromise(() => t.inputBox.validateInput(a, n)).then(s => {
        if (!s) return Promise.resolve(void 0);
        const r = MarkdownString3.fromStrict(s.message);
        return r ? Promise.resolve([r, s.type]) : Promise.resolve(void 0);
      });
    }
    $setSelectedSourceControl(e) {
      return this.logService.trace("ExtHostSCM#$setSelectedSourceControl", e), e !== void 0 && this._sourceControls.get(e)?.setSelectionState(!0), this._selectedSourceControlHandle !== void 0 && this._sourceControls.get(this._selectedSourceControlHandle)?.setSelectionState(!1), this._selectedSourceControlHandle = e, Promise.resolve(void 0);
    }
    async $resolveHistoryItemRefsCommonAncestor(e, a, n) {
      try {
        return (await this._sourceControls.get(e)?.historyProvider?.resolveHistoryItemRefsCommonAncestor(a, n)) ?? void 0;
      } catch (t) {
        this.logService.error("ExtHostSCM#$resolveHistoryItemRefsCommonAncestor", t);
        return;
      }
    }
    async $provideHistoryItemRefs(e, a, n) {
      try {
        return (await this._sourceControls.get(e)?.historyProvider?.provideHistoryItemRefs(a, n))?.map(r => ({
          ...r,
          icon: getHistoryItemIconDto(r.icon)
        })) ?? void 0;
      } catch (t) {
        this.logService.error("ExtHostSCM#$provideHistoryItemRefs", t);
        return;
      }
    }
    async $provideHistoryItems(e, a, n) {
      try {
        return (await this._sourceControls.get(e)?.historyProvider?.provideHistoryItems(a, n))?.map(r => toSCMHistoryItemDto(r)) ?? void 0;
      } catch (t) {
        this.logService.error("ExtHostSCM#$provideHistoryItems", t);
        return;
      }
    }
    async $provideHistoryItemChanges(e, a, n, t) {
      try {
        return (await this._sourceControls.get(e)?.historyProvider?.provideHistoryItemChanges(a, n, t)) ?? void 0;
      } catch (s) {
        this.logService.error("ExtHostSCM#$provideHistoryItemChanges", s);
        return;
      }
    }
  };
ExtHostSCM._handlePool = 0, ExtHostSCM = __decorate([__param3(3, ILogService)], ExtHostSCM);
var _ExtHostShare = class Bs {
  constructor(a, n) {
    this.uriTransformer = n, this.providers = new Map(), this.proxy = a.getProxy(MainContext.MainThreadShare);
  }
  async $provideShare(a, n, t) {
    return (await this.providers.get(a)?.provideShare({
      selection: Range3.to(n.selection),
      resourceUri: URI.revive(n.resourceUri)
    }, t)) ?? void 0;
  }
  registerShareProvider(a, n) {
    const t = Bs.handlePool++;
    return this.providers.set(t, n), this.proxy.$registerShareProvider(t, DocumentSelector.from(a, this.uriTransformer), n.id, n.label, n.priority), {
      dispose: () => {
        this.proxy.$unregisterShareProvider(t), this.providers.delete(t);
      }
    };
  }
};
_ExtHostShare.handlePool = 0;