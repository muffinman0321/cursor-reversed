function XAI(t) {
  const {
      cursorAuthenticationService: e,
      experimentService: n
    } = t,
    i = e.getTeamId();
  return em({
    queryKey: $P.teamSections(i),
    queryFn: async () => {
      const r = await vFb(e, {
        force: !0,
        useReplica: !0,
        rpcTimeoutMs: uhl(n),
        teamId: i
      });
      if (r.installCountByPluginId.size === 0 && r.teamPinnedPlugins.length === 0 && i !== void 0) {
        const o = gFb(i);
        if (o !== void 0 && (o.installCountByPluginId.size > 0 || o.teamPinnedPlugins.length > 0)) return o;
      }
      return r;
    },
    initialData: () => i === void 0 ? {
      installCountByPluginId: new Map(),
      teamPinnedPlugins: []
    } : gFb(i),
    initialDataUpdatedAt: 0,
    enabled: i !== void 0
  });
}
function QAI(t) {
  const {
      cursorAuthenticationService: e
    } = t,
    n = e.getTeamId();
  return em({
    queryKey: $P.teamName(n),
    queryFn: async () => {
      const i = (await e.getTeamName()) ?? null;
      if (e.getTeamId() !== n) throw new Error("Customize team name fetch outlived a team switch");
      return i;
    }
  });
}
function ZAI(t) {
  const {
      cursorAuthenticationService: e
    } = t,
    n = e.getTeamId();
  return em({
    queryKey: $P.teamPluginsAdmin(n),
    enabled: n !== void 0,
    queryFn: async () => {
      const i = await e.getTeams();
      if (e.getTeamId() !== n) throw new Error("Customize team permission fetch outlived a team switch");
      return i.find(s => s.id === n)?.grantedPermissions.includes(Z1r.ManageTeamPlugins) === !0;
    }
  });
}
function JAI(t) {
  const {
      cursorAuthenticationService: e
    } = t,
    n = e.getTeamId();
  return em({
    queryKey: $P.directoryGroups(n),
    queryFn: async () => n === void 0 ? [] : (await (await e.dashboardClient()).getDirectoryGroups(new Gqa({
      teamId: n
    }), {
      headers: bh(xi())
    })).directoryGroups.map(s => ({
      id: s.id,
      name: s.name,
      memberCount: s.memberCount
    }))
  });
}
function eRI(t, e) {
  const {
      cursorAuthenticationService: n
    } = t,
    i = n.getTeamId();
  return em({
    queryKey: $P.organizationGroups(i),
    enabled: e && i !== void 0,
    queryFn: async () => {
      if (i === void 0) return [];
      const r = await n.dashboardClient(),
        o = (await r.getUserOrganizations(new TWa({}), {
          headers: bh(xi())
        })).organizations.find(l => l.teams.some(c => c.teamId === i))?.organizationId;
      return o ? (await r.getOrganizationGroups(new NWa({
        organizationId: o,
        page: 1,
        pageSize: zAI
      }), {
        headers: bh(xi())
      })).groups.map(l => ({
        id: l.id.toString(),
        name: l.name,
        memberCount: l.memberCount
      })) : [];
    }
  });
}
function tRI(t) {
  const {
    cursorAuthenticationService: e
  } = t;
  return em({
    queryKey: $P.userEmail(),
    queryFn: async () => (await e.getEmailAndSignUpType()).email ?? null
  });
}
function nRI(t) {
  const {
    cursorAuthenticationService: e,
    storageService: n
  } = t;
  return em({
    queryKey: $P.userDisplayName(),
    queryFn: async () => {
      const i = await EWl(e),
        r = i.displayName.trim(),
        s = i.email.trim(),
        o = r.length > 0 ? r : s.length > 0 ? s : null;
      return o !== null && n.store(Heu, o, 0, 1), o;
    },
    initialData: () => e.isAuthenticated() ? n.get(Heu, 0) ?? void 0 : void 0,
    initialDataUpdatedAt: 0
  });
}
function iRI(t, e) {
  const {
    repositoryService: n,
    workspaceContextService: i
  } = t;
  return em({
    queryKey: [...$P.repoInfo(i.getWorkspace().id), e],
    queryFn: async () => (await n.getNewRepoInfo()) ?? null
  });
}
E(), hr(), Mu(), qu(), ta(), fT(), jbe();
function CFb(t) {
  switch (t) {
    case "required":
      return tie.REQUIRED;
    case "default":
      return tie.DEFAULT;
    case "available":
      return tie.OPTIONAL;
  }
}
function rRI({
  authService: t,
  refreshPluginCache: e,
  requestPluginsRefresh: n,
  sharepointConnectEnabled: i = !1
}) {
  const r = () => ({
    headers: {
      ...bh(xi())
    }
  });
  return {
    async setPluginPolicies({
      marketplaceId: s,
      teamId: o,
      policies: a
    }) {
      await (await t.dashboardClient()).setTeamMarketplacePluginPolicies(new zza({
        marketplaceId: BigInt(s),
        teamId: o,
        policies: a.map(c => new Zwi({
          pluginId: BigInt(c.pluginId),
          installMode: CFb(c.installMode)
        }))
      }), r()), await e();
    },
    async setPluginPolicyVariables({
      marketplaceId: s,
      teamId: o,
      pluginId: a,
      variables: l
    }) {
      const u = await (await t.dashboardClient()).setTeamMarketplacePluginPolicyVariables(new Vza({
        marketplaceId: BigInt(s),
        teamId: o,
        pluginId: BigInt(a),
        variables: _h.fromJson(l)
      }), r());
      i && u.authUrl && globalThis.open(u.authUrl, "_blank", "noopener,noreferrer"), await e();
    },
    async reindex({
      marketplaceId: s,
      teamId: o,
      hasGitUrl: a
    }) {
      const l = await t.dashboardClient();
      a ? await l.reindexAndApplyTeamMarketplaceChanges(new $za({
        marketplaceId: BigInt(s),
        teamId: o
      }), r()) : await l.refreshMarketplace(new jza({
        marketplaceId: BigInt(s),
        teamId: o
      }), r()), await e();
    },
    async updateMarketplace({
      marketplaceId: s,
      teamId: o,
      displayName: a,
      autoReindex: l,
      allowUserPublish: c
    }) {
      await (await t.dashboardClient()).updateMarketplace(new Uza({
        marketplaceId: BigInt(s),
        teamId: o,
        displayName: a,
        autoReindex: l,
        allowUserPublish: c
      }), r()), await e();
    },
    async updateTeamMarketplaceConfig({
      marketplaceId: s,
      teamId: o,
      directoryGroupIds: a,
      accessGrants: l,
      syncAccessGrants: c
    }) {
      await (await t.dashboardClient()).updateTeamMarketplaceConfig(new Wza({
        marketplaceId: BigInt(s),
        teamId: o,
        directoryGroupIds: a.map(d => BigInt(d)),
        accessGrants: Xzk(l, sWa, d => new AJr(d)),
        syncAccessGrants: c
      }), r()), await e();
    },
    async removeMarketplace({
      marketplaceId: s,
      teamId: o
    }) {
      await (await t.dashboardClient()).removeMarketplace(new xJr({
        marketplaceId: BigInt(s),
        teamId: o
      }), r());
    },
    async setMarketplaceOriginDistribution({
      marketplaceId: s,
      teamId: o,
      enabled: a
    }) {
      const c = await (await t.dashboardClient()).setMarketplaceOriginDistribution(new Gza({
        marketplaceId: BigInt(s),
        teamId: o,
        enabled: a
      }), r());
      return await e(), {
        enabled: c.enabled
      };
    },
    async getMarketplaceOriginDistributionStatus({
      marketplaceId: s,
      teamId: o
    }) {
      const l = await (await t.dashboardClient()).getMarketplaceOriginDistributionStatus(new qza({
        marketplaceId: BigInt(s),
        teamId: o
      }), r());
      return {
        enabled: l.enabled,
        initialSyncComplete: l.initialSyncComplete
      };
    },
    async previewMcpImpact(s) {
      const o = await t.dashboardClient(),
        a = s.kind === "setPolicies" ? {
          case: "setPolicies",
          value: new Yza({
            policies: s.policies.map(c => new Zwi({
              pluginId: BigInt(c.pluginId),
              installMode: CFb(c.installMode)
            }))
          })
        } : {
          case: "removeMarketplace",
          value: new Xza({})
        };
      return (await o.previewTeamMarketplaceMcpImpact(new Kza({
        marketplaceId: BigInt(s.marketplaceId),
        teamId: s.teamId,
        action: a
      }), r())).impactedPlugins.map(c => ({
        pluginId: c.pluginId.toString(),
        pluginName: c.pluginName,
        mcpServerNames: c.mcpServerNames
      }));
    },
    async registerMarketplaceAndPlugins({
      marketplaceName: s,
      teamId: o,
      repositoryUrl: a,
      commitSha: l,
      entries: c
    }) {
      const d = await (await t.dashboardClient()).registerMarketplaceAndPlugins(new Xqt({
        marketplaceName: s,
        gitUrl: a,
        gitRef: l,
        commitSha: l,
        teamId: o,
        plugins: c.map(h => {
          const p = h.sourceGitUrl?.trim(),
            f = !!p;
          return new _In({
            name: h.name,
            displayName: h.displayName,
            description: h.description,
            gitPath: h.gitPath,
            gitUrl: f ? p : a,
            gitRef: f ? h.sourceGitRef?.trim() || void 0 : l,
            logoUrl: h.logoUrl ?? void 0,
            skills: h.skills,
            subagents: h.subagents,
            hooks: h.hooks,
            rules: h.rules,
            mcpServers: h.mcpServers,
            commands: h.commands,
            variables: h.variables !== void 0 ? _h.fromJson(h.variables) : void 0
          });
        })
      }), r());
      return await e(), {
        pluginIds: d.plugins.map(h => h.pluginId.toString())
      };
    },
    async parseGitHubRepoForPlugins(s, o) {
      const a = await t.dashboardClient();
      return cVk(await a.parseGitHubRepoForPlugins(new kJr({
        gitUrl: s
      }), {
        ...r(),
        signal: o
      }));
    },
    async createPlugin({
      marketplaceId: s,
      teamId: o,
      name: a,
      displayName: l,
      description: c,
      mcpConfigJson: u
    }) {
      const h = await (await t.dashboardClient()).createPlugin(new wza({
        marketplaceId: BigInt(s),
        teamId: o,
        name: a,
        displayName: l,
        description: c,
        mcpConfigJson: u
      }), r());
      if (!h.plugin) throw new Error("CreatePlugin returned no plugin");
      return await Promise.all([e(), n()]), {
        pluginId: h.plugin.id.toString()
      };
    },
    async getPluginMcpConfig(s) {
      return {
        configJson: (await (await t.dashboardClient()).getPluginMcpConfig(new VWa({
          pluginId: BigInt(s)
        }), r())).configJson
      };
    },
    async updatePluginMcpConfig({
      pluginId: s,
      teamId: o,
      mcpConfigJson: a
    }) {
      await (await t.dashboardClient()).updatePluginMcpConfig(new Cza({
        pluginId: BigInt(s),
        teamId: o,
        mcpConfigJson: a
      }), r()), await Promise.all([e(), n()]);
    },
    formatSaveError(s) {
      const o = s;
      if (typeof o?.findDetails != "function") return;
      const a = o.findDetails(Mb)[0]?.details?.detail;
      if (a !== void 0 && a.trim().length > 0) return a;
    }
  };
}
E(), Mu(), ta(), fT();
function sRI(t) {
  switch (t) {
    case "skill":
      return Bqt.SKILL;
    case "mcp":
      return Bqt.MCP;
    case "subagent":
      return Bqt.SUBAGENT;
    case "command":
      return Bqt.COMMAND;
    default:
      return t;
  }
}
function oRI(t) {
  switch (t) {
    case "last_1d":
      return Uqt.LAST_1D;
    case "last_7d":
      return Uqt.LAST_1W;
    case "last_14d":
      return Uqt.LAST_14D;
    case "last_30d":
      return Uqt.LAST_30D;
    case "last_90d":
      return Uqt.LAST_90D;
    default:
      return t;
  }
}
function aRI(t) {
  return async ({
    primitiveType: e,
    dateRange: n,
    pageNumber: i,
    pageSize: r,
    signal: s
  }) => {
    const o = t.getTeamId();
    if (o === void 0) return {
      rows: [],
      hasMore: !1,
      pageNumber: i,
      pageSize: r
    };
    const l = await (await t.dashboardClient()).getTeamPluginPrimitiveUsage(new Rza({
      teamId: o,
      primitiveType: sRI(e),
      interval: oRI(n),
      limit: r,
      pageNumber: i
    }), {
      headers: bh(xi()),
      signal: s
    });
    return {
      rows: l.rows.map(c => ({
        primitiveName: c.primitiveName,
        pluginId: c.pluginId.toString(),
        usageCount: Number(c.usageCount),
        humanCount: Number(c.humanUsageCount),
        agentCount: Number(c.agentUsageCount)
      })),
      hasMore: l.hasMore,
      pageNumber: l.pageNumber,
      pageSize: l.pageSize
    };
  };
}
E(), Yi(), Rr(), hu(), Sn(), wr(), $B(), vb(), O_(), i1();
var lRI = 6;
async function cRI({
  folders: t,
  resolveWorkspaceIdentifier: e
}) {
  const n = await Promise.all(t.map(async r => {
      const s = await e(r.uri);
      if (s) return {
        id: s.id,
        displayName: r.name,
        workspaceIdentifier: s
      };
    })),
    i = new Map();
  for (const r of n) r !== void 0 && i.set(r.id, r);
  return [...i.values()];
}
function uRI(t) {
  const e = t.repoUrls?.[0];
  if (e !== void 0) {
    const i = FC(e);
    if (i.trim().length > 0) return i;
  }
  const n = t.displayPath?.trim();
  if (n !== void 0 && n.length > 0) return n;
}
function TFb(t) {
  const e = Kl(t) ? t.uri : Eh(t) ? t.configPath : void 0;
  return e === void 0 ? "unknown" : e.scheme === Mt.file ? "local" : `${e.scheme}:${e.authority}`;
}
function EFb(t, e) {
  return {
    id: t.workspaceIdentifier.id,
    displayName: t.name,
    workspaceIdentifier: t.workspaceIdentifier,
    subtitle: uRI(t),
    repoUrls: t.repoUrls,
    ...(e !== void 0 && e.length > 0 ? {
      environmentVariants: e
    } : {})
  };
}
function dRI(t) {
  const e = new Map();
  for (const r of t) {
    const s = HYt(r.repoUrls);
    if (s === void 0) continue;
    const o = e.get(s);
    o === void 0 ? e.set(s, [r]) : o.push(r);
  }
  const n = new Map(),
    i = new Set();
  for (const r of e.values()) {
    if (r.length < 2) continue;
    const s = r.map(d => ({
        member: d,
        environmentKey: TFb(d.workspaceIdentifier)
      })),
      a = s.some(({
        environmentKey: d
      }) => d === "local") ? "local" : s[0].environmentKey,
      l = [],
      c = [];
    for (const {
      member: d,
      environmentKey: h
    } of s) h !== a ? (l.push(d), i.add(d.workspaceIdentifier.id)) : c.push(d.workspaceIdentifier.id);
    if (l.length === 0) continue;
    const u = l.map(d => EFb(d));
    for (const d of c) n.set(d, u);
  }
  return t.filter(r => !i.has(r.workspaceIdentifier.id)).map(r => EFb(r, n.get(r.workspaceIdentifier.id)));
}
function hRI(t, e) {
  const n = new Map(),
    i = a => {
      const l = a.workspaceIdentifier.id,
        c = n.get(l);
      if (c === void 0) {
        n.set(l, a);
        return;
      }
      (c.repoUrls === void 0 || c.displayPath === void 0) && n.set(l, {
        ...c,
        repoUrls: c.repoUrls ?? a.repoUrls,
        displayPath: c.displayPath ?? a.displayPath
      });
    },
    r = Vv0(e.filter(a => !_b(a) && !bA(a)).map(a => hC(a)));
  for (const a of r) i(a);
  for (const a of t) bA(a.workspaceIdentifier) || i(a);
  return dRI([...n.values()]).slice(0, lRI).sort((a, l) => a.displayName.localeCompare(l.displayName, void 0, {
    sensitivity: "base"
  }) || a.id.localeCompare(l.id));
}
function qeu(t) {
  return Kl(t.workspaceIdentifier);
}
function pRI(t) {
  if (!(!Kl(t) || t.uri.scheme !== Mt.file)) return t.uri.fsPath || t.uri.path;
}
async function mRI(t, e) {
  try {
    const n = await t.executeGitCommand(e, ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
      caller: "CustomizeWorkspaceTargets.classifyLinkedGitWorktree"
    });
    if (n.trim().length === 0) return;
    const i = DTt(n.trim(), {
      trimTrailingSlashes: !0
    });
    return i.endsWith("/.git") ? i.substring(0, i.length - 5) !== DTt(e, {
      trimTrailingSlashes: !0
    }) : void 0;
  } catch {
    return;
  }
}
async function fRI(t, e) {
  return Promise.all(t.map(async n => {
    const i = pRI(n.workspaceIdentifier);
    if (i === void 0 || (n.repoUrls?.length ?? 0) === 0) return n;
    const r = await mRI(e, i);
    return r === void 0 ? n : {
      ...n,
      isLinkedGitWorktree: r
    };
  }));
}
function gRI(t) {
  if (t === void 0) return [];
  const e = t.targetEnvironment,
    n = e.type === "new" ? [...Fk(t.trackedGitRepos.value), ...(e.environment.repoUrls ?? [])] : Fk(t.trackedGitRepos.value),
    i = [],
    r = t.location?.value;
  return r?.type === "worktree" && r.sourceEnvironment !== void 0 && i.push({
    workspaceIdentifier: r.sourceEnvironment,
    repoUrls: n
  }), e.type === "existing" ? i.push({
    workspaceIdentifier: e.environment,
    repoUrls: n
  }) : e.environment.privateWorkspaceIdentifier !== void 0 && i.push({
    workspaceIdentifier: e.environment.privateWorkspaceIdentifier,
    repoUrls: n
  }), i.push({
    workspaceIdentifier: t.environment.value,
    repoUrls: n
  }), i;
}
function vRI({
  agentHeader: t,
  activeWorkspaceIdentifier: e
}) {
  const n = gRI(t);
  return t === void 0 && e !== void 0 && n.push({
    workspaceIdentifier: e
  }), n;
}
function IFb(t) {
  return Kl(t) && bPe(t.uri);
}
function zeu(t, e) {
  if (e === void 0) return;
  const n = e.id;
  if (!(bA(e) || _b(e) || IFb(e))) {
    for (const i of t) if (xFb(i).some(r => r.id === n)) return i.id;
  }
}
function xFb(t) {
  const e = t.environmentVariants;
  return e === void 0 || e.length === 0 ? [t.workspaceIdentifier] : [t.workspaceIdentifier, ...e.map(n => n.workspaceIdentifier)];
}
function _RI(t, e) {
  if (t === void 0 || e === void 0) return !1;
  const n = new Set(t.flatMap(i => {
    const r = HYt([i]);
    return r === void 0 ? [] : [r];
  }));
  return n.size === 0 ? !1 : e.some(i => {
    const r = HYt([i]);
    return r !== void 0 && n.has(r);
  });
}
function bRI(t, e) {
  return t.filter(n => TFb(n.workspaceIdentifier) === "local" && !IFb(n.workspaceIdentifier) && _RI(e, n.repoUrls));
}
function yRI(t) {
  if (t.some(i => i.isLinkedGitWorktree === void 0)) return;
  const n = t.filter(i => i.isLinkedGitWorktree === !1);
  return n.length === 1 ? n[0] : void 0;
}
function AFb({
  targets: t,
  candidates: e
}) {
  for (const n of e ?? []) {
    const i = zeu(t, n.workspaceIdentifier);
    if (i !== void 0) return i;
    const r = bRI(t, n.repoUrls);
    if (r.length === 1) return r[0].id;
    const s = yRI(r);
    if (s !== void 0) return s.id;
  }
}
function SRI({
  targets: t,
  candidates: e,
  preferredWorkspaceIdentifier: n,
  isCurrentWorkspace: i
}) {
  const r = AFb({
    targets: t,
    candidates: e
  });
  if (r !== void 0) return r;
  const s = zeu(t, n);
  if (s !== void 0) return s;
  const o = i === void 0 ? void 0 : t.find(a => xFb(a).some(l => !Kl(l) && !Eh(l) ? !1 : i(l)));
  if (o !== void 0) return o.id;
  if (t.length === 1) return zeu(t, t[0].workspaceIdentifier);
}
function kRI(t) {
  return t.filter(qeu);
}
function RFb(t, e) {
  for (const n of t) {
    e(n);
    for (const i of n.environmentVariants ?? []) e(i);
  }
}
function wRI(t, e) {
  const n = new Map(),
    i = new Map();
  return RFb(t, r => {
    const s = r.displayName.trim();
    if (s.length > 0 && n.set(r.id, s), !Kl(r.workspaceIdentifier)) return;
    const o = r.workspaceIdentifier.uri,
      a = st.joinPath(o, ".cursor", "mcp.json");
    i.set(r.id, hD(o, a) ?? e(a));
  }), {
    workspaceLabelById: n,
    workspaceMcpConfigPathById: i
  };
}
function CRI({
  folders: t,
  workspaceTargets: e,
  folderToKey: n
}) {
  const i = new od(tDo);
  RFb(e, s => {
    !Kl(s.workspaceIdentifier) || i.has(s.workspaceIdentifier.uri) || i.set(s.workspaceIdentifier.uri, s.id);
  });
  const r = new Map();
  for (const s of t) {
    const o = i.get(s.uri);
    o !== void 0 && r.set(n(s), o);
  }
  return r;
}
function TRI(t) {
  const {
      workspaceTargets: e,
      hostWorkspaceId: n,
      materializedIds: i,
      selectedIds: r,
      stickyIds: s
    } = t,
    o = new Map(),
    a = u => u === n || i.has(u) || r.has(u),
    l = u => a(u) || s.has(u),
    c = u => {
      u.id === n || o.has(u.id) || o.set(u.id, u);
    };
  for (const u of e) {
    const d = u.environmentVariants ?? [];
    if (l(u.id)) {
      c(u);
      for (const h of d) c(h);
      continue;
    }
    for (const h of d) a(h.id) && c(h);
  }
  return o;
}
E(), Gs();
import { useMemo as ERI, useState as IRI } from "./react-runtime/react/esm-index-production.js";
bce(), E(), za(), Rr(), AJ(), ble();
import { useEffect as xRI, useRef as Veu, useState as Keu } from "./react-runtime/react/esm-index-production.js";
bce(), zd();
function ARI(t) {
  switch (t.kind) {
    case "user":
      return "user";
    case "workspace":
      return "workspace";
    case "workspaces":
    case "sources":
      return;
    case "team":
      return;
    default:
      return t;
  }
}
function RRI(t) {
  const {
      services: e,
      isGlass: n,
      selectedProjects: i,
      trackPrimitiveManageAction: r
    } = t,
    {
      logService: s,
      workspaceContextService: o,
      workspaceCollectionService: a,
      cursorHooksService: l,
      commandService: c,
      editorService: u,
      fileService: d,
      notificationService: h,
      workbenchEnvironmentService: p
    } = e,
    [f, g] = Keu([]),
    [_, b] = Keu([]),
    [y, S] = Keu(!0),
    k = Veu(new Map()),
    w = Veu(new Map()),
    T = Veu(new Set());
  xRI(() => {
    const M = o.getWorkspace().id;
    let N = !1;
    const O = [],
      U = [],
      j = new Map(),
      $ = n && i.length > 0 ? i : [],
      H = !n || $.length === 0 ? 1 : 1 + $.length,
      W = new Set(),
      z = $.length > 1;
    S(!0);
    const K = () => {
        const Y = [],
          Q = [],
          X = new Set(),
          ee = new Map(),
          te = new Map(),
          ie = new Set();
        for (const re of j.values()) {
          Y.push(...re.descriptors);
          for (const se of re.log) {
            const oe = `${re.serviceKey}:${se.id}`;
            X.has(oe) || (X.add(oe), Q.push(z ? {
              ...se,
              id: `${re.serviceKey}:${se.id}`
            } : se));
          }
          for (const [se, oe] of re.configUriBySourceKey) ee.set(se, oe);
          for (const [se, oe] of re.configUriByScopeKey) te.set(se, oe);
          re.log.length > 0 && ie.add(re.hooksService);
        }
        k.current = ee, w.current = te, T.current = ie, g(Y), b(Q), S(W.size < H);
      },
      G = (Y, Q, X, ee) => {
        if (N) return;
        const te = () => {
          if (N) return;
          const {
              descriptors: ie,
              configUriBySourceKey: re
            } = jAI(Q, s),
            se = bFb(ie, ee, ue => ue.scope),
            oe = new Set(se.map(ue => ue.sourceKey)),
            le = new Map(),
            ce = new Map();
          if (ee === "all" || ee === "global") {
            const ue = Q.getUserConfigUri();
            ue !== void 0 && ce.set("user", ue);
          }
          if (ee === "all") {
            const ue = Q.getProjectConfigUris()[0];
            ue !== void 0 && ce.set(`workspace:${Y}`, ue);
          }
          if (ee === "project" && X !== void 0) {
            const ue = Q.getProjectConfigUris()[0];
            ue !== void 0 && ce.set(`workspace:${X.id}`, ue);
          }
          const ae = se.map(ue => {
            if (ee !== "project") return ue;
            const pe = `${Y}:${ue.sourceKey}`,
              me = X?.displayName !== void 0 ? `${X.displayName} / ${ue.sourceTitle}` : ue.sourceTitle;
            return {
              ...ue,
              id: `${Y}:${ue.id}`,
              sourceKey: pe,
              sourceTitle: me,
              ownerWorkspaceId: X?.id,
              ownerWorkspaceLabel: X?.displayName
            };
          });
          for (const [ue, pe] of re) oe.has(ue) && le.set(ee === "project" ? `${Y}:${ue}` : ue, pe);
          const de = $AI(Q, ee).map(ue => ee === "project" ? {
            ...ue,
            ownerWorkspaceId: X?.id,
            ownerWorkspaceLabel: X?.displayName
          } : ue);
          j.set(Y, {
            serviceKey: Y,
            descriptors: ae,
            configUriBySourceKey: le,
            configUriByScopeKey: ce,
            log: de,
            hooksService: Q
          }), W.add(Y), K();
        };
        O.push(Q.onDidHooksChange(() => te())), te();
      };
    if (!n || $.length === 0) G(M, l, void 0, "all");else {
      G(`${M}:global`, l, void 0, "global");
      for (const Y of $) {
        if (Y.workspaceIdentifier.id === M) {
          G(Y.id, l, Y, "project");
          continue;
        }
        a.createWorkspaceReference(Y.workspaceIdentifier, Oc.Customizations).then(Q => {
          if (N) {
            Q.dispose();
            return;
          }
          U.push(Q);
          const X = Q.object.instantiationService.invokeFunction(ee => ee.get(PV));
          G(Y.id, X, Y, "project");
        }).catch(Q => {
          N || (s.error("[CustomizeEditor] Failed to resolve hooks workspace", Q), W.add(Y.id), K());
        });
      }
    }
    return () => {
      N = !0;
      for (const Y of O) Y.dispose();
      for (const Y of U) Y.dispose();
      w.current = new Map(), T.current = new Set();
    };
  }, [i, n]);
  const I = su(M => {
      if (T.current.size !== 0) for (const N of T.current) try {
        N.clearHookExecutionLog(M);
      } catch (O) {
        s.error("[CustomizeEditor] Failed to clear hook execution log", O);
      }
    }),
    A = su(M => {
      const N = k.current.get(M);
      N !== void 0 && (r("hook", "open"), (async () => {
        try {
          if (p.isGlass) {
            await c.executeCommand(Wbe, {
              uri: N.toJSON()
            });
            return;
          }
          await u.openEditor({
            resource: N,
            options: {
              pinned: !0
            }
          });
        } catch (O) {
          s.error("[CustomizeEditor] Failed to open hook config file", O);
        }
      })());
    }),
    P = su(M => {
      const N = M.kind === "user" ? "user" : M.kind === "workspace" ? `workspace:${M.id}` : void 0,
        O = N === void 0 ? void 0 : w.current.get(N);
      if (O === void 0) {
        s.info("[CustomizeEditor] No hook config path for scope", M.kind), h.info(M.kind === "workspace" ? "Open a folder to configure workspace hooks." : "Could not determine the hooks config location.");
        return;
      }
      r("hook", "open", {
        scope: ARI(M)
      });
      const U = O;
      (async () => {
        try {
          if (!(await d.exists(U))) {
            const $ = Dc(U);
            (await d.exists($)) || (await d.createFolder($));
            const H = JSON.stringify({
              version: 1,
              hooks: {}
            }, null, 2) + `
`;
            try {
              await d.createFile(U, Ar.fromString(H), {
                overwrite: !1
              });
            } catch (W) {
              if (!(await d.exists(U))) throw W;
            }
          }
          if (p.isGlass) {
            await c.executeCommand(Wbe, {
              uri: U.toJSON()
            });
            return;
          }
          await u.openEditor({
            resource: U,
            options: {
              pinned: !0
            }
          });
        } catch (j) {
          s.error("[CustomizeEditor] Failed to open hook config for scope", j), h.error("Could not open the hooks config file.");
        }
      })();
    });
  return {
    hookDescriptors: f,
    hookExecutionLog: _,
    isHooksLoading: y,
    clearHookLog: I,
    openHookConfig: A,
    openHookConfigForScope: P
  };
}
E(), Yi(), AJ(), Fxf();
import { useEffect as Yeu, useMemo as _Nt, useRef as PFb, useState as $$n } from "./react-runtime/react/esm-index-production.js";
yYl(), lvv(), E(), mhl(), I2();
var MFb = {
  dashboard: {
    kind: "team",
    label: "Team"
  },
  account: {
    kind: "user",
    label: "Your Cursor account"
  },
  project: {
    kind: "workspace",
    label: "Workspace"
  },
  plugin: {
    kind: "plugin",
    label: "Plugin"
  },
  extension: {
    kind: "extension",
    label: "Extension"
  },
  user: {
    kind: "user",
    label: "User"
  }
};
function Xeu(t) {
  const e = $pe(t);
  if (e === "project") return t.projectPath !== void 0 ? `${t.projectPath}/.cursor/mcp.json` : void 0;
  if (e === "user") return "~/.cursor/mcp.json";
}
function Qeu(t) {
  const e = $pe(t);
  if (e === "project" || e === "user") return Xeu(t);
  if (e === "dashboard") return "Managed by Team Admin";
  if (e === "account") return "Manage on cursor.com";
  if (e === "plugin") return t.pluginName ?? t.pluginId ?? t.marketplace;
  if (e === "extension") return t.extensionId;
}
function PRI(t) {
  return t.pluginManaged === !0 || t.pluginName !== void 0 || t.pluginId !== void 0 || t.marketplace !== void 0 || t.marketplaceId !== void 0;
}
function Zeu(t) {
  return `${$pe(t)}|${Qeu(t) ?? ""}`;
}
function MRI(t) {
  const e = new Map();
  for (const n of t) {
    const i = Zeu(n),
      r = e.get(i);
    r === void 0 ? e.set(i, [n]) : r.push(n);
  }
  return [...e.values()];
}
function DRI(t, e) {
  const n = $pe(t),
    i = MFb[n],
    r = n === "project" ? e.projectSourceFilePath ?? Qeu(t) : Qeu(t);
  return {
    id: t.identifier,
    ...i,
    label: n === "project" ? e.projectSourceLabel ?? i.label : e.entryLabel ?? i.label,
    description: r,
    descriptionFilePath: n === "project" ? e.projectSourceFilePath ?? Xeu(t) : Xeu(t),
    pluginId: n === "plugin" ? t.pluginId : void 0,
    pluginName: n === "plugin" ? t.pluginName : void 0,
    isSelected: e.isSelected,
    isEnabled: e.isSelected && e.mcpService.isServerEnabled(t),
    canToggleEnabled: !e.mcpService.isServerBlocked(t)
  };
}
function NRI(t) {
  return t.type === "needsAuth" ? "Authentication required" : t.type === "error" ? "Error" : void 0;
}
function LRI(t) {
  const {
    representativeServer: e,
    status: n
  } = t;
  return {
    identifier: e.identifier,
    name: t.displayName ?? e.name,
    type: e.type,
    url: e.url,
    command: e.command,
    args: e.args,
    iconDataUri: t.iconDataUri,
    isPluginManaged: PRI(e),
    isEnabled: t.isEnabled,
    isRefreshing: t.isRefreshing,
    statusType: n.type,
    statusLabel: NRI(n),
    statusDetail: n.type === "error" ? n.error : void 0,
    sources: [...t.sources]
  };
}
I2(), E();
function ORI(t) {
  return t.mcpDedupeEnabled ? t.mcpConfigService?.getFullMCPServerState() ?? [] : [];
}
E(), Pyl(), mhl(), I2(), lus(), E();
var DFb = "cloud",
  jZs = "cloud:",
  Imt = "default",
  FRI = "Cursor's backend does not connect to";
function BRI(t) {
  return t !== void 0 && t.includes(FRI);
}
function Jeu(t) {
  return t === "needsAuth" || t === "error";
}
function gQ(t) {
  const e = (t ?? Imt).trim().toLowerCase();
  return e === "" ? Imt : e;
}
function URI(t) {
  const e = t.trim();
  if (e === "") return;
  const n = gQ(e);
  if (n !== Imt) return n;
}
function jRI(t) {
  const e = gQ(t);
  return e === Imt ? DFb : `${jZs}${e}`;
}
function $Zs(t) {
  return t === DFb || t.startsWith(jZs);
}
function $RI(t) {
  return t.startsWith(jZs) ? gQ(t.slice(jZs.length)) : Imt;
}
var HRI = "Cloud",
  WRI = "Cursor's servers";
function HZs(t, e) {
  const n = e?.hostedListing === !0 ? WRI : HRI;
  return t === void 0 ? n : `${n} \u2014 ${gQ(t)}`;
}
function WZs(t, e) {
  return `${t}:${gQ(e)}`;
}
function GZs(t) {
  if (t.accounts === void 0 || t.accounts.length === 0) return [{
    accountKey: Imt,
    userHasAccessToken: !1
  }];
  const e = new Set(),
    n = [];
  for (const i of t.accounts) {
    const r = gQ(i.accountKey);
    e.has(r) || (e.add(r), n.push({
      accountKey: r,
      userHasAccessToken: i.userHasAccessToken === !0
    }));
  }
  return n;
}
function NFb(t) {
  const e = [],
    n = new Map();
  for (const r of t) {
    if ((r.accounts?.length ?? 0) === 0) {
      e.push(r.id);
      continue;
    }
    for (const s of GZs(r)) {
      const o = n.get(s.accountKey) ?? [];
      o.push(r.id), n.set(s.accountKey, o);
    }
  }
  const i = [];
  e.length > 0 && i.push({
    accountKey: void 0,
    serverIds: e
  });
  for (const [r, s] of n) i.push({
    accountKey: r,
    serverIds: s
  });
  return i;
}
function LFb(t) {
  return t.accountKey === void 0 ? {
    serverIds: t.serverIds
  } : {
    serverIds: t.serverIds,
    accountKey: t.accountKey
  };
}
async function OFb(t) {
  const e = await Promise.allSettled(t.groups.map(async r => ({
      group: r,
      statusResponse: await t.probe(r)
    }))),
    n = [],
    i = [];
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    s.status === "fulfilled" ? n.push(s.value) : i.push({
      group: t.groups[r],
      error: s.reason
    });
  }
  return {
    ok: n,
    failed: i
  };
}
function GRI(t) {
  const e = t.error instanceof Error ? t.error.message : "Failed to check MCP server status.";
  return t.group.serverIds.map(n => ({
    serverId: n,
    accountKey: t.group.accountKey,
    phase: "error",
    error: e
  }));
}
function FFb(t) {
  return t.isAvailable ? "online" : t.requiresAuth ? "needsAuth" : BRI(t.error) ? "clientPlaced" : t.error ? "error" : "idle";
}
function etu(t, e) {
  return `${t}:${gQ(e)}`;
}
function qRI(t) {
  if (t.canAddAccount) return gQ(t.accountKey);
}
function qZs(t) {
  const e = jRI(t.accountKey),
    n = HZs(t.accountKey, {
      hostedListing: t.hostedListing
    }),
    i = t.accountKey === void 0 ? void 0 : gQ(t.accountKey),
    r = t.canAddAccount === !0,
    s = ttu({
      canAddAccount: r
    }),
    o = ntu({
      canAddAccount: r
    });
  if (t.isRechecking === !0) return {
    id: e,
    kind: "cloud",
    label: n,
    statusType: "initializing",
    statusLabel: "Checking\u2026",
    canAuthenticate: !1,
    canLogout: !1,
    canRemove: s,
    canRename: o,
    accountKey: i
  };
  const {
    phase: a
  } = t;
  return {
    id: e,
    kind: "cloud",
    label: n,
    ...{
      online: {
        statusType: "connected",
        statusLabel: "Connected"
      },
      needsAuth: {
        statusType: "needsAuth",
        statusLabel: "Needs Authentication"
      },
      error: {
        statusType: "error",
        statusLabel: "Error"
      },
      idle: {
        statusType: "disconnected",
        statusLabel: "Disconnected"
      },
      clientPlaced: {
        statusType: "disconnected",
        statusLabel: "Runs on this machine"
      }
    }[a],
    canAuthenticate: a === "needsAuth" && t.hasAuthUrl,
    canLogout: t.hasValidToken && (a === "online" || a === "error"),
    errorDetail: a === "error" ? t.error : void 0,
    canRetry: a === "error",
    canRemove: s,
    canRename: o,
    accountKey: i
  };
}
function ttu(t) {
  return t.canAddAccount;
}
function ntu(t) {
  return t.canAddAccount;
}
function zRI(t) {
  return t.filter(e => !e.isTeamServer && e.pluginId === void 0).map(e => ({
    id: e.id,
    name: e.name,
    url: e.url,
    enabled: e.enabled
  }));
}
function BFb(t) {
  const e = new Map(),
    n = (s, o) => {
      for (const {
        group: a,
        error: l
      } of s) for (const c of GRI({
        group: a,
        error: l
      })) e.set(etu(c.serverId, c.accountKey), {
        phase: c.phase,
        error: c.error
      });
      for (const {
        group: a,
        statuses: l
      } of o) for (const c of l) e.set(etu(c.id, a.accountKey), {
        phase: FFb(c),
        authUrl: c.authUrl,
        hasValidToken: c.hasValidToken,
        error: c.error
      });
    },
    i = s => s.accountKey === void 0;
  n(t.failed.filter(({
    group: s
  }) => i(s)), t.ok.filter(({
    group: s
  }) => i(s))), n(t.failed.filter(({
    group: s
  }) => !i(s)), t.ok.filter(({
    group: s
  }) => !i(s)));
  const r = new Map();
  for (const s of t.servers) {
    const o = (s.accounts?.length ?? 0) > 0,
      a = GZs(s).map(l => {
        const c = e.get(etu(s.id, l.accountKey));
        return {
          serverId: s.id,
          name: s.name,
          url: s.url,
          accountKey: l.accountKey,
          canAddAccount: o,
          phase: c?.phase ?? "idle",
          authUrl: c?.authUrl,
          hasValidToken: c?.hasValidToken ?? (l.userHasAccessToken || l.accountKey === Imt && !!s.userHasAccessToken),
          error: c?.error
        };
      });
    UFb(r, s.name, a);
  }
  return r;
}
function UFb(t, e, n) {
  const i = e.trim().toLowerCase();
  t.set(i, [...(t.get(i) ?? []), ...n]);
}
function VRI(t) {
  const e = t.at(-1);
  return e === void 0 || t.every(n => n.serverId === e.serverId) ? t : t.filter(n => n.serverId === e.serverId);
}
function KRI(t, e) {
  const n = new Map(t);
  for (const [i, r] of BFb({
    servers: [e.server],
    ok: e.ok,
    failed: e.failed
  })) n.set(i, [...(t.get(i) ?? []).filter(s => s.serverId !== e.server.id), ...r]);
  return n;
}
function YRI(t) {
  const e = new Map();
  for (const n of t) {
    const i = (n.accounts?.length ?? 0) > 0,
      r = GZs(n).map(s => ({
        serverId: n.id,
        name: n.name,
        url: n.url,
        accountKey: s.accountKey,
        canAddAccount: i,
        phase: "idle",
        hasValidToken: !1
      }));
    UFb(e, n.name, r);
  }
  return e;
}