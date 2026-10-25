const Ize = (e, t = "latest") => {
          const r = e.get(GW.u8v),
            n = "dsv3-1018" === t ? "glob_file_search" : "Glob",
            o = function (e) {
              switch (e) {
                case "dsv3-1018":
                  return Tze;
                case "cursor-0226":
                case "dsv3-1205":
                case "latest":
                case "gpt5-codex":
                case "codex-cloud":
                case "haiku":
                  return kze;
                default:
                  throw new Error(`Unhandled version: ${e}`);
              }
            }(t);
          return OY("GLOB", {
            name: n,
            descriptionGenerator: e => "\nTool to search for files matching a glob pattern\n\n- Works fast with codebases of any size\n- Returns matching file paths sorted by modification time\n- Use this tool when you need to find files by name patterns\n- You have the capability to call multiple tools in a single response. It is always better to speculatively perform multiple searches that are potentially useful as a batch.\n",
            parameters: o,
            execute: zY(o, async (e, t, n, o) => {
              const s = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const i = bze(s, (0, ph.VI)(e.withName("globExecute")), !1),
                  a = function (e) {
                    let t = e.replace(/\\/g, "/");
                    return t.startsWith("/") && (t = t.substring(1)), t.endsWith("/") && (t = t.substring(0, t.length - 1)), t.startsWith("**/") || (t = `**/${t}`), t;
                  }(n.glob_pattern);
                if ("**/" === a) {
                  const e = 'glob_pattern is empty. Pass "*" to match every file.';
                  throw new FY(cY.INVALID_ARGS, {
                    clientVisibleErrorMessage: e,
                    modelVisibleErrorMessage: e,
                    error: e
                  });
                }
                L0(i.ctx, n.target_directory, "glob");
                const l = new _E.Qj({
                    path: n.target_directory,
                    glob: a,
                    outputMode: "files_with_matches",
                    toolCallId: o.toolCallId
                  }),
                  c = new NT.kt({
                    targetDirectory: n.target_directory,
                    globPattern: n.glob_pattern
                  }),
                  u = new NT.FM({
                    args: c,
                    result: void 0
                  }),
                  d = await t.executeToolCall(i.ctx, xze(u), o.toolCallId, async e => {
                    const t = _Y(o.toolCallId);
                    let n = await r.execute(e, l, {
                      execId: t,
                      hookContextCollector: o.hookContextCollector
                    });
                    if ("error" === n.result.case && vze(n.result.value.error)) {
                      const t = await r.execute(e, new _E.Qj({
                        ...l,
                        pattern: "."
                      }), {
                        execId: _Y(`${o.toolCallId}:empty-pattern-fallback`),
                        hookContextCollector: o.hookContextCollector
                      });
                      Sze.increment(e, 1, {
                        outcome: "success" === t.result.case ? "success" : "error"
                      }), "success" === t.result.case && (n = t);
                    }
                    switch (n.result.case) {
                      case "success":
                        return n;
                      case "error":
                        throw wze(n.result.value.error);
                      default:
                        throw new Error(`Unexpected result case: ${n.result.case}`);
                    }
                  }, e => xze(new NT.FM({
                    ...u,
                    result: Cze(e)
                  })), o.hookContextCollector);
                return Cze(d);
              } catch (e) {
                s.error = e, s.hasError = !0;
              } finally {
                _ze(s);
              }
            }, xze(new NT.FM())),
            render: async (e, t, r) => $c(function (e, t) {
              if ("error" === e.result.case) return IY(e.result.value.error, Eze, !0).output;
              if ("success" !== e.result.case) return "glob_file_search didn't return the result";
              const r = e.result.value;
              let n = "";
              const o = "." === t.replace(/\/$/, "") ? r.files.map(e => e.replace(/^\.\//, "")) : r.files;
              let s = !0;
              if (0 === o.length) n += `Result of search in '${t}': 0 files found\n`;else {
                n += `Result of search in '${t}'`, !0 !== r.ripgrepTruncated && (n += ` (total ${r.totalFiles} file${1 === r.totalFiles ? "" : "s"})`), n += ":\n";
                const e = Eze;
                for (let t = 0; t < o.length; t++) {
                  const i = o[t];
                  if (n.length + i.length > e) {
                    const e = Math.max(0, r.totalFiles - t);
                    r.ripgrepTruncated ? n += `... at least ${e} more files ... (Do a more specific search if needed)\n` : n += `... ${e} more files ... (Do a more specific search if needed)\n`, s = !1;
                    break;
                  }
                  n += `- ${i}\n`;
                }
              }
              return s && o.length > 0 && (!0 === r.ripgrepTruncated || !0 === r.clientTruncated) && (n += function (e, t) {
                const r = `${e} file${1 === e ? "" : "s"}`;
                return `[Results truncated.${e > 0 ? ` ${t ? `At least ${r}` : r} in total.` : ""} Narrow the search with a more specific target_directory or glob_pattern.]\n`;
              }(r.totalFiles, !0 === r.ripgrepTruncated)), n;
            }(t, "success" === t.result.case && t.result.value.path || ".")),
            serializeError: e => {
              const t = IY(e instanceof Error ? e.message : String(e), Eze, !0).output;
              return xze(new NT.FM({
                result: new NT.g1({
                  result: {
                    case: "error",
                    value: new NT.NU({
                      error: t
                    })
                  }
                })
              }));
            }
          });
        },
        Aze = ["active", "complete"],
        Pze = {
          active: YT.O4.ACTIVE,
          complete: YT.O4.COMPLETE
        },
        Mze = new Map(Aze.map(e => [Pze[e], e])),
        Rze = ys.Ik({
          objective: ys.Yj().trim().min(1)
        }),
        Oze = ys.Ik({
          status: ys.k5(Aze)
        });
      function Dze(e, t) {
        const r = Mze.get(e) ?? "unknown";
        if (e !== YT.O4.COMPLETE || void 0 === t?.activeDurationMs) return `Goal is now ${r}`;
        const n = function (e) {
          const t = Math.max(0, Math.floor(e / 1e3)),
            r = Math.floor(t / 3600),
            n = Math.floor(t % 3600 / 60),
            o = t % 60;
          return r > 0 ? `${r}h ${n}m ${o}s` : n > 0 ? `${n}m ${o}s` : `${o}s`;
        }(vke(t, Date.now()));
        return `Goal is now ${r}. Report total runtime to the user: ${n}`;
      }
      function Nze(e, t) {
        const r = (0, Ah.createHash)("sha256").update(e).update("\0").update(t).digest("hex");
        return `${r.slice(0, 8)}-${r.slice(8, 12)}-5${r.slice(13, 16)}-${(3 & Number.parseInt(r[16], 16) | 8).toString(16)}${r.slice(17, 20)}-${r.slice(20, 32)}`;
      }
      function Fze(e) {
        return new X.Dm_({
          tool: {
            case: "createGoalToolCall",
            value: e
          }
        });
      }
      function Lze(e) {
        return new X.Dm_({
          tool: {
            case: "updateGoalToolCall",
            value: e
          }
        });
      }
      function Uze(e, t = {}) {
        const {
          generateGoalId: r = Nze,
          agentSessionId: n
        } = t;
        return {
          createGoalTool: OY("CREATE_GOAL", {
            name: "CreateGoal",
            descriptionGenerator: () => "Create a long-running goal. Only use this tool when explicitly requested by the user; NEVER use this tool for ordinary tasks.",
            parameters: Rze,
            execute: zY(Rze, async (t, o, s, i) => {
              const a = em(t);
              if (!a) throw new Error("CreateGoal requires a conversation ID");
              const l = r(a, i.toolCallId);
              if (!ys.Yj().uuid().safeParse(l).success) throw new Error("CreateGoal generated an invalid goal ID");
              const c = new YT.L4(s),
                u = new YT.GS({
                  args: c
                });
              return o.executeToolCall(t, Fze(u), i.toolCallId, async () => {
                const r = e.goalState;
                return void 0 !== r && r.goalId === l && xke(r, {
                  conversationId: a,
                  agentSessionId: n
                }) || (e.setGoalState(new X.dDN({
                  conversationId: a,
                  goalId: l,
                  objective: s.objective,
                  status: YT.O4.ACTIVE,
                  agentSessionId: n,
                  ...wke(void 0, Date.now())
                })), function (e) {
                  tOe.increment(e);
                }(t)), new YT.dl({
                  result: {
                    case: "success",
                    value: new YT.XV()
                  }
                });
              }, e => Fze(new YT.GS({
                ...u,
                result: e
              })));
            }, Fze(new YT.GS())),
            render: async (e, t, r) => {
              switch (t.result.case) {
                case "success":
                  return $c("Goal created");
                case "error":
                  return $c(`Error creating goal: ${t.result.value.error}`);
                case void 0:
                  return $c("CreateGoal returned no result");
                default:
                  {
                    const e = t.result;
                    throw new Error(`Unhandled CreateGoal result: ${String(e)}`);
                  }
              }
            },
            serializeError: e => Fze(new YT.GS({
              result: new YT.dl({
                result: {
                  case: "error",
                  value: new YT.uQ({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              })
            }))
          }),
          updateGoalTool: OY("UPDATE_GOAL", {
            name: "UpdateGoal",
            descriptionGenerator: () => "Update the existing goal's status. Set status to `complete` only when the objective has actually been achieved and no required work remains, unless the user explicitly requests to stop the goal. You cannot use this tool to pause a goal; that is controlled by the user. However, if the user paused and asks you to resume, you can set it to `active`.",
            parameters: Oze,
            execute: zY(Oze, async (t, r, n, o) => {
              if (!em(t)) throw new Error("UpdateGoal requires a conversation ID");
              const s = new YT._F({
                  status: Pze[n.status]
                }),
                i = new YT.Ll({
                  args: s
                });
              return r.executeToolCall(t, Lze(i), o.toolCallId, async () => {
                const r = e.goalState;
                if (void 0 === r) throw new Error("UpdateGoal requires an existing goal");
                const o = Pze[n.status],
                  s = r.clone();
                return s.status = o, "active" === n.status ? (s.idleContinuationsWithoutToolCalls = 0, r.status !== YT.O4.ACTIVE && Object.assign(s, wke(s, Date.now()))) : r.status === YT.O4.ACTIVE && Object.assign(s, bke(s, Date.now())), e.setGoalState(s), o === YT.O4.COMPLETE && r.status === YT.O4.ACTIVE && sOe(t, {
                  status: "complete",
                  reason: "model",
                  continuationCount: r.continuationCount
                }), new YT.KD({
                  result: {
                    case: "success",
                    value: new YT.ar({
                      status: o
                    })
                  }
                });
              }, e => Lze(new YT.Ll({
                ...i,
                result: e
              })));
            }, Lze(new YT.Ll())),
            render: async (t, r, n) => {
              switch (r.result.case) {
                case "success":
                  return $c(Dze(r.result.value.status, e.goalState));
                case "error":
                  return $c(`Error updating goal: ${r.result.value.error}`);
                case void 0:
                  return $c("UpdateGoal returned no result");
                default:
                  {
                    const e = r.result;
                    throw new Error(`Unhandled UpdateGoal result: ${String(e)}`);
                  }
              }
            },
            serializeError: e => Lze(new YT.Ll({
              result: new YT.KD({
                result: {
                  case: "error",
                  value: new YT.uQ({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              })
            }))
          })
        };
      }
      function Bze(e, t) {
        return e.pattern === t.pattern && e.path === t.path && e.glob === t.glob && (e.outputMode ?? "content") === (t.outputMode ?? "content") && e.type === t.type && e.caseInsensitive === t.caseInsensitive && e.multiline === t.multiline && e.contextBefore === t.contextBefore && e.contextAfter === t.contextAfter && e.context === t.context && e.sort === t.sort && e.sortAscending === t.sortAscending;
      }
      class $ze {
        constructor(e = 5) {
          this.entries = [], this.capacity = e;
        }
        get(e) {
          const t = this.entries.findIndex(t => Bze(t.args, e));
          if (-1 === t) return;
          const [r] = this.entries.splice(t, 1);
          return this.entries.unshift(r), r.result;
        }
        set(e, t) {
          const r = this.entries.findIndex(t => Bze(t.args, e));
          -1 !== r ? this.entries.splice(r, 1) : this.entries.length >= this.capacity && this.entries.pop(), this.entries.unshift({
            args: e,
            result: t
          });
        }
        clear() {
          this.entries = [];
        }
        get size() {
          return this.entries.length;
        }
      }
      function qze(e, t) {
        const r = e.join("\n"),
          n = r.trim();
        if (void 0 === t || n.length <= t) return {
          content: n,
          truncated: !1,
          keptLines: e.length
        };
        const o = n.substring(0, t),
          s = o.lastIndexOf("\n");
        if (-1 === s) return {
          content: "... [First line would be too large to fit within character budget] ...",
          truncated: !0,
          keptLines: 0
        };
        const i = r.length - r.trimStart().length + s;
        return {
          content: o.substring(0, s).trim(),
          truncated: !0,
          keptLines: r.slice(0, i).split("\n").length
        };
      }
      function jze(e) {
        const t = function (e) {
            const t = e.offsetApplied ?? 0,
              r = t + e.returned,
              n = void 0 === e.headLimitApplied || e.returned < e.headLimitApplied;
            return {
              offset: t,
              end: r,
              reachedEnd: n,
              cutBeforeEnd: e.ripgrepTruncated || n && (e.clientTruncated || r < e.total)
            };
          }(e),
          r = function (e, t) {
            const r = !t.reachedEnd && (t.end < e.total || e.clientTruncated || e.ripgrepTruncated),
              n = e.shown > 0 && (e.shown < e.returned || r);
            if (!n) {
              const r = e.charTruncated && e.shown < e.returned;
              return t.cutBeforeEnd || r ? "Narrow the search to see the rest." : void 0;
            }
            if (!e.singleWorkspace) return "Set path to one workspace to page through it, or narrow the search.";
            const o = t.offset + e.shown;
            if (t.cutBeforeEnd && t.reachedEnd) return `Use offset=${o} to see more of the first ${t.end}, or narrow the search to see the rest.`;
            return `Use offset=${o} to see more, or narrow the search.`;
          }(e, t);
        if (void 0 === r) return "";
        return `\n[${e.charTruncated || t.cutBeforeEnd ? "Results truncated. " : ""}Showing ${function (e, t) {
          if (0 === e.shown) return "none";
          return 0 === t ? `${e.shown}` : `${t + 1}-${t + e.shown}`;
        }(e, t.offset)} of ${function (e, t) {
          const r = Math.max(e.total, t.end),
            n = e.ripgrepTruncated || e.clientTruncated && (!t.reachedEnd || e.total <= t.end);
          return `${n ? "at least " : ""}${r} ${e.unit}${1 === r ? "" : "s"}`;
        }(e, t)}. ${r}]`;
      }
      function Jze(e, t, r) {
        const n = e.offsetApplied ?? 0;
        if (0 === n || 0 === t) return r;
        return e.clientTruncated || e.ripgrepTruncated || n < t ? `No more results at offset=${n}. Narrow the search to see the rest.` : `No more results at offset=${n}.`;
      }
      function zze(e, t, r) {
        const {
          charBudget: n,
          singleWorkspace: o
        } = r;
        switch (t) {
          case "content":
            {
              if ("content" !== e.result.case) return "Unknown output mode";
              const t = e.result.value;
              return 0 === t.matches.length ? Jze(t, t.totalMatchedLines, "No matches found") : function (e, t) {
                const {
                  charBudget: r,
                  singleWorkspace: n
                } = t;
                if (0 === e.matches.length) return "No matches found";
                const o = [],
                  s = [],
                  i = e.matches.some(e => e.matches.some(e => e.isContextLine));
                for (const t of e.matches) {
                  let e;
                  o.push(t.file), s.push(!1);
                  for (const r of t.matches) {
                    i && void 0 !== e && r.lineNumber - e > 1 && (o.push("  --"), s.push(!1)), e = r.lineNumber;
                    const t = r.isContextLine ? "-" : ":";
                    o.push(`  ${r.lineNumber}${t}${r.content}`), s.push(!r.isContextLine);
                  }
                  o.push(""), s.push(!1);
                }
                const {
                  content: a,
                  truncated: l,
                  keptLines: c
                } = qze(o, r);
                return a + jze({
                  headLimitApplied: e.headLimitApplied,
                  offsetApplied: e.offsetApplied,
                  charTruncated: l,
                  clientTruncated: !0 === e.clientTruncated,
                  ripgrepTruncated: !0 === e.ripgrepTruncated,
                  shown: s.slice(0, c).filter(Boolean).length,
                  returned: s.filter(Boolean).length,
                  total: e.totalMatchedLines,
                  unit: "matching line",
                  singleWorkspace: n
                });
              }(t, {
                charBudget: n,
                singleWorkspace: o
              });
            }
          case "files_with_matches":
            {
              if ("files" !== e.result.case) return "Unknown output mode";
              const t = e.result.value;
              return 0 === t.files.length ? Jze(t, t.totalFiles, "No files with matches found") : function (e, t) {
                const {
                  charBudget: r,
                  singleWorkspace: n
                } = t;
                if (0 === e.files.length) return "No matches found";
                const o = e.files,
                  {
                    content: s,
                    truncated: i,
                    keptLines: a
                  } = qze(o, r);
                return s + jze({
                  headLimitApplied: e.headLimitApplied,
                  offsetApplied: e.offsetApplied,
                  charTruncated: i,
                  clientTruncated: !0 === e.clientTruncated,
                  ripgrepTruncated: !0 === e.ripgrepTruncated,
                  shown: a,
                  returned: o.length,
                  total: e.totalFiles,
                  unit: "file",
                  singleWorkspace: n
                });
              }(t, {
                charBudget: n,
                singleWorkspace: o
              });
            }
          case "count":
            {
              if ("count" !== e.result.case) return "Unknown output mode";
              const t = e.result.value;
              return 0 === t.counts.length ? Jze(t, t.totalFiles, "No matches found") : function (e, t) {
                const {
                  charBudget: r,
                  singleWorkspace: n
                } = t;
                if (0 === e.counts.length) return "No matches found";
                const o = e.counts.map(e => `${e.file}:${e.count}`),
                  {
                    content: s,
                    truncated: i,
                    keptLines: a
                  } = qze(o, r);
                return s + jze({
                  headLimitApplied: e.headLimitApplied,
                  offsetApplied: e.offsetApplied,
                  charTruncated: i,
                  clientTruncated: !0 === e.clientTruncated,
                  ripgrepTruncated: !0 === e.ripgrepTruncated,
                  shown: a,
                  returned: o.length,
                  total: e.totalFiles,
                  unit: "file",
                  singleWorkspace: n
                });
              }(t, {
                charBudget: n,
                singleWorkspace: o
              });
            }
          default:
            return "Unknown output mode";
        }
      }
      function Hze(e, t) {
        switch (t) {
          case "content":
            return "content" === e.result.case && 0 === e.result.value.matches.length;
          case "files_with_matches":
            return "files" === e.result.case && 0 === e.result.value.files.length;
          case "count":
            return "count" === e.result.case && 0 === e.result.value.counts.length;
          default:
            return !1;
        }
      }
      const Wze = e => {
        if ("error" === e.result.case) {
          return `Error running tool: ${IY(e.result.value.error, 15e3, !0).output}`;
        }
        if ("success" !== e.result.case) return "No results found.";
        const t = e.result.value;
        let r = "";
        const n = Object.entries(t.workspaceResults);
        if (0 === n.length) return "No results found.";
        if (n.length > 1) {
          const e = n.every(([, e]) => Hze(e, t.outputMode));
          if (e) {
            const e = "files_with_matches" === t.outputMode ? "No files with matches found" : "No matches found",
              r = n.map(([, e]) => zze(e, t.outputMode, {
                pattern: t.pattern,
                path: t.path,
                singleWorkspace: !1
              })).find(t => t !== e);
            return r ?? e;
          }
        }
        return r += function (e, t, r) {
          const n = e.map(([, e]) => t(e, Number.MAX_SAFE_INTEGER)).map(e => e.length),
            o = n.length > 0 ? Math.max(...n) : 0;
          let s = o;
          if (n.reduce((e, t) => e + t, 0) > r) {
            let e = 0,
              t = o;
            for (; e < t;) {
              const o = Math.floor((e + t + 1) / 2);
              let s = 0;
              for (let e = 0; e < n.length && (s += Math.min(n[e], o), !(s > r)); e++);
              s <= r ? e = o : t = o - 1;
            }
            s = e;
          }
          let i = "";
          for (let r = 0; r < e.length; r++) {
            const [n, o] = e[r];
            i += `<workspace_result workspace_path="${n}">\n${t(o, s)}\n</workspace_result>\n`;
          }
          return i;
        }(n, (e, r) => zze(e, t.outputMode, {
          pattern: t.pattern,
          path: t.path,
          charBudget: r,
          singleWorkspace: n.filter(([, e]) => !Hze(e, t.outputMode)).length <= 1
        }), 15e3), r.trim();
      };
      function Gze(e, t, r) {
        if ("success" !== e.result.case) return e;
        if (0 === t && void 0 === r) return e;
        const n = e.result.value,
          o = e => function (e, t, r) {
            switch (e.result.case) {
              case "content":
                return new _E.vD({
                  result: {
                    case: "content",
                    value: Vze(e.result.value, t, r)
                  }
                });
              case "files":
                return new _E.vD({
                  result: {
                    case: "files",
                    value: Kze(e.result.value, t, r)
                  }
                });
              case "count":
                return new _E.vD({
                  result: {
                    case: "count",
                    value: Zze(e.result.value, t, r)
                  }
                });
              default:
                return e;
            }
          }(e, t, r),
          s = {};
        for (const [e, t] of Object.entries(n.workspaceResults)) s[e] = o(t);
        return new _E.Ud({
          result: {
            case: "success",
            value: new _E._0({
              pattern: n.pattern,
              path: n.path,
              outputMode: n.outputMode,
              workspaceResults: s,
              activeEditorResult: n.activeEditorResult ? o(n.activeEditorResult) : void 0
            })
          }
        });
      }
      function Yze(e, t, r) {
        const n = Math.min(t, e.length),
          o = void 0 !== r ? Math.min(n + r, e.length) : e.length;
        return {
          items: e.slice(n, o),
          truncated: void 0 !== r && n + r < e.length
        };
      }
      function Vze(e, t, r) {
        const n = r ?? 1 / 0;
        let o = 0,
          s = 0,
          i = !1;
        const a = [];
        for (const r of e.matches) {
          if (i) break;
          const e = [];
          let l = [];
          for (const a of r.matches) if (a.isContextLine) e.length > 0 ? e.push(a) : l.push(a);else if (o < t) o++, l = [];else {
            if (s >= n) {
              i = !0;
              break;
            }
            e.push(...l), l = [], e.push(a), s++;
          }
          e.length > 0 && a.push(new _E.uI({
            file: r.file,
            matches: e
          }));
        }
        return new _E.Zp({
          matches: a,
          totalLines: e.totalLines,
          totalMatchedLines: e.totalMatchedLines,
          clientTruncated: e.clientTruncated || i,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: r,
          offsetApplied: t > 0 ? t : void 0
        });
      }
      function Kze(e, t, r) {
        const {
          items: n,
          truncated: o
        } = Yze(e.files, t, r);
        return new _E.T7({
          files: n,
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated || o,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: r,
          offsetApplied: t > 0 ? t : void 0
        });
      }
      function Zze(e, t, r) {
        const {
          items: n,
          truncated: o
        } = Yze(e.counts, t, r);
        return new _E.xA({
          counts: n.map(e => new _E.sS({
            file: e.file,
            count: e.count
          })),
          totalFiles: e.totalFiles,
          totalMatches: e.totalMatches,
          clientTruncated: e.clientTruncated || o,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: r,
          offsetApplied: t > 0 ? t : void 0
        });
      }
      var Xze = function (e, t, r) {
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
        Qze = function (e) {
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
      const eHe = (0, dt.h)("tools/grep"),
        tHe = new Set(["**/*", "**/**"]);
      function rHe(e) {
        return new FY(cY.INVALID_ARGS, {
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e,
          error: e
        });
      }
      function nHe(e) {
        return new X.Dm_({
          tool: {
            case: "grepToolCall",
            value: e
          }
        });
      }
      const oHe = new Map([["true", "true"], ["yes", "true"], ["1", "true"], [1, "true"], ["false", "false"], ["no", "false"], ["0", "false"], [0, "false"]]);
      function sHe(e) {
        if (null === e) return !1;
        return VOe(oHe.get("string" == typeof e ? e.trim().toLowerCase() : e) ?? e);
      }
      function iHe(e, t) {
        if (void 0 !== e) return Math.min(Math.max(t(e), 0), 2147483647);
      }