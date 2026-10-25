function YQ(e) {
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
      function QQ(e) {
        if ("string" != typeof e) return e;
        try {
          return JSON.parse(e);
        } catch {
          return;
        }
      }
      var XQ = r(82142);
      const ZQ = "Grok Bot's tailnet service isn't available right now, so it couldn't reach this server. This is on Grok Bot's side. Try again in a few minutes.",
        eX = "Grok Bot couldn't reach your tailnet because your Tailscale connection isn't ready. Open the Tailscale plugin in Grok Bot to reconnect, then try again.",
        tX = new Map([["egress_unconfigured", ZQ], ["egress_connect_unconfigured", ZQ], ["signing_unconfigured", ZQ], ["egress_unreachable", ZQ], ["egress_invalid_response", ZQ], ["egress_credentials_rejected", ZQ], ["egress_refused", ZQ], ["tailnet_changed", "Grok Bot couldn't reach this server because the tailnet connected in the Tailscale plugin changed. Open the Tailscale plugin to check which tailnet is connected."], ["host_not_allowed", "Your tailnet didn't let Grok Bot reach this server. Check that your tailnet's access rules allow the Grok Bot device to reach this host and port."], ["host_unreachable", "Grok Bot reached your tailnet, but this server didn't answer. Check that it's running and listening on this port."]]),
        rX = new Set(["This MCP server is on a private Tailscale network, which Grok Bot can't reach yet. To use it now, expose it with Tailscale Funnel.", "This MCP server is on a private Tailscale network. Connect your tailnet from the Tailscale plugin in Grok Bot, then try again.", "Grok Bot reaches this server through your connected tailnet from your chats. It can't be checked from here.", "This server is on your tailnet. Grok Bot only uses your tailnet for messages you send it, and this turn didn't start from one of your messages, so it can't reach this server now.", eX, ...tX.values()]);
      var nX = r(97051);
      function sX(e) {
        return null != e && void 0 === e.subagent && void 0 === e.sideChat;
      }
      new Set(["default", "green", "cyan", "blue", "purple", "magenta", "orange", "yellow", "red", "brand"]);
      function oX(e) {
        return sX(e.projectDetails) && void 0 === e.bestOfNGroupId;
      }
      function iX({
        omitCloudWorkerProcedureGateEnabled: e,
        localParityPromptGateEnabled: t,
        agentType: r,
        mode: n,
        useLocalAgentPrompting: s,
        isNamedAgentSession: o,
        isRootProject: i
      }) {
        const a = r === TV.BACKGROUND && n === L.xyI.AGENT && !s && !o && i,
          c = a && t;
        return {
          useProjectCoordinatorPrompting: c,
          omitCloudWorkerProcedure: c || a && e
        };
      }
      async function aX(e, t) {
        let r;
        for (let n = t.turns.length - 1; n >= 0; n--) {
          const s = await t.turns[n].get(e);
          if (!("userMessage" in s)) continue;
          const o = await s.userMessage.get(e);
          r ??= o.mode;
          if (void 0 !== o.projectDetails || void 0 !== o.bestOfNGroupId) return {
            lastMode: r,
            isRootProject: oX(o),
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
      const cX = new Set(["move_agent_to_root", "move_agent_to_cloned_root", "create_repo"]);
      async function lX(e, t) {
        return "turns" in t && (await aX(e, t)).isRootProject;
      }
      function uX(e) {
        return "cursor-app-control" === e.serverIdentifier.toLowerCase() && cX.has(e.toolName.toLowerCase());
      }
      const dX = "... [truncated]";
      var pX = function (e, t, r) {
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
        mX = function (e) {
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
      const hX = "mcp_auth",
        fX = /[\u0000-\u001F\u007F]/g,
        gX = 256,
        yX = {
          type: "object",
          properties: {},
          additionalProperties: !1
        };
      function wX(e, t) {
        return t ? {
          namespace: e.server,
          namespaceStatus: e.serverStatus,
          namespaceError: e.serverError,
          namespaceDescription: e.serverDescription,
          tools: e.tools
        } : e;
      }
      function vX(e) {
        if (void 0 === e) return;
        const t = e.replace(fX, " ").replace(/\s+/g, " ").trim();
        return 0 !== t.length ? t : void 0;
      }
      function _X(e) {
        const t = vX(e);
        return void 0 === t || t.length <= 200 ? t : `${t.slice(0, 185)}${dX}`;
      }
      function bX(e, t) {
        return [...e].map(e => function (e, t) {
          const r = !0 === t?.includeSchema ? (0, DG.Hvh)(e) : void 0,
            n = t?.descriptionDetail ?? "short",
            s = "fullVerbatim" === n ? e.description?.trim() || void 0 : "full" === n ? vX(e.description) : _X(e.description);
          return {
            tool: e.toolName,
            description: s,
            ...(t?.includeSchema && void 0 !== r ? {
              inputSchema: r
            } : {})
          };
        }(e, t)).sort((e, t) => e.tool.localeCompare(t.tool));
      }
      function SX(e) {
        if (!VQ(e.descriptor.serverIdentifier)) return "connected" === e.status ? "ready" : void 0 === e.status || "" === e.status ? e.hadMcpAuthBeforeFilter ? "needsAuth" : function (e) {
          const t = new Set(e.tools.map(e => e.toolName));
          return t.has(hX) && 1 === t.size ? "needsAuth" : "ready";
        }(e.descriptor) : e.status;
      }
      function kX(e, t) {
        return "error" === e && null != (r = t) && rX.has(r) ? t : void 0 === e ? void 0 : (0, DG.ggl)(e);
        var r;
      }
      function xX(e, t) {
        const r = SX(e),
          n = t?.descriptionDetail ?? "short",
          s = e.descriptor.serverUseInstructions,
          o = "fullVerbatim" === n ? s?.trim() || void 0 : "full" === n ? vX(s) : _X(s);
        return {
          server: e.descriptor.serverIdentifier,
          serverStatus: r,
          serverError: kX(r, e.errorMessage),
          serverDescription: o
        };
      }
      function EX(e, t) {
        const {
            descriptor: r
          } = e,
          n = !0 === t?.includeSchema ? !0 === t.trustedFirstParty ? "fullVerbatim" : "full" : "short";
        return {
          ...xX(e, {
            descriptionDetail: n
          }),
          tools: bX(void 0 === t?.toolName ? r.tools : r.tools.filter(e => e.toolName === t.toolName), {
            includeSchema: t?.includeSchema,
            descriptionDetail: n
          })
        };
      }
      function IX(e, t) {
        if (void 0 === t || t.isEmpty()) return e;
        const r = e.filter(e => !VQ(e.descriptor.serverIdentifier)),
          n = t.getMcpDescriptor();
        return void 0 === n ? r : t.listsFirstInCatalog() ? [{
          descriptor: n
        }, ...r] : [...r, {
          descriptor: n
        }];
      }
      function TX(e, t) {
        return new L.Dm_({
          tool: {
            case: "getMcpToolsToolCall",
            value: new AS.mJ({
              args: e,
              result: t
            })
          }
        });
      }
      function CX(e, t) {
        return new AS.VM({
          server: t.server,
          toolName: t.toolName,
          pattern: t.pattern,
          toolCallId: e
        });
      }
      function PX(e, t) {
        return new AS.Al({
          result: {
            case: "success",
            value: new AS.RN({
              content: e,
              outputFilePath: t
            })
          }
        });
      }
      function AX(e) {
        return new AS.Al({
          result: {
            case: "error",
            value: new AS.iz({
              error: e
            })
          }
        });
      }
      async function RX(e, t, r) {
        return "success" === t.result.case ? sc(t.result.value.content) : "error" === t.result.case ? sc(`Error: ${t.result.value.error}`) : sc("Unknown error");
      }
      async function MX(e, t, r) {
        if (void 0 !== t) try {
          const n = t.get(DG.pY2),
            s = await n.execute(e, r);
          if ("success" === s.result.case) return s.result.value;
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
        }
      }
      function JX(e) {
        const t = e.instructions.map(e => e.instructions).filter(Boolean).join("\n");
        return new Lx.UC({
          serverIdentifier: e.serverIdentifier,
          serverName: e.serverName,
          plugin: e.plugin,
          marketplace: e.marketplace,
          serverUseInstructions: t || void 0,
          tools: e.tools.map(e => new Lx.E$({
            toolName: e.toolName,
            description: e.description,
            inputSchema: e.inputSchema,
            inputSchemaJson: e.inputSchemaJson,
            annotationsJson: e.annotationsJson
          }))
        });
      }
      async function OX(e, t, r, n, s, o) {
        const i = await MX(e, t, new vE.Km({
          serverIdentifiers: s,
          ...(void 0 !== o ? {
            refreshPolicy: o
          } : {})
        }));
        return void 0 === i ? {
          live: !1,
          servers: r.map(e => function (e, t) {
            const r = (0, DG.N1y)(e.serverIdentifier);
            if (t && r) return {
              descriptor: e
            };
            const n = e.tools.filter(e => e.toolName !== hX);
            return n.length === e.tools.length ? {
              descriptor: e
            } : {
              descriptor: new Lx.UC({
                ...e,
                tools: n
              }),
              status: r && 0 === n.length ? "needsAuth" : void 0
            };
          }(e, n))
        } : {
          live: !0,
          servers: i.servers.map(e => {
            const t = (0, DG.N1y)(e.serverIdentifier),
              s = n && t,
              o = s ? function (e, t) {
                const r = e.find(e => e.serverIdentifier === t)?.tools.find(e => e.toolName === hX);
                if (void 0 === r || void 0 !== r.description || void 0 !== r.inputSchema || void 0 !== r.inputSchemaJson) return r;
              }(r, e.serverIdentifier) : void 0,
              i = e.instructions.map(e => e.instructions).filter(Boolean).join("\n");
            let a = e.tools.map(e => new Lx.E$({
              toolName: e.toolName,
              description: e.description,
              inputSchema: e.inputSchema,
              inputSchemaJson: e.inputSchemaJson,
              annotationsJson: e.annotationsJson
            }));
            const c = a.some(e => e.toolName === hX) && 1 === a.length;
            return s || (a = a.filter(e => e.toolName !== hX)), s && !a.some(e => e.toolName === hX) && a.push(o ?? new Lx.E$({
              toolName: hX,
              description: "Authenticate this MCP server so its tools can be used.",
              inputSchema: Ux.Value.fromJson(yX)
            })), {
              descriptor: new Lx.UC({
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
      function BX(e, t, r) {
        const n = r ? "namespace" : "MCP server",
          s = r ? "namespaces" : "servers",
          o = 0 === t.length ? `${n} "${e}" not found.` : `${n} "${e}" not found. Available ${s}: ${t.join(", ")}`;
        return new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
          error: o,
          clientVisibleErrorMessage: o,
          modelVisibleErrorMessage: o
        });
      }
      async function DX(e, t, r, n, s) {
        const o = JSON.stringify(s, null, 2),
          i = Buffer.byteLength(o, "utf8");
        if (t && r && i > 12e3) {
          const s = await (0, XQ.bI)(e, t, {
            content: o,
            projectDir: r,
            osPlatform: process.platform,
            toolCallId: n
          });
          if (s) {
            const e = Number(s.lineCount),
              t = i >= 1024 ? `${(i / 1024).toFixed(1)} KB` : `${i} bytes`;
            return {
              result: PX(JSON.stringify({
                note: `Large output has been written to: ${s.filePath} (${t}, ${e} lines)`,
                filePath: s.filePath
              }, null, 2), s.filePath),
              payloadBytes: i,
              wroteToFile: !0
            };
          }
        }
        return {
          result: PX(o),
          payloadBytes: i,
          wroteToFile: !1
        };
      }
      const qX = (e, t) => {
        const r = t?.resourceAccessor?.get(DG.Lnu),
          n = t?.projectDir,
          s = void 0 !== t?.dynamicToolRegistry,
          o = t?.toolName ?? "GetMcpTools",
          i = e.mcpDescriptors,
          a = !0 === t?.allowInteractiveMcpAuth,
          c = t?.dynamicToolRegistry,
          l = !0 === t?.omitBuiltinToolNamesFromDescription,
          u = t?.isMcpToolBlocked,
          d = (e, t) => e.map(e => {
            const r = e.descriptor.tools.filter(r => !t({
              serverIdentifier: e.descriptor.serverIdentifier,
              toolName: r.toolName
            }));
            return r.length === e.descriptor.tools.length ? e : {
              ...e,
              descriptor: new Lx.UC({
                ...e.descriptor,
                tools: r
              })
            };
          }),
          p = ys.Yj().optional().describe("MCP server identifier to inspect."),
          m = ys.Yj().optional().describe("Dynamic namespace to inspect, e.g. an MCP server."),
          h = ys.Yj().optional().describe("Tool name within the server. Requires server to be set."),
          f = ys.Yj().optional().describe("Tool name within the namespace. Requires namespace to be set."),
          g = ys.Yj().optional().describe("RE2 regex pattern to search server and tool names (max 256 chars). Optionally combine with server to scope the search."),
          y = ys.Yj().optional().describe("RE2 regex pattern to search namespace and tool names (max 256 chars). Optionally combine with namespace to scope the search."),
          w = ys.Ik({
            server: p,
            toolName: h,
            pattern: g
          }),
          v = ys.Ik({
            namespace: m,
            toolName: f,
            pattern: y
          }),
          _ = s ? v : w,
          b = ys.vk(e => {
            if (!s || null === e || "object" != typeof e || Array.isArray(e)) return e;
            const t = e;
            return {
              ...t,
              server: t.namespace
            };
          }, ys.Ik({
            server: ys.Yj().optional(),
            toolName: ys.Yj().optional(),
            pattern: ys.Yj().optional()
          }));
        return Vz("GET_MCP_TOOLS", {
          name: o,
          dynamicToolMetaRole: "discovery",
          mcpSnapshotDescriptors: e.mcpDescriptors,
          descriptionGenerator: e => {
            const r = t?.callMcpToolName ?? _z(e.allTools, "MCP"),
              n = function (e) {
                const t = e.map(e => `"${e}"`);
                return t.length <= 2 ? t.join(" or ") : `${t.slice(0, -1).join(", ")}, or ${t[t.length - 1]}`;
              }(t?.unusableStatuses ?? ["needsAuth", "error", "loading"]),
              o = a ? ["", s ? `MCP authentication: If an MCP-backed namespace has namespaceStatus "needsAuth", or its tool call fails with an authentication/authorization error, authenticate it by calling ${hX} through ${r} with empty arguments. Then inspect that namespace again and retry if appropriate.` : `MCP authentication: If a relevant server has serverStatus "needsAuth", or if an MCP tool call fails with an authentication/authorization error, authenticate it by calling ${hX} (via ${r}, with empty arguments), then inspect that server again and retry the original request if appropriate. Do not call ${hX} just because it is listed, and do not repeatedly call it if authentication did not fix the failure.`] : ["", t?.nonInteractiveAuthGuidance ?? (s ? 'MCP authentication: If an MCP-backed namespace has namespaceStatus "needsAuth", its tools are unavailable until that MCP integration is authenticated in the Cursor desktop IDE.' : 'MCP authentication: If a server has serverStatus "needsAuth", its tools are not usable in this environment. Ask the user to authenticate that MCP server in the Cursor desktop IDE, then retry.')],
              i = l ? "their names are listed with that namespace in <user_info>, or in the most recent <user_info_catalog_update> block on a later user turn" : c?.getToolNames().join(", "),
              u = void 0 === c || c.isEmpty() ? [] : ["", `First-party Cursor tools: the reserved namespace "${DG.jnL}" lists built-in Cursor tools available on demand (${i}). Discover their schemas here, then invoke them via ${r}; they run natively with their own approvals and rendering.`];
            return s ? ["Discover and inspect tools available through dynamic namespaces, e.g. MCP servers.", "", '1. {"namespace":"<id>"}: returns full input schemas and full descriptions for every tool in that namespace.', '2. {"namespace":"<id>","toolName":"<name>"}: returns the full schema and full description for one tool.', '3. {"pattern":"<regex>"}: searches namespace and tool names across all namespaces using RE2 syntax.', '4. {"namespace":"<id>","pattern":"<regex>"}: searches tool names within that namespace.', "5. No arguments: returns the full catalog. Prefer a namespace or pattern when possible.", "", `Pattern-search and catalog results shorten long descriptions to 200 characters, ending with "${dX}". Namespace and single-tool lookups always return the complete description, so fetch the tool directly when you need the full text.`, `The response includes namespaceStatus for MCP-backed namespaces; do not treat namespaces in ${n} states as usable.`, `Always call this tool to discover a tool's schema before calling it with ${r}.`, ...u, ...o].join("\n") : ["Discover and inspect MCP tools. There are 5 ways to call this tool. Prefer fetching by server or pattern over listing the full catalog.", "", '1. {"server":"<id>"}: returns full input schemas and full descriptions for every tool on that server. Preferred when you know the server.', '2. {"server":"<id>","toolName":"<name>"}: returns the full schema and full description for one tool.', '3. {"pattern":"<regex>"}: searches tool and server names across all servers using RE2 syntax.', '4. {"server":"<id>","pattern":"<regex>"}: searches tool names on that server using RE2 syntax.', "5. No arguments: returns a catalog of all servers with tool names and short descriptions. Use only as a last resort.", "", `Pattern-search and catalog results shorten long descriptions to 200 characters, ending with "${dX}". Server and single-tool lookups always return the complete description, so fetch the tool directly when you need the full text.`, `The response includes each server's serverStatus; do not treat servers in ${n} states as usable.`, `Always call this tool to discover a tool's schema before calling it with ${r}.`, ...u, ...o].join("\n");
          },
          parameters: _,
          render: RX,
          execute: iW(b, async (e, l, p, m) => {
            const h = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const f = pX(h, (0, Ju.VI)(e.withName("getMcpToolsExecute")), !1),
                g = Date.now(),
                y = function (e) {
                  return void 0 !== e.toolName ? "tool_detail" : void 0 !== e.pattern ? "search" : void 0 === e.server ? "catalog" : "server_detail";
                }(p),
                w = (e, t, r) => {
                  const n = Date.now() - g,
                    s = "success" === t.result.case ? Buffer.byteLength(t.result.value.content, "utf8") : 0;
                  zY(e, {
                    mode: y,
                    durationMs: n,
                    success: !0,
                    resultCount: r.resultCount,
                    responseBytes: s,
                    payloadBytes: r.payloadBytes,
                    wroteToFile: r.wroteToFile
                  });
                },
                v = (e, t, r) => {
                  const n = Date.now() - g;
                  zY(e, {
                    mode: y,
                    durationMs: n,
                    success: !1,
                    failureReason: t
                  }), void 0 !== r && wQ(e, r, {
                    tool: o,
                    failureReason: t,
                    retryable: !1,
                    mode: y,
                    durationMs: n
                  });
                };
              try {
                !function (e, t) {
                  if (void 0 !== e.toolName && void 0 === e.server) {
                    const e = `toolName requires ${t ? "namespace" : "server"} to be set.`;
                    throw new Xz(Ez.INVALID_ARGS, {
                      error: e,
                      clientVisibleErrorMessage: e,
                      modelVisibleErrorMessage: e
                    });
                  }
                  if (void 0 !== e.pattern && e.pattern.length > gX) {
                    const e = "pattern cannot exceed 256 characters.";
                    throw new Xz(Ez.INVALID_ARGS, {
                      error: e,
                      clientVisibleErrorMessage: e,
                      modelVisibleErrorMessage: e
                    });
                  }
                }(p, s);
              } catch (e) {
                throw v(f.ctx, ZY, e), e;
              }
              const _ = CX(m.toolCallId, p),
                b = TX(_);
              return await l.executeToolCall(f.ctx, b, m.toolCallId, async e => {
                const o = await lX(e, m.stateHandler),
                  l = e => !0 === u?.(e) || o && uX(e),
                  h = void 0 !== p.server && void 0 !== c && !c.isEmpty() && VQ(p.server);
                let g = IX(h ? [] : d((await OX(e, t?.resourceAccessor, i, a, void 0 !== p.server ? [p.server] : [])).servers, l), c),
                  y = !1;
                const _ = async () => {
                  if (y || void 0 === p.server || void 0 === t?.resourceAccessor || h) return !1;
                  y = !0;
                  const r = await OX(e, t.resourceAccessor, i, a, [p.server], vE.ew.FORCE_IF_MISSING);
                  return !!r.live && (g = IX(d(r.servers, l), c), !0);
                };
                if (void 0 !== p.server && g.some(e => e.descriptor.serverIdentifier === p.server) && f.span.setAttribute("serverName", p.server), void 0 !== p.pattern && void 0 === p.toolName) {
                  let t;
                  try {
                    t = function (e) {
                      try {
                        const t = nX.L3.compile(e);
                        return {
                          test: e => t.matcher(e).find()
                        };
                      } catch (e) {
                        const t = e instanceof Error ? e.message : String(e);
                        throw new Xz(Ez.INVALID_ARGS, {
                          error: `Invalid regex pattern: ${t}`,
                          clientVisibleErrorMessage: `Invalid regex pattern: ${t}`,
                          modelVisibleErrorMessage: `Invalid regex pattern: ${t}`
                        });
                      }
                    }(p.pattern);
                  } catch (t) {
                    throw v(e, YY, t), t;
                  }
                  const o = () => {
                    let e = g;
                    if (void 0 !== p.server) {
                      const t = g.find(e => e.descriptor.serverIdentifier === p.server);
                      if (void 0 === t) return [];
                      e = [t];
                    }
                    const r = [];
                    for (const n of e) {
                      const e = n.descriptor,
                        s = xX(n),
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
                          description: _X(t.description)
                        };
                        void 0 === s.serverStatus || "ready" === s.serverStatus || o || (n.serverStatus = s.serverStatus, n.serverError = s.serverError), r.push(n);
                      }
                    }
                    return r.sort((e, t) => e.server === t.server ? (e.tool ?? "").localeCompare(t.tool ?? "") : e.server.localeCompare(t.server)), r;
                  };
                  let i = o();
                  if (void 0 !== p.server && 0 === i.length && (await _()) && (i = o()), void 0 !== p.server && !g.some(e => e.descriptor.serverIdentifier === p.server)) {
                    const t = g.map(e => e.descriptor.serverIdentifier).sort(),
                      r = BX(p.server, t, s);
                    throw v(e, QY, r), r;
                  }
                  const a = await DX(e, r, n, m.toolCallId, {
                    mode: "search",
                    pattern: p.pattern,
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
                  return w(e, a.result, {
                    resultCount: i.length,
                    payloadBytes: a.payloadBytes,
                    wroteToFile: a.wroteToFile
                  }), a.result;
                }
                if (void 0 === p.server) {
                  const t = [...g].sort((e, t) => e.descriptor.serverIdentifier.localeCompare(t.descriptor.serverIdentifier)).map(e => EX(e)),
                    o = t.reduce((e, t) => e + t.tools.length, 0),
                    i = await DX(e, r, n, m.toolCallId, s ? {
                      mode: "catalog",
                      namespaces: t.map(e => wX(e, !0))
                    } : {
                      mode: "catalog",
                      servers: t
                    });
                  return w(e, i.result, {
                    resultCount: o,
                    payloadBytes: i.payloadBytes,
                    wroteToFile: i.wroteToFile
                  }), i.result;
                }
                let b = g.find(e => e.descriptor.serverIdentifier === p.server);
                if (void 0 === b && (await _()) && (b = g.find(e => e.descriptor.serverIdentifier === p.server)), void 0 === b) {
                  const t = g.map(e => e.descriptor.serverIdentifier).sort(),
                    r = BX(p.server, t, s);
                  throw v(e, QY, r), r;
                }
                const S = {
                  includeSchema: !0,
                  trustedFirstParty: void 0 !== c && !c.isEmpty() && VQ(p.server),
                  toolName: p.toolName
                };
                let k = EX(b, S);
                const x = void 0 === k.serverStatus || "ready" === k.serverStatus,
                  E = () => {
                    const e = g.find(e => e.descriptor.serverIdentifier === p.server);
                    return void 0 !== e && (b = e, k = EX(e, S), !0);
                  };
                if (void 0 === p.toolName) {
                  0 === k.tools.length && x && (await _()) && E();
                  const t = await DX(e, r, n, m.toolCallId, s ? {
                    mode: "namespace",
                    ...wX(k, !0)
                  } : {
                    mode: "server",
                    ...k
                  });
                  return w(e, t.result, {
                    resultCount: k.tools.length,
                    payloadBytes: t.payloadBytes,
                    wroteToFile: t.wroteToFile
                  }), t.result;
                }
                let I = k.tools.find(e => e.tool === p.toolName);
                if (void 0 === I && x && (await _()) && E() && (I = k.tools.find(e => e.tool === p.toolName)), void 0 === I) {
                  if (void 0 !== k.serverStatus && "ready" !== k.serverStatus) {
                    const t = k.serverError ?? `${s ? "Namespace" : "MCP server"} "${p.server}" is ${k.serverStatus}.`,
                      r = new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                        error: t,
                        clientVisibleErrorMessage: t,
                        modelVisibleErrorMessage: `${t} Available tools: ${b.descriptor.tools.map(e => e.toolName).join(", ")}`
                      });
                    throw v(e, XY, r), r;
                  }
                  if (s && !1 === c?.isEmpty() && VQ(p.server) && c.usesDirectToolRecovery() && c.isStaticTool(p.toolName)) {
                    const t = `Tool "${p.toolName}" is already available directly and is not part of dynamic namespace "${p.server}". Invoke "${p.toolName}" directly instead of using dynamic tool discovery or invocation.`,
                      r = new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                        error: t,
                        clientVisibleErrorMessage: t,
                        modelVisibleErrorMessage: t
                      });
                    throw v(e, XY, r), r;
                  }
                  const t = s ? `Tool "${p.toolName}" not found in namespace "${p.server}".` : `MCP tool "${p.toolName}" not found on server "${p.server}".`,
                    r = new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                      error: t,
                      clientVisibleErrorMessage: t,
                      modelVisibleErrorMessage: `${t} Available tools: ${b.descriptor.tools.map(e => e.toolName).join(", ")}`
                    });
                  throw v(e, XY, r), r;
                }
                const T = JSON.stringify(function (e, t, r) {
                    return r ? t : {
                      mode: "single_tool",
                      server: e.server,
                      serverStatus: e.serverStatus,
                      serverDescription: e.serverDescription,
                      tool: t
                    };
                  }(k, I, s), null, 2),
                  C = PX(T);
                return w(e, C, {
                  resultCount: 1,
                  payloadBytes: Buffer.byteLength(T, "utf8"),
                  wroteToFile: !1
                }), C;
              }, e => TX(_, e));
            } catch (e) {
              h.error = e, h.hasError = !0;
            } finally {
              mX(h);
            }
          }, TX(CX("unknown-tool-call-id", {}), AX("Invalid arguments"))),
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return TX(CX("unknown-tool-call-id", {}), AX(t));
          }
        });
      };
      function NX(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function FX(e) {
        return e.replace(/[_-]/g, "").toLowerCase();
      }
      function UX(e, t, r) {
        const n = e.enum;
        if ("string" != typeof t || !Array.isArray(n) || n.includes(t)) return t;
        const [s, ...o] = n.filter(e => "string" == typeof e && e.toLowerCase() === t.toLowerCase());
        return void 0 === s || o.length > 0 ? t : (r.enumValues++, s);
      }
      function LX(e, t, r) {
        const n = t.properties;
        if (!NX(n)) return e;
        const s = new Map();
        for (const e of Object.keys(n)) {
          const t = FX(e);
          s.set(t, s.has(t) ? null : e);
        }
        const o = {};
        for (const [t, r] of Object.entries(e)) Object.hasOwn(n, t) && (o[t] = r);
        for (const [t, i] of Object.entries(e)) {
          if (Object.hasOwn(n, t)) continue;
          const e = s.get(FX(t));
          "string" != typeof e || Object.hasOwn(o, e) ? o[t] = i : (o[e] = i, r.renamedKeys++);
        }
        for (const [e, t] of Object.entries(n)) {
          const n = o[e];
          if (void 0 !== n && NX(t)) if (NX(n)) o[e] = LX(n, t, r);else if (Array.isArray(n) && NX(t.items)) {
            const s = t.items;
            o[e] = n.map(e => NX(e) ? LX(e, s, r) : UX(s, e, r));
          } else o[e] = UX(t, n, r);
        }
        return o;
      }
      const $X = new Map([["string", e => "string" == typeof e], ["integer", e => "number" == typeof e && Number.isInteger(e)], ["number", e => "number" == typeof e], ["boolean", e => "boolean" == typeof e], ["array", e => Array.isArray(e)], ["object", e => NX(e)]]);
      function jX(e) {
        const t = e.type;
        return "string" == typeof t ? [t] : Array.isArray(t) ? t.filter(e => "string" == typeof e) : [];
      }
      function GX(e, t) {
        return !!NX(e) && (Array.isArray(e.enum) ? e.enum.includes(t) : jX(e).some(e => !0 === $X.get(e)?.(t)));
      }
      function zX(e, t) {
        if (GX(e, t)) return t;
        return NX(e) && jX(e).includes("array") && !Array.isArray(t) && GX(e.items, t) ? [t] : void 0;
      }