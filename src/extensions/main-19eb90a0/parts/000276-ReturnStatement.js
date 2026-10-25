return Ar("MCP", {
          name: r,
          dynamicToolMetaRole: B ? "invocation" : void 0,
          dynamicInvocationEnvelope: Z && void 0 !== E ? {
            readWriteToFile: X,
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
                Qu.warn(e, "write_to_file could not write the tool result", {
                  toolCallId: t,
                  error: r instanceof Error ? r.message : String(r)
                });
              }
              Ua(e, void 0 !== o ? "forced" : "forced_write_failed");
              const i = void 0 !== o ? (0, Kc.cW)(o, {
                  leadText: "Result"
                }) : `${Buffer.byteLength(s, "utf8") > Kc.g4 ? td(s) : s}\n\n[write_to_file was requested but the result could not be written to a file; it is returned inline instead.]`,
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
              write: E
            }, t)
          } : void 0,
          resolveToolCallTelemetry: void 0 === y ? void 0 : e => {
            const t = function (e, t) {
              const r = Hc(e);
              if (void 0 === r?.namespace) return {};
              if (!zc(r.namespace)) return {
                harnessToolName: "mcp"
              };
              const n = void 0 === r.toolName ? void 0 : t.getTool(r.toolName);
              if (void 0 === n) return {
                harnessToolName: "unknown_dynamic_tool"
              };
              if (void 0 === n.resolveToolCallTelemetry) return {
                harnessToolName: Xt(n)
              };
              const {
                harnessToolName: s,
                harnessToolAttributes: o
              } = rr({
                tool: n,
                args: Wc(r.arguments)
              });
              return void 0 === o ? {
                harnessToolName: s
              } : {
                harnessToolName: s,
                harnessToolAttributes: o
              };
            }(e, y);
            if (null === e || "object" != typeof e || Array.isArray(e)) return {
              toolIdentifier: "MCP",
              isDynamic: !0,
              ...t
            };
            const r = "toolName" in e && "string" == typeof e.toolName ? e.toolName : void 0,
              n = "namespace" in e ? e.namespace : void 0;
            return "string" == typeof n && !y.isEmpty() && zc(n) && void 0 !== r ? {
              toolIdentifier: y.getTool(r)?.toolIdentifier ?? "unknown",
              isDynamic: !0,
              ...t
            } : {
              toolIdentifier: "MCP",
              isDynamic: !0,
              ...t
            };
          },
          descriptionGenerator: e => {
            if (B) {
              const t = tr(e.allTools, "GET_MCP_TOOLS");
              return A ? `Invoke one tool from a dynamic namespace, e.g. an MCP server. IMPORTANT: Always call ${t} for this namespace/tool before calling to ensure correct parameters. Set mcpDetails only for tools from external MCP namespaces; omit it for first-party tools in the cursor namespace.\n\nExample:\n{\n  "namespace": "my-namespace",\n  "toolName": "search",\n  "mcpDetails": { "description": "Search the public docs for the example API" },\n  "arguments": { "query": "example", "limit": 10 }\n}${de}` : `Call an MCP tool by server identifier and tool name with arbitrary JSON arguments. IMPORTANT: Always call ${t} for this server/tool before calling to ensure correct parameters.\n\nExample:\n{\n  "server": "my-mcp-server",\n  "toolName": "search",\n  ${ue}"arguments": { "query": "example", "limit": 10 }\n}${de}`;
            }
            return `Call an MCP tool by server identifier and tool name with arbitrary JSON arguments. IMPORTANT: Always read the tool's schema/descriptor BEFORE calling to ensure correct parameters.\n\nExample:\n{\n  "server": "my-mcp-server",\n  "toolName": "search",\n  ${ue}"arguments": { "query": "example", "limit": 10 }\n}`;
          },
          parameters: ee,
          render: dp,
          execute: $r(re, void 0 === P ? le : (e => {
            const t = (t, r) => {
              try {
                e(t, r);
              } catch {}
            };
            return async (e, r, n, s) => {
              if (void 0 !== y && !y.isEmpty() && zc(n.server)) return le(e, r, n, s);
              const o = () => ({
                toolCallId: s.toolCallId,
                providerIdentifier: q.get(n.server)?.serverName ?? n.server
              });
              let a;
              try {
                a = await le(e, r, n, s);
              } catch (r) {
                if (!(r instanceof i.l4)) {
                  const n = function (e) {
                    return e instanceof Br && e.classification === ir.INVALID_ARGS ? "invalid_argument" : void 0;
                  }(r);
                  t(e, void 0 === n ? o() : {
                    ...o(),
                    failureReason: n
                  });
                }
                throw r;
              }
              return t(e, o()), a;
            };
          })(P), Md(new Fc.nz())),
          serializeError: e => {
            if (e instanceof vd) return Md(new Fc.nz({
              result: new Fc.QN({
                result: {
                  case: "error",
                  value: new Fc.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.modelVisibleErrorMessage,
                    systemReminders: lp(e.systemReminders)
                  })
                }
              })
            }));
            if (e instanceof pd) return Md(new Fc.nz({
              result: new Fc.QN({
                result: {
                  case: "error",
                  value: new Fc.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.readServerDefReminder
                  })
                }
              })
            }));
            if (e instanceof md) return Md(new Fc.nz({
              result: new Fc.QN({
                result: {
                  case: "error",
                  value: new Fc.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.readToolDefReminder
                  })
                }
              })
            }));
            if (e instanceof cd) return Md(new Fc.nz({
              result: ld(e)
            }));
            if (e instanceof qr) return Md(new Fc.nz({
              result: new Fc.QN({
                result: {
                  case: "rejected",
                  value: new gc.xo({
                    reason: e.message
                  })
                }
              })
            }));
            if (e instanceof Br) return Md(new Fc.nz({
              result: new Fc.QN({
                result: {
                  case: "error",
                  value: new Fc.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.modelVisibleErrorMessage,
                    systemReminders: lp(e.systemReminders)
                  })
                }
              })
            }));
            const t = e instanceof Error ? e.message : String(e);
            return Md(new Fc.nz({
              result: new Fc.QN({
                result: {
                  case: "error",
                  value: new Fc.jZ({
                    error: "Tool execution error",
                    readToolDefReminder: t
                  })
                }
              })
            }));
          }
        });