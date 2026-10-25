var zFs,
  VFs,
  KFs = L({
    "glass-create-project-draft-service.js"() {
      "use strict";

      E(), bi(), Un(), kt(), ul(), oS(), F_(), fu(), zFs = gl("glassCreateProjectDraftService"), VFs = class {
        constructor(t, e) {
          this._storageService = t, this._agentRepositoryService = e;
        }
        read() {
          return d3C(this._storageService.get(Uh.CREATE_PROJECT_DRAFT, qo.APPLICATION));
        }
        write(t) {
          this._storageService.store(Uh.CREATE_PROJECT_DRAFT, JSON.stringify(t), qo.APPLICATION, qg.MACHINE);
        }
        async discard() {
          const t = this.read();
          if (this._storageService.remove(Uh.CREATE_PROJECT_DRAFT, qo.APPLICATION), t?.modelPickerDraftId !== void 0) try {
            await this._agentRepositoryService.hardDeleteAgents([t.modelPickerDraftId]);
          } catch (e) {
            Sr(e);
          }
        }
      }, VFs = Ae([F(0, Vu), F(1, oa)], VFs), Cn(zFs, VFs, 1, 1);
    }
  });
function p3C(t, e) {
  if (!(t instanceof Ts)) return;
  const n = kzf(e, t.findDetails(Mb).at(0));
  return n ? {
    label: n.label,
    run: n.onClick
  } : void 0;
}
function I_c(t, e, n, i) {
  const r = p3C(n, i);
  KNn(t, e, r ? {
    primary: [new rl("glass.newProjectCreateFailed.upgrade", r.label, "", !0, r.run)]
  } : void 0);
}
var x_c = L({
    "new-project-submit-failed-actions.js"() {
      "use strict";

      E(), Gd(), qu(), gu(), CTe(), dy();
    }
  }),
  A_c,
  YFs,
  kc_,
  wc_,
  Utn,
  T4n = L({
    "glass-staged-projects-service.contract.js"() {
      "use strict";

      E(), kt(), A_c = "staged_project_listing", YFs = "This suggestion is no longer available.", kc_ = "staged_project_instant_create", wc_ = "staged_project_seeding", Utn = gl("glassStagedProjectsService");
    }
  });
function m3C(t) {
  return `${t.id}:${t.environment.value.id}`;
}
function aUi(t) {
  const e = zG(t);
  if (ru(t)) return pZt(t) ? `${e}:new-project` : e;
  const n = [e];
  return n.push(`:glass-private-worker-mode:${t.usePrivateWorker === !0 ? 1 : 0}`), t.usePrivateWorker === !0 && t.privateWorker !== void 0 && n.push(`:glass-private-worker:${t.privateWorker.workerId}`), t.usePrivateWorker === !0 && typeof t.poolName == "string" && t.poolName.length > 0 && n.push(`:glass-private-worker-pool:${t.poolName}`), t.anyRepoPool === !0 && n.push(":glass-any-repo-pool"), t.startTargetSelection !== void 0 && n.push(`:start-target-selection:${t.startTargetSelection}`), n.join("");
}
function f3C(t, e) {
  return aUi(VYe(t, e));
}
function VYe(t, e) {
  const n = Fk(t.trackedGitRepos.value),
    i = t.targetEnvironment.type === "existing" ? t.targetEnvironment.repoUrls : void 0,
    r = n.length > 0 ? n : i;
  return aj0(jX(t.targetEnvironment, e.cloudProjects, e.workspaceMetadataService, r), t);
}
function XFs(t) {
  t.agentRepositoryService.updateDraftHeader(t.draftId, tce(t.target));
}
function Cc_(t) {
  const e = fOi();
  (aUi(t.committedTarget) !== aUi(e) || !pZt(t.committedTarget)) && XFs({
    agentRepositoryService: t.agentRepositoryService,
    draftId: t.draftId,
    target: e
  }), t.clearBranchOverrides();
}
function g3C(t, e) {
  if (e) return t.createEnvironmentPrewarmHandle(tce(e));
}
function v3C(t) {
  return t.activeSidebarAction !== void 0 && t.activeSidebarAction !== "new-agent" ? !1 : t.selectedAgentId === void 0 ? !0 : t.selectedAgentSource === "draft" && t.selectedAgentId === uh;
}
function _3C(t, e) {
  return ru(VYe(t, e));
}
function b3C(t) {
  if (t.pendingTarget === void 0) return {
    consumed: !1
  };
  const e = t.agentRepositoryService.getEmptyStateDraft().header,
    n = {
      cloudProjects: t.cloudProjects,
      workspaceMetadataService: t.workspaceMetadataService
    };
  return ru(t.pendingTarget) && !_3C(e, n) ? {
    consumed: !0
  } : (XFs({
    agentRepositoryService: t.agentRepositoryService,
    draftId: t.draftId,
    target: t.pendingTarget
  }), {
    consumed: !0
  });
}
var QFs = L({
  "draft-picker-target.js"() {
    "use strict";

    E(), vb(), oS(), BX(), hDe(), UE(), m7(), mm();
  }
});
function y3C(t) {
  return t === 0;
}
function lUi(t) {
  return t.filter(jf).length;
}
function R_c(t) {
  return t.checkFeatureGate("glass_first_project_onboarding", {
    disableExposureLog: !1
  });
}
function S3C(t) {
  return t.enabled ? t.forceFirstProject === !0 ? {
    firstProjectOnboarding: !0
  } : y3C(t.existingProjectCount) ? {
    firstProjectOnboarding: !0
  } : {} : {};
}
var cUi = L({
  "first-project-onboarding.js"() {
    "use strict";

    E(), Fb();
  }
});
function k3C({
  state: t,
  settled: e,
  hasTask: n
}) {
  return t === "done" || !e ? "none" : n ? t === "waiting" ? "open" : "finish" : t === "waiting" ? "none" : "wait";
}
function w3C(t) {
  const e = Yot(t);
  return e.format === "document" && e.tasks.length > 0;
}
function Tc_(t) {
  return P_c.get(t);
}
function uUi(t, e) {
  P_c.set(t, e);
  for (const n of ZFs) n();
}
function C3C(t) {
  return ZFs.add(t), () => ZFs.delete(t);
}
function T3C({
  layoutService: t,
  tabPersistenceService: e
}) {
  const {
    editorPanelDisallowed: n,
    editorPanelVisible: i
  } = t.getSnapshot();
  n || e.getFocusedEditorPanelTabKind() !== Ot.Context && (e.activateApp("project", {
    activation: "user",
    projectSection: "notes"
  }), e.getFocusedEditorPanelTabKind() !== Ot.Context) || i || t.setEditorPanelVisibility({
    source: "local-user-intent",
    visible: !0
  });
}
var P_c,
  ZFs,
  M_c = L({
    "project-app-first-task-open.js"() {
      "use strict";

      E(), zo(), l_(), P_c = new Map(), ZFs = new Set();
    }
  });
import { c as Ec_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as E3C, useState as I3C, useSyncExternalStore as x3C } from "./react-runtime/react/esm-index-production.js";
function A3C(t) {
  return t === !1;
}
function D_c({
  liveSearchQuery: t,
  debouncedSearchQuery: e,
  searchPending: n
}) {
  return t.length === 0 ? !1 : t !== e || n;
}
function Ic_(t) {
  const e = Ec_(8),
    {
      cloudEnvService: n,
      enabled: i
    } = t,
    r = i === void 0 ? !0 : i;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = hUi.list(), e[0] = s) : s = e[0];
  let o;
  e[1] !== n ? (o = async u => {
    const {
      signal: d
    } = u;
    await n.refreshLogicalEnvironments({
      signal: d
    });
    const h = n.data.value;
    if (d.aborted || !h.hasSettledLogicalEnvironments && !h.isFetchingLogicalEnvironments) throw new Mc();
    return !0;
  }, e[1] = n, e[2] = o) : o = e[2];
  let a;
  e[3] !== r || e[4] !== o ? (a = {
    queryKey: s,
    queryFn: o,
    retry: !1,
    enabled: r
  }, e[3] = r, e[4] = o, e[5] = a) : a = e[5];
  const {
    refetch: l
  } = em(a, N_c);
  let c;
  return e[6] !== l ? (c = () => {
    l();
  }, e[6] = l, e[7] = c) : c = e[7], c;
}
function dUi(t) {
  const e = Ec_(26),
    {
      cloudEnvService: n,
      searchQuery: i
    } = t;
  let r;
  e[0] !== n.data ? (r = M => {
    const N = n.data.onChange(M);
    return () => N.dispose();
  }, e[0] = n.data, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n.data.value ? (o = () => n.data.value, e[2] = n.data.value, e[3] = o) : o = e[3];
  const l = x3C(s, o),
    c = i?.trim() ?? "",
    [u, d] = I3C("");
  c.length === 0 && u.length > 0 && d(""), E3C(() => {
    if (c.length === 0) return;
    const M = setTimeout(() => d(c), JFs);
    return () => clearTimeout(M);
  }, [c]);
  let h;
  e[4] !== n ? (h = {
    cloudEnvService: n
  }, e[4] = n, e[5] = h) : h = e[5];
  const p = Ic_(h);
  let f;
  e[6] !== l.gitRepoAuthEpoch || e[7] !== u ? (f = hUi.search(u, l.gitRepoAuthEpoch), e[6] = l.gitRepoAuthEpoch, e[7] = u, e[8] = f) : f = e[8];
  let g;
  e[9] !== n || e[10] !== u ? (g = M => {
    const {
      signal: N
    } = M;
    return n.listLogicalEnvironmentsBySearch(u, {
      signal: N
    });
  }, e[9] = n, e[10] = u, e[11] = g) : g = e[11];
  const _ = u.length > 0;
  let b;
  e[12] !== f || e[13] !== g || e[14] !== _ ? (b = {
    queryKey: f,
    queryFn: g,
    enabled: _,
    staleTime: Ac_
  }, e[12] = f, e[13] = g, e[14] = _, e[15] = b) : b = e[15];
  const {
      data: y,
      isPending: S
    } = em(b, N_c),
    k = y === void 0 ? Rc_ : y;
  let w;
  e: {
    const M = l.logicalEnvironments;
    if (u.length === 0 || k.length === 0) {
      w = M;
      break e;
    }
    let N;
    if (e[16] !== M || e[17] !== k) {
      const O = new Set(M.map(Lme));
      N = M.slice();
      for (const U of k) {
        const j = Lme(U);
        O.has(j) || (O.add(j), N.push(U));
      }
      e[16] = M, e[17] = k, e[18] = N;
    } else N = e[18];
    w = N;
  }
  const T = w;
  let I;
  e[19] !== l.hasFetchedLogicalEnvironments ? (I = A3C(l.hasFetchedLogicalEnvironments), e[19] = l.hasFetchedLogicalEnvironments, e[20] = I) : I = e[20];
  const A = D_c({
    liveSearchQuery: c,
    debouncedSearchQuery: u,
    searchPending: S
  });
  let P;
  return e[21] !== T || e[22] !== p || e[23] !== I || e[24] !== A ? (P = {
    environments: T,
    isLoading: I,
    isSearching: A,
    refresh: p
  }, e[21] = T, e[22] = p, e[23] = I, e[24] = A, e[25] = P) : P = e[25], P;
}
var xc_,
  N_c,
  hUi,
  Ac_,
  JFs,
  Rc_,
  qPt = L({
    "use-cloud-logical-environments.react.js"() {
      "use strict";

      E(), xh(), bi(), pf(), SL(), xc_ = rS(2, t => Ra(t) || Cat(t)), N_c = new ece({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: !1,
            retry: xc_,
            staleTime: 5 * 6e4
          }
        }
      }), hUi = {
        all: ["cloud-logical-environments"],
        list: () => [...hUi.all, "list"],
        search: (t, e) => [...hUi.all, "search", t, e]
      }, Ac_ = 3e4, JFs = 300, Rc_ = [];
    }
  });
import { c as R3C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { buildOriginRepoCloneUrl as P3C } from "./workbench.anysphere-ui-automations.js";
import { useEffect as M3C, useState as D3C } from "./react-runtime/react/esm-index-production.js";
function jtn(t) {
  const e = R3C(20),
    {
      enabled: n,
      search: i,
      browsePageSize: r
    } = t,
    s = i === void 0 ? "" : i;
  let o;
  e[0] !== s ? (o = s.trim(), e[0] = s, e[1] = o) : o = e[1];
  const a = o,
    [l, c] = D3C(a);
  let u, d;
  e[2] !== a ? (u = () => {
    const y = setTimeout(() => c(a), 300);
    return () => clearTimeout(y);
  }, d = [a], e[2] = a, e[3] = u, e[4] = d) : (u = e[3], d = e[4]), M3C(u, d);
  let h;
  e[5] !== r || e[6] !== n || e[7] !== l ? (h = {
    enabled: n,
    search: l,
    browsePageSize: r
  }, e[5] = r, e[6] = n, e[7] = l, e[8] = h) : h = e[8];
  const p = vc_(h);
  let f;
  e[9] !== p.data ? (f = p.data.length === 0 ? Pc_ : p.data.map(N3C), e[9] = p.data, e[10] = f) : f = e[10];
  const g = f,
    _ = !p.isLoading;
  let b;
  return e[11] !== g || e[12] !== p.canFetchNextPage || e[13] !== p.fetchNextPage || e[14] !== p.hasNextPage || e[15] !== p.isFetchingNextPage || e[16] !== p.loadedPageCount || e[17] !== p.refetch || e[18] !== _ ? (b = {
    data: g,
    isSettled: _,
    hasNextPage: p.hasNextPage,
    canFetchNextPage: p.canFetchNextPage,
    isFetchingNextPage: p.isFetchingNextPage,
    loadedPageCount: p.loadedPageCount,
    fetchNextPage: p.fetchNextPage,
    refetch: p.refetch
  }, e[11] = g, e[12] = p.canFetchNextPage, e[13] = p.fetchNextPage, e[14] = p.hasNextPage, e[15] = p.isFetchingNextPage, e[16] = p.loadedPageCount, e[17] = p.refetch, e[18] = _, e[19] = b) : b = e[19], b;
}
function N3C(t) {
  return {
    type: "gitRepo",
    name: `${t.owner}/${t.name}`,
    url: P3C(t.owner, t.name),
    mirrorGithubNodeId: t.mirrorGithubNodeId,
    mirrorSourceForge: t.mirrorSourceForge,
    githubMirrorRepoUrl: t.githubMirror?.repoUrl
  };
}
var Pc_,
  $tn = L({
    "use-origin-cloud-projects.react.js"() {
      "use strict";

      E(), zYe(), Pc_ = [];
    }
  });
import { c as L3C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Mc_(t, e) {
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (!e.has(n) || e.get(n) !== i) return !1;
  return !0;
}
function O3C(t, e) {
  if (t.size !== e.size) return !1;
  for (const n of t) if (!e.has(n)) return !1;
  return !0;
}
function e4s(t, e) {
  const n = L3C(5),
    i = Qe(tg);
  let r;
  n[0] !== t || n[1] !== i ? (r = () => t(i), n[0] = t, n[1] = i, n[2] = r) : r = n[2];
  const s = r;
  let o;
  return n[3] !== e ? (o = {
    isEqual: e
  }, n[3] = e, n[4] = o) : o = n[4], Lp(i.onDidChangeMetadata, s, o);
}
function F3C(t) {
  const e = new Map();
  for (const n of t.getAllMetadata()) n.displayPath && e.set(n.workspaceId, n.displayPath);
  return e.size > 0 ? e : L_c;
}
function B3C(t) {
  const e = new Map();
  for (const n of t.getAllMetadata()) {
    const i = Tpl(n) ?? n.worktreeInfo?.spawnedFromRepo;
    i && e.set(n.workspaceId, i);
  }
  return e.size > 0 ? e : L_c;
}
function U3C(t) {
  const e = new Set();
  for (const n of t.getAllMetadata()) n.trackedGitRepos.length > 0 && e.add(n.workspaceId);
  return e.size > 0 ? e : Lc_;
}
function pUi() {
  return e4s(F3C, Mc_);
}
function j3C(t) {
  const e = new Map();
  return {
    getMetadata: n => (e.has(n.id) || e.set(n.id, t.getMetadata(n)), e.get(n.id))
  };
}
function $3C() {
  return !1;
}
function H3C() {
  return e4s(j3C, $3C);
}
function Dc_() {
  return e4s(B3C, Mc_);
}
function Nc_() {
  return e4s(U3C, O3C);
}
var L_c,
  Lc_,
  zPt = L({
    "use-workspace-metadata.react.js"() {
      "use strict";

      E(), Bh(), Yn(), w_(), L_c = new Map(), Lc_ = new Set();
    }
  });
import { useEffect as W3C, useMemo as G3C, useState as q3C } from "./react-runtime/react/esm-index-production.js";
function Oc_(t) {
  return t.replace(/\\/g, "/").replace(/\/+$/, "");
}
function Fc_(t, e, n) {
  return n !== void 0 ? t.sourceRepoRootPath === void 0 ? !1 : Oc_(t.sourceRepoRootPath) === Oc_(n) : e !== void 0 ? t.workspaceName === e : !1;
}
function z3C(t) {
  return [...t].sort((e, n) => {
    const i = e.lastAccessedAt ?? e.createdAt;
    return (n.lastAccessedAt ?? n.createdAt) - i;
  }).map(e => {
    const n = ZVt(st.file(e.path));
    return hC(n, {
      lastUsedAt: e.lastAccessedAt ?? e.createdAt,
      displayPath: e.path,
      worktreePath: e.path,
      worktreeBranchName: e.branchName,
      worktreeRetentionPolicy: e.retentionPolicy,
      sourceRepoRootPath: e.sourceRepoRootPath
    });
  });
}
function V3C(t) {
  const e = t.getWorkspace().folders;
  if (e.length !== 1) return {};
  const n = e[0];
  if (!n || n.uri.scheme !== Mt.file) return {};
  const i = n.uri.fsPath || n.uri.path;
  return {
    workspaceName: Yu(i),
    sourceRepoRootPath: i
  };
}
async function K3C(t) {
  const e = t.workspaceName !== void 0 || t.sourceRepoRootPath !== void 0;
  let n = await t.worktreeManagerService.listWorkspaceWorktrees();
  return n.length === 0 && (await t.worktreeManagerService.rediscoverWorktreesNow(), n = await t.worktreeManagerService.listWorkspaceWorktrees()), e && (n = n.filter(i => Fc_(i, t.workspaceName, t.sourceRepoRootPath)), n.length === 0 && (n = (await t.worktreeManagerService.listWorktrees()).filter(r => Fc_(r, t.workspaceName, t.sourceRepoRootPath)))), n;
}
function Bc_(t) {
  const e = Qe(JB),
    n = Qe(J_),
    i = Dc_(),
    [r, s] = q3C([]),
    o = t?.workspaceName,
    a = t?.sourceRepoRootPath;
  return W3C(() => {
    let l = !1;
    const c = async () => {
      try {
        const p = V3C(n),
          f = await K3C({
            worktreeManagerService: e,
            workspaceName: o ?? p.workspaceName,
            sourceRepoRootPath: a ?? p.sourceRepoRootPath
          });
        if (l) return;
        s(z3C(f));
      } catch (p) {
        l || (console.warn("[useWorktreeSuggestedProjects] Failed to list worktrees:", p), s([]));
      }
    };
    c();
    const u = e.onDidCreateWorktree(() => {
        c();
      }),
      d = e.onDidRemoveWorktree(() => {
        c();
      }),
      h = e.onDidUpdateWorktreeMetadata(() => {
        c();
      });
    return () => {
      l = !0, u.dispose(), d.dispose(), h.dispose();
    };
  }, [a, e, n, o]), G3C(() => r.map(l => {
    const c = i.get(l.workspaceIdentifier.id);
    return {
      ...l,
      name: RF(l.workspaceIdentifier),
      repoUrls: l.repoUrls && l.repoUrls.length > 0 ? l.repoUrls : c ? [c] : void 0
    };
  }), [r, i]);
}
var Uc_ = L({
  "use-worktree-suggested-projects.react.js"() {
    "use strict";

    E(), Yi(), Gl(), Sn(), Sd(), O_(), i1(), JVt(), FO(), Yn(), zPt();
  }
});
function jc_(t, e) {
  return t.local && e !== "cloud";
}
function Y3C({
  capabilities: t,
  startFromScratchAvailable: e,
  targetScope: n
}) {
  const i = t.startFromScratch && e ? "start-from-scratch" : t.noRepo ? "no-repo" : "none";
  return {
    localSourcesEnabled: jc_(t, n),
    emptyWindowChoice: i,
    multiRepoEnabled: t.multiRepo
  };
}
function t4s(t) {
  switch (t.type) {
    case "repository":
      return WBl(t.template);
    case "environment":
      {
        const e = XJt(t.environment);
        return e === void 0 ? void 0 : {
          ...e,
          startTargetSelection: "environment"
        };
      }
  }
}
function $c_(t, e) {
  const n = t4s({
    type: "environment",
    environment: t
  });
  return n !== void 0 && e !== void 0 && zG(e) === zG(n);
}
function Hc_(t, e) {
  return t !== void 0 && (t.templates.some(n => DPs(e, Y$(n))) || t.environments.some(n => $c_(n, e)));
}
var O_c,
  Wc_,
  Gc_,
  qc_,
  zc_,
  Htn = L({
    "environment-selector-capabilities.js"() {
      "use strict";

      E(), hDe(), SL(), bT(), O_c = {
        local: !0,
        noRepo: !0,
        startFromScratch: !0,
        multiRepo: !0
      }, Wc_ = {
        local: !1,
        noRepo: !1,
        startFromScratch: !0,
        multiRepo: !0
      }, Gc_ = {
        local: !1,
        noRepo: !1,
        startFromScratch: !1,
        multiRepo: !0
      }, qc_ = {
        local: !0,
        noRepo: !1,
        startFromScratch: !1,
        multiRepo: !0
      }, zc_ = {
        local: !0,
        noRepo: !1,
        startFromScratch: !1,
        multiRepo: !1
      };
    }
  });
import { createContext as X3C, useContext as Q3C } from "./react-runtime/react/esm-index-production.js";
function Z3C() {
  return Q3C(mUi);
}
var mUi,
  n4s = L({
    "origin-repo-unification-context.react.js"() {
      "use strict";

      E(), mUi = X3C(!1);
    }
  });
function J3C(t) {
  return t.kind !== "incident" || t.cloudAgentsSeverity === void 0 ? null : {
    severity: t.cloudAgentsSeverity,
    title: Kc_[t.cloudAgentsSeverity]
  };
}
function F_c(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function eNC(t) {
  return t === "ok" || t === "minor" || t === "major";
}
function tNC(t) {
  if (!(!F_c(t) || typeof t.id != "string" || typeof t.updateId != "string")) return {
    id: t.id,
    updateId: t.updateId
  };
}
function nNC(t) {
  if (!(!F_c(t) || typeof t.id != "string" || typeof t.updateId != "string" || !eNC(t.severity))) return {
    id: t.id,
    updateId: t.updateId,
    severity: t.severity
  };
}
function iNC(t) {
  if (F_c(t)) return {
    collapse: tNC(t.collapse),
    dismissal: nNC(t.dismissal)
  };
}
function rNC(t, e) {
  return e !== void 0 && e.id === t.id && e.updateId === t.updateId && j_c[t.severity] <= j_c[e.severity];
}
function sNC(t, e) {
  return t.severity !== "ok" && e !== void 0 && e.id === t.id && e.updateId === t.updateId;
}
function Vc_(t, e) {
  return t?.id === e ? void 0 : t;
}
function oNC(t) {
  switch (t.kind) {
    case "none":
      return null;
    case "incident":
      return {
        id: t.id,
        updateId: t.updateId,
        severity: t.severity,
        title: t.title,
        body: t.description,
        updatedAtMs: t.updatedAtMs
      };
    case "resolved":
      return {
        id: t.id,
        updateId: `resolved:${t.resolvedAtMs}`,
        severity: "ok",
        title: t.title,
        body: Yc_,
        updatedAtMs: void 0
      };
  }
}
var B_c,
  U_c,
  Kc_,
  Yc_,
  j_c,
  Xc_,
  i4s = L({
    "outage-status-model.js"() {
      "use strict";

      E(), B_c = "status.cursor.com", U_c = 6e3, Kc_ = {
        minor: "Cloud agents degraded",
        major: "Cloud agents down"
      }, Yc_ = "This incident has been resolved.", j_c = {
        ok: 0,
        minor: 1,
        major: 2
      }, Xc_ = {
        collapse: void 0,
        dismissal: void 0
      };
    }
  });
import { c as aNC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as lNC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cNC(t) {
  const e = aNC(6),
    {
      severity: n,
      style: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i ? (r = Ma(r4s.dot, n === "major" ? r4s.major : r4s.minor, i), e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  let s;
  return e[3] !== n || e[4] !== r ? (s = lNC("span", {
    "aria-hidden": !0,
    "data-outage-severity": n,
    ...r
  }), e[3] = n, e[4] = r, e[5] = s) : s = e[5], s;
}
var r4s,
  uNC = L({
    "outage-status-dot.react.js"() {
      "use strict";

      E(), nf(), r4s = {
        dot: {
          kaIpWk: "glass-1i4c3av",
          kmuXW: "glass-2lah0s",
          kZKoxP: "glass-ols6we",
          kzqmXN: "glass-1v4s8kt",
          $$css: !0
        },
        minor: {
          kWkggS: "glass-1lrqy4w",
          $$css: !0
        },
        major: {
          kWkggS: "glass-1szgyur",
          $$css: !0
        }
      };
    }
  });
import { c as dNC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as hNC, jsxs as pNC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mNC() {
  const t = dNC(5),
    e = jh(UOn);
  let n;
  t[0] !== e ? (n = o => {
    o.stopPropagation(), e?.openStatusPage();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = hNC($t, {
    name: "arrow-right-up",
    size: 11
  }), t[2] = r) : r = t[2];
  let s;
  return t[3] !== i ? (s = pNC("button", {
    onClick: i,
    type: "button",
    className: "glass-6s0dn4 glass-jbqb8w glass-c342km glass-l1v4ol glass-549hx6 glass-1ypdohk glass-3nfvp2 glass-2lah0s glass-y5h43f glass-1ns6icm glass-19ji09o glass-1717udv glass-uxw1ft",
    children: [B_c, r]
  }), t[3] = i, t[4] = s) : s = t[4], s;
}
var fNC = L({
  "outage-status-page-link.react.js"() {
    "use strict";

    E(), Rt(), p2s(), Yn(), i4s();
  }
});
import { c as gNC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Qc_() {
  const t = gNC(2),
    e = jh(UOn);
  let n;
  t[0] !== e?.status ? (n = () => e?.status ?? Zc_, t[0] = e?.status, t[1] = n) : n = t[1];
  const i = n;
  return Lp(e?.onDidChangeStatus, i);
}
var Zc_,
  Jc_ = L({
    "use-glass-outage-status.react.js"() {
      "use strict";

      E(), p2s(), w_(), Yn(), Zc_ = {
        kind: "none"
      };
    }
  });
import { c as $_c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as H_c, jsxs as vNC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _NC() {
  const t = $_c(2),
    e = Qc_();
  let n;
  return t[0] !== e ? (n = J3C(e), t[0] = e, t[1] = n) : n = t[1], n;
}
function bNC(t) {
  const e = $_c(6),
    {
      children: n,
      signal: i
    } = t;
  if (i === null) return n;
  let r;
  e[0] !== i.severity ? (r = H_c(cNC, {
    severity: i.severity,
    style: eu_.iconBadgeDot
  }), e[0] = i.severity, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n || e[3] !== i.severity || e[4] !== r ? (s = vNC("span", {
    "data-outage-severity": i.severity,
    className: "glass-3nfvp2 glass-1n2onr6",
    children: [n, r]
  }), e[2] = n, e[3] = i.severity, e[4] = r, e[5] = s) : s = e[5], s;
}
function yNC() {
  const t = $_c(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = H_c("div", {
    "data-component": "cloud-picker-outage-footer",
    className: "glass-1aeic0j glass-13fuv20 glass-t8cgyo glass-78zum5 glass-zr0rvf glass-1cea8gx glass-uve7l6 glass-13e3tqs",
    children: H_c(mNC, {})
  }), t[0] = e) : e = t[0], e;
}
var eu_,
  SNC = L({
    "cloud-picker-outage-signal.react.js"() {
      "use strict";

      E(), i4s(), uNC(), fNC(), Jc_(), eu_ = {
        iconBadgeDot: {
          krVfgx: "glass-qmqy1e",
          kGVxlE: "glass-dln1ob",
          kVAEAm: "glass-10l6tqk",
          kCIrl2: "glass-kkrawi",
          $$css: !0
        }
      };
    }
  });
function W_c(t) {
  return t.status === "needs_github_connect" || t.status === "repo_not_accessible";
}
function kNC(t, e) {
  return !(!W_c(t) || t.status === "repo_not_accessible" && !e);
}
function tu_(t) {
  switch (t.status) {
    case "needs_github_connect":
      return "Connect GitHub";
    case "repo_not_accessible":
      return "Grant Repo Access";
    default:
      return t;
  }
}
function wNC(t) {
  switch (t) {
    case "primary":
      return {
        pillLabel: "Grant Repo Access",
        tooltipText: fUi,
        tooltipLearnMore: !1,
        skipModal: !1,
        modal: {
          title: "Grant repository access",
          byline: "grant",
          connectLabel: "Grant Access",
          learnMore: !0
        }
      };
    case "secondary":
      return {
        pillLabel: "Connect Repo",
        tooltipText: fUi,
        tooltipLearnMore: !1,
        skipModal: !1,
        modal: {
          title: "Connect repo",
          byline: "connect",
          connectLabel: "Connect Repo",
          learnMore: !0
        }
      };
    case "tertiary":
      return {
        pillLabel: "Connect Repo",
        tooltipText: fUi,
        tooltipLearnMore: !0,
        skipModal: !0,
        modal: {
          title: "Connect repo",
          byline: "connect",
          connectLabel: "Connect Repo",
          learnMore: !0
        }
      };
    case "control":
    default:
      return nu_;
  }
}
function CNC(t) {
  switch (t) {
    case "primary":
      return {
        pillLabel: "Connect GitHub",
        tooltipText: iu_,
        skipModal: !1,
        modal: {
          title: "Connect GitHub to Cursor",
          connectLabel: "Connect GitHub",
          description: s4s
        }
      };
    case "secondary":
      return {
        pillLabel: "Connect Your Repos",
        tooltipText: q_c,
        skipModal: !1,
        modal: {
          title: "Connect your Repos to Cursor",
          connectLabel: "Connect Repos",
          description: s4s
        }
      };
    case "tertiary":
      return {
        pillLabel: "Connect Your Repos",
        tooltipText: q_c,
        skipModal: !0,
        modal: {
          title: "Connect your Repos to Cursor",
          connectLabel: "Connect Repos",
          description: s4s
        }
      };
    case "control":
    default:
      return ru_;
  }
}
var G_c,
  fUi,
  nu_,
  s4s,
  iu_,
  q_c,
  ru_,
  o4s = L({
    "empty-state-setup-cloud-pill-utils.js"() {
      "use strict";

      E(), G_c = "https://cursor.com/docs/cloud-agent/setup", fUi = "Cloud agents work from a clone of your repo in a secure sandbox.", nu_ = {
        pillLabel: "Grant Repo Access",
        tooltipLearnMore: !1,
        skipModal: !1,
        modal: {
          title: "Grant repository access",
          byline: "grant",
          connectLabel: "Grant Access",
          learnMore: !1
        }
      }, s4s = "Let your agents draft PRs, debug CI, run on schedules, and work in the cloud.", iu_ = "Connect your GitHub to use cloud agents, automations, and the Cursor mobile app", q_c = "Connect your repos to use cloud agents, automations, and the Cursor mobile app", ru_ = {
        pillLabel: "Connect GitHub",
        skipModal: !1,
        modal: {
          title: "Connect GitHub to Cursor",
          connectLabel: "Connect GitHub"
        }
      };
    }
  });
function TNC(t) {
  if (t === void 0 || z$(t) || p7(t) || m5(t)) return [];
  const e = yU(t);
  return e.length > 0 ? e : t.repoUrls !== void 0 && t.repoUrls.length > 0 ? t.repoUrls : [];
}
function ENC(t) {
  return t.selectedRepoUrls !== void 0 && t.selectedRepoUrls.length > 0 ? t.selectedRepoUrls : TNC(t.selectedTarget);
}
function z_c(t) {
  const e = t?.trim();
  if (e) return on1(e).toLowerCase();
}
function su_(t) {
  const e = new Set(),
    n = new Set();
  for (const i of t) {
    const r = tf(i);
    r.length > 0 && e.add(r);
    const s = z_c(wbt(i));
    s !== void 0 && n.add(s);
  }
  return {
    urlKeys: e,
    labels: n
  };
}
function ou_(t, e, n) {
  return t.repoUrl !== void 0 && t.repoUrl.length > 0 && e.has(tf(t.repoUrl)) ? !0 : [z_c(t.repoLabel), z_c(wbt(t.repoUrl ?? ""))].some(r => r !== void 0 && n.has(r));
}
function INC(t, e, n) {
  return ou_({
    repoUrl: t.repoUrl,
    repoLabel: t.repoLabel
  }, e, n);
}
function xNC(t, e) {
  if (e.length === 0) return !1;
  const {
    urlKeys: n,
    labels: i
  } = su_(e);
  return ou_(t, n, i);
}
function au_(t, e) {
  if (e.length === 0) return [];
  const {
    urlKeys: n,
    labels: i
  } = su_(e);
  return t.filter(r => INC(r, n, i));
}
function lu_(t) {
  const {
      poolRepos: e,
      repoLessPools: n,
      selectedRepoUrls: i
    } = t,
    r = n.map(o => ({
      pool: o
    })),
    s = au_(e, i);
  for (const o of s) for (const a of o.pools) r.push({
    pool: a,
    repo: o
  });
  return r;
}
function cu_(t, e) {
  const n = (e.pool.lastSeenAtMs ?? 0) - (t.pool.lastSeenAtMs ?? 0);
  if (n !== 0) return n;
  const i = e.pool.totalWorkers - t.pool.totalWorkers;
  return i !== 0 ? i : P3s(t.pool.name, e.pool.name);
}
function ANC(t, e = du_) {
  return t.length === 0 ? t : t.filter(V_c).sort(cu_).slice(0, e);
}
function uu_(t) {
  return [...t].sort((e, n) => Number(V_c(n)) - Number(V_c(e)) || cu_(e, n));
}
function V_c({
  pool: t
}) {
  return !t.isBusy && t.totalWorkers > t.activeWorkers;
}
var du_,
  hu_ = L({
    "project-selector-allowed-pools.js"() {
      "use strict";

      E(), _a(), zo(), qG(), N3s(), SL(), du_ = 4;
    }
  });
import { c as RNC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as PNC, useContext as MNC } from "./react-runtime/react/esm-index-production.js";
import { jsx as DNC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function NNC(t) {
  const e = RNC(3),
    {
      children: n,
      value: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = DNC(K_c.Provider, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function pu_() {
  return MNC(K_c) ?? void 0;
}
function o1e() {
  return pu_()?.kit;
}
var K_c,
  b7e = L({
    "project-selector-menu-host-context.react.js"() {
      "use strict";

      E(), K_c = PNC(null);
    }
  });
function a4s(t) {
  return `workspace:${t.id}`;
}
function E4n(t) {
  return `cloud:${HAt(t)}`;
}
function gUi(t) {
  return `logical:${Lme(t)}`;
}
function Y_c(t) {
  return `flyout:${t}`;
}
function l4s(t) {
  switch (t.type) {
    case "workspace":
      return `recent:${a4s(t.project)}`;
    case "cloud":
      return `recent:${E4n(t.template)}`;
    case "logical-environment":
      return `recent:${gUi(t.environment)}`;
    default:
      return t;
  }
}
function LNC(t) {
  switch (t.type) {
    case "no-repo":
      return $2.noRepo;
    case "workspace":
      return a4s(t.project);
    case "cloud":
      return E4n(t.template);
    case "logical-environment":
      return gUi(t.environment);
    default:
      return t;
  }
}
function Wtn(t, e) {
  return t.filter(n => n.section === e);
}
function ONC(t) {
  return mu_(t.map(e => e.value));
}
function FNC(t) {
  const e = [];
  for (const n of fu_) {
    const i = mu_(Wtn(t, n).map(r => r.value));
    i.length > 0 && e.push({
      id: n,
      items: i
    });
  }
  return e;
}
function mu_(t) {
  const e = new Set(),
    n = [];
  for (const i of t) i === void 0 || e.has(i) || (e.add(i), n.push(i));
  return n;
}
var $2,
  fu_,
  s3e = L({
    "project-selector-search-values.js"() {
      "use strict";

      E(), SL(), bT(), $2 = {
        connectGithub: "footer:connect-github",
        cloudMultiSelectDone: "footer:cloud-multi-select-done",
        localMultiSelectDone: "footer:local-multi-select-done",
        createFolder: t => `create-folder:${t}`,
        emptyWindow: "action:empty-window",
        gitClone: t => `git-clone:${t}`,
        localFolder: t => `local-folder:${t}`,
        newFolder: "footer:new-folder",
        newProject: "footer:new-project",
        noRepo: "action:no-repo",
        openFolder: "flyout-action:open-folder",
        openSshFolder: "flyout-action:open-ssh-folder",
        selectedEmpty: "action:selected-empty",
        selectMultiple: "action:select-multiple",
        useExisting: "footer:use-existing"
      }, fu_ = ["pinned", "search", "browse", "footer"];
    }
  });
import { c as o3e } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as BNC, useContext as UNC } from "./react-runtime/react/esm-index-production.js";
import { jsx as n3, Fragment as gu_, jsxs as vUi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jNC(t) {
  return t instanceof Element ? t.closest("[data-project-selector-checkbox]") !== null || t.closest('[data-component="search-menu-item-indicator"][data-variant="checkbox"]') !== null : !1;
}
function $NC(t) {
  return !(t instanceof Element) || jNC(t) ? !1 : t.closest('[data-component="menu-item-right"]') !== null || t.closest('[data-testid="project-selector-row-trailing"]') !== null;
}
function HNC(t) {
  const e = o3e(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = n3(J_c.Provider, {
    value: !0,
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function vu_() {
  return UNC(J_c);
}
function _u_({
  checked: t,
  rootBoundTicks: e,
  trailing: n
}) {
  const i = e ? n3(Ua.ItemIndicator, {
    variant: "checkbox"
  }) : n3(WNC, {
    checked: t
  });
  return n == null ? i : vUi(gu_, {
    children: [n, i]
  });
}
function WNC(t) {
  const e = o3e(5),
    {
      checked: n
    } = t,
    i = n ? "true" : void 0;
  let r;
  e[0] !== n ? (r = n3(w_e, {
    checked: n
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = n3("span", {
    "aria-hidden": "true",
    "data-checked": i,
    "data-component": "search-menu-item-indicator",
    "data-project-selector-checkbox": !0,
    "data-variant": "checkbox",
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k",
    children: r
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function X_c(t) {
  const e = o3e(10),
    {
      title: n,
      trailingIcon: i,
      trailingMeta: r
    } = t;
  let s;
  e[0] !== n ? (s = n3("span", {
    className: "glass-6ikm8r glass-10wlt62 glass-lyipyv glass-jlip5 glass-kyw5k8 glass-euugli",
    children: n
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== i ? (o = n3("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
    children: i
  }), e[2] = i, e[3] = o) : o = e[3];
  let a;
  e[4] !== r ? (a = r !== void 0 && n3("span", {
    className: "glass-4b2ntj glass-6ikm8r glass-10wlt62 glass-lyipyv glass-jlip5 glass-kyw5k8 glass-euugli glass-s83m0k",
    children: r
  }), e[4] = r, e[5] = a) : a = e[5];
  let l;
  return e[6] !== s || e[7] !== o || e[8] !== a ? (l = vUi("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-euugli glass-193iq5w",
    children: [s, o, a]
  }), e[6] = s, e[7] = o, e[8] = a, e[9] = l) : l = e[9], l;
}
function bu_(t) {
  return t.length > 1 ? n3(to, {
    title: t.map(FC).join(", ")
  }) : void 0;
}
function yu_(t) {
  if (t.repoUrls.length > 1) {
    const e = t.repoUrls.map(FC).join(", ");
    return t.environmentName ? n3(to, {
      subtitle: e,
      title: t.environmentName
    }) : n3(to, {
      title: e
    });
  }
  if (t.environmentName) return n3(to, {
    subtitle: t.fullRepoLabel,
    title: t.environmentName
  });
  if (t.fullRepoLabel !== "") return n3(to, {
    title: t.fullRepoLabel
  });
}