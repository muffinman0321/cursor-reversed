var KAt = L({
  "subagent-tray-utils.js"() {
    "use strict";

    E(), uze(), RR(), uze();
  }
});
function iH0(t) {
  return t.activeAgentId !== void 0 && t.getRootComposerId(t.activeAgentId) === t.projectRootId;
}
function xOi(t) {
  return mls(t);
}
function rH0(t) {
  return (y1(t.header) ? t.header.subagentParentId : void 0) ?? t.header.id;
}
function kZt(t) {
  return t === void 0 || typeof t.isProjectsEnabledForTeam != "function" ? !0 : t.isProjectsEnabledForTeam() !== !1;
}
function RWg(t, e) {
  return kZt(e) && t.checkFeatureGate(POi, {
    disableExposureLog: !0
  });
}
function AOi(t, e, n) {
  const i = t.filter(s => s.id !== e && !y1(s) && !s.isArchived.value),
    r = new Set(PWg(i.filter(s => !!s.subagentParentId?.trim() || n?.has(s.id) === !0).map(s => s.id), i, e));
  return i.filter(s => r.has(s.id)).sort((s, o) => s.id.localeCompare(o.id));
}
function PWg(t, e, n) {
  const i = new Set(t),
    r = new Map(e.map(l => [l.id, l])),
    s = new Set(),
    o = new Set(t);
  let a = !0;
  for (; a;) {
    a = !1;
    for (const l of o) {
      const c = r.get(l);
      if (c !== void 0 && (c.isArchived.value || y1(c))) {
        o.delete(l);
        continue;
      }
      const u = c?.subagentParentId?.trim();
      if (u !== void 0 && u.length > 0 && u !== n && !s.has(u)) {
        i.has(u) || o.delete(l);
        continue;
      }
      s.add(l), o.delete(l), a = !0;
    }
  }
  return t.filter(l => s.has(l));
}
function sH0(t, e, n, i) {
  if (n.length === 0) return [];
  const r = new Set(n);
  return AOi(t, e, i).filter(s => r.has(s.id)).sort(n7l);
}
function ROi(t) {
  const e = new Set();
  for (const i of rxi(t.conversationState)) wc(i) && e.add(i);
  const n = t.subagentComposerIds ?? [];
  for (let i = 0, r = n.length; i < r; i++) {
    const s = n[i].trim();
    s.length > 0 && wc(s) && e.add(s);
  }
  for (const i of t.additionalAgentIds ?? []) {
    const r = i.trim();
    r.length > 0 && wc(r) && e.add(r);
  }
  return [...e].sort();
}
function MWg(t, e, n) {
  if (e.length === 0) return {
    headers: t,
    appendedIds: u7l
  };
  const i = new Set(t.map(o => o.id)),
    r = [...t],
    s = [];
  for (const o of e) {
    if (i.has(o)) continue;
    const a = n(o);
    a !== void 0 && (i.add(o), r.push(a), s.push(o));
  }
  return s.length === 0 ? {
    headers: t,
    appendedIds: u7l
  } : {
    headers: r,
    appendedIds: s
  };
}
function oH0(t) {
  if (!t.glassProjectsEnabled || t.parentHeader === void 0 || !jf(t.parentHeader)) return;
  const e = t.viewedSubagentId?.trim();
  if (!(!e || !wc(e))) return e;
}
function aH0(t) {
  return t.revealRequestedSubagentId !== t.parentAgentId && t.openSubagentIds.includes(t.revealRequestedSubagentId);
}
function lH0(t) {
  return t.isExpanded && t.viewedSubagentId !== void 0 && t.durableSubagentIds.includes(t.viewedSubagentId) ? "subagent-row" : "project-row";
}
function zNn(t, e, n) {
  t.updateComposerDataSetStore(e.composerDataHandle, i => {
    i("selectedSubComposerId", n);
  }), t.setLastFocusedComposerId(n ?? e.composerDataHandle.composerId);
}
var POi,
  DWg,
  c7l,
  u7l,
  Fb = L({
    "project-agents.js"() {
      "use strict";

      E(), mp(), ZB(), RR(), HX(), KAt(), POi = "glass_project_pinning", DWg = "glass_projects_empty_state", c7l = "glass_project_style_user_messages", u7l = [];
    }
  });
function d7l(t) {
  return t.targetEnvironment.type === "new" && t.targetEnvironment.environment.usePrivateWorker === !0;
}
function h7l(t) {
  if (t.type !== "new") return !1;
  const e = t.environment;
  return e.workspaceBinding !== void 0 ? !0 : e.usePrivateWorker !== !0 ? !1 : e.privateWorkspaceIdentifier !== void 0 || tlt(e) !== void 0;
}
function MOi(t) {
  if (t.source !== "cloud" || t.targetEnvironment.type !== "new") return !1;
  const e = t.targetEnvironment.environment;
  return e.usePrivateWorker === !0 && tlt(e) === void 0;
}
function hTs(t) {
  return cBl(t) || MOi(t);
}
function cH0(t) {
  const e = MNn(t);
  if (e) return {
    id: `local:${e.id}`,
    environment: {
      type: "existing",
      environment: e
    },
    label: "Local",
    targetType: "local",
    iconName: "folder-opened"
  };
}
function NWg(t, e) {
  const n = e.userHome({
    preferLocal: !0
  }).fsPath;
  return tbe(t ?? n, n);
}
function VNn(t, e) {
  if (jf(t)) return [];
  switch (t.source) {
    case "cloud":
      return K$g(t) ? e?.isOnThisComputersWorker === !0 && MNn(t) !== void 0 ? ["to-local"] : [] : e?.cloudToWorktreeEnabled === !0 ? ["to-local", "to-worktree"] : ["to-local"];
    case "local":
      return Sme(t) ? ["to-local", "to-cloud"] : ["to-cloud"];
    case "draft":
    case "claude-code":
      return [];
    default:
      return t.source;
  }
}
function uH0(t, e) {
  return VNn(t, e)[0] ?? "none";
}
function dH0(t, e) {
  switch (t) {
    case "to-local":
      return e.filter(n => n.targetType === "local");
    case "to-cloud":
      return e.filter(n => n.targetType === "cloud");
    case "to-worktree":
      return e.filter(n => n.targetType === "worktree");
    case "none":
      return [];
    default:
      return t;
  }
}
function LWg(t) {
  if ("folderUri" in t) return t.folderUri.path;
  if ("workspaceUri" in t) return t.workspaceUri.path;
}
function OWg(t, e) {
  if (t) {
    const n = t.indexOf("wsl+");
    if (n >= 0) {
      const i = t.substring(n + 4);
      return i.length > 0 ? `WSL: ${i}` : "WSL";
    }
  }
  return e;
}
function hH0(t, e) {
  return e.length > 0 && (e.length === 1 || t.paths.length > 1) && Cpl(e, lle(t));
}
function pH0(t, e) {
  if (!Eh(t)) return [];
  const n = e.getMetadata(t);
  return !n || n.paths.length <= 1 ? [] : lle(n);
}
function FWg(t, e) {
  const n = Fk(t.trackedGitRepos.value);
  return Ize(n.length > 0 ? n : pH0(t.environment.value, e));
}
function mH0(t) {
  if (t?.kind === "no-local-checkout") return {
    cloneUrl: t.repoUrl,
    repoDisplayName: FC(t.repoUrl)
  };
}
function p7l(t) {
  if (t.targets.length > 0 || y1(t.header) || VNn(t.header, {
    isOnThisComputersWorker: lut(t.header, t.workspaceMetadataService)
  }).length === 0) return;
  if (t.header.source !== "cloud") return {
    kind: "no-compatible-destination"
  };
  const e = FWg(t.header, t.workspaceMetadataService);
  if (e.length > 0 && hBe(e).length === 0) return {
    kind: "hidden-repository"
  };
  if (e.length > 1) return {
    kind: "multi-repo-workspace-required",
    repoUrls: e
  };
  const [n] = e;
  return n !== void 0 ? {
    kind: "no-local-checkout",
    repoUrl: n
  } : {
    kind: "no-compatible-destination"
  };
}
function BWg(t) {
  switch (t) {
    case "local":
      return 0;
    case "worktree":
      return 1;
    case "remote-ssh":
    case "remote-wsl":
      return 2;
    case "dev-container":
      return 3;
    case "cloud":
      return 4;
    default:
      return t;
  }
}
function fH0(t) {
  return t.replace(/[/\\]+$/, "").split(/[/\\]/).pop() || t;
}
function UWg(t) {
  return t.flatMap(e => {
    if (e.environment.type !== "existing" || e.iconName === "fork") return [];
    const n = e.environment.environment;
    return !Kl(n) || n.uri.scheme !== Mt.file ? [] : [{
      environment: n,
      fsPath: n.uri.fsPath
    }];
  })[0];
}
function gH0(t) {
  if (t.header.source !== "cloud" || !t.includeCloudWorktreeTargets || t.sourceRepoUrlCount > 1) return [];
  const e = UWg(t.localTargets);
  if (e === void 0) return [];
  const n = new Map(),
    i = t.getCloudWorktreeSiblings?.(e.fsPath) ?? [];
  for (const s of i) {
    const o = IPi(st.file(s.path), t.workspaceMetadataService),
      a = `worktree:${o.id}`;
    n.has(a) || n.set(a, {
      id: a,
      environment: {
        type: "existing",
        environment: o
      },
      label: fH0(s.path),
      description: s.branchName,
      targetType: "worktree",
      iconName: "fork"
    });
  }
  const r = `worktree-fresh:${e.environment.id}`;
  return n.set(r, {
    id: r,
    environment: {
      type: "existing",
      environment: e.environment,
      glassWorktreePicker: {
        mode: "fresh"
      }
    },
    label: "New Worktree",
    targetType: "worktree",
    iconName: "plus"
  }), [...n.values()];
}
function vH0(t) {
  const e = Ize(t.repoUrls);
  if (e.length !== 1) return [];
  const n = oTt(e[0])?.toLowerCase();
  if (n === void 0) return [];
  const i = new Map();
  for (const r of t.privateWorkerPools) {
    if (oTt(r.repoUrl)?.toLowerCase() !== n) continue;
    const o = BNn(r.repoUrl),
      a = o.environment.cloudTargetKey || o.environment.id;
    if (!a) continue;
    const l = `cloud-pool:${a}:${r.poolName}`;
    i.has(l) || i.set(l, {
      id: l,
      environment: {
        type: "new",
        environment: {
          ...o.environment,
          repoUrls: [r.repoUrl],
          usePrivateWorker: !0,
          selectedPoolName: r.poolName
        }
      },
      label: "Remote Machines",
      description: `${FC(r.repoUrl)} \xB7 ${r.poolName}`,
      targetType: "cloud",
      iconName: "server"
    });
  }
  return [...i.values()];
}
function jWg(t) {
  const e = t.environment.value,
    n = Fk(t.trackedGitRepos.value);
  if (!Eh(e) && n.length > 0) {
    const i = [...Ize(n)].sort();
    return i.length > 0 ? `repo:${i.join("|")}` : `repo:${[...n].sort().join("|")}`;
  }
  return sTs(fKe(t));
}
function $Wg(t, e) {
  const n = Fk(t.trackedGitRepos.value),
    i = e.getMetadata(t.environment.value),
    r = new Set(n.map(PG));
  return [...n, ...(r.size === 0 ? [] : (i?.trackedGitRepos ?? []).map(PPn).filter(s => s.some(o => r.has(PG(o)))).flat())];
}
function HWg(t, e, n) {
  const i = Fk(t.trackedGitRepos.value);
  return i.length > 1 ? TPi({
    repoUrls: i
  }, n) : [...new Set($Wg(t, e).flatMap(r => TPi({
    repoUrls: [r]
  }, n)))];
}
function _H0({
  header: t,
  allAgentHeaders: e,
  associationCatalog: n = [],
  pathService: i,
  getCandidateForEnvironment: r,
  getWorkspaceMetadataRepoUrl: s,
  workspaceMetadataService: o,
  getWorktreeSourceRepoPath: a,
  includeCloudWorktreeTargets: l = !1,
  getCloudWorktreeSiblings: c,
  privateWorkerPools: u = [],
  requirePrivateWorkers: d = !1
}) {
  if (t.source === "draft" || jf(t)) return [];
  if (y1(t)) return [];
  const h = lut(t, o),
    p = h ? cH0(t) : void 0;
  if (p) return [p];
  const f = FWg(t, o),
    g = new Map(),
    _ = new Map(),
    b = new Map(),
    y = (H, W) => {
      if (t.source !== "local" || d) return;
      const z = H.length > 0 ? H : W?.environment.repoUrls && W.environment.repoUrls.length > 0 ? W.environment.repoUrls : W ? [W.environment.id] : [],
        K = Ize(z),
        G = vVt(K),
        Y = K[0];
      if (!Y) return;
      const Q = K.length === 1 ? BNn(Y).environment.cloudTargetKey : G,
        X = W ?? (K.length === 1 ? BNn(Y) : {
          type: "new",
          environment: {
            id: `https://${Y}`,
            name: FC(Y),
            cloudTargetKey: Q,
            repoUrls: K
          }
        }),
        ee = X.environment.cloudTargetKey || X.environment.id;
      if (!ee) return;
      const te = X.environment.cloudTargetKey === Q,
        ie = K.length === 1 && f.length === 1 ? WWg : G,
        re = b.get(ie);
      if (te && re !== void 0) return;
      re?.kind === "fallback" && g.delete(re.targetId);
      const se = `cloud:${ee}`;
      if (b.set(ie, te ? {
        kind: "fallback",
        targetId: se
      } : {
        kind: "authoritative"
      }), g.has(se)) return;
      const oe = X.environment.logicalEnvironmentName?.trim();
      g.set(se, {
        id: se,
        environment: X,
        label: "Cloud",
        description: oe || (K.length > 1 ? `${FC(Y)} +${K.length - 1}` : FC(Y)),
        targetType: "cloud",
        iconName: "cloud"
      });
    },
    S = H => {
      const W = s(H);
      W && y([W]);
    },
    k = H => {
      if (!(t.source !== "local" || u.length === 0)) for (const W of vH0({
        repoUrls: H,
        privateWorkerPools: u
      })) g.has(W.id) || g.set(W.id, W);
    },
    w = (H, {
      workspacePathOverride: W,
      isWorktree: z = !1,
      source: K = "header",
      sourceMetadata: G
    } = {}) => {
      if (ZJ(H)) return !1;
      const Y = Ewl(H, o);
      if (t.source === "cloud" && f.length > 1) {
        const te = G ?? (Eh(Y) ? o.getMetadata(Y) : void 0);
        if (!te || !hH0(te, f)) return !1;
      }
      const Q = P$(Y);
      if (_.has(Q)) return !1;
      const X = `local:${Y.id}`,
        ee = W ?? oIi(H) ?? LWg(r(H).openable);
      return _.set(Q, {
        source: K,
        target: {
          id: X,
          environment: {
            type: "existing",
            environment: Y
          },
          label: z ? "Worktree" : UX(),
          description: NWg(ee, i),
          targetType: "local",
          iconName: z ? "fork" : "laptop"
        }
      }), !0;
    },
    T = () => {
      if (f.length > 1) {
        y(f);
        return;
      }
      if (f.length === 0) {
        const H = s(t.environment.value);
        H && (y([H]), k([H]));
      }
      for (const H of f) y([H]), k([H]);
    };
  if (Sme(t)) {
    const H = t.location?.value,
      W = Kl(t.environment.value) ? t.environment.value.uri.fsPath : void 0,
      z = (H?.type === "worktree" ? H.sourceRepoRootPath : void 0) ?? (W ? a?.(W) : void 0),
      K = H?.type === "worktree" ? H.sourceEnvironment : void 0,
      G = t.environment.value,
      Y = z === void 0 ? void 0 : e7l(z, Kl(G) ? G.uri : void 0),
      Q = K ?? (Y ? IPi(Y, o) : void 0);
    if (T(), Q) {
      const X = {
          type: "existing",
          environment: Q
        },
        ee = Kl(Q) ? Q.uri.fsPath : Eh(Q) ? Q.configPath.fsPath : Q.id,
        te = z ?? ee,
        re = c_(N0(o, Q)).type === "local",
        se = [...g.values()].sort((oe, le) => oe.label.localeCompare(le.label));
      return [{
        id: `local:${Q.id}`,
        environment: X,
        label: re ? UX() : te,
        description: re ? NWg(te, i) : void 0,
        targetType: "local",
        iconName: re ? "laptop" : "folder-opened"
      }, ...se];
    }
    return [...g.values()].sort((X, ee) => X.label.localeCompare(ee.label));
  }
  const I = jWg(t),
    A = new Set(HWg(t, o, n)),
    P = new Set(f.length === 1 ? $Wg(t, o).map(PG) : []),
    M = H => P.size === 0 || H.every(W => P.has(PG(W))),
    N = t.environment.value.id,
    O = P$(t.environment.value);
  T();
  for (const H of e) {
    if (H.id === t.id || H.source === "draft") continue;
    const W = Fk(H.trackedGitRepos.value),
      K = HWg(H, o, n).some(te => A.has(te)),
      G = t.source === "cloud" && f.length > 1 && H.source === "local" && Cpl(f, W);
    if (jWg(H) !== I && !G && !K || H.environment.value.id === N || P$(H.environment.value) === O) continue;
    const Y = H.environment.value;
    if (t.source === "local" && H.targetEnvironment.type === "new") {
      const te = W.length > 0 ? W : H.targetEnvironment.environment.repoUrls ?? [];
      M(te) && y(W, H.targetEnvironment);
    } else if (f.length <= 1) {
      for (const te of Fk(H.trackedGitRepos.value)) y([te]);
      S(Y);
    }
    const Q = c_(N0(o, Y)),
      X = r(Y),
      ee = oIi(Y) ?? LWg(X.openable);
    switch (Q.type) {
      case "local":
        {
          w(Y, {
            workspacePathOverride: ee,
            isWorktree: Sme(H)
          });
          break;
        }
      case "remote-ssh":
        {
          const te = `ssh:${Y.id}`;
          if (g.has(te)) break;
          g.set(te, {
            id: te,
            environment: {
              type: "existing",
              environment: Y
            },
            label: OWg(X.remoteAuthority, Q.host),
            description: ee,
            targetType: "remote-ssh",
            iconName: "server"
          });
          break;
        }
      case "remote-wsl":
        {
          const te = `wsl:${Y.id}`;
          if (g.has(te)) break;
          g.set(te, {
            id: te,
            environment: {
              type: "existing",
              environment: Y
            },
            label: OWg(X.remoteAuthority, Q.host),
            description: ee,
            targetType: "remote-wsl",
            iconName: "server"
          });
          break;
        }
      case "dev-container":
        {
          const te = `dev-container:${Y.id}`;
          if (g.has(te)) break;
          g.set(te, {
            id: te,
            environment: {
              type: "existing",
              environment: Y
            },
            label: Q.name,
            description: ee,
            targetType: "dev-container",
            iconName: "server"
          });
          break;
        }
      case "background-agent":
        break;
      default:
        {
          const te = Q;
        }
    }
  }
  if (VNn(t, {
    isOnThisComputersWorker: h
  }).includes("to-local")) {
    const H = [...tGf(o, f)].sort((z, K) => Number(EPi(z.candidates[0].workspaceIdentifier)) - Number(EPi(K.candidates[0].workspaceIdentifier)));
    let W = 0;
    for (const z of H) {
      if (W >= mTs) break;
      if (!_.has(z.canonicalKey)) {
        for (const K of z.candidates) if (!(K.metadata.worktreeInfo?.isWorktree === !0 || ZJ(K.workspaceIdentifier) || c_(N0(o, K.workspaceIdentifier)).type !== "local") && w(K.workspaceIdentifier, {
          workspacePathOverride: K.metadata.displayPath,
          source: "metadata",
          sourceMetadata: K.metadata
        })) {
          W++;
          break;
        }
      }
    }
    if (W < mTs && f.length === 1) {
      const z = o.getAllMetadata().flatMap(K => {
        const G = K.trackedGitRepos.map(PPn).map(Q => Q.flatMap(X => TPi({
          repoUrls: [X]
        }, n))).filter(Q => Q.length > 0);
        if (G.length === 0 || !G.every(Q => Q.some(X => A.has(X)))) return [];
        const Y = xPi(K);
        return Y === void 0 || K.worktreeInfo?.isWorktree === !0 || ZJ(Y) || c_(N0(o, Y)).type !== "local" ? [] : [{
          metadata: K,
          workspaceIdentifier: Y
        }];
      }).sort((K, G) => Number(EPi(K.workspaceIdentifier)) - Number(EPi(G.workspaceIdentifier)));
      for (const {
        metadata: K,
        workspaceIdentifier: G
      } of z) {
        if (W >= mTs) break;
        w(G, {
          workspacePathOverride: K.displayPath,
          source: "metadata",
          sourceMetadata: K
        }) && W++;
      }
    }
  }
  const U = [..._.values()].sort((H, W) => +(H.source === "metadata") - +(W.source === "metadata") || H.target.label.localeCompare(W.target.label)).map(H => H.target),
    j = gH0({
      header: t,
      localTargets: U,
      sourceRepoUrlCount: f.length,
      workspaceMetadataService: o,
      includeCloudWorktreeTargets: l,
      getCloudWorktreeSiblings: c
    }),
    $ = [...g.values()].sort((H, W) => BWg(H.targetType) - BWg(W.targetType) || H.label.localeCompare(W.label));
  return [...U, ...j, ...$];
}
var pTs,
  mTs,
  WWg,
  kme = L({
    "agent-migration-targets.js"() {
      "use strict";

      E(), jx(), Yi(), Sn(), Sd(), nS(), IIt(), vb(), Y$g(), uZt(), Ale(), fV(), nGf(), Bh(), pBe(), RR(), Fb(), vBe(), eee(), mm(), pTs = "glass_cloud_to_worktree", mTs = 3, WWg = "singleRepoSourceCloudRow";
    }
  });
function m7l(t, e) {
  if (t?.environment !== void 0 && !(t.targetEnvironment.type === "existing" && !f7l(t.environment.value) && !f7l(t.targetEnvironment.environment))) return gKe({
    header: t,
    isRemote: !!N0(e, t.environment.value),
    workspaceMetadataService: e
  }).icon ?? gBe;
}
function bH0(t, e) {
  return t !== void 0 && e !== void 0 && t !== e;
}
function GWg(t, e, n) {
  const i = m7l(t, n),
    r = m7l(e, n);
  return bH0(i, r) ? i : void 0;
}
function qWg(t) {
  if (t.placement !== "same_vm") return t.placement === "new_vm" ? (t.childHeader === void 0 ? void 0 : m7l(t.childHeader, t.workspaceMetadataService)) ?? "cloud" : t.childHeader === void 0 ? void 0 : GWg(t.childHeader, t.rootHeader, t.workspaceMetadataService);
}
function f7l(t) {
  return Kl(t) || Eh(t);
}
function zWg(t) {
  const e = t.targetEnvironment.type === "new" ? tlt(t.targetEnvironment.environment) : void 0;
  return e !== void 0 ? `Pool: ${e}` : VWg(t).qualifierSuffix;
}
function VWg(t) {
  return MOi(t) ? {
    inlineLabel: "Remote Control",
    tooltip: "Remote Control Agent",
    qualifierSuffix: "Remote Control"
  } : {
    inlineLabel: "Self-hosted",
    tooltip: "Self-hosted Agent",
    qualifierSuffix: "Self-hosted"
  };
}
function gKe(t) {
  const e = yH0(t);
  return t.forProjectSidebarRow === !0 ? e.icon === "cloud" ? {
    ...e,
    icon: void 0
  } : e : t.showLocalEnvironmentIcon === !0 && e.icon === void 0 && t.header.source !== "claude-code" ? {
    ...e,
    icon: gBe
  } : e;
}
function yH0(t) {
  if (t.header.targetEnvironment.type === "new" && t.header.targetEnvironment.environment.usePrivateWorker === !0) {
    const e = t.header.targetEnvironment.environment.privateWorkspaceIdentifier ?? (_b(t.header.environment.value) ? void 0 : t.header.environment.value),
      n = e !== void 0 ? c_(N0(t.workspaceMetadataService, e)) : void 0;
    if (t.privateWorkerDisplay === "workspace" && e !== void 0) return n?.type === "remote-ssh" ? {
      icon: "server",
      tooltip: n.host,
      inlineLabel: n.host
    } : n?.type === "remote-wsl" || n?.type === "dev-container" ? {
      icon: "server",
      tooltip: "Remote"
    } : {
      icon: void 0,
      tooltip: UX()
    };
    const i = VWg(t.header);
    if (MOi(t.header) && (n === void 0 || n.type === "local")) return {
      icon: fBe,
      tooltip: i.tooltip
    };
    if (n === void 0) return {
      icon: "device-desktop",
      tooltip: i.tooltip,
      inlineLabel: i.inlineLabel
    };
    const r = n.type === "local" ? "device-desktop" : SH0(n),
      s = n.type === "remote-ssh" || n.type === "remote-wsl" ? `${n.host} (${i.qualifierSuffix})` : n.type === "dev-container" ? `${n.name} (${i.qualifierSuffix})` : i.inlineLabel;
    return {
      icon: r,
      tooltip: s,
      inlineLabel: s
    };
  }
  if (Sme(t.header)) return {
    icon: "fork",
    tooltip: "Worktree"
  };
  if (t.header.source === "claude-code") return {
    icon: void 0,
    tooltip: "Claude Code"
  };
  if (_b(t.header.environment.value) || t.header.source === "cloud" && !f7l(t.header.environment.value)) return {
    icon: "cloud",
    tooltip: "Cloud Agent"
  };
  if (t.isRemote) {
    const e = t.header.environment.value ? c_(N0(t.workspaceMetadataService, t.header.environment.value)) : void 0,
      n = e?.type === "remote-ssh" ? e.host : void 0;
    return {
      icon: "server",
      tooltip: n ?? "Remote",
      inlineLabel: n
    };
  }
  return {
    icon: void 0,
    tooltip: UX()
  };
}
function SH0(t) {
  return t.type === "remote-ssh" || t.type === "remote-wsl" || t.type === "dev-container" ? "server" : gBe;
}
var g7l,
  Kie = L({
    "environment-utils.js"() {
      "use strict";

      E(), vb(), Bh(), Sd(), kme(), eee(), mm(), bT(), g7l = "glass_sidebar_env_icons";
    }
  });
function KWg(t, e) {
  return e ? tbe(t, e) : t;
}
function YWg(t, e, n) {
  const i = e.trim();
  i.length !== 0 && t.push({
    id: "folder",
    icon: "folder",
    text: KWg(i, n),
    copyText: i,
    secondaryText: D("glass.agentMetadataTooltip.local", "Local")
  });
}
function kH0(t) {
  if (!t?.trim()) return !1;
  const {
    type: e
  } = c_(t);
  return e === "remote-ssh" || e === "remote-wsl" || e === "dev-container";
}
function wH0(t) {
  if (!Kl(t)) return;
  const e = t.uri.fsPath || t.uri.path;
  return e && Yu(e) || void 0;
}
function CH0(t, e, n) {
  if (!(Sme(e) || n?.worktreeInfo?.isWorktree === !0)) return;
  const r = D("glass.agentMetadataTooltip.worktree", "Worktree"),
    s = wH0(e.environment.value);
  t.push({
    id: "worktree",
    icon: "fork",
    text: s || r,
    secondaryText: s ? r : void 0
  });
}
function TH0(t, e, n, i) {
  const r = IYk(n),
    s = r.length > 0 ? r : [oIi(e) ?? ""];
  for (const o of s) YWg(t, o, i);
}
function XWg(t) {
  if (t) switch (t.type) {
    case "local":
      return UX();
    case "remote-ssh":
    case "remote-wsl":
      return t.host.trim() || void 0;
    case "dev-container":
      return t.name.trim() || void 0;
    case "background-agent":
      return;
    default:
      {
        const e = t;
        return;
      }
  }
}
function EH0(t) {
  switch (t.type) {
    case "remote-ssh":
      return D("glass.agentMetadataTooltip.protocolSsh", "SSH");
    case "remote-wsl":
      return D("glass.agentMetadataTooltip.protocolWsl", "WSL");
    case "dev-container":
      return D("glass.agentMetadataTooltip.protocolDevContainer", "Dev Container");
    case "local":
    case "background-agent":
      return;
    default:
      {
        const e = t;
        return;
      }
  }
}
function IH0(t, e) {
  if (t.targetEnvironment.type !== "new" || t.targetEnvironment.environment.usePrivateWorker !== !0) return;
  const n = t.privateWorkerDisplayName?.value?.trim();
  if (n) return n;
  const i = t.targetEnvironment.environment,
    r = i.selectedPrivateWorkerCanonicalName?.trim(),
    s = i.privateWorkspaceIdentifier ?? (_b(t.environment.value) ? void 0 : t.environment.value);
  if (s) {
    const o = e.getMetadata(s)?.workerName?.trim();
    if (o) return o;
    const a = N0(e, s),
      l = a ? c_(a) : void 0;
    if (l) switch (l.type) {
      case "remote-ssh":
      case "remote-wsl":
      case "dev-container":
        {
          const c = XWg(l);
          if (c) return c;
          break;
        }
      case "local":
        return UX();
      case "background-agent":
        break;
      default:
        {
          const c = l;
          break;
        }
    }
  }
  return r || void 0;
}
function QWg(t, e, n, i, r) {
  const s = r?.trim();
  t.push(s ? {
    id: e,
    icon: n,
    text: s,
    secondaryText: i
  } : {
    id: e,
    icon: n,
    text: i
  });
}
function xH0(t, e, n) {
  const i = MOi(e);
  QWg(t, i ? "remoteControl" : "selfHosted", i ? fBe : "device-desktop", i ? D("glass.agentMetadataTooltip.remoteControl", "Remote Control") : zWg(e), IH0(e, n));
}
function AH0(t, e) {
  const n = e ? c_(e) : void 0,
    i = n ? EH0(n) : void 0;
  if (i) {
    QWg(t, "remote", "server", i, XWg(n));
    return;
  }
  t.push({
    id: "remote",
    icon: "server",
    text: D("glass.agentMetadataTooltip.remote", "Remote")
  });
}
function RH0(t, e, n, i) {
  if (e.source === "draft") {
    t.push({
      id: "draft",
      icon: "pencil",
      text: D("glass.agentMetadataTooltip.draft", "Draft")
    });
    return;
  }
  if (e.source === "claude-code") return;
  const r = i?.workspaceMetadataService ?? ZWg,
    s = e.environment.value,
    o = s ? N0(r, s) : void 0,
    a = kH0(o);
  if (d7l(e)) {
    xH0(t, e, r);
    return;
  }
  if (gKe({
    header: e,
    isRemote: a,
    workspaceMetadataService: r
  }).icon === "cloud" || _b(s)) {
    const c = D("glass.agentMetadataTooltip.cloud", "Cloud"),
      u = ONn(e.targetEnvironment);
    t.push(u ? {
      id: "cloud",
      icon: "cloud",
      text: u,
      secondaryText: c
    } : {
      id: "cloud",
      icon: "cloud",
      text: c
    });
    return;
  }
  if (CH0(t, e, n), a) {
    AH0(t, o);
    return;
  }
  TH0(t, s, n, i?.userHomePath);
}
var ZWg,
  PH0 = L({
    "agent-metadata-tooltip-environment.js"() {
      "use strict";

      E(), jx(), Gl(), Lt(), S_(), Sd(), i1(), Bh(), kme(), eee(), mm(), Kie(), ZWg = {
        getMetadata: () => {}
      };
    }
  });
function JWg(t) {
  return t ? t.replace(/\\/g, "/").includes("/.cursor/worktrees/") : !1;
}
function MH0(t, e, n) {
  const i = e.trackedGitRepos.value,
    r = new Map(),
    s = new Map();
  for (const h of i) {
    r.set(h.repoPath, h);
    const p = h.repoUrl.value?.trim().toLowerCase();
    p && !s.has(p) && s.set(p, h);
  }
  const o = n?.trackedGitRepos ?? [],
    a = n?.worktreeInfo?.cursorManagedWorktreeRepoUrl?.trim() || n?.worktreeInfo?.spawnedFromRepo?.trim() || void 0,
    l = new Set();
  let c = !1;
  const u = ({
      repoPath: h,
      repoUrl: p,
      allowSingleRepoFallback: f = !1
    }) => {
      const g = h ? r.get(h) : void 0;
      if (g !== void 0) return g;
      const _ = p?.trim().toLowerCase();
      if (_) {
        const b = s.get(_);
        if (b !== void 0) return b;
      }
      return f && i.length === 1 ? i[0] : void 0;
    },
    d = (h, p, f) => {
      const g = f?.trim().toLowerCase();
      if (g && l.has(g)) return;
      g && l.add(g);
      const _ = p?.trim();
      t.push({
        id: "repo",
        icon: "git-branch",
        text: h,
        secondaryText: _ && _.length > 0 ? _ : void 0
      }), c = !0;
    };
  if (o.length > 0) {
    for (const h of o) {
      const p = u({
          repoPath: h.repoPath,
          repoUrl: h.repoUrl
        }),
        f = h.repoUrl?.trim() || p?.repoUrl.value?.trim() || a;
      if (f && PNn(f) || JWg(h.repoPath) && f === void 0) continue;
      const g = p ?? u({
          repoPath: h.repoPath,
          repoUrl: f
        }),
        _ = g?.activeBranchName.value;
      let b = "";
      f && f.length > 0 ? b = FC(f) : h.repoPath ? b = Yu(h.repoPath) : g?.repoPath && (b = Yu(g.repoPath));
      const y = b.trim();
      y.length !== 0 && d(y, _, f);
    }
    if (c) return;
  }
  for (const h of i) {
    const p = h.repoUrl.value?.trim() || a;
    if (p && PNn(p) || JWg(h.repoPath) && p === void 0) continue;
    const g = (p && p.length > 0 ? FC(p) : h.repoPath ? Yu(h.repoPath) : "").trim();
    g.length !== 0 && d(g, h.activeBranchName.value, p);
  }
  if (!c && a) {
    if (PNn(a)) return;
    const h = FC(a).trim();
    if (h.length > 0) {
      const p = u({
        repoPath: void 0,
        repoUrl: a,
        allowSingleRepoFallback: !0
      })?.activeBranchName.value;
      d(h, p, a);
    }
  }
}
function DH0(t, e, n) {
  if (e.source !== "claude-code") return;
  const r = (_pl(e) ? e.claudeCodeMetadata.value : void 0)?.projectDirectoryPath.trim();
  YWg(t, r || oIi(e.environment.value) || "", n);
}
function NH0(t, e, n) {
  if (e.source !== "claude-code" || n?.includeClaudeCodeTranscriptPath !== !0) return;
  const r = (_pl(e) ? e.claudeCodeMetadata.value : void 0)?.transcriptFilePath.trim();
  r && t.push({
    id: "folder",
    icon: "file",
    text: KWg(r, n?.userHomePath),
    copyText: r,
    secondaryText: D("glass.agentMetadataTooltip.claudeCodeTranscript", "Transcript")
  });
}
function LH0(t) {
  if (t.source === "draft") return;
  const e = aOi(t);
  if (e !== "source:desktop") switch (e) {
    case "source:third_party":
      return {
        sourceShowValue: e,
        text: D("glass.agentMetadataTooltip.sourceClaudeCode", "Imported from Claude Code")
      };
    case "source:automations":
      return {
        sourceShowValue: e,
        text: D("glass.agentMetadataTooltip.sourceAutomations", "Automation Run")
      };
    case "source:bugbot_autofix":
      return {
        sourceShowValue: e,
        text: D("glass.agentMetadataTooltip.sourceBugbotAutofix", "Bugbot Autofix Run")
      };
    case "source:setup":
      return {
        sourceShowValue: e,
        text: D("glass.agentMetadataTooltip.sourceEnvironmentSetup", "Environment Setup Agent")
      };
    default:
      return {
        sourceShowValue: e,
        text: D("glass.agentMetadataTooltip.source", "From {0}", D$g(t))
      };
  }
}
function OH0(t, e) {
  const n = LH0(e);
  if (n === void 0) return;
  const i = lZt[n.sourceShowValue];
  t.push({
    id: "source",
    icon: i.icon ?? "globe",
    text: n.text,
    sourceShowValue: n.sourceShowValue
  });
}
function FH0(t, e) {
  e.createdFromLocalScheduledTask !== void 0 && t.push({
    id: "scheduledTask",
    icon: "clock",
    text: D("glass.agentMetadataTooltip.localScheduledTask", "Scheduled task")
  });
}
function BH0(t, e, n) {
  const i = [];
  return MH0(i, t, e), RH0(i, t, e, n), DH0(i, t, n?.userHomePath), FH0(i, t), OH0(i, t), NH0(i, t, n), i;
}
var UH0 = L({
  "agent-metadata-tooltip-model.js"() {
    "use strict";

    E(), Gl(), Lt(), S_(), vb(), i1(), zO(), pBe(), PH0();
  }
});
import { c as jH0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function v7l(t, e) {
  const n = jH0(14),
    i = zu(t.environment),
    r = Qe(tg);
  let s;
  n[0] !== i || n[1] !== r ? (s = () => r.getMetadata(i), n[0] = i, n[1] = r, n[2] = s) : s = n[2];
  let o;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    isEqual: Jh
  }, n[3] = o) : o = n[3];
  const a = Lp(r.onDidChangeMetadata, s, o),
    {
      activeBranchLabels: l,
      repoUrls: c
    } = G$(t),
    u = Gm(_pl(t) ? t.claudeCodeMetadata : void 0),
    d = PAt();
  let h;
  n[4] !== l || n[5] !== u || n[6] !== i || n[7] !== t || n[8] !== e?.includeClaudeCodeTranscriptPath || n[9] !== c || n[10] !== d || n[11] !== a || n[12] !== r ? (h = RCs(BH0(t, a, {
    includeClaudeCodeTranscriptPath: e?.includeClaudeCodeTranscriptPath,
    userHomePath: d,
    workspaceMetadataService: r
  }), l, c, i, u), n[4] = l, n[5] = u, n[6] = i, n[7] = t, n[8] = e?.includeClaudeCodeTranscriptPath, n[9] = c, n[10] = d, n[11] = a, n[12] = r, n[13] = h) : h = n[13];
  const p = h;
  return p.length > 0 ? p : void 0;
}