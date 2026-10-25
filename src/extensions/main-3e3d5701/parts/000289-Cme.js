async function Cme(e) {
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
              summary: d,
              errorMessage: p,
              loopCount: m,
              task: h,
              description: f,
              parentCtx: g,
              enableExecuteHookExec: y,
              configuredSteps: w
            } = e,
            v = bme(t, (0, Ju.VI)(g.withName("agent.lifecycleHook.subagentStop")), !1).ctx,
            _ = await async function (e) {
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
                w = tz(y, "subagentStop");
              if (!w) return {};
              const {
                  conversationId: v,
                  generationId: _
                } = rz(t, g),
                b = a ?? v;
              zG.info(t, "subagentStop hook firing", {
                subagentId: r,
                subagentType: n,
                toolCallId: g.toolCallId,
                status: s
              });
              const S = performance.now();
              try {
                const e = new FG.Mq({
                    request: new FG.Kw({
                      request: {
                        case: "subagentStop",
                        value: new UG.ty({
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
                          ...QG(g, y),
                          loopCount: m,
                          task: h,
                          description: f
                        })
                      }
                    })
                  }),
                  a = await w.execute(t, e),
                  k = Math.round(performance.now() - S);
                if ("subagentStop" !== a.response?.response.case) return zG.warn(t, "subagentStop hook returned unexpected response", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: g.toolCallId,
                  responseCase: a.response?.response.case,
                  durationMs: k
                }), VG(t, k, "subagentStop", "failure"), Ep(t).trackHookExecuted(t, {
                  hookStep: "subagentStop",
                  hookSource: "remote",
                  hookType: "subagentStop",
                  status: "failed",
                  latencyMs: k,
                  failClosed: !1
                }), {};
                const x = a.response.response.value;
                return VG(t, k, "subagentStop", "success"), Ep(t).trackHookExecuted(t, {
                  hookStep: "subagentStop",
                  hookSource: "remote",
                  hookType: "subagentStop",
                  status: "success",
                  latencyMs: k,
                  failClosed: !1
                }), zG.info(t, "subagentStop hook completed", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: g.toolCallId,
                  status: s,
                  durationMs: k,
                  hasFollowupMessage: !!x.followupMessage
                }), {
                  followupMessage: x.followupMessage?.trim()
                };
              } catch (e) {
                const r = Math.round(performance.now() - S);
                throw VG(t, r, "subagentStop", "failure"), Ep(t).trackHookExecuted(t, {
                  hookStep: "subagentStop",
                  hookSource: "remote",
                  hookType: "subagentStop",
                  status: YG(e) ? "timeout" : "failed",
                  latencyMs: r,
                  failClosed: !1,
                  timedOut: YG(e)
                }), e;
              }
            }({
              ctx: v,
              subagentId: s,
              subagentType: o,
              status: a,
              durationMs: c,
              summary: d,
              messageCount: l,
              toolCallCount: u,
              errorMessage: p,
              loopCount: m,
              task: h,
              description: f,
              requestContext: {
                toolCallId: n,
                model: i
              },
              options: {
                resourceAccessor: r,
                enableExecuteHookExec: y,
                configuredSteps: w
              }
            });
          return "completed" === a ? _.followupMessage : void 0;
        } catch (e) {
          t.error = e, t.hasError = !0;
        } finally {
          Sme(t);
        }
      }
      async function Pme({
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
          const o = bme(s, (0, Ju.VI)(e.withName("collectConversationStepsFromStepBlobIds")), !1),
            i = o.ctx;
          o.span.setAttribute("step_blob_count", t.length);
          const a = await Promise.all(t.map(e => r.getBlob(i, e))),
            c = [];
          let l = 0;
          for (const [e, t] of a.entries()) void 0 !== t ? c.push(L.kJk.fromBinary(t)) : (l++, void 0 !== n && kme.warn(i, "Step blob not found when extracting result", {
            toolCallId: n.toolCallId,
            subagentType: n.subagentType,
            turnIndex: n.turnIndex,
            stepIndex: e
          }));
          return o.span.setAttribute("missing_step_blob_count", l), o.span.setAttribute("conversation_step_count", c.length), c;
        } catch (e) {
          s.error = e, s.hasError = !0;
        } finally {
          Sme(s);
        }
      }
      async function Ame(e, t, r) {
        const n = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const s = bme(n, (0, Ju.VI)(e.withName("collectConversationStepsWithToolCallCount")), !1),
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
                const s = bme(n, (0, Ju.VI)(e.withName("collectConversationTurnStructures")), !1),
                  o = s.ctx;
                s.span.setAttribute("turn_blob_count", t.length);
                const i = await Promise.all(t.map(e => r.getBlob(o, e))),
                  a = [];
                let c = 0;
                for (const e of i) void 0 !== e ? a.push(L.cmU.fromBinary(e)) : (c++, a.push(void 0));
                return s.span.setAttribute("missing_turn_blob_count", c), s.span.setAttribute("conversation_turn_count", a.length), a;
              } catch (e) {
                n.error = e, n.hasError = !0;
              } finally {
                Sme(n);
              }
            }({
              ctx: o,
              turns: t,
              blobStore: r
            }),
            a = (await Promise.all(i.map(e => "agentConversationTurn" !== e?.turn.case ? [] : Pme({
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
          Sme(n);
        }
      }
      function Rme(e, t) {
        const r = t?.enableAgentChatLinks ?? !0,
          n = e => `\`[Name](${e})\`. Don't use a generic label such as \`[agent]\`, \`[worker]\`, or \`[subagent]\`. For cloud subagents, when the agent has edited code, link to \`[Review](${e}#changes)\`, or, if you know the exact added and deleted line counts, \`[Review +A −D](${e}#changes)\`, replacing A and D with those counts. Never write A or D literally. Use \`[Try Live](${e}#desktop)\` only when the agent used computer use`;
        switch (e.result.case) {
          case "success":
            {
              const s = e.result.value,
                o = s.agentId ? !0 === t?.cloudCoordinatorTaskVariant ? `\n\nAgent ID: ${s.agentId}${r ? ` (to link to this agent/subagent in user-facing text use ${n(s.agentId)})` : ""}` : `\n\nAgent ID: ${s.agentId} (can be used with the \`resume\` parameter to send a follow-up after it completes${r ? `, or to link to this agent/subagent in user-facing text with ${n(s.agentId)}` : ""})` : "",
                i = s.resultSuffix ? `\n\n${s.resultSuffix}` : "";
              if (s.backgroundReason !== CR.qL.UNSPECIFIED) {
                const e = function (e, t, r) {
                  let n;
                  switch (e) {
                    case CR.qL.USER_REQUEST:
                      n = "The user manually backgrounded the subagent. It is still running; you can continue with other work.";
                      break;
                    case CR.qL.QUEUED_FOLLOW_UP:
                      n = DG.y7k;
                      break;
                    case CR.qL.AGENT_REQUEST:
                    case CR.qL.UNSPECIFIED:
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
      function Mme({
        baseAgentConfig: e,
        subagentConfig: t,
        overriddenModelId: r,
        subagentInstanceId: n,
        subagentId: s
      }) {
        const o = void 0 !== e.namedAgentId,
          i = "computerUse" === t.subagent_type.type.case,
          a = e.featureFlags ? {
            ...e.featureFlags,
            glassMetaParentAgent: !1
          } : void 0;
        return {
          ...e,
          ...(void 0 !== s && {
            subagentId: s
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
          ...(o && {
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
          toolsGenerator: s => {
            const o = {
                ...s,
                isCloudMetaAgentParent: !1,
                ...(void 0 !== n && {
                  subagentInstanceId: n
                })
              },
              i = {
                ...o,
                featureFlags: a
              };
            return e.toolsGenerator({
              ...o,
              subagentConfig: t
            }).transformToolsInPlace(e => function (e, t, r, n) {
              const s = e.preserveTaskTool ? t : t.filter(e => "TASK" !== e.toolIdentifier);
              return (e.toolsOverride ? e.toolsOverride(s, r, n) : s).filter(e => "ASK_QUESTION" !== e.toolIdentifier && !("PLATFORM_ACTION" === e.toolIdentifier && bV(e.name)));
            }(t, e, i, r));
          },
          systemPromptGenerator: (r, s) => {
            const o = {
                ...r,
                isCloudMetaAgentParent: !1,
                subagentType: t.subagent_type
              },
              i = t.systemPromptOverride ? t.systemPromptOverride(o, s, {
                subagentInstanceId: n,
                baseSystemPromptGenerator: e.systemPromptGenerator
              }) : e.systemPromptGenerator(o, s),
              a = t.systemReminder;
            if (void 0 === a || 0 === a.length) return i;
            const c = a(s).trim();
            return 0 === c.length ? i : `<system_reminder>\n${c}\n</system_reminder>\n\n${i}`;
          },
          messageHistoryModifier: t.messageHistoryModifier ?? void 0
        };
      }
      function Jme(e) {
        return new L.Dm_({
          tool: {
            case: "taskToolCall",
            value: e
          }
        });
      }
      Ime.telemetryName = "SubagentBlockedByHookError";
      const Ome = "API Error:";
      function Bme(e) {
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
            errorClass: Rne(e),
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
      function Dme(e) {
        if ("number" == typeof e) return e;
        if ("string" == typeof e) {
          const t = Number(e);
          return Number.isFinite(t) ? t : void 0;
        }
      }
      function qme(e) {
        const t = [],
          r = ["Provider error:", "Not found error:"];
        for (const n of r) {
          const r = e.indexOf(n);
          if (r >= 0) {
            const s = e.slice(r + n.length).trim();
            s.length > 0 && t.push(s);
          }
        }
        const n = e.indexOf(Ome);
        if (n >= 0) {
          const r = e.slice(n + 10).trim(),
            s = /```(?:json)?\s*([\s\S]*?)\s*```/i.exec(r);
          null !== s && s[1].trim().length > 0 && t.push(s[1].trim());
        }
        for (const e of t) try {
          const t = JSON.parse(e);
          if ("object" != typeof t || null === t) continue;
          const r = t,
            n = Dme(r.error?.provider?.status) ?? Dme(r.error?.code);
          return {
            reason: "string" == typeof r.error?.reason ? r.error.reason : void 0,
            type: "string" == typeof r.error?.type ? r.error.type : void 0,
            status: n
          };
        } catch {}
      }
      function Nme(e) {
        if ("object" == typeof e && null !== e && "message" in e && "string" == typeof e.message) return e.message;
      }
      function Fme(e) {
        if ("object" == typeof e && null !== e && "error" in e) return e.error;
      }
      function Ume(e) {
        const t = function (e) {
          const t = [],
            r = e => {
              void 0 === e || t.includes(e) || t.push(e);
            };
          r(Nme(e));
          const n = "object" == typeof e && null !== e && "cause" in e ? e.cause : void 0;
          return r(Nme(n)), r(Nme(Fme(n))), r(Nme(Fme(e))), t;
        }(e);
        if (0 !== t.length) for (const e of t) {
          const t = qme(e);
          if (void 0 === t || "provider_error" !== t.reason && "provider" !== t.type && void 0 === t.status) continue;
          const r = t.status,
            n = 429 === r || void 0 !== r && r >= 500 ? Ez.PROVIDER_ERROR : Ez.OTHER_ERROR;
          return new Xz(n, {
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: void 0 === r ? e : `${e}. provider_status=${r}`
          });
        }
      }
      class Lme {
        constructor(e, t) {
          this.interactionHandler = e, this.toolCallId = t;
        }
        async sendUpdate(e, t) {
          await this.interactionHandler.emitToolCallDelta(e, this.toolCallId, new L.V1v({
            delta: {
              case: "taskToolCallDelta",
              value: new L.aon({
                interactionUpdate: t
              })
            }
          }));
        }
        async query(e, t) {
          switch (t.query.case) {
            case "webSearchRequestQuery":
              return Z.webSearchApproved(t.id);
            case "webFetchRequestQuery":
              return Z.webFetchApproved(t.id);
            case "generateImageRequestQuery":
              return Z.generateImageApproved(t.id);
            default:
              throw new Error(`Unhandled interaction query type: ${t.query.case}`);
          }
        }
      }
      function $me(e, t, r) {
        return !t || r || e !== DG.y7k ? e : `${e}\n${DG.f9i}`;
      }
      function jme(e) {
        return "same_machine" === e.type ? CR.dU.LOCAL : CR.dU.CLOUD;
      }
      function Gme(e) {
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
      function zme(e) {
        switch (e.type) {
          case "same_machine":
            return new L.$Zl({
              machine: {
                case: "sameMachine",
                value: new L.xQ8()
              }
            });
          case "new_cloud_vm":
            return new L.$Zl({
              machine: {
                case: "newCloudVm",
                value: new L.UU9({
                  environmentBuildId: e.environment_build_id,
                  baseBranch: e.base_branch
                })
              }
            });
          case "self_hosted_worker":
            return new L.$Zl({
              machine: {
                case: "selfHostedWorker",
                value: new L.dl_({
                  workerId: e.worker_id
                })
              }
            });
          case "self_hosted_pool":
            return new L.$Zl({
              machine: {
                case: "selfHostedPool",
                value: new L.DC({
                  pool: e.pool,
                  labels: Object.entries(e.labels ?? {}).map(([e, t]) => new L.IZk({
                    key: e,
                    value: t
                  }))
                })
              }
            });
        }
      }
      function Wme(e) {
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
      function Hme(e) {
        return e?.trim().toLowerCase() === Eme;
      }
      function Kme(e, t) {
        if (!t && Hme(e.resume)) throw new Zz(`Invalid arguments:\nresume: "${Eme}" is not supported. Use a valid requestId or do not specify the resume parameter.`);
      }
      function Vme(e) {
        if (void 0 === e.machine) return;
        const t = ["environment", "cloud_base_branch", "cloud_requested_environment_build_id"].filter(t => void 0 !== e[t]);
        if (t.length > 0) throw new Zz(`Invalid arguments:\nmachine replaces ${t.join(", ")}; specify machine alone.`);
      }
      function Yme(e) {
        if (void 0 !== e.cloud_base_branch && e.cloud_base_branch.trim().length > 0 && "cloud" !== e.environment) throw new Zz("Invalid arguments:\ncloud_base_branch may only be specified when environment equals cloud.");
        if (void 0 !== e.cloud_requested_environment_build_id && e.cloud_requested_environment_build_id.trim().length > 0 && "cloud" !== e.environment) throw new Zz("Invalid arguments:\ncloud_requested_environment_build_id may only be specified when environment equals cloud.");
      }
      const Qme = ap({
          name: "task_model_alias"
        }),
        Xme = ap({
          name: "task_model_catalog_alias"
        }),
        Zme = ap({
          name: "task_model_cursor_prefix"
        }),
        ehe = ap({
          name: "task_fast_model_ignored"
        }),
        the = {
          exact: {
            outcome: "resolved"
          },
          normalized: {
            outcome: "resolved",
            shim: Qme
          },
          catalog_alias: {
            outcome: "resolved",
            shim: Xme,
            notifies: !0
          },
          cursor_prefix: {
            outcome: "resolved",
            shim: Zme,
            notifies: !0
          },
          composer_hint: {
            outcome: "composer_hint",
            shim: ap({
              name: "task_model_composer_hint"
            }),
            notifies: !0
          },
          fast_suffix_dropped: {
            outcome: "fast_suffix_dropped",
            shim: ap({
              name: "task_model_fast_suffix_dropped"
            }),
            notifies: !0
          }
        },
        rhe = ap({
          name: "task_subagent_type_spelling"
        });
      const nhe = e => "string" == typeof e && "" === e.trim() ? void 0 : e,
        she = ys.Ik({
          type: ys.eu("same_machine")
        }).strict().describe("Run on this machine, sharing its checkout and branch. The default."),
        ohe = ys.Ik({
          type: ys.eu("self_hosted_worker"),
          worker_id: ys.Yj().min(1).describe("Worker to run on, from cursor-cloud-list-self-hosted-workers. Only your own machines can be targeted this way; use self_hosted_pool for a team pool worker. Check that tool's sharedAssignmentAllowed first: a shared worker runs this subagent alongside others, otherwise the subagent waits for the worker to free up.")
        }).strict().describe("Run on one specific self-hosted worker of your own. The subagent uses that machine's existing checkout and branch, so it cannot be given a base branch."),
        ihe = ys.Ik({
          type: ys.eu("self_hosted_pool"),
          pool: ys.Yj().optional().describe("Pool to draw a worker from. Defaults to the team's default pool."),
          labels: ys.g1(ys.Yj()).optional().describe("Key/value labels a candidate worker must all match.")
        }).strict().describe("Run on any free worker in a self-hosted pool. Pool workers are claimed exclusively, so the subagent queues until one is free.");
      const ahe = ", or in the most recent <user_info_catalog_update> block on a later user turn";