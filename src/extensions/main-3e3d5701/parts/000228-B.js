B = ys.RZ(() => ys.KC([ys.ch(), ys.zM(), ys.ai(), ys.Yj(), ys.g1(B), ys.YO(B)])),
          D = ys.g1(B).optional().describe(T ? "Arguments to pass to the tool, as described by the tool descriptor." : "Arguments to pass to the MCP tool, as described in the tool descriptor."),
          q = ys.Ik({
            server: ys.Yj().describe("Identifier of the MCP server hosting the tool."),
            toolName: ys.Yj().describe("Name of the MCP tool to invoke."),
            arguments: D
          }),
          N = T ? ys.Ik({
            namespace: ys.Yj().describe("Dynamic namespace hosting the tool, e.g. an MCP server."),
            toolName: ys.Yj().describe("Name of the tool to invoke.")
          }) : q.omit({
            arguments: !0
          }),
          F = ys.Yj().describe("Short plain-language description of what this call will do. One sentence naming the outcome and where it applies (channel, page, file, or service) when known. Do not include tool names, argument keys, or JSON."),
          U = ys.Ik({
            description: F.optional()
          }),
          $ = C.approvalRetryParametersSchema,
          j = C.offersApprovalRetryParameters,
          G = ys.Ik({
            description: F,
            ...(j ? {
              requestSmartModeApproval: $.shape.requestSmartModeApproval.default(!1),
              smartModeBlockReason: $.shape.smartModeBlockReason
            } : {})
          }),
          z = ys.Ik({
            description: F.optional(),
            ...$.shape
          }),
          W = S && A && void 0 !== k,
          K = W ? ys.Ik({
            write_to_file: ys.zM().optional().describe("When true, the tool's result is written to a file under agent-tools/ in the workspace instead of being returned inline, regardless of its size; the result then reports the file path, size, and line count. Use it when you expect a large result that you want to read selectively or pass on to another tool by path. System reminders attached to the call are still returned inline.")
          }).shape : {},
          V = e => {
            const t = (e => {
                const t = e1(e.arguments)?.write_to_file,
                  r = e.server ?? e.namespace;
                if ("boolean" != typeof t || "string" != typeof r || "string" != typeof e.toolName) return;
                let n;
                if (VQ(r)) n = h?.getTool(e.toolName)?.parameters.jsonSchema;else {
                  const t = M.get(r)?.tools.find(t => t.toolName === e.toolName);
                  n = void 0 === t ? void 0 : (0, DG.Hvh)(t);
                }
                const s = e1(e1(n)?.properties);
                return void 0 === s || "write_to_file" in s ? void 0 : t;
              })(e),
              r = "boolean" == typeof e.write_to_file ? e.write_to_file : !0 === t;
            if (void 0 === t) return {
              writeToFile: r,
              arguments: void 0
            };
            const {
              write_to_file: n,
              ...s
            } = e1(e.arguments) ?? {};
            return {
              writeToFile: r,
              arguments: s
            };
          },
          Y = T ? N.extend({
            mcpDetails: G.optional().describe("MCP-specific call metadata. Set this only when invoking a tool from an external MCP namespace; omit it for first-party tools in the cursor namespace."),
            ...K,
            arguments: D
          }) : N.extend({
            ...U.shape,
            ...(j ? $.shape : {}),
            ...K,
            arguments: D
          }),
          X = T ? q.extend({
            ...U.shape,
            ...$.shape,
            mcpDetails: z.optional()
          }).transform(({
            mcpDetails: e,
            ...t
          }) => ({
            ...t,
            description: e?.description ?? t.description,
            requestSmartModeApproval: e?.requestSmartModeApproval ?? t.requestSmartModeApproval,
            smartModeBlockReason: e?.smartModeBlockReason ?? t.smartModeBlockReason
          })) : q.extend({
            ...U.shape,
            ...(j ? $.shape : {})
          }),
          Z = ys.vk(e => {
            if (null === e || "object" != typeof e || Array.isArray(e)) return e;
            const t = {
              ...e
            };
            if (T) {
              void 0 !== t.namespace && (t.server = t.namespace, delete t.namespace);
              const e = [void 0 === t.server ? "namespace" : void 0, void 0 === t.toolName ? "toolName" : void 0].filter(e => void 0 !== e);
              if (e.length > 0) throw new Error(`Missing required ${1 === e.length ? "field" : "fields"}: ${e.join(", ")}. Re-issue the call with the tool's identity set; \`arguments\` alone does not identify the tool.`);
            }
            void 0 !== t.descriptionForMcp && (t.description ??= t.descriptionForMcp, delete t.descriptionForMcp, pp(t1.applied(void 0)));
            const r = t.arguments;
            if ("string" == typeof r) {
              const e = GQ(r);
              if (void 0 === e) {
                const e = pp(DQ.refused("unparseable_arguments", "Failed to parse arguments string as JSON object. Re-issue the call with `arguments` as a JSON object literal rather than a quoted string."));
                throw new Error(e.message);
              }
              pp(DQ.applied(void 0, {
                log: {
                  repaired: e.repaired
                }
              }));
              const n = e.args,
                s = [];
              if (e.repaired) {
                const e = n.mcpDetails;
                void 0 !== e && (delete n.mcpDetails, t.mcpDetails ??= e, s.push("mcpDetails"));
                const r = n.descriptionForMcp;
                void 0 !== r && (delete n.descriptionForMcp, t.description ??= r, s.push("descriptionForMcp"));
              }
              const o = e.envelopeFields?.description;
              void 0 !== o && void 0 === t.description && (t.description = o, s.push("description")), s.length > 0 && pp(r1.applied(void 0, {
                log: {
                  fields: s.join(",")
                }
              })), t.arguments = n;
            }
            if (S) {
              const e = V(t).arguments;
              void 0 !== e && (t.arguments = e, pp(n1.applied(void 0)));
            }
            const n = t.arguments;
            if (j && null != n && "object" == typeof n && !Array.isArray(n)) {
              const e = n;
              if ("requestSmartModeApproval" in e || "smartModeBlockReason" in e) {
                const r = {
                  ...e
                };
                t.requestSmartModeApproval ??= r.requestSmartModeApproval, t.smartModeBlockReason ??= r.smartModeBlockReason, delete r.requestSmartModeApproval, delete r.smartModeBlockReason, t.arguments = r, pp(s1.applied(void 0));
              }
            }
            return t;
          }, X),
          ee = e => {
            const t = M.get(e.serverIdentifier);
            return void 0 === t ? "no-server" : (t.tools ?? []).some(t => t.toolName === e.toolName) ? "ok" : "no-tool";
          },
          te = new WeakMap(),
          re = new Map(),
          ne = async e => {
            const r = e.serverIdentifier,
              n = async n => {
                const s = await async function (e, t, r) {
                  const n = await MX(e, t, new vE.Km({
                    serverIdentifiers: r.serverIdentifiers,
                    refreshPolicy: r.refreshPolicy
                  }));
                  if (void 0 === n) return;
                  const s = new Set(r.serverIdentifiers);
                  return (0 === s.size ? n.servers : n.servers.filter(e => s.has(e.serverIdentifier))).map(JX);
                }(e.ctx, t, {
                  serverIdentifiers: [e.serverIdentifier],
                  refreshPolicy: vE.ew.FORCE_IF_MISSING
                });
                if (void 0 === s) return;
                const o = (e => {
                  let t = !1;
                  for (const n of e) {
                    const e = M.get(n.serverIdentifier),
                      s = n.tools ?? [],
                      o = d ? s : s.filter(e => e.toolName !== yZ),
                      i = e?.tools ?? [],
                      a = 0 === o.length || 1 === (r = o).length && r[0]?.toolName === yZ;
                    if (a && 0 === i.length) continue;
                    const c = a && i.length > 0 ? _0({
                        previousTools: i,
                        incomingTools: o
                      }) : o,
                      l = d ? b0({
                        previousTools: i,
                        incomingTools: c
                      }) : c,
                      u = new Lx.UC({
                        serverIdentifier: n.serverIdentifier,
                        serverName: n.serverName || e?.serverName,
                        plugin: n.plugin || e?.plugin,
                        marketplace: n.marketplace || e?.marketplace,
                        serverUseInstructions: n.serverUseInstructions || e?.serverUseInstructions,
                        folderPath: e?.folderPath ?? n.folderPath,
                        pluginDbId: e?.pluginDbId ?? n.pluginDbId,
                        marketplaceId: e?.marketplaceId ?? n.marketplaceId,
                        tools: l.map(e => {
                          const t = i.find(t => t.toolName === e.toolName);
                          return new Lx.E$({
                            toolName: e.toolName,
                            description: e.description,
                            definitionPath: e.definitionPath || t?.definitionPath,
                            inputSchema: e.inputSchema,
                            inputSchemaJson: e.inputSchemaJson,
                            annotationsJson: e.annotationsJson ?? t?.annotationsJson
                          });
                        })
                      });
                    M.set(n.serverIdentifier, u), t = !0;
                    for (const e of u.tools ?? []) e.definitionPath && J.set(`${n.serverIdentifier}:${e.toolName}`, e.definitionPath);
                  }
                  var r;
                  return t;
                })(s.filter(t => t.serverIdentifier === e.serverIdentifier));
                o || n.delete(r);
              },
              s = e => {
                let t = e.get(r);
                return void 0 === t && (t = n(e).catch(t => {
                  throw e.delete(r), t;
                }), e.set(r, t)), t;
              };
            if (null !== e.stateHandler && "object" == typeof e.stateHandler) {
              const t = M0(e.stateHandler);
              let r = te.get(e.stateHandler);
              return void 0 !== r && r.turnCount === t || (r = {
                turnCount: t,
                inflight: new Map()
              }, te.set(e.stateHandler, r)), void (await s(r.inflight));
            }
            await s(re);
          },
          se = async e => {
            if ("ok" === ee({
              serverIdentifier: e.serverIdentifier,
              toolName: e.toolName
            })) return;
            await ne(e);
            const t = ee({
              serverIdentifier: e.serverIdentifier,
              toolName: e.toolName
            });
            "ok" !== t && (e => {
              if ("no-server" === e.status) throw new f0(e.serverIdentifier, `Use ${R} to discover available ${T ? "namespaces" : "servers"}.`);
              throw new y0({
                errorMessage: `Tool ${e.toolName} was not found. Use ${R} to discover available ${T ? "namespaces" : "servers"} and their tools.`
              });
            })({
              serverIdentifier: e.serverIdentifier,
              toolName: e.toolName,
              status: t
            });
          }