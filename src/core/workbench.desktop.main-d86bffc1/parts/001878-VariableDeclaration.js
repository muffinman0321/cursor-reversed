var $Uh,
  HUh,
  WUh,
  GUh,
  jUh,
  CNo,
  o2_,
  g4n,
  csr,
  VUh,
  qUh,
  TNo = W({
    "index.ts"() {
      I(), Jit(), $Uh = 128 * 1024, HUh = eI({
        CLIENT_ID: l_(),
        CLIENT_SECRET: vL(l_()),
        scopes: vL(ZNe(l_()))
      }), WUh = YN_({
        caBundle: l_().check(eLe(), poe(1), tZ($Uh))
      }), GUh = eI({
        type: vL(vye("stdio")),
        command: l_(),
        args: vL(ZNe(l_())),
        env: vL(rsr(l_(), l_())),
        envFile: vL(l_()),
        cwd: vL(l_()),
        enabledTools: vL(ZNe(l_())),
        startupTimeoutSec: e2_(vL(BKt().check(H7i())), void 0)
      }), jUh = eI({
        type: vL(ETt(["http", "sse"])),
        url: l_(),
        headers: vL(rsr(l_(), l_())),
        auth: vL(HUh),
        tls: vL(WUh),
        placement: vL(ETt(["server", "client"])),
        enabledTools: vL(ZNe(l_()))
      }), CNo = XN_([GUh, jUh]), o2_ = eI({
        mcpServers: rsr(l_(), CNo)
      }), g4n = class extends Error {
        problem;
        constructor(e, t) {
          super(t), this.name = "McpConfigError", this.problem = e;
        }
      }, csr = e => typeof e == "object" && e !== null && !Array.isArray(e), VUh = e => {
        try {
          return JSON.parse(e);
        } catch {
          throw new g4n("invalid_json", "Config is not valid JSON.");
        }
      }, qUh = (e, t) => {
        const n = r2_(t);
        if (n === void 0) throw csr(t) && t.command === void 0 && t.url === void 0 ? new g4n("no_transport", `Server "${e}" must have either a command or url.`) : new g4n("invalid_server", `Invalid configuration for server "${e}".`);
        return n;
      };
    }
  });
function a2_(e) {
  return (e.localOverride === "owner" || e.localOverride === "team_admin") && e.placement === "client" && e.source === "local_override" && e.servedBy !== NG.GROK && e.normalizedUrl !== void 0 && (e.rowKind === "custom" || e.rowKind === "plugin" || e.rowKind === "team");
}
function c2_(e) {
  return e.source === "listing" ? e.listedRows.filter(a2_) : [];
}
function zUh(e) {
  return e !== void 0 && "url" in e && typeof e.url == "string";
}
function l2_(e, t) {
  const n = e.displayName.length > 0 ? t[e.displayName] : void 0;
  if (zUh(n) && y4(n.url) === e.normalizedUrl) return {
    name: e.displayName,
    entry: n
  };
  const i = Object.entries(t).filter(r => zUh(r[1]) && y4(r[1].url) === e.normalizedUrl);
  return i.length === 1 ? {
    name: i[0][0],
    entry: i[0][1]
  } : void 0;
}
function u2_(e, t) {
  const {
      entry: n
    } = t,
    i = e.rowKind === "team";
  return {
    identifier: e.rowServerIdentifier,
    name: e.displayName.length > 0 ? e.displayName : t.name,
    type: "streamableHttp",
    url: e.url,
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
function KUh({
  accountServers: e,
  localServers: t
}) {
  if (e.length === 0) return [];
  const n = new Set(t.map(r => r.identifier)),
    i = new Set();
  for (const r of t) {
    const s = r.type === "streamableHttp" ? y4(r.url) : void 0;
    s !== void 0 && i.add(s);
  }
  return e.filter(r => {
    const s = y4(r.url);
    return !n.has(r.identifier) && (s === void 0 || !i.has(s));
  });
}
var ENo,
  YUh,
  INo,
  lsr,
  XUh = W({
    "hostedMcpAccountServers.js"() {
      "use strict";

      I(), TNo(), $u(), Ov(), ii(), Ct(), we(), Mn(), nt(), Xn(), Ait(), wo(), Ks(), Ul(), KG(), ENo = "mcp_customize_add_server", YUh = 5 * 6e4, INo = Zu("hostedMcpAccountServersService"), lsr = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this.hostedMcpPlacementService = e, this.experimentService = t, this.cursorAuthenticationService = n, this.logService = r, this._onDidChangeServers = this._register(new be()), this.onDidChangeServers = this._onDidChangeServers.event, this._servers = [], this._serversKey = "", this._lastReadFailed = !1, this._flight = this._register(new MTe()), this._loginChangedListener = () => void this.refresh("login_changed"), this._register(this.hostedMcpPlacementService.onDidChangeSnapshot(() => void this.refresh("listing_changed"))), this._register(l6n(() => void this.refresh("account_changed"))), this._register(this.experimentService.onDidChangeGates(s => {
            (s.changedGates === void 0 || s.changedGates.has(ENo)) && this.refresh("gate_changed");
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
        refresh(e) {
          return this._flight.invalidate(), this._flight.run(t => this._refresh(e, t)).catch(t => {
            Ia(t) || this.logService.warn(`[HostedMcpAccountServers] refresh failed (${e})`, t);
          });
        }
        _now() {
          return Date.now();
        }
        _configReader() {
          return {
            read: async e => {
              const n = await (await this.cursorAuthenticationService.dashboardClient()).getMcpConfig({
                ...(e.team ? {
                  teamScope: !0,
                  teamId: e.teamId
                } : {
                  teamScope: !1
                }),
                redactSecrets: !1,
                expandPluginVariables: !0,
                localOverrideRowsOnly: !0
              });
              return asr(n.configJson);
            }
          };
        }
        _focusRefreshDue() {
          return this._lastReadAtMs === void 0 || this._now() - this._lastReadAtMs >= YUh;
        }
        _isOffered() {
          return this.experimentService.checkFeatureGate(ENo, {
            disableExposureLog: !0
          }) && this.cursorAuthenticationService.isAuthenticated();
        }
        _onDidChangeActiveTeam() {
          this._listingBeforeTeamChange = this.hostedMcpPlacementService.snapshot, this._flight.invalidate(), this._servers.some(t => t.accountManaged === "team") && this._install(this._servers.filter(t => t.accountManaged !== "team"), new Set(this._servers.map(t => t.identifier)));
          const e = () => void this.refresh("active_team_changed");
          this._isOffered() ? this.hostedMcpPlacementService.refresh("active_team_changed", {
            force: !0,
            fresh: !0
          }).then(e, e) : e();
        }
        async _refresh(e, t) {
          if (!this._isOffered()) {
            this._lastReadFailed = !1, this._install([], this.cursorAuthenticationService.isAuthenticated() ? new Set(this._servers.map(p => p.identifier)) : new Set());
            return;
          }
          const n = this.hostedMcpPlacementService.snapshot,
            i = new Set(n.source === "listing" ? n.listedRows.map(p => p.rowServerIdentifier) : this._servers.map(p => p.identifier));
          this._listingBeforeTeamChange !== void 0 && this._listingBeforeTeamChange !== n && (this._listingBeforeTeamChange = void 0);
          const r = this._listingBeforeTeamChange === void 0 ? this.cursorAuthenticationService.getTeamId() : void 0,
            s = c2_(n),
            o = r === void 0 ? s.filter(p => p.rowKind !== "team") : s;
          if (o.length < s.length && this.logService.info(`[HostedMcpAccountServers] ${s.length - o.length} team server(s) wait for ${this._listingBeforeTeamChange === void 0 ? "the active team" : "a listing for the active team"}`), o.length === 0) {
            this._lastReadFailed = !1, this._install([], i);
            return;
          }
          const a = this._configReader(),
            c = async p => {
              if (p === void 0 || !o.some(g => g.rowKind === "team" === p.team)) return {};
              try {
                return await a.read(p);
              } catch (g) {
                this.logService.warn(`[HostedMcpAccountServers] could not read the ${p.team ? "team" : "account"} MCP config (${e}); keeping the servers already running`, g instanceof Error ? g.message : String(g));
                return;
              }
            },
            [l, u] = await Promise.all([c({
              team: !1
            }), c(r === void 0 ? void 0 : {
              team: !0,
              teamId: r
            })]);
          t.throwIfStale(), this._lastReadAtMs = this._now(), this._lastReadFailed = l === void 0 || u === void 0;
          const h = [];
          for (const p of o) {
            const g = p.rowKind === "team",
              f = g ? u : l;
            if (f === void 0) {
              const b = g && this._teamServersTeamId !== r ? void 0 : this._servers.find(y => y.identifier === p.rowServerIdentifier);
              b !== void 0 && y4(b.url) === p.normalizedUrl && h.push(b);
              continue;
            }
            const v = l2_(p, f);
            if (v === void 0) {
              this.logService.info(`[HostedMcpAccountServers] ${p.rowServerIdentifier} runs locally but its config was not found; not dialing it`);
              continue;
            }
            h.push(u2_(p, v));
          }
          this._teamServersTeamId = r, this._install(h, i);
        }
        _install(e, t) {
          const n = JSON.stringify(e.map(s => [s.identifier, s.name, s.url, s.headers ?? null, s.auth ?? null, s.enabledTools ?? null, s.accountManaged]));
          if (n === this._serversKey) return;
          const i = new Set(e.map(s => s.identifier)),
            r = this._servers.filter(s => !i.has(s.identifier) && !t.has(s.identifier)).map(s => s.identifier);
          this._servers = e, this._serversKey = n, this.logService.info(`[HostedMcpAccountServers] ${e.length} account server(s) run on this desktop: ${e.map(s => s.identifier).join(", ") || "none"}`), this._onDidChangeServers.fire({
            unlistedIdentifiers: r
          });
        }
      }, lsr = re([C(0, spe), C(1, zr), C(2, Xs), C(3, ec), C(4, Gn)], lsr), un(INo, lsr, 1, 1);
    }
  });
function d2_(e) {
  return e.url?.startsWith(JUh) === !0;
}
function ZUh(e) {
  const t = e?.trim();
  return t === void 0 || t.length === 0 ? void 0 : t;
}
function QUh(e) {
  const t = e?.trim();
  return t === void 0 || t.length === 0 ? void 0 : t;
}
function h2_(e, t, n) {
  const i = n?.matchesServerUrlPattern ?? z4h;
  return (t ?? []).some(r => {
    const s = ZUh(r.command),
      o = QUh(r.serverUrl);
    if (!(s !== void 0) && !(o !== void 0)) return !1;
    const l = s === void 0 || e.command !== void 0 && JLo(s, e.command),
      u = o === void 0 || e.url !== void 0 && i(o, e.url);
    return l && u;
  });
}
function p2_(e, t, n) {
  return t.length > 0 && m2_(e, t, n);
}
function m2_(e, t, n) {
  const i = n?.matchesServerUrlPattern ?? z4h;
  return t.some(r => {
    const s = ZUh(r.command),
      o = QUh(r.serverUrl);
    if (!(s !== void 0) && !(o !== void 0)) return !1;
    const l = s === void 0 || e.command !== void 0 && JLo(s, e.command),
      u = o === void 0 || e.url !== void 0 && i(o, e.url);
    return l && u;
  });
}
function g2_(e, t, n) {
  if (t === void 0) return !0;
  if (t.disableAll === !0) return !1;
  if (d2_(e)) return !0;
  const i = t.allowedMcpServers ?? [];
  return i.length === 0 && t.allowUserOverrideMcpServers !== !0 || p2_(e, i, n) ? !0 : t.allowUserOverrideMcpServers === !0 ? !h2_(e, t.deniedMcpServers, n) : !1;
}
var JUh,
  f2_ = W({
    "admin-mcp-policy.ts"() {
      I(), nNo(), JUh = "mcp-provider://";
    }
  });
function v2_(e) {
  return e?.[tgs] === !0;
}
function e8h(e) {
  return e === void 0 || e.destructiveHint === !0 ? !1 : e.readOnlyHint === !0;
}
function _2_(e) {
  return e8h(e) ? "declared_read" : e?.readOnlyHint === !1 || e?.destructiveHint === !0 ? "write" : "unannotated";
}
function b2_(e) {
  if (e === void 0) return {};
  const t = {};
  typeof e.title == "string" && e.title.length > 0 && (t.title = e.title.slice(0, t8h));
  for (const n of ["readOnlyHint", "destructiveHint", "idempotentHint", "openWorldHint"]) typeof e[n] == "boolean" && (t[n] = e[n]);
  return v2_(e) && (t[tgs] = !0), Object.keys(t).length === 0 ? {} : {
    annotationsJson: JSON.stringify(t)
  };
}
var t8h,
  xNo = W({
    "mcp-tool-annotations.ts"() {
      I(), Sc(), t8h = 256;
    }
  });
function n8h(e) {
  if (e === void 0) return;
  const t = e.trim();
  if (t.length !== 0) return i8h.test(t) ? t : void 0;
}
function ANo(e) {
  if (n8h(e) !== void 0) return;
  const t = e?.trim();
  return t && t.length > 0 ? t : void 0;
}
function y2_(e, t) {
  const n = ANo(t);
  return n !== void 0 ? n : n8h(e);
}
var i8h,
  r8h = W({
    "resolved-oauth-client-id.ts"() {
      I(), i8h = /\$\{[^}]*\}/;
    }
  });
async function S2_(e, t = fetch) {
  if (Cll(e) === void 0) return;
  const n = new URL(e),
    i = `${n.origin}/.well-known/oauth-protected-resource${n.pathname.replace(/\/+$/, "")}`,
    r = RNo.get(i);
  if (r !== void 0 && r.expiresAtMs > Date.now()) return r.metadata;
  let s;
  try {
    const o = await t(i);
    if (!o.ok) return;
    s = KZg(await o.json());
  } catch {
    return;
  }
  return RNo.set(i, {
    metadata: s,
    expiresAtMs: Date.now() + s8h
  }), s;
}
var s8h,
  RNo,
  k2_ = W({
    "rest-mcp-provider-metadata.ts"() {
      I(), Sc(), s8h = 300 * 1e3, RNo = new Map();
    }
  });
async function w2_(e, t, n, i = fetch) {
  let r;
  try {
    r = new URL(e).hostname;
  } catch {
    return t;
  }
  if (!o8h.has(r) && Jms(e) === void 0) return t;
  let s = await n.resolve(e);
  if (!s && Jms(e) !== void 0) {
    const o = (await S2_(e, i))?.clientId;
    o !== void 0 && (s = {
      CLIENT_ID: o
    });
  }
  return s ? t ? ANo(t.CLIENT_ID) === void 0 ? {
    ...s,
    ...t,
    CLIENT_ID: s.CLIENT_ID
  } : {
    ...s,
    ...t
  } : s : t;
}
var o8h,
  C2_ = W({
    "default-auth.ts"() {
      "use strict";

      I(), Sc(), r8h(), k2_(), o8h = new Set(["mcp.slack.com", "setup.shopify.com"]);
    }
  }),
  T2_ = W({
    "browser.ts"() {
      I(), C2_();
    }
  }),
  a8h,
  c8h,
  MNo,
  l8h,
  u8h,
  E2_ = W({
    "mcpSchema.js"() {
      "use strict";

      I(), a8h = "vscode://schemas/mcp", c8h = "vscode://schemas/mcp-config", MNo = {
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
      }, l8h = {
        type: ["object"],
        allowComments: !1,
        allowTrailingCommas: !1,
        additionalProperties: !1,
        properties: {
          mcpServers: MNo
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
      }, u8h = {
        type: ["object"],
        additionalProperties: !1,
        properties: {
          $schema: {
            type: ["string"],
            description: "The schema to use for this file"
          },
          mcpServers: MNo
        },
        required: ["mcpServers"]
      };
    }
  });
function I2_(e) {
  return e.replace(d8h, (t, n, i) => {
    const r = oR[n];
    return typeof r == "string" ? r : i !== void 0 ? i : t;
  });
}
function DNo(e) {
  if (typeof e == "string") return I2_(e);
  if (Array.isArray(e)) return e.map(t => DNo(t));
  if (e !== null && typeof e == "object") {
    const t = {};
    for (const [n, i] of Object.entries(e)) t[n] = DNo(i);
    return t;
  }
  return e;
}
var d8h,
  x2_ = W({
    "mcpEnvExpansion.js"() {
      "use strict";

      I(), PW(), d8h = /\$\{([^:}]+)(?::-([^}]*))?\}/g;
    }
  });
function A2_(e) {
  switch (e.status) {
    case "connected":
      return {
        type: "connected"
      };
    case "degraded":
      return {
        type: "degraded",
        reason: e.statusDetail ?? "Unknown"
      };
    case "disconnected":
      return {
        type: "disconnected"
      };
    case "error":
      return {
        type: "error",
        error: e.statusDetail ?? "Unknown error",
        isRetryable: e.statusRetryable
      };
    case "initializing":
      return {
        type: "initializing"
      };
    case "needsAuth":
      return {
        type: "needsAuth",
        authorizationUrl: e.statusDetail ?? ""
      };
    default:
      return {
        type: "error",
        error: `Unknown status: ${e.status}`
      };
  }
}
function h8h(e) {
  return e.tools.map(t => ({
    name: t.name,
    description: t.description ?? "",
    inputSchema: t.inputSchema ?? {},
    outputSchema: t.outputSchema ? t.outputSchema : void 0,
    title: t.title,
    annotations: t.annotations,
    meta: t._meta
  }));
}
function R2_(e) {
  return e.resources.map(t => ({
    uri: t.uri,
    name: t.name,
    description: t.description,
    mimeType: t.mimeType
  }));
}
var M2_ = W({
    "mcpSnapshotMapping.js"() {
      "use strict";

      I();
    }
  }),
  p8h = W({
    "cursorBackendMcpToolDisplay.js"() {
      "use strict";

      I(), a_();
    }
  });
function D2_(e) {
  return vx(Ai.fromString(e, {
    dontUseNodeBuffer: !0
  }), !1, !0);
}
function P2_(e, t) {
  return !e || t ? "default" : `id:${D2_(e)}`;
}
function PNo(e) {
  return vx(Ai.fromString(e, {
    dontUseNodeBuffer: !0
  }), !1, !0);
}
function m8h(e) {
  return (cee(e, 0) >>> 0).toString(16);
}
function L2_(e) {
  return m8h(LNo(e));
}
function usr(e, t) {
  return m8h(`${e}:${t}`);
}
function LNo(e) {
  return Array.isArray(e) ? `[${e.map(LNo).join(",")}]` : e && typeof e == "object" ? `{${Object.entries(e).filter(([, n]) => n !== void 0).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${JSON.stringify(n)}:${LNo(i)}`).join(",")}}` : JSON.stringify(e);
}
function NNo(e, t) {
  const n = [`profile:${PNo(P2_(e.profileId, e.isDefaultProfile))}`];
  return e.projectScopeHash && n.push(`project:${PNo(e.projectScopeHash)}`), t && e.resolvedConfigHash && n.push(`cfg:${PNo(e.resolvedConfigHash)}`), `${Wnr}${n.join(":")}`;
}
function N2_(e) {
  return `${e.serverId}${NNo(e, !0)}`;
}
function g8h(e) {
  return `${e.serverId}${NNo(e, !1)}`;
}
function f8h(e) {
  const t = NNo({
      serverId: "",
      profileId: e.profileId,
      isDefaultProfile: e.isDefaultProfile,
      projectScopeHash: e.projectScopeHash
    }, !1),
    n = `${t}:`,
    i = e.scopedServerId.lastIndexOf(Wnr);
  if (i === -1) return;
  const r = e.scopedServerId.slice(i);
  if (!(!e.projectScopeHash && r.includes(":project:")) && !(r !== t && !r.startsWith(n))) return e.scopedServerId.slice(0, i);
}
var dsr = W({
    "mcpProcessRouting.js"() {
      "use strict";

      I(), Fo(), t_(), r6n();
    }
  }),
  ert,
  ITt = W({
    "mcpProcessSnapshotFanoutService.js"() {
      "use strict";

      I(), nt(), ert = Zu("mcpProcessSnapshotFanoutService");
    }
  }),
  O2_ = W({
    "account-mcp-identifier.ts"() {
      "use strict";

      I();
    }
  });
function F2_(e) {
  const t = new Map(),
    n = [];
  for (const i of e) {
    const r = B2_(i),
      s = ONo(i);
    if (r === void 0) {
      n.push({
        groupId: `singleton:${i.identifier}`,
        sourceKind: s,
        servers: [i],
        isGrouped: !1
      });
      continue;
    }
    const o = t.get(r);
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
    t.set(r, a), n.push(a);
  }
  return n;
}
function B2_(e) {
  if (!(e.projectManaged || e.type !== "streamableHttp" || !e.url) && !e.url.startsWith("mcp-provider://")) return `streamableHttp:${EN_(e.url)}`;
}
function U2_(e, t, n) {
  const i = n.getSelection(e.groupId);
  if (i) {
    const s = v8h(i).map(c => e.servers.find(l => l.identifier === c)).filter(c => c !== void 0),
      o = s.filter(c => !t.has(c.identifier));
    if (o.length > 0) return o;
    const a = s[0];
    if (a) return [a];
  }
  const r = $2_(e.servers) ?? e.servers[0];
  return r ? [r] : [];
}
function v8h(e) {
  const t = new Set(),
    n = [];
  for (const i of e) t.has(i) || (t.add(i), n.push(i));
  return n;
}
function $2_(e, t = () => !0) {
  for (const n of _8h) {
    const i = e.find(r => ONo(r) === n && t(r));
    if (i) return i;
  }
}
function ONo(e) {
  return e.url?.startsWith("mcp-provider://") ? "provider" : e.userManaged ? "user" : e.projectManaged ? "project" : e.extensionId ? "extension" : e.dashboardManaged ? "team" : e.pluginManaged ? "plugin" : e.identifier.startsWith("user-") ? "user" : "default";
}
function H2_(e) {
  return e ? e instanceof Set ? e : new Set(e) : new Set();
}
var _8h,
  b8h,
  W2_ = W({
    "mcp-config-service.ts"() {
      I(), nNo(), O2_(), _8h = ["user", "project", "extension", "team", "plugin", "default", "provider"], b8h = class {
        snapshot = {
          groups: [],
          effectiveServers: []
        };
        lastInput = {
          servers: []
        };
        preferenceStore;
        constructor(e) {
          this.preferenceStore = e.preferenceStore;
        }
        updateServers(e) {
          return this.lastInput = {
            servers: e.servers,
            disabledServerIdentifiers: e.disabledServerIdentifiers
          }, this.snapshot = this.computeSnapshot(e), this.snapshot;
        }
        getEffectiveServers() {
          return this.snapshot.effectiveServers;
        }
        getFullMCPServerState() {
          return this.snapshot.groups;
        }
        setMCPSelection({
          groupId: e,
          serverIdentifiers: t
        }) {
          const n = this.snapshot.groups.find(s => s.groupId === e);
          if (!n) throw new Error(`Unknown MCP server group: ${e}`);
          const i = new Set(n.servers.map(s => s.identifier)),
            r = v8h(t.filter(s => i.has(s)));
          if (r.length === 0) throw new Error(`Selection for MCP server group ${e} must include at least one group member`);
          this.preferenceStore.setSelection({
            groupId: e,
            serverIdentifiers: r
          }), this.snapshot = this.computeSnapshot(this.lastInput);
        }
        getGroupedServerIdentifiers(e) {
          for (const t of this.snapshot.groups) if (t.servers.some(n => n.identifier === e)) return t.servers.map(n => n.identifier);
          return [e];
        }
        computeSnapshot(e) {
          const t = H2_(e.disabledServerIdentifiers),
            n = F2_(e.servers).map(o => {
              const a = U2_(o, t, this.preferenceStore),
                c = a[0] ?? o.servers[0];
              return {
                ...o,
                sourceKind: ONo(c),
                selectedServers: a,
                selectedServerIdentifiers: a.map(l => l.identifier)
              };
            }),
            i = new Map();
          for (const o of n) for (const a of o.servers) i.has(a.identifier) || i.set(a.identifier, o);
          const r = new Set(),
            s = [];
          for (const o of e.servers) {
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
function G2_(e) {
  if (!e.startsWith(psr)) return e;
  const t = e.slice(psr.length),
    n = new Zre();
  return n.update(t), `${psr}${n.digest()}`;
}
function j2_(e, t) {
  return e.length !== t.length ? !1 : e.every((n, i) => n.identifier === t[i]?.identifier);
}
var y8h,
  hsr,
  psr,
  $Kt,
  msr,
  f4n = W({
    "mcpConfigService.js"() {
      "use strict";

      I(), W2_(), Ct(), t_(), we(), Ir(), Mn(), nt(), Vn(), Ks(), y8h = "dedupe_mcp_servers", hsr = "mcpService.selectionPreferences", psr = "streamableHttp:", $Kt = vn("mcpConfigService"), msr = class extends Ee {
        constructor(e, t) {
          super(), this.storageService = e, this.experimentsService = t, this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event, this.coreConfigService = new b8h({
            preferenceStore: {
              getSelection: n => this.getMcpSelectionPreference(n),
              setSelection: ({
                groupId: n,
                serverIdentifiers: i
              }) => this.setMcpSelectionPreference(n, i),
              deleteSelection: n => this.deleteMcpSelectionPreference(n)
            }
          }), this.storageKeyCache = new Map(), this._register(this.storageService.onDidChangeValue(0, hsr, this._store)(() => {
            this.cachedPreferences = void 0;
          }));
        }
        resolveServers(e) {
          return this.isMcpServerDedupeEnabled() ? (this.coreConfigService.updateServers({
            servers: e.servers,
            disabledServerIdentifiers: e.disabledServerIdentifiers
          }), this.coreConfigService.getEffectiveServers()) : e.servers;
        }
        getFullMCPServerState() {
          return this.isMcpServerDedupeEnabled() ? this.coreConfigService.getFullMCPServerState() : [];
        }
        setMCPSelection(e) {
          if (!this.isMcpServerDedupeEnabled()) return;
          const n = this.coreConfigService.getFullMCPServerState().find(o => o.groupId === e.groupId)?.selectedServers ?? [];
          this.coreConfigService.setMCPSelection(e);
          const r = this.coreConfigService.getFullMCPServerState().find(o => o.groupId === e.groupId)?.selectedServers ?? [];
          if (j2_(n, r)) return;
          const s = {
            groupId: e.groupId,
            previousSelectedServers: n,
            nextSelectedServers: r
          };
          return this._onDidChangeSelection.fire(s), s;
        }
        getGroupedMCPServerIdentifiers(e) {
          return this.isMcpServerDedupeEnabled() ? this.coreConfigService.getGroupedServerIdentifiers(e) : [e];
        }
        getMcpSelectionPreferences() {
          return this.cachedPreferences !== void 0 ? this.cachedPreferences : (this.cachedPreferences = this.readMcpSelectionPreferences(), this.cachedPreferences);
        }
        readMcpSelectionPreferences() {
          const e = this.storageService.get(hsr, 0);
          if (!e) return {};
          try {
            const t = JSON.parse(e);
            if (!up(t)) return {};
            const n = {};
            for (const [i, r] of Object.entries(t)) typeof i == "string" && Array.isArray(r) && r.every(s => typeof s == "string") && (n[i] = r);
            return n;
          } catch {
            return {};
          }
        }
        storeMcpSelectionPreferences(e) {
          this.storageService.store(hsr, JSON.stringify(e), 0, 1);
        }
        getMcpSelectionPreference(e) {
          return this.getMcpSelectionPreferences()[this.getStorageKey(e)];
        }
        setMcpSelectionPreference(e, t) {
          this.storeMcpSelectionPreferences({
            ...this.getMcpSelectionPreferences(),
            [this.getStorageKey(e)]: t
          });
        }
        deleteMcpSelectionPreference(e) {
          const t = this.getStorageKey(e),
            n = this.getMcpSelectionPreferences();
          if (n[t] === void 0) return;
          const i = {
            ...n
          };
          delete i[t], this.storeMcpSelectionPreferences(i);
        }
        getStorageKey(e) {
          let t = this.storageKeyCache.get(e);
          return t === void 0 && (t = G2_(e), this.storageKeyCache.set(e, t)), t;
        }
        isMcpServerDedupeEnabled() {
          return this.experimentsService.checkFeatureGate(y8h, {
            disableExposureLog: !1
          });
        }
      }, msr = re([C(0, _n), C(1, zr)], msr), un($Kt, msr, 1);
    }
  });
function V2_(e) {
  return e.type === "streamableHttp" && Qms({
    identifier: e.identifier,
    serverUrl: e.url
  });
}
function FNo(e) {
  return e === "authenticate" || e === "user_logout";
}
function S8h(e) {
  return e instanceof Error && (e instanceof n2o || e[t2o] === !0 || e.isMcpMetadataAbortError === !0);
}
function q2_(e) {
  const t = e.replace(/((?:access_token|refresh_token|id_token|client_secret|authorization|code|password|assertion|token|secret)[^:=\r\n]{0,32}[:=]\s*["']?)([^"',\s&}]+)/gi, "$1[REDACTED]").replace(/(\bBearer\s+)([A-Za-z0-9\-._~+/]+=*)/gi, "$1[REDACTED]");
  return t.length > 256 ? `${t.slice(0, 253)}...` : t;
}
function BNo(e, t) {
  return !Number.isFinite(e) || e <= 0 ? t : Math.trunc(e);
}
async function xTt(e, t, n, i) {
  let r;
  const s = new Promise((o, a) => {
    r = setTimeout(() => {
      const c = new D8h(n, t);
      a(c), i?.abort(c);
    }, t);
  });
  try {
    return await Promise.race([e(), s]);
  } finally {
    r !== void 0 && clearTimeout(r);
  }
}
async function UNo(e, t, n, i) {
  const r = performance.now();
  try {
    const s = await i(),
      o = performance.now() - r;
    return e.setAttribute("mcp.ipc.duration_ms", String(o)), e.setAttribute("mcp.ipc.outcome", "success"), n.distribution({
      stat: "mcp.ipc.duration_ms",
      value: o,
      tags: {
        name: t,
        outcome: "success"
      }
    }), n.increment({
      stat: "mcp.ipc.count",
      tags: {
        name: t,
        outcome: "success"
      }
    }), s;
  } catch (s) {
    const o = performance.now() - r;
    throw e.setAttribute("mcp.ipc.duration_ms", String(o)), e.setAttribute("mcp.ipc.outcome", "error"), n.distribution({
      stat: "mcp.ipc.duration_ms",
      value: o,
      tags: {
        name: t,
        outcome: "error"
      }
    }), n.increment({
      stat: "mcp.ipc.count",
      tags: {
        name: t,
        outcome: "error"
      }
    }), s;
  }
}
function $No(e) {
  if (!e) return {};
  try {
    return JSON.parse(e);
  } catch {
    return {};
  }
}
function z2_(e) {
  const t = $No(e);
  if (!t || typeof t != "object") return [];
  const n = t,
    i = new Set(n.required ?? []);
  return Object.keys(n.properties ?? {}).sort().map(r => ({
    name: r,
    description: n.properties?.[r]?.description,
    required: i.has(r)
  }));
}
function gsr(e) {
  return typeof e.ensureConnected == "function";
}
function HNo(e) {
  return e !== void 0 && L8h.has(e);
}
function k8h(e) {
  for (const [t, n] of Object.entries(VKt)) if (n === e) return t;
}
function K2_(e) {
  switch (e?.rowKind) {
    case "team":
      return "team";
    case "plugin":
    case "custom":
      return "user";
    default:
      return "unknown";
  }
}
function Y2_(e) {
  if (e === void 0) return "none";
  if (e.type !== "error") return e.type;
  const t = k8h(e.error);
  return t !== void 0 ? t : e.error === GKt || e.error === jKt ? "admin_blocked" : "error";
}
function X2_(e) {
  return e !== void 0 && Object.values(VKt).includes(e);
}
function CEe(e) {
  return e.type === "streamableHttp" ? "http" : "stdio";
}
function QNe(e) {
  return e.type === "streamableHttp" ? hT_(e.url) : "stdio";
}
function w8h(e, t) {
  if (!e.includes("*")) return e === t;
  const i = e.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${i}$`).test(t);
}
function Z2_(e, t) {
  return w8h(e, t) || N_o(t, [e]);
}
function C8h(e) {
  if (e.command) return e.args && e.args.length > 0 ? `${e.command} ${e.args.join(" ")}` : e.command;
}
function WNo(e) {
  const t = e;
  return Y4h({
    mode: t.toolAllowlistMode,
    tools: t.toolAllowlist
  });
}
function GNo(e) {
  return typeof e == "string" && O8h.has(e) ? e : "all";
}
function T8h(e) {
  return _2_(e) === "declared_read" ? "reads" : "writes";
}