var bM = function (e, t, r) {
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
        SM = function (e) {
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
      const kM = (0, u.h)("task-tool"),
        IM = (0, p.Pu)("agent.task.requested_subagent_model", {
          description: "Explicit Task `model` args by resolution outcome and the model catalog format the parent saw",
          labelNames: ["outcome", "catalog_format"]
        }),
        xM = "self";
      class EM extends Error {
        constructor(e) {
          super(e), this.toolCallAuditOutcome = "denied", this.name = "SubagentBlockedByHookError";
        }
      }
      async function CM(e) {
        const t = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const {
              resourceAccessor: r,
              toolCallId: n,
              subagentId: s,
              subagentType: o,
              overriddenModelId: i,
              task: a,
              parentCtx: c,
              enableExecuteHookExec: l,
              configuredSteps: u
            } = e,
            p = bM(t, (0, d.VI)(c.withName("agent.lifecycleHook.subagentStart")), !1).ctx,
            m = await async function (e) {
              const {
                  ctx: t,
                  subagentId: r,
                  subagentType: n,
                  task: s,
                  parentConversationId: o,
                  subagentModel: i,
                  isParallelWorker: a,
                  gitBranch: c,
                  requestContext: l,
                  options: u
                } = e,
                d = Ot(u, "subagentStart");
              if (!d) return {};
              const {
                  conversationId: p,
                  generationId: m
                } = Dt(t, l),
                h = o ?? p;
              Et.info(t, "subagentStart hook firing", {
                subagentId: r,
                subagentType: n,
                toolCallId: l.toolCallId
              });
              const f = performance.now();
              try {
                const e = new vt.Mq({
                    request: new vt.Kw({
                      request: {
                        case: "subagentStart",
                        value: new _t.b3({
                          subagentId: r,
                          subagentType: n,
                          task: s,
                          parentConversationId: h,
                          toolCallId: l.toolCallId,
                          subagentModel: i,
                          isParallelWorker: a,
                          gitBranch: c,
                          conversationId: p,
                          generationId: m,
                          model: l.model ?? u.model,
                          ...Rt(l, u)
                        })
                      }
                    })
                  }),
                  o = await d.execute(t, e),
                  g = Math.round(performance.now() - f);
                if ("subagentStart" !== o.response?.response.case) return Et.warn(t, "subagentStart hook returned unexpected response", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: l.toolCallId,
                  responseCase: o.response?.response.case,
                  durationMs: g
                }), At(t, g, "subagentStart", "failure"), se(t).trackHookExecuted(t, {
                  hookStep: "subagentStart",
                  hookSource: "remote",
                  hookType: "subagentStart",
                  status: "failed",
                  latencyMs: g,
                  failClosed: !1
                }), {};
                const y = o.response.response.value,
                  w = "deny" === y.permission || "ask" === y.permission;
                return At(t, g, "subagentStart", "success"), se(t).trackHookExecuted(t, {
                  hookStep: "subagentStart",
                  hookSource: "remote",
                  hookType: "subagentStart",
                  status: w ? "blocked" : "success",
                  latencyMs: g,
                  failClosed: !1
                }), Et.info(t, "subagentStart hook completed", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: l.toolCallId,
                  permission: y.permission ?? "none",
                  durationMs: g
                }), {
                  permission: y.permission,
                  userMessage: y.userMessage
                };
              } catch (e) {
                const r = Math.round(performance.now() - f);
                throw At(t, r, "subagentStart", "failure"), se(t).trackHookExecuted(t, {
                  hookStep: "subagentStart",
                  hookSource: "remote",
                  hookType: "subagentStart",
                  status: Jt(e) ? "timeout" : "failed",
                  latencyMs: r,
                  failClosed: !1,
                  timedOut: Jt(e)
                }), e;
              }
            }({
              ctx: p,
              subagentId: s,
              subagentType: o,
              task: a,
              subagentModel: i,
              isParallelWorker: !1,
              requestContext: {
                toolCallId: n,
                model: i
              },
              options: {
                resourceAccessor: r,
                enableExecuteHookExec: l,
                configuredSteps: u
              }
            });
          if ("deny" === m.permission) {
            const e = m.userMessage ? `Subagent creation blocked by hook: ${m.userMessage}` : "Subagent creation blocked by hook";
            throw kM.warn(p, "Subagent blocked by subagentStart hook", {
              toolCallId: n,
              subagentType: o,
              denyMessage: e
            }), new EM(e);
          }
          if ("ask" === m.permission) {
            const e = "The 'ask' permission for subagentStart hooks is not yet implemented. Use 'allow' or 'deny' instead.";
            throw kM.warn(p, "Subagent blocked - 'ask' permission not implemented", {
              toolCallId: n,
              subagentType: o
            }), new EM(e);
          }
        } catch (e) {
          t.error = e, t.hasError = !0;
        } finally {
          SM(t);
        }
      }
      async function TM(e) {
        const t = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const {
              resourceAccessor: r,
              toolCallId: n,
              subagentId: s,
              subagentType: o,
              overriddenModelId: i,
              status: a,
              durationMs: c,
              messageCount: l,
              toolCallCount: u,
              summary: p,
              errorMessage: m,
              loopCount: h,
              task: f,
              description: g,
              parentCtx: y,
              enableExecuteHookExec: w,
              configuredSteps: v
            } = e,
            _ = bM(t, (0, d.VI)(y.withName("agent.lifecycleHook.subagentStop")), !1).ctx,
            b = await async function (e) {
              const {
                  ctx: t,
                  subagentId: r,
                  subagentType: n,
                  status: s,
                  durationMs: o,
                  summary: i,
                  parentConversationId: a,
                  messageCount: c,
                  toolCallCount: l,
                  errorMessage: u,
                  modifiedFiles: d,
                  gitBranch: p,
                  loopCount: m,
                  task: h,
                  description: f,
                  requestContext: g,
                  options: y
                } = e,
                w = Ot(y, "subagentStop");
              if (!w) return {};
              const {
                  conversationId: v,
                  generationId: _
                } = Dt(t, g),
                b = a ?? v;
              Et.info(t, "subagentStop hook firing", {
                subagentId: r,
                subagentType: n,
                toolCallId: g.toolCallId,
                status: s
              });
              const S = performance.now();
              try {
                const e = new vt.Mq({
                    request: new vt.Kw({
                      request: {
                        case: "subagentStop",
                        value: new _t.ty({
                          subagentId: r,
                          subagentType: n,
                          status: s,
                          durationMs: BigInt(Math.round(o)),
                          summary: i,
                          parentConversationId: b,
                          messageCount: c,
                          toolCallCount: l,
                          errorMessage: u,
                          modifiedFiles: d,
                          gitBranch: p,
                          conversationId: v,
                          generationId: _,
                          model: g.model ?? y.model,
                          ...Rt(g, y),
                          loopCount: m,
                          task: h,
                          description: f
                        })
                      }
                    })
                  }),
                  a = await w.execute(t, e),
                  k = Math.round(performance.now() - S);
                if ("subagentStop" !== a.response?.response.case) return Et.warn(t, "subagentStop hook returned unexpected response", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: g.toolCallId,
                  responseCase: a.response?.response.case,
                  durationMs: k
                }), At(t, k, "subagentStop", "failure"), se(t).trackHookExecuted(t, {
                  hookStep: "subagentStop",
                  hookSource: "remote",
                  hookType: "subagentStop",
                  status: "failed",
                  latencyMs: k,
                  failClosed: !1
                }), {};
                const I = a.response.response.value;
                return At(t, k, "subagentStop", "success"), se(t).trackHookExecuted(t, {
                  hookStep: "subagentStop",
                  hookSource: "remote",
                  hookType: "subagentStop",
                  status: "success",
                  latencyMs: k,
                  failClosed: !1
                }), Et.info(t, "subagentStop hook completed", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: g.toolCallId,
                  status: s,
                  durationMs: k,
                  hasFollowupMessage: !!I.followupMessage
                }), {
                  followupMessage: I.followupMessage?.trim()
                };
              } catch (e) {
                const r = Math.round(performance.now() - S);
                throw At(t, r, "subagentStop", "failure"), se(t).trackHookExecuted(t, {
                  hookStep: "subagentStop",
                  hookSource: "remote",
                  hookType: "subagentStop",
                  status: Jt(e) ? "timeout" : "failed",
                  latencyMs: r,
                  failClosed: !1,
                  timedOut: Jt(e)
                }), e;
              }
            }({
              ctx: _,
              subagentId: s,
              subagentType: o,
              status: a,
              durationMs: c,
              summary: p,
              messageCount: l,
              toolCallCount: u,
              errorMessage: m,
              loopCount: h,
              task: f,
              description: g,
              requestContext: {
                toolCallId: n,
                model: i
              },
              options: {
                resourceAccessor: r,
                enableExecuteHookExec: w,
                configuredSteps: v
              }
            });
          return "completed" === a ? b.followupMessage : void 0;
        } catch (e) {
          t.error = e, t.hasError = !0;
        } finally {
          SM(t);
        }
      }
      async function PM({
        ctx: e,
        stepBlobIds: t,
        blobStore: r,
        logContext: n
      }) {
        const s = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const o = bM(s, (0, d.VI)(e.withName("collectConversationStepsFromStepBlobIds")), !1),
            i = o.ctx;
          o.span.setAttribute("step_blob_count", t.length);
          const a = await Promise.all(t.map(e => r.getBlob(i, e))),
            c = [];
          let l = 0;
          for (const [e, t] of a.entries()) void 0 !== t ? c.push(ts.kJk.fromBinary(t)) : (l++, void 0 !== n && kM.warn(i, "Step blob not found when extracting result", {
            toolCallId: n.toolCallId,
            subagentType: n.subagentType,
            turnIndex: n.turnIndex,
            stepIndex: e
          }));
          return o.span.setAttribute("missing_step_blob_count", l), o.span.setAttribute("conversation_step_count", c.length), c;
        } catch (e) {
          s.error = e, s.hasError = !0;
        } finally {
          SM(s);
        }
      }
      async function AM(e, t, r) {
        const n = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const s = bM(n, (0, d.VI)(e.withName("collectConversationStepsWithToolCallCount")), !1),
            o = s.ctx;
          s.span.setAttribute("turn_count", t.length);
          const i = await async function ({
              ctx: e,
              turns: t,
              blobStore: r
            }) {
              const n = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const s = bM(n, (0, d.VI)(e.withName("collectConversationTurnStructures")), !1),
                  o = s.ctx;
                s.span.setAttribute("turn_blob_count", t.length);
                const i = await Promise.all(t.map(e => r.getBlob(o, e))),
                  a = [];
                let c = 0;
                for (const e of i) void 0 !== e ? a.push(ts.cmU.fromBinary(e)) : (c++, a.push(void 0));
                return s.span.setAttribute("missing_turn_blob_count", c), s.span.setAttribute("conversation_turn_count", a.length), a;
              } catch (e) {
                n.error = e, n.hasError = !0;
              } finally {
                SM(n);
              }
            }({
              ctx: o,
              turns: t,
              blobStore: r
            }),
            a = (await Promise.all(i.map(e => "agentConversationTurn" !== e?.turn.case ? [] : PM({
              ctx: o,
              stepBlobIds: e.turn.value.steps,
              blobStore: r
            })))).flat(),
            c = a.filter(e => "toolCall" === e.message.case).length;
          return s.span.setAttribute("conversation_step_count", a.length), s.span.setAttribute("tool_call_count", c), {
            conversationSteps: a,
            toolCallCount: c
          };
        } catch (e) {
          n.error = e, n.hasError = !0;
        } finally {
          SM(n);
        }
      }
      function JM(e, t) {
        const r = t?.enableAgentChatLinks ?? !0,
          n = e => `\`[Name](${e})\`. Don't use a generic label such as \`[agent]\`, \`[worker]\`, or \`[subagent]\`. For cloud subagents, when the agent has edited code, link to \`[Review](${e}#changes)\`, or, if you know the exact added and deleted line counts, \`[Review +A −D](${e}#changes)\`, replacing A and D with those counts. Never write A or D literally. Use \`[Try Live](${e}#desktop)\` only when the agent used computer use`;
        switch (e.result.case) {
          case "success":
            {
              const s = e.result.value,
                o = s.agentId ? !0 === t?.cloudCoordinatorTaskVariant ? `\n\nAgent ID: ${s.agentId}${r ? ` (to link to this agent/subagent in user-facing text use ${n(s.agentId)})` : ""}` : `\n\nAgent ID: ${s.agentId} (can be used with the \`resume\` parameter to send a follow-up after it completes${r ? `, or to link to this agent/subagent in user-facing text with ${n(s.agentId)}` : ""})` : "",
                i = s.resultSuffix ? `\n\n${s.resultSuffix}` : "";
              if (s.backgroundReason !== ns.qL.UNSPECIFIED) {
                const e = function (e, t, r) {
                  let n;
                  switch (e) {
                    case ns.qL.USER_REQUEST:
                      n = "The user manually backgrounded the subagent. It is still running; you can continue with other work.";
                      break;
                    case ns.qL.QUEUED_FOLLOW_UP:
                      n = gt.y7k;
                      break;
                    case ns.qL.AGENT_REQUEST:
                    case ns.qL.UNSPECIFIED:
                    default:
                      n = "Subagent is running in the background.";
                  }
                  const s = t?.trim();
                  return !0 === r?.enableJobCompletionNotifications ? s ? `${n} If needed, you can monitor its output by tailing the transcript at: ${s}. When you end your turn, you will be automatically sent the subagent's final response upon its completion, so do not wait for it - either end your turn or work on something else.\nDo NOT mention the transcript path to the user. Do NOT try to predict the subagent's response before it replies.` : `${n} When you end your turn, you will be automatically sent the subagent's final response upon its completion, so do not wait for it - either end your turn or work on something else.` : s ? `${n} You can monitor its output by tailing the transcript at: ${s}. Do not mention the transcript path to the user.` : n;
                }(s.backgroundReason, s.transcriptPath, t);
                return `${e}${o}${i}`;
              }
              const a = function (e) {
                const t = e.conversationSteps.toReversed().map(e => "assistantMessage" === e.message.case ? e.message.value?.text : void 0).find(e => void 0 !== e),
                  r = t ?? "No output";
                return void 0 !== t && (n = t).includes("<response>") && n.includes("</response>") ? ["response:", t].join("\n") : ["response:", "<response>", r, "</response>"].join("\n");
                var n;
              }(s);
              return `This is the output of the subagent:\n\n${a}${o}${i}`;
            }
          case "error":
            return `Error: ${e.result.value.error}`;
          case void 0:
            return "Unknown error";
          default:
            {
              const t = e.result;
              throw new Error(`Unhandled result case: ${t}`);
            }
        }
      }
      function RM(e) {
        return new ts.Dm_({
          tool: {
            case: "taskToolCall",
            value: e
          }
        });
      }
      EM.telemetryName = "SubagentBlockedByHookError";
      const BM = "API Error:";
      function MM(e) {
        const t = new WeakSet(),
          r = (e, r) => {
            if (r instanceof Error) {
              const e = !("code" in r) || "string" != typeof r.code && "number" != typeof r.code ? void 0 : r.code,
                t = "cause" in r && void 0 !== r.cause ? r.cause : void 0;
              return {
                __error: !0,
                name: r.name,
                message: r.message,
                ...(void 0 !== r.stack ? {
                  stack: r.stack
                } : {}),
                ...(void 0 !== e ? {
                  code: e
                } : {}),
                ...(void 0 !== t ? {
                  cause: t
                } : {})
              };
            }
            if ("object" == typeof r && null !== r) {
              if (t.has(r)) return "[Circular]";
              t.add(r);
            }
            return r;
          },
          n = {
            typeof: typeof e,
            isErrorInstance: e instanceof Error
          };
        if (e instanceof Error) {
          const t = !("code" in e) || "string" != typeof e.code && "number" != typeof e.code ? void 0 : e.code,
            r = "cause" in e && void 0 !== e.cause ? e.cause : void 0;
          return {
            ...n,
            errorClass: EI(e),
            name: e.name,
            message: e.message,
            ...(void 0 !== t ? {
              code: t
            } : {}),
            ...(void 0 !== r ? {
              causeTypeof: typeof r
            } : {}),
            ...(void 0 !== e.stack ? {
              hasStack: !0
            } : {})
          };
        }
        if ("object" == typeof e && null !== e) {
          const t = e,
            s = Object.keys(t);
          let o;
          try {
            const e = JSON.stringify(t, r);
            void 0 !== e && (o = e.length > 4e3 ? `${e.slice(0, 4e3)}...<truncated>` : e);
          } catch (e) {
            o = `serialization_failed:${String(e)}`;
          }
          const i = Object.getPrototypeOf(t);
          return {
            ...n,
            prototype: i === Object.prototype ? "Object" : null === i ? "null" : "class",
            ownKeys: s.slice(0, 50),
            ownKeyCount: s.length,
            ...("string" == typeof t.message ? {
              message: t.message
            } : {}),
            ...(void 0 !== o ? {
              jsonPreview: o
            } : {})
          };
        }
        return {
          ...n,
          stringValue: String(e)
        };
      }
      function qM(e) {
        if ("number" == typeof e) return e;
        if ("string" == typeof e) {
          const t = Number(e);
          return Number.isFinite(t) ? t : void 0;
        }
      }
      function OM(e) {
        const t = [],
          r = ["Provider error:", "Not found error:"];
        for (const n of r) {
          const r = e.indexOf(n);
          if (r >= 0) {
            const s = e.slice(r + n.length).trim();
            s.length > 0 && t.push(s);
          }
        }
        const n = e.indexOf(BM);
        if (n >= 0) {
          const r = e.slice(n + 10).trim(),
            s = /```(?:json)?\s*([\s\S]*?)\s*```/i.exec(r);
          null !== s && s[1].trim().length > 0 && t.push(s[1].trim());
        }
        for (const e of t) try {
          const t = JSON.parse(e);
          if ("object" != typeof t || null === t) continue;
          const r = t,
            n = qM(r.error?.provider?.status) ?? qM(r.error?.code);
          return {
            reason: "string" == typeof r.error?.reason ? r.error.reason : void 0,
            type: "string" == typeof r.error?.type ? r.error.type : void 0,
            status: n
          };
        } catch {}
      }
      function DM(e) {
        if ("object" == typeof e && null !== e && "message" in e && "string" == typeof e.message) return e.message;
      }
      function NM(e) {
        if ("object" == typeof e && null !== e && "error" in e) return e.error;
      }
      function UM(e) {
        const t = function (e) {
          const t = [],
            r = e => {
              void 0 === e || t.includes(e) || t.push(e);
            };
          r(DM(e));
          const n = "object" == typeof e && null !== e && "cause" in e ? e.cause : void 0;
          return r(DM(n)), r(DM(NM(n))), r(DM(NM(e))), t;
        }(e);
        if (0 !== t.length) for (const e of t) {
          const t = OM(e);
          if (void 0 === t || "provider_error" !== t.reason && "provider" !== t.type && void 0 === t.status) continue;
          const r = t.status,
            n = 429 === r || void 0 !== r && r >= 500 ? ir.PROVIDER_ERROR : ir.OTHER_ERROR;
          return new Br(n, {
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: void 0 === r ? e : `${e}. provider_status=${r}`
          });
        }
      }
      class FM {
        constructor(e, t) {
          this.interactionHandler = e, this.toolCallId = t;
        }
        async sendUpdate(e, t) {
          await this.interactionHandler.emitToolCallDelta(e, this.toolCallId, new ts.V1v({
            delta: {
              case: "taskToolCallDelta",
              value: new ts.aon({
                interactionUpdate: t
              })
            }
          }));
        }
        async query(e, t) {
          switch (t.query.case) {
            case "webSearchRequestQuery":
              return i.x1.webSearchApproved(t.id);
            case "webFetchRequestQuery":
              return i.x1.webFetchApproved(t.id);
            case "generateImageRequestQuery":
              return i.x1.generateImageApproved(t.id);
            default:
              throw new Error(`Unhandled interaction query type: ${t.query.case}`);
          }
        }
      }
      function $M(e, t, r) {
        return !t || r || e !== gt.y7k ? e : `${e}\n${gt.f9i}`;
      }
      function LM(e) {
        return "same_machine" === e.type ? ns.dU.LOCAL : ns.dU.CLOUD;
      }
      function jM(e) {
        if ("cloud" !== e.environment) return {
          type: "same_machine"
        };
        const t = e.cloud_base_branch?.trim(),
          r = e.cloud_requested_environment_build_id?.trim();
        return {
          type: "new_cloud_vm",
          ...(void 0 !== t && t.length > 0 ? {
            base_branch: t
          } : {}),
          ...(void 0 !== r && r.length > 0 ? {
            environment_build_id: r
          } : {})
        };
      }
      function GM(e) {
        switch (e.type) {
          case "same_machine":
            return new ts.$Zl({
              machine: {
                case: "sameMachine",
                value: new ts.xQ8()
              }
            });
          case "new_cloud_vm":
            return new ts.$Zl({
              machine: {
                case: "newCloudVm",
                value: new ts.UU9({
                  environmentBuildId: e.environment_build_id,
                  baseBranch: e.base_branch
                })
              }
            });
          case "self_hosted_worker":
            return new ts.$Zl({
              machine: {
                case: "selfHostedWorker",
                value: new ts.dl_({
                  workerId: e.worker_id
                })
              }
            });
          case "self_hosted_pool":
            return new ts.$Zl({
              machine: {
                case: "selfHostedPool",
                value: new ts.DC({
                  pool: e.pool,
                  labels: Object.entries(e.labels ?? {}).map(([e, t]) => new ts.IZk({
                    key: e,
                    value: t
                  }))
                })
              }
            });
        }
      }
      function zM(e) {
        switch (e?.machine.case) {
          case "sameMachine":
            return {
              type: "same_machine"
            };
          case "newCloudVm":
            return {
              type: "new_cloud_vm",
              ...(void 0 !== e.machine.value.environmentBuildId ? {
                environment_build_id: e.machine.value.environmentBuildId
              } : {}),
              ...(void 0 !== e.machine.value.baseBranch ? {
                base_branch: e.machine.value.baseBranch
              } : {})
            };
          case "selfHostedWorker":
            return {
              type: "self_hosted_worker",
              worker_id: e.machine.value.workerId
            };
          case "selfHostedPool":
            return {
              type: "self_hosted_pool",
              ...(void 0 !== e.machine.value.pool ? {
                pool: e.machine.value.pool
              } : {}),
              ...(e.machine.value.labels.length > 0 ? {
                labels: Object.fromEntries(e.machine.value.labels.map(e => [e.key, e.value]))
              } : {})
            };
          default:
            return;
        }
      }
      function HM(e) {
        return e?.trim().toLowerCase() === xM;
      }
      function WM(e, t) {
        if (!t && HM(e.resume)) throw new Mr(`Invalid arguments:\nresume: "${xM}" is not supported. Use a valid requestId or do not specify the resume parameter.`);
      }
      function KM(e) {
        if (void 0 === e.machine) return;
        const t = ["environment", "cloud_base_branch", "cloud_requested_environment_build_id"].filter(t => void 0 !== e[t]);
        if (t.length > 0) throw new Mr(`Invalid arguments:\nmachine replaces ${t.join(", ")}; specify machine alone.`);
      }
      function VM(e) {
        if (void 0 !== e.cloud_base_branch && e.cloud_base_branch.trim().length > 0 && "cloud" !== e.environment) throw new Mr("Invalid arguments:\ncloud_base_branch may only be specified when environment equals cloud.");
        if (void 0 !== e.cloud_requested_environment_build_id && e.cloud_requested_environment_build_id.trim().length > 0 && "cloud" !== e.environment) throw new Mr("Invalid arguments:\ncloud_requested_environment_build_id may only be specified when environment equals cloud.");
      }
      const YM = U({
          name: "task_model_alias"
        }),
        ZM = U({
          name: "task_model_catalog_alias"
        }),
        QM = U({
          name: "task_model_cursor_prefix"
        }),
        XM = U({
          name: "task_fast_model_ignored"
        }),
        eq = {
          exact: {
            outcome: "resolved"
          },
          normalized: {
            outcome: "resolved",
            shim: YM
          },
          catalog_alias: {
            outcome: "resolved",
            shim: ZM,
            notifies: !0
          },
          cursor_prefix: {
            outcome: "resolved",
            shim: QM,
            notifies: !0
          },
          composer_hint: {
            outcome: "composer_hint",
            shim: U({
              name: "task_model_composer_hint"
            }),
            notifies: !0
          },
          fast_suffix_dropped: {
            outcome: "fast_suffix_dropped",
            shim: U({
              name: "task_model_fast_suffix_dropped"
            }),
            notifies: !0
          }
        },
        tq = U({
          name: "task_subagent_type_spelling"
        });
      const rq = e => "string" == typeof e && "" === e.trim() ? void 0 : e,
        nq = nt.Ik({
          type: nt.eu("same_machine")
        }).strict().describe("Run on this machine, sharing its checkout and branch. The default."),
        sq = nt.Ik({
          type: nt.eu("self_hosted_worker"),
          worker_id: nt.Yj().min(1).describe("Worker to run on, from cursor-cloud-list-self-hosted-workers. Only your own machines can be targeted this way; use self_hosted_pool for a team pool worker. Check that tool's sharedAssignmentAllowed first: a shared worker runs this subagent alongside others, otherwise the subagent waits for the worker to free up.")
        }).strict().describe("Run on one specific self-hosted worker of your own. The subagent uses that machine's existing checkout and branch, so it cannot be given a base branch."),
        oq = nt.Ik({
          type: nt.eu("self_hosted_pool"),
          pool: nt.Yj().optional().describe("Pool to draw a worker from. Defaults to the team's default pool."),
          labels: nt.g1(nt.Yj()).optional().describe("Key/value labels a candidate worker must all match.")
        }).strict().describe("Run on any free worker in a self-hosted pool. Pool workers are claimed exclusively, so the subagent queues until one is free.");
      const iq = ", or in the most recent <user_info_catalog_update> block on a later user turn";