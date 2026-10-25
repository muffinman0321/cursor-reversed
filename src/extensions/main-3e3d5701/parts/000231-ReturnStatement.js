return Vz("MCP", {
          name: r,
          dynamicToolMetaRole: A ? "invocation" : void 0,
          dynamicInvocationEnvelope: W && void 0 !== k ? {
            readWriteToFile: V,
            writeResultToFile: (e, t, r) => async function ({
              ctx: e,
              toolCallId: t,
              write: r
            }, n) {
              const s = n.content.flatMap(e => "text" === e.type ? [e.text] : []).join("\n\n");
              if (!0 === n.isError || 0 === s.trim().length) return n;
              let o;
              try {
                o = await r(e, s, t);
              } catch (r) {
                t0.warn(e, "write_to_file could not write the tool result", {
                  toolCallId: t,
                  error: r instanceof Error ? r.message : String(r)
                });
              }
              HY(e, void 0 !== o ? "forced" : "forced_write_failed");
              const i = void 0 !== o ? (0, XQ.cW)(o, {
                  leadText: "Result"
                }) : `${Buffer.byteLength(s, "utf8") > XQ.g4 ? s0(s) : s}\n\n[write_to_file was requested but the result could not be written to a file; it is returned inline instead.]`,
                a = n.content.findIndex(e => "text" === e.type);
              return {
                ...n,
                content: n.content.flatMap((e, t) => "text" !== e.type ? [e] : t === a ? [{
                  type: "text",
                  text: i
                }] : [])
              };
            }({
              ctx: e,
              toolCallId: r,
              write: k
            }, t)
          } : void 0,
          resolveToolCallTelemetry: void 0 === h ? void 0 : e => {
            const t = function (e, t) {
              const r = YQ(e);
              if (void 0 === r?.namespace) return {};
              if (!VQ(r.namespace)) return {
                harnessToolName: "mcp"
              };
              const n = void 0 === r.toolName ? void 0 : t.getTool(r.toolName);
              if (void 0 === n) return {
                harnessToolName: "unknown_dynamic_tool"
              };
              if (void 0 === n.resolveToolCallTelemetry) return {
                harnessToolName: wz(n)
              };
              const {
                harnessToolName: s,
                harnessToolAttributes: o
              } = bz({
                tool: n,
                args: QQ(r.arguments)
              });
              return void 0 === o ? {
                harnessToolName: s
              } : {
                harnessToolName: s,
                harnessToolAttributes: o
              };
            }(e, h);
            if (null === e || "object" != typeof e || Array.isArray(e)) return {
              toolIdentifier: "MCP",
              isDynamic: !0,
              ...t
            };
            const r = "toolName" in e && "string" == typeof e.toolName ? e.toolName : void 0,
              n = "namespace" in e ? e.namespace : void 0;
            return "string" == typeof n && !h.isEmpty() && VQ(n) && void 0 !== r ? {
              toolIdentifier: h.getTool(r)?.toolIdentifier ?? "unknown",
              isDynamic: !0,
              ...t
            } : {
              toolIdentifier: "MCP",
              isDynamic: !0,
              ...t
            };
          },
          descriptionGenerator: e => {
            if (A) {
              const t = _z(e.allTools, "GET_MCP_TOOLS");
              return T ? `Invoke one tool from a dynamic namespace, e.g. an MCP server. IMPORTANT: Always call ${t} for this namespace/tool before calling to ensure correct parameters. Set mcpDetails only for tools from external MCP namespaces; omit it for first-party tools in the cursor namespace.\n\nExample:\n{\n  "namespace": "my-namespace",\n  "toolName": "search",\n  "mcpDetails": { "description": "Search the public docs for the example API" },\n  "arguments": { "query": "example", "limit": 10 }\n}${ae}` : `Call an MCP tool by server identifier and tool name with arbitrary JSON arguments. IMPORTANT: Always call ${t} for this server/tool before calling to ensure correct parameters.\n\nExample:\n{\n  "server": "my-mcp-server",\n  "toolName": "search",\n  ${ie}"arguments": { "query": "example", "limit": 10 }\n}${ae}`;
            }
            return `Call an MCP tool by server identifier and tool name with arbitrary JSON arguments. IMPORTANT: Always read the tool's schema/descriptor BEFORE calling to ensure correct parameters.\n\nExample:\n{\n  "server": "my-mcp-server",\n  "toolName": "search",\n  ${ie}"arguments": { "query": "example", "limit": 10 }\n}`;
          },
          parameters: Y,
          render: h1,
          execute: iW(Z, void 0 === I ? oe : (e => {
            const t = (t, r) => {
              try {
                e(t, r);
              } catch {}
            };
            return async (e, r, n, s) => {
              if (void 0 !== h && !h.isEmpty() && VQ(n.server)) return oe(e, r, n, s);
              const o = () => ({
                toolCallId: s.toolCallId,
                providerIdentifier: M.get(n.server)?.serverName ?? n.server
              });
              let i;
              try {
                i = await oe(e, r, n, s);
              } catch (r) {
                if (!(r instanceof Q)) {
                  const n = function (e) {
                    return e instanceof Xz && e.classification === Ez.INVALID_ARGS ? "invalid_argument" : void 0;
                  }(r);
                  t(e, void 0 === n ? o() : {
                    ...o(),
                    failureReason: n
                  });
                }
                throw r;
              }
              return t(e, o()), i;
            };
          })(I), q0(new fI.nz())),
          serializeError: e => {
            if (e instanceof S0) return q0(new fI.nz({
              result: new fI.QN({
                result: {
                  case: "error",
                  value: new fI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.modelVisibleErrorMessage,
                    systemReminders: p1(e.systemReminders)
                  })
                }
              })
            }));
            if (e instanceof f0) return q0(new fI.nz({
              result: new fI.QN({
                result: {
                  case: "error",
                  value: new fI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.readServerDefReminder
                  })
                }
              })
            }));
            if (e instanceof g0) return q0(new fI.nz({
              result: new fI.QN({
                result: {
                  case: "error",
                  value: new fI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.readToolDefReminder
                  })
                }
              })
            }));
            if (e instanceof d0) return q0(new fI.nz({
              result: p0(e)
            }));
            if (e instanceof eW) return q0(new fI.nz({
              result: new fI.QN({
                result: {
                  case: "rejected",
                  value: new vE.xo({
                    reason: e.message
                  })
                }
              })
            }));
            if (e instanceof Xz) return q0(new fI.nz({
              result: new fI.QN({
                result: {
                  case: "error",
                  value: new fI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.modelVisibleErrorMessage,
                    systemReminders: p1(e.systemReminders)
                  })
                }
              })
            }));
            const t = e instanceof Error ? e.message : String(e);
            return q0(new fI.nz({
              result: new fI.QN({
                result: {
                  case: "error",
                  value: new fI.jZ({
                    error: "Tool execution error",
                    readToolDefReminder: t
                  })
                }
              })
            }));
          }
        });