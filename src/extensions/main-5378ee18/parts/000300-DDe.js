async function DDe(e) {
        const t = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const {
              resourceAccessor: r,
              toolCallId: n,
              subagentId: o,
              subagentType: s,
              overriddenModelId: i,
              status: a,
              durationMs: l,
              messageCount: c,
              toolCallCount: u,
              summary: d,
              errorMessage: p,
              loopCount: h,
              task: m,
              description: f,
              parentCtx: g,
              enableExecuteHookExec: y,
              configuredSteps: v
            } = e,
            w = CDe(t, (0, ph.VI)(g.withName("agent.lifecycleHook.subagentStop")), !1).ctx,
            b = await async function (e) {
              const {
                  ctx: t,
                  subagentId: r,
                  subagentType: n,
                  status: o,
                  durationMs: s,
                  summary: i,
                  parentConversationId: a,
                  messageCount: l,
                  toolCallCount: c,
                  errorMessage: u,
                  modifiedFiles: d,
                  gitBranch: p,
                  loopCount: h,
                  task: m,
                  description: f,
                  requestContext: g,
                  options: y
                } = e,
                v = BG(y, "subagentStop");
              if (!v) return {};
              const {
                  conversationId: w,
                  generationId: b
                } = $G(t, g),
                _ = a ?? w;
              AG.info(t, "subagentStop hook firing", {
                subagentId: r,
                subagentType: n,
                toolCallId: g.toolCallId,
                status: o
              });
              const S = performance.now();
              try {
                const e = new oe.Mq({
                    request: new oe.Kw({
                      request: {
                        case: "subagentStop",
                        value: new TG.ty({
                          subagentId: r,
                          subagentType: n,
                          status: o,
                          durationMs: BigInt(Math.round(s)),
                          summary: i,
                          parentConversationId: _,
                          messageCount: l,
                          toolCallCount: c,
                          errorMessage: u,
                          modifiedFiles: d,
                          gitBranch: p,
                          conversationId: w,
                          generationId: b,
                          model: g.model ?? y.model,
                          ...NG(g, y),
                          loopCount: h,
                          task: m,
                          description: f
                        })
                      }
                    })
                  }),
                  a = await v.execute(t, e),
                  x = Math.round(performance.now() - S);
                if ("subagentStop" !== a.response?.response.case) return AG.warn(t, "subagentStop hook returned unexpected response", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: g.toolCallId,
                  responseCase: a.response?.response.case,
                  durationMs: x
                }), OG(t, x, "subagentStop", "failure"), lf(t).trackHookExecuted(t, {
                  hookStep: "subagentStop",
                  hookSource: "remote",
                  hookType: "subagentStop",
                  status: "failed",
                  latencyMs: x,
                  failClosed: !1
                }), {};
                const k = a.response.response.value;
                return OG(t, x, "subagentStop", "success"), lf(t).trackHookExecuted(t, {
                  hookStep: "subagentStop",
                  hookSource: "remote",
                  hookType: "subagentStop",
                  status: "success",
                  latencyMs: x,
                  failClosed: !1
                }), AG.info(t, "subagentStop hook completed", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: g.toolCallId,
                  status: o,
                  durationMs: x,
                  hasFollowupMessage: !!k.followupMessage
                }), {
                  followupMessage: k.followupMessage?.trim()
                };
              } catch (e) {
                const r = Math.round(performance.now() - S);
                throw OG(t, r, "subagentStop", "failure"), lf(t).trackHookExecuted(t, {
                  hookStep: "subagentStop",
                  hookSource: "remote",
                  hookType: "subagentStop",
                  status: DG(e) ? "timeout" : "failed",
                  latencyMs: r,
                  failClosed: !1,
                  timedOut: DG(e)
                }), e;
              }
            }({
              ctx: w,
              subagentId: o,
              subagentType: s,
              status: a,
              durationMs: l,
              summary: d,
              messageCount: c,
              toolCallCount: u,
              errorMessage: p,
              loopCount: h,
              task: m,
              description: f,
              requestContext: {
                toolCallId: n,
                model: i
              },
              options: {
                resourceAccessor: r,
                enableExecuteHookExec: y,
                configuredSteps: v
              }
            });
          return "completed" === a ? b.followupMessage : void 0;
        } catch (e) {
          t.error = e, t.hasError = !0;
        } finally {
          IDe(t);
        }
      }
      async function NDe({
        ctx: e,
        stepBlobIds: t,
        blobStore: r,
        logContext: n
      }) {
        const o = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const s = CDe(o, (0, ph.VI)(e.withName("collectConversationStepsFromStepBlobIds")), !1),
            i = s.ctx;
          s.span.setAttribute("step_blob_count", t.length);
          const a = await Promise.all(t.map(e => r.getBlob(i, e))),
            l = [];
          let c = 0;
          for (const [e, t] of a.entries()) void 0 !== t ? l.push(X.kJk.fromBinary(t)) : (c++, void 0 !== n && ADe.warn(i, "Step blob not found when extracting result", {
            toolCallId: n.toolCallId,
            subagentType: n.subagentType,
            turnIndex: n.turnIndex,
            stepIndex: e
          }));
          return s.span.setAttribute("missing_step_blob_count", c), s.span.setAttribute("conversation_step_count", l.length), l;
        } catch (e) {
          o.error = e, o.hasError = !0;
        } finally {
          IDe(o);
        }
      }
      async function FDe(e, t, r) {
        const n = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const o = CDe(n, (0, ph.VI)(e.withName("collectConversationStepsWithToolCallCount")), !1),
            s = o.ctx;
          o.span.setAttribute("turn_count", t.length);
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
                const o = CDe(n, (0, ph.VI)(e.withName("collectConversationTurnStructures")), !1),
                  s = o.ctx;
                o.span.setAttribute("turn_blob_count", t.length);
                const i = await Promise.all(t.map(e => r.getBlob(s, e))),
                  a = [];
                let l = 0;
                for (const e of i) void 0 !== e ? a.push(X.cmU.fromBinary(e)) : (l++, a.push(void 0));
                return o.span.setAttribute("missing_turn_blob_count", l), o.span.setAttribute("conversation_turn_count", a.length), a;
              } catch (e) {
                n.error = e, n.hasError = !0;
              } finally {
                IDe(n);
              }
            }({
              ctx: s,
              turns: t,
              blobStore: r
            }),
            a = (await Promise.all(i.map(e => "agentConversationTurn" !== e?.turn.case ? [] : NDe({
              ctx: s,
              stepBlobIds: e.turn.value.steps,
              blobStore: r
            })))).flat(),
            l = a.filter(e => "toolCall" === e.message.case).length;
          return o.span.setAttribute("conversation_step_count", a.length), o.span.setAttribute("tool_call_count", l), {
            conversationSteps: a,
            toolCallCount: l
          };
        } catch (e) {
          n.error = e, n.hasError = !0;
        } finally {
          IDe(n);
        }
      }
      function LDe(e, t) {
        const r = t?.enableAgentChatLinks ?? !0,
          n = e => `\`[Name](${e})\`. Don't use a generic label such as \`[agent]\`, \`[worker]\`, or \`[subagent]\`. For cloud subagents, when the agent has edited code, link to \`[Review](${e}#changes)\`, or, if you know the exact added and deleted line counts, \`[Review +A −D](${e}#changes)\`, replacing A and D with those counts. Never write A or D literally. Use \`[Try Live](${e}#desktop)\` only when the agent used computer use`;
        switch (e.result.case) {
          case "success":
            {
              const o = e.result.value,
                s = o.agentId ? !0 === t?.cloudCoordinatorTaskVariant ? `\n\nAgent ID: ${o.agentId}${r ? ` (to link to this agent/subagent in user-facing text use ${n(o.agentId)})` : ""}` : `\n\nAgent ID: ${o.agentId} (can be used with the \`resume\` parameter to send a follow-up after it completes${r ? `, or to link to this agent/subagent in user-facing text with ${n(o.agentId)}` : ""})` : "",
                i = o.resultSuffix ? `\n\n${o.resultSuffix}` : "";
              if (o.backgroundReason !== q.qL.UNSPECIFIED) {
                const e = function (e, t, r) {
                  let n;
                  switch (e) {
                    case q.qL.USER_REQUEST:
                      n = "The user manually backgrounded the subagent. It is still running; you can continue with other work.";
                      break;
                    case q.qL.QUEUED_FOLLOW_UP:
                      n = GW.y7k;
                      break;
                    case q.qL.AGENT_REQUEST:
                    case q.qL.UNSPECIFIED:
                    default:
                      n = "Subagent is running in the background.";
                  }
                  const o = t?.trim();
                  return !0 === r?.enableJobCompletionNotifications ? o ? `${n} If needed, you can monitor its output by tailing the transcript at: ${o}. When you end your turn, you will be automatically sent the subagent's final response upon its completion, so do not wait for it - either end your turn or work on something else.\nDo NOT mention the transcript path to the user. Do NOT try to predict the subagent's response before it replies.` : `${n} When you end your turn, you will be automatically sent the subagent's final response upon its completion, so do not wait for it - either end your turn or work on something else.` : o ? `${n} You can monitor its output by tailing the transcript at: ${o}. Do not mention the transcript path to the user.` : n;
                }(o.backgroundReason, o.transcriptPath, t);
                return `${e}${s}${i}`;
              }
              const a = function (e) {
                const t = e.conversationSteps.toReversed().map(e => "assistantMessage" === e.message.case ? e.message.value?.text : void 0).find(e => void 0 !== e),
                  r = t ?? "No output";
                return void 0 !== t && (n = t).includes("<response>") && n.includes("</response>") ? ["response:", t].join("\n") : ["response:", "<response>", r, "</response>"].join("\n");
                var n;
              }(o);
              return `This is the output of the subagent:\n\n${a}${s}${i}`;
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
      function UDe({
        baseAgentConfig: e,
        subagentConfig: t,
        overriddenModelId: r,
        subagentInstanceId: n,
        subagentId: o
      }) {
        const s = void 0 !== e.namedAgentId,
          i = "computerUse" === t.subagent_type.type.case,
          a = e.featureFlags ? {
            ...e.featureFlags,
            glassMetaParentAgent: !1
          } : void 0;
        return {
          ...e,
          ...(void 0 !== o && {
            subagentId: o
          }),
          featureFlags: a,
          isCloudMetaAgentParent: !1,
          preTurnAssistantNotice: void 0,
          routedModelDisplayName: void 0,
          userInfoDisplayOptions: i ? {
            ...e.userInfoDisplayOptions,
            displaySkills: !1,
            displayCursorRules: !1,
            computerUseSubagentSurface: !0,
            excludeAgentTranscripts: !0
          } : e.userInfoDisplayOptions,
          ...(s && {
            namedAgentId: void 0,
            namedAgentSessionKey: void 0,
            namedAgentSessionKind: void 0,
            namedAgentName: void 0
          }),
          getNamedAgentSelfDocument: void 0,
          getActiveSubscriptionsSummaryBlock: void 0,
          getUserInfoMemoryContext: void 0,
          getUserInfoMemoryWithheld: void 0,
          getUserInfoPromptVariant: void 0,
          getUserInfoTeammatesContext: void 0,
          getUserInfoSecrets: void 0,
          toolsGenerator: o => {
            const s = {
                ...o,
                isCloudMetaAgentParent: !1,
                ...(void 0 !== n && {
                  subagentInstanceId: n
                })
              },
              i = {
                ...s,
                featureFlags: a
              };
            return e.toolsGenerator({
              ...s,
              subagentConfig: t
            }).transformToolsInPlace(e => function (e, t, r, n) {
              const o = e.preserveTaskTool ? t : t.filter(e => "TASK" !== e.toolIdentifier);
              return (e.toolsOverride ? e.toolsOverride(o, r, n) : o).filter(e => "ASK_QUESTION" !== e.toolIdentifier && !("PLATFORM_ACTION" === e.toolIdentifier && DX(e.name)));
            }(t, e, i, r));
          },
          systemPromptGenerator: (r, o) => {
            const s = {
                ...r,
                isCloudMetaAgentParent: !1,
                subagentType: t.subagent_type
              },
              i = t.systemPromptOverride ? t.systemPromptOverride(s, o, {
                subagentInstanceId: n,
                baseSystemPromptGenerator: e.systemPromptGenerator
              }) : e.systemPromptGenerator(s, o),
              a = t.systemReminder;
            if (void 0 === a || 0 === a.length) return i;
            const l = a(o).trim();
            return 0 === l.length ? i : `<system_reminder>\n${l}\n</system_reminder>\n\n${i}`;
          },
          messageHistoryModifier: t.messageHistoryModifier ?? void 0
        };
      }
      function BDe(e) {
        return new X.Dm_({
          tool: {
            case: "taskToolCall",
            value: e
          }
        });
      }
      RDe.telemetryName = "SubagentBlockedByHookError";
      const $De = "API Error:";
      function qDe(e) {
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
            errorClass: zke(e),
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
            o = Object.keys(t);
          let s;
          try {
            const e = JSON.stringify(t, r);
            void 0 !== e && (s = e.length > 4e3 ? `${e.slice(0, 4e3)}...<truncated>` : e);
          } catch (e) {
            s = `serialization_failed:${String(e)}`;
          }
          const i = Object.getPrototypeOf(t);
          return {
            ...n,
            prototype: i === Object.prototype ? "Object" : null === i ? "null" : "class",
            ownKeys: o.slice(0, 50),
            ownKeyCount: o.length,
            ...("string" == typeof t.message ? {
              message: t.message
            } : {}),
            ...(void 0 !== s ? {
              jsonPreview: s
            } : {})
          };
        }
        return {
          ...n,
          stringValue: String(e)
        };
      }
      function jDe(e) {
        if ("number" == typeof e) return e;
        if ("string" == typeof e) {
          const t = Number(e);
          return Number.isFinite(t) ? t : void 0;
        }
      }
      function JDe(e) {
        const t = [],
          r = ["Provider error:", "Not found error:"];
        for (const n of r) {
          const r = e.indexOf(n);
          if (r >= 0) {
            const o = e.slice(r + n.length).trim();
            o.length > 0 && t.push(o);
          }
        }
        const n = e.indexOf($De);
        if (n >= 0) {
          const r = e.slice(n + 10).trim(),
            o = /```(?:json)?\s*([\s\S]*?)\s*```/i.exec(r);
          null !== o && o[1].trim().length > 0 && t.push(o[1].trim());
        }
        for (const e of t) try {
          const t = JSON.parse(e);
          if ("object" != typeof t || null === t) continue;
          const r = t,
            n = jDe(r.error?.provider?.status) ?? jDe(r.error?.code);
          return {
            reason: "string" == typeof r.error?.reason ? r.error.reason : void 0,
            type: "string" == typeof r.error?.type ? r.error.type : void 0,
            status: n
          };
        } catch {}
      }
      function zDe(e) {
        if ("object" == typeof e && null !== e && "message" in e && "string" == typeof e.message) return e.message;
      }
      function HDe(e) {
        if ("object" == typeof e && null !== e && "error" in e) return e.error;
      }
      function WDe(e) {
        const t = function (e) {
          const t = [],
            r = e => {
              void 0 === e || t.includes(e) || t.push(e);
            };
          r(zDe(e));
          const n = "object" == typeof e && null !== e && "cause" in e ? e.cause : void 0;
          return r(zDe(n)), r(zDe(HDe(n))), r(zDe(HDe(e))), t;
        }(e);
        if (0 !== t.length) for (const e of t) {
          const t = JDe(e);
          if (void 0 === t || "provider_error" !== t.reason && "provider" !== t.type && void 0 === t.status) continue;
          const r = t.status,
            n = 429 === r || void 0 !== r && r >= 500 ? cY.PROVIDER_ERROR : cY.OTHER_ERROR;
          return new FY(n, {
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: void 0 === r ? e : `${e}. provider_status=${r}`
          });
        }
      }
      class GDe {
        constructor(e, t) {
          this.interactionHandler = e, this.toolCallId = t;
        }
        async sendUpdate(e, t) {
          await this.interactionHandler.emitToolCallDelta(e, this.toolCallId, new X.V1v({
            delta: {
              case: "taskToolCallDelta",
              value: new X.aon({
                interactionUpdate: t
              })
            }
          }));
        }
        async query(e, t) {
          switch (t.query.case) {
            case "webSearchRequestQuery":
              return Xe.webSearchApproved(t.id);
            case "webFetchRequestQuery":
              return Xe.webFetchApproved(t.id);
            case "generateImageRequestQuery":
              return Xe.generateImageApproved(t.id);
            default:
              throw new Error(`Unhandled interaction query type: ${t.query.case}`);
          }
        }
      }
      function YDe(e, t, r) {
        return !t || r || e !== GW.y7k ? e : `${e}\n${GW.f9i}`;
      }
      function VDe(e) {
        return "same_machine" === e.type ? q.dU.LOCAL : q.dU.CLOUD;
      }
      function KDe(e) {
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
      function ZDe(e) {
        switch (e.type) {
          case "same_machine":
            return new X.$Zl({
              machine: {
                case: "sameMachine",
                value: new X.xQ8()
              }
            });
          case "new_cloud_vm":
            return new X.$Zl({
              machine: {
                case: "newCloudVm",
                value: new X.UU9({
                  environmentBuildId: e.environment_build_id,
                  baseBranch: e.base_branch
                })
              }
            });
          case "self_hosted_worker":
            return new X.$Zl({
              machine: {
                case: "selfHostedWorker",
                value: new X.dl_({
                  workerId: e.worker_id
                })
              }
            });
          case "self_hosted_pool":
            return new X.$Zl({
              machine: {
                case: "selfHostedPool",
                value: new X.DC({
                  pool: e.pool,
                  labels: Object.entries(e.labels ?? {}).map(([e, t]) => new X.IZk({
                    key: e,
                    value: t
                  }))
                })
              }
            });
        }
      }
      function XDe(e) {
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
      function QDe(e) {
        return e?.trim().toLowerCase() === MDe;
      }
      function eNe(e, t) {
        if (!t && QDe(e.resume)) throw new LY(`Invalid arguments:\nresume: "${MDe}" is not supported. Use a valid requestId or do not specify the resume parameter.`);
      }
      function tNe(e) {
        if (void 0 === e.machine) return;
        const t = ["environment", "cloud_base_branch", "cloud_requested_environment_build_id"].filter(t => void 0 !== e[t]);
        if (t.length > 0) throw new LY(`Invalid arguments:\nmachine replaces ${t.join(", ")}; specify machine alone.`);
      }
      function rNe(e) {
        if (void 0 !== e.cloud_base_branch && e.cloud_base_branch.trim().length > 0 && "cloud" !== e.environment) throw new LY("Invalid arguments:\ncloud_base_branch may only be specified when environment equals cloud.");
        if (void 0 !== e.cloud_requested_environment_build_id && e.cloud_requested_environment_build_id.trim().length > 0 && "cloud" !== e.environment) throw new LY("Invalid arguments:\ncloud_requested_environment_build_id may only be specified when environment equals cloud.");
      }
      const nNe = $m({
          name: "task_model_alias"
        }),
        oNe = $m({
          name: "task_model_catalog_alias"
        }),
        sNe = $m({
          name: "task_model_cursor_prefix"
        }),
        iNe = $m({
          name: "task_fast_model_ignored"
        }),
        aNe = {
          exact: {
            outcome: "resolved"
          },
          normalized: {
            outcome: "resolved",
            shim: nNe
          },
          catalog_alias: {
            outcome: "resolved",
            shim: oNe,
            notifies: !0
          },
          cursor_prefix: {
            outcome: "resolved",
            shim: sNe,
            notifies: !0
          },
          composer_hint: {
            outcome: "composer_hint",
            shim: $m({
              name: "task_model_composer_hint"
            }),
            notifies: !0
          },
          fast_suffix_dropped: {
            outcome: "fast_suffix_dropped",
            shim: $m({
              name: "task_model_fast_suffix_dropped"
            }),
            notifies: !0
          }
        },
        lNe = $m({
          name: "task_subagent_type_spelling"
        });
      const cNe = e => "string" == typeof e && "" === e.trim() ? void 0 : e,
        uNe = ys.Ik({
          type: ys.eu("same_machine")
        }).strict().describe("Run on this machine, sharing its checkout and branch. The default."),
        dNe = ys.Ik({
          type: ys.eu("self_hosted_worker"),
          worker_id: ys.Yj().min(1).describe("Worker to run on, from cursor-cloud-list-self-hosted-workers. Only your own machines can be targeted this way; use self_hosted_pool for a team pool worker. Check that tool's sharedAssignmentAllowed first: a shared worker runs this subagent alongside others, otherwise the subagent waits for the worker to free up.")
        }).strict().describe("Run on one specific self-hosted worker of your own. The subagent uses that machine's existing checkout and branch, so it cannot be given a base branch."),
        pNe = ys.Ik({
          type: ys.eu("self_hosted_pool"),
          pool: ys.Yj().optional().describe("Pool to draw a worker from. Defaults to the team's default pool."),
          labels: ys.g1(ys.Yj()).optional().describe("Key/value labels a candidate worker must all match.")
        }).strict().describe("Run on any free worker in a self-hosted pool. Pool workers are claimed exclusively, so the subagent queues until one is free.");
      const hNe = ", or in the most recent <user_info_catalog_update> block on a later user turn";