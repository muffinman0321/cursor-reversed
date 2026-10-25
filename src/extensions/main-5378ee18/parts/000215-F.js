F = ys.RZ(() => ys.KC([ys.ch(), ys.zM(), ys.ai(), ys.Yj(), ys.g1(F), ys.YO(F)])),
          L = ys.g1(F).optional().describe(C ? "Arguments to pass to the tool, as described by the tool descriptor." : "Arguments to pass to the MCP tool, as described in the tool descriptor."),
          U = ys.Ik({
            server: ys.Yj().describe("Identifier of the MCP server hosting the tool."),
            toolName: ys.Yj().describe("Name of the MCP tool to invoke."),
            arguments: L
          }),
          B = C ? ys.Ik({
            namespace: ys.Yj().describe("Dynamic namespace hosting the tool, e.g. an MCP server."),
            toolName: ys.Yj().describe("Name of the tool to invoke.")
          }) : U.omit({
            arguments: !0
          }),
          $ = ys.Yj().describe("Short plain-language description of what this call will do. One sentence naming the outcome and where it applies (channel, page, file, or service) when known. Do not include tool names, argument keys, or JSON."),
          q = ys.Ik({
            description: $.optional()
          }),
          j = I.approvalRetryParametersSchema,
          J = I.offersApprovalRetryParameters,
          z = ys.Ik({
            description: $,
            ...(J ? {
              requestSmartModeApproval: j.shape.requestSmartModeApproval.default(!1),
              smartModeBlockReason: j.shape.smartModeBlockReason
            } : {})
          }),
          H = ys.Ik({
            description: $.optional(),
            ...j.shape
          }),
          W = S && P && void 0 !== x,
          G = W ? ys.Ik({
            write_to_file: ys.zM().optional().describe("When true, the tool's result is written to a file under agent-tools/ in the workspace instead of being returned inline, regardless of its size; the result then reports the file path, size, and line count. Use it when you expect a large result that you want to read selectively or pass on to another tool by path. System reminders attached to the call are still returned inline.")
          }).shape : {},
          Y = e => {
            const t = (e => {
                const t = g5(e.arguments)?.write_to_file,
                  r = e.server ?? e.namespace;
                if ("boolean" != typeof t || "string" != typeof r || "string" != typeof e.toolName) return;
                let n;
                if (u1(r)) n = m?.getTool(e.toolName)?.parameters.jsonSchema;else {
                  const t = O.get(r)?.tools.find(t => t.toolName === e.toolName);
                  n = void 0 === t ? void 0 : (0, GW.Hvh)(t);
                }
                const o = g5(g5(n)?.properties);
                return void 0 === o || "write_to_file" in o ? void 0 : t;
              })(e),
              r = "boolean" == typeof e.write_to_file ? e.write_to_file : !0 === t;
            if (void 0 === t) return {
              writeToFile: r,
              arguments: void 0
            };
            const {
              write_to_file: n,
              ...o
            } = g5(e.arguments) ?? {};
            return {
              writeToFile: r,
              arguments: o
            };
          },
          V = C ? B.extend({
            mcpDetails: z.optional().describe("MCP-specific call metadata. Set this only when invoking a tool from an external MCP namespace; omit it for first-party tools in the cursor namespace."),
            ...G,
            arguments: L
          }) : B.extend({
            ...q.shape,
            ...(J ? j.shape : {}),
            ...G,
            arguments: L
          }),
          K = C ? U.extend({
            ...q.shape,
            ...j.shape,
            mcpDetails: H.optional()
          }).transform(({
            mcpDetails: e,
            ...t
          }) => ({
            ...t,
            description: e?.description ?? t.description,
            requestSmartModeApproval: e?.requestSmartModeApproval ?? t.requestSmartModeApproval,
            smartModeBlockReason: e?.smartModeBlockReason ?? t.smartModeBlockReason
          })) : U.extend({
            ...q.shape,
            ...(J ? j.shape : {})
          }),
          Z = ys.vk(e => {
            if (null === e || "object" != typeof e || Array.isArray(e)) return e;
            const t = {
              ...e
            };
            if (C) {
              void 0 !== t.namespace && (t.server = t.namespace, delete t.namespace);
              const e = [void 0 === t.server ? "namespace" : void 0, void 0 === t.toolName ? "toolName" : void 0].filter(e => void 0 !== e);
              if (e.length > 0) throw new Error(`Missing required ${1 === e.length ? "field" : "fields"}: ${e.join(", ")}. Re-issue the call with the tool's identity set; \`arguments\` alone does not identify the tool.`);
            }
            void 0 !== t.descriptionForMcp && (t.description ??= t.descriptionForMcp, delete t.descriptionForMcp, Hm(y5.applied(void 0)));
            const r = t.arguments;
            if ("string" == typeof r) {
              const e = s1(r);
              if (void 0 === e) {
                const e = Hm(Z0.refused("unparseable_arguments", "Failed to parse arguments string as JSON object. Re-issue the call with `arguments` as a JSON object literal rather than a quoted string."));
                throw new Error(e.message);
              }
              Hm(Z0.applied(void 0, {
                log: {
                  repaired: e.repaired
                }
              }));
              const n = e.args,
                o = [];
              if (e.repaired) {
                const e = n.mcpDetails;
                void 0 !== e && (delete n.mcpDetails, t.mcpDetails ??= e, o.push("mcpDetails"));
                const r = n.descriptionForMcp;
                void 0 !== r && (delete n.descriptionForMcp, t.description ??= r, o.push("descriptionForMcp"));
              }
              const s = e.envelopeFields?.description;
              void 0 !== s && void 0 === t.description && (t.description = s, o.push("description")), o.length > 0 && Hm(v5.applied(void 0, {
                log: {
                  fields: o.join(",")
                }
              })), t.arguments = n;
            }
            if (S) {
              const e = Y(t).arguments;
              void 0 !== e && (t.arguments = e, Hm(w5.applied(void 0)));
            }
            const n = t.arguments;
            if (J && null != n && "object" == typeof n && !Array.isArray(n)) {
              const e = n;
              if ("requestSmartModeApproval" in e || "smartModeBlockReason" in e) {
                const r = {
                  ...e
                };
                t.requestSmartModeApproval ??= r.requestSmartModeApproval, t.smartModeBlockReason ??= r.smartModeBlockReason, delete r.requestSmartModeApproval, delete r.smartModeBlockReason, t.arguments = r, Hm(b5.applied(void 0));
              }
            }
            return t;
          }, K),
          Q = e => {
            const t = O.get(e.serverIdentifier);
            return void 0 === t ? "no-server" : (t.tools ?? []).some(t => t.toolName === e.toolName) ? "ok" : "no-tool";
          },
          ee = new WeakMap(),
          te = new Map(),
          re = async e => {
            const r = e.serverIdentifier,
              n = async n => {
                const o = await async function (e, t, r) {
                  const n = await V2(e, t, new VC.Km({
                    serverIdentifiers: r.serverIdentifiers,
                    refreshPolicy: r.refreshPolicy
                  }));
                  if (void 0 === n) return;
                  const o = new Set(r.serverIdentifiers);
                  return (0 === o.size ? n.servers : n.servers.filter(e => o.has(e.serverIdentifier))).map(K2);
                }(e.ctx, t, {
                  serverIdentifiers: [e.serverIdentifier],
                  refreshPolicy: VC.ew.FORCE_IF_MISSING
                });
                if (void 0 === o) return;
                const s = (e => {
                  let t = !1;
                  for (const n of e) {
                    const e = O.get(n.serverIdentifier),
                      o = n.tools ?? [],
                      s = d ? o : o.filter(e => e.toolName !== D3),
                      i = e?.tools ?? [],
                      a = 0 === s.length || 1 === (r = s).length && r[0]?.toolName === D3;
                    if (a && 0 === i.length) continue;
                    const l = a && i.length > 0 ? F4({
                        previousTools: i,
                        incomingTools: s
                      }) : s,
                      c = d ? L4({
                        previousTools: i,
                        incomingTools: l
                      }) : l,
                      u = new yC.UC({
                        serverIdentifier: n.serverIdentifier,
                        serverName: n.serverName || e?.serverName,
                        plugin: n.plugin || e?.plugin,
                        marketplace: n.marketplace || e?.marketplace,
                        serverUseInstructions: n.serverUseInstructions || e?.serverUseInstructions,
                        folderPath: e?.folderPath ?? n.folderPath,
                        pluginDbId: e?.pluginDbId ?? n.pluginDbId,
                        marketplaceId: e?.marketplaceId ?? n.marketplaceId,
                        tools: c.map(e => {
                          const t = i.find(t => t.toolName === e.toolName);
                          return new yC.E$({
                            toolName: e.toolName,
                            description: e.description,
                            definitionPath: e.definitionPath || t?.definitionPath,
                            inputSchema: e.inputSchema,
                            inputSchemaJson: e.inputSchemaJson,
                            annotationsJson: e.annotationsJson ?? t?.annotationsJson
                          });
                        })
                      });
                    O.set(n.serverIdentifier, u), t = !0;
                    for (const e of u.tools ?? []) e.definitionPath && D.set(`${n.serverIdentifier}:${e.toolName}`, e.definitionPath);
                  }
                  var r;
                  return t;
                })(o.filter(t => t.serverIdentifier === e.serverIdentifier));
                s || n.delete(r);
              },
              o = e => {
                let t = e.get(r);
                return void 0 === t && (t = n(e).catch(t => {
                  throw e.delete(r), t;
                }), e.set(r, t)), t;
              };
            if (null !== e.stateHandler && "object" == typeof e.stateHandler) {
              const t = Y4(e.stateHandler);
              let r = ee.get(e.stateHandler);
              return void 0 !== r && r.turnCount === t || (r = {
                turnCount: t,
                inflight: new Map()
              }, ee.set(e.stateHandler, r)), void (await o(r.inflight));
            }
            await o(te);
          },
          ne = async e => {
            if ("ok" === Q({
              serverIdentifier: e.serverIdentifier,
              toolName: e.toolName
            })) return;
            await re(e);
            const t = Q({
              serverIdentifier: e.serverIdentifier,
              toolName: e.toolName
            });
            "ok" !== t && (e => {
              if ("no-server" === e.status) throw new M4(e.serverIdentifier, `Use ${R} to discover available ${C ? "namespaces" : "servers"}.`);
              throw new O4({
                errorMessage: `Tool ${e.toolName} was not found. Use ${R} to discover available ${C ? "namespaces" : "servers"} and their tools.`
              });
            })({
              serverIdentifier: e.serverIdentifier,
              toolName: e.toolName,
              status: t
            });
          }