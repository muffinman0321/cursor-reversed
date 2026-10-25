class $h {
      constructor(e, t, r, n, s) {
        this.serverName = t, this.identifier = r, this.deps = n, this.lastInlineReconnectAtMs = 0, this.client = e, this.config = s, this.toolsCache = new Eh.B(864e5), this.instructionsCache = new Eh.B(864e5), this.resourcesCache = new Eh.B(864e5);
      }
      classifyAndReport(e, t, r = !0) {
        const n = this.deps.getServerInfo(this.identifier)?.type,
          s = (0, we.FI)(e, n);
        return (0, Ee.ef)({
          identifier: this.identifier,
          phase: t,
          error: e,
          serverType: n,
          classification: s,
          captureException: r && !s.retryable && "auth" !== s.reason
        }), s;
      }
      maybeLogToolCallTimeout(e) {
        if (!(0, Ih.Gv)(e.error)) return;
        const t = (0, Ih.WQ)(e.durationMs, e.idleTimeoutMs, e.maxTotalTimeoutMs),
          r = e.error instanceof Error ? e.error.message : String(e.error);
        Oh(this.identifier).warn(`MCP tool call timed out (${t}): ${e.toolName}`, {
          event: "mcp_tool_call_timeout",
          toolName: e.toolName,
          toolCallId: e.toolCallId,
          durationMs: e.durationMs,
          idleTimeoutMs: e.idleTimeoutMs,
          maxTotalTimeoutMs: e.maxTotalTimeoutMs,
          timeoutKind: t,
          entryPoint: e.entryPoint,
          errorMessage: r
        }), Rh("mcp.ext.tool_call_timeout", 1, "increment", [`timeout_kind:${t}`, `entry_point:${e.entryPoint}`]);
      }
      async listAllPages(e, t, r) {
        try {
          return {
            ok: !0,
            items: await (0, Th.e)({
              fetchPage: t => e(void 0 === t ? void 0 : {
                cursor: t
              }, {
                signal: r
              }),
              itemsOf: e => {
                const r = t(e);
                if (!r || !Array.isArray(r)) throw new Ch(e);
                return r;
              },
              nextCursorOf: e => e?.nextCursor
            })
          };
        } catch (e) {
          if (e instanceof Ch) return {
            ok: !1,
            invalidPage: e.page
          };
          throw e;
        }
      }
      async listAllTools(e) {
        const t = await this.listAllPages((e, t) => this.client.listTools(e, t), e => e?.tools, e);
        return t.ok ? {
          kind: "success",
          tools: t.items
        } : Ah(this.identifier, "tools", t.invalidPage);
      }
      async listToolsWithCapabilityProbe(e) {
        e?.throwIfAborted();
        const t = this.client.getServerCapabilities();
        if (t?.tools) return await this.listAllTools(e);
        try {
          return await this.listAllTools(e);
        } catch (e) {
          if (function (e) {
            if (!(e instanceof Error)) return !1;
            const t = e.message.toLowerCase();
            return t.includes("method not found") || t.includes("unsupported") || t.includes("not supported") || t.includes("-32601");
          }(e)) return {
            kind: "unsupported"
          };
          throw e;
        }
      }
      emitDegradedIfApplicable(e) {
        const t = this.deps.getServerInfo(this.identifier);
        if ("stdio" === t?.type) return;
        const r = e.httpStatus;
        429 !== r && 503 !== r || this.deps.dispatchEvents(this.identifier, [{
          target: "connection",
          kind: "request_degraded",
          reason: `HTTP ${r}`
        }], t);
      }
      async getTools(e, t) {
        return await this.toolsCache.get(async () => await this.withSessionTerminationRetry(async () => {
          const e = await this.listToolsWithCapabilityProbe(t);
          return "success" !== e.kind ? [] : e.tools.map(e => ({
            name: e.name,
            description: e.description || void 0,
            inputSchema: e.inputSchema,
            outputSchema: e.outputSchema,
            title: e.title,
            annotations: (0, xh.z9)(e.annotations, e._meta),
            _meta: e._meta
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
        const o = this.deps.toolNameMap.get(t) || t;
        s && this.deps.currentElicitationProvider.set(this.identifier, s);
        const i = Date.now(),
          a = {
            identifier: this.identifier,
            serverInfo: this.deps.getServerInfo(this.identifier)
          },
          c = (0, Ih.tz)(e => {
            Oh(this.identifier).debug(`ProgressNotification received for ${n}`, {
              progress: e
            }), this.deps.executeCommand("mcp.progressNotification", {
              serverIdentifier: this.identifier,
              progressToken: n,
              notification: e,
              toolCallId: n
            });
          }, void 0, a);
        try {
          const e = await this.withToolCallRetry(async () => {
            const e = (0, Ih.fh)(c, i);
            if (null === e) throw (0, Ih.yD)();
            const t = await this.client.callTool({
              name: o,
              arguments: r,
              _meta: {
                progressToken: n
              }
            }, oe.TF, e);
            return {
              structuredContent: t.structuredContent,
              content: t.content,
              isError: !0 === t.isError
            };
          });
          return Rh("mcp.ext.tool_call_duration_ms", Date.now() - i), Rh("mcp.ext.tool_call_success", 1, "increment"), e;
        } catch (e) {
          const t = Date.now() - i;
          Rh("mcp.ext.tool_call_duration_ms", t), this.maybeLogToolCallTimeout({
            error: e,
            toolName: o,
            toolCallId: n,
            durationMs: t,
            idleTimeoutMs: c.timeout,
            maxTotalTimeoutMs: c.maxTotalTimeout,
            entryPoint: "callTool"
          });
          const r = this.classifyAndReport(e, "tool_call");
          throw Rh("mcp.ext.tool_call_error", 1, "increment", (0, Ee.E7)(r)), e;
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
          default:
            return {
              kind: "loading"
            };
          case "needsAuth":
            return {
              kind: "requires_authentication",
              url: t.authorizationUrl,
              callback: async e => {
                Oh(this.identifier).debug("OAuth callback received via getState");
              }
            };
          case "connected":
          case "degraded":
          case "error":
            return {
              kind: "ready"
            };
        }
      }
      async listResources(e, t) {
        return await this.resourcesCache.get(async () => await this.withSessionTerminationRetry(async () => {
          if (!(this.client.getServerCapabilities() ?? {
            resources: !1
          }).resources) return [];
          const e = await this.listAllPages((e, t) => this.client.listResources(e, t), e => e?.resources, t);
          return e.ok ? e.items.map(e => ({
            uri: e.uri,
            name: e.name,
            description: e.description,
            mimeType: e.mimeType,
            annotations: e.annotations
          })) : (Ah(this.identifier, "resources", e.invalidPage), []);
        }, 0, t)).then(e => ({
          resources: e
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
          const e = await this.listAllPages((e, t) => this.client.listPrompts(e, t), e => e?.prompts, t);
          return e.ok ? e.items.map(e => ({
            name: e.name,
            description: e.description || void 0,
            arguments: e.arguments?.map(e => ({
              name: e.name,
              description: e.description || void 0,
              required: e.required
            }))
          })) : (Ah(this.identifier, "prompts", e.invalidPage), []);
        }, 0, t) : [];
      }
      async getPrompt(e, t, r, n) {
        return await this.withSessionTerminationRetry(async () => {
          const e = await this.client.getPrompt({
            name: t,
            arguments: r || {}
          }, {
            signal: n
          });
          return {
            messages: e.messages?.map(e => {
              const t = Array.isArray(e.content) ? e.content : [];
              return {
                role: e.role,
                content: t.map(e => "text" === e.type ? {
                  type: "text",
                  text: e.text || ""
                } : "image" === e.type ? {
                  type: "image",
                  data: e.data || "",
                  mimeType: e.mimeType
                } : {
                  type: "text",
                  text: ""
                })
              };
            }) || []
          };
        }, 0, n);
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
                const e = t;
                throw new Error(`Unhandled tool probe result: ${JSON.stringify(e)}`);
              }
          }
          return Oh(this.identifier).debug(`listOfferings: Found ${t.tools.length} tools`), this.deps.toolNameMap.clear(), {
            kind: "success",
            items: t.tools.map(e => {
              const t = e.inputSchema,
                r = e.name.replace(/[\s.]/g, "_").replace(/[^a-zA-Z0-9_-]/g, "");
              this.deps.toolNameMap.set(r, e.name);
              const n = !t?.properties || 0 === Object.keys(t.properties).length,
                s = e.outputSchema ? JSON.stringify(e.outputSchema) : void 0;
              return n ? {
                name: r,
                originalName: e.name,
                description: e.description || "",
                parameters: JSON.stringify({
                  type: "object",
                  properties: {}
                }),
                outputSchema: s,
                title: e.title,
                annotations: (0, xh.z9)(e.annotations, e._meta),
                _meta: e._meta
              } : {
                name: r,
                originalName: e.name,
                description: e.description || "",
                parameters: JSON.stringify(e.inputSchema),
                outputSchema: s,
                title: e.title,
                annotations: (0, xh.z9)(e.annotations, e._meta),
                _meta: e._meta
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
          const t = await this.listAllPages((e, t) => this.client.listPrompts(e, t), e => e?.prompts, e);
          return t.ok ? (Oh(this.identifier).debug(`listPrompts: Found ${t.items.length} prompts`), {
            kind: "success",
            items: t.items.map(e => {
              const t = {
                type: "object",
                properties: {},
                required: []
              };
              if (e.arguments && Array.isArray(e.arguments)) for (const r of e.arguments) t.properties[r.name] = {
                type: "string",
                description: r.description || ""
              }, r.required && t.required.push(r.name);
              return {
                name: e.name,
                description: e.description || "",
                parameters: JSON.stringify(t)
              };
            })
          }) : Ah(this.identifier, "prompts", t.invalidPage);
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
          const t = await this.listAllPages((e, t) => this.client.listResources(e, t), e => e?.resources, e);
          return t.ok ? (Oh(this.identifier).debug(`listResources: Found ${t.items.length} resources`), {
            kind: "success",
            items: t.items.map(e => ({
              uri: e.uri,
              name: e.name,
              description: e.description,
              mimeType: e.mimeType,
              annotations: e.annotations
            }))
          }) : Ah(this.identifier, "resources", t.invalidPage);
        }, 0, e);
      }
      async listOfferingsForUI(e) {
        const t = Date.now();
        let r,
          n = !1;
        const s = Ke(this.identifier);
        if (void 0 !== s) {
          const e = Math.max(1, Math.ceil(s / 1e3)),
            t = {
              reason: "http_4xx",
              retryable: !0,
              httpStatus: 429
            },
            r = () => ({
              kind: "failure",
              items: [],
              authRelated: !1,
              failure: t,
              message: `Rate limited by provider; retry after ${e}s`
            });
          return {
            offerings: {
              tools: [],
              prompts: [],
              resources: []
            },
            outcomes: {
              tools: r(),
              prompts: r(),
              resources: r()
            }
          };
        }
        const o = (t, s) => s.catch(t => {
            if ((0, Ph.zf)(t, e)) return {
              kind: "aborted",
              items: []
            };
            const s = (0, we.qw)(t);
            s && void 0 === r && (n = !0, r = t);
            return {
              kind: "failure",
              items: [],
              authRelated: s,
              failure: this.classifyAndReport(t, "list_offerings", !1),
              message: t instanceof Error ? t.message : String(t)
            };
          }),
          i = await o(0, this.getToolsForUI(e)),
          a = await o(0, this.getPromptsForUI(e)),
          c = await o(0, this.getResourcesForUI(e)),
          u = {
            offerings: {
              tools: i.items,
              prompts: a.items,
              resources: c.items
            },
            outcomes: {
              tools: i,
              prompts: a,
              resources: c
            }
          },
          {
            offerings: l
          } = u,
          d = [["tools", i], ["prompts", a], ["resources", c]].flatMap(([e, t]) => "aborted" === t.kind ? [{
            subCall: e,
            authRelated: !1,
            reason: "aborted",
            message: "metadata refresh aborted"
          }] : "failure" === t.kind ? [{
            subCall: e,
            authRelated: t.authRelated,
            reason: t.failure.reason,
            message: t.message
          }] : []);
        if (d.length > 0) {
          const e = d.map(e => `${e.subCall}(authRelated=${e.authRelated}, reason=${e.reason}): ${e.message}`).join(" | "),
            t = `listOfferingsForUI sub-call failed (count=${d.length}): ${e}`;
          d.every(e => "aborted" === e.reason) ? Oh(this.identifier).debug(t) : Oh(this.identifier).warn(t);
        }
        if (Rh("mcp.ext.list_offerings_duration_ms", Date.now() - t), Rh("mcp.ext.list_offerings_tool_count", l.tools.length), Oh(this.identifier).debug(`Found ${l.tools.length} tools, ${l.prompts.length} prompts, and ${l.resources.length} resources`), n) {
          const e = r,
            t = e instanceof Error ? e.message : String(e);
          Oh(this.identifier).warn("Auth error detected in listOfferingsForUI");
          const n = this.deps.getStatus(this.identifier),
            s = this.deps.getAuthState(this.identifier);
          if ("needsAuth" === n?.type || "needsUserAuth" === s.type) return Oh(this.identifier).debug("listOfferingsForUI: skipping operation_auth_failed dispatch (server already awaiting interactive auth)"), u;
          const o = (0, we.yZ)({
            hasResults: l.tools.length > 0 || l.prompts.length > 0 || l.resources.length > 0,
            authError: t,
            authState: s
          });
          if (o.length > 0) {
            const e = this.deps.getServerInfo(this.identifier);
            this.deps.dispatchEvents(this.identifier, o, e);
          }
        }
        return u;
      }
      async callToolForUI(e, t, r, n) {
        const s = this.deps.toolNameMap.get(e) || e;
        Oh(this.identifier).debug(`Calling tool '${s}' with toolCallId: ${r}`), t && Oh(this.identifier).debug(`Tool arguments: ${JSON.stringify(t)}`, void 0, {
          localOnly: !0
        }), n && this.deps.currentElicitationProvider.set(this.identifier, n);
        const o = Date.now(),
          i = {
            identifier: this.identifier,
            serverInfo: this.deps.getServerInfo(this.identifier)
          },
          a = (0, Ih.tz)(e => {
            Oh(this.identifier).debug(`ProgressNotification received for ${r}`, {
              progress: e
            }), this.deps.executeCommand("mcp.progressNotification", {
              serverIdentifier: this.identifier,
              progressToken: r,
              notification: e,
              toolCallId: r
            });
          }, void 0, i);
        try {
          r && this.deps.currentToolCallContext.set(this.identifier, r);
          const e = await this.withToolCallRetry(async () => {
            const e = (0, Ih.fh)(a, o);
            if (null === e) throw (0, Ih.yD)();
            return this.client.callTool({
              name: s,
              arguments: t,
              _meta: {
                progressToken: r
              }
            }, oe.TF, e);
          });
          return Oh(this.identifier).debug(`Successfully called tool '${s}'`), r && this.deps.currentToolCallContext.delete(this.identifier), Rh("mcp.ext.tool_call_duration_ms", Date.now() - o), Rh("mcp.ext.tool_call_success", 1, "increment"), {
            result: e
          };
        } catch (e) {
          const t = Date.now() - o;
          Oh(this.identifier).error(`Error calling tool '${s}': ${e instanceof Error ? e.message : String(e)}`, e instanceof Error ? e : void 0), r && this.deps.currentToolCallContext.delete(this.identifier), Rh("mcp.ext.tool_call_duration_ms", t), this.maybeLogToolCallTimeout({
            error: e,
            toolName: s,
            toolCallId: r,
            durationMs: t,
            idleTimeoutMs: a.timeout,
            maxTotalTimeoutMs: a.maxTotalTimeout,
            entryPoint: "callToolForUI"
          });
          const n = this.classifyAndReport(e, "tool_call");
          return Rh("mcp.ext.tool_call_error", 1, "increment", (0, Ee.E7)(n)), this.emitDegradedIfApplicable(n), {
            result: {
              error: e instanceof Error ? e.message : String(e)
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
        } catch (e) {
          return Oh(this.identifier).error(`Error fetching instructions: ${e instanceof Error ? e.message : String(e)}`, e instanceof Error ? e : void 0), this.classifyAndReport(e, "get_instructions"), {
            instructions: ""
          };
        }
      }
      async getPromptForUI(e, t, r) {
        Oh(this.identifier).debug(`Getting prompt '${e}'`), t && Oh(this.identifier).debug(`Prompt arguments: ${JSON.stringify(t)}`, void 0, {
          localOnly: !0
        });
        try {
          const n = {};
          if (t) for (const [e, r] of Object.entries(t)) n[e] = "string" == typeof r ? r : JSON.stringify(r);
          const s = await this.withSessionTerminationRetry(async () => this.client.getPrompt({
            name: e,
            arguments: n
          }, {
            signal: r
          }), 0, r);
          return Oh(this.identifier).debug(`Successfully retrieved prompt '${e}'`), {
            result: s
          };
        } catch (t) {
          return Oh(this.identifier).error(`Error getting prompt '${e}': ${t instanceof Error ? t.message : String(t)}`, t instanceof Error ? t : void 0), this.classifyAndReport(t, "get_prompt"), {
            result: {
              error: t instanceof Error ? t.message : String(t)
            }
          };
        }
      }
      async readResourceForUI(e, t) {
        Oh(this.identifier).debug(`Reading resource: ${e}`);
        try {
          const r = await this.withSessionTerminationRetry(async () => this.client.readResource({
            uri: e
          }, {
            signal: t
          }), 0, t);
          return Oh(this.identifier).debug(`Successfully read resource: ${e}`), {
            result: r
          };
        } catch (t) {
          return Oh(this.identifier).error(`Error reading resource '${e}': ${t instanceof Error ? t.message : String(t)}`, t instanceof Error ? t : void 0), this.classifyAndReport(t, "read_resource"), {
            result: {
              error: t instanceof Error ? t.message : String(t)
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
          if (!s) throw n;
          if (t >= 1 || !(0, we.KS)(n, s.type)) throw n;
          return Oh(this.identifier).info("Detected session termination, re-initializing connection before retry"), await this.reinitializeTransportAndRestoreElicitation(s), this.withSessionTerminationRetry(e, t + 1, r);
        }
      }
      async withToolCallRetry(e, t = 0) {
        try {
          return await e();
        } catch (r) {
          const n = this.deps.getServerInfo(this.identifier);
          if (!n) throw r;
          if (t >= 1) throw r;
          const s = (0, we.KS)(r, n.type),
            o = "sibling_refreshed" === (0, we.FI)(r, n.type).reason,
            i = r instanceof Error ? r : new Error(String(r)),
            a = !s && !o && "stdio" !== n.type && (0, Ce.QB)(i),
            c = "error" === this.deps.getStatus(this.identifier)?.type;
          if (!s && !o && !(a && c)) throw r;
          if (!s && !o) {
            const e = Date.now(),
              t = this.deps.getInlineReconnectCooldownMs();
            if (e - this.lastInlineReconnectAtMs < t) throw Oh(this.identifier).info("Skipping inline reconnect during cooldown", {
              cooldownMs: t,
              msSinceLastReconnect: e - this.lastInlineReconnectAtMs
            }), r;
            this.lastInlineReconnectAtMs = e;
          }
          const u = s ? "Detected session termination, re-initializing connection before retry" : o ? "Sibling OAuth refresh completed, re-initializing connection before retrying tool call" : "FSM exhausted retries for network error, attempting inline recovery before tool call";
          return Oh(this.identifier).info(u), await this.reinitializeTransportAndRestoreElicitation(n), this.withToolCallRetry(e, t + 1);
        }
      }
    }
    function Nh({
      durationMs: e,
      status: t,
      transport: r,
      commandsVersion: n = "v1",
      failureReason: s,
      retryable: o,
      httpStatusCode: i
    }) {
      const a = [`mcp_version:${(0, Ee.XP)()}`, `status:${t}`, `transport:${r}`, `commands_version:${n}`];
      void 0 !== s && a.push(`failure_reason:${s}`), void 0 !== o && a.push(`retryable:${String(o)}`), void 0 !== i && a.push(`status_code:${String(i)}`), (0, Ee.FM)("mcp.ext.connection_time_ms", e, "distribution", a), (0, Ee.FM)("mcp.ext.connection_attempts", 1, "increment", a);
    }
    function Mh(e, t) {
      return 429 === t.failure.httpStatus || 503 === t.failure.httpStatus ? `${e}: HTTP ${t.failure.httpStatus}` : "session_invalidated" === t.failure.reason ? `${e}: session invalidated` : `${e}: ${t.message || t.failure.reason}`;
    }
    var Jh = r(3309),
      jh = r(7030);
    function Dh(e) {
      return (0, be.KR)(e);
    }
    class Fh {
      constructor(e) {
        this.onRuntimeEvent = e, this.connectPhaseComplete = !1, this.connectPhaseEvents = [];
      }
      emit(e) {
        this.connectPhaseComplete ? this.onRuntimeEvent(this, e) : this.connectPhaseEvents.push(e);
      }
      markConnectPhaseComplete() {
        this.connectPhaseComplete = !0;
      }
      getConnectPhaseAuthRequiredEvidence() {
        const e = this.connectPhaseEvents.find(e => "auth_required" === e.kind);
        return {
          hadAuthRequiredEvent: void 0 !== e,
          authorizationUrl: e?.authorizationUrl
        };
      }
      getConnectPhaseEvents() {
        return this.connectPhaseEvents;
      }
    }
    class qh {
      constructor(e) {
        this.identifier = e, this.closePromises = new WeakMap();
      }
      setClient(e) {
        this.client = e, void 0 !== this.closeRequestedReason && this.closeCurrent(this.closeRequestedReason);
      }
      requestClose(e) {
        return this.closeRequestedReason = e, this.closeCurrent(e);
      }
      commit(e) {
        this.client === e && (this.client = void 0);
      }
      closeCurrent(e) {
        const t = this.client;
        if (!t) return Promise.resolve();
        const r = this.closePromises.get(t);
        if (r) return r;
        Dh(this.identifier).debug("Closing in-flight MCP connection attempt", {
          reason: e
        });
        const n = Promise.resolve().then(() => t.close()).catch(e => {
          Dh(this.identifier).debug("Error closing in-flight MCP connection attempt:", e);
        });
        return this.closePromises.set(t, n), n;
      }
    }
    function Uh(e, t) {
      return new Promise((r, n) => {
        const s = setTimeout(() => n(new Error(`Health probe timed out after ${t}ms`)), t);
        e.then(e => {
          clearTimeout(s), r(e);
        }, e => {
          clearTimeout(s), n(e);
        });
      });
    }
    function Bh(e) {
      return "failed" === e.type && e.exhausted ? "conn=failed(exhausted)" : `conn=${e.type}`;
    }