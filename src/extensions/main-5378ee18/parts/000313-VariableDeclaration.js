const T$e = (e, t) => {
          if (e instanceof L$e) return _$e(new Rx.T6({
            ...t,
            result: new Rx.Kc({
              result: {
                case: "rejected",
                value: new Rx.pl({
                  path: e.path,
                  reason: e.reason
                })
              }
            })
          }));
          if (e instanceof N$e) return _$e(new Rx.T6({
            ...t,
            result: new Rx.Kc({
              result: {
                case: "readPermissionDenied",
                value: new Rx.nF({
                  path: e.path
                })
              }
            })
          }));
          if (e instanceof F$e) return _$e(new Rx.T6({
            ...t,
            result: new Rx.Kc({
              result: {
                case: "writePermissionDenied",
                value: new Rx.uK({
                  path: e.path,
                  error: e.message,
                  isReadonly: e.isReadonly
                })
              }
            })
          }));
          if (e instanceof O$e) return _$e(new Rx.T6({
            ...t,
            result: new Rx.Kc({
              result: {
                case: "fileNotFound",
                value: new Rx.kF({
                  path: e.path
                })
              }
            })
          }));
          if (e instanceof DY) return _$e(new Rx.T6({
            ...t,
            result: new Rx.Kc({
              result: {
                case: "error",
                value: new Rx.F({
                  error: e.clientVisibleErrorMessage,
                  modelVisibleError: e.modelVisibleErrorMessage
                })
              }
            })
          }));
          const r = e instanceof Error ? e.message : String(e);
          return _$e(new Rx.T6({
            ...t,
            result: new Rx.Kc({
              result: {
                case: "error",
                value: new Rx.F({
                  error: r,
                  modelVisibleError: r
                })
              }
            })
          }));
        },
        E$e = (e, t, r, n) => async (o, s, i, a) => {
          const l = new PBe(i),
            c = async e => {
              throw new LY(e ?? "Invalid arguments");
            };
          s.emitPartialToolCall(o, a.toolCallId, r);
          const u = S$e(n.path),
            d = n.streamField ? S$e(n.streamField) : void 0,
            p = new QEe({
              emitPartialTokens: !0,
              emitPartialValues: !0
            });
          let h;
          p.onError = e => {
            h = e;
          };
          let m,
            f,
            g,
            y = "",
            v = 0,
            w = !1,
            b = !1;
          const {
              fileOperationLockManager: _
            } = n,
            S = () => {
              if (void 0 === m) return;
              const e = new Rx.T6({
                args: new Rx.g$({
                  path: m
                })
              });
              s.emitPartialToolCall(o, a.toolCallId, _$e(e));
            };
          p.onValue = e => {
            var t;
            if ("string" != typeof e.value || e.partial || !k$e(e, u)) {
              if (void 0 !== d && "string" == typeof e.value && k$e(e, d)) {
                const r = e.value,
                  n = r.length >= v ? r.slice(v) : "";
                v = r.length, 0 !== (t = n).length && s.emitToolCallDelta(o, a.toolCallId, new X.V1v({
                  delta: {
                    case: "editToolCallDelta",
                    value: new Rx.fw({
                      streamContentDelta: t
                    })
                  }
                }));
              }
            } else e.value !== f && (m = e.value, f = e.value, w = !0);
          };
          try {
            const r = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              for await (const e of l) {
                if (y += e, p.write(e), h) throw h;
                w && void 0 !== m && (w = !1, void 0 === g && (g = await _.waitForLock(o, m)), S());
              }
              const n = e.safeParse(JSON.parse(y));
              if (!n.success) {
                const e = `Invalid arguments:\n${n.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`).join("\n")}`;
                return await c(e);
              }
              if (void 0 === g) throw new LY("Failed to acquire file lock - path may not have been parsed");
              b = !0;
              const i = ZBe(r, (0, ph.VI)(o.withName("coreExecute")), !1);
              return await t(i.ctx, s, n.data, a);
            } catch (e) {
              r.error = e, r.hasError = !0;
            } finally {
              XBe(r);
            }
          } catch (e) {
            if (o.signal.aborted) throw QBe[qW(o.reason) ? "info" : "warn"](o, "withStreamingEditParsedArgs aborted", {
              error: e,
              intentionalAbort: qW(o.reason)
            }), new $Y();
            if (QBe.error(o, "Error in withStreamingEditParsedArgs", e), e instanceof LY || e instanceof DY) throw e;
            if (b) {
              const t = e instanceof Error ? e.message : String(e);
              throw new DY({
                clientVisibleErrorMessage: t,
                modelVisibleErrorMessage: t,
                error: t
              });
            }
            const t = e instanceof Error ? e.message : void 0;
            return await c(t);
          } finally {
            void 0 !== g && g[Symbol.dispose]();
          }
        };
      async function C$e(e, {
        result: t
      }, r) {
        switch (t.case) {
          case "success":
            return $c(t.value.message ?? "", !1);
          case "fileNotFound":
            return $c(`File not found: ${t.value.path}`, !0);
          case "readPermissionDenied":
            return $c(`Read permission denied: ${t.value.path}`, !0);
          case "writePermissionDenied":
            return t.value.isReadonly ? $c(SY, !0) : $c(t.value.error || `Write permission denied: ${t.value.path}`, !0);
          case "rejected":
            return t.value.reason === e$e ? $c(t$e(r.allTools), !0) : $c(`Rejected: ${t.value.reason}`, !0);
          case "error":
            return (t.value.modelVisibleError ?? t.value.error) === e$e ? $c(t$e(r.allTools), !0) : $c(`Error: ${t.value.modelVisibleError ?? t.value.error}`, !0);
          case void 0:
            return $c("Unknown error", !0);
          default:
            throw new Error(`Unhandled result case: ${t}`);
        }
      }
      const I$e = 524288;
      function A$e(e, t, r, n) {
        const o = r.edit.beforeContentToReturn,
          s = r.edit.afterContentToReturn ?? r.modified,
          i = (o?.length ?? 0) > I$e || s.length > I$e,
          a = !0 === n?.omitBeforeAfterFileStates,
          l = a || i;
        i && !a && h$e.increment(e, 1);
        const c = new Rx.SG({
          path: t,
          beforeFullFileContent: l ? void 0 : o,
          afterFullFileContent: l ? void 0 : s,
          linesAdded: r.edit.linesAdded,
          linesRemoved: r.edit.linesRemoved,
          diffString: r.edit.diffString,
          message: r.edit.resultForModel
        });
        return new Rx.Kc({
          result: {
            case: "success",
            value: c
          }
        });
      }
      function P$e(e) {
        return e.includes("Missing viewType for");
      }
      const M$e = "This notebook could not be opened for editing because the editor environment has no notebook provider for it (for example, Jupyter/notebook support is unavailable). This is an environment limitation, not a problem with the edit itself — retrying will not help.";
      async function R$e(e, t, r, n, o, s) {
        const i = performance.now();
        a$e.increment(e, 1), r$e(r, s);
        const a = t.get(GW._As);
        try {
          const l = new mG.a2({
              path: r,
              toolCallId: o.toolCallId
            }),
            c = _Y(`${o.toolCallId}-read`);
          let u;
          try {
            u = await a.execute(e, l, {
              execId: c,
              hookContextCollector: o.hookContextCollector
            });
          } catch (t) {
            const r = t instanceof Error ? t.message : String(t);
            throw c$e.increment(e, 1, {
              error_type: "read_error"
            }), new DY({
              clientVisibleErrorMessage: r,
              modelVisibleErrorMessage: r,
              error: r
            });
          }
          if (void 0 === u.result.case) throw c$e.increment(e, 1, {
            error_type: "unknown"
          }), new DY({
            clientVisibleErrorMessage: "Unknown error",
            modelVisibleErrorMessage: "Unknown error",
            error: "Unknown error"
          });
          if ("success" !== u.result.case) switch (u.result.case) {
            case "fileNotFound":
              throw c$e.increment(e, 1, {
                error_type: "file_not_found"
              }), new O$e(r, `File not found: ${r}`, "File not found");
            case "permissionDenied":
              throw c$e.increment(e, 1, {
                error_type: "read_permission_denied"
              }), new N$e(r, `Read permission denied: ${r}`, `Read permission denied: ${r}`);
            case "invalidFile":
              throw c$e.increment(e, 1, {
                error_type: "invalid_file"
              }), new D$e(r, u.result.value.reason);
            case "error":
              {
                const t = u.result.value.error;
                if (t === P8.PS) throw new BY(t);
                if (P$e(t)) throw c$e.increment(e, 1, {
                  error_type: "notebook_view_type_unresolved"
                }), new FY(cY.UNEXPECTED_ENVIRONMENT, {
                  error: t,
                  clientVisibleErrorMessage: t,
                  modelVisibleErrorMessage: M$e
                });
                if (t.includes("Unable to resolve nonexistent file")) throw c$e.increment(e, 1, {
                  error_type: "file_not_found"
                }), new O$e(r, t, t);
                throw c$e.increment(e, 1, {
                  error_type: "read_error"
                }), new DY({
                  clientVisibleErrorMessage: t,
                  modelVisibleErrorMessage: t,
                  error: t
                });
              }
            case "rejected":
              {
                const t = u.result.value.reason;
                if (t.includes("Failed to find tool call context")) throw c$e.increment(e, 1, {
                  error_type: "read_error"
                }), new DY({
                  clientVisibleErrorMessage: `Edit rejected: ${t}`,
                  modelVisibleErrorMessage: t,
                  error: `Edit rejected: ${t}`
                });
                throw c$e.increment(e, 1, {
                  error_type: "rejected"
                }), new L$e(r, t, `Edit rejected: ${t}`);
              }
            default:
              u.result;
              throw new Error(`Unhandled readResult.result: ${String(u.result)}`);
          }
          if ("content" !== u.result.value.output.case) throw c$e.increment(e, 1, {
            error_type: "binary_file"
          }), new U$e("File is not a text file (binary data)", "File is not a text file (binary data)");
          if (u.result.value.truncated) {
            c$e.increment(e, 1, {
              error_type: "file_too_large"
            });
            const t = u.result.value.fileSize,
              n = t > 0n ? ` (${t} bytes)` : "";
            throw new B$e(`File is too large to edit${n}: ${r}`, `File is too large to edit${n}: only part of it could be read, so writing the edit would truncate it. Edit it with a shell command instead.`);
          }
          const d = u.result.value.output.value,
            p = d.replace(/\r\n/g, "\n"),
            h = await n(e, p),
            m = h.modified,
            f = await q$e(e, t, r, m, {
              ...h.edit,
              originalContent: d
            }, o, s),
            g = performance.now() - i;
          return u$e.histogram(e, g), l$e.increment(e, 1), f;
        } catch (t) {
          const r = performance.now() - i;
          throw u$e.histogram(e, r), c$e.increment(e, 1, {
            error_type: "exception"
          }), t;
        }
      }
      class O$e extends FY {
        constructor(e, t, r) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: t,
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: r
          }), this.path = e;
        }
      }
      O$e.telemetryName = "FileNotFoundError";
      class D$e extends FY {
        constructor(e, t) {
          const r = `${t || "Path is not a valid file to read"}: ${e}`;
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: r
          });
        }
      }
      D$e.telemetryName = "InvalidFileError";
      class N$e extends FY {
        constructor(e, t, r) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: t,
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: r
          }), this.path = e;
        }
      }
      N$e.telemetryName = "ReadPermissionDeniedError";
      class F$e extends FY {
        constructor(e, t, r, n) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: n
          }), this.path = e, this.isReadonly = t;
        }
      }
      F$e.telemetryName = "WritePermissionDeniedError";
      class L$e extends FY {
        constructor(e, t, r) {
          super(cY.USER_REJECTED, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: t
          }), this.path = e, this.reason = t;
        }
      }
      L$e.telemetryName = "WriteRejectedError";
      class U$e extends FY {
        constructor(e, t) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: t
          });
        }
      }
      U$e.telemetryName = "BinaryFileError";
      class B$e extends FY {
        constructor(e, t) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: t
          });
        }
      }
      B$e.telemetryName = "FileTooLargeError";
      class $$e extends FY {
        constructor(e) {
          super(cY.INVALID_ARGS, e);
        }
      }
      async function q$e(e, t, r, n, o, s, i) {
        d$e.increment(e, 1), r$e(r, i);
        const a = t.get(GW.Lnu),
          l = new tG.hY({
            path: r,
            fileText: n,
            toolCallId: s.toolCallId
          }),
          c = _Y(`${s.toolCallId}-write`),
          u = await a.execute(e, l, {
            execId: c,
            hookContextCollector: s.hookContextCollector,
            enableAgentStoreConflictNotices: !0 === s.enableAgentStoreConflictNotices
          });
        if (void 0 === u.result.case) throw p$e.increment(e, 1, {
          error_type: "unknown"
        }), new DY({
          clientVisibleErrorMessage: "Unknown error",
          modelVisibleErrorMessage: "Unknown error",
          error: "Unknown error"
        });
        switch (u.result.case) {
          case "success":
            i.recordFileState(u.result.value.path, n, o.originalContent);
            return {
              modified: n,
              edit: {
                resultForModel: await KBe(e, t, u.result.value.path, o.resultForModel, s.toolCallId, {
                  enableAgentStoreConflictNotices: !0 === s.enableAgentStoreConflictNotices,
                  writeBarrierTimeoutMs: s.writeBarrierTimeoutMs,
                  onWriteBarrier: s.onWriteBarrier
                }),
                linesAdded: o.linesAdded,
                linesRemoved: o.linesRemoved,
                diffString: o.diffString,
                beforeContentToReturn: o.beforeContentToReturn ?? o.originalContent,
                afterContentToReturn: o.afterContentToReturn ?? n
              }
            };
          case "permissionDenied":
            {
              p$e.increment(e, 1, {
                error_type: "permission_denied"
              });
              const t = u.result.value,
                n = t.error ? `: ${t.error}` : "";
              throw new F$e(r, t.isReadonly ?? !1, `Write permission denied: ${r}${n}`, `Write permission denied: ${r}${n}`);
            }
          case "noSpace":
            throw p$e.increment(e, 1, {
              error_type: "no_space"
            }), new FY(cY.BAD_USER_DEVICE_STATE, {
              clientVisibleErrorMessage: "No space left on device",
              modelVisibleErrorMessage: "No space left on device",
              error: "No space left on device"
            });
          case "rejected":
            {
              const t = u.result.value.reason;
              if (t.includes("Failed to find tool call context")) throw p$e.increment(e, 1, {
                error_type: "write_error"
              }), new DY({
                clientVisibleErrorMessage: `Edit rejected: ${t}`,
                modelVisibleErrorMessage: t,
                error: `Edit rejected: ${t}`
              });
              throw p$e.increment(e, 1, {
                error_type: "rejected"
              }), new L$e(r, t, `Edit rejected: ${t}`);
            }
          case "error":
            {
              const t = u.result.value.error;
              if (t === P8.PS) throw new BY(t);
              if (P$e(t)) throw p$e.increment(e, 1, {
                error_type: "notebook_view_type_unresolved"
              }), new FY(cY.UNEXPECTED_ENVIRONMENT, {
                error: t,
                clientVisibleErrorMessage: t,
                modelVisibleErrorMessage: M$e
              });
              throw p$e.increment(e, 1, {
                error_type: "write_error"
              }), new DY({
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
      function j$e(e, t) {
        return e.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").join(t);
      }
      $$e.telemetryName = "InvalidEditArgsError";
      const J$e = /^\*\*\* (?:Add|Update) File: (.+)$/;
      function z$e(e) {
        const t = e.split("\n");
        t.pop();
        for (const e of t) {
          const t = e.trim(),
            r = J$e.exec(t);
          if (null !== r) {
            const e = r[1].trim();
            if (e.length > 0) return e;
          }
        }
      }
      function H$e(e, {
        formattingOptions: t,
        contentsBeforeEdit: r,
        eolSequence: n,
        edit: o,
        includeLineNumbers: s = !0,
        multiFile: i = !1,
        useWhitespaceInsensitiveFallback: a = !0
      }) {
        const l = j$e(o.new_string, n),
          c = j$e(o.old_string, n);
        if ("" === o.old_string) throw new s$e("old_string");
        if (c === l) throw new i$e();
        const u = !0 === o.replace_all,
          {
            matches: d,
            usedWhitespaceInsensitive: p
          } = function (e, t, r, n = !0, o = "\n") {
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
            if ("" !== t && "" === r) return QBe.error(e, "[editV2SearchReplace] Search string is empty but text is not"), {
              matches: [],
              usedWhitespaceInsensitive: !1
            };
            const s = [];
            let i = 0;
            for (; i = t.indexOf(r, i), -1 !== i;) s.push({
              startCharIndexZeroIndexed: i,
              endCharIndexExclusiveZeroIndexed: i + r.length
            }), i += r.length;
            if (s.length > 0) return {
              matches: s,
              usedWhitespaceInsensitive: !1
            };
            if (!n) return {
              matches: [],
              usedWhitespaceInsensitive: !1
            };
            const a = function (e, t, r = "\n") {
              const n = "\r\n" === r,
                o = e => e.replace(/\r\n/g, "\n");
              t = o(t);
              const s = (e = o(e)).split("\n").map(e => e.trim());
              if (0 === s.length) return [];
              const i = t.split("\n"),
                a = i.map(e => e.trim()),
                l = [];
              let c = 0;
              for (const e of i) l.push(c), c += e.length + (n ? 2 : 1);
              const u = [];
              e: for (let e = 0; e <= i.length - s.length; e++) {
                let t = 0,
                  r = 0;
                for (let n = 0; n < s.length; n++) {
                  const o = a[e + n],
                    l = i[e + n],
                    c = 0 === n,
                    u = n === s.length - 1;
                  let d = o === s[n];
                  if (c && (d = o.endsWith(s[n]), d && (t = l.lastIndexOf(s[n]), o === s[n] && (t = 0))), u) {
                    if (c && d && o !== s[n]) continue e;
                    d = o.startsWith(s[n]), d && (r = l.indexOf(s[n]) + s[n].length, o === s[n] && (r = l.length));
                  }
                  if (!d) continue e;
                }
                const n = l[e] + t,
                  o = l[e + s.length - 1] + r;
                u.push({
                  startCharIndexZeroIndexed: n,
                  endCharIndexExclusiveZeroIndexed: o
                });
              }
              return u;
            }(r, t, o);
            return {
              matches: a,
              usedWhitespaceInsensitive: !0
            };
          }(e, r, c, a, n),
          h = d.length;
        if (0 === h) {
          const e = function (e, t) {
              try {
                const r = e.split(/\r?\n/).map(e => e.trim()).filter(e => e.length > 0);
                if (0 === r.length) return null;
                const n = [...r].sort((e, t) => t.length - e.length)[0];
                let o = -1;
                for (let e = 0; e < t.length; e++) {
                  if (t[e].trim().includes(n)) {
                    o = e;
                    break;
                  }
                }
                if (-1 === o) {
                  const e = n.split(/\s+/).filter(e => e.length > 2);
                  e: for (let r = 0; r < t.length; r++) {
                    const n = t[r].trim();
                    for (const t of e) if (n.includes(t)) {
                      o = r;
                      break e;
                    }
                  }
                }
                if (-1 === o) return null;
                const s = 2,
                  i = Math.max(1, o + 1 - s),
                  a = Math.max(r.length, 1) + 2 * s,
                  l = Math.min(t.length, i + a - 1);
                return {
                  fuzzyMatch: t.slice(i - 1, l).join("\n"),
                  startLineNumberOneIndexed: i,
                  endLineNumberOneIndexedInclusive: l
                };
              } catch {
                return null;
              }
            }(c, r.split(n), n),
            o = `The string to replace was not found in the file${p ? " (even after relaxing whitespace)" : ""}.${e ? ` Found a possible fuzzy match, did you mean:\n${aZ(t, e.fuzzyMatch, e.startLineNumberOneIndexed)}` : ""}`;
          throw new n$e(o, o);
        }
        if (h > 1 && !u) {
          throw new o$e(`The string to replace was found multiple times in the file${p ? " after relaxing whitespace" : ""}. Use replace_all to replace all occurrences, or include more context to only edit one occurrence.`);
        }
        if (!u && !p && -1 !== r.indexOf(c, d[0].startCharIndexZeroIndexed + 1)) {
          throw new o$e("The string to replace was found at more than one place in the file, and those places overlap, so replace_all would edit only the first. Include more context to only edit one occurrence.");
        }
        const m = function (e, t, r) {
          const n = t.sort((e, t) => t.startCharIndexZeroIndexed - e.startCharIndexZeroIndexed);
          for (const t of n) {
            let n = t.startCharIndexZeroIndexed,
              o = t.endCharIndexExclusiveZeroIndexed;
            if ("" === r) {
              const t = e.lastIndexOf("\n", n - 1) + 1;
              /^\s*$/.test(e.slice(t, n)) && (n = t);
              const r = e.indexOf("\n", o);
              -1 !== r && /^\s*$/.test(e.slice(o, r)) && (o = r + 1), -1 === r && /^\s*$/.test(e.slice(o)) && (o = e.length, n > 0 && 10 === e.charCodeAt(n - 1) && (n -= 1, n > 0 && 13 === e.charCodeAt(n - 1) && (n -= 1)));
            }
            e = e.slice(0, n) + r + e.slice(o);
          }
          return e;
        }(r, d, l);
        let f = null;
        if (s && d.length > 0) {
          const e = d[0],
            t = r.slice(0, e.startCharIndexZeroIndexed).split(n).length;
          f = {
            startLine: t,
            endLine: t + l.split(n).length - 1
          };
        }
        const g = c.split(n).length,
          y = l.split(n).length,
          v = g * d.length,
          w = y * d.length;
        return {
          contentsAfterEdit: m,
          changedLineRange: f,
          usedWhitespaceInsensitive: p,
          occurrencesModified: d.length,
          linesAdded: w,
          linesRemoved: v
        };
      }
      const W$e = async e => {
          if (!0 === e.skip) return {
            diffString: "",
            linesAdded: 0,
            linesRemoved: 0
          };
          return e.original.length + e.new.length > b$e && !v$e() ? await w$e().run(e, {
            filename: xn.join(m$e, `./diff-worker.${f$e}`)
          }) : function (e) {
            const t = e => "" === e || e.endsWith("\n") ? e : `${e}\n`,
              {
                hunks: r
              } = zhe("a", "b", t(e.original), t(e.new), "", "", {
                context: 3
              }),
              n = (e, t) => 0 === t ? `${e},0` : 1 === t ? `${e}` : `${e},${t}`,
              o = e.filePath?.trim(),
              s = o && o.length > 0 ? o : "file",
              i = e.fileChangeType ?? "modified",
              a = "added" === i ? "/dev/null" : s,
              l = "deleted" === i ? "/dev/null" : s;
            return {
              diffString: 0 === r.length ? "" : [`--- ${OBe(a, "a")}`, `+++ ${OBe(l, "b")}`, ...r.flatMap(e => [`@@ -${n(e.oldStart, e.oldLines)} +${n(e.newStart, e.newLines)} @@`, ...e.lines])].join("\n"),
              linesAdded: r.reduce((e, t) => e + t.lines.filter(e => e.startsWith("+")).length, 0),
              linesRemoved: r.reduce((e, t) => e + t.lines.filter(e => e.startsWith("-")).length, 0)
            };
          }(e);
        },
        G$e = (0, dt.h)("@anysphere/agent:backend-plan-utils"),
        Y$e = ys.Ik({
          id: ys.Yj(),
          status: ys.L5().optional()
        }).passthrough(),
        V$e = ys.Ik({
          todos: ys.YO(ys.L5()).optional()
        }).passthrough(),
        K$e = ys.Ik({
          todos: ys.YO(ys.L5()).optional(),
          phases: ys.YO(ys.L5()).optional()
        }).passthrough(),
        Z$e = {
          indent: 2,
          lineWidth: -1,
          quotingType: '"',
          forceQuotes: !1
        };
      function X$e(e, t) {
        return Vm(e, t, Z$e);
      }
      function Q$e(e) {
        const t = {
          id: e.id,
          content: e.content,
          status: "pending"
        };
        return (e.dependencies?.length ?? 0) > 0 && (t.dependencies = e.dependencies), t;
      }
      function eqe(e) {
        return X$e(e.plan, function (e) {
          const t = e.todos ?? [];
          return {
            name: e.name,
            overview: e.overview ?? "",
            todos: t.map(Q$e),
            isProject: !1
          };
        }(e));
      }
      function tqe(e) {
        const t = e.trim().replace(/\\/g, "/");
        return /^[A-Za-z]:\//.test(t) ? `file:///${encodeURI(t)}` : `file://${encodeURI(t)}`;
      }
      function rqe(e, t) {
        let r = !1;
        const n = e.map(e => {
          const n = Y$e.safeParse(e);
          if (!n.success) return e;
          const o = t.get(n.data.id);
          return void 0 === o || n.data.status === o ? e : (r = !0, {
            ...n.data,
            status: o
          });
        });
        return {
          didUpdate: r,
          updatedTodos: n
        };
      }
      async function nqe(e) {
        const {
            ctx: t,
            resourceAccessor: r,
            stateHandler: n,
            toolCallId: o
          } = e,
          s = function (e) {
            let t;
            for (const r of e.plans.values()) t = r;
            return t;
          }(n);
        if (!s?.path) return;
        const i = await async function (e, t) {
          const r = new Map();
          for (const n of t.todos) {
            const t = lS(await n.get(e), Zt.UNSAFE_ALWAYS_ALLOWED);
            r.set(t.id, sCe(t.status));
          }
          return r;
        }(t, n);
        if (0 !== i.size) try {
          const e = r.get(GW._As),
            a = await e.execute(t, new mG.a2({
              path: s.path,
              toolCallId: o
            }), {
              execId: _Y(`${o}-sync-plan-read`)
            });
          if ("success" !== a.result.case) return void G$e.warn(t, "Failed to read latest plan file while syncing todos", {
            planPath: s.path,
            resultCase: a.result.case
          });
          if ("content" !== a.result.value.output.case) return void G$e.warn(t, "Latest plan file is not readable as text", {
            planPath: s.path,
            outputCase: a.result.value.output.case
          });
          const l = a.result.value.output.value,
            c = Ym(l),
            u = K$e.safeParse(c.data);
          if (!u.success) return;
          let d = u.data,
            p = !1;
          if (void 0 !== d.todos) {
            const e = rqe(d.todos, i);
            e.didUpdate && (d = {
              ...d,
              todos: e.updatedTodos
            }, p = !0);
          }
          if (void 0 !== d.phases) {
            let e = !1;
            const t = d.phases.map(t => {
              const r = V$e.safeParse(t);
              if (!r.success || void 0 === r.data.todos) return t;
              const n = rqe(r.data.todos, i);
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
          const h = X$e(c.content, d);
          if (h === l) return;
          const {
            diffString: m,
            linesAdded: f,
            linesRemoved: g
          } = await W$e({
            original: l,
            new: h
          });
          await q$e(t, r, s.path, h, {
            resultForModel: `Synced TODO states to ${s.path}`,
            linesAdded: f,
            linesRemoved: g,
            diffString: m,
            originalContent: l
          }, {
            toolCallId: o
          }, n);
        } catch (e) {
          G$e.error(t, "Failed to sync latest plan file todos", e, {
            planPath: s.path
          });
        }
      }
      function oqe(e) {
        return new X.Dm_({
          tool: {
            case: "createPlanToolCall",
            value: e
          }
        });
      }
      var sqe = function (e, t, r) {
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
        iqe = function (e) {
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