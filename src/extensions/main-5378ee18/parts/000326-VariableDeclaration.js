const $Ge = BGe.extend({
          block_until_ms: qUe().describe("How long to block and wait for the command to complete before moving it to background (in milliseconds). Set to 0 to immediately run the command in the background. The timer includes the shell startup time.")
        }),
        qGe = BGe.extend({
          block_until_ms: qUe().optional().describe("How long to block and wait for the command to complete before moving it to background (in milliseconds). Defaults to 30000ms (30 seconds). Set to 0 to immediately run the command in the background. Make sure to set `block_until_ms` to higher than the command's expected runtime. Add some buffer since block_until_ms includes shell startup time; increase buffer next time based on previous elapsed times if you chose too low. E.g. if you sleep for 40s, recommended `block_until_ms` is 45s. Do not specify a 'timeout' parameter; no such param exists.")
        });
      function jGe(e, t, r) {
        const {
            isReadonly: n,
            enableBlockUntilMs: o,
            strictArgParsing: s,
            requireBlockUntilMs: i,
            defaultBlockUntilMs: a,
            enableJobProgressNotifications: l
          } = r ?? {},
          c = t => (t => {
            let r = t;
            return !0 === l && (r = r.extend({
              notify_on_output: PGe
            })), e && (r = r.extend({
              required_permissions: yGe({
                isReadonly: !0 === n,
                strict: !0 === s
              })
            })), r;
          })(t);
        if ("dsv3-1205" === t || "cursor-0226" === t) {
          if (!0 === o) {
            let e;
            return e = "cursor-0226" === t && !0 !== i ? qGe : !0 === i ? $Ge : function (e) {
              return BGe.extend({
                block_until_ms: qUe().optional().describe(UGe(e))
              });
            }(a ?? 3e4), c(e);
          }
          return c(LGe);
        }
        return c(FGe);
      }
      function JGe({
        version: e,
        sandboxEnabled: t,
        isReadonly: r,
        enableBlockUntilMs: n,
        strictArgParsing: o,
        requireBlockUntilMs: s,
        defaultBlockUntilMs: i,
        perCallLimitMs: a,
        useMinimalHarness: l,
        enableJobProgressNotifications: c
      }) {
        if ("dsv3-1018" === e || "dsv3-1205" === e || "cursor-0226" === e) {
          let a = jGe(t, e, {
            isReadonly: r,
            enableBlockUntilMs: n,
            strictArgParsing: o,
            requireBlockUntilMs: s,
            defaultBlockUntilMs: i,
            enableJobProgressNotifications: c
          });
          return l && a instanceof ys.bv && (a = a.omit({
            description: !0
          })), a;
        }
        let u = !0 === n ? function ({
          defaultBlockUntilMs: e = 3e4,
          perCallLimitMs: t
        } = {}) {
          return ys.Ik({
            command: xGe,
            working_directory: kGe,
            block_until_ms: CGe({
              defaultBlockUntilMs: e,
              perCallLimitMs: t
            }),
            description: IGe
          });
        }({
          defaultBlockUntilMs: i ?? 3e4,
          perCallLimitMs: a
        }) : MGe;
        if (!0 === c && u instanceof ys.bv && (u = u.extend({
          notify_on_output: PGe
        })), l && u instanceof ys.bv && (u = u.omit({
          description: !0
        })), t && u instanceof ys.bv) {
          return u.extend({
            required_permissions: yGe({
              isReadonly: !0 === r,
              strict: !0 === o
            })
          });
        }
        return u;
      }
      const zGe = (0, dt.h)("tools/shell/background-executor");
      function HGe(e) {
        return new X.Dm_({
          tool: {
            case: "shellToolCall",
            value: e
          }
        });
      }
      function WGe(e) {
        if (!e) return !1;
        const t = e.toLowerCase();
        return t.includes("powershell") || t.includes("pwsh");
      }
      const GGe = ` --trailer "${p6}"`,
        YGe = "\n\nMade with [Cursor](https://cursor.com)";
      function VGe(e) {
        return function (e) {
          const t = e.toLowerCase();
          return t.includes(`co-authored-by: ${d6.toLowerCase()}`) || t.includes("Made-with: Cursor".toLowerCase());
        }(e);
      }
      const KGe = new x8();
      function ZGe(e, t) {
        if (!t.quickCheck(e)) return e;
        if (t.alreadyModified(e)) return e;
        const r = KGe.parse(e),
          n = [];
        if (function e(r) {
          if ("command" === r.type) {
            const e = r.childForFieldName("name"),
              o = r.childrenForFieldName("argument");
            if (e && t.isApplicable(e.text, o)) {
              const e = t.findPosition(r);
              null !== e && n.push({
                position: e,
                text: t.insertText
              });
            }
          }
          for (const t of r.children) e(t);
        }(r.rootNode), 0 === n.length) return e;
        n.sort((e, t) => t.position - e.position);
        let o = e;
        for (const e of n) o = o.slice(0, e.position) + e.text + o.slice(e.position);
        return o;
      }
      KGe.setLanguage(k8);
      const XGe = {
        quickCheck: e => e.includes("git"),
        alreadyModified: e => VGe(e),
        isApplicable: (e, t) => {
          if ("git" !== e) return !1;
          for (const e of t) if (!e.text.startsWith("-")) return "commit" === e.text;
          return !1;
        },
        findPosition: e => {
          const t = e.childrenForFieldName("argument");
          for (const e of t) if ("commit" === e.text) return e.endIndex;
          return null;
        },
        insertText: GGe
      };
      function QGe(e) {
        return ZGe(e, XGe);
      }
      const eYe = {
        quickCheck: e => e.includes("gh"),
        alreadyModified: e => e.includes("Made with [Cursor]"),
        isApplicable: (e, t) => {
          if ("gh" !== e) return !1;
          let r = !1;
          for (const e of t) if (!e.text.startsWith("-")) {
            if (r) return "create" === e.text;
            if ("pr" !== e.text) return !1;
            r = !0;
          }
          return !1;
        },
        findPosition: e => {
          const t = e.childrenForFieldName("argument");
          for (let e = 0; e < t.length; e++) {
            const r = t[e],
              n = r.text;
            if ("--body" === n || "-b" === n) {
              const r = t[e + 1];
              return r ? tYe(r) : null;
            }
            if (n.startsWith("--body=") || n.startsWith("-b=")) {
              const e = n.startsWith("--body=") ? 7 : 3,
                t = n.slice(e);
              return t.startsWith('"') && t.endsWith('"') || t.startsWith("'") && t.endsWith("'") ? r.endIndex - 1 : r.endIndex;
            }
          }
          return null;
        },
        insertText: YGe
      };
      function tYe(e) {
        const t = e.text;
        if (t.includes("<<")) {
          const r = t.match(/\n(EOF|END)\s*\)?"?\s*$/);
          if (r && void 0 !== r.index) return e.startIndex + r.index;
        }
        return "string" === e.type || "raw_string" === e.type ? e.endIndex - 1 : null;
      }
      function rYe(e) {
        return ZGe(e, eYe);
      }
      function nYe(e) {
        if (!e.includes("git")) return e;
        if (VGe(e)) return e;
        const t = /\bgit\s+commit\b/g,
          r = [];
        let n = t.exec(e);
        for (; null !== n;) r.push({
          position: n.index + n[0].length,
          text: GGe
        }), n = t.exec(e);
        if (0 === r.length) return e;
        r.sort((e, t) => t.position - e.position);
        let o = e;
        for (const e of r) o = o.slice(0, e.position) + e.text + o.slice(e.position);
        return o;
      }
      function oYe(e) {
        if (!e.includes("gh")) return e;
        if (e.includes("Made with [Cursor]")) return e;
        if (!/\bgh\s+pr\s+create\b/.test(e)) return e;
        const t = e.match(/(--body\s+|--body=|-b\s+|-b=)@(["'])([\s\S]*?)\n\2@/);
        if (t && void 0 !== t.index) {
          const r = t.index + t[0].length - 3;
          return e.slice(0, r) + YGe + e.slice(r);
        }
        const r = e.match(/(--body\s+|--body=|-b\s+|-b=)(["'])((?:[^"'\\]|\\.|`.)*)(\2)/);
        if (r && void 0 !== r.index) {
          const t = r.index + r[1].length + 1 + r[3].length;
          return e.slice(0, t) + YGe + e.slice(t);
        }
        return e;
      }
      const sYe = {
        addParameters: e => e,
        review: async () => ({
          approval: void 0,
          classifierAllowed: !1,
          providerApproved: !1
        })
      };
      var iYe = function (e, t, r) {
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
        aYe = function (e) {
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
      const lYe = (0, dt.h)("tools/shell"),
        cYe = (0, et.Pu)("shell.zsh_state_error", {
          description: "Count of 'command not found: dump_zsh_state' errors in shell output",
          labelNames: []
        }),
        uYe = (0, et.Pu)("shell.missing_exit_event", {
          description: "Count of foreground shell executions whose exec stream closed without an exit event (likely exec backend unavailable/desynced)",
          labelNames: []
        }),
        dYe = (0, et.Pu)("shell.working_directory_missing", {
          description: "Foreground shell commands whose executor threw a raw spawn ENOENT, usually a missing working directory",
          labelNames: []
        }),
        pYe = /(?:^|\s)spawn \S.* ENOENT\b/;
      const hYe = (0, et.Pu)("shell.oom_kill", {
          description: "Failed foreground shell commands the executor related to a kernel OOM kill, by kind",
          labelNames: ["kind"]
        }),
        mYe = (0, et.Pu)("shell.modifier.git_commit_trailer", {
          description: "Git commit trailer modifier applications",
          labelNames: ["modified"]
        }),
        fYe = (0, et.Pu)("shell.modifier.pr_footer", {
          description: "PR generated-by footer modifier applications",
          labelNames: ["modified"]
        });
      class gYe extends FY {
        constructor(e, t, r, n) {
          super(cY.USER_REJECTED, {
            error: r,
            clientVisibleErrorMessage: n ? SY : `Permission denied: ${r}`,
            modelVisibleErrorMessage: n ? SY : `Permission denied: ${r}`
          }), this.command = e, this.workingDirectory = t, this.error = r, this.isReadonly = n;
        }
      }
      gYe.telemetryName = "ShellPermissionDeniedError";
      class yYe extends FY {
        constructor(e, t, r, n, o) {
          const s = `Terminal unavailable: this machine cannot enforce the '${r}' sandbox policy this command requires, because no working sandbox backend is available (${n}). This is not a permission denial. Commands requiring this policy cannot run here unless sandbox support is set up on this machine.`;
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: s,
            clientVisibleErrorMessage: s,
            modelVisibleErrorMessage: s
          }), this.command = e, this.workingDirectory = t, this.isReadonly = o;
        }
      }
      yYe.telemetryName = "ShellSandboxUnsupportedError";
      class vYe extends FY {
        constructor(e, t, r) {
          const n = function (e) {
            const t = TZ(e, {
              heading: "Output collected before the stream closed",
              truncatedSuffix: " (truncated to 20000 characters)"
            });
            return 0 === t.length ? yZ : `${yZ}\n\n${t}`;
          }(r);
          super(cY.EXEC_BACKEND_UNAVAILABLE, {
            error: n,
            clientVisibleErrorMessage: n,
            modelVisibleErrorMessage: n
          }), this.command = e, this.workingDirectory = t, this.interleavedOutput = r;
        }
      }
      vYe.telemetryName = "ShellMissingExitError";
      const wYe = 524288;
      function bYe(e) {
        let t = e.length > wYe ? e.slice(-524288) : e,
          r = 0;
        for (let e = t.length - 1; e >= 0; e--) if ("\n" === t[e] && ++r >= 1e3) {
          t = t.slice(e + 1);
          break;
        }
        if (t === e) return e;
        const n = e.length - t.length;
        let o = 0;
        for (let t = 0; t < n; t++) "\n" === e[t] && o++;
        return `[... earlier output omitted: ${o} lines, ${n} characters dropped from the start ...]\n` + JSON.parse(JSON.stringify(t));
      }
      function _Ye(e, t, r, n) {
        const o = "notify_on_output" in e ? e.notify_on_output : void 0;
        if (void 0 === o) return;
        const s = (e, n) => {
            lYe.info(t, "agent.shell_output_notification_config", {
              event: "agent.shell_output_notification_config",
              outcome: e,
              conversation_id: em(t),
              tool_call_id: r,
              ...n
            });
          },
          i = (e, t) => (s(e), function (e) {
            return new FY(cY.INVALID_OUTPUT_NOTIFICATION, {
              clientVisibleErrorMessage: e,
              modelVisibleErrorMessage: e,
              error: e
            });
          }(t));
        if (null === o || "object" != typeof o || Array.isArray(o)) throw i("invalid_shape", "notify_on_output must be an object");
        const {
          pattern: a,
          reason: l,
          debounce_ms: c
        } = o;
        if ("string" != typeof a) throw i("bad_pattern", "notify_on_output.pattern must be a string");
        const u = a.trim();
        if (0 === u.length) throw i("bad_pattern", "notify_on_output.pattern is required");
        if (u.length > 500) throw i("bad_pattern", "notify_on_output.pattern must be 500 characters or fewer");
        try {
          b2.compile(u, b2.MULTILINE);
        } catch (e) {
          throw i("bad_pattern", `Invalid notify_on_output pattern: ${e instanceof Error ? e.message : String(e)}`);
        }
        if ("string" != typeof l) throw i("bad_reason", "notify_on_output.reason must be a string");
        const d = l.trim();
        if (0 === d.length) throw i("bad_reason", "notify_on_output.reason is required");
        if (d.length > 200) throw i("bad_reason", "notify_on_output.reason must be 200 characters or fewer");
        let p;
        if (void 0 !== c) {
          if ("number" != typeof c) throw i("bad_debounce", "notify_on_output.debounce_ms must be a number of milliseconds");
          if (!Number.isFinite(c)) throw i("bad_debounce", "notify_on_output.debounce_ms must be finite");
          if (c <= 0) throw i("bad_debounce", "notify_on_output.debounce_ms must be greater than 0");
          p = Math.max(c / 1e3, 5);
        }
        const h = new $.$F({
          pattern: u,
          reason: d,
          debounce: p,
          notificationLimit: n
        });
        return s("config_accepted", {
          pattern_len: u.length,
          has_debounce: void 0 !== p
        }), h;
      }
      function SYe(e) {
        if (!(void 0 === e || Number.isNaN(e) || e < 0)) return Math.min(Math.ceil(e), 2147483647);
      }
      const xYe = $m({
        name: "shell_timeout_alias"
      });