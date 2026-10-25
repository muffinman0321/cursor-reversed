return OY("MCP", {
          name: r,
          dynamicToolMetaRole: P ? "invocation" : void 0,
          dynamicInvocationEnvelope: W && void 0 !== x ? {
            readWriteToFile: Y,
            writeResultToFile: (e, t, r) => async function ({
              ctx: e,
              toolCallId: t,
              write: r
            }, n) {
              const o = n.content.flatMap(e => "text" === e.type ? [e.text] : []).join("\n\n");
              if (!0 === n.isError || 0 === o.trim().length) return n;
              let s;
              try {
                s = await r(e, o, t);
              } catch (r) {
                y4.warn(e, "write_to_file could not write the tool result", {
                  toolCallId: t,
                  error: r instanceof Error ? r.message : String(r)
                });
              }
              l0(e, void 0 !== s ? "forced" : "forced_write_failed");
              const i = void 0 !== s ? iG(s, {
                  leadText: "Result"
                }) : `${Buffer.byteLength(o, "utf8") > 4e4 ? b4(o) : o}\n\n[write_to_file was requested but the result could not be written to a file; it is returned inline instead.]`,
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
              write: x
            }, t)
          } : void 0,
          resolveToolCallTelemetry: void 0 === m ? void 0 : e => {
            const t = function (e, t) {
              const r = d1(e);
              if (void 0 === r?.namespace) return {};
              if (!u1(r.namespace)) return {
                harnessToolName: "mcp"
              };
              const n = void 0 === r.toolName ? void 0 : t.getTool(r.toolName);
              if (void 0 === n) return {
                harnessToolName: "unknown_dynamic_tool"
              };
              if (void 0 === n.resolveToolCallTelemetry) return {
                harnessToolName: rY(n)
              };
              const {
                harnessToolName: o,
                harnessToolAttributes: s
              } = sY({
                tool: n,
                args: p1(r.arguments)
              });
              return void 0 === s ? {
                harnessToolName: o
              } : {
                harnessToolName: o,
                harnessToolAttributes: s
              };
            }(e, m);
            if (null === e || "object" != typeof e || Array.isArray(e)) return {
              toolIdentifier: "MCP",
              isDynamic: !0,
              ...t
            };
            const r = "toolName" in e && "string" == typeof e.toolName ? e.toolName : void 0,
              n = "namespace" in e ? e.namespace : void 0;
            return "string" == typeof n && !m.isEmpty() && u1(n) && void 0 !== r ? {
              toolIdentifier: m.getTool(r)?.toolIdentifier ?? "unknown",
              isDynamic: !0,
              ...t
            } : {
              toolIdentifier: "MCP",
              isDynamic: !0,
              ...t
            };
          },
          descriptionGenerator: e => {
            if (P) {
              const t = oY(e.allTools, "GET_MCP_TOOLS");
              return C ? `Invoke one tool from a dynamic namespace, e.g. an MCP server. IMPORTANT: Always call ${t} for this namespace/tool before calling to ensure correct parameters. Set mcpDetails only for tools from external MCP namespaces; omit it for first-party tools in the cursor namespace.\n\nExample:\n{\n  "namespace": "my-namespace",\n  "toolName": "search",\n  "mcpDetails": { "description": "Search the public docs for the example API" },\n  "arguments": { "query": "example", "limit": 10 }\n}${ie}` : `Call an MCP tool by server identifier and tool name with arbitrary JSON arguments. IMPORTANT: Always call ${t} for this server/tool before calling to ensure correct parameters.\n\nExample:\n{\n  "server": "my-mcp-server",\n  "toolName": "search",\n  ${se}"arguments": { "query": "example", "limit": 10 }\n}${ie}`;
            }
            return `Call an MCP tool by server identifier and tool name with arbitrary JSON arguments. IMPORTANT: Always read the tool's schema/descriptor BEFORE calling to ensure correct parameters.\n\nExample:\n{\n  "server": "my-mcp-server",\n  "toolName": "search",\n  ${se}"arguments": { "query": "example", "limit": 10 }\n}`;
          },
          parameters: V,
          render: P5,
          execute: zY(Z, void 0 === E ? oe : (e => {
            const t = (t, r) => {
              try {
                e(t, r);
              } catch {}
            };
            return async (e, r, n, o) => {
              if (void 0 !== m && !m.isEmpty() && u1(n.server)) return oe(e, r, n, o);
              const s = () => ({
                toolCallId: o.toolCallId,
                providerIdentifier: O.get(n.server)?.serverName ?? n.server
              });
              let i;
              try {
                i = await oe(e, r, n, o);
              } catch (r) {
                if (!(r instanceof Ke)) {
                  const n = function (e) {
                    return e instanceof FY && e.classification === cY.INVALID_ARGS ? "invalid_argument" : void 0;
                  }(r);
                  t(e, void 0 === n ? s() : {
                    ...s(),
                    failureReason: n
                  });
                }
                throw r;
              }
              return t(e, s()), i;
            };
          })(E), Q4(new HI.nz())),
          serializeError: e => {
            if (e instanceof U4) return Q4(new HI.nz({
              result: new HI.QN({
                result: {
                  case: "error",
                  value: new HI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.modelVisibleErrorMessage,
                    systemReminders: I5(e.systemReminders)
                  })
                }
              })
            }));
            if (e instanceof M4) return Q4(new HI.nz({
              result: new HI.QN({
                result: {
                  case: "error",
                  value: new HI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.readServerDefReminder
                  })
                }
              })
            }));
            if (e instanceof R4) return Q4(new HI.nz({
              result: new HI.QN({
                result: {
                  case: "error",
                  value: new HI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.readToolDefReminder
                  })
                }
              })
            }));
            if (e instanceof C4) return Q4(new HI.nz({
              result: I4(e)
            }));
            if (e instanceof UY) return Q4(new HI.nz({
              result: new HI.QN({
                result: {
                  case: "rejected",
                  value: new VC.xo({
                    reason: e.message
                  })
                }
              })
            }));
            if (e instanceof FY) return Q4(new HI.nz({
              result: new HI.QN({
                result: {
                  case: "error",
                  value: new HI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.modelVisibleErrorMessage,
                    systemReminders: I5(e.systemReminders)
                  })
                }
              })
            }));
            const t = e instanceof Error ? e.message : String(e);
            return Q4(new HI.nz({
              result: new HI.QN({
                result: {
                  case: "error",
                  value: new HI.jZ({
                    error: "Tool execution error",
                    readToolDefReminder: t
                  })
                }
              })
            }));
          }
        });