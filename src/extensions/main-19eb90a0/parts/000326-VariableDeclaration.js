var ZA = function (e, t, r) {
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
        QA = function (e) {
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
      const XA = (0, u.h)("@anysphere/agent"),
        eJ = "Perform any necessary follow-up actions in response to the subagent completion above.",
        tJ = eJ + " If no follow-up work is needed, no further action is required.",
        rJ = " If you mention an agent or subagent in your response, link it with the `[Name](id)` Don't use generic label such as `[agent]`, `[worker]`, or `[subagent]`.",
        nJ = " For cloud subagents, when the agent has edited code, link to `[Review](bc-id#changes)`, or, if you know the exact added and deleted line counts, `[Review +A −D](bc-id#changes)`, replacing A and D with those counts. Never write A or D literally. Use `[Try Live](bc-id#desktop)` only when the agent used computer use.",
        sJ = " Don't repeat the same confirmation every time.",
        oJ = "A worker agent sent you a message mid-turn.",
        iJ = oJ + " The worker's turn may still be running — do NOT treat this as the worker finishing. Take any coordination action the message calls for (reply via SendToAgent if the worker needs input). If no action is needed, no further response is required.",
        aJ = "A worker agent is paused waiting for the user to respond.",
        cJ = aJ + " Its turn is paused, not finished — do NOT treat this as the worker completing. Tell the user which worker is blocked and what it is waiting on (the notification detail has the question or authentication request), so they can respond to the worker directly. Do NOT answer the question or approve the authentication yourself, do NOT reply via SendToAgent on the user's behalf, and do NOT start polling the worker. The user may have already responded — the worker resumes on its own once they do, so simply inform the user and end your turn if nothing else is pending.",
        lJ = "The user is actively driving this Project child.",
        uJ = lJ + " Record the completion for coordination, but do not message the user or take over the child thread. If no coordinator bookkeeping is required, end without further action.",
        dJ = "Briefly inform the user about the task result and perform any follow-up actions (if needed).",
        pJ = `<user_query>${dJ}</user_query>`,
        mJ = `<user_query>${dJ} If there's no follow-ups needed, don't explicitly say that.</user_query>`;
      function hJ(e) {
        return `<user_query>${e}</user_query>`;
      }
      function fJ(e) {
        return e.replace(/<\/\s*(task|system_notification)\s*>/gi, "&lt;/$1>").replace(/<(\/?)\s*user_query\s*>/gi, "&lt;$1user_query>");
      }
      function gJ({
        promptBody: e,
        systemReminderBlocks: t,
        acknowledgementQuery: r
      }) {
        const n = [...t, e].join("\n\n");
        return void 0 === r ? n : `${n}\n${r}`;
      }
      function yJ(e, t) {
        if (e.length > 0 && e.every(e => e.notificationContext === ts.OnN.USER_DRIVEN_INTERACTIVE_CHILD)) return hJ(uJ + sJ);
        if (e.length > 0 && e.every(GJ)) return hJ(iJ + (t.enableAgentChatLinks ? rJ : "") + sJ);
        if (e.length > 0 && e.every(zJ)) return hJ(cJ + (t.enableAgentChatLinks ? rJ : "") + sJ);
        const r = e.some(e => e.kind === ts.aZc.SUBAGENT && e.status === ts.uHL.ABORTED),
          n = e.some(GJ),
          s = e.some(zJ);
        for (const o of e) if (o.kind === ts.aZc.SUBAGENT) {
          const e = tJ;
          let o = "";
          return t.enableAgentChatLinks && (o = rJ, t.includeCloudSubagentViewLinks && (o += nJ)), hJ(e + o + (r ? " A status of `aborted` means the subagent's turn was deliberately stopped (for example, the user pressed stop); treat the stop as intentional, not as a failure or accidental interruption, and do not resume, restart, re-dispatch, or send new instructions to it unless the user explicitly asks you to." : "") + (n ? " Entries marked `reason: worker_message` are mid-turn messages from workers whose turns may still be running — they are NOT completions; do not treat those workers as finished, and take any coordination action their messages call for." : "") + (s ? " Entries marked `reason: worker_needs_attention` are workers paused waiting for the user to respond — they are NOT completions; tell the user which worker is blocked and what it is waiting on, and do not answer on the user's behalf." : "") + sJ);
        }
        return o = t.parentModelInfo, o?.isComposer1 || o?.isComposer15 || o?.isComposer2 || o?.isComposerMatterhorn ? mJ : pJ;
        var o;
      }
      function wJ(e) {
        switch (e) {
          case ts.aZc.SHELL:
            return "shell";
          case ts.aZc.SUBAGENT:
            return "subagent";
          case ts.aZc.UNSPECIFIED:
            return "unknown";
          default:
            return e;
        }
      }
      function vJ(e) {
        switch (e) {
          case ts.uHL.SUCCESS:
            return "success";
          case ts.uHL.ERROR:
            return "error";
          case ts.uHL.ABORTED:
            return "aborted";
          case ts.uHL.UNSPECIFIED:
            return "unknown";
          default:
            return e;
        }
      }
      function _J({
        completions: e
      }) {
        const t = e.length > 0 && e.every(jJ),
          r = e.length > 0 && e.every(GJ),
          n = e.length > 0 && e.every(zJ) ? 1 === e.length ? "The following worker agent is paused waiting for the user to respond. Its turn is paused, not finished — this is not a completion." : "The following worker agents are paused waiting for the user to respond. Their turns are paused, not finished — these are not completions." : r ? 1 === e.length ? "The following worker agent sent you a message. Its turn may still be running — this is not a completion." : "The following worker agents sent you messages. Their turns may still be running — these are not completions." : t ? 1 === e.length ? "The following task has notified. If you were already aware, ignore this notification and do not restate prior responses." : "The following tasks notified. If you were already aware, ignore this notification and do not restate prior responses." : 1 === e.length ? "The following task has finished. If you were already aware, ignore this notification and do not restate prior responses." : "The following tasks finished. If you were already aware, ignore this notification and do not restate prior responses.";
        return Kn("section", {
          title: Vn,
          children: [Hn("p", {
            children: n
          }), e.map((e, t) => Hn("section", {
            title: "task",
            children: [`kind: ${wJ(e.kind)}`, `status: ${vJ(e.status)}`, ...(e.reason === ns.U6.WORKER_REPARENTED ? ["reason: worker_reparented"] : []), ...(e.reason === ns.U6.WORKER_MESSAGE ? ["reason: worker_message"] : []), ...(e.reason === ns.U6.WORKER_NEEDS_ATTENTION ? ["reason: worker_needs_attention"] : []), `task_id: ${Km(e.taskId)}`, `title: ${Km(e.title)}`, ...(e.toolCallId ? [`tool_call_id: ${Km(e.toolCallId)}`] : []), ...(e.subagentId ? [`agent_id: ${Km(e.subagentId)}`] : []), ...(e.detail ? [`detail: ${fJ(e.detail)}`] : []), ...(e.outputPath ? [`output_path: ${Km(e.outputPath)}`] : [])].join("\n")
          }, t))]
        });
      }
      const bJ = ["worker_message", "user_driven_message", "user_driven_completion", "needs_attention", "reparented", "shell_finished", "shell_progress", "aborted", "error", "completion"];
      function SJ(e) {
        return e.notificationContext === ts.OnN.USER_DRIVEN_INTERACTIVE_CHILD;
      }
      function kJ(e) {
        return SJ(e) ? GJ(e) ? "user_driven_message" : "user_driven_completion" : GJ(e) ? "worker_message" : zJ(e) ? "needs_attention" : e.reason === ns.U6.WORKER_REPARENTED ? "reparented" : e.kind === ts.aZc.SHELL ? jJ(e) ? "shell_progress" : "shell_finished" : e.status === ts.uHL.ABORTED ? "aborted" : e.status === ts.uHL.ERROR ? "error" : "completion";
      }
      const IJ = ", linking each file outside the Agent Store that it reports on its machine as `[file name](<agent_id>#file=<path>)` instead of writing out its path";
      function xJ({
        many: e,
        workerFileLinks: t
      }) {
        return Kn("p", {
          children: [e ? "Workers sent you these messages." : "A worker sent you a message.", " ", e ? "Their turns" : "Its turn", " may still be running, and", " ", e ? "each message may be a final result" : "the message may be its final result", " or an update. No separate completion notice follows a turn that sent a message, so if", " ", e ? "a message" : "this", " delivers something the user asked for, report it to the user now", t && IJ, ". If ", e ? "a" : "the", " worker needs input, reply with SendToAgent. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function EJ({
        many: e
      }) {
        return Kn("p", {
          children: [e ? "Workers sent you these messages from turns" : "A worker sent you a message from a turn", " ", "the user started. The user is working with ", e ? "those workers" : "that worker", " directly, and ", e ? "their turns" : "its turn", " may still be running. Record the", " ", e ? "messages" : "message", " for coordination, but don't message the user or take over the", " ", e ? "workers' threads" : "worker's thread", ". If nothing needs recording, end the turn."]
        });
      }
      function CJ({
        many: e,
        workerFileLinks: t
      }) {
        return Kn("p", {
          children: [e ? "Workers finished their turns, and their final outputs are" : "A worker finished its turn, and its final output is", " ", "above. If ", e ? "one" : "it", " delivers something the user asked for that you haven't reported, report it to the user now", t && IJ, ". If the request needs a next step, take it. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function TJ({
        many: e
      }) {
        return Kn("p", {
          children: [e ? "Workers finished turns" : "A worker finished a turn", " the user started. The user is working with ", e ? "those workers" : "that worker", " directly. Record the", " ", e ? "results" : "result", " for coordination, but don't message the user or take over the", " ", e ? "workers' threads" : "worker's thread", ". If nothing needs recording, end the turn."]
        });
      }
      function PJ({
        many: e
      }) {
        return Kn("p", {
          children: [e ? "Workers' turns ended with errors" : "A worker's turn ended with an error", ", described above. If the request still needs that work, retry it, give it to another worker, or take another route; tell the user only if they need to act or the request can't be done. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function AJ({
        many: e
      }) {
        return Kn("p", {
          children: [e ? "Workers' turns were" : "A worker's turn was", " stopped on purpose, for example because the user pressed stop. Treat the", " ", e ? "stops as intentional, not failures" : "stop as intentional, not a failure", ": don't resume, restart, re-dispatch, or message ", e ? "those workers" : "the worker", " unless the user asks. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function JJ({
        many: e
      }) {
        return Kn("p", {
          children: [e ? "Workers are" : "A worker is", " paused waiting for the user to answer a question or finish an authentication; ", e ? "their turns aren't" : "its turn isn't", " finished. Tell the user which ", e ? "workers are" : "worker is", " blocked and what", " ", e ? "each needs" : "it needs", ", so they can respond to ", e ? "them" : "it", " directly. Don't answer or approve for the user, don't reply with SendToAgent on their behalf, and don't poll the ", e ? "workers" : "worker", ". ", e ? "Each resumes" : "It resumes", " on its own once the user responds, and the user may already have."]
        });
      }
      function RJ({
        many: e
      }) {
        return Kn("p", {
          children: [e ? "Workers were attached to you and are now among your workers. These aren't finished turns. Note them" : "A worker was attached to you and is now one of your workers. This isn't a finished turn. Note it", " ", "for coordination. If nothing needs doing, end the turn without messaging the user."]
        });
      }
      function BJ({
        many: e,
        composer: t
      }) {
        return Kn("p", {
          children: [e ? "Background commands" : "A background command", " finished, and ", e ? "their" : "its", " ", "output is above. Briefly tell the user the ", e ? "results" : "result", " and take any follow-up ", e ? "they call" : "it calls", " for. If you already reported", " ", e ? "them" : "it", ", don't restate ", e ? "them" : "it", ".", t && " If no follow-up is needed, don't say so."]
        });
      }
      function MJ({
        many: e,
        composer: t
      }) {
        return Kn("p", {
          children: [e ? "Background commands" : "A background command", " reported progress, shown above. If you already knew this, don't restate earlier replies; otherwise briefly tell the user and take any follow-up ", e ? "they call" : "it calls", " for.", t && " If no follow-up is needed, don't say so."]
        });
      }
      function qJ({
        kinds: e,
        workerFileLinks: t
      }) {
        return Kn(Wn, {
          children: [Hn("p", {
            children: "These notifications arrived together. For each one:"
          }), Kn("ul", {
            children: [e.has("worker_message") && Kn("li", {
              children: ["`reason: worker_message`: a worker sent you a message. Its turn may still be running, and the message may be its final result or an update. No separate completion notice follows, so if it delivers something the user asked for, report it to the user now", t && IJ, "."]
            }), e.has("completion") && Kn("li", {
              children: ["`status: success` with no `reason` or `started_by`: the worker finished its turn. If its output delivers something the user asked for that you haven't reported, report it now", t && IJ, ", or take the request's next step."]
            }), e.has("error") && Hn("li", {
              children: "`status: error`: the turn ended with an error. If the request still needs that work, retry it or route around it; tell the user only if they need to act."
            }), e.has("aborted") && Hn("li", {
              children: "`status: aborted`: the turn was stopped on purpose. Don't resume, restart, re-dispatch, or message that worker unless the user asks."
            }), e.has("needs_attention") && Hn("li", {
              children: "`reason: worker_needs_attention`: the worker is paused waiting for the user. Tell the user what it needs; don't answer for them, reply on their behalf, or poll it."
            }), (e.has("user_driven_message") || e.has("user_driven_completion")) && Hn("li", {
              children: "`started_by: user`, whatever else the entry shows: the user started that worker's turn and is working with it directly. Record it for coordination, but don't message the user about it or take over its thread."
            }), e.has("reparented") && Hn("li", {
              children: "`reason: worker_reparented`: the worker was attached to you. It hasn't finished anything; note it for coordination."
            }), (e.has("shell_finished") || e.has("shell_progress")) && Hn("li", {
              children: "`kind: shell`: a background command finished or reported progress. Briefly tell the user the result if you haven't."
            })]
          }), Hn("p", {
            children: "If a worker needs input, reply with SendToAgent. If nothing needs doing, end the turn without messaging the user."
          })]
        });
      }
      function OJ({
        kind: e,
        many: t,
        composer: r,
        workerFileLinks: n
      }) {
        switch (e) {
          case "worker_message":
            return Hn(xJ, {
              many: t,
              workerFileLinks: n
            });
          case "user_driven_message":
            return Hn(EJ, {
              many: t
            });
          case "user_driven_completion":
            return Hn(TJ, {
              many: t
            });
          case "needs_attention":
            return Hn(JJ, {
              many: t
            });
          case "reparented":
            return Hn(RJ, {
              many: t
            });
          case "shell_finished":
            return Hn(BJ, {
              many: t,
              composer: r
            });
          case "shell_progress":
            return Hn(MJ, {
              many: t,
              composer: r
            });
          case "aborted":
            return Hn(AJ, {
              many: t
            });
          case "error":
            return Hn(PJ, {
              many: t
            });
          case "completion":
            return Hn(CJ, {
              many: t,
              workerFileLinks: n
            });
          default:
            return e;
        }
      }
      function DJ({
        completions: e,
        opts: t
      }) {
        const r = new Set(e.map(kJ)),
          [n] = r,
          s = t.enableAgentChatLinks && t.includeCloudSubagentViewLinks && (r.has("completion") || r.has("error"));
        return Kn(Wn, {
          children: [1 === r.size && void 0 !== n ? Hn(OJ, {
            kind: n,
            many: e.length > 1,
            composer: (o = t.parentModelInfo, !0 === o?.isComposer1 || !0 === o?.isComposer15 || !0 === o?.isComposer2 || !0 === o?.isComposerMatterhorn),
            workerFileLinks: t.workerFileLinks
          }) : Hn(qJ, {
            kinds: r,
            workerFileLinks: t.workerFileLinks
          }), s && Hn("p", {
            children: nJ.trim()
          })]
        });
        var o;
      }
      function NJ({
        completion: e
      }) {
        return Hn("section", {
          title: "task",
          children: [`kind: ${wJ(e.kind)}`, `status: ${vJ(e.status)}`, ...(e.reason === ns.U6.WORKER_REPARENTED ? ["reason: worker_reparented"] : []), ...(e.reason === ns.U6.WORKER_MESSAGE ? ["reason: worker_message"] : []), ...(e.reason === ns.U6.WORKER_NEEDS_ATTENTION ? ["reason: worker_needs_attention"] : []), ...(SJ(e) ? ["started_by: user"] : []), `task_id: ${Km(e.taskId)}`, `title: ${Km(e.title)}`, ...(e.toolCallId ? [`tool_call_id: ${Km(e.toolCallId)}`] : []), ...(e.subagentId ? [`agent_id: ${Km(e.subagentId)}`] : []), ...(e.detail ? [`detail: ${fJ(e.detail)}`] : []), ...(e.outputPath ? [`output_path: ${Km(e.outputPath)}`] : [])].join("\n")
        });
      }
      function UJ({
        completion: e,
        batch: t,
        opts: r
      }) {
        return Kn("section", {
          title: Vn,
          children: [Hn(NJ, {
            completion: e
          }), void 0 !== t && Hn(DJ, {
            completions: t,
            opts: r
          })]
        });
      }
      const FJ = [dJ, "The beginning of the above subagent result is already visible to the user.", "A worker finished its turn, and the beginning of its result is already visible to the user, so don't repeat it unless asked.", "Workers finished their turns, and the beginning of each result is already visible to the user, so don't repeat them unless asked.", eJ, lJ, oJ, aJ, ...function () {
        const e = [es(Hn(qJ, {
          kinds: new Set(["worker_message", "completion"]),
          workerFileLinks: !1
        }))];
        for (const t of bJ) for (const r of [!1, !0]) e.push(es(Hn(OJ, {
          kind: t,
          many: r,
          composer: !1,
          workerFileLinks: !1
        })));
        return [...new Set(e.map(e => e.slice(0, e.indexOf(". ") + 1)))];
      }()];
      function $J(e) {
        const t = e.trimEnd();
        if (!t.endsWith(Yn)) return !1;
        const r = "</task>",
          n = t.lastIndexOf(r);
        if (-1 === n) return !1;
        const s = t.slice(n + 7, t.length - Yn.length).trim();
        return FJ.some(e => s.startsWith(e));
      }
      function LJ(e) {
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
            case ts.aZc.SHELL:
              t.shell += 1;
              break;
            case ts.aZc.SUBAGENT:
              t.subagent += 1;
              break;
            case ts.aZc.UNSPECIFIED:
              t.unknown += 1;
              break;
            default:
              n.kind;
              t.unknown += 1;
              break;
          }
          switch (n.status) {
            case ts.uHL.SUCCESS:
              r.success += 1;
              break;
            case ts.uHL.ERROR:
              r.error += 1;
              break;
            case ts.uHL.ABORTED:
              r.aborted += 1;
              break;
            case ts.uHL.UNSPECIFIED:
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
      function jJ(e) {
        return e.reason === ns.U6.TASK_PROGRESS;
      }
      function GJ(e) {
        return e.reason === ns.U6.WORKER_MESSAGE;
      }
      function zJ(e) {
        return e.reason === ns.U6.WORKER_NEEDS_ATTENTION;
      }
      function HJ(e, t, r, n) {
        XA.info(e, "agent.background_task_completion", {
          event: "agent.background_task_completion",
          outcome: t,
          ...r,
          ...n
        });
      }
      function WJ(e, t) {
        t.kind === ts.aZc.SHELL && t.reason === ns.U6.TASK_FINISHED && rI(e, t.taskId, function (e) {
          switch (e.status) {
            case ts.uHL.SUCCESS:
              return {
                exitCode: 0,
                aborted: !1
              };
            case ts.uHL.ABORTED:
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
      function KJ(e) {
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
      function VJ(e) {
        return e.map(e => e.taskId?.trim()).filter(e => void 0 !== e && e.length > 0);
      }
      function YJ(e, t) {
        let r;
        for (const n of e) {
          const e = n.threadId?.trim() || t.getSubagentThreadId(n.taskId);
          if (void 0 !== e && 0 !== e.length) if (void 0 !== r) {
            if (e !== r) return;
          } else r = e;
        }
        return r;
      }
      class ZJ extends YA {
        constructor() {
          super(...arguments), this.actionClass = "BackgroundTaskCompletionActionHandler", this.emptyResponseRetryAction = "ok_background_task_completion_action";
        }
        async prepareFollowupTurn(e, t, r, n, o, i) {
          const a = (0, ss.gDy)(t, g.P$.UNSAFE_ALWAYS_ALLOWED);
          await n.ensureSubagentStatesLoaded(e);
          for (const t of a.completions) n.recordSubagentRunCompletion(t), WJ(e, t);
          const c = !0 === this.config.featureFlags?.glassMetaParentAgent;
          if (this.config.featureFlags?.disableBackgroundTaskFollowUp && !c) return HJ(e, "skipped_disabled", LJ(a.completions), {
            is_meta_parent: c,
            task_ids: VJ(a.completions)
          }), {
            kind: "skip",
            ctx: e,
            state: await n.computeNewStructure(e)
          };
          const l = a.completions.filter(e => !e.recordOnly);
          if (0 === l.length && a.completions.length > 0) return HJ(e, "skipped_record_only", LJ(a.completions), {
            is_meta_parent: c,
            task_ids: VJ(a.completions)
          }), {
            kind: "record_only",
            ctx: e,
            state: await n.computeNewStructure(e)
          };
          const u = this.config.featureFlags?.enableBackgroundTaskProgress ? l : l.filter(e => !jJ(e)),
            d = LJ(u);
          if (0 === u.length) return HJ(e, "skipped_empty", d, {
            is_meta_parent: c,
            task_ids: VJ(a.completions)
          }), {
            kind: "skip",
            ctx: e,
            state: await n.computeNewStructure(e)
          };
          await oI(e, n, i);
          const p = n.turns.at(-1);
          let m;
          if (p) {
            const t = await p.get(e);
            t instanceof Wk && (m = await t.userMessage.get(e));
          }
          const {
              requestContext: h,
              provenance: f
            } = await xv({
              parentCtx: e,
              maybeRequestContext: t.requestContext ? (0, ss.ROD)(t.requestContext, g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: Ww(this.config)
            }),
            y = this.mergeRequestContextTools(o, h.tools),
            w = h.repositoryInfo,
            v = n.mode ?? m?.mode ?? ts.xyI.AGENT,
            _ = !1 !== this.config.featureFlags?.enableAgentChatLinks,
            b = this.config.agentType === yi.IDE || !0 === this.config.useLocalAgentPrompting,
            S = {
              timeZone: h.env?.timeZone,
              mockNow: h.env?.devMockPromptTime?.toDate(),
              includeTimestamp: !0 === this.config.featureFlags?.userMessageTimestamps && !n.isDsv3(),
              parentModelInfo: this.config.modelInfo,
              enableAgentChatLinks: _,
              includeCloudSubagentViewLinks: b,
              workerFileLinks: _ && !0 === this.config.featureFlags?.projectCoordinatorWorkerFileLinks
            };
          n.isRootProjectConversation || (n.isRootProjectConversation = (await sl(e, n)).isRootProject);
          const k = Zn(n),
            I = !c && n.isRootProjectConversation,
            x = I ? void 0 : yJ(u, S),
            E = a.systemReminder?.trim(),
            C = u.map((e, t) => {
              const r = t === u.length - 1,
                s = c ? function (e, t) {
                  return `${t.includeTimestamp ? qk(t.timeZone, t.mockNow) : ""}<system_reminder>\nDo not reiterate or repeat the contents of this agent notification to the user unless asked to do so.\n\nFollow your instructions for Handling subagent notifications.\n</system_reminder>\n\n${e.map(e => {
                    const t = Qm(e.detail ?? e.outputPath ?? e.title ?? "No result was provided."),
                      r = vJ(e.status),
                      n = e.title ? `title: ${Km(e.title)}\n` : "";
                    switch (e.status) {
                      case ts.uHL.SUCCESS:
                      case ts.uHL.ERROR:
                      case ts.uHL.ABORTED:
                      case ts.uHL.UNSPECIFIED:
                        return `${Ym}\nagent_id: ${Km(e.taskId)}\nstatus: ${r}\n${n}response:\n${t}\n${Zm}`;
                      default:
                        return e.status;
                    }
                  }).join("\n\n")}`;
                }([e], S) : I ? function (e, t, r) {
                  return `${r.includeTimestamp ? qk(r.timeZone, r.mockNow) : ""}${es(Hn(UJ, {
                    completion: e,
                    batch: t,
                    opts: r
                  }))}`;
                }(e, r ? u : void 0, S) : function (e, t) {
                  return `${t.includeTimestamp ? qk(t.timeZone, t.mockNow) : ""}${es(Hn(_J, {
                    completions: e
                  }))}`;
                }([e], S),
                o = r && void 0 !== x ? `${s}\n${x}` : s,
                i = r && void 0 !== E && "" !== E ? E : void 0,
                a = (0, J.randomUUID)(),
                l = k ? ak(a) : void 0;
              return {
                completionMessage: o,
                promptBody: void 0 === l ? s : `${l}\n${s}`,
                promptAcknowledgementQuery: r ? x : void 0,
                systemReminder: i,
                completionMetadata: KJ([e]),
                completionThreadId: YJ([e], n),
                messageId: a
              };
            });
          HJ(e, "ran_followup", d, {
            is_meta_parent: c,
            has_source_user_message: void 0 !== m,
            task_ids: VJ(u)
          });
          const T = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: n,
              agentSessionId: this.config.agentSessionId,
              mcpTools: y,
              repositoryInfos: w,
              blobStore: n.getBlobStore(),
              mode: n.resolveStepMode({
                mode: v
              }),
              loggingContext: e,
              requestContext: h,
              fileOperationLockManager: new Yk(),
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            P = T.getTool("GET_PR_CODE_TOUR")?.name,
            A = {
              ...fh(T),
              ...(void 0 !== P ? {
                prCodeTourToolName: P
              } : {})
            };
          let R;
          for (const {
            completionMessage: t,
            promptBody: o,
            promptAcknowledgementQuery: i,
            systemReminder: a,
            completionMetadata: c,
            completionThreadId: l,
            messageId: u
          } of C) {
            const d = new ts.RGk({
              text: t,
              messageId: u,
              selectedContext: m?.selectedContext ? (0, ss.z8A)(m.selectedContext, g.P$.UNSAFE_ALWAYS_ALLOWED) : new rs.xv(),
              mode: v,
              isSimulatedMsg: !0,
              simulatedMsgReason: ts.c_h.BACKGROUND_TASK_COMPLETION,
              ...(void 0 !== c && {
                simulatedMessageMetadata: c
              }),
              ...(void 0 !== a && {
                subagentSystemReminder: a
              })
            });
            Kk(d), void 0 !== l && l.length > 0 && (d.threadId = l), await this.interactionListener.sendUpdate(e, (0, ss.btc)(s.L.userMessageAppended(d), n.getPrivacyMode()));
            const {
              turn: p,
              systemReminder: f
            } = await n.createBackgroundTaskCompletionTurn(e, d, h, this.config, this.resourceAccessor, A);
            R = p, r.appendMessages((0, g.hr)([{
              role: "user",
              content: gJ({
                promptBody: o,
                systemReminderBlocks: [...(void 0 !== a ? [`<system_reminder>\n${a}\n</system_reminder>`] : []), ...(void 0 !== f ? [f] : [])],
                acknowledgementQuery: i
              })
            }], n.getPrivacyMode()));
          }
          return void 0 === R ? {
            kind: "skip",
            ctx: e,
            state: await n.computeNewStructure(e)
          } : {
            kind: "ready",
            ctx: e,
            latestTurn: R,
            mergedMcpTools: y,
            repositoryInfos: w,
            requestContext: h,
            requestContextProvenance: f
          };
        }
        async handle(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = ZA(i, (0, d.VI)(e.withName("handleBackgroundTaskCompletionAction")), !1),
              c = await this.prepareFollowupTurn(a.ctx, t, r, n, s, o);
            return "ready" === c.kind && (await this.runTurnLoop(c.ctx, r, n, c.latestTurn, this.config.toolsGenerator, c.mergedMcpTools, c.repositoryInfos, c.requestContext, o)), await n.computeNewStructure(c.ctx);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            QA(i);
          }
        }
        async handleSingleStep(e, t, r, n, s, o) {
          const i = (0, ss.gDy)(t, g.P$.UNSAFE_ALWAYS_ALLOWED);
          await n.ensureSubagentStatesLoaded(e);
          for (const t of i.completions) n.recordSubagentRunCompletion(t), WJ(e, t);
          return {
            state: await n.computeNewStructure(e),
            hasToolCall: !1
          };
        }
        async handleModelStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = ZA(i, (0, d.VI)(e.withName("handleBackgroundTaskCompletionModelStep")), !1),
              c = await this.prepareFollowupTurn(a.ctx, t, r, n, s, o);
            if ("record_only" === c.kind) return {
              state: c.state,
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: [],
                stateOnlyStep: !0
              }
            };
            if ("skip" === c.kind) return {
              state: c.state,
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: []
              }
            };
            const {
              toolCallDescriptors: l,
              splitStepData: u
            } = await this.runModelStep(c.ctx, r, n, c.latestTurn, this.config.toolsGenerator, c.mergedMcpTools, c.repositoryInfos, c.requestContext, o);
            return {
              state: await n.computeNewStructure(c.ctx),
              toolCallDescriptors: l,
              splitStepData: {
                ...u,
                requestContextProvenance: c.requestContextProvenance
              }
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            QA(i);
          }
        }
      }