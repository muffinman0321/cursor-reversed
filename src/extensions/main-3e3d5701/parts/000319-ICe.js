function ICe(e) {
        return new L.Dm_({
          tool: {
            case: "xSearchToolCall",
            value: e
          }
        });
      }
      class TCe extends Error {
        constructor(e, t) {
          super(e), this.providerStatusCode = t, this.name = "XSearchServiceError";
        }
      }
      const CCe = e => ys.YO(ys.Yj()).max(10).optional().describe(e),
        PCe = e => ys.Yj().regex(ECe, "Use the YYYY-MM-DD format.").optional().describe(e),
        ACe = ys.Ik({
          query: ys.Yj().trim().min(1, "The query must not be empty.").describe("What to find on X, as a natural-language question or keywords. Include the names, handles, and topics that matter."),
          from_date: PCe("Optional start of the date range (YYYY-MM-DD, inclusive). Only posts on or after this date are searched."),
          to_date: PCe("Optional end of the date range (YYYY-MM-DD, inclusive). Only posts on or before this date are searched."),
          allowed_x_handles: CCe("Optional X handles to search exclusively, without the @ (at most 10). Cannot be combined with excluded_x_handles."),
          excluded_x_handles: CCe("Optional X handles to leave out of the search, without the @ (at most 10). Cannot be combined with allowed_x_handles.")
        }).refine(e => 0 === (e.allowed_x_handles?.length ?? 0) || 0 === (e.excluded_x_handles?.length ?? 0), {
          message: "Use allowed_x_handles or excluded_x_handles, not both.",
          path: ["excluded_x_handles"]
        });
      function RCe(e) {
        return (e ?? []).map(e => e.trim().replace(/^@/, "")).filter(Boolean);
      }
      function MCe(e) {
        return {
          query: e.query,
          from_date: e.from_date,
          to_date: e.to_date,
          allowed_x_handles: e.allowed_x_handles,
          excluded_x_handles: e.excluded_x_handles
        };
      }
      function JCe(e) {
        return Array.isArray(e) && e.every(e => "string" == typeof e);
      }
      function OCe(e, t) {
        "string" == typeof t.query && (e.query = t.query), "string" == typeof t.from_date && (e.from_date = t.from_date), "string" == typeof t.to_date && (e.to_date = t.to_date), JCe(t.allowed_x_handles) && (e.allowed_x_handles = t.allowed_x_handles), JCe(t.excluded_x_handles) && (e.excluded_x_handles = t.excluded_x_handles);
      }
      function BCe(e) {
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
      const DCe = (e, t, r) => Vz("X_SEARCH", {
          name: BCe(t = t ?? "latest"),
          contextType: {
            type: "dynamic",
            conciseStaticContext: "Search X (Twitter) posts and accounts for real-time discussion and news."
          },
          descriptionGenerator: () => "Search X (formerly Twitter) for posts, accounts, and threads. Returns a summarized answer with links to the posts it is based on.\n\nUse this tool when the user asks what people are saying on X, what a specific account posted, how people reacted to news or a release, or for real-time discussion that web search is unlikely to cover. Prefer web search for documentation and general web pages.\n\nGuidelines:\n- Write `query` as a natural-language question or keywords, including the names, handles, and topics that matter.\n- To search only certain accounts, list them in `allowed_x_handles`; to skip accounts, list them in `excluded_x_handles`. Use at most 10 handles and only one of the two lists.\n- To limit the time range, set `from_date` and/or `to_date` (YYYY-MM-DD).\n- Cite the returned post links when you use them in your answer.",
          parameters: ACe,
          execute: iW(ACe, async (t, n, s, o) => {
            const i = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const a = kCe(i, (0, Ju.VI)(t.withName("xSearchExecute")), !1),
                c = async (t, r) => {
                  const s = function (e) {
                      return {
                        query: e.query.trim(),
                        fromDate: e.from_date,
                        toDate: e.to_date,
                        allowedXHandles: RCe(e.allowed_x_handles),
                        excludedXHandles: RCe(e.excluded_x_handles)
                      };
                    }(r),
                    i = new tF.Vi({
                      args: new tF._d({
                        query: s.query,
                        fromDate: s.fromDate,
                        toDate: s.toDate,
                        allowedXHandles: s.allowedXHandles,
                        excludedXHandles: s.excludedXHandles
                      }),
                      result: void 0
                    });
                  return await n.executeToolCall(t, ICe(i), o.toolCallId, async t => {
                    const r = await X(n.listener, t, new Y.G6({
                      searchTerm: s.query,
                      toolCallId: o.toolCallId
                    }));
                    if ("rejected" === r.result.case) throw new eW(r.result.value.reason || "User rejected the X search");
                    let i;
                    try {
                      i = await e(t, s);
                    } catch (e) {
                      throw function (e) {
                        if (!(e instanceof TCe)) return;
                        const t = e.providerStatusCode,
                          r = void 0 === t ? Ez.OTHER_ERROR : 400 === t ? Ez.INVALID_ARGS : Ez.PROVIDER_ERROR;
                        return new Xz(r, {
                          clientVisibleErrorMessage: e.message,
                          modelVisibleErrorMessage: e.message,
                          error: void 0 === t ? e.message : `${e.message}. provider_status=${t}`
                        });
                      }(e) ?? e;
                    }
                    return new tF.q3({
                      result: {
                        case: "success",
                        value: new tF.gu({
                          answer: i.answer,
                          citations: i.citations.map(e => new tF.W1({
                            url: e.url,
                            title: e.title
                          }))
                        })
                      }
                    });
                  }, e => ICe(new tF.Vi({
                    ...i,
                    result: e
                  })), o.hookContextCollector);
                };
              if (r?.resourceAccessor && r.enableExecuteHookExec) {
                const e = {
                  resourceAccessor: r.resourceAccessor,
                  enableExecuteHookExec: r.enableExecuteHookExec,
                  configuredSteps: r.configuredSteps,
                  model: r.model,
                  hookContextCollector: o.hookContextCollector
                };
                return az({
                  executeFn: c,
                  config: {
                    toolName: "XSearch",
                    createToolInput: MCe,
                    applyUpdatedInput: OCe,
                    createRejectedResult: (e, t) => new tF.q3({
                      result: {
                        case: "rejected",
                        value: new tF.JI({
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
                    toolCallId: o.toolCallId
                  },
                  options: e
                })(a.ctx, s);
              }
              return c(a.ctx, s);
            } catch (e) {
              i.error = e, i.hasError = !0;
            } finally {
              xCe(i);
            }
          }, ICe(new tF.Vi())),
          render: async (e, t, r) => sc(function (e) {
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
            if (e instanceof eW) return ICe(new tF.Vi({
              result: new tF.q3({
                result: {
                  case: "rejected",
                  value: new tF.JI({
                    reason: e.message
                  })
                }
              })
            }));
            const t = e instanceof Yz ? e.clientVisibleErrorMessage : "An error occurred while searching X";
            return ICe(new tF.Vi({
              result: new tF.q3({
                result: {
                  case: "error",
                  value: new tF.zI({
                    error: t
                  })
                }
              })
            }));
          }
        }),
        qCe = (0, pe.h)("@anysphere/agent:advertised-tools-clamp"),
        NCe = (0, te.Pu)("agent.tools.total_clamped", {
          description: "Advertised tool lists sliced to maxAdvertisedTools by dropping trailing direct MCP tools"
        });
      function FCe(e) {
        return void 0 === e.dynamicToolMetaRole && !vZ(e.name) && (void 0 !== e.mcpToolSource || "MCP" === e.toolIdentifier);
      }
      function UCe(e, t, r) {
        const n = e.length;
        if (void 0 === t || !Number.isFinite(t) || t < 0) return {
          tools: e,
          total: n,
          limit: t,
          dropped: 0,
          stillOverLimit: !1
        };
        const s = Math.floor(t);
        if (n <= s) return {
          tools: e,
          total: n,
          limit: s,
          dropped: 0,
          stillOverLimit: !1
        };
        const o = n - s,
          i = new Set();
        for (let t = e.length - 1; t >= 0 && !(i.size >= o); t--) {
          const r = e[t];
          void 0 !== r && FCe(r) && i.add(t);
        }
        const a = i.size < o;
        if (0 === i.size) return void 0 !== r && (qCe.error(r, "Advertised tool list still exceeds the limit after dropping every direct MCP tool", {
          total: n,
          limit: s,
          dropped: 0,
          stillOverLimit: !0
        }), void 0 !== r.get(te.Fm) && NCe.increment(r, 1)), {
          tools: e,
          total: n,
          limit: s,
          dropped: 0,
          stillOverLimit: !0
        };
        const c = e.filter((e, t) => !i.has(t));
        return void 0 !== r && (a ? qCe.error(r, "Advertised tool list still exceeds the limit after dropping every direct MCP tool", {
          total: n,
          limit: s,
          dropped: i.size,
          stillOverLimit: !0
        }) : qCe.warn(r, "Advertised tool list clamped", {
          total: n,
          limit: s,
          dropped: i.size
        }), void 0 !== r.get(te.Fm) && NCe.increment(r, 1)), {
          tools: c,
          total: n,
          limit: s,
          dropped: i.size,
          stillOverLimit: a
        };
      }
      const LCe = (0, pe.h)("@anysphere/agent:mcp-direct-mode-clamp"),
        $Ce = (0, te.Pu)("agent.mcp.direct_mode_clamped", {
          description: "Direct-mode MCP tool lists sliced down to maxDirectMcpTools before advertisement"
        }),
        jCe = [...DG.rFE, DG.iKs],
        GCe = [iV],
        zCe = new Set(jCe),
        WCe = new Set(GCe);
      function HCe(e) {
        return zCe.has(e.providerIdentifier) || zCe.has(e.clientKey) ? 0 : WCe.has(e.providerIdentifier) || WCe.has(e.clientKey) ? 1 : 2;
      }
      function KCe(e, t, r) {
        const n = e.length;
        if (void 0 === t || !Number.isFinite(t) || t < 0) return {
          tools: e,
          original: n,
          retained: n,
          dropped: 0,
          droppedByProvider: {}
        };
        const s = Math.floor(t);
        if (n <= s) return {
          tools: e,
          original: n,
          retained: n,
          dropped: 0,
          droppedByProvider: {}
        };
        const o = [...e].sort((e, t) => HCe(e) - HCe(t)),
          i = o.slice(0, s),
          a = o.slice(s),
          c = function (e) {
            const t = {};
            for (const r of e) t[r.providerIdentifier] = (t[r.providerIdentifier] ?? 0) + 1;
            return t;
          }(a),
          l = {
            tools: i,
            original: n,
            retained: i.length,
            dropped: a.length,
            droppedByProvider: c
          };
        return void 0 !== r && (LCe.warn(r, "MCP direct-mode tool list clamped", {
          original: l.original,
          retained: l.retained,
          dropped: l.dropped,
          droppedByProvider: c,
          droppedToolNames: a.slice(0, 50).map(e => e.name)
        }), void 0 !== r.get(te.Fm) && $Ce.increment(r, 1)), l;
      }
      const VCe = {
        addParameters: e => e,
        jsonSchemaProperties: {},
        review: async () => {}
      };
      var YCe = function (e, t, r) {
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
        QCe = function (e) {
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
      function XCe(e, t) {
        return new L.Dm_({
          tool: {
            case: "readMcpResourceToolCall",
            value: new uI.$({
              args: e,
              result: t
            })
          }
        });
      }
      const ZCe = ys.Ik({
          server: ys.Yj(),
          uri: ys.Yj(),
          downloadPath: ys.Yj().optional()
        }),
        ePe = (e, t = {}) => {
          const r = t.name ?? "FetchMcpResource",
            n = t.mcpMode ?? "legacy",
            s = e.get(DG.mlu),
            o = t.createReviewGate?.(e, t) ?? VCe,
            i = o.addParameters(ZCe);
          return {
            toolIdentifier: "FETCH_MCP_RESOURCE",
            name: r,
            descriptionGenerator: e => "Reads a specific resource from an MCP server, identified by server name and resource URI. Optionally, set downloadPath (relative to the workspace) to save the resource to disk; when set, the resource will be downloaded and not returned to the model.",
            parameters: As({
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
                ...o.jsonSchemaProperties
              },
              required: ["server", "uri"]
            }),
            render: async (e, t, r) => {
              if (!t) return sc("Unknown error");
              if ("error" === t.result.case) return sc(`Error reading MCP resource: ${t.result.value.error}`);
              if ("rejected" === t.result.case) return sc(`Read MCP resource rejected: ${t.result.value.reason}`);
              if ("notFound" === t.result.case) return sc(`MCP resource not found: ${t.result.value.uri}`);
              if ("success" !== t.result.case) return sc("Unknown error");
              const n = t.result.value;
              if (n.downloadPath) return sc(`Resource downloaded to ${n.downloadPath}`);
              const s = n.name || n.uri,
                o = n.description ? ` - ${n.description}` : "",
                i = n.mimeType ? ` (${n.mimeType})` : "";
              if (void 0 !== n.outputLocation) {
                const e = Number(n.outputLocation.sizeBytes),
                  t = Number(n.outputLocation.lineCount),
                  r = e >= 1024 ? `${(e / 1024).toFixed(1)} KB` : `${e} bytes`;
                return sc(`Resource: ${s}${o}${i}\n\nLarge output has been written to: ${n.outputLocation.filePath} (${r}, ${t} lines)`);
              }
              let a = "";
              return a = "text" === n.content?.case ? n.content.value : "blob" === n.content?.case ? `[Binary content: ${n.content.value.length} bytes]` : "[No content available]", sc(`Resource: ${s}${o}${i}\n\n${a}`);
            },
            execute: iW(i, async (r, i, a, c) => {
              const l = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const u = YCe(l, (0, Ju.VI)(r.withName("fetchMcpResourceExecute")), !1),
                  d = Date.now(),
                  p = a,
                  m = (e, t) => {
                    const r = Date.now() - d;
                    let s = 0;
                    if ("success" === t.result.case) {
                      const e = t.result.value,
                        r = e.content;
                      void 0 !== e.outputLocation ? s = Number(e.outputLocation.sizeBytes) : "text" === r?.case ? s = Buffer.byteLength(r.value, "utf8") : "blob" === r?.case && (s = r.value.length);
                    }
                    KY(e, {
                      mcpMode: n,
                      durationMs: r,
                      success: !0,
                      responseBytes: s
                    });
                  },
                  h = (e, t, r) => {
                    const s = Date.now() - d;
                    KY(e, {
                      mcpMode: n,
                      durationMs: s,
                      success: !1,
                      failureReason: t
                    }), void 0 !== r && wQ(e, r, {
                      tool: "FetchMcpResource",
                      failureReason: t,
                      retryable: !1,
                      server: p.server,
                      durationMs: s
                    });
                  },
                  f = await o.review(u.ctx, {
                    meta: c,
                    args: p,
                    mcpMode: n
                  }),
                  g = new vE.DI({
                    server: p.server,
                    uri: p.uri,
                    downloadPath: p.downloadPath,
                    toolCallId: c.toolCallId,
                    smartModeApproval: f
                  }),
                  y = XCe(g),
                  w = await i.executeToolCall(u.ctx, y, c.toolCallId, async r => {
                    const n = qz(c.toolCallId),
                      o = await s.execute(r, g, {
                        execId: n,
                        hookContextCollector: c.hookContextCollector
                      }),
                      i = o.result.case;
                    switch (i) {
                      case "success":
                        {
                          const n = await async function ({
                            ctx: e,
                            result: t,
                            resourceAccessor: r,
                            projectDir: n,
                            osPlatform: s,
                            toolCallId: o
                          }) {
                            if ("success" !== t.result.case) return t;
                            const i = r0(n),
                              a = t.result.value;
                            if ("text" !== a.content.case || void 0 !== a.outputLocation) return t;
                            const c = a.content.value;
                            if (Buffer.byteLength(c, "utf8") <= XQ.g4) return t;
                            const l = await (async () => {
                              if (void 0 !== i) try {
                                return await (0, XQ.bI)(e, r.get(DG.Lnu), {
                                  content: c,
                                  projectDir: i,
                                  osPlatform: s,
                                  toolCallId: o
                                });
                              } catch {
                                return;
                              }
                            })();
                            if (void 0 === l) {
                              HY(e, void 0 === i ? "no_project_dir" : "write_failed");
                              const r = t.clone();
                              return "success" === r.result.case && "text" === r.result.value.content.case && (r.result.value.content = {
                                case: "text",
                                value: s0(c)
                              }), r;
                            }
                            HY(e, "spilled");
                            const u = t.clone();
                            return "success" === u.result.case && (u.result.value.content = {
                              case: void 0
                            }, u.result.value.outputLocation = l), u;
                          }({
                            ctx: r,
                            result: o,
                            resourceAccessor: e,
                            projectDir: t.requestContext?.mcpFileSystemOptions?.workspaceProjectDir ?? t.requestContext?.env?.projectFolder,
                            osPlatform: t.requestContext?.env?.osVersion?.split(" ")[0],
                            toolCallId: c.toolCallId
                          });
                          if ("error" === n.result.case) {
                            const e = new Error(n.result.value.error);
                            throw h(r, yQ, e), e;
                          }
                          return m(r, n), n;
                        }
                      case "error":
                        {
                          const e = o.result.value.error,
                            t = e0(e);
                          if (void 0 !== t && t !== Ez.OTHER_ERROR) {
                            const n = new Xz(t, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                            throw h(r, function (e) {
                              switch (e) {
                                case Ez.INVALID_ARGS:
                                  return dQ;
                                case Ez.TIMEOUT:
                                  return mQ;
                                case Ez.UNEXPECTED_ENVIRONMENT:
                                  return hQ;
                                default:
                                  return yQ;
                              }
                            }(t), n), n;
                          }
                          if (KZ(e)) {
                            const t = new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                            throw h(r, lQ, t), t;
                          }
                          if (/Server ".*" is not ready/i.test(e) || /Unknown resource/i.test(e) || /Resource not found/i.test(e)) {
                            const t = new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                            throw h(r, uQ, t), t;
                          }
                          if (/Invalid URL/i.test(e)) {
                            const t = new Xz(Ez.INVALID_ARGS, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                            throw h(r, pQ, t), t;
                          }
                          const n = new Error(e);
                          throw h(r, yQ, n), n;
                        }
                      case "rejected":
                        {
                          const e = new eW(o.result.value.reason || "Read MCP resource rejected");
                          throw h(r, gQ, e), e;
                        }
                      case "notFound":
                        {
                          const e = new tW(`MCP resource not found: ${o.result.value.uri}`);
                          throw h(r, uQ, e), e;
                        }
                      case void 0:
                        {
                          const e = "Read MCP resource executor returned result without case",
                            t = new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: "The MCP resource executor returned an empty result. This usually means the client is outdated or incompatible; update the client and retry."
                            });
                          throw h(r, fQ, t), t;
                        }
                      default:
                        {
                          const e = `Unexpected result case: ${i}`,
                            t = new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                              error: e,
                              clientVisibleErrorMessage: e,
                              modelVisibleErrorMessage: e
                            });
                          throw h(r, fQ, t), t;
                        }
                    }
                  }, e => XCe(g, e), c.hookContextCollector);
                return w;
              } catch (e) {
                l.error = e, l.hasError = !0;
              } finally {
                QCe(l);
              }
            }, XCe(new vE.DI())),
            serializeError: e => {
              if (e instanceof eW) return XCe(new vE.DI(), new vE.ZD({
                result: {
                  case: "rejected",
                  value: new vE.Dh({
                    reason: e.message
                  })
                }
              }));
              const t = e instanceof Xz ? e.modelVisibleErrorMessage : e instanceof Error ? e.message : String(e);
              return XCe(new vE.DI(), new vE.ZD({
                result: {
                  case: "error",
                  value: new vE.Jx({
                    error: t
                  })
                }
              }));
            }
          };
        };
      var tPe = function (e, t, r) {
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
        rPe = function (e) {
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
      function nPe(e, t) {
        return new L.Dm_({
          tool: {
            case: "listMcpResourcesToolCall",
            value: new uI.c({
              args: e,
              result: t
            })
          }
        });
      }