const EWe = ys.Ik({
          paths: JIe(ys.YO(ys.Yj()), {
            field: "paths",
            primitiveItems: !0
          }).optional().describe("Optional. An array of paths to files or directories to read linter errors for. You can use either relative paths in the workspace or absolute paths. If provided, returns diagnostics for the specified files/directories only. If not provided, returns diagnostics for all files in the workspace.")
        }).passthrough(),
        CWe = (e, t, r) => {
          t = t ?? "latest";
          const n = e.get(GW.w4j),
            o = r?.fileOperationLockManager,
            s = "dsv3-1018" === t ? "read_lints" : "ReadLints";
          const i = function (e) {
            switch (e) {
              case "cursor-0226":
                return "Read and display linter errors from the current workspace. You can provide paths to specific files or directories, or omit the argument to get diagnostics for all files.";
              case "gpt5-codex":
              case "codex-cloud":
                return "Read linter warnings/errors. Only includes IDE diagnostics, which can occasionally be outdated. Optional paths array limits scope. Skip for unchanged files and ignore issues that existed before your changes.";
              default:
                return "Read and display linter errors from the current workspace. You can provide paths to specific files or directories, or omit the argument to get diagnostics for all files.\n\n- If a file path is provided, returns diagnostics for that file only\n- If a directory path is provided, returns diagnostics for all files within that directory\n- If no path is provided, returns diagnostics for all files in the workspace\n- This tool can return linter errors that were already present before your edits, so avoid calling it with a very wide scope of files\n- NEVER call this tool on a file unless you've edited it or are about to edit it";
            }
          }(t);
          return OY("READ_LINTS", {
            name: s,
            contextType: {
              type: "dynamic",
              conciseStaticContext: "Check for linter errors after substantive edits."
            },
            descriptionGenerator: e => i,
            parameters: EWe,
            execute: zY(EWe, async (e, t, r, s) => {
              const i = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const a = bWe(i, (0, ph.VI)(e.withName("readLintsExecute")), !1),
                  l = r;
                void 0 === l.offset && void 0 === l.limit || SWe.info(a.ctx, "ReadLints called with offset or limit", {
                  offset: l.offset,
                  limit: l.limit,
                  paths: r.paths,
                  toolCallId: s.toolCallId
                });
                const c = new CM.u7({
                    paths: r.paths
                  }),
                  u = new CM.pP({
                    args: c,
                    result: void 0
                  }),
                  d = await t.executeToolCall(a.ctx, xWe(u), s.toolCallId, async e => {
                    const t = [];
                    let i = 0;
                    const l = r.paths || [],
                      c = [];
                    let u = !1,
                      d = !1;
                    for (const r of l) {
                      const l = {
                        stack: [],
                        error: void 0,
                        hasError: !1
                      };
                      try {
                        bWe(l, void 0 === o ? void 0 : await o.waitForLock(e, r), !1);
                        const p = new AbortController();
                        try {
                          const o = setTimeout(() => {
                            p.abort();
                          }, xh(a.ctx));
                          let l;
                          try {
                            const t = new te._B({
                              path: r,
                              toolCallId: s.toolCallId
                            });
                            l = await n.execute(e, t, {
                              execId: _Y(`${s.toolCallId}-readlints-${r}`),
                              hookContextCollector: s.hookContextCollector
                            });
                          } finally {
                            clearTimeout(o);
                          }
                          if (p.signal.aborted) {
                            const e = `Failed to get diagnostics for ${r}: Request timed out after 10 seconds`;
                            c.push(e), u = !0, SWe.error(a.ctx, "ReadLintsTool aborted", e);
                            continue;
                          }
                          if ("success" === l.result.case) {
                            const e = l.result.value,
                              r = e.diagnostics.filter(e => e.severity === te.h_.ERROR || e.severity === te.h_.WARNING).map(e => new CM.RY({
                                severity: e.severity,
                                range: new CM.L6({
                                  start: new Uf.yX({
                                    line: e.range?.start?.line ?? 0,
                                    column: e.range?.start?.column ?? 0
                                  }),
                                  end: new Uf.yX({
                                    line: e.range?.end?.line ?? 0,
                                    column: e.range?.end?.column ?? 0
                                  })
                                }),
                                message: e.message,
                                source: e.source,
                                code: e.code,
                                isStale: e.isStale ?? !1
                              }));
                            t.push(new CM.PR({
                              path: e.path,
                              diagnostics: r,
                              diagnosticsCount: r.length
                            })), i += r.length;
                          } else {
                            let e = `Failed to get diagnostics for ${r}: `;
                            switch (l.result.case) {
                              case "error":
                                e += l.result.value.error;
                                break;
                              case "rejected":
                                e += `Rejected - ${l.result.value.reason}`;
                                break;
                              case "fileNotFound":
                                e += "File not found";
                                break;
                              case "permissionDenied":
                                e += "Permission denied";
                                break;
                              default:
                                e += "Unknown error";
                            }
                            c.push(e), d = !0, SWe.error(a.ctx, "ReadLintsTool error message", e);
                          }
                        } catch (e) {
                          let t = `Failed to get diagnostics for ${r}: `;
                          e instanceof Error && "AbortError" === e.name && p.signal.aborted ? (t += "Request timed out after 10 seconds", u = !0) : (t += e instanceof Error ? e.message : String(e), d = !0), c.push(t), SWe.error(a.ctx, "ReadLintsTool error", e);
                        }
                      } catch (e) {
                        l.error = e, l.hasError = !0;
                      } finally {
                        _We(l);
                      }
                    }
                    if (t.length > 0) return kWe(t, i);
                    if (c.length > 0) {
                      const e = c.join("; ");
                      if (u && !d) throw new NY({
                        clientVisibleErrorMessage: e,
                        modelVisibleErrorMessage: e,
                        error: e
                      });
                      throw new BY(e);
                    }
                    if (0 === l.length) return kWe([], 0);
                    throw new BY("No diagnostics found for the specified paths");
                  }, e => xWe(new CM.pP({
                    ...u,
                    result: e
                  })), s.hookContextCollector);
                return d;
              } catch (e) {
                i.error = e, i.hasError = !0;
              } finally {
                _We(i);
              }
            }, xWe(new CM.pP())),
            render: async (e, {
              result: r
            }, n) => {
              switch (r.case) {
                case "success":
                  {
                    const e = r.value;
                    if (0 === e.totalDiagnostics) return $c("No linter errors found.");
                    const n = [];
                    let o = !1;
                    const s = "dsv3-1018" !== t,
                      i = s ? "L" : "Line ";
                    for (const t of e.fileDiagnostics) if (t.diagnosticsCount > 0) {
                      n.push(`\n${t.path} (${t.diagnosticsCount} error${t.diagnosticsCount > 1 ? "s" : ""}):`);
                      for (const e of t.diagnostics) {
                        const t = e.severity === te.h_.ERROR ? "ERROR" : e.severity === te.h_.WARNING ? "WARNING" : e.severity === te.h_.INFORMATION ? "INFO" : "HINT",
                          r = !0 === e.isStale && s ? ", stale" : "";
                        !0 === e.isStale && (o = !0), n.push(`  [${t}] ${i}${e.range?.start?.line ?? 0}:${e.range?.start?.column ?? 0} - ${e.message}${e.source ? ` (${e.source})` : ""}${r}`);
                      }
                    }
                    const a = $c(`Found ${e.totalDiagnostics} linter error${e.totalDiagnostics > 1 ? "s" : ""} in ${e.totalFiles} file${e.totalFiles > 1 ? "s" : ""}:${n.join("\n")}`);
                    return o && "dsv3-1018" !== t ? qc(a, 'Lints marked "stale" were computed on an older version of the file, and may be outdated.') : a;
                  }
                case "error":
                  return $c(`Error: ${r.value.errorMessage}`);
                case void 0:
                  return $c("Unknown error");
                default:
                  throw new Error(`Unhandled result case: ${r}`);
              }
            },
            serializeError: e => {
              const t = e instanceof Error ? e.message : String(e);
              return xWe(new CM.pP({
                result: TWe(t)
              }));
            }
          });
        };
      var IWe = function (e, t, r) {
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
        AWe = function (e) {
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
      const PWe = ys.Ik({
          checkName: ys.Yj().min(1),
          detailsUrl: ys.Yj().optional(),
          tldr: ys.Yj().min(1),
          rootCause: ys.Yj().optional(),
          failingSignal: ys.Yj().optional(),
          suggestedNextStep: ys.Yj().optional(),
          diffRelation: ys.k5(["related", "unrelated", "unknown"]).optional(),
          diffRelationEvidence: ys.Yj().optional(),
          flakeAssessment: ys.k5(["likely", "unlikely", "unknown"]).optional(),
          flakeEvidence: ys.Yj().optional(),
          rerunAvailable: ys.zM().optional(),
          rerunEvidence: ys.Yj().optional(),
          recommendedAction: ys.k5(["fix", "rerun", "wait", "ignore", "ask", "investigate"]).optional(),
          recommendedActionEvidence: ys.Yj().optional(),
          confidence: ys.k5(["high", "medium", "low"]).optional()
        }),
        MWe = ys.Ik({
          summary: ys.Yj().min(1),
          themes: ys.YO(ys.Yj()).optional(),
          recommendedAction: ys.k5(["fix", "rerun", "wait", "ignore", "ask", "investigate"]).optional(),
          recommendedActionEvidence: ys.Yj().optional(),
          checkKeys: ys.YO(ys.Yj()).optional()
        }),
        RWe = ys.Ik({
          findings: ys.YO(PWe).min(1).describe("One entry per failing CI check investigated. checkName and detailsUrl must match the check identity from the prompt verbatim."),
          overall: MWe.optional().describe("Optional cross-check summary when multiple checks were investigated in one turn.")
        });
      function OWe(e) {
        return new vR.v4({
          checkName: e.checkName,
          detailsUrl: e.detailsUrl,
          tldr: e.tldr,
          rootCause: e.rootCause,
          failingSignal: e.failingSignal,
          suggestedNextStep: e.suggestedNextStep,
          diffRelation: e.diffRelation,
          diffRelationEvidence: e.diffRelationEvidence,
          flakeAssessment: e.flakeAssessment,
          flakeEvidence: e.flakeEvidence,
          rerunAvailable: e.rerunAvailable,
          rerunEvidence: e.rerunEvidence,
          recommendedAction: e.recommendedAction,
          recommendedActionEvidence: e.recommendedActionEvidence,
          confidence: e.confidence
        });
      }
      function DWe(e) {
        return new X.Dm_({
          tool: {
            case: "recordCiInvestigationFindingsToolCall",
            value: e
          }
        });
      }
      const NWe = () => OY("RECORD_CI_INVESTIGATION_FINDINGS", {
        name: "record_ci_investigation_findings",
        descriptionGenerator: () => "Record structured CI investigation results for the Checks panel after subagent investigation completes. Call once per investigation turn with one finding per failing check and an optional overall summary. Does not modify the repo or storage; findings are read from this tool call by the UI.",
        parameters: RWe,
        execute: zY(RWe, async (e, t, r, n) => {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = IWe(o, (0, ph.VI)(e.withName("recordCiInvestigationFindingsExecute")), !1),
              a = new vR.XR({
                findings: r.findings.map(OWe),
                overall: r.overall ? (s = r.overall, new vR.dF({
                  summary: s.summary,
                  themes: s.themes ?? [],
                  recommendedAction: s.recommendedAction,
                  recommendedActionEvidence: s.recommendedActionEvidence,
                  checkKeys: s.checkKeys ?? []
                })) : void 0,
                toolCallId: n.toolCallId
              }),
              l = new vR.ge({
                args: a,
                result: void 0
              });
            return t.executeToolCall(i.ctx, DWe(l), n.toolCallId, async () => new vR.Ro({
              result: {
                case: "success",
                value: new vR.LO({
                  message: "Recorded CI investigation findings for the Checks panel."
                })
              }
            }), e => DWe(new vR.ge({
              ...l,
              result: e
            })));
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            AWe(o);
          }
          var s;
        }, DWe(new vR.ge())),
        render: async (e, t, r) => $c(function (e) {
          switch (e.result.case) {
            case "success":
              return e.result.value.message;
            case "error":
              return `Error recording CI findings: ${e.result.value.error}`;
            case void 0:
              return "Unknown CI investigation findings result";
            default:
              {
                const t = e.result;
                throw new Error(`Unhandled result case: ${String(t)}`);
              }
          }
        }(t)),
        serializeError: e => {
          const t = e instanceof Error ? e.message : String(e);
          return DWe(new vR.ge({
            result: new vR.Ro({
              result: {
                case: "error",
                value: new vR.Ag({
                  error: t
                })
              }
            })
          }));
        }
      });
      var FWe = function (e, t, r) {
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
        LWe = function (e) {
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
      function UWe(e) {
        return new X.Dm_({
          tool: {
            case: "searchConversationsToolCall",
            value: e
          }
        });
      }
      const BWe = ys.Ik({
          query: ys.Yj().min(1).describe("One or two keywords, or a short exact phrase in quotes, to search for in conversation titles and visible user/assistant message text. Every unquoted keyword must match the same conversation; use separate searches for additional keywords."),
          limit: ys.ai().int().min(1).max(100).optional().describe("Maximum number of conversation results to return (1-100). Defaults to 20.")
        }),
        $We = {
          [oN.Zf.UNSPECIFIED]: "unknown",
          [oN.Zf.LOCAL]: "local",
          [oN.Zf.CLOUD_CACHE]: "cloud-cache"
        };
      function qWe(e) {
        const t = 0 === e.hits.length ? ["No matching conversations found."] : [`Found ${e.hits.length} conversation${1 === e.hits.length ? "" : "s"}:`, ...e.hits.map((e, t) => function (e, t) {
          const r = e.updatedAtMs === BigInt(0) ? "unknown" : new Date(Number(e.updatedAtMs)).toISOString(),
            n = [`${t + 1}. [${$We[e.source] ?? "unknown"}] "${e.title}" (id: ${e.conversationId}, updated: ${r})`];
          return void 0 !== e.snippet && e.snippet.length > 0 && n.push(`   snippet: ${e.snippet}`), n.join("\n");
        }(e, t))];
        return e.truncated && t.push("Additional matches were omitted because the result limit was reached."), e.rebuilding && t.push("The conversation search index is rebuilding; results may be incomplete."), e.partial && t.push("Search stopped early; partial results were returned."), t.join("\n");
      }
      const jWe = e => {
        const t = e.get(GW.ryB);
        return OY("SEARCH_CONVERSATIONS", {
          name: "SearchConversations",
          descriptionGenerator: e => "Search a fast local index of the user's local conversations and cached cloud agent conversations. Every unquoted keyword must match the same conversation, so queries with many keywords often return no results; run several searches with 1–2 keywords each instead. Use quotes only for a short exact phrase. Returns conversation IDs, titles, and short snippets—not full transcripts. Some cloud agent conversations may not be searchable.",
          parameters: BWe,
          execute: zY(BWe, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = FWe(s, (0, ph.VI)(e.withName("searchConversationsExecute")), !1),
                a = new oN.$m({
                  query: n.query,
                  toolCallId: o.toolCallId,
                  limit: n.limit
                }),
                l = new fN.b({
                  args: a
                });
              return await r.executeToolCall(i.ctx, UWe(l), o.toolCallId, async e => {
                const r = _Y(o.toolCallId),
                  n = await t.execute(e, a, {
                    execId: r,
                    hookContextCollector: o.hookContextCollector
                  });
                switch (n.result.case) {
                  case "success":
                    return n;
                  case "error":
                    {
                      const e = n.result.value.error;
                      throw new DY({
                        clientVisibleErrorMessage: e,
                        modelVisibleErrorMessage: e,
                        error: e
                      });
                    }
                  default:
                    throw new Error(`Unexpected result case: ${n.result.case}`);
                }
              }, e => UWe(new fN.b({
                ...l,
                result: e
              })), o.hookContextCollector);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              LWe(s);
            }
          }, UWe(new fN.b())),
          render: async (e, t, r) => $c(function (e) {
            switch (e.result.case) {
              case "success":
                return qWe(e.result.value);
              case "error":
                return `Conversation search failed: ${e.result.value.error}`;
              case void 0:
                return "Conversation search returned no result.";
              default:
                {
                  const t = e.result;
                  throw new Error(`Unhandled result case: ${t}`);
                }
            }
          }(t)),
          serializeError: e => {
            const t = e instanceof DY ? e.modelVisibleErrorMessage : "Conversation search failed";
            return UWe(new fN.b({
              result: new oN.pT({
                result: {
                  case: "error",
                  value: new oN.w$({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      let JWe;
      async function zWe(e, t, n) {
        return async function (e, t) {
          const {
              ChunkerRouter: n
            } = await (JWe ??= Promise.resolve().then(r.bind(r, 8051)).catch(e => {
              const t = new BY("Semantic search is unavailable because its native code chunker failed to load. Use other search tools.");
              throw t.cause = e, t;
            }), JWe),
            o = new n({
              maxSize: 1
            }),
            s = new Map();
          for (const t of e) try {
            const e = await o.parseFile(VWe(t.relativeWorkspacePath) ?? "", xn.basename(t.relativeWorkspacePath), t.contents);
            s.set(t.relativeWorkspacePath, e);
          } catch {}
          const i = new Map();
          for (const [e, t] of s) try {
            const r = t.chunk(40, 80),
              n = [];
            for (const e of r) {
              const t = e.content;
              if (!t || 0 === t.length) continue;
              const r = t[0].range,
                o = t[t.length - 1].range;
              n.push({
                startLine: r.start.line ?? 0,
                endLine: o.end.line ?? r.start.line ?? 0,
                startByte: r.start.byte ?? 0,
                endByte: o.end.byte ?? 0
              });
            }
            i.set(e, n);
          } catch {}
          const a = [];
          for (const e of t) {
            const t = e.codeBlock?.relativeWorkspacePath,
              r = e.codeBlock?.range;
            if (!t || !r || !s.has(t)) {
              a.push(e);
              continue;
            }
            const n = s.get(t),
              o = (i.get(t) ?? []).filter(e => {
                const t = e.startLine,
                  n = e.endLine,
                  o = r.startPosition?.line ?? 0;
                return t <= (r.endPosition?.line ?? 0) && n >= o;
              });
            if (0 === o.length) {
              a.push(e);
              continue;
            }
            const l = o.map(e => ({
                start: e.startByte,
                end: e.endByte
              })),
              c = GWe(WWe(n.compress(l, 2, 2)))[0],
              u = new Set(c.map(e => e.lineNumber)),
              d = WWe(n.contextualize(l)),
              [p, h] = GWe(d),
              m = YWe(p.map(e => u.has(e.lineNumber) ? new R.d7({
                ...e,
                isSignature: !0
              }) : e));
            a.push({
              score: e.score,
              codeBlock: {
                ...e.codeBlock,
                range: h ?? e.codeBlock?.range,
                detailedLines: m,
                contents: m.map(e => e.text).join("\n")
              }
            });
          }
          return a;
        }(e, t);
      }
      function HWe(e) {
        const t = e.positionedText.text.split("\n");
        let r = e.positionedText.range.start.line,
          n = e.positionedText.range.end.line,
          o = 0;
        for (let e = 0; e < t.length; e++) if (t[e].trim().length > 0) {
          o = e;
          break;
        }
        let s = t.length - 1;
        for (let e = t.length - 1; e >= 0; e--) if (t[e].trim().length > 0) {
          s = e;
          break;
        }
        if (o > s) return {
          ...e,
          positionedText: {
            range: {
              start: {
                line: r,
                column: 0,
                byte: e.positionedText.range.start.byte
              },
              end: {
                line: r,
                column: 0,
                byte: e.positionedText.range.start.byte
              }
            },
            text: ""
          }
        };
        const i = t.slice(o, s + 1),
          a = i.join("\n");
        r += o, n = r + (i.length - 1);
        let l = 0;
        for (let e = 0; e < o; e++) l += t[e].length + 1;
        let c = 0;
        for (let e = s + 1; e < t.length; e++) c += t[e].length + (e < t.length - 1 ? 1 : 0);
        const u = o > 0 ? 0 : e.positionedText.range.start.column,
          d = (i[i.length - 1] ?? "").length;
        return {
          ...e,
          positionedText: {
            range: {
              start: {
                line: r,
                column: u,
                byte: (e.positionedText.range.start.byte ?? 0) + l
              },
              end: {
                line: n,
                column: d,
                byte: (e.positionedText.range.end.byte ?? 0) - c
              }
            },
            text: a
          }
        };
      }
      function WWe(e) {
        const t = e.elements.map(e => "context" in e && e.context ? {
          ...e,
          context: HWe(e.context)
        } : e);
        return {
          render: () => e.render(),
          get elements() {
            return t;
          }
        };
      }
      function GWe(e) {
        if (0 === e.elements.length) return [[], void 0];
        const t = new Map();
        let r = 1 / 0,
          n = -1 / 0,
          o = 1 / 0,
          s = -1 / 0;
        for (const i of e.elements) {
          if ("ellipsis" === i.elementType) continue;
          let e;
          if ("text" in i && i.text ? e = i.text : "context" in i && i.context && (e = i.context.positionedText), !e) continue;
          const {
            text: a,
            range: {
              start: l,
              end: c
            }
          } = e;
          if ((l.line < r || l.line === r && l.column < o) && (r = l.line, o = l.column), (c.line > n || c.line === n && c.column > s) && (n = c.line, s = c.column), l.line === c.line) {
            const e = t.get(l.line + 1) || [];
            e.push({
              column: l.column,
              text: a
            }), t.set(l.line + 1, e);
          } else {
            const e = a.split("\n");
            for (let r = 0; r < e.length; r++) {
              const n = l.line + 1 + r,
                o = e[r],
                s = t.get(n) || [],
                i = 0 === r ? l.column : 0;
              s.push({
                column: i,
                text: o
              }), t.set(n, s);
            }
          }
        }
        const i = [];
        for (const [e, r] of t) {
          r.sort((e, t) => e.column - t.column);
          const t = r.map(e => e.text).join("");
          i.push(new R.d7({
            lineNumber: e,
            text: t,
            isSignature: !1
          }));
        }
        return i.sort((e, t) => e.lineNumber - t.lineNumber), [i, new R.Uf({
          startPosition: {
            line: r,
            column: o
          },
          endPosition: {
            line: n,
            column: s
          }
        })];
      }
      function YWe(e) {
        const t = [];
        for (let r = 0; r < e.length;) {
          const n = e[r];
          if (!n.isSignature) {
            t.push(n), r += 1;
            continue;
          }
          const o = r;
          let s = r;
          for (; s + 1 < e.length && e[s + 1].isSignature && e[s + 1].lineNumber === e[s].lineNumber + 1;) s += 1;
          const i = o > 0 ? e[o - 1] : void 0,
            a = s + 1 < e.length ? e[s + 1] : void 0,
            l = void 0 !== i && !i.isSignature,
            c = void 0 !== a && !a.isSignature;
          if (l || c) for (let r = o; r <= s; r++) t.push(e[r]);
          r = s + 1;
        }
        const r = t.findIndex(e => e.text.length > 0);
        let n = -1;
        for (let e = t.length - 1; e >= 0; e--) if (t[e].text.length > 0) {
          n = e;
          break;
        }
        return -1 !== r && -1 !== n ? t.slice(r, n + 1) : t;
      }
      function VWe(e) {
        const t = xn.extname(e).replace(/^\./, "");
        return t.length > 0 ? t : void 0;
      }
      const KWe = "aes-256-ctr",
        ZWe = /([{}/\\.,])/;
      class XWe {
        constructor(e) {
          this.masterKeyRaw = e;
          const t = Buffer.from(e, "base64url"),
            {
              macKey: r,
              encKey: n
            } = function (e) {
              return {
                macKey: Ah.createHash("sha256").update(e).update(Buffer.from([0])).digest(),
                encKey: Ah.createHash("sha256").update(e).update(Buffer.from([1])).digest()
              };
            }(t);
          this.macKey = r, this.encKey = n;
        }
        exportKey() {
          return this.masterKeyRaw;
        }
        encrypt(e) {
          const t = Ah.createHmac("sha256", this.macKey);
          t.update(e);
          const r = t.digest().subarray(0, 6),
            n = Buffer.concat([r, Buffer.alloc(10)]),
            o = Ah.createCipheriv(KWe, this.encKey, n);
          let s = o.update(function (e) {
            const t = (4 - e.length % 4) % 4;
            return e + "\0".repeat(t);
          }(e), "utf8", "base64url");
          return s += o.final("base64url"), Buffer.concat([r, Buffer.from(s, "base64url")]).toString("base64url");
        }
        decrypt(e) {
          const t = Buffer.from(e, "base64url"),
            r = t.subarray(0, 6),
            n = Buffer.concat([r, Buffer.alloc(10)]),
            o = t.subarray(6).toString("base64url"),
            s = Ah.createDecipheriv(KWe, this.encKey, n);
          let i = s.update(o, "base64url", "utf8");
          return i += s.final("utf8"), function (e) {
            return e.replace(new RegExp("\0+$"), "");
          }(i);
        }
      }
      class QWe {
        exportKey() {
          return "";
        }
        encrypt(e) {
          return e;
        }
        decrypt(e) {
          return e;
        }
      }
      function eGe(e, t, r) {
        const n = [],
          o = new Set();
        for (const e of t) for (const t of e.detailedLines ?? []) Number.isInteger(t.lineNumber) && !o.has(t.lineNumber) && (n.push({
          ...t
        }), o.add(t.lineNumber));
        const s = function (e, t) {
            if (e.length <= 1) return e;
            const r = [];
            for (let n = 0; n < e.length; n++) if (r.push(e[n]), n < e.length - 1) {
              const o = e[n].lineNumber ?? 0,
                s = e[n + 1].lineNumber ?? 0;
              if (s > o + 1) {
                const i = o + 1,
                  a = s - 1;
                let l = "...";
                !1 === t.enableLineNumbers && (l = i === a ? `... (line ${i} omitted)` : `... (lines ${i}-${a} omitted)`), r.push({
                  lineNumber: o + .5,
                  text: l,
                  isSignature: e[n].isSignature
                });
              }
            }
            return r;
          }(n.sort((e, t) => (e.lineNumber ?? 0) - (t.lineNumber ?? 0)), r),
          i = n.at(0)?.lineNumber ?? t.at(0)?.range?.startPosition?.line ?? 0,
          a = n.at(-1)?.lineNumber ?? t.at(-1)?.range?.endPosition?.line ?? 0;
        return iZ({
          formattingOptions: r,
          content: s.length > 0 ? s.map(e => e.text).join("\n") : t.map(e => e.contents || "").join("\n"),
          filePath: e,
          startLineNumber: i,
          isFullFile: !1,
          tag: "search_result",
          detailedLines: s,
          extraAttributes: {
            ...(i > 0 && a === i ? {
              startLine: `${i}`
            } : {}),
            ...(i > 0 && void 0 !== a && a !== i ? {
              startLine: `${i}`,
              endLine: `${a}`
            } : {})
          }
        }, {
          addAmountOfOmittedLines: !1
        }).trim();
      }