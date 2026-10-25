function $Jk({
  currentItems: t,
  partialItems: e
}) {
  const n = new Map();
  for (const r of t) n.set(Qxf(r), r);
  for (const r of e) n.set(Qxf(r), r);
  const i = [...n.values()];
  return [...i.filter(r => r.type === "skill"), ...i.filter(r => r.type === "command"), ...i.filter(r => r.type === "subagent"), ...i.filter(r => r.type !== "skill" && r.type !== "command" && r.type !== "subagent")];
}
function HJk(t, e) {
  return xfl(t, e);
}
function xfl(t, e) {
  if (t === e || typeof t == "function" && typeof e == "function") return !0;
  if (t == null || e === null || e === void 0 || typeof t != typeof e || typeof t != "object") return !1;
  if (Array.isArray(t) || Array.isArray(e)) return !Array.isArray(t) || !Array.isArray(e) || t.length !== e.length ? !1 : t.every((r, s) => xfl(r, e[s]));
  const n = Object.keys(t).filter(r => r !== "lastUsedTime").sort(),
    i = Object.keys(e).filter(r => r !== "lastUsedTime").sort();
  return n.length !== i.length || n.some((r, s) => r !== i[s]) ? !1 : n.every(r => xfl(t[r], e[r]));
}
var Mus,
  WAi,
  Zxf,
  Afl,
  Rfl,
  Pfl,
  Mfl,
  Jxf,
  Dfl,
  GAi,
  Nfl = L({
    "localAgentEnvironment.js"() {
      "use strict";

      E(), Ve(), sp(), Sn(), fs(), ds(), kc(), er(), jm(), wr(), qx(), Rt(), zo(), uKt(), TRn(), vfl(), kie(), yR(), xw(), Nze(), Ss(), UAi(), MAi(), EJ(), Rs(), gze(), au(), I2(), WPe(), rp(), Ug(), Tus(), cJk(), j1(), rRn(), i1f(), AEt(), ao(), Bh(), If(), gL(), Fxf(), MJk(), Mus = "slashMenuItems/", WAi = `${Mus}v7/`, Zxf = 10080 * 60 * 1e3, Afl = 1e6, Rfl = "\0slash-menu-oversized", Pfl = new Map(), Mfl = "agentEnvironment.slashMenuItems.", Jxf = `${QVt}${Mfl}`, Dfl = !1, GAi = class extends at {
        constructor(t, e) {
          super(), this._workspaceRef = t, this._mcpServersRebuildQueued = !1, this._slashMenuRefresh = new Exf(j => this._doFetchAndSetSlashMenu(j)), this._register({
            dispose: () => this._workspaceRef?.dispose()
          }), this._includeCloudOnlyGlobalCommands = e.includeCloudOnlyGlobalCommands ?? !1, this._targetEnvironment = e.targetEnvironment, this._agentKind = e.agentKind;
          const n = this._workspaceRef;
          if (!n) throw new Error("LocalAgentEnvironment requires a workspace reference");
          const {
            cursorCommandsService: i,
            cursorRulesService: r,
            pluginsProviderService: s,
            subagentsService: o,
            mcpService: a,
            mcpWellKnownDetectionService: l,
            hostedMcpPlacementService: c,
            cursorAuthenticationService: u,
            cloudMcpOAuthLoopbackService: d,
            productService: h,
            openerService: p,
            metricsService: f,
            analyticsService: g,
            structuredLogService: _,
            fileService: b,
            workspaceContextService: y,
            workspaceMetadataService: S,
            remoteAgentService: k,
            commandService: w,
            workbenchEnvironmentService: T,
            gitContextService: I,
            scmService: A,
            storageService: P,
            workspaceTrustManagementService: M
          } = n.object.instantiationService.invokeFunction(j => ({
            cursorCommandsService: j.get(TV),
            cursorRulesService: j.get(SR),
            pluginsProviderService: j.get(Gx),
            subagentsService: j.get(YPe),
            mcpService: j.get(Iw),
            mcpWellKnownDetectionService: j.get(qCe),
            hostedMcpPlacementService: j.get(XCe),
            cursorAuthenticationService: j.get(ts),
            cloudMcpOAuthLoopbackService: j.get(k4e),
            productService: j.get(_c),
            openerService: j.get(oc),
            metricsService: j.get(Mh),
            analyticsService: j.get(Zr),
            structuredLogService: j.get(qh),
            fileService: j.get(Vr),
            workspaceContextService: j.get(kr),
            workspaceMetadataService: j.get(tg),
            remoteAgentService: j.get(Fh),
            commandService: j.get(sr),
            workbenchEnvironmentService: j.get(cs),
            gitContextService: j.get(ob),
            scmService: j.get(OC),
            storageService: j.get(yi),
            workspaceTrustManagementService: j.get(NM)
          }));
          this._cursorCommandsService = i, this._cursorRulesService = r, this._pluginsProviderService = s, this._subagentsService = o, this._mcpService = a, this._mcpWellKnownDetectionService = l, this._hostedMcpPlacementService = c, this._hostedMcpLoginServices = {
            cursorAuthenticationService: u,
            cloudMcpOAuthLoopbackService: d,
            openerService: p,
            productService: h
          }, this._openerService = p, this._metricsService = f, this._sourceHydrationObserver = sJk(j => {
            oJk({
              event: j,
              metricsService: this._metricsService,
              agentKind: this._agentKind
            });
          }), this._analyticsService = g, this._structuredLogService = _, this._fileService = b, this._workspaceContextService = y, this._workspaceMetadataService = S, this._remoteAgentService = k, this._commandService = w, this._isGlass = T.isGlass === !0, this._workspaceIdentifier = n.object.workspaceIdentifier, this._mentionsCapability = new yus(n.object), this._register(this._mentionsCapability), Dfl || (Dfl = !0, DJk(P));
          const N = OJk({
              includeCloudOnlyGlobalCommands: this._includeCloudOnlyGlobalCommands,
              targetEnvironment: this._targetEnvironment
            }),
            O = T.isGlass ? "glass" : "classic",
            U = `${WAi}${N}.${O}.` + n.object.workspaceIdentifier.id;
          this._customModeInventoryScope = U, this._slashMenuItems = new kpl([], {
            ...LJk(P, U),
            deserialize: jJk
          }), this.slashMenuItems = this._slashMenuItems, this._mcpServers = new aa(this._buildMcpServers()), this.mcpServers = this._mcpServers, this._register(this._mcpService.onSettingsChanged(() => {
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
          })), this._branchTracker = this._register(new Xxf(n.object.workspaceIdentifier, I, A, y, S, P, M, T.remoteAuthority)), this.defaultBranches = this._branchTracker.defaultBranches, this.branchOptionsByRepo = this._branchTracker.branchOptionsByRepo, this._register(this._cursorCommandsService.onDidChangeCommands(() => {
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
          })), this._register(b.onDidFilesChange(j => {
            if (!j.gotAdded() && !j.gotDeleted()) return;
            const $ = y.getWorkspace().folders;
            for (const H of $) if (j.affects(H.uri, 1, 2)) {
              this._mentionsCapability?.invalidateFileQueryCache();
              return;
            }
          })), this._fetchAndSetSlashMenu();
        }
        _buildMcpServers() {
          return qEf(this._mcpService, this._mcpWellKnownDetectionService, this._hostedMcpPlacementService);
        }
        _scheduleMcpServersRebuild() {
          this._mcpServersRebuildQueued || (this._mcpServersRebuildQueued = !0, queueMicrotask(() => {
            this._mcpServersRebuildQueued = !1, !this._store.isDisposed && this._setMcpServers(this._buildMcpServers());
          }));
        }
        _setMcpServers(t) {
          Jh(this._mcpServers.value, t) || (this._mcpServers.set(t), this._fetchAndSetSlashMenu());
        }
        _buildSlashMenuWorkspaceFolders() {
          const t = this._workspaceMetadataService.getMetadata(this._workspaceIdentifier)?.trackedGitRepos ?? [],
            e = this._remoteAgentService.getConnection() !== null;
          return this._workspaceContextService.getWorkspace().folders.map(n => {
            const i = zpe(iR(n.uri, !0, e)),
              r = this._fileService.hasCapability(n.uri, 1024);
            return {
              path: i,
              pathCaseSensitive: r,
              repoScopeId: _cs({
                folderPath: i,
                pathCaseSensitive: r,
                trackedRepos: t
              })
            };
          });
        }
        _fetchAndSetSlashMenu() {
          return this._slashMenuRefresh.refresh();
        }
        async _doFetchAndSetSlashMenu(t) {
          if (!this._workspaceRef) return;
          const e = this._resolveSlashMenuServices();
          try {
            const n = await Iwf({
              services: e,
              existingRuleIds: [],
              existingSubagentNames: [],
              supportsSkills: !0,
              supportsSubagents: !0,
              onSelectOption: () => {},
              includeCloudOnlyGlobalCommands: this._includeCloudOnlyGlobalCommands,
              workspaceFolders: this._buildSlashMenuWorkspaceFolders(),
              targetEnvironment: this._targetEnvironment,
              token: t,
              sourceHydration: this._sourceHydrationObserver,
              onPartialItems: s => {
                if (t.isCancellationRequested) return;
                const o = $Jk({
                  currentItems: this._slashMenuItems.value,
                  partialItems: s
                });
                this._slashMenuItems.setTransient(o);
              }
            });
            if (t.isCancellationRequested) return;
            HJk(this._slashMenuItems.value, n) || this._slashMenuItems.set(n);
            const i = sXk(n),
              r = Pfl.get(this._customModeInventoryScope);
            (r === void 0 || !Jh(r, i)) && (Pfl.set(this._customModeInventoryScope, i), this._analyticsService.trackEvent("custom_mode.inventory", i));
          } catch {}
        }
        workspaceFolderMentionPaths() {
          return new Set(this._workspaceContextService.getWorkspace().folders.flatMap(t => uxf(this._workspaceContextService, t)));
        }
        warmSlashMenuCache() {
          this._slashMenuItems.warm();
        }
        setBranchOptionsQuery(t, e) {
          this._branchTracker?.setQuery(t, e);
        }
        notifyBranchPickerOpened(t) {
          this._branchTracker?.notifyBranchPickerOpened(t);
        }
        primeBranchPicker(t) {
          this._branchTracker?.primeBranchPicker(t);
        }
        loadMoreBranchOptions(t) {
          return this._branchTracker?.loadMore(t) ?? Promise.resolve();
        }
        refreshBranchOptions(t) {
          return this._branchTracker?.refresh(t) ?? Promise.resolve();
        }
        recordBranchSelection(t, e) {
          this._branchTracker?.recordSelection(t, e);
        }
        applySelectionSideEffects(t, e) {
          switch (t.type) {
            case "skill":
              {
                const n = zRn(t.id, "skill-");
                this._cursorCommandsService.markAsRecentlyUsed("skill", n), e?.(n);
                break;
              }
            case "command":
              {
                const n = t.id.startsWith("command-") ? zRn(t.id, "command-") : zRn(t.id, "mcp-");
                this._cursorCommandsService.markAsRecentlyUsed("command", n);
                break;
              }
            case "subagent":
              {
                const n = zRn(t.id, "subagent-");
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
                const n = t.type;
                break;
              }
          }
        }
        applySkillSelectionSideEffects(t, e) {
          const n = zRn(t, "skill-");
          this._cursorCommandsService.markAsRecentlyUsed("skill", n), e?.(n);
        }
        async getMentionItems(t, e, n) {
          return this._mentionsCapability?.getMentionItems({
            query: t,
            cancellationToken: e,
            strategy: n?.strategy,
            scope: n?.scope,
            onAuthoritativePartial: n?.onAuthoritativePartial
          }) ?? Promise.resolve([]);
        }
        async resolvePastChatFirstPrompt(t) {
          return this._mentionsCapability?.getPastChatFirstPromptSnippet(st.revive(t)) ?? Promise.resolve(void 0);
        }
        async resolvePastChatTranscript(t) {
          return (await this._mentionsCapability?.resolvePastChatTranscript(t))?.toJSON();
        }
        toggleMcpServer(t, e) {
          const n = this._mcpService.allServers().find(i => i.identifier === t);
          n && this._mcpService.setServerEnabled(n, e);
        }
        _hostedMcpRowFor(t) {
          const e = this._mcpService.allServers().find(n => n.identifier === t || n.name === t);
          return e === void 0 ? void 0 : this._hostedMcpPlacementService.serverPlacedRowFor(rus(e));
        }
        async connectMcpServer(t) {
          const e = this._hostedMcpRowFor(t.serverId);
          return e !== void 0 ? (this._metricsService.increment({
            stat: "mcp.login_click",
            tags: {
              source: "glass_plus_menu",
              placement: "server"
            }
          }), UQk({
            row: e,
            services: this._hostedMcpLoginServices,
            placementService: this._hostedMcpPlacementService,
            abortSignal: t.abortSignal,
            onStateUpdate: t.onStateUpdate
          })) : BAi({
            serverIdentifier: t.serverId,
            mcpService: this._mcpService,
            openerService: this._openerService,
            metricsService: this._metricsService,
            analyticsService: this._analyticsService,
            structuredLogService: this._structuredLogService,
            metricsSource: "glass_plus_menu",
            analyticsLocation: "composer",
            logSource: "glass_plus_menu",
            abortSignal: t.abortSignal,
            onStateUpdate: t.onStateUpdate
          });
        }
        async runMcpServerAttentionAction(t) {
          if (t.kind === "retry") {
            if (this._hostedMcpRowFor(t.serverId) === void 0) throw new Error(`Unsupported local MCP action: ${t.kind}`);
            await this._hostedMcpPlacementService.refresh("plus_menu_retry", {
              force: !0
            });
            return;
          }
          const e = this._workspaceRef;
          if (!e) throw new Error("Cannot show MCP output for a disposed local environment");
          const n = this._mcpService.allServers().find(i => i.identifier === t.serverId);
          if (!n) throw new Error(`MCP server not found: ${t.serverId}`);
          await Cfl({
            server: n,
            mcpService: this._mcpService,
            instantiationService: e.object.instantiationService,
            commandService: this._commandService,
            isGlass: this._isGlass,
            workspaceId: this._workspaceIdentifier.id,
            glassRevealAsTab: !0
          });
        }
        _resolveSlashMenuServices() {
          const t = this._workspaceRef;
          if (!t) throw new Error("Cannot resolve slash menu services for disposed LocalAgentEnvironment");
          return t.object.instantiationService.invokeFunction(e => {
            const n = e.get(TV),
              i = e.get(SR),
              r = e.get(Gx),
              s = e.get(YPe),
              o = e.get(Iw);
            return {
              cursorCommandsService: {
                getCommands: a => n.getCommands(a),
                getRecentlyUsedGlobalOrder: () => n.getRecentlyUsedGlobalOrder(),
                getCommandMetadata: a => n.getCommandMetadata(a)
              },
              cursorRulesService: {
                getAllRules: (a, l) => i.getAllRules(a, {
                  ...l,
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
                displayName: l
              }) => {
                const c = this._mcpServers.value,
                  u = a === void 0 ? void 0 : c.find(f => f.pluginId === a),
                  d = l.toLowerCase(),
                  h = u ? [] : c.filter(f => f.name.toLowerCase() === d),
                  p = u ?? (h.length === 1 ? h[0] : void 0);
                return p !== void 0 ? p.iconSrc : this._mcpWellKnownDetectionService.getServerIcon(l);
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
function Dus(t, e) {
  const n = t.marketplace?.name;
  return e.filter(i => i.pluginName !== t.name ? !1 : !n || n === "cursor-public" ? !i.marketplace || i.marketplace === "cursor-public" : i.marketplace === n);
}
function WJk(t) {
  const e = t.marketplace?.name;
  return {
    pluginName: t.name,
    marketplace: e && e !== "cursor-public" ? e : void 0
  };
}
function Nus(t, e, n) {
  for (const i of Dus(t, e)) {
    const r = n[i.identifier];
    if (r?.type === "needsAuth" && r.authorizationUrl) return i.identifier;
  }
}
function eAf(t, e, n, i, r) {
  const o = Dus(e, n).find(l => l.name === t);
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
function tAf(t, e, n) {
  const i = Dus(t, e);
  return i.length === 0 ? !1 : i.every(r => n[r.identifier]?.type === "connected");
}
async function nAf(t) {
  const {
    mcpService: e,
    openerService: n,
    analyticsService: i,
    serverIdentifier: r,
    timeoutMs: s = 3e4
  } = t;
  let o,
    a,
    l = !1,
    c = !1,
    u = !1;
  const d = h => {
    l || (l = !0, u = !0, n.open(h, {
      openExternal: !0,
      skipValidation: !0
    }), FAi({
      analyticsService: i,
      mcpService: e,
      serverIdentifier: r,
      eventName: "marketplace.plugin_auth_started",
      location: Lfl
    }), c = !0);
  };
  return new Promise(h => {
    let p = !1;
    const f = g => {
      p || (p = !0, a !== void 0 && Ut.clearTimeout(a), o?.dispose(), o = void 0, h(g));
    };
    a = Ut.setTimeout(() => f("timeout"), s), o = e.onDidChangeServerStatus(({
      identifier: g,
      status: _
    }) => {
      g === r && (_.type === "needsAuth" && _.authorizationUrl ? d(_.authorizationUrl) : _.type === "initializing" ? u = !0 : _.type === "connected" ? (c && FAi({
        analyticsService: i,
        mcpService: e,
        serverIdentifier: r,
        eventName: "marketplace.plugin_auth_succeeded",
        location: Lfl
      }), f("connected")) : _.type === "error" && c ? (u = !0, f("failed")) : _.type === "disconnected" && u && f("failed"));
    }), (async () => {
      try {
        await e.clearServerOAuthState(r, "authenticate", void 0, {
          notifySharedStateChange: !1
        }), await e.reloadClient(r, "authenticate");
        const g = e.statusCache()[r];
        if (g?.type === "connected") {
          f("connected");
          return;
        }
        g?.type === "needsAuth" && g.authorizationUrl && d(g.authorizationUrl);
      } catch {
        f("failed");
      }
    })();
  });
}
function iAf(t) {
  return t ? t.type !== "initializing" : !1;
}
function GJk(t) {
  const {
    identifiers: e,
    mcpService: n,
    timeoutMs: i = Ofl
  } = t;
  if (e.length === 0) return Promise.resolve();
  const r = n.statusCache();
  return e.every(s => iAf(r[s])) ? Promise.resolve() : new Promise(s => {
    let o, a;
    const l = () => {
      a !== void 0 && (Ut.clearTimeout(a), a = void 0), o?.dispose(), o = void 0, s();
    };
    a = Ut.setTimeout(l, i), o = n.onDidChangeServerStatus(() => {
      const c = n.statusCache();
      e.every(u => iAf(c[u])) && l();
    });
  });
}
async function rAf(t) {
  const {
      plugin: e,
      pluginsProviderService: n,
      mcpService: i,
      openerService: r,
      analyticsService: s,
      settleTimeoutMs: o
    } = t,
    a = await n.getPluginMcpServers(),
    l = Dus(e, a);
  if (l.length === 0) return;
  await Promise.all(l.map(d => i.reloadClient(d.identifier, "authenticate").catch(() => {}))), await GJk({
    identifiers: l.map(d => d.identifier),
    mcpService: i,
    timeoutMs: o ?? Ofl
  });
  const c = Nus(e, a, i.statusCache());
  if (!c) return;
  const u = i.statusCache()[c];
  u?.type !== "needsAuth" || !u.authorizationUrl || (r.open(u.authorizationUrl, {
    openExternal: !0,
    skipValidation: !0
  }), FAi({
    analyticsService: s,
    mcpService: i,
    serverIdentifier: c,
    eventName: "marketplace.plugin_auth_started",
    location: sAf
  }));
}
var Lfl,
  Ofl,
  sAf,
  qAi = L({
    "marketplaceCardMcpAuth.js"() {
      "use strict";

      E(), Ns(), yxf(), Lfl = "marketplace_card", Ofl = 5e3, sAf = "install_modal";
    }
  });
function oAf(t) {
  return (t ?? []).filter(e => e.status === "approved" && e.mcpServers.length > 0);
}
async function qJk(t, e) {
  const i = (await t.getTeams(e ? {
      signal: e
    } : void 0)).map(a => ({
      id: a.id,
      name: a.name,
      isAdmin: a.role === k2.OWNER || a.role === k2.FREE_OWNER
    })),
    r = await t.dashboardClient(),
    s = await Promise.all(i.map(async a => {
      try {
        const l = await r.getMcpConfig({
          teamScope: !0,
          teamId: a.id,
          redactSecrets: !0
        }, e ? {
          signal: e
        } : void 0);
        return {
          teamId: a.id,
          configJson: l.configJson ?? ""
        };
      } catch {
        return;
      }
    })),
    o = new Map();
  for (const a of s) if (a !== void 0) try {
    const l = JSON.parse(a.configJson);
    if (typeof l != "object" || l === null || !("mcpServers" in l) || typeof l.mcpServers != "object" || l.mcpServers === null) continue;
    for (const c of Object.keys(l.mcpServers)) {
      const u = c.trim().toLowerCase();
      if (u.length === 0) continue;
      const d = o.get(u);
      o.set(u, d !== void 0 && d !== a.teamId ? null : a.teamId);
    }
  } catch {
    continue;
  }
  return {
    teams: i,
    teamServerIdsByName: new Map(Array.from(o.entries()).filter(a => a[1] !== null))
  };
}
async function zJk(t, e) {
  const i = await (await t.dashboardClient()).listMarketplaces({}, e ? {
    signal: e
  } : void 0);
  return [{
    id: Bfl,
    name: lAf,
    displayName: "Default",
    isDefault: !0
  }, ...i.marketplaces.filter(r => r.isDefault !== !0).map(r => ({
    id: String(r.id),
    name: r.name,
    displayName: r.displayName,
    isDefault: r.isDefault
  }))];
}
function VJk(t) {
  return [...t].sort((e, n) => {
    const i = e.name.toLowerCase(),
      r = n.name.toLowerCase();
    return i.localeCompare(r);
  });
}
function llt(t, e) {
  return e ? ctt : UNo(t);
}
function Ffl(t) {
  return {
    id: t.id,
    name: t.name,
    isTeamServer: t.isTeamServer,
    enabled: t.enabled,
    type: t.type.toLowerCase() === "stdio" ? "stdio" : "streamableHttp",
    command: t.command ?? void 0,
    args: t.args ?? void 0,
    url: t.url ?? void 0,
    userHasAccessToken: t.userHasAccessToken,
    disabledByTeamAdminPolicy: t.disabledByTeamAdminPolicy === !0,
    pluginId: t.pluginId !== void 0 && t.pluginId !== null ? String(t.pluginId) : void 0,
    accounts: (t.accounts ?? []).map(e => ({
      accountKey: e.accountKey,
      userHasAccessToken: e.userHasAccessToken
    }))
  };
}
function aAf(t) {
  const e = [{
    id: "user",
    label: "Myself",
    scope: "user"
  }];
  for (const n of t) n.isAdmin && e.push({
    id: `team:${n.id}`,
    label: `Team (${n.name})`,
    scope: "team",
    teamId: n.id
  });
  return e;
}
function KJk(t, e) {
  if (t.isTeamServer) return e.get(t.name.toLowerCase());
}
function YJk(t, e, n) {
  if (!t.isTeamServer) return e.find(r => r.scope === "user");
  const i = KJk(t, n);
  if (i !== void 0) return e.find(r => r.scope === "team" && r.teamId === i);
}
function XJk(t) {
  return {
    teamScope: t.scope === "team",
    ...(t.teamId !== void 0 ? {
      teamId: t.teamId
    } : {})
  };
}
function QJk(t, e, n) {
  return t.map(i => {
    const r = YJk(i, e, n);
    if (r) return {
      name: i.name,
      scopeOptionId: r.id
    };
  }).filter(i => i !== void 0);
}
function ZJk(t) {
  const e = n => {
    if (n?.aborted) throw n.reason ?? xde("Marketplace fetch aborted");
  };
  return {
    getUserEmail: async () => {
      try {
        return (await t.cursorAuthenticationService.getEmailAndSignUpType()).email ?? void 0;
      } catch {
        return;
      }
    },
    fetchMarketplacePlugins: async n => {
      const i = await t.cursorAuthenticationService.dashboardClient();
      e(n);
      const r = await i.listMarketplacePlugins({
        excludeCloudAgentPlugins: !0
      }, n ? {
        signal: n
      } : void 0);
      e(n);
      const s = await i.listMarketplaces({}, n ? {
        signal: n
      } : void 0);
      e(n);
      const o = await Promise.all([...s.marketplaces].map(async l => (await i.listMarketplacePlugins({
        marketplaceId: l.id,
        excludeCloudAgentPlugins: !0
      }, n ? {
        signal: n
      } : void 0)).plugins));
      e(n);
      const a = new Map();
      for (const l of [r.plugins, ...o]) for (const c of oAf(l.map(xF))) a.set(c.id, c);
      return Array.from(a.values());
    },
    fetchPluginMcpConfig: async n => {
      const r = await (await t.cursorAuthenticationService.dashboardClient()).getPluginMcpConfig({
        pluginId: BigInt(n)
      });
      return {
        configJson: r.configJson ?? void 0,
        commitSha: r.commitSha ?? void 0
      };
    },
    authenticatePluginAfterSave: async n => {
      try {
        await rAf({
          plugin: n,
          pluginsProviderService: t.pluginsProviderService,
          mcpService: t.mcpService,
          openerService: t.openerService,
          analyticsService: t.analyticsService
        });
      } catch {
        t.notificationService.error(`Could not start authentication for ${n.displayName}.`);
      }
    }
  };
}
var Bfl,
  lAf,
  zAi = L({
    "settingsCloudMcpHelpers.js"() {
      "use strict";

      E(), Mu(), _a(), bi(), jbe(), qAi(), Bfl = "__team_default__", lAf = "__DEFAULT__";
    }
  });
function cAf(t) {
  const e = t.authId?.trim();
  if (!e) return;
  const n = t.teamId !== void 0 ? `t${t.teamId}` : "personal";
  return KTt(`${Ufl}${uAf}.${n}`, e);
}
function JJk(t) {
  return new qWa({
    id: t.id,
    name: t.name,
    isTeamServer: t.isTeamServer,
    enabled: t.enabled,
    type: t.type,
    url: t.url,
    pluginId: t.pluginId
  });
}
function ee0(t, e) {
  if (!(e.status === void 0 || e.status === "needsAuth" || e.status === "error")) return {
    id: t,
    status: e.status,
    isConnected: e.isConnected === !0
  };
}
function te0(t) {
  const e = new Map();
  if (Date.now() - t.fetchedAtMs >= hAf) return e;
  for (const n of t.statuses ?? []) typeof n?.id != "number" || n.status === void 0 || e.set(n.id, {
    status: n.status,
    isConnected: n.isConnected === !0
  });
  return e;
}
function ne0(t, e) {
  const n = cAf(e);
  if (n === void 0) return;
  const i = t.get(n, -1);
  if (i) try {
    const r = JSON.parse(i);
    return r.servers === void 0 || typeof r.fetchedAtMs != "number" || !Number.isFinite(r.fetchedAtMs) ? void 0 : {
      servers: xZr.fromJson(r.servers, {
        ignoreUnknownFields: !0
      }).servers,
      statusByServerId: te0(r),
      pluginBrandLogoByPluginId: new Map(Object.entries(r.pluginBrandLogos ?? {}))
    };
  } catch {
    return;
  }
}
function ie0(t, e, n) {
  const i = cAf(e);
  if (i !== void 0) try {
    const r = [];
    for (const [o, a] of n.statusByServerId) {
      const l = ee0(o, a);
      l !== void 0 && r.push(l);
    }
    const s = {
      fetchedAtMs: Date.now(),
      servers: new xZr({
        servers: n.servers.map(JJk)
      }).toJson(),
      statuses: r,
      pluginBrandLogos: Object.fromEntries(n.pluginBrandLogoByPluginId)
    };
    t.store(i, JSON.stringify(s), -1, 1);
  } catch {}
}
var Ufl,
  uAf,
  dAf,
  hAf,
  pAf = L({
    "cloudMcpServerCache.js"() {
      "use strict";

      E(), Mu(), yVt(), rRn(), Ufl = "glass.cloudMcpServers.", uAf = "v1", dAf = `${QVt}${Ufl}`, hAf = 1440 * 60 * 1e3;
    }
  });
function mAf(t) {
  const e = t.authId?.trim();
  if (!e) return;
  const n = EM(t.repoUrl);
  if (n.length !== 0) return KTt(`${jfl}${_Af}.${encodeURIComponent(n)}`, e);
}
function fAf(t) {
  if (Array.isArray(t)) return t.filter(e => typeof e == "string");
}
function gAf(t) {
  if (Array.isArray(t)) return t.filter(e => typeof e == "object" && e !== null && typeof e.name == "string");
}
function re0(t) {
  return typeof t == "string" ? t : void 0;
}
function vAf(t, e) {
  const n = mAf(e);
  if (n === void 0) return;
  const i = t.get(n, -1);
  if (i) try {
    const r = JSON.parse(i);
    if (typeof r.fetchedAtMs != "number" || !Number.isFinite(r.fetchedAtMs)) return;
    const s = fAf(r.skillNames),
      o = fAf(r.commandNames);
    return s === void 0 || o === void 0 ? void 0 : {
      fetchedAtMs: r.fetchedAtMs,
      gitRef: re0(r.gitRef),
      skillNames: s,
      commandNames: o,
      skills: gAf(r.skills),
      commands: gAf(r.commands)
    };
  } catch {
    return;
  }
}
function se0(t, e, n) {
  const i = mAf(e);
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
    t.store(i, JSON.stringify(r), -1, 1);
  } catch {}
}
var jfl,
  _Af,
  bAf,
  yAf = L({
    "repoSlashInventoryCache.js"() {
      "use strict";

      E(), Mqe(), yVt(), rRn(), jfl = "glass.repoSlashInventory.", _Af = "v2", bAf = `${QVt}${jfl}`;
    }
  });
function SAf(t, e) {
  if (!e.ok) throw Lus.fromResponse(t, e);
}
function kAf(t, {
  defaultDelayMs: e,
  nowMs: n
}) {
  const i = Hfl.get(t);
  return i !== void 0 ? Math.max(0, i - n) : (Hfl.set(t, n + e), e);
}
function $fl(t, e) {
  const n = e.nowMs ?? Date.now(),
    i = e.defaultDelayMs;
  if (t instanceof Lus) return t.status !== 429 ? void 0 : t.retryAtMs !== void 0 ? Math.max(0, t.retryAtMs - n) : kAf(t, {
    defaultDelayMs: i,
    nowMs: n
  });
  if (Cat(t)) return Jqe(t, n) ?? kAf(t, {
    defaultDelayMs: i,
    nowMs: n
  });
}
var Lus,
  Hfl,
  Wfl = L({
    "requestHelpers.js"() {
      "use strict";

      E(), pf(), Lus = class Mdy extends Error {
        constructor(e, n, i) {
          super(`${e} failed with HTTP ${n}`), this.operation = e, this.status = n, this.retryAtMs = i, this.name = "HttpResponseError";
        }
        static fromResponse(e, n, i = Date.now()) {
          const r = zaf(n.headers.get("retry-after"), i);
          return new Mdy(e, n.status, r === void 0 ? void 0 : i + r);
        }
      }, Hfl = new WeakMap();
    }
  });
function wAf(t, e) {
  return e === void 0 ? t : (e.throwIfAborted(), new Promise((n, i) => {
    let r = !1;
    const s = a => {
        r || (r = !0, e.removeEventListener("abort", o), a());
      },
      o = () => s(() => i(e.reason));
    e.addEventListener("abort", o, {
      once: !0
    }), t.then(a => s(() => n(a)), a => s(() => i(a)));
  }));
}
function CAf(t, e) {
  t.abort(xde(e));
}