async function h$(e, {
        result: t
      }, r) {
        switch (t.case) {
          case "success":
            return (0, l.hU)(t.value.message ?? "", !1);
          case "fileNotFound":
            return (0, l.hU)(`File not found: ${t.value.path}`, !0);
          case "readPermissionDenied":
            return (0, l.hU)(`Read permission denied: ${t.value.path}`, !0);
          case "writePermissionDenied":
            return t.value.isReadonly ? (0, l.hU)(vr, !0) : (0, l.hU)(t.value.error || `Write permission denied: ${t.value.path}`, !0);
          case "rejected":
            return t.value.reason === FF ? (0, l.hU)($F(r.allTools), !0) : (0, l.hU)(`Rejected: ${t.value.reason}`, !0);
          case "error":
            return (t.value.modelVisibleError ?? t.value.error) === FF ? (0, l.hU)($F(r.allTools), !0) : (0, l.hU)(`Error: ${t.value.modelVisibleError ?? t.value.error}`, !0);
          case void 0:
            return (0, l.hU)("Unknown error", !0);
          default:
            throw new Error(`Unhandled result case: ${t}`);
        }
      }
      const f$ = 524288;
      function g$(e, t, r, n) {
        const s = r.edit.beforeContentToReturn,
          o = r.edit.afterContentToReturn ?? r.modified,
          i = (s?.length ?? 0) > f$ || o.length > f$,
          a = !0 === n?.omitBeforeAfterFileStates,
          c = a || i;
        i && !a && XF.increment(e, 1);
        const l = new Ve.SG({
          path: t,
          beforeFullFileContent: c ? void 0 : s,
          afterFullFileContent: c ? void 0 : o,
          linesAdded: r.edit.linesAdded,
          linesRemoved: r.edit.linesRemoved,
          diffString: r.edit.diffString,
          message: r.edit.resultForModel
        });
        return new Ve.Kc({
          result: {
            case: "success",
            value: l
          }
        });
      }
      function y$(e) {
        return e.includes("Missing viewType for");
      }
      const w$ = "This notebook could not be opened for editing because the editor environment has no notebook provider for it (for example, Jupyter/notebook support is unavailable). This is an environment limitation, not a problem with the edit itself — retrying will not help.";
      async function v$(e, t, r, n, s, o) {
        const i = performance.now();
        WF.increment(e, 1), LF(r, o);
        const a = t.get(gt._As);
        try {
          const c = new oE.a2({
              path: r,
              toolCallId: s.toolCallId
            }),
            l = wr(`${s.toolCallId}-read`);
          let u;
          try {
            u = await a.execute(e, c, {
              execId: l,
              hookContextCollector: s.hookContextCollector
            });
          } catch (t) {
            const r = t instanceof Error ? t.message : String(t);
            throw VF.increment(e, 1, {
              error_type: "read_error"
            }), new Jr({
              clientVisibleErrorMessage: r,
              modelVisibleErrorMessage: r,
              error: r
            });
          }
          if (void 0 === u.result.case) throw VF.increment(e, 1, {
            error_type: "unknown"
          }), new Jr({
            clientVisibleErrorMessage: "Unknown error",
            modelVisibleErrorMessage: "Unknown error",
            error: "Unknown error"
          });
          if ("success" !== u.result.case) switch (u.result.case) {
            case "fileNotFound":
              throw VF.increment(e, 1, {
                error_type: "file_not_found"
              }), new _$(r, `File not found: ${r}`, "File not found");
            case "permissionDenied":
              throw VF.increment(e, 1, {
                error_type: "read_permission_denied"
              }), new S$(r, `Read permission denied: ${r}`, `Read permission denied: ${r}`);
            case "invalidFile":
              throw VF.increment(e, 1, {
                error_type: "invalid_file"
              }), new b$(r, u.result.value.reason);
            case "error":
              {
                const t = u.result.value.error;
                if (t === Iw.PS) throw new Or(t);
                if (y$(t)) throw VF.increment(e, 1, {
                  error_type: "notebook_view_type_unresolved"
                }), new Br(ir.UNEXPECTED_ENVIRONMENT, {
                  error: t,
                  clientVisibleErrorMessage: t,
                  modelVisibleErrorMessage: w$
                });
                if (t.includes("Unable to resolve nonexistent file")) throw VF.increment(e, 1, {
                  error_type: "file_not_found"
                }), new _$(r, t, t);
                throw VF.increment(e, 1, {
                  error_type: "read_error"
                }), new Jr({
                  clientVisibleErrorMessage: t,
                  modelVisibleErrorMessage: t,
                  error: t
                });
              }
            case "rejected":
              {
                const t = u.result.value.reason;
                if (t.includes("Failed to find tool call context")) throw VF.increment(e, 1, {
                  error_type: "read_error"
                }), new Jr({
                  clientVisibleErrorMessage: `Edit rejected: ${t}`,
                  modelVisibleErrorMessage: t,
                  error: `Edit rejected: ${t}`
                });
                throw VF.increment(e, 1, {
                  error_type: "rejected"
                }), new I$(r, t, `Edit rejected: ${t}`);
              }
            default:
              u.result;
              throw new Error(`Unhandled readResult.result: ${String(u.result)}`);
          }
          if ("content" !== u.result.value.output.case) throw VF.increment(e, 1, {
            error_type: "binary_file"
          }), new x$("File is not a text file (binary data)", "File is not a text file (binary data)");
          if (u.result.value.truncated) {
            VF.increment(e, 1, {
              error_type: "file_too_large"
            });
            const t = u.result.value.fileSize,
              n = t > 0n ? ` (${t} bytes)` : "";
            throw new E$(`File is too large to edit${n}: ${r}`, `File is too large to edit${n}: only part of it could be read, so writing the edit would truncate it. Edit it with a shell command instead.`);
          }
          const d = u.result.value.output.value,
            p = d.replace(/\r\n/g, "\n"),
            m = await n(e, p),
            h = m.modified,
            f = await T$(e, t, r, h, {
              ...m.edit,
              originalContent: d
            }, s, o),
            g = performance.now() - i;
          return YF.histogram(e, g), KF.increment(e, 1), f;
        } catch (t) {
          const r = performance.now() - i;
          throw YF.histogram(e, r), VF.increment(e, 1, {
            error_type: "exception"
          }), t;
        }
      }
      class _$ extends Br {
        constructor(e, t, r) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: t,
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: r
          }), this.path = e;
        }
      }
      _$.telemetryName = "FileNotFoundError";
      class b$ extends Br {
        constructor(e, t) {
          const r = `${t || "Path is not a valid file to read"}: ${e}`;
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: r
          });
        }
      }
      b$.telemetryName = "InvalidFileError";
      class S$ extends Br {
        constructor(e, t, r) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: t,
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: r
          }), this.path = e;
        }
      }
      S$.telemetryName = "ReadPermissionDeniedError";
      class k$ extends Br {
        constructor(e, t, r, n) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: n
          }), this.path = e, this.isReadonly = t;
        }
      }
      k$.telemetryName = "WritePermissionDeniedError";
      class I$ extends Br {
        constructor(e, t, r) {
          super(ir.USER_REJECTED, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: t
          }), this.path = e, this.reason = t;
        }
      }
      I$.telemetryName = "WriteRejectedError";
      class x$ extends Br {
        constructor(e, t) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: t
          });
        }
      }
      x$.telemetryName = "BinaryFileError";
      class E$ extends Br {
        constructor(e, t) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: t
          });
        }
      }
      E$.telemetryName = "FileTooLargeError";
      class C$ extends Br {
        constructor(e) {
          super(ir.INVALID_ARGS, e);
        }
      }
      async function T$(e, t, r, n, s, o, i) {
        ZF.increment(e, 1), LF(r, i);
        const a = t.get(gt.Lnu),
          c = new ks.hY({
            path: r,
            fileText: n,
            toolCallId: o.toolCallId
          }),
          l = wr(`${o.toolCallId}-write`),
          u = await a.execute(e, c, {
            execId: l,
            hookContextCollector: o.hookContextCollector,
            enableAgentStoreConflictNotices: !0 === o.enableAgentStoreConflictNotices
          });
        if (void 0 === u.result.case) throw QF.increment(e, 1, {
          error_type: "unknown"
        }), new Jr({
          clientVisibleErrorMessage: "Unknown error",
          modelVisibleErrorMessage: "Unknown error",
          error: "Unknown error"
        });
        switch (u.result.case) {
          case "success":
            i.recordFileState(u.result.value.path, n, s.originalContent);
            return {
              modified: n,
              edit: {
                resultForModel: await OF(e, t, u.result.value.path, s.resultForModel, o.toolCallId, {
                  enableAgentStoreConflictNotices: !0 === o.enableAgentStoreConflictNotices,
                  writeBarrierTimeoutMs: o.writeBarrierTimeoutMs,
                  onWriteBarrier: o.onWriteBarrier
                }),
                linesAdded: s.linesAdded,
                linesRemoved: s.linesRemoved,
                diffString: s.diffString,
                beforeContentToReturn: s.beforeContentToReturn ?? s.originalContent,
                afterContentToReturn: s.afterContentToReturn ?? n
              }
            };
          case "permissionDenied":
            {
              QF.increment(e, 1, {
                error_type: "permission_denied"
              });
              const t = u.result.value,
                n = t.error ? `: ${t.error}` : "";
              throw new k$(r, t.isReadonly ?? !1, `Write permission denied: ${r}${n}`, `Write permission denied: ${r}${n}`);
            }
          case "noSpace":
            throw QF.increment(e, 1, {
              error_type: "no_space"
            }), new Br(ir.BAD_USER_DEVICE_STATE, {
              clientVisibleErrorMessage: "No space left on device",
              modelVisibleErrorMessage: "No space left on device",
              error: "No space left on device"
            });
          case "rejected":
            {
              const t = u.result.value.reason;
              if (t.includes("Failed to find tool call context")) throw QF.increment(e, 1, {
                error_type: "write_error"
              }), new Jr({
                clientVisibleErrorMessage: `Edit rejected: ${t}`,
                modelVisibleErrorMessage: t,
                error: `Edit rejected: ${t}`
              });
              throw QF.increment(e, 1, {
                error_type: "rejected"
              }), new I$(r, t, `Edit rejected: ${t}`);
            }
          case "error":
            {
              const t = u.result.value.error;
              if (t === Iw.PS) throw new Or(t);
              if (y$(t)) throw QF.increment(e, 1, {
                error_type: "notebook_view_type_unresolved"
              }), new Br(ir.UNEXPECTED_ENVIRONMENT, {
                error: t,
                clientVisibleErrorMessage: t,
                modelVisibleErrorMessage: w$
              });
              throw QF.increment(e, 1, {
                error_type: "write_error"
              }), new Jr({
                clientVisibleErrorMessage: t,
                modelVisibleErrorMessage: t,
                error: t
              });
            }
          default:
            u.result;
            throw new Error(`Unhandled writeResult.result: ${String(u.result)}`);
        }
      }
      function P$(e, t) {
        return e.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").join(t);
      }
      C$.telemetryName = "InvalidEditArgsError";
      const A$ = /^\*\*\* (?:Add|Update) File: (.+)$/;
      function J$(e) {
        const t = e.split("\n");
        t.pop();
        for (const e of t) {
          const t = e.trim(),
            r = A$.exec(t);
          if (null !== r) {
            const e = r[1].trim();
            if (e.length > 0) return e;
          }
        }
      }
      function R$(e, {
        formattingOptions: t,
        contentsBeforeEdit: r,
        eolSequence: n,
        edit: s,
        includeLineNumbers: o = !0,
        multiFile: i = !1,
        useWhitespaceInsensitiveFallback: a = !0
      }) {
        const c = P$(s.new_string, n),
          l = P$(s.old_string, n);
        if ("" === s.old_string) throw new zF("old_string");
        if (l === c) throw new HF();
        const u = !0 === s.replace_all,
          {
            matches: d,
            usedWhitespaceInsensitive: p
          } = function (e, t, r, n = !0, s = "\n") {
            if ("" === t) return "" === r ? {
              matches: [{
                startCharIndexZeroIndexed: 0,
                endCharIndexExclusiveZeroIndexed: 0
              }],
              usedWhitespaceInsensitive: !1
            } : {
              matches: [],
              usedWhitespaceInsensitive: !1
            };
            if ("" !== t && "" === r) return UF.error(e, "[editV2SearchReplace] Search string is empty but text is not"), {
              matches: [],
              usedWhitespaceInsensitive: !1
            };
            const o = [];
            let i = 0;
            for (; i = t.indexOf(r, i), -1 !== i;) o.push({
              startCharIndexZeroIndexed: i,
              endCharIndexExclusiveZeroIndexed: i + r.length
            }), i += r.length;
            if (o.length > 0) return {
              matches: o,
              usedWhitespaceInsensitive: !1
            };
            if (!n) return {
              matches: [],
              usedWhitespaceInsensitive: !1
            };
            const a = function (e, t, r = "\n") {
              const n = "\r\n" === r,
                s = e => e.replace(/\r\n/g, "\n");
              t = s(t);
              const o = (e = s(e)).split("\n").map(e => e.trim());
              if (0 === o.length) return [];
              const i = t.split("\n"),
                a = i.map(e => e.trim()),
                c = [];
              let l = 0;
              for (const e of i) c.push(l), l += e.length + (n ? 2 : 1);
              const u = [];
              e: for (let e = 0; e <= i.length - o.length; e++) {
                let t = 0,
                  r = 0;
                for (let n = 0; n < o.length; n++) {
                  const s = a[e + n],
                    c = i[e + n],
                    l = 0 === n,
                    u = n === o.length - 1;
                  let d = s === o[n];
                  if (l && (d = s.endsWith(o[n]), d && (t = c.lastIndexOf(o[n]), s === o[n] && (t = 0))), u) {
                    if (l && d && s !== o[n]) continue e;
                    d = s.startsWith(o[n]), d && (r = c.indexOf(o[n]) + o[n].length, s === o[n] && (r = c.length));
                  }
                  if (!d) continue e;
                }
                const n = c[e] + t,
                  s = c[e + o.length - 1] + r;
                u.push({
                  startCharIndexZeroIndexed: n,
                  endCharIndexExclusiveZeroIndexed: s
                });
              }
              return u;
            }(r, t, s);
            return {
              matches: a,
              usedWhitespaceInsensitive: !0
            };
          }(e, r, l, a, n),
          m = d.length;
        if (0 === m) {
          const e = function (e, t) {
              try {
                const r = e.split(/\r?\n/).map(e => e.trim()).filter(e => e.length > 0);
                if (0 === r.length) return null;
                const n = [...r].sort((e, t) => t.length - e.length)[0];
                let s = -1;
                for (let e = 0; e < t.length; e++) {
                  if (t[e].trim().includes(n)) {
                    s = e;
                    break;
                  }
                }
                if (-1 === s) {
                  const e = n.split(/\s+/).filter(e => e.length > 2);
                  e: for (let r = 0; r < t.length; r++) {
                    const n = t[r].trim();
                    for (const t of e) if (n.includes(t)) {
                      s = r;
                      break e;
                    }
                  }
                }
                if (-1 === s) return null;
                const o = 2,
                  i = Math.max(1, s + 1 - o),
                  a = Math.max(r.length, 1) + 2 * o,
                  c = Math.min(t.length, i + a - 1);
                return {
                  fuzzyMatch: t.slice(i - 1, c).join("\n"),
                  startLineNumberOneIndexed: i,
                  endLineNumberOneIndexedInclusive: c
                };
              } catch {
                return null;
              }
            }(l, r.split(n), n),
            s = `The string to replace was not found in the file${p ? " (even after relaxing whitespace)" : ""}.${e ? ` Found a possible fuzzy match, did you mean:\n${uo(t, e.fuzzyMatch, e.startLineNumberOneIndexed)}` : ""}`;
          throw new jF(s, s);
        }
        if (m > 1 && !u) {
          throw new GF(`The string to replace was found multiple times in the file${p ? " after relaxing whitespace" : ""}. Use replace_all to replace all occurrences, or include more context to only edit one occurrence.`);
        }
        if (!u && !p && -1 !== r.indexOf(l, d[0].startCharIndexZeroIndexed + 1)) {
          throw new GF("The string to replace was found at more than one place in the file, and those places overlap, so replace_all would edit only the first. Include more context to only edit one occurrence.");
        }
        const h = function (e, t, r) {
          const n = t.sort((e, t) => t.startCharIndexZeroIndexed - e.startCharIndexZeroIndexed);
          for (const t of n) {
            let n = t.startCharIndexZeroIndexed,
              s = t.endCharIndexExclusiveZeroIndexed;
            if ("" === r) {
              const t = e.lastIndexOf("\n", n - 1) + 1;
              /^\s*$/.test(e.slice(t, n)) && (n = t);
              const r = e.indexOf("\n", s);
              -1 !== r && /^\s*$/.test(e.slice(s, r)) && (s = r + 1), -1 === r && /^\s*$/.test(e.slice(s)) && (s = e.length, n > 0 && 10 === e.charCodeAt(n - 1) && (n -= 1, n > 0 && 13 === e.charCodeAt(n - 1) && (n -= 1)));
            }
            e = e.slice(0, n) + r + e.slice(s);
          }
          return e;
        }(r, d, c);
        let f = null;
        if (o && d.length > 0) {
          const e = d[0],
            t = r.slice(0, e.startCharIndexZeroIndexed).split(n).length;
          f = {
            startLine: t,
            endLine: t + c.split(n).length - 1
          };
        }
        const g = l.split(n).length,
          y = c.split(n).length,
          w = g * d.length,
          v = y * d.length;
        return {
          contentsAfterEdit: h,
          changedLineRange: f,
          usedWhitespaceInsensitive: p,
          occurrencesModified: d.length,
          linesAdded: v,
          linesRemoved: w
        };
      }
      const B$ = async e => {
          if (!0 === e.skip) return {
            diffString: "",
            linesAdded: 0,
            linesRemoved: 0
          };
          return e.original.length + e.new.length > a$ && !s$() ? await o$().run(e, {
            filename: Ss.join(e$, `./diff-worker.${t$}`)
          }) : function (e) {
            const t = e => "" === e || e.endsWith("\n") ? e : `${e}\n`,
              {
                hunks: r
              } = (0, yF.YB)("a", "b", t(e.original), t(e.new), "", "", {
                context: 3
              }),
              n = (e, t) => 0 === t ? `${e},0` : 1 === t ? `${e}` : `${e},${t}`,
              s = e.filePath?.trim(),
              o = s && s.length > 0 ? s : "file",
              i = e.fileChangeType ?? "modified",
              a = "added" === i ? "/dev/null" : o,
              c = "deleted" === i ? "/dev/null" : o;
            return {
              diffString: 0 === r.length ? "" : [`--- ${wF(a, "a")}`, `+++ ${wF(c, "b")}`, ...r.flatMap(e => [`@@ -${n(e.oldStart, e.oldLines)} +${n(e.newStart, e.newLines)} @@`, ...e.lines])].join("\n"),
              linesAdded: r.reduce((e, t) => e + t.lines.filter(e => e.startsWith("+")).length, 0),
              linesRemoved: r.reduce((e, t) => e + t.lines.filter(e => e.startsWith("-")).length, 0)
            };
          }(e);
        },
        M$ = (0, u.h)("@anysphere/agent:backend-plan-utils"),
        q$ = nt.Ik({
          id: nt.Yj(),
          status: nt.L5().optional()
        }).passthrough(),
        O$ = nt.Ik({
          todos: nt.YO(nt.L5()).optional()
        }).passthrough(),
        D$ = nt.Ik({
          todos: nt.YO(nt.L5()).optional(),
          phases: nt.YO(nt.L5()).optional()
        }).passthrough(),
        N$ = {
          indent: 2,
          lineWidth: -1,
          quotingType: '"',
          forceQuotes: !1
        };
      function U$(e, t) {
        return (0, H.Ib)(e, t, N$);
      }
      function F$(e) {
        const t = {
          id: e.id,
          content: e.content,
          status: "pending"
        };
        return (e.dependencies?.length ?? 0) > 0 && (t.dependencies = e.dependencies), t;
      }
      function $$(e) {
        return U$(e.plan, function (e) {
          const t = e.todos ?? [];
          return {
            name: e.name,
            overview: e.overview ?? "",
            todos: t.map(F$),
            isProject: !1
          };
        }(e));
      }
      function L$(e) {
        const t = e.trim().replace(/\\/g, "/");
        return /^[A-Za-z]:\//.test(t) ? `file:///${encodeURI(t)}` : `file://${encodeURI(t)}`;
      }
      function j$(e, t) {
        let r = !1;
        const n = e.map(e => {
          const n = q$.safeParse(e);
          if (!n.success) return e;
          const s = t.get(n.data.id);
          return void 0 === s || n.data.status === s ? e : (r = !0, {
            ...n.data,
            status: s
          });
        });
        return {
          didUpdate: r,
          updatedTodos: n
        };
      }
      async function G$(e) {
        const {
            ctx: t,
            resourceAccessor: r,
            stateHandler: n,
            toolCallId: s
          } = e,
          o = function (e) {
            let t;
            for (const r of e.plans.values()) t = r;
            return t;
          }(n);
        if (!o?.path) return;
        const i = await async function (e, t) {
          const r = new Map();
          for (const n of t.todos) {
            const t = (0, Ze.oaR)(await n.get(e), g.P$.UNSAFE_ALWAYS_ALLOWED);
            r.set(t.id, KE(t.status));
          }
          return r;
        }(t, n);
        if (0 !== i.size) try {
          const e = r.get(gt._As),
            a = await e.execute(t, new oE.a2({
              path: o.path,
              toolCallId: s
            }), {
              execId: wr(`${s}-sync-plan-read`)
            });
          if ("success" !== a.result.case) return void M$.warn(t, "Failed to read latest plan file while syncing todos", {
            planPath: o.path,
            resultCase: a.result.case
          });
          if ("content" !== a.result.value.output.case) return void M$.warn(t, "Latest plan file is not readable as text", {
            planPath: o.path,
            outputCase: a.result.value.output.case
          });
          const c = a.result.value.output.value,
            l = (0, H.be)(c),
            u = D$.safeParse(l.data);
          if (!u.success) return;
          let d = u.data,
            p = !1;
          if (void 0 !== d.todos) {
            const e = j$(d.todos, i);
            e.didUpdate && (d = {
              ...d,
              todos: e.updatedTodos
            }, p = !0);
          }
          if (void 0 !== d.phases) {
            let e = !1;
            const t = d.phases.map(t => {
              const r = O$.safeParse(t);
              if (!r.success || void 0 === r.data.todos) return t;
              const n = j$(r.data.todos, i);
              return n.didUpdate ? (e = !0, {
                ...r.data,
                todos: n.updatedTodos
              }) : t;
            });
            e && (d = {
              ...d,
              phases: t
            }, p = !0);
          }
          if (!p) return;
          const m = U$(l.content, d);
          if (m === c) return;
          const {
            diffString: h,
            linesAdded: f,
            linesRemoved: g
          } = await B$({
            original: c,
            new: m
          });
          await T$(t, r, o.path, m, {
            resultForModel: `Synced TODO states to ${o.path}`,
            linesAdded: f,
            linesRemoved: g,
            diffString: h,
            originalContent: c
          }, {
            toolCallId: s
          }, n);
        } catch (e) {
          M$.error(t, "Failed to sync latest plan file todos", e, {
            planPath: o.path
          });
        }
      }
      function z$(e) {
        return new ts.Dm_({
          tool: {
            case: "createPlanToolCall",
            value: e
          }
        });
      }
      var H$ = function (e, t, r) {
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
        W$ = function (e) {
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