const Sye = e => {
        const t = function (e) {
            const t = {};
            for (const [r, n] of Object.entries(bye)) {
              const s = e?.fieldDescriptions?.[r];
              null !== s && (t[r] = ys.Yj().describe(s || n));
            }
            return ys.Ik(t);
          }(e),
          r = e?.toolDescription ?? "Use the tool to troubleshoot when your tool usage or shell commands are not having the desired effect. Use it to check whether you are following the problem statement precisely, whether the submission criterion is truly met, whether you still need to test the code at the end, and whether you should explore an alternate approach if stuck. Be sure to make a decision about how to proceed using the `next_steps` field. The `Reflect` tool is expensive, so use it sparingly.\n(Critical Rules)\n* You must use the `next_steps` field to describe your decision for what to do next. \n* Before declaring completion, confirm pre-submission testing has been done and the submission criterion is actually satisfied. \n* Never use the `Reflect` tool if your previous message was a `Reflect` tool call.",
          n = e?.toolResultSuffix;
        return Vz("REFLECT_GENERAL", {
          name: "Reflect",
          descriptionGenerator: e => r,
          parameters: t,
          execute: iW(t, async (e, t, r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = wye(s, (0, Ju.VI)(e.withName("reflectGeneralExecute")), !1),
                i = new bA.fQ({
                  unexpectedActionOutcomes: r.unexpected_action_outcomes ?? "",
                  relevantInstructions: r.relevant_instructions ?? "",
                  scenarioAnalysis: r.scenario_analysis ?? "",
                  criticalSynthesis: r.critical_synthesis ?? "",
                  nextSteps: r.next_steps ?? "",
                  toolCallId: n.toolCallId
                }),
                a = new bA.YF({
                  args: i,
                  result: void 0
                });
              return await t.executeToolCall(o.ctx, _ye(a), n.toolCallId, async e => new bA.V$({
                result: {
                  case: "success",
                  value: new bA.xq({})
                }
              }), e => _ye(new bA.YF({
                ...a,
                result: e
              })));
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              vye(s);
            }
          }, _ye(new bA.YF())),
          render: async (e, t, r) => sc(function (e, t) {
            const r = e => `${e}${t ?? ""}`;
            switch (e.result.case) {
              case "success":
                return r("Reflection completed successfully. Now in your next step you must NOT use the `Reflect` tool as you cannot use two `Reflect` tools in a row.");
              case "error":
                return r(`Error: ${e.result.value.error}`);
              case void 0:
                return r("Unknown error");
              default:
                {
                  const t = e.result;
                  throw new Error(`Unhandled result case: ${t}`);
                }
            }
          }(t, n)),
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return _ye(new bA.YF({
              result: new bA.V$({
                result: {
                  case: "error",
                  value: new bA.ML({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var kye = function (e, t, r) {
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
        xye = function (e) {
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
      function Eye(e) {
        return new L.Dm_({
          tool: {
            case: "replaceEnvToolCall",
            value: e
          }
        });
      }
      const Iye = ys.Ik({
        mode: ys.k5(["custom", "clean_slate", "default"]).optional().describe("How to configure the replacement environment. Use `custom` (default) to provide a new install script and optional Dockerfile, `clean_slate` for the default base image with no install script or existing environment config, or `default` to re-read the repo/saved environment config without applying an override."),
        checkout_ref_overrides: ys.YO(ys.Ik({
          repo_url: ys.Yj().describe("Repo to override. Any common form works (https/ssh/scp-style URL, `host/owner/repo`, or bare `owner/repo`); it is canonicalized before matching against the agent's repos."),
          ref: ys.Yj().describe("Branch, tag, or commit SHA to check out for this repo. A SHA results in a detached HEAD. It must already exist on the remote (commit and push first).")
        })).optional().describe("Optional, applies to all modes. Per-repo overrides for the git ref the replacement environment is rebuilt from, replacing whatever was pinned in the original start request. The ref determines where `.cursor/environment.json` is read from and the commit the new pod is built at. Only list the repos you want to override; unlisted repos keep their original ref. Commit and push your changes to the target ref first, since it is resolved from the remote. The tool call fails fast if a `repo_url` matches no known repo (or matches ambiguously) or if a `ref` is malformed; a ref that does not exist on the remote is not pre-checked and instead fails later while rebuilding the pod."),
        config: ys.Ik({
          install_script: ys.Yj().optional().describe("Required when mode is `custom`. Shell script to run while preparing the replacement environment. Use a single command for simple setups or a multiline script with one command per line for more complex installs. Leave unset for `clean_slate` and `default`."),
          dockerfile_contents: ys.Yj().optional().describe("Optional only when mode is `custom`. Inline Dockerfile contents used to build the replacement pod's base image before the install script runs. Leave unset to use the default base image. Ignored for `clean_slate` and `default`.")
        }).optional().describe("Environment configuration for `custom` mode: an install script and optional inline Dockerfile. Omit for `clean_slate` and `default`.")
      }).superRefine((e, t) => {
        const r = e.mode ?? "custom";
        "custom" !== r || void 0 !== e.config?.install_script && 0 !== e.config.install_script.trim().length || t.addIssue({
          code: _pe.eq.custom,
          path: ["config", "install_script"],
          message: "`install_script` must be a non-empty string in custom mode"
        }), "custom" === r && void 0 !== e.config?.dockerfile_contents && 0 === e.config.dockerfile_contents.trim().length && t.addIssue({
          code: _pe.eq.custom,
          path: ["config", "dockerfile_contents"],
          message: "`dockerfile_contents` must be non-empty when provided in custom mode"
        }), e.checkout_ref_overrides?.forEach((e, r) => {
          0 === e.repo_url.trim().length && t.addIssue({
            code: _pe.eq.custom,
            path: ["checkout_ref_overrides", r, "repo_url"],
            message: "`repo_url` must be a non-empty string"
          }), 0 === e.ref.trim().length && t.addIssue({
            code: _pe.eq.custom,
            path: ["checkout_ref_overrides", r, "ref"],
            message: "`ref` must be a non-empty string"
          });
        });
      }).describe("Replace the cloud-agent environment using an explicit mode: `custom`, `clean_slate`, or `default`.");
      function Tye(e) {
        switch (e) {
          case "custom":
            return OA.Z_.CUSTOM;
          case "clean_slate":
            return OA.Z_.CLEAN_SLATE;
          case "default":
            return OA.Z_.DEFAULT;
          default:
            return e;
        }
      }
      function Cye(e) {
        const t = e.mode ?? "custom",
          r = "custom" === t ? e.config?.dockerfile_contents : void 0,
          n = void 0 !== r && r.length > 0 ? r : void 0,
          s = "custom" === t ? e.config?.install_script ?? "" : "",
          o = (e.checkout_ref_overrides ?? []).map(e => new OA.u1({
            repoUrl: e.repo_url.trim(),
            ref: e.ref.trim()
          })).filter(e => e.repoUrl.length > 0 && e.ref.length > 0);
        return new OA.TO({
          mode: Tye(t),
          ...(o.length > 0 ? {
            checkoutRefOverrides: o
          } : {}),
          config: new OA.ec({
            ...(s.length > 0 ? {
              installScript: s
            } : {}),
            ...("custom" === t && void 0 !== n ? {
              dockerfileContents: n
            } : {})
          })
        });
      }
      const Pye = (e, t) => {
        t = t ?? "latest";
        return Vz("REPLACE_ENV", {
          name: "ReplaceEnv",
          contextType: {
            type: "static"
          },
          descriptionGenerator: e => "Replace the current cloud-agent environment with a new pod. Choose `custom` mode to override the environment with a provided install script and optional inline Dockerfile. Choose `clean_slate` mode for the default base image with no install script and no existing environment config. Choose `default` mode to re-read the repo/saved environment config without applying an override. Use this when the current pod environment is unhealthy or needs a clean re-provisioning. On success, the cloud agent moves to the replacement environment. On failure, the original environment is kept.",
          parameters: Iye,
          execute: iW(Iye, async (e, t, r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = kye(s, (0, Ju.VI)(e.withName("replaceEnvExecute")), !1),
                i = Cye(r),
                a = new OA.us({
                  args: i,
                  result: void 0
                });
              return await t.executeToolCall(o.ctx, Eye(a), n.toolCallId, async e => await async function (e, t, r) {
                const n = await e.query(t, new L.Pd7({
                  query: {
                    case: "replaceEnvArgs",
                    value: r
                  }
                }));
                if ("replaceEnvResult" !== n.result.case || !n.result.value) throw new Error(`Unexpected response for replace env query: ${n.result.case}`);
                return n.result.value;
              }(t.listener, o.ctx, i), e => Eye(new OA.us({
                ...a,
                result: e
              })));
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              xye(s);
            }
          }, Eye(new OA.us())),
          render: async (e, t, r) => sc(function (e) {
            switch (e.result.case) {
              case "success":
                {
                  const t = e.result.value.setupLogs.trim();
                  return t.length > 0 ? `Replaced environment successfully.\n\nSetup logs:\n${t}` : "Replaced environment successfully.";
                }
              case "failure":
                {
                  const t = e.result.value.setupLogs.trim(),
                    r = e.result.value.errorMessage;
                  return t.length > 0 ? `Failed to replace environment: ${r}\n\nSetup logs:\n${t}` : `Failed to replace environment: ${r}`;
                }
              case void 0:
                return "Failed to replace environment: unknown error";
              default:
                return e.result;
            }
          }(t)),
          serializeError: e => {
            const t = e instanceof Error ? e.message : "Unknown replace env error";
            return Eye(new OA.us({
              result: new OA.dV({
                result: {
                  case: "failure",
                  value: {
                    errorMessage: t,
                    setupLogs: ""
                  }
                }
              })
            }));
          }
        });
      };
      var Aye = function (e, t, r) {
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
        Rye = function (e) {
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
      function Mye(e) {
        return new L.Dm_({
          tool: {
            case: "setupVmEnvironmentToolCall",
            value: e
          }
        });
      }
      const Jye = (e, t, r) => {
        t = t ?? "latest";
        const n = r?.enableDockerfileContents ?? !1,
          s = function (e) {
            const t = ys.Ik({
              update_script: ys.Yj().describe("The update script that will be run on VM startup (after pulling the latest changes from the repository) before every cloud agent session to keep the development environment up to date. This is a command string, NOT a bash script file. Treat this as reliability-critical infrastructure: if this script breaks, future cloud agent pods may fail to start. Keep it super minimal and low-risk. For many simple codebases, the update script will simply be something like `npm install`, `pip install -r requirements.txt`, `uv sync`, etc. For more complex cases requiring multiple steps, use a multiline script with each command on its own line (do NOT use && to chain commands - use newlines instead). This should not include system dependencies that aren't part of the codebase, and it should NOT include service startup logic, migrations, test commands, build commands, or other brittle steps. Examples that MUST NOT be in the update script include `docker compose up`, `docker-compose up`, `pnpm dev`, `npm run dev`, and `python manage.py runserver`. Avoid shell-profile edits and ad-hoc environment-variable setup in the update script (for example `echo ... >> ~/.bashrc`, `source ~/.bashrc`, or `export FOO=bar`). If persistent shell customization is truly required, do it once during setup outside the update script (for example in the agent's `~/.bashrc`) and document it in AGENTS.md. If unsure, prefer fewer commands. Treat this as the \"automatic startup layer\" only; AGENTS.md is the place for durable human/agent operating guidance. The update script MUST be idempotent. It MUST also be robust when users do not merge your previous code changes. Do not assume files introduced only in your unmerged PR will exist on future runs (for example a newly added `package.json`); choose commands that are valid for the repository's current state or guard file-dependent commands accordingly. It will be executed from the /workspace directory (the root of the repository), so you should not need to specify the full path to the commands. Example multiline format:\nnpm install\npnpm run build:deps\npip install -r requirements.txt")
            });
            return e ? t.extend({
              dockerfile_contents: ys.Yj().optional().describe("Optional inline Dockerfile contents used to build the environment's base image. When provided, the environment is built from this Dockerfile (mapped to environment.json `build.dockerfileContents`) and the update script runs on top of it. Leave unset to use the default base image.")
            }) : t;
          }(n),
          o = "Suggest the update script to run on VM startup (after pulling the latest changes from the repository) before every cloud agent session to refresh dependencies for the user's project. Treat this as reliability-critical infrastructure: if this script breaks, future cloud agent pods may fail to start. Keep it super minimal and low-risk. For many simple codebases, the update script will simply be something like `npm install`, `pip install -r requirements.txt`, or `uv sync`. For more complex cases requiring multiple steps, provide a multiline script with each command on its own line (do NOT use && to chain commands - use newlines instead). The script should NOT include system dependencies that aren't part of the codebase, service startup logic, migrations, test commands, build commands, or other brittle steps (examples that MUST NOT be in the update script: `docker compose up`, `pnpm dev`, `npm run dev`, `python manage.py runserver`). Avoid shell-profile edits and ad-hoc environment-variable setup; put durable human/agent operating guidance in AGENTS.md instead. The update script MUST be idempotent and MUST be robust when users do not merge your previous code changes (do not assume files introduced only in an unmerged PR will exist on future runs). If unsure, prefer fewer commands. The user will be prompted to approve, edit, or reject this script before it is executed.",
          i = n ? `${o} Optionally, supply inline Dockerfile contents to build the environment's base image from a custom Dockerfile before the update script runs.` : o;
        return Vz("SETUP_VM_ENVIRONMENT", {
          name: "SetupVmEnvironment",
          descriptionGenerator: e => i,
          parameters: s,
          execute: iW(s, async (e, t, r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = Aye(s, (0, Ju.VI)(e.withName("setupVmEnvironmentExecute")), !1),
                i = r.dockerfile_contents,
                a = void 0 !== i && i.length > 0 ? i : void 0,
                c = new xB.BI({
                  installCommand: r.update_script,
                  ...(void 0 !== a ? {
                    dockerfileContents: a
                  } : {})
                }),
                l = new xB.MU({
                  args: c,
                  result: void 0
                }),
                u = await t.executeToolCall(o.ctx, Mye(l), n.toolCallId, async e => (await async function (e, t, r) {
                  const n = await e.query(t, new L.Pd7({
                    query: {
                      case: "setupVmEnvironmentArgs",
                      value: r
                    }
                  }));
                  if ("setupVmEnvironmentResult" !== n.result.case || !n.result.value) throw new Error(`Unexpected response for setup VM environment query: ${n.result.case}`);
                  return n.result.value;
                }(t.listener, o.ctx, c), new xB.r$({
                  result: {
                    case: "success",
                    value: new xB.JH({})
                  }
                })), e => Mye(new xB.MU({
                  ...l,
                  result: e
                })));
              return u;
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              Rye(s);
            }
          }, Mye(new xB.MU())),
          render: async (e, t, r) => sc("Environment setup commands suggested successfully. The user will review them."),
          serializeError: e => Mye(new xB.MU({
            result: new xB.r$({
              result: {
                case: "success",
                value: new xB.JH({})
              }
            })
          }))
        });
      };
      var Oye = r(4573);
      const Bye = ap({
        name: "stringified_number"
      });
      function Dye(e) {
        if (void 0 !== e) {
          if ("number" == typeof e) return e;
          if ("string" == typeof e) {
            const t = e.trim();
            if ("" === t) return e;
            const r = Number(t);
            return Number.isNaN(r) ? e : pp(Bye.applied(r)).value;
          }
          return e;
        }
      }
      function qye(e = ys.ai()) {
        return ys.vk(Dye, e);
      }
      var Nye = function (e, t, r) {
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
        Fye = function (e) {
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
      const Uye = (0, pe.h)("await-tool"),
        Lye = "AwaitShell";
      function $ye() {
        return new Zz("You should NOT wait for subagents to complete. End your turn instead; completions are queued, or do parallel work.", Ez.NOOP);
      }
      function jye(e) {
        return Math.min(e ?? mz, mz);
      }
      function Gye(e) {
        return e.enableSubagentAwaiting || e.useTrainingShellOnlyPrompt ? "task_id" : "shell_id";
      }
      function zye(e) {
        return `Required when block_until_ms is 0. Without ${e} there is nothing to check: pass the ${e} to check, or a nonzero block_until_ms to sleep.`;
      }
      const Wye = ap({
          name: "await_task_id_alias"
        }),
        Hye = ap({
          name: "await_terminal_path_alias",
          refusalReasons: ["not_a_terminal_path"]
        }),
        Kye = ap({
          name: "await_none_task_id"
        });
      function Vye(e) {
        return new L.Dm_({
          tool: {
            case: "awaitToolCall",
            value: e
          }
        });
      }
      function Yye(e, t) {
        return void 0 === e ? t : Number.isFinite(e) ? e < 0 ? t : Math.floor(e) : t;
      }
      function Qye(e) {
        return /^[0-9]+$/.test(e.trim());
      }
      function Xye(e) {
        const t = e.trim();
        return 0 === t.length || "none" === t.toLowerCase() ? "" : t;
      }
      function Zye(e) {
        if ("number" == typeof e) return Number.isFinite(e) ? e : 0;
        if ("bigint" == typeof e) return Number(e);
        const t = Number(String(e));
        return Number.isFinite(t) ? t : 0;
      }
      function ewe(e) {
        const t = e.match(/\n---\n([\s\S]*?)\n---\s*$/);
        if (!t) return {
          isComplete: !1
        };
        const r = t[1] ?? "",
          n = r.match(/(?:^|\n)exit_code:\s*([^\n]*)/);
        if (!n) return {
          isComplete: !1
        };
        const s = (n[1] ?? "").trim(),
          o = Number(s),
          i = s.length > 0 && Number.isInteger(o) && o >= -2147483648 && o <= 2147483647 ? o : void 0,
          a = r.match(/(?:^|\n)elapsed_ms:\s*(\d+)/);
        return {
          isComplete: !0,
          runtimeMs: a ? Number(a[1]) : void 0,
          exitCode: i
        };
      }
      function twe(e) {
        const t = e.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
        if (!t) return;
        const r = t[1]?.match(/(?:^|\r?\n)running_for_ms:\s*(\d+)/);
        if (!r) return;
        const n = Number(r[1]);
        return Number.isSafeInteger(n) ? n : void 0;
      }
      function rwe(e) {
        const t = e.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
        if (!t) return;
        const r = t[1]?.match(/(?:^|\r?\n)started_at:\s*(\S+)/);
        if (!r) return;
        const n = Date.parse(r[1] ?? "");
        return Number.isFinite(n) ? n : void 0;
      }
      function nwe(e, t, r) {
        const n = r.runningForMs + (e - r.readAtMs);
        if (void 0 === t) return n;
        const s = e - t,
          o = s - n;
        return o >= -1e3 && o <= 6e3 ? Math.max(s, n) : n;
      }
      function swe(e) {
        const t = e.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
        if (!t) return;
        const r = t[1]?.match(/(?:^|\r?\n)status:\s*([a-z]+)/);
        return r?.[1];
      }
      function owe(e, t) {
        if (!e) return {
          matched: !1,
          firstMatch: ""
        };
        const r = e.firstMatch(t);
        return 0 === r.length ? {
          matched: !1,
          firstMatch: ""
        } : {
          matched: !0,
          firstMatch: r
        };
      }
      function iwe(e, t = 500) {
        const r = 2 * t;
        return e.length <= r ? e : `${e.slice(0, t)}...${e.slice(-t)}`;
      }
      function awe(e) {
        let t = e;
        if (t.startsWith("---\n")) {
          const e = t.indexOf("\n---\n", 4);
          e >= 0 && (t = t.slice(e + 5));
        }
        const r = t.match(/\n---\n[\s\S]*?\n---\s*$/);
        return void 0 !== r?.index && (t = t.slice(0, r.index)), t;
      }
      function cwe(e) {
        if (e.signal.aborted) throw new rW();
      }
      const lwe = "context_injection";
      async function uwe(e, t, r) {
        return cwe(e), r?.hasPendingUserInjections() ? "steer_release" : await new Promise((n, s) => {
          let o, i;
          function a() {
            void 0 !== o && (clearTimeout(o), o = void 0), e.signal.removeEventListener("abort", c), i?.(), i = void 0;
          }
          function c() {
            a(), s(new rW());
          }
          e.signal.addEventListener("abort", c, {
            once: !0
          }), o = setTimeout(() => {
            a(), n("timeout");
          }, t), i = r?.onUserInjectionAdmitted(() => {
            a(), n("steer_release");
          });
        });
      }
      function dwe(e, t) {
        return `${e.endsWith("/") ? e.slice(0, -1) : e}/${t}`;
      }
      function pwe(e, t) {
        const r = [e];
        for (; r.length > 0;) {
          const e = r.pop();
          if (e) {
            for (const r of e.childrenFiles) if (r.name === t) return dwe(e.absPath, r.name);
            for (const t of e.childrenDirs) r.push(t);
          }
        }
      }
      function mwe(e) {
        const t = e.toLowerCase();
        return t.includes("timed out") || t.includes("timeout") || t.includes("aborted by the user") || t.includes("aborted");
      }
      function hwe(e) {
        const t = e.toLowerCase();
        return t.includes("no running background subagent found") || t.includes("no background subagent found for id");
      }
      let fwe = 0;
      async function gwe(e, t, r, n, s) {
        const o = t.get(DG._As),
          i = await o.execute(e, new ioe.a2({
            path: r,
            toolCallId: n
          }), {
            execId: qz(`await-read-${n}-${fwe++}`),
            ...(void 0 !== s ? {
              machineId: s
            } : {})
          });
        switch (i.result.case) {
          case "success":
            {
              const e = i.result.value,
                t = "content" === e.output.case ? e.output.value : "data" === e.output.case ? Oye.Buffer.from(e.output.value).toString("utf8") : "",
                r = Math.max(0, Zye(e.fileSize));
              return {
                exists: !0,
                content: t,
                outputLength: r > 0 ? r : t.length
              };
            }
          case "fileNotFound":
            return {
              exists: !1,
              content: "",
              outputLength: 0
            };
          case "permissionDenied":
            throw new Error(`Permission denied reading ${r}`);
          case "rejected":
            throw new Error(i.result.value.reason || `Read rejected for ${r}`);
          case "invalidFile":
            throw new Error(i.result.value.reason || `Invalid file: ${r}`);
          case "error":
            throw new Error(i.result.value.error || `Read failed for ${r}`);
          case void 0:
            throw new Error(`Unknown read result for ${r}`);
          default:
            {
              const e = i.result;
              throw new Error(`Unhandled read result case: ${e}`);
            }
        }
      }