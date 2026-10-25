var KYe = function (e, t, r) {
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
        ZYe = function (e) {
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
      const XYe = 1e5;
      function QYe(e) {
        const t = e.hostname.toLowerCase(),
          r = e.port ? `${t}:${e.port}` : t;
        return "localhost" === t || t.endsWith(".localhost") || function (e) {
          const t = e.toLowerCase(),
            r = (0, vue.isIP)(t);
          if (4 === r) return HYe(t);
          if (6 === r) {
            if ("::1" === t) return !0;
            const e = GYe(t);
            return null !== e && HYe(e);
          }
          return !1;
        }(t) ? `Cannot fetch from localhost (${r}) because this tool runs from an isolated server.` : YYe(t) ? `Cannot fetch from private IP (${r}) because this tool runs from an isolated server.` : void 0;
      }
      function eVe(e, t) {
        if (e.length <= t) return e;
        const r = (e.substring(t).match(/\n/g) || []).length + 1;
        return e.substring(0, t) + `\n\n...[${r} line${1 === r ? "" : "s"} truncated]`;
      }
      function tVe(e) {
        return new X.Dm_({
          tool: {
            case: "webFetchToolCall",
            value: e
          }
        });
      }
      const rVe = ys.Ik({
        url: ys.Yj().describe("The URL to fetch. The content will be converted to a readable markdown format.")
      });
      function nVe(e, t) {
        if (!0 !== t) return e;
        try {
          const t = new URL(e.url);
          return "" === t.username && "" === t.password ? e : (t.username = "", t.password = "", {
            ...e,
            url: t.toString()
          });
        } catch {
          return e;
        }
      }
      const oVe = (e, t, r) => {
        t = t ?? "latest";
        const n = r?.projectFolder,
          o = r?.osPlatform,
          s = r?.resourceAccessor,
          i = r?.createReviewGate?.(r) ?? VYe,
          a = i.addParameters(rVe);
        return OY("WEB_FETCH", {
          name: function (e) {
            switch (e) {
              case "cursor-0226":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return "WebFetch";
              case "dsv3-1205":
              case "dsv3-1018":
                return "mcp_web_fetch";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(t),
          descriptionGenerator: e => {
            const n = function (e, t, r = !1) {
              if (r) return "Fetch content from a URL and return it as readable markdown. Prefer this over shell for web content because shell egress is more restricted.";
              if ("cursor-0226" === e) return "Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze web content.";
              const n = function (e) {
                const t = e.SHELL?.name,
                  r = t ? `- For static assets and non-webpage URLs, use the \`${t}\` tool instead.` : "";
                return `Fetch content from a specified URL and return its contents in a readable markdown format. Use this tool when you need to retrieve and analyze webpage content.\n\n- The URL must be a fully-formed, valid URL.\n- This tool is read-only and will not work for requests intended to have side effects.\n- This fetch tries to return live results but may return previously cached content.\n- Authentication is not supported, and an error will be returned if the URL requires authentication.\n- If the URL is returning a non-200 status code, e.g. 404, the tool will not return the content and will instead return an error message.\n- This fetch runs from an isolated server. Hosts like localhost or private IPs will not work.\n- This tool does not support fetching binary content, e.g. media or PDFs.${r ? `\n${r}` : ""}\n`;
              }(t);
              return "dsv3-1018" === e || "dsv3-1205" === e ? `${n}\n\nPrefer this tool over any mcp_cursor-* tools when fetching URL content.` : n;
            }(t, e.allTools, r?.useMinimalHarness ?? !1);
            return void 0 !== r?.descriptionSuffix ? `${n}\n\n${r.descriptionSuffix}` : n;
          },
          parameters: a,
          execute: zY(a, async (t, a, l, c) => {
            const u = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const d = KYe(u, (0, ph.VI)(t.withName("webFetchExecute")), !1),
                p = async (t, l) => {
                  let u;
                  try {
                    u = new URL(l.url);
                  } catch {
                    throw new LY("Invalid URL: must include http:// or https://");
                  }
                  if ("http:" !== u.protocol && "https:" !== u.protocol) throw new LY(`Invalid URL protocol: ${u.protocol} (must be http or https)`);
                  !0 !== r?.stripCredentialedUrls || "" === u.username && "" === u.password || (u.username = "", u.password = "", l.url = u.toString());
                  const d = QYe(u);
                  if (d) throw new LY(d);
                  const p = new Ye.sA({
                    url: l.url,
                    toolCallId: c.toolCallId
                  });
                  let h = !1;
                  const m = async e => {
                      const t = await (async e => {
                          const t = await i.review(e, {
                            meta: c,
                            args: l,
                            parsedUrl: u
                          });
                          return h = t.classifierAllowed, t.approval;
                        })(e),
                        r = void 0 === t && (h || function (e) {
                          return "cursor.com" === e.hostname && ("/docs" === e.pathname || "/docs.md" === e.pathname || "/llms.txt" === e.pathname || e.pathname.startsWith("/docs/"));
                        }(u)),
                        n = await async function (e, t, r, n) {
                          const o = "boolean" == typeof n ? {
                              skipApproval: n
                            } : n ?? {},
                            s = await e.query(t, new X.Pd7({
                              query: {
                                case: "webFetchRequestQuery",
                                value: new Ye.Un({
                                  args: r,
                                  skipApproval: o.skipApproval ?? !1,
                                  smartModeApproval: o.smartModeApproval
                                })
                              }
                            }));
                          if ("webFetchRequestResponse" !== s.result.case || !s.result.value) throw new Error(`Unexpected response for web fetch query: ${s.result.case}`);
                          return s.result.value;
                        }(a.listener, e, p, {
                          skipApproval: r,
                          smartModeApproval: t
                        });
                      if ("rejected" === n.result.case) throw new UY(n.result.value.reason || "User rejected the web fetch");
                    },
                    f = new Ye.fd({
                      args: p,
                      result: void 0
                    });
                  return await a.executeToolCall(t, tVe(f), c.toolCallId, async r => {
                    await m(r);
                    const i = await e(r, l.url, {
                      toolCallId: c.toolCallId
                    });
                    if ("error" in i) {
                      if (i.isTimeout) throw new NY({
                        clientVisibleErrorMessage: i.error,
                        modelVisibleErrorMessage: i.error,
                        error: i.error
                      });
                      return new Ye.wA({
                        result: {
                          case: "error",
                          value: new Ye.vS({
                            url: l.url,
                            error: i.error
                          })
                        }
                      });
                    }
                    const a = Buffer.byteLength(i.content, "utf8");
                    if (n && s && a > 2e4) {
                      const e = await sG(t, s.get(GW.Lnu), {
                        content: i.content,
                        projectDir: n,
                        osPlatform: o,
                        toolCallId: c.toolCallId
                      });
                      if (e) return new Ye.wA({
                        result: {
                          case: "success",
                          value: new Ye.Cp({
                            url: l.url,
                            markdown: i.content,
                            outputLocation: e
                          })
                        }
                      });
                    }
                    const u = eVe(i.content, XYe);
                    return new Ye.wA({
                      result: {
                        case: "success",
                        value: new Ye.Cp({
                          url: l.url,
                          markdown: u
                        })
                      }
                    });
                  }, e => tVe(new Ye.fd({
                    ...f,
                    result: e
                  })), c.hookContextCollector);
                },
                h = Boolean(r?.enableExecuteHookExec);
              if (r?.resourceAccessor && h) {
                const e = {
                  resourceAccessor: r.resourceAccessor,
                  enableExecuteHookExec: r.enableExecuteHookExec,
                  configuredSteps: r.configuredSteps,
                  model: r.model,
                  hookContextCollector: c.hookContextCollector
                };
                return HG({
                  executeFn: p,
                  config: {
                    toolName: "WebFetch",
                    createToolInput: e => ({
                      url: e.url
                    }),
                    applyUpdatedInput: (e, t) => {
                      "string" == typeof t.url && (e.url = t.url);
                    },
                    createRejectedResult: (e, t) => new Ye.wA({
                      result: {
                        case: "rejected",
                        value: new Ye.hO({
                          reason: t
                        })
                      }
                    }),
                    createSuccessOutput: (e, t) => {
                      const r = "success" === t.result.case ? t.result.value.markdown : "",
                        n = eVe(r, XYe);
                      return {
                        status: "success",
                        url: e.url,
                        content_length: r.length,
                        content: n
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
                            errorMessage: e.result.value.reason ?? "Web fetch rejected",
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
                    toolCallId: c.toolCallId
                  },
                  options: e
                })(d.ctx, nVe(l, r?.stripCredentialedUrls));
              }
              return p(d.ctx, nVe(l, r?.stripCredentialedUrls));
            } catch (e) {
              u.error = e, u.hasError = !0;
            } finally {
              ZYe(u);
            }
          }, tVe(new Ye.fd())),
          render: async (e, t, r) => {
            switch (t.result.case) {
              case "success":
                {
                  const e = t.result.value;
                  if (e.outputLocation) return $c(`# Content from ${e.url}\n\n` + iG(e.outputLocation));
                  const r = eVe(e.markdown, XYe);
                  return $c(`# Content from ${e.url}\n\n${r}`);
                }
              case "error":
                {
                  const e = t.result.value.url,
                    r = t.result.value.error;
                  return $c(e ? `Error fetching URL ${e}: ${r}` : `Error: ${r}`);
                }
              case "rejected":
                return $c(t.result.value.reason ? `Web fetch rejected: ${t.result.value.reason}` : "The web fetch was rejected by the user.");
              case void 0:
                return $c("Unknown error");
              default:
                {
                  const e = t.result;
                  throw new Error(`Unhandled result case: ${e}`);
                }
            }
          },
          serializeError: e => {
            if (e instanceof UY) return tVe(new Ye.fd({
              result: new Ye.wA({
                result: {
                  case: "rejected",
                  value: new Ye.hO({
                    reason: e.message
                  })
                }
              })
            }));
            const t = (() => {
              if (e instanceof DY) return e.clientVisibleErrorMessage;
              if (e instanceof Error) {
                const t = e.message ?? "",
                  r = /http_(\d{3})/i.exec(t) ?? /\bstatus(?:\s*code)?\s*[:=]?\s*(\d{3})\b/i.exec(t) ?? /\bHTTP\/\d(?:\.\d)?\s+(\d{3})\b/i.exec(t);
                if (r?.[1]) return `Error fetching URL, status code: ${Number(r[1])}`;
              }
              return "An error occurred while fetching the URL";
            })();
            return tVe(new Ye.fd({
              result: new Ye.wA({
                result: {
                  case: "error",
                  value: new Ye.vS({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      function sVe(e) {
        const t = function (e) {
            if (10 !== e.length || "-" !== e[4] || "-" !== e[7]) throw new Error(`Expected ISO date string, got: ${e}`);
            return e.slice(0, 4);
          }(e),
          r = Number.parseInt(t, 10);
        return `IMPORTANT - Use the correct year in search queries:\n- Today's date is ${e}. You MUST use this year when searching for recent information, documentation, or current events.\n- Example: If today is ${e} and the user asks for "latest React docs", search for "React documentation ${t}", NOT "React documentation ${Number.isNaN(r) ? t : String(r - 1)}"`;
      }
      var iVe = function (e, t, r) {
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
        aVe = function (e) {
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
      function lVe(e) {
        return new X.Dm_({
          tool: {
            case: "webSearchToolCall",
            value: e
          }
        });
      }
      const cVe = /\bAPI request failed:\s*(\d{3})\b/i;
      function uVe(e) {
        return e instanceof Error || "object" == typeof e && null !== e && "message" in e && "string" == typeof e.message ? e.message : void 0;
      }
      function dVe(e) {
        const t = cVe.exec(e);
        if (!t) return;
        const r = Number(t[1]);
        return Number.isFinite(r) ? r : void 0;
      }
      const pVe = $m({
          name: "web_search_term_alias"
        }),
        hVe = ys.vk(e => {
          if (null === e || "object" != typeof e || Array.isArray(e)) return e;
          const t = e;
          if (void 0 === t.search_term) {
            const e = "string" == typeof t.query ? t.query : "string" == typeof t.searchTerm ? t.searchTerm : void 0;
            if (void 0 !== e) {
              const {
                query: r,
                searchTerm: n,
                ...o
              } = t;
              return Hm(pVe.applied({
                ...o,
                search_term: e
              }, {
                log: {
                  alias: "string" == typeof r ? "query" : "searchTerm"
                }
              })).value;
            }
          }
          return t;
        }, ys.Ik({
          search_term: ys.Yj().describe("The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."),
          explanation: ys.Yj().optional().describe("One sentence explanation as to why this tool is being used, and how it contributes to the goal.")
        }).transform(e => ({
          variant: "exa",
          search_term: e.search_term,
          explanation: e.explanation
        })));
      function mVe(e) {
        return {
          search_term: e.search_term,
          explanation: e.explanation
        };
      }
      function fVe(e, t) {
        "string" == typeof t.search_term && (e.search_term = t.search_term), "string" == typeof t.explanation && (e.explanation = t.explanation);
      }
      const gVe = 5242880,
        yVe = 1e5;
      async function vVe(e, t, r, n) {
        if (t.length <= yVe) return t;
        const o = void 0 !== n ? await sG(e, n.resourceAccessor.get(GW.Lnu), {
            content: t,
            projectDir: n.projectFolder,
            osPlatform: n.osPlatform,
            toolCallId: r,
            maxSize: gVe
          }) : void 0,
          s = t.slice(0, yVe);
        if (void 0 === o) return `${s}\n\n[Answer truncated to 100000 characters; the full answer was ${t.length} characters.]`;
        return `${s}\n\n${iG(o, {
          leadText: Buffer.byteLength(t, "utf8") > gVe ? "First 5242880 bytes of the answer" : "Full answer"
        })}`;
      }
      function wVe(e, t, r) {
        if (t) return "Search the web for up-to-date information and return snippets and URLs. Prefer this over shell for web searches because shell egress is more restricted.";
        switch (e) {
          case "gpt5-codex":
          case "codex-cloud":
          case "cursor-0226":
            return "Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.";
          case "dsv3-1205":
          case "dsv3-1018":
            return "Search the web for real-time information about any topic. Use this tool when you need up-to-date information that might not be available in your training data, or when you need to verify current facts. The search results will include relevant snippets and URLs from web pages. This is particularly useful for questions about current events, technology updates, or any topic that requires recent information.";
          case "latest":
          case "haiku":
            {
              const e = sVe(function (e) {
                if (void 0 === e) throw new Error("conversationStartedDate is required for WebSearch prompts with year guidance");
                return e;
              }(r));
              return `Search the web for real-time information about any topic. Returns summarized information from search results and relevant URLs.\n\nUse this tool when you need up-to-date information that might not be available or correct in your training data, or when you need to verify current facts.\nThis includes queries about:\n- Libraries, frameworks, and tools whose APIs, best practices, or usage instructions are frequently updated. ("How do I run Postgres in a container?")\n- Current events or technology news. ("Which AI model is best for coding?")\n- Informational queries similar to what you might Google ("kubernetes operator for mysql")\n\n${e}`;
            }
          default:
            throw new Error(`Unhandled version: ${e}`);
        }
      }
      const bVe = (e, t, r) => {
        t = t ?? "latest";
        const n = function (e) {
            if ("exa" === e) return hVe;
            throw new Error(`Unhandled web search tool variant: ${e}`);
          }(r?.variant ?? "exa"),
          o = void 0 !== r?.projectFolder && void 0 !== r?.resourceAccessor ? {
            projectFolder: r.projectFolder,
            osPlatform: r.osPlatform,
            resourceAccessor: r.resourceAccessor
          } : void 0;
        return OY("WEB_SEARCH", {
          name: function (e) {
            switch (e) {
              case "dsv3-1018":
                return "web_search";
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return "WebSearch";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(t),
          descriptionGenerator: () => {
            const e = wVe(t, r?.useMinimalHarness ?? !1, r?.conversationStartedDate);
            return void 0 !== r?.descriptionSuffix ? `${e}\n\n${r.descriptionSuffix}` : e;
          },
          parameters: n,
          execute: zY(n, async (t, n, s, i) => {
            const a = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = iVe(a, (0, ph.VI)(t.withName("webSearchExecute")), !1),
                c = async (t, r) => {
                  const s = function (e) {
                      return {
                        searchTerm: e.search_term,
                        explanation: e.explanation
                      };
                    }(r),
                    a = new Ve.G6({
                      searchTerm: s.searchTerm,
                      toolCallId: i.toolCallId
                    }),
                    l = new Ve.pn({
                      args: a,
                      result: void 0
                    });
                  return await n.executeToolCall(t, lVe(l), i.toolCallId, async t => {
                    const r = await Ze(n.listener, t, a);
                    if ("rejected" === r.result.case) throw new UY(r.result.value.reason || "User rejected the web search");
                    let l;
                    try {
                      l = await e(t, s, {
                        toolCallId: i.toolCallId
                      });
                    } catch (e) {
                      throw function (e) {
                        const t = [],
                          r = uVe(e);
                        void 0 !== r && t.push(r);
                        const n = uVe("object" == typeof e && null !== e && "cause" in e ? e.cause : void 0);
                        void 0 !== n && t.push(n);
                        for (const e of t) {
                          const t = dVe(e);
                          if (void 0 !== t && !(429 !== t && t < 500)) return new FY(cY.PROVIDER_ERROR, {
                            clientVisibleErrorMessage: "The web search provider returned an error; this may be temporary. Please try again.",
                            modelVisibleErrorMessage: "The web search provider returned an error; this may be temporary. Please try again.",
                            error: `${e}. provider_status=${t}`
                          });
                        }
                      }(e) ?? e;
                    }
                    const c = await async function (e, t, r, n) {
                      const o = [],
                        s = void 0 !== t.answer && "" !== t.answer ? t.answer : void 0;
                      void 0 !== s && o.push({
                        title: "Web search results",
                        url: "",
                        chunk: await vVe(e, s, r, n)
                      });
                      for (const i of t.documents) {
                        let t;
                        if (void 0 !== n && Buffer.byteLength(i.text, "utf8") > 2e4) {
                          const o = await sG(e, n.resourceAccessor.get(GW.Lnu), {
                            content: i.text,
                            projectDir: n.projectFolder,
                            osPlatform: n.osPlatform,
                            toolCallId: r,
                            maxSize: gVe
                          });
                          o && (t = iG(o, {
                            leadText: "Full page text"
                          }) + "\nUse shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.");
                        }
                        if (void 0 === t) {
                          if (void 0 !== s) continue;
                          t = i.text.slice(0, 3e4);
                        }
                        o.push({
                          title: i.title,
                          url: i.url,
                          chunk: t
                        });
                      }
                      return o;
                    }(t, l, i.toolCallId, o);
                    return new Ve.gT({
                      result: {
                        case: "success",
                        value: new Ve.Yb({
                          references: c
                        })
                      }
                    });
                  }, e => lVe(new Ve.pn({
                    ...l,
                    result: e
                  })), i.hookContextCollector);
                },
                u = Boolean(r?.enableExecuteHookExec);
              if (r?.resourceAccessor && u) {
                const e = {
                  resourceAccessor: r.resourceAccessor,
                  enableExecuteHookExec: r.enableExecuteHookExec,
                  configuredSteps: r.configuredSteps,
                  model: r.model,
                  hookContextCollector: i.hookContextCollector
                };
                return HG({
                  executeFn: c,
                  config: {
                    toolName: "WebSearch",
                    createToolInput: mVe,
                    applyUpdatedInput: fVe,
                    createRejectedResult: (e, t) => new Ve.gT({
                      result: {
                        case: "rejected",
                        value: new Ve.P_({
                          reason: t
                        })
                      }
                    }),
                    createSuccessOutput: (e, t) => {
                      const r = "success" === t.result.case ? t.result.value.references.map(e => ({
                        title: e.title,
                        url: e.url,
                        chunk: e.chunk
                      })) : [];
                      return {
                        status: "success",
                        references_count: r.length,
                        content: r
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
                            errorMessage: e.result.value.reason ?? "Web search rejected",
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
                    toolCallId: i.toolCallId
                  },
                  options: e
                })(l.ctx, s);
              }
              return c(l.ctx, s);
            } catch (e) {
              a.error = e, a.hasError = !0;
            } finally {
              aVe(a);
            }
          }, lVe(new Ve.pn())),
          render: async (e, t, r) => $c(function (e) {
            switch (e.result.case) {
              case "success":
                return e.result.value.references.map(e => {
                  const t = void 0 !== e.url && "" !== e.url ? `\nURL: ${e.url}` : "";
                  return `Title: ${e.title}${t}\nContent: ${e.chunk}\n---\n`;
                }).join("\n");
              case "error":
                return `Error: ${e.result.value.error}`;
              case "rejected":
                return e.result.value.reason ? `Web search rejected: ${e.result.value.reason}` : "The web search was rejected by the user.";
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
            if (e instanceof UY) return lVe(new Ve.pn({
              result: new Ve.gT({
                result: {
                  case: "rejected",
                  value: new Ve.P_({
                    reason: e.message
                  })
                }
              })
            }));
            const t = e instanceof DY ? e.clientVisibleErrorMessage : "An error occurred while searching the web";
            return lVe(new Ve.pn({
              result: new Ve.gT({
                result: {
                  case: "error",
                  value: new Ve.xE({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var _Ve = function (e, t, r) {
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
        SVe = function (e) {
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
      const xVe = /^\d{4}-\d{2}-\d{2}$/;