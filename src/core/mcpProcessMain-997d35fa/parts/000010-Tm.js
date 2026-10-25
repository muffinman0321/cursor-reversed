function Tm(e) {
  const t = e.baseFetch ?? (globalThis.fetch ? globalThis.fetch.bind(globalThis) : void 0);
  if (t !== void 0) return fs(e.host, e.transportType, Qi({
    identifier: e.identifier,
    host: e.host,
    serverInfo: e.serverInfo,
    serverUrl: e.serverUrl,
    transportType: e.transportType,
    commandsVersion: e.commandsVersion,
    extraMetadata: e.extraMetadata
  }), t);
}
var km,
  Bl = k({
    "http-exchange-logging.ts"() {
      "use strict";

      h(), tp(), Gt(), zr(), Zi(), km = Tm;
    }
  });
function h8(e) {
  if (Cl.has(e.name)) return !0;
  const t = e.errorCode;
  return typeof t == "string" && Vi.has(t.toLowerCase());
}
function f8(e) {
  const t = e.cause,
    r = e.code ?? (t && typeof t == "object" && "code" in t ? t.code : void 0);
  return typeof r == "string" ? r : void 0;
}
function p8(e) {
  return Om.test(e) ? !1 : Lm.some(t => t.test(e));
}
async function g8(e) {
  if (!e) return eo;
  try {
    const t = await e(Im);
    return !t || typeof t != "object" ? eo : {
      classifyBeforeWipe: typeof t.classifyBeforeWipe == "boolean" ? t.classifyBeforeWipe : !1
    };
  } catch {
    return eo;
  }
}
function zl(e) {
  if (!(e instanceof Error) || rp(e, {
    allowInvalidGrantGeneric: !0
  })) return !1;
  if (Pm.has(e.name)) return !0;
  const t = e.message ?? "";
  if (fi(t)) return !0;
  const r = At(e);
  if (r !== void 0 && Hr.has(r) || (r === 403 || r === 407) && !h8(e)) return !0;
  const n = f8(e);
  return !!(n !== void 0 && gi.has(n) || p8(t));
}
function _8(e) {
  return zl(e);
}
function m8(e, t) {
  const r = new Error(e instanceof Error ? e.message : t);
  return r.name = Ll, e !== void 0 && (r.cause = e), e instanceof Error && e.stack && (r.stack = e.stack), r;
}
var Im,
  eo,
  Pm,
  Om,
  Lm,
  Wl = k({
    "mcp-oauth-refresh-policy.ts"() {
      "use strict";

      h(), Qa(), pi(), _r(), hs(), Im = "mcp_oauth_refresh_policy", eo = {
        classifyBeforeWipe: !1
      }, Pm = new Set(["AbortError", "TimeoutError", "TemporarilyUnavailableError"]), Om = /net::ERR_(?:CERT_[A-Z_]+|SSL_[A-Z_]+|BAD_SSL_[A-Z_]+|BLOCKED_BY_[A-Z_]+|DISALLOWED_URL_SCHEME|UNKNOWN_URL_SCHEME|INVALID_[A-Z_]+|ACCESS_DENIED|NETWORK_ACCESS_DENIED|PROXY_AUTH_[A-Z_]+|INSUFFICIENT_RESOURCES|OUT_OF_MEMORY)\b/, Lm = _i.filter(e => e.source !== "fetch failed");
    }
  });
import { CallToolResultSchema as Cm } from "@modelcontextprotocol/sdk/types.js";
function de(e) {
  return Br(e);
}
function v8(e) {
  return e.replace(/[\s.]/g, "_").replace(/[^a-zA-Z0-9_-]/g, "");
}
function ps(e, t, r) {
  const n = `Invalid ${t} response`;
  return de(e).error(`${n}: ${JSON.stringify(r)}`), {
    kind: "invalid_response",
    items: [],
    message: n
  };
}
function y8(e) {
  if (!(e instanceof Error)) return !1;
  const t = e.message.toLowerCase();
  return t.includes("method not found") || t.includes("unsupported") || t.includes("not supported") || t.includes("-32601");
}
function ct(e, t, r = "distribution", n = []) {
  er(e, t, r, ["commands_version:v2", `mcp_version:${Xi()}`, ...n]);
}
var Gl,
  Kl,
  xm = k({
    "client-adapter.ts"() {
      "use strict";

      h(), ff(), $a(), Af(), z_(), ln(), zr(), un(), bm(), _r(), Zi(), Gl = class {
        constructor(e) {
          this.page = e;
        }
      }, Kl = class {
        constructor(e, t, r, n, s) {
          this.serverName = t, this.identifier = r, this.deps = n, this.lastInlineReconnectAtMs = 0, this.client = e, this.config = s, this.toolsCache = new hi(1e3 * 60 * 60 * 24), this.instructionsCache = new hi(1e3 * 60 * 60 * 24), this.resourcesCache = new hi(1e3 * 60 * 60 * 24);
        }
        classifyAndReport(e, t, r = !0) {
          const n = this.deps.getServerInfo(this.identifier)?.type,
            s = qe(e, n);
          return Ji({
            identifier: this.identifier,
            phase: t,
            error: e,
            serverType: n,
            classification: s,
            captureException: r && !s.retryable && s.reason !== "auth"
          }), s;
        }
        maybeLogToolCallTimeout(e) {
          if (!cE(e.error)) return;
          const t = lE(e.durationMs, e.idleTimeoutMs, e.maxTotalTimeoutMs),
            r = e.error instanceof Error ? e.error.message : String(e.error);
          de(this.identifier).warn(`MCP tool call timed out (${t}): ${e.toolName}`, {
            event: "mcp_tool_call_timeout",
            toolName: e.toolName,
            toolCallId: e.toolCallId,
            durationMs: e.durationMs,
            idleTimeoutMs: e.idleTimeoutMs,
            maxTotalTimeoutMs: e.maxTotalTimeoutMs,
            timeoutKind: t,
            entryPoint: e.entryPoint,
            errorMessage: r
          }), ct("mcp.ext.tool_call_timeout", 1, "increment", [`timeout_kind:${t}`, `entry_point:${e.entryPoint}`]);
        }
        async listAllPages(e, t, r) {
          try {
            return {
              ok: !0,
              items: await ZS({
                fetchPage: s => e(s === void 0 ? void 0 : {
                  cursor: s
                }, {
                  signal: r
                }),
                itemsOf: s => {
                  const i = t(s);
                  if (!i || !Array.isArray(i)) throw new Gl(s);
                  return i;
                },
                nextCursorOf: s => s?.nextCursor
              })
            };
          } catch (n) {
            if (n instanceof Gl) return {
              ok: !1,
              invalidPage: n.page
            };
            throw n;
          }
        }
        async listAllTools(e) {
          const t = await this.listAllPages((r, n) => this.client.listTools(r, n), r => r?.tools, e);
          return t.ok ? {
            kind: "success",
            tools: t.items
          } : ps(this.identifier, "tools", t.invalidPage);
        }
        async listToolsWithCapabilityProbe(e) {
          if (e?.throwIfAborted(), this.client.getServerCapabilities()?.tools) return await this.listAllTools(e);
          try {
            return await this.listAllTools(e);
          } catch (r) {
            if (y8(r)) return {
              kind: "unsupported"
            };
            throw r;
          }
        }
        emitDegradedIfApplicable(e) {
          const t = this.deps.getServerInfo(this.identifier);
          if (t?.type === "stdio") return;
          const r = e.httpStatus;
          (r === 429 || r === 503) && this.deps.dispatchEvents(this.identifier, [{
            target: "connection",
            kind: "request_degraded",
            reason: `HTTP ${r}`
          }], t);
        }
        async getTools(e, t) {
          return await this.toolsCache.get(async () => await this.withSessionTerminationRetry(async () => {
            const r = await this.listToolsWithCapabilityProbe(t);
            return r.kind !== "success" ? [] : r.tools.map(n => ({
              name: n.name,
              description: n.description || void 0,
              inputSchema: n.inputSchema,
              outputSchema: n.outputSchema,
              title: n.title,
              annotations: Ua(n.annotations, n._meta),
              _meta: n._meta
            }));
          }, 0, t));
        }
        invalidateToolsCache() {
          this.toolsCache.invalidate();
        }
        invalidateToolsCacheKeepingStale() {
          this.toolsCache.invalidateKeepingStale();
        }
        invalidateResourcesCache() {
          this.resourcesCache.invalidate();
        }
        invalidateResourcesCacheKeepingStale() {
          this.resourcesCache.invalidateKeepingStale();
        }
        invalidateInstructionsCache() {
          this.instructionsCache.invalidate();
        }
        invalidateInstructionsCacheKeepingStale() {
          this.instructionsCache.invalidateKeepingStale();
        }
        async callTool(e, t, r, n, s) {
          const i = this.deps.toolNameMap.get(t) || t;
          s && this.deps.currentElicitationProvider.set(this.identifier, s);
          const o = Date.now(),
            a = {
              identifier: this.identifier,
              serverInfo: this.deps.getServerInfo(this.identifier)
            },
            c = M_(l => {
              de(this.identifier).debug(`ProgressNotification received for ${n}`, {
                progress: l
              }), this.deps.executeCommand("mcp.progressNotification", {
                serverIdentifier: this.identifier,
                progressToken: n,
                notification: l,
                toolCallId: n
              });
            }, void 0, a);
          try {
            const l = await this.withToolCallRetry(async () => {
              const u = D_(c, o);
              if (u === null) throw N_();
              const d = await this.client.callTool({
                name: i,
                arguments: r,
                _meta: {
                  progressToken: n
                }
              }, Cm, u);
              return {
                structuredContent: d.structuredContent,
                content: d.content,
                isError: d.isError === !0
              };
            });
            return ct("mcp.ext.tool_call_duration_ms", Date.now() - o), ct("mcp.ext.tool_call_success", 1, "increment"), l;
          } catch (l) {
            const u = Date.now() - o;
            ct("mcp.ext.tool_call_duration_ms", u), this.maybeLogToolCallTimeout({
              error: l,
              toolName: i,
              toolCallId: n,
              durationMs: u,
              idleTimeoutMs: c.timeout,
              maxTotalTimeoutMs: c.maxTotalTimeout,
              entryPoint: "callTool"
            });
            const d = this.classifyAndReport(l, "tool_call");
            throw ct("mcp.ext.tool_call_error", 1, "increment", _m(d)), l;
          } finally {
            s && this.deps.currentElicitationProvider.delete(this.identifier);
          }
        }
        async getInstructions(e, t) {
          return await this.instructionsCache.get(async () => await this.withSessionTerminationRetry(async () => await this.client.getInstructions(), 0, t));
        }
        async getState(e) {
          const t = this.deps.getStatus(this.identifier);
          if (!t) return {
            kind: "loading"
          };
          switch (t.type) {
            case "initializing":
            case "disconnected":
              return {
                kind: "loading"
              };
            case "needsAuth":
              return {
                kind: "requires_authentication",
                url: t.authorizationUrl,
                callback: async r => {
                  de(this.identifier).debug("OAuth callback received via getState");
                }
              };
            case "connected":
            case "degraded":
              return {
                kind: "ready"
              };
            case "error":
              return {
                kind: "ready"
              };
            default:
              return {
                kind: "loading"
              };
          }
        }
        async listResources(e, t) {
          return await this.resourcesCache.get(async () => await this.withSessionTerminationRetry(async () => {
            if (!(this.client.getServerCapabilities() ?? {
              resources: !1
            }).resources) return [];
            const n = await this.listAllPages((s, i) => this.client.listResources(s, i), s => s?.resources, t);
            return n.ok ? n.items.map(s => ({
              uri: s.uri,
              name: s.name,
              description: s.description,
              mimeType: s.mimeType,
              annotations: s.annotations
            })) : (ps(this.identifier, "resources", n.invalidPage), []);
          }, 0, t)).then(r => ({
            resources: r
          }));
        }
        async readResource(e, t, r) {
          return await this.withSessionTerminationRetry(async () => ({
            contents: (await this.client.readResource({
              uri: t.uri
            }, {
              signal: r
            })).contents || []
          }), 0, r);
        }
        async listPrompts(e, t) {
          return (this.client.getServerCapabilities() ?? {
            prompts: !1
          }).prompts ? await this.withSessionTerminationRetry(async () => {
            const n = await this.listAllPages((s, i) => this.client.listPrompts(s, i), s => s?.prompts, t);
            return n.ok ? n.items.map(s => ({
              name: s.name,
              description: s.description || void 0,
              arguments: s.arguments?.map(i => ({
                name: i.name,
                description: i.description || void 0,
                required: i.required
              }))
            })) : (ps(this.identifier, "prompts", n.invalidPage), []);
          }, 0, t) : [];
        }
        async getPrompt(e, t, r, n) {
          return await this.withSessionTerminationRetry(async () => ({
            messages: (await this.client.getPrompt({
              name: t,
              arguments: r || {}
            }, {
              signal: n
            })).messages?.map(o => {
              const a = Array.isArray(o.content) ? o.content : [];
              return {
                role: o.role,
                content: a.map(c => c.type === "text" ? {
                  type: "text",
                  text: c.text || ""
                } : c.type === "image" ? {
                  type: "image",
                  data: c.data || "",
                  mimeType: c.mimeType
                } : {
                  type: "text",
                  text: ""
                })
              };
            }) || []
          }), 0, n);
        }
        async getToolsForUI(e) {
          return await this.withSessionTerminationRetry(async () => {
            const t = await this.listToolsWithCapabilityProbe(e);
            switch (t.kind) {
              case "unsupported":
                return {
                  kind: "unsupported",
                  items: []
                };
              case "invalid_response":
                return {
                  kind: "invalid_response",
                  items: [],
                  message: t.message
                };
              case "success":
                break;
              default:
                {
                  const r = t;
                  throw new Error(`Unhandled tool probe result: ${JSON.stringify(r)}`);
                }
            }
            return de(this.identifier).debug(`listOfferings: Found ${t.tools.length} tools`), this.deps.toolNameMap.clear(), {
              kind: "success",
              items: t.tools.map(r => {
                const n = r.inputSchema,
                  s = v8(r.name);
                this.deps.toolNameMap.set(s, r.name);
                const i = !n?.properties || Object.keys(n.properties).length === 0,
                  o = r.outputSchema ? JSON.stringify(r.outputSchema) : void 0;
                return i ? {
                  name: s,
                  originalName: r.name,
                  description: r.description || "",
                  parameters: JSON.stringify({
                    type: "object",
                    properties: {}
                  }),
                  outputSchema: o,
                  title: r.title,
                  annotations: Ua(r.annotations, r._meta),
                  _meta: r._meta
                } : {
                  name: s,
                  originalName: r.name,
                  description: r.description || "",
                  parameters: JSON.stringify(r.inputSchema),
                  outputSchema: o,
                  title: r.title,
                  annotations: Ua(r.annotations, r._meta),
                  _meta: r._meta
                };
              })
            };
          }, 0, e);
        }
        async getPromptsForUI(e) {
          return await this.withSessionTerminationRetry(async () => {
            if (!(this.client.getServerCapabilities() ?? {
              prompts: !1
            }).prompts) return {
              kind: "unsupported",
              items: []
            };
            const r = await this.listAllPages((n, s) => this.client.listPrompts(n, s), n => n?.prompts, e);
            return r.ok ? (de(this.identifier).debug(`listPrompts: Found ${r.items.length} prompts`), {
              kind: "success",
              items: r.items.map(n => {
                const s = {
                  type: "object",
                  properties: {},
                  required: []
                };
                if (n.arguments && Array.isArray(n.arguments)) for (const i of n.arguments) s.properties[i.name] = {
                  type: "string",
                  description: i.description || ""
                }, i.required && s.required.push(i.name);
                return {
                  name: n.name,
                  description: n.description || "",
                  parameters: JSON.stringify(s)
                };
              })
            }) : ps(this.identifier, "prompts", r.invalidPage);
          }, 0, e);
        }
        async getResourcesForUI(e) {
          return await this.withSessionTerminationRetry(async () => {
            if (!(this.client.getServerCapabilities() ?? {
              resources: !1
            }).resources) return {
              kind: "unsupported",
              items: []
            };
            const r = await this.listAllPages((n, s) => this.client.listResources(n, s), n => n?.resources, e);
            return r.ok ? (de(this.identifier).debug(`listResources: Found ${r.items.length} resources`), {
              kind: "success",
              items: r.items.map(n => ({
                uri: n.uri,
                name: n.name,
                description: n.description,
                mimeType: n.mimeType,
                annotations: n.annotations
              }))
            }) : ps(this.identifier, "resources", r.invalidPage);
          }, 0, e);
        }
        async listOfferingsForUI(e) {
          const t = Date.now();
          let r = !1,
            n;
          const s = $l(this.identifier);
          if (s !== void 0) {
            const f = Math.max(1, Math.ceil(s / 1e3)),
              p = {
                reason: "http_4xx",
                retryable: !0,
                httpStatus: 429
              },
              g = () => ({
                kind: "failure",
                items: [],
                authRelated: !1,
                failure: p,
                message: `Rate limited by provider; retry after ${f}s`
              });
            return {
              offerings: {
                tools: [],
                prompts: [],
                resources: []
              },
              outcomes: {
                tools: g(),
                prompts: g(),
                resources: g()
              }
            };
          }
          const i = (f, p) => p.catch(g => {
              if (i8(g, e)) return {
                kind: "aborted",
                items: []
              };
              const _ = Qt(g);
              _ && n === void 0 && (r = !0, n = g);
              const m = this.classifyAndReport(g, "list_offerings", !1);
              return {
                kind: "failure",
                items: [],
                authRelated: _,
                failure: m,
                message: g instanceof Error ? g.message : String(g)
              };
            }),
            o = await i("tools", this.getToolsForUI(e)),
            a = await i("prompts", this.getPromptsForUI(e)),
            c = await i("resources", this.getResourcesForUI(e)),
            l = {
              offerings: {
                tools: o.items,
                prompts: a.items,
                resources: c.items
              },
              outcomes: {
                tools: o,
                prompts: a,
                resources: c
              }
            },
            {
              offerings: u
            } = l,
            d = [["tools", o], ["prompts", a], ["resources", c]].flatMap(([f, p]) => p.kind === "aborted" ? [{
              subCall: f,
              authRelated: !1,
              reason: "aborted",
              message: "metadata refresh aborted"
            }] : p.kind === "failure" ? [{
              subCall: f,
              authRelated: p.authRelated,
              reason: p.failure.reason,
              message: p.message
            }] : []);
          if (d.length > 0) {
            const f = d.map(g => `${g.subCall}(authRelated=${g.authRelated}, reason=${g.reason}): ${g.message}`).join(" | "),
              p = `listOfferingsForUI sub-call failed (count=${d.length}): ${f}`;
            d.every(g => g.reason === "aborted") ? de(this.identifier).debug(p) : de(this.identifier).warn(p);
          }
          if (ct("mcp.ext.list_offerings_duration_ms", Date.now() - t), ct("mcp.ext.list_offerings_tool_count", u.tools.length), de(this.identifier).debug(`Found ${u.tools.length} tools, ${u.prompts.length} prompts, and ${u.resources.length} resources`), r) {
            const f = n,
              p = f instanceof Error ? f.message : String(f);
            de(this.identifier).warn("Auth error detected in listOfferingsForUI");
            const g = this.deps.getStatus(this.identifier),
              _ = this.deps.getAuthState(this.identifier);
            if (g?.type === "needsAuth" || _.type === "needsUserAuth") return de(this.identifier).debug("listOfferingsForUI: skipping operation_auth_failed dispatch (server already awaiting interactive auth)"), l;
            const m = dm({
              hasResults: u.tools.length > 0 || u.prompts.length > 0 || u.resources.length > 0,
              authError: p,
              authState: _
            });
            if (m.length > 0) {
              const v = this.deps.getServerInfo(this.identifier);
              this.deps.dispatchEvents(this.identifier, m, v);
            }
          }
          return l;
        }
        async callToolForUI(e, t, r, n) {
          const s = this.deps.toolNameMap.get(e) || e;
          de(this.identifier).debug(`Calling tool '${s}' with toolCallId: ${r}`), t && de(this.identifier).debug(`Tool arguments: ${JSON.stringify(t)}`, void 0, {
            localOnly: !0
          }), n && this.deps.currentElicitationProvider.set(this.identifier, n);
          const i = Date.now(),
            o = {
              identifier: this.identifier,
              serverInfo: this.deps.getServerInfo(this.identifier)
            },
            a = M_(c => {
              de(this.identifier).debug(`ProgressNotification received for ${r}`, {
                progress: c
              }), this.deps.executeCommand("mcp.progressNotification", {
                serverIdentifier: this.identifier,
                progressToken: r,
                notification: c,
                toolCallId: r
              });
            }, void 0, o);
          try {
            r && this.deps.currentToolCallContext.set(this.identifier, r);
            const c = await this.withToolCallRetry(async () => {
              const l = D_(a, i);
              if (l === null) throw N_();
              return this.client.callTool({
                name: s,
                arguments: t,
                _meta: {
                  progressToken: r
                }
              }, Cm, l);
            });
            return de(this.identifier).debug(`Successfully called tool '${s}'`), r && this.deps.currentToolCallContext.delete(this.identifier), ct("mcp.ext.tool_call_duration_ms", Date.now() - i), ct("mcp.ext.tool_call_success", 1, "increment"), {
              result: c
            };
          } catch (c) {
            const l = Date.now() - i;
            de(this.identifier).error(`Error calling tool '${s}': ${c instanceof Error ? c.message : String(c)}`, c instanceof Error ? c : void 0), r && this.deps.currentToolCallContext.delete(this.identifier), ct("mcp.ext.tool_call_duration_ms", l), this.maybeLogToolCallTimeout({
              error: c,
              toolName: s,
              toolCallId: r,
              durationMs: l,
              idleTimeoutMs: a.timeout,
              maxTotalTimeoutMs: a.maxTotalTimeout,
              entryPoint: "callToolForUI"
            });
            const u = this.classifyAndReport(c, "tool_call");
            return ct("mcp.ext.tool_call_error", 1, "increment", _m(u)), this.emitDegradedIfApplicable(u), {
              result: {
                error: c instanceof Error ? c.message : String(c)
              }
            };
          } finally {
            n && this.deps.currentElicitationProvider.delete(this.identifier);
          }
        }
        async getInstructionsForUI(e) {
          try {
            return {
              instructions: await this.withSessionTerminationRetry(async () => this.client.getInstructions(), 0, e)
            };
          } catch (t) {
            return de(this.identifier).error(`Error fetching instructions: ${t instanceof Error ? t.message : String(t)}`, t instanceof Error ? t : void 0), this.classifyAndReport(t, "get_instructions"), {
              instructions: ""
            };
          }
        }
        async getPromptForUI(e, t, r) {
          de(this.identifier).debug(`Getting prompt '${e}'`), t && de(this.identifier).debug(`Prompt arguments: ${JSON.stringify(t)}`, void 0, {
            localOnly: !0
          });
          try {
            const n = {};
            if (t) for (const [i, o] of Object.entries(t)) n[i] = typeof o == "string" ? o : JSON.stringify(o);
            const s = await this.withSessionTerminationRetry(async () => this.client.getPrompt({
              name: e,
              arguments: n
            }, {
              signal: r
            }), 0, r);
            return de(this.identifier).debug(`Successfully retrieved prompt '${e}'`), {
              result: s
            };
          } catch (n) {
            return de(this.identifier).error(`Error getting prompt '${e}': ${n instanceof Error ? n.message : String(n)}`, n instanceof Error ? n : void 0), this.classifyAndReport(n, "get_prompt"), {
              result: {
                error: n instanceof Error ? n.message : String(n)
              }
            };
          }
        }
        async readResourceForUI(e, t) {
          de(this.identifier).debug(`Reading resource: ${e}`);
          try {
            const r = await this.withSessionTerminationRetry(async () => this.client.readResource({
              uri: e
            }, {
              signal: t
            }), 0, t);
            return de(this.identifier).debug(`Successfully read resource: ${e}`), {
              result: r
            };
          } catch (r) {
            return de(this.identifier).error(`Error reading resource '${e}': ${r instanceof Error ? r.message : String(r)}`, r instanceof Error ? r : void 0), this.classifyAndReport(r, "read_resource"), {
              result: {
                error: r instanceof Error ? r.message : String(r)
              }
            };
          }
        }
        async reinitializeTransportAndRestoreElicitation(e) {
          const t = this.deps.currentElicitationProvider.get(this.identifier);
          await this.deps.reinitializeStreamableHttpConnection(this.identifier, e, this), t && this.deps.currentElicitationProvider.set(this.identifier, t);
        }
        async withSessionTerminationRetry(e, t = 0, r) {
          r?.throwIfAborted();
          try {
            return await e();
          } catch (n) {
            r?.throwIfAborted();
            const s = this.deps.getServerInfo(this.identifier);
            if (!s || t >= 1 || !cn(n, s.type)) throw n;
            return de(this.identifier).info("Detected session termination, re-initializing connection before retry"), await this.reinitializeTransportAndRestoreElicitation(s), this.withSessionTerminationRetry(e, t + 1, r);
          }
        }
        async withToolCallRetry(e, t = 0) {
          try {
            return await e();
          } catch (r) {
            const n = this.deps.getServerInfo(this.identifier);
            if (!n || t >= 1) throw r;
            const s = cn(r, n.type),
              o = qe(r, n.type).reason === "sibling_refreshed",
              a = r instanceof Error ? r : new Error(String(r)),
              c = !s && !o && n.type !== "stdio" && JS(a),
              l = this.deps.getStatus(this.identifier)?.type === "error";
            if (!s && !o && !(c && l)) throw r;
            if (!s && !o) {
              const f = Date.now(),
                p = this.deps.getInlineReconnectCooldownMs();
              if (f - this.lastInlineReconnectAtMs < p) throw de(this.identifier).info("Skipping inline reconnect during cooldown", {
                cooldownMs: p,
                msSinceLastReconnect: f - this.lastInlineReconnectAtMs
              }), r;
              this.lastInlineReconnectAtMs = f;
            }
            const d = s ? "Detected session termination, re-initializing connection before retry" : o ? "Sibling OAuth refresh completed, re-initializing connection before retrying tool call" : "FSM exhausted retries for network error, attempting inline recovery before tool call";
            return de(this.identifier).info(d), await this.reinitializeTransportAndRestoreElicitation(n), this.withToolCallRetry(e, t + 1);
          }
        }
      };
    }
  });
function gs({
  durationMs: e,
  status: t,
  transport: r,
  commandsVersion: n = "v1",
  failureReason: s,
  retryable: i,
  httpStatusCode: o
}) {
  const a = [`mcp_version:${Xi()}`, `status:${t}`, `transport:${r}`, `commands_version:${n}`];
  s !== void 0 && a.push(`failure_reason:${s}`), i !== void 0 && a.push(`retryable:${String(i)}`), o !== void 0 && a.push(`status_code:${String(o)}`), er("mcp.ext.connection_time_ms", e, "distribution", a), er("mcp.ext.connection_attempts", 1, "increment", a);
}
var Mm,
  Dm = k({
    "connection-metrics.ts"() {
      "use strict";

      h(), un(), Mm = gs;
    }
  });
function S8(e, t) {
  return t === "stdio" ? !1 : e.reason === "network" || e.reason === "timeout" || e.reason === "session_invalidated" ? !0 : e.httpStatus === 429 || e.httpStatus === 503;
}
function b8(e, t) {
  return t.failure.httpStatus === 429 || t.failure.httpStatus === 503 ? `${e}: HTTP ${t.failure.httpStatus}` : t.failure.reason === "session_invalidated" ? `${e}: session invalidated` : `${e}: ${t.message || t.failure.reason}`;
}
function Nm(e, t) {
  const {
      offerings: r,
      outcomes: n
    } = e,
    s = r.tools.length > 0 || r.prompts.length > 0 || r.resources.length > 0,
    i = Object.entries(n),
    o = i.some(([, u]) => u.kind === "success"),
    a = i.some(([, u]) => u.kind === "failure"),
    c = i.some(([, u]) => u.kind === "aborted");
  if (o) return {
    hasResults: s,
    hasSuccessfulSubCall: o,
    isAuthoritative: !0,
    wasAborted: c
  };
  const l = i.flatMap(([u, d]) => d.kind !== "failure" || !S8(d.failure, t) ? [] : [b8(u, d)]);
  return {
    hasResults: s,
    hasSuccessfulSubCall: o,
    isAuthoritative: !a && !c,
    wasAborted: c,
    degradedReason: l.length > 0 ? l.join(", ") : void 0
  };
}
var w8 = k({
  "offerings-types.ts"() {
    "use strict";

    h();
  }
});
function Um(e) {
  let t;
  try {
    t = new URL(e).hostname.toLowerCase();
  } catch {
    return !1;
  }
  return $m.has(t) || Ta(e)?.unauthenticatedConnect === !0;
}
var $m,
  Fm = k({
    "lazy-auth-hosts.ts"() {
      "use strict";

      h(), Be(), $m = new Set(["api.1inch.com"]);
    }
  });
function E8(e, t, r) {
  return Aa(e) ? async (n, s) => {
    const i = typeof n == "string" ? n : n.href;
    if (!Aa({
      identifier: e.identifier,
      serverUrl: i
    })) return r(n, s);
    const o = await t();
    if (!o?.trim()) throw new Error("Cursor access token is required for Origin MCP");
    const a = new Headers(s?.headers);
    return a.set("Authorization", `Bearer ${o}`), a.has(ql) || a.set(ql, globalThis.crypto.randomUUID()), r(n, {
      ...s,
      headers: a,
      redirect: "manual"
    });
  } : r;
}
var ql,
  A8 = k({
    "origin-mcp-cursor-auth.ts"() {
      "use strict";

      h(), Be(), ql = "x-request-id";
    }
  });
function R8(e) {
  return e?.getOAuthRefreshDiagnosticsForLog?.()?.refreshRetryClassificationEnabled === !0;
}
function Hm(e, t, r) {
  if (rm(e) || r?.isRetryableOAuthRefreshError?.(e)) return !0;
  if (e instanceof Error) {
    const n = qe(e, t);
    if (n.retryable && (n.reason === "network" || n.reason === "timeout" || n.reason === "sibling_refreshed")) return !0;
  }
  return !1;
}
function jl(e, t, r) {
  if (!R8(r) || Qt(e)) return !1;
  if (Hm(e, t, r)) return !0;
  if (e instanceof Error) {
    const s = e.cause;
    if (!Qt(s) && Hm(s, t, r)) return !0;
  }
  const n = r?.getOAuthRefreshDiagnosticsForLog?.();
  if (n?.precededByRefreshError) {
    const s = typeof n.errorMessage == "string" ? n.errorMessage : void 0;
    if (s && zl(new Error(s))) return !0;
  }
  return !1;
}
var T8 = k({
  "connect-needs-auth-retryability.ts"() {
    "use strict";

    h(), ln(), Wl(), hs();
  }
});
import { createHash as k8 } from "node:crypto";
import * as I8 from "node:fs";
import * as _s from "node:os";
import * as to from "node:path";
import { auth as P8 } from "@modelcontextprotocol/sdk/client/auth.js";
import { SSEClientTransport as Bm } from "@modelcontextprotocol/sdk/client/sse.js";
import { StdioClientTransport as O8 } from "@modelcontextprotocol/sdk/client/stdio.js";
import { StreamableHTTPClientTransport as L8 } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
function fe(e) {
  return Br(e);
}
function ro() {
  return Br("mcp-core.transport-factory");
}
function Vl(e) {
  try {
    return process.kill(e, 0), !0;
  } catch {
    return !1;
  }
}
async function C8(e, t = 4500) {
  if (e === null) return;
  const r = Date.now() + t;
  for (; Date.now() < r;) {
    if (!Vl(e)) return;
    await new Promise(n => setTimeout(n, 50));
  }
  if (Vl(e)) {
    try {
      process.kill(e, "SIGKILL");
    } catch {
      return;
    }
    for (; Date.now() < r + 500;) {
      if (!Vl(e)) return;
      await new Promise(n => setTimeout(n, 50));
    }
  }
}
function x8(e) {
  const t = e.close.bind(e);
  let r;
  return e.close = async () => {
    if (r) return r;
    const n = e.pid;
    return r = (async () => {
      try {
        await t();
      } finally {
        await C8(n);
      }
    })(), r;
  }, {
    waitForClose: () => r ?? Promise.resolve()
  };
}
function M8(e, t) {
  return Ee("stdioConnectFailuresAreNonRetryable", {
    identifier: e,
    serverInfo: t
  }) ?? !0;
}
function D8(e) {
  return e === void 0 ? "no_config" : e.enabled === !0 ? "sandbox_enabled" : e.enabled === !1 ? "controls_disabled" : "missing_enabled";
}
function Yl(e) {
  return e?.length ?? 0;
}
function N8(e) {
  if (e !== void 0) return k8("sha256").update(Xg(e)).digest("hex");
}
function zm(e) {
  if (!e) return;
  const t = e.toLowerCase();
  return t.includes("binary") ? "binary_unavailable" : t.includes("kernel") || t.includes("exit code 2") ? "unsupported_kernel" : t.includes("windows") ? "unsupported_platform" : t.includes("preflight") ? "preflight_failed" : "unknown";
}
function U8(e, t) {
  const r = D8(t),
    n = xh(t) !== void 0,
    s = N8(t),
    i = Yl(t?.mcpNetworkAllowlist),
    o = Yl(t?.mcpNetworkDenylist),
    a = Yl(t?.localAgentNetworkAllowlist),
    c = {
      event: "mcp_stdio_spawn_policy_decision",
      commandsVersion: "v2",
      sandboxed: n,
      sandboxReason: r,
      networkControlsEnabled: t?.enabled === !0,
      mcpNetworkMode: t?.mcpNetworkMode,
      mcpNetworkAllowlistCount: i,
      mcpNetworkDenylistCount: o,
      localAgentNetworkAllowlistCount: a,
      sandboxPolicyHash: s,
      hasMcpNetworkAllowlist: i > 0,
      hasMcpNetworkDenylist: o > 0,
      hasLocalAgentNetworkAllowlist: a > 0,
      win32UserExtensionUnsandbox: t?.win32UserExtensionUnsandbox === !0
    };
  fe(e).info(`MCP stdio spawn policy decision: sandboxed=${String(n)}, sandboxReason=${r}, networkControlsEnabled=${String(t?.enabled === !0)}, mcpNetworkMode=${t?.mcpNetworkMode ?? "unset"}, mcpNetworkAllowlistCount=${i}, mcpNetworkDenylistCount=${o}, localAgentNetworkAllowlistCount=${a}, sandboxPolicyHash=${s ?? "none"}`, c), er("mcp.ext.stdio_spawn_policy", 1, "increment", ["commands_version:v2", `mcp_version:${Xi()}`, `sandboxed:${String(n)}`, `sandbox_reason:${r}`, `network_controls_enabled:${String(t?.enabled === !0)}`]), t?.win32UserExtensionUnsandbox === !0 && er("mcp.ext.win32_user_extension_stdio_unsandbox", 1, "increment", ["commands_version:v2", `mcp_version:${Xi()}`]);
}