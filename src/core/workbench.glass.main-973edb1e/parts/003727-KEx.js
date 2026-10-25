function KEx(t, e, n) {
  return VEx(t, e, n, "prepare", "source", (i, r, s) => {
    const o = s?.header;
    return r?.header.id !== t || !o ? !1 : i.promoteNewAgentTabs(t, e, {
      targetWorkspaceIdentifier: o.environment.value,
      isCrossWorkspaceHandoff: !0,
      targetIsLocal: o.source === "local",
      preserveSourceStateForStagedHandoff: !0
    }) && UP.hasPendingMigratedTabsReplayForAgent(e);
  }) === !0;
}
function YEx(t) {
  return UP.armPendingMigratedTabsReplayCleanupForAgent(t);
}
function XEx(t) {
  return UP.discardPendingMigratedTabsReplayForAgent(t), !0;
}
function QEx({
  agentRepositoryService: t,
  logService: e,
  tilesetsController: n,
  onAgentMigrationHandoff: i,
  selectedAgentId: r,
  resolvedAgentReference: s
}) {
  const o = HJi(d => {
      KEx(d.oldAgentId, d.newAgentId, {
        agentRepositoryService: t,
        logService: e,
        resolvedAgentReference: s
      }) && d.onPrepared();
    }, [t, e, s]),
    a = HJi(d => {
      XEx(d.newAgentId) && d.onDiscarded();
    }, []),
    l = HJi((d, h, p) => {
      try {
        var f = clu();
        const g = r === d,
          _ = () => {
            n?.retargetAgent(d, h), g && i(d, h);
          };
        if (p.hasStagedTabHandoff) {
          YEx(h), p.onStagedTabHandoffReplayArmed?.(), _();
          return;
        }
        if (p.sourceFinalizedBeforeHandoff) {
          e.warn(`[GlassRoot] migration_tab_transition.handoff_live_promote_skipped_source_finalized oldAgentId=${d} newAgentId=${h}`), _();
          return;
        }
        const b = t.getAgentHeader(h),
          y = f.u(t.getAgent(d));
        try {
          const S = y ?? (s?.header.id === d ? s : void 0),
            k = S?.header.id,
            w = S?.workspaceFactory.workspace.value;
          k !== d ? e.warn(`[GlassRoot] migration_tab_transition.handoff_tab_promotion_skipped_wrong_source oldAgentId=${d} newAgentId=${h} resolvedAgentId=${k ?? "<unknown>"} targetSource=${b?.source ?? "<unknown>"} targetWorkspaceId=${b?.environment.value.id ?? "<unknown>"}`) : w ? t9(w, dh).promoteNewAgentTabs(d, h, {
            targetWorkspaceIdentifier: b?.environment.value,
            isCrossWorkspaceHandoff: !0,
            targetIsLocal: b?.source === "local"
          }) === !0 || e.warn(`[GlassRoot] migration_tab_transition.handoff_tab_promotion_failed_continuing oldAgentId=${d} newAgentId=${h} targetSource=${b?.source ?? "<unknown>"} targetWorkspaceId=${b?.environment.value.id ?? "<unknown>"}`) : e.warn(`[GlassRoot] migration_tab_transition.handoff_tab_promotion_unavailable oldAgentId=${d} newAgentId=${h} targetSource=${b?.source ?? "<unknown>"} targetWorkspaceId=${b?.environment.value.id ?? "<unknown>"}`);
        } catch (S) {
          e.error(`[GlassRoot] migration_tab_transition.handoff_failed oldAgentId=${d} newAgentId=${h} targetSource=${b?.source ?? "<unknown>"} targetWorkspaceId=${b?.environment.value.id ?? "<unknown>"}`, S);
        }
        _();
      } catch (g) {
        f.e = g;
      } finally {
        f.d();
      }
    }, [i, t, e, r, s, n]),
    c = HJi(d => {
      l(d.oldAgentId, d.newAgentId, {
        hasStagedTabHandoff: d.hasStagedTabHandoff === !0,
        sourceFinalizedBeforeHandoff: d.sourceFinalizedBeforeHandoff === !0,
        onStagedTabHandoffReplayArmed: d.onStagedTabHandoffReplayArmed
      });
    }, [l]),
    u = HJi(d => {
      try {
        var h = clu();
        const p = t.getAgentHeader(d.restoredAgentId),
          f = r === d.failedAgentId,
          g = h.u(t.getAgent(d.failedAgentId));
        try {
          const _ = g ?? (s?.header.id === d.failedAgentId ? s : void 0),
            b = _?.header.id,
            y = _?.workspaceFactory.workspace.value;
          b !== d.failedAgentId ? e.warn(`[GlassRoot] migration_tab_transition.rollback_tab_promotion_skipped_wrong_source failedAgentId=${d.failedAgentId} restoredAgentId=${d.restoredAgentId} resolvedAgentId=${b ?? "<unknown>"} targetSource=${p?.source ?? "<unknown>"} targetWorkspaceId=${p?.environment.value.id ?? "<unknown>"}`) : y ? t9(y, dh).promoteNewAgentTabs(d.failedAgentId, d.restoredAgentId, {
            targetWorkspaceIdentifier: p?.environment.value,
            isCrossWorkspaceHandoff: !0,
            targetIsLocal: p?.source === "local"
          }) === !0 || e.warn(`[GlassRoot] migration_tab_transition.rollback_tab_promotion_skipped failedAgentId=${d.failedAgentId} restoredAgentId=${d.restoredAgentId} targetSource=${p?.source ?? "<unknown>"} targetWorkspaceId=${p?.environment.value.id ?? "<unknown>"}`) : e.warn(`[GlassRoot] migration_tab_transition.rollback_tab_promotion_unavailable failedAgentId=${d.failedAgentId} restoredAgentId=${d.restoredAgentId} targetSource=${p?.source ?? "<unknown>"} targetWorkspaceId=${p?.environment.value.id ?? "<unknown>"}`);
        } catch (_) {
          e.error(`[GlassRoot] migration_tab_transition.rollback_handoff_failed failedAgentId=${d.failedAgentId} restoredAgentId=${d.restoredAgentId} targetSource=${p?.source ?? "<unknown>"} targetWorkspaceId=${p?.environment.value.id ?? "<unknown>"}`, _);
        }
        n?.retargetAgent(d.failedAgentId, d.restoredAgentId), f && i(d.failedAgentId, d.restoredAgentId);
      } catch (p) {
        h.e = p;
      } finally {
        h.d();
      }
    }, [t, e, i, r, s, n]);
  return {
    handleMigrationTabHandoffPrepareRequested: o,
    handleMigrationTabHandoffDiscardRequested: a,
    handleMigrationHandoffRequested: c,
    handleMigrationRollbackRequested: u
  };
}
E(), Rt(), Sn(), Ja(), Lk(), eXt(), sKe(), Alt(), ul(), vb(), eRn(), Ug(), qf();
import { c as mno } from "./react-runtime/react/esm-compiler-runtime-production.js";
fK(), Dp(), Dw(), _I(), ax(), Ice(), wPt(), put(), Mee(), E(), _a(), vb(), Fb();
function ZEx(t, e) {
  const n = t.subagentParentId?.trim(),
    i = t.source === "local" || t.source === "cloud";
  return !n || n === t.id || e?.id !== n || !jf(e) || !i ? !1 : t.subagentTypeName === Oke ? !0 : t.source === "cloud" && e.source === "cloud" && t.subagentTypeName === void 0 && !nAi(t.cloudSource);
}
Fb(), Qn_(), mm(), E();
import { c as JEx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as eIx } from "./react-runtime/react/esm-index-production.js";
var tIx = () => {},
  nIx = () => tIx;
function iIx(t) {
  return {
    source: t,
    branchName: t.branchName,
    lastInteractionAt: t.lastInteractionAt
  };
}
function rIx(t) {
  const e = t.branches.value;
  return {
    source: t,
    repoUrlSource: t.repoUrl,
    repoUrl: t.repoUrl.value,
    activeBranchSource: t.activeBranchName,
    activeBranch: t.activeBranchName.value,
    branchesSource: t.branches,
    branchesValue: e,
    branches: e.map(iIx)
  };
}
function sIx(t) {
  const e = t.trackedGitRepos.value;
  return {
    source: t,
    nameSource: t.name,
    name: t.name.value,
    statusSource: t.status,
    status: t.status.value,
    hasUnreadMessagesSource: t.hasUnreadMessages,
    hasUnreadMessages: t.hasUnreadMessages.value,
    lastUpdatedAtSource: t.lastUpdatedAt,
    lastUpdatedAt: t.lastUpdatedAt.value,
    prUrlSource: t.prUrl,
    prUrl: t.prUrl.value,
    environmentSource: t.environment,
    environment: t.environment.value,
    isArchivedSource: t.isArchived,
    isArchived: t.isArchived.value,
    trackedRepositoriesSource: t.trackedGitRepos,
    trackedRepositoriesValue: e,
    trackedRepositories: e.map(rIx)
  };
}
function oIx(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n],
      r = e[n];
    if (i.source !== r.source || i.branchName !== r.branchName || i.lastInteractionAt !== r.lastInteractionAt) return !1;
  }
  return !0;
}
function aIx(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n],
      r = e[n];
    if (i.source !== r.source || i.repoUrlSource !== r.repoUrlSource || i.repoUrl !== r.repoUrl || i.activeBranchSource !== r.activeBranchSource || i.activeBranch !== r.activeBranch || i.branchesSource !== r.branchesSource || i.branchesValue !== r.branchesValue || !oIx(i.branches, r.branches)) return !1;
  }
  return !0;
}
function lIx(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n],
      r = e[n];
    if (i.source !== r.source || i.nameSource !== r.nameSource || i.name !== r.name || i.statusSource !== r.statusSource || i.status !== r.status || i.hasUnreadMessagesSource !== r.hasUnreadMessagesSource || i.hasUnreadMessages !== r.hasUnreadMessages || i.lastUpdatedAtSource !== r.lastUpdatedAtSource || i.lastUpdatedAt !== r.lastUpdatedAt || i.prUrlSource !== r.prUrlSource || i.prUrl !== r.prUrl || i.environmentSource !== r.environmentSource || i.environment !== r.environment || i.isArchivedSource !== r.isArchivedSource || i.isArchived !== r.isArchived || i.trackedRepositoriesSource !== r.trackedRepositoriesSource || i.trackedRepositoriesValue !== r.trackedRepositoriesValue || !aIx(i.trackedRepositories, r.trackedRepositories)) return !1;
  }
  return !0;
}
function cIx(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n],
      r = e[n];
    if (i.id !== r.id || i.name !== r.name || i.lastUpdatedAt !== r.lastUpdatedAt || i.source !== r.source || i.status !== r.status || i.hasUnreadMessages !== r.hasUnreadMessages || i.projectLabel !== r.projectLabel || i.isArchived !== r.isArchived || i.isProjectThread !== r.isProjectThread || i.isProject !== r.isProject || i.isSideChat !== r.isSideChat || i.prUrl !== r.prUrl) return !1;
  }
  return !0;
}
function sQb(t) {
  return Object.freeze(t.map(e => Object.freeze({
    ...e
  })));
}
function oQb(t, e) {
  const n = t.map(sIx),
    i = [];
  for (const r of t) {
    const s = e(r);
    s !== void 0 && i.push(s);
  }
  return {
    projection: n,
    items: i
  };
}
function uIx(t, e) {
  const n = [t.name.onChange(e), t.status.onChange(e), t.hasUnreadMessages.onChange(e), t.lastUpdatedAt.onChange(e), t.prUrl.onChange(e), t.environment.onChange(e), t.isArchived.onChange(e)];
  t.isProject !== void 0 && n.push(t.isProject.onChange(e));
  let i = [];
  const r = () => {
      for (const l of i) l.dispose();
      i = [];
    },
    s = () => {
      for (const l of t.trackedGitRepos.value) i.push(l.repoUrl.onChange(e), l.activeBranchName.onChange(e), l.branches.onChange(e));
    },
    o = t.trackedGitRepos.onChange(() => {
      r(), s(), e();
    });
  s();
  let a = !1;
  return {
    dispose: () => {
      if (!a) {
        a = !0, o.dispose(), r();
        for (const l of n) l.dispose();
      }
    }
  };
}
function dIx(t, e) {
  const n = oQb(t, e);
  let i = n.projection,
    r = sQb(n.items),
    s = !0,
    o = 0,
    a;
  const l = new Set(),
    c = () => {
      for (const f of [...l]) l.has(f) && f.notify();
    },
    u = () => {
      s = !0, o += 1, c();
    },
    d = () => {
      if (!s) return r;
      const f = o,
        g = oQb(t, e),
        _ = !lIx(i, g.projection) || !cIx(r, g.items);
      return i = g.projection, _ && (r = sQb(g.items)), s = f !== o, r;
    },
    h = () => {
      a = t.map(f => uIx(f, u));
    },
    p = () => {
      for (const f of a ?? []) f.dispose();
      a = void 0;
    };
  return {
    subscribe(f) {
      const g = {
        notify: f
      };
      l.add(g), s = !0, a === void 0 && h();
      const _ = r;
      d(), r !== _ && c();
      let b = !1;
      return () => {
        b || (b = !0, s = !0, l.delete(g), l.size === 0 && p());
      };
    },
    getActiveSnapshot: d,
    getRetainedSnapshot: () => r
  };
}
function hIx(t, e, n) {
  const i = JEx(3);
  let r;
  i[0] !== t || i[1] !== n ? (r = dIx(t, n), i[0] = t, i[1] = n, i[2] = r) : r = i[2];
  const s = r,
    o = e ? s.subscribe : nIx,
    a = e ? s.getActiveSnapshot : s.getRetainedSnapshot;
  return eIx(o, a, a);
}
OOi(), pu(), F0(), E();
import { c as pIx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as mIx } from "./react-runtime/react/esm-index-production.js";
function aQb(t, e) {
  const n = pIx(4),
    i = t.value;
  let r;
  n[0] !== e || n[1] !== t || n[2] !== i ? (r = {
    subscribe(o) {
      if (!e) return fIx;
      const a = t.onChange(o);
      return () => a.dispose();
    },
    getSnapshot() {
      return e ? t.value : i;
    }
  }, n[0] = e, n[1] = t, n[2] = i, n[3] = r) : r = n[3];
  const s = r;
  return mIx(s.subscribe, s.getSnapshot, s.getSnapshot);
}
function fIx() {}
E(), q$(), vv(), Sd(), JYt(), Mle(), MMs(), WAf(), STe(), A2(), Loc(), B9_(), xc(), pu(), Yn();
import { useEffect as gIx, useMemo as lQb, useState as vIx } from "./react-runtime/react/esm-index-production.js";
var cQb = {
    status: "unavailable"
  },
  _Ix = {
    status: "loading"
  };
function bIx(t) {
  const e = _l("cloud_canvas_skill"),
    n = t.agentReference?.header.source === "cloud",
    i = h9v(t.agentReference, e),
    r = Qe(a5),
    s = Qe(a_),
    o = Np(t.agentWorkspace, a_),
    a = Np(t.agentWorkspace, a5),
    l = Np(t.agentWorkspace, r9),
    c = Np(t.agentWorkspace, J_),
    u = Np(t.agentWorkspace, el),
    d = t.agentReference?.header.id ?? "",
    h = n && i && l !== void 0 && c !== void 0,
    p = `${h}:${d}`,
    [f, g] = vIx(),
    _ = f?.key === p ? f.directory : void 0;
  gIx(() => {
    if (!h || l === void 0 || c === void 0) return;
    let I = !1;
    return REt(c.getWorkspace(), l).then(A => {
      I || g({
        key: p,
        directory: A
      });
    }), () => {
      I = !0;
    };
  }, [h, p, l, c]);
  const b = F9_({
      agentId: d,
      canvasService: r,
      enabled: t.enabled && i && n && _ !== void 0,
      sourceDirectory: _
    }),
    y = mPv({
      canvasService: a,
      enabled: t.enabled && i && !n && t.agentWorkspace !== void 0
    }),
    S = gnc({
      canvasService: r,
      enabled: t.enabled && i && n
    }),
    k = lQb(() => n ? TCl(b, S) : y, [b, n, y, S]),
    w = n ? r : a,
    T = n ? s : o;
  return lQb(() => {
    if (!t.enabled || !i || !t.agentWorkspace || !T || !w || !u) return cQb;
    switch (k.status) {
      case "loading":
        return _Ix;
      case "unavailable":
        return cQb;
      case "ready":
        {
          const I = new Map(k.entries.map(A => [A.file.path, A]));
          return {
            status: "ready",
            candidates: k.entries.map(A => ({
              id: A.file.path,
              name: A.name,
              lastUpdatedAt: A.lastModifiedAt
            })),
            open: async A => {
              try {
                const P = I.get(A),
                  M = P?.file.resource.scheme === Fgs || P !== void 0 && s9e(P.file.path) !== void 0;
                if (!P || !M && !(await T.exists(n ? P.file.preview.resource : P.file.resource))) {
                  eRi(u, {
                    status: "unavailable"
                  });
                  return;
                }
                const N = await w.openCanvasPath(A, {
                  ownerAgentId: n && !M ? t.agentReference?.header.id : void 0,
                  sourceResource: M ? void 0 : P.file.resource
                });
                eRi(u, N ? {
                  status: "opened"
                } : {
                  status: "failed"
                });
              } catch {
                eRi(u, {
                  status: "failed"
                });
              }
            }
          };
        }
      default:
        return k;
    }
  }, [i, w, T, k, n, u, t.agentReference, t.agentWorkspace, t.enabled]);
}
E(), vb(), o6(), zd();
import { c as yIx } from "./react-runtime/react/esm-compiler-runtime-production.js";
function SIx({
  filesEnabled: t,
  isCloudDraft: e,
  hasWorkspace: n,
  hasCloudAgent: i
}) {
  return !t || e ? "hidden" : n || i ? "available" : "loading";
}
function kIx(t) {
  const e = yIx(13),
    {
      activeAgentReference: n,
      filterMode: i,
      fromSettings: r,
      open: s
    } = t,
    o = r === void 0 ? !1 : r,
    a = s6(n, Oc.Search | Oc.Editor),
    l = s && !o && i !== "actions" && i !== "agents" && i !== "projects" && i !== "settings",
    c = n?.header.source === "draft" && n.header.targetEnvironment.type === "new",
    u = n?.header.source === "cloud" ? n.header.id : void 0,
    d = n?.header.source === "cloud" ? n.header.trackedGitRepos.value : void 0;
  let h;
  e[0] !== d ? (h = d ? Fk(d) : [], e[0] = d, e[1] = h) : h = e[1];
  const p = h,
    f = a !== void 0,
    g = u !== void 0;
  let _;
  e[2] !== l || e[3] !== c || e[4] !== f || e[5] !== g ? (_ = SIx({
    filesEnabled: l,
    isCloudDraft: c,
    hasWorkspace: f,
    hasCloudAgent: g
  }), e[2] = l, e[3] = c, e[4] = f, e[5] = g, e[6] = _) : _ = e[6];
  const b = _,
    y = l ? a : void 0,
    S = l ? u : void 0;
  let k;
  return e[7] !== a || e[8] !== p || e[9] !== b || e[10] !== y || e[11] !== S ? (k = {
    fileSectionState: b,
    fileSearchWorkspace: y,
    editorWorkspace: a,
    cloudAgentBcId: S,
    cloudAgentRepoUrls: p
  }, e[7] = a, e[8] = p, e[9] = b, e[10] = y, e[11] = S, e[12] = k) : k = e[12], k;
}
E(), xS(), ul(), O_(), ire(), RPs(), t1e();
import { c as wIx } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Ve(), MP(), O_(), eme(), w_();
import { c as CIx } from "./react-runtime/react/esm-compiler-runtime-production.js";
var TIx = [];
function EIx(t, e, n) {
  const i = [];
  uQb(t, e, i);
  const r = [];
  for (const s of i) r.push(s.environment.onChange(n), s.trackedGitRepos.onChange(n), kvl(s.trackedGitRepos, n));
  return () => x1(...r);
}
function uQb(t, e, n) {
  const i = e - Mwl;
  return [...aGf(t, i, n), ...uGf(t, i, n)].sort((s, o) => (o.lastUsedAt ?? 0) - (s.lastUsedAt ?? 0));
}
function dQb(t, e) {
  if (t === e) return !0;
  if (t === void 0 || e === void 0 || t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function IIx(t, e) {
  return t.type !== e.type || t.id !== e.id || t.name !== e.name || t.lastUsedAt !== e.lastUsedAt ? !1 : t.type === "workspace" && e.type === "workspace" ? t.workspaceIdentifier === e.workspaceIdentifier && t.remoteAuthority === e.remoteAuthority && dQb(t.repoUrls, e.repoUrls) : t.type === "repo" && e.type === "repo" ? dQb(t.repoUrls, e.repoUrls) && t.logicalEnvironmentId === e.logicalEnvironmentId : !1;
}
function xIx(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (!IIx(t[n], e[n])) return !1;
  return !0;
}
function AIx(t, e) {
  const n = CIx(7),
    i = cN(),
    r = e ? t : TIx;
  let s;
  n[0] !== r || n[1] !== i ? (s = r.length === 0 ? void 0 : l => EIx(r, i, l), n[0] = r, n[1] = i, n[2] = s) : s = n[2];
  let o;
  n[3] !== t || n[4] !== i ? (o = () => uQb(t, i), n[3] = t, n[4] = i, n[5] = o) : o = n[5];
  let a;
  return n[6] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    isEqual: xIx
  }, n[6] = a) : a = n[6], Lp(s, o, a);
}
kd(), Yn();
function RIx(t) {
  const e = wIx(13),
    n = Qe(oa),
    i = Qe($1),
    r = Qe(LP);
  let s;
  e[0] !== i ? (s = {
    cloudEnvService: i
  }, e[0] = i, e[1] = s) : s = e[1];
  const {
      cloudProjects: o
    } = e1e(s),
    a = zu(r.sidebarProjects);
  let l;
  e[2] !== a ? (l = a.filter(lS), e[2] = a, e[3] = l) : l = e[3];
  const c = l,
    u = aQb(n.agents, t),
    d = AIx(u, t);
  let h;
  e[4] !== d || e[5] !== c ? (h = Wec({
    recentProjects: d,
    storedWorkspaceProjects: c
  }).filter(lS), e[4] = d, e[5] = c, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] !== o || e[8] !== d ? (f = aDw({
    recentProjects: d,
    cloudProjects: o
  }), e[7] = o, e[8] = d, e[9] = f) : f = e[9];
  const g = f;
  let _;
  return e[10] !== g || e[11] !== p ? (_ = {
    workspaceProjects: p,
    recentCloudTargets: g
  }, e[10] = g, e[11] = p, e[12] = _) : _ = e[12], _;
}
IL(), kd(), Yn(), w_(), pVl();
var PIx = new aa([]),
  MIx = 100;
function DIx(t) {
  return Object.freeze(t.map(e => Object.freeze({
    composerId: e.composerId,
    type: e.type
  })));
}
function NIx(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n],
      r = e[n];
    if (i.composerId !== r.composerId || i.type !== r.type) return !1;
  }
  return !0;
}
function LIx(t) {
  const e = mno(3);
  let n;
  e[0] !== t ? (n = () => DIx(t.getMRUList()), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    isEqual: NIx
  }, e[2] = r) : r = e[2], Lp(t.onDidChangeMRU, i, r);
}
function OIx(t) {
  return t === "cloud" ? "background" : "foreground";
}
function FIx(t, e) {
  const n = (c, u) => u.lastUpdatedAt - c.lastUpdatedAt,
    i = t.filter(c => c.isArchived === !0),
    r = [i.filter(c => !A5s(c)), i.filter(c => c.isProjectThread), i.filter(c => c.isSideChat)].flatMap(c => c.sort(n).slice(0, MIx)),
    s = [...t.filter(c => c.isArchived !== !0), ...r].sort(n),
    o = new Map(s.map(c => [c.id, c])),
    a = [],
    l = new Set();
  for (const c of e) {
    const u = o.get(c.composerId);
    if (!u) continue;
    const d = OIx(u.source);
    c.type !== d || l.has(u.id) || (l.add(u.id), a.push(u));
  }
  return [...a, ...s.filter(c => !l.has(c.id))];
}
function BIx(t) {
  const e = xGb(t.map(n => n.projectLabel));
  return t.map((n, i) => {
    const r = e[i];
    return r === n.projectLabel ? n : {
      ...n,
      projectLabel: r
    };
  });
}
function UIx(t) {
  const e = mno(60),
    n = JS(),
    {
      sidebarVisible: i
    } = WM(n, jIx),
    r = Qe(iu),
    s = Qe(ll),
    o = Qe(fC),
    a = Qe(Ece),
    l = Qe(Om),
    c = XNn(),
    u = Qe(ia),
    d = Qe(jC),
    h = Qe(Fy),
    p = Fyc(),
    f = _re(p, "palette");
  let g;
  e[0] !== p ? (g = p.get("palette")?.open ?? !1, e[0] = p, e[1] = g) : g = e[1];
  const _ = g,
    b = ZDe(),
    y = _l("glass_palette_simplified_tabs"),
    S = E8i(f?.filterMode ?? "all", {
      projectsEnabled: b,
      simplifiedTabs: y
    }),
    k = f?.fromSettings ?? !1;
  let w;
  e[2] !== p || e[3] !== _ ? (w = _ || (p.get("recent-agent-switcher")?.open ?? !1), e[2] = p, e[3] = _, e[4] = w) : w = e[4];
  const T = w,
    {
      workspaceProjects: I,
      recentCloudTargets: A
    } = RIx(T),
    P = Qe(oa),
    M = Qe(UIt),
    N = aQb(P.agents, T),
    O = WIx(P, c),
    U = hIx(N, T, O),
    j = LIx(M);
  let $;
  e[5] !== U || e[6] !== j ? ($ = BIx(FIx(U, j)), e[5] = U, e[6] = j, e[7] = $) : $ = e[7];
  const H = $;
  let W;
  e[8] !== S || e[9] !== k || e[10] !== _ || e[11] !== t.resolvedAgentReference ? (W = {
    activeAgentReference: t.resolvedAgentReference,
    filterMode: S,
    fromSettings: k,
    open: _
  }, e[8] = S, e[9] = k, e[10] = _, e[11] = t.resolvedAgentReference, e[12] = W) : W = e[12];
  const z = kIx(W),
    K = _ && !k && S === "all";
  let G;
  e[13] !== z.fileSearchWorkspace || e[14] !== t.resolvedAgentReference || e[15] !== K ? (G = {
    agentWorkspace: z.fileSearchWorkspace,
    agentReference: t.resolvedAgentReference,
    enabled: K
  }, e[13] = z.fileSearchWorkspace, e[14] = t.resolvedAgentReference, e[15] = K, e[16] = G) : G = e[16];
  const Y = bIx(G),
    Q = zu(t.resolvedAgentReference?.agentEnvironment?.slashMenuItems ?? PIx),
    X = hVl(Q);
  let ee;
  e[17] !== P || e[18] !== s || e[19] !== r || e[20] !== o || e[21] !== a || e[22] !== t.activeSidebarAction || e[23] !== t.onNewAgent || e[24] !== t.onSelectAgent || e[25] !== t.onSetPendingCloudTarget || e[26] !== t.onSetPendingWorkspaceTarget || e[27] !== t.selectedAgent ? (ee = {
    agentRepositoryService: P,
    commandBridgeService: s,
    commandService: r,
    keybindingRouterService: o,
    pendingIntentService: a,
    activeSidebarAction: t.activeSidebarAction,
    onNewAgent: t.onNewAgent,
    onSelectAgent: t.onSelectAgent,
    onSetPendingCloudTarget: t.onSetPendingCloudTarget,
    onSetPendingWorkspaceTarget: t.onSetPendingWorkspaceTarget,
    selectedAgent: t.selectedAgent
  }, e[17] = P, e[18] = s, e[19] = r, e[20] = o, e[21] = a, e[22] = t.activeSidebarAction, e[23] = t.onNewAgent, e[24] = t.onSelectAgent, e[25] = t.onSetPendingCloudTarget, e[26] = t.onSetPendingWorkspaceTarget, e[27] = t.selectedAgent, e[28] = ee) : ee = e[28];
  const {
    executeCommand: te,
    lookupKeybindingLabel: ie,
    handleSelectSlashCommand: re,
    handleSelectWorkspace: se,
    handleOpenLaunchpadFile: oe,
    handleSelectCloudTarget: le,
    handleSelectChat: ce
  } = $Ix(ee);
  let ae;
  if (e[29] !== l || e[30] !== u.applicationUserPersistentStorage.aiSettings) {
    const Ee = l.getAvailableDefaultModels(),
      ye = u.applicationUserPersistentStorage.aiSettings;
    let Te;
    e[32] !== ye.modelOverrideEnabled ? (Te = ye.modelOverrideEnabled ?? [], e[32] = ye.modelOverrideEnabled, e[33] = Te) : Te = e[33];
    const Ce = Te;
    let De;
    e[34] !== ye.modelOverrideDisabled ? (De = ye.modelOverrideDisabled ?? [], e[34] = ye.modelOverrideDisabled, e[35] = De) : De = e[35], ae = $3n(Ee, Ce, De, !1), e[29] = l, e[30] = u.applicationUserPersistentStorage.aiSettings, e[31] = ae;
  } else ae = e[31];
  const de = ae,
    ue = h.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1,
    pe = !d.isBuilt || d.isExtensionDevelopment || ue,
    me = t.selectedAgent === void 0,
    fe = t.activeSidebarAction === void 0 ? t.selectedAgent?.agentId : void 0;
  let be;
  e[36] !== de || e[37] !== Y || e[38] !== H || e[39] !== te || e[40] !== z || e[41] !== oe || e[42] !== ce || e[43] !== le || e[44] !== re || e[45] !== se || e[46] !== me || e[47] !== ie || e[48] !== S || e[49] !== A || e[50] !== fe || e[51] !== pe || e[52] !== i || e[53] !== X || e[54] !== t.onSidebarSettingsChange || e[55] !== t.sidebarSettings || e[56] !== I ? (be = {
    executeCommand: te,
    lookupKeybindingLabel: ie,
    availableModels: de,
    sidebarVisible: i,
    sidebarSettings: t.sidebarSettings,
    onSidebarSettingsChange: t.onSidebarSettingsChange,
    slashCommands: X,
    onSelectSlashCommand: re,
    recentProjects: I,
    onSelectWorkspace: se,
    onOpenLaunchpadFile: oe,
    recentCloudTargets: A,
    onSelectCloudTarget: le,
    isEmptyState: me,
    showDevTools: pe,
    chatItems: H,
    selectedChatId: fe,
    onSelectChat: ce,
    canvasSearchSource: Y,
    fileScope: z,
    filterMode: S
  }, e[36] = de, e[37] = Y, e[38] = H, e[39] = te, e[40] = z, e[41] = oe, e[42] = ce, e[43] = le, e[44] = re, e[45] = se, e[46] = me, e[47] = ie, e[48] = S, e[49] = A, e[50] = fe, e[51] = pe, e[52] = i, e[53] = X, e[54] = t.onSidebarSettingsChange, e[55] = t.sidebarSettings, e[56] = I, e[57] = be) : be = e[57];
  const ge = be;
  let _e;
  return e[58] !== ge ? (_e = {
    paletteConfig: ge
  }, e[58] = ge, e[59] = _e) : _e = e[59], _e;
}
function jIx(t) {
  return {
    sidebarVisible: t.sidebarVisible
  };
}
function $Ix(t) {
  const e = mno(34),
    {
      activeSidebarAction: n,
      agentRepositoryService: i,
      commandBridgeService: r,
      commandService: s,
      keybindingRouterService: o,
      pendingIntentService: a
    } = t;
  let l;
  e[0] !== t.onNewAgent || e[1] !== t.onSelectAgent || e[2] !== t.onSetPendingCloudTarget || e[3] !== t.onSetPendingWorkspaceTarget || e[4] !== t.selectedAgent ? (l = {
    onNewAgent: t.onNewAgent,
    onSelectAgent: t.onSelectAgent,
    onSetPendingCloudTarget: t.onSetPendingCloudTarget,
    onSetPendingWorkspaceTarget: t.onSetPendingWorkspaceTarget,
    selectedAgent: t.selectedAgent
  }, e[0] = t.onNewAgent, e[1] = t.onSelectAgent, e[2] = t.onSetPendingCloudTarget, e[3] = t.onSetPendingWorkspaceTarget, e[4] = t.selectedAgent, e[5] = l) : l = e[5];
  const c = jo(l);
  let u;
  e[6] !== s ? (u = (P, ...M) => {
    const N = M;
    s.executeCommand(P, ...N);
  }, e[6] = s, e[7] = u) : u = e[7];
  const d = u;
  let h;
  e[8] !== o ? (h = P => o.lookupKeybindingLabel(P), e[8] = o, e[9] = h) : h = e[9];
  const p = h;
  let f;
  e[10] !== n || e[11] !== a || e[12] !== c ? (f = P => {
    a.setPendingSlashCommand({
      command: P
    });
    const {
      onNewAgent: M,
      selectedAgent: N
    } = c.current;
    !N && !Ron(n) && M();
  }, e[10] = n, e[11] = a, e[12] = c, e[13] = f) : f = e[13];
  const g = f;
  let _;
  e[14] !== c ? (_ = P => {
    c.current.onSetPendingWorkspaceTarget(P.workspaceIdentifier);
  }, e[14] = c, e[15] = _) : _ = e[15];
  const b = _;
  let y;
  e[16] !== r || e[17] !== d || e[18] !== c ? (y = P => {
    const {
        selectedAgent: M
      } = c.current,
      N = M?.status === "loaded" ? M.reference : void 0;
    if (vwC({
      hasWorkspaceProject: !!P.workspaceProject,
      conversationHeaders: N?.composerDataHandle.data.fullConversationHeadersOnly
    }) === "handoff-to-workspace" && P.workspaceProject) {
      r.emit({
        type: "openExternalFileInEmptyWorkspaceRequested",
        payload: {
          workspaceIdentifier: P.workspaceProject.workspaceIdentifier,
          uri: P.uriString
        }
      });
      return;
    }
    d("glass.openFileInStableTab", {
      uri: st.parse(P.uriString)
    });
  }, e[16] = r, e[17] = d, e[18] = c, e[19] = y) : y = e[19];
  const S = y;
  let k;
  e[20] !== c ? (k = P => {
    c.current.onSetPendingCloudTarget(P);
  }, e[20] = c, e[21] = k) : k = e[21];
  const w = k;
  let T;
  e[22] !== i || e[23] !== d || e[24] !== c ? (T = P => {
    const {
        onSelectAgent: M
      } = c.current,
      N = i.agents.value.find(U => U.id === P);
    if (!N) {
      M(P, {
        resetSelectedSubagent: !0,
        origin: {
          surface: "command"
        }
      });
      return;
    }
    const O = hxT(N);
    if (O.kind === "side-chat") {
      pxT({
        selection: O,
        getAgentHeader: U => i.getAgentHeader(U),
        onSelectAgent: M,
        executeCommand: d
      });
      return;
    }
    i7n({
      header: N,
      onSelectAgent: M,
      origin: {
        surface: "command"
      }
    });
  }, e[22] = i, e[23] = d, e[24] = c, e[25] = T) : T = e[25];
  const I = T;
  let A;
  return e[26] !== d || e[27] !== S || e[28] !== I || e[29] !== w || e[30] !== g || e[31] !== b || e[32] !== p ? (A = {
    executeCommand: d,
    lookupKeybindingLabel: p,
    handleSelectSlashCommand: g,
    handleSelectWorkspace: b,
    handleOpenLaunchpadFile: S,
    handleSelectCloudTarget: w,
    handleSelectChat: I
  }, e[26] = d, e[27] = S, e[28] = I, e[29] = w, e[30] = g, e[31] = b, e[32] = p, e[33] = A) : A = e[33], A;
}
function HIx(t, e) {
  const n = t.trim();
  return n.length > 0 ? n : e ? "New Project" : "New Agent";
}
function WIx(t, e) {
  const n = mno(3);
  let i;
  return n[0] !== t || n[1] !== e ? (i = r => {
    const s = r.subagentParentId?.trim(),
      o = ZEx(r, s ? t.getAgentHeader(s) : void 0),
      a = y1(r);
    if (GNn(r) && !o && !a) return;
    const l = r.environment.value,
      c = Fk(r.trackedGitRepos.value),
      u = jf(r);
    return {
      id: r.id,
      name: HIx(r.name.value, u),
      lastUpdatedAt: r.lastUpdatedAt.value ?? r.createdAt,
      source: r.source,
      status: r.status.value,
      hasUnreadMessages: r.hasUnreadMessages.value,
      projectLabel: DBl(r.targetEnvironment, l, c),
      isArchived: r.isArchived.value,
      isProjectThread: o,
      isProject: u,
      isSideChat: a,
      prUrl: Okl(r, e)
    };
  }, n[0] = t, n[1] = e, n[2] = i) : i = n[2], i;
}
N7i(), Yn(), O7s(), S1(), Dp(), EL(), vv(), ree(), kce(), Gme(), ux(), ax(), Cu(), xc(), Ice(), fu(), Sd(), JG(), Mee(), mm();
import { jsx as $g, jsxs as eWn, Fragment as GIx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var qIx = Pmt(async () => ({
    default: (await Promise.resolve().then(() => (saE(), Uab))).GlassInAppAdOverlay
  })),
  zIx = Pmt(async () => ({
    default: (await Promise.resolve().then(() => (WaE(), Ilb))).FtuxWizardOverlay
  })),
  WJi = {
    floatingPanelTokens: {
      "--glass-panel-offset": "glass-1l4e9jq",
      "--glass-panel-inner-radius": "glass-t50nqr",
      $$css: !0
    },
    floatingPanelSlideClip: {
      kXHlph: "glass-101abm8",
      $$css: !0
    },
    floatingPanelCardTokens: {
      "--glass-panel-radius": "glass-j8ll5q glass-1vlr33m",
      kHBbk8: "glass-c8icb0",
      "--glass-panel-row-fill": "glass-n771lj",
      "--glass-panel-chat-fill": "glass-t6dug9",
      "--glass-panel-surface": "glass-xja0fy",
      "--glass-panel-sidebar-surface": "glass-tqcar3",
      "--glass-panel-hairline": "glass-1vstd75",
      "--glass-panel-ring-width": "glass-11m6ugi",
      "--glass-panel-ring": "glass-1vqucnh",
      "--glass-panel-sidebar-ring": "glass-iaxm9c",
      "--glass-panel-border-right": "glass-5kfxan",
      "--glass-panel-sidebar-border-right": "glass-13w00q4",
      "--glass-panel-shadow": "glass-1twvlwj",
      "--glass-panel-sidebar-lift": "glass-1n329d0",
      "--glass-panel-overlay-shadow": "glass-vj8icw",
      "--glass-panel-tab-radius": "glass-1kyuy98 glass-at3kve",
      $$css: !0
    },
    floatingPanelDockedTokens: {
      "--glass-panel-gutter": "glass-1bptvvi",
      "--glass-panel-radius": "glass-sdx1vu",
      "--glass-panel-row-fill": "glass-1qsjl01",
      "--glass-panel-surface": "glass-uj0c8i",
      "--glass-panel-sidebar-surface": "glass-tqcar3",
      "--glass-panel-hairline": "glass-ext95q",
      "--glass-panel-ring-width": "glass-1wt4gn5",
      "--glass-panel-ring": "glass-r1js7q",
      "--glass-panel-sidebar-ring": "glass-d1an8q",
      "--glass-panel-border-right": "glass-5kfxan",
      "--glass-panel-sidebar-border-right": "glass-1e2wsyu",
      "--glass-panel-shadow": "glass-gcoqmr",
      "--glass-panel-overlay-shadow": "glass-f9kc4v",
      "--glass-panel-tab-radius": "glass-1kyuy98",
      $$css: !0
    },
    rootShell: {
      "--ui-sidebar-top-bar-height": "glass-1o75aea",
      "--ui-sidebar-top-bar-padding-inline-start": "glass-1484wj5",
      "--ui-sidebar-top-bar-padding-inline-end": "glass-gx0qf9",
      "--ui-sidebar-top-bar-gap": "glass-j61y5j",
      kVAEAm: "glass-10l6tqk",
      k87sOh: "glass-13vifvy",
      kbCHJM: "glass-u96u03",
      k1xSpc: "glass-78zum5",
      kzqmXN: "glass-h8yej3",
      kZKoxP: "glass-5yr21d",
      kXwgrk: "glass-dt5ytf",
      k3XXqK: "glass-1t137rt",
      $$css: !0
    }
  },
  VIx = Pmt(async () => ({
    default: (await Promise.resolve().then(() => (alE(), Plb))).PrettyDialogGlass
  })),
  KIx = Pmt(async () => ({
    default: (await Promise.resolve().then(() => (dlE(), Nlb))).LocalAgentConfigurationDialog
  })),
  YIx = Pmt(async () => ({
    default: (await Promise.resolve().then(() => (glE(), Olb))).InviteTeamMembersDialog
  })),
  XIx = Pmt(async () => ({
    default: (await Promise.resolve().then(() => (blE(), Blb))).ManageSharingDialog
  })),
  QIx = Pmt(async () => ({
    default: (await Promise.resolve().then(() => (IlE(), Ulb))).GlassUpgradeConfirmationModal
  })),
  ZIx = Pmt(async () => ({
    default: (await Promise.resolve().then(() => (MlE(), Hlb))).GlassSteerFromPhoneModal
  })),
  JIx = Pmt(async () => ({
    default: (await Promise.resolve().then(() => (LlE(), Ylb))).PrivateInferenceDownloadDialog
  }));
function exx() {
  const t = zQe(1);
  if (!(_7("showFpsMeter") ?? !1)) return null;
  let n;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = $g(lcx, {}), t[0] = n) : n = t[0], n;
}
function txx() {
  const t = zQe(1);
  if (!(_7("showLeakedDisposables") ?? !1)) return null;
  let n;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = $g(Xux, {}), t[0] = n) : n = t[0], n;
}
function nxx(t) {
  const e = zQe(6);
  let n, i;
  e[0] !== t ? ({
    state: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const {
    paletteConfig: r
  } = UIx(i);
  let s;
  return e[3] !== n || e[4] !== r ? (s = $g(W7C, {
    ...n,
    paletteConfig: r
  }), e[3] = n, e[4] = r, e[5] = s) : s = e[5], s;
}
function ixx() {
  let t;
  return {
    route: e => t?.(e) ?? !1,
    bind: e => (t = e, On(() => {
      t = void 0;
    }))
  };
}