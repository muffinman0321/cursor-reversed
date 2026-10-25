function V(e, t) {
        const r = function () {
            const e = H();
            return {
              type: "workspace_readwrite",
              ...(e.writablePaths.length > 0 ? {
                additionalReadwritePaths: e.writablePaths
              } : {}),
              networkPolicy: {
                version: 1,
                default: e.networkDefault,
                allow: ["127.0.0.0/8", "::1/128", "localhost", ...e.allowDomains],
                ...(e.denyDomains.length > 0 ? {
                  deny: e.denyDomains
                } : {})
              },
              networkPolicyStrict: !0,
              skipStatsigDefaults: !0,
              enableSharedBuildCache: !0
            };
          }(),
          n = (void 0 === U && (U = K("CURSOR_FORCED_SHELL_EGRESS_DEPENDENCY_REGEX", "CURSOR_FORCED_SHELL_EGRESS_EXTRA_DEPENDENCY_REGEX", {
            anchorToExecutable: !0
          })), U);
        if (null === n) return r;
        const s = t?.executableCommands ?? [];
        if (t?.parsingFailed || 0 === s.length) return r;
        if (q.test(e)) return r;
        const o = (void 0 === L && (L = K("CURSOR_FORCED_SHELL_EGRESS_SOURCE_REGEX", "CURSOR_FORCED_SHELL_EGRESS_EXTRA_SOURCE_REGEX")), L);
        for (const e of s) {
          const t = e.fullText?.trim() || e.name?.trim() || "";
          if (!t || o?.test(t) || N.test(t)) return r;
        }
        return s.every(e => n.test(e.fullText?.trim() || e.name?.trim() || "")) ? function () {
          const e = H();
          return {
            type: "workspace_readwrite",
            ...(e.writablePaths.length > 0 ? {
              additionalReadwritePaths: e.writablePaths
            } : {}),
            networkPolicy: {
              version: 1,
              default: "allow",
              ...(e.dependencyDenyDomains.length > 0 ? {
                deny: e.dependencyDenyDomains
              } : {})
            },
            skipStatsigDefaults: !0,
            enableSharedBuildCache: !0
          };
        }() : r;
      }
      var Y = r(13574);
      function Q(e) {
        if (!e) return;
        let t;
        return "allow" === e.default ? t = Y.h1.ALLOW : "deny" === e.default && (t = Y.h1.DENY), new Y.RB({
          version: e.version,
          defaultAction: t,
          deny: e.deny ?? [],
          allow: e.allow ?? [],
          logging: e.logging ? (r = e.logging, new Y.Qq({
            decisionLogPath: r.decisionLogPath,
            logFormat: r.logFormat
          })) : void 0
        });
        var r;
      }
      function X(e) {
        const t = function (e) {
          if (!e) return;
          const t = {};
          if (void 0 !== e.version && (t.version = e.version), void 0 !== e.defaultAction) switch (e.defaultAction) {
            case Y.h1.ALLOW:
              t.default = "allow";
              break;
            case Y.h1.DENY:
              t.default = "deny";
          }
          return e.deny && e.deny.length > 0 && (t.deny = e.deny), e.allow && e.allow.length > 0 && (t.allow = e.allow), e.logging && (t.logging = function (e) {
            const t = {};
            return e.decisionLogPath && (t.decisionLogPath = e.decisionLogPath), "jsonl" === e.logFormat && (t.logFormat = "jsonl"), t;
          }(e.logging)), t;
        }(e.networkPolicy);
        return t || (e.networkAccess ? (0, P.T6)() : (0, P.Po)());
      }
      function Z(e) {
        switch (e) {
          case "system":
            return Y.Sz.SYSTEM;
          case "workspace":
            return Y.Sz.WORKSPACE;
          default:
            return Y.Sz.UNSPECIFIED;
        }
      }
      function ee(e) {
        const t = function (e) {
            switch (e) {
              case Y.Sz.SYSTEM:
                return "system";
              case Y.Sz.WORKSPACE:
                return "workspace";
              case Y.Sz.UNSPECIFIED:
              default:
                return;
            }
          }(e.readBoundary),
          r = e.additionalReadPaths ?? [];
        return {
          readBoundary: t,
          additionalReadPaths: "workspace" === t && r.length > 0 ? r : void 0
        };
      }
      function te(e) {
        if (!e) return {
          type: "insecure_none"
        };
        switch (e.type) {
          case Y.vc.INSECURE_NONE:
          case Y.vc.UNSPECIFIED:
            return {
              type: "insecure_none",
              allowlistEscalated: e.allowlistEscalated,
              enableSharedBuildCache: e.enableSharedBuildCache,
              debugOutputDir: e.debugOutputDir,
              captureDenies: e.captureDenies
            };
          case Y.vc.WORKSPACE_READWRITE:
            return {
              type: "workspace_readwrite",
              networkPolicy: X(e),
              skipStatsigDefaults: e.skipStatsigDefaults,
              additionalReadwritePaths: e.additionalReadwritePaths,
              additionalReadonlyPaths: e.additionalReadonlyPaths,
              disableTmpWrite: e.disableTmpWrite,
              enableSharedBuildCache: e.enableSharedBuildCache,
              debugOutputDir: e.debugOutputDir,
              captureDenies: e.captureDenies,
              networkPolicyStrict: e.networkPolicyStrict,
              ...ee(e)
            };
          case Y.vc.WORKSPACE_READONLY:
            return {
              type: "workspace_readonly",
              networkPolicy: X(e),
              skipStatsigDefaults: e.skipStatsigDefaults,
              additionalReadonlyPaths: e.additionalReadonlyPaths,
              disableTmpWrite: e.disableTmpWrite,
              enableSharedBuildCache: e.enableSharedBuildCache,
              debugOutputDir: e.debugOutputDir,
              captureDenies: e.captureDenies,
              networkPolicyStrict: e.networkPolicyStrict,
              ...ee(e)
            };
          default:
            return {
              type: "insecure_none"
            };
        }
      }
      function re(e) {
        if (e) return "insecure_none" === e.type ? new Y.Mw({
          type: Y.vc.INSECURE_NONE,
          allowlistEscalated: e.allowlistEscalated,
          enableSharedBuildCache: e.enableSharedBuildCache,
          debugOutputDir: e.debugOutputDir,
          captureDenies: e.captureDenies
        }) : "workspace_readwrite" === e.type ? new Y.Mw({
          type: Y.vc.WORKSPACE_READWRITE,
          networkAccess: (0, P.$b)(e.networkPolicy),
          skipStatsigDefaults: e.skipStatsigDefaults,
          additionalReadwritePaths: e.additionalReadwritePaths ?? [],
          additionalReadonlyPaths: e.additionalReadonlyPaths ?? [],
          disableTmpWrite: e.disableTmpWrite,
          enableSharedBuildCache: e.enableSharedBuildCache,
          debugOutputDir: e.debugOutputDir,
          captureDenies: e.captureDenies,
          networkPolicy: Q(e.networkPolicy),
          networkPolicyStrict: e.networkPolicyStrict,
          readBoundary: Z(e.readBoundary),
          additionalReadPaths: "workspace" === e.readBoundary ? e.additionalReadPaths ?? [] : []
        }) : "workspace_readonly" === e.type ? new Y.Mw({
          type: Y.vc.WORKSPACE_READONLY,
          networkAccess: (0, P.$b)(e.networkPolicy),
          skipStatsigDefaults: e.skipStatsigDefaults,
          additionalReadonlyPaths: e.additionalReadonlyPaths ?? [],
          disableTmpWrite: e.disableTmpWrite,
          enableSharedBuildCache: e.enableSharedBuildCache,
          debugOutputDir: e.debugOutputDir,
          captureDenies: e.captureDenies,
          networkPolicy: Q(e.networkPolicy),
          networkPolicyStrict: e.networkPolicyStrict,
          readBoundary: Z(e.readBoundary),
          additionalReadPaths: "workspace" === e.readBoundary ? e.additionalReadPaths ?? [] : []
        }) : new Y.Mw({
          type: Y.vc.INSECURE_NONE
        });
      }
      function ne(e) {
        return " " === e || "\t" === e || "\n" === e || "\r" === e || " " === e || "​" === e || "‌" === e || "‍" === e || "\ufeff" === e;
      }
      function se(e) {
        let t = "",
          r = !1;
        for (const n of e) ne(n) ? r = !0 : (r && t.length > 0 && (t += " "), r = !1, t += n);
        return t;
      }
      function oe(e) {
        return e.length > 0 && [...e].every(e => "*" === e);
      }
      function ie(e) {
        const t = e.indexOf(":");
        if (t <= 0) return;
        const r = e.slice(0, t).trim();
        return [...r].some(e => 0 === e.trim().length) ? void 0 : {
          executablePattern: r,
          argsPattern: e.slice(t + 1).trim()
        };
      }
      function ae(e, t) {
        const r = e.trim(),
          n = function (e) {
            return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          }(r),
          s = `^${n.replace(/\\\*/g, ".*")}$`;
        try {
          return new RegExp(s).test(t);
        } catch {
          return r === t;
        }
      }
      function ce({
        command: e,
        parsingResult: t
      }) {
        return [...new Set([e, ...t.executableCommands.map(e => e.fullText)])];
      }
      const le = {
        a: "",
        b: "\b",
        e: "",
        E: "",
        f: "\f",
        n: "\n",
        r: "\r",
        t: "\t",
        v: "\v",
        "\\": "\\",
        "'": "'",
        '"': '"',
        "?": "?"
      };
      function ue(e) {
        let t = "",
          r = "plain",
          n = 0;
        for (; n < e.length;) {
          const s = e[n];
          if ("plain" === r) {
            "$" === s && "'" === e[n + 1] ? (r = "ansi", n += 2) : "$" === s && '"' === e[n + 1] ? (r = "double", n += 2) : "'" === s ? (r = "single", n++) : '"' === s ? (r = "double", n++) : "\\" === s && n + 1 < e.length ? ("\n" !== e[n + 1] && (t += e[n + 1]), n += 2) : (t += s, n++);
            continue;
          }
          if ("single" === r) {
            "'" === s ? r = "plain" : t += s, n++;
            continue;
          }
          if ("double" === r) {
            if ('"' === s) {
              r = "plain", n++;
              continue;
            }
            if ("\\" === s && n + 1 < e.length) {
              const r = e[n + 1];
              if ("$" === r || "`" === r || '"' === r || "\\" === r || "\n" === r) {
                "\n" !== r && (t += r), n += 2;
                continue;
              }
            }
            t += s, n++;
            continue;
          }
          if ("'" === s) {
            r = "plain", n++;
            continue;
          }
          if ("\\" !== s || n + 1 >= e.length) {
            t += s, n++;
            continue;
          }
          const o = e[n + 1],
            i = le[o];
          if (void 0 !== i) {
            t += i, n += 2;
            continue;
          }
          const a = "x" === o ? e.slice(n + 2).match(/^[0-9a-fA-F]{1,2}/)?.[0] : "u" === o ? e.slice(n + 2).match(/^[0-9a-fA-F]{1,4}/)?.[0] : "U" === o ? e.slice(n + 2).match(/^[0-9a-fA-F]{1,8}/)?.[0] : e.slice(n + 1).match(/^[0-7]{1,3}/)?.[0],
            c = "u" === o || "U" === o,
            l = "x" === o || c ? 16 : 8;
          if (void 0 !== a) {
            const e = Number.parseInt(a, l);
            if (!c || e <= 1114111) {
              t += c ? String.fromCodePoint(e) : String.fromCharCode(e), n += a.length + (16 === l ? 2 : 1);
              continue;
            }
          }
          t += o, n += 2;
        }
        return se(t);
      }
      function de({
        rule: e,
        command: t
      }) {
        const r = se(e).trim();
        return 0 !== r.length && (null !== function (e) {
          const t = se(e).trim();
          if (0 === t.length) return "Rule cannot be empty";
          if (t.length > 512) return "Rule cannot exceed 512 characters";
          if (oe(t)) return "Rule cannot match every command; be more specific than wildcards alone";
          if (t.startsWith(":")) return "Colon rules need an executable before `:` (e.g. `aws:*s3 rm*`)";
          const r = ie(t);
          if (void 0 !== r) {
            const {
              executablePattern: e,
              argsPattern: t
            } = r;
            if (oe(e) && (0 === t.length || oe(t))) return "Rule cannot match every command; narrow the executable or argument pattern";
          }
          return null;
        }(r) || [t.trim(), se(t).trim(), ue(t).trim()].some(e => function (e, t) {
          const r = ie(e);
          if (void 0 !== r) {
            const {
                executablePattern: e,
                argsPattern: n
              } = r,
              s = t.indexOf(" "),
              o = -1 === s ? t : t.slice(0, s),
              i = -1 === s ? "" : t.slice(s + 1).trim();
            if (ae(e, o) && ae(n, i)) return !0;
          }
          if (e.includes("*")) return ae(e, t);
          return t === e || t.startsWith(`${e} `);
        }(r, e)));
      }
      function pe({
        matchForms: e,
        blockedCommands: t
      }) {
        const r = t.map(e => e.trim()).filter(e => e.length > 0);
        if (0 === r.length) return;
        const n = e.map(e => e.trim()).filter(e => e.length > 0),
          s = n.length > 0 ? n : [""];
        for (const e of r) if (s.some(t => de({
          rule: e,
          command: t
        }))) return e;
      }
      function me(e) {
        return `Denied: this command was blocked by administrator policy (denylist rule: ${e}) and was not executed. It cannot be approved from this conversation; only a user can run it manually outside the agent. You may continue working on the task.`;
      }
      function he({
        command: e,
        parsingResult: t,
        blockedCommands: r
      }) {
        if (0 === r.length) return;
        if (t.parsingFailed || 0 === t.executableCommands.length) return "Denied: this command could not be conclusively analyzed against your team's administrator command denylist, so it was blocked (fail-closed) and was not executed. It cannot be approved from this conversation; only a user can run it manually outside the agent. You may continue working on the task.";
        const n = pe({
          matchForms: ce({
            command: e,
            parsingResult: t
          }),
          blockedCommands: r
        });
        return void 0 === n ? void 0 : me(n);
      }
      var fe = r(48161),
        ge = r(33002),
        ye = r(68505);
      const we = ["Desktop", "Documents", "Downloads", "Music", "Movies", "Pictures", "Library", ".Trash"],
        ve = "/Volumes";
      function _e(e) {
        const t = e.replace(/\/{2,}/g, "/");
        return t.length > 1 && t.endsWith("/") ? t.slice(0, -1) : t;
      }
      function be(e, t) {
        if ("darwin" !== t.platform) return [];
        const r = _e(e),
          n = r.toLowerCase(),
          s = _e(t.homeDirectory),
          o = "/" === r ? 1 : r.split("/").length;
        return [...we.map(e => `${s}/${e}`), ve].filter(e => {
          return (t = e.toLowerCase()) !== (r = n) && t.startsWith(r.endsWith("/") ? r : `${r}/`);
          var t, r;
        }).map(e => {
          const t = e.split("/").slice(o).join("/");
          return `${"/" === r ? "" : r}/${t}`;
        });
      }
      var Se = r(65716),
        ke = r(46842),
        xe = r(86613),
        Ee = r(70406);
      class Ie {
        constructor({
          ttlMs: e,
          now: t = Date.now
        }) {
          this.entries = new Map(), this.ttlMs = "function" == typeof e ? e : Ie.validated(e), this.now = t;
        }
        static validated(e) {
          if (!Number.isFinite(e) || e <= 0) throw new Error(`TTL cache requires a positive ttlMs, got ${e}`);
          return () => e;
        }
        get(e) {
          const t = this.entries.get(e);
          if (void 0 !== t) {
            if (!(t.expiresAtMs <= this.now())) return t.value;
            this.entries.delete(e);
          }
        }
        has(e) {
          const t = this.entries.get(e);
          return void 0 !== t && (!(t.expiresAtMs <= this.now()) || (this.entries.delete(e), !1));
        }
        set(e, t) {
          this.entries.set(e, {
            value: t,
            expiresAtMs: this.now() + this.ttlMs()
          });
        }
        delete(e) {
          return this.entries.delete(e);
        }
        clear() {
          this.entries.clear();
        }
      }
      let Te;
      function Ce(e) {
        Te = e;
      }
      function Pe() {
        return void 0 !== Te;
      }
      function Ae(e) {
        if (void 0 !== Te) try {
          Te(e);
        } catch {}
      }
      var Re = function (e, t, r) {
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
        Me = function (e) {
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
      function Je(e) {
        if (e.aborted) return {
          aborted: Promise.resolve("aborted"),
          [Symbol.dispose]() {}
        };
        let t = () => {};
        const r = new Promise(e => {
          t = () => e("aborted");
        });
        return e.addEventListener("abort", t, {
          once: !0
        }), {
          aborted: r,
          [Symbol.dispose]() {
            e.removeEventListener("abort", t);
          }
        };
      }
      function Oe(e, {
        root: t,
        searchPaths: r = [],
        includeGlobs: n = [],
        excludeGlobs: s = [],
        caseSensitive: o = !1,
        cursorIgnoreFiles: i = [],
        sandboxPolicy: a = {
          type: "insecure_none"
        },
        noIgnoreVcs: c = !1,
        followSymlinks: l = !1,
        source: u = "ripwalk"
      }) {
        const d = ["--files", "--hidden", "--no-require-git", "--no-config", "--color=never"],
          p = function (e = process.env) {
            const t = e.CURSOR_RIPWALK_THREADS?.trim();
            if (void 0 !== t && "" !== t) {
              const e = Number(t);
              if (Number.isInteger(e) && e >= 0) return 0 === e ? void 0 : e;
            }
            return Math.min(2, (0, fe.availableParallelism)());
          }();
        void 0 !== p && d.push("--threads", String(p)), l && d.push("--follow"), c && d.push("--no-ignore-vcs"), o && d.push("--case-sensitive");
        for (const e of i) d.push("--cursor-ignore", e);
        for (const e of n) d.push("--iglob", e);
        for (const e of s) d.push("--iglob", `!${e}`);
        r.length > 0 && d.push("--", ...r);
        let m,
          h = !1;
        const f = new Promise(e => {
          m = e;
        });
        return {
          lines: async function* () {
            const r = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = Re(r, function (e, t, r, n) {
                const s = (0, P.spawnInSandbox)((0, P.Ko)(), t, {
                    cwd: r
                  }, n),
                  o = [];
                s.stderr?.on("data", e => {
                  o.push(e);
                });
                const i = new Promise((e, t) => {
                  s.on("error", t), s.on("close", t => e(t ?? 0));
                });
                if (i.catch(() => {}), !s.stdout) throw new Error("No stdout from ripgrep process");
                const a = Je(e.signal);
                return {
                  stdout: s.stdout,
                  processExit: i,
                  stderr: () => Buffer.concat(o).toString(),
                  aborted: a.aborted,
                  [Symbol.dispose]() {
                    a[Symbol.dispose](), s.kill();
                  }
                };
              }(e, d, t, a), !1);
              Pe() && Ae({
                timestamp: Date.now(),
                source: u,
                mode: "files",
                patternLength: 0,
                hasPath: !0,
                includeGlobCount: n.length,
                excludeGlobCount: s.length,
                sandboxPolicyType: a.type
              });
              let i = 0;
              const c = async function* (e) {
                let t = "";
                for await (const r of e) {
                  t += r.toString();
                  const e = t.split("\n");
                  t = e.pop() ?? "", yield* e;
                }
                t && (yield t);
              }(o.stdout)[Symbol.asyncIterator]();
              for (;;) {
                const e = await Promise.race([c.next(), o.aborted]);
                if ("aborted" === e) {
                  h = !0, m(!0);
                  break;
                }
                if (e.done) break;
                i++, yield e.value;
              }
              if (i > 0) ;else if (!h) {
                const e = await o.processExit;
                if (0 !== e && 1 !== e) {
                  const t = o.stderr();
                  throw new Error(`Ripgrep failed (exit ${e}) with no results${t ? `: ${t}` : ""}`);
                }
              }
              h || m(!1);
            } catch (e) {
              r.error = e, r.hasError = !0;
            } finally {
              Me(r);
            }
          }(),
          didTimeout: f
        };
      }
      var Be = function (e, t, r) {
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
        De = function (e) {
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
      let qe;
      function Ne({
        root: e,
        searchPaths: t = [],
        includeGlobs: r = [],
        excludeGlobs: n = [],
        caseSensitive: s = !1,
        cursorIgnoreFiles: o = [],
        sandboxPolicy: i = {
          type: "insecure_none"
        },
        noIgnoreVcs: a = !1,
        followSymlinks: c = !1
      }) {
        return JSON.stringify({
          root: e,
          searchPaths: t,
          includeGlobs: r,
          excludeGlobs: n,
          caseSensitive: s,
          cursorIgnoreFiles: o,
          sandboxPolicy: i,
          noIgnoreVcs: a,
          followSymlinks: c
        });
      }
      class Fe {
        constructor(e = () => function (e = process.env) {
          if (void 0 !== qe) return qe;
          const t = e.CURSOR_RIPWALK_CACHE_TTL_MS?.trim();
          if (void 0 !== t && "" !== t) {
            const e = Number(t);
            if (Number.isFinite(e) && e > 0) return e;
          }
          return 2e4;
        }()) {
          this.cache = new Ie({
            ttlMs: e
          });
        }
        clear() {
          this.cache.clear();
        }
        delete(e) {
          this.cache.delete(Ne(e));
        }
        walk(e, t) {
          const r = Ne(t);
          let n,
            s = !1,
            o = !1;
          const i = new Promise(e => {
              n = e;
            }),
            a = e => {
              o || (o = !0, n(e));
            },
            c = async function* () {
              const n = this.cache.get(r);
              if (void 0 !== n) {
                const t = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const o = Be(t, Je(e.signal), !1),
                    i = await Promise.race([n.linesPromise.then(e => ({
                      type: "lines",
                      lines: e
                    }), e => ({
                      type: "error",
                      error: e
                    })), o.aborted.then(() => ({
                      type: "aborted"
                    }))]);
                  if ("aborted" === i.type) return s = !0, void a(!0);
                  if ("lines" === i.type) return a(!1), void (yield* i.lines);
                  this.cache.get(r) === n && this.cache.delete(r);
                } catch (e) {
                  t.error = e, t.hasError = !0;
                } finally {
                  De(t);
                }
              }
              let o, i;
              const c = {
                linesPromise: new Promise((e, t) => {
                  o = e, i = t;
                })
              };
              c.linesPromise.catch(() => {}), this.cache.set(r, c);
              const l = [];
              let u,
                d = !1;
              try {
                const r = Oe(e, t);
                for await (const e of r.lines) l.push(e), yield e;
                if (await r.didTimeout) return s = !0, u = new Error("Ripwalk aborted before cacheable result was available"), void a(!0);
                d = !0;
              } catch (e) {
                throw u = e, e;
              } finally {
                d ? o?.(l) : (this.cache.get(r) === c && this.cache.delete(r), i?.(u ?? new Error("Ripwalk terminated before cacheable result was available"))), s || a(!1);
              }
            }.bind(this);
          return {
            lines: c(),
            didTimeout: i
          };
        }
      }
      var Ue = r(15071);
      async function Le(e, t, r) {
        try {
          return (await t.exec(e, r, ["rev-parse", "--show-toplevel"], {
            caller: "findGitRoot"
          })).stdout.trim();
        } catch {
          return null;
        }
      }
      async function $e(e, t, r) {
        try {
          return (await t.exec(e, r, ["config", "--get", "remote.origin.url"], {
            caller: "getGitRemoteUrl"
          })).stdout.trim();
        } catch {
          return;
        }
      }
      function je(e) {
        const t = e.trim();
        if ("" === t) return t;
        try {
          const e = new URL(t);
          return e.username = "", e.password = "", e.toString();
        } catch {
          return t;
        }
      }
      function Ge(e) {
        let t = e.trim();
        t.startsWith("git@") && (t = `https://${t.slice(4).replace(":", "/")}`), /^[a-z][a-z0-9+.-]*:\/\//i.test(t) && !/^https?:\/\//i.test(t) && (t = t.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://")), /^https?:\/\//i.test(t) || (t = `https://${t}`);
        try {
          const e = new URL(t),
            r = e.pathname.replace(/\/+$/, "").replace(/\.git$/i, "").replace(/\/+$/, "");
          return e.hostname + r;
        } catch {
          return t = t.replace(/^https?:\/\//i, ""), t = t.replace(/[?#].*$/, ""), t = t.replace(/\/+$/, ""), t = t.replace(/\.git$/i, ""), t = t.replace(/\/+$/, ""), t;
        }
      }
      const ze = ["**/node_modules/**", "**/.git/**", "**/.turbo/**", "**/.next/**", "**/.cache/**", "**/.pnpm/**", "**/.yarn/**", "**/dist/**", "**/build/**", "**/out/**", "**/target/**", "**/.vscode/**", "**/.idea/**", "**/venv/**", "**/__pycache__/**", "**/logs/**", "**/tmp/**", "**/temp/**"];
      function We(e, t) {
        return be(e, t).map(t => `/${s.posix.relative(e, t)}`);
      }
      const He = [".gitignore", ".cursorignore"];
      function Ke(e) {
        return e;
      }
      async function Ve(e) {
        if (!(0, s.isAbsolute)(e)) return null;
        const t = await (0, M.DN)(e);
        return null === t ? null : t;
      }
      async function Ye(e) {
        return e.getShellSandboxIgnoreMapping ? e.getShellSandboxIgnoreMapping() : e.getCursorIgnoreMapping();
      }
      class Qe {
        constructor(e, t, r) {
          this.ignoreServicePromise = Ze.init((0, ge.q6)(), e, r ?? [process.cwd()], t);
        }
        isIgnoredByAny(e) {
          return this.ignoreServicePromise.then(t => t.isIgnoredByAny(e));
        }
        isGitIgnored(e) {
          return this.ignoreServicePromise.then(t => t.isGitIgnored(e));
        }
        isCursorIgnored(e) {
          return this.ignoreServicePromise.then(t => t.isCursorIgnored(e));
        }
        isRepoBlocked(e) {
          return this.ignoreServicePromise.then(t => t.isRepoBlocked(e));
        }
        listCursorIgnoreFilesByRoot(e) {
          return this.ignoreServicePromise.then(t => t.listCursorIgnoreFilesByRoot(e));
        }
        getCursorIgnoreMapping() {
          return this.ignoreServicePromise.then(e => e.getCursorIgnoreMapping());
        }
        getShellSandboxIgnoreMapping() {
          return this.ignoreServicePromise.then(e => e.getShellSandboxIgnoreMapping());
        }
        getGitIgnoreMapping() {
          return this.ignoreServicePromise.then(e => e.getGitIgnoreMapping());
        }
        getRepoBlockExcludeGlobs(e) {
          return this.ignoreServicePromise.then(t => t.getRepoBlockExcludeGlobs(e));
        }
        handleCursorIgnoreCreated(e) {
          return this.ignoreServicePromise.then(t => t.handleCursorIgnoreCreated(e));
        }
        handleCursorIgnoreChanged(e) {
          return this.ignoreServicePromise.then(t => t.handleCursorIgnoreChanged(e));
        }
        handleCursorIgnoreDeleted(e) {
          return this.ignoreServicePromise.then(t => t.handleCursorIgnoreDeleted(e));
        }
      }
      const Xe = Math.min(8, Math.max(1, Math.floor(fe.availableParallelism() / 2)));