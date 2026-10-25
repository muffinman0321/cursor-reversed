var aFx = class {
  constructor(t) {
    this.params = t, this.unsupported = async () => {
      throw new oft("direct mutation");
    }, this.workspace = new aa(void 0), this.workspaceReferenceDisposable = new ei(), this.disposed = !1, this.pullRequestState = new aa(Mp.resolved(void 0)), this.pullRequestStates = new aa([]), this.connected = new aa(!0), this.workspaceIdentifier = t.workspaceIdentifier, this.workspaceFactory = {
      load: () => this.loadWorkspace(),
      workspace: this.workspace
    }, this.agentEnvironment = t.createAgentEnvironment(this.workspaceFactory), this.composerDataHandle = t.composerDataHandle;
  }
  get header() {
    return this.params.header;
  }
  get stableId() {
    return this.params.stableId;
  }
  get isDisposed() {
    return this.disposed;
  }
  async ensureConversationBodies(t) {}
  loadWorkspace() {
    if (this.disposed) return Promise.reject(new Error(`Cannot load workspace for disposed Claude Code session: ${this.header.id}`));
    const t = this.workspace.value;
    if (t !== void 0) return Promise.resolve(t);
    const e = this.workspaceLoad;
    if (e !== void 0) return e.p;
    const n = new df();
    return this.workspaceLoad = n, this.params.workspaceCollectionService.createWorkspaceReference(this.workspaceIdentifier, Oc.Unknown).then(i => {
      if (this.workspaceLoad !== n) {
        i.dispose();
        return;
      }
      this.workspaceReferenceDisposable.value = i, this.workspaceLoad = void 0;
      const r = i.object;
      this.workspace.set(r), n.complete(r);
    }).catch(i => {
      this.workspaceLoad === n && (this.workspaceLoad = void 0, n.error(i));
    }), n.p;
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = !0;
    const t = this.workspaceLoad;
    this.workspaceLoad = void 0, t?.error(new Error(`Cannot load workspace for disposed Claude Code session: ${this.header.id}`));
    try {
      x1(this.agentEnvironment, this.workspaceReferenceDisposable);
    } finally {
      this.workspace.set(void 0);
    }
  }
  [Symbol.dispose]() {
    this.dispose();
  }
  async submitMessage(t, e) {
    return this.params.submitMessage(t, e);
  }
  getQueueItems() {
    return [];
  }
  removeFromQueue(t) {
    return this.unsupported();
  }
  updateQueueItem(t, e) {
    return this.unsupported();
  }
  setQueueItemEditing(t, e) {
    return this.unsupported();
  }
  submitQueueItemNow(t) {
    return this.unsupported();
  }
  isQueueSteeringAvailable() {
    return !1;
  }
  promoteQueueItemToSteer(t) {
    return Promise.resolve(!1);
  }
  reorderQueue(t, e, n) {}
  async getLatestPlan() {}
  async getPlanForUri(t) {}
  onDidPlanChange(t) {
    return {
      dispose() {}
    };
  }
  getPlanBuildStatus(t) {
    return this.unsupported();
  }
  getPlanDerivedStatus(t) {
    return this.unsupported();
  }
  onDidPlanContentChange(t, e) {
    return {
      dispose() {}
    };
  }
  async getPlanContent(t) {}
  setPlanContent(t, e) {
    return this.unsupported();
  }
  async createPlanContentModelReference(t) {}
  savePlanContent(t) {
    return this.unsupported();
  }
  executePlan(t) {
    return this.unsupported();
  }
  restoreToCheckpoint(t) {
    return this.unsupported();
  }
  hasDiff() {
    return !1;
  }
  savePendingQuestionnaireDraft(t, e) {}
  async submitPendingQuestionnaire(t, e) {
    return !1;
  }
  async skipPendingQuestionnaire(t) {}
  abortChat() {}
  async triggerReconnect() {}
  async resume() {}
  startPullRequestStateBurst(t, e) {}
  refreshPullRequestStateNow(t, e) {}
  getPullRequestEntriesForRepoPath(t) {
    return [];
  }
  unlinkAssociatedBranch(t, e) {}
  linkAssociatedBranch(t, e) {}
};
function lFx(t) {
  return {
    conversationState: t.conversationState.clone(),
    blobStore: t.blobStore,
    conversationMap: Object.fromEntries(Object.entries(t.conversationMap).map(([e, n]) => [e, cFx(n)])),
    fullConversationHeadersOnly: t.fullConversationHeadersOnly.map(e => ({
      ...e,
      grouping: e.grouping ? {
        ...e.grouping
      } : void 0
    })),
    todos: structuredClone(t.todos)
  };
}
function cFx(t) {
  const {
    conversationState: e,
    ...n
  } = t;
  return {
    ...n,
    conversationState: e.clone()
  };
}
function uFx(t, e, n) {
  const i = wF(n, t.id),
    r = Gzt(i);
  return bny(r, t, e), r;
}
function bny(t, e, n) {
  t.setData("name", e.name.value), t.setData("status", "completed"), t.setData("conversationState", n.conversationState), t.setData("conversationMap", n.conversationMap), t.setData("fullConversationHeadersOnly", n.fullConversationHeadersOnly), t.setData("todos", n.todos);
}
var yny = VkC(t => t.lastUpdatedAt.value);
function Sny(t) {
  return t instanceof Error && aM(t) === 1;
}
function kny(t) {
  return t instanceof yPt || t instanceof hdu;
}
function dFx(t) {
  switch (t) {
    case "missing_cwd":
    case "cwd_beyond_head_limit":
    case "missing_session_id":
    case "no_visible_content":
      return "debug";
    case "head_read_error":
    case "head_parse_error":
      return "warn";
    default:
      return t;
  }
}
function ker(t) {
  return t instanceof d7e ? {
    errorKind: "claude_code_read_error",
    readErrorCode: t.code
  } : t instanceof Error ? {
    errorKind: t.name
  } : {
    errorKind: "non_error"
  };
}
Eds(), oS(), E(), TE(), Ef(), Szt(), _i(), Gd(), Xn(), bi(), qt(), Ve(), Ri(), ta(), mp(), Xi(), S_(), wr(), qx(), $B(), Ale(), Yi(), mY(), Sn(), HD(), er(), jm(), fs(), y_(), zp(), ds(), PM(), TFe(), vb(), tJv(), oS(), i1(), Ug(), Nkl(), AUf(), E(), Sn();
function wny(t, e) {
  if (!t || t.id === "empty-window" || "uri" in t || "configPath" in t) return t;
  const n = e.getMetadataById(t.id);
  if (n?.folderUri) return {
    id: t.id,
    uri: st.parse(n.folderUri)
  };
  if (n?.configPath) return {
    id: t.id,
    configPath: st.parse(n.configPath)
  };
  const i = e.getProjectWorkspaceIdentifier?.();
  return i && "uri" in i ? {
    id: t.id,
    uri: i.uri
  } : i && "configPath" in i ? {
    id: t.id,
    configPath: i.configPath
  } : t;
}
Zms(), Eie(), cVe(), E(), bi(), Rps(), $Et(), Dms(), y2i();
async function Ffe(t) {
  const e = t.observer;
  if (e === void 0) return t.execute();
  const n = performance.now(),
    i = r => {
      const s = {
        direction: t.direction,
        operation: t.operation,
        outcome: r,
        durationMs: Math.max(0, Math.round(performance.now() - n))
      };
      try {
        e(s);
      } catch {}
    };
  try {
    const r = await t.execute();
    return i("completed"), r;
  } catch (r) {
    throw i(Ra(r) ? "cancelled" : "error"), r;
  }
}
function mdu(t) {
  return `${t.repoPath}\0${t.branchName ?? ""}`;
}
function fdu(t) {
  if (t.prMerged !== !0) return;
  const e = n1(t.defaultBranch);
  if (!(!e || e === t.requestedBranch || !j5f(t.error))) return e;
}
function hFx(t) {
  const e = [],
    n = new Set();
  for (const i of Q2i(t)) n.has(i.repoPath) || (n.add(i.repoPath), e.push(i));
  return e;
}
function pFx(t) {
  const e = new Set(t.checkoutTargets.map(i => mdu({
      repoPath: i.repoPath,
      branchName: n1(i.branchName)
    }))),
    n = t.checkoutTargets.length > 0;
  return t.branchImportTargets.filter(i => {
    const r = n1(i.branchName);
    return !(n ? e.has(mdu({
      repoPath: i.repoPath,
      branchName: r
    })) : r !== void 0 && r === t.checkoutBranchName);
  });
}
async function Cny(t, e, n) {
  const i = n1(e.branchName);
  if (!i) return;
  const r = s => Ffe({
    direction: "toLocal",
    operation: "fetch_import_branch",
    observer: n,
    execute: () => t.fetchRemoteBranchToLocal({
      repoPath: e.repoPath,
      branchName: s
    })
  });
  try {
    return await r(i), i;
  } catch (s) {
    const o = fdu({
      requestedBranch: i,
      prMerged: e.prMerged,
      defaultBranch: e.defaultBranch,
      error: s
    });
    if (!o) throw s;
    return await r(o), o;
  }
}
async function Tny(t, e) {
  const n = e.commitSha ? await t.checkoutLocalBranchAtCommit({
    repoPath: e.repoPath,
    branchName: e.branchName,
    commitSha: e.commitSha
  }) : void 0;
  if (n) return n;
  try {
    return await t.fetchRemoteBranchToLocal({
      repoPath: e.repoPath,
      branchName: e.branchName
    }), await t.checkoutLocalBranch({
      repoPath: e.repoPath,
      branchName: e.branchName
    }), {
      kind: "branch",
      branchName: e.branchName
    };
  } catch (i) {
    if (!Aps(i)) throw i;
  }
  try {
    return await t.checkoutLocalBranch({
      repoPath: e.repoPath,
      branchName: e.branchName
    }), {
      kind: "branch",
      branchName: e.branchName
    };
  } catch (i) {
    if (!Aps(i)) throw i;
  }
  throw new Error(`Cannot pull cloud branch "${e.branchName}": no matching remote branch found`);
}
async function mFx(t) {
  const e = [],
    n = [],
    i = new Set();
  for (const r of t.targets) {
    let s;
    try {
      s = await Cny(t.fetcher, r, t.observer);
    } catch (a) {
      n.push(Q2n(a));
      continue;
    }
    if (!s) continue;
    const o = mdu({
      repoPath: r.repoPath,
      branchName: s
    });
    i.has(o) || (i.add(o), e.push({
      repoPath: r.repoPath,
      branchName: s
    }));
  }
  return {
    importedBranches: e,
    failureCategories: n
  };
}
E(), Su(), fW();
var fFx = "glass_agentic_migration_reconcile",
  Eny = {
    git_diverged_no_ff: "the local branch has diverged from the agent's version",
    git_fetch_rejected_non_ff: "git refused a non-fast-forward ref update",
    git_remote_branch_missing: "the branch was not found on the remote",
    git_dirty_working_tree: "uncommitted local changes blocked the checkout",
    git_worktree_conflict: "the branch is checked out in another git worktree",
    git_auth_failed: "git authentication to the remote failed",
    checkout_timeout: "the checkout timed out",
    git_other: "a git error blocked the checkout"
  };
function gFx(t) {
  return Eny[t] !== void 0;
}
function vFx(t) {
  return (t instanceof Error ? t.message : String(t)).split(`
`).map(e => e.trim()).find(e => e.length > 0)?.slice(0, 200) ?? "";
}
function _Fx(t) {
  const e = Eny[t.failureCategory] ?? "a git error blocked the checkout",
    n = vFx(t.error),
    i = t.repoPath?.split(/[\\/]/).filter(Boolean).pop(),
    r = i ? ` (repository "${i}")` : "";
  return `branch "${t.branchName}"${r}: ${e}.${n ? ` Git reported: ${n}` : ""}`;
}
function bFx(t) {
  const e = t.map(_Fx);
  return {
    message: [`This conversation was just moved here from a cloud agent, but the workspace could not be switched to the agent's ${t.length === 1 ? "branch" : "branches"} automatically:`, ...e.map(n => `- ${n}`), "Get the workspace onto the agent's branches while preserving all local work (stash, commit, or branch as appropriate), verify the result with git status, and summarize what you did. Ask before doing anything destructive."].join(`
`),
    submitOptions: {
      simulatedMsgReason: Ou.CHECKOUT_BRANCH,
      diffTabGitAction: new Fte({
        params: {
          case: "checkoutBranchParams",
          value: new ITr({
            remoteBranch: t[0].branchName
          })
        }
      })
    }
  };
}
E(), Xn(), bi(), FO(), Rps(), y2i(), $Et();
var Iny = 12e4,
  yFx = 15e3;
function SFx(t) {
  const e = t.branchName && t.worktreeMigrationData ? {
    worktreePath: t.worktreeMigrationData.worktreePath,
    branchName: t.branchName,
    mainlineRepoPath: t.mainlineRepoPath,
    stashSha: t.worktreeMigrationData.stashSha,
    ignoreDetachFailure: t.ignoreWorktreeDetachFailure === !0
  } : void 0;
  return t.isMultiRepoDestination ? {
    kind: "multiRepo",
    initialBranchName: t.branchName,
    checkoutTargets: t.checkoutTargets,
    ...(e !== void 0 ? {
      sourceWorktree: e
    } : {})
  } : e !== void 0 ? {
    kind: "worktreeToMainline",
    sourceWorktree: e,
    startPoint: e.ignoreDetachFailure ? t.worktreeMigrationData?.commitHash : void 0,
    conflictResolution: t.targetConflictResolution
  } : t.branchName && t.freshWorktreeLandedDetachedAtAgentCommit ? {
    kind: "alreadyAtAgentCommit",
    branchName: t.branchName
  } : t.branchName ? {
    kind: "singleBranch",
    branchName: t.branchName,
    commitSha: t.prMerged === !0 ? void 0 : t.commitSha,
    prMerged: t.prMerged === !0,
    defaultBranch: t.defaultBranch,
    destinationRepoPath: t.destinationRepoPath,
    destinationVerificationReason: t.skipMigrationRemoteRefresh === !0 ? "skipRefreshRequested" : t.destinationIsWorktree ? "worktreeDestination" : "none"
  } : {
    kind: "none"
  };
}
var kFx = class {
  constructor(t, e, n, i, r) {
    this.workspaceScopedWorktreeManager = t, this.repositoryWorktreeManager = e, this.warn = n, this.composerId = i, this.observer = r, this.entries = [];
  }
  recordSourceWorktree(t) {
    this.entries.push({
      kind: "sourceWorktree",
      worktreePath: t.worktreePath,
      branchName: t.branchName
    });
  }
  recordMainline(t) {
    this.entries.push({
      kind: "mainline",
      repoPath: t.repoPath,
      branchName: t.branchName
    });
  }
  recordRepository(t, e) {
    this.entries.push({
      kind: "repository",
      repoPath: t,
      state: e
    });
  }
  rollback() {
    return this.rollbackPromise ??= this.replay(), this.rollbackPromise;
  }
  async replay() {
    for (let t = this.entries.length - 1; t >= 0; t--) {
      const e = this.entries[t];
      try {
        switch (e.kind) {
          case "sourceWorktree":
            await Ffe({
              direction: "toLocal",
              operation: "restore_source_worktree",
              observer: this.observer,
              execute: () => this.workspaceScopedWorktreeManager.reattachWorktreeHead({
                worktreePath: e.worktreePath,
                branchName: e.branchName
              })
            });
            break;
          case "mainline":
            await Ffe({
              direction: "toLocal",
              operation: "restore_mainline_branch",
              observer: this.observer,
              execute: () => this.workspaceScopedWorktreeManager.checkoutLocalBranch({
                repoPath: e.repoPath,
                branchName: e.branchName
              })
            });
            break;
          case "repository":
            await Ffe({
              direction: "toLocal",
              operation: "restore_repository_branch",
              observer: this.observer,
              execute: async () => {
                e.state.kind === "branch" ? await this.repositoryWorktreeManager.checkoutLocalBranch({
                  repoPath: e.repoPath,
                  branchName: e.state.branchName
                }) : await this.repositoryWorktreeManager.checkoutDetachedCommit({
                  repoPath: e.repoPath,
                  commitSha: e.state.commitSha
                });
              }
            });
            break;
          default:
            return e;
        }
      } catch (n) {
        switch (e.kind) {
          case "sourceWorktree":
            this.warn(`Failed to restore worktree branch after migration failure: ${n instanceof Error ? n.message : String(n)}`, {});
            break;
          case "mainline":
            this.warn("Failed to restore mainline branch after migration failure", {
              composerId: this.composerId
            });
            break;
          case "repository":
            this.warn("Failed to restore multi-repo branch after migration failure", {
              composerId: this.composerId
            });
            break;
          default:
            return e;
        }
      }
    }
  }
};
async function wFx(t, e, n) {
  if (t === void 0) return {
    originalMainlineBranch: void 0
  };
  e.logMigrationStep("Starting worktree\u2192local migration"), e.reportProgress?.("Preparing worktree for migration..."), e.logMigrationStep("Resolved mainline repo path");
  let i;
  if (t.mainlineRepoPath) {
    try {
      i = await e.workspaceScopedWorktreeManager.getCurrentBranch(t.mainlineRepoPath);
    } catch {}
    e.logMigrationStep("Captured original mainline branch");
  }
  t.stashSha && e.logMigrationStep("Worktree stash captured in migration handle"), e.logMigrationStep("Detaching worktree HEAD");
  try {
    await Ffe({
      direction: "toLocal",
      operation: "detach_source_worktree",
      observer: e.observer,
      execute: () => e.workspaceScopedWorktreeManager.detachWorktreeHead(t.worktreePath)
    }), n.recordSourceWorktree({
      worktreePath: t.worktreePath,
      branchName: t.branchName
    }), e.logMigrationStep("Worktree HEAD detached");
  } catch (r) {
    if (t.ignoreDetachFailure) e.logMigrationStep("Source worktree unavailable; continuing with local branch checkout"), e.warn("[AgentMigration] Continuing worktree\u2192local migration after source worktree detach failed", {
      composerId: e.composerId,
      worktreePath: t.worktreePath,
      error: r instanceof Error ? r.message : String(r)
    });else throw e.logMigrationStep("Failed to detach worktree HEAD \u2014 aborting migration"), new Error(`Cannot migrate: failed to detach worktree HEAD (${r instanceof Error ? r.message : String(r)})`);
  }
  return {
    originalMainlineBranch: i
  };
}
async function CFx(t, e) {
  try {
    const n = await t.getCurrentBranch(e);
    if (n) return {
      kind: "branch",
      branchName: n
    };
    const i = await t.getHeadSha(e).catch(() => {});
    if (i) return {
      kind: "detached",
      commitSha: i
    };
  } catch {}
}
function gdu(t) {
  if (Ra(t.error) || !t.context.isReconcileEnabled()) return;
  const e = Q2n(t.error);
  if (gFx(e)) return t.context.logMigrationStep(`Branch checkout failed (${e}) \u2014 deferring to agentic reconcile`), {
    branchName: t.branchName,
    repoPath: t.repoPath,
    failureCategory: e,
    error: t.error
  };
}
async function TFx(t, e, n) {
  if (t.checkoutTargets.length === 0) return e.logMigrationStep("Skipping multi-repo branch checkout; no named branches yet"), {
    finalBranchName: t.initialBranchName,
    migrationBranchPlaced: !1,
    landedBranchesByRepo: [],
    reconcileFailures: [],
    notices: []
  };
  e.logMigrationStep("Checking out multi-repo branches"), e.reportProgress?.("Switching repository branches...");
  const i = [],
    r = [];
  for (const s of t.checkoutTargets) {
    const o = s.branchName;
    if (!o) continue;
    const a = await CFx(e.repositoryWorktreeManager, s.repoPath);
    let l = o,
      c;
    try {
      c = await Ffe({
        direction: "toLocal",
        operation: "checkout_repository_branch",
        observer: e.observer,
        execute: () => Tny(e.repositoryWorktreeManager, {
          repoPath: s.repoPath,
          branchName: o,
          commitSha: s.prMerged === !0 ? void 0 : s.commitSha
        })
      });
    } catch (u) {
      const d = fdu({
        requestedBranch: o,
        prMerged: s.prMerged,
        defaultBranch: s.defaultBranch,
        error: u
      });
      if (!d) {
        const h = gdu({
          error: u,
          branchName: o,
          repoPath: s.repoPath,
          context: e
        });
        if (!h) throw u;
        r.push(h);
        continue;
      }
      e.logMigrationStep("Agent branch missing but PR merged \u2014 checking out PR base branch for repo"), c = await Ffe({
        direction: "toLocal",
        operation: "checkout_repository_branch",
        observer: e.observer,
        execute: () => Tny(e.repositoryWorktreeManager, {
          repoPath: s.repoPath,
          branchName: d
        })
      }), l = d;
    }
    a !== void 0 && n.recordRepository(s.repoPath, a), c.kind === "branch" && i.push({
      repoPath: s.repoPath,
      branchName: l
    });
  }
  return e.logMigrationStep("Multi-repo branch checkout complete"), {
    finalBranchName: t.initialBranchName,
    migrationBranchPlaced: !1,
    landedBranchesByRepo: i,
    reconcileFailures: r,
    notices: []
  };
}
async function EFx(t, e, n) {
  const i = async () => {
    await e.checkout({
      resolveConflict: async () => n.conflictResolution ?? "stash"
    }, n.branchName);
  };
  try {
    await t.checkoutLocalBranch({
      repoPath: n.repoPath,
      branchName: n.branchName
    });
  } catch (r) {
    if (Aps(r)) {
      if (await t.hasRemoteBranch({
        repoPath: n.repoPath,
        branchName: n.branchName
      })) {
        await i();
        return;
      }
      try {
        await t.checkoutLocalBranch({
          repoPath: n.repoPath,
          branchName: n.branchName,
          startPoint: n.startPoint ?? "HEAD"
        });
      } catch (s) {
        if (!$5f(s)) throw s;
        await i();
      }
      return;
    }
    if (!$5f(r)) throw r;
    await i();
  }
}
async function IFx(t, e, n, i) {
  n.logMigrationStep("Checking out branch on mainline"), n.reportProgress?.("Switching to agent branch...");
  const r = t.sourceWorktree.mainlineRepoPath;
  if (r) {
    await Ffe({
      direction: "toLocal",
      operation: "checkout_mainline_branch",
      observer: n.observer,
      execute: () => EFx(n.workspaceScopedWorktreeManager, n.checkoutProvider, {
        repoPath: r,
        branchName: t.sourceWorktree.branchName,
        conflictResolution: t.conflictResolution,
        startPoint: t.startPoint
      })
    }), e.originalMainlineBranch && i.recordMainline({
      repoPath: r,
      branchName: e.originalMainlineBranch
    }), n.logMigrationStep("Mainline branch checkout complete");
    const s = t.sourceWorktree.stashSha;
    if (s) {
      n.logMigrationStep("Applying stash to mainline");
      try {
        await Ffe({
          direction: "toLocal",
          operation: "apply_stash",
          observer: n.observer,
          execute: () => n.workspaceScopedWorktreeManager.applyStash({
            repoPath: r,
            stashSha: s
          })
        }), n.logMigrationStep("Stash applied \u2014 uncommitted changes restored on mainline");
      } catch {
        n.logMigrationStep("Failed to apply stash \u2014 uncommitted changes not transferred");
      }
    }
  } else n.logMigrationStep("No mainline repo path; using checkoutProviderService"), await Ffe({
    direction: "toLocal",
    operation: "checkout_mainline_branch",
    observer: n.observer,
    execute: () => n.checkoutProvider.checkout({
      resolveConflict: async () => t.conflictResolution ?? "stash"
    }, t.sourceWorktree.branchName)
  }), n.logMigrationStep("Mainline branch checkout complete (via provider)");
  return {
    finalBranchName: t.sourceWorktree.branchName,
    migrationBranchPlaced: !0,
    landedBranchesByRepo: [],
    reconcileFailures: [],
    notices: []
  };
}
async function vdu(t, e) {
  if (e !== void 0) return await t.getCurrentBranch(e).catch(() => {});
}
async function xny(t, e) {
  if (e !== void 0) return await t.getHeadSha(e).catch(() => {});
}
async function xFx(t, e, n) {
  let i = !1,
    r = !1;
  const s = new AbortController();
  try {
    const o = e.checkoutProvider.checkout({
      onNoConflictDetected: () => {
        e.onNoConflictDetected?.();
      },
      resolveConflict: async () => {
        r = !0;
        const l = performance.now(),
          c = await e.resolveConflict(t.branchName).finally(() => {
            n.durationMs += Math.max(0, performance.now() - l);
          });
        return c === "abort" && (i = !0, s.abort()), c;
      }
    }, t.branchName, {
      commitSha: t.commitSha
    }, s.signal).then(() => !0);
    if ((await Xd(o, Iny, () => {
      r || s.abort();
    })) === void 0) if (r) await o;else throw new Error(`Checkout timed out after ${Iny}ms`);
    return "continue";
  } catch (o) {
    if (i) return "cancelled";
    const a = o instanceof Error ? o.message : String(o);
    throw e.warn("LocalAgentRepository: Failed to checkout migrated branch", {
      stableId: e.stableId,
      errorType: o instanceof Error ? o.name : typeof o
    }), new Error(`Failed to checkout migrated branch "${t.branchName}": ${a}`);
  }
}
function AFx(t, e) {
  if (t !== void 0) return n => {
    t({
      ...n,
      durationMs: Math.max(0, n.durationMs - Math.round(e.durationMs))
    });
  };
}
async function Any(t, e) {
  if (t.destinationVerificationReason !== "none") {
    const i = $de(t.commitSha);
    if ((await vdu(e.repositoryWorktreeManager, t.destinationRepoPath)) === t.branchName) {
      if (!i) return e.logMigrationStep("Skipping migration branch checkout (verified dest on agent branch)"), await Tio(t, e);
      if ((await xny(e.repositoryWorktreeManager, t.destinationRepoPath)) === i) return e.logMigrationStep("Skipping migration branch checkout (verified dest on agent branch and commit)"), await Tio(t, e);
      e.logMigrationStep("Destination branch matches but commit differs; falling back to checkout gate");
    } else switch (t.destinationVerificationReason) {
      case "skipRefreshRequested":
        e.logMigrationStep("skipMigrationRemoteRefresh requested but destination branch differs; falling back to checkout gate");
        break;
      case "worktreeDestination":
        e.logMigrationStep("Destination worktree branch differs from migration branch; falling back to checkout gate");
        break;
      default:
        return t.destinationVerificationReason;
    }
  }
  const n = {
    durationMs: 0
  };
  return await Ffe({
    direction: "toLocal",
    operation: "checkout_branch_gate",
    observer: AFx(e.observer, n),
    execute: async () => {
      if ((await xFx(t, e, n)) === "cancelled") throw new Mc();
    }
  }), await Tio(t, e);
}
async function Tio(t, e) {
  if ((await vdu(e.repositoryWorktreeManager, t.destinationRepoPath)) === t.branchName) return !0;
  const i = $de(t.commitSha);
  return i ? (await xny(e.repositoryWorktreeManager, t.destinationRepoPath)) === i : !0;
}
async function RFx(t, e, n) {
  if (Ra(t) || !Pl0(t) || !e.destinationRepoPath) return !1;
  const i = e.destinationRepoPath;
  n.onMigrationStageStarted?.({
    stage: "local_divergence_recovery"
  });
  try {
    n.logMigrationStep("Local branch diverged \u2014 anchoring on the agent commit"), n.reportProgress?.(`Branch "${e.branchName}" has local commits \u2014 opening the agent's version...`);
    const r = [async () => $de(e.commitSha), async () => (await Ffe({
      direction: "toLocal",
      operation: "fetch_tracking_branch",
      observer: n.observer,
      execute: async () => {
        if ((await Xd(n.workspaceScopedWorktreeManager.fetchRemoteTrackingBranch({
          repoPath: i,
          branchName: e.branchName
        }).then(() => !0), yFx)) !== !0) throw new Error("Tracking branch refresh timed out");
      }
    }).catch(() => {}), n.workspaceScopedWorktreeManager.getRemoteTrackingBranchSha({
      repoPath: i,
      branchName: e.branchName
    }))];
    let s;
    for (const a of r) {
      const l = await a();
      if (!l) continue;
      if ((await Ffe({
        direction: "toLocal",
        operation: "checkout_branch_at_commit",
        observer: n.observer,
        execute: () => n.workspaceScopedWorktreeManager.checkoutLocalBranchAtCommit({
          repoPath: i,
          branchName: e.branchName,
          commitSha: l
        })
      })) !== void 0) {
        s = l;
        break;
      }
    }
    return s === void 0 ? (n.logMigrationStep("Divergence recovery skipped \u2014 no usable anchor commit"), n.onMigrationStageFailed?.({
      stage: "local_divergence_recovery",
      error: new Error("Divergence recovery found no usable anchor commit")
    }), !1) : (await Tio({
      branchName: e.branchName,
      commitSha: s,
      destinationRepoPath: i
    }, n)) ? (n.logMigrationStep("Divergence recovery complete (anchored on agent commit)"), n.onMigrationStageCompleted?.({
      stage: "local_divergence_recovery"
    }), !0) : (n.onMigrationStageFailed?.({
      stage: "local_divergence_recovery",
      error: new Error("Divergence recovery checkout could not be verified")
    }), !1);
  } catch (r) {
    return n.warn("[AgentMigration] Divergence recovery failed; surfacing the original checkout error", {
      errorType: r instanceof Error ? r.name : typeof r,
      failureCategory: Q2n(r)
    }), n.onMigrationStageFailed?.({
      stage: "local_divergence_recovery",
      error: r
    }), !1;
  }
}
async function PFx(t, e, n) {
  if (e === void 0) return;
  let i;
  try {
    i = await n.repositoryWorktreeManager.getCurrentBranch(e);
  } catch {
    n.logMigrationStep("Skipping detached-landing notice (destination branch read failed)");
    return;
  }
  if (i !== t) return n.logMigrationStep("Migration landed detached at the agent commit"), {
    kind: "divergedLandingOffBranch",
    branchName: t
  };
}
async function MFx(t, e) {
  let n = t.branchName,
    i = !1;
  const r = [],
    s = [];
  try {
    i = await Any(t, e);
  } catch (o) {
    const a = fdu({
        requestedBranch: t.branchName,
        prMerged: t.prMerged,
        defaultBranch: t.defaultBranch,
        error: o
      }),
      l = j5f(o);
    if (!a || Ra(o)) {
      if (i = await RFx(o, t, e), !i) {
        const c = gdu({
          error: o,
          branchName: t.branchName,
          repoPath: void 0,
          context: e
        });
        if (!c) throw e.logMigrationStep(`Branch checkout failed without merged-PR recovery (prMerged=${t.prMerged} hasBase=${n1(t.defaultBranch) !== void 0} missingRemoteBranch=${l} cancelled=${Ra(o)})`), o;
        r.push(c);
      }
    } else {
      e.logMigrationStep("Agent branch missing but PR merged \u2014 checking out PR base branch"), e.reportProgress?.(`Branch "${t.branchName}" was merged \u2014 switching to "${a}"...`);
      const c = (await vdu(e.repositoryWorktreeManager, t.destinationRepoPath)) === a;
      let u = !1;
      const d = {
        ...t,
        branchName: a,
        commitSha: void 0,
        prMerged: !1,
        defaultBranch: void 0
      };
      try {
        i = c ? !0 : await Any(d, e);
      } catch (h) {
        const p = gdu({
          error: h,
          branchName: a,
          repoPath: void 0,
          context: e
        });
        if (!p) throw h;
        r.push(p), u = !0;
      }
      u || (n = a, s.push({
        kind: "mergedPrBaseLanded",
        mergedAgentBranch: t.branchName,
        baseBranch: a
      }));
    }
  }
  if (i) {
    const o = await PFx(n, t.destinationRepoPath, e);
    o !== void 0 && s.push(o);
  }
  return {
    finalBranchName: n,
    migrationBranchPlaced: i,
    landedBranchesByRepo: [],
    reconcileFailures: r,
    notices: s
  };
}
async function DFx(t) {
  const e = t,
    n = new kFx(t.workspaceScopedWorktreeManager, t.repositoryWorktreeManager, t.warn, t.composerId, t.observer),
    i = () => n.rollback();
  try {
    const r = t.plan.kind === "multiRepo" || t.plan.kind === "worktreeToMainline" ? t.plan.sourceWorktree : void 0,
      s = await wFx(r, e, n);
    let o;
    switch (t.plan.kind) {
      case "multiRepo":
        o = await TFx(t.plan, e, n);
        break;
      case "worktreeToMainline":
        o = await IFx(t.plan, s, e, n);
        break;
      case "alreadyAtAgentCommit":
        e.logMigrationStep("Fresh worktree landed detached at the agent commit (branch checked out elsewhere)"), o = {
          finalBranchName: t.plan.branchName,
          migrationBranchPlaced: !0,
          landedBranchesByRepo: [],
          reconcileFailures: [],
          notices: [{
            kind: "freshWorktreeAlreadyDetached",
            branchName: t.plan.branchName
          }]
        };
        break;
      case "singleBranch":
        o = await MFx(t.plan, e);
        break;
      case "none":
        o = {
          finalBranchName: void 0,
          migrationBranchPlaced: !1,
          landedBranchesByRepo: [],
          reconcileFailures: [],
          notices: []
        };
        break;
      default:
        return t.plan;
    }
    return {
      ...o,
      rollback: i
    };
  } catch (r) {
    throw await n.rollback(), r;
  }
}
Nfl(), U2i(), RJ(), zd(), Bh(), xV(), JEt(), Tie(), g1(), LKt(), C$(), E(), Rr(), Ri(), Sn(), Qjl(), E();
function OWn(t) {
  return t.replace(/'/g, "'\\''");
}
function FWn(t) {
  return t.replace(/`/g, "``").replace(/"/g, '`"');
}
function NFx(t) {
  const {
      worktreePath: e,
      rootWorkspacePath: n,
      commands: i
    } = t,
    r = OWn(e),
    s = OWn(n),
    o = i.map((a, l) => {
      const c = OWn(a);
      return `printf '%s\\n' '[worktree-setup] [${l}] $ ${c}' && ${a} && printf '%s\\n' '[worktree-setup] [${l}] done'`;
    }).join(" && ");
  return `cd '${r}' || { printf '%s\\n' '[worktree-setup] ERROR: Failed to cd to worktree directory'; exit 1; } && export ROOT_WORKTREE_PATH='${s}' && set -- '${r}' && printf '%s\\n' '[worktree-setup] Working directory: '$(pwd) && ${o}`;
}
function LFx(t) {
  const {
      worktreePath: e,
      rootWorkspacePath: n,
      commands: i
    } = t,
    r = FWn(e),
    s = FWn(n),
    o = i.map((a, l) => {
      const c = FWn(a);
      return `Write-Host "[worktree-setup] [${l}] $ ${c}"; ${a}; if ($LASTEXITCODE -ne $null -and $LASTEXITCODE -ne 0) { Write-Host "[worktree-setup] [${l}] failed with exit code $LASTEXITCODE"; exit $LASTEXITCODE } else { Write-Host "[worktree-setup] [${l}] done" }`;
    }).join("; ");
  return `$ErrorActionPreference = 'Stop'; Set-Location -LiteralPath "${r}"; $env:ROOT_WORKTREE_PATH = "${s}"; Write-Host '[worktree-setup] Working directory: ' (Get-Location); ${o}`;
}
function OFx(t) {
  const {
      worktreePath: e,
      rootWorkspacePath: n,
      scriptPath: i
    } = t,
    r = OWn(e),
    s = OWn(n),
    o = OWn(i);
  return `cd '${r}' || { printf '%s\\n' '[worktree-setup] ERROR: Failed to cd to worktree directory'; exit 1; } && export ROOT_WORKTREE_PATH='${s}' && printf '%s\\n' '[worktree-setup] Executing setup script: ${o}' && bash '${o}' '${r}'`;
}
function FFx(t) {
  const {
      worktreePath: e,
      rootWorkspacePath: n,
      scriptPath: i
    } = t,
    r = FWn(e),
    s = FWn(n),
    o = FWn(i);
  return `$ErrorActionPreference = 'Stop'; Set-Location -LiteralPath "${r}"; $env:ROOT_WORKTREE_PATH = "${s}"; & "${o}" "${r}"`;
}
var _du = 300 * 1e3;
function BFx(t) {
  const e = [],
    n = i => {
      if (typeof i == "string") {
        e.push(i);
        return;
      }
      if (Array.isArray(i)) for (const r of i) n(r);
    };
  return n(t), e;
}