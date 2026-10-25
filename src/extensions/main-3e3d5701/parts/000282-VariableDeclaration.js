var Vle = function (e, t, r) {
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
        Yle = function (e) {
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
      const Qle = (0, pe.h)("@anysphere/agent"),
        Xle = "Perform any necessary follow-up actions in response to the subagent completion above.",
        Zle = Xle + " If no follow-up work is needed, no further action is required.",
        eue = " If you mention an agent or subagent in your response, link it with the `[Name](id)` Don't use generic label such as `[agent]`, `[worker]`, or `[subagent]`.",
        tue = " For cloud subagents, when the agent has edited code, link to `[Review](bc-id#changes)`, or, if you know the exact added and deleted line counts, `[Review +A −D](bc-id#changes)`, replacing A and D with those counts. Never write A or D literally. Use `[Try Live](bc-id#desktop)` only when the agent used computer use.",
        rue = " Don't repeat the same confirmation every time.",
        nue = "A worker agent sent you a message mid-turn.",
        sue = nue + " The worker's turn may still be running — do NOT treat this as the worker finishing. Take any coordination action the message calls for (reply via SendToAgent if the worker needs input). If no action is needed, no further response is required.",
        oue = "A worker agent is paused waiting for the user to respond.",
        iue = oue + " Its turn is paused, not finished — do NOT treat this as the worker completing. Tell the user which worker is blocked and what it is waiting on (the notification detail has the question or authentication request), so they can respond to the worker directly. Do NOT answer the question or approve the authentication yourself, do NOT reply via SendToAgent on the user's behalf, and do NOT start polling the worker. The user may have already responded — the worker resumes on its own once they do, so simply inform the user and end your turn if nothing else is pending.",
        aue = "The user is actively driving this Project child.",
        cue = aue + " Record the completion for coordination, but do not message the user or take over the child thread. If no coordinator bookkeeping is required, end without further action.",
        lue = "Briefly inform the user about the task result and perform any follow-up actions (if needed).",
        uue = `<user_query>${lue}</user_query>`,
        due = `<user_query>${lue} If there's no follow-ups needed, don't explicitly say that.</user_query>`;
      function pue(e) {
        return `<user_query>${e}</user_query>`;
      }
      function mue(e) {
        return e.replace(/<\/\s*(task|system_notification)\s*>/gi, "&lt;/$1>").replace(/<(\/?)\s*user_query\s*>/gi, "&lt;$1user_query>");
      }
      function hue({
        promptBody: e,
        systemReminderBlocks: t,
        acknowledgementQuery: r
      }) {
        const n = [...t, e].join("\n\n");
        return void 0 === r ? n : `${n}\n${r}`;
      }
      function fue(e, t) {
        if (e.length > 0 && e.every(e => e.notificationContext === L.OnN.USER_DRIVEN_INTERACTIVE_CHILD)) return pue(cue + rue);
        if (e.length > 0 && e.every($ue)) return pue(sue + (t.enableAgentChatLinks ? eue : "") + rue);
        if (e.length > 0 && e.every(jue)) return pue(iue + (t.enableAgentChatLinks ? eue : "") + rue);
        const r = e.some(e => e.kind === L.aZc.SUBAGENT && e.status === L.uHL.ABORTED),
          n = e.some($ue),
          s = e.some(jue);
        for (const o of e) if (o.kind === L.aZc.SUBAGENT) {
          const e = Zle;
          let o = "";
          return t.enableAgentChatLinks && (o = eue, t.includeCloudSubagentViewLinks && (o += tue)), pue(e + o + (r ? " A status of `aborted` means the subagent's turn was deliberately stopped (for example, the user pressed stop); treat the stop as intentional, not as a failure or accidental interruption, and do not resume, restart, re-dispatch, or send new instructions to it unless the user explicitly asks you to." : "") + (n ? " Entries marked `reason: worker_message` are mid-turn messages from workers whose turns may still be running — they are NOT completions; do not treat those workers as finished, and take any coordination action their messages call for." : "") + (s ? " Entries marked `reason: worker_needs_attention` are workers paused waiting for the user to respond — they are NOT completions; tell the user which worker is blocked and what it is waiting on, and do not answer on the user's behalf." : "") + rue);
        }
        return o = t.parentModelInfo, o?.isComposer1 || o?.isComposer15 || o?.isComposer2 || o?.isComposerMatterhorn ? due : uue;
        var o;
      }
      function gue(e) {
        switch (e) {
          case L.aZc.SHELL:
            return "shell";
          case L.aZc.SUBAGENT:
            return "subagent";
          case L.aZc.UNSPECIFIED:
            return "unknown";
          default:
            return e;
        }
      }
      function yue(e) {
        switch (e) {
          case L.uHL.SUCCESS:
            return "success";
          case L.uHL.ERROR:
            return "error";
          case L.uHL.ABORTED:
            return "aborted";
          case L.uHL.UNSPECIFIED:
            return "unknown";
          default:
            return e;
        }
      }
      function wue({
        completions: e
      }) {
        const t = e.length > 0 && e.every(Lue),
          r = e.length > 0 && e.every($ue),
          n = e.length > 0 && e.every(jue) ? 1 === e.length ? "The following worker agent is paused waiting for the user to respond. Its turn is paused, not finished — this is not a completion." : "The following worker agents are paused waiting for the user to respond. Their turns are paused, not finished — these are not completions." : r ? 1 === e.length ? "The following worker agent sent you a message. Its turn may still be running — this is not a completion." : "The following worker agents sent you messages. Their turns may still be running — these are not completions." : t ? 1 === e.length ? "The following task has notified. If you were already aware, ignore this notification and do not restate prior responses." : "The following tasks notified. If you were already aware, ignore this notification and do not restate prior responses." : 1 === e.length ? "The following task has finished. If you were already aware, ignore this notification and do not restate prior responses." : "The following tasks finished. If you were already aware, ignore this notification and do not restate prior responses.";
        return dH("section", {
          title: pH,
          children: [lH("p", {
            children: n
          }), e.map((e, t) => lH("section", {
            title: "task",
            children: [`kind: ${gue(e.kind)}`, `status: ${yue(e.status)}`, ...(e.reason === CR.U6.WORKER_REPARENTED ? ["reason: worker_reparented"] : []), ...(e.reason === CR.U6.WORKER_MESSAGE ? ["reason: worker_message"] : []), ...(e.reason === CR.U6.WORKER_NEEDS_ATTENTION ? ["reason: worker_needs_attention"] : []), `task_id: ${r2(e.taskId)}`, `title: ${r2(e.title)}`, ...(e.toolCallId ? [`tool_call_id: ${r2(e.toolCallId)}`] : []), ...(e.subagentId ? [`agent_id: ${r2(e.subagentId)}`] : []), ...(e.detail ? [`detail: ${mue(e.detail)}`] : []), ...(e.outputPath ? [`output_path: ${r2(e.outputPath)}`] : [])].join("\n")
          }, t))]
        });
      }
      const vue = ["worker_message", "user_driven_message", "user_driven_completion", "needs_attention", "reparented", "shell_finished", "shell_progress", "aborted", "error", "completion"];
      function _ue(e) {
        return e.notificationContext === L.OnN.USER_DRIVEN_INTERACTIVE_CHILD;
      }
      function bue(e) {
        return _ue(e) ? $ue(e) ? "user_driven_message" : "user_driven_completion" : $ue(e) ? "worker_message" : jue(e) ? "needs_attention" : e.reason === CR.U6.WORKER_REPARENTED ? "reparented" : e.kind === L.aZc.SHELL ? Lue(e) ? "shell_progress" : "shell_finished" : e.status === L.uHL.ABORTED ? "aborted" : e.status === L.uHL.ERROR ? "error" : "completion";
      }
      const Sue = ", linking each file outside the Agent Store that it reports on its machine as `[file name](<agent_id>#file=<path>)` instead of writing out its path";
      function kue({
        many: e,
        workerFileLinks: t
      }) {
        return dH("p", {
          children: [e ? "Workers sent you these messages." : "A worker sent you a message.", " ", e ? "Their turns" : "Its turn", " may still be running, and", " ", e ? "each message may be a final result" : "the message may be its final result", " or an update. No separate completion notice follows a turn that sent a message, so if", " ", e ? "a message" : "this", " delivers something the user asked for, report it to the user now", t && Sue, ". If ", e ? "a" : "the", " worker needs input, reply with SendToAgent. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function xue({
        many: e
      }) {
        return dH("p", {
          children: [e ? "Workers sent you these messages from turns" : "A worker sent you a message from a turn", " ", "the user started. The user is working with ", e ? "those workers" : "that worker", " directly, and ", e ? "their turns" : "its turn", " may still be running. Record the", " ", e ? "messages" : "message", " for coordination, but don't message the user or take over the", " ", e ? "workers' threads" : "worker's thread", ". If nothing needs recording, end the turn."]
        });
      }
      function Eue({
        many: e,
        workerFileLinks: t
      }) {
        return dH("p", {
          children: [e ? "Workers finished their turns, and their final outputs are" : "A worker finished its turn, and its final output is", " ", "above. If ", e ? "one" : "it", " delivers something the user asked for that you haven't reported, report it to the user now", t && Sue, ". If the request needs a next step, take it. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function Iue({
        many: e
      }) {
        return dH("p", {
          children: [e ? "Workers finished turns" : "A worker finished a turn", " the user started. The user is working with ", e ? "those workers" : "that worker", " directly. Record the", " ", e ? "results" : "result", " for coordination, but don't message the user or take over the", " ", e ? "workers' threads" : "worker's thread", ". If nothing needs recording, end the turn."]
        });
      }
      function Tue({
        many: e
      }) {
        return dH("p", {
          children: [e ? "Workers' turns ended with errors" : "A worker's turn ended with an error", ", described above. If the request still needs that work, retry it, give it to another worker, or take another route; tell the user only if they need to act or the request can't be done. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function Cue({
        many: e
      }) {
        return dH("p", {
          children: [e ? "Workers' turns were" : "A worker's turn was", " stopped on purpose, for example because the user pressed stop. Treat the", " ", e ? "stops as intentional, not failures" : "stop as intentional, not a failure", ": don't resume, restart, re-dispatch, or message ", e ? "those workers" : "the worker", " unless the user asks. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function Pue({
        many: e
      }) {
        return dH("p", {
          children: [e ? "Workers are" : "A worker is", " paused waiting for the user to answer a question or finish an authentication; ", e ? "their turns aren't" : "its turn isn't", " finished. Tell the user which ", e ? "workers are" : "worker is", " blocked and what", " ", e ? "each needs" : "it needs", ", so they can respond to ", e ? "them" : "it", " directly. Don't answer or approve for the user, don't reply with SendToAgent on their behalf, and don't poll the ", e ? "workers" : "worker", ". ", e ? "Each resumes" : "It resumes", " on its own once the user responds, and the user may already have."]
        });
      }
      function Aue({
        many: e
      }) {
        return dH("p", {
          children: [e ? "Workers were attached to you and are now among your workers. These aren't finished turns. Note them" : "A worker was attached to you and is now one of your workers. This isn't a finished turn. Note it", " ", "for coordination. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function Rue({
        many: e,
        composer: t
      }) {
        return dH("p", {
          children: [e ? "Background commands" : "A background command", " finished, and ", e ? "their" : "its", " ", "output is above. Briefly tell the user the ", e ? "results" : "result", " and take any follow-up ", e ? "they call" : "it calls", " for. If you already reported", " ", e ? "them" : "it", ", don't restate ", e ? "them" : "it", ".", t && " If no follow-up is needed, don't say so."]
        });
      }
      function Mue({
        many: e,
        composer: t
      }) {
        return dH("p", {
          children: [e ? "Background commands" : "A background command", " reported progress, shown above. If you already knew this, don't restate earlier replies; otherwise briefly tell the user and take any follow-up ", e ? "they call" : "it calls", " for.", t && " If no follow-up is needed, don't say so."]
        });
      }
      function Jue({
        kinds: e,
        workerFileLinks: t
      }) {
        return dH(uH, {
          children: [lH("p", {
            children: "These notifications arrived together. For each one:"
          }), dH("ul", {
            children: [e.has("worker_message") && dH("li", {
              children: ["`reason: worker_message`: a worker sent you a message. Its turn may still be running, and the message may be its final result or an update. No separate completion notice follows, so if it delivers something the user asked for, report it to the user now", t && Sue, "."]
            }), e.has("completion") && dH("li", {
              children: ["`status: success` with no `reason` or `started_by`: the worker finished its turn. If its output delivers something the user asked for that you haven't reported, report it now", t && Sue, ", or take the request's next step."]
            }), e.has("error") && lH("li", {
              children: "`status: error`: the turn ended with an error. If the request still needs that work, retry it or route around it; tell the user only if they need to act."
            }), e.has("aborted") && lH("li", {
              children: "`status: aborted`: the turn was stopped on purpose. Don't resume, restart, re-dispatch, or message that worker unless the user asks."
            }), e.has("needs_attention") && lH("li", {
              children: "`reason: worker_needs_attention`: the worker is paused waiting for the user. Tell the user what it needs; don't answer for them, reply on their behalf, or poll it."
            }), (e.has("user_driven_message") || e.has("user_driven_completion")) && lH("li", {
              children: "`started_by: user`, whatever else the entry shows: the user started that worker's turn and is working with it directly. Record it for coordination, but don't message the user about it or take over its thread."
            }), e.has("reparented") && lH("li", {
              children: "`reason: worker_reparented`: the worker was attached to you. It hasn't finished anything; note it for coordination."
            }), (e.has("shell_finished") || e.has("shell_progress")) && lH("li", {
              children: "`kind: shell`: a background command finished or reported progress. Briefly tell the user the result if you haven't."
            })]
          }), lH("p", {
            children: "If a worker needs input, reply with SendToAgent. If nothing needs doing, end the turn without messaging the user."
          })]
        });
      }
      function Oue({
        kind: e,
        many: t,
        composer: r,
        workerFileLinks: n
      }) {
        switch (e) {
          case "worker_message":
            return lH(kue, {
              many: t,
              workerFileLinks: n
            });
          case "user_driven_message":
            return lH(xue, {
              many: t
            });
          case "user_driven_completion":
            return lH(Iue, {
              many: t
            });
          case "needs_attention":
            return lH(Pue, {
              many: t
            });
          case "reparented":
            return lH(Aue, {
              many: t
            });
          case "shell_finished":
            return lH(Rue, {
              many: t,
              composer: r
            });
          case "shell_progress":
            return lH(Mue, {
              many: t,
              composer: r
            });
          case "aborted":
            return lH(Cue, {
              many: t
            });
          case "error":
            return lH(Tue, {
              many: t
            });
          case "completion":
            return lH(Eue, {
              many: t,
              workerFileLinks: n
            });
          default:
            return e;
        }
      }
      function Bue({
        completions: e,
        opts: t
      }) {
        const r = new Set(e.map(bue)),
          [n] = r,
          s = t.enableAgentChatLinks && t.includeCloudSubagentViewLinks && (r.has("completion") || r.has("error"));
        return dH(uH, {
          children: [1 === r.size && void 0 !== n ? lH(Oue, {
            kind: n,
            many: e.length > 1,
            composer: (o = t.parentModelInfo, !0 === o?.isComposer1 || !0 === o?.isComposer15 || !0 === o?.isComposer2 || !0 === o?.isComposerMatterhorn),
            workerFileLinks: t.workerFileLinks
          }) : lH(Jue, {
            kinds: r,
            workerFileLinks: t.workerFileLinks
          }), s && lH("p", {
            children: tue.trim()
          })]
        });
        var o;
      }
      function Due({
        completion: e
      }) {
        return lH("section", {
          title: "task",
          children: [`kind: ${gue(e.kind)}`, `status: ${yue(e.status)}`, ...(e.reason === CR.U6.WORKER_REPARENTED ? ["reason: worker_reparented"] : []), ...(e.reason === CR.U6.WORKER_MESSAGE ? ["reason: worker_message"] : []), ...(e.reason === CR.U6.WORKER_NEEDS_ATTENTION ? ["reason: worker_needs_attention"] : []), ...(_ue(e) ? ["started_by: user"] : []), `task_id: ${r2(e.taskId)}`, `title: ${r2(e.title)}`, ...(e.toolCallId ? [`tool_call_id: ${r2(e.toolCallId)}`] : []), ...(e.subagentId ? [`agent_id: ${r2(e.subagentId)}`] : []), ...(e.detail ? [`detail: ${mue(e.detail)}`] : []), ...(e.outputPath ? [`output_path: ${r2(e.outputPath)}`] : [])].join("\n")
        });
      }
      function que({
        completion: e,
        batch: t,
        opts: r
      }) {
        return dH("section", {
          title: pH,
          children: [lH(Due, {
            completion: e
          }), void 0 !== t && lH(Bue, {
            completions: t,
            opts: r
          })]
        });
      }
      const Nue = [lue, "The beginning of the above subagent result is already visible to the user.", "A worker finished its turn, and the beginning of its result is already visible to the user, so don't repeat it unless asked.", "Workers finished their turns, and the beginning of each result is already visible to the user, so don't repeat them unless asked.", Xle, aue, nue, oue, ...function () {
        const e = [_H(lH(Jue, {
          kinds: new Set(["worker_message", "completion"]),
          workerFileLinks: !1
        }))];
        for (const t of vue) for (const r of [!1, !0]) e.push(_H(lH(Oue, {
          kind: t,
          many: r,
          composer: !1,
          workerFileLinks: !1
        })));
        return [...new Set(e.map(e => e.slice(0, e.indexOf(". ") + 1)))];
      }()];
      function Fue(e) {
        const t = e.trimEnd();
        if (!t.endsWith(mH)) return !1;
        const r = "</task>",
          n = t.lastIndexOf(r);
        if (-1 === n) return !1;
        const s = t.slice(n + 7, t.length - mH.length).trim();
        return Nue.some(e => s.startsWith(e));
      }
      function Uue(e) {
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
            case L.aZc.SHELL:
              t.shell += 1;
              break;
            case L.aZc.SUBAGENT:
              t.subagent += 1;
              break;
            case L.aZc.UNSPECIFIED:
              t.unknown += 1;
              break;
            default:
              n.kind;
              t.unknown += 1;
              break;
          }
          switch (n.status) {
            case L.uHL.SUCCESS:
              r.success += 1;
              break;
            case L.uHL.ERROR:
              r.error += 1;
              break;
            case L.uHL.ABORTED:
              r.aborted += 1;
              break;
            case L.uHL.UNSPECIFIED:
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
      function Lue(e) {
        return e.reason === CR.U6.TASK_PROGRESS;
      }
      function $ue(e) {
        return e.reason === CR.U6.WORKER_MESSAGE;
      }
      function jue(e) {
        return e.reason === CR.U6.WORKER_NEEDS_ATTENTION;
      }
      function Gue(e, t, r, n) {
        Qle.info(e, "agent.background_task_completion", {
          event: "agent.background_task_completion",
          outcome: t,
          ...r,
          ...n
        });
      }
      function zue(e, t) {
        t.kind === L.aZc.SHELL && t.reason === CR.U6.TASK_FINISHED && rne(e, t.taskId, function (e) {
          switch (e.status) {
            case L.uHL.SUCCESS:
              return {
                exitCode: 0,
                aborted: !1
              };
            case L.uHL.ABORTED:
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
      function Wue(e) {
        const t = e.map(e => {
          const t = e.title?.trim(),
            r = e.taskId?.trim(),
            n = void 0 !== t && t.length > 0 ? t : void 0,
            s = void 0 !== r && r.length > 0 ? r : void 0;
          if (void 0 !== n || void 0 !== s) return {
            ...(void 0 !== n ? {
              title: n
            } : {}),
            ...(void 0 !== s ? {
              taskId: s
            } : {})
          };
        }).filter(e => void 0 !== e);
        if (0 !== t.length) return t[0];
      }
      function Hue(e) {
        return e.map(e => e.taskId?.trim()).filter(e => void 0 !== e && e.length > 0);
      }
      function Kue(e, t) {
        let r;
        for (const n of e) {
          const e = n.threadId?.trim() || t.getSubagentThreadId(n.taskId);
          if (void 0 !== e && 0 !== e.length) if (void 0 !== r) {
            if (e !== r) return;
          } else r = e;
        }
        return r;
      }