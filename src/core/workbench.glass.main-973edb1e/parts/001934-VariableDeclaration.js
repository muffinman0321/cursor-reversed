var d6f,
  h6f,
  p6f,
  m6f,
  f6f,
  Iyl,
  wa0,
  h2i,
  cps,
  g6f,
  v6f,
  xyl = L({
    "index.ts"() {
      E(), oIt(), d6f = 128 * 1024, h6f = P2({
        CLIENT_ID: r1(),
        CLIENT_SECRET: o5(r1()),
        scopes: o5(eVe(r1()))
      }), p6f = ha0({
        caBundle: r1().check(v$e(), fve(1), jse(d6f))
      }), m6f = P2({
        type: o5(hMe("stdio")),
        command: r1(),
        args: o5(eVe(r1())),
        env: o5(sps(r1(), r1())),
        envFile: o5(r1()),
        cwd: o5(r1()),
        enabledTools: o5(eVe(r1())),
        startupTimeoutSec: va0(o5(H2n().check(JSr())), void 0)
      }), f6f = P2({
        type: o5(yYt(["http", "sse"])),
        url: r1(),
        headers: o5(sps(r1(), r1())),
        auth: o5(h6f),
        tls: o5(p6f),
        placement: o5(yYt(["server", "client"])),
        enabledTools: o5(eVe(r1()))
      }), Iyl = pa0([m6f, f6f]), wa0 = P2({
        mcpServers: sps(r1(), Iyl)
      }), h2i = class extends Error {
        problem;
        constructor(t, e) {
          super(e), this.name = "McpConfigError", this.problem = t;
        }
      }, cps = t => typeof t == "object" && t !== null && !Array.isArray(t), g6f = t => {
        try {
          return JSON.parse(t);
        } catch {
          throw new h2i("invalid_json", "Config is not valid JSON.");
        }
      }, v6f = (t, e) => {
        const n = Sa0(e);
        if (n === void 0) throw cps(e) && e.command === void 0 && e.url === void 0 ? new h2i("no_transport", `Server "${t}" must have either a command or url.`) : new h2i("invalid_server", `Invalid configuration for server "${t}".`);
        return n;
      };
    }
  });
function Ca0(t) {
  return (t.localOverride === "owner" || t.localOverride === "team_admin") && t.placement === "client" && t.source === "local_override" && t.servedBy !== aJ.GROK && t.normalizedUrl !== void 0 && (t.rowKind === "custom" || t.rowKind === "plugin" || t.rowKind === "team");
}
function Ta0(t) {
  return t.source === "listing" ? t.listedRows.filter(Ca0) : [];
}
function _6f(t) {
  return t !== void 0 && "url" in t && typeof t.url == "string";
}
function Ea0(t, e) {
  const n = t.displayName.length > 0 ? e[t.displayName] : void 0;
  if (_6f(n) && IG(n.url) === t.normalizedUrl) return {
    name: t.displayName,
    entry: n
  };
  const i = Object.entries(e).filter(r => _6f(r[1]) && IG(r[1].url) === t.normalizedUrl);
  return i.length === 1 ? {
    name: i[0][0],
    entry: i[0][1]
  } : void 0;
}
function Ia0(t, e) {
  const {
      entry: n
    } = e,
    i = t.rowKind === "team";
  return {
    identifier: t.rowServerIdentifier,
    name: t.displayName.length > 0 ? t.displayName : e.name,
    type: "streamableHttp",
    url: t.url,
    ...(n.headers !== void 0 && Object.keys(n.headers).length > 0 ? {
      headers: {
        ...n.headers
      }
    } : {}),
    ...(n.auth !== void 0 ? {
      auth: {
        CLIENT_ID: n.auth.CLIENT_ID,
        ...(n.auth.CLIENT_SECRET !== void 0 ? {
          CLIENT_SECRET: n.auth.CLIENT_SECRET
        } : {}),
        ...(n.auth.scopes !== void 0 ? {
          scopes: [...n.auth.scopes]
        } : {})
      }
    } : {}),
    ...(n.enabledTools !== void 0 ? {
      enabledTools: [...n.enabledTools]
    } : {}),
    projectManaged: !1,
    accountManaged: i ? "team" : "user",
    ...(i ? {
      dashboardManaged: !0
    } : {})
  };
}
function b6f({
  accountServers: t,
  localServers: e
}) {
  if (t.length === 0) return [];
  const n = new Set(e.map(r => r.identifier)),
    i = new Set();
  for (const r of e) {
    const s = r.type === "streamableHttp" ? IG(r.url) : void 0;
    s !== void 0 && i.add(s);
  }
  return t.filter(r => {
    const s = IG(r.url);
    return !n.has(r.identifier) && (s === void 0 || !i.has(s));
  });
}
var Ayl,
  y6f,
  Ryl,
  ups,
  S6f = L({
    "hostedMcpAccountServers.js"() {
      "use strict";

      E(), xyl(), Mu(), Kg(), bi(), qt(), Ve(), Un(), kt(), Xi(), LEt(), Rs(), bs(), bd(), EJ(), Ayl = "mcp_customize_add_server", y6f = 5 * 6e4, Ryl = gl("hostedMcpAccountServersService"), ups = class extends at {
        constructor(t, e, n, i, r) {
          super(), this.hostedMcpPlacementService = t, this.experimentService = e, this.cursorAuthenticationService = n, this.logService = r, this._onDidChangeServers = this._register(new Ze()), this.onDidChangeServers = this._onDidChangeServers.event, this._servers = [], this._serversKey = "", this._lastReadFailed = !1, this._flight = this._register(new hJ()), this._loginChangedListener = () => void this.refresh("login_changed"), this._register(this.hostedMcpPlacementService.onDidChangeSnapshot(() => void this.refresh("listing_changed"))), this._register(VAi(() => void this.refresh("account_changed"))), this._register(this.experimentService.onDidChangeGates(s => {
            (s.changedGates === void 0 || s.changedGates.has(Ayl)) && this.refresh("gate_changed");
          })), this._register(i.onDidChangeFocus(s => {
            s && (this._servers.length > 0 || this._lastReadFailed) && this._focusRefreshDue() && this.refresh("window_focus");
          })), this._activeTeamId = this.cursorAuthenticationService.getTeamId(), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(s => {
            s !== this._activeTeamId && (this._activeTeamId = s, this._onDidChangeActiveTeam());
          })), this._register(this.cursorAuthenticationService.onDidResolveTeamMembership(() => void this.refresh("team_membership_resolved"))), this.cursorAuthenticationService.addLoginChangedListener(this._loginChangedListener), this._register({
            dispose: () => this.cursorAuthenticationService.removeLoginChangedListener(this._loginChangedListener)
          }), this.refresh("startup");
        }
        get servers() {
          return this._servers;
        }
        refresh(t) {
          return this._flight.invalidate(), this._flight.run(e => this._refresh(t, e)).catch(e => {
            Ra(e) || this.logService.warn(`[HostedMcpAccountServers] refresh failed (${t})`, e);
          });
        }
        _now() {
          return Date.now();
        }
        _configReader() {
          return {
            read: async t => {
              const n = await (await this.cursorAuthenticationService.dashboardClient()).getMcpConfig({
                ...(t.team ? {
                  teamScope: !0,
                  teamId: t.teamId
                } : {
                  teamScope: !1
                }),
                redactSecrets: !1,
                expandPluginVariables: !0,
                localOverrideRowsOnly: !0
              });
              return lps(n.configJson);
            }
          };
        }
        _focusRefreshDue() {
          return this._lastReadAtMs === void 0 || this._now() - this._lastReadAtMs >= y6f;
        }
        _isOffered() {
          return this.experimentService.checkFeatureGate(Ayl, {
            disableExposureLog: !0
          }) && this.cursorAuthenticationService.isAuthenticated();
        }
        _onDidChangeActiveTeam() {
          this._listingBeforeTeamChange = this.hostedMcpPlacementService.snapshot, this._flight.invalidate(), this._servers.some(e => e.accountManaged === "team") && this._install(this._servers.filter(e => e.accountManaged !== "team"), new Set(this._servers.map(e => e.identifier)));
          const t = () => void this.refresh("active_team_changed");
          this._isOffered() ? this.hostedMcpPlacementService.refresh("active_team_changed", {
            force: !0,
            fresh: !0
          }).then(t, t) : t();
        }
        async _refresh(t, e) {
          if (!this._isOffered()) {
            this._lastReadFailed = !1, this._install([], this.cursorAuthenticationService.isAuthenticated() ? new Set(this._servers.map(h => h.identifier)) : new Set());
            return;
          }
          const n = this.hostedMcpPlacementService.snapshot,
            i = new Set(n.source === "listing" ? n.listedRows.map(h => h.rowServerIdentifier) : this._servers.map(h => h.identifier));
          this._listingBeforeTeamChange !== void 0 && this._listingBeforeTeamChange !== n && (this._listingBeforeTeamChange = void 0);
          const r = this._listingBeforeTeamChange === void 0 ? this.cursorAuthenticationService.getTeamId() : void 0,
            s = Ta0(n),
            o = r === void 0 ? s.filter(h => h.rowKind !== "team") : s;
          if (o.length < s.length && this.logService.info(`[HostedMcpAccountServers] ${s.length - o.length} team server(s) wait for ${this._listingBeforeTeamChange === void 0 ? "the active team" : "a listing for the active team"}`), o.length === 0) {
            this._lastReadFailed = !1, this._install([], i);
            return;
          }
          const a = this._configReader(),
            l = async h => {
              if (h === void 0 || !o.some(p => p.rowKind === "team" === h.team)) return {};
              try {
                return await a.read(h);
              } catch (p) {
                this.logService.warn(`[HostedMcpAccountServers] could not read the ${h.team ? "team" : "account"} MCP config (${t}); keeping the servers already running`, p instanceof Error ? p.message : String(p));
                return;
              }
            },
            [c, u] = await Promise.all([l({
              team: !1
            }), l(r === void 0 ? void 0 : {
              team: !0,
              teamId: r
            })]);
          e.throwIfStale(), this._lastReadAtMs = this._now(), this._lastReadFailed = c === void 0 || u === void 0;
          const d = [];
          for (const h of o) {
            const p = h.rowKind === "team",
              f = p ? u : c;
            if (f === void 0) {
              const _ = p && this._teamServersTeamId !== r ? void 0 : this._servers.find(b => b.identifier === h.rowServerIdentifier);
              _ !== void 0 && IG(_.url) === h.normalizedUrl && d.push(_);
              continue;
            }
            const g = Ea0(h, f);
            if (g === void 0) {
              this.logService.info(`[HostedMcpAccountServers] ${h.rowServerIdentifier} runs locally but its config was not found; not dialing it`);
              continue;
            }
            d.push(Ia0(h, g));
          }
          this._teamServersTeamId = r, this._install(d, i);
        }
        _install(t, e) {
          const n = JSON.stringify(t.map(s => [s.identifier, s.name, s.url, s.headers ?? null, s.auth ?? null, s.enabledTools ?? null, s.accountManaged]));
          if (n === this._serversKey) return;
          const i = new Set(t.map(s => s.identifier)),
            r = this._servers.filter(s => !i.has(s.identifier) && !e.has(s.identifier)).map(s => s.identifier);
          this._servers = t, this._serversKey = n, this.logService.info(`[HostedMcpAccountServers] ${t.length} account server(s) run on this desktop: ${t.map(s => s.identifier).join(", ") || "none"}`), this._onDidChangeServers.fire({
            unlistedIdentifiers: r
          });
        }
      }, ups = Ae([F(0, XCe), F(1, Pr), F(2, ts), F(3, Ec), F(4, Ni)], ups), Cn(Ryl, ups, 1, 1);
    }
  });
function xa0(t) {
  return t.url?.startsWith(C6f) === !0;
}
function k6f(t) {
  const e = t?.trim();
  return e === void 0 || e.length === 0 ? void 0 : e;
}
function w6f(t) {
  const e = t?.trim();
  return e === void 0 || e.length === 0 ? void 0 : e;
}
function Aa0(t, e, n) {
  const i = n?.matchesServerUrlPattern ?? yOf;
  return (e ?? []).some(r => {
    const s = k6f(r.command),
      o = w6f(r.serverUrl);
    if (!(s !== void 0) && !(o !== void 0)) return !1;
    const c = s === void 0 || t.command !== void 0 && eyl(s, t.command),
      u = o === void 0 || t.url !== void 0 && i(o, t.url);
    return c && u;
  });
}
function Ra0(t, e, n) {
  return e.length > 0 && Pa0(t, e, n);
}
function Pa0(t, e, n) {
  const i = n?.matchesServerUrlPattern ?? yOf;
  return e.some(r => {
    const s = k6f(r.command),
      o = w6f(r.serverUrl);
    if (!(s !== void 0) && !(o !== void 0)) return !1;
    const c = s === void 0 || t.command !== void 0 && eyl(s, t.command),
      u = o === void 0 || t.url !== void 0 && i(o, t.url);
    return c && u;
  });
}
function Ma0(t, e, n) {
  if (e === void 0) return !0;
  if (e.disableAll === !0) return !1;
  if (xa0(t)) return !0;
  const i = e.allowedMcpServers ?? [];
  return i.length === 0 && e.allowUserOverrideMcpServers !== !0 || Ra0(t, i, n) ? !0 : e.allowUserOverrideMcpServers === !0 ? !Aa0(t, e.deniedMcpServers, n) : !1;
}
var C6f,
  Da0 = L({
    "admin-mcp-policy.ts"() {
      E(), iyl(), C6f = "mcp-provider://";
    }
  });
function Na0(t) {
  return t?.[jNo] === !0;
}
function T6f(t) {
  return t === void 0 || t.destructiveHint === !0 ? !1 : t.readOnlyHint === !0;
}
function La0(t) {
  return T6f(t) ? "declared_read" : t?.readOnlyHint === !1 || t?.destructiveHint === !0 ? "write" : "unannotated";
}
function Oa0(t) {
  if (t === void 0) return {};
  const e = {};
  typeof t.title == "string" && t.title.length > 0 && (e.title = t.title.slice(0, E6f));
  for (const n of ["readOnlyHint", "destructiveHint", "idempotentHint", "openWorldHint"]) typeof t[n] == "boolean" && (e[n] = t[n]);
  return Na0(t) && (e[jNo] = !0), Object.keys(e).length === 0 ? {} : {
    annotationsJson: JSON.stringify(e)
  };
}
var E6f,
  Pyl = L({
    "mcp-tool-annotations.ts"() {
      E(), _a(), E6f = 256;
    }
  });
function I6f(t) {
  if (t === void 0) return;
  const e = t.trim();
  if (e.length !== 0) return x6f.test(e) ? e : void 0;
}
function Myl(t) {
  if (I6f(t) !== void 0) return;
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function Fa0(t, e) {
  const n = Myl(e);
  return n !== void 0 ? n : I6f(t);
}
var x6f,
  A6f = L({
    "resolved-oauth-client-id.ts"() {
      E(), x6f = /\$\{[^}]*\}/;
    }
  });
async function Ba0(t, e = fetch) {
  if (Vyd(t) === void 0) return;
  const n = new URL(t),
    i = `${n.origin}/.well-known/oauth-protected-resource${n.pathname.replace(/\/+$/, "")}`,
    r = Dyl.get(i);
  if (r !== void 0 && r.expiresAtMs > Date.now()) return r.metadata;
  let s;
  try {
    const o = await e(i);
    if (!o.ok) return;
    s = et1(await o.json());
  } catch {
    return;
  }
  return Dyl.set(i, {
    metadata: s,
    expiresAtMs: Date.now() + R6f
  }), s;
}
var R6f,
  Dyl,
  Ua0 = L({
    "rest-mcp-provider-metadata.ts"() {
      E(), _a(), R6f = 300 * 1e3, Dyl = new Map();
    }
  });
async function ja0(t, e, n, i = fetch) {
  let r;
  try {
    r = new URL(t).hostname;
  } catch {
    return e;
  }
  if (!P6f.has(r) && BNo(t) === void 0) return e;
  let s = await n.resolve(t);
  if (!s && BNo(t) !== void 0) {
    const o = (await Ba0(t, i))?.clientId;
    o !== void 0 && (s = {
      CLIENT_ID: o
    });
  }
  return s ? e ? Myl(e.CLIENT_ID) === void 0 ? {
    ...s,
    ...e,
    CLIENT_ID: s.CLIENT_ID
  } : {
    ...s,
    ...e
  } : s : e;
}
var P6f,
  $a0 = L({
    "default-auth.ts"() {
      "use strict";

      E(), _a(), A6f(), Ua0(), P6f = new Set(["mcp.slack.com", "setup.shopify.com"]);
    }
  }),
  Ha0 = L({
    "browser.ts"() {
      E(), $a0();
    }
  }),
  M6f,
  D6f,
  Nyl,
  N6f,
  L6f,
  Wa0 = L({
    "mcpSchema.js"() {
      "use strict";

      E(), M6f = "vscode://schemas/mcp", D6f = "vscode://schemas/mcp-config", Nyl = {
        type: ["object"],
        description: "Configuration for MCP (Model Control Protocol) servers",
        additionalProperties: {
          type: ["object"],
          oneOf: [{
            type: ["object"],
            additionalProperties: !1,
            properties: {
              command: {
                type: ["string"],
                description: "Command to start the stdio-based MCP server"
              },
              args: {
                type: ["array"],
                description: "Arguments to pass to the command",
                items: {
                  type: ["string"]
                }
              },
              env: {
                type: ["object"],
                description: "Environment variables to set for the server process",
                additionalProperties: {
                  type: ["string"]
                }
              },
              envFile: {
                type: ["string"],
                description: "Path to .env file to load environment variables from (supports variable resolution like ${workspaceFolder}/.env)"
              },
              enabledTools: {
                type: ["array"],
                description: "List of tool names that are enabled for this server. If not specified, all tools are enabled by default.",
                items: {
                  type: ["string"]
                }
              }
            },
            required: ["command"]
          }, {
            type: ["object"],
            additionalProperties: !1,
            properties: {
              url: {
                type: ["string"],
                description: "URL of the SSE-based MCP server"
              },
              enabledTools: {
                type: ["array"],
                description: "List of tool names that are enabled for this server. If not specified, all tools are enabled by default.",
                items: {
                  type: ["string"]
                }
              },
              headers: {
                type: ["object"],
                description: "Optional HTTP headers to include with every request to the server",
                additionalProperties: {
                  type: ["string"]
                }
              },
              auth: {
                type: ["object"],
                description: "Static OAuth client credentials for this server (optional)",
                properties: {
                  CLIENT_ID: {
                    type: ["string"],
                    description: "OAuth 2.0 Client ID"
                  },
                  CLIENT_SECRET: {
                    type: ["string"],
                    description: "OAuth 2.0 Client Secret (optional)"
                  },
                  scopes: {
                    type: ["array"],
                    items: {
                      type: ["string"]
                    },
                    description: "OAuth 2.0 scopes to request (optional, auto-fetched from server if not provided)"
                  }
                },
                required: ["CLIENT_ID"],
                additionalProperties: !1
              },
              placement: {
                type: ["string"],
                enum: ["server", "client"],
                enumDescriptions: ["Tool calls and sign-in for this server run on Cursor's servers.", "Tool calls and sign-in for this server run on this machine."],
                description: "Where this remote server's tool calls and sign-in run. When absent, Cursor decides."
              }
            },
            required: ["url"]
          }],
          errorMessage: "Must provide either 'command' for stdio-based server or 'url' for SSE-based server"
        }
      }, N6f = {
        type: ["object"],
        allowComments: !1,
        allowTrailingCommas: !1,
        additionalProperties: !1,
        properties: {
          mcpServers: Nyl
        },
        required: ["mcpServers"],
        defaultSnippets: [{
          label: "New MCP Configuration",
          description: "Creates a new MCP configuration with example servers",
          body: {
            mcpServers: {
              "example-stdio-server": {
                command: "python server.py",
                args: ["--port", "8080"],
                env: {
                  DEBUG: "true"
                }
              },
              "example-stdio-server-with-envfile": {
                command: "python server.py",
                envFile: "${workspaceFolder}/.env",
                env: {
                  DEBUG: "true"
                }
              },
              "example-sse-server": {
                url: "http://localhost:3000/sse"
              }
            }
          }
        }]
      }, L6f = {
        type: ["object"],
        additionalProperties: !1,
        properties: {
          $schema: {
            type: ["string"],
            description: "The schema to use for this file"
          },
          mcpServers: Nyl
        },
        required: ["mcpServers"]
      };
    }
  });
function Ga0(t) {
  return t.replace(O6f, (e, n, i) => {
    const r = dD[n];
    return typeof r == "string" ? r : i !== void 0 ? i : e;
  });
}
function Lyl(t) {
  if (typeof t == "string") return Ga0(t);
  if (Array.isArray(t)) return t.map(e => Lyl(e));
  if (t !== null && typeof t == "object") {
    const e = {};
    for (const [n, i] of Object.entries(t)) e[n] = Lyl(i);
    return e;
  }
  return t;
}
var O6f,
  qa0 = L({
    "mcpEnvExpansion.js"() {
      "use strict";

      E(), mY(), O6f = /\$\{([^:}]+)(?::-([^}]*))?\}/g;
    }
  });
function za0(t) {
  switch (t.status) {
    case "connected":
      return {
        type: "connected"
      };
    case "degraded":
      return {
        type: "degraded",
        reason: t.statusDetail ?? "Unknown"
      };
    case "disconnected":
      return {
        type: "disconnected"
      };
    case "error":
      return {
        type: "error",
        error: t.statusDetail ?? "Unknown error",
        isRetryable: t.statusRetryable
      };
    case "initializing":
      return {
        type: "initializing"
      };
    case "needsAuth":
      return {
        type: "needsAuth",
        authorizationUrl: t.statusDetail ?? ""
      };
    default:
      return {
        type: "error",
        error: `Unknown status: ${t.status}`
      };
  }
}
function F6f(t) {
  return t.tools.map(e => ({
    name: e.name,
    description: e.description ?? "",
    inputSchema: e.inputSchema ?? {},
    outputSchema: e.outputSchema ? e.outputSchema : void 0,
    title: e.title,
    annotations: e.annotations,
    meta: e._meta
  }));
}
function Va0(t) {
  return t.resources.map(e => ({
    uri: e.uri,
    name: e.name,
    description: e.description,
    mimeType: e.mimeType
  }));
}
var Ka0 = L({
    "mcpSnapshotMapping.js"() {
      "use strict";

      E();
    }
  }),
  B6f = L({
    "cursorBackendMcpToolDisplay.js"() {
      "use strict";

      E(), lp();
    }
  });
function Ya0(t) {
  return e2(Ar.fromString(t, {
    dontUseNodeBuffer: !0
  }), !1, !0);
}
function Xa0(t, e) {
  return !t || e ? "default" : `id:${Ya0(t)}`;
}
function Oyl(t) {
  return e2(Ar.fromString(t, {
    dontUseNodeBuffer: !0
  }), !1, !0);
}
function U6f(t) {
  return (Ode(t, 0) >>> 0).toString(16);
}
function Qa0(t) {
  return U6f(Fyl(t));
}
function dps(t, e) {
  return U6f(`${t}:${e}`);
}
function Fyl(t) {
  return Array.isArray(t) ? `[${t.map(Fyl).join(",")}]` : t && typeof t == "object" ? `{${Object.entries(t).filter(([, n]) => n !== void 0).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${JSON.stringify(n)}:${Fyl(i)}`).join(",")}}` : JSON.stringify(t);
}
function Byl(t, e) {
  const n = [`profile:${Oyl(Xa0(t.profileId, t.isDefaultProfile))}`];
  return t.projectScopeHash && n.push(`project:${Oyl(t.projectScopeHash)}`), e && t.resolvedConfigHash && n.push(`cfg:${Oyl(t.resolvedConfigHash)}`), `${Ius}${n.join(":")}`;
}
function Za0(t) {
  return `${t.serverId}${Byl(t, !0)}`;
}
function j6f(t) {
  return `${t.serverId}${Byl(t, !1)}`;
}
function $6f(t) {
  const e = Byl({
      serverId: "",
      profileId: t.profileId,
      isDefaultProfile: t.isDefaultProfile,
      projectScopeHash: t.projectScopeHash
    }, !1),
    n = `${e}:`,
    i = t.scopedServerId.lastIndexOf(Ius);
  if (i === -1) return;
  const r = t.scopedServerId.slice(i);
  if (!(!t.projectScopeHash && r.includes(":project:")) && !(r !== e && !r.startsWith(n))) return t.scopedServerId.slice(0, i);
}
var hps = L({
    "mcpProcessRouting.js"() {
      "use strict";

      E(), za(), yy(), $Ai();
    }
  }),
  wlt,
  aIt = L({
    "mcpProcessSnapshotFanoutService.js"() {
      "use strict";

      E(), kt(), wlt = gl("mcpProcessSnapshotFanoutService");
    }
  }),
  Ja0 = L({
    "account-mcp-identifier.ts"() {
      "use strict";

      E();
    }
  });
function el0(t) {
  const e = new Map(),
    n = [];
  for (const i of t) {
    const r = tl0(i),
      s = Uyl(i);
    if (r === void 0) {
      n.push({
        groupId: `singleton:${i.identifier}`,
        sourceKind: s,
        servers: [i],
        isGrouped: !1
      });
      continue;
    }
    const o = e.get(r);
    if (o) {
      o.servers = [...o.servers, i], o.isGrouped = o.servers.length > 1;
      continue;
    }
    const a = {
      groupId: r,
      sourceKind: s,
      normalizedUrl: r.slice(15),
      servers: [i],
      isGrouped: !1
    };
    e.set(r, a), n.push(a);
  }
  return n;
}
function tl0(t) {
  if (!(t.projectManaged || t.type !== "streamableHttp" || !t.url) && !t.url.startsWith("mcp-provider://")) return `streamableHttp:${Wo0(t.url)}`;
}
function nl0(t, e, n) {
  const i = n.getSelection(t.groupId);
  if (i) {
    const s = H6f(i).map(l => t.servers.find(c => c.identifier === l)).filter(l => l !== void 0),
      o = s.filter(l => !e.has(l.identifier));
    if (o.length > 0) return o;
    const a = s[0];
    if (a) return [a];
  }
  const r = il0(t.servers) ?? t.servers[0];
  return r ? [r] : [];
}
function H6f(t) {
  const e = new Set(),
    n = [];
  for (const i of t) e.has(i) || (e.add(i), n.push(i));
  return n;
}
function il0(t, e = () => !0) {
  for (const n of W6f) {
    const i = t.find(r => Uyl(r) === n && e(r));
    if (i) return i;
  }
}
function Uyl(t) {
  return t.url?.startsWith("mcp-provider://") ? "provider" : t.userManaged ? "user" : t.projectManaged ? "project" : t.extensionId ? "extension" : t.dashboardManaged ? "team" : t.pluginManaged ? "plugin" : t.identifier.startsWith("user-") ? "user" : "default";
}
function rl0(t) {
  return t ? t instanceof Set ? t : new Set(t) : new Set();
}
var W6f,
  G6f,
  sl0 = L({
    "mcp-config-service.ts"() {
      E(), iyl(), Ja0(), W6f = ["user", "project", "extension", "team", "plugin", "default", "provider"], G6f = class {
        snapshot = {
          groups: [],
          effectiveServers: []
        };
        lastInput = {
          servers: []
        };
        preferenceStore;
        constructor(t) {
          this.preferenceStore = t.preferenceStore;
        }
        updateServers(t) {
          return this.lastInput = {
            servers: t.servers,
            disabledServerIdentifiers: t.disabledServerIdentifiers
          }, this.snapshot = this.computeSnapshot(t), this.snapshot;
        }
        getEffectiveServers() {
          return this.snapshot.effectiveServers;
        }
        getFullMCPServerState() {
          return this.snapshot.groups;
        }
        setMCPSelection({
          groupId: t,
          serverIdentifiers: e
        }) {
          const n = this.snapshot.groups.find(s => s.groupId === t);
          if (!n) throw new Error(`Unknown MCP server group: ${t}`);
          const i = new Set(n.servers.map(s => s.identifier)),
            r = H6f(e.filter(s => i.has(s)));
          if (r.length === 0) throw new Error(`Selection for MCP server group ${t} must include at least one group member`);
          this.preferenceStore.setSelection({
            groupId: t,
            serverIdentifiers: r
          }), this.snapshot = this.computeSnapshot(this.lastInput);
        }
        getGroupedServerIdentifiers(t) {
          for (const e of this.snapshot.groups) if (e.servers.some(n => n.identifier === t)) return e.servers.map(n => n.identifier);
          return [t];
        }
        computeSnapshot(t) {
          const e = rl0(t.disabledServerIdentifiers),
            n = el0(t.servers).map(o => {
              const a = nl0(o, e, this.preferenceStore),
                l = a[0] ?? o.servers[0];
              return {
                ...o,
                sourceKind: Uyl(l),
                selectedServers: a,
                selectedServerIdentifiers: a.map(c => c.identifier)
              };
            }),
            i = new Map();
          for (const o of n) for (const a of o.servers) i.has(a.identifier) || i.set(a.identifier, o);
          const r = new Set(),
            s = [];
          for (const o of t.servers) {
            const a = i.get(o.identifier);
            !a || r.has(a.groupId) || (r.add(a.groupId), s.push(...a.selectedServers));
          }
          return {
            groups: n,
            effectiveServers: s
          };
        }
      };
    }
  });
function ol0(t) {
  if (!t.startsWith(mps)) return t;
  const e = t.slice(mps.length),
    n = new Bse();
  return n.update(e), `${mps}${n.digest()}`;
}
function al0(t, e) {
  return t.length !== e.length ? !1 : t.every((n, i) => n.identifier === e[i]?.identifier);
}
var q6f,
  pps,
  mps,
  G2n,
  fps,
  p2i = L({
    "mcpConfigService.js"() {
      "use strict";

      E(), sl0(), qt(), yy(), Ve(), Eo(), Un(), kt(), er(), bs(), q6f = "dedupe_mcp_servers", pps = "mcpService.selectionPreferences", mps = "streamableHttp:", G2n = Qn("mcpConfigService"), fps = class extends at {
        constructor(t, e) {
          super(), this.storageService = t, this.experimentsService = e, this._onDidChangeSelection = this._register(new Ze()), this.onDidChangeSelection = this._onDidChangeSelection.event, this.coreConfigService = new G6f({
            preferenceStore: {
              getSelection: n => this.getMcpSelectionPreference(n),
              setSelection: ({
                groupId: n,
                serverIdentifiers: i
              }) => this.setMcpSelectionPreference(n, i),
              deleteSelection: n => this.deleteMcpSelectionPreference(n)
            }
          }), this.storageKeyCache = new Map(), this._register(this.storageService.onDidChangeValue(0, pps, this._store)(() => {
            this.cachedPreferences = void 0;
          }));
        }
        resolveServers(t) {
          return this.isMcpServerDedupeEnabled() ? (this.coreConfigService.updateServers({
            servers: t.servers,
            disabledServerIdentifiers: t.disabledServerIdentifiers
          }), this.coreConfigService.getEffectiveServers()) : t.servers;
        }
        getFullMCPServerState() {
          return this.isMcpServerDedupeEnabled() ? this.coreConfigService.getFullMCPServerState() : [];
        }
        setMCPSelection(t) {
          if (!this.isMcpServerDedupeEnabled()) return;
          const n = this.coreConfigService.getFullMCPServerState().find(o => o.groupId === t.groupId)?.selectedServers ?? [];
          this.coreConfigService.setMCPSelection(t);
          const r = this.coreConfigService.getFullMCPServerState().find(o => o.groupId === t.groupId)?.selectedServers ?? [];
          if (al0(n, r)) return;
          const s = {
            groupId: t.groupId,
            previousSelectedServers: n,
            nextSelectedServers: r
          };
          return this._onDidChangeSelection.fire(s), s;
        }
        getGroupedMCPServerIdentifiers(t) {
          return this.isMcpServerDedupeEnabled() ? this.coreConfigService.getGroupedServerIdentifiers(t) : [t];
        }
        getMcpSelectionPreferences() {
          return this.cachedPreferences !== void 0 ? this.cachedPreferences : (this.cachedPreferences = this.readMcpSelectionPreferences(), this.cachedPreferences);
        }
        readMcpSelectionPreferences() {
          const t = this.storageService.get(pps, 0);
          if (!t) return {};
          try {
            const e = JSON.parse(t);
            if (!Sg(e)) return {};
            const n = {};
            for (const [i, r] of Object.entries(e)) typeof i == "string" && Array.isArray(r) && r.every(s => typeof s == "string") && (n[i] = r);
            return n;
          } catch {
            return {};
          }
        }
        storeMcpSelectionPreferences(t) {
          this.storageService.store(pps, JSON.stringify(t), 0, 1);
        }
        getMcpSelectionPreference(t) {
          return this.getMcpSelectionPreferences()[this.getStorageKey(t)];
        }
        setMcpSelectionPreference(t, e) {
          this.storeMcpSelectionPreferences({
            ...this.getMcpSelectionPreferences(),
            [this.getStorageKey(t)]: e
          });
        }
        deleteMcpSelectionPreference(t) {
          const e = this.getStorageKey(t),
            n = this.getMcpSelectionPreferences();
          if (n[e] === void 0) return;
          const i = {
            ...n
          };
          delete i[e], this.storeMcpSelectionPreferences(i);
        }
        getStorageKey(t) {
          let e = this.storageKeyCache.get(t);
          return e === void 0 && (e = ol0(t), this.storageKeyCache.set(t, e)), e;
        }
        isMcpServerDedupeEnabled() {
          return this.experimentsService.checkFeatureGate(q6f, {
            disableExposureLog: !1
          });
        }
      }, fps = Ae([F(0, yi), F(1, Pr)], fps), Cn(G2n, fps, 1);
    }
  });
function ll0(t) {
  return t.type === "streamableHttp" && FNo({
    identifier: t.identifier,
    serverUrl: t.url
  });
}
function jyl(t) {
  return t === "authenticate" || t === "user_logout";
}
function z6f(t) {
  return t instanceof Error && (t instanceof s1l || t[r1l] === !0 || t.isMcpMetadataAbortError === !0);
}
function cl0(t) {
  const e = t.replace(/((?:access_token|refresh_token|id_token|client_secret|authorization|code|password|assertion|token|secret)[^:=\r\n]{0,32}[:=]\s*["']?)([^"',\s&}]+)/gi, "$1[REDACTED]").replace(/(\bBearer\s+)([A-Za-z0-9\-._~+/]+=*)/gi, "$1[REDACTED]");
  return e.length > 256 ? `${e.slice(0, 253)}...` : e;
}
function $yl(t, e) {
  return !Number.isFinite(t) || t <= 0 ? e : Math.trunc(t);
}
async function SYt(t, e, n, i) {
  let r;
  const s = new Promise((o, a) => {
    r = setTimeout(() => {
      const l = new i5f(n, e);
      a(l), i?.abort(l);
    }, e);
  });
  try {
    return await Promise.race([t(), s]);
  } finally {
    r !== void 0 && clearTimeout(r);
  }
}
async function Hyl(t, e, n, i) {
  const r = performance.now();
  try {
    const s = await i(),
      o = performance.now() - r;
    return t.setAttribute("mcp.ipc.duration_ms", String(o)), t.setAttribute("mcp.ipc.outcome", "success"), n.distribution({
      stat: "mcp.ipc.duration_ms",
      value: o,
      tags: {
        name: e,
        outcome: "success"
      }
    }), n.increment({
      stat: "mcp.ipc.count",
      tags: {
        name: e,
        outcome: "success"
      }
    }), s;
  } catch (s) {
    const o = performance.now() - r;
    throw t.setAttribute("mcp.ipc.duration_ms", String(o)), t.setAttribute("mcp.ipc.outcome", "error"), n.distribution({
      stat: "mcp.ipc.duration_ms",
      value: o,
      tags: {
        name: e,
        outcome: "error"
      }
    }), n.increment({
      stat: "mcp.ipc.count",
      tags: {
        name: e,
        outcome: "error"
      }
    }), s;
  }
}
function Wyl(t) {
  if (!t) return {};
  try {
    return JSON.parse(t);
  } catch {
    return {};
  }
}
function ul0(t) {
  const e = Wyl(t);
  if (!e || typeof e != "object") return [];
  const n = e,
    i = new Set(n.required ?? []);
  return Object.keys(n.properties ?? {}).sort().map(r => ({
    name: r,
    description: n.properties?.[r]?.description,
    required: i.has(r)
  }));
}
function gps(t) {
  return typeof t.ensureConnected == "function";
}
function Gyl(t) {
  return t !== void 0 && s5f.has(t);
}
function V6f(t) {
  for (const [e, n] of Object.entries(Y2n)) if (n === t) return e;
}
function dl0(t) {
  switch (t?.rowKind) {
    case "team":
      return "team";
    case "plugin":
    case "custom":
      return "user";
    default:
      return "unknown";
  }
}
function hl0(t) {
  if (t === void 0) return "none";
  if (t.type !== "error") return t.type;
  const e = V6f(t.error);
  return e !== void 0 ? e : t.error === V2n || t.error === K2n ? "admin_blocked" : "error";
}
function pl0(t) {
  return t !== void 0 && Object.values(Y2n).includes(t);
}
function V4e(t) {
  return t.type === "streamableHttp" ? "http" : "stdio";
}
function tVe(t) {
  return t.type === "streamableHttp" ? UXk(t.url) : "stdio";
}
function K6f(t, e) {
  if (!t.includes("*")) return t === e;
  const i = t.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${i}$`).test(e);
}
function ml0(t, e) {
  return K6f(t, e) || fel(e, [t]);
}
function Y6f(t) {
  if (t.command) return t.args && t.args.length > 0 ? `${t.command} ${t.args.join(" ")}` : t.command;
}
function qyl(t) {
  const e = t;
  return kOf({
    mode: e.toolAllowlistMode,
    tools: e.toolAllowlist
  });
}
function zyl(t) {
  return typeof t == "string" && a5f.has(t) ? t : "all";
}
function X6f(t) {
  return La0(t) === "declared_read" ? "reads" : "writes";
}