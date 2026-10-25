var pY = function (e, t, r) {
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
        mY = function (e) {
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
      const hY = 1e5;
      function fY(e) {
        const t = e.hostname.toLowerCase(),
          r = e.port ? `${t}:${e.port}` : t;
        return "localhost" === t || t.endsWith(".localhost") || function (e) {
          const t = e.toLowerCase(),
            r = (0, iY.isIP)(t);
          if (4 === r) return aY(t);
          if (6 === r) {
            if ("::1" === t) return !0;
            const e = lY(t);
            return null !== e && aY(e);
          }
          return !1;
        }(t) ? `Cannot fetch from localhost (${r}) because this tool runs from an isolated server.` : uY(t) ? `Cannot fetch from private IP (${r}) because this tool runs from an isolated server.` : void 0;
      }
      function gY(e, t) {
        if (e.length <= t) return e;
        const r = (e.substring(t).match(/\n/g) || []).length + 1;
        return e.substring(0, t) + `\n\n...[${r} line${1 === r ? "" : "s"} truncated]`;
      }
      function yY(e) {
        return new ts.Dm_({
          tool: {
            case: "webFetchToolCall",
            value: e
          }
        });
      }
      const wY = nt.Ik({
        url: nt.Yj().describe("The URL to fetch. The content will be converted to a readable markdown format.")
      });
      function vY(e, t) {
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
      const _Y = (e, t, r) => {
        t = t ?? "latest";
        const n = r?.projectFolder,
          s = r?.osPlatform,
          o = r?.resourceAccessor,
          a = r?.createReviewGate?.(r) ?? dY,
          c = a.addParameters(wY);
        return Ar("WEB_FETCH", {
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
          parameters: c,
          execute: $r(c, async (t, c, l, u) => {
            const p = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const m = pY(p, (0, d.VI)(t.withName("webFetchExecute")), !1),
                h = async (t, l) => {
                  let d;
                  try {
                    d = new URL(l.url);
                  } catch {
                    throw new Mr("Invalid URL: must include http:// or https://");
                  }
                  if ("http:" !== d.protocol && "https:" !== d.protocol) throw new Mr(`Invalid URL protocol: ${d.protocol} (must be http or https)`);
                  !0 !== r?.stripCredentialedUrls || "" === d.username && "" === d.password || (d.username = "", d.password = "", l.url = d.toString());
                  const p = fY(d);
                  if (p) throw new Mr(p);
                  const m = new oY.sA({
                    url: l.url,
                    toolCallId: u.toolCallId
                  });
                  let h = !1;
                  const f = async e => {
                      const t = await (async e => {
                          const t = await a.review(e, {
                            meta: u,
                            args: l,
                            parsedUrl: d
                          });
                          return h = t.classifierAllowed, t.approval;
                        })(e),
                        r = void 0 === t && (h || function (e) {
                          return "cursor.com" === e.hostname && ("/docs" === e.pathname || "/docs.md" === e.pathname || "/llms.txt" === e.pathname || e.pathname.startsWith("/docs/"));
                        }(d)),
                        n = await (0, i.RM)(c.listener, e, m, {
                          skipApproval: r,
                          smartModeApproval: t
                        });
                      if ("rejected" === n.result.case) throw new qr(n.result.value.reason || "User rejected the web fetch");
                    },
                    g = new oY.fd({
                      args: m,
                      result: void 0
                    });
                  return await c.executeToolCall(t, yY(g), u.toolCallId, async r => {
                    await f(r);
                    const i = await e(r, l.url, {
                      toolCallId: u.toolCallId
                    });
                    if ("error" in i) {
                      if (i.isTimeout) throw new Rr({
                        clientVisibleErrorMessage: i.error,
                        modelVisibleErrorMessage: i.error,
                        error: i.error
                      });
                      return new oY.wA({
                        result: {
                          case: "error",
                          value: new oY.vS({
                            url: l.url,
                            error: i.error
                          })
                        }
                      });
                    }
                    const a = Buffer.byteLength(i.content, "utf8");
                    if (n && o && a > Kc.Je) {
                      const e = await (0, Kc.bI)(t, o.get(gt.Lnu), {
                        content: i.content,
                        projectDir: n,
                        osPlatform: s,
                        toolCallId: u.toolCallId
                      });
                      if (e) return new oY.wA({
                        result: {
                          case: "success",
                          value: new oY.Cp({
                            url: l.url,
                            markdown: i.content,
                            outputLocation: e
                          })
                        }
                      });
                    }
                    const c = gY(i.content, hY);
                    return new oY.wA({
                      result: {
                        case: "success",
                        value: new oY.Cp({
                          url: l.url,
                          markdown: c
                        })
                      }
                    });
                  }, e => yY(new oY.fd({
                    ...g,
                    result: e
                  })), u.hookContextCollector);
                },
                f = Boolean(r?.enableExecuteHookExec);
              if (r?.resourceAccessor && f) {
                const e = {
                  resourceAccessor: r.resourceAccessor,
                  enableExecuteHookExec: r.enableExecuteHookExec,
                  configuredSteps: r.configuredSteps,
                  model: r.model,
                  hookContextCollector: u.hookContextCollector
                };
                return Lt({
                  executeFn: h,
                  config: {
                    toolName: "WebFetch",
                    createToolInput: e => ({
                      url: e.url
                    }),
                    applyUpdatedInput: (e, t) => {
                      "string" == typeof t.url && (e.url = t.url);
                    },
                    createRejectedResult: (e, t) => new oY.wA({
                      result: {
                        case: "rejected",
                        value: new oY.hO({
                          reason: t
                        })
                      }
                    }),
                    createSuccessOutput: (e, t) => {
                      const r = "success" === t.result.case ? t.result.value.markdown : "",
                        n = gY(r, hY);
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
                    toolCallId: u.toolCallId
                  },
                  options: e
                })(m.ctx, vY(l, r?.stripCredentialedUrls));
              }
              return h(m.ctx, vY(l, r?.stripCredentialedUrls));
            } catch (e) {
              p.error = e, p.hasError = !0;
            } finally {
              mY(p);
            }
          }, yY(new oY.fd())),
          render: async (e, t, r) => {
            switch (t.result.case) {
              case "success":
                {
                  const e = t.result.value;
                  if (e.outputLocation) return (0, l.hU)(`# Content from ${e.url}\n\n` + (0, Kc.cW)(e.outputLocation));
                  const r = gY(e.markdown, hY);
                  return (0, l.hU)(`# Content from ${e.url}\n\n${r}`);
                }
              case "error":
                {
                  const e = t.result.value.url,
                    r = t.result.value.error;
                  return e ? (0, l.hU)(`Error fetching URL ${e}: ${r}`) : (0, l.hU)(`Error: ${r}`);
                }
              case "rejected":
                return (0, l.hU)(t.result.value.reason ? `Web fetch rejected: ${t.result.value.reason}` : "The web fetch was rejected by the user.");
              case void 0:
                return (0, l.hU)("Unknown error");
              default:
                {
                  const e = t.result;
                  throw new Error(`Unhandled result case: ${e}`);
                }
            }
          },
          serializeError: e => {
            if (e instanceof qr) return yY(new oY.fd({
              result: new oY.wA({
                result: {
                  case: "rejected",
                  value: new oY.hO({
                    reason: e.message
                  })
                }
              })
            }));
            const t = (() => {
              if (e instanceof Jr) return e.clientVisibleErrorMessage;
              if (e instanceof Error) {
                const t = e.message ?? "",
                  r = /http_(\d{3})/i.exec(t) ?? /\bstatus(?:\s*code)?\s*[:=]?\s*(\d{3})\b/i.exec(t) ?? /\bHTTP\/\d(?:\.\d)?\s+(\d{3})\b/i.exec(t);
                if (r?.[1]) return `Error fetching URL, status code: ${Number(r[1])}`;
              }
              return "An error occurred while fetching the URL";
            })();
            return yY(new oY.fd({
              result: new oY.wA({
                result: {
                  case: "error",
                  value: new oY.vS({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var bY = r(32325);
      function SY(e) {
        const t = function (e) {
            if (10 !== e.length || "-" !== e[4] || "-" !== e[7]) throw new Error(`Expected ISO date string, got: ${e}`);
            return e.slice(0, 4);
          }(e),
          r = Number.parseInt(t, 10);
        return `IMPORTANT - Use the correct year in search queries:\n- Today's date is ${e}. You MUST use this year when searching for recent information, documentation, or current events.\n- Example: If today is ${e} and the user asks for "latest React docs", search for "React documentation ${t}", NOT "React documentation ${Number.isNaN(r) ? t : String(r - 1)}"`;
      }
      var kY = function (e, t, r) {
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
        IY = function (e) {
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
      function xY(e) {
        return new ts.Dm_({
          tool: {
            case: "webSearchToolCall",
            value: e
          }
        });
      }
      const EY = /\bAPI request failed:\s*(\d{3})\b/i;
      function CY(e) {
        return e instanceof Error || "object" == typeof e && null !== e && "message" in e && "string" == typeof e.message ? e.message : void 0;
      }
      function TY(e) {
        const t = EY.exec(e);
        if (!t) return;
        const r = Number(t[1]);
        return Number.isFinite(r) ? r : void 0;
      }
      const PY = U({
          name: "web_search_term_alias"
        }),
        AY = nt.vk(e => {
          if (null === e || "object" != typeof e || Array.isArray(e)) return e;
          const t = e;
          if (void 0 === t.search_term) {
            const e = "string" == typeof t.query ? t.query : "string" == typeof t.searchTerm ? t.searchTerm : void 0;
            if (void 0 !== e) {
              const {
                query: r,
                searchTerm: n,
                ...s
              } = t;
              return G(PY.applied({
                ...s,
                search_term: e
              }, {
                log: {
                  alias: "string" == typeof r ? "query" : "searchTerm"
                }
              })).value;
            }
          }
          return t;
        }, nt.Ik({
          search_term: nt.Yj().describe("The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."),
          explanation: nt.Yj().optional().describe("One sentence explanation as to why this tool is being used, and how it contributes to the goal.")
        }).transform(e => ({
          variant: "exa",
          search_term: e.search_term,
          explanation: e.explanation
        })));
      function JY(e) {
        return {
          search_term: e.search_term,
          explanation: e.explanation
        };
      }
      function RY(e, t) {
        "string" == typeof t.search_term && (e.search_term = t.search_term), "string" == typeof t.explanation && (e.explanation = t.explanation);
      }
      const BY = 5242880,
        MY = 1e5;
      async function qY(e, t, r, n) {
        if (t.length <= MY) return t;
        const s = void 0 !== n ? await (0, Kc.bI)(e, n.resourceAccessor.get(gt.Lnu), {
            content: t,
            projectDir: n.projectFolder,
            osPlatform: n.osPlatform,
            toolCallId: r,
            maxSize: BY
          }) : void 0,
          o = t.slice(0, MY);
        if (void 0 === s) return `${o}\n\n[Answer truncated to 100000 characters; the full answer was ${t.length} characters.]`;
        const i = Buffer.byteLength(t, "utf8") > BY ? "First 5242880 bytes of the answer" : "Full answer";
        return `${o}\n\n${(0, Kc.cW)(s, {
          leadText: i
        })}`;
      }
      function OY(e, t, r) {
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
              const e = SY(function (e) {
                if (void 0 === e) throw new Error("conversationStartedDate is required for WebSearch prompts with year guidance");
                return e;
              }(r));
              return `Search the web for real-time information about any topic. Returns summarized information from search results and relevant URLs.\n\nUse this tool when you need up-to-date information that might not be available or correct in your training data, or when you need to verify current facts.\nThis includes queries about:\n- Libraries, frameworks, and tools whose APIs, best practices, or usage instructions are frequently updated. ("How do I run Postgres in a container?")\n- Current events or technology news. ("Which AI model is best for coding?")\n- Informational queries similar to what you might Google ("kubernetes operator for mysql")\n\n${e}`;
            }
          default:
            throw new Error(`Unhandled version: ${e}`);
        }
      }
      const DY = (e, t, r) => {
        t = t ?? "latest";
        const n = function (e) {
            if ("exa" === e) return AY;
            throw new Error(`Unhandled web search tool variant: ${e}`);
          }(r?.variant ?? "exa"),
          s = void 0 !== r?.projectFolder && void 0 !== r?.resourceAccessor ? {
            projectFolder: r.projectFolder,
            osPlatform: r.osPlatform,
            resourceAccessor: r.resourceAccessor
          } : void 0;
        return Ar("WEB_SEARCH", {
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
            const e = OY(t, r?.useMinimalHarness ?? !1, r?.conversationStartedDate);
            return void 0 !== r?.descriptionSuffix ? `${e}\n\n${r.descriptionSuffix}` : e;
          },
          parameters: n,
          execute: $r(n, async (t, n, o, a) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = kY(c, (0, d.VI)(t.withName("webSearchExecute")), !1),
                u = async (t, r) => {
                  const o = function (e) {
                      return {
                        searchTerm: e.search_term,
                        explanation: e.explanation
                      };
                    }(r),
                    c = new bY.G6({
                      searchTerm: o.searchTerm,
                      toolCallId: a.toolCallId
                    }),
                    l = new bY.pn({
                      args: c,
                      result: void 0
                    });
                  return await n.executeToolCall(t, xY(l), a.toolCallId, async t => {
                    const r = await (0, i.ZX)(n.listener, t, c);
                    if ("rejected" === r.result.case) throw new qr(r.result.value.reason || "User rejected the web search");
                    let l;
                    try {
                      l = await e(t, o, {
                        toolCallId: a.toolCallId
                      });
                    } catch (e) {
                      throw function (e) {
                        const t = [],
                          r = CY(e);
                        void 0 !== r && t.push(r);
                        const n = CY("object" == typeof e && null !== e && "cause" in e ? e.cause : void 0);
                        void 0 !== n && t.push(n);
                        for (const e of t) {
                          const t = TY(e);
                          if (void 0 !== t && !(429 !== t && t < 500)) return new Br(ir.PROVIDER_ERROR, {
                            clientVisibleErrorMessage: "The web search provider returned an error; this may be temporary. Please try again.",
                            modelVisibleErrorMessage: "The web search provider returned an error; this may be temporary. Please try again.",
                            error: `${e}. provider_status=${t}`
                          });
                        }
                      }(e) ?? e;
                    }
                    const u = await async function (e, t, r, n) {
                      const s = [],
                        o = void 0 !== t.answer && "" !== t.answer ? t.answer : void 0;
                      void 0 !== o && s.push({
                        title: "Web search results",
                        url: "",
                        chunk: await qY(e, o, r, n)
                      });
                      for (const i of t.documents) {
                        let t;
                        if (void 0 !== n && Buffer.byteLength(i.text, "utf8") > Kc.Je) {
                          const s = await (0, Kc.bI)(e, n.resourceAccessor.get(gt.Lnu), {
                            content: i.text,
                            projectDir: n.projectFolder,
                            osPlatform: n.osPlatform,
                            toolCallId: r,
                            maxSize: BY
                          });
                          s && (t = (0, Kc.cW)(s, {
                            leadText: "Full page text"
                          }) + "\nUse shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.");
                        }
                        if (void 0 === t) {
                          if (void 0 !== o) continue;
                          t = i.text.slice(0, 3e4);
                        }
                        s.push({
                          title: i.title,
                          url: i.url,
                          chunk: t
                        });
                      }
                      return s;
                    }(t, l, a.toolCallId, s);
                    return new bY.gT({
                      result: {
                        case: "success",
                        value: new bY.Yb({
                          references: u
                        })
                      }
                    });
                  }, e => xY(new bY.pn({
                    ...l,
                    result: e
                  })), a.hookContextCollector);
                },
                p = Boolean(r?.enableExecuteHookExec);
              if (r?.resourceAccessor && p) {
                const e = {
                  resourceAccessor: r.resourceAccessor,
                  enableExecuteHookExec: r.enableExecuteHookExec,
                  configuredSteps: r.configuredSteps,
                  model: r.model,
                  hookContextCollector: a.hookContextCollector
                };
                return Lt({
                  executeFn: u,
                  config: {
                    toolName: "WebSearch",
                    createToolInput: JY,
                    applyUpdatedInput: RY,
                    createRejectedResult: (e, t) => new bY.gT({
                      result: {
                        case: "rejected",
                        value: new bY.P_({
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
                    toolCallId: a.toolCallId
                  },
                  options: e
                })(l.ctx, o);
              }
              return u(l.ctx, o);
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              IY(c);
            }
          }, xY(new bY.pn())),
          render: async (e, t, r) => (0, l.hU)(function (e) {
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
            if (e instanceof qr) return xY(new bY.pn({
              result: new bY.gT({
                result: {
                  case: "rejected",
                  value: new bY.P_({
                    reason: e.message
                  })
                }
              })
            }));
            const t = e instanceof Jr ? e.clientVisibleErrorMessage : "An error occurred while searching the web";
            return xY(new bY.pn({
              result: new bY.gT({
                result: {
                  case: "error",
                  value: new bY.xE({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var NY = r(63583),
        UY = function (e, t, r) {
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
        FY = function (e) {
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
      const $Y = /^\d{4}-\d{2}-\d{2}$/;
      function LY(e) {
        return new ts.Dm_({
          tool: {
            case: "xSearchToolCall",
            value: e
          }
        });
      }
      class jY extends Error {
        constructor(e, t) {
          super(e), this.providerStatusCode = t, this.name = "XSearchServiceError";
        }
      }