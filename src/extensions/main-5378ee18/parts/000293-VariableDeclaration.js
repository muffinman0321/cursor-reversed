var rMe = function (e, t, r) {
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
        nMe = function (e) {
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
      const oMe = (0, dt.h)("@anysphere/agent"),
        sMe = "Perform any necessary follow-up actions in response to the subagent completion above.",
        iMe = sMe + " If no follow-up work is needed, no further action is required.",
        aMe = " If you mention an agent or subagent in your response, link it with the `[Name](id)` Don't use generic label such as `[agent]`, `[worker]`, or `[subagent]`.",
        lMe = " For cloud subagents, when the agent has edited code, link to `[Review](bc-id#changes)`, or, if you know the exact added and deleted line counts, `[Review +A −D](bc-id#changes)`, replacing A and D with those counts. Never write A or D literally. Use `[Try Live](bc-id#desktop)` only when the agent used computer use.",
        cMe = " Don't repeat the same confirmation every time.",
        uMe = "A worker agent sent you a message mid-turn.",
        dMe = uMe + " The worker's turn may still be running — do NOT treat this as the worker finishing. Take any coordination action the message calls for (reply via SendToAgent if the worker needs input). If no action is needed, no further response is required.",
        pMe = "A worker agent is paused waiting for the user to respond.",
        hMe = pMe + " Its turn is paused, not finished — do NOT treat this as the worker completing. Tell the user which worker is blocked and what it is waiting on (the notification detail has the question or authentication request), so they can respond to the worker directly. Do NOT answer the question or approve the authentication yourself, do NOT reply via SendToAgent on the user's behalf, and do NOT start polling the worker. The user may have already responded — the worker resumes on its own once they do, so simply inform the user and end your turn if nothing else is pending.",
        mMe = "The user is actively driving this Project child.",
        fMe = mMe + " Record the completion for coordination, but do not message the user or take over the child thread. If no coordinator bookkeeping is required, end without further action.",
        gMe = "Briefly inform the user about the task result and perform any follow-up actions (if needed).",
        yMe = `<user_query>${gMe}</user_query>`,
        vMe = `<user_query>${gMe} If there's no follow-ups needed, don't explicitly say that.</user_query>`;
      function wMe(e) {
        return `<user_query>${e}</user_query>`;
      }
      function bMe(e) {
        return e.replace(/<\/\s*(task|system_notification)\s*>/gi, "&lt;/$1>").replace(/<(\/?)\s*user_query\s*>/gi, "&lt;$1user_query>");
      }
      function _Me({
        promptBody: e,
        systemReminderBlocks: t,
        acknowledgementQuery: r
      }) {
        const n = [...t, e].join("\n\n");
        return void 0 === r ? n : `${n}\n${r}`;
      }
      function SMe(e, t) {
        if (e.length > 0 && e.every(e => e.notificationContext === X.OnN.USER_DRIVEN_INTERACTIVE_CHILD)) return wMe(fMe + cMe);
        if (e.length > 0 && e.every(VMe)) return wMe(dMe + (t.enableAgentChatLinks ? aMe : "") + cMe);
        if (e.length > 0 && e.every(KMe)) return wMe(hMe + (t.enableAgentChatLinks ? aMe : "") + cMe);
        const r = e.some(e => e.kind === X.aZc.SUBAGENT && e.status === X.uHL.ABORTED),
          n = e.some(VMe),
          o = e.some(KMe);
        for (const s of e) if (s.kind === X.aZc.SUBAGENT) {
          const e = iMe;
          let s = "";
          return t.enableAgentChatLinks && (s = aMe, t.includeCloudSubagentViewLinks && (s += lMe)), wMe(e + s + (r ? " A status of `aborted` means the subagent's turn was deliberately stopped (for example, the user pressed stop); treat the stop as intentional, not as a failure or accidental interruption, and do not resume, restart, re-dispatch, or send new instructions to it unless the user explicitly asks you to." : "") + (n ? " Entries marked `reason: worker_message` are mid-turn messages from workers whose turns may still be running — they are NOT completions; do not treat those workers as finished, and take any coordination action their messages call for." : "") + (o ? " Entries marked `reason: worker_needs_attention` are workers paused waiting for the user to respond — they are NOT completions; tell the user which worker is blocked and what it is waiting on, and do not answer on the user's behalf." : "") + cMe);
        }
        return s = t.parentModelInfo, s?.isComposer1 || s?.isComposer15 || s?.isComposer2 || s?.isComposerMatterhorn ? vMe : yMe;
        var s;
      }
      function xMe(e) {
        switch (e) {
          case X.aZc.SHELL:
            return "shell";
          case X.aZc.SUBAGENT:
            return "subagent";
          case X.aZc.UNSPECIFIED:
            return "unknown";
          default:
            return e;
        }
      }
      function kMe(e) {
        switch (e) {
          case X.uHL.SUCCESS:
            return "success";
          case X.uHL.ERROR:
            return "error";
          case X.uHL.ABORTED:
            return "aborted";
          case X.uHL.UNSPECIFIED:
            return "unknown";
          default:
            return e;
        }
      }
      function TMe({
        completions: e
      }) {
        const t = e.length > 0 && e.every(YMe),
          r = e.length > 0 && e.every(VMe),
          n = e.length > 0 && e.every(KMe) ? 1 === e.length ? "The following worker agent is paused waiting for the user to respond. Its turn is paused, not finished — this is not a completion." : "The following worker agents are paused waiting for the user to respond. Their turns are paused, not finished — these are not completions." : r ? 1 === e.length ? "The following worker agent sent you a message. Its turn may still be running — this is not a completion." : "The following worker agents sent you messages. Their turns may still be running — these are not completions." : t ? 1 === e.length ? "The following task has notified. If you were already aware, ignore this notification and do not restate prior responses." : "The following tasks notified. If you were already aware, ignore this notification and do not restate prior responses." : 1 === e.length ? "The following task has finished. If you were already aware, ignore this notification and do not restate prior responses." : "The following tasks finished. If you were already aware, ignore this notification and do not restate prior responses.";
        return VV("section", {
          title: KV,
          children: [GV("p", {
            children: n
          }), e.map((e, t) => GV("section", {
            title: "task",
            children: [`kind: ${xMe(e.kind)}`, `status: ${kMe(e.status)}`, ...(e.reason === q.U6.WORKER_REPARENTED ? ["reason: worker_reparented"] : []), ...(e.reason === q.U6.WORKER_MESSAGE ? ["reason: worker_message"] : []), ...(e.reason === q.U6.WORKER_NEEDS_ATTENTION ? ["reason: worker_needs_attention"] : []), `task_id: ${bme(e.taskId)}`, `title: ${bme(e.title)}`, ...(e.toolCallId ? [`tool_call_id: ${bme(e.toolCallId)}`] : []), ...(e.subagentId ? [`agent_id: ${bme(e.subagentId)}`] : []), ...(e.detail ? [`detail: ${bMe(e.detail)}`] : []), ...(e.outputPath ? [`output_path: ${bme(e.outputPath)}`] : [])].join("\n")
          }, t))]
        });
      }
      const EMe = ["worker_message", "user_driven_message", "user_driven_completion", "needs_attention", "reparented", "shell_finished", "shell_progress", "aborted", "error", "completion"];
      function CMe(e) {
        return e.notificationContext === X.OnN.USER_DRIVEN_INTERACTIVE_CHILD;
      }
      function IMe(e) {
        return CMe(e) ? VMe(e) ? "user_driven_message" : "user_driven_completion" : VMe(e) ? "worker_message" : KMe(e) ? "needs_attention" : e.reason === q.U6.WORKER_REPARENTED ? "reparented" : e.kind === X.aZc.SHELL ? YMe(e) ? "shell_progress" : "shell_finished" : e.status === X.uHL.ABORTED ? "aborted" : e.status === X.uHL.ERROR ? "error" : "completion";
      }
      const AMe = ", linking each file outside the Agent Store that it reports on its machine as `[file name](<agent_id>#file=<path>)` instead of writing out its path";
      function PMe({
        many: e,
        workerFileLinks: t
      }) {
        return VV("p", {
          children: [e ? "Workers sent you these messages." : "A worker sent you a message.", " ", e ? "Their turns" : "Its turn", " may still be running, and", " ", e ? "each message may be a final result" : "the message may be its final result", " or an update. No separate completion notice follows a turn that sent a message, so if", " ", e ? "a message" : "this", " delivers something the user asked for, report it to the user now", t && AMe, ". If ", e ? "a" : "the", " worker needs input, reply with SendToAgent. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function MMe({
        many: e
      }) {
        return VV("p", {
          children: [e ? "Workers sent you these messages from turns" : "A worker sent you a message from a turn", " ", "the user started. The user is working with ", e ? "those workers" : "that worker", " directly, and ", e ? "their turns" : "its turn", " may still be running. Record the", " ", e ? "messages" : "message", " for coordination, but don't message the user or take over the", " ", e ? "workers' threads" : "worker's thread", ". If nothing needs recording, end the turn."]
        });
      }
      function RMe({
        many: e,
        workerFileLinks: t
      }) {
        return VV("p", {
          children: [e ? "Workers finished their turns, and their final outputs are" : "A worker finished its turn, and its final output is", " ", "above. If ", e ? "one" : "it", " delivers something the user asked for that you haven't reported, report it to the user now", t && AMe, ". If the request needs a next step, take it. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function OMe({
        many: e
      }) {
        return VV("p", {
          children: [e ? "Workers finished turns" : "A worker finished a turn", " the user started. The user is working with ", e ? "those workers" : "that worker", " directly. Record the", " ", e ? "results" : "result", " for coordination, but don't message the user or take over the", " ", e ? "workers' threads" : "worker's thread", ". If nothing needs recording, end the turn."]
        });
      }
      function DMe({
        many: e
      }) {
        return VV("p", {
          children: [e ? "Workers' turns ended with errors" : "A worker's turn ended with an error", ", described above. If the request still needs that work, retry it, give it to another worker, or take another route; tell the user only if they need to act or the request can't be done. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function NMe({
        many: e
      }) {
        return VV("p", {
          children: [e ? "Workers' turns were" : "A worker's turn was", " stopped on purpose, for example because the user pressed stop. Treat the", " ", e ? "stops as intentional, not failures" : "stop as intentional, not a failure", ": don't resume, restart, re-dispatch, or message ", e ? "those workers" : "the worker", " unless the user asks. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function FMe({
        many: e
      }) {
        return VV("p", {
          children: [e ? "Workers are" : "A worker is", " paused waiting for the user to answer a question or finish an authentication; ", e ? "their turns aren't" : "its turn isn't", " finished. Tell the user which ", e ? "workers are" : "worker is", " blocked and what", " ", e ? "each needs" : "it needs", ", so they can respond to ", e ? "them" : "it", " directly. Don't answer or approve for the user, don't reply with SendToAgent on their behalf, and don't poll the ", e ? "workers" : "worker", ". ", e ? "Each resumes" : "It resumes", " on its own once the user responds, and the user may already have."]
        });
      }
      function LMe({
        many: e
      }) {
        return VV("p", {
          children: [e ? "Workers were attached to you and are now among your workers. These aren't finished turns. Note them" : "A worker was attached to you and is now one of your workers. This isn't a finished turn. Note it", " ", "for coordination. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function UMe({
        many: e,
        composer: t
      }) {
        return VV("p", {
          children: [e ? "Background commands" : "A background command", " finished, and ", e ? "their" : "its", " ", "output is above. Briefly tell the user the ", e ? "results" : "result", " and take any follow-up ", e ? "they call" : "it calls", " for. If you already reported", " ", e ? "them" : "it", ", don't restate ", e ? "them" : "it", ".", t && " If no follow-up is needed, don't say so."]
        });
      }
      function BMe({
        many: e,
        composer: t
      }) {
        return VV("p", {
          children: [e ? "Background commands" : "A background command", " reported progress, shown above. If you already knew this, don't restate earlier replies; otherwise briefly tell the user and take any follow-up ", e ? "they call" : "it calls", " for.", t && " If no follow-up is needed, don't say so."]
        });
      }
      function $Me({
        kinds: e,
        workerFileLinks: t
      }) {
        return VV(YV, {
          children: [GV("p", {
            children: "These notifications arrived together. For each one:"
          }), VV("ul", {
            children: [e.has("worker_message") && VV("li", {
              children: ["`reason: worker_message`: a worker sent you a message. Its turn may still be running, and the message may be its final result or an update. No separate completion notice follows, so if it delivers something the user asked for, report it to the user now", t && AMe, "."]
            }), e.has("completion") && VV("li", {
              children: ["`status: success` with no `reason` or `started_by`: the worker finished its turn. If its output delivers something the user asked for that you haven't reported, report it now", t && AMe, ", or take the request's next step."]
            }), e.has("error") && GV("li", {
              children: "`status: error`: the turn ended with an error. If the request still needs that work, retry it or route around it; tell the user only if they need to act."
            }), e.has("aborted") && GV("li", {
              children: "`status: aborted`: the turn was stopped on purpose. Don't resume, restart, re-dispatch, or message that worker unless the user asks."
            }), e.has("needs_attention") && GV("li", {
              children: "`reason: worker_needs_attention`: the worker is paused waiting for the user. Tell the user what it needs; don't answer for them, reply on their behalf, or poll it."
            }), (e.has("user_driven_message") || e.has("user_driven_completion")) && GV("li", {
              children: "`started_by: user`, whatever else the entry shows: the user started that worker's turn and is working with it directly. Record it for coordination, but don't message the user about it or take over its thread."
            }), e.has("reparented") && GV("li", {
              children: "`reason: worker_reparented`: the worker was attached to you. It hasn't finished anything; note it for coordination."
            }), (e.has("shell_finished") || e.has("shell_progress")) && GV("li", {
              children: "`kind: shell`: a background command finished or reported progress. Briefly tell the user the result if you haven't."
            })]
          }), GV("p", {
            children: "If a worker needs input, reply with SendToAgent. If nothing needs doing, end the turn without messaging the user."
          })]
        });
      }
      function qMe({
        kind: e,
        many: t,
        composer: r,
        workerFileLinks: n
      }) {
        switch (e) {
          case "worker_message":
            return GV(PMe, {
              many: t,
              workerFileLinks: n
            });
          case "user_driven_message":
            return GV(MMe, {
              many: t
            });
          case "user_driven_completion":
            return GV(OMe, {
              many: t
            });
          case "needs_attention":
            return GV(FMe, {
              many: t
            });
          case "reparented":
            return GV(LMe, {
              many: t
            });
          case "shell_finished":
            return GV(UMe, {
              many: t,
              composer: r
            });
          case "shell_progress":
            return GV(BMe, {
              many: t,
              composer: r
            });
          case "aborted":
            return GV(NMe, {
              many: t
            });
          case "error":
            return GV(DMe, {
              many: t
            });
          case "completion":
            return GV(RMe, {
              many: t,
              workerFileLinks: n
            });
          default:
            return e;
        }
      }
      function jMe({
        completions: e,
        opts: t
      }) {
        const r = new Set(e.map(IMe)),
          [n] = r,
          o = t.enableAgentChatLinks && t.includeCloudSubagentViewLinks && (r.has("completion") || r.has("error"));
        return VV(YV, {
          children: [1 === r.size && void 0 !== n ? GV(qMe, {
            kind: n,
            many: e.length > 1,
            composer: (s = t.parentModelInfo, !0 === s?.isComposer1 || !0 === s?.isComposer15 || !0 === s?.isComposer2 || !0 === s?.isComposerMatterhorn),
            workerFileLinks: t.workerFileLinks
          }) : GV($Me, {
            kinds: r,
            workerFileLinks: t.workerFileLinks
          }), o && GV("p", {
            children: lMe.trim()
          })]
        });
        var s;
      }
      function JMe({
        completion: e
      }) {
        return GV("section", {
          title: "task",
          children: [`kind: ${xMe(e.kind)}`, `status: ${kMe(e.status)}`, ...(e.reason === q.U6.WORKER_REPARENTED ? ["reason: worker_reparented"] : []), ...(e.reason === q.U6.WORKER_MESSAGE ? ["reason: worker_message"] : []), ...(e.reason === q.U6.WORKER_NEEDS_ATTENTION ? ["reason: worker_needs_attention"] : []), ...(CMe(e) ? ["started_by: user"] : []), `task_id: ${bme(e.taskId)}`, `title: ${bme(e.title)}`, ...(e.toolCallId ? [`tool_call_id: ${bme(e.toolCallId)}`] : []), ...(e.subagentId ? [`agent_id: ${bme(e.subagentId)}`] : []), ...(e.detail ? [`detail: ${bMe(e.detail)}`] : []), ...(e.outputPath ? [`output_path: ${bme(e.outputPath)}`] : [])].join("\n")
        });
      }
      function zMe({
        completion: e,
        batch: t,
        opts: r
      }) {
        return VV("section", {
          title: KV,
          children: [GV(JMe, {
            completion: e
          }), void 0 !== t && GV(jMe, {
            completions: t,
            opts: r
          })]
        });
      }
      const HMe = [gMe, "The beginning of the above subagent result is already visible to the user.", "A worker finished its turn, and the beginning of its result is already visible to the user, so don't repeat it unless asked.", "Workers finished their turns, and the beginning of each result is already visible to the user, so don't repeat them unless asked.", sMe, mMe, uMe, pMe, ...function () {
        const e = [oK(GV($Me, {
          kinds: new Set(["worker_message", "completion"]),
          workerFileLinks: !1
        }))];
        for (const t of EMe) for (const r of [!1, !0]) e.push(oK(GV(qMe, {
          kind: t,
          many: r,
          composer: !1,
          workerFileLinks: !1
        })));
        return [...new Set(e.map(e => e.slice(0, e.indexOf(". ") + 1)))];
      }()];
      function WMe(e) {
        const t = e.trimEnd();
        if (!t.endsWith(ZV)) return !1;
        const r = "</task>",
          n = t.lastIndexOf(r);
        if (-1 === n) return !1;
        const o = t.slice(n + 7, t.length - ZV.length).trim();
        return HMe.some(e => o.startsWith(e));
      }
      function GMe(e) {
        const t = {
            shell: 0,
            subagent: 0,
            unknown: 0
          },
          r = {
            success: 0,
            error: 0,
            aborted: 0,
            unknown: 0
          };
        for (const n of e) {
          switch (n.kind) {
            case X.aZc.SHELL:
              t.shell += 1;
              break;
            case X.aZc.SUBAGENT:
              t.subagent += 1;
              break;
            case X.aZc.UNSPECIFIED:
              t.unknown += 1;
              break;
            default:
              n.kind;
              t.unknown += 1;
              break;
          }
          switch (n.status) {
            case X.uHL.SUCCESS:
              r.success += 1;
              break;
            case X.uHL.ERROR:
              r.error += 1;
              break;
            case X.uHL.ABORTED:
              r.aborted += 1;
              break;
            case X.uHL.UNSPECIFIED:
              r.unknown += 1;
              break;
            default:
              n.status;
              r.unknown += 1;
              break;
          }
        }
        return {
          num_completions: e.length,
          kind_counts: t,
          status_counts: r
        };
      }
      function YMe(e) {
        return e.reason === q.U6.TASK_PROGRESS;
      }
      function VMe(e) {
        return e.reason === q.U6.WORKER_MESSAGE;
      }
      function KMe(e) {
        return e.reason === q.U6.WORKER_NEEDS_ATTENTION;
      }
      function ZMe(e, t, r, n) {
        oMe.info(e, "agent.background_task_completion", {
          event: "agent.background_task_completion",
          outcome: t,
          ...r,
          ...n
        });
      }
      function XMe(e, t) {
        t.kind === X.aZc.SHELL && t.reason === q.U6.TASK_FINISHED && yke(e, t.taskId, function (e) {
          switch (e.status) {
            case X.uHL.SUCCESS:
              return {
                exitCode: 0,
                aborted: !1
              };
            case X.uHL.ABORTED:
              return {
                exitCode: null,
                aborted: !0
              };
            default:
              {
                const t = e.detail?.match(/^exit_code=(-?\d+)$/);
                return {
                  exitCode: t ? Number(t[1]) : null,
                  aborted: !1
                };
              }
          }
        }(t));
      }
      function QMe(e) {
        const t = e.map(e => {
          const t = e.title?.trim(),
            r = e.taskId?.trim(),
            n = void 0 !== t && t.length > 0 ? t : void 0,
            o = void 0 !== r && r.length > 0 ? r : void 0;
          if (void 0 !== n || void 0 !== o) return {
            ...(void 0 !== n ? {
              title: n
            } : {}),
            ...(void 0 !== o ? {
              taskId: o
            } : {})
          };
        }).filter(e => void 0 !== e);
        if (0 !== t.length) return t[0];
      }
      function eRe(e) {
        return e.map(e => e.taskId?.trim()).filter(e => void 0 !== e && e.length > 0);
      }
      function tRe(e, t) {
        let r;
        for (const n of e) {
          const e = n.threadId?.trim() || t.getSubagentThreadId(n.taskId);
          if (void 0 !== e && 0 !== e.length) if (void 0 !== r) {
            if (e !== r) return;
          } else r = e;
        }
        return r;
      }