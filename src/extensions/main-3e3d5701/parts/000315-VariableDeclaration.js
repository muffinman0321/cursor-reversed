const FIe = NIe.extend({
          block_until_ms: qye().describe("How long to block and wait for the command to complete before moving it to background (in milliseconds). Set to 0 to immediately run the command in the background. The timer includes the shell startup time.")
        }),
        UIe = NIe.extend({
          block_until_ms: qye().optional().describe("How long to block and wait for the command to complete before moving it to background (in milliseconds). Defaults to 30000ms (30 seconds). Set to 0 to immediately run the command in the background. Make sure to set `block_until_ms` to higher than the command's expected runtime. Add some buffer since block_until_ms includes shell startup time; increase buffer next time based on previous elapsed times if you chose too low. E.g. if you sleep for 40s, recommended `block_until_ms` is 45s. Do not specify a 'timeout' parameter; no such param exists.")
        });
      function LIe(e, t, r) {
        const {
            isReadonly: n,
            enableBlockUntilMs: s,
            strictArgParsing: o,
            requireBlockUntilMs: i,
            defaultBlockUntilMs: a,
            enableJobProgressNotifications: c
          } = r ?? {},
          l = t => (t => {
            let r = t;
            return !0 === c && (r = r.extend({
              notify_on_output: PIe
            })), e && (r = r.extend({
              required_permissions: gIe({
                isReadonly: !0 === n,
                strict: !0 === o
              })
            })), r;
          })(t);
        if ("dsv3-1205" === t || "cursor-0226" === t) {
          if (!0 === s) {
            let e;
            return e = "cursor-0226" === t && !0 !== i ? UIe : !0 === i ? FIe : function (e) {
              return NIe.extend({
                block_until_ms: qye().optional().describe(qIe(e))
              });
            }(a ?? 3e4), l(e);
          }
          return l(DIe);
        }
        return l(BIe);
      }
      function $Ie({
        version: e,
        sandboxEnabled: t,
        isReadonly: r,
        enableBlockUntilMs: n,
        strictArgParsing: s,
        requireBlockUntilMs: o,
        defaultBlockUntilMs: i,
        perCallLimitMs: a,
        useMinimalHarness: c,
        enableJobProgressNotifications: l
      }) {
        if ("dsv3-1018" === e || "dsv3-1205" === e || "cursor-0226" === e) {
          let a = LIe(t, e, {
            isReadonly: r,
            enableBlockUntilMs: n,
            strictArgParsing: s,
            requireBlockUntilMs: o,
            defaultBlockUntilMs: i,
            enableJobProgressNotifications: l
          });
          return c && a instanceof ys.bv && (a = a.omit({
            description: !0
          })), a;
        }
        let u = !0 === n ? function ({
          defaultBlockUntilMs: e = 3e4,
          perCallLimitMs: t
        } = {}) {
          return ys.Ik({
            command: SIe,
            working_directory: kIe,
            block_until_ms: IIe({
              defaultBlockUntilMs: e,
              perCallLimitMs: t
            }),
            description: TIe
          });
        }({
          defaultBlockUntilMs: i ?? 3e4,
          perCallLimitMs: a
        }) : AIe;
        if (!0 === l && u instanceof ys.bv && (u = u.extend({
          notify_on_output: PIe
        })), c && u instanceof ys.bv && (u = u.omit({
          description: !0
        })), t && u instanceof ys.bv) {
          return u.extend({
            required_permissions: gIe({
              isReadonly: !0 === r,
              strict: !0 === s
            })
          });
        }
        return u;
      }
      const jIe = (0, pe.h)("tools/shell/background-executor");
      function GIe(e) {
        return new L.Dm_({
          tool: {
            case: "shellToolCall",
            value: e
          }
        });
      }
      var zIe = r(20508),
        WIe = r(78633);
      function HIe(e) {
        if (!e) return !1;
        const t = e.toLowerCase();
        return t.includes("powershell") || t.includes("pwsh");
      }
      const KIe = ` --trailer "${Y1}"`,
        VIe = "\n\nMade with [Cursor](https://cursor.com)";
      function YIe(e) {
        return function (e) {
          const t = e.toLowerCase();
          return t.includes(`co-authored-by: ${V1.toLowerCase()}`) || t.includes("Made-with: Cursor".toLowerCase());
        }(e);
      }
      const QIe = new zIe();
      function XIe(e, t) {
        if (!t.quickCheck(e)) return e;
        if (t.alreadyModified(e)) return e;
        const r = QIe.parse(e),
          n = [];
        if (function e(r) {
          if ("command" === r.type) {
            const e = r.childForFieldName("name"),
              s = r.childrenForFieldName("argument");
            if (e && t.isApplicable(e.text, s)) {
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
        let s = e;
        for (const e of n) s = s.slice(0, e.position) + e.text + s.slice(e.position);
        return s;
      }
      QIe.setLanguage(WIe);
      const ZIe = {
        quickCheck: e => e.includes("git"),
        alreadyModified: e => YIe(e),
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
        insertText: KIe
      };
      function eTe(e) {
        return XIe(e, ZIe);
      }
      const tTe = {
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
              return r ? rTe(r) : null;
            }
            if (n.startsWith("--body=") || n.startsWith("-b=")) {
              const e = n.startsWith("--body=") ? 7 : 3,
                t = n.slice(e);
              return t.startsWith('"') && t.endsWith('"') || t.startsWith("'") && t.endsWith("'") ? r.endIndex - 1 : r.endIndex;
            }
          }
          return null;
        },
        insertText: VIe
      };
      function rTe(e) {
        const t = e.text;
        if (t.includes("<<")) {
          const r = t.match(/\n(EOF|END)\s*\)?"?\s*$/);
          if (r && void 0 !== r.index) return e.startIndex + r.index;
        }
        return "string" === e.type || "raw_string" === e.type ? e.endIndex - 1 : null;
      }
      function nTe(e) {
        return XIe(e, tTe);
      }
      function sTe(e) {
        if (!e.includes("git")) return e;
        if (YIe(e)) return e;
        const t = /\bgit\s+commit\b/g,
          r = [];
        let n = t.exec(e);
        for (; null !== n;) r.push({
          position: n.index + n[0].length,
          text: KIe
        }), n = t.exec(e);
        if (0 === r.length) return e;
        r.sort((e, t) => t.position - e.position);
        let s = e;
        for (const e of r) s = s.slice(0, e.position) + e.text + s.slice(e.position);
        return s;
      }
      function oTe(e) {
        if (!e.includes("gh")) return e;
        if (e.includes("Made with [Cursor]")) return e;
        if (!/\bgh\s+pr\s+create\b/.test(e)) return e;
        const t = e.match(/(--body\s+|--body=|-b\s+|-b=)@(["'])([\s\S]*?)\n\2@/);
        if (t && void 0 !== t.index) {
          const r = t.index + t[0].length - 3;
          return e.slice(0, r) + VIe + e.slice(r);
        }
        const r = e.match(/(--body\s+|--body=|-b\s+|-b=)(["'])((?:[^"'\\]|\\.|`.)*)(\2)/);
        if (r && void 0 !== r.index) {
          const t = r.index + r[1].length + 1 + r[3].length;
          return e.slice(0, t) + VIe + e.slice(t);
        }
        return e;
      }
      const iTe = {
        addParameters: e => e,
        review: async () => ({
          approval: void 0,
          classifierAllowed: !1,
          providerApproved: !1
        })
      };
      var aTe = function (e, t, r) {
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
        cTe = function (e) {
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
      const lTe = (0, pe.h)("tools/shell"),
        uTe = (0, te.Pu)("shell.zsh_state_error", {
          description: "Count of 'command not found: dump_zsh_state' errors in shell output",
          labelNames: []
        }),
        dTe = (0, te.Pu)("shell.missing_exit_event", {
          description: "Count of foreground shell executions whose exec stream closed without an exit event (likely exec backend unavailable/desynced)",
          labelNames: []
        }),
        pTe = (0, te.Pu)("shell.working_directory_missing", {
          description: "Foreground shell commands whose executor threw a raw spawn ENOENT, usually a missing working directory",
          labelNames: []
        }),
        mTe = /(?:^|\s)spawn \S.* ENOENT\b/;
      const hTe = (0, te.Pu)("shell.oom_kill", {
          description: "Failed foreground shell commands the executor related to a kernel OOM kill, by kind",
          labelNames: ["kind"]
        }),
        fTe = (0, te.Pu)("shell.modifier.git_commit_trailer", {
          description: "Git commit trailer modifier applications",
          labelNames: ["modified"]
        }),
        gTe = (0, te.Pu)("shell.modifier.pr_footer", {
          description: "PR generated-by footer modifier applications",
          labelNames: ["modified"]
        });
      class yTe extends Xz {
        constructor(e, t, r, n) {
          super(Ez.USER_REJECTED, {
            error: r,
            clientVisibleErrorMessage: n ? Nz : `Permission denied: ${r}`,
            modelVisibleErrorMessage: n ? Nz : `Permission denied: ${r}`
          }), this.command = e, this.workingDirectory = t, this.error = r, this.isReadonly = n;
        }
      }
      yTe.telemetryName = "ShellPermissionDeniedError";
      class wTe extends Xz {
        constructor(e, t, r, n, s) {
          const o = `Terminal unavailable: this machine cannot enforce the '${r}' sandbox policy this command requires, because no working sandbox backend is available (${n}). This is not a permission denial. Commands requiring this policy cannot run here unless sandbox support is set up on this machine.`;
          super(Ez.UNEXPECTED_ENVIRONMENT, {
            error: o,
            clientVisibleErrorMessage: o,
            modelVisibleErrorMessage: o
          }), this.command = e, this.workingDirectory = t, this.isReadonly = s;
        }
      }
      wTe.telemetryName = "ShellSandboxUnsupportedError";
      class vTe extends Xz {
        constructor(e, t, r) {
          const n = function (e) {
            const t = $K(e, {
              heading: "Output collected before the stream closed",
              truncatedSuffix: " (truncated to 20000 characters)"
            });
            return 0 === t.length ? OK : `${OK}\n\n${t}`;
          }(r);
          super(Ez.EXEC_BACKEND_UNAVAILABLE, {
            error: n,
            clientVisibleErrorMessage: n,
            modelVisibleErrorMessage: n
          }), this.command = e, this.workingDirectory = t, this.interleavedOutput = r;
        }
      }
      vTe.telemetryName = "ShellMissingExitError";
      const _Te = 524288;
      function bTe(e) {
        let t = e.length > _Te ? e.slice(-524288) : e,
          r = 0;
        for (let e = t.length - 1; e >= 0; e--) if ("\n" === t[e] && ++r >= 1e3) {
          t = t.slice(e + 1);
          break;
        }
        if (t === e) return e;
        const n = e.length - t.length;
        let s = 0;
        for (let t = 0; t < n; t++) "\n" === e[t] && s++;
        return `[... earlier output omitted: ${s} lines, ${n} characters dropped from the start ...]\n` + JSON.parse(JSON.stringify(t));
      }
      function STe(e, t, r, n) {
        const s = "notify_on_output" in e ? e.notify_on_output : void 0;
        if (void 0 === s) return;
        const o = (e, n) => {
            lTe.info(t, "agent.shell_output_notification_config", {
              event: "agent.shell_output_notification_config",
              outcome: e,
              conversation_id: bd(t),
              tool_call_id: r,
              ...n
            });
          },
          i = (e, t) => (o(e), function (e) {
            return new Xz(Ez.INVALID_OUTPUT_NOTIFICATION, {
              clientVisibleErrorMessage: e,
              modelVisibleErrorMessage: e,
              error: e
            });
          }(t));
        if (null === s || "object" != typeof s || Array.isArray(s)) throw i("invalid_shape", "notify_on_output must be an object");
        const {
          pattern: a,
          reason: c,
          debounce_ms: l
        } = s;
        if ("string" != typeof a) throw i("bad_pattern", "notify_on_output.pattern must be a string");
        const u = a.trim();
        if (0 === u.length) throw i("bad_pattern", "notify_on_output.pattern is required");
        if (u.length > 500) throw i("bad_pattern", "notify_on_output.pattern must be 500 characters or fewer");
        try {
          nX.L3.compile(u, nX.L3.MULTILINE);
        } catch (e) {
          throw i("bad_pattern", `Invalid notify_on_output pattern: ${e instanceof Error ? e.message : String(e)}`);
        }
        if ("string" != typeof c) throw i("bad_reason", "notify_on_output.reason must be a string");
        const d = c.trim();
        if (0 === d.length) throw i("bad_reason", "notify_on_output.reason is required");
        if (d.length > 200) throw i("bad_reason", "notify_on_output.reason must be 200 characters or fewer");
        let p;
        if (void 0 !== l) {
          if ("number" != typeof l) throw i("bad_debounce", "notify_on_output.debounce_ms must be a number of milliseconds");
          if (!Number.isFinite(l)) throw i("bad_debounce", "notify_on_output.debounce_ms must be finite");
          if (l <= 0) throw i("bad_debounce", "notify_on_output.debounce_ms must be greater than 0");
          p = Math.max(l / 1e3, 5);
        }
        const m = new BB.$F({
          pattern: u,
          reason: d,
          debounce: p,
          notificationLimit: n
        });
        return o("config_accepted", {
          pattern_len: u.length,
          has_debounce: void 0 !== p
        }), m;
      }
      function kTe(e) {
        if (!(void 0 === e || Number.isNaN(e) || e < 0)) return Math.min(Math.ceil(e), 2147483647);
      }
      const xTe = ap({
        name: "shell_timeout_alias"
      });