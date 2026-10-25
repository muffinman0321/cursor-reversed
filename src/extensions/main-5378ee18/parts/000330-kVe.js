function kVe(e) {
        return new X.Dm_({
          tool: {
            case: "xSearchToolCall",
            value: e
          }
        });
      }
      class TVe extends Error {
        constructor(e, t) {
          super(e), this.providerStatusCode = t, this.name = "XSearchServiceError";
        }
      }
      const EVe = e => ys.YO(ys.Yj()).max(10).optional().describe(e),
        CVe = e => ys.Yj().regex(xVe, "Use the YYYY-MM-DD format.").optional().describe(e),
        IVe = ys.Ik({
          query: ys.Yj().trim().min(1, "The query must not be empty.").describe("What to find on X, as a natural-language question or keywords. Include the names, handles, and topics that matter."),
          from_date: CVe("Optional start of the date range (YYYY-MM-DD, inclusive). Only posts on or after this date are searched."),
          to_date: CVe("Optional end of the date range (YYYY-MM-DD, inclusive). Only posts on or before this date are searched."),
          allowed_x_handles: EVe("Optional X handles to search exclusively, without the @ (at most 10). Cannot be combined with excluded_x_handles."),
          excluded_x_handles: EVe("Optional X handles to leave out of the search, without the @ (at most 10). Cannot be combined with allowed_x_handles.")
        }).refine(e => 0 === (e.allowed_x_handles?.length ?? 0) || 0 === (e.excluded_x_handles?.length ?? 0), {
          message: "Use allowed_x_handles or excluded_x_handles, not both.",
          path: ["excluded_x_handles"]
        });
      function AVe(e) {
        return (e ?? []).map(e => e.trim().replace(/^@/, "")).filter(Boolean);
      }
      function PVe(e) {
        return {
          query: e.query,
          from_date: e.from_date,
          to_date: e.to_date,
          allowed_x_handles: e.allowed_x_handles,
          excluded_x_handles: e.excluded_x_handles
        };
      }
      function MVe(e) {
        return Array.isArray(e) && e.every(e => "string" == typeof e);
      }
      function RVe(e, t) {
        "string" == typeof t.query && (e.query = t.query), "string" == typeof t.from_date && (e.from_date = t.from_date), "string" == typeof t.to_date && (e.to_date = t.to_date), MVe(t.allowed_x_handles) && (e.allowed_x_handles = t.allowed_x_handles), MVe(t.excluded_x_handles) && (e.excluded_x_handles = t.excluded_x_handles);
      }
      function OVe(e) {
        switch (e) {
          case "dsv3-1018":
            return "x_search";
          case "cursor-0226":
          case "dsv3-1205":
          case "latest":
          case "gpt5-codex":
          case "codex-cloud":
          case "haiku":
            return "XSearch";
          default:
            throw new Error(`Unhandled version: ${e}`);
        }
      }
      const DVe = (e, t, r) => OY("X_SEARCH", {
          name: OVe(t = t ?? "latest"),
          contextType: {
            type: "dynamic",
            conciseStaticContext: "Search X (Twitter) posts and accounts for real-time discussion and news."
          },
          descriptionGenerator: () => "Search X (formerly Twitter) for posts, accounts, and threads. Returns a summarized answer with links to the posts it is based on.\n\nUse this tool when the user asks what people are saying on X, what a specific account posted, how people reacted to news or a release, or for real-time discussion that web search is unlikely to cover. Prefer web search for documentation and general web pages.\n\nGuidelines:\n- Write `query` as a natural-language question or keywords, including the names, handles, and topics that matter.\n- To search only certain accounts, list them in `allowed_x_handles`; to skip accounts, list them in `excluded_x_handles`. Use at most 10 handles and only one of the two lists.\n- To limit the time range, set `from_date` and/or `to_date` (YYYY-MM-DD).\n- Cite the returned post links when you use them in your answer.",
          parameters: IVe,
          execute: zY(IVe, async (t, n, o, s) => {
            const i = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const a = _Ve(i, (0, ph.VI)(t.withName("xSearchExecute")), !1),
                l = async (t, r) => {
                  const o = function (e) {
                      return {
                        query: e.query.trim(),
                        fromDate: e.from_date,
                        toDate: e.to_date,
                        allowedXHandles: AVe(e.allowed_x_handles),
                        excludedXHandles: AVe(e.excluded_x_handles)
                      };
                    }(r),
                    i = new xq.Vi({
                      args: new xq._d({
                        query: o.query,
                        fromDate: o.fromDate,
                        toDate: o.toDate,
                        allowedXHandles: o.allowedXHandles,
                        excludedXHandles: o.excludedXHandles
                      }),
                      result: void 0
                    });
                  return await n.executeToolCall(t, kVe(i), s.toolCallId, async t => {
                    const r = await Ze(n.listener, t, new Ve.G6({
                      searchTerm: o.query,
                      toolCallId: s.toolCallId
                    }));
                    if ("rejected" === r.result.case) throw new UY(r.result.value.reason || "User rejected the X search");
                    let i;
                    try {
                      i = await e(t, o);
                    } catch (e) {
                      throw function (e) {
                        if (!(e instanceof TVe)) return;
                        const t = e.providerStatusCode,
                          r = void 0 === t ? cY.OTHER_ERROR : 400 === t ? cY.INVALID_ARGS : cY.PROVIDER_ERROR;
                        return new FY(r, {
                          clientVisibleErrorMessage: e.message,
                          modelVisibleErrorMessage: e.message,
                          error: void 0 === t ? e.message : `${e.message}. provider_status=${t}`
                        });
                      }(e) ?? e;
                    }
                    return new xq.q3({
                      result: {
                        case: "success",
                        value: new xq.gu({
                          answer: i.answer,
                          citations: i.citations.map(e => new xq.W1({
                            url: e.url,
                            title: e.title
                          }))
                        })
                      }
                    });
                  }, e => kVe(new xq.Vi({
                    ...i,
                    result: e
                  })), s.hookContextCollector);
                };
              if (r?.resourceAccessor && r.enableExecuteHookExec) {
                const e = {
                    resourceAccessor: r.resourceAccessor,
                    enableExecuteHookExec: r.enableExecuteHookExec,
                    configuredSteps: r.configuredSteps,
                    model: r.model,
                    hookContextCollector: s.hookContextCollector
                  },
                  t = HG({
                    executeFn: l,
                    config: {
                      toolName: "XSearch",
                      createToolInput: PVe,
                      applyUpdatedInput: RVe,
                      createRejectedResult: (e, t) => new xq.q3({
                        result: {
                          case: "rejected",
                          value: new xq.JI({
                            reason: t
                          })
                        }
                      }),
                      createSuccessOutput: (e, t) => {
                        const r = "success" === t.result.case ? t.result.value : void 0;
                        return {
                          status: "success",
                          answer: r?.answer ?? "",
                          citations: (r?.citations ?? []).map(e => ({
                            url: e.url,
                            title: e.title
                          }))
                        };
                      },
                      getFailureInfo: e => {
                        switch (e.result.case) {
                          case "error":
                            return {
                              errorMessage: e.result.value.error,
                              failureType: "error"
                            };
                          case "rejected":
                            return {
                              errorMessage: e.result.value.reason || "X search rejected",
                              failureType: "permission_denied"
                            };
                          case "success":
                          case void 0:
                            return;
                          default:
                            {
                              const t = e.result;
                              throw new Error(`Unhandled result case: ${t}`);
                            }
                        }
                      }
                    },
                    requestContext: {
                      toolCallId: s.toolCallId
                    },
                    options: e
                  });
                return t(a.ctx, o);
              }
              return l(a.ctx, o);
            } catch (e) {
              i.error = e, i.hasError = !0;
            } finally {
              SVe(i);
            }
          }, kVe(new xq.Vi())),
          render: async (e, t, r) => $c(function (e) {
            switch (e.result.case) {
              case "success":
                return function (e) {
                  const t = e.answer.trim(),
                    r = ["" === t ? "X search found no answer for this query." : t];
                  if (e.citations.length > 0) {
                    r.push("", "Sources:");
                    for (const t of e.citations) r.push("" === t.title ? `- ${t.url}` : `- ${t.title} (${t.url})`);
                  }
                  return r.join("\n");
                }(e.result.value);
              case "error":
                return `X search failed: ${e.result.value.error}`;
              case "rejected":
                return e.result.value.reason ? `X search rejected: ${e.result.value.reason}` : "The X search was rejected.";
              case void 0:
                return "Unknown error";
              default:
                {
                  const t = e.result;
                  throw new Error(`Unhandled result case: ${t}`);
                }
            }
          }(t)),
          serializeError: e => {
            if (e instanceof UY) return kVe(new xq.Vi({
              result: new xq.q3({
                result: {
                  case: "rejected",
                  value: new xq.JI({
                    reason: e.message
                  })
                }
              })
            }));
            const t = e instanceof DY ? e.clientVisibleErrorMessage : "An error occurred while searching X";
            return kVe(new xq.Vi({
              result: new xq.q3({
                result: {
                  case: "error",
                  value: new xq.zI({
                    error: t
                  })
                }
              })
            }));
          }
        }),
        NVe = (0, dt.h)("@anysphere/agent:advertised-tools-clamp"),
        FVe = (0, et.Pu)("agent.tools.total_clamped", {
          description: "Advertised tool lists sliced to maxAdvertisedTools by dropping trailing direct MCP tools"
        });
      function LVe(e) {
        return void 0 === e.dynamicToolMetaRole && !F3(e.name) && (void 0 !== e.mcpToolSource || "MCP" === e.toolIdentifier);
      }
      function UVe(e, t, r) {
        const n = e.length;
        if (void 0 === t || !Number.isFinite(t) || t < 0) return {
          tools: e,
          total: n,
          limit: t,
          dropped: 0,
          stillOverLimit: !1
        };
        const o = Math.floor(t);
        if (n <= o) return {
          tools: e,
          total: n,
          limit: o,
          dropped: 0,
          stillOverLimit: !1
        };
        const s = n - o,
          i = new Set();
        for (let t = e.length - 1; t >= 0 && !(i.size >= s); t--) {
          const r = e[t];
          void 0 !== r && LVe(r) && i.add(t);
        }
        const a = i.size < s;
        if (0 === i.size) return void 0 !== r && (NVe.error(r, "Advertised tool list still exceeds the limit after dropping every direct MCP tool", {
          total: n,
          limit: o,
          dropped: 0,
          stillOverLimit: !0
        }), void 0 !== r.get(et.Fm) && FVe.increment(r, 1)), {
          tools: e,
          total: n,
          limit: o,
          dropped: 0,
          stillOverLimit: !0
        };
        const l = e.filter((e, t) => !i.has(t));
        return void 0 !== r && (a ? NVe.error(r, "Advertised tool list still exceeds the limit after dropping every direct MCP tool", {
          total: n,
          limit: o,
          dropped: i.size,
          stillOverLimit: !0
        }) : NVe.warn(r, "Advertised tool list clamped", {
          total: n,
          limit: o,
          dropped: i.size
        }), void 0 !== r.get(et.Fm) && FVe.increment(r, 1)), {
          tools: l,
          total: n,
          limit: o,
          dropped: i.size,
          stillOverLimit: a
        };
      }
      const BVe = (0, dt.h)("@anysphere/agent:mcp-direct-mode-clamp"),
        $Ve = (0, et.Pu)("agent.mcp.direct_mode_clamped", {
          description: "Direct-mode MCP tool lists sliced down to maxDirectMcpTools before advertisement"
        }),
        qVe = [...GW.rFE, GW.iKs],
        jVe = [oX],
        JVe = new Set(qVe),
        zVe = new Set(jVe);
      function HVe(e) {
        return JVe.has(e.providerIdentifier) || JVe.has(e.clientKey) ? 0 : zVe.has(e.providerIdentifier) || zVe.has(e.clientKey) ? 1 : 2;
      }
      function WVe(e, t, r) {
        const n = e.length;
        if (void 0 === t || !Number.isFinite(t) || t < 0) return {
          tools: e,
          original: n,
          retained: n,
          dropped: 0,
          droppedByProvider: {}
        };
        const o = Math.floor(t);
        if (n <= o) return {
          tools: e,
          original: n,
          retained: n,
          dropped: 0,
          droppedByProvider: {}
        };
        const s = [...e].sort((e, t) => HVe(e) - HVe(t)),
          i = s.slice(0, o),
          a = s.slice(o),
          l = function (e) {
            const t = {};
            for (const r of e) t[r.providerIdentifier] = (t[r.providerIdentifier] ?? 0) + 1;
            return t;
          }(a),
          c = {
            tools: i,
            original: n,
            retained: i.length,
            dropped: a.length,
            droppedByProvider: l
          };
        return void 0 !== r && (BVe.warn(r, "MCP direct-mode tool list clamped", {
          original: c.original,
          retained: c.retained,
          dropped: c.dropped,
          droppedByProvider: l,
          droppedToolNames: a.slice(0, 50).map(e => e.name)
        }), void 0 !== r.get(et.Fm) && $Ve.increment(r, 1)), c;
      }
      const GVe = {
        addParameters: e => e,
        jsonSchemaProperties: {},
        review: async () => {}
      };
      var YVe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        VVe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function KVe(e, t) {
        return new X.Dm_({
          tool: {
            case: "readMcpResourceToolCall",
            value: new $I.$({
              args: e,
              result: t
            })
          }
        });
      }
      const ZVe = ys.Ik({
          server: ys.Yj(),
          uri: ys.Yj(),
          downloadPath: ys.Yj().optional()
        }),
        XVe = (e, t = {}) => {
          const r = t.name ?? "FetchMcpResource",
            n = t.mcpMode ?? "legacy",
            o = e.get(GW.mlu),
            s = t.createReviewGate?.(e, t) ?? GVe,
            i = s.addParameters(ZVe);
          return {
            toolIdentifier: "FETCH_MCP_RESOURCE",
            name: r,
            descriptionGenerator: e => "Reads a specific resource from an MCP server, identified by server name and resource URI. Optionally, set downloadPath (relative to the workspace) to save the resource to disk; when set, the resource will be downloaded and not returned to the model.",
            parameters: hi({
              type: "object",
              properties: {
                server: {
                  type: "string",
                  description: "The MCP server identifier"
                },
                uri: {
                  type: "string",
                  description: "The resource URI to read"
                },
                downloadPath: {
                  type: "string",
                  description: "Optional relative path in the workspace to save the resource to. When set, the resource is written to disk and is not returned to the model."
                },
                ...s.jsonSchemaProperties
              },
              required: ["server", "uri"]
            }),
            render: async (e, t, r) => {
              if (!t) return $c("Unknown error");
              if ("error" === t.result.case) return $c(`Error reading MCP resource: ${t.result.value.error}`);
              if ("rejected" === t.result.case) return $c(`Read MCP resource rejected: ${t.result.value.reason}`);
              if ("notFound" === t.result.case) return $c(`MCP resource not found: ${t.result.value.uri}`);
              if ("success" !== t.result.case) return $c("Unknown error");
              const n = t.result.value;
              if (n.downloadPath) return $c(`Resource downloaded to ${n.downloadPath}`);
              const o = n.name || n.uri,
                s = n.description ? ` - ${n.description}` : "",
                i = n.mimeType ? ` (${n.mimeType})` : "";
              if (void 0 !== n.outputLocation) {
                const e = Number(n.outputLocation.sizeBytes),
                  t = Number(n.outputLocation.lineCount),
                  r = e >= 1024 ? `${(e / 1024).toFixed(1)} KB` : `${e} bytes`;
                return $c(`Resource: ${o}${s}${i}\n\nLarge output has been written to: ${n.outputLocation.filePath} (${r}, ${t} lines)`);
              }
              let a = "";
              return a = "text" === n.content?.case ? n.content.value : "blob" === n.content?.case ? `[Binary content: ${n.content.value.length} bytes]` : "[No content available]", $c(`Resource: ${o}${s}${i}\n\n${a}`);
            },
            execute: zY(i, async (r, i, a, l) => {
              const c = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const u = YVe(c, (0, ph.VI)(r.withName("fetchMcpResourceExecute")), !1),
                  d = Date.now(),
                  p = a,
                  h = (e, t) => {
                    const r = Date.now() - d;
                    let o = 0;
                    if ("success" === t.result.case) {
                      const e = t.result.value,
                        r = e.content;
                      void 0 !== e.outputLocation ? o = Number(e.outputLocation.sizeBytes) : "text" === r?.case ? o = Buffer.byteLength(r.value, "utf8") : "blob" === r?.case && (o = r.value.length);
                    }
                    c0(e, {
                      mcpMode: n,
                      durationMs: r,
                      success: !0,
                      responseBytes: o
                    });
                  },
                  m = (e, t, r) => {
                    const o = Date.now() - d;
                    c0(e, {
                      mcpMode: n,
                      durationMs: o,
                      success: !1,
                      failureReason: t
                    }), void 0 !== r && O0(e, r, {
                      tool: "FetchMcpResource",
                      failureReason: t,
                      retryable: !1,
                      server: p.server,
                      durationMs: o
                    });
                  },
                  f = await s.review(u.ctx, {
                    meta: l,
                    args: p,
                    mcpMode: n
                  }),
                  g = new VC.DI({
                    server: p.server,
                    uri: p.uri,
                    downloadPath: p.downloadPath,
                    toolCallId: l.toolCallId,
                    smartModeApproval: f
                  }),
                  y = KVe(g),
                  v = await i.executeToolCall(u.ctx, y, l.toolCallId, async r => {
                    const n = _Y(l.toolCallId),
                      s = await o.execute(r, g, {
                        execId: n,
                        hookContextCollector: l.hookContextCollector
                      }),
                      i = s.result.case;
                    switch (i) {
                      case "success":
                        {
                          const n = await async function ({
                            ctx: e,
                            result: t,
                            resourceAccessor: r,
                            projectDir: n,
                            osPlatform: o,
                            toolCallId: s
                          }) {
                            if ("success" !== t.result.case) return t;
                            const i = v4(n),
                              a = t.result.value;
                            if ("text" !== a.content.case || void 0 !== a.outputLocation) return t;
                            const l = a.content.value;
                            if (Buffer.byteLength(l, "utf8") <= 4e4) return t;
                            const c = await (async () => {
                              if (void 0 !== i) try {
                                return await sG(e, r.get(GW.Lnu), {
                                  content: l,
                                  projectDir: i,
                                  osPlatform: o,
                                  toolCallId: s
                                });
                              } catch {
                                return;
                              }
                            })();
                            if (void 0 === c) {
                              l0(e, void 0 === i ? "no_project_dir" : "write_failed");
                              const r = t.clone();
                              return "success" === r.result.case && "text" === r.result.value.content.case && (r.result.value.content = {
                                case: "text",
                                value: b4(l)
                              }), r;
                            }
                            l0(e, "spilled");
                            const u = t.clone();
                            return "success" === u.result.case && (u.result.value.content = {
                              case: void 0
                            }, u.result.value.outputLocation = c), u;
                          }({
                            ctx: r,
                            result: s,
                            resourceAccessor: e,
                            projectDir: t.requestContext?.mcpFileSystemOptions?.workspaceProjectDir ?? t.requestContext?.env?.projectFolder,
                            osPlatform: t.requestContext?.env?.osVersion?.split(" ")[0],
                            toolCallId: l.toolCallId
                          });
                          if ("error" === n.result.case) {
                            const e = new Error(n.result.value.error);
                            throw m(r, R0, e), e;
                          }
                          return h(r, n), n;
                        }
                      case "error":
                        {
                          const e = s.result.value.error,
                            t = g4(e);
                          if (void 0 !== t && t !== cY.OTHER_ERROR) {
                            const n = new FY(t, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                            throw m(r, function (e) {
                              switch (e) {
                                case cY.INVALID_ARGS:
                                  return E0;
                                case cY.TIMEOUT:
                                  return I0;
                                case cY.UNEXPECTED_ENVIRONMENT:
                                  return A0;
                                default:
                                  return R0;
                              }
                            }(t), n), n;
                          }
                          if (u4(e)) {
                            const t = new FY(cY.UNEXPECTED_ENVIRONMENT, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                            throw m(r, k0, t), t;
                          }
                          if (/Server ".*" is not ready/i.test(e) || /Unknown resource/i.test(e) || /Resource not found/i.test(e)) {
                            const t = new FY(cY.UNEXPECTED_ENVIRONMENT, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                            throw m(r, T0, t), t;
                          }
                          if (/Invalid URL/i.test(e)) {
                            const t = new FY(cY.INVALID_ARGS, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                            throw m(r, C0, t), t;
                          }
                          const n = new Error(e);
                          throw m(r, R0, n), n;
                        }
                      case "rejected":
                        {
                          const e = new UY(s.result.value.reason || "Read MCP resource rejected");
                          throw m(r, M0, e), e;
                        }
                      case "notFound":
                        {
                          const e = new BY(`MCP resource not found: ${s.result.value.uri}`);
                          throw m(r, T0, e), e;
                        }
                      case void 0:
                        {
                          const e = "Read MCP resource executor returned result without case",
                            t = new FY(cY.UNEXPECTED_ENVIRONMENT, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: "The MCP resource executor returned an empty result. This usually means the client is outdated or incompatible; update the client and retry."
                            });
                          throw m(r, P0, t), t;
                        }
                      default:
                        {
                          const e = `Unexpected result case: ${i}`,
                            t = new FY(cY.UNEXPECTED_ENVIRONMENT, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                          throw m(r, P0, t), t;
                        }
                    }
                  }, e => KVe(g, e), l.hookContextCollector);
                return v;
              } catch (e) {
                c.error = e, c.hasError = !0;
              } finally {
                VVe(c);
              }
            }, KVe(new VC.DI())),
            serializeError: e => {
              if (e instanceof UY) return KVe(new VC.DI(), new VC.ZD({
                result: {
                  case: "rejected",
                  value: new VC.Dh({
                    reason: e.message
                  })
                }
              }));
              const t = e instanceof FY ? e.modelVisibleErrorMessage : e instanceof Error ? e.message : String(e);
              return KVe(new VC.DI(), new VC.ZD({
                result: {
                  case: "error",
                  value: new VC.Jx({
                    error: t
                  })
                }
              }));
            }
          };
        };
      var QVe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        eKe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function tKe(e, t) {
        return new X.Dm_({
          tool: {
            case: "listMcpResourcesToolCall",
            value: new $I.c({
              args: e,
              result: t
            })
          }
        });
      }