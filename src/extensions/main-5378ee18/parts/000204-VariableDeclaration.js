const e3 = (e, t) => {
        const r = t?.resourceAccessor?.get(GW.Lnu),
          n = t?.projectDir,
          o = void 0 !== t?.dynamicToolRegistry,
          s = t?.toolName ?? "GetMcpTools",
          i = e.mcpDescriptors,
          a = !0 === t?.allowInteractiveMcpAuth,
          l = t?.dynamicToolRegistry,
          c = !0 === t?.omitBuiltinToolNamesFromDescription,
          u = t?.isMcpToolBlocked,
          d = (e, t) => e.map(e => {
            const r = e.descriptor.tools.filter(r => !t({
              serverIdentifier: e.descriptor.serverIdentifier,
              toolName: r.toolName
            }));
            return r.length === e.descriptor.tools.length ? e : {
              ...e,
              descriptor: new yC.UC({
                ...e.descriptor,
                tools: r
              })
            };
          }),
          p = ys.Yj().optional().describe("MCP server identifier to inspect."),
          h = ys.Yj().optional().describe("Dynamic namespace to inspect, e.g. an MCP server."),
          m = ys.Yj().optional().describe("Tool name within the server. Requires server to be set."),
          f = ys.Yj().optional().describe("Tool name within the namespace. Requires namespace to be set."),
          g = ys.Yj().optional().describe("RE2 regex pattern to search server and tool names (max 256 chars). Optionally combine with server to scope the search."),
          y = ys.Yj().optional().describe("RE2 regex pattern to search namespace and tool names (max 256 chars). Optionally combine with namespace to scope the search."),
          v = ys.Ik({
            server: p,
            toolName: m,
            pattern: g
          }),
          w = ys.Ik({
            namespace: h,
            toolName: f,
            pattern: y
          }),
          b = o ? w : v,
          _ = ys.vk(e => {
            if (!o || null === e || "object" != typeof e || Array.isArray(e)) return e;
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
        return OY("GET_MCP_TOOLS", {
          name: s,
          dynamicToolMetaRole: "discovery",
          mcpSnapshotDescriptors: e.mcpDescriptors,
          descriptionGenerator: e => {
            const r = t?.callMcpToolName ?? oY(e.allTools, "MCP"),
              n = function (e) {
                const t = e.map(e => `"${e}"`);
                return t.length <= 2 ? t.join(" or ") : `${t.slice(0, -1).join(", ")}, or ${t[t.length - 1]}`;
              }(t?.unusableStatuses ?? ["needsAuth", "error", "loading"]),
              s = a ? ["", o ? `MCP authentication: If an MCP-backed namespace has namespaceStatus "needsAuth", or its tool call fails with an authentication/authorization error, authenticate it by calling ${M2} through ${r} with empty arguments. Then inspect that namespace again and retry if appropriate.` : `MCP authentication: If a relevant server has serverStatus "needsAuth", or if an MCP tool call fails with an authentication/authorization error, authenticate it by calling ${M2} (via ${r}, with empty arguments), then inspect that server again and retry the original request if appropriate. Do not call ${M2} just because it is listed, and do not repeatedly call it if authentication did not fix the failure.`] : ["", t?.nonInteractiveAuthGuidance ?? (o ? 'MCP authentication: If an MCP-backed namespace has namespaceStatus "needsAuth", its tools are unavailable until that MCP integration is authenticated in the Cursor desktop IDE.' : 'MCP authentication: If a server has serverStatus "needsAuth", its tools are not usable in this environment. Ask the user to authenticate that MCP server in the Cursor desktop IDE, then retry.')],
              i = c ? "their names are listed with that namespace in <user_info>, or in the most recent <user_info_catalog_update> block on a later user turn" : l?.getToolNames().join(", "),
              u = void 0 === l || l.isEmpty() ? [] : ["", `First-party Cursor tools: the reserved namespace "${GW.jnL}" lists built-in Cursor tools available on demand (${i}). Discover their schemas here, then invoke them via ${r}; they run natively with their own approvals and rendering.`];
            return o ? ["Discover and inspect tools available through dynamic namespaces, e.g. MCP servers.", "", '1. {"namespace":"<id>"}: returns full input schemas and full descriptions for every tool in that namespace.', '2. {"namespace":"<id>","toolName":"<name>"}: returns the full schema and full description for one tool.', '3. {"pattern":"<regex>"}: searches namespace and tool names across all namespaces using RE2 syntax.', '4. {"namespace":"<id>","pattern":"<regex>"}: searches tool names within that namespace.', "5. No arguments: returns the full catalog. Prefer a namespace or pattern when possible.", "", `Pattern-search and catalog results shorten long descriptions to 200 characters, ending with "${I2}". Namespace and single-tool lookups always return the complete description, so fetch the tool directly when you need the full text.`, `The response includes namespaceStatus for MCP-backed namespaces; do not treat namespaces in ${n} states as usable.`, `Always call this tool to discover a tool's schema before calling it with ${r}.`, ...u, ...s].join("\n") : ["Discover and inspect MCP tools. There are 5 ways to call this tool. Prefer fetching by server or pattern over listing the full catalog.", "", '1. {"server":"<id>"}: returns full input schemas and full descriptions for every tool on that server. Preferred when you know the server.', '2. {"server":"<id>","toolName":"<name>"}: returns the full schema and full description for one tool.', '3. {"pattern":"<regex>"}: searches tool and server names across all servers using RE2 syntax.', '4. {"server":"<id>","pattern":"<regex>"}: searches tool names on that server using RE2 syntax.', "5. No arguments: returns a catalog of all servers with tool names and short descriptions. Use only as a last resort.", "", `Pattern-search and catalog results shorten long descriptions to 200 characters, ending with "${I2}". Server and single-tool lookups always return the complete description, so fetch the tool directly when you need the full text.`, `The response includes each server's serverStatus; do not treat servers in ${n} states as usable.`, `Always call this tool to discover a tool's schema before calling it with ${r}.`, ...u, ...s].join("\n");
          },
          parameters: b,
          render: Y2,
          execute: zY(_, async (e, c, p, h) => {
            const m = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const f = A2(m, (0, ph.VI)(e.withName("getMcpToolsExecute")), !1),
                g = Date.now(),
                y = function (e) {
                  return void 0 !== e.toolName ? "tool_detail" : void 0 !== e.pattern ? "search" : void 0 === e.server ? "catalog" : "server_detail";
                }(p),
                v = (e, t, r) => {
                  const n = Date.now() - g,
                    o = "success" === t.result.case ? Buffer.byteLength(t.result.value.content, "utf8") : 0;
                  i0(e, {
                    mode: y,
                    durationMs: n,
                    success: !0,
                    resultCount: r.resultCount,
                    responseBytes: o,
                    payloadBytes: r.payloadBytes,
                    wroteToFile: r.wroteToFile
                  });
                },
                w = (e, t, r) => {
                  const n = Date.now() - g;
                  i0(e, {
                    mode: y,
                    durationMs: n,
                    success: !1,
                    failureReason: t
                  }), void 0 !== r && O0(e, r, {
                    tool: s,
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
                    throw new FY(cY.INVALID_ARGS, {
                      error: e,
                      clientVisibleErrorMessage: e,
                      modelVisibleErrorMessage: e
                    });
                  }
                  if (void 0 !== e.pattern && e.pattern.length > O2) {
                    const e = "pattern cannot exceed 256 characters.";
                    throw new FY(cY.INVALID_ARGS, {
                      error: e,
                      clientVisibleErrorMessage: e,
                      modelVisibleErrorMessage: e
                    });
                  }
                }(p, o);
              } catch (e) {
                throw w(f.ctx, m0, e), e;
              }
              const b = H2(h.toolCallId, p),
                _ = z2(b);
              return await c.executeToolCall(f.ctx, _, h.toolCallId, async e => {
                const s = await E2(e, h.stateHandler),
                  c = e => !0 === u?.(e) || s && C2(e),
                  m = void 0 !== p.server && void 0 !== l && !l.isEmpty() && u1(p.server);
                let g = J2(m ? [] : d((await Z2(e, t?.resourceAccessor, i, a, void 0 !== p.server ? [p.server] : [])).servers, c), l),
                  y = !1;
                const b = async () => {
                  if (y || void 0 === p.server || void 0 === t?.resourceAccessor || m) return !1;
                  y = !0;
                  const r = await Z2(e, t.resourceAccessor, i, a, [p.server], VC.ew.FORCE_IF_MISSING);
                  return !!r.live && (g = J2(d(r.servers, c), l), !0);
                };
                if (void 0 !== p.server && g.some(e => e.descriptor.serverIdentifier === p.server) && f.span.setAttribute("serverName", p.server), void 0 !== p.pattern && void 0 === p.toolName) {
                  let t;
                  try {
                    t = function (e) {
                      try {
                        const t = b2.compile(e);
                        return {
                          test: e => t.matcher(e).find()
                        };
                      } catch (e) {
                        const t = e instanceof Error ? e.message : String(e);
                        throw new FY(cY.INVALID_ARGS, {
                          error: `Invalid regex pattern: ${t}`,
                          clientVisibleErrorMessage: `Invalid regex pattern: ${t}`,
                          modelVisibleErrorMessage: `Invalid regex pattern: ${t}`
                        });
                      }
                    }(p.pattern);
                  } catch (t) {
                    throw w(e, d0, t), t;
                  }
                  const s = () => {
                    let e = g;
                    if (void 0 !== p.server) {
                      const t = g.find(e => e.descriptor.serverIdentifier === p.server);
                      if (void 0 === t) return [];
                      e = [t];
                    }
                    const r = [];
                    for (const n of e) {
                      const e = n.descriptor,
                        o = q2(n),
                        s = t.test(e.serverIdentifier),
                        i = e.tools.filter(e => s || t.test(e.toolName));
                      s && r.push({
                        server: o.server,
                        description: o.serverDescription,
                        serverStatus: o.serverStatus,
                        serverError: o.serverError
                      });
                      for (const t of i) {
                        const n = {
                          server: e.serverIdentifier,
                          tool: t.toolName,
                          description: L2(t.description)
                        };
                        void 0 === o.serverStatus || "ready" === o.serverStatus || s || (n.serverStatus = o.serverStatus, n.serverError = o.serverError), r.push(n);
                      }
                    }
                    return r.sort((e, t) => e.server === t.server ? (e.tool ?? "").localeCompare(t.tool ?? "") : e.server.localeCompare(t.server)), r;
                  };
                  let i = s();
                  if (void 0 !== p.server && 0 === i.length && (await b()) && (i = s()), void 0 !== p.server && !g.some(e => e.descriptor.serverIdentifier === p.server)) {
                    const t = g.map(e => e.descriptor.serverIdentifier).sort(),
                      r = X2(p.server, t, o);
                    throw w(e, p0, r), r;
                  }
                  const a = await Q2(e, r, n, h.toolCallId, {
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
                    }(e, o))
                  });
                  return v(e, a.result, {
                    resultCount: i.length,
                    payloadBytes: a.payloadBytes,
                    wroteToFile: a.wroteToFile
                  }), a.result;
                }
                if (void 0 === p.server) {
                  const t = [...g].sort((e, t) => e.descriptor.serverIdentifier.localeCompare(t.descriptor.serverIdentifier)).map(e => j2(e)),
                    s = t.reduce((e, t) => e + t.tools.length, 0),
                    i = await Q2(e, r, n, h.toolCallId, o ? {
                      mode: "catalog",
                      namespaces: t.map(e => N2(e, !0))
                    } : {
                      mode: "catalog",
                      servers: t
                    });
                  return v(e, i.result, {
                    resultCount: s,
                    payloadBytes: i.payloadBytes,
                    wroteToFile: i.wroteToFile
                  }), i.result;
                }
                let _ = g.find(e => e.descriptor.serverIdentifier === p.server);
                if (void 0 === _ && (await b()) && (_ = g.find(e => e.descriptor.serverIdentifier === p.server)), void 0 === _) {
                  const t = g.map(e => e.descriptor.serverIdentifier).sort(),
                    r = X2(p.server, t, o);
                  throw w(e, p0, r), r;
                }
                const S = {
                  includeSchema: !0,
                  trustedFirstParty: void 0 !== l && !l.isEmpty() && u1(p.server),
                  toolName: p.toolName
                };
                let x = j2(_, S);
                const k = void 0 === x.serverStatus || "ready" === x.serverStatus,
                  T = () => {
                    const e = g.find(e => e.descriptor.serverIdentifier === p.server);
                    return void 0 !== e && (_ = e, x = j2(e, S), !0);
                  };
                if (void 0 === p.toolName) {
                  0 === x.tools.length && k && (await b()) && T();
                  const t = await Q2(e, r, n, h.toolCallId, o ? {
                    mode: "namespace",
                    ...N2(x, !0)
                  } : {
                    mode: "server",
                    ...x
                  });
                  return v(e, t.result, {
                    resultCount: x.tools.length,
                    payloadBytes: t.payloadBytes,
                    wroteToFile: t.wroteToFile
                  }), t.result;
                }
                let E = x.tools.find(e => e.tool === p.toolName);
                if (void 0 === E && k && (await b()) && T() && (E = x.tools.find(e => e.tool === p.toolName)), void 0 === E) {
                  if (void 0 !== x.serverStatus && "ready" !== x.serverStatus) {
                    const t = x.serverError ?? `${o ? "Namespace" : "MCP server"} "${p.server}" is ${x.serverStatus}.`,
                      r = new FY(cY.UNEXPECTED_ENVIRONMENT, {
                        error: t,
                        clientVisibleErrorMessage: t,
                        modelVisibleErrorMessage: `${t} Available tools: ${_.descriptor.tools.map(e => e.toolName).join(", ")}`
                      });
                    throw w(e, h0, r), r;
                  }
                  if (o && !1 === l?.isEmpty() && u1(p.server) && l.usesDirectToolRecovery() && l.isStaticTool(p.toolName)) {
                    const t = `Tool "${p.toolName}" is already available directly and is not part of dynamic namespace "${p.server}". Invoke "${p.toolName}" directly instead of using dynamic tool discovery or invocation.`,
                      r = new FY(cY.UNEXPECTED_ENVIRONMENT, {
                        error: t,
                        clientVisibleErrorMessage: t,
                        modelVisibleErrorMessage: t
                      });
                    throw w(e, h0, r), r;
                  }
                  const t = o ? `Tool "${p.toolName}" not found in namespace "${p.server}".` : `MCP tool "${p.toolName}" not found on server "${p.server}".`,
                    r = new FY(cY.UNEXPECTED_ENVIRONMENT, {
                      error: t,
                      clientVisibleErrorMessage: t,
                      modelVisibleErrorMessage: `${t} Available tools: ${_.descriptor.tools.map(e => e.toolName).join(", ")}`
                    });
                  throw w(e, h0, r), r;
                }
                const C = JSON.stringify(function (e, t, r) {
                    return r ? t : {
                      mode: "single_tool",
                      server: e.server,
                      serverStatus: e.serverStatus,
                      serverDescription: e.serverDescription,
                      tool: t
                    };
                  }(x, E, o), null, 2),
                  I = W2(C);
                return v(e, I, {
                  resultCount: 1,
                  payloadBytes: Buffer.byteLength(C, "utf8"),
                  wroteToFile: !1
                }), I;
              }, e => z2(b, e));
            } catch (e) {
              m.error = e, m.hasError = !0;
            } finally {
              P2(m);
            }
          }, z2(H2("unknown-tool-call-id", {}), G2("Invalid arguments"))),
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return z2(H2("unknown-tool-call-id", {}), G2(t));
          }
        });
      };
      function t3(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function r3(e) {
        return e.replace(/[_-]/g, "").toLowerCase();
      }
      function n3(e, t, r) {
        const n = e.enum;
        if ("string" != typeof t || !Array.isArray(n) || n.includes(t)) return t;
        const [o, ...s] = n.filter(e => "string" == typeof e && e.toLowerCase() === t.toLowerCase());
        return void 0 === o || s.length > 0 ? t : (r.enumValues++, o);
      }
      function o3(e, t, r) {
        const n = t.properties;
        if (!t3(n)) return e;
        const o = new Map();
        for (const e of Object.keys(n)) {
          const t = r3(e);
          o.set(t, o.has(t) ? null : e);
        }
        const s = {};
        for (const [t, r] of Object.entries(e)) Object.hasOwn(n, t) && (s[t] = r);
        for (const [t, i] of Object.entries(e)) {
          if (Object.hasOwn(n, t)) continue;
          const e = o.get(r3(t));
          "string" != typeof e || Object.hasOwn(s, e) ? s[t] = i : (s[e] = i, r.renamedKeys++);
        }
        for (const [e, t] of Object.entries(n)) {
          const n = s[e];
          if (void 0 !== n && t3(t)) if (t3(n)) s[e] = o3(n, t, r);else if (Array.isArray(n) && t3(t.items)) {
            const o = t.items;
            s[e] = n.map(e => t3(e) ? o3(e, o, r) : n3(o, e, r));
          } else s[e] = n3(t, n, r);
        }
        return s;
      }
      const s3 = new Map([["string", e => "string" == typeof e], ["integer", e => "number" == typeof e && Number.isInteger(e)], ["number", e => "number" == typeof e], ["boolean", e => "boolean" == typeof e], ["array", e => Array.isArray(e)], ["object", e => t3(e)]]);
      function i3(e) {
        const t = e.type;
        return "string" == typeof t ? [t] : Array.isArray(t) ? t.filter(e => "string" == typeof e) : [];
      }
      function a3(e, t) {
        return !!t3(e) && (Array.isArray(e.enum) ? e.enum.includes(t) : i3(e).some(e => !0 === s3.get(e)?.(t)));
      }
      function l3(e, t) {
        if (a3(e, t)) return t;
        return t3(e) && i3(e).includes("array") && !Array.isArray(t) && a3(e.items, t) ? [t] : void 0;
      }
      function c3({
        value: e,
        schema: t,
        options: r
      }) {
        if (void 0 === e || void 0 === r.wrapScalarArrayValues) return {
          value: e,
          wrapped: []
        };
        const n = function (e, t) {
          const r = h3(t);
          return Object.entries(e).filter(([e, t]) => {
            if (!Object.hasOwn(r, e) || Array.isArray(t)) return !1;
            const n = r[e];
            return !a3(n, t) && void 0 !== l3(n, t);
          }).map(([e]) => e);
        }(e, t);
        if (0 === n.length || !r.wrapScalarArrayValues()) return {
          value: e,
          wrapped: []
        };
        const o = {
          ...e
        };
        for (const e of n) {
          const t = o[e];
          void 0 !== t && (o[e] = [t]);
        }
        return {
          value: o,
          wrapped: n
        };
      }
      new Map([["one", 1], ["two", 2], ["three", 3], ["four", 4], ["five", 5], ["six", 6], ["seven", 7], ["eight", 8], ["nine", 9], ["ten", 10], ["eleven", 11], ["twelve", 12], ["fifteen", 15], ["twenty", 20], ["thirty", 30]]), new Map([["minute", "m"], ["hour", "h"], ["day", "d"]]);
      function u3(e, t, r, n) {
        const [o, ...s] = r.filter(t => function (e, t) {
          return [`${e}s`, `${e}es`].includes(t) || [`${t}s`, `${t}es`].includes(e);
        }(r3(e), r3(t)));
        if (void 0 === o || s.length > 0) return;
        const i = l3(n[o], t);
        return void 0 === i ? void 0 : {
          kind: "plural_rename",
          from: e,
          to: o,
          value: i
        };
      }
      const d3 = /^[A-Za-z_@][A-Za-z0-9_.-]{0,63}$/;
      function p3(e, t) {
        if (Object.hasOwn(t, e) || !d3.test(e)) return !1;
        const r = r3(e);
        return !Object.keys(t).some(e => r3(e) === r);
      }
      function h3(e) {
        return t3(e.properties) ? e.properties : {};
      }
      function m3(e) {
        const {
            sent: t,
            schema: r
          } = e,
          n = h3(r),
          o = Object.keys(n).filter(e => !Object.hasOwn(t, e)),
          s = [];
        for (const [e, r] of Object.entries(t)) {
          if (!p3(e, n)) continue;
          const t = s.map(e => e.to),
            i = u3(e, r, o.filter(e => !t.includes(e)), n);
          void 0 !== i && s.push(i);
        }
        const i = function ({
          sent: e,
          schema: t
        }, r) {
          const n = h3(t),
            o = new Set(r.flatMap(e => [e.from, e.to])),
            s = Object.keys(e).filter(e => !Object.hasOwn(n, e) && !o.has(e)),
            i = s.filter(e => p3(e, n)),
            a = Array.isArray(t.required) ? t.required : [],
            l = a.filter(t => "string" == typeof t && !Object.hasOwn(e, t) && !o.has(t)),
            c = 1 === s.length ? i[0] : void 0,
            u = 1 === l.length ? l[0] : void 0,
            d = void 0 === c ? void 0 : e[c];
          if (void 0 === c || void 0 === u || void 0 === d) return;
          const p = l3(n[u], d);
          return void 0 === p ? void 0 : {
            kind: "lone_required_swap",
            from: c,
            to: u,
            value: p
          };
        }(e, s);
        return void 0 === i ? s : [...s, i];
      }
      function f3(e, t) {
        const r = new Set(t.map(e => e.from)),
          n = {};
        for (const [t, o] of Object.entries(e)) r.has(t) || (n[t] = o);
        for (const e of t) n[e.to] = e.value;
        return n;
      }
      function g3(e) {
        if (!t3(e)) return;
        const t = [e, ...y3(e.anyOf), ...y3(e.oneOf)];
        let r;
        for (const e of t) if (t3(e) && t3(e.properties)) {
          r ??= new Set();
          for (const t of Object.keys(e.properties)) r.add(r3(t));
        }
        return r;
      }
      function y3(e) {
        return Array.isArray(e) ? e : [];
      }
      function v3(e) {
        if ("string" == typeof e && e.trimStart().startsWith("{")) try {
          const t = JSON.parse(e);
          return t3(t) ? t : void 0;
        } catch {
          return;
        }
      }
      function w3(e, t) {
        return y3(t.required).filter(t => "string" == typeof t && !Object.hasOwn(e, t));
      }
      function b3(e, t, r = {}) {
        if (!t3(t)) return {
          arguments: e,
          renamedKeys: 0,
          enumValues: 0,
          stringifiedObjects: 0,
          envelope: void 0,
          missingRequired: [],
          undeclaredKeys: Object.keys(e ?? {}),
          unmatchedRenames: [],
          scalarArrayWraps: [],
          automaticFixes: []
        };
        const n = {
          renamedKeys: 0,
          enumValues: 0
        };
        let o,
          s = void 0 === e ? void 0 : o3(e, t, n),
          i = 0;
        if (void 0 !== s) {
          const e = function (e, t) {
            const r = t3(t.properties) ? t.properties : {},
              n = {
                ...e
              };
            let o = 0;
            for (const [e, t] of Object.entries(r)) {
              const r = n[e],
                s = void 0 === r ? void 0 : v3(r);
              void 0 !== s && void 0 !== g3(t) && (n[e] = s, o++);
            }
            const s = w3(n, t),
              i = Object.keys(n).filter(e => !Object.hasOwn(r, e));
            if (0 === s.length || 0 === i.length) return {
              value: n,
              stringifiedObjects: o,
              envelope: void 0
            };
            const a = 1 === s.length ? s[0] : void 0,
              l = void 0 === a ? void 0 : g3(r[a]);
            if (void 0 !== a && void 0 !== l && i.every(e => l.has(r3(e)))) {
              const e = {};
              for (const t of i) {
                const r = n[t];
                void 0 !== r && (e[t] = r), delete n[t];
              }
              return n[a] = e, {
                value: n,
                stringifiedObjects: o,
                envelope: "wrapped"
              };
            }
            const c = 1 === i.length ? i[0] : void 0,
              u = void 0 === c ? void 0 : n[c],
              d = new Set(Object.keys(r).map(r3));
            if (void 0 !== c && t3(u) && Object.keys(u).length > 0 && Object.keys(u).every(e => d.has(r3(e))) && s.some(e => Object.keys(u).some(t => r3(t) === r3(e)))) {
              delete n[c];
              for (const [e, t] of Object.entries(u)) Object.hasOwn(n, e) || (n[e] = t);
              return {
                value: n,
                stringifiedObjects: o,
                envelope: "unwrapped"
              };
            }
            return {
              value: n,
              stringifiedObjects: o,
              envelope: void 0
            };
          }(s, t);
          i = e.stringifiedObjects, o = e.envelope, s = "unwrapped" === o ? o3(e.value, t, n) : e.value;
        }
        const a = function ({
            value: e,
            schema: t,
            options: r
          }) {
            if (void 0 === e || void 0 === r.renameUnmatchedKeys) return {
              value: e,
              renames: []
            };
            const n = m3({
              sent: e,
              schema: t
            });
            return 0 !== n.length && r.renameUnmatchedKeys() ? {
              value: f3(e, n),
              renames: n
            } : {
              value: e,
              renames: []
            };
          }({
            value: s,
            schema: t,
            options: r
          }),
          {
            renames: l
          } = a,
          {
            value: c,
            wrapped: u
          } = c3({
            value: a.value,
            schema: t,
            options: r
          }),
          d = c ?? {},
          p = t3(t.properties) ? t.properties : {};
        return {
          arguments: c,
          ...n,
          stringifiedObjects: i,
          envelope: o,
          missingRequired: w3(d, t),
          undeclaredKeys: Object.keys(d).filter(e => !Object.hasOwn(p, e)),
          unmatchedRenames: l.map(e => `${e.from}->${e.to}`),
          scalarArrayWraps: u,
          automaticFixes: [...l.map(e => e.kind), ...u.map(() => "scalar_array_wrap")]
        };
      }
      function _3(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function S3(e) {
        let t;
        try {
          t = JSON.parse(e);
        } catch {
          t = void 0;
        }
        return t;
      }
      const x3 = ["string", "boolean", "integer", "number", "object", "array", "null"];
      function k3(e) {
        return x3.find(t => t === e) ?? "other";
      }
      const T3 = new Map([["true", !0], ["false", !1], ["True", !0], ["False", !1]]),
        E3 = new Set(["null", "None"]),
        C3 = /^[+-]?\d+$/,
        I3 = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/,
        A3 = new Map([["\n", "\\n"], ["\r", "\\r"], ["\t", "\\t"]]);
      function P3(e, t) {
        if (!t.test(e)) return;
        const r = Number(e);
        return Number.isFinite(r) ? r : void 0;
      }
      function M3(e) {
        const t = S3(e);
        if (void 0 !== t) return t;
        const r = e.trim();
        return r.startsWith("{") || r.startsWith("[") ? S3(function (e) {
          let t = "",
            r = !1,
            n = !1;
          for (const o of e) {
            const e = o.charCodeAt(0);
            r ? n ? (n = !1, t += o) : "\\" === o ? (n = !0, t += o) : '"' === o ? (r = !1, t += o) : t += e < 32 ? A3.get(o) ?? `\\u${e.toString(16).padStart(4, "0")}` : o : (r = '"' === o, t += o);
          }
          return t;
        }(r)) : void 0;
      }
      function R3(e, t, r) {
        if (e.has("string")) return t;
        if (e.has("null") && E3.has(t)) return null;
        const n = e.has("boolean") ? T3.get(t) : void 0;
        if (void 0 !== n) return n;
        const o = e.has("integer") ? function (e) {
          const t = P3(e, C3);
          return void 0 !== t && Number.isSafeInteger(t) ? t : void 0;
        }(t) : void 0;
        if (void 0 !== o) return o;
        const s = e.has("number") ? P3(t, I3) : void 0;
        if (void 0 !== s) return s;
        if (!e.has("object") && !e.has("array")) return t;
        const i = M3(t);
        return (Array.isArray(i) ? e.has("array") : _3(i) && e.has("object")) ? r(i) : t;
      }
      function O3(e, t) {
        const r = _3(e) ? e.properties : void 0;
        return _3(r) ? function (e, t, r) {
          const n = Object.entries(e),
            o = n.map(([e, n]) => {
              const o = t(e);
              return [e, void 0 === o ? n : r(o, n)];
            });
          return o.some(([, e], t) => e !== n[t]?.[1]) ? Object.fromEntries(o) : e;
        }(t, e => Object.hasOwn(r, e) ? r[e] : void 0, (e, t) => "string" == typeof t ? R3(function (e) {
          const t = _3(e) ? e.type : void 0,
            r = Array.isArray(t) ? t : [t];
          return new Set(r.map(k3));
        }(e), t, e => e) : t) : t;
      }
      const D3 = "mcp_auth";
      const N3 = new Set(["callmcptool", "mcp", "calldynamictool"]);
      function F3(e) {
        return N3.has(function (e) {
          return e.trim().toLowerCase().replaceAll("_", "");
        }(e));
      }