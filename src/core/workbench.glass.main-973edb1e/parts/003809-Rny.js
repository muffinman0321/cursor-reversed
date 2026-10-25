async function Rny(t) {
  const {
      composerId: e,
      worktreePath: n,
      rootWorkspacePath: i,
      workspaceId: r,
      shellExecService: s,
      composerFileService: o,
      remoteAgentService: a,
      logService: l,
      onPhaseChange: c
    } = t,
    u = await a.getEnvironment(),
    d = u?.os === Ju.Windows || !u && La,
    h = st.joinPath(st.file(n), ".cursor", "worktrees.json"),
    p = st.joinPath(st.file(i), ".cursor", "worktrees.json");
  l.info("[worktree-setup] checking config", {
    composerId: e,
    workspaceId: r,
    worktreePath: n,
    rootWorkspacePath: i,
    worktreeConfigFile: h.toString(),
    rootConfigFile: p.toString(),
    isTargetWindows: d,
    remoteOS: u?.os
  });
  let f, g, _;
  try {
    let T;
    if ((await o.exists({
      uri: h,
      composerData: void 0
    })) ? T = h : (await o.exists({
      uri: p,
      composerData: void 0
    })) && (T = p), !T) return l.info("[worktree-setup] no config file found in worktree or root, skipping"), {
      hadScript: !1,
      scriptFailed: !1
    };
    const A = await o.readFile({
        uri: T,
        composerData: void 0
      }),
      P = JSON.parse(A.value.toString());
    let M;
    if (d ? P["setup-worktree-windows"] !== void 0 ? (M = P["setup-worktree-windows"], _ = "setup-worktree-windows") : P["setup-worktree"] !== void 0 && (M = P["setup-worktree"], _ = "setup-worktree") : P["setup-worktree-unix"] !== void 0 ? (M = P["setup-worktree-unix"], _ = "setup-worktree-unix") : P["setup-worktree"] !== void 0 && (M = P["setup-worktree"], _ = "setup-worktree"), typeof M == "string") {
      const N = M;
      g = ((d ? /^[a-zA-Z]:[\\\/]/.test(N) || N.startsWith("\\\\") : N.startsWith("/")) ? st.file(N) : js(Dc(T), N)).fsPath;
    } else M !== void 0 && (f = BFx(M));
    l.info("[worktree-setup] selected setup spec", {
      key: _,
      hasCommands: !!(f && f.length > 0),
      hasScript: !!g,
      configPath: T.toString()
    });
  } catch (T) {
    return l.error("[worktree-setup] failed reading config:", T), {
      hadScript: !1,
      scriptFailed: !1
    };
  }
  if ((!f || f.length === 0) && !g) return l.info("[worktree-setup] no setup spec found (commands or script), skipping"), {
    hadScript: !1,
    scriptFailed: !1
  };
  let b;
  if (f && f.length > 0) {
    const T = f.map(I => I.trim()).filter(I => !!I);
    if (T.length === 0) return l.info("[worktree-setup] no commands to execute after filtering, skipping"), {
      hadScript: !1,
      scriptFailed: !1
    };
    d ? (b = LFx({
      worktreePath: n,
      rootWorkspacePath: i,
      commands: T
    }), l.info("[worktree-setup] executing combined Windows script", {
      worktreePath: n,
      scriptLength: b.length
    })) : (b = NFx({
      worktreePath: n,
      rootWorkspacePath: i,
      commands: T
    }), l.info("[worktree-setup] executing combined UNIX script", {
      worktreePath: n,
      scriptLength: b.length
    }));
  } else g && (d ? (b = FFx({
    worktreePath: n,
    rootWorkspacePath: i,
    scriptPath: g
  }), l.info("[worktree-setup] executing Windows setup script file", {
    worktreePath: n,
    scriptLength: b.length,
    scriptPath: g
  })) : (b = OFx({
    worktreePath: n,
    rootWorkspacePath: i,
    scriptPath: g
  }), l.info("[worktree-setup] executing UNIX setup script file", {
    worktreePath: n,
    scriptLength: b.length,
    scriptPath: g
  })));
  if (!b) return l.info("[worktree-setup] nothing to execute after normalization, skipping"), {
    hadScript: !1,
    scriptFailed: !1
  };
  c?.("runningSetupScript");
  let y,
    S,
    k,
    w = "";
  try {
    const T = Date.now();
    ({
      sessionId: y
    } = await s.createSession({
      cwd: n
    })), l.info("[worktree-setup] started shell-exec session", {
      sessionId: y,
      worktreePath: n
    });
    const I = y,
      A = new Promise(j => {
        S = s.onEvent(I, $ => {
          $.type === "exit" ? j($.code) : ($.type === "stdout" || $.type === "stderr") && (w = (w + $.data).slice(-EZg));
        });
      });
    let P = !1;
    const M = new Promise((j, $) => {
        k = setTimeout(() => {
          P = !0, l.error("[worktree-setup] setup script timed out; cancelling session", {
            sessionId: I,
            timeoutMs: _du
          }), s.cancel(I).catch(H => {
            l.error("[worktree-setup] failed cancelling timed-out session:", H);
          }), $(new Error(`Worktree setup script timed out after ${_du / 1e3}s`));
        }, _du);
      }),
      N = (async () => (await s.execute(y, b, {
        interactive: !1
      }), A))();
    N.catch(() => {});
    const O = await Promise.race([N, M]),
      U = Date.now() - T;
    if (l.info("[worktree-setup] setup script finished", {
      durationMs: U,
      exitCode: O,
      timedOut: P
    }), O === null) {
      const j = "Worktree setup script terminated without an exit code (possibly killed by a signal)";
      return l.error("[worktree-setup] " + j), {
        hadScript: !0,
        scriptFailed: !0,
        scriptError: j,
        scriptOutput: w || void 0
      };
    }
    if (O !== 0) {
      const j = `Worktree setup script failed with exit code ${O}`;
      return l.error("[worktree-setup] " + j), {
        hadScript: !0,
        scriptFailed: !0,
        scriptError: j,
        scriptOutput: w || void 0
      };
    }
    return {
      hadScript: !0,
      scriptFailed: !1
    };
  } catch (T) {
    const I = T instanceof Error ? T.message : String(T);
    return l.error("[worktree-setup] failed executing setup script:", T), {
      hadScript: !0,
      scriptFailed: !0,
      scriptError: I,
      scriptOutput: w || void 0
    };
  } finally {
    if (k !== void 0 && clearTimeout(k), S?.dispose(), y) try {
      await s.disposeSession(y), l.info("[worktree-setup] disposed shell-exec session", {
        sessionId: y
      });
    } catch (T) {
      l.error("[worktree-setup] failed disposing shell-exec session:", T);
    }
  }
}
Qjl(), gL(), cG(), Hl(), pJ(), g_(), AF(), t7(), iAt(), Vg(), dTi(), FB(), ZPe(), LC(), hle(), BT(), IM(), S$(), FO(), E(), _i(), Qc(), Ve(), Ug(), pfs();
var UFx = 60 * 1e3;
function Eio(t) {
  const e = t?.trim();
  if (!(!e || e === "HEAD" || e === "main")) return e;
}
function Iio(t) {
  const e = [],
    n = new Set(),
    i = r => {
      const s = Eio(r);
      !s || n.has(s) || (n.add(s), e.push(s));
    };
  i(t.activeBranchName.value);
  for (const r of t.branches.value) i(r.branchName);
  return e;
}
function jFx(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
var bdu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this.agentId = t, this.header = e, this._onBecameIdle = a, this._onDispose = l, this._refCount = 0, this._disposed = !1, this._pendingForceDispose = !1, this._primaryPullRequestBindingDisposables = new Pt(), this._pullRequestTrackerByRepoPath = new Map(), this._primaryPullRequestState = new aa(Mp.pending()), this._pullRequestStates = new aa([]), this.workspaceFactory = n, this._localAgentPrService = i.localAgentPrService, this._workspaceScmService = i.workspaceScmService, this._workspaceScmViewService = i.workspaceScmViewService, this._workspaceContextService = i.workspaceContextService, this._register(i.workspaceRef), this._composerDataHandle = r, this._agentEnvironment = s, this.submitReadiness = i.submitReadiness, this.pullRequestState = this._primaryPullRequestState, this.pullRequestStates = this._pullRequestStates, this._initializePullRequestTrackers(), this._watchTurnEndForPullRequests();
    const c = new aa(null);
    this.queueController = new ujf(this, c), this.messageController = new djf(this, c), this.planHandler = o;
  }
  get composerDataHandle() {
    if (!this._composerDataHandle) throw new Error(`Cannot access composerDataHandle for disposed LoadedLocalAgent: ${this.agentId}`);
    return this._composerDataHandle;
  }
  get agentEnvironment() {
    if (!this._agentEnvironment) throw new Error(`Cannot access agentEnvironment for disposed LoadedLocalAgent: ${this.agentId}`);
    return this._agentEnvironment;
  }
  hasDiff(t) {
    return this._hasDiffMemo ??= Mx(e => (this._register(On(e)), vt(t))), this._hasDiffMemo();
  }
  startPullRequestStateBurst(t, e) {
    const n = Eio(e);
    n && this._localAgentPrService.startPrBurst(this.agentId, [{
      repoPath: t,
      branchName: n
    }]);
  }
  findBurstTargetForPrUrl(t) {
    const e = t.trim();
    if (e) for (const n of this._pullRequestTrackerByRepoPath.values()) for (const i of n.trackersByBranch.values()) {
      const r = i.mutableTracker.pullRequestState.value;
      if (Mp.isResolved(r) && r.value?.prUrl?.trim() === e) return {
        repoPath: n.repoPath,
        branchName: i.branchName
      };
    }
  }
  refreshPullRequestStateNow(t, e) {
    const n = Eio(e);
    n && this._localAgentPrService.refreshPrStateNow(this.agentId, t, n);
  }
  _disposeBranchTracker(t) {
    x1(t.prState, t.mutableTracker, t.headerPullRequestSync);
  }
  _disposePullRequestTrackerRow(t) {
    const e = Array.from(t.trackersByBranch.values()).flatMap(n => [n.prState, n.mutableTracker, n.headerPullRequestSync]);
    try {
      x1(t.branchesSubscription, ...e);
    } finally {
      t.trackersByBranch.clear();
    }
  }
  _createBranchTracker(t, e) {
    const n = this._localAgentPrService.createHeaderPullRequestSync({
        agentId: this.agentId,
        trackedRepo: t,
        branchName: e
      }),
      i = this._localAgentPrService.createPullRequestStateTracker({
        agentId: this.agentId,
        trackedGitRepo: t,
        headerSync: n,
        branchName: e
      }),
      r = DoI(i),
      s = new I4e([r.pullRequestState], o => Mp.isResolved(o) ? o.value : void 0);
    return {
      branchName: e,
      headerPullRequestSync: n,
      mutableTracker: r,
      prState: s
    };
  }
  _reconcileBranchTrackersForRow(t, e) {
    const n = t.trackersByBranch,
      i = new Set(n.keys()),
      r = [];
    for (const s of e) {
      i.delete(s);
      const o = n.get(s);
      if (o) {
        r.push([s, o]);
        continue;
      }
      r.push([s, this._createBranchTracker(t.trackedGitRepo, s)]);
    }
    for (const s of i) {
      const o = n.get(s);
      o && this._disposeBranchTracker(o);
    }
    n.clear();
    for (const [s, o] of r) n.set(s, o);
  }
  _initializePullRequestTrackers() {
    const t = () => {
        const r = new Map(this._pullRequestTrackerByRepoPath);
        this._pullRequestTrackerByRepoPath = new Map();
        const s = this.header.trackedGitRepos.value;
        if (s.length === 0) {
          for (const o of r.values()) this._disposePullRequestTrackerRow(o);
          r.clear(), this._syncPrimaryPullRequestBinding();
          return;
        }
        for (const o of s) {
          const a = r.get(o.repoPath);
          if (a && a.trackedGitRepo === o) {
            r.delete(o.repoPath), this._reconcileBranchTrackersForRow(a, Iio(o)), this._pullRequestTrackerByRepoPath.set(o.repoPath, a);
            continue;
          }
          a && (r.delete(o.repoPath), this._disposePullRequestTrackerRow(a));
          const l = {
            repoPath: o.repoPath,
            trackedGitRepo: o,
            trackersByBranch: new Map(),
            branchesSubscription: this._subscribeRowBranches(o)
          };
          this._reconcileBranchTrackersForRow(l, Iio(o)), this._pullRequestTrackerByRepoPath.set(o.repoPath, l);
        }
        for (const o of r.values()) this._disposePullRequestTrackerRow(o);
        this._syncPrimaryPullRequestBinding();
      },
      e = this._workspaceScmService,
      n = this._workspaceContextService,
      i = this._workspaceScmViewService;
    this._register(e.onDidAddRepository(t)), this._register(e.onDidRemoveRepository(t)), this._register(e.onDidUpdateRepository(t)), this._register(this.header.trackedGitRepos.onChange(t)), this._register(n.onDidChangeWorkspaceFolders(() => {
      this._syncPrimaryPullRequestBinding();
    })), t(), this._register(eh(r => {
      i.activeRepository.read(r), this._syncPrimaryPullRequestBinding();
    }));
  }
  _watchTurnEndForPullRequests() {
    let t = this.header.status.value === "in_progress";
    this._register(this.header.status.onChange(e => {
      if (e === "in_progress") {
        t = !0;
        return;
      }
      !t || e !== "done" && e !== "error" || (t = !1, queueMicrotask(() => {
        if (!this._disposed) for (const n of this._pullRequestTrackerByRepoPath.values()) {
          const i = this._activeBranchTracker(n)?.headerPullRequestSync,
            r = Mp.isResolved(i?.value) ? i.value.value : void 0;
          i && !r && i.revalidate();
        }
      }));
    }));
  }
  _subscribeRowBranches(t) {
    let e = Iio(t);
    const n = () => {
        const s = this._pullRequestTrackerByRepoPath.get(t.repoPath);
        if (!s || s.trackedGitRepo !== t) return;
        const o = Iio(t);
        jFx(e, o) || (e = o, this._reconcileBranchTrackersForRow(s, o)), this._syncPrimaryPullRequestBinding();
      },
      i = t.branches.onChange(n),
      r = t.activeBranchName.onChange(n);
    return {
      dispose: () => {
        i.dispose(), r.dispose();
      }
    };
  }
  _resolvePrimaryRepoPath(t) {
    if (t.length <= 1) return t[0];
    const e = this._getWorkspaceRootGitRepositories(),
      n = this._workspaceScmViewService?.activeRepository.get();
    if (n !== void 0) {
      const i = n.provider.rootUri;
      if (i) {
        const r = this._trackedRepoPathMatchingScmRoot(t, i);
        if (r !== void 0) return r;
      }
    }
    return this._workspaceFolderOrderFallbackRepoPath(t, e);
  }
  _isGitScmRepository(t) {
    return t.provider.contextValue === "git";
  }
  _getWorkspaceRootGitRepositories() {
    const t = [],
      e = this._workspaceContextService,
      n = this._workspaceScmService;
    if (!e || !n) return t;
    const i = new Set();
    for (const r of e.getWorkspace().folders) {
      const s = n.getRepository(r.uri);
      !s || !this._isGitScmRepository(s) || !s.provider.rootUri || i.has(s.id) || (i.add(s.id), t.push(s));
    }
    return t;
  }
  _trackedRepoPathMatchingScmRoot(t, e) {
    for (const n of t) if (n === e.fsPath) return n;
  }
  _workspaceFolderOrderFallbackRepoPath(t, e) {
    for (const n of e) {
      const i = n.provider.rootUri;
      if (!i) continue;
      const r = this._trackedRepoPathMatchingScmRoot(t, i);
      if (r !== void 0) return r;
    }
    return t[0];
  }
  _resolvePrimaryBranchTracker(t) {
    const e = this._activeBranchTracker(t);
    if (e) return e;
    for (const n of t.trackersByBranch.values()) return n;
  }
  _activeBranchTracker(t) {
    const e = Eio(t.trackedGitRepo.activeBranchName.value);
    return e ? t.trackersByBranch.get(e) : void 0;
  }
  _updatePullRequestStatesList(t) {
    const e = [];
    for (const n of this._pullRequestTrackerByRepoPath.values()) for (const i of n.trackersByBranch.values()) e.push({
      repoPath: n.repoPath,
      repoUrl: n.trackedGitRepo.repoUrl.value,
      branchName: i.branchName,
      pullRequestState: i.mutableTracker.pullRequestState
    });
    this._pullRequestStates.set(t === void 0 ? e : [...e.filter(n => n.repoPath === t), ...e.filter(n => n.repoPath !== t)]);
  }
  _syncPrimaryPullRequestBinding() {
    if (this._disposed) return;
    this._primaryPullRequestBindingDisposables.clear();
    const t = this.header.trackedGitRepos.value.map(o => o.repoPath);
    if (t.length === 0) {
      this._primaryPullRequestState.set(Mp.resolved(void 0)), this.header.prUrl.set(void 0), this._updatePullRequestStatesList(void 0);
      return;
    }
    const e = this._resolvePrimaryRepoPath(t),
      n = this._pullRequestTrackerByRepoPath.get(e) ?? this._pullRequestTrackerByRepoPath.get(t[0]);
    if (!n) {
      this._primaryPullRequestState.set(Mp.resolved(void 0)), this.header.prUrl.set(void 0), this._updatePullRequestStatesList(void 0);
      return;
    }
    this._updatePullRequestStatesList(n.repoPath);
    const i = this._resolvePrimaryBranchTracker(n);
    if (!i) {
      this._primaryPullRequestState.set(Mp.resolved(void 0)), this.header.prUrl.set(void 0);
      return;
    }
    const {
        mutableTracker: r
      } = i,
      s = () => {
        const o = r.pullRequestState.value;
        Mp.isResolved(o) && this.header.prUrl.set(o.value?.prUrl?.trim() ?? void 0);
      };
    s(), this._primaryPullRequestState.set(r.pullRequestState.value), this._primaryPullRequestBindingDisposables.add(r.pullRequestState.onChange(o => {
      this._primaryPullRequestState.set(o), s();
    }));
  }
  getRepoPullRequestState(t) {
    const e = this._pullRequestTrackerByRepoPath.get(t);
    if (e) return this._resolvePrimaryBranchTracker(e)?.prState;
  }
  getRepoPullRequestEntries(t) {
    return this._pullRequestStates.value.filter(e => e.repoPath === t);
  }
  get isDisposed() {
    return this._disposed;
  }
  get isPendingDisposal() {
    return this._pendingForceDispose && !this._disposed;
  }
  get hasActiveReferences() {
    return this._refCount > 0;
  }
  createRef() {
    if (this._disposed) throw new Error(`Cannot create ref to disposed LoadedLocalAgent: ${this.agentId}`);
    if (this._pendingForceDispose) throw new Error(`Cannot create ref to pending-disposal LoadedLocalAgent: ${this.agentId}`);
    this._disposeTimeoutId !== void 0 && (clearTimeout(this._disposeTimeoutId), this._disposeTimeoutId = void 0), this._refCount++;
    let t = !1;
    return {
      dispose: () => {
        if (!t && (t = !0, this._refCount--, this._refCount <= 0)) {
          if (this._pendingForceDispose) {
            this.dispose();
            return;
          }
          this._scheduleDispose(), this._onBecameIdle(this.agentId);
        }
      }
    };
  }
  _scheduleDispose() {
    this._disposed || this._disposeTimeoutId !== void 0 || (this._disposeTimeoutId = setTimeout(() => {
      this._disposeTimeoutId = void 0, this._refCount <= 0 && this.dispose();
    }, UFx));
  }
  forceDispose() {
    if (this._refCount > 0 && !this._disposed) {
      this._pendingForceDispose = !0;
      return;
    }
    this.dispose();
  }
  dispose() {
    if (!this._disposed) {
      this._disposed = !0, this._disposeTimeoutId !== void 0 && (clearTimeout(this._disposeTimeoutId), this._disposeTimeoutId = void 0), this.messageController.dismissBranchMismatch(), this.messageController.dispose(), this._primaryPullRequestBindingDisposables.dispose();
      for (const t of this._pullRequestTrackerByRepoPath.values()) this._disposePullRequestTrackerRow(t);
      this._pullRequestTrackerByRepoPath.clear(), x1(this._agentEnvironment, this.planHandler), this._onDispose(this.agentId), super.dispose(), this._composerDataHandle = void 0, this._agentEnvironment = void 0, this._workspaceScmService = void 0, this._workspaceScmViewService = void 0, this._workspaceContextService = void 0;
    }
  }
};
yjf(), XKt(), YKt(), E(), qt(), Ve(), Pm(), y_(), AF(), Eie(), zd();
var ydu = class {
  constructor(t) {
    this.options = t, this.store = new Pt(), this.trackedPlans = new Map(), this.onDidPlanChangeEmitter = this.store.add(new Ze()), this.store.add(this.getComposerPlanService().onDidPlanUpdate(({
      planId: e
    }) => {
      this.handlePlanUpdate(e);
    }));
  }
  dispose() {
    const t = Array.from(this.trackedPlans.values()).flatMap(e => [e.modelDisposables, e.contentEmitter]);
    try {
      x1(...t, this.store);
    } finally {
      this.trackedPlans.clear();
    }
  }
  async getLatestPlan() {
    const t = await this.getComposerPlanService().getLatestPlanEntryForComposer(this.options.agentId);
    return t ? this.toPlanSnapshot(t) : void 0;
  }
  async getPlanForUri(t) {
    const e = this.getComposerPlanService(),
      n = await e.resolveCurrentUri(t),
      i = await e.getRegistryEntry(n);
    return i ? this.toPlanSnapshot(i) : void 0;
  }
  async toPlanSnapshot(t) {
    await this.ensureTrackedPlan(t.id);
    const e = await this.getComposerPlanService().getPlanById(t.id).catch(() => {});
    return {
      planId: t.id,
      title: t.name || "Plan",
      overview: e?.overview,
      readonly: !1
    };
  }
  onDidPlanChange(t) {
    return this.onDidPlanChangeEmitter.event(t);
  }
  async getPlanBuildStatus(t) {
    return this.getComposerPlanService().getPlanBuildStatusById(t);
  }
  async getPlanDerivedStatus(t) {
    return this.getComposerPlanService().getPlanDerivedStatusById(t);
  }
  onDidPlanContentChange(t, e) {
    const n = this.getOrCreateTrackedPlan(t);
    return this.ensureTrackedPlan(t).catch(i => {
      console.error("[LocalAgentPlanHandler] Failed to track plan content:", i);
    }), n.contentEmitter.event(e);
  }
  async getPlanContent(t) {
    return (await this.ensureTrackedPlan(t))?.modelRef?.object.textEditorModel.getValue();
  }
  async setPlanContent(t, e) {
    const i = (await this.ensureTrackedPlan(t))?.modelRef?.object.textEditorModel;
    !i || i.getValue() === e || i.setValue(e);
  }
  async createPlanContentModelReference(t) {
    const e = await this.resolvePlanUri(t);
    if (e) return {
      uri: e,
      modelRef: await this.getTextModelService().createModelReference(e)
    };
  }
  async savePlanContent(t) {
    const e = await this.ensureTrackedPlan(t);
    if (!e?.uri) throw new Error(`LocalAgentPlanHandler.savePlanContent: plan not available for ${t}`);
    let n;
    try {
      n = await AG(this.options.workspaceFactory, Oc.Files);
    } catch (r) {
      throw new Error(`LocalAgentPlanHandler.savePlanContent: workspace not available for ${t}`, {
        cause: r
      });
    }
    const i = this.getComposerPlanService();
    i.isPlanBeingStreamed(e.uri) ? await i.savePlanModel(e.uri) : await n.instantiationService.invokeFunction(s => s.get(lv)).save(e.uri, {
      force: !0
    }), this.onDidPlanChangeEmitter.fire({
      planId: t
    });
  }
  async executePlan(t, e, n) {
    if (e === void 0 && !n) {
      await this.getComposerPlanService().acceptPlanById(t);
      return;
    }
    const i = {
      ...(e !== void 0 ? {
        unifiedMode: e
      } : {}),
      ...(n !== void 0 ? {
        skipSubmission: n
      } : {})
    };
    await this.getComposerPlanService().acceptPlanById(t, {
      ...i
    });
  }
  getOrCreateTrackedPlan(t) {
    const e = this.trackedPlans.get(t);
    if (e) return e;
    const n = {
      contentEmitter: new Ze(),
      modelDisposables: new Pt()
    };
    return this.trackedPlans.set(t, n), n;
  }
  async handlePlanUpdate(t) {
    (await this.isPlanRelevant(t)) && (await this.ensureTrackedPlan(t), this.onDidPlanChangeEmitter.fire({
      planId: t
    }));
  }
  async isPlanRelevant(t) {
    return this.trackedPlans.has(t) ? !0 : (await this.getComposerPlanService().getLatestPlanEntryForComposer(this.options.agentId))?.id === t;
  }
  async ensureTrackedPlan(t) {
    const e = this.getOrCreateTrackedPlan(t);
    if (e.ensurePromise) return await e.ensurePromise, e.modelRef ? e : void 0;
    const n = this.doEnsureTrackedPlan(t, e);
    e.ensurePromise = n;
    try {
      await n;
    } finally {
      e.ensurePromise === n && (e.ensurePromise = void 0);
    }
    return e.modelRef ? e : void 0;
  }
  async doEnsureTrackedPlan(t, e) {
    const n = await this.resolvePlanUri(t);
    if (!n) {
      e.modelDisposables.clear(), e.modelRef = void 0, e.uri = void 0;
      return;
    }
    if (e.modelRef && e.uri?.toString() === n.toString()) return;
    e.modelDisposables.clear(), e.modelRef = void 0, e.uri = void 0;
    const i = await this.getTextModelService().createModelReference(n);
    if (e.modelDisposables.isDisposed) {
      i.dispose();
      return;
    }
    e.modelRef = i, e.uri = n, e.modelDisposables.add(i), e.modelDisposables.add(i.object.textEditorModel.onDidChangeContent(() => {
      e.contentEmitter.fire(i.object.textEditorModel.getValue());
    }));
  }
  async resolvePlanUri(t) {
    return (await this.getComposerPlanService().getRegistryEntryById(t))?.uri;
  }
  getComposerPlanService() {
    const t = this.options.workspaceFactory.workspace.value;
    if (!t) throw new Error(`LocalAgentPlanHandler: workspace not available for ${this.options.agentId}`);
    return bV(t, z4);
  }
  getTextModelService() {
    const t = this.options.workspaceFactory.workspace.value;
    if (!t) throw new Error(`LocalAgentPlanHandler: workspace not available for ${this.options.agentId}`);
    return bV(t, zh);
  }
};
Rs(), ur(), Iie(), dPn(), RYt(), Ype(), uI(), ju(), og(), _a(), Cxi(), O$f(), E(), S$();
function $Fx(t) {
  const {
      handle: e,
      registry: n,
      blobStore: i,
      instantiationService: r,
      selectedContextService: s,
      structuredLogService: o,
      createHandleRef: a = _ => new WeakRef(_)
    } = t,
    l = e.composerId,
    c = a(e),
    u = () => {
      const _ = c.deref();
      if (!(_ === void 0 || n.getHandleIfLoaded(l) !== _)) return _;
    };
  let d;
  const h = () => {
      if (d === void 0) {
        const _ = u();
        if (_ === void 0) return Promise.resolve(void 0);
        const b = (async () => {
          const y = _.data.conversationState;
          if (!y || y.turns.length === 0) return;
          const S = {
              ..._.data.conversationMap
            },
            k = [..._.data.fullConversationHeadersOnly],
            w = new Set();
          for (const [I, A] of Object.entries(S)) A?.isPlaceholder === !0 && w.add(I);
          return {
            hydration: await Hpe({
              conversationState: y,
              blobStore: i,
              instantiationService: r,
              selectedContextService: s,
              structuredLogService: o,
              existingConversationMap: S,
              existingConversationHeaders: k,
              enableLazyStepLoading: !0,
              skipLeadingTurns: utt(_.data.subagentInfo?.sideChatSeedTurnCount, y.turns.length)
            }),
            snapshotPlaceholderIds: w
          };
        })();
        d = b, b.catch(() => {
          d === b && (d = void 0);
        });
      }
      return d;
    },
    p = new Map(),
    f = (_, b) => {
      let y = p.get(b);
      return y === void 0 && (y = (async () => {
        const S = _.hydration.conversationHeaders.find(w => w.serverBubbleId === b);
        if (!S) return;
        const k = _.hydration.conversationMap[S.bubbleId];
        return k !== void 0 && k.isPlaceholder !== !0 ? k : _.hydration.resolvePlaceholder(S.bubbleId);
      })(), p.set(b, y)), y;
    },
    g = new Map();
  return _ => {
    let b = g.get(_);
    return b === void 0 && (b = (async () => {
      const y = await h();
      if (!y) return;
      if (y.snapshotPlaceholderIds.has(_)) return y.hydration.resolvePlaceholder(_);
      const S = u();
      if (S === void 0) return;
      const w = S.data.fullConversationHeadersOnly.find(I => I.bubbleId === _)?.serverBubbleId;
      if (w === void 0 || w.length === 0) return;
      const T = await f(y, w);
      return !T || T.bubbleId === _ ? T : {
        ...T,
        bubbleId: _,
        isPlaceholder: !1
      };
    })(), g.set(_, b), b.catch(() => {
      g.get(_) === b && g.delete(_);
    })), b;
  };
}
Su(), mAn(), Tul(), za(), MO(), _2n(), j1(), rp(), Gpe(), bs(), qf(), a2n(), If(), ao(), Gs(), Gu(), wu(), $Et(), Dms(), E();
function HFx(t) {
  const e = [];
  for (const n of t.additionalBranches) n.branchName && e.push({
    repoPath: n.repoPath,
    branchName: n.branchName
  });
  if (t.mode === "snapshot") {
    const n = t.snapshotTarget;
    return {
      kind: "snapshot",
      ...(n ? {
        snapshotTarget: n
      } : {}),
      additionalBranches: e.filter(i => n === void 0 || i.repoPath !== n.repoPath || i.branchName !== n.branchName)
    };
  }
  return t.isMultiRepo ? {
    kind: "committed",
    branches: e.map(n => ({
      repoPath: n.repoPath || void 0,
      branchName: n.branchName
    }))
  } : {
    kind: "committed",
    branches: t.snapshotTarget ? [{
      repoPath: void 0,
      branchName: t.snapshotTarget.branchName
    }] : []
  };
}
async function Pny(t, e, n) {
  for (const i of e) await Ffe({
    direction: "toCloud",
    operation: "ensure_branch_pushed",
    observer: n,
    execute: () => t.ensureCurrentBranchPushed({
      ...(i.repoPath !== void 0 ? {
        cwd: i.repoPath
      } : {}),
      branchName: i.branchName,
      remoteName: "origin",
      forcePush: !1
    })
  });
}
async function WFx(t) {
  switch (t.plan.kind) {
    case "committed":
      await Pny(t.checkoutProvider, t.plan.branches, t.observer);
      return;
    case "snapshot":
      {
        const e = await Ffe({
          direction: "toCloud",
          operation: "snapshot_and_push",
          observer: t.observer,
          execute: () => t.checkoutProvider.snapshotAndPushCurrentBranch({
            remoteName: "origin",
            branchPrefix: t.branchPrefix,
            stashLocalChangesAfterPush: !0,
            stashMessage: `Cursor: moved local changes to cloud agent (source agent ${t.sourceAgentId})`
          })
        });
        return await Pny(t.checkoutProvider, t.plan.additionalBranches, t.observer), e;
      }
    default:
      return t.plan;
  }
}
IZl(), Wze(), eme();
var Mny = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  Dny = t => {
    throw TypeError(t);
  },
  TH = (t, e) => (n, i) => e(n, i, t),
  yNe = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && Dny("Object expected");
      var i, r;
      n && (i = e[Mny("asyncDispose")]), i === void 0 && (i = e[Mny("dispose")], n && (r = i)), typeof i != "function" && Dny("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  aft = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  };
function GFx(t) {
  return typeof t.name == "string" && !t.isArchived && !t.isDraft && !t.isEphemeral && !mG(t);
}
function xio(t) {
  return t.lastUpdatedAt ?? t.createdAt ?? 0;
}
var qFx = "cursorAgentHost.experimentalHostOwnedSessionStorage",
  zFx = "CURSOR_AGENT_HOST_OWNED_SESSION_STORAGE",
  VFx = "cursor_agent_host_owned_session_storage";
function Sdu(t) {
  return {
    conversationState: q2i(t.data.conversationState),
    bubbleCount: t.data.fullConversationHeadersOnly.length
  };
}
function Nny(t) {
  return t.draftId !== void 0 && t.draftId !== uh;
}
function kdu(t) {
  return t.lastUpdatedAt.value ?? t.createdAt ?? 0;
}
function Lny(t, e) {
  const n = e.lastUpdatedAt.value - t.lastUpdatedAt.value;
  return n !== 0 ? n : e.createdAt - t.createdAt;
}
var Ony = 5e3,
  KFx = 5 * 6e4;
function YFx(t, e) {
  return {
    onIdle: () => t(),
    onDispose: n => e(n)
  };
}
function BWn(t) {
  if (t?.length) return t.map(e => ({
    repoPath: e.repoPath,
    branches: e.branches.map(n => ({
      branchName: n.branchName,
      lastInteractionAt: n.lastInteractionAt
    }))
  }));
}
async function XFx(t, e, n) {
  const i = t.data,
    r = i.fullConversationHeadersOnly.findIndex(_ => _.bubbleId === n);
  if (r === -1) throw new Error(`Cannot fork after unknown message: ${n}`);
  const s = i.fullConversationHeadersOnly[r];
  if (!s || s.type !== qr.AI) throw new Error(`Cannot fork after non-assistant message: ${n}`);
  const o = i.fullConversationHeadersOnly.slice(0, r + 1),
    a = BPf(o),
    l = r === i.fullConversationHeadersOnly.length - 1,
    c = l ? i.conversationState : void 0,
    u = l ? void 0 : i.fullConversationHeadersOnly.slice(r + 1).find(_ => _.type === qr.HUMAN);
  if (!l && !u) throw new Error(`Cannot fork after message without a following human checkpoint: ${n}`);
  const d = u ? [...a, u.bubbleId] : a,
    h = await e.peekBubblesByIds(t, d);
  if (!h.get(n)) throw new Error(`Cannot fork after missing message: ${n}`);
  const f = {};
  for (const _ of a) {
    const b = h.get(_);
    b && (f[_] = b);
  }
  const g = u ? h.get(u.bubbleId)?.conversationState : c;
  if (!g?.turns.length) throw new Error(`Cannot fork after message without checkpoint state: ${n}`);
  return {
    ...i,
    createdFromBackgroundAgent: void 0,
    continuedLocallyFromBackgroundAgentBcIds: void 0,
    createdFromLocalScheduledTask: void 0,
    status: "completed",
    abortReason: void 0,
    unfinishedRunAt: void 0,
    connectionState: void 0,
    reconnectTrigger: void 0,
    chatGenerationUUID: void 0,
    latestChatGenerationUUID: void 0,
    latestEventId: void 0,
    manualSummarization: void 0,
    isContinuationInProgress: !1,
    generatingBubbleIds: [],
    queueItems: [],
    realTimeSteeringPendingState: void 0,
    selectedQueueItemId: void 0,
    inputEditSession: void 0,
    editingQueueItemId: void 0,
    editingQueueItemGeneration: void 0,
    editingQueueItemSnapshot: void 0,
    currentBubbleId: void 0,
    editingBubbleId: void 0,
    selectedBubbleId: void 0,
    lastFocusedBubbleId: void 0,
    lastReadAtMs: void 0,
    latestCheckpointId: void 0,
    ensureMessageVisibleTrigger: void 0,
    latestConversationSummary: void 0,
    fullConversationHeadersOnly: o,
    conversationMap: f,
    conversationState: g,
    subagentComposerIds: [],
    hasInteractiveChildInboxActivity: void 0,
    text: "",
    richText: "",
    context: Ly()
  };
}
function Aio(t, e) {
  return {
    type: "existing",
    environment: Tdu(t, e)
  };
}
function wer(t) {
  return DTt(t, {
    trimTrailingSlashes: !0,
    lowercaseDriveLetter: !0,
    emptyPathFallback: "/"
  });
}
function QFx(t, e) {
  const n = wer(e);
  return wer(t.path) === n || wer(t.fsPath) === n;
}
function wdu(t, e) {
  return e ? e.scheme === Mt.vscodeRemote ? t.scheme === Mt.vscodeRemote && t.authority === e.authority : t.scheme !== Mt.vscodeRemote : !0;
}
function ZFx(t, e) {
  return e ? t.length === 0 ? e.scheme !== Mt.vscodeRemote : t.some(n => wdu(n, e)) : !0;
}
function JFx(t) {
  if (t) try {
    return st.parse(t);
  } catch {
    return;
  }
}
function e4x(t) {
  const e = (t.paths ?? []).map(i => i.uri),
    n = JFx(t.folderUri);
  return n && e.push(n), e;
}
function Cdu(t, e) {
  if (e?.scheme === Mt.vscodeRemote) {
    const n = t.replace(/\\/g, "/");
    return st.from({
      scheme: Mt.vscodeRemote,
      authority: e.authority,
      path: n.startsWith("/") ? n : `/${n}`
    });
  }
  return st.file(t);
}
function Fny(t) {
  return Kl(t) ? t.uri : void 0;
}
function t4x(t, e, n) {
  const i = wer(t),
    r = Fny(n);
  for (const s of e.getAllMetadata()) {
    const o = e4x(s),
      a = o.find(c => QFx(c, i) && wdu(c, r));
    if (a) return a;
    if (s.trackedGitRepos.some(c => wer(c.repoPath) === i) && ZFx(o, r)) return Cdu(t, o.find(c => wdu(c, r)) ?? r);
  }
  return Cdu(t, r);
}
function Bny(t, e) {
  if (!(t?.type !== "worktree" || t.retentionPolicy === "permanent")) {
    if (t.sourceEnvironment) return t.sourceEnvironment;
    if (typeof t.sourceRepoRootPath == "string" && t.sourceRepoRootPath.length > 0) return IPi(t4x(t.sourceRepoRootPath, e, t.environment), e);
  }
}
function Tdu(t, e) {
  return Bny(t.agentLocation, e) ?? t.workspaceIdentifier;
}
function n4x(t, e) {
  const n = t.agentLocation;
  return n?.type === "worktree" && n.retentionPolicy !== "permanent" ? {
    workspaceIdentifier: t.workspaceIdentifier,
    agentLocation: {
      ...n,
      sourceEnvironment: e
    }
  } : {
    workspaceIdentifier: e,
    agentLocation: n?.type === "local" ? {
      ...n,
      environment: e
    } : n
  };
}
function i4x(t, e) {
  const n = ({
    agentLocation: i
  }) => i?.type === "worktree" ? i.sourceEnvironment?.id : i?.type === "local" ? i.environment.id : void 0;
  return t.workspaceIdentifier.id !== e.workspaceIdentifier.id || n(t) !== n(e);
}
function Edu(t, e, n) {
  return Bny(n?.location ?? t.location?.value, e) ?? n?.workspaceIdentifier ?? t.environment.value;
}
function Cer(t, e, n) {
  return {
    id: xi(),
    timestamp: Date.now(),
    destination: t,
    location: e,
    reason: n
  };
}