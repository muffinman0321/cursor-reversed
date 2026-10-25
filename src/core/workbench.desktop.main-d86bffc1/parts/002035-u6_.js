function u6_(e) {
  const t = C$e(e.agentId);
  T$e(t, e.diagnosticLogger);
  const n = e.nowMs ?? i2e();
  BTt(t, n, "adapter_generation_drop", t.firstUnobservedUiRelevantStreamProgressAtMs), t.episode && t.episode.droppedOrSuppressedCount++, lrt(e.agentId, t, e.metricsService, n, e.nowMs === void 0), IEe(e.metricsService, "glass.cloud_agent.stream_ui.adapter_drop", {
    reason: "generation_uuid_mismatch",
    update_case: pYt(e.updateCase)
  });
}
function Gjh(e) {
  const t = C$e(e.agentId);
  T$e(t, e.diagnosticLogger);
  const n = e.nowMs ?? i2e();
  t.lastAdapterProcessedAtMs = n, e.lagMs >= Wor && BTt(t, n, "adapter_lag", t.firstUnobservedUiRelevantStreamProgressAtMs), t.episode && (t.episode.adapterProcessedCount++, t.episode.maxDrainLagMs = Math.max(t.episode.maxDrainLagMs, e.lagMs)), lrt(e.agentId, t, e.metricsService, n, e.nowMs === void 0);
  const i = {
    update_case: pYt(e.updateCase)
  };
  IEe(e.metricsService, "glass.cloud_agent.stream_ui.adapter_processed", i), fae(e.metricsService, "glass.cloud_agent.stream_ui.update_lag_ms", e.lagMs, i);
}
function $or(e) {
  const t = C$e(e.agentId);
  T$e(t, e.diagnosticLogger);
  const n = e.nowMs ?? i2e();
  BTt(t, n, "adapter_error", t.firstUnobservedUiRelevantStreamProgressAtMs), lrt(e.agentId, t, e.metricsService, n, e.nowMs === void 0), IEe(e.metricsService, "glass.cloud_agent.stream_ui.adapter_error", {
    update_case: pYt(e.updateCase)
  });
}
function jjh(e) {
  const t = C$e(e.agentId);
  T$e(t, e.diagnosticLogger), t.episode && (t.episode.maxQueueDepth = Math.max(t.episode.maxQueueDepth, e.depth)), lrt(e.agentId, t, e.metricsService, i2e(), !0), fae(e.metricsService, "glass.cloud_agent.stream_ui.queue_depth", e.depth);
}
function d6_(e) {
  const t = C$e(e.agentId);
  T$e(t, e.diagnosticLogger);
  const n = e.nowMs ?? i2e();
  t.visibleCheckpointHydrationEnabled = e.visibleHydrationEnabled, t.lastCheckpointTurnCount = e.stateTurnCount, e.visibleHydrationEnabled && o6_(t, e.stateTurnCount) ? (t.firstUnobservedCheckpointProgressAtMs === void 0 && (t.firstUnobservedCheckpointProgressAtMs = n), BTt(t, n, "checkpoint_hydration_lag", t.firstUnobservedCheckpointProgressAtMs)) : t.firstUnobservedCheckpointProgressAtMs = void 0, t.lastStreamProgressAtMs = n, lrt(e.agentId, t, e.metricsService, n, e.nowMs === void 0), IEe(e.metricsService, "glass.cloud_agent.stream_ui.checkpoint", {
    visible_hydration_enabled: For(e.visibleHydrationEnabled)
  }), e.stateTurnCount !== void 0 && fae(e.metricsService, "glass.cloud_agent.stream_ui.checkpoint.turn_count", e.stateTurnCount);
}
function Hor(e) {
  const t = C$e(e.agentId);
  T$e(t, e.diagnosticLogger);
  const n = e.nowMs ?? i2e();
  e.outcome === "applied" ? t.episode && t.episode.checkpointHydrationCount++ : e.outcome === "error" && BTt(t, n, "checkpoint_hydration_lag", t.firstUnobservedCheckpointProgressAtMs), lrt(e.agentId, t, e.metricsService, n, e.nowMs === void 0), IEe(e.metricsService, "glass.cloud_agent.stream_ui.checkpoint_hydration", {
    outcome: e.outcome
  }), e.elapsedMs !== void 0 && fae(e.metricsService, "glass.cloud_agent.stream_ui.checkpoint_hydration_ms", e.elapsedMs, {
    outcome: e.outcome
  });
}
function cFo(e) {
  const t = C$e(e.agentId);
  T$e(t, e.diagnosticLogger), a6_(e.agentId, t, e.metricsService, e.nowMs ?? i2e(), e.terminalState);
}
function h6_(e) {
  const t = mYt.get(e);
  t?.episode && aFo(t.episode), mYt.delete(e);
}
var Vjh,
  Wor,
  lFo,
  uFo,
  qjh,
  zjh,
  Kjh,
  mYt,
  gYt,
  Y4n,
  p6_ = W({
    "cloudAgentStreamUiTelemetry.js"() {
      "use strict";

      I(), Vjh = new Set(["textDelta", "thinkingDelta", "thinkingCompleted", "partialToolCall", "toolCallStarted", "toolCallCompleted", "userMessageAppended", "turnEnded"]), Wor = 2e3, lFo = 15e3, uFo = 15e3, qjh = 6e4, zjh = 30, Kjh = 6e4, mYt = new Map(), gYt = [], Y4n = new Map();
    }
  });
function Gor(e) {
  const t = Object.entries(e.subagentStates ?? {}).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => [n, i?.conversationState ? Gor(i.conversationState) : void 0]);
  return {
    turns: e.turns,
    todos: e.todos,
    subagents: t
  };
}
function jor(e, t) {
  if (e === t) return !0;
  if (!Yjh(e.turns, t.turns) || !Yjh(e.todos, t.todos) || e.subagents.length !== t.subagents.length) return !1;
  for (let n = 0; n < e.subagents.length; n++) {
    const [i, r] = e.subagents[n],
      [s, o] = t.subagents[n];
    if (i !== s) return !1;
    if (r === void 0 || o === void 0) {
      if (r !== o) return !1;
      continue;
    }
    if (!jor(r, o)) return !1;
  }
  return !0;
}
function m6_(e, t) {
  const n = Math.min(e.turns.length, t.length);
  for (let i = 0; i < n; i++) if (!Xjh(e.turns[i], t[i])) return i;
  return n;
}
function Yjh(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = e.length - 1; n >= 0; n--) if (!Xjh(e[n], t[n])) return !1;
  return !0;
}
function Xjh(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
var g6_ = W({
  "conversationTranscriptIdentity.js"() {
    "use strict";

    I();
  }
});
function dFo(e) {
  return Jjh(e).endsWith(nVh);
}
function Zjh(e) {
  const t = Jjh(e);
  return t === eVh || t === tVh;
}
function Qjh(e) {
  const t = [e.filename, e.fullPath, e.rule?.fullPath].filter(i => i !== void 0 && i.length > 0);
  return t.some(i => dFo(i)) ? !0 : t.some(i => !Zjh(i)) ? !1 : (t.length > 0 ? t : [e.name ?? ""]).some(i => Zjh(i) || dFo(i));
}
function Jjh(e) {
  return e.trim().replaceAll("\\", "/");
}
var eVh,
  tVh,
  nVh,
  f6_ = W({
    "managedCanvasSkill.js"() {
      "use strict";

      I(), eVh = "canvas", tVh = "canvas/SKILL.md", nVh = "/.cursor/skills-cursor/canvas/SKILL.md";
    }
  });
function v6_(e) {
  return {
    stat: iVh,
    value: e,
    tags: {
      at_limit: e >= K$i ? "true" : "false"
    }
  };
}
var iVh,
  rVh,
  _6_ = W({
    "pinnedAgentCountMetric.js"() {
      "use strict";

      I(), Aet(), iVh = "agent.pinned.count", rVh = 900 * 1e3;
    }
  });
function X4n(e, t) {
  return {
    atMs: e,
    message: new mTe({
      message: {
        case: "transientErrorWithOffset",
        value: new oho({
          offsetKey: "",
          transientError: new Kho({
            errorMessage: t
          })
        })
      }
    })
  };
}
function urt(e, t) {
  return {
    atMs: e,
    message: new mTe({
      message: {
        case: "workflowStatusWithOffset",
        value: new sho({
          offsetKey: "",
          workflowStatus: t
        })
      }
    })
  };
}
function sVh(e) {
  return {
    atMs: e,
    message: new mTe({
      message: {
        case: "interactionUpdateWithOffset",
        value: new Yqi({
          offsetKey: "",
          interactionUpdate: new dy({
            message: {
              case: "heartbeat",
              value: new jGi()
            }
          })
        })
      }
    })
  };
}
function oVh({
  atMs: e,
  errorMessage: t,
  errorCode: n
}) {
  return {
    atMs: e,
    message: new mTe({
      message: {
        case: "cloudAgentStateWithIdAndOffset",
        value: new rho({
          offsetKey: "",
          cloudAgentState: new BLe({
            userFacingErrorDetails: new Yho({
              errorMessage: t,
              errorCode: n
            })
          }),
          preFetchedBlobs: []
        })
      }
    })
  };
}
function b6_() {
  return [urt(0, _d.RUNNING), X4n(500, Vor), X4n(5e3, aVh), sVh(1e4), urt(11e3, _d.IDLE)];
}
function y6_() {
  return [urt(0, _d.RUNNING), X4n(500, Vor), X4n(5e3, Vor), oVh({
    atMs: 1e4,
    errorMessage: cVh,
    errorCode: "UNAVAILABLE"
  }), urt(10100, _d.ERROR)];
}
function S6_() {
  return [urt(0, _d.RUNNING), oVh({
    atMs: 2e3,
    errorMessage: Kcl,
    errorCode: "FAILED_PRECONDITION"
  }), urt(2100, _d.ERROR)];
}
function k6_() {
  return [urt(0, _d.RUNNING), X4n(500, lVh), sVh(8e3), urt(9e3, _d.IDLE)];
}
function w6_(e) {
  return uVh[e]();
}
var Vor,
  aVh,
  cVh,
  lVh,
  uVh,
  C6_ = W({
    "cloudAgentStreamErrorFixtures.js"() {
      "use strict";

      I(), Sc(), Md(), Rp(), Vor = "We are having difficulties reaching the AI provider.", aVh = "The AI provider is rate-limiting requests or is temporarily at capacity.", cVh = "We failed to reach the AI provider despite multiple retry attempts.", lVh = "We are having difficulties reaching the execution environment.", uVh = {
        transientProviderErrorThenRecovers: b6_,
        transientErrorsThenPermanentError: y6_,
        environmentSetupFailedPermanently: S6_,
        environmentUnreachableThenRecovers: k6_
      };
    }
  });
function dVh(e) {
  return e.map(t => t.id).join("");
}
function T6_(e) {
  const t = new hVh(e.allAgents, e.id, e.source);
  return {
    id: e.id,
    name: e.name,
    createdAt: e.createdAt,
    lastUpdatedAt: e.lastUpdatedAt,
    workspaceIdentifier: e.workspaceIdentifier,
    source: e.source,
    isArchived: e.isArchived,
    agents: t,
    branchNames: new pVh(t)
  };
}
function E6_(e, t) {
  return new yzt([t], n => n.map(i => T6_({
    id: i.id,
    name: i.name,
    createdAt: i.createdAt,
    lastUpdatedAt: i.lastUpdatedAt,
    workspaceIdentifier: i.workspaceIdentifier,
    source: i.source,
    isArchived: i.isArchived,
    allAgents: e
  })));
}
var hVh,
  pVh,
  I6_ = W({
    "agentProjectReactive.js"() {
      "use strict";

      I(), L1(), hVh = class {
        constructor(e, t, n) {
          this.allAgents = e, this.projectId = t, this.source = n;
        }
        get value() {
          return this.allAgents.value.filter(e => e.source === this.source && e.projectId === this.projectId);
        }
        onChange(e) {
          let t = dVh(this.value);
          return this.allAgents.onChange(() => {
            const n = this.value,
              i = dVh(n);
            i !== t && (t = i, e(n));
          });
        }
      }, pVh = class {
        constructor(e) {
          this.agents = e;
        }
        get value() {
          const e = new Set();
          for (const t of this.agents.value) for (const n of t.trackedGitRepos.value) {
            const i = n.activeBranchName.value;
            i && e.add(i);
          }
          return [...e];
        }
        onChange(e) {
          let t = this.value.join("\0");
          return this.agents.onChange(() => {
            const n = this.value,
              i = n.join("\0");
            i !== t && (t = i, e(n));
          });
        }
      };
    }
  });
function UTt(e) {
  return hp(e) ? `folder:${e.uri.toString()}` : mk(e) ? `config:${e.configPath.toString()}` : null;
}
var x6_,
  mVh,
  gVh,
  hFo,
  fVh,
  A6_ = W({
    "agentProjectService.js"() {
      "use strict";

      I(), eo(), we(), di(), nt(), L1(), I6_(), fB(), x6_ = vn("agentProjectServiceFacade"), mVh = "glass.cloudAgentProjects.v1", gVh = "glass.cloudAgentProjectMembership.v1", hFo = class {
        get workspaceIdentifier() {
          return this._workspaceIdentifier;
        }
        constructor(e) {
          this.id = e.id, this.name = new zd(e.name), this.createdAt = e.createdAt, this.lastUpdatedAt = new zd(e.lastUpdatedAt), this._workspaceIdentifier = e.workspaceIdentifier, this.source = e.source, this.isArchived = new zd(e.isArchived);
        }
        updateWorkspaceIdentifier(e) {
          this._workspaceIdentifier = e;
        }
      }, fVh = class extends Ee {
        constructor(e) {
          super(), this._projectRows = new zd([]), this._projectRowsById = new Map(), this._projectRowIdByCanonicalKey = new Map(), this._membership = new Map(), this._projectsDirty = !1, this._membershipDirty = !1, this._storageService = e.storageService, this._storageKeys = e.storageKeys, this._source = e.source, this._allAgents = e.allAgents, this._readOnly = e.readOnly ?? !1, this._repairWorkspaceIdentifier = e.repairWorkspaceIdentifier, this._derivedAgentProjects = E6_(this._allAgents, this._projectRows), this.agentProjects = this._derivedAgentProjects, this._register({
            dispose: () => this._derivedAgentProjects.dispose()
          }), this._loadFromStorage();
        }
        _loadFromStorage() {
          this._loadProjectsFromStorage(), this._loadMembershipFromStorage();
        }
        _loadProjectsFromStorage() {
          this._projectRowsById.clear(), this._projectRowIdByCanonicalKey.clear();
          const e = this._storageService.get(this._storageKeys.projects, -1);
          if (!e) {
            this._projectRows.set([]);
            return;
          }
          try {
            const n = JSON.parse(e).map(s => new hFo({
              id: s.id,
              name: s.name,
              workspaceIdentifier: GCe(s.workspace) ?? p$,
              createdAt: s.createdAt,
              lastUpdatedAt: s.lastUpdatedAt,
              isArchived: s.isArchived ?? !1,
              source: this._source
            }));
            if (this._repairWorkspaceIdentifier) {
              const s = this._repairWorkspaceIdentifier;
              for (const o of n) {
                if (!fee(o.workspaceIdentifier)) continue;
                const a = s(o.workspaceIdentifier);
                a !== o.workspaceIdentifier && (o.updateWorkspaceIdentifier(a), this._projectsDirty = !0);
              }
            }
            const {
              kept: i,
              droppedToCanonical: r
            } = this._dedupeRowsByCanonicalKey(n);
            for (const s of i) {
              this._projectRowsById.set(s.id, s);
              const o = UTt(s.workspaceIdentifier);
              o !== null && this._projectRowIdByCanonicalKey.set(o, s.id);
            }
            if (this._projectRows.set(i), r.size > 0 && this._readOnly) for (const [s, o] of r) {
              const a = this._projectRowsById.get(o);
              a && this._projectRowsById.set(s, a);
            } else r.size > 0 && (this._rewriteMembershipStorageForDroppedRows(r), this._persistProjectsOnly());
          } catch {
            this._projectRows.set([]), this._projectsDirty = !0;
          }
        }
        _dedupeRowsByCanonicalKey(e) {
          const t = new Map(),
            n = new Map(),
            i = [];
          for (const r of e) {
            const s = UTt(r.workspaceIdentifier);
            if (s === null) {
              i.push(r);
              continue;
            }
            const o = t.get(s);
            if (!o) {
              t.set(s, r), i.push(r);
              continue;
            }
            const a = r.createdAt < o.createdAt ? r : r.createdAt > o.createdAt ? o : r.id < o.id ? r : o,
              c = a === r ? o : r;
            if (a !== o) {
              t.set(s, a);
              const l = i.indexOf(o);
              l >= 0 && i.splice(l, 1, a);
            }
            n.set(c.id, a.id);
          }
          return {
            kept: i,
            droppedToCanonical: n
          };
        }
        _rewriteMembershipStorageForDroppedRows(e) {
          const t = this._storageService.get(this._storageKeys.membership, -1);
          if (!t) return;
          let n;
          try {
            n = JSON.parse(t);
          } catch {
            return;
          }
          let i = !1;
          for (const [r, s] of Object.entries(n)) {
            const o = e.get(s);
            o && (n[r] = o, i = !0);
          }
          i && this._storageService.store(this._storageKeys.membership, JSON.stringify(n), -1, 0);
        }
        _loadMembershipFromStorage() {
          this._membership.clear();
          const e = this._storageService.get(this._storageKeys.membership, -1);
          if (e) try {
            const t = JSON.parse(e);
            for (const [n, i] of Object.entries(t)) this._membership.set(n, i);
          } catch {
            this._membershipDirty = !0;
          }
        }
        persistAll() {
          this._readOnly || (this._projectsDirty && this._persistProjectsOnly(), this._membershipDirty && (this._storageService.store(this._storageKeys.membership, JSON.stringify(Object.fromEntries(this._membership.entries())), -1, 0), this._membershipDirty = !1));
        }
        clearAll() {
          this._projectRowsById.clear(), this._projectRowIdByCanonicalKey.clear(), this._membership.clear(), this._projectRows.set([]), this._storageService.remove(this._storageKeys.projects, -1), this._storageService.remove(this._storageKeys.membership, -1), this._projectsDirty = !1, this._membershipDirty = !1;
        }
        _persistProjectsOnly() {
          const e = this._projectRows.value.map(t => ({
            id: t.id,
            name: t.name.value,
            workspace: t.workspaceIdentifier,
            createdAt: t.createdAt,
            lastUpdatedAt: t.lastUpdatedAt.value,
            isArchived: t.isArchived.value
          }));
          this._storageService.store(this._storageKeys.projects, JSON.stringify(e), -1, 0), this._projectsDirty = !1;
        }
        findProjectRow(e) {
          return this._projectRowsById.get(e);
        }
        getProject(e) {
          return this._derivedAgentProjects.value.find(t => t.id === e);
        }
        createProject(e, t) {
          const n = UTt(e);
          if (n !== null) {
            const o = this._projectRowIdByCanonicalKey.get(n);
            if (o !== void 0) return o;
          }
          const i = zn(),
            r = Date.now(),
            s = new hFo({
              id: i,
              name: t,
              workspaceIdentifier: e,
              createdAt: r,
              lastUpdatedAt: r,
              isArchived: !1,
              source: this._source
            });
          return this._insertRow(s), i;
        }
        _insertRow(e) {
          this._projectsDirty = !0, this._projectRowsById.set(e.id, e);
          const t = UTt(e.workspaceIdentifier);
          if (t !== null && this._projectRowIdByCanonicalKey.set(t, e.id), this._pendingRowInserts) {
            this._pendingRowInserts.push(e);
            return;
          }
          this._projectRows.set([...this._projectRows.value, e]);
        }
        beginBatchInsert() {
          this._pendingRowInserts = [];
        }
        flushBatchInsert() {
          const e = this._pendingRowInserts;
          this._pendingRowInserts = void 0, e && e.length > 0 && (this._projectRows.set([...this._projectRows.value, ...e]), this._projectsDirty = !0);
        }
        resolveOrCreate(e, t, n) {
          const i = t.projectId;
          if (i) {
            const r = this.findProjectRow(i);
            if (r && r.workspaceIdentifier.id === e.id) return i;
          }
          return this.createProject(e, n);
        }
        setMembership(e, t) {
          this._membership.get(e) !== t && (this._membership.set(e, t), this._membershipDirty = !0);
        }
        removeMembership(e) {
          this._membership.delete(e) && (this._membershipDirty = !0);
        }
        removeProjectIfEmpty(e) {
          for (const i of this._membership.values()) if (i === e) return;
          const t = this._projectRowsById.get(e);
          if (!t) return;
          this._projectRowsById.delete(e);
          const n = UTt(t.workspaceIdentifier);
          n !== null && this._projectRowIdByCanonicalKey.get(n) === e && this._projectRowIdByCanonicalKey.delete(n), this._projectRows.set(this._projectRows.value.filter(i => i.id !== e)), this._projectsDirty = !0;
        }
        getMembership(e) {
          return this._membership.get(e);
        }
        rekeyMembership(e, t, n) {
          const i = this._membership.get(e);
          if (!i) return;
          this._membership.delete(e), this._membership.set(t, i), this._membershipDirty = !0;
          const r = this.findProjectRow(i);
          r && (r.updateWorkspaceIdentifier(n), r.lastUpdatedAt.set(Date.now()), this._projectsDirty = !0);
        }
        repairLocalWorkspaceIdentifier(e) {
          const t = e.projectId ?? this.getMembership(e.composerId);
          if (!t) return;
          const n = this.findProjectRow(t);
          n && this._alignAgentIdentifierToRow(e, n);
        }
        _alignAgentIdentifierToRow(e, t) {
          if (fee(e.workspaceIdentifier) && !fee(t.workspaceIdentifier)) {
            e.workspaceIdentifier = t.workspaceIdentifier;
            return;
          }
          const n = UTt(e.workspaceIdentifier),
            i = UTt(t.workspaceIdentifier);
          n !== null && n === i && e.workspaceIdentifier.id !== t.workspaceIdentifier.id && (e.workspaceIdentifier = t.workspaceIdentifier);
        }
        ensureCloudAssignment(e, t, n) {
          const i = this.getMembership(e),
            r = i ? this.findProjectRow(i) : void 0;
          if (i && r) return;
          const s = this.createProject(t, n);
          this.setMembership(e, s);
        }
        renameProject(e, t) {
          const n = this.findProjectRow(e);
          if (!n) throw new Error(`Unknown ${this._source} agent project: ${e}`);
          n.name.set(t), n.lastUpdatedAt.set(Date.now()), this._projectsDirty = !0, this.persistAll();
        }
        archiveProject(e) {
          const t = this.findProjectRow(e);
          if (!t) throw new Error(`Unknown ${this._source} agent project: ${e}`);
          t.isArchived.set(!0), t.lastUpdatedAt.set(Date.now()), this._projectsDirty = !0, this.persistAll();
        }
      };
    }
  });
function R6_(e) {
  const t = e.trackedGitRepos.value[0],
    n = t?.repoUrl.value?.trim(),
    i = qFh(t?.activeBranchName.value);
  if (!(!n || !i)) return {
    repoUrl: n,
    branchName: i
  };
}
var pFo = W({
  "agentHeaderPrIdentity.js"() {
    "use strict";

    I(), we(), M6n(), L1(), Dir();
  }
});
function qor(e, t) {
  return e.hasBlockingPendingActions ? "needs_attention" : e.status === "generating" ? "in_progress" : e.hasPendingPlan ? "needs_attention" : e.isProject === !0 ? "done" : t && bR_({
    composer: e,
    backgroundWorkService: t.backgroundWorkService,
    experimentService: t.experimentService,
    composerId: t.composerId
  }) && M6_(t.backgroundWorkService, t.composerId) ? "in_progress" : "done";
}
function mFo(e) {
  const t = Bk(e.backgroundWorkItems),
    n = Bk(e.pendingCompletionsRevision);
  return () => {
    t(), n();
  };
}
function M6_(e, t) {
  return e.hasPendingCompletions(t) ? !0 : e.getComposerBackgroundWork(t).some(n => n.kind !== "shell");
}
function D6_(e) {
  return e.isArchived || !e.backgroundWorkService.getComposerBackgroundWork(e.composerId).some(n => n.kind !== "shell") ? "done" : e.experimentService.checkFeatureGate("long_running_jobs", {
    disableExposureLog: !1
  }) ? "in_progress" : "done";
}
function P6_(e) {
  return e.header.hasBlockingPendingActions === !0 || e.header.hasPendingPlan === !0 ? "needs_attention" : D6_(e);
}
function L6_(e) {
  const t = N6_(e);
  return (t === "done" || t === "error") && e.projectHasBlockedWorker ? "needs_attention" : t;
}
function vVh(e) {
  const {
      legacyStatus: t,
      workflowStatus: n,
      isKilled: i,
      isProject: r
    } = e,
    s = i !== !0 && n === _d.WAITING_FOR_BACKGROUND_WORK,
    o = t === void 0 ? void 0 : s && r && t !== yo.ERROR ? "done" : vFh({
      status: t,
      isKilled: i
    });
  return L6_({
    composerDerivedStatus: e.composerDerivedStatus,
    cloudMappedStatus: o,
    isCloudStatusFromLoadedRun: e.isCloudStatusFromLoadedRun,
    isCloudTurnActive: i !== !0 && nKt({
      legacyStatus: t,
      workflowStatus: n
    }),
    projectHasBlockedWorker: e.projectHasBlockedWorker,
    holdParkedAsWorking: s && !r
  });
}
function _Vh(e) {
  return vVh({
    legacyStatus: e.run.status,
    workflowStatus: e.run.workflowStatus,
    isKilled: e.run.isKilled,
    isProject: !1,
    composerDerivedStatus: e.composerDerivedStatus,
    isCloudStatusFromLoadedRun: !0,
    projectHasBlockedWorker: !1
  });
}
function N6_(e) {
  const {
    composerDerivedStatus: t,
    cloudMappedStatus: n,
    isCloudTurnActive: i,
    isCloudStatusFromLoadedRun: r,
    holdParkedAsWorking: s
  } = e;
  return t === void 0 ? n ?? "done" : t === "needs_attention" || n === "needs_attention" ? "needs_attention" : t === "error" || n === "error" ? "error" : n === void 0 ? t : i ? r ? "in_progress" : t : s ? "in_progress" : "done";
}
var gFo = W({
  "agentStatusMapper.js"() {
    "use strict";

    I(), Yy(), fir(), Rp(), lpe();
  }
});
function bVh(e) {
  const t = new Set(),
    n = [];
  for (const i of e) {
    if (t.has(i.id)) continue;
    t.add(i.id);
    const {
      delivery: r,
      ...s
    } = i;
    n.push(s);
  }
  return n;
}
function yVh(e) {
  return (e?.toLowerCase() ?? "").includes("not found") ? "not_found" : "unknown";
}
function O6_(e) {
  return e.kind === "mcp_tool" ? "Run MCP tool" : e.headline.trim() || "Repository write";
}
function F6_(e) {
  const t = e.pullRequest;
  return t?.title ? t.title : t?.repository !== void 0 && t.number !== void 0 ? `${t.repository}#${t.number}` : e.target;
}
function B6_(e, t) {
  return Wo.from(e).code === ps.PermissionDenied ? {
    severity: "info",
    message: zor
  } : {
    severity: "warning",
    message: `Couldn't ${t === "approved" ? "approve" : "deny"} the request: ${e instanceof Error ? e.message : String(e)}`
  };
}
var zor,
  Kor,
  Z4n = W({
    "agentLifecycleTypes.js"() {
      "use strict";

      I(), fm(), zor = "This request was already decided on another device or has expired.", Kor = Object.freeze([]);
    }
  }),
  fFo,
  SVh = W({
    "agentRepositoryService.js"() {
      "use strict";

      I(), Z4n(), fFo = class extends Error {
        constructor(e) {
          const t = e.backendMessage || "unknown error";
          super(`Agent queue mutation failed (${e.operation}) for ${e.agentId}: ${t}`), this.name = "AgentQueueMutationError", this.operation = e.operation, this.reason = yVh(e.backendMessage), this.agentId = e.agentId, this.backendMessage = t;
        }
      };
    }
  }),
  kVh,
  wVh,
  U6_ = W({
    "cloudAgentChatBlobStore.js"() {
      "use strict";

      I(), Rp(), Ov(), eo(), Cw(), _1t(), MKt(), kVh = 16, wVh = class {
        constructor(e, t, n) {
          this.cachedBlobKeys = new Set(), this._abortController = new AbortController(), this._remoteSemaphore = new l7e(kVh), this._cacheReads = 0, this._networkReads = 0;
          const i = this._abortController.signal;
          this._store = vit({
            getBlobFromCache: r => t.getBlob(e, r),
            getBlobFromRemote: r => this._remoteSemaphore.withSemaphore(async () => (i.throwIfAborted(), (await (await n.backgroundComposerClient()).getBlobForAgentKV(new LLe({
              bcId: e,
              blobId: r
            }), {
              signal: i,
              headers: od(zn())
            })).blobData)),
            setBlobInCache: (r, s) => {
              i.aborted || t.setBlob(e, r, s);
            },
            onBlobResolved: (r, s, o) => {
              this.cachedBlobKeys.add(k4(r)), o === "cache" ? this._cacheReads++ : this._networkReads++;
            }
          });
        }
        async getBlob(e, t) {
          const n = this._abortController.signal;
          n.throwIfAborted();
          const i = await this._store.getBlob(t);
          return n.throwIfAborted(), i;
        }
        hasBlobCached(e) {
          return this.cachedBlobKeys.has(k4(e));
        }
        get readCounts() {
          return {
            cache: this._cacheReads,
            network: this._networkReads
          };
        }
        dispose() {
          this._abortController.abort(), this._store.clear();
        }
      };
    }
  });
function $6_(e) {
  const {
    diffStats: t,
    composerLines: n
  } = e;
  return t ? {
    files: t.totalFiles,
    added: t.totalAdded,
    removed: t.totalRemoved
  } : {
    files: 0,
    added: n.totalLinesAdded ?? 0,
    removed: n.totalLinesRemoved ?? 0
  };
}
var H6_ = W({
  "cloudCommittedDiffCounts.js"() {
    "use strict";

    I();
  }
});
function CVh(e) {
  return e?.startsWith(vFo) === !0;
}
function TVh(e) {
  if (e?.action) switch (e.action.case) {
    case "userMessageAction":
      return e.action.value.userMessage;
    case "subscriptionNotificationAction":
      return e.action.value.notifications.at(-1);
    case "startPlanAction":
      return e.action.value.userMessage;
    case void 0:
      return;
    default:
      return;
  }
}
async function EVh(e, t, n) {
  const i = e.selectedContext ? await Xqt(Vh(), e.selectedContext, n, t) : {},
    r = e.simulatedMsgReason,
    s = r !== void 0 && r !== Jp.UNSPECIFIED,
    o = E5n(e.simulatedMessageMetadata);
  return new Nv({
    type: kr.HUMAN,
    text: e.text ?? "",
    richText: e.richText,
    isSimulatedMsg: e.isSimulatedMsg,
    ...(s && {
      simulatedMsgReason: r,
      ...(o !== void 0 && {
        simulatedMessageMetadata: o
      })
    }),
    ...i
  });
}
async function W6_(e, t, n, i) {
  const r = TVh(e.originalConversationAction);
  if (!r) return;
  const s = await EVh(r, n, i),
    o = await t.getContextObjectFromPopulatedConversationMessage(s, r.selectedContext),
    a = r.simulatedMsgReason,
    c = a !== void 0 && a !== Jp.UNSPECIFIED,
    l = E5n(r.simulatedMessageMetadata),
    u = s.text ?? "",
    h = s.richText && MCt(s.richText);
  if (u.trim().length > 0 || (h?.trim().length ?? 0) > 0 || qzi(o)) return {
    text: u,
    richText: h && h.length > 0 ? h : void 0,
    messageId: r.messageId,
    context: o,
    isSimulatedMsg: r.isSimulatedMsg,
    ...(c && {
      simulatedMsgReason: a
    }),
    ...(c && l !== void 0 && {
      simulatedMessageMetadata: l
    })
  };
}
async function G6_(e, t) {
  let n;
  const i = [];
  for (const r of e) {
    const s = yFh(r),
      o = TVh(r.conversationAction);
    if (o === void 0 || (o.selectedContext?.selectedImages.length ?? 0) === 0) {
      i.push(s);
      continue;
    }
    try {
      n ??= t.getBlobStore();
      const a = await EVh(o, t.structuredLogService, await n),
        {
          selectedImages: c
        } = await t.selectedContextService.getContextObjectFromPopulatedConversationMessage(a, void 0);
      i.push(c !== void 0 && c.length > 0 ? {
        ...s,
        contextOverride: {
          ...zS(),
          selectedImages: c
        }
      } : s);
    } catch (a) {
      t.structuredLogService.warn("background_composer", "CloudAgentRepository: failed to hydrate queued follow-up images", {
        followupId: r.followupId,
        error: a instanceof Error ? a : void 0
      }), i.push(s);
    }
  }
  return i;
}
function xEe(e) {
  const t = e?.trim();
  return t && t.length > 0 ? t : void 0;
}
function j6_(e) {
  const t = xEe(e.subagentComposerId);
  if (t === void 0) return;
  const n = xEe(e.parentToolCallId);
  for (const i of Object.values(e.parentHandle?.data.conversationMap ?? {})) {
    const r = i?.toolFormerData;
    if (r?.tool !== ct.TASK_V2) continue;
    const s = r.toolCall?.tool.case === "taskToolCall" ? r.toolCall.tool.value.args : void 0,
      o = r.toolCall?.tool.case === "taskToolCall" ? r.toolCall.tool.value.result : void 0,
      a = o?.result.case === "success" ? xEe(o.result.value.agentId) : void 0,
      c = [xEe(r.additionalData?.subagentComposerId), xEe(s?.agentId), xEe(s?.resume), a],
      l = xEe(r.toolCallId),
      u = n !== void 0 && (l === n || i.bubbleId === n);
    if (n !== void 0 && !u || n === void 0 && !c.includes(t)) continue;
    const h = xEe(r.params?.prompt) ?? xEe(s?.prompt) ?? xEe(s?.description) ?? xEe(r.params?.description);
    if (h === void 0) continue;
    const p = n ?? l ?? i.bubbleId;
    return {
      text: h,
      richText: h,
      messageId: `${vFo}${p}`,
      subagentSpawnTaskToolCallId: p
    };
  }
}
function IVh(e) {
  if (!e) return {
    existingConversationMap: {},
    existingConversationHeaders: [],
    kickoffMessageId: void 0,
    shouldClearPendingKickoffPrompt: !1
  };
  const t = e.text,
    n = e.richText;
  if (!(t.trim().length > 0 || (n?.trim().length ?? 0) > 0 || qzi(e.context))) return {
    existingConversationMap: {},
    existingConversationHeaders: [],
    kickoffMessageId: void 0,
    shouldClearPendingKickoffPrompt: !0
  };
  const r = e.messageId,
    s = e.simulatedMsgReason === Jp.SUBSCRIPTION ? I1h({
      text: t,
      metadata: {
        title: e.simulatedMessageMetadata?.title,
        url: e.simulatedMessageMetadata?.url
      }
    }) : void 0,
    o = {
      ...Ef(),
      type: kr.HUMAN,
      text: t,
      richText: n ?? t,
      isSimulatedMsg: e.isSimulatedMsg,
      simulatedMsgReason: e.simulatedMsgReason,
      simulatedMessageMetadata: e.simulatedMessageMetadata,
      ...(s !== void 0 ? {
        eventNotification: s
      } : {}),
      subagentSpawnTaskToolCallId: e.subagentSpawnTaskToolCallId,
      context: e.context ? JSON.parse(JSON.stringify(e.context)) : void 0,
      bubbleId: r
    };
  return {
    existingConversationMap: {
      [o.bubbleId]: o
    },
    existingConversationHeaders: [jE(o)],
    kickoffMessageId: r,
    shouldClearPendingKickoffPrompt: !1
  };
}
function V6_(e, t) {
  return t ? e.turns.length > 0 ? {
    existingConversationMap: {},
    existingConversationHeaders: [],
    kickoffMessageId: void 0,
    shouldClearPendingKickoffPrompt: !0
  } : IVh(t) : {
    existingConversationMap: {},
    existingConversationHeaders: [],
    kickoffMessageId: void 0,
    shouldClearPendingKickoffPrompt: !1
  };
}