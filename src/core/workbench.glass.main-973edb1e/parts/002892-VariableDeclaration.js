var XYe,
  kh_,
  wh_,
  Ch_,
  Th_,
  Ubc,
  Z5C = L({
    "environment-selector.react.js"() {
      "use strict";

      E(), Rt(), nf(), Yi(), Gl(), jm(), Sd(), T2s(), xS(), Ptn(), O_(), Bh(), Ss(), Rs(), Bm(), inn(), qPt(), pu(), Uk(), GPt(), $tn(), d2t(), kd(), $X(), Yn(), w_(), MAt(), zPt(), Uc_(), Gme(), fu(), qG(), UE(), VKe(), m7(), mm(), BX(), Htn(), n4s(), YLC(), dbc(), oh_(), wUi(), bT(), Gtn(), Nbc(), uh_(), QPt(), yUi(), htn(), W5C(), Bbc(), XYe = {
        row: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          k7Eaqz: "glass-euugli",
          ks0D6T: "glass-rlsmeg",
          $$css: !0
        },
        rowGhost: {
          kOIVth: "glass-137clkk",
          $$css: !0
        },
        rowFullscreenOverlay: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-11twubx",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        rowField: {
          k1xSpc: "glass-rvj5dj",
          k1C7PZ: "glass-vptqrk",
          kzqmXN: "glass-h8yej3",
          ks0D6T: "glass-1x1rfll",
          $$css: !0
        },
        rowFieldWithoutAfterRepoSelector: {
          kumcoG: "glass-4vr1y",
          $$css: !0
        },
        rowFieldWithAfterRepoSelector: {
          kumcoG: "glass-1tkc6pg",
          $$css: !0
        },
        trigger: {
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        fieldTrigger: {
          kzqmXN: "glass-h8yej3",
          $$css: !0
        },
        pillTrigger: {
          kZKoxP: "glass-1th6cxs",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-196pc8s",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-22095l",
          kEafiO: "glass-178xt8z",
          ke9TFa: "glass-1lun4ml",
          kt9PQ7: "glass-so031l",
          k2ei4v: "glass-pilrb4",
          kPef9Z: "glass-13fuv20",
          k8ry5P: "glass-18b5jzi",
          kfdmCh: "glass-1q0q8m5",
          kVhnKS: "glass-1t7ytsu",
          kLZC3w: "glass-1aeic0j glass-1qgbt0p",
          kBCPoo: "glass-5q6521 glass-g91msw",
          kL6WhQ: "glass-17fyfba glass-uxurq",
          kGJrpR: "glass-4n2izg glass-mvleoz",
          kaIpWk: "glass-1i4c3av",
          kWkggS: "glass-1va4qhv",
          k1ekBW: "glass-shfolx",
          kIyJzY: "glass-gdialr",
          kAMwcw: "glass-wji4o3",
          $$css: !0
        }
      }, kh_ = [], wh_ = t => {}, Ch_ = [], Th_ = [], Ubc = new WeakMap();
    }
  }),
  Ytn = L({
    "index.js"() {
      "use strict";

      E(), Z5C(), th_(), oh_(), Htn();
    }
  });
function Eh_(t) {
  return t.pendingNewProject !== void 0 ? t.pendingNewProject.runtime === "cloud" : t.selectedTarget !== void 0 && eFn(t.selectedTarget);
}
function J5C(t, e, n) {
  const i = n?.getWorkspace().folders ?? [];
  return t.map(r => {
    const s = e.find(a => a.uuid === r.uuid)?.payload;
    if (s?.case !== "fileSelection") return r;
    const o = zml(s.uri);
    return o && i.some(a => a.uri.scheme === o.scheme && obt(a.uri.authority, o.authority)) ? {
      ...r,
      uri: o.toJSON()
    } : r;
  });
}
function eFC(t) {
  return {
    selectedTargetBranchName: t.isNewProjectSubmit ? void 0 : t.selectedTargetBranchName,
    defaultBranchesByRepo: t.isNewProjectSubmit ? [] : t.defaultBranchesByRepo,
    reposNeedingMismatchGate: t.isNewProjectSubmit ? [] : t.reposNeedingMismatchGate
  };
}
function tFC(t) {
  if (t.reposNeedingMismatchGateLength === 0 || t.submitCtx.destination) return !1;
  if (t.submitCtx.environment.type === "existing") return !0;
  const e = t.submitCtx.target;
  return t.submitCtx.usePrivateWorker && e !== void 0 && !ru(e) && e.privateWorkspaceIdentifier !== void 0;
}
function U4n(t) {
  if (t.pendingNewProject !== void 0) throw new Error("Cannot submit with a pending New Project target; resolve it before launch");
  const e = fj0({
      target: t.selectedTarget,
      selfHostedAvailable: t.selfHostedAvailable,
      remoteControlAvailable: t.remoteControlAvailable
    }),
    n = e.target,
    i = n ? tce(n) : {
      type: "existing",
      environment: t.homeWorkspaceIdentifier
    },
    r = n?.glassWorktreeMode ? {
      type: "worktree",
      target: n.glassWorktreeMode === "fresh" ? "new" : "existing",
      existingWorktreePath: n.glassWorktreeMode === "existing" ? n.glassWorktreeInfo?.rootPath : void 0
    } : void 0;
  return {
    target: n,
    environment: i,
    destination: r,
    privateWorkerLabels: e.privateWorkerLabels,
    usePrivateWorker: e.usePrivateWorker
  };
}
async function Ih_(t, e) {
  if (t.target === void 0 || !p7(t.target) || t.environment.type !== "new") return t;
  const n = await e();
  return {
    ...t,
    environment: {
      type: "new",
      environment: {
        ...t.environment.environment,
        logicalEnvironmentId: n.publicId
      }
    }
  };
}
function jbc(t) {
  const {
      submitCtx: e,
      selectedDraftId: n,
      selectedTargetBranchName: i,
      modelConfig: r,
      projectAgentCreation: s,
      projectName: o,
      projectAppearance: a,
      stagedProjectId: l,
      dashboardUserId: c,
      promptPreview: u,
      agentApprovalModeOverride: d,
      isCloudNewProjectSubmit: h,
      firstProjectOnboardingEnabled: p,
      existingProjectCount: f,
      forceFirstProjectExperience: g
    } = t,
    _ = e.privateWorkerLabels?.some(A => A.key === "name") === !0,
    b = _ && c !== void 0 && c > 0 ? {
      ownerCursorUserId: c
    } : void 0,
    y = e.usePrivateWorker && (!_ || b !== void 0),
    S = y ? e.privateWorkerLabels : void 0,
    k = e.target,
    w = k !== void 0 && !ru(k) && k.privateWorkspaceIdentifier !== void 0 ? k.privateWorkspaceIdentifier : void 0,
    T = y && k !== void 0 && !ru(k) ? k.poolName : void 0;
  return {
    ...(s ? S3C({
      enabled: p,
      existingProjectCount: f ?? 1,
      forceFirstProject: g
    }) : {}),
    ...(n !== void 0 ? {
      draftId: n
    } : {}),
    ...(d !== void 0 ? {
      agentApprovalModeOverride: d
    } : {}),
    ...(u ? {
      promptPreview: u
    } : {}),
    modelConfig: r,
    ...(s ? {
      isProject: !0
    } : {}),
    ...(s && o ? {
      projectName: o
    } : {}),
    ...(s && a ? {
      projectAppearance: a
    } : {}),
    ...(s && l ? {
      stagedProjectId: l,
      composerId: l
    } : {}),
    ...(e.destination ? {
      destination: e.destination
    } : {}),
    ...(S ? {
      privateWorkerLabels: S
    } : {}),
    ...(b ? {
      privateWorkerOwnerFilter: b
    } : {}),
    usePrivateWorker: y,
    ...(w !== void 0 ? {
      privateWorkspaceIdentifier: w
    } : {}),
    ...(T !== void 0 ? {
      poolName: T
    } : {}),
    defaultBranch: h ? GCs : i,
    autoBranch: !h
  };
}
var j4n = L({
    "empty-state-submit-options.js"() {
      "use strict";

      E(), Rr(), N4e(), qG(), UE(), cUi(), Y2t(), m7(), mm(), BX();
    }
  }),
  rd,
  Xtn,
  fk = L({
    "automations-query-keys.js"() {
      "use strict";

      E(), rd = {
        all: ["automations"],
        lists: () => [...rd.all, "list"],
        list: t => [...rd.lists(), t ?? "legacy"],
        detail: t => [...rd.all, "detail", t],
        memories: t => [...rd.all, "memories", t],
        memory: t => [...rd.all, "memory", t.workflowUuid, t.file],
        allRuns: () => [...rd.all, "allRuns"],
        allRunsScope: t => [...rd.allRuns(), t?.automationId ?? "team", t?.automationId !== void 0 ? "automation" : t?.teamId ?? "legacy", t?.runKind ?? "default", t?.ownerOnly === !0 ? "mine" : "all"],
        runSummary: t => [...rd.all, "runSummary", t?.automationId ?? "team", t?.automationId !== void 0 ? "automation" : t?.teamId ?? "legacy", t?.ownerOnly === !0 ? "mine" : "all"],
        githubInstallations: (t, e, n) => [...rd.all, "githubInstallations", t, e ?? "personal", n],
        githubUsers: (t, e, n) => [...rd.all, "githubUsers", t, e ?? "personal", n],
        teamMembers: (t, e) => [...rd.all, "teamMembers", t, e ?? "personal"],
        slackConversations: (t, e, n, i) => [...rd.all, "slackConversations", t, e ?? "personal", n ?? "", i],
        editingSlackConversations: (t, e, n) => [...rd.all, "editingSlackConversations", t, e ?? "personal", n],
        slackConversationsByIds: (t, e, n) => [...rd.all, "slackConversationsByIds", t, e ?? "personal", n],
        microsoftTeamsChannels: (t, e) => [...rd.all, "microsoftTeamsChannels", t, e ?? "personal"],
        linearTeams: (t, e) => [...rd.all, "linearTeams", t, e ?? "personal"],
        pagerDutyServices: (t, e) => [...rd.all, "pagerDutyServices", t, e ?? "personal"],
        sentryProjects: (t, e) => [...rd.all, "sentryProjects", t, e ?? "personal"],
        integrationAuth: (t, e) => [...rd.all, "integrationAuth", t, e ?? "personal"],
        logicalEnvironmentsRoot: () => [...rd.all, "logicalEnvironments"],
        logicalEnvironments: (t, e) => [...rd.logicalEnvironmentsRoot(), t, e ?? "personal"],
        teamCommands: (t, e) => [...rd.all, "teamCommands", t, e ?? "personal"],
        globalCommands: (t, e, n) => [...rd.all, "globalCommands", t, e ?? "personal", n],
        availableMcpServers: (t, e) => [...rd.all, "availableMcpServers", t, e ?? "personal"],
        marketplacePlugins: (t, e) => [...rd.all, "marketplacePlugins", t, e ?? "personal"],
        httpMcpStatusesRoot: () => [...rd.all, "httpMcpStatuses"],
        httpMcpStatuses: (t, e, n, i, r) => [...rd.httpMcpStatusesRoot(), t, e ?? "personal", n, i ?? "none", r],
        teamBackgroundAgentSettings: (t, e) => [...rd.all, "teamBackgroundAgentSettings", t, e ?? "personal"],
        managedAutomationTeamSettings: (t, e) => [...rd.all, "managedAutomationTeamSettings", t, e ?? "personal"],
        repositoryBranches: t => [...rd.all, "repositoryBranches", t.authId, t.teamId ?? "personal", t.repoUrl, t.search, t.onlyUserBranches],
        verifyRepositoryBranch: (t, e, n, i) => [...rd.all, "verifyRepositoryBranch", t, e ?? "personal", n, i],
        changeMonitorTeamSettings: (t, e) => [...rd.all, "changeMonitorTeamSettings", t, e ?? "personal"],
        originRepositoryBranches: t => [...rd.all, "originRepositoryBranches", t.authId, t.teamId ?? "personal", t.owner, t.name, t.search],
        repositoryDefaultBranch: t => [...rd.all, "repositoryDefaultBranch", t.authId, t.teamId ?? "personal", t.repoUrl],
        originRepositoryDefaultBranch: t => [...rd.all, "originRepositoryDefaultBranch", t.authId, t.teamId ?? "personal", t.owner, t.name]
      }, Xtn = {
        all: ["workflowTemplates"],
        lists: () => [...Xtn.all, "list"],
        list: t => [...Xtn.lists(), t],
        detail: t => [...Xtn.all, "detail", t]
      };
    }
  });
import { c as nFC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { findReusableNoRepoAutomationEnvironment as iFC } from "./workbench.anysphere-ui-automations.js";
async function $bc(t, e) {
  const n = await t.listEnvironments(new zot({
    includeEnvironmentJson: !0
  }));
  return iFC({
    environments: n.environments,
    scope: e
  });
}
async function xh_(t, e, n) {
  const i = await $bc(t, n);
  if (i !== void 0) return i;
  const r = new lJ({
      repos: []
    }),
    s = "{}";
  if (n === "personal") {
    const l = await t.setPersonalEnvironmentJson(new mCi({
      environmentJson: s,
      repoUrl: "",
      writeSource: dCe.DASHBOARD,
      repoConfig: r
    }));
    await e.invalidateQueries({
      queryKey: rd.logicalEnvironmentsRoot()
    });
    const c = l.environment ?? (await $bc(t, n));
    if (c === void 0) throw new Error("No-repo automation environment was not returned by the server after creation.");
    return c;
  }
  const o = await t.setTeamEnvironmentJson(new fCi({
    environmentJson: s,
    repoUrl: "",
    writeSource: dCe.DASHBOARD,
    repoConfig: r
  }));
  await e.invalidateQueries({
    queryKey: rd.logicalEnvironmentsRoot()
  });
  const a = o.environment ?? (await $bc(t, n));
  if (a === void 0) throw new Error("No-repo team automation environment was created but could not be located in the refetched list.");
  return a;
}
function Ah_(t) {
  const e = nFC(3),
    n = ji(t, Ql),
    i = o0();
  let r;
  return e[0] !== n || e[1] !== i ? (r = {
    mutationFn: async s => {
      const {
        scope: o
      } = s;
      return xh_(await n.backgroundComposerClient(), i, o);
    }
  }, e[0] = n, e[1] = i, e[2] = r) : r = e[2], _T(r);
}
var Hbc = L({
  "use-ensure-no-repo-environment-mutation.react.js"() {
    "use strict";

    E(), xh(), Hu(), jc(), Nc(), fk();
  }
});
function k7e(t) {
  return t !== void 0 && "kind" in t && t.kind === "newRepository";
}
function rFC(t) {
  return t.kind !== "pending-environment";
}
function Wbc(t) {
  return JJ([_U(t)]);
}
function Gbc(t) {
  return JJ([t]);
}
function sFC(t) {
  return [...new Map(t.map(e => [Wbc(e), e])).values()];
}
function Rh_(t, e, n) {
  const i = e.trim();
  return t.find(r => R4i(r) === i && NPs(iee(r), n));
}
function oFC(t, e) {
  return t === void 0 ? e : Math.max(t, e);
}
function Ph_(t, e) {
  if (t === void 0) return e;
  const n = aFC(t, e);
  return {
    recency: Math.max(t.recency, e.recency),
    ...(n.pickedAt !== void 0 ? {
      pickedAt: n.pickedAt
    } : {}),
    ...(n.startTargetSelection !== void 0 ? {
      startTargetSelection: n.startTargetSelection
    } : {})
  };
}
function aFC(t, e) {
  if (t.pickedAt === void 0 != (e.pickedAt === void 0)) return t.pickedAt !== void 0 ? t : e;
  const n = t.pickedAt ?? t.recency,
    i = e.pickedAt ?? e.recency;
  return n !== i ? n > i ? t : e : t.startTargetSelection !== void 0 ? t : e;
}
function qbc(t) {
  return {
    recency: t.lastSelectedAt,
    pickedAt: t.lastSelectedAt,
    ...(t.startTargetSelection !== void 0 ? {
      startTargetSelection: t.startTargetSelection
    } : {})
  };
}
function Mh_(t) {
  return {
    recency: t.lastUsedAt ?? 0,
    startTargetSelection: "existingAgent"
  };
}
function zbc(t) {
  return t === "existingAgent" ? "existingAgent" : "repos";
}
function Dh_({
  recency: t,
  startTargetSelection: e
}) {
  return {
    recency: t,
    ...(e !== void 0 ? {
      startTargetSelection: e
    } : {})
  };
}
function lFC({
  cloudProjects: t,
  logicalEnvironments: e,
  recentProjects: n,
  recentSelections: i
}) {
  const r = new Map(sFC(t).map(y => [Wbc(y), y])),
    s = A4i(e, {
      includeSingleRepo: !0,
      templates: t
    }),
    o = new Map(e.flatMap(y => {
      const S = y.publicId?.trim();
      return S === void 0 || S.length === 0 ? [] : [[S, y]];
    })),
    a = new Map(),
    l = new Map(),
    c = new Map(),
    u = new Map(),
    d = (y, S) => {
      const k = Lme(y),
        w = l.get(k);
      l.set(k, {
        environment: y,
        recency: Ph_(w?.recency, S)
      });
    },
    h = (y, S) => {
      const k = axv(y, s);
      if (k !== void 0) {
        d(k, {
          ...S,
          startTargetSelection: zbc(S.startTargetSelection)
        });
        return;
      }
      const w = Wbc(y);
      a.set(w, Ph_(a.get(w), S));
    },
    p = (y, {
      recency: S,
      startTargetSelection: k
    }) => {
      const w = JJ(y),
        T = u.get(w);
      (T === void 0 || S > T.recency) && u.set(w, {
        repoUrls: y,
        recency: S,
        ...(k !== void 0 ? {
          startTargetSelection: k
        } : {})
      });
    },
    f = y => {
      const S = y.additionalRepoUrls ?? [];
      if (S.length === 0) return;
      const k = [];
      for (const w of [y.repoUrl, ...S]) {
        const T = r.get(Gbc(w));
        if (T === void 0) return;
        k.push(_U(T));
      }
      return SDw(k) ? k : void 0;
    },
    g = y => {
      const S = y.logicalEnvironmentId?.trim();
      return (S ? o.get(S) : void 0) ?? Rh_(e, y.name, y.repoUrls);
    };
  for (const y of n) if (RPi(y)) {
    if (y.repoUrls.length > 1) {
      const S = g(y);
      if (S !== void 0) {
        d(S, Mh_(y));
        continue;
      }
    }
    for (const S of y.repoUrls) {
      const k = r.get(Gbc(S));
      k !== void 0 && h(k, Mh_(y));
    }
  }
  const _ = y => {
    const S = y.logicalEnvironmentId?.trim(),
      k = S ? o.get(S) : void 0,
      w = y.additionalRepoUrls ?? [];
    return k !== void 0 || w.length === 0 ? k : Rh_(e, y.logicalEnvironmentName ?? "", [y.repoUrl, ...w]);
  };
  for (const y of i) {
    const S = _(y);
    if (S !== void 0) {
      d(S, qbc(y));
      continue;
    }
    const k = y.logicalEnvironmentId?.trim();
    k && c.set(k, oFC(c.get(k), y.lastSelectedAt));
    const w = f(y);
    if (w !== void 0) {
      p(w, qbc(y));
      continue;
    }
    const T = r.get(Gbc(y.repoUrl));
    T !== void 0 && h(T, qbc(y));
  }
  const b = [...[...c.entries()].map(([y, S]) => ({
    kind: "pending-environment",
    logicalEnvironmentId: y,
    recency: S,
    sortKey: `pending-environment:${y}`
  })), ...[...l.entries()].map(([y, {
    environment: S,
    recency: k
  }]) => ({
    kind: "environment",
    environment: S,
    ...Dh_(k),
    sortKey: `environment:${y}`
  })), ...[...u.entries()].map(([y, {
    repoUrls: S,
    ...k
  }]) => ({
    kind: "repo-set",
    repoUrls: S,
    ...k,
    sortKey: `repo-set:${y}`
  })), ...[...a.entries()].flatMap(([y, S]) => {
    const k = r.get(y);
    return k === void 0 || vDw(k, s) ? [] : [{
      kind: "project",
      project: k,
      ...Dh_(S),
      sortKey: `project:${y}`
    }];
  })];
  return b.sort((y, S) => S.recency - y.recency || Kbc[y.kind] - Kbc[S.kind] || y.sortKey.localeCompare(S.sortKey)), b.map(({
    sortKey: y,
    ...S
  }) => S);
}
function cFC(t) {
  return t.kind !== "environment";
}
function uFC({
  logicalEnvironmentsSettled: t,
  newRepositoryFallback: e = !1,
  ranked: n
}) {
  const i = dFC({
    logicalEnvironmentsSettled: t,
    ranked: n
  });
  return i.status === "none" && e ? {
    status: "apply",
    target: Vbc
  } : i;
}
function dFC({
  logicalEnvironmentsSettled: t,
  ranked: e
}) {
  const n = e[0];
  if (n === void 0) return {
    status: "none"
  };
  if (!t && cFC(n)) return {
    status: "wait"
  };
  const i = e.find(rFC);
  if (i === void 0) return {
    status: "none"
  };
  const r = hFC(i);
  return r === void 0 ? {
    status: "none"
  } : {
    status: "apply",
    target: r
  };
}
function hFC(t) {
  const e = t.kind === "environment" ? XJt(t.environment) : t.kind === "repo-set" ? Kec(t.repoUrls) : bZt({
    template: t.project
  });
  if (e === void 0 || ru(e)) return;
  const n = pFC(t);
  return n === void 0 ? e : {
    ...e,
    startTargetSelection: n
  };
}
function pFC(t) {
  switch (t.kind) {
    case "environment":
      return t.startTargetSelection;
    case "repo-set":
      return zbc(t.startTargetSelection);
    case "project":
      return t.project.type === "gitRepo" ? zbc(t.startTargetSelection) : t.startTargetSelection;
  }
}
function mFC({
  githubConnected: t,
  hasCachedCloudProjects: e = !1,
  isLoadingGitRepoProjects: n,
  isLoadingOriginProjects: i
}) {
  return e ? !1 : i || t !== !1 && n;
}
function fFC({
  availableRepoGroupKeys: t,
  cloudProjectsSettled: e,
  repoGroupKeys: n
}) {
  return e && n.length > 0 && n.every(i => t.includes(i));
}
function gFC({
  cloudProjects: t,
  cloudProjectsSettled: e,
  logicalEnvironments: n,
  newRepositorySelectable: i = !0,
  selectedTarget: r,
  selectedFromPicker: s = !1
}) {
  if (r === void 0) return;
  if (k7e(r)) return i ? r : void 0;
  if (ru(r) || Vie(r)) return;
  const o = r,
    a = hut(o);
  if (s && a.type === "repo" && a.repoUrls.length > 0) return o;
  const l = n.some(u => {
    const d = XJt(u);
    return d !== void 0 && zG(d) === zG(o);
  });
  return o.logicalEnvironmentId !== void 0 || o.logicalEnvironmentName !== void 0 ? l ? o : void 0 : fFC({
    availableRepoGroupKeys: t.map(u => VG({
      type: "repo",
      repoUrls: [_U(u)]
    })),
    cloudProjectsSettled: e,
    repoGroupKeys: a.type === "repo" ? a.repoUrls.map(u => VG({
      type: "repo",
      repoUrls: [u]
    })) : []
  }) ? o : void 0;
}
function vFC(t, e, n, i = !1, r = !1) {
  if (k7e(t)) return i;
  if (t === void 0 || ru(t) || Vie(t)) return !1;
  if (n.some(a => {
    const l = XJt(a);
    return l !== void 0 && zG(l) === zG(t);
  })) return !0;
  const s = hut(t);
  if (s.type !== "repo" || s.repoUrls.length === 0) return !1;
  if (r) return !0;
  const o = new Set(e.map(a => VG({
    type: "repo",
    repoUrls: [_U(a)]
  })));
  return s.repoUrls.every(a => o.has(VG({
    type: "repo",
    repoUrls: [a]
  })));
}
function _FC(t, e) {
  if (!Nh_(t)) return;
  const n = cg(_U(t));
  if (n.length === 0) return;
  const {
      repoUrls: i,
      ...r
    } = KHg(t),
    s = yU(t).filter(o => !pzt(EM(o), EM(n)));
  return {
    ...r,
    repoUrl: n,
    ...(s.length > 0 ? {
      additionalRepoUrls: s
    } : {}),
    lastSelectedAt: e
  };
}
function Nh_(t) {
  return t !== void 0 && !ru(t) && !p7(t) && !m5(t) && !z$(t) && kUi(t) && t.poolName === void 0;
}
function bFC({
  listed: t,
  preferredTargets: e
}) {
  const n = new Set(t.flatMap(r => {
      const s = r.publicId?.trim();
      return s ? [s] : [];
    })),
    i = [];
  for (const r of e) {
    if (!Nh_(r)) continue;
    const s = r.logicalEnvironmentId?.trim();
    !s || r.logicalEnvironmentRepoConfig === void 0 || n.has(s) || (n.add(s), i.push(new OFe({
      id: 0n,
      publicId: s,
      name: r.logicalEnvironmentName ?? "",
      repoConfig: r.logicalEnvironmentRepoConfig,
      createdAtMs: 0n
    })));
  }
  return i.length === 0 ? t : [...t, ...i];
}
var Vbc,
  Kbc,
  $4n = L({
    "new-project-cloud-picker-utils.js"() {
      "use strict";

      E(), Hu(), S_(), O_(), $X(), qG(), hDe(), UE(), vBe(), SL(), Iye(), wUi(), bT(), Vbc = {
        kind: "newRepository"
      }, Kbc = {
        "pending-environment": 0,
        environment: 1,
        "repo-set": 2,
        project: 3
      };
    }
  });
function yFC({
  appearance: t,
  hasCustomAppearance: e
}) {
  return e ? t : tAa(Q0n);
}
function Lh_(t) {
  return !t.modelPickerReady || t.isCreating || t.githubHoldsCreate || t.nameMissing === !0 ? !1 : !t.cloudPickerFailed && vFC(t.resolvedCloudTarget, t.cloudProjects, t.logicalEnvironments, t.newRepositorySelectable, t.selectedFromPicker);
}
function SFC(t) {
  if (t.isCreating) return "already_creating";
  if (t.modelPickerStatus === "error") return "model_error";
  if (t.modelPickerStatus !== "ready") return "model_not_ready";
  if (t.githubHold === "checking_access") return "github_checking_access";
  if (t.githubHold === "connect_required") return "github_connect_required";
  if (t.cloudPickerFailed) return "cloud_picker_failed";
  if (!Lh_({
    resolvedCloudTarget: t.resolvedCloudTarget,
    cloudProjects: t.cloudProjects,
    logicalEnvironments: t.logicalEnvironments,
    githubHoldsCreate: !1,
    cloudPickerFailed: !1,
    newRepositorySelectable: t.newRepositorySelectable,
    selectedFromPicker: t.selectedFromPicker,
    modelPickerReady: !0,
    isCreating: !1
  })) return "no_target";
}
var Oh_,
  Fh_ = L({
    "create-project-dialog-create-gating.js"() {
      "use strict";

      E(), Rt(), $4n(), Oh_ = {
        icon: "smiley-plus",
        colorId: "default"
      };
    }
  });
function Bh_(t) {
  return !(t instanceof Ts) || t.code !== tr.NotFound && t.code !== tr.FailedPrecondition ? !1 : t.findDetails(Mb).some(e => e.details?.title === YFs);
}
function kFC({
  stagedProject: t,
  draft: e
}) {
  return t !== void 0 ? {
    name: t.name,
    appearance: t.appearance,
    hasCustomAppearance: !0,
    restoredDraft: !1,
    modelPickerDraftId: void 0
  } : {
    name: e?.name ?? "",
    appearance: e?.hasCustomAppearance === !0 ? {
      icon: e.appearance.icon,
      colorId: e.appearance.colorId
    } : Oh_,
    hasCustomAppearance: e?.hasCustomAppearance === !0,
    restoredDraft: h3C(e),
    modelPickerDraftId: e?.modelPickerDraftId
  };
}
function wFC(t) {
  return t.stagedProjectId === void 0 ? "fresh" : "staged";
}
function Ybc(t, e) {
  return ru(e) ? "other" : t.environmentPublicId !== void 0 && e.logicalEnvironmentId === t.environmentPublicId ? "environment" : NPs(yU(e), [t.repoUrl]) ? "repo" : "other";
}
function CFC(t) {
  return {
    repoUrl: cg(t.repoUrl),
    ...(t.environmentPublicId !== void 0 ? {
      logicalEnvironmentId: t.environmentPublicId
    } : {}),
    ...(t.environmentName !== void 0 ? {
      logicalEnvironmentName: t.environmentName
    } : {}),
    startTargetSelection: t.environmentPublicId !== void 0 ? "environment" : "repos"
  };
}
function Uh_({
  environmentPublicId: t,
  listed: e,
  listedSettled: n
}) {
  const i = t?.trim();
  if (!i) return {
    kind: "none"
  };
  const r = e.find(s => s.publicId?.trim() === i);
  return r !== void 0 ? {
    kind: "listed",
    environment: r
  } : n ? {
    kind: "fetch",
    publicId: i
  } : {
    kind: "wait"
  };
}
function TFC(t) {
  return t != null && XJt(t) !== void 0;
}
function EFC(t, e) {
  if (!TFC(e)) return t;
  const n = e.publicId?.trim();
  return !n || t.some(i => i.publicId?.trim() === n) ? t : [...t, e];
}
function IFC({
  lookup: t,
  listedSettled: e,
  fetchSettled: n
}) {
  return !e || t.kind === "wait" ? !1 : t.kind !== "fetch" || n;
}
var jh_,
  M4s = L({
    "create-project-dialog-staged.js"() {
      "use strict";

      E(), Gd(), qu(), S_(), KFs(), T4n(), UE(), SL(), Fh_(), jh_ = "Suggested from your recent cloud chats";
    }
  });
function Xbc(t, e) {
  return e !== void 0 && !ru(e) && e.usePrivateWorker !== !0 && (t.status === "checking_github_access" || t.status === "needs_github_connect" || t.status === "repo_not_accessible");
}
var $h_ = L({
  "cloud-github-connect-gate.js"() {
    "use strict";

    E(), UE();
  }
});
function Hh_(t) {
  return k7e(t) ? void 0 : t;
}
function xFC({
  cloudAvailability: t,
  githubAccessCheckExpired: e,
  selectedTarget: n
}) {
  return Xbc(t, Hh_(n)) ? t.status === "checking_github_access" ? e ? {
    kind: "clear"
  } : {
    kind: "checkingAccess"
  } : W_c(t) ? {
    kind: "connectTarget",
    blocker: t
  } : {
    kind: "clear"
  } : {
    kind: "clear"
  };
}
function AFC(t) {
  switch (t.kind) {
    case "clear":
      return !1;
    case "checkingAccess":
    case "connectTarget":
      return !0;
    default:
      return t;
  }
}
function RFC(t) {
  return t.githubOnboarding.kind === "connectTarget" || t.workspacePickerOpen && t.githubConnected === !1;
}
function PFC(t) {
  switch (t.kind) {
    case "clear":
      return "none";
    case "checkingAccess":
      return "checking_access";
    case "connectTarget":
      return "connect_required";
    default:
      return t;
  }
}
var Wh_,
  Gh_ = L({
    "create-project-github-onboarding.js"() {
      "use strict";

      E(), $h_(), o4s(), $4n(), Wh_ = "create-project-setup-cloud-pill";
    }
  });
function MFC() {
  return U1d;
}
function DFC() {
  const t = MFC();
  return {
    text: t,
    promptPreview: t
  };
}
var Qbc,
  qh_ = L({
    "new-project-kickoff.js"() {
      "use strict";

      E(), _a(), Su(), Qbc = {
        simulatedMsgReason: Ou.PROJECT_KICKOFF
      };
    }
  });
function Zbc(t) {
  if (!t) return "none";
  if (ru(t)) {
    if (t.glassWorktreeMode) return "worktree";
    const e = c_(t.remoteAuthority);
    switch (e.type) {
      case "local":
        return "local";
      case "dev-container":
        return "dev_container";
      case "background-agent":
        return "cloud_repo";
      case "remote-ssh":
      case "remote-wsl":
        return "ssh";
      default:
        return e;
    }
  }
  return t.poolName !== void 0 ? "pool" : t.privateWorker !== void 0 || t.usePrivateWorker === !0 ? "private_worker" : "cloud_repo";
}
function NFC(t) {
  if (ru(t)) return t.repoUrls?.length ?? 1;
  const e = hut(t);
  return e.type === "repo" ? e.repoUrls.length : 1;
}
function H4n(t) {
  if (!t) return {
    targetKind: "none",
    repoCount: 0,
    isMultiRepo: !1
  };
  const e = NFC(t);
  return {
    targetKind: Zbc(t),
    repoCount: e,
    isMultiRepo: e > 1
  };
}
function zh_(t) {
  switch (Zbc(t)) {
    case "none":
      return "none";
    case "local":
    case "worktree":
      return "local";
    case "ssh":
    case "dev_container":
      return "remote";
    case "private_worker":
    case "pool":
      return "remote";
    case "cloud_repo":
      return "cloud";
  }
}
function Vh_(t) {
  const e = new Bse();
  return e.update(t), e.digest();
}
function LFC(t, e) {
  if (!e || !t) return;
  const n = VG(ztn(t));
  return n.length > 0 ? Vh_(n) : void 0;
}
function OFC(t) {
  return t.every(e => typeof e == "string");
}
function Kh_(t) {
  const e = t.map(n => n.trim()).filter(n => n.length > 0 && n !== "HEAD");
  if (e.length !== 0) return Array.from(new Set(e)).sort().join(`
`);
}
function Jbc(t) {
  if (t === void 0) return;
  if (typeof t == "string") return Kh_([t]);
  if (t.length === 0) return;
  if (OFC(t)) return Kh_(t);
  const e = new Map();
  for (const {
    repoPath: n,
    branchName: i
  } of t) {
    const r = i.trim();
    r.length === 0 || r === "HEAD" || e.set(n.trim(), r);
  }
  if (e.size !== 0) return Array.from(e.entries()).sort(([n], [i]) => n < i ? -1 : n > i ? 1 : 0).map(([n, i]) => `${n}\0${i}`).join(`
`);
}
function FFC(t, e) {
  if (!e) return;
  const n = Jbc(t);
  return n === void 0 ? void 0 : Vh_(n);
}
function Qtn(t, e) {
  const n = LFC(t, e.includeCodeIdentity),
    i = FFC(e.branchName, e.includeCodeIdentity);
  return {
    targetKind: Zbc(t),
    ...(n !== void 0 ? {
      repoIdHash: n
    } : {}),
    ...(i !== void 0 ? {
      branchNameHash: i
    } : {})
  };
}
function eyc(t) {
  return t ? {
    repoKey: VG(hut(t)),
    runtimeKind: zh_(t)
  } : {
    repoKey: void 0,
    runtimeKind: "local"
  };
}
var OUi = L({
  "new-agent-telemetry.js"() {
    "use strict";

    E(), yy(), $X(), UE(), mm(), dbc();
  }
});
async function BFC({
  row: t,
  listedEnvironments: e,
  fetchEnvironment: n
}) {
  if (t.name.trim().length === 0) return {
    kind: "fallback",
    reason: "blank_name"
  };
  const i = Uh_({
    environmentPublicId: t.environmentPublicId,
    listed: e,
    listedSettled: !0
  });
  switch (i.kind) {
    case "none":
      {
        const r = UAt({
          repoUrls: [t.repoUrl],
          cloudProjects: []
        });
        return r === void 0 ? {
          kind: "fallback",
          reason: "repository_unresolved"
        } : {
          kind: "ready",
          target: {
            ...r,
            startTargetSelection: "repos"
          }
        };
      }
    case "listed":
      return Yh_(t, i.environment);
    case "fetch":
      {
        let r;
        try {
          r = await n(i.publicId);
        } catch (s) {
          return {
            kind: "fallback",
            reason: "environment_fetch_failed",
            error: s
          };
        }
        return Yh_(t, r);
      }
    case "wait":
      return {
        kind: "fallback",
        reason: "environment_unresolved"
      };
  }
}
function Yh_(t, e) {
  if (e === void 0) return {
    kind: "fallback",
    reason: "environment_unresolved"
  };
  const n = XJt(e);
  if (n === void 0) return {
    kind: "fallback",
    reason: "environment_without_repositories"
  };
  const i = EM(t.repoUrl);
  return iee(e).some(r => pzt(EM(r), i)) ? {
    kind: "ready",
    target: {
      ...n,
      startTargetSelection: "environment"
    }
  } : {
    kind: "fallback",
    reason: "repository_not_in_environment"
  };
}
function UFC(t) {
  if (!(t instanceof Ts)) return "other";
  switch (t.code) {
    case tr.ResourceExhausted:
      return "usage_limit";
    case tr.PermissionDenied:
      return "permission";
    case tr.FailedPrecondition:
      return "precondition";
    case tr.Unauthenticated:
      return "unauthenticated";
    case tr.Unavailable:
    case tr.DeadlineExceeded:
    case tr.Canceled:
      return "network";
    default:
      return "other";
  }
}
function tyc({
  submitContext: t,
  modelConfig: e,
  projectName: n,
  projectAppearance: i,
  stagedProjectId: r,
  dashboardUserId: s,
  firstProjectOnboardingEnabled: o,
  forceFirstProjectExperience: a,
  existingProjectCount: l
}) {
  const c = DFC(),
    u = jbc({
      submitCtx: t,
      selectedDraftId: void 0,
      selectedTargetBranchName: void 0,
      modelConfig: e,
      projectAgentCreation: !0,
      projectName: n,
      projectAppearance: i,
      stagedProjectId: r,
      dashboardUserId: s,
      promptPreview: c.promptPreview,
      agentApprovalModeOverride: void 0,
      isCloudNewProjectSubmit: !1,
      firstProjectOnboardingEnabled: o,
      forceFirstProjectExperience: a,
      existingProjectCount: l
    });
  return {
    text: c.text,
    environment: t.environment,
    options: {
      ...u,
      initialSubmitMetadata: Qbc
    }
  };
}
function jFC({
  modelConfigService: t,
  homeWorkspaceIdentifier: e,
  dashboardUserId: n,
  firstProjectOnboardingEnabled: i,
  forceFirstProjectExperience: r,
  existingProjectCount: s
}) {
  const o = pKe(),
    a = U4n({
      selectedTarget: o,
      selfHostedAvailable: !1,
      remoteControlAvailable: !1,
      homeWorkspaceIdentifier: e
    }),
    l = tyc({
      submitContext: a,
      modelConfig: aJw(t, a.environment),
      projectName: void 0,
      projectAppearance: tAa(Q0n),
      stagedProjectId: void 0,
      dashboardUserId: n,
      firstProjectOnboardingEnabled: i,
      forceFirstProjectExperience: r,
      existingProjectCount: s
    });
  return {
    target: o,
    request: {
      ...l,
      options: {
        ...l.options,
        serverResolvesNoRepoEnvironment: !0
      }
    }
  };
}
function $FC(t) {
  return !ru(t) && (t.privateWorker !== void 0 || t.usePrivateWorker === !0 || t.poolName !== void 0) ? "remote" : "cloud";
}
function HFC(t) {
  switch (zh_(t)) {
    case "cloud":
      return "cloud";
    case "remote":
      return "remote";
    case "local":
    case "none":
      return "this_mac";
  }
}
function nyc({
  target: t,
  createOptions: e,
  stagedProject: n,
  hasCustomName: i,
  hasCustomAppearance: r
}) {
  return {
    workspaceKind: $FC(t),
    runtime: HFC(t),
    repoCount: H4n(t).repoCount,
    isMultiRoot: !1,
    hasCustomName: i,
    hasCustomAppearance: r,
    creationSource: wFC(e),
    stagedTargetMatch: n === void 0 ? void 0 : Ybc(n, t),
    isFirstProject: e.firstProjectOnboarding === !0
  };
}
var iyc = L({
  "create-project-instant.js"() {
    "use strict";

    E(), Rt(), Gd(), S_(), wce(), UE(), qh_(), mm(), SL(), j4n(), OUi(), M4s();
  }
});
import { c as WFC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Xh_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GFC(t) {
  const e = WFC(7),
    {
      onBlur: n,
      onChange: i,
      onKeyDown: r,
      placeholder: s,
      ref: o,
      value: a
    } = t;
  let l;
  return e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a ? (l = Xh_(Fu.Root, {
    rootStyle: ryc.group,
    size: "xl",
    variant: "unfilled",
    children: Xh_(Fu.Input, {
      "aria-label": Qh_,
      onBlur: n,
      onChange: i,
      onKeyDown: r,
      placeholder: s,
      ref: o,
      rootStyle: ryc.input,
      value: a
    })
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l) : l = e[6], l;
}
var Qh_,
  ryc,
  qFC = L({
    "create-project-name-field.react.js"() {
      "use strict";

      E(), Rt(), Qh_ = "Project name", ryc = {
        group: {
          kzqmXN: "glass-h8yej3",
          kjj79g: "glass-l56j7k",
          $$css: !0
        },
        input: {
          kGuDYH: "glass-wsyq91",
          k63SB2: "glass-k50ysn",
          kOwNse: "glass-5f5z56",
          kUk6DE: "glass-kz0k9k",
          kzqmXN: "glass-14atkfc",
          ks0D6T: "glass-193iq5w",
          $$css: !0
        }
      };
    }
  });
import { c as zFC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as D4s } from "./react-runtime/react/esm-jsx-runtime-production.js";