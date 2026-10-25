const xz = (e, t = "latest") => {
          const r = e.get(gt.u8v),
            n = "dsv3-1018" === t ? "glob_file_search" : "Glob",
            s = function (e) {
              switch (e) {
                case "dsv3-1018":
                  return Sz;
                case "cursor-0226":
                case "dsv3-1205":
                case "latest":
                case "gpt5-codex":
                case "codex-cloud":
                case "haiku":
                  return bz;
                default:
                  throw new Error(`Unhandled version: ${e}`);
              }
            }(t);
          return Ar("GLOB", {
            name: n,
            descriptionGenerator: e => "\nTool to search for files matching a glob pattern\n\n- Works fast with codebases of any size\n- Returns matching file paths sorted by modification time\n- Use this tool when you need to find files by name patterns\n- You have the capability to call multiple tools in a single response. It is always better to speculatively perform multiple searches that are potentially useful as a batch.\n",
            parameters: s,
            execute: $r(s, async (e, t, n, s) => {
              const o = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const i = yz(o, (0, d.VI)(e.withName("globExecute")), !1),
                  a = function (e) {
                    let t = e.replace(/\\/g, "/");
                    return t.startsWith("/") && (t = t.substring(1)), t.endsWith("/") && (t = t.substring(0, t.length - 1)), t.startsWith("**/") || (t = `**/${t}`), t;
                  }(n.glob_pattern);
                if ("**/" === a) {
                  const e = 'glob_pattern is empty. Pass "*" to match every file.';
                  throw new Br(ir.INVALID_ARGS, {
                    clientVisibleErrorMessage: e,
                    modelVisibleErrorMessage: e,
                    error: e
                  });
                }
                hc(i.ctx, n.target_directory, "glob");
                const c = new mz.Qj({
                    path: n.target_directory,
                    glob: a,
                    outputMode: "files_with_matches",
                    toolCallId: s.toolCallId
                  }),
                  l = new pz.kt({
                    targetDirectory: n.target_directory,
                    globPattern: n.glob_pattern
                  }),
                  u = new pz.FM({
                    args: l,
                    result: void 0
                  }),
                  p = await t.executeToolCall(i.ctx, _z(u), s.toolCallId, async e => {
                    const t = wr(s.toolCallId);
                    let n = await r.execute(e, c, {
                      execId: t,
                      hookContextCollector: s.hookContextCollector
                    });
                    if ("error" === n.result.case && fz(n.result.value.error)) {
                      const t = await r.execute(e, new mz.Qj({
                        ...c,
                        pattern: "."
                      }), {
                        execId: wr(`${s.toolCallId}:empty-pattern-fallback`),
                        hookContextCollector: s.hookContextCollector
                      });
                      vz.increment(e, 1, {
                        outcome: "success" === t.result.case ? "success" : "error"
                      }), "success" === t.result.case && (n = t);
                    }
                    switch (n.result.case) {
                      case "success":
                        return n;
                      case "error":
                        throw gz(n.result.value.error);
                      default:
                        throw new Error(`Unexpected result case: ${n.result.case}`);
                    }
                  }, e => _z(new pz.FM({
                    ...u,
                    result: Iz(e)
                  })), s.hookContextCollector);
                return Iz(p);
              } catch (e) {
                o.error = e, o.hasError = !0;
              } finally {
                wz(o);
              }
            }, _z(new pz.FM())),
            render: async (e, t, r) => {
              const n = "success" === t.result.case && t.result.value.path || ".";
              return (0, l.hU)(function (e, t) {
                if ("error" === e.result.case) return xr(e.result.value.error, kz, !0).output;
                if ("success" !== e.result.case) return "glob_file_search didn't return the result";
                const r = e.result.value;
                let n = "";
                const s = "." === t.replace(/\/$/, "") ? r.files.map(e => e.replace(/^\.\//, "")) : r.files;
                let o = !0;
                if (0 === s.length) n += `Result of search in '${t}': 0 files found\n`;else {
                  n += `Result of search in '${t}'`, !0 !== r.ripgrepTruncated && (n += ` (total ${r.totalFiles} file${1 === r.totalFiles ? "" : "s"})`), n += ":\n";
                  const e = kz;
                  for (let t = 0; t < s.length; t++) {
                    const i = s[t];
                    if (n.length + i.length > e) {
                      const e = Math.max(0, r.totalFiles - t);
                      r.ripgrepTruncated ? n += `... at least ${e} more files ... (Do a more specific search if needed)\n` : n += `... ${e} more files ... (Do a more specific search if needed)\n`, o = !1;
                      break;
                    }
                    n += `- ${i}\n`;
                  }
                }
                return o && s.length > 0 && (!0 === r.ripgrepTruncated || !0 === r.clientTruncated) && (n += function (e, t) {
                  const r = `${e} file${1 === e ? "" : "s"}`;
                  return `[Results truncated.${e > 0 ? ` ${t ? `At least ${r}` : r} in total.` : ""} Narrow the search with a more specific target_directory or glob_pattern.]\n`;
                }(r.totalFiles, !0 === r.ripgrepTruncated)), n;
              }(t, n));
            },
            serializeError: e => {
              const t = xr(e instanceof Error ? e.message : String(e), kz, !0).output;
              return _z(new pz.FM({
                result: new pz.g1({
                  result: {
                    case: "error",
                    value: new pz.NU({
                      error: t
                    })
                  }
                })
              }));
            }
          });
        },
        Ez = ["active", "complete"],
        Cz = {
          active: sI.O4.ACTIVE,
          complete: sI.O4.COMPLETE
        },
        Tz = new Map(Ez.map(e => [Cz[e], e])),
        Pz = nt.Ik({
          objective: nt.Yj().trim().min(1)
        }),
        Az = nt.Ik({
          status: nt.k5(Ez)
        });
      function Jz(e, t) {
        const r = Tz.get(e) ?? "unknown";
        if (e !== sI.O4.COMPLETE || void 0 === t?.activeDurationMs) return `Goal is now ${r}`;
        const n = function (e) {
          const t = Math.max(0, Math.floor(e / 1e3)),
            r = Math.floor(t / 3600),
            n = Math.floor(t % 3600 / 60),
            s = t % 60;
          return r > 0 ? `${r}h ${n}m ${s}s` : n > 0 ? `${n}m ${s}s` : `${s}s`;
        }((0, nI.OV)(t, Date.now()));
        return `Goal is now ${r}. Report total runtime to the user: ${n}`;
      }
      function Rz(e, t) {
        const r = (0, J.createHash)("sha256").update(e).update("\0").update(t).digest("hex");
        return `${r.slice(0, 8)}-${r.slice(8, 12)}-5${r.slice(13, 16)}-${(3 & Number.parseInt(r[16], 16) | 8).toString(16)}${r.slice(17, 20)}-${r.slice(20, 32)}`;
      }
      function Bz(e) {
        return new ts.Dm_({
          tool: {
            case: "createGoalToolCall",
            value: e
          }
        });
      }
      function Mz(e) {
        return new ts.Dm_({
          tool: {
            case: "updateGoalToolCall",
            value: e
          }
        });
      }
      function qz(e, t = {}) {
        const {
          generateGoalId: r = Rz,
          agentSessionId: n
        } = t;
        return {
          createGoalTool: Ar("CREATE_GOAL", {
            name: "CreateGoal",
            descriptionGenerator: () => "Create a long-running goal. Only use this tool when explicitly requested by the user; NEVER use this tool for ordinary tasks.",
            parameters: Pz,
            execute: $r(Pz, async (t, s, o, i) => {
              const a = (0, O.Hv)(t);
              if (!a) throw new Error("CreateGoal requires a conversation ID");
              const c = r(a, i.toolCallId);
              if (!nt.Yj().uuid().safeParse(c).success) throw new Error("CreateGoal generated an invalid goal ID");
              const l = new sI.L4(o),
                u = new sI.GS({
                  args: l
                });
              return s.executeToolCall(t, Bz(u), i.toolCallId, async () => {
                const r = e.goalState;
                return void 0 !== r && r.goalId === c && (0, nI.Wt)(r, {
                  conversationId: a,
                  agentSessionId: n
                }) || (e.setGoalState(new ts.dDN({
                  conversationId: a,
                  goalId: c,
                  objective: o.objective,
                  status: sI.O4.ACTIVE,
                  agentSessionId: n,
                  ...(0, nI.fT)(void 0, Date.now())
                })), function (e) {
                  ZR.increment(e);
                }(t)), new sI.dl({
                  result: {
                    case: "success",
                    value: new sI.XV()
                  }
                });
              }, e => Bz(new sI.GS({
                ...u,
                result: e
              })));
            }, Bz(new sI.GS())),
            render: async (e, t, r) => {
              switch (t.result.case) {
                case "success":
                  return (0, l.hU)("Goal created");
                case "error":
                  return (0, l.hU)(`Error creating goal: ${t.result.value.error}`);
                case void 0:
                  return (0, l.hU)("CreateGoal returned no result");
                default:
                  {
                    const e = t.result;
                    throw new Error(`Unhandled CreateGoal result: ${String(e)}`);
                  }
              }
            },
            serializeError: e => Bz(new sI.GS({
              result: new sI.dl({
                result: {
                  case: "error",
                  value: new sI.uQ({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              })
            }))
          }),
          updateGoalTool: Ar("UPDATE_GOAL", {
            name: "UpdateGoal",
            descriptionGenerator: () => "Update the existing goal's status. Set status to `complete` only when the objective has actually been achieved and no required work remains, unless the user explicitly requests to stop the goal. You cannot use this tool to pause a goal; that is controlled by the user. However, if the user paused and asks you to resume, you can set it to `active`.",
            parameters: Az,
            execute: $r(Az, async (t, r, n, s) => {
              if (!(0, O.Hv)(t)) throw new Error("UpdateGoal requires a conversation ID");
              const o = new sI._F({
                  status: Cz[n.status]
                }),
                i = new sI.Ll({
                  args: o
                });
              return r.executeToolCall(t, Mz(i), s.toolCallId, async () => {
                const r = e.goalState;
                if (void 0 === r) throw new Error("UpdateGoal requires an existing goal");
                const s = Cz[n.status],
                  o = r.clone();
                return o.status = s, "active" === n.status ? (o.idleContinuationsWithoutToolCalls = 0, r.status !== sI.O4.ACTIVE && Object.assign(o, (0, nI.fT)(o, Date.now()))) : r.status === sI.O4.ACTIVE && Object.assign(o, (0, nI.e1)(o, Date.now())), e.setGoalState(o), s === sI.O4.COMPLETE && r.status === sI.O4.ACTIVE && tB(t, {
                  status: "complete",
                  reason: "model",
                  continuationCount: r.continuationCount
                }), new sI.KD({
                  result: {
                    case: "success",
                    value: new sI.ar({
                      status: s
                    })
                  }
                });
              }, e => Mz(new sI.Ll({
                ...i,
                result: e
              })));
            }, Mz(new sI.Ll())),
            render: async (t, r, n) => {
              switch (r.result.case) {
                case "success":
                  return (0, l.hU)(Jz(r.result.value.status, e.goalState));
                case "error":
                  return (0, l.hU)(`Error updating goal: ${r.result.value.error}`);
                case void 0:
                  return (0, l.hU)("UpdateGoal returned no result");
                default:
                  {
                    const e = r.result;
                    throw new Error(`Unhandled UpdateGoal result: ${String(e)}`);
                  }
              }
            },
            serializeError: e => Mz(new sI.Ll({
              result: new sI.KD({
                result: {
                  case: "error",
                  value: new sI.uQ({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              })
            }))
          })
        };
      }
      var Oz = r(15354);
      function Dz(e, t) {
        return e.pattern === t.pattern && e.path === t.path && e.glob === t.glob && (e.outputMode ?? "content") === (t.outputMode ?? "content") && e.type === t.type && e.caseInsensitive === t.caseInsensitive && e.multiline === t.multiline && e.contextBefore === t.contextBefore && e.contextAfter === t.contextAfter && e.context === t.context && e.sort === t.sort && e.sortAscending === t.sortAscending;
      }
      class Nz {
        constructor(e = 5) {
          this.entries = [], this.capacity = e;
        }
        get(e) {
          const t = this.entries.findIndex(t => Dz(t.args, e));
          if (-1 === t) return;
          const [r] = this.entries.splice(t, 1);
          return this.entries.unshift(r), r.result;
        }
        set(e, t) {
          const r = this.entries.findIndex(t => Dz(t.args, e));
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
      function Uz(e, t) {
        const r = e.join("\n"),
          n = r.trim();
        if (void 0 === t || n.length <= t) return {
          content: n,
          truncated: !1,
          keptLines: e.length
        };
        const s = n.substring(0, t),
          o = s.lastIndexOf("\n");
        if (-1 === o) return {
          content: "... [First line would be too large to fit within character budget] ...",
          truncated: !0,
          keptLines: 0
        };
        const i = r.length - r.trimStart().length + o;
        return {
          content: s.substring(0, o).trim(),
          truncated: !0,
          keptLines: r.slice(0, i).split("\n").length
        };
      }
      function Fz(e) {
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
            const s = t.offset + e.shown;
            if (t.cutBeforeEnd && t.reachedEnd) return `Use offset=${s} to see more of the first ${t.end}, or narrow the search to see the rest.`;
            return `Use offset=${s} to see more, or narrow the search.`;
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
      function $z(e, t, r) {
        const n = e.offsetApplied ?? 0;
        if (0 === n || 0 === t) return r;
        return e.clientTruncated || e.ripgrepTruncated || n < t ? `No more results at offset=${n}. Narrow the search to see the rest.` : `No more results at offset=${n}.`;
      }
      function Lz(e, t, r) {
        const {
          charBudget: n,
          singleWorkspace: s
        } = r;
        switch (t) {
          case "content":
            {
              if ("content" !== e.result.case) return "Unknown output mode";
              const t = e.result.value;
              return 0 === t.matches.length ? $z(t, t.totalMatchedLines, "No matches found") : function (e, t) {
                const {
                  charBudget: r,
                  singleWorkspace: n
                } = t;
                if (0 === e.matches.length) return "No matches found";
                const s = [],
                  o = [],
                  i = e.matches.some(e => e.matches.some(e => e.isContextLine));
                for (const t of e.matches) {
                  let e;
                  s.push(t.file), o.push(!1);
                  for (const r of t.matches) {
                    i && void 0 !== e && r.lineNumber - e > 1 && (s.push("  --"), o.push(!1)), e = r.lineNumber;
                    const t = r.isContextLine ? "-" : ":";
                    s.push(`  ${r.lineNumber}${t}${r.content}`), o.push(!r.isContextLine);
                  }
                  s.push(""), o.push(!1);
                }
                const {
                  content: a,
                  truncated: c,
                  keptLines: l
                } = Uz(s, r);
                return a + Fz({
                  headLimitApplied: e.headLimitApplied,
                  offsetApplied: e.offsetApplied,
                  charTruncated: c,
                  clientTruncated: !0 === e.clientTruncated,
                  ripgrepTruncated: !0 === e.ripgrepTruncated,
                  shown: o.slice(0, l).filter(Boolean).length,
                  returned: o.filter(Boolean).length,
                  total: e.totalMatchedLines,
                  unit: "matching line",
                  singleWorkspace: n
                });
              }(t, {
                charBudget: n,
                singleWorkspace: s
              });
            }
          case "files_with_matches":
            {
              if ("files" !== e.result.case) return "Unknown output mode";
              const t = e.result.value;
              return 0 === t.files.length ? $z(t, t.totalFiles, "No files with matches found") : function (e, t) {
                const {
                  charBudget: r,
                  singleWorkspace: n
                } = t;
                if (0 === e.files.length) return "No matches found";
                const s = e.files,
                  {
                    content: o,
                    truncated: i,
                    keptLines: a
                  } = Uz(s, r);
                return o + Fz({
                  headLimitApplied: e.headLimitApplied,
                  offsetApplied: e.offsetApplied,
                  charTruncated: i,
                  clientTruncated: !0 === e.clientTruncated,
                  ripgrepTruncated: !0 === e.ripgrepTruncated,
                  shown: a,
                  returned: s.length,
                  total: e.totalFiles,
                  unit: "file",
                  singleWorkspace: n
                });
              }(t, {
                charBudget: n,
                singleWorkspace: s
              });
            }
          case "count":
            {
              if ("count" !== e.result.case) return "Unknown output mode";
              const t = e.result.value;
              return 0 === t.counts.length ? $z(t, t.totalFiles, "No matches found") : function (e, t) {
                const {
                  charBudget: r,
                  singleWorkspace: n
                } = t;
                if (0 === e.counts.length) return "No matches found";
                const s = e.counts.map(e => `${e.file}:${e.count}`),
                  {
                    content: o,
                    truncated: i,
                    keptLines: a
                  } = Uz(s, r);
                return o + Fz({
                  headLimitApplied: e.headLimitApplied,
                  offsetApplied: e.offsetApplied,
                  charTruncated: i,
                  clientTruncated: !0 === e.clientTruncated,
                  ripgrepTruncated: !0 === e.ripgrepTruncated,
                  shown: a,
                  returned: s.length,
                  total: e.totalFiles,
                  unit: "file",
                  singleWorkspace: n
                });
              }(t, {
                charBudget: n,
                singleWorkspace: s
              });
            }
          default:
            return "Unknown output mode";
        }
      }
      function jz(e, t) {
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
      const Gz = e => {
        if ("error" === e.result.case) {
          return `Error running tool: ${xr(e.result.value.error, 15e3, !0).output}`;
        }
        if ("success" !== e.result.case) return "No results found.";
        const t = e.result.value;
        let r = "";
        const n = Object.entries(t.workspaceResults);
        if (0 === n.length) return "No results found.";
        if (n.length > 1) {
          if (n.every(([, e]) => jz(e, t.outputMode))) {
            const e = "files_with_matches" === t.outputMode ? "No files with matches found" : "No matches found";
            return n.map(([, e]) => Lz(e, t.outputMode, {
              pattern: t.pattern,
              path: t.path,
              singleWorkspace: !1
            })).find(t => t !== e) ?? e;
          }
        }
        return r += function (e, t, r) {
          const n = e.map(([, e]) => t(e, Number.MAX_SAFE_INTEGER)).map(e => e.length),
            s = n.length > 0 ? Math.max(...n) : 0;
          let o = s;
          if (n.reduce((e, t) => e + t, 0) > r) {
            let e = 0,
              t = s;
            for (; e < t;) {
              const s = Math.floor((e + t + 1) / 2);
              let o = 0;
              for (let e = 0; e < n.length && (o += Math.min(n[e], s), !(o > r)); e++);
              o <= r ? e = s : t = s - 1;
            }
            o = e;
          }
          let i = "";
          for (let r = 0; r < e.length; r++) {
            const [n, s] = e[r];
            i += `<workspace_result workspace_path="${n}">\n${t(s, o)}\n</workspace_result>\n`;
          }
          return i;
        }(n, (e, r) => Lz(e, t.outputMode, {
          pattern: t.pattern,
          path: t.path,
          charBudget: r,
          singleWorkspace: n.filter(([, e]) => !jz(e, t.outputMode)).length <= 1
        }), 15e3), r.trim();
      };
      function zz(e, t, r) {
        if ("success" !== e.result.case) return e;
        if (0 === t && void 0 === r) return e;
        const n = e.result.value,
          s = e => function (e, t, r) {
            switch (e.result.case) {
              case "content":
                return new mz.vD({
                  result: {
                    case: "content",
                    value: Wz(e.result.value, t, r)
                  }
                });
              case "files":
                return new mz.vD({
                  result: {
                    case: "files",
                    value: Kz(e.result.value, t, r)
                  }
                });
              case "count":
                return new mz.vD({
                  result: {
                    case: "count",
                    value: Vz(e.result.value, t, r)
                  }
                });
              default:
                return e;
            }
          }(e, t, r),
          o = {};
        for (const [e, t] of Object.entries(n.workspaceResults)) o[e] = s(t);
        return new mz.Ud({
          result: {
            case: "success",
            value: new mz._0({
              pattern: n.pattern,
              path: n.path,
              outputMode: n.outputMode,
              workspaceResults: o,
              activeEditorResult: n.activeEditorResult ? s(n.activeEditorResult) : void 0
            })
          }
        });
      }
      function Hz(e, t, r) {
        const n = Math.min(t, e.length),
          s = void 0 !== r ? Math.min(n + r, e.length) : e.length;
        return {
          items: e.slice(n, s),
          truncated: void 0 !== r && n + r < e.length
        };
      }
      function Wz(e, t, r) {
        const n = r ?? 1 / 0;
        let s = 0,
          o = 0,
          i = !1;
        const a = [];
        for (const r of e.matches) {
          if (i) break;
          const e = [];
          let c = [];
          for (const a of r.matches) if (a.isContextLine) e.length > 0 ? e.push(a) : c.push(a);else if (s < t) s++, c = [];else {
            if (o >= n) {
              i = !0;
              break;
            }
            e.push(...c), c = [], e.push(a), o++;
          }
          e.length > 0 && a.push(new mz.uI({
            file: r.file,
            matches: e
          }));
        }
        return new mz.Zp({
          matches: a,
          totalLines: e.totalLines,
          totalMatchedLines: e.totalMatchedLines,
          clientTruncated: e.clientTruncated || i,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: r,
          offsetApplied: t > 0 ? t : void 0
        });
      }
      function Kz(e, t, r) {
        const {
          items: n,
          truncated: s
        } = Hz(e.files, t, r);
        return new mz.T7({
          files: n,
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated || s,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: r,
          offsetApplied: t > 0 ? t : void 0
        });
      }
      function Vz(e, t, r) {
        const {
          items: n,
          truncated: s
        } = Hz(e.counts, t, r);
        return new mz.xA({
          counts: n.map(e => new mz.sS({
            file: e.file,
            count: e.count
          })),
          totalFiles: e.totalFiles,
          totalMatches: e.totalMatches,
          clientTruncated: e.clientTruncated || s,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: r,
          offsetApplied: t > 0 ? t : void 0
        });
      }
      var Yz = function (e, t, r) {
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
        Zz = function (e) {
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
      const Qz = (0, u.h)("tools/grep"),
        Xz = new Set(["**/*", "**/**"]);
      function eH(e) {
        return new Br(ir.INVALID_ARGS, {
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e,
          error: e
        });
      }
      function tH(e) {
        return new ts.Dm_({
          tool: {
            case: "grepToolCall",
            value: e
          }
        });
      }
      const rH = new Map([["true", "true"], ["yes", "true"], ["1", "true"], [1, "true"], ["false", "false"], ["no", "false"], ["0", "false"], [0, "false"]]);
      function nH(e) {
        if (null === e) return !1;
        return zB(rH.get("string" == typeof e ? e.trim().toLowerCase() : e) ?? e);
      }
      function sH(e, t) {
        if (void 0 !== e) return Math.min(Math.max(t(e), 0), 2147483647);
      }