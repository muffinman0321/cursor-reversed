var qnr,
  o6n,
  JLh,
  zRo,
  KRo,
  YRo,
  XRo,
  eNh,
  ZRo,
  tNh,
  nNh = W({
    "localAgentEnvironment.js"() {
      "use strict";

      I(), we(), bu(), Qt(), Wi(), wi(), lo(), Vn(), em(), di(), OC(), mi(), Il(), T1t(), Ytr(), NRo(), nne(), W2(), NC(), FNe(), ea(), FRo(), z9n(), KG(), wo(), K7e(), Xa(), NA(), rEe(), Tp(), L1(), PI_(), LI_(), B0(), ezt(), uTh(), Y9n(), jr(), d0(), Mp(), cE(), ULh(), rx_(), qnr = "slashMenuItems/", o6n = `${qnr}v7/`, JLh = 10080 * 60 * 1e3, zRo = 1e6, KRo = "\0slash-menu-oversized", YRo = new Map(), XRo = "agentEnvironment.slashMenuItems.", eNh = `${g1t}${XRo}`, ZRo = !1, tNh = class extends Ee {
        constructor(e, t) {
          super(), this._workspaceRef = e, this._mcpServersRebuildQueued = !1, this._slashMenuRefresh = new RLh(j => this._doFetchAndSetSlashMenu(j)), this._register({
            dispose: () => this._workspaceRef?.dispose()
          }), this._includeCloudOnlyGlobalCommands = t.includeCloudOnlyGlobalCommands ?? !1, this._targetEnvironment = t.targetEnvironment, this._agentKind = t.agentKind;
          const n = this._workspaceRef;
          if (!n) throw new Error("LocalAgentEnvironment requires a workspace reference");
          const {
            cursorCommandsService: i,
            cursorRulesService: r,
            pluginsProviderService: s,
            subagentsService: o,
            mcpService: a,
            mcpWellKnownDetectionService: c,
            hostedMcpPlacementService: l,
            cursorAuthenticationService: u,
            cloudMcpOAuthLoopbackService: h,
            productService: p,
            openerService: g,
            metricsService: f,
            analyticsService: v,
            structuredLogService: b,
            fileService: y,
            workspaceContextService: w,
            workspaceMetadataService: E,
            remoteAgentService: x,
            commandService: A,
            workbenchEnvironmentService: M,
            gitContextService: D,
            scmService: L,
            storageService: O,
            workspaceTrustManagementService: F
          } = n.object.instantiationService.invokeFunction(j => ({
            cursorCommandsService: j.get(FZ),
            cursorRulesService: j.get(BR),
            pluginsProviderService: j.get(mL),
            subagentsService: j.get(sye),
            mcpService: j.get($0),
            mcpWellKnownDetectionService: j.get(iEe),
            hostedMcpPlacementService: j.get(spe),
            cursorAuthenticationService: j.get(Xs),
            cloudMcpOAuthLoopbackService: j.get(z7e),
            productService: j.get(Ko),
            openerService: j.get(zs),
            metricsService: j.get(yp),
            analyticsService: j.get(Yo),
            structuredLogService: j.get(Yh),
            fileService: j.get(Mi),
            workspaceContextService: j.get(ei),
            workspaceMetadataService: j.get(G2),
            remoteAgentService: j.get(Jd),
            commandService: j.get(Wn),
            workbenchEnvironmentService: j.get(nr),
            gitContextService: j.get(Gk),
            scmService: j.get(H0),
            storageService: j.get(_n),
            workspaceTrustManagementService: j.get(oE)
          }));
          this._cursorCommandsService = i, this._cursorRulesService = r, this._pluginsProviderService = s, this._subagentsService = o, this._mcpService = a, this._mcpWellKnownDetectionService = c, this._hostedMcpPlacementService = l, this._hostedMcpLoginServices = {
            cursorAuthenticationService: u,
            cloudMcpOAuthLoopbackService: h,
            openerService: g,
            productService: p
          }, this._openerService = g, this._metricsService = f, this._sourceHydrationObserver = MI_(j => {
            DI_({
              event: j,
              metricsService: this._metricsService,
              agentKind: this._agentKind
            });
          }), this._analyticsService = v, this._structuredLogService = b, this._fileService = y, this._workspaceContextService = w, this._workspaceMetadataService = E, this._remoteAgentService = x, this._commandService = A, this._isGlass = M.isGlass === !0, this._workspaceIdentifier = n.object.workspaceIdentifier, this._mentionsCapability = new Fnr(n.object), this._register(this._mentionsCapability), ZRo || (ZRo = !0, sx_(O));
          const H = cx_({
              includeCloudOnlyGlobalCommands: this._includeCloudOnlyGlobalCommands,
              targetEnvironment: this._targetEnvironment
            }),
            B = M.isGlass ? "glass" : "classic",
            G = `${o6n}${H}.${B}.` + n.object.workspaceIdentifier.id;
          this._customModeInventoryScope = G, this._slashMenuItems = new Zxo([], {
            ...ax_(O, G),
            deserialize: hx_
          }), this.slashMenuItems = this._slashMenuItems, this._mcpServers = new zd(this._buildMcpServers()), this.mcpServers = this._mcpServers, this._register(this._mcpService.onSettingsChanged(() => {
            this._scheduleMcpServersRebuild();
          })), this._register(this._mcpService.onDidChangeMcpSnapshots(() => {
            this._scheduleMcpServersRebuild();
          })), this._register(this._mcpService.onDidChangeServerStatus(() => {
            this._scheduleMcpServersRebuild();
          })), this._register(this._mcpService.onDidInitialize(() => {
            this._scheduleMcpServersRebuild();
          })), this._register(this._hostedMcpPlacementService.onDidChangeSnapshot(() => {
            this._scheduleMcpServersRebuild();
          })), this._register(this._mcpWellKnownDetectionService.onDidResolveIcons(() => {
            this._scheduleMcpServersRebuild();
          })), this._branchTracker = this._register(new ZLh(n.object.workspaceIdentifier, D, L, w, E, O, F, M.remoteAuthority)), this.defaultBranches = this._branchTracker.defaultBranches, this.branchOptionsByRepo = this._branchTracker.branchOptionsByRepo, this._register(this._cursorCommandsService.onDidChangeCommands(() => {
            this._fetchAndSetSlashMenu();
          })), this._register(this._cursorRulesService.onDidChangeRules(() => {
            this._fetchAndSetSlashMenu();
          })), this._register(this._subagentsService.onDidSubagentsChange(() => {
            this._fetchAndSetSlashMenu();
          })), this._register(this._pluginsProviderService.onDidPluginsCacheChange(() => {
            this._fetchAndSetSlashMenu(), this._scheduleMcpServersRebuild();
          })), this._register(this._workspaceContextService.onDidChangeWorkspaceFolders(() => {
            this._fetchAndSetSlashMenu();
          })), this._register(this._workspaceMetadataService.onDidChangeMetadata(j => {
            j.metadata.workspaceId === this._workspaceIdentifier.id && this._fetchAndSetSlashMenu();
          })), this._register(y.onDidFilesChange(j => {
            if (!j.gotAdded() && !j.gotDeleted()) return;
            const q = w.getWorkspace().folders;
            for (const z of q) if (j.affects(z.uri, 1, 2)) {
              this._mentionsCapability?.invalidateFileQueryCache();
              return;
            }
          })), this._fetchAndSetSlashMenu();
        }
        _buildMcpServers() {
          return KDh(this._mcpService, this._mcpWellKnownDetectionService, this._hostedMcpPlacementService);
        }
        _scheduleMcpServersRebuild() {
          this._mcpServersRebuildQueued || (this._mcpServersRebuildQueued = !0, queueMicrotask(() => {
            this._mcpServersRebuildQueued = !1, !this._store.isDisposed && this._setMcpServers(this._buildMcpServers());
          }));
        }
        _setMcpServers(e) {
          Wd(this._mcpServers.value, e) || (this._mcpServers.set(e), this._fetchAndSetSlashMenu());
        }
        _buildSlashMenuWorkspaceFolders() {
          const e = this._workspaceMetadataService.getMetadata(this._workspaceIdentifier)?.trackedGitRepos ?? [],
            t = this._remoteAgentService.getConnection() !== null;
          return this._workspaceContextService.getWorkspace().folders.map(n => {
            const i = Qte(aR(n.uri, !0, t)),
              r = this._fileService.hasCapability(n.uri, 1024);
            return {
              path: i,
              pathCaseSensitive: r,
              repoScopeId: Ftr({
                folderPath: i,
                pathCaseSensitive: r,
                trackedRepos: e
              })
            };
          });
        }
        _fetchAndSetSlashMenu() {
          return this._slashMenuRefresh.refresh();
        }
        async _doFetchAndSetSlashMenu(e) {
          if (!this._workspaceRef) return;
          const t = this._resolveSlashMenuServices();
          try {
            const n = await NAh({
              services: t,
              existingRuleIds: [],
              existingSubagentNames: [],
              supportsSkills: !0,
              supportsSubagents: !0,
              onSelectOption: () => {},
              includeCloudOnlyGlobalCommands: this._includeCloudOnlyGlobalCommands,
              workspaceFolders: this._buildSlashMenuWorkspaceFolders(),
              targetEnvironment: this._targetEnvironment,
              token: e,
              sourceHydration: this._sourceHydrationObserver,
              onPartialItems: s => {
                if (e.isCancellationRequested) return;
                const o = px_({
                  currentItems: this._slashMenuItems.value,
                  partialItems: s
                });
                this._slashMenuItems.setTransient(o);
              }
            });
            if (e.isCancellationRequested) return;
            mx_(this._slashMenuItems.value, n) || this._slashMenuItems.set(n);
            const i = N1_(n),
              r = YRo.get(this._customModeInventoryScope);
            (r === void 0 || !Wd(r, i)) && (YRo.set(this._customModeInventoryScope, i), this._analyticsService.trackEvent("custom_mode.inventory", i));
          } catch {}
        }
        workspaceFolderMentionPaths() {
          return new Set(this._workspaceContextService.getWorkspace().folders.flatMap(e => gLh(this._workspaceContextService, e)));
        }
        warmSlashMenuCache() {
          this._slashMenuItems.warm();
        }
        setBranchOptionsQuery(e, t) {
          this._branchTracker?.setQuery(e, t);
        }
        notifyBranchPickerOpened(e) {
          this._branchTracker?.notifyBranchPickerOpened(e);
        }
        primeBranchPicker(e) {
          this._branchTracker?.primeBranchPicker(e);
        }
        loadMoreBranchOptions(e) {
          return this._branchTracker?.loadMore(e) ?? Promise.resolve();
        }
        refreshBranchOptions(e) {
          return this._branchTracker?.refresh(e) ?? Promise.resolve();
        }
        recordBranchSelection(e, t) {
          this._branchTracker?.recordSelection(e, t);
        }
        applySelectionSideEffects(e, t) {
          switch (e.type) {
            case "skill":
              {
                const n = zzt(e.id, "skill-");
                this._cursorCommandsService.markAsRecentlyUsed("skill", n), t?.(n);
                break;
              }
            case "command":
              {
                const n = e.id.startsWith("command-") ? zzt(e.id, "command-") : zzt(e.id, "mcp-");
                this._cursorCommandsService.markAsRecentlyUsed("command", n);
                break;
              }
            case "subagent":
              {
                const n = zzt(e.id, "subagent-");
                this._cursorCommandsService.markAsRecentlyUsed("subagent", n);
                break;
              }
            case "mode":
            case "action":
            case "mention":
            case "heading":
            case "divider":
            case void 0:
              break;
            default:
              {
                const n = e.type;
                break;
              }
          }
        }
        applySkillSelectionSideEffects(e, t) {
          const n = zzt(e, "skill-");
          this._cursorCommandsService.markAsRecentlyUsed("skill", n), t?.(n);
        }
        async getMentionItems(e, t, n) {
          return this._mentionsCapability?.getMentionItems({
            query: e,
            cancellationToken: t,
            strategy: n?.strategy,
            scope: n?.scope,
            onAuthoritativePartial: n?.onAuthoritativePartial
          }) ?? Promise.resolve([]);
        }
        async resolvePastChatFirstPrompt(e) {
          return this._mentionsCapability?.getPastChatFirstPromptSnippet(Ae.revive(e)) ?? Promise.resolve(void 0);
        }
        async resolvePastChatTranscript(e) {
          return (await this._mentionsCapability?.resolvePastChatTranscript(e))?.toJSON();
        }
        toggleMcpServer(e, t) {
          const n = this._mcpService.allServers().find(i => i.identifier === e);
          n && this._mcpService.setServerEnabled(n, t);
        }
        _hostedMcpRowFor(e) {
          const t = this._mcpService.allServers().find(n => n.identifier === e || n.name === e);
          return t === void 0 ? void 0 : this._hostedMcpPlacementService.serverPlacedRowFor(wnr(t));
        }
        async connectMcpServer(e) {
          const t = this._hostedMcpRowFor(e.serverId);
          return t !== void 0 ? (this._metricsService.increment({
            stat: "mcp.login_click",
            tags: {
              source: "glass_plus_menu",
              placement: "server"
            }
          }), hE_({
            row: t,
            services: this._hostedMcpLoginServices,
            placementService: this._hostedMcpPlacementService,
            abortSignal: e.abortSignal,
            onStateUpdate: e.onStateUpdate
          })) : ORo({
            serverIdentifier: e.serverId,
            mcpService: this._mcpService,
            openerService: this._openerService,
            metricsService: this._metricsService,
            analyticsService: this._analyticsService,
            structuredLogService: this._structuredLogService,
            metricsSource: "glass_plus_menu",
            analyticsLocation: "composer",
            logSource: "glass_plus_menu",
            abortSignal: e.abortSignal,
            onStateUpdate: e.onStateUpdate
          });
        }
        async runMcpServerAttentionAction(e) {
          if (e.kind === "retry") {
            if (this._hostedMcpRowFor(e.serverId) === void 0) throw new Error(`Unsupported local MCP action: ${e.kind}`);
            await this._hostedMcpPlacementService.refresh("plus_menu_retry", {
              force: !0
            });
            return;
          }
          const t = this._workspaceRef;
          if (!t) throw new Error("Cannot show MCP output for a disposed local environment");
          const n = this._mcpService.allServers().find(i => i.identifier === e.serverId);
          if (!n) throw new Error(`MCP server not found: ${e.serverId}`);
          await HRo({
            server: n,
            mcpService: this._mcpService,
            instantiationService: t.object.instantiationService,
            commandService: this._commandService,
            isGlass: this._isGlass,
            workspaceId: this._workspaceIdentifier.id,
            glassRevealAsTab: !0
          });
        }
        _resolveSlashMenuServices() {
          const e = this._workspaceRef;
          if (!e) throw new Error("Cannot resolve slash menu services for disposed LocalAgentEnvironment");
          return e.object.instantiationService.invokeFunction(t => {
            const n = t.get(FZ),
              i = t.get(BR),
              r = t.get(mL),
              s = t.get(sye),
              o = t.get($0);
            return {
              cursorCommandsService: {
                getCommands: a => n.getCommands(a),
                getRecentlyUsedGlobalOrder: () => n.getRecentlyUsedGlobalOrder(),
                getCommandMetadata: a => n.getCommandMetadata(a)
              },
              cursorRulesService: {
                getAllRules: (a, c) => i.getAllRules(a, {
                  ...c,
                  awaitReload: !1
                }),
                getRuleUriByFilename: a => i.getRuleUriByFilename(a)
              },
              subagentsService: {
                getAllSubagents: a => s.getAllSubagents(a)
              },
              mcpService: {
                promptsCache: () => o.promptsCache(),
                allServers: () => o.allServers().map(a => ({
                  identifier: a.identifier,
                  name: a.name
                }))
              },
              pluginsProviderService: {
                pluginsCache: {
                  get: () => r.pluginsCache.get()
                }
              },
              resolvePluginBrandIcon: ({
                pluginId: a,
                displayName: c
              }) => {
                const l = this._mcpServers.value,
                  u = a === void 0 ? void 0 : l.find(f => f.pluginId === a),
                  h = c.toLowerCase(),
                  p = u ? [] : l.filter(f => f.name.toLowerCase() === h),
                  g = u ?? (p.length === 1 ? p[0] : void 0);
                return g !== void 0 ? g.iconSrc : this._mcpWellKnownDetectionService.getServerIcon(c);
              }
            };
          });
        }
        dispose() {
          this._slashMenuRefresh.dispose(), this._slashMenuItems.dispose(), super.dispose(), this._workspaceRef = void 0, this._mentionsCapability = void 0, this._branchTracker = void 0;
        }
      };
    }
  });
function znr(e, t) {
  const n = e.marketplace?.name;
  return t.filter(i => i.pluginName !== e.name ? !1 : !n || n === "cursor-public" ? !i.marketplace || i.marketplace === "cursor-public" : i.marketplace === n);
}
function gx_(e) {
  const t = e.marketplace?.name;
  return {
    pluginName: e.name,
    marketplace: t && t !== "cursor-public" ? t : void 0
  };
}
function Knr(e, t, n) {
  for (const i of znr(e, t)) {
    const r = n[i.identifier];
    if (r?.type === "needsAuth" && r.authorizationUrl) return i.identifier;
  }
}
function iNh(e, t, n, i, r) {
  const o = znr(t, n).find(c => c.name === e);
  if (!o) return {
    status: "unknown",
    identifier: void 0
  };
  if (r.has(o.identifier)) return {
    status: "pending",
    identifier: o.identifier
  };
  const a = i[o.identifier];
  return a?.type === "connected" ? {
    status: "connected",
    identifier: o.identifier
  } : a?.type === "needsAuth" && a.authorizationUrl ? {
    status: "needsAuth",
    identifier: o.identifier
  } : {
    status: "unknown",
    identifier: o.identifier
  };
}
function rNh(e, t, n) {
  const i = znr(e, t);
  return i.length === 0 ? !1 : i.every(r => n[r.identifier]?.type === "connected");
}
async function sNh(e) {
  const {
    mcpService: t,
    openerService: n,
    analyticsService: i,
    serverIdentifier: r,
    timeoutMs: s = 3e4
  } = e;
  let o,
    a,
    c = !1,
    l = !1,
    u = !1;
  const h = p => {
    c || (c = !0, u = !0, n.open(p, {
      openExternal: !0,
      skipValidation: !0
    }), e6n({
      analyticsService: i,
      mcpService: t,
      serverIdentifier: r,
      eventName: "marketplace.plugin_auth_started",
      location: QRo
    }), l = !0);
  };
  return new Promise(p => {
    let g = !1;
    const f = v => {
      g || (g = !0, a !== void 0 && rn.clearTimeout(a), o?.dispose(), o = void 0, p(v));
    };
    a = rn.setTimeout(() => f("timeout"), s), o = t.onDidChangeServerStatus(({
      identifier: v,
      status: b
    }) => {
      v === r && (b.type === "needsAuth" && b.authorizationUrl ? h(b.authorizationUrl) : b.type === "initializing" ? u = !0 : b.type === "connected" ? (l && e6n({
        analyticsService: i,
        mcpService: t,
        serverIdentifier: r,
        eventName: "marketplace.plugin_auth_succeeded",
        location: QRo
      }), f("connected")) : b.type === "error" && l ? (u = !0, f("failed")) : b.type === "disconnected" && u && f("failed"));
    }), (async () => {
      try {
        await t.clearServerOAuthState(r, "authenticate", void 0, {
          notifySharedStateChange: !1
        }), await t.reloadClient(r, "authenticate");
        const v = t.statusCache()[r];
        if (v?.type === "connected") {
          f("connected");
          return;
        }
        v?.type === "needsAuth" && v.authorizationUrl && h(v.authorizationUrl);
      } catch {
        f("failed");
      }
    })();
  });
}
function oNh(e) {
  return e ? e.type !== "initializing" : !1;
}
function fx_(e) {
  const {
    identifiers: t,
    mcpService: n,
    timeoutMs: i = JRo
  } = e;
  if (t.length === 0) return Promise.resolve();
  const r = n.statusCache();
  return t.every(s => oNh(r[s])) ? Promise.resolve() : new Promise(s => {
    let o, a;
    const c = () => {
      a !== void 0 && (rn.clearTimeout(a), a = void 0), o?.dispose(), o = void 0, s();
    };
    a = rn.setTimeout(c, i), o = n.onDidChangeServerStatus(() => {
      const l = n.statusCache();
      t.every(u => oNh(l[u])) && c();
    });
  });
}
async function aNh(e) {
  const {
      plugin: t,
      pluginsProviderService: n,
      mcpService: i,
      openerService: r,
      analyticsService: s,
      settleTimeoutMs: o
    } = e,
    a = await n.getPluginMcpServers(),
    c = znr(t, a);
  if (c.length === 0) return;
  await Promise.all(c.map(h => i.reloadClient(h.identifier, "authenticate").catch(() => {}))), await fx_({
    identifiers: c.map(h => h.identifier),
    mcpService: i,
    timeoutMs: o ?? JRo
  });
  const l = Knr(t, a, i.statusCache());
  if (!l) return;
  const u = i.statusCache()[l];
  u?.type !== "needsAuth" || !u.authorizationUrl || (r.open(u.authorizationUrl, {
    openExternal: !0,
    skipValidation: !0
  }), e6n({
    analyticsService: s,
    mcpService: i,
    serverIdentifier: l,
    eventName: "marketplace.plugin_auth_started",
    location: cNh
  }));
}
var QRo,
  JRo,
  cNh,
  a6n = W({
    "marketplaceCardMcpAuth.js"() {
      "use strict";

      I(), ro(), TLh(), QRo = "marketplace_card", JRo = 5e3, cNh = "install_modal";
    }
  });
function lNh(e) {
  return (e ?? []).filter(t => t.status === "approved" && t.mcpServers.length > 0);
}
async function vx_(e, t) {
  const i = (await e.getTeams(t ? {
      signal: t
    } : void 0)).map(a => ({
      id: a.id,
      name: a.name,
      isAdmin: a.role === cL.OWNER || a.role === cL.FREE_OWNER
    })),
    r = await e.dashboardClient(),
    s = await Promise.all(i.map(async a => {
      try {
        const c = await r.getMcpConfig({
          teamScope: !0,
          teamId: a.id,
          redactSecrets: !0
        }, t ? {
          signal: t
        } : void 0);
        return {
          teamId: a.id,
          configJson: c.configJson ?? ""
        };
      } catch {
        return;
      }
    })),
    o = new Map();
  for (const a of s) if (a !== void 0) try {
    const c = JSON.parse(a.configJson);
    if (typeof c != "object" || c === null || !("mcpServers" in c) || typeof c.mcpServers != "object" || c.mcpServers === null) continue;
    for (const l of Object.keys(c.mcpServers)) {
      const u = l.trim().toLowerCase();
      if (u.length === 0) continue;
      const h = o.get(u);
      o.set(u, h !== void 0 && h !== a.teamId ? null : a.teamId);
    }
  } catch {
    continue;
  }
  return {
    teams: i,
    teamServerIdsByName: new Map(Array.from(o.entries()).filter(a => a[1] !== null))
  };
}
async function _x_(e, t) {
  const i = await (await e.dashboardClient()).listMarketplaces({}, t ? {
    signal: t
  } : void 0);
  return [{
    id: eMo,
    name: hNh,
    displayName: "Default",
    isDefault: !0
  }, ...i.marketplaces.filter(r => r.isDefault !== !0).map(r => ({
    id: String(r.id),
    name: r.name,
    displayName: r.displayName,
    isDefault: r.isDefault
  }))];
}
function bx_(e) {
  return [...e].sort((t, n) => {
    const i = t.name.toLowerCase(),
      r = n.name.toLowerCase();
    return i.localeCompare(r);
  });
}
function H1t(e, t) {
  return t ? A6e : egs(e);
}
function uNh(e) {
  return {
    id: e.id,
    name: e.name,
    isTeamServer: e.isTeamServer,
    enabled: e.enabled,
    type: e.type.toLowerCase() === "stdio" ? "stdio" : "streamableHttp",
    command: e.command ?? void 0,
    args: e.args ?? void 0,
    url: e.url ?? void 0,
    userHasAccessToken: e.userHasAccessToken,
    disabledByTeamAdminPolicy: e.disabledByTeamAdminPolicy === !0,
    pluginId: e.pluginId !== void 0 && e.pluginId !== null ? String(e.pluginId) : void 0,
    accounts: (e.accounts ?? []).map(t => ({
      accountKey: t.accountKey,
      userHasAccessToken: t.userHasAccessToken
    }))
  };
}
function dNh(e) {
  const t = [{
    id: "user",
    label: "Myself",
    scope: "user"
  }];
  for (const n of e) n.isAdmin && t.push({
    id: `team:${n.id}`,
    label: `Team (${n.name})`,
    scope: "team",
    teamId: n.id
  });
  return t;
}
function yx_(e, t) {
  if (e.isTeamServer) return t.get(e.name.toLowerCase());
}
function Sx_(e, t, n) {
  if (!e.isTeamServer) return t.find(r => r.scope === "user");
  const i = yx_(e, n);
  if (i !== void 0) return t.find(r => r.scope === "team" && r.teamId === i);
}
function kx_(e) {
  return {
    teamScope: e.scope === "team",
    ...(e.teamId !== void 0 ? {
      teamId: e.teamId
    } : {})
  };
}
function wx_(e, t, n) {
  return e.map(i => {
    const r = Sx_(i, t, n);
    if (r) return {
      name: i.name,
      scopeOptionId: r.id
    };
  }).filter(i => i !== void 0);
}
function Cx_(e) {
  const t = n => {
    if (n?.aborted) throw n.reason ?? RCe("Marketplace fetch aborted");
  };
  return {
    getUserEmail: async () => {
      try {
        return (await e.cursorAuthenticationService.getEmailAndSignUpType()).email ?? void 0;
      } catch {
        return;
      }
    },
    fetchMarketplacePlugins: async n => {
      const i = await e.cursorAuthenticationService.dashboardClient();
      t(n);
      const r = await i.listMarketplacePlugins({
        excludeCloudAgentPlugins: !0
      }, n ? {
        signal: n
      } : void 0);
      t(n);
      const s = await i.listMarketplaces({}, n ? {
        signal: n
      } : void 0);
      t(n);
      const o = await Promise.all([...s.marketplaces].map(async c => (await i.listMarketplacePlugins({
        marketplaceId: c.id,
        excludeCloudAgentPlugins: !0
      }, n ? {
        signal: n
      } : void 0)).plugins));
      t(n);
      const a = new Map();
      for (const c of [r.plugins, ...o]) for (const l of lNh(c.map(PF))) a.set(l.id, l);
      return Array.from(a.values());
    },
    fetchPluginMcpConfig: async n => {
      const r = await (await e.cursorAuthenticationService.dashboardClient()).getPluginMcpConfig({
        pluginId: BigInt(n)
      });
      return {
        configJson: r.configJson ?? void 0,
        commitSha: r.commitSha ?? void 0
      };
    },
    authenticatePluginAfterSave: async n => {
      try {
        await aNh({
          plugin: n,
          pluginsProviderService: e.pluginsProviderService,
          mcpService: e.mcpService,
          openerService: e.openerService,
          analyticsService: e.analyticsService
        });
      } catch {
        e.notificationService.error(`Could not start authentication for ${n.displayName}.`);
      }
    }
  };
}
var eMo,
  hNh,
  c6n = W({
    "settingsCloudMcpHelpers.js"() {
      "use strict";

      I(), $u(), Sc(), ii(), Zoe(), a6n(), eMo = "__team_default__", hNh = "__DEFAULT__";
    }
  });
function pNh(e) {
  const t = e.authId?.trim();
  if (!t) return;
  const n = e.teamId !== void 0 ? `t${e.teamId}` : "personal";
  return HBn(`${tMo}${mNh}.${n}`, t);
}
function Tx_(e) {
  return new Vao({
    id: e.id,
    name: e.name,
    isTeamServer: e.isTeamServer,
    enabled: e.enabled,
    type: e.type,
    url: e.url,
    pluginId: e.pluginId
  });
}
function Ex_(e, t) {
  if (!(t.status === void 0 || t.status === "needsAuth" || t.status === "error")) return {
    id: e,
    status: t.status,
    isConnected: t.isConnected === !0
  };
}
function Ix_(e) {
  const t = new Map();
  if (Date.now() - e.fetchedAtMs >= gNh) return t;
  for (const n of e.statuses ?? []) typeof n?.id != "number" || n.status === void 0 || t.set(n.id, {
    status: n.status,
    isConnected: n.isConnected === !0
  });
  return t;
}
function xx_(e, t) {
  const n = pNh(t);
  if (n === void 0) return;
  const i = e.get(n, -1);
  if (i) try {
    const r = JSON.parse(i);
    return r.servers === void 0 || typeof r.fetchedAtMs != "number" || !Number.isFinite(r.fetchedAtMs) ? void 0 : {
      servers: IVi.fromJson(r.servers, {
        ignoreUnknownFields: !0
      }).servers,
      statusByServerId: Ix_(r),
      pluginBrandLogoByPluginId: new Map(Object.entries(r.pluginBrandLogos ?? {}))
    };
  } catch {
    return;
  }
}
function Ax_(e, t, n) {
  const i = pNh(t);
  if (i !== void 0) try {
    const r = [];
    for (const [o, a] of n.statusByServerId) {
      const c = Ex_(o, a);
      c !== void 0 && r.push(c);
    }
    const s = {
      fetchedAtMs: Date.now(),
      servers: new IVi({
        servers: n.servers.map(Tx_)
      }).toJson(),
      statuses: r,
      pluginBrandLogos: Object.fromEntries(n.pluginBrandLogoByPluginId)
    };
    e.store(i, JSON.stringify(s), -1, 1);
  } catch {}
}
var tMo,
  mNh,
  Rx_,
  gNh,
  Mx_ = W({
    "cloudMcpServerCache.js"() {
      "use strict";

      I(), $u(), Gko(), ezt(), tMo = "glass.cloudMcpServers.", mNh = "v1", Rx_ = `${g1t}${tMo}`, gNh = 1440 * 60 * 1e3;
    }
  });
function fNh(e) {
  const t = e.authId?.trim();
  if (!t) return;
  const n = Fjt(e.repoUrl);
  if (n.length !== 0) return HBn(`${nMo}${yNh}.${encodeURIComponent(n)}`, t);
}
function vNh(e) {
  if (Array.isArray(e)) return e.filter(t => typeof t == "string");
}
function _Nh(e) {
  if (Array.isArray(e)) return e.filter(t => typeof t == "object" && t !== null && typeof t.name == "string");
}
function Dx_(e) {
  return typeof e == "string" ? e : void 0;
}
function bNh(e, t) {
  const n = fNh(t);
  if (n === void 0) return;
  const i = e.get(n, -1);
  if (i) try {
    const r = JSON.parse(i);
    if (typeof r.fetchedAtMs != "number" || !Number.isFinite(r.fetchedAtMs)) return;
    const s = vNh(r.skillNames),
      o = vNh(r.commandNames);
    return s === void 0 || o === void 0 ? void 0 : {
      fetchedAtMs: r.fetchedAtMs,
      gitRef: Dx_(r.gitRef),
      skillNames: s,
      commandNames: o,
      skills: _Nh(r.skills),
      commands: _Nh(r.commands)
    };
  } catch {
    return;
  }
}
function Px_(e, t, n) {
  const i = fNh(t);
  if (i !== void 0) try {
    const r = {
      fetchedAtMs: Date.now(),
      gitRef: n.gitRef,
      skillNames: n.skillNames,
      commandNames: n.commandNames,
      skills: n.skills?.map(s => ({
        name: s.name,
        description: s.description,
        displayName: s.displayName,
        icon: s.icon,
        color: s.color,
        sourcePath: s.sourcePath
      })),
      commands: n.commands?.map(s => ({
        name: s.name,
        description: s.description
      }))
    };
    e.store(i, JSON.stringify(r), -1, 1);
  } catch {}
}
var nMo,
  yNh,
  Lx_,
  Nx_ = W({
    "repoSlashInventoryCache.js"() {
      "use strict";

      I(), Q8e(), Gko(), ezt(), nMo = "glass.repoSlashInventory.", yNh = "v2", Lx_ = `${g1t}${nMo}`;
    }
  });
function SNh(e, t) {
  if (!t.ok) throw Ynr.fromResponse(e, t);
}
function kNh(e, {
  defaultDelayMs: t,
  nowMs: n
}) {
  const i = rMo.get(e);
  return i !== void 0 ? Math.max(0, i - n) : (rMo.set(e, n + t), t);
}
function iMo(e, t) {
  const n = t.nowMs ?? Date.now(),
    i = t.defaultDelayMs;
  if (e instanceof Ynr) return e.status !== 429 ? void 0 : e.retryAtMs !== void 0 ? Math.max(0, e.retryAtMs - n) : kNh(e, {
    defaultDelayMs: i,
    nowMs: n
  });
  if (yqt(e)) return M7e(e, n) ?? kNh(e, {
    defaultDelayMs: i,
    nowMs: n
  });
}
var Ynr,
  rMo,
  sMo = W({
    "requestHelpers.js"() {
      "use strict";

      I(), Bv(), Ynr = class rZm extends Error {
        constructor(t, n, i) {
          super(`${t} failed with HTTP ${n}`), this.operation = t, this.status = n, this.retryAtMs = i, this.name = "HttpResponseError";
        }
        static fromResponse(t, n, i = Date.now()) {
          const r = qmh(n.headers.get("retry-after"), i);
          return new rZm(t, n.status, r === void 0 ? void 0 : i + r);
        }
      }, rMo = new WeakMap();
    }
  });
function wNh(e, t) {
  return t === void 0 ? e : (t.throwIfAborted(), new Promise((n, i) => {
    let r = !1;
    const s = a => {
        r || (r = !0, t.removeEventListener("abort", o), a());
      },
      o = () => s(() => i(t.reason));
    t.addEventListener("abort", o, {
      once: !0
    }), e.then(a => s(() => n(a)), a => s(() => i(a)));
  }));
}
function CNh(e, t) {
  e.abort(RCe(t));
}