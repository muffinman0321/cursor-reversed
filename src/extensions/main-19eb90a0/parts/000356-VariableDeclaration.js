const PW = nt.Ik({
          paths: MT(nt.YO(nt.Yj()), {
            field: "paths",
            primitiveItems: !0
          }).optional().describe("Optional. An array of paths to files or directories to read linter errors for. You can use either relative paths in the workspace or absolute paths. If provided, returns diagnostics for the specified files/directories only. If not provided, returns diagnostics for all files in the workspace.")
        }).passthrough(),
        AW = (e, t, r) => {
          t = t ?? "latest";
          const n = e.get(gt.w4j),
            s = r?.fileOperationLockManager,
            o = "dsv3-1018" === t ? "read_lints" : "ReadLints";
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
          return Ar("READ_LINTS", {
            name: o,
            contextType: {
              type: "dynamic",
              conciseStaticContext: "Check for linter errors after substantive edits."
            },
            descriptionGenerator: e => i,
            parameters: PW,
            execute: $r(PW, async (e, t, r, o) => {
              const i = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const a = kW(i, (0, d.VI)(e.withName("readLintsExecute")), !1),
                  c = r;
                void 0 === c.offset && void 0 === c.limit || xW.info(a.ctx, "ReadLints called with offset or limit", {
                  offset: c.offset,
                  limit: c.limit,
                  paths: r.paths,
                  toolCallId: o.toolCallId
                });
                const l = new xH.u7({
                    paths: r.paths
                  }),
                  u = new xH.pP({
                    args: l,
                    result: void 0
                  }),
                  p = await t.executeToolCall(a.ctx, EW(u), o.toolCallId, async e => {
                    const t = [];
                    let i = 0;
                    const c = r.paths || [],
                      l = [];
                    let u = !1,
                      d = !1;
                    for (const r of c) {
                      const c = {
                        stack: [],
                        error: void 0,
                        hasError: !1
                      };
                      try {
                        kW(c, void 0 === s ? void 0 : await s.waitForLock(e, r), !1);
                        const p = new AbortController();
                        try {
                          const s = setTimeout(() => {
                            p.abort();
                          }, E(a.ctx));
                          let c;
                          try {
                            const t = new TF._B({
                              path: r,
                              toolCallId: o.toolCallId
                            });
                            c = await n.execute(e, t, {
                              execId: wr(`${o.toolCallId}-readlints-${r}`),
                              hookContextCollector: o.hookContextCollector
                            });
                          } finally {
                            clearTimeout(s);
                          }
                          if (p.signal.aborted) {
                            const e = `Failed to get diagnostics for ${r}: Request timed out after 10 seconds`;
                            l.push(e), u = !0, xW.error(a.ctx, "ReadLintsTool aborted", e);
                            continue;
                          }
                          if ("success" === c.result.case) {
                            const e = c.result.value,
                              r = e.diagnostics.filter(e => e.severity === TF.h_.ERROR || e.severity === TF.h_.WARNING).map(e => new xH.RY({
                                severity: e.severity,
                                range: new xH.L6({
                                  start: new kR.yX({
                                    line: e.range?.start?.line ?? 0,
                                    column: e.range?.start?.column ?? 0
                                  }),
                                  end: new kR.yX({
                                    line: e.range?.end?.line ?? 0,
                                    column: e.range?.end?.column ?? 0
                                  })
                                }),
                                message: e.message,
                                source: e.source,
                                code: e.code,
                                isStale: e.isStale ?? !1
                              }));
                            t.push(new xH.PR({
                              path: e.path,
                              diagnostics: r,
                              diagnosticsCount: r.length
                            })), i += r.length;
                          } else {
                            let e = `Failed to get diagnostics for ${r}: `;
                            switch (c.result.case) {
                              case "error":
                                e += c.result.value.error;
                                break;
                              case "rejected":
                                e += `Rejected - ${c.result.value.reason}`;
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
                            l.push(e), d = !0, xW.error(a.ctx, "ReadLintsTool error message", e);
                          }
                        } catch (e) {
                          let t = `Failed to get diagnostics for ${r}: `;
                          e instanceof Error && "AbortError" === e.name && p.signal.aborted ? (t += "Request timed out after 10 seconds", u = !0) : (t += e instanceof Error ? e.message : String(e), d = !0), l.push(t), xW.error(a.ctx, "ReadLintsTool error", e);
                        }
                      } catch (e) {
                        c.error = e, c.hasError = !0;
                      } finally {
                        IW(c);
                      }
                    }
                    if (t.length > 0) return CW(t, i);
                    if (l.length > 0) {
                      const e = l.join("; ");
                      if (u && !d) throw new Rr({
                        clientVisibleErrorMessage: e,
                        modelVisibleErrorMessage: e,
                        error: e
                      });
                      throw new Or(e);
                    }
                    if (0 === c.length) return CW([], 0);
                    throw new Or("No diagnostics found for the specified paths");
                  }, e => EW(new xH.pP({
                    ...u,
                    result: e
                  })), o.hookContextCollector);
                return p;
              } catch (e) {
                i.error = e, i.hasError = !0;
              } finally {
                IW(i);
              }
            }, EW(new xH.pP())),
            render: async (e, {
              result: r
            }, n) => {
              switch (r.case) {
                case "success":
                  {
                    const e = r.value;
                    if (0 === e.totalDiagnostics) return (0, l.hU)("No linter errors found.");
                    const n = [];
                    let s = !1;
                    const o = "dsv3-1018" !== t,
                      i = o ? "L" : "Line ";
                    for (const t of e.fileDiagnostics) if (t.diagnosticsCount > 0) {
                      n.push(`\n${t.path} (${t.diagnosticsCount} error${t.diagnosticsCount > 1 ? "s" : ""}):`);
                      for (const e of t.diagnostics) {
                        const t = e.severity === TF.h_.ERROR ? "ERROR" : e.severity === TF.h_.WARNING ? "WARNING" : e.severity === TF.h_.INFORMATION ? "INFO" : "HINT",
                          r = !0 === e.isStale && o ? ", stale" : "";
                        !0 === e.isStale && (s = !0), n.push(`  [${t}] ${i}${e.range?.start?.line ?? 0}:${e.range?.start?.column ?? 0} - ${e.message}${e.source ? ` (${e.source})` : ""}${r}`);
                      }
                    }
                    const a = (0, l.hU)(`Found ${e.totalDiagnostics} linter error${e.totalDiagnostics > 1 ? "s" : ""} in ${e.totalFiles} file${e.totalFiles > 1 ? "s" : ""}:${n.join("\n")}`);
                    return s && "dsv3-1018" !== t ? (0, l.QS)(a, 'Lints marked "stale" were computed on an older version of the file, and may be outdated.') : a;
                  }
                case "error":
                  return (0, l.hU)(`Error: ${r.value.errorMessage}`);
                case void 0:
                  return (0, l.hU)("Unknown error");
                default:
                  throw new Error(`Unhandled result case: ${r}`);
              }
            },
            serializeError: e => {
              const t = e instanceof Error ? e.message : String(e);
              return EW(new xH.pP({
                result: TW(t)
              }));
            }
          });
        };
      var JW = r(36584),
        RW = function (e, t, r) {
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
        BW = function (e) {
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
      const MW = nt.Ik({
          checkName: nt.Yj().min(1),
          detailsUrl: nt.Yj().optional(),
          tldr: nt.Yj().min(1),
          rootCause: nt.Yj().optional(),
          failingSignal: nt.Yj().optional(),
          suggestedNextStep: nt.Yj().optional(),
          diffRelation: nt.k5(["related", "unrelated", "unknown"]).optional(),
          diffRelationEvidence: nt.Yj().optional(),
          flakeAssessment: nt.k5(["likely", "unlikely", "unknown"]).optional(),
          flakeEvidence: nt.Yj().optional(),
          rerunAvailable: nt.zM().optional(),
          rerunEvidence: nt.Yj().optional(),
          recommendedAction: nt.k5(["fix", "rerun", "wait", "ignore", "ask", "investigate"]).optional(),
          recommendedActionEvidence: nt.Yj().optional(),
          confidence: nt.k5(["high", "medium", "low"]).optional()
        }),
        qW = nt.Ik({
          summary: nt.Yj().min(1),
          themes: nt.YO(nt.Yj()).optional(),
          recommendedAction: nt.k5(["fix", "rerun", "wait", "ignore", "ask", "investigate"]).optional(),
          recommendedActionEvidence: nt.Yj().optional(),
          checkKeys: nt.YO(nt.Yj()).optional()
        }),
        OW = nt.Ik({
          findings: nt.YO(MW).min(1).describe("One entry per failing CI check investigated. checkName and detailsUrl must match the check identity from the prompt verbatim."),
          overall: qW.optional().describe("Optional cross-check summary when multiple checks were investigated in one turn.")
        });
      function DW(e) {
        return new JW.v4({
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
      function NW(e) {
        return new ts.Dm_({
          tool: {
            case: "recordCiInvestigationFindingsToolCall",
            value: e
          }
        });
      }
      const UW = () => Ar("RECORD_CI_INVESTIGATION_FINDINGS", {
        name: "record_ci_investigation_findings",
        descriptionGenerator: () => "Record structured CI investigation results for the Checks panel after subagent investigation completes. Call once per investigation turn with one finding per failing check and an optional overall summary. Does not modify the repo or storage; findings are read from this tool call by the UI.",
        parameters: OW,
        execute: $r(OW, async (e, t, r, n) => {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = RW(s, (0, d.VI)(e.withName("recordCiInvestigationFindingsExecute")), !1),
              a = new JW.XR({
                findings: r.findings.map(DW),
                overall: r.overall ? (o = r.overall, new JW.dF({
                  summary: o.summary,
                  themes: o.themes ?? [],
                  recommendedAction: o.recommendedAction,
                  recommendedActionEvidence: o.recommendedActionEvidence,
                  checkKeys: o.checkKeys ?? []
                })) : void 0,
                toolCallId: n.toolCallId
              }),
              c = new JW.ge({
                args: a,
                result: void 0
              });
            return t.executeToolCall(i.ctx, NW(c), n.toolCallId, async () => new JW.Ro({
              result: {
                case: "success",
                value: new JW.LO({
                  message: "Recorded CI investigation findings for the Checks panel."
                })
              }
            }), e => NW(new JW.ge({
              ...c,
              result: e
            })));
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            BW(s);
          }
          var o;
        }, NW(new JW.ge())),
        render: async (e, t, r) => (0, l.hU)(function (e) {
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
          return NW(new JW.ge({
            result: new JW.Ro({
              result: {
                case: "error",
                value: new JW.Ag({
                  error: t
                })
              }
            })
          }));
        }
      });
      var FW = r(43081),
        $W = r(35133),
        LW = function (e, t, r) {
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
        jW = function (e) {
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
      function GW(e) {
        return new ts.Dm_({
          tool: {
            case: "searchConversationsToolCall",
            value: e
          }
        });
      }
      const zW = nt.Ik({
          query: nt.Yj().min(1).describe("One or two keywords, or a short exact phrase in quotes, to search for in conversation titles and visible user/assistant message text. Every unquoted keyword must match the same conversation; use separate searches for additional keywords."),
          limit: nt.ai().int().min(1).max(100).optional().describe("Maximum number of conversation results to return (1-100). Defaults to 20.")
        }),
        HW = {
          [FW.Zf.UNSPECIFIED]: "unknown",
          [FW.Zf.LOCAL]: "local",
          [FW.Zf.CLOUD_CACHE]: "cloud-cache"
        };
      function WW(e) {
        const t = 0 === e.hits.length ? ["No matching conversations found."] : [`Found ${e.hits.length} conversation${1 === e.hits.length ? "" : "s"}:`, ...e.hits.map((e, t) => function (e, t) {
          const r = e.updatedAtMs === BigInt(0) ? "unknown" : new Date(Number(e.updatedAtMs)).toISOString(),
            n = [`${t + 1}. [${HW[e.source] ?? "unknown"}] "${e.title}" (id: ${e.conversationId}, updated: ${r})`];
          return void 0 !== e.snippet && e.snippet.length > 0 && n.push(`   snippet: ${e.snippet}`), n.join("\n");
        }(e, t))];
        return e.truncated && t.push("Additional matches were omitted because the result limit was reached."), e.rebuilding && t.push("The conversation search index is rebuilding; results may be incomplete."), e.partial && t.push("Search stopped early; partial results were returned."), t.join("\n");
      }
      const KW = e => {
        const t = e.get(gt.ryB);
        return Ar("SEARCH_CONVERSATIONS", {
          name: "SearchConversations",
          descriptionGenerator: e => "Search a fast local index of the user's local conversations and cached cloud agent conversations. Every unquoted keyword must match the same conversation, so queries with many keywords often return no results; run several searches with 1–2 keywords each instead. Use quotes only for a short exact phrase. Returns conversation IDs, titles, and short snippets—not full transcripts. Some cloud agent conversations may not be searchable.",
          parameters: zW,
          execute: $r(zW, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = LW(o, (0, d.VI)(e.withName("searchConversationsExecute")), !1),
                a = new FW.$m({
                  query: n.query,
                  toolCallId: s.toolCallId,
                  limit: n.limit
                }),
                c = new $W.b({
                  args: a
                });
              return await r.executeToolCall(i.ctx, GW(c), s.toolCallId, async e => {
                const r = wr(s.toolCallId),
                  n = await t.execute(e, a, {
                    execId: r,
                    hookContextCollector: s.hookContextCollector
                  });
                switch (n.result.case) {
                  case "success":
                    return n;
                  case "error":
                    {
                      const e = n.result.value.error;
                      throw new Jr({
                        clientVisibleErrorMessage: e,
                        modelVisibleErrorMessage: e,
                        error: e
                      });
                    }
                  default:
                    throw new Error(`Unexpected result case: ${n.result.case}`);
                }
              }, e => GW(new $W.b({
                ...c,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              jW(o);
            }
          }, GW(new $W.b())),
          render: async (e, t, r) => (0, l.hU)(function (e) {
            switch (e.result.case) {
              case "success":
                return WW(e.result.value);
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
            const t = e instanceof Jr ? e.modelVisibleErrorMessage : "Conversation search failed";
            return GW(new $W.b({
              result: new FW.pT({
                result: {
                  case: "error",
                  value: new FW.w$({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var VW = r(48331),
        YW = r(81563);
      let ZW;
      async function QW(e, t, n) {
        return async function (e, t) {
          const {
              ChunkerRouter: n
            } = await (ZW ??= Promise.resolve().then(r.bind(r, 8051)).catch(e => {
              const t = new Or("Semantic search is unavailable because its native code chunker failed to load. Use other search tools.");
              throw t.cause = e, t;
            }), ZW),
            s = new n({
              maxSize: 1
            }),
            o = new Map();
          for (const t of e) try {
            const e = await s.parseFile(nK(t.relativeWorkspacePath) ?? "", Ss.basename(t.relativeWorkspacePath), t.contents);
            o.set(t.relativeWorkspacePath, e);
          } catch {}
          const i = new Map();
          for (const [e, t] of o) try {
            const r = t.chunk(40, 80),
              n = [];
            for (const e of r) {
              const t = e.content;
              if (!t || 0 === t.length) continue;
              const r = t[0].range,
                s = t[t.length - 1].range;
              n.push({
                startLine: r.start.line ?? 0,
                endLine: s.end.line ?? r.start.line ?? 0,
                startByte: r.start.byte ?? 0,
                endByte: s.end.byte ?? 0
              });
            }
            i.set(e, n);
          } catch {}
          const a = [];
          for (const e of t) {
            const t = e.codeBlock?.relativeWorkspacePath,
              r = e.codeBlock?.range;
            if (!t || !r || !o.has(t)) {
              a.push(e);
              continue;
            }
            const n = o.get(t),
              s = (i.get(t) ?? []).filter(e => {
                const t = e.startLine,
                  n = e.endLine,
                  s = r.startPosition?.line ?? 0;
                return t <= (r.endPosition?.line ?? 0) && n >= s;
              });
            if (0 === s.length) {
              a.push(e);
              continue;
            }
            const c = s.map(e => ({
                start: e.startByte,
                end: e.endByte
              })),
              l = tK(eK(n.compress(c, 2, 2)))[0],
              u = new Set(l.map(e => e.lineNumber)),
              d = eK(n.contextualize(c)),
              [p, m] = tK(d),
              h = rK(p.map(e => u.has(e.lineNumber) ? new R.d7({
                ...e,
                isSignature: !0
              }) : e));
            a.push({
              score: e.score,
              codeBlock: {
                ...e.codeBlock,
                range: m ?? e.codeBlock?.range,
                detailedLines: h,
                contents: h.map(e => e.text).join("\n")
              }
            });
          }
          return a;
        }(e, t);
      }
      function XW(e) {
        const t = e.positionedText.text.split("\n");
        let r = e.positionedText.range.start.line,
          n = e.positionedText.range.end.line,
          s = 0;
        for (let e = 0; e < t.length; e++) if (t[e].trim().length > 0) {
          s = e;
          break;
        }
        let o = t.length - 1;
        for (let e = t.length - 1; e >= 0; e--) if (t[e].trim().length > 0) {
          o = e;
          break;
        }
        if (s > o) return {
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
        const i = t.slice(s, o + 1),
          a = i.join("\n");
        r += s, n = r + (i.length - 1);
        let c = 0;
        for (let e = 0; e < s; e++) c += t[e].length + 1;
        let l = 0;
        for (let e = o + 1; e < t.length; e++) l += t[e].length + (e < t.length - 1 ? 1 : 0);
        const u = s > 0 ? 0 : e.positionedText.range.start.column,
          d = (i[i.length - 1] ?? "").length;
        return {
          ...e,
          positionedText: {
            range: {
              start: {
                line: r,
                column: u,
                byte: (e.positionedText.range.start.byte ?? 0) + c
              },
              end: {
                line: n,
                column: d,
                byte: (e.positionedText.range.end.byte ?? 0) - l
              }
            },
            text: a
          }
        };
      }
      function eK(e) {
        const t = e.elements.map(e => "context" in e && e.context ? {
          ...e,
          context: XW(e.context)
        } : e);
        return {
          render: () => e.render(),
          get elements() {
            return t;
          }
        };
      }
      function tK(e) {
        if (0 === e.elements.length) return [[], void 0];
        const t = new Map();
        let r = 1 / 0,
          n = -1 / 0,
          s = 1 / 0,
          o = -1 / 0;
        for (const i of e.elements) {
          if ("ellipsis" === i.elementType) continue;
          let e;
          if ("text" in i && i.text ? e = i.text : "context" in i && i.context && (e = i.context.positionedText), !e) continue;
          const {
            text: a,
            range: {
              start: c,
              end: l
            }
          } = e;
          if ((c.line < r || c.line === r && c.column < s) && (r = c.line, s = c.column), (l.line > n || l.line === n && l.column > o) && (n = l.line, o = l.column), c.line === l.line) {
            const e = t.get(c.line + 1) || [];
            e.push({
              column: c.column,
              text: a
            }), t.set(c.line + 1, e);
          } else {
            const e = a.split("\n");
            for (let r = 0; r < e.length; r++) {
              const n = c.line + 1 + r,
                s = e[r],
                o = t.get(n) || [],
                i = 0 === r ? c.column : 0;
              o.push({
                column: i,
                text: s
              }), t.set(n, o);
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
            column: s
          },
          endPosition: {
            line: n,
            column: o
          }
        })];
      }
      function rK(e) {
        const t = [];
        for (let r = 0; r < e.length;) {
          const n = e[r];
          if (!n.isSignature) {
            t.push(n), r += 1;
            continue;
          }
          const s = r;
          let o = r;
          for (; o + 1 < e.length && e[o + 1].isSignature && e[o + 1].lineNumber === e[o].lineNumber + 1;) o += 1;
          const i = s > 0 ? e[s - 1] : void 0,
            a = o + 1 < e.length ? e[o + 1] : void 0,
            c = void 0 !== i && !i.isSignature,
            l = void 0 !== a && !a.isSignature;
          if (c || l) for (let r = s; r <= o; r++) t.push(e[r]);
          r = o + 1;
        }
        const r = t.findIndex(e => e.text.length > 0);
        let n = -1;
        for (let e = t.length - 1; e >= 0; e--) if (t[e].text.length > 0) {
          n = e;
          break;
        }
        return -1 !== r && -1 !== n ? t.slice(r, n + 1) : t;
      }
      function nK(e) {
        const t = Ss.extname(e).replace(/^\./, "");
        return t.length > 0 ? t : void 0;
      }
      const sK = "aes-256-ctr",
        oK = /([{}/\\.,])/;
      class iK {
        constructor(e) {
          this.masterKeyRaw = e;
          const t = Buffer.from(e, "base64url"),
            {
              macKey: r,
              encKey: n
            } = function (e) {
              return {
                macKey: J.createHash("sha256").update(e).update(Buffer.from([0])).digest(),
                encKey: J.createHash("sha256").update(e).update(Buffer.from([1])).digest()
              };
            }(t);
          this.macKey = r, this.encKey = n;
        }
        exportKey() {
          return this.masterKeyRaw;
        }
        encrypt(e) {
          const t = J.createHmac("sha256", this.macKey);
          t.update(e);
          const r = t.digest().subarray(0, 6),
            n = Buffer.concat([r, Buffer.alloc(10)]),
            s = J.createCipheriv(sK, this.encKey, n);
          let o = s.update(function (e) {
            const t = (4 - e.length % 4) % 4;
            return e + "\0".repeat(t);
          }(e), "utf8", "base64url");
          return o += s.final("base64url"), Buffer.concat([r, Buffer.from(o, "base64url")]).toString("base64url");
        }
        decrypt(e) {
          const t = Buffer.from(e, "base64url"),
            r = t.subarray(0, 6),
            n = Buffer.concat([r, Buffer.alloc(10)]),
            s = t.subarray(6).toString("base64url"),
            o = J.createDecipheriv(sK, this.encKey, n);
          let i = o.update(s, "base64url", "utf8");
          return i += o.final("utf8"), i.replace(new RegExp("\0+$"), "");
        }
      }
      class aK {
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
      function cK(e, t, r) {
        const n = [],
          s = new Set();
        for (const e of t) for (const t of e.detailedLines ?? []) Number.isInteger(t.lineNumber) && !s.has(t.lineNumber) && (n.push({
          ...t
        }), s.add(t.lineNumber));
        const o = function (e, t) {
            if (e.length <= 1) return e;
            const r = [];
            for (let n = 0; n < e.length; n++) if (r.push(e[n]), n < e.length - 1) {
              const s = e[n].lineNumber ?? 0,
                o = e[n + 1].lineNumber ?? 0;
              if (o > s + 1) {
                const i = s + 1,
                  a = o - 1;
                let c = "...";
                !1 === t.enableLineNumbers && (c = i === a ? `... (line ${i} omitted)` : `... (lines ${i}-${a} omitted)`), r.push({
                  lineNumber: s + .5,
                  text: c,
                  isSignature: e[n].isSignature
                });
              }
            }
            return r;
          }(n.sort((e, t) => (e.lineNumber ?? 0) - (t.lineNumber ?? 0)), r),
          i = n.at(0)?.lineNumber ?? t.at(0)?.range?.startPosition?.line ?? 0,
          a = n.at(-1)?.lineNumber ?? t.at(-1)?.range?.endPosition?.line ?? 0;
        return lo({
          formattingOptions: r,
          content: o.length > 0 ? o.map(e => e.text).join("\n") : t.map(e => e.contents || "").join("\n"),
          filePath: e,
          startLineNumber: i,
          isFullFile: !1,
          tag: "search_result",
          detailedLines: o,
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