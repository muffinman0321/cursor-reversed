function CZ(e, t = {}) {
        const {
          result: r,
          sandboxPolicy: n,
          isBackground: o,
          terminalsFolder: s
        } = e;
        if (o) switch (r.case) {
          case "success":
            {
              const {
                  shellId: e,
                  pid: t
                } = r.value,
                n = s ? `${s}/${e}.txt` : `<terminals_folder>/${e}.txt`;
              let o = `Background command started successfully.\nShell ID: ${e}\n`;
              return void 0 !== t && 0 !== t && (o += `PID: ${t}\n`), o += `Command: ${r.value.command}\nOutput will be written to ${n}. Don't mention Shell ID to the user.`, o;
            }
          case "failure":
            return r.value.stderr || r.value.stdout;
          case "rejected":
            return "Background command rejected by user";
          case "permissionDenied":
            return r.value.isReadonly ? SY : `Permission denied: ${r.value.error}`;
          case "timeout":
            return EZ(r.value);
          case "spawnError":
            return r.value.error.startsWith(yZ) ? r.value.error : r.value.command.length > 0 ? `Error: Command failed to spawn: ${r.value.error}\n\nCommand: ${r.value.command}` : `Error: Command failed to spawn: ${r.value.error}`;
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
                o = "success" === r.case ? r.value.pid : void 0,
                i = "success" === r.case ? r.value.msToWait : void 0,
                a = "success" === r.case ? r.value.backgroundReason : void 0,
                {
                  interleavedOutput: l
                } = r.value;
              if (void 0 !== e && 0 !== e) {
                return function (e, t, r, n, o, s, i) {
                  if (void 0 !== o) {
                    const a = s === $.Jg.USER_REQUEST ? `${!0 === i?.autoBackgroundedForInterruption ? function (e, t) {
                      return `The ${"command"} was automatically backgrounded${void 0 !== t ? ` after ${t}ms` : ""} because the user interrupted the chat. Consider killing the shell command if it should no longer run after the user's interruption.`;
                    }(0, o) : function (e, t, r) {
                      return `The user manually backgrounded the ${"command"}${void 0 !== t ? ` after ${t}ms` : ""}.${!0 === r?.discourageAwait ? " Do NOT await it; either continue with other work or end your turn." : ""}`;
                    }(0, o, i)}\n` : `The command did not complete in ${o}ms and was sent to the background.\n`;
                    let l = a;
                    return l += `Shell ID: ${t}\n`, void 0 !== n && 0 !== n && (l += `PID: ${n}\n`), l += `The output is being written to ${r}. Don't mention Shell ID to the user.\n\n`, l += TZ(e, {
                      heading: "Output collected before backgrounding",
                      truncatedSuffix: " (truncated)",
                      emptyMessage: "No output was collected before backgrounding."
                    }), l;
                  }
                  let a = "Command exceeded block_until_ms and was moved to background.\n\n";
                  const l = TZ(e, {
                    heading: "Output before backgrounding",
                    truncatedSuffix: " (truncated to 20000 characters)",
                    emptyMessage: "No output before backgrounding."
                  });
                  return l.length > 0 && (a += `${l}\n\n`), a += `Shell ID: ${t}\n`, void 0 !== n && 0 !== n && (a += `PID: ${n}\n`), a += `Output will continue to be written to ${r}. Don't mention Shell ID to the user.`, a;
                }(l ?? "", e, s ? `${s}/${e}.txt` : `<terminals_folder>/${e}.txt`, o, i, a, {
                  discourageAwait: t.discourageAwait,
                  autoBackgroundedForInterruption: t.autoBackgroundedForInterruption
                });
              }
              const c = "failure" === r.case ? r.value.abortReason : void 0,
                u = "failure" === r.case && r.value.aborted,
                d = c === $.Lv.TIMEOUT,
                p = c === $.Lv.USER_ABORT || u && void 0 === c;
              if (d) return function (e, t, r, n) {
                const o = IY(e, gZ, !0),
                  s = o.truncated;
                let i = void 0 !== n && n > 0 ? `Command timed out after ${n} ms.\n\n` : "Command timed out.\n\n";
                return r ? i += `Command output has been written to: ${SZ(r)}\n\n` : e.length > 0 && (i += `Partial output before timeout${s ? " (truncated to 20000 characters)" : ""}:\n\n`, i += `\`\`\`\n${o.output}\n\`\`\`\n\n`), i += `The command "${t}" did not complete within the timeout period. The shell has been terminated.\n\n`, i += "On the next invocation of this tool, a new shell will be started at the project root.", i;
              }(l ?? "", r.value.command, r.value.outputLocation, r.value.executionTime);
              const h = "dsv3-1018" === t.promptVersion ? IZ({
                  combinedOutput: l ?? "",
                  exitCode: r.value.exitCode,
                  outputLocation: r.value.outputLocation,
                  command: r.value.command,
                  workingDirectory: r.value.workingDirectory,
                  signal: r.value.signal,
                  sandboxPolicy: n
                }, r.value.command, {
                  includeSandboxReminder: t.sandboxPromptEnabled
                }) : xZ({
                  combinedOutput: l ?? "",
                  exitCode: r.value.exitCode,
                  outputLocation: r.value.outputLocation,
                  sandboxPolicy: n,
                  command: r.value.command,
                  signal: r.value.signal,
                  workingDirectory: r.value.workingDirectory,
                  executionTimeMs: null != r.value.localExecutionTimeMs ? r.value.localExecutionTimeMs : r.value.executionTime,
                  useMinimalHarness: t.useMinimalHarness
                }),
                m = p ? `Command was aborted by the user.\n${h}` : h,
                f = "failure" === r.case ? r.value.oomKill : void 0,
                g = void 0 === f ? void 0 : bZ(f);
              return void 0 === g ? m : `${m}\n\n${g}`;
            }
          case "timeout":
            return EZ(r.value);
          case "spawnError":
            return r.value.error.startsWith(yZ) ? r.value.error : r.value.command.length > 0 ? `Error: Command failed to spawn: ${r.value.error}\n\nCommand: ${r.value.command}` : `Error: Command failed to spawn: ${r.value.error}`;
          case "rejected":
            return `Rejected: ${r.value.reason}`;
          case "permissionDenied":
            return r.value.isReadonly ? SY : `Permission denied: ${r.value.error}`;
          case void 0:
            return "Unknown error";
          default:
            throw new Error(`Unhandled result case: ${r}`);
        }
      }
      function IZ(e, t, r) {
        const n = e.command ?? t,
          o = e.workingDirectory,
          s = `${n}\n${e.combinedOutput.replace(/\n+$/, "")}`,
          i = s.length > gZ,
          a = i ? s.slice(0, gZ) : s;
        let l = `Exit code: ${e.exitCode}\n\n`;
        return e.outputLocation ? l += `Command output has been written to: ${SZ(e.outputLocation)}\n\n` : (l += `Command output${i ? " (truncated to 20000 characters)" : ""}:\n\n`, l += `\`\`\`\n${a}\n\`\`\`\n\n`), l += `Command ${"SIGTERM" === e.signal ? "aborted" : "completed"}.\n\n`, "SIGTERM" === e.signal ? l += "The previous shell command aborted, so on the next invocation of this tool, a new shell will be started at the project root." : (l += "The previous shell command ended, so on the next invocation of this tool, you will be reusing the shell.", l += o?.trim() ? `\n\nOn the next terminal tool call, the directory of the shell will already be ${o}.` : ""), r?.includeSandboxReminder && (l += kZ(e.exitCode, e.combinedOutput, e.sandboxPolicy, e.command)), l;
      }
      const AZ = "anyrun.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3, M.proto3;
      const PZ = "anyrun.v1.";
      H.HL;
      M.proto3, M.proto3;
      const MZ = "anyrun.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      const RZ = "anyrun.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3, M.proto3;
      H.HL;
      const OZ = "anyrun.v1.";
      H.HL;
      M.proto3;
      const DZ = "anyrun.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3;
      const NZ = "anyrun.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3;
      M.proto3;
      const FZ = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3;
      M.proto3;
      const LZ = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3, M.proto3;
      const UZ = "internapi.v1.";
      H.HL;
      M.proto3;
      H.HL;
      const BZ = "aiserver.v1.";
      H.HL;
      M.proto3;
      H.HL;
      const $Z = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3;
      M.proto3;
      const qZ = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3;
      M.proto3;
      M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3, M.proto3;
      M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3;
      M.proto3, M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      const jZ = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3;
      H.HL;
      const JZ = "aiserver.v1.";
      H.HL;
      M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3;
      var zZ = (0, H.QT)(M.proto3, JZ, "BackgroundComposerSource", [[0, "UNSPECIFIED"], [1, "EDITOR"], [2, "SLACK"], [3, "WEBSITE"], [4, "LINEAR"], [5, "IOS_APP"], [6, "API"], [7, "GITHUB"], [8, "CLI"], [9, "GITHUB_CI_AUTOFIX"], [10, "GITLAB"], [11, "ENVIRONMENT_SETUP_WEB"], [12, "GRIND_WEB"], [13, "BUGBOT_AUTOFIX"], [14, "AUTOMATIONS"], [15, "GRAPHITE_CHAT_WEB"], [16, "GLASS"], [17, "GRAPHITE_FULL_SELF_DRIVING"], [18, "TEAMS"], [19, "LOCAL"], [20, "JIRA"], [21, "SDK"], [22, "FULL_SELF_DRIVING"], [23, "QABOT_FRONTEND"], [24, "AS_SUBAGENT_FROM_LOCAL"], [25, "ENVIRONMENT_SETUP_GLASS"], [26, "SAND_CODING_SUBAGENT"], [27, "BITBUCKET"], [28, "CLOUD_META_AGENT"], [29, "AS_SUBAGENT_FROM_CLOUD"], [30, "ENVIRONMENT_SETUP_ONBOARDING_AUTO"], [31, "ORIGIN"], [32, "AS_SIDE_CHAT_FROM_CLOUD"], [33, "GROK_BOT"], [34, "CLOUD_ONBOARDING_WEB"], [35, "CHANGE_MONITOR_ONBOARDING_WEB"], [36, "MAIN_BOT"]], 1);
      M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3, M.proto3, M.proto3, M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3, M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      M.proto3;
      const HZ = "SendSlackMessageV2",
        WZ = "Cursor Slack Tools",
        GZ = "send_slack_message",
        YZ = "OfferRepositorySwitch",
        VZ = "offer_repository_switch",
        KZ = "start_slack_streaming",
        ZZ = "set_slack_status",
        XZ = /\/plugins\/bot-skills(?:@|\/)/,
        QZ = "/cursor/stores/home",
        eX = "SELF.md",
        tX = `${QZ}/${eX}`,
        rX = "SOUL.md",
        nX = `${QZ}/activity`,
        oX = "cursor-subscriptions",
        sX = "subscribe_timer",
        iX = "subscribe_slack_channel",
        aX = "subscribe_slack_new_channels",
        lX = "subscribe_github_pr",
        cX = "list_subscriptions",
        uX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        dX = /^bc-(?:[0-9a-z][0-9a-z-]*-)?[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        pX = /^(?:t([1-9][0-9]*)-)?u([1-9][0-9]*)$/,
        hX = /^t([1-9][0-9]*)$/,
        mX = "user",
        fX = "automation",
        gX = "cursor_agent_stores",
        yX = "cursor_agent_stores_dev";
      function vX(e) {
        const t = Number(e);
        return Number.isSafeInteger(t) && t > 0 ? t : void 0;
      }
      function wX(e) {
        const t = pX.exec(e);
        if (null === t || void 0 === t[2]) return;
        const r = vX(t[2]),
          n = void 0 === t[1] ? void 0 : vX(t[1]);
        return void 0 === r || void 0 !== t[1] && void 0 === n ? void 0 : {
          userId: r,
          teamId: n
        };
      }
      function bX(e) {
        const t = hX.exec(e);
        if (null === t || void 0 === t[1]) return;
        const r = vX(t[1]);
        return void 0 === r ? void 0 : {
          teamId: r
        };
      }
      const _X = "/cursor/stores",
        SX = "canvases",
        xX = `${_X}/${mX}/${SX}`,
        kX = [xX, `${_X}/${fX}/${SX}`];
      new Set(["agent-stores", "shared-agent-stores"]);
      function TX(e) {
        return t = e, dX.test(t) || function (e) {
          return uX.test(e);
        }(e);
        var t;
      }
      function EX(e) {
        return e.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase();
      }
      const CX = "__CURSOR_AUTOMATION_MEMORY_INSTRUCTIONS__";
      function IX(e) {
        return xn.win32.isAbsolute(e) && !xn.posix.isAbsolute(e) ? xn.win32 : xn.posix;
      }
      function AX(e, t) {
        if (!e.includes(CX)) return e;
        const r = function (e) {
            const t = e.find(e => e.kind === Q.$q.PRINCIPAL && e.alias === fX),
              r = t?.path?.trim();
            if (void 0 !== r && 0 !== r.length) return IX(r).join(r, "memories");
          }(t),
          n = void 0 !== r ? function (e) {
            const t = IX(e),
              r = t.join(e, "MEMORIES.md"),
              n = `${e}${t.sep}`;
            return [`Your durable memories live in the directory ${e}; use your normal file tools on it.`, `At the start of a run, inspect ${n} for prior context. Read ${r} if it exists, along with any relevant topic files.`, "When you learn something that should persist across runs, update those files with ordinary file edits.", "Prefer short, factual notes. Re-read a file before rewriting it if another run may have changed it.", `Prefer per-topic files under ${n} over one ever-growing note when topics diverge.`, "Do not invent a memory tool — write the files directly."].join(" ");
          }(r) : "Automation memory is unavailable for this run. Do not attempt to read or write memory; continue with the available context and tools.";
        return e.split(CX).join(n);
      }
      const PX = ["SendSlackMessage", "SendMicrosoftTeamsMessage", "PostReviewCommentOnPr"],
        MX = new Set(PX);
      const RX = [...PX, "PostToPrComment"],
        OX = new Set([...RX, HZ, YZ, "StartSlackStreaming"]);
      function DX(e) {
        return OX.has(e);
      }
      const NX = new Map([[WZ.toLowerCase(), new Set([VZ, GZ, ZZ, KZ])], ["Cursor Automation Tools".toLowerCase(), new Set(RX.map(EX))]]);
      function FX(e) {
        return !0 === NX.get(e.serverIdentifier.toLowerCase())?.has(e.toolName.toLowerCase());
      }
      class LX {
        async getContentInWebsiteFast(e, t) {
          return null;
        }
      }
      class UX {
        async hydrateDocumentation(e, t, r) {
          return {
            chunks: [],
            customDocNotes: []
          };
        }
      }
      class BX {
        async classifyCommand(e, t) {
          return {
            kind: "classification-failed"
          };
        }
      }
      var $X;
      function qX(e) {
        return e?.resolveFlavor?.() ?? e?.flavor ?? "generic";
      }
      !function (e) {
        e.IDE = "ide", e.CLI = "cli", e.BACKGROUND = "background", e.BUGBOT = "bugbot";
      }($X || ($X = {}));
      const jX = e => !0 === e.enableCloudTesting && e.agentType === $X.BACKGROUND;
      function JX(e) {
        return e !== zZ.GITHUB_CI_AUTOFIX && e !== zZ.BUGBOT_AUTOFIX;
      }
      function zX(e) {
        return JX(e);
      }
      const HX = ["claude-4-sonnet", "claude-4.5-sonnet", "claude-4.5-haiku", "claude-4.5-opus"];
      function WX(e) {
        return e.agentType === $X.BACKGROUND && !0 === e.isBackground && !!jX({
          agentType: e.agentType,
          enableCloudTesting: e.enableCloudTesting
        }) && !!JX(e.backgroundAgentSource) && function (e) {
          const t = e.toLowerCase();
          return HX.some(e => t === e || t.startsWith(`${e}-`));
        }(e.modelId);
      }
      var GX;
      function YX(e) {
        switch (e) {
          case "up":
            return J.Dh.UP;
          case "down":
            return J.Dh.DOWN;
          case "left":
            return J.Dh.LEFT;
          case "right":
            return J.Dh.RIGHT;
          default:
            throw new Error(`Unknown scroll direction: ${e}`);
        }
      }
      function VX(e) {
        if (void 0 !== e) return new J.xp({
          x: e[0],
          y: e[1]
        });
      }
      !function (e) {
        e.DEFAULT = "DEFAULT", e.LAST_AGENT = "LAST_AGENT", e.LAST_AGENT_SAME_TYPE = "LAST_AGENT_SAME_TYPE";
      }(GX || (GX = {}));
      const KX = new class {
        constructor() {
          this.providerId = "anthropic";
        }
        parseAction(e, t) {
          const {
            action: r,
            coordinate: n,
            text: o,
            key: s,
            scroll_direction: i,
            scroll_amount: a,
            duration: l,
            start_coordinate: c
          } = e;
          switch (r) {
            case "screenshot":
              return [new J.ho({
                action: {
                  case: "screenshot",
                  value: new J.HC({})
                }
              })];
            case "left_click":
              return [new J.ho({
                action: {
                  case: "click",
                  value: new J.vV({
                    coordinate: VX(n),
                    button: J.w3.LEFT,
                    count: 1,
                    modifierKeys: s
                  })
                }
              })];
            case "right_click":
              return [new J.ho({
                action: {
                  case: "click",
                  value: new J.vV({
                    coordinate: VX(n),
                    button: J.w3.RIGHT,
                    count: 1,
                    modifierKeys: s
                  })
                }
              })];
            case "middle_click":
              return [new J.ho({
                action: {
                  case: "click",
                  value: new J.vV({
                    coordinate: VX(n),
                    button: J.w3.MIDDLE,
                    count: 1,
                    modifierKeys: s
                  })
                }
              })];
            case "double_click":
              return [new J.ho({
                action: {
                  case: "click",
                  value: new J.vV({
                    coordinate: VX(n),
                    button: J.w3.LEFT,
                    count: 2,
                    modifierKeys: s
                  })
                }
              })];
            case "triple_click":
              return [new J.ho({
                action: {
                  case: "click",
                  value: new J.vV({
                    coordinate: VX(n),
                    button: J.w3.LEFT,
                    count: 3,
                    modifierKeys: s
                  })
                }
              })];
            case "type":
              if (void 0 === o) throw new Error("type action requires text");
              return [new J.ho({
                action: {
                  case: "type",
                  value: new J.hn({
                    text: o
                  })
                }
              })];
            case "key":
              {
                const e = o ?? s;
                if (void 0 === e) throw new Error("key action requires text");
                return [new J.ho({
                  action: {
                    case: "key",
                    value: new J.I8({
                      key: e
                    })
                  }
                })];
              }
            case "hold_key":
              {
                const e = o ?? s;
                if (void 0 === e) throw new Error("hold_key action requires text");
                if (void 0 === l) throw new Error("hold_key action requires duration");
                if (l < 0) throw new Error("hold_key duration must be non-negative");
                if (l > 100) throw new Error("hold_key duration too long (max 100 seconds)");
                const t = 1e3 * l;
                return [new J.ho({
                  action: {
                    case: "key",
                    value: new J.I8({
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
                return [new J.ho({
                  action: {
                    case: "scroll",
                    value: new J.IC({
                      coordinate: VX(n),
                      direction: YX(i),
                      amount: e,
                      modifierKeys: o
                    })
                  }
                })];
              }
            case "mouse_move":
              if (void 0 === n) throw new Error("mouse_move action requires coordinate");
              return [new J.ho({
                action: {
                  case: "mouseMove",
                  value: new J.Dc({
                    coordinate: new J.xp({
                      x: n[0],
                      y: n[1]
                    })
                  })
                }
              })];
            case "left_click_drag":
              if (void 0 === c) throw new Error("left_click_drag action requires start_coordinate");
              if (void 0 === n) throw new Error("left_click_drag action requires coordinate");
              return [new J.ho({
                action: {
                  case: "drag",
                  value: new J.RC({
                    path: [new J.xp({
                      x: c[0],
                      y: c[1]
                    }), new J.xp({
                      x: n[0],
                      y: n[1]
                    })],
                    button: J.w3.LEFT
                  })
                }
              })];
            case "wait":
              {
                if (void 0 === l) throw new Error("wait action requires duration");
                if (l < 0) throw new Error("wait duration must be non-negative");
                if (l > 100) throw new Error("wait duration too long (max 100 seconds)");
                const e = 1e3 * l;
                return [new J.ho({
                  action: {
                    case: "wait",
                    value: new J.wm({
                      durationMs: e
                    })
                  }
                })];
              }
            case "cursor_position":
              return [new J.ho({
                action: {
                  case: "cursorPosition",
                  value: new J.oQ({})
                }
              })];
            case "left_mouse_down":
              return [new J.ho({
                action: {
                  case: "mouseDown",
                  value: new J._3({
                    button: J.w3.LEFT
                  })
                }
              })];
            case "left_mouse_up":
              return [new J.ho({
                action: {
                  case: "mouseUp",
                  value: new J.bG({
                    button: J.w3.LEFT
                  })
                }
              })];
            default:
              throw new Error(`Unknown Anthropic action: ${r}`);
          }
        }
      }();
      function ZX(e) {
        switch (e) {
          case "up":
            return J.Dh.UP;
          case "down":
            return J.Dh.DOWN;
          case "left":
            return J.Dh.LEFT;
          case "right":
            return J.Dh.RIGHT;
          default:
            throw new Error(`Unknown scroll direction: ${e}`);
        }
      }
      function XX(e, t) {
        return Math.round(e / 1e3 * t);
      }
      new class {
        constructor() {
          this.providerId = "gemini";
        }
        makeCoordinate(e, t, r) {
          return new J.xp({
            x: XX(e, r.displayWidth),
            y: XX(t, r.displayHeight)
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
              return [new J.ho({
                action: {
                  case: "click",
                  value: new J.vV({
                    coordinate: this.makeCoordinate(n.x, n.y, t),
                    button: J.w3.LEFT,
                    count: 1
                  })
                }
              })];
            case "double_click":
              if (void 0 === n.x || void 0 === n.y) throw new Error("double_click requires x and y");
              return [new J.ho({
                action: {
                  case: "click",
                  value: new J.vV({
                    coordinate: this.makeCoordinate(n.x, n.y, t),
                    button: J.w3.LEFT,
                    count: 2
                  })
                }
              })];
            case "hover_at":
              if (void 0 === n.x || void 0 === n.y) throw new Error("hover_at requires x and y");
              return [new J.ho({
                action: {
                  case: "mouseMove",
                  value: new J.Dc({
                    coordinate: this.makeCoordinate(n.x, n.y, t)
                  })
                }
              })];
            case "type_text_at":
              {
                if (void 0 === n.x || void 0 === n.y) throw new Error("type_text_at requires x and y");
                if (void 0 === n.text) throw new Error("type_text_at requires text");
                const e = [];
                return e.push(new J.ho({
                  action: {
                    case: "click",
                    value: new J.vV({
                      coordinate: this.makeCoordinate(n.x, n.y, t),
                      button: J.w3.LEFT,
                      count: 1
                    })
                  }
                })), !1 !== n.clear_before_typing && (e.push(new J.ho({
                  action: {
                    case: "key",
                    value: new J.I8({
                      key: "ctrl+a"
                    })
                  }
                })), e.push(new J.ho({
                  action: {
                    case: "key",
                    value: new J.I8({
                      key: "BackSpace"
                    })
                  }
                }))), e.push(new J.ho({
                  action: {
                    case: "type",
                    value: new J.hn({
                      text: n.text
                    })
                  }
                })), !1 !== n.press_enter && e.push(new J.ho({
                  action: {
                    case: "key",
                    value: new J.I8({
                      key: "Return"
                    })
                  }
                })), e;
              }
            case "key_combination":
              if (void 0 === n.keys) throw new Error("key_combination requires keys");
              return [new J.ho({
                action: {
                  case: "key",
                  value: new J.I8({
                    key: n.keys
                  })
                }
              })];
            case "scroll_at":
              {
                if (void 0 === n.x || void 0 === n.y) throw new Error("scroll_at requires x and y");
                if (void 0 === n.direction) throw new Error("scroll_at requires direction");
                const e = XX(n.magnitude ?? 800, "up" === n.direction || "down" === n.direction ? t.displayHeight : t.displayWidth),
                  r = Math.max(1, Math.round(e / 100));
                return [new J.ho({
                  action: {
                    case: "scroll",
                    value: new J.IC({
                      coordinate: this.makeCoordinate(n.x, n.y, t),
                      direction: ZX(n.direction),
                      amount: r
                    })
                  }
                })];
              }
            case "scroll_document":
              {
                if (void 0 === n.direction) throw new Error("scroll_document requires direction");
                const e = XX(n.magnitude ?? 800, "up" === n.direction || "down" === n.direction ? t.displayHeight : t.displayWidth),
                  r = Math.max(1, Math.round(e / 100));
                return [new J.ho({
                  action: {
                    case: "scroll",
                    value: new J.IC({
                      direction: ZX(n.direction),
                      amount: r
                    })
                  }
                })];
              }
            case "drag_and_drop":
              if (void 0 === n.x || void 0 === n.y) throw new Error("drag_and_drop requires x and y");
              if (void 0 === n.destination_x || void 0 === n.destination_y) throw new Error("drag_and_drop requires destination_x and destination_y");
              return [new J.ho({
                action: {
                  case: "drag",
                  value: new J.RC({
                    path: [this.makeCoordinate(n.x, n.y, t), this.makeCoordinate(n.destination_x, n.destination_y, t)],
                    button: J.w3.LEFT
                  })
                }
              })];
            case "wait_5_seconds":
              return [new J.ho({
                action: {
                  case: "wait",
                  value: new J.wm({
                    durationMs: 5e3
                  })
                }
              })];
            default:
              throw new Error(`Unknown Gemini action: ${r}`);
          }
        }
      }();
      function QX(e) {
        switch (e) {
          case "left":
          case void 0:
            return J.w3.LEFT;
          case "right":
            return J.w3.RIGHT;
          case "middle":
            return J.w3.MIDDLE;
          default:
            throw new Error(`Unknown button: ${e}`);
        }
      }
      const eQ = {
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
      function tQ(e) {
        if (void 0 !== e.x && void 0 !== e.y) return new J.xp({
          x: e.x,
          y: e.y
        });
      }