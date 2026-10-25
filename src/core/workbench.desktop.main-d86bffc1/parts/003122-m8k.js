function m8k({
  request: e,
  response: t,
  stderr: n,
  exitCode: i
}) {
  const r = [{
    title: "Input",
    body: Y4m(e, "(empty)")
  }, {
    title: "Output",
    body: Y4m(t, "(empty)")
  }];
  if (n.length > 0 || i !== void 0 && i !== 0) {
    const s = [];
    return i !== void 0 && i !== 0 && s.push(`Exit code: ${i}`), n.length > 0 && s.push(n), [...r, {
      title: "Error Output",
      body: s.join(`

`)
    }];
  }
  return r;
}
function Y4m(e, t) {
  if (e == null || e === "") return t;
  try {
    return JSON.stringify(e, null, 2) ?? t;
  } catch {
    return String(e);
  }
}
function g8k(e, t) {
  const n = e.minClientVersions?.cursor;
  if (n === void 0 || n.length === 0) return;
  if (n === "never") return "This plugin is not supported in Cursor";
  const i = o => {
      const a = o.match(/^(\d+)\.(\d+)\.(\d+)/);
      if (a !== null) return [Number(a[1]), Number(a[2]), Number(a[3])];
    },
    r = i(t),
    s = i(n);
  if (!(r === void 0 || s === void 0)) {
    for (let o = 0; o < 3; o++) if (r[o] !== s[o]) return r[o] > s[o] ? void 0 : `This plugin requires Cursor ${n} or newer`;
  }
}
function X4m(e) {
  const t = e.trim();
  if (t.length === 0) return !1;
  try {
    const i = new URL(t).protocol.toLowerCase();
    return i === "http:" || i === "https:";
  } catch {
    return !1;
  }
}
function f8k(e, t) {
  if (t.sourceUrl) return t.sourceUrl;
  const n = OOy(e);
  if (n) {
    if (t.path) {
      const i = t.path.replace(/^\.?\//, "");
      return `${n}/blob/HEAD/${i}`;
    }
    return `${n}/search?q=${encodeURIComponent(t.name)}`;
  }
}
function v8k(e) {
  switch (e) {
    case "skill":
      return "Skill";
    case "rule":
      return "Rule";
    case "subagent":
      return "Subagent";
    case "command":
      return "Command";
    case "mcp":
      return "MCP";
  }
}
I();
var ZI = {
    all: ["customize"],
    catalog: e => [...ZI.all, "catalog", e ?? "personal"],
    installs: () => [...ZI.all, "installs"],
    effectiveInstalls: e => [...ZI.installs(), "effective", e ?? "personal"],
    projectInstalls: e => [...ZI.installs(), "projects", e],
    teamSections: e => [...ZI.all, "teamSections", e ?? "personal"],
    teamName: e => [...ZI.all, "teamName", e ?? "personal"],
    teamPluginsAdmin: e => [...ZI.all, "teamPluginsAdmin", e ?? "personal"],
    directoryGroups: e => [...ZI.all, "directoryGroups", e ?? "personal"],
    organizationGroups: e => [...ZI.all, "organizationGroups", e ?? "personal"],
    profile: () => [...ZI.all, "profile"],
    userEmail: () => [...ZI.profile(), "email"],
    userDisplayName: () => [...ZI.profile(), "displayName"],
    repoInfo: e => [...ZI.all, "repoInfo", e]
  },
  _8k = 200,
  qJn;
function b8k(e) {
  const {
      cursorAuthenticationService: t,
      pluginsProviderService: n,
      storageService: i
    } = e,
    r = dE();
  n8k(() => {
    r.invalidateQueries({
      queryKey: ZI.installs()
    }), r.invalidateQueries({
      queryKey: [...ZI.all, "catalog"]
    });
    const s = n.onDidPluginsChange(() => {
      r.invalidateQueries({
        queryKey: ZI.installs()
      }), r.invalidateQueries({
        queryKey: [...ZI.all, "catalog"]
      });
    });
    let o, a;
    const c = n.onDidPluginsCacheChange(() => {
      const v = n.pluginsCache.get();
      v?.allMarketplacePlugins !== void 0 && (v.allMarketplacePlugins === o && v.pluginsByMarketplaceId === a || (o = v.allMarketplacePlugins, a = v.pluginsByMarketplaceId, r.setQueryData(ZI.catalog(t.getTeamId()), {
        allMarketplacePlugins: v.allMarketplacePlugins,
        pluginsByMarketplaceId: v.pluginsByMarketplaceId,
        marketplaces: v.marketplaces
      })));
    });
    let l = !1,
      u = Promise.resolve();
    const h = async () => {
        if (!t.isAuthenticated()) return "signed-out";
        const v = await t.getAccessToken();
        return v !== void 0 ? t.getAuthIdFromToken(v) : void 0;
      },
      p = () => {
        e8k(), o8k(), i.remove(UNa, 0);
      },
      g = v => {
        u = u.then(async () => {
          if (l) return;
          let b;
          try {
            b = await h();
          } catch {
            b = void 0;
          }
          if (!l) {
            if (b === void 0) {
              qJn = void 0, v || p();
              return;
            }
            if (qJn !== b) {
              if (v && qJn === void 0) {
                qJn = b;
                return;
              }
              qJn = b, p();
            }
          }
        });
      };
    g(!0);
    const f = () => {
      g(!1);
    };
    return t.addLoginChangedListener(f), () => {
      l = !0, s.dispose(), c.dispose(), t.removeLoginChangedListener(f);
    };
  }, [n, t, i, r]);
}
function y8k(e, t) {
  const {
      cursorAuthenticationService: n,
      pluginsProviderService: i
    } = e,
    r = n.getTeamId();
  return yb({
    queryKey: ZI.catalog(r),
    queryFn: async () => {
      if (await i.refreshMarketplacePlugins(t), n.getTeamId() !== r) throw new Error("Customize catalog fetch outlived a team switch");
      const s = i.pluginsCache.get();
      return {
        allMarketplacePlugins: s?.allMarketplacePlugins ?? [],
        pluginsByMarketplaceId: s?.pluginsByMarketplaceId,
        marketplaces: s?.marketplaces
      };
    },
    initialData: () => {
      const s = i.pluginsCache.get();
      if (s?.allMarketplacePlugins !== void 0) return {
        allMarketplacePlugins: s.allMarketplacePlugins,
        pluginsByMarketplaceId: s.pluginsByMarketplaceId,
        marketplaces: s.marketplaces
      };
    },
    initialDataUpdatedAt: 0
  });
}
function S8k(e) {
  const {
    cursorAuthenticationService: t,
    pluginsProviderService: n
  } = e;
  return yb({
    queryKey: ZI.effectiveInstalls(t.getTeamId()),
    queryFn: () => n.getEffectiveInstalledPlugins(!0)
  });
}
function k8k(e) {
  const {
      cursorAuthenticationService: t,
      experimentService: n
    } = e,
    i = t.getTeamId();
  return yb({
    queryKey: ZI.teamSections(i),
    queryFn: async () => {
      const r = await a8k(t, {
        force: !0,
        useReplica: !0,
        rpcTimeoutMs: jIo(n),
        teamId: i
      });
      if (r.installCountByPluginId.size === 0 && r.teamPinnedPlugins.length === 0 && i !== void 0) {
        const o = j4m(i);
        if (o !== void 0 && (o.installCountByPluginId.size > 0 || o.teamPinnedPlugins.length > 0)) return o;
      }
      return r;
    },
    initialData: () => i === void 0 ? {
      installCountByPluginId: new Map(),
      teamPinnedPlugins: []
    } : j4m(i),
    initialDataUpdatedAt: 0,
    enabled: i !== void 0
  });
}
function w8k(e) {
  const {
      cursorAuthenticationService: t
    } = e,
    n = t.getTeamId();
  return yb({
    queryKey: ZI.teamName(n),
    queryFn: async () => {
      const i = (await t.getTeamName()) ?? null;
      if (t.getTeamId() !== n) throw new Error("Customize team name fetch outlived a team switch");
      return i;
    }
  });
}
function C8k(e) {
  const {
      cursorAuthenticationService: t
    } = e,
    n = t.getTeamId();
  return yb({
    queryKey: ZI.teamPluginsAdmin(n),
    enabled: n !== void 0,
    queryFn: async () => {
      const i = await t.getTeams();
      if (t.getTeamId() !== n) throw new Error("Customize team permission fetch outlived a team switch");
      return i.find(s => s.id === n)?.grantedPermissions.includes(IEi.ManageTeamPlugins) === !0;
    }
  });
}
function T8k(e) {
  const {
      cursorAuthenticationService: t
    } = e,
    n = t.getTeamId();
  return yb({
    queryKey: ZI.directoryGroups(n),
    queryFn: async () => n === void 0 ? [] : (await (await t.dashboardClient()).getDirectoryGroups(new Glo({
      teamId: n
    }), {
      headers: od(zn())
    })).directoryGroups.map(s => ({
      id: s.id,
      name: s.name,
      memberCount: s.memberCount
    }))
  });
}
function E8k(e, t) {
  const {
      cursorAuthenticationService: n
    } = e,
    i = n.getTeamId();
  return yb({
    queryKey: ZI.organizationGroups(i),
    enabled: t && i !== void 0,
    queryFn: async () => {
      if (i === void 0) return [];
      const r = await n.dashboardClient(),
        o = (await r.getUserOrganizations(new Rao({}), {
          headers: od(zn())
        })).organizations.find(c => c.teams.some(l => l.teamId === i))?.organizationId;
      return o ? (await r.getOrganizationGroups(new Uao({
        organizationId: o,
        page: 1,
        pageSize: _8k
      }), {
        headers: od(zn())
      })).groups.map(c => ({
        id: c.id.toString(),
        name: c.name,
        memberCount: c.memberCount
      })) : [];
    }
  });
}
function I8k(e) {
  const {
    cursorAuthenticationService: t
  } = e;
  return yb({
    queryKey: ZI.userEmail(),
    queryFn: async () => (await t.getEmailAndSignUpType()).email ?? null
  });
}
function x8k(e) {
  const {
    cursorAuthenticationService: t,
    storageService: n
  } = e;
  return yb({
    queryKey: ZI.userDisplayName(),
    queryFn: async () => {
      const i = await P_p(t),
        r = i.displayName.trim(),
        s = i.email.trim(),
        o = r.length > 0 ? r : s.length > 0 ? s : null;
      return o !== null && n.store(UNa, o, 0, 1), o;
    },
    initialData: () => t.isAuthenticated() ? n.get(UNa, 0) ?? void 0 : void 0,
    initialDataUpdatedAt: 0
  });
}
function A8k(e, t) {
  const {
    repositoryService: n,
    workspaceContextService: i
  } = e;
  return yb({
    queryKey: [...ZI.repoInfo(i.getWorkspace().id), t],
    queryFn: async () => (await n.getNewRepoInfo()) ?? null
  });
}
I(), yi(), $u(), Su(), eo(), Cw(), Zoe();
function Z4m(e) {
  switch (e) {
    case "required":
      return Nq.REQUIRED;
    case "default":
      return Nq.DEFAULT;
    case "available":
      return Nq.OPTIONAL;
  }
}
function R8k({
  authService: e,
  refreshPluginCache: t,
  requestPluginsRefresh: n,
  sharepointConnectEnabled: i = !1
}) {
  const r = () => ({
    headers: {
      ...od(zn())
    }
  });
  return {
    async setPluginPolicies({
      marketplaceId: s,
      teamId: o,
      policies: a
    }) {
      await (await e.dashboardClient()).setTeamMarketplacePluginPolicies(new Vuo({
        marketplaceId: BigInt(s),
        teamId: o,
        policies: a.map(l => new POn({
          pluginId: BigInt(l.pluginId),
          installMode: Z4m(l.installMode)
        }))
      }), r()), await t();
    },
    async setPluginPolicyVariables({
      marketplaceId: s,
      teamId: o,
      pluginId: a,
      variables: c
    }) {
      const u = await (await e.dashboardClient()).setTeamMarketplacePluginPolicyVariables(new quo({
        marketplaceId: BigInt(s),
        teamId: o,
        pluginId: BigInt(a),
        variables: rd.fromJson(c)
      }), r());
      i && u.authUrl && globalThis.open(u.authUrl, "_blank", "noopener,noreferrer"), await t();
    },
    async reindex({
      marketplaceId: s,
      teamId: o,
      hasGitUrl: a
    }) {
      const c = await e.dashboardClient();
      a ? await c.reindexAndApplyTeamMarketplaceChanges(new $uo({
        marketplaceId: BigInt(s),
        teamId: o
      }), r()) : await c.refreshMarketplace(new Uuo({
        marketplaceId: BigInt(s),
        teamId: o
      }), r()), await t();
    },
    async updateMarketplace({
      marketplaceId: s,
      teamId: o,
      displayName: a,
      autoReindex: c,
      allowUserPublish: l
    }) {
      await (await e.dashboardClient()).updateMarketplace(new Buo({
        marketplaceId: BigInt(s),
        teamId: o,
        displayName: a,
        autoReindex: c,
        allowUserPublish: l
      }), r()), await t();
    },
    async updateTeamMarketplaceConfig({
      marketplaceId: s,
      teamId: o,
      directoryGroupIds: a,
      accessGrants: c,
      syncAccessGrants: l
    }) {
      await (await e.dashboardClient()).updateTeamMarketplaceConfig(new Wuo({
        marketplaceId: BigInt(s),
        teamId: o,
        directoryGroupIds: a.map(h => BigInt(h)),
        accessGrants: yw_(c, hao, h => new Tqi(h)),
        syncAccessGrants: l
      }), r()), await t();
    },
    async removeMarketplace({
      marketplaceId: s,
      teamId: o
    }) {
      await (await e.dashboardClient()).removeMarketplace(new Cqi({
        marketplaceId: BigInt(s),
        teamId: o
      }), r());
    },
    async setMarketplaceOriginDistribution({
      marketplaceId: s,
      teamId: o,
      enabled: a
    }) {
      const l = await (await e.dashboardClient()).setMarketplaceOriginDistribution(new Guo({
        marketplaceId: BigInt(s),
        teamId: o,
        enabled: a
      }), r());
      return await t(), {
        enabled: l.enabled
      };
    },
    async getMarketplaceOriginDistributionStatus({
      marketplaceId: s,
      teamId: o
    }) {
      const c = await (await e.dashboardClient()).getMarketplaceOriginDistributionStatus(new juo({
        marketplaceId: BigInt(s),
        teamId: o
      }), r());
      return {
        enabled: c.enabled,
        initialSyncComplete: c.initialSyncComplete
      };
    },
    async previewMcpImpact(s) {
      const o = await e.dashboardClient(),
        a = s.kind === "setPolicies" ? {
          case: "setPolicies",
          value: new Kuo({
            policies: s.policies.map(l => new POn({
              pluginId: BigInt(l.pluginId),
              installMode: Z4m(l.installMode)
            }))
          })
        } : {
          case: "removeMarketplace",
          value: new Yuo({})
        };
      return (await o.previewTeamMarketplaceMcpImpact(new zuo({
        marketplaceId: BigInt(s.marketplaceId),
        teamId: s.teamId,
        action: a
      }), r())).impactedPlugins.map(l => ({
        pluginId: l.pluginId.toString(),
        pluginName: l.pluginName,
        mcpServerNames: l.mcpServerNames
      }));
    },
    async registerMarketplaceAndPlugins({
      marketplaceName: s,
      teamId: o,
      repositoryUrl: a,
      commitSha: c,
      entries: l
    }) {
      const h = await (await e.dashboardClient()).registerMarketplaceAndPlugins(new fCt({
        marketplaceName: s,
        gitUrl: a,
        gitRef: c,
        commitSha: c,
        teamId: o,
        plugins: l.map(p => {
          const g = p.sourceGitUrl?.trim(),
            f = !!g;
          return new kjt({
            name: p.name,
            displayName: p.displayName,
            description: p.description,
            gitPath: p.gitPath,
            gitUrl: f ? g : a,
            gitRef: f ? p.sourceGitRef?.trim() || void 0 : c,
            logoUrl: p.logoUrl ?? void 0,
            skills: p.skills,
            subagents: p.subagents,
            hooks: p.hooks,
            rules: p.rules,
            mcpServers: p.mcpServers,
            commands: p.commands,
            variables: p.variables !== void 0 ? rd.fromJson(p.variables) : void 0
          });
        })
      }), r());
      return await t(), {
        pluginIds: h.plugins.map(p => p.pluginId.toString())
      };
    },
    async parseGitHubRepoForPlugins(s, o) {
      const a = await e.dashboardClient();
      return Pw_(await a.parseGitHubRepoForPlugins(new _qi({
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
      displayName: c,
      description: l,
      mcpConfigJson: u
    }) {
      const p = await (await e.dashboardClient()).createPlugin(new kuo({
        marketplaceId: BigInt(s),
        teamId: o,
        name: a,
        displayName: c,
        description: l,
        mcpConfigJson: u
      }), r());
      if (!p.plugin) throw new Error("CreatePlugin returned no plugin");
      return await Promise.all([t(), n()]), {
        pluginId: p.plugin.id.toString()
      };
    },
    async getPluginMcpConfig(s) {
      return {
        configJson: (await (await e.dashboardClient()).getPluginMcpConfig(new zao({
          pluginId: BigInt(s)
        }), r())).configJson
      };
    },
    async updatePluginMcpConfig({
      pluginId: s,
      teamId: o,
      mcpConfigJson: a
    }) {
      await (await e.dashboardClient()).updatePluginMcpConfig(new wuo({
        pluginId: BigInt(s),
        teamId: o,
        mcpConfigJson: a
      }), r()), await Promise.all([t(), n()]);
    },
    formatSaveError(s) {
      const o = s;
      if (typeof o?.findDetails != "function") return;
      const a = o.findDetails(Mb)[0]?.details?.detail;
      if (a !== void 0 && a.trim().length > 0) return a;
    }
  };
}
I(), $u(), eo(), Cw();
function M8k(e) {
  switch (e) {
    case "skill":
      return rCt.SKILL;
    case "mcp":
      return rCt.MCP;
    case "subagent":
      return rCt.SUBAGENT;
    case "command":
      return rCt.COMMAND;
    default:
      return e;
  }
}
function D8k(e) {
  switch (e) {
    case "last_1d":
      return sCt.LAST_1D;
    case "last_7d":
      return sCt.LAST_1W;
    case "last_14d":
      return sCt.LAST_14D;
    case "last_30d":
      return sCt.LAST_30D;
    case "last_90d":
      return sCt.LAST_90D;
    default:
      return e;
  }
}
function P8k(e) {
  return async ({
    primitiveType: t,
    dateRange: n,
    pageNumber: i,
    pageSize: r,
    signal: s
  }) => {
    const o = e.getTeamId();
    if (o === void 0) return {
      rows: [],
      hasMore: !1,
      pageNumber: i,
      pageSize: r
    };
    const c = await (await e.dashboardClient()).getTeamPluginPrimitiveUsage(new Auo({
      teamId: o,
      primitiveType: M8k(t),
      interval: D8k(n),
      limit: r,
      pageNumber: i
    }), {
      headers: od(zn()),
      signal: s
    });
    return {
      rows: c.rows.map(l => ({
        primitiveName: l.primitiveName,
        pluginId: l.pluginId.toString(),
        usageCount: Number(l.usageCount),
        humanCount: Number(l.humanUsageCount),
        agentCount: Number(l.agentUsageCount)
      })),
      hasMore: c.hasMore,
      pageNumber: c.pageNumber,
      pageSize: c.pageSize
    };
  };
}
I(), hi(), Ui(), lc(), Qt(), di(), dB(), a9(), M$e(), fB();
var L8k = 6;
async function N8k({
  folders: e,
  resolveWorkspaceIdentifier: t
}) {
  const n = await Promise.all(e.map(async r => {
      const s = await t(r.uri);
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
function O8k(e) {
  const t = e.repoUrls?.[0];
  if (t !== void 0) {
    const i = iTt(t);
    if (i.trim().length > 0) return i;
  }
  const n = e.displayPath?.trim();
  if (n !== void 0 && n.length > 0) return n;
}
function Q4m(e) {
  const t = hp(e) ? e.uri : mk(e) ? e.configPath : void 0;
  return t === void 0 ? "unknown" : t.scheme === ft.file ? "local" : `${t.scheme}:${t.authority}`;
}
function J4m(e, t) {
  return {
    id: e.workspaceIdentifier.id,
    displayName: e.name,
    workspaceIdentifier: e.workspaceIdentifier,
    subtitle: O8k(e),
    repoUrls: e.repoUrls,
    ...(t !== void 0 && t.length > 0 ? {
      environmentVariants: t
    } : {})
  };
}
function F8k(e) {
  const t = new Map();
  for (const r of e) {
    const s = qTt(r.repoUrls);
    if (s === void 0) continue;
    const o = t.get(s);
    o === void 0 ? t.set(s, [r]) : o.push(r);
  }
  const n = new Map(),
    i = new Set();
  for (const r of t.values()) {
    if (r.length < 2) continue;
    const s = r.map(h => ({
        member: h,
        environmentKey: Q4m(h.workspaceIdentifier)
      })),
      a = s.some(({
        environmentKey: h
      }) => h === "local") ? "local" : s[0].environmentKey,
      c = [],
      l = [];
    for (const {
      member: h,
      environmentKey: p
    } of s) p !== a ? (c.push(h), i.add(h.workspaceIdentifier.id)) : l.push(h.workspaceIdentifier.id);
    if (c.length === 0) continue;
    const u = c.map(h => J4m(h));
    for (const h of l) n.set(h, u);
  }
  return e.filter(r => !i.has(r.workspaceIdentifier.id)).map(r => J4m(r, n.get(r.workspaceIdentifier.id)));
}
function B8k(e, t) {
  const n = new Map(),
    i = a => {
      const c = a.workspaceIdentifier.id,
        l = n.get(c);
      if (l === void 0) {
        n.set(c, a);
        return;
      }
      (l.repoUrls === void 0 || l.displayPath === void 0) && n.set(c, {
        ...l,
        repoUrls: l.repoUrls ?? a.repoUrls,
        displayPath: l.displayPath ?? a.displayPath
      });
    },
    r = u7_(t.filter(a => !F8(a) && !fee(a)).map(a => fUn(a)));
  for (const a of r) i(a);
  for (const a of e) fee(a.workspaceIdentifier) || i(a);
  return F8k([...n.values()]).slice(0, L8k).sort((a, c) => a.displayName.localeCompare(c.displayName, void 0, {
    sensitivity: "base"
  }) || a.id.localeCompare(c.id));
}
function WNa(e) {
  return hp(e.workspaceIdentifier);
}
function U8k(e) {
  if (!(!hp(e) || e.uri.scheme !== ft.file)) return e.uri.fsPath || e.uri.path;
}
async function $8k(e, t) {
  try {
    const n = await e.executeGitCommand(t, ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
      caller: "CustomizeWorkspaceTargets.classifyLinkedGitWorktree"
    });
    if (n.trim().length === 0) return;
    const i = W3n(n.trim(), {
      trimTrailingSlashes: !0
    });
    return i.endsWith("/.git") ? i.substring(0, i.length - 5) !== W3n(t, {
      trimTrailingSlashes: !0
    }) : void 0;
  } catch {
    return;
  }
}
async function H8k(e, t) {
  return Promise.all(e.map(async n => {
    const i = U8k(n.workspaceIdentifier);
    if (i === void 0 || (n.repoUrls?.length ?? 0) === 0) return n;
    const r = await $8k(t, i);
    return r === void 0 ? n : {
      ...n,
      isLinkedGitWorktree: r
    };
  }));
}
function W8k(e) {
  if (e === void 0) return [];
  const t = e.targetEnvironment,
    n = t.type === "new" ? [...RNe(e.trackedGitRepos.value), ...(t.environment.repoUrls ?? [])] : RNe(e.trackedGitRepos.value),
    i = [],
    r = e.location?.value;
  return r?.type === "worktree" && r.sourceEnvironment !== void 0 && i.push({
    workspaceIdentifier: r.sourceEnvironment,
    repoUrls: n
  }), t.type === "existing" ? i.push({
    workspaceIdentifier: t.environment,
    repoUrls: n
  }) : t.environment.privateWorkspaceIdentifier !== void 0 && i.push({
    workspaceIdentifier: t.environment.privateWorkspaceIdentifier,
    repoUrls: n
  }), i.push({
    workspaceIdentifier: e.environment.value,
    repoUrls: n
  }), i;
}
function G8k({
  agentHeader: e,
  activeWorkspaceIdentifier: t
}) {
  const n = W8k(e);
  return e === void 0 && t !== void 0 && n.push({
    workspaceIdentifier: t
  }), n;
}
function eUm(e) {
  return hp(e) && QLe(e.uri);
}
function GNa(e, t) {
  if (t === void 0) return;
  const n = t.id;
  if (!(fee(t) || F8(t) || eUm(t))) {
    for (const i of e) if (tUm(i).some(r => r.id === n)) return i.id;
  }
}
function tUm(e) {
  const t = e.environmentVariants;
  return t === void 0 || t.length === 0 ? [e.workspaceIdentifier] : [e.workspaceIdentifier, ...t.map(n => n.workspaceIdentifier)];
}
function j8k(e, t) {
  if (e === void 0 || t === void 0) return !1;
  const n = new Set(e.flatMap(i => {
    const r = qTt([i]);
    return r === void 0 ? [] : [r];
  }));
  return n.size === 0 ? !1 : t.some(i => {
    const r = qTt([i]);
    return r !== void 0 && n.has(r);
  });
}
function V8k(e, t) {
  return e.filter(n => Q4m(n.workspaceIdentifier) === "local" && !eUm(n.workspaceIdentifier) && j8k(t, n.repoUrls));
}
function q8k(e) {
  if (e.some(i => i.isLinkedGitWorktree === void 0)) return;
  const n = e.filter(i => i.isLinkedGitWorktree === !1);
  return n.length === 1 ? n[0] : void 0;
}
function nUm({
  targets: e,
  candidates: t
}) {
  for (const n of t ?? []) {
    const i = GNa(e, n.workspaceIdentifier);
    if (i !== void 0) return i;
    const r = V8k(e, n.repoUrls);
    if (r.length === 1) return r[0].id;
    const s = q8k(r);
    if (s !== void 0) return s.id;
  }
}
function z8k({
  targets: e,
  candidates: t,
  preferredWorkspaceIdentifier: n,
  isCurrentWorkspace: i
}) {
  const r = nUm({
    targets: e,
    candidates: t
  });
  if (r !== void 0) return r;
  const s = GNa(e, n);
  if (s !== void 0) return s;
  const o = i === void 0 ? void 0 : e.find(a => tUm(a).some(c => !hp(c) && !mk(c) ? !1 : i(c)));
  if (o !== void 0) return o.id;
  if (e.length === 1) return GNa(e, e[0].workspaceIdentifier);
}
function K8k(e) {
  return e.filter(WNa);
}
function iUm(e, t) {
  for (const n of e) {
    t(n);
    for (const i of n.environmentVariants ?? []) t(i);
  }
}
function Y8k(e, t) {
  const n = new Map(),
    i = new Map();
  return iUm(e, r => {
    const s = r.displayName.trim();
    if (s.length > 0 && n.set(r.id, s), !hp(r.workspaceIdentifier)) return;
    const o = r.workspaceIdentifier.uri,
      a = Ae.joinPath(o, ".cursor", "mcp.json");
    i.set(r.id, VO(o, a) ?? t(a));
  }), {
    workspaceLabelById: n,
    workspaceMcpConfigPathById: i
  };
}
function X8k({
  folders: e,
  workspaceTargets: t,
  folderToKey: n
}) {
  const i = new $c(tUc);
  iUm(t, s => {
    !hp(s.workspaceIdentifier) || i.has(s.workspaceIdentifier.uri) || i.set(s.workspaceIdentifier.uri, s.id);
  });
  const r = new Map();
  for (const s of e) {
    const o = i.get(s.uri);
    o !== void 0 && r.set(n(s), o);
  }
  return r;
}
function Z8k(e) {
  const {
      workspaceTargets: t,
      hostWorkspaceId: n,
      materializedIds: i,
      selectedIds: r,
      stickyIds: s
    } = e,
    o = new Map(),
    a = u => u === n || i.has(u) || r.has(u),
    c = u => a(u) || s.has(u),
    l = u => {
      u.id === n || o.has(u.id) || o.set(u.id, u);
    };
  for (const u of t) {
    const h = u.environmentVariants ?? [];
    if (c(u.id)) {
      l(u);
      for (const p of h) l(p);
      continue;
    }
    for (const p of h) a(p.id) && l(p);
  }
  return o;
}
I(), tr();
import { useMemo as Q8k, useState as J8k } from "./react-runtime/react/esm-index-production.js";
I(), Fo(), Ui(), YG(), HZ();
import { useEffect as e7k, useRef as jNa, useState as VNa } from "./react-runtime/react/esm-index-production.js";
Yw();
function t7k(e) {
  switch (e.kind) {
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
      return e;
  }
}
function n7k(e) {
  const {
      services: t,
      isGlass: n,
      selectedProjects: i,
      trackPrimitiveManageAction: r
    } = e,
    {
      logService: s,
      workspaceContextService: o,
      workspaceCollectionService: a,
      cursorHooksService: c,
      commandService: l,
      editorService: u,
      fileService: h,
      notificationService: p,
      workbenchEnvironmentService: g
    } = t,
    [f, v] = VNa([]),
    [b, y] = VNa([]),
    [w, E] = VNa(!0),
    x = jNa(new Map()),
    A = jNa(new Map()),
    M = jNa(new Set());
  e7k(() => {
    const F = o.getWorkspace().id;
    let H = !1;
    const B = [],
      G = [],
      j = new Map(),
      q = n && i.length > 0 ? i : [],
      z = !n || q.length === 0 ? 1 : 1 + q.length,
      Y = new Set(),
      Z = q.length > 1;
    E(!0);
    const X = () => {
        const Q = [],
          te = [],
          ee = new Set(),
          ne = new Map(),
          oe = new Map(),
          ce = new Set();
        for (const le of j.values()) {
          Q.push(...le.descriptors);
          for (const ue of le.log) {
            const de = `${le.serviceKey}:${ue.id}`;
            ee.has(de) || (ee.add(de), te.push(Z ? {
              ...ue,
              id: `${le.serviceKey}:${ue.id}`
            } : ue));
          }
          for (const [ue, de] of le.configUriBySourceKey) ne.set(ue, de);
          for (const [ue, de] of le.configUriByScopeKey) oe.set(ue, de);
          le.log.length > 0 && ce.add(le.hooksService);
        }
        x.current = ne, A.current = oe, M.current = ce, v(Q), y(te), E(Y.size < z);
      },
      K = (Q, te, ee, ne) => {
        if (H) return;
        const oe = () => {
          if (H) return;
          const {
              descriptors: ce,
              configUriBySourceKey: le
            } = h8k(te, s),
            ue = q4m(ce, ne, ye => ye.scope),
            de = new Set(ue.map(ye => ye.sourceKey)),
            pe = new Map(),
            fe = new Map();
          if (ne === "all" || ne === "global") {
            const ye = te.getUserConfigUri();
            ye !== void 0 && fe.set("user", ye);
          }
          if (ne === "all") {
            const ye = te.getProjectConfigUris()[0];
            ye !== void 0 && fe.set(`workspace:${Q}`, ye);
          }
          if (ne === "project" && ee !== void 0) {
            const ye = te.getProjectConfigUris()[0];
            ye !== void 0 && fe.set(`workspace:${ee.id}`, ye);
          }
          const me = ue.map(ye => {
            if (ne !== "project") return ye;
            const ke = `${Q}:${ye.sourceKey}`,
              Re = ee?.displayName !== void 0 ? `${ee.displayName} / ${ye.sourceTitle}` : ye.sourceTitle;
            return {
              ...ye,
              id: `${Q}:${ye.id}`,
              sourceKey: ke,
              sourceTitle: Re,
              ownerWorkspaceId: ee?.id,
              ownerWorkspaceLabel: ee?.displayName
            };
          });
          for (const [ye, ke] of le) de.has(ye) && pe.set(ne === "project" ? `${Q}:${ye}` : ye, ke);
          const Ce = p8k(te, ne).map(ye => ne === "project" ? {
            ...ye,
            ownerWorkspaceId: ee?.id,
            ownerWorkspaceLabel: ee?.displayName
          } : ye);
          j.set(Q, {
            serviceKey: Q,
            descriptors: me,
            configUriBySourceKey: pe,
            configUriByScopeKey: fe,
            log: Ce,
            hooksService: te
          }), Y.add(Q), X();
        };
        B.push(te.onDidHooksChange(() => oe())), oe();
      };
    if (!n || q.length === 0) K(F, c, void 0, "all");else {
      K(`${F}:global`, c, void 0, "global");
      for (const Q of q) {
        if (Q.workspaceIdentifier.id === F) {
          K(Q.id, c, Q, "project");
          continue;
        }
        a.createWorkspaceReference(Q.workspaceIdentifier, P1.Customizations).then(te => {
          if (H) {
            te.dispose();
            return;
          }
          G.push(te);
          const ee = te.object.instantiationService.invokeFunction(ne => ne.get(U8));
          K(Q.id, ee, Q, "project");
        }).catch(te => {
          H || (s.error("[CustomizeEditor] Failed to resolve hooks workspace", te), Y.add(Q.id), X());
        });
      }
    }
    return () => {
      H = !0;
      for (const Q of B) Q.dispose();
      for (const Q of G) Q.dispose();
      A.current = new Map(), M.current = new Set();
    };
  }, [i, n]);
  const D = Rl(F => {
      if (M.current.size !== 0) for (const H of M.current) try {
        H.clearHookExecutionLog(F);
      } catch (B) {
        s.error("[CustomizeEditor] Failed to clear hook execution log", B);
      }
    }),
    L = Rl(F => {
      const H = x.current.get(F);
      H !== void 0 && (r("hook", "open"), (async () => {
        try {
          if (g.isGlass) {
            await l.executeCommand(gEe, {
              uri: H.toJSON()
            });
            return;
          }
          await u.openEditor({
            resource: H,
            options: {
              pinned: !0
            }
          });
        } catch (B) {
          s.error("[CustomizeEditor] Failed to open hook config file", B);
        }
      })());
    }),
    O = Rl(F => {
      const H = F.kind === "user" ? "user" : F.kind === "workspace" ? `workspace:${F.id}` : void 0,
        B = H === void 0 ? void 0 : A.current.get(H);
      if (B === void 0) {
        s.info("[CustomizeEditor] No hook config path for scope", F.kind), p.info(F.kind === "workspace" ? "Open a folder to configure workspace hooks." : "Could not determine the hooks config location.");
        return;
      }
      r("hook", "open", {
        scope: t7k(F)
      });
      const G = B;
      (async () => {
        try {
          if (!(await h.exists(G))) {
            const q = fl(G);
            (await h.exists(q)) || (await h.createFolder(q));
            const z = JSON.stringify({
              version: 1,
              hooks: {}
            }, null, 2) + `
`;
            try {
              await h.createFile(G, Ai.fromString(z), {
                overwrite: !1
              });
            } catch (Y) {
              if (!(await h.exists(G))) throw Y;
            }
          }
          if (g.isGlass) {
            await l.executeCommand(gEe, {
              uri: G.toJSON()
            });
            return;
          }
          await u.openEditor({
            resource: G,
            options: {
              pinned: !0
            }
          });
        } catch (j) {
          s.error("[CustomizeEditor] Failed to open hook config for scope", j), p.error("Could not open the hooks config file.");
        }
      })();
    });
  return {
    hookDescriptors: f,
    hookExecutionLog: b,
    isHooksLoading: w,
    clearHookLog: D,
    openHookConfig: L,
    openHookConfigForScope: O
  };
}
I(), hi(), YG(), ULh();
import { useEffect as qNa, useMemo as blt, useRef as rUm, useState as von } from "./react-runtime/react/esm-index-production.js";
I(), KIo(), NA();
var sUm = {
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
function zNa(e) {
  const t = zte(e);
  if (t === "project") return e.projectPath !== void 0 ? `${e.projectPath}/.cursor/mcp.json` : void 0;
  if (t === "user") return "~/.cursor/mcp.json";
}
function KNa(e) {
  const t = zte(e);
  if (t === "project" || t === "user") return zNa(e);
  if (t === "dashboard") return "Managed by Team Admin";
  if (t === "account") return "Manage on cursor.com";
  if (t === "plugin") return e.pluginName ?? e.pluginId ?? e.marketplace;
  if (t === "extension") return e.extensionId;
}
function i7k(e) {
  return e.pluginManaged === !0 || e.pluginName !== void 0 || e.pluginId !== void 0 || e.marketplace !== void 0 || e.marketplaceId !== void 0;
}
function YNa(e) {
  return `${zte(e)}|${KNa(e) ?? ""}`;
}
function r7k(e) {
  const t = new Map();
  for (const n of e) {
    const i = YNa(n),
      r = t.get(i);
    r === void 0 ? t.set(i, [n]) : r.push(n);
  }
  return [...t.values()];
}
function s7k(e, t) {
  const n = zte(e),
    i = sUm[n],
    r = n === "project" ? t.projectSourceFilePath ?? KNa(e) : KNa(e);
  return {
    id: e.identifier,
    ...i,
    label: n === "project" ? t.projectSourceLabel ?? i.label : t.entryLabel ?? i.label,
    description: r,
    descriptionFilePath: n === "project" ? t.projectSourceFilePath ?? zNa(e) : zNa(e),
    pluginId: n === "plugin" ? e.pluginId : void 0,
    pluginName: n === "plugin" ? e.pluginName : void 0,
    isSelected: t.isSelected,
    isEnabled: t.isSelected && t.mcpService.isServerEnabled(e),
    canToggleEnabled: !t.mcpService.isServerBlocked(e)
  };
}
function o7k(e) {
  return e.type === "needsAuth" ? "Authentication required" : e.type === "error" ? "Error" : void 0;
}
function a7k(e) {
  const {
    representativeServer: t,
    status: n
  } = e;
  return {
    identifier: t.identifier,
    name: e.displayName ?? t.name,
    type: t.type,
    url: t.url,
    command: t.command,
    args: t.args,
    iconDataUri: e.iconDataUri,
    isPluginManaged: i7k(t),
    isEnabled: e.isEnabled,
    isRefreshing: e.isRefreshing,
    statusType: n.type,
    statusLabel: o7k(n),
    statusDetail: n.type === "error" ? n.error : void 0,
    sources: [...e.sources]
  };
}
NA(), I();
function c7k(e) {
  return e.mcpDedupeEnabled ? e.mcpConfigService?.getFullMCPServerState() ?? [] : [];
}
I(), xNo(), KIo(), NA(), Inr(), I();
var oUm = "cloud",
  MRr = "cloud:",
  $je = "default",
  l7k = "Cursor's backend does not connect to";
function u7k(e) {
  return e !== void 0 && e.includes(l7k);
}
function XNa(e) {
  return e === "needsAuth" || e === "error";
}
function ZH(e) {
  const t = (e ?? $je).trim().toLowerCase();
  return t === "" ? $je : t;
}
function d7k(e) {
  const t = e.trim();
  if (t === "") return;
  const n = ZH(t);
  if (n !== $je) return n;
}
function h7k(e) {
  const t = ZH(e);
  return t === $je ? oUm : `${MRr}${t}`;
}
function DRr(e) {
  return e === oUm || e.startsWith(MRr);
}
function p7k(e) {
  return e.startsWith(MRr) ? ZH(e.slice(MRr.length)) : $je;
}
var m7k = "Cloud",
  g7k = "Cursor's servers";
function PRr(e, t) {
  const n = t?.hostedListing === !0 ? g7k : m7k;
  return e === void 0 ? n : `${n} \u2014 ${ZH(e)}`;
}