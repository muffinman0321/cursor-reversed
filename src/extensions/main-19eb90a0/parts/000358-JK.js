function JK({
        enableTerminalFiles: e,
        sandboxEnabled: t,
        isReadonly: r,
        enableGithubTools: n,
        useMinimalHarness: s,
        compactShellDescription: o,
        compactShellFileGuidance: i,
        enableBlockUntilMs: a,
        defaultBlockUntilMs: c = 3e4,
        enableTmuxGuidance: l,
        tmuxSharedSessionName: u,
        tmuxSelfHostedMachine: d,
        enableJobCompletionNotifications: p,
        enableJobProgressNotifications: m,
        includeCommandSubstitutionWarning: h,
        allTools: f,
        sandboxNetworkInfo: g,
        enablePrCreationForgeGuidance: y
      }) {
        if (s) return Kn(Wn, {
          children: [Hn("p", {
            children: "Execute shell commands in the workspace."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "The shell is stateful - cwd & env vars persist for subsequent calls."
            }), Hn("li", {
              children: "Make efficient use of shell calls and minimize wasted tokens."
            }), Hn("li", {
              children: "Batch related shell work together or run independent checks in parallel when safe. Make liberal use of `&&`, `;`, pipes, greps, and other efficient shell use."
            }), Hn("li", {
              children: "Use targeted, output-limited terminal commands such as `rg`, `head`, `tail`, and `sed -n` when relevant to limit output."
            }), Hn("li", {
              children: "NEVER use `set -x`; it breaks this tool. If it gets set, run `set +x` to fix the shell."
            }), Hn("li", {
              children: "Optimize for overall cost, including cache reads, cache writes, and output tokens."
            }), Hn("li", {
              children: "Use the 'Workspace Path' field in the `<user_info>` section to resolve the workspace path. It will likely NOT be at `/workspace`; don't waste time trying that."
            }), Hn("li", {
              children: "Still do whatever validation is necessary to ensure the judgment is correct; efficiency means avoiding waste, not skipping verification."
            }), Hn("li", {
              children: "This may still be a long-running investigation if correctness requires it, but do not spend tokens on status updates, progress narration, or UX niceties while judging."
            }), Hn("li", {
              children: "Always quote paths that contain spaces."
            })]
          })]
        });
        const w = tr(f, "SHELL"),
          v = f.READ?.name,
          _ = f.GREP?.name,
          b = f.GLOB?.name,
          S = f.STR_REPLACE?.name,
          k = f.WRITE?.name,
          I = f.AWAIT?.name,
          x = void 0 !== I && p && m;
        return Kn(Wn, !0 === o ? {
          children: [Hn("p", {
            children: "Executes a given command in a shell session with optional foreground timeout."
          }), void 0 !== i ? Hn("p", {
            children: i
          }) : Kn("p", {
            children: ["IMPORTANT: Use this tool for terminal operations like git, npm, docker, etc. DO NOT use it for file operations (reading, writing, editing, searching, finding files", void 0 !== I ? ", sleeping" : "", ") - use the specialized tools for this instead."]
          }), Kn("ul", {
            children: [void 0 === i && (_ || b || v) && Kn("li", {
              children: ["Use ", [_, b, v].filter(Boolean).join(", "), " for file operations when applicable. If shell text search is necessary, use `rg`, not `grep` or `find`."]
            }), e && Hn("li", {
              children: "Do not truncate output with `head`, `tail`, or `sed -n` solely to limit its size; large output is saved to a terminal file."
            }), Hn("li", {
              children: "Run independent commands as parallel Shell calls. Chain dependent commands with `&&`."
            }), n && Kn("li", {
              children: ["Use the `gh` command via the ", w, " tool for all GitHub-related tasks, including issues, pull requests, checks, and releases."]
            })]
          }), l && Hn("section", {
            title: "tmux-backed shell sessions",
            children: Hn("ul", {
              children: Hn(IK, {
                sharedSessionName: u,
                selfHostedMachine: d
              })
            })
          }), t && Hn(PK, {
            isReadonly: r,
            sandboxNetworkInfo: g
          })]
        } : {
          children: [Hn("p", {
            children: "Executes a given command in a shell session with optional foreground timeout."
          }), Kn("p", {
            children: ["IMPORTANT: This tool is for terminal operations like git, npm, docker, etc. DO NOT use it for file operations (reading, writing, editing, searching, finding files", void 0 !== I ? ", sleeping" : "", ") - use the specialized tools for this instead."]
          }), Hn("p", {
            children: "Before executing the command, please follow these steps:"
          }), Kn("ol", {
            children: [e && Kn("li", {
              children: [Hn("p", {
                children: "Check for Running Processes:"
              }), Kn("ul", {
                children: [Hn("li", {
                  children: "Before starting dev servers or long-running processes that should not be duplicated, search the terminals folder to check if they are already running in existing terminals."
                }), Hn("li", {
                  children: "You can use this information to determine which terminal, if any, matches the command you want to run, contains the output from the command you want to inspect, or has changed since you last read them."
                }), Kn("li", {
                  children: ["Since these are text files, you can read any terminal's contents simply by reading the file", _ ? Kn(Wn, {
                    children: [", search using ", _, ", etc."]
                  }) : "."]
                })]
              })]
            }), Kn("li", {
              children: [Hn("p", {
                children: "Directory Verification:"
              }), Kn("ul", {
                children: [Hn("li", {
                  children: "If the command will create new directories or files, first run ls to verify the parent directory exists and is the correct location"
                }), Hn("li", {
                  children: 'For example, before running "mkdir foo/bar", first run \'ls\' to check that "foo" exists and is the intended parent directory'
                })]
              })]
            }), Kn("li", {
              children: [Hn("p", {
                children: "Command Execution:"
              }), Kn("ul", {
                children: [Hn("li", {
                  children: 'Always quote file paths that contain spaces with double quotes (e.g., cd "path with spaces/file.txt")'
                }), Kn("li", {
                  children: ["Examples of proper quoting:", Kn("ul", {
                    children: [Hn("li", {
                      children: 'cd "/Users/name/My Documents" (correct)'
                    }), Hn("li", {
                      children: "cd /Users/name/My Documents (incorrect - will fail)"
                    }), Hn("li", {
                      children: 'python "/path/with spaces/script.py" (correct)'
                    }), Hn("li", {
                      children: "python /path/with spaces/script.py (incorrect - will fail)"
                    })]
                  })]
                }), h && Hn("li", {
                  children: "Treat the command argument as executable shell text: backticks and `$()` perform command substitution. Quote carefully and avoid command construction that could expose secrets in tool output."
                }), Hn("li", {
                  children: "After ensuring proper quoting, execute the command."
                }), Hn("li", {
                  children: "Capture the output of the command."
                })]
              })]
            })]
          }), !e && Hn("p", {
            children: "IMPORTANT: Do not run any long-lived processes such as watch commands, dev commands that run forever (like npm run dev for react apps), or anything that is a background process. This makes the conversation hang forever for the user. It is essential to avoid this, and refuse if the user asks you to do so."
          }), Hn("p", {
            children: "Usage notes:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "The command argument is required."
            }), Hn("li", {
              children: 'The shell starts in the workspace root and is stateful across sequential calls. Current working directory and environment variables persist between calls. Use the `working_directory` parameter to run commands in different directories. Example: to run `npm install` in the `frontend` folder, set `working_directory: "frontend"` rather than using `cd frontend && npm install`.'
            }), !a && Hn("li", {
              children: "You can specify an optional timeout in milliseconds (up to 600000ms / 10 minutes). If not specified, commands will timeout after 30000ms (30 seconds)."
            }), Kn("li", {
              children: ["Avoid using search commands like `find` and `grep`.", (_ || b) && Kn(Wn, {
                children: ["Instead prefer ", [_, b].filter(Boolean).join(", "), " to search."]
              }), v && Kn(Wn, {
                children: [" ", "Avoid read tools like `cat`, `head`, and `tail`, and prefer ", v, " to read files."]
              }), S && Kn(Wn, {
                children: [" Avoid editing files with tools like `sed` and `awk`, use ", S, " instead."]
              })]
            }), e && Hn("li", {
              children: "Don't pipe a command's output through `head`, `tail`, or `sed -n` (or similar) just to limit its length — large output is automatically written to a terminal file that you can read in full, so truncating only risks discarding information you need (especially for long-running commands)."
            }), Hn("li", {
              children: "If you _still_ need to run `grep`, STOP. ALWAYS USE ripgrep at `rg` first, which all users have pre-installed."
            }), !a && Hn("li", {
              children: "You do not need to use '&' at the end of commands when setting `is_background: true`."
            }), Kn("li", {
              children: ["When issuing multiple commands:", Kn("ul", {
                children: [Kn("li", {
                  children: ["If the commands are independent and can run in parallel, make multiple ", w, " ", 'tool calls in a single message. For example, if you need to run "git status" and "git diff", send a single message with two ', w, " tool calls in parallel."]
                }), Kn("li", {
                  children: ["If the commands depend on each other and must run sequentially, use a single", " ", w, " call with '&&' to chain them together (e.g., `git add . && git commit -m \"message\" && git push`). For instance, if one operation must complete before another starts (like mkdir before cp,", k && Kn(Wn, {
                    children: [" ", k, " before ", w, " for git operations,"]
                  }), " ", "or git add before git commit), run these operations sequentially instead."]
                }), Hn("li", {
                  children: "Use ';' only when you need to run commands sequentially but don't care if earlier commands fail"
                }), Hn("li", {
                  children: "DO NOT use newlines to separate commands (newlines are ok in quoted strings)"
                })]
              })]
            })]
          }), Hn("p", {
            children: "Dependencies:"
          }), Hn("p", {
            children: "When adding new dependencies, prefer using the package manager (e.g. npm, pip) to add the latest version. Do not make up dependency versions."
          }), a && Hn("section", {
            title: "Managing long-running commands",
            children: Kn("ul", {
              children: [Hn("li", {
                children: Kn("p", {
                  children: ["Commands that don't complete within `block_until_ms` (default", ` ${qK(c)}`, ") are moved to background. The command keeps running and output streams to a terminal file. Set `block_until_ms: 0` to immediately background (use for dev servers, watchers, or any long-running process)."]
                })
              }), Hn("li", {
                children: Hn("p", {
                  children: "You do not need to use '&' at the end of commands."
                })
              }), Hn("li", {
                children: Hn("p", {
                  children: "Make sure to set `block_until_ms` to higher than the command's expected runtime. Add some buffer since block_until_ms includes shell startup time; increase buffer next time based on `elapsed_ms` if you chose too low. E.g. if you sleep for 40s, recommended `block_until_ms` is 45s."
                })
              }), void 0 === I ? Kn("li", {
                children: [Hn("p", {
                  children: "Monitoring backgrounded commands:"
                }), Kn("ul", {
                  children: [Hn("li", {
                    children: "When command moves to background, check status immediately by reading the terminal file."
                  }), Hn("li", {
                    children: "Header has `pid` and `running_for_ms` (updated every 5000ms)"
                  }), Hn("li", {
                    children: "When finished, footer with `exit_code` and `elapsed_ms` appears."
                  }), Hn("li", {
                    children: "Poll repeatedly to monitor by sleeping between checks. If the file gets large, read from the end of the file to capture the latest content."
                  }), Hn("li", {
                    children: "Pick your sleep intervals using best guess/judgment based on any knowledge you have about the command and its expected runtime, and any output from monitoring the command. When no new output, exponential backoff is a good strategy (e.g. sleep 2000ms, 4000ms, 8000ms, 16000ms...), using educated guess for min and max wait."
                  }), Hn("li", {
                    children: "If it's longer than expected and the command seems like it is hung, kill the process if safe to do so using the pid that appears in the header. If possible, try to fix the hang and proceed."
                  }), Hn("li", {
                    children: "Don't stop polling until: (a) `exit_code` footer appears (terminating command), (b) the command reaches a healthy steady state (only for non-terminating command, e.g. dev server/watcher), or (c) command is hung - follow guidance above."
                  })]
                })]
              }) : null, x && Hn("li", {
                children: "You'll be notified when the backgrounded command completes."
              }), x && Hn("li", {
                children: 'You can monitor commands by configuring `notify_on_output`. You will be notified at the end of your turn whenever stdout/stderr output matches the regex `pattern` (do not match all outputs). Output redirected only to a file will not trigger it. You will only receive notifications after ending your turn. Configure a 5 or less words `reason` which explains what you are watching for. The UI will prefix it as "Monitored `reason`". Configure `debounce_ms` to control how many milliseconds must elapse between notifications; the harness treats values less than 5000ms as 5000ms. Configure shell commands to emit stable sentinel lines and simple anchored regexes; pipe noisy output through jq/awk/scripts if needed. The system will terminate the watcher if the notifications are overly noisy, and you will be informed in this case.'
              }), x && Hn("li", {
                children: "Completion notifications are delivered separately from output-match notifications and do not require `notify_on_output` to be set."
              }), x && Kn("li", {
                children: ["Only poll with ", `\`${I}\``, " later if you have been asked to work on something that requires the result of a previous shell command. Using the", " ", `\`${I}\``, " is very disruptive because it prevents you from being able to multitask."]
              }), void 0 !== I && p && !m ? Kn("li", {
                children: ["You'll be notified when the backgrounded command completes. Only poll with", " ", `\`${I}\``, " when the command requires close monitoring — long-running jobs that can silently hang or degrade before completing (training runs, eval runs, deployments, long builds, datagen pipelines, DB migrations, large data transfers). For fire-and-forget commands (tests, installs, dev servers/watchers, short scripts), start them and keep working — you can always poll with ", `\`${I}\``, " ", "later if you end up blocked on the result. If under your control, prefer commands that print periodic status updates so close monitoring is effective."]
              }) : null, void 0 === I || p ? null : Kn("li", {
                children: ["Use the ", `\`${I}\``, " tool to monitor the background command. If under your control, prefer commands that print periodic status updates so you can monitor effectively."]
              })]
            })
          }), m && Hn("section", {
            title: "Scheduling notifications",
            children: Hn("ul", {
              children: Hn("li", {
                children: "You can schedule notifications for yourself by starting a background shell that sleeps and echos a reminder message. This can be very useful for reminding yourself to check on another shell or task and verify it is making progress. Always think about how long you expect something to take before scheduling a notification."
              })
            })
          }), l && Hn("section", {
            title: "tmux-backed shell sessions",
            children: Hn("ul", {
              children: Hn(IK, {
                sharedSessionName: u,
                selfHostedMachine: d
              })
            })
          }), n && Kn(Wn, {
            children: [Hn(Yw, {
              shellToolName: w
            }), Hn(Zw, {
              shellToolName: w,
              enablePrCreationForgeGuidance: y
            }), Hn("section", {
              title: "Other common operations",
              children: Hn("ul", {
                children: Hn("li", {
                  children: "View comments on a Github PR: gh api repos/foo/bar/pulls/123/comments"
                })
              })
            })]
          }), t && Hn(PK, {
            isReadonly: r,
            sandboxNetworkInfo: g
          })]
        });
      }
      const RK = nt.Yj().describe("The command to execute"),
        BK = nt.Yj().optional().describe("The absolute path to the working directory to execute the command in (defaults to current directory)");
      function MK(e) {
        const t = e / 1e3;
        if (Number.isInteger(t) && t > 0 && t <= 120) return `${e}ms (${t} second${1 === t ? "" : "s"})`;
        const r = e / 6e4;
        return Number.isInteger(r) && r >= 1 ? `${e}ms (${r} minute${1 === r ? "" : "s"})` : `${e}ms`;
      }
      function qK(e) {
        const t = e / 1e3;
        if (t > 0 && t <= 120) {
          const r = Number.isInteger(t) ? t : Math.round(t);
          return `${e}ms / ${Number.isInteger(t) ? "" : "~"}${r} second${1 === r ? "" : "s"}`;
        }
        const r = e / 6e4;
        if (r >= 1) {
          const t = Number.isInteger(r) ? r : Math.round(r);
          return `${e}ms / ${Number.isInteger(r) ? "" : "~"}${t} minute${1 === t ? "" : "s"}`;
        }
        return `${e}ms`;
      }
      function OK({
        defaultBlockUntilMs: e,
        perCallLimitMs: t
      }) {
        const r = `How long to block and wait for the command to complete before moving it to background (in milliseconds). Defaults to ${MK(e)}. Set to 0 to immediately run the command in the background. The timer includes the shell startup time.`;
        if (void 0 === t) return SU().optional().describe(r);
        const n = MK(t);
        return SU(nt.ai().max(t, `block_until_ms must be at most ${n}`)).optional().describe(`${r} Must not exceed ${n}, the per-call limit.`);
      }
      const DK = nt.Yj().optional().describe(AK),
        NK = nt.zM().optional().describe("Whether the command should be run in the background"),
        UK = nt.Ik({
          pattern: nt.Yj().describe("Regex pattern matched against stdout/stderr output. Output redirected only to a file will not trigger it. Do not match all outputs."),
          reason: nt.Yj().describe("5 or less words describing why you are watching for this output. The UI (only visible to user) will prefix it as 'Monitored `reason`'."),
          debounce_ms: nt.ai().optional().describe("Milliseconds that must elapse between notifications. The harness enforces a minimum of 5000ms.")
        }).optional().describe("Optional output notification config. Each terminal output which matches the pattern will notify you. ONLY set this when the user explicitly requests monitoring."),
        FK = nt.Ik({
          command: RK,
          working_directory: BK,
          timeout: ($K = !1, SU().optional().describe($K ? "Hard timeout in milliseconds. The command will be killed after this time, even if running in background (defaults to 600000ms/10 minutes)." : "Timeout in milliseconds (defaults to 30000ms/30s)")),
          description: DK,
          is_background: NK
        });
      var $K;
      const LK = "PROPOSE a command to run on behalf of the user.\nIf you have this tool, note that you DO have the ability to run commands directly on the USER's system.\nNote that the user may have to approve the command before it is executed.\nThe user may reject it if it is not to their liking, or may modify the command before approving it.  If they do change it, take those changes into account.\nIn using these tools, adhere to the following guidelines:\n1. Based on the contents of the conversation, you will be told if you are in the same shell as a previous step or a different shell.\n2. If in a new shell, you should `cd` to the appropriate directory and do necessary setup in addition to running the command. By default, the shell will initialize in the project root.\n3. If in the same shell, LOOK IN CHAT HISTORY for your current working directory.\n4. For ANY commands that would require user interaction, ASSUME THE USER IS NOT AVAILABLE TO INTERACT and PASS THE NON-INTERACTIVE FLAGS (e.g. --yes for npx).\n5. If the command would use a pager, append ` | cat` to the command.\n6. For commands that are long running/expected to run indefinitely until interruption, please run them in the background. To run jobs in the background, set `is_background` to true rather than changing the details of the command.\n7. Dont include any newlines in the command.",
        jK = 'Executes a given command in a shell session with optional timeout.\nBefore executing the command, please follow these steps:\n1. Check for Running Processes:\n   - Before starting dev servers or long-running processes that should not be duplicated, search the terminals folder to check if they are already running in existing terminals.\n   - You can use this information to determine which terminal, if any, matches the command you want to run, contains the output from the command you want to inspect, or has changed since you last read them.\n   - Since these are text files, you can read any terminal\'s contents simply by reading the file, search using the grep tool, etc.\n2. Command Execution:\n   - Always quote file paths that contain spaces with double quotes (e.g., cd "path with spaces/file.txt")\n   - Examples of proper quoting:\n     - cd "/Users/name/My Documents" (correct)\n     - cd /Users/name/My Documents (incorrect - will fail)\n     - python "/path/with spaces/script.py" (correct)\n     - python /path/with spaces/script.py (incorrect - will fail)\n   - After ensuring proper quoting, execute the command.\n   - Capture the output of the command.\nUsage notes:\n- The command argument is required.\n- You can specify an optional timeout in milliseconds (up to 600000ms / 10 minutes). If not specified, commands will timeout after 30000ms (30 seconds).\n- Avoid using search commands like `find` and `grep`. Instead prefer Grep, Glob to search. Avoid read tools like `cat`, `head`, and `tail`, and prefer Read to read files.\n- If you _still_ need to run `grep`, STOP. ALWAYS USE ripgrep at `rg` first, which all users have pre-installed.\n- When issuing multiple commands, use the \';\' or \'&&\' operator to separate them. DO NOT use newlines (newlines are ok in quoted strings).\n- Try to maintain your current working directory throughout the session by using absolute paths and avoiding usage of `cd`. You may use `cd` if the User explicitly requests it.<good-example>pytest /foo/bar/tests</good-example><bad-example>cd /foo/bar && pytest tests</bad-example>';
      function GK(e, t, r) {
        const {
            isReadonly: n,
            enableBlockUntilMs: s,
            enableTmuxGuidance: o,
            sandboxNetworkInfo: i,
            awaitToolName: a,
            tmuxSharedSessionName: c,
            tmuxSelfHostedMachine: l,
            useMinimalHarness: u,
            requireBlockUntilMs: d,
            defaultBlockUntilMs: p,
            enableJobCompletionNotifications: m,
            enableJobProgressNotifications: h
          } = r ?? {},
          f = !0 === h ? "You can monitor commands by configuring `notify_on_output`. You will be notified at the end of your turn whenever stdout/stderr output matches the regex `pattern`. Output redirected only to a file will not trigger it. Configure a 5-or-fewer-word `reason` explaining what you are watching for, and optionally configure `debounce_ms`." : void 0,
          g = e ? es(TK({
            isReadonly: !0 === n,
            sandboxNetworkInfo: i
          })) : void 0,
          y = !0 === o ? function ({
            sharedSessionName: e,
            selfHostedMachine: t = !1
          } = {}) {
            const r = void 0 === e ? "Use a descriptive tmux session name for the task or command instead of a single global shared name. Prefer short kebab-case names such as `vite-dev-server`, `backend-tests`, or `db-migration`." : `There is one canonical shared tmux session for most recurring shell work — \`${e}\`. Start or reuse that session before ordinary setup work, then use it for every install, build, migration, version check, and verification command. Only create a separate descriptively-named session (short kebab-case, e.g. \`vite-dev-server\`, \`backend-tests\`, \`postgres\`) for long-running side processes that must keep running after a single command finishes. Do NOT invent a new per-task session name for ordinary shell work — route it through \`${e}\`.`,
              n = bK(t);
            return `<tmux-backed-shell-sessions>\n- tmux is the required mechanism for shell work that may outlive a single command. If you need an interactive shell, any background command (such as starting dev servers), a long-running process, follow-up input, later inspection, or a shared session that you or the user may reconnect to later, you MUST use tmux. Do NOT launch those workflows as one-shot background processes. If you are planning to set block_until_ms to 0, you should ALWAYS back this session with tmux.\n- ${SK(t)}\n- ${r}\n- Start or reuse the appropriate session by running \`${kK({
              sharedSessionName: e,
              selfHostedMachine: t
            })}\`.\n- Before creating a new session, list existing sessions with \`${n} ls\` and reuse an existing one when appropriate.\n- To inspect or continue work in an existing session, attach with \`${n} attach-session -t "$SESSION_NAME"\`.\n- To send input to a session without attaching, run \`${n} send-keys -t "$SESSION_NAME:0.0" 'your command here' C-m\`.\n</tmux-backed-shell-sessions>`;
          }({
            sharedSessionName: c,
            selfHostedMachine: l
          }) : void 0,
          w = e => {
            const t = [y, g].filter(e => void 0 !== e);
            return 0 === t.length ? e : `${e}\n\n${t.join("\n\n")}`;
          };
        if (!0 === u) {
          const e = "Execute shell commands in the workspace.\n\n- The shell is stateful - cwd & env vars persist for subsequent calls.\n- Make efficient use of shell calls and minimize wasted tokens.\n- Batch related shell work together or run independent checks in parallel when safe. Make liberal use of `&&`, `;`, pipes, greps and other efficient shell use.\n- Use targeted, output-limited terminal commands such as `rg`, `head`, `tail`, `sed -n`, when relevant to limit output.\n- NEVER use `set -x`; it breaks this tool. If it gets set, run `set +x` to fix the shell.\n- Optimize for overall cost, including cache reads, cache writes, and output tokens.\n- Use the 'Workspace Path' field in the `<user_info>` section to resolve the workspace path. It will likely NOT be at `/workspace`; don't waste time trying that.\n- Still do whatever validation is necessary to ensure the judgment is correct; efficiency means avoiding waste, not skipping verification.\n- This may still be a long-running investigation if correctness requires it, but do not spend tokens on status updates, progress narration, or UX niceties while judging.\n- Always quote paths that contain spaces.",
            t = [f, y].filter(e => void 0 !== e);
          return 0 === t.length ? e : `${e}\n\n${t.join("\n\n")}`;
        }
        if ("cursor-0226" === t) {
          const t = "Executes a given command in a shell session, waiting for output for `block_until_ms` millis.",
            r = void 0 === f ? t : `${t}\n\n${f}`;
          return void 0 === y ? e ? `${r}\n${g}` : r : w(r);
        }
        if ("dsv3-1205" === t) {
          const e = void 0 === f ? "" : `\n- ${f}`;
          if (!0 === s) {
            const t = a ? m ? `\n- You'll be notified when the backgrounded command completes. Only poll with \`${a}\` when the command requires close monitoring — long-running jobs that can silently hang or degrade before completing (training runs, eval runs, deployments, long builds, datagen pipelines, DB migrations, large data transfers). For fire-and-forget commands (tests, installs, dev servers/watchers, short scripts), start them and keep working — you can always poll with \`${a}\` later if you end up blocked on the result.` : `\n- Use \`${a}\` to monitor the background command.` : "\n- Monitoring backgrounded commands:\n  - When command moves to background, check status immediately by reading the terminal file.\n  - Header has `pid` and `running_for_ms` (updated every 5000ms)\n  - When finished, footer with `exit_code` and `elapsed_ms` appears.\n  - Poll repeatedly to monitor by sleeping between checks. If the file gets large, read from the end of the file to capture the latest content.\n  - Pick your sleep intervals using best guess/judgment based on any knowledge you have about the command and its expected runtime, and any output from monitoring the command. When no new output, exponential backoff is a good strategy (e.g. sleep 2000ms, 4000ms, 8000ms, 16000ms...), using educated guess for min and max wait.\n  - If it's longer than expected and the command seems like it is hung, kill the process if safe to do so using the pid that appears in the header. If possible, try to fix the hang and proceed.\n  - Don't stop polling until: (a) `exit_code` footer appears (terminating command), (b) the command reaches a healthy steady state (only for non-terminating command, e.g. dev server/watcher), or (c) command is hung - follow guidance above.";
            return w(`Executes a given command in a shell session with optional foreground timeout.\nBefore executing the command, please follow these steps:\n1. Check for Running Processes:\n   - Before starting dev servers or long-running processes that should not be duplicated, search the terminals folder to check if they are already running in existing terminals.\n   - You can use this information to determine which terminal, if any, matches the command you want to run, contains the output from the command you want to inspect, or has changed since you last read them.\n   - Since these are text files, you can read any terminal's contents simply by reading the file, search using the grep tool, etc.\n2. Command Execution:\n   - Always quote file paths that contain spaces with double quotes (e.g., cd "path with spaces/file.txt")\n   - Examples of proper quoting:\n     - cd "/Users/name/My Documents" (correct)\n     - cd /Users/name/My Documents (incorrect - will fail)\n     - python "/path/with spaces/script.py" (correct)\n     - python /path/with spaces/script.py (incorrect - will fail)\n   - After ensuring proper quoting, execute the command.\n   - Capture the output of the command.\nUsage notes:\n- The command argument is required.\n- The shell starts in the workspace root and is stateful across sequential calls. Current working directory and environment variables persist between calls. Use the \`working_directory\` parameter to run commands in different directories.\n- Avoid using search commands like \`find\` and \`grep\`. Instead prefer Grep, Glob to search. Avoid read tools like \`cat\`, \`head\`, and \`tail\`, and prefer Read to read files. Avoid editing files with tools like \`sed\` and \`awk\`, use Edit instead.\n- If you _still_ need to run \`grep\`, STOP. ALWAYS USE ripgrep at \`rg\` first, which all users have pre-installed.\n- When issuing multiple commands, use the ';' or '&&' operator to separate them. DO NOT use newlines (newlines are ok in quoted strings).\n- Try to maintain your current working directory throughout the session by using absolute paths and avoiding usage of \`cd\`. You may use \`cd\` if the User explicitly requests it.\n\n${`Managing long-running commands:\n- Commands that don't complete within \`block_until_ms\`${d ? "" : ` (default ${function (e) {
              const t = e / 1e3;
              if (Number.isInteger(t)) return `${t}s`;
              return `${e}ms`;
            }(p ?? 3e4)})`} are moved to background. The command keeps running and output streams to a terminal file. Set \`block_until_ms: 0\` to immediately background (use for dev servers, watchers, or any long-running process).\n- You do not need to use '&' at the end of commands.\n- Make sure to set \`block_until_ms\` to higher than the command's expected runtime. Add some buffer since block_until_ms includes shell startup time; increase buffer next time based on \`elapsed_ms\` if you chose too low. E.g. if you sleep for 40s, recommended \`block_until_ms\` is 45s.\n${t}${e}`}`);
          }
          return w(void 0 === f ? jK : `${jK}\n- ${f}`);
        }
        return w(LK);
      }
      const zK = nt.Ik({
          command: nt.Yj().describe("The terminal command to execute"),
          is_background: nt.zM().describe("Whether the command should be run in the background"),
          explanation: nt.Yj().optional().describe("One sentence explanation as to why this command needs to be run and how it contributes to the goal.")
        }),
        HK = nt.Ik({
          command: nt.Yj().describe("The command to execute"),
          working_directory: nt.Yj().optional().describe("The absolute path to the working directory to execute the command in (defaults to current directory)"),
          timeout: SU().optional().describe("Timeout in milliseconds (defaults to 30000ms/30s)"),
          description: nt.Yj().optional().describe(AK),
          is_background: nt.zM().optional().describe("Whether the command should be run in the background")
        });
      function WK(e) {
        return `How long to block and wait for the command to complete before moving it to background (in milliseconds). Defaults to ${function (e) {
          const t = e / 1e3;
          if (Number.isInteger(t) && t > 0 && t <= 120) return `${e}ms (${t} second${1 === t ? "" : "s"})`;
          const r = e / 6e4;
          return Number.isInteger(r) && r >= 1 ? `${e}ms (${r} minute${1 === r ? "" : "s"})` : `${e}ms`;
        }(e)}. Set to 0 to immediately run the command in the background. The timer includes the shell startup time.`;
      }
      const KK = nt.Ik({
        command: nt.Yj().describe("The command to execute"),
        working_directory: nt.Yj().optional().describe("The absolute path to the working directory to execute the command in (defaults to current directory)"),
        description: nt.Yj().optional().describe(AK)
      });