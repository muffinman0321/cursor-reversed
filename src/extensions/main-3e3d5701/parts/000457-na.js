class na {
        constructor(e, t, r) {
          this.permissionsService = e, this.writeExecutor = t, this.workspacePath = r;
        }
        async execute(e, t, r) {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = ta(s, (0, I.VI)(e.withName("LocalPiEditExecutor.execute")), !1),
              i = Zi(t.path, this.workspacePath);
            return Xi(i, async () => {
              const e = await this.permissionsService.shouldBlockRead(i);
              if (e) return this.error(`Read blocked: ${Gi(e)}`);
              try {
                if ((await (0, n.stat)(i)).isDirectory()) return this.error(`Path is a directory: ${i}`);
                const e = (await (0, n.readFile)(i)).toString("utf8"),
                  s = Yi(t.path, e, t.edits),
                  a = await this.writeExecutor.execute(o.ctx, new ji.hY({
                    path: i,
                    fileText: s.newContent,
                    toolCallId: r?.execId ?? ""
                  }), r);
                switch (a.result.case) {
                  case "success":
                    return new $i.u7({
                      result: {
                        case: "success",
                        value: new $i.uL({
                          output: `Successfully replaced ${t.edits.length} block(s) in ${t.path}.`,
                          diff: s.diff,
                          patch: s.patch,
                          firstChangedLine: s.firstChangedLine
                        })
                      }
                    });
                  case "rejected":
                    return new $i.u7({
                      result: {
                        case: "rejected",
                        value: new $i.pE({
                          reason: a.result.value.reason
                        })
                      }
                    });
                  default:
                    return this.error(this.writeErrorMessage(a.result.value, t.path));
                }
              } catch (e) {
                return this.error(e instanceof Error ? e.message : "Unknown edit error");
              }
            });
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            ra(s);
          }
        }
        writeErrorMessage(e, t) {
          if (null != e && "object" == typeof e && "error" in e) {
            const t = e.error;
            if ("string" == typeof t) return t;
          }
          return `Failed to edit ${t}`;
        }
        error(e) {
          return new $i.u7({
            result: {
              case: "error",
              value: new $i.Nd({
                error: e
              })
            }
          });
        }
      }
      var sa = r(83426),
        oa = function (e, t, r) {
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
        ia = function (e) {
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
      function aa(e) {
        return e.split(s.sep).join("/");
      }
      class ca {
        constructor(e, t) {
          this.permissionsService = e, this.workspacePath = t;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            oa(r, (0, I.VI)(e.withName("LocalPiFindExecutor.execute")), !1);
            const o = Zi(t.path || ".", this.workspacePath),
              i = await this.permissionsService.shouldBlockRead(o);
            if (i) return this.error(`Find blocked: ${Gi(i)}`);
            try {
              if (!(await (0, n.stat)(o)).isDirectory()) return this.error(`Not a directory: ${o}`);
              const e = Math.max(1, t.limit ?? 1e3),
                r = await async function (e, t, r) {
                  const o = [];
                  return await async function e(i) {
                    if (o.length >= t) return;
                    const a = await (0, n.readdir)(i, {
                      withFileTypes: !0
                    });
                    for (const n of a) {
                      if (o.length >= t) return;
                      if (".git" === n.name || "node_modules" === n.name) continue;
                      const a = (0, s.join)(i, n.name);
                      (await r(a)) && (o.push(a + (n.isDirectory() ? s.sep : "")), n.isDirectory() && (await e(a)));
                    }
                  }(e), o;
                }(o, e, async e => !(await this.permissionsService.shouldBlockRead(e))),
                i = t.pattern.includes("/") && !t.pattern.startsWith("**/") ? `**/${t.pattern}` : t.pattern,
                a = r.map(e => ({
                  raw: e,
                  relative: aa((0, s.relative)(o, e))
                })).filter(({
                  relative: e
                }) => (0, nr.xF)(e, i, {
                  dot: !0
                }));
              if (0 === a.length) return this.success("No files found matching pattern");
              const c = Di(a.map(e => e.relative).join("\n"), {
                  maxLines: Number.MAX_SAFE_INTEGER
                }),
                l = r.length >= e ? e : void 0,
                u = [];
              return void 0 !== l && u.push(`${e} results limit reached. Use limit=${2 * e} for more, or refine pattern`), c.truncation.truncated && u.push(`${Oi(51200)} limit reached`), this.success(u.length > 0 ? `${c.content}\n\n[${u.join(". ")}]` : c.content, {
                resultLimitReached: l,
                truncation: c.truncation.truncated ? c.truncation : void 0
              });
            } catch (e) {
              return this.error(e instanceof Error ? e.message : "Unknown find error");
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            ia(r);
          }
        }
        success(e, t) {
          return new sa.bT({
            result: {
              case: "success",
              value: new sa.x9({
                output: e,
                truncation: t?.truncation,
                resultLimitReached: t?.resultLimitReached
              })
            }
          });
        }
        error(e) {
          return new sa.bT({
            result: {
              case: "error",
              value: new sa.Uy({
                error: e
              })
            }
          });
        }
      }
      var la = r(71125),
        ua = function (e, t, r) {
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
        da = function (e) {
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
      const pa = Mn.spawn;
      class ma {
        constructor(e, t) {
          this.permissionsService = e, this.workspacePath = t;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            ua(r, (0, I.VI)(e.withName("LocalPiGrepExecutor.execute")), !1);
            const s = Zi(t.path || ".", this.workspacePath),
              o = await this.permissionsService.shouldBlockRead(s);
            if (o) return this.error(`Search blocked: ${Gi(o)}`);
            try {
              const e = (await (0, n.stat)(s)).isDirectory(),
                r = ["--json", "--line-number", "--color=never", "--hidden"];
              t.ignoreCase && r.push("--ignore-case"), t.literal && r.push("--fixed-strings"), void 0 !== t.glob && r.push("--glob", t.glob), r.push("--", t.pattern, s);
              const o = (0, On.D9)(pa, (0, P.Ko)(), r, {
                  stdio: ["ignore", "pipe", "pipe"]
                }),
                i = [];
              let a = "",
                c = !1;
              const l = Math.max(1, t.limit ?? 100),
                u = (0, Jn.createInterface)({
                  input: o.stdout
                });
              o.stderr.on("data", e => {
                a += e.toString();
              }), u.on("line", e => {
                if (i.length >= l || 0 === e.trim().length) return;
                const t = JSON.parse(e);
                if ("match" !== t.type) return;
                const r = t.data?.path?.text,
                  n = t.data?.line_number;
                void 0 !== r && void 0 !== n && (i.push({
                  filePath: r,
                  lineNumber: n,
                  lineText: t.data?.lines?.text?.replace(/\n$/, "")
                }), i.length >= l && (c = !0, o.kill()));
              });
              const d = await new Promise((e, t) => {
                o.on("error", t), o.on("close", e);
              });
              if (u.close(), !c && 0 !== d && 1 !== d) return this.error(a.trim() || `ripgrep exited with code ${d}`);
              if (0 === i.length) return this.success("No matches found");
              const p = [];
              for (const e of i) (await this.permissionsService.shouldBlockRead(e.filePath)) || p.push(e);
              if (0 === p.length) return this.success("No matches found");
              const {
                  output: m,
                  linesTruncated: h
                } = await this.formatMatches(p, s, e, Math.max(0, t.context ?? 0)),
                f = Di(m, {
                  maxLines: Number.MAX_SAFE_INTEGER
                }),
                g = [];
              return c && g.push(`${l} matches limit reached. Use limit=${2 * l} for more, or refine pattern`), f.truncation.truncated && g.push(`${Oi(51200)} limit reached`), h && g.push("Some lines truncated to 500 chars. Use read tool to see full lines"), this.success(g.length > 0 ? `${f.content}\n\n[${g.join(". ")}]` : f.content, {
                matchLimitReached: c ? l : void 0,
                linesTruncated: h,
                truncation: f.truncation.truncated ? f.truncation : void 0
              });
            } catch (e) {
              return this.error(e instanceof Error ? e.message : "Unknown grep error");
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            da(r);
          }
        }
        async formatMatches(e, t, r, o) {
          const i = [];
          let a = !1;
          for (const c of e) {
            const e = r ? (0, s.relative)(t, c.filePath) : (0, s.basename)(c.filePath);
            if (0 === o && void 0 !== c.lineText) {
              const t = qi(c.lineText);
              a = a || t.wasTruncated, i.push(`${e}:${c.lineNumber}: ${t.text}`);
              continue;
            }
            const l = (await (0, n.readFile)(c.filePath, "utf8")).replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n"),
              u = Math.max(1, c.lineNumber - o),
              d = Math.min(l.length, c.lineNumber + o);
            for (let t = u; t <= d; t++) {
              const r = qi(l[t - 1] ?? "");
              a = a || r.wasTruncated, i.push(t === c.lineNumber ? `${e}:${t}: ${r.text}` : `${e}-${t}- ${r.text}`);
            }
          }
          return {
            output: i.join("\n"),
            linesTruncated: a
          };
        }
        success(e, t) {
          return new la.mr({
            result: {
              case: "success",
              value: new la.oC({
                output: e,
                truncation: t?.truncation,
                matchLimitReached: t?.matchLimitReached,
                linesTruncated: t?.linesTruncated ?? !1
              })
            }
          });
        }
        error(e) {
          return new la.mr({
            result: {
              case: "error",
              value: new la.hP({
                error: e
              })
            }
          });
        }
      }
      var ha = r(53996),
        fa = function (e, t, r) {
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
        ga = function (e) {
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
      class ya {
        constructor(e, t) {
          this.permissionsService = e, this.workspacePath = t;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            fa(r, (0, I.VI)(e.withName("LocalPiLsExecutor.execute")), !1);
            const o = Zi(t.path || ".", this.workspacePath),
              i = await this.permissionsService.shouldBlockRead(o);
            if (i) return this.error(`List blocked: ${Gi(i)}`);
            try {
              if (!(await (0, n.stat)(o)).isDirectory()) return this.error(`Not a directory: ${o}`);
              const e = Math.max(1, t.limit ?? 500),
                r = (await (0, n.readdir)(o)).sort((e, t) => e.toLowerCase().localeCompare(t.toLowerCase())),
                i = [];
              let a = !1;
              for (const t of r) {
                if (i.length >= e) {
                  a = !0;
                  break;
                }
                try {
                  const e = (0, s.join)(o, t);
                  if (await this.permissionsService.shouldBlockRead(e)) continue;
                  const r = await (0, n.stat)(e);
                  i.push(t + (r.isDirectory() ? "/" : ""));
                } catch {}
              }
              if (0 === i.length) return this.success("(empty directory)");
              const c = Di(i.join("\n"), {
                  maxLines: Number.MAX_SAFE_INTEGER
                }),
                l = [];
              return a && l.push(`${e} entries limit reached. Use limit=${2 * e} for more`), c.truncation.truncated && l.push(`${Oi(51200)} limit reached`), this.success(l.length > 0 ? `${c.content}\n\n[${l.join(". ")}]` : c.content, {
                entryLimitReached: a ? e : void 0,
                truncation: c.truncation.truncated ? c.truncation : void 0
              });
            } catch (e) {
              return this.error(e instanceof Error ? e.message : "Unknown ls error");
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            ga(r);
          }
        }
        success(e, t) {
          return new ha.pX({
            result: {
              case: "success",
              value: new ha.f5({
                output: e,
                truncation: t?.truncation,
                entryLimitReached: t?.entryLimitReached
              })
            }
          });
        }
        error(e) {
          return new ha.pX({
            result: {
              case: "error",
              value: new ha.iG({
                error: e
              })
            }
          });
        }
      }
      var wa = r(39857),
        va = function (e, t, r) {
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
        _a = function (e) {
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
      class ba {
        constructor(e, t) {
          this.permissionsService = e, this.workspacePath = t;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            va(r, (0, I.VI)(e.withName("LocalPiReadExecutor.execute")), !1);
            const s = ea(t.path, this.workspacePath),
              o = await this.permissionsService.shouldBlockRead(s);
            if (o) return this.error(`Read blocked: ${Gi(o)}`);
            try {
              if ((await (0, n.stat)(s)).isDirectory()) return this.error(`Path is a directory: ${s}`);
              const e = (await (0, n.readFile)(s)).toString("utf8").split("\n"),
                r = void 0 !== t.offset ? Math.max(0, t.offset - 1) : 0;
              if (r >= e.length) return this.error(`Offset ${t.offset} is beyond end of file (${e.length} lines total)`);
              const o = void 0 !== t.limit ? e.slice(r, r + t.limit).join("\n") : e.slice(r).join("\n"),
                {
                  content: i,
                  truncation: a
                } = Di(o),
                c = r + 1;
              let l = i;
              if (a.firstLineExceedsLimit) {
                l = `[Line ${c} is ${Oi(Buffer.byteLength(e[r] ?? "", "utf8"))}, exceeds ${Oi(51200)} limit. Use bash: sed -n '${c}p' ${t.path} | head -c 51200]`;
              } else if (a.truncated) {
                const t = c + a.outputLines - 1;
                l += `\n\n[Showing lines ${c}-${t} of ${e.length}. Use offset=${t + 1} to continue.]`;
              } else if (void 0 !== t.limit && r + t.limit < e.length) {
                const n = r + t.limit + 1;
                l += `\n\n[${e.length - (r + t.limit)} more lines in file. Use offset=${n} to continue.]`;
              }
              return new wa.Q({
                result: {
                  case: "success",
                  value: new wa.yP({
                    output: l,
                    truncation: a.truncated ? a : void 0
                  })
                }
              });
            } catch (e) {
              return this.error(e instanceof Error ? e.message : "Unknown read error");
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            _a(r);
          }
        }
        error(e) {
          return new wa.Q({
            result: {
              case: "error",
              value: new wa.tB({
                error: e
              })
            }
          });
        }
      }
      var Sa = r(43464),
        ka = function (e, t, r) {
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
        xa = function (e) {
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
      class Ea {
        constructor(e, t) {
          this.writeExecutor = e, this.workspacePath = t;
        }
        async execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = ka(n, (0, I.VI)(e.withName("LocalPiWriteExecutor.execute")), !1),
              o = Zi(t.path, this.workspacePath);
            return Xi(o, async () => {
              const e = await this.writeExecutor.execute(s.ctx, new ji.hY({
                path: o,
                fileText: t.content,
                toolCallId: r?.execId ?? ""
              }), r);
              switch (e.result.case) {
                case "success":
                  return new Sa.hO({
                    result: {
                      case: "success",
                      value: new Sa.vu({
                        output: `Successfully wrote ${t.content.length} bytes to ${t.path}`
                      })
                    }
                  });
                case "rejected":
                  return new Sa.hO({
                    result: {
                      case: "rejected",
                      value: new Sa.Ye({
                        reason: e.result.value.reason
                      })
                    }
                  });
                case "permissionDenied":
                case "noSpace":
                case "error":
                  return new Sa.hO({
                    result: {
                      case: "error",
                      value: new Sa.OD({
                        error: "error" in e.result.value ? e.result.value.error : `Failed to write ${t.path}`
                      })
                    }
                  });
                default:
                  return new Sa.hO({
                    result: {
                      case: "error",
                      value: new Sa.OD({
                        error: `Failed to write ${t.path}`
                      })
                    }
                  });
              }
            });
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            xa(n);
          }
        }
      }
      var Ia = r(88701);
      function Ta(e) {
        if (void 0 !== e) return {
          journalEpoch: e.journalEpoch,
          seq: Number(e.seq),
          lastEventId: e.lastEventId
        };
      }
      class Ca {
        constructor(e) {
          this.drainer = e;
        }
        async execute(e, t) {
          try {
            void 0 !== t.includeQuotaNotices && this.drainer.setIncludeQuotaNoticesOverride(t.includeQuotaNotices);
            const e = await this.drainer.drain({
              cursor: Ta(t.cursor),
              advance: !1 !== t.advance
            });
            return new Ia.Ev({
              result: {
                case: "success",
                value: new Ia.iS({
                  events: e.events.map(e => new Ia.RZ({
                    v: e.v,
                    eventId: e.event_id,
                    journalEpoch: e.journal_epoch,
                    seq: BigInt(e.seq),
                    tsMs: BigInt(e.ts_ms),
                    kind: e.kind,
                    storeId: e.store_id,
                    originalRelPath: e.original_rel_path,
                    conflictRelPath: e.conflict_rel_path,
                    originalAbsPath: e.original_abs_path,
                    conflictAbsPath: e.conflict_abs_path,
                    preservedBytes: void 0 === e.preserved_bytes ? void 0 : BigInt(e.preserved_bytes),
                    scopeKind: e.scope_kind,
                    limitBytes: void 0 === e.limit_bytes ? void 0 : BigInt(e.limit_bytes),
                    usageBytes: void 0 === e.usage_bytes ? void 0 : BigInt(e.usage_bytes)
                  })),
                  nextCursor: (r = e.nextCursor, new Ia.LK({
                    journalEpoch: r.journalEpoch,
                    seq: BigInt(r.seq),
                    lastEventId: r.lastEventId
                  })),
                  gap: e.gap
                })
              }
            });
          } catch (e) {
            return new Ia.Ev({
              result: {
                case: "error",
                value: new Ia.h6({
                  error: e instanceof Error ? e.message : String(e)
                })
              }
            });
          }
          var r;
        }
      }
      class Pa {
        constructor(e) {
          this.shellStdinWriter = e;
        }
        async execute(e, t) {
          const r = t.shellId;
          try {
            await this.shellStdinWriter(r, t.chars);
          } catch (e) {
            return new T.nt({
              result: {
                case: "error",
                value: new T.Gv({
                  error: `Failed to write to shell ${r} stdin: ${e instanceof Error ? e.message : "Unknown error"}`
                })
              }
            });
          }
          return new T.nt({
            result: {
              case: "success",
              value: new T.tR({
                shellId: r,
                terminalFileLengthBeforeInputWritten: 0
              })
            }
          });
        }
      }
      var Aa = r(91434);
      class Ra {
        constructor(e) {
          this.pastElements = [], this.closed = !1, this.forks = new Set(), this.consume(e);
        }
        async consume(e) {
          try {
            for await (const t of e) {
              this.pastElements.push(t);
              const e = [];
              for (const r of this.forks) e.push(r.write(t).catch(() => {}));
              await Promise.allSettled(e);
            }
          } catch (e) {
            this.error = e instanceof Error ? e : new Error(String(e));
          } finally {
            this.closed = !0;
            for (const e of this.forks) this.error ? e.throw(this.error) : e.close();
            this.forks.clear();
          }
        }
        fork() {
          if (this.closed) {
            const e = this.pastElements,
              t = this.error;
            return async function* () {
              for (const t of e) yield t;
              if (t) throw t;
            }();
          }
          const e = (0, Aa.Jt)(),
            t = this.pastElements.slice();
          this.forks.add(e);
          const r = this;
          return async function* () {
            for (const e of t) yield e;
            try {
              for await (const t of e) yield t;
            } finally {
              r.forks.delete(e);
            }
          }();
        }
      }
      function Ma(e, t) {
        return `${e}:${(0, et.createHash)("sha256").update(t.toBinary()).digest("hex")}`;
      }
      function Ja(e, t) {
        const r = new S({
          max: t?.max ?? 10,
          ttl: t?.ttl
        });
        return {
          async execute(t, n, s) {
            if (!s?.execId) return e.execute(t, n, s);
            const o = Ma(s.execId, n),
              i = r.get(o);
            if (void 0 !== i) return i;
            const a = await e.execute(t, n, s);
            return r.set(o, a), a;
          }
        };
      }
      var Oa = r(91448),
        Ba = r(26885);
      class Da {
        constructor(e, t) {
          this.getCanvasDiagnostics = e, this.beginCanvasSave = t;
        }
        async execute(e, t) {
          let r = () => {};
          const n = new Promise(e => {
            r = e;
          });
          let s;
          if (void 0 === this.beginCanvasSave) s = Promise.resolve(void 0);else try {
            s = this.beginCanvasSave(t.path, {
              typecheckOutcome: n
            }).catch(() => {});
          } catch {
            s = Promise.resolve(void 0);
          }
          try {
            const e = await this.getCanvasDiagnostics(t.path);
            return void 0 === e ? (r("unavailable"), qa(Na(t.path, "diagnostics unavailable"), await s)) : (r(e.some(e => 1 === e.severity) ? "failed" : "passed"), qa(new Oa.GL({
              result: {
                case: "success",
                value: new Oa.uX({
                  path: t.path,
                  diagnostics: e.map(Fa)
                })
              }
            }), await s));
          } catch (e) {
            return r("unavailable"), qa(Na(t.path, e instanceof Error ? e.message : String(e)), await s);
          }
        }
      }
      function qa(e, t) {
        return void 0 === t || (e.saveState = t.saveState, e.canvasId = t.canvasId, e.title = t.title, e.saveDetail = t.saveDetail), e;
      }
      function Na(e, t) {
        return new Oa.GL({
          result: {
            case: "error",
            value: new Oa.HW({
              path: e,
              error: t
            })
          }
        });
      }