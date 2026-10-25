class GI {
      constructor(e) {
        this.context = e, this.changeListeners = new Set(), this.providerClientKeys = new Set(), this.mcpManager = function () {
          if (!f_) throw new Error("MCP commands not initialized — call initializeMcpCommands first");
          return f_;
        }(), this.previousManagerClients = new Map(Object.entries(this.mcpManager.getClients()));
        const r = this.mcpManager.onDidChange(() => {
          this.onManagerClientsChanged();
        });
        this.context.subscriptions.push({
          dispose: r
        }), this.initializeMcpProviders(), this.context.subscriptions.push(t.cursor.onDidChangeMcpLease(e => {
          const t = function (e) {
            return void 0 === e ? {
              serverIdentifiers: void 0,
              reason: VI.Unknown
            } : {
              serverIdentifiers: e.serverIdentifiers ? [...e.serverIdentifiers] : void 0,
              reason: e.reason
            };
          }(e);
          (function (e) {
            return e.reason === VI.Providers && void 0 === e.serverIdentifiers;
          })(t) || this.fireDidChange(t);
        })), this.context.subscriptions.push(t.cursor.onDidRegisterMcpProvider(e => {
          this.registerMcpProvider(e).then(t => {
            t && this.fireDidChange({
              serverIdentifiers: [e.id],
              reason: VI.Providers
            });
          });
        })), this.context.subscriptions.push(t.cursor.onDidUnregisterMcpProvider(e => {
          p.info(`[McpLease] Removing client ${e}, reason: mcp_provider_unregistered`), this.mcpManager.deleteClient(e), this.providerClientKeys.delete(e), this.fireDidChange({
            serverIdentifiers: [e],
            reason: VI.Providers
          });
        }));
      }
      onDidChange(e) {
        return this.changeListeners.add(e), {
          dispose: async () => {
            this.changeListeners.delete(e);
          }
        };
      }
      fireDidChange(e) {
        for (const t of this.changeListeners) try {
          t(e);
        } catch (e) {
          p.error(`Error in MCP change listener: ${e instanceof Error ? e.message : String(e)}`, e instanceof Error ? e : void 0);
        }
      }
      onManagerClientsChanged() {
        const e = new Map(Object.entries(this.mcpManager.getClients())),
          t = [],
          r = new Set();
        for (const n of this.previousManagerClients.keys()) r.add(n), this.providerClientKeys.has(n) || this.previousManagerClients.get(n) !== e.get(n) && t.push(n);
        for (const n of e.keys()) r.has(n) || this.providerClientKeys.has(n) || this.previousManagerClients.get(n) !== e.get(n) && t.push(n);
        this.previousManagerClients = e, t.length > 0 && this.fireDidChange({
          serverIdentifiers: t,
          reason: VI.Unknown
        });
      }
      async getClients(e) {
        return this.mcpManager.getClients();
      }
      async getClient(e, t) {
        return this.mcpManager.getClient(t);
      }
      async getInstructions(e) {
        return this.mcpManager.getInstructions(e);
      }
      async getToolsForServers(e, r) {
        if (0 === r.length) return [];
        const n = WI(await t.cursor.getMcpToolEnablementPolicy()),
          s = new Set(n.enabledServerIds),
          o = new Set(r),
          i = await this.getClients(e),
          a = Object.fromEntries(Object.entries(i).filter(([e]) => o.has(e) && s.has(e)));
        return (await Promise.all(Object.entries(a).map(([t, r]) => r.getTools(e).then(e => e.map(e => ({
          ...e,
          clientKey: t,
          providerIdentifier: r.serverName,
          toolName: e.name,
          ...(this.providerClientKeys.has(t) ? {
            source: "internal"
          } : {})
        }))).catch(() => [])))).flat().filter(e => HI({
          policy: n,
          serverIdentifier: e.clientKey,
          toolName: e.name,
          annotations: e.annotations
        }));
      }
      async initializeMcpProviders() {
        try {
          const e = await t.cursor.getAllMcpProviders(),
            r = (await Promise.allSettled(e.map(async e => (await this.registerMcpProvider(e)) ? e.id : void 0))).filter(e => "fulfilled" === e.status).map(e => e.value).filter(e => void 0 !== e);
          r.length > 0 && this.fireDidChange({
            serverIdentifiers: r,
            reason: VI.Providers
          });
        } catch (e) {
          p.error("Failed to initialize MCP providers:", e instanceof Error ? e : void 0);
        }
      }
      async registerMcpProvider(e) {
        try {
          return await this.registerMcpProviderToManager(this.mcpManager, e), !0;
        } catch (t) {
          return p.error(`Failed to register MCP provider ${e.id}: ${t instanceof Error ? t.message : String(t)}`, t instanceof Error ? t : void 0), !1;
        }
      }
      async registerMcpProviderToManager(e, t) {
        this.providerClientKeys.add(t.id), e.setClient(t.id, function (e) {
          let t;
          const r = async () => {
            if (void 0 !== t) return t;
            const r = e.listOfferings();
            t = r;
            try {
              return await r;
            } finally {
              t === r && (t = void 0);
            }
          };
          return {
            getState: async e => ({
              kind: "ready"
            }),
            getTools: async e => {
              const t = await r();
              return t?.tools ? t.tools.map(e => ({
                name: e.name,
                description: e.description,
                inputSchema: JSON.parse(e.parameters),
                _meta: e._meta
              })) : [];
            },
            callTool: async (t, r, n, s, o) => {
              const i = t.get(Yy);
              return e.callTool(r, n, {
                toolCallId: s,
                conversationId: i?.conversationId,
                composerId: i?.composerId
              });
            },
            getInstructions: async t => e.instructions,
            listResources: async e => {
              const t = await r();
              return t?.resources ? {
                resources: t.resources
              } : {
                resources: []
              };
            },
            readResource: async (e, t) => ({
              contents: []
            }),
            listPrompts: async e => {
              const t = await r();
              return t?.prompts ? t.prompts.map(e => {
                let t = [];
                if (e.parameters) {
                  const r = JSON.parse(e.parameters),
                    n = ZI.safeParse(r);
                  if (n.success && n.data.properties) {
                    const e = new Set(n.data.required ?? []);
                    t = Object.entries(n.data.properties).map(([t, r]) => ({
                      name: t,
                      description: r.description,
                      required: e.has(t)
                    }));
                  }
                }
                return {
                  name: e.name,
                  description: e.description,
                  arguments: t
                };
              }) : [];
            },
            getPrompt: async (e, t, r) => ({
              messages: []
            }),
            serverName: e.name ?? e.id,
            config: void 0
          };
        }(t));
      }
      async getToolSet(e) {
        return Vg("ext_lease.get_tool_set", async () => {
          const r = WI(await t.cursor.getMcpToolEnablementPolicy()),
            n = new Set(r.enabledServerIds),
            s = await this.getClients(e),
            o = Object.fromEntries(Object.entries(s).filter(([e]) => n.has(e))),
            i = (await Promise.all(Object.entries(o).map(([t, r]) => r.getTools(e).then(e => e.map(e => ({
              ...e,
              clientKey: t,
              clientName: r.serverName,
              client: r
            }))).catch(() => [])))).flat().filter(e => HI({
              policy: r,
              serverIdentifier: e.clientKey,
              toolName: e.name,
              annotations: e.annotations
            })),
            a = {};
          for (const t of i) a[`${t.clientKey}-${t.name}`] = {
            definition: {
              ...t,
              clientKey: t.clientKey,
              providerIdentifier: t.clientName,
              toolName: t.name,
              ...(this.providerClientKeys.has(t.clientKey) ? {
                source: "internal"
              } : {})
            },
            execute: async (r, n, s) => {
              const o = s?.createProvider(t.clientName, t.name, n);
              return t.client.callTool(e, t.name, r, n, o);
            }
          };
          return new mn(a);
        }, e);
      }
      async getTools(e) {
        return (await this.getToolSet(e)).getTools();
      }
    }
    var XI = r(5880);
    function QI(e) {
      const r = t.cursor.rgPath;
      if (r) try {
        (0, XI.J)(r);
      } catch (e) {
        p.warn(`[cursor-mcp] Failed to configure ripgrep for MCP sandboxing: ${e instanceof Error ? e.message : String(e)}`);
      } else p.warn("[cursor-mcp] vscode.cursor.rgPath is unset; MCP sandbox preflight may fail on Linux");
      const n = function (e) {
        if ("linux" !== process.platform && "win32" !== process.platform && "darwin" !== process.platform) return;
        const t = "win32" === process.platform ? "cursorsandbox.exe" : "cursorsandbox",
          r = process.resourcesPath,
          n = kn.dirname(process.execPath),
          s = [kn.join(e, "../../resources/helpers", t), ...(r ? [kn.join(r, "app", "resources", "helpers", t), kn.join(r, "resources", "helpers", t)] : []), kn.join(n, "resources", "helpers", t), kn.join(n, "resources", "app", "resources", "helpers", t), ...("1" === process.env.VSCODE_DEV ? [kn.join(e, "../../node_modules/@anysphere/sandbox-helper/bin", t)] : [])];
        for (const e of s) try {
          if (Sn.existsSync(e)) return e;
        } catch {}
      }(e.extensionPath);
      if (n) try {
        (0, XI.St)({
          sandboxBinaryPath: n
        });
        const e = (0, XI.K3)();
        p.info(`[cursor-mcp] Sandbox prerequisites configured for stdio MCP: supported=${String(e)}`);
      } catch (e) {
        p.warn(`[cursor-mcp] Failed to configure sandbox prerequisites: ${e instanceof Error ? e.message : String(e)}`);
      } else p.warn("[cursor-mcp] Sandbox helper path not found; sandboxed stdio MCP servers will fail when MCP Network Controls require sandboxing");
    }
    function eP(e) {
      return p.getLogger(e);
    }
    const tP = [];
    function rP(e, t) {
      return function (e, t) {
        const r = new URLSearchParams(e).get("code") ?? void 0,
          n = uo({
            query: e,
            key: "code"
          });
        return "decode-percent-encoded" === t ? lo(n) ?? r : n ?? r;
      }(e, t);
    }
    async function nP({
      context: r,
      query: n,
      redirectUrl: s,
      authorizationCodeEncoding: o = "preserve-url-encoded"
    }) {
      const i = new URLSearchParams(n),
        a = i.get("state");
      if (!a) throw p.error("OAuth callback received without state parameter"), t.window.showErrorMessage("OAuth callback is missing required state parameter. Please try again."), new Error("OAuth callback is missing required state parameter");
      const u = go(a) ?? null;
      if (!u) throw p.error("OAuth callback received with invalid state parameter"), t.window.showErrorMessage("OAuth callback has invalid state parameter. Please try again."), new Error("OAuth callback has invalid state parameter");
      const l = mm(),
        d = new Wy(r),
        f = await jm(d.getOAuthContext(), u, l),
        h = f.identifier;
      if ("ignored" === f.kind) return eP(h).warn("Ignoring OAuth callback", {
        reason: f.reason,
        attemptId: f.attemptId,
        stateOwnerWorkspaceId: u.owner.workspaceId,
        currentOwnerWorkspaceId: l.workspaceId
      }), !1;
      if ("error" === f.kind) {
        const e = f.serverUrl,
          r = f.transportServerUrl,
          n = void 0 !== e ? {
            type: "streamableHttp",
            serverUrl: r ?? e
          } : void 0;
        throw eP(h).error("OAuth callback resolution failed", new Error(f.reason)), (await It({
          identifier: h,
          serverInfo: n
        })) && (await t.commands.executeCommand("mcp.updateStatus", {
          identifier: h,
          status: {
            type: "error",
            error: `OAuth callback invalid: ${f.reason}`
          }
        })), new Error(`OAuth callback invalid: ${f.reason}`);
      }
      if (!i.get("code")) throw eP(h).warn("OAuth callback received without code parameter"), new Error("OAuth callback is missing authorization code");
      const m = rP(n, o);
      if (eP(h).info("Received OAuth callback with code"), !m) throw eP(h).error("Authorization code not found in redirect url callback"), new Error("Authorization code not found in redirect url callback");
      const g = f.serverUrl,
        y = f.transportServerUrl,
        _ = {
          type: "streamableHttp",
          serverUrl: y ?? g
        },
        v = (await Tt()) ? "serverIdentifier" : "canonicalServerUrl",
        w = (0, e.b0)(a) === e.tl ? e.qN : void 0 === s ? void 0 : await (0, oo.Q2)({
          serverUrl: g,
          redirectUrl: s,
          ipv4Hosts: await am(d.getOAuthContext())
        });
      (await It({
        identifier: h,
        serverInfo: _
      })) && (await t.commands.executeCommand("mcp.updateStatus", {
        identifier: h,
        status: {
          type: "initializing"
        }
      }));
      try {
        const e = d,
          r = new qm({
            oauthContext: e.getOAuthContext(),
            appRoot: e.getAppRoot(),
            executeCommand: (t, ...r) => e.executeCommand(t, ...r),
            mcpSharedOAuth: e.mcpSharedOAuth,
            storageScope: v,
            serverUrl: g,
            transportServerUrl: y,
            identifier: h,
            oauthAttemptId: f.attemptState.attemptId,
            attemptClientInformation: f.attemptState.clientInformation,
            skipRetentionStateReconciliation: !0,
            needsAuthCallback: () => {},
            redirectUrl: w
          });
        await async function (e, t, r, n) {
          await Po({
            provider: e,
            transportServerUrl: t,
            authorizationCode: r,
            persistedAuthorizationServerUrl: n
          });
        }(r, y, m, f.attemptState.authorizationServerUrl), await r.clearOAuthAttemptState(f.attemptState.attemptId);
        try {
          const e = await r.tokens();
          eP(h).info("MCP OAuth callback exchange completed", c({
            event: "mcp_oauth_callback_completion",
            ...lm(e),
            ...pm(g)
          }));
        } catch (e) {
          eP(h).warn(`OAuth callback token snapshot failed after successful exchange: ${e instanceof Error ? e.message : String(e)}`);
        }
        return await t.commands.executeCommand("mcp.reloadClient", {
          identifier: h,
          serverInfo: {
            type: "streamableHttp",
            serverUrl: y
          }
        }), !0;
      } catch (e) {
        eP(h).error("Failed to complete OAuth exchange", e);
        try {
          const e = new qm({
            oauthContext: d.getOAuthContext(),
            appRoot: d.getAppRoot(),
            executeCommand: (e, ...t) => d.executeCommand(e, ...t),
            mcpSharedOAuth: d.mcpSharedOAuth,
            storageScope: v,
            serverUrl: g,
            transportServerUrl: y,
            identifier: h,
            oauthAttemptId: f.attemptState.attemptId,
            attemptClientInformation: f.attemptState.clientInformation,
            skipRetentionStateReconciliation: !0,
            needsAuthCallback: () => {},
            redirectUrl: w
          });
          await e.clearOAuthAttemptState(f.attemptState.attemptId);
        } catch (e) {
          eP(h).warn(`OAuth token exchange failed and attempt cleanup also failed: ${e instanceof Error ? e.message : String(e)}`);
        }
        const r = e instanceof Error ? e.message : String(e);
        throw (await It({
          identifier: h,
          serverInfo: _
        })) && (await t.commands.executeCommand("mcp.updateStatus", {
          identifier: h,
          status: {
            type: "error",
            error: `OAuth token exchange failed: ${r}`
          }
        })), e;
      }
    }
    async function sP(r) {
      const n = await Tt();
      p.init({
        useAggregateOutputForInstances: n
      }), jg || (jg = !0, (0, s.iOk)({
        getLogger: e => p.getLogger(e)
      }), (0, s.dQS)(Mg), (0, s.mYE)(Jg), (0, s.YMW)(t.env.remoteName ?? "local"), (0, s.H$2)("v1"), (0, s.zBU)(c), (0, s.KXj)(Ng)), QI(r), await async function (e) {
        if (h_) return;
        h_ = !0;
        const r = new Wy(e);
        f_ = Hy, e.subscriptions.push(t.commands.registerCommand("mcp.ensureSharedOAuthStoreMigrated", () => r.ensureSharedOAuthStoreMigrated())), p_(Hy, e, r), yy(Hy, r);
      }(r);
      const o = new y_(r);
      tP.push(async () => o.dispose());
      const i = t.window.registerUriHandler({
        handleUri: async n => {
          try {
            if (n.path === e.aG) return void p.info("Received MCP OAuth return-to-Cursor deeplink");
            if (n.path !== e.nG) return void t.window.showWarningMessage("Unrecognized deep link. Try updating Cursor");
            await nP({
              context: r,
              query: n.query
            });
          } catch (e) {
            p.error("Error handling OAuth callback URI", e);
          }
        }
      });
      tP.push(async () => i.dispose());
      const a = (Sg = u = t => nP({
        context: r,
        query: t,
        redirectUrl: e.tl,
        authorizationCodeEncoding: "decode-percent-encoded"
      }), {
        dispose: () => {
          Sg === u && (Sg = void 0);
        }
      });
      var u;
      tP.push(async () => a.dispose()), tP.push(async () => async function () {
        await kg?.dispose(), kg = void 0;
      }());
      const l = new GI(r);
      return {
        getMcpLease: () => l
      };
    }
    async function oP() {
      for (const e of tP) await e();
    }
    const iP = {
      getAuthorizationCodeForTest: rP
    };