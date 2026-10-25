function Hc(e) {
        let t = e;
        if ("string" == typeof e) try {
          t = JSON.parse(e);
        } catch {
          return;
        }
        if (null === t || "object" != typeof t || Array.isArray(t)) return;
        const r = "namespace" in t ? t.namespace : void 0,
          n = "server" in t ? t.server : void 0,
          s = "toolName" in t ? t.toolName : void 0,
          o = r ?? n;
        return {
          namespace: "string" == typeof o ? o : void 0,
          toolName: "string" == typeof s ? s : void 0,
          arguments: "arguments" in t ? t.arguments : void 0
        };
      }
      function Wc(e) {
        if ("string" != typeof e) return e;
        try {
          return JSON.parse(e);
        } catch {
          return;
        }
      }
      var Kc = r(82142);
      const Vc = "Grok Bot's tailnet service isn't available right now, so it couldn't reach this server. This is on Grok Bot's side. Try again in a few minutes.",
        Yc = "Grok Bot couldn't reach your tailnet because your Tailscale connection isn't ready. Open the Tailscale plugin in Grok Bot to reconnect, then try again.",
        Zc = new Map([["egress_unconfigured", Vc], ["egress_connect_unconfigured", Vc], ["signing_unconfigured", Vc], ["egress_unreachable", Vc], ["egress_invalid_response", Vc], ["egress_credentials_rejected", Vc], ["egress_refused", Vc], ["tailnet_changed", "Grok Bot couldn't reach this server because the tailnet connected in the Tailscale plugin changed. Open the Tailscale plugin to check which tailnet is connected."], ["host_not_allowed", "Your tailnet didn't let Grok Bot reach this server. Check that your tailnet's access rules allow the Grok Bot device to reach this host and port."], ["host_unreachable", "Grok Bot reached your tailnet, but this server didn't answer. Check that it's running and listening on this port."]]),
        Qc = new Set(["This MCP server is on a private Tailscale network, which Grok Bot can't reach yet. To use it now, expose it with Tailscale Funnel.", "This MCP server is on a private Tailscale network. Connect your tailnet from the Tailscale plugin in Grok Bot, then try again.", "Grok Bot reaches this server through your connected tailnet from your chats. It can't be checked from here.", "This server is on your tailnet. Grok Bot only uses your tailnet for messages you send it, and this turn didn't start from one of your messages, so it can't reach this server now.", Yc, ...Zc.values()]);
      var Xc = r(62379),
        el = r(97051);
      function tl(e) {
        return null != e && void 0 === e.subagent && void 0 === e.sideChat;
      }
      new Set(["default", "green", "cyan", "blue", "purple", "magenta", "orange", "yellow", "red", "brand"]);
      function rl(e) {
        return tl(e.projectDetails) && void 0 === e.bestOfNGroupId;
      }
      function nl({
        omitCloudWorkerProcedureGateEnabled: e,
        localParityPromptGateEnabled: t,
        agentType: r,
        mode: n,
        useLocalAgentPrompting: s,
        isNamedAgentSession: o,
        isRootProject: i
      }) {
        const a = r === yi.BACKGROUND && n === ts.xyI.AGENT && !s && !o && i,
          c = a && t;
        return {
          useProjectCoordinatorPrompting: c,
          omitCloudWorkerProcedure: c || a && e
        };
      }
      async function sl(e, t) {
        let r;
        for (let n = t.turns.length - 1; n >= 0; n--) {
          const s = await t.turns[n].get(e);
          if (!("userMessage" in s)) continue;
          const o = await s.userMessage.get(e);
          r ??= o.mode;
          if (void 0 !== o.projectDetails || void 0 !== o.bestOfNGroupId) return {
            lastMode: r,
            isRootProject: rl(o),
            hasProjectBoundary: !0
          };
          if (!0 !== o.isSimulatedMsg) break;
        }
        return {
          lastMode: r,
          isRootProject: !1,
          hasProjectBoundary: !1
        };
      }
      const ol = new Set(["move_agent_to_root", "move_agent_to_cloned_root", "create_repo"]);
      async function il(e, t) {
        return "turns" in t && (await sl(e, t)).isRootProject;
      }
      function al(e) {
        return "cursor-app-control" === e.serverIdentifier.toLowerCase() && ol.has(e.toolName.toLowerCase());
      }
      const cl = "... [truncated]";
      var ll = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        ul = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const dl = "mcp_auth",
        pl = /[\u0000-\u001F\u007F]/g,
        ml = 256,
        hl = {
          type: "object",
          properties: {},
          additionalProperties: !1
        };
      function fl(e, t) {
        return t ? {
          namespace: e.server,
          namespaceStatus: e.serverStatus,
          namespaceError: e.serverError,
          namespaceDescription: e.serverDescription,
          tools: e.tools
        } : e;
      }
      function gl(e) {
        if (void 0 === e) return;
        const t = e.replace(pl, " ").replace(/\s+/g, " ").trim();
        return 0 !== t.length ? t : void 0;
      }
      function yl(e) {
        const t = gl(e);
        return void 0 === t || t.length <= 200 ? t : `${t.slice(0, 185)}${cl}`;
      }
      function wl(e, t) {
        return [...e].map(e => function (e, t) {
          const r = !0 === t?.includeSchema ? (0, gt.Hvh)(e) : void 0,
            n = t?.descriptionDetail ?? "short",
            s = "fullVerbatim" === n ? e.description?.trim() || void 0 : "full" === n ? gl(e.description) : yl(e.description);
          return {
            tool: e.toolName,
            description: s,
            ...(t?.includeSchema && void 0 !== r ? {
              inputSchema: r
            } : {})
          };
        }(e, t)).sort((e, t) => e.tool.localeCompare(t.tool));
      }
      function vl(e) {
        if (!zc(e.descriptor.serverIdentifier)) return "connected" === e.status ? "ready" : void 0 === e.status || "" === e.status ? e.hadMcpAuthBeforeFilter ? "needsAuth" : function (e) {
          const t = new Set(e.tools.map(e => e.toolName));
          return t.has(dl) && 1 === t.size ? "needsAuth" : "ready";
        }(e.descriptor) : e.status;
      }
      function _l(e, t) {
        return "error" === e && null != (r = t) && Qc.has(r) ? t : void 0 === e ? void 0 : (0, gt.ggl)(e);
        var r;
      }
      function bl(e, t) {
        const r = vl(e),
          n = t?.descriptionDetail ?? "short",
          s = e.descriptor.serverUseInstructions,
          o = "fullVerbatim" === n ? s?.trim() || void 0 : "full" === n ? gl(s) : yl(s);
        return {
          server: e.descriptor.serverIdentifier,
          serverStatus: r,
          serverError: _l(r, e.errorMessage),
          serverDescription: o
        };
      }
      function Sl(e, t) {
        const {
            descriptor: r
          } = e,
          n = !0 === t?.includeSchema ? !0 === t.trustedFirstParty ? "fullVerbatim" : "full" : "short";
        return {
          ...bl(e, {
            descriptionDetail: n
          }),
          tools: wl(void 0 === t?.toolName ? r.tools : r.tools.filter(e => e.toolName === t.toolName), {
            includeSchema: t?.includeSchema,
            descriptionDetail: n
          })
        };
      }
      function kl(e, t) {
        if (void 0 === t || t.isEmpty()) return e;
        const r = e.filter(e => !zc(e.descriptor.serverIdentifier)),
          n = t.getMcpDescriptor();
        return void 0 === n ? r : t.listsFirstInCatalog() ? [{
          descriptor: n
        }, ...r] : [...r, {
          descriptor: n
        }];
      }
      function Il(e, t) {
        return new ts.Dm_({
          tool: {
            case: "getMcpToolsToolCall",
            value: new Xc.mJ({
              args: e,
              result: t
            })
          }
        });
      }
      function xl(e, t) {
        return new Xc.VM({
          server: t.server,
          toolName: t.toolName,
          pattern: t.pattern,
          toolCallId: e
        });
      }
      function El(e, t) {
        return new Xc.Al({
          result: {
            case: "success",
            value: new Xc.RN({
              content: e,
              outputFilePath: t
            })
          }
        });
      }
      function Cl(e) {
        return new Xc.Al({
          result: {
            case: "error",
            value: new Xc.iz({
              error: e
            })
          }
        });
      }
      async function Tl(e, t, r) {
        return "success" === t.result.case ? (0, l.hU)(t.result.value.content) : "error" === t.result.case ? (0, l.hU)(`Error: ${t.result.value.error}`) : (0, l.hU)("Unknown error");
      }
      async function Pl(e, t, r) {
        if (void 0 !== t) try {
          const n = t.get(gt.pY2),
            s = await n.execute(e, r);
          if ("success" === s.result.case) return s.result.value;
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
        }
      }
      function Al(e) {
        const t = e.instructions.map(e => e.instructions).filter(Boolean).join("\n");
        return new Uc.UC({
          serverIdentifier: e.serverIdentifier,
          serverName: e.serverName,
          plugin: e.plugin,
          marketplace: e.marketplace,
          serverUseInstructions: t || void 0,
          tools: e.tools.map(e => new Uc.E$({
            toolName: e.toolName,
            description: e.description,
            inputSchema: e.inputSchema,
            inputSchemaJson: e.inputSchemaJson,
            annotationsJson: e.annotationsJson
          }))
        });
      }
      async function Jl(e, t, r, n, s, o) {
        const i = await Pl(e, t, new gc.Km({
          serverIdentifiers: s,
          ...(void 0 !== o ? {
            refreshPolicy: o
          } : {})
        }));
        return void 0 === i ? {
          live: !1,
          servers: r.map(e => function (e, t) {
            const r = (0, gt.N1y)(e.serverIdentifier);
            if (t && r) return {
              descriptor: e
            };
            const n = e.tools.filter(e => e.toolName !== dl);
            return n.length === e.tools.length ? {
              descriptor: e
            } : {
              descriptor: new Uc.UC({
                ...e,
                tools: n
              }),
              status: r && 0 === n.length ? "needsAuth" : void 0
            };
          }(e, n))
        } : {
          live: !0,
          servers: i.servers.map(e => {
            const t = (0, gt.N1y)(e.serverIdentifier),
              s = n && t,
              o = s ? function (e, t) {
                const r = e.find(e => e.serverIdentifier === t)?.tools.find(e => e.toolName === dl);
                if (void 0 === r || void 0 !== r.description || void 0 !== r.inputSchema || void 0 !== r.inputSchemaJson) return r;
              }(r, e.serverIdentifier) : void 0,
              i = e.instructions.map(e => e.instructions).filter(Boolean).join("\n");
            let a = e.tools.map(e => new Uc.E$({
              toolName: e.toolName,
              description: e.description,
              inputSchema: e.inputSchema,
              inputSchemaJson: e.inputSchemaJson,
              annotationsJson: e.annotationsJson
            }));
            const c = a.some(e => e.toolName === dl) && 1 === a.length;
            return s || (a = a.filter(e => e.toolName !== dl)), s && !a.some(e => e.toolName === dl) && a.push(o ?? new Uc.E$({
              toolName: dl,
              description: "Authenticate this MCP server so its tools can be used.",
              inputSchema: St.Value.fromJson(hl)
            })), {
              descriptor: new Uc.UC({
                serverIdentifier: e.serverIdentifier,
                serverName: e.serverName,
                plugin: e.plugin,
                marketplace: e.marketplace,
                serverUseInstructions: i || void 0,
                tools: a
              }),
              status: e.status,
              ...("error" === e.status && void 0 !== e.errorMessage && e.errorMessage.length > 0 ? {
                errorMessage: e.errorMessage
              } : {}),
              hadMcpAuthBeforeFilter: !(n || !t || !c) || void 0
            };
          })
        };
      }
      function Rl(e, t, r) {
        const n = r ? "namespace" : "MCP server",
          s = r ? "namespaces" : "servers",
          o = 0 === t.length ? `${n} "${e}" not found.` : `${n} "${e}" not found. Available ${s}: ${t.join(", ")}`;
        return new Br(ir.UNEXPECTED_ENVIRONMENT, {
          error: o,
          clientVisibleErrorMessage: o,
          modelVisibleErrorMessage: o
        });
      }
      async function Bl(e, t, r, n, s) {
        const o = JSON.stringify(s, null, 2),
          i = Buffer.byteLength(o, "utf8");
        if (t && r && i > 12e3) {
          const s = await (0, Kc.bI)(e, t, {
            content: o,
            projectDir: r,
            osPlatform: process.platform,
            toolCallId: n
          });
          if (s) {
            const e = Number(s.lineCount),
              t = i >= 1024 ? `${(i / 1024).toFixed(1)} KB` : `${i} bytes`;
            return {
              result: El(JSON.stringify({
                note: `Large output has been written to: ${s.filePath} (${t}, ${e} lines)`,
                filePath: s.filePath
              }, null, 2), s.filePath),
              payloadBytes: i,
              wroteToFile: !0
            };
          }
        }
        return {
          result: El(o),
          payloadBytes: i,
          wroteToFile: !1
        };
      }
      const Ml = (e, t) => {
        const r = t?.resourceAccessor?.get(gt.Lnu),
          n = t?.projectDir,
          s = void 0 !== t?.dynamicToolRegistry,
          o = t?.toolName ?? "GetMcpTools",
          i = e.mcpDescriptors,
          a = !0 === t?.allowInteractiveMcpAuth,
          c = t?.dynamicToolRegistry,
          l = !0 === t?.omitBuiltinToolNamesFromDescription,
          u = t?.isMcpToolBlocked,
          p = (e, t) => e.map(e => {
            const r = e.descriptor.tools.filter(r => !t({
              serverIdentifier: e.descriptor.serverIdentifier,
              toolName: r.toolName
            }));
            return r.length === e.descriptor.tools.length ? e : {
              ...e,
              descriptor: new Uc.UC({
                ...e.descriptor,
                tools: r
              })
            };
          }),
          m = nt.Yj().optional().describe("MCP server identifier to inspect."),
          h = nt.Yj().optional().describe("Dynamic namespace to inspect, e.g. an MCP server."),
          f = nt.Yj().optional().describe("Tool name within the server. Requires server to be set."),
          g = nt.Yj().optional().describe("Tool name within the namespace. Requires namespace to be set."),
          y = nt.Yj().optional().describe("RE2 regex pattern to search server and tool names (max 256 chars). Optionally combine with server to scope the search."),
          w = nt.Yj().optional().describe("RE2 regex pattern to search namespace and tool names (max 256 chars). Optionally combine with namespace to scope the search."),
          v = nt.Ik({
            server: m,
            toolName: f,
            pattern: y
          }),
          _ = nt.Ik({
            namespace: h,
            toolName: g,
            pattern: w
          }),
          b = s ? _ : v,
          S = nt.vk(e => {
            if (!s || null === e || "object" != typeof e || Array.isArray(e)) return e;
            const t = e;
            return {
              ...t,
              server: t.namespace
            };
          }, nt.Ik({
            server: nt.Yj().optional(),
            toolName: nt.Yj().optional(),
            pattern: nt.Yj().optional()
          }));
        return Ar("GET_MCP_TOOLS", {
          name: o,
          dynamicToolMetaRole: "discovery",
          mcpSnapshotDescriptors: e.mcpDescriptors,
          descriptionGenerator: e => {
            const r = t?.callMcpToolName ?? tr(e.allTools, "MCP"),
              n = function (e) {
                const t = e.map(e => `"${e}"`);
                return t.length <= 2 ? t.join(" or ") : `${t.slice(0, -1).join(", ")}, or ${t[t.length - 1]}`;
              }(t?.unusableStatuses ?? ["needsAuth", "error", "loading"]),
              o = a ? ["", s ? `MCP authentication: If an MCP-backed namespace has namespaceStatus "needsAuth", or its tool call fails with an authentication/authorization error, authenticate it by calling ${dl} through ${r} with empty arguments. Then inspect that namespace again and retry if appropriate.` : `MCP authentication: If a relevant server has serverStatus "needsAuth", or if an MCP tool call fails with an authentication/authorization error, authenticate it by calling ${dl} (via ${r}, with empty arguments), then inspect that server again and retry the original request if appropriate. Do not call ${dl} just because it is listed, and do not repeatedly call it if authentication did not fix the failure.`] : ["", t?.nonInteractiveAuthGuidance ?? (s ? 'MCP authentication: If an MCP-backed namespace has namespaceStatus "needsAuth", its tools are unavailable until that MCP integration is authenticated in the Cursor desktop IDE.' : 'MCP authentication: If a server has serverStatus "needsAuth", its tools are not usable in this environment. Ask the user to authenticate that MCP server in the Cursor desktop IDE, then retry.')],
              i = l ? "their names are listed with that namespace in <user_info>, or in the most recent <user_info_catalog_update> block on a later user turn" : c?.getToolNames().join(", "),
              u = void 0 === c || c.isEmpty() ? [] : ["", `First-party Cursor tools: the reserved namespace "${gt.jnL}" lists built-in Cursor tools available on demand (${i}). Discover their schemas here, then invoke them via ${r}; they run natively with their own approvals and rendering.`];
            return s ? ["Discover and inspect tools available through dynamic namespaces, e.g. MCP servers.", "", '1. {"namespace":"<id>"}: returns full input schemas and full descriptions for every tool in that namespace.', '2. {"namespace":"<id>","toolName":"<name>"}: returns the full schema and full description for one tool.', '3. {"pattern":"<regex>"}: searches namespace and tool names across all namespaces using RE2 syntax.', '4. {"namespace":"<id>","pattern":"<regex>"}: searches tool names within that namespace.', "5. No arguments: returns the full catalog. Prefer a namespace or pattern when possible.", "", `Pattern-search and catalog results shorten long descriptions to 200 characters, ending with "${cl}". Namespace and single-tool lookups always return the complete description, so fetch the tool directly when you need the full text.`, `The response includes namespaceStatus for MCP-backed namespaces; do not treat namespaces in ${n} states as usable.`, `Always call this tool to discover a tool's schema before calling it with ${r}.`, ...u, ...o].join("\n") : ["Discover and inspect MCP tools. There are 5 ways to call this tool. Prefer fetching by server or pattern over listing the full catalog.", "", '1. {"server":"<id>"}: returns full input schemas and full descriptions for every tool on that server. Preferred when you know the server.', '2. {"server":"<id>","toolName":"<name>"}: returns the full schema and full description for one tool.', '3. {"pattern":"<regex>"}: searches tool and server names across all servers using RE2 syntax.', '4. {"server":"<id>","pattern":"<regex>"}: searches tool names on that server using RE2 syntax.', "5. No arguments: returns a catalog of all servers with tool names and short descriptions. Use only as a last resort.", "", `Pattern-search and catalog results shorten long descriptions to 200 characters, ending with "${cl}". Server and single-tool lookups always return the complete description, so fetch the tool directly when you need the full text.`, `The response includes each server's serverStatus; do not treat servers in ${n} states as usable.`, `Always call this tool to discover a tool's schema before calling it with ${r}.`, ...u, ...o].join("\n");
          },
          parameters: b,
          render: Tl,
          execute: $r(S, async (e, l, m, h) => {
            const f = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const g = ll(f, (0, d.VI)(e.withName("getMcpToolsExecute")), !1),
                y = Date.now(),
                w = function (e) {
                  return void 0 !== e.toolName ? "tool_detail" : void 0 !== e.pattern ? "search" : void 0 === e.server ? "catalog" : "server_detail";
                }(m),
                v = (e, t, r) => {
                  const n = Date.now() - y,
                    s = "success" === t.result.case ? Buffer.byteLength(t.result.value.content, "utf8") : 0;
                  Da(e, {
                    mode: w,
                    durationMs: n,
                    success: !0,
                    resultCount: r.resultCount,
                    responseBytes: s,
                    payloadBytes: r.payloadBytes,
                    wroteToFile: r.wroteToFile
                  });
                },
                _ = (e, t, r) => {
                  const n = Date.now() - y;
                  Da(e, {
                    mode: w,
                    durationMs: n,
                    success: !1,
                    failureReason: t
                  }), void 0 !== r && uc(e, r, {
                    tool: o,
                    failureReason: t,
                    retryable: !1,
                    mode: w,
                    durationMs: n
                  });
                };
              try {
                !function (e, t) {
                  if (void 0 !== e.toolName && void 0 === e.server) {
                    const e = `toolName requires ${t ? "namespace" : "server"} to be set.`;
                    throw new Br(ir.INVALID_ARGS, {
                      error: e,
                      clientVisibleErrorMessage: e,
                      modelVisibleErrorMessage: e
                    });
                  }
                  if (void 0 !== e.pattern && e.pattern.length > ml) {
                    const e = "pattern cannot exceed 256 characters.";
                    throw new Br(ir.INVALID_ARGS, {
                      error: e,
                      clientVisibleErrorMessage: e,
                      modelVisibleErrorMessage: e
                    });
                  }
                }(m, s);
              } catch (e) {
                throw _(g.ctx, za, e), e;
              }
              const b = xl(h.toolCallId, m),
                S = Il(b);
              return await l.executeToolCall(g.ctx, S, h.toolCallId, async e => {
                const o = await il(e, h.stateHandler),
                  l = e => !0 === u?.(e) || o && al(e),
                  d = void 0 !== m.server && void 0 !== c && !c.isEmpty() && zc(m.server);
                let f = kl(d ? [] : p((await Jl(e, t?.resourceAccessor, i, a, void 0 !== m.server ? [m.server] : [])).servers, l), c),
                  y = !1;
                const w = async () => {
                  if (y || void 0 === m.server || void 0 === t?.resourceAccessor || d) return !1;
                  y = !0;
                  const r = await Jl(e, t.resourceAccessor, i, a, [m.server], gc.ew.FORCE_IF_MISSING);
                  return !!r.live && (f = kl(p(r.servers, l), c), !0);
                };
                if (void 0 !== m.server && f.some(e => e.descriptor.serverIdentifier === m.server) && g.span.setAttribute("serverName", m.server), void 0 !== m.pattern && void 0 === m.toolName) {
                  let t;
                  try {
                    t = function (e) {
                      try {
                        const t = el.L3.compile(e);
                        return {
                          test: e => t.matcher(e).find()
                        };
                      } catch (e) {
                        const t = e instanceof Error ? e.message : String(e);
                        throw new Br(ir.INVALID_ARGS, {
                          error: `Invalid regex pattern: ${t}`,
                          clientVisibleErrorMessage: `Invalid regex pattern: ${t}`,
                          modelVisibleErrorMessage: `Invalid regex pattern: ${t}`
                        });
                      }
                    }(m.pattern);
                  } catch (t) {
                    throw _(e, La, t), t;
                  }
                  const o = () => {
                    let e = f;
                    if (void 0 !== m.server) {
                      const t = f.find(e => e.descriptor.serverIdentifier === m.server);
                      if (void 0 === t) return [];
                      e = [t];
                    }
                    const r = [];
                    for (const n of e) {
                      const e = n.descriptor,
                        s = bl(n),
                        o = t.test(e.serverIdentifier),
                        i = e.tools.filter(e => o || t.test(e.toolName));
                      o && r.push({
                        server: s.server,
                        description: s.serverDescription,
                        serverStatus: s.serverStatus,
                        serverError: s.serverError
                      });
                      for (const t of i) {
                        const n = {
                          server: e.serverIdentifier,
                          tool: t.toolName,
                          description: yl(t.description)
                        };
                        void 0 === s.serverStatus || "ready" === s.serverStatus || o || (n.serverStatus = s.serverStatus, n.serverError = s.serverError), r.push(n);
                      }
                    }
                    return r.sort((e, t) => e.server === t.server ? (e.tool ?? "").localeCompare(t.tool ?? "") : e.server.localeCompare(t.server)), r;
                  };
                  let i = o();
                  if (void 0 !== m.server && 0 === i.length && (await w()) && (i = o()), void 0 !== m.server && !f.some(e => e.descriptor.serverIdentifier === m.server)) {
                    const t = f.map(e => e.descriptor.serverIdentifier).sort(),
                      r = Rl(m.server, t, s);
                    throw _(e, ja, r), r;
                  }
                  const a = await Bl(e, r, n, h.toolCallId, {
                    mode: "search",
                    pattern: m.pattern,
                    matches: i.map(e => function (e, t) {
                      return t ? {
                        namespace: e.server,
                        tool: e.tool,
                        description: e.description,
                        namespaceStatus: e.serverStatus,
                        namespaceError: e.serverError
                      } : e;
                    }(e, s))
                  });
                  return v(e, a.result, {
                    resultCount: i.length,
                    payloadBytes: a.payloadBytes,
                    wroteToFile: a.wroteToFile
                  }), a.result;
                }
                if (void 0 === m.server) {
                  const t = [...f].sort((e, t) => e.descriptor.serverIdentifier.localeCompare(t.descriptor.serverIdentifier)).map(e => Sl(e)),
                    o = t.reduce((e, t) => e + t.tools.length, 0),
                    i = await Bl(e, r, n, h.toolCallId, s ? {
                      mode: "catalog",
                      namespaces: t.map(e => fl(e, !0))
                    } : {
                      mode: "catalog",
                      servers: t
                    });
                  return v(e, i.result, {
                    resultCount: o,
                    payloadBytes: i.payloadBytes,
                    wroteToFile: i.wroteToFile
                  }), i.result;
                }
                let b = f.find(e => e.descriptor.serverIdentifier === m.server);
                if (void 0 === b && (await w()) && (b = f.find(e => e.descriptor.serverIdentifier === m.server)), void 0 === b) {
                  const t = f.map(e => e.descriptor.serverIdentifier).sort(),
                    r = Rl(m.server, t, s);
                  throw _(e, ja, r), r;
                }
                const S = {
                  includeSchema: !0,
                  trustedFirstParty: void 0 !== c && !c.isEmpty() && zc(m.server),
                  toolName: m.toolName
                };
                let k = Sl(b, S);
                const I = void 0 === k.serverStatus || "ready" === k.serverStatus,
                  x = () => {
                    const e = f.find(e => e.descriptor.serverIdentifier === m.server);
                    return void 0 !== e && (b = e, k = Sl(e, S), !0);
                  };
                if (void 0 === m.toolName) {
                  0 === k.tools.length && I && (await w()) && x();
                  const t = await Bl(e, r, n, h.toolCallId, s ? {
                    mode: "namespace",
                    ...fl(k, !0)
                  } : {
                    mode: "server",
                    ...k
                  });
                  return v(e, t.result, {
                    resultCount: k.tools.length,
                    payloadBytes: t.payloadBytes,
                    wroteToFile: t.wroteToFile
                  }), t.result;
                }
                let E = k.tools.find(e => e.tool === m.toolName);
                if (void 0 === E && I && (await w()) && x() && (E = k.tools.find(e => e.tool === m.toolName)), void 0 === E) {
                  if (void 0 !== k.serverStatus && "ready" !== k.serverStatus) {
                    const t = k.serverError ?? `${s ? "Namespace" : "MCP server"} "${m.server}" is ${k.serverStatus}.`,
                      r = new Br(ir.UNEXPECTED_ENVIRONMENT, {
                        error: t,
                        clientVisibleErrorMessage: t,
                        modelVisibleErrorMessage: `${t} Available tools: ${b.descriptor.tools.map(e => e.toolName).join(", ")}`
                      });
                    throw _(e, Ga, r), r;
                  }
                  if (s && !1 === c?.isEmpty() && zc(m.server) && c.usesDirectToolRecovery() && c.isStaticTool(m.toolName)) {
                    const t = `Tool "${m.toolName}" is already available directly and is not part of dynamic namespace "${m.server}". Invoke "${m.toolName}" directly instead of using dynamic tool discovery or invocation.`,
                      r = new Br(ir.UNEXPECTED_ENVIRONMENT, {
                        error: t,
                        clientVisibleErrorMessage: t,
                        modelVisibleErrorMessage: t
                      });
                    throw _(e, Ga, r), r;
                  }
                  const t = s ? `Tool "${m.toolName}" not found in namespace "${m.server}".` : `MCP tool "${m.toolName}" not found on server "${m.server}".`,
                    r = new Br(ir.UNEXPECTED_ENVIRONMENT, {
                      error: t,
                      clientVisibleErrorMessage: t,
                      modelVisibleErrorMessage: `${t} Available tools: ${b.descriptor.tools.map(e => e.toolName).join(", ")}`
                    });
                  throw _(e, Ga, r), r;
                }
                const C = JSON.stringify(function (e, t, r) {
                    return r ? t : {
                      mode: "single_tool",
                      server: e.server,
                      serverStatus: e.serverStatus,
                      serverDescription: e.serverDescription,
                      tool: t
                    };
                  }(k, E, s), null, 2),
                  T = El(C);
                return v(e, T, {
                  resultCount: 1,
                  payloadBytes: Buffer.byteLength(C, "utf8"),
                  wroteToFile: !1
                }), T;
              }, e => Il(b, e));
            } catch (e) {
              f.error = e, f.hasError = !0;
            } finally {
              ul(f);
            }
          }, Il(xl("unknown-tool-call-id", {}), Cl("Invalid arguments"))),
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return Il(xl("unknown-tool-call-id", {}), Cl(t));
          }
        });
      };
      function ql(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function Ol(e) {
        return e.replace(/[_-]/g, "").toLowerCase();
      }
      function Dl(e, t, r) {
        const n = e.enum;
        if ("string" != typeof t || !Array.isArray(n) || n.includes(t)) return t;
        const [s, ...o] = n.filter(e => "string" == typeof e && e.toLowerCase() === t.toLowerCase());
        return void 0 === s || o.length > 0 ? t : (r.enumValues++, s);
      }
      function Nl(e, t, r) {
        const n = t.properties;
        if (!ql(n)) return e;
        const s = new Map();
        for (const e of Object.keys(n)) {
          const t = Ol(e);
          s.set(t, s.has(t) ? null : e);
        }
        const o = {};
        for (const [t, r] of Object.entries(e)) Object.hasOwn(n, t) && (o[t] = r);
        for (const [t, i] of Object.entries(e)) {
          if (Object.hasOwn(n, t)) continue;
          const e = s.get(Ol(t));
          "string" != typeof e || Object.hasOwn(o, e) ? o[t] = i : (o[e] = i, r.renamedKeys++);
        }
        for (const [e, t] of Object.entries(n)) {
          const n = o[e];
          if (void 0 !== n && ql(t)) if (ql(n)) o[e] = Nl(n, t, r);else if (Array.isArray(n) && ql(t.items)) {
            const s = t.items;
            o[e] = n.map(e => ql(e) ? Nl(e, s, r) : Dl(s, e, r));
          } else o[e] = Dl(t, n, r);
        }
        return o;
      }
      const Ul = new Map([["string", e => "string" == typeof e], ["integer", e => "number" == typeof e && Number.isInteger(e)], ["number", e => "number" == typeof e], ["boolean", e => "boolean" == typeof e], ["array", e => Array.isArray(e)], ["object", e => ql(e)]]);
      function Fl(e) {
        const t = e.type;
        return "string" == typeof t ? [t] : Array.isArray(t) ? t.filter(e => "string" == typeof e) : [];
      }
      function $l(e, t) {
        return !!ql(e) && (Array.isArray(e.enum) ? e.enum.includes(t) : Fl(e).some(e => !0 === Ul.get(e)?.(t)));
      }
      function Ll(e, t) {
        if ($l(e, t)) return t;
        return ql(e) && Fl(e).includes("array") && !Array.isArray(t) && $l(e.items, t) ? [t] : void 0;
      }