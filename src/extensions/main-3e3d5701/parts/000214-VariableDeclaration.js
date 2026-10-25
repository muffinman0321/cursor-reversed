const RK = ["curl", "wget", "ping", "nslookup", "dig", "host", "traceroute", "telnet", "nc", "netcat", "ifconfig", "ip", "iwconfig", "iwlist", "arp", "route", "iptables", "ufw", "firewall-cmd", "ss", "netstat", "lsof", "tcpdump", "wireshark", "tshark", "nmap", "masscan", "zmap", "ssh", "scp", "rsync", "git", "pip", "apt", "yum", "brew", "docker", "kubectl", "aws", "gcloud", "az", "terraform", "ansible", "mvn", "gradle", "composer", "cargo", "go", "nuget", "gem", "bundle", "npm install", "yarn install", "pnpm install", "pip install", "apt install", "yum install", "brew install", "docker pull", "docker push", "git clone", "git pull", "git push", "git fetch", "ssh", "scp", "rsync"];
      function MK(e, t, r) {
        const n = t || "";
        if (r && function (e) {
          const t = e.trim().toLowerCase();
          return RK.some(e => t.startsWith(e.toLowerCase()));
        }(r)) return "network";
        if (/connection refused|network is unreachable|no route to host|timeout|could not resolve host|name or service not known|temporary failure in name resolution|connection timed out|connection reset by peer|host unreachable/i.test(n)) return "network";
        return 0 !== (e ?? -1) && /operation not permitted|EPERM|EACCES/i.test(n) ? "sandbox" : "unknown";
      }
      const JK = 2e4,
        OK = "The shell command returned no exit status, so its result is unknown — do not assume it ran or succeeded. If this repeats, the execution environment may need to be restarted.";
      function BK(e, t) {
        return e ? void 0 !== t ? `Command aborted after ${t} ms.` : "Command aborted." : void 0 !== t ? `Command completed in ${t} ms.` : "Command completed.";
      }
      const DK = "run fewer jobs in parallel, process data in smaller batches, or stop background processes you no longer need";
      function qK(e) {
        const t = function (e) {
          const t = Number(e);
          return t > 0 ? ` (${t < 1024 ** 3 ? `${Math.round(t / 1048576)} MB` : `${Number((t / 1024 ** 3).toFixed(1))} GB`} limit)` : "";
        }(e.memoryLimitBytes);
        switch (e.kind) {
          case BB.R_.COMMAND_KILLED:
            return `This command was killed because the machine ran out of memory${t}. Use less memory: ${DK}.`;
          case BB.R_.COMMAND_FAILED:
            return `A process on this machine was killed for running out of memory${t} while this command ran, which may be why it failed. It may have been one of this command's subprocesses or a process started by another command, such as a background shell. If it was yours, use less memory: ${DK}.`;
          case BB.R_.UNCONFIRMED:
            return `This command was killed by signal 9 (SIGKILL), possibly because the machine ran out of memory${t}. If nothing else killed it, use less memory: ${DK}.`;
          default:
            return;
        }
      }
      function NK(e, t) {
        if ("SIGTERM" === e) return "The previous shell command aborted, so on the next invocation of this tool, a new shell will be started at the project root.";
        let r = "Shell state (cwd, env vars) persists for subsequent calls.";
        return t?.trim() && (r += ` Current directory: ${t}`), r;
      }
      function FK(e) {
        const t = Number(e.sizeBytes),
          r = Number(e.lineCount),
          n = t >= 1024 ? `${(t / 1024).toFixed(1)} KB` : `${t} bytes`;
        return `${e.filePath} (${n}, ${r} lines)`;
      }
      function UK(e) {
        if (e.useMinimalHarness) return function (e) {
          if (e.outputLocation) {
            let t = `Exit code: ${e.exitCode}\n`;
            return void 0 !== e.executionTimeMs && (t += `Runtime: ${e.executionTimeMs} ms\n`), t += `Output written to: ${FK(e.outputLocation)}`, t;
          }
          const t = Gz(e.combinedOutput, JK, !0);
          let r = `Exit code: ${e.exitCode}\n`;
          return void 0 !== e.executionTimeMs && (r += `Runtime: ${e.executionTimeMs} ms\n`), r += `Output:\n${t.output}`, r;
        }(e);
        if (e.outputLocation) {
          const t = "SIGTERM" === e.signal;
          let r = `Exit code: ${e.exitCode}\n\n`;
          return r += `Command output has been written to: ${FK(e.outputLocation)}\n\n`, r += `${BK(t, e.executionTimeMs)}\n\n`, r += NK(e.signal, e.workingDirectory), r += LK(e.exitCode, e.combinedOutput, e.sandboxPolicy, e.command), r;
        }
        const t = Gz(e.combinedOutput, JK, !0),
          r = t.truncated,
          n = "SIGTERM" === e.signal;
        let s = `Exit code: ${e.exitCode}\n\n`;
        return s += `Command output${r ? " (truncated to 20000 characters)" : ""}:\n\n`, s += `\`\`\`\n${t.output}\n\`\`\`\n\n`, s += `${BK(n, e.executionTimeMs)}\n\n`, s += NK(e.signal, e.workingDirectory), s += LK(e.exitCode, e.combinedOutput, e.sandboxPolicy, e.command), s;
      }
      function LK(e, t, r, n) {
        if (!r) return "";
        if (r.type === Dk.vc.INSECURE_NONE) return r.allowlistEscalated ? "\n\nThis command ran outside the sandbox (no restrictions) because it matched the user's command allowlist." : "";
        const s = r.type === Dk.vc.WORKSPACE_READONLY,
          o = r.readBoundary === Dk.Sz.WORKSPACE,
          i = !0 === r.networkAccess && void 0 !== r.networkPolicy?.allow && r.networkPolicy.allow.length > 0;
        let a = "";
        a += "\n\nSANDBOXING: This command ran in a sandbox with the following restrictions:", s ? a += o ? "\n- Filesystem: Read-only access limited to the workspace directory and explicitly allowed paths" : "\n- Filesystem: Read-only access to the filesystem (no file modifications allowed)" : r.type === Dk.vc.WORKSPACE_READWRITE && (a += o ? "\n- Filesystem: Read access limited to the workspace directory and explicitly allowed paths; write access limited to permitted writable paths\n- Temp files: /tmp is not accessible; $TMPDIR is a persistent per-project temp dir" : "\n- Filesystem: Write access limited to the workspace directory, read access to the rest of the filesystem"), void 0 !== r.networkAccess && (r.networkAccess ? a += i ? "\n- Network access: Limited (allowlist only)" : "\n- Network access: Allowed (unrestricted)" : a += "\n- Network access: Blocked");
        const c = !0 !== r.networkAccess || i,
          l = 0 !== e;
        let u;
        if (l && (u = MK(e, t, n)), l && "sandbox" === u && !s) a += '\n\nThe command likely failed due to sandbox restrictions (permission denied or access error). You should re-run with required_permissions: ["all"] to run outside the sandbox entirely. Don\'t needlessly ask for permission.';else if (l && "network" === u) a += '\n\nThe command likely failed due to network restrictions. You should re-run with required_permissions: ["full_network"] to enable network access. Don\'t needlessly ask for permission.';else if (!s) {
          const e = [];
          if (c && e.push('"full_network"'), e.length > 0) {
            a += `\nIf you think the command failed due to sandbox restrictions, re-run with the required_permissions that you need (such as ${`[${e[0]}]`}) or use required_permissions: ["all"] to run outside the sandbox entirely. Don't needlessly ask for permission.`;
          } else a += '\nIf you think the command failed due to sandbox restrictions, re-run with required_permissions: ["all"] to run outside the sandbox entirely. Don\'t needlessly ask for permission.';
        }
        return a;
      }
      function $K(e, t) {
        if (0 === e.length) return t.emptyMessage ?? "";
        const r = Gz(e, JK, !0),
          n = r.truncated;
        return `${t.heading}${n ? t.truncatedSuffix ?? " (truncated)" : ""}:\n\n\`\`\`\n${r.output}\n\`\`\``;
      }
      function jK(e) {
        const t = hz({
          toolName: "shell",
          executionTimeoutMs: e.timeoutMs
        });
        return e.command.length > 0 ? `${t}\n\nCommand: ${e.command}` : t;
      }
      function GK(e, t = {}) {
        const {
          result: r,
          sandboxPolicy: n,
          isBackground: s,
          terminalsFolder: o
        } = e;
        if (s) switch (r.case) {
          case "success":
            {
              const {
                  shellId: e,
                  pid: t
                } = r.value,
                n = o ? `${o}/${e}.txt` : `<terminals_folder>/${e}.txt`;
              let s = `Background command started successfully.\nShell ID: ${e}\n`;
              return void 0 !== t && 0 !== t && (s += `PID: ${t}\n`), s += `Command: ${r.value.command}\nOutput will be written to ${n}. Don't mention Shell ID to the user.`, s;
            }
          case "failure":
            return r.value.stderr || r.value.stdout;
          case "rejected":
            return "Background command rejected by user";
          case "permissionDenied":
            return r.value.isReadonly ? Nz : `Permission denied: ${r.value.error}`;
          case "timeout":
            return jK(r.value);
          case "spawnError":
            return r.value.error.startsWith(OK) ? r.value.error : r.value.command.length > 0 ? `Error: Command failed to spawn: ${r.value.error}\n\nCommand: ${r.value.command}` : `Error: Command failed to spawn: ${r.value.error}`;
          case void 0:
            return "Unknown error";
          default:
            throw new Error(`Unhandled result case: ${r}`);
        }
        switch (r.case) {
          case "success":
          case "failure":
            {
              const e = "success" === r.case ? r.value.shellId : void 0,
                s = "success" === r.case ? r.value.pid : void 0,
                i = "success" === r.case ? r.value.msToWait : void 0,
                a = "success" === r.case ? r.value.backgroundReason : void 0,
                {
                  interleavedOutput: c
                } = r.value;
              if (void 0 !== e && 0 !== e) {
                return function (e, t, r, n, s, o, i) {
                  if (void 0 !== s) {
                    const a = o === BB.Jg.USER_REQUEST ? `${!0 === i?.autoBackgroundedForInterruption ? function (e, t) {
                      return `The ${"command"} was automatically backgrounded${void 0 !== t ? ` after ${t}ms` : ""} because the user interrupted the chat. Consider killing the shell command if it should no longer run after the user's interruption.`;
                    }(0, s) : function (e, t, r) {
                      return `The user manually backgrounded the ${"command"}${void 0 !== t ? ` after ${t}ms` : ""}.${!0 === r?.discourageAwait ? " Do NOT await it; either continue with other work or end your turn." : ""}`;
                    }(0, s, i)}\n` : `The command did not complete in ${s}ms and was sent to the background.\n`;
                    let c = a;
                    return c += `Shell ID: ${t}\n`, void 0 !== n && 0 !== n && (c += `PID: ${n}\n`), c += `The output is being written to ${r}. Don't mention Shell ID to the user.\n\n`, c += $K(e, {
                      heading: "Output collected before backgrounding",
                      truncatedSuffix: " (truncated)",
                      emptyMessage: "No output was collected before backgrounding."
                    }), c;
                  }
                  let a = "Command exceeded block_until_ms and was moved to background.\n\n";
                  const c = $K(e, {
                    heading: "Output before backgrounding",
                    truncatedSuffix: " (truncated to 20000 characters)",
                    emptyMessage: "No output before backgrounding."
                  });
                  return c.length > 0 && (a += `${c}\n\n`), a += `Shell ID: ${t}\n`, void 0 !== n && 0 !== n && (a += `PID: ${n}\n`), a += `Output will continue to be written to ${r}. Don't mention Shell ID to the user.`, a;
                }(c ?? "", e, o ? `${o}/${e}.txt` : `<terminals_folder>/${e}.txt`, s, i, a, {
                  discourageAwait: t.discourageAwait,
                  autoBackgroundedForInterruption: t.autoBackgroundedForInterruption
                });
              }
              const l = "failure" === r.case ? r.value.abortReason : void 0,
                u = "failure" === r.case && r.value.aborted,
                d = l === BB.Lv.TIMEOUT,
                p = l === BB.Lv.USER_ABORT || u && void 0 === l;
              if (d) return function (e, t, r, n) {
                const s = Gz(e, JK, !0),
                  o = s.truncated;
                let i = void 0 !== n && n > 0 ? `Command timed out after ${n} ms.\n\n` : "Command timed out.\n\n";
                return r ? i += `Command output has been written to: ${FK(r)}\n\n` : e.length > 0 && (i += `Partial output before timeout${o ? " (truncated to 20000 characters)" : ""}:\n\n`, i += `\`\`\`\n${s.output}\n\`\`\`\n\n`), i += `The command "${t}" did not complete within the timeout period. The shell has been terminated.\n\n`, i += "On the next invocation of this tool, a new shell will be started at the project root.", i;
              }(c ?? "", r.value.command, r.value.outputLocation, r.value.executionTime);
              const m = "dsv3-1018" === t.promptVersion ? zK({
                  combinedOutput: c ?? "",
                  exitCode: r.value.exitCode,
                  outputLocation: r.value.outputLocation,
                  command: r.value.command,
                  workingDirectory: r.value.workingDirectory,
                  signal: r.value.signal,
                  sandboxPolicy: n
                }, r.value.command, {
                  includeSandboxReminder: t.sandboxPromptEnabled
                }) : UK({
                  combinedOutput: c ?? "",
                  exitCode: r.value.exitCode,
                  outputLocation: r.value.outputLocation,
                  sandboxPolicy: n,
                  command: r.value.command,
                  signal: r.value.signal,
                  workingDirectory: r.value.workingDirectory,
                  executionTimeMs: null != r.value.localExecutionTimeMs ? r.value.localExecutionTimeMs : r.value.executionTime,
                  useMinimalHarness: t.useMinimalHarness
                }),
                h = p ? `Command was aborted by the user.\n${m}` : m,
                f = "failure" === r.case ? r.value.oomKill : void 0,
                g = void 0 === f ? void 0 : qK(f);
              return void 0 === g ? h : `${h}\n\n${g}`;
            }
          case "timeout":
            return jK(r.value);
          case "spawnError":
            return r.value.error.startsWith(OK) ? r.value.error : r.value.command.length > 0 ? `Error: Command failed to spawn: ${r.value.error}\n\nCommand: ${r.value.command}` : `Error: Command failed to spawn: ${r.value.error}`;
          case "rejected":
            return `Rejected: ${r.value.reason}`;
          case "permissionDenied":
            return r.value.isReadonly ? Nz : `Permission denied: ${r.value.error}`;
          case void 0:
            return "Unknown error";
          default:
            throw new Error(`Unhandled result case: ${r}`);
        }
      }
      function zK(e, t, r) {
        const n = e.command ?? t,
          s = e.workingDirectory,
          o = `${n}\n${e.combinedOutput.replace(/\n+$/, "")}`,
          i = o.length > JK,
          a = i ? o.slice(0, JK) : o;
        let c = `Exit code: ${e.exitCode}\n\n`;
        return e.outputLocation ? c += `Command output has been written to: ${FK(e.outputLocation)}\n\n` : (c += `Command output${i ? " (truncated to 20000 characters)" : ""}:\n\n`, c += `\`\`\`\n${a}\n\`\`\`\n\n`), c += `Command ${"SIGTERM" === e.signal ? "aborted" : "completed"}.\n\n`, "SIGTERM" === e.signal ? c += "The previous shell command aborted, so on the next invocation of this tool, a new shell will be started at the project root." : (c += "The previous shell command ended, so on the next invocation of this tool, you will be reusing the shell.", c += s?.trim() ? `\n\nOn the next terminal tool call, the directory of the shell will already be ${s}.` : ""), r?.includeSandboxReminder && (c += LK(e.exitCode, e.combinedOutput, e.sandboxPolicy, e.command)), c;
      }
      var WK = r(12986);
      const HK = "SendSlackMessageV2",
        KK = "Cursor Slack Tools",
        VK = "send_slack_message",
        YK = "OfferRepositorySwitch",
        QK = "offer_repository_switch",
        XK = "start_slack_streaming",
        ZK = "set_slack_status",
        eV = /\/plugins\/bot-skills(?:@|\/)/,
        tV = "/cursor/stores/home",
        rV = "SELF.md",
        nV = `${tV}/${rV}`,
        sV = "SOUL.md",
        oV = `${tV}/activity`,
        iV = "cursor-subscriptions",
        aV = "subscribe_timer",
        cV = "subscribe_slack_channel",
        lV = "subscribe_slack_new_channels",
        uV = "subscribe_github_pr",
        dV = "list_subscriptions";
      var pV = r(61933);
      function mV(e) {
        return e.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase();
      }
      const hV = "__CURSOR_AUTOMATION_MEMORY_INSTRUCTIONS__";
      function fV(e) {
        return kr.win32.isAbsolute(e) && !kr.posix.isAbsolute(e) ? kr.win32 : kr.posix;
      }
      function gV(e, t) {
        if (!e.includes(hV)) return e;
        const r = function (e) {
            const t = e.find(e => e.kind === cM.$q.PRINCIPAL && e.alias === pV.SN),
              r = t?.path?.trim();
            if (void 0 !== r && 0 !== r.length) return fV(r).join(r, "memories");
          }(t),
          n = void 0 !== r ? function (e) {
            const t = fV(e),
              r = t.join(e, "MEMORIES.md"),
              n = `${e}${t.sep}`;
            return [`Your durable memories live in the directory ${e}; use your normal file tools on it.`, `At the start of a run, inspect ${n} for prior context. Read ${r} if it exists, along with any relevant topic files.`, "When you learn something that should persist across runs, update those files with ordinary file edits.", "Prefer short, factual notes. Re-read a file before rewriting it if another run may have changed it.", `Prefer per-topic files under ${n} over one ever-growing note when topics diverge.`, "Do not invent a memory tool — write the files directly."].join(" ");
          }(r) : "Automation memory is unavailable for this run. Do not attempt to read or write memory; continue with the available context and tools.";
        return e.split(hV).join(n);
      }
      const yV = ["SendSlackMessage", "SendMicrosoftTeamsMessage", "PostReviewCommentOnPr"],
        wV = new Set(yV);
      const vV = [...yV, "PostToPrComment"],
        _V = new Set([...vV, HK, YK, "StartSlackStreaming"]);
      function bV(e) {
        return _V.has(e);
      }
      const SV = new Map([[KK.toLowerCase(), new Set([QK, VK, ZK, XK])], ["Cursor Automation Tools".toLowerCase(), new Set(vV.map(mV))]]);
      function kV(e) {
        return !0 === SV.get(e.serverIdentifier.toLowerCase())?.has(e.toolName.toLowerCase());
      }
      class xV {
        async getContentInWebsiteFast(e, t) {
          return null;
        }
      }
      class EV {
        async hydrateDocumentation(e, t, r) {
          return {
            chunks: [],
            customDocNotes: []
          };
        }
      }
      class IV {
        async classifyCommand(e, t) {
          return {
            kind: "classification-failed"
          };
        }
      }
      var TV;
      function CV(e) {
        return e?.resolveFlavor?.() ?? e?.flavor ?? "generic";
      }
      !function (e) {
        e.IDE = "ide", e.CLI = "cli", e.BACKGROUND = "background", e.BUGBOT = "bugbot";
      }(TV || (TV = {}));
      const PV = e => !0 === e.enableCloudTesting && e.agentType === TV.BACKGROUND;
      function AV(e) {
        return e !== WK._bo.GITHUB_CI_AUTOFIX && e !== WK._bo.BUGBOT_AUTOFIX;
      }
      function RV(e) {
        return AV(e);
      }
      const MV = ["claude-4-sonnet", "claude-4.5-sonnet", "claude-4.5-haiku", "claude-4.5-opus"];
      function JV(e) {
        return e.agentType === TV.BACKGROUND && !0 === e.isBackground && !!PV({
          agentType: e.agentType,
          enableCloudTesting: e.enableCloudTesting
        }) && !!AV(e.backgroundAgentSource) && function (e) {
          const t = e.toLowerCase();
          return MV.some(e => t === e || t.startsWith(`${e}-`));
        }(e.modelId);
      }
      var OV;
      function BV(e) {
        switch (e) {
          case "up":
            return Sf.Dh.UP;
          case "down":
            return Sf.Dh.DOWN;
          case "left":
            return Sf.Dh.LEFT;
          case "right":
            return Sf.Dh.RIGHT;
          default:
            throw new Error(`Unknown scroll direction: ${e}`);
        }
      }
      function DV(e) {
        if (void 0 !== e) return new Sf.xp({
          x: e[0],
          y: e[1]
        });
      }
      !function (e) {
        e.DEFAULT = "DEFAULT", e.LAST_AGENT = "LAST_AGENT", e.LAST_AGENT_SAME_TYPE = "LAST_AGENT_SAME_TYPE";
      }(OV || (OV = {}));
      const qV = new class {
        constructor() {
          this.providerId = "anthropic";
        }
        parseAction(e, t) {
          const {
            action: r,
            coordinate: n,
            text: s,
            key: o,
            scroll_direction: i,
            scroll_amount: a,
            duration: c,
            start_coordinate: l
          } = e;
          switch (r) {
            case "screenshot":
              return [new Sf.ho({
                action: {
                  case: "screenshot",
                  value: new Sf.HC({})
                }
              })];
            case "left_click":
              return [new Sf.ho({
                action: {
                  case: "click",
                  value: new Sf.vV({
                    coordinate: DV(n),
                    button: Sf.w3.LEFT,
                    count: 1,
                    modifierKeys: o
                  })
                }
              })];
            case "right_click":
              return [new Sf.ho({
                action: {
                  case: "click",
                  value: new Sf.vV({
                    coordinate: DV(n),
                    button: Sf.w3.RIGHT,
                    count: 1,
                    modifierKeys: o
                  })
                }
              })];
            case "middle_click":
              return [new Sf.ho({
                action: {
                  case: "click",
                  value: new Sf.vV({
                    coordinate: DV(n),
                    button: Sf.w3.MIDDLE,
                    count: 1,
                    modifierKeys: o
                  })
                }
              })];
            case "double_click":
              return [new Sf.ho({
                action: {
                  case: "click",
                  value: new Sf.vV({
                    coordinate: DV(n),
                    button: Sf.w3.LEFT,
                    count: 2,
                    modifierKeys: o
                  })
                }
              })];
            case "triple_click":
              return [new Sf.ho({
                action: {
                  case: "click",
                  value: new Sf.vV({
                    coordinate: DV(n),
                    button: Sf.w3.LEFT,
                    count: 3,
                    modifierKeys: o
                  })
                }
              })];
            case "type":
              if (void 0 === s) throw new Error("type action requires text");
              return [new Sf.ho({
                action: {
                  case: "type",
                  value: new Sf.hn({
                    text: s
                  })
                }
              })];
            case "key":
              {
                const e = s ?? o;
                if (void 0 === e) throw new Error("key action requires text");
                return [new Sf.ho({
                  action: {
                    case: "key",
                    value: new Sf.I8({
                      key: e
                    })
                  }
                })];
              }
            case "hold_key":
              {
                const e = s ?? o;
                if (void 0 === e) throw new Error("hold_key action requires text");
                if (void 0 === c) throw new Error("hold_key action requires duration");
                if (c < 0) throw new Error("hold_key duration must be non-negative");
                if (c > 100) throw new Error("hold_key duration too long (max 100 seconds)");
                const t = 1e3 * c;
                return [new Sf.ho({
                  action: {
                    case: "key",
                    value: new Sf.I8({
                      key: e,
                      holdDurationMs: t
                    })
                  }
                })];
              }
            case "scroll":
              {
                if (void 0 === i) throw new Error("scroll action requires scroll_direction");
                if (void 0 === a) throw new Error("scroll action requires scroll_amount");
                const e = Math.round(a);
                if (!Number.isFinite(e) || e < 1) throw new Error(`scroll_amount must be a whole number >= 1, got ${a}`);
                return [new Sf.ho({
                  action: {
                    case: "scroll",
                    value: new Sf.IC({
                      coordinate: DV(n),
                      direction: BV(i),
                      amount: e,
                      modifierKeys: s
                    })
                  }
                })];
              }
            case "mouse_move":
              if (void 0 === n) throw new Error("mouse_move action requires coordinate");
              return [new Sf.ho({
                action: {
                  case: "mouseMove",
                  value: new Sf.Dc({
                    coordinate: new Sf.xp({
                      x: n[0],
                      y: n[1]
                    })
                  })
                }
              })];
            case "left_click_drag":
              if (void 0 === l) throw new Error("left_click_drag action requires start_coordinate");
              if (void 0 === n) throw new Error("left_click_drag action requires coordinate");
              return [new Sf.ho({
                action: {
                  case: "drag",
                  value: new Sf.RC({
                    path: [new Sf.xp({
                      x: l[0],
                      y: l[1]
                    }), new Sf.xp({
                      x: n[0],
                      y: n[1]
                    })],
                    button: Sf.w3.LEFT
                  })
                }
              })];
            case "wait":
              {
                if (void 0 === c) throw new Error("wait action requires duration");
                if (c < 0) throw new Error("wait duration must be non-negative");
                if (c > 100) throw new Error("wait duration too long (max 100 seconds)");
                const e = 1e3 * c;
                return [new Sf.ho({
                  action: {
                    case: "wait",
                    value: new Sf.wm({
                      durationMs: e
                    })
                  }
                })];
              }
            case "cursor_position":
              return [new Sf.ho({
                action: {
                  case: "cursorPosition",
                  value: new Sf.oQ({})
                }
              })];
            case "left_mouse_down":
              return [new Sf.ho({
                action: {
                  case: "mouseDown",
                  value: new Sf._3({
                    button: Sf.w3.LEFT
                  })
                }
              })];
            case "left_mouse_up":
              return [new Sf.ho({
                action: {
                  case: "mouseUp",
                  value: new Sf.bG({
                    button: Sf.w3.LEFT
                  })
                }
              })];
            default:
              throw new Error(`Unknown Anthropic action: ${r}`);
          }
        }
      }();
      function NV(e) {
        switch (e) {
          case "up":
            return Sf.Dh.UP;
          case "down":
            return Sf.Dh.DOWN;
          case "left":
            return Sf.Dh.LEFT;
          case "right":
            return Sf.Dh.RIGHT;
          default:
            throw new Error(`Unknown scroll direction: ${e}`);
        }
      }
      function FV(e, t) {
        return Math.round(e / 1e3 * t);
      }
      new class {
        constructor() {
          this.providerId = "gemini";
        }
        makeCoordinate(e, t, r) {
          return new Sf.xp({
            x: FV(e, r.displayWidth),
            y: FV(t, r.displayHeight)
          });
        }
        parseAction(e, t) {
          const {
            name: r,
            args: n
          } = e;
          switch (r) {
            case "click_at":
              if (void 0 === n.x || void 0 === n.y) throw new Error("click_at requires x and y");
              return [new Sf.ho({
                action: {
                  case: "click",
                  value: new Sf.vV({
                    coordinate: this.makeCoordinate(n.x, n.y, t),
                    button: Sf.w3.LEFT,
                    count: 1
                  })
                }
              })];
            case "double_click":
              if (void 0 === n.x || void 0 === n.y) throw new Error("double_click requires x and y");
              return [new Sf.ho({
                action: {
                  case: "click",
                  value: new Sf.vV({
                    coordinate: this.makeCoordinate(n.x, n.y, t),
                    button: Sf.w3.LEFT,
                    count: 2
                  })
                }
              })];
            case "hover_at":
              if (void 0 === n.x || void 0 === n.y) throw new Error("hover_at requires x and y");
              return [new Sf.ho({
                action: {
                  case: "mouseMove",
                  value: new Sf.Dc({
                    coordinate: this.makeCoordinate(n.x, n.y, t)
                  })
                }
              })];
            case "type_text_at":
              {
                if (void 0 === n.x || void 0 === n.y) throw new Error("type_text_at requires x and y");
                if (void 0 === n.text) throw new Error("type_text_at requires text");
                const e = [];
                return e.push(new Sf.ho({
                  action: {
                    case: "click",
                    value: new Sf.vV({
                      coordinate: this.makeCoordinate(n.x, n.y, t),
                      button: Sf.w3.LEFT,
                      count: 1
                    })
                  }
                })), !1 !== n.clear_before_typing && (e.push(new Sf.ho({
                  action: {
                    case: "key",
                    value: new Sf.I8({
                      key: "ctrl+a"
                    })
                  }
                })), e.push(new Sf.ho({
                  action: {
                    case: "key",
                    value: new Sf.I8({
                      key: "BackSpace"
                    })
                  }
                }))), e.push(new Sf.ho({
                  action: {
                    case: "type",
                    value: new Sf.hn({
                      text: n.text
                    })
                  }
                })), !1 !== n.press_enter && e.push(new Sf.ho({
                  action: {
                    case: "key",
                    value: new Sf.I8({
                      key: "Return"
                    })
                  }
                })), e;
              }
            case "key_combination":
              if (void 0 === n.keys) throw new Error("key_combination requires keys");
              return [new Sf.ho({
                action: {
                  case: "key",
                  value: new Sf.I8({
                    key: n.keys
                  })
                }
              })];
            case "scroll_at":
              {
                if (void 0 === n.x || void 0 === n.y) throw new Error("scroll_at requires x and y");
                if (void 0 === n.direction) throw new Error("scroll_at requires direction");
                const e = FV(n.magnitude ?? 800, "up" === n.direction || "down" === n.direction ? t.displayHeight : t.displayWidth),
                  r = Math.max(1, Math.round(e / 100));
                return [new Sf.ho({
                  action: {
                    case: "scroll",
                    value: new Sf.IC({
                      coordinate: this.makeCoordinate(n.x, n.y, t),
                      direction: NV(n.direction),
                      amount: r
                    })
                  }
                })];
              }
            case "scroll_document":
              {
                if (void 0 === n.direction) throw new Error("scroll_document requires direction");
                const e = FV(n.magnitude ?? 800, "up" === n.direction || "down" === n.direction ? t.displayHeight : t.displayWidth),
                  r = Math.max(1, Math.round(e / 100));
                return [new Sf.ho({
                  action: {
                    case: "scroll",
                    value: new Sf.IC({
                      direction: NV(n.direction),
                      amount: r
                    })
                  }
                })];
              }
            case "drag_and_drop":
              if (void 0 === n.x || void 0 === n.y) throw new Error("drag_and_drop requires x and y");
              if (void 0 === n.destination_x || void 0 === n.destination_y) throw new Error("drag_and_drop requires destination_x and destination_y");
              return [new Sf.ho({
                action: {
                  case: "drag",
                  value: new Sf.RC({
                    path: [this.makeCoordinate(n.x, n.y, t), this.makeCoordinate(n.destination_x, n.destination_y, t)],
                    button: Sf.w3.LEFT
                  })
                }
              })];
            case "wait_5_seconds":
              return [new Sf.ho({
                action: {
                  case: "wait",
                  value: new Sf.wm({
                    durationMs: 5e3
                  })
                }
              })];
            default:
              throw new Error(`Unknown Gemini action: ${r}`);
          }
        }
      }();
      function UV(e) {
        switch (e) {
          case "left":
          case void 0:
            return Sf.w3.LEFT;
          case "right":
            return Sf.w3.RIGHT;
          case "middle":
            return Sf.w3.MIDDLE;
          default:
            throw new Error(`Unknown button: ${e}`);
        }
      }
      const LV = {
        ENTER: "Return",
        LEFT: "Left",
        RIGHT: "Right",
        UP: "Up",
        DOWN: "Down",
        ESC: "Escape",
        SPACE: "space",
        BACKSPACE: "BackSpace",
        TAB: "Tab"
      };
      function $V(e) {
        if (void 0 !== e.x && void 0 !== e.y) return new Sf.xp({
          x: e.x,
          y: e.y
        });
      }