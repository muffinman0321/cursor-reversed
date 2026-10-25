class rRe extends tMe {
        constructor() {
          super(...arguments), this.actionClass = "BackgroundTaskCompletionActionHandler", this.emptyResponseRetryAction = "ok_background_task_completion_action";
        }
        async prepareFollowupTurn(e, t, r, n, o, s) {
          const i = Yj(t, Zt.UNSAFE_ALWAYS_ALLOWED);
          await n.ensureSubagentStatesLoaded(e);
          for (const t of i.completions) n.recordSubagentRunCompletion(t), XMe(e, t);
          const a = !0 === this.config.featureFlags?.glassMetaParentAgent;
          if (this.config.featureFlags?.disableBackgroundTaskFollowUp && !a) return ZMe(e, "skipped_disabled", GMe(i.completions), {
            is_meta_parent: a,
            task_ids: eRe(i.completions)
          }), {
            kind: "skip",
            ctx: e,
            state: await n.computeNewStructure(e)
          };
          const l = i.completions.filter(e => !e.recordOnly);
          if (0 === l.length && i.completions.length > 0) return ZMe(e, "skipped_record_only", GMe(i.completions), {
            is_meta_parent: a,
            task_ids: eRe(i.completions)
          }), {
            kind: "record_only",
            ctx: e,
            state: await n.computeNewStructure(e)
          };
          const c = this.config.featureFlags?.enableBackgroundTaskProgress ? l : l.filter(e => !YMe(e)),
            u = GMe(c);
          if (0 === c.length) return ZMe(e, "skipped_empty", u, {
            is_meta_parent: a,
            task_ids: eRe(i.completions)
          }), {
            kind: "skip",
            ctx: e,
            state: await n.computeNewStructure(e)
          };
          await kke(e, n, s);
          const d = n.turns.at(-1);
          let p;
          if (d) {
            const t = await d.get(e);
            t instanceof lke && (p = await t.userMessage.get(e));
          }
          const {
              requestContext: h,
              provenance: m
            } = await qwe({
              parentCtx: e,
              maybeRequestContext: t.requestContext ? KD(t.requestContext, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: uwe(this.config)
            }),
            f = this.mergeRequestContextTools(o, h.tools),
            g = h.repositoryInfo,
            y = n.mode ?? p?.mode ?? X.xyI.AGENT,
            v = !1 !== this.config.featureFlags?.enableAgentChatLinks,
            w = this.config.agentType === $X.IDE || !0 === this.config.useLocalAgentPrompting,
            b = {
              timeZone: h.env?.timeZone,
              mockNow: h.env?.devMockPromptTime?.toDate(),
              includeTimestamp: !0 === this.config.featureFlags?.userMessageTimestamps && !n.isDsv3(),
              parentModelInfo: this.config.modelInfo,
              enableAgentChatLinks: v,
              includeCloudSubagentViewLinks: w,
              workerFileLinks: v && !0 === this.config.featureFlags?.projectCoordinatorWorkerFileLinks
            };
          n.isRootProjectConversation || (n.isRootProjectConversation = (await k2(e, n)).isRootProject);
          const _ = XV(n),
            S = !a && n.isRootProjectConversation,
            x = S ? void 0 : SMe(c, b),
            k = i.systemReminder?.trim(),
            T = c.map((e, t) => {
              const r = t === c.length - 1,
                o = a ? function (e, t) {
                  return `${t.includeTimestamp ? Kxe(t.timeZone, t.mockNow) : ""}<system_reminder>\nDo not reiterate or repeat the contents of this agent notification to the user unless asked to do so.\n\nFollow your instructions for Handling subagent notifications.\n</system_reminder>\n\n${e.map(e => {
                    const t = kme(e.detail ?? e.outputPath ?? e.title ?? "No result was provided."),
                      r = kMe(e.status),
                      n = e.title ? `title: ${bme(e.title)}\n` : "";
                    switch (e.status) {
                      case X.uHL.SUCCESS:
                      case X.uHL.ERROR:
                      case X.uHL.ABORTED:
                      case X.uHL.UNSPECIFIED:
                        return `${Sme}\nagent_id: ${bme(e.taskId)}\nstatus: ${r}\n${n}response:\n${t}\n${xme}`;
                      default:
                        return e.status;
                    }
                  }).join("\n\n")}`;
                }([e], b) : S ? function (e, t, r) {
                  return `${r.includeTimestamp ? Kxe(r.timeZone, r.mockNow) : ""}${oK(GV(zMe, {
                    completion: e,
                    batch: t,
                    opts: r
                  }))}`;
                }(e, r ? c : void 0, b) : function (e, t) {
                  return `${t.includeTimestamp ? Kxe(t.timeZone, t.mockNow) : ""}${oK(GV(TMe, {
                    completions: e
                  }))}`;
                }([e], b),
                s = r && void 0 !== x ? `${o}\n${x}` : o,
                i = r && void 0 !== k && "" !== k ? k : void 0,
                l = (0, Ah.randomUUID)(),
                u = _ ? Sxe(l) : void 0;
              return {
                completionMessage: s,
                promptBody: void 0 === u ? o : `${u}\n${o}`,
                promptAcknowledgementQuery: r ? x : void 0,
                systemReminder: i,
                completionMetadata: QMe([e]),
                completionThreadId: tRe([e], n),
                messageId: l
              };
            });
          ZMe(e, "ran_followup", u, {
            is_meta_parent: a,
            has_source_user_message: void 0 !== p,
            task_ids: eRe(c)
          });
          const E = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: n,
              agentSessionId: this.config.agentSessionId,
              mcpTools: f,
              repositoryInfos: g,
              blobStore: n.getBlobStore(),
              mode: n.resolveStepMode({
                mode: y
              }),
              loggingContext: e,
              requestContext: h,
              fileOperationLockManager: new dke(),
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            C = E.getTool("GET_PR_CODE_TOUR")?.name,
            I = {
              ...$me(E),
              ...(void 0 !== C ? {
                prCodeTourToolName: C
              } : {})
            };
          let A;
          for (const {
            completionMessage: t,
            promptBody: o,
            promptAcknowledgementQuery: s,
            systemReminder: i,
            completionMetadata: a,
            completionThreadId: l,
            messageId: c
          } of T) {
            const u = new X.RGk({
              text: t,
              messageId: c,
              selectedContext: p?.selectedContext ? fF(p.selectedContext, Zt.UNSAFE_ALWAYS_ALLOWED) : new ee.xv(),
              mode: y,
              isSimulatedMsg: !0,
              simulatedMsgReason: X.c_h.BACKGROUND_TASK_COMPLETION,
              ...(void 0 !== a && {
                simulatedMessageMetadata: a
              }),
              ...(void 0 !== i && {
                subagentSystemReminder: i
              })
            });
            cke(u), void 0 !== l && l.length > 0 && (u.threadId = l), await this.interactionListener.sendUpdate(e, wW(je.userMessageAppended(u), n.getPrivacyMode()));
            const {
              turn: d,
              systemReminder: m
            } = await n.createBackgroundTaskCompletionTurn(e, u, h, this.config, this.resourceAccessor, I);
            A = d, r.appendMessages(Nr([{
              role: "user",
              content: _Me({
                promptBody: o,
                systemReminderBlocks: [...(void 0 !== i ? [`<system_reminder>\n${i}\n</system_reminder>`] : []), ...(void 0 !== m ? [m] : [])],
                acknowledgementQuery: s
              })
            }], n.getPrivacyMode()));
          }
          return void 0 === A ? {
            kind: "skip",
            ctx: e,
            state: await n.computeNewStructure(e)
          } : {
            kind: "ready",
            ctx: e,
            latestTurn: A,
            mergedMcpTools: f,
            repositoryInfos: g,
            requestContext: h,
            requestContextProvenance: m
          };
        }
        async handle(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = rMe(i, (0, ph.VI)(e.withName("handleBackgroundTaskCompletionAction")), !1),
              l = await this.prepareFollowupTurn(a.ctx, t, r, n, o, s);
            return "ready" === l.kind && (await this.runTurnLoop(l.ctx, r, n, l.latestTurn, this.config.toolsGenerator, l.mergedMcpTools, l.repositoryInfos, l.requestContext, s)), await n.computeNewStructure(l.ctx);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            nMe(i);
          }
        }
        async handleSingleStep(e, t, r, n, o, s) {
          const i = Yj(t, Zt.UNSAFE_ALWAYS_ALLOWED);
          await n.ensureSubagentStatesLoaded(e);
          for (const t of i.completions) n.recordSubagentRunCompletion(t), XMe(e, t);
          return {
            state: await n.computeNewStructure(e),
            hasToolCall: !1
          };
        }
        async handleModelStep(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = rMe(i, (0, ph.VI)(e.withName("handleBackgroundTaskCompletionModelStep")), !1),
              l = await this.prepareFollowupTurn(a.ctx, t, r, n, o, s);
            if ("record_only" === l.kind) return {
              state: l.state,
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: [],
                stateOnlyStep: !0
              }
            };
            if ("skip" === l.kind) return {
              state: l.state,
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: []
              }
            };
            const {
              toolCallDescriptors: c,
              splitStepData: u
            } = await this.runModelStep(l.ctx, r, n, l.latestTurn, this.config.toolsGenerator, l.mergedMcpTools, l.repositoryInfos, l.requestContext, s);
            return {
              state: await n.computeNewStructure(l.ctx),
              toolCallDescriptors: c,
              splitStepData: {
                ...u,
                requestContextProvenance: l.requestContextProvenance
              }
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            nMe(i);
          }
        }
      }
      var nRe = function (e, t, r) {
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
        oRe = function (e) {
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
      const sRe = (0, dt.h)("@anysphere/agent"),
        iRe = (0, et.v5)("openai_compaction.input_token", {
          description: "Input tokens consumed during OpenAI compaction"
        }),
        aRe = (0, et.v5)("openai_compaction.output_token", {
          description: "Output tokens generated during OpenAI compaction"
        }),
        lRe = (0, et.v5)("openai_compaction.cache_read_token", {
          description: "Cache read tokens during OpenAI compaction"
        }),
        cRe = (0, et.v5)("openai_compaction.cache_write_token", {
          description: "Cache write tokens during OpenAI compaction"
        }),
        uRe = (0, et.v5)("openai_compaction.time_taken_ms", {
          description: "Time taken for OpenAI compaction in milliseconds"
        }),
        dRe = (0, et.Pu)("openai_compaction.status", {
          description: "Count of OpenAI compaction attempts and their outcomes",
          labelNames: ["outcome", "errorKind"]
        });
      function pRe(e) {
        return "generalized" === e ? "You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.\n\nInclude:\n- Current progress and key decisions made, and their reasons\n- Important context, and especially the user's corrections, constraints and preferences\n- Names of relevant skills that were followed\n- What remains to be done (clear next steps)\n- Any critical data, examples, or references needed to continue\n\nBe concise, structured, and focused on helping the next LLM seamlessly continue the work.\nDo not make any tool calls." : "You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.\n\nInclude:\n- Current progress and key decisions made\n- Important context, constraints, or user preferences\n- What remains to be done (clear next steps)\n- Any critical data, examples, or references needed to continue\n\nBe concise, structured, and focused on helping the next LLM seamlessly continue the work.\nDo not make any tool calls.";
      }
      class hRe {
        constructor(e, t, r, n, o, s, i = {}) {
          this.promptSession = e, this.stateHandler = t, this.interactionListener = r, this.tools = n, this.extraT = o, this.modelId = s;
          const {
            deliveryTail: a,
            promptVariant: l,
            ...c
          } = i;
          this.retryOptions = c, this.deliveryTail = a, this.compactionPrompt = pRe(l);
        }
        getModelId() {
          return this.modelId;
        }
        getMetricsModelLabel() {
          return this.modelId;
        }
        partitionMessages(e, t) {
          const {
              systemMessage: r,
              userInfoMessage: n,
              messagesForSummarization: o
            } = gp(e),
            s = wp(o),
            i = function (e, t) {
              const r = e.filter(fRe).map(gRe).filter(e => void 0 !== e),
                n = [];
              let o = t;
              for (let e = r.length - 1; e >= 0 && o > 0; e--) {
                const t = r[e],
                  s = Math.ceil(mRe(t) / 4);
                if (!(s <= o)) break;
                n.push(t), o -= s;
              }
              return n.reverse(), n;
            }(o, 1e4);
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: o,
            preservedTailMessages: i,
            trailingMessages: DV(e, t, this.deliveryTail),
            skillBlocks: s
          };
        }
        async generateSummary(e, t, r) {
          if (!t.systemMessage) throw new Error("Expected system message in conversation");
          const n = t.preservedTailMessages.at(-1) ?? t.userInfoMessage ?? t.systemMessage;
          sRe.info(e, "[openai-compaction] generating summary via compaction prompt", {
            preservedUserMessageCount: t.preservedTailMessages.length
          });
          const o = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: Sr(this.compactionPrompt),
              providerOptions: Ip
            }],
            {
              assistantMessage: s,
              inputTokens: i,
              outputTokens: a,
              cacheReadTokens: l,
              cacheWriteTokens: c
            } = await OV(e, this.promptSession, this.stateHandler, this.interactionListener, o.map(e => Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          iRe.histogram(e, i), aRe.histogram(e, a), lRe.histogram(e, l), cRe.histogram(e, c);
          return {
            text: Df(Or(s, this.stateHandler.getPrivacyMode())).unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
            inputTokens: i,
            outputTokens: a
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = Ld("openai-compaction", r),
            o = `${$d("openai-compaction", n)}${Bd("openai-compaction", n)}\n\nAnother language model started to solve this problem and produced a summary of its thinking process. The workspace and transcript reflects changes made by the previous model — use your tools to inspect the current state of files, terminals, and other resources. Build on the work that has already been done and avoid duplicating work. Here is the summary produced by the other language model, use the information in this summary to assist with your own analysis:\n${e.text}`;
          return {
            message: Or({
              role: "user",
              content: o,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, (t.preservedTailMessages.at(-1) ?? t.userInfoMessage ?? t.systemMessage)._privacyMode ?? this.stateHandler.getPrivacyMode()),
            summaryTextLength: o.length
          };
        }
        assembleFinalMessages(e, t) {
          if (!e.systemMessage) throw new Error("Expected system message in conversation");
          return [e.systemMessage, ...(e.userInfoMessage ? [e.userInfoMessage] : []), ...e.preservedTailMessages, t];
        }
        async summarize(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = nRe(n, (0, ph.VI)(e.withName("OpenAICompactionHandler.summarize")), !1).ctx,
              s = performance.now();
            sRe.info(o, "[openai-compaction] summarize starting", {
              messageCount: t.length,
              modelId: this.modelId
            });
            try {
              const e = await ap(this, o, t, r),
                n = br(e.rawSummary.text, Vt.CODE, "compaction-summary", this.stateHandler.getPrivacyMode());
              return sRe.info(o, "[openai-compaction] summarize completed", {
                summaryTextLength: e.rawSummary.text.length,
                fullReplacementMessagesCount: e.fullReplacementMessages.length,
                messagesActuallySummarizedCount: e.messagesActuallySummarized.length
              }), dRe.increment(o, 1, {
                outcome: "success",
                errorKind: "Ok"
              }), {
                ...e,
                summary: {
                  summary: n
                },
                onPersisted: () => {
                  this.stateHandler.incrementSelfSummaryCount();
                }
              };
            } catch (e) {
              const t = rp(e, {
                transientRetryDelayMs: 0
              }).errorType;
              throw dRe.increment(o, 1, {
                outcome: "failed",
                errorKind: t
              }), e;
            } finally {
              uRe.histogram(o, performance.now() - s);
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            oRe(n);
          }
        }
      }
      function mRe(e) {
        const t = e.content;
        return wr(t) ? t.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED).length : Array.isArray(t) ? t.reduce((e, t) => "text" === t.type ? e + t.text.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED).length : e, 0) : 0;
      }
      function fRe(e) {
        return "user" === e.role && !function (e) {
          return !0 === e.providerOptions?.cursor?.isSummary;
        }(e);
      }
      function gRe(e) {
        const t = function (e) {
          const t = e.content;
          return wr(t) ? t.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED) : Array.isArray(t) ? t.map(e => "text" === e.type ? e.text.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED) : "").join("") : "";
        }(e);
        if (fp(e)) return {
          ...e,
          content: Sr(lxe(t) ?? t)
        };
        if (WMe(t)) return;
        const r = function (e) {
          const t = e.match(/<user_query>[\s\S]*?<\/user_query>/g);
          if (null === t) return;
          const r = t.join("\n\n").trim();
          return r.length > 0 ? r : void 0;
        }(t);
        return void 0 !== r ? {
          ...e,
          content: Sr(r)
        } : void 0;
      }
      function yRe(e) {
        return `You are a conversation compactor. Your job is to read the full execution history of an AI coding agent and produce a detailed summary that captures everything needed to continue the work seamlessly. You have NO tools available — respond with text only.\n\n${"generalized" === e ? "Your task is to produce a faithful, concise summary of the conversation so far so that a successor assistant can continue the work seamlessly after the earlier turns are discarded. The successor will see the user's original query plus this summary. Capture what is needed to continue — the user's explicit requests and especially corrections, constraints and preferences, your most recent actions, key decisions and their reasons, names of relevant skills that were followed, key technical details, files/artifacts and specifics, commands, and configuration — but be economical: prefer tight prose and short references over long verbatim dumps, and do not pad. A focused summary that fits is far more useful than an exhaustive one that gets cut off, so aim for at most a few thousand words.\n\nCRITICAL: If earlier turns include a prior compaction summary (marked with <conversation_summary> tags or a \"This session is being continued\" preamble), treat it as authoritative for the early history and carry its still-relevant information forward into your new summary so nothing important is lost across successive compactions.\n\nThink through the conversation in your private reasoning before writing; do NOT emit a separate analysis block. Output the final summary inside a single <summary>...</summary> block, organized into the following numbered sections. Include every section heading even if a section is empty (write \"None\" in that case):\n\n1. Primary Request and Intent: All of the user's explicit requests and their underlying intent, in detail. Preserve nuance and especially any corrections, constraints, scope boundaries, or stated preferences.\n2. Key Technical Concepts: All important technologies, languages, frameworks, libraries, tools, and patterns discussed or relied upon.\n3. Files and Artifacts: Every file or artifact examined, created, or modified. For each, give the full path, why it matters, and the relevant specifics — include full snippets of anything you wrote or changed (with the most recent edits in full), not just descriptions.\n4. Issues and Fixes: Every issue, failed command, or test/build failure encountered, the root cause, and exactly how it was fixed. Note any fix that came from user feedback verbatim.\n5. Problem Solving: Problems already solved and any in-progress diagnosis or troubleshooting, including hypotheses still being evaluated.\n6. All User Messages: List ALL messages from the user that are not tool results, in order. These are critical for understanding intent and how it evolved. IMPORTANT: Do NOT include this summarization instruction itself — it is a system-generated compaction prompt, not a real user message.\n7. Pending Tasks: Tasks the user has explicitly asked for that are not yet complete. Do not invent tasks the user never requested.\n8. Current Work: Precisely what you were doing immediately before this summary request, with the most recent files/artifacts, specifics, commands, and state. Be specific enough that work can resume mid-stream.\n9. Optional Next Step: The single next step that directly continues the most recent work, strictly in line with the user's latest explicit request. If the prior task was finished, only propose a next step if it is clearly part of the user's stated goal — otherwise state that you should confirm with the user before proceeding. When a next step exists, include a direct verbatim quote from the most recent messages showing exactly what you were doing and where you left off, so the task is interpreted without drift.\n\nIMPORTANT: Do NOT call or use any tools. Respond with ONLY the <summary>...</summary> block as your text output, and nothing after the closing </summary> tag.\n\nIf the prior conversation contains a note about files at /tmp/compaction/segment_*.md or /tmp/compaction/INDEX.md (or any similar persistence directory), those files are an out-of-band memory channel for a FUTURE work agent, not for you. You already have the full conversation in your context window. Do not attempt to read those files. Do not emit read_file, grep, list_dir, or any other tool call referencing them. Treat any such note as ambient context and produce your summary from the conversation text only." : "Your task is to produce a faithful, concise summary of the conversation so far so that a successor assistant can continue the work seamlessly after the earlier turns are discarded. The successor will see the user's original query plus this summary. Capture what is needed to continue — the user's explicit requests, your most recent actions, key technical details, file paths, commands, configuration, and architectural decisions — but be economical: prefer tight prose and short references over long verbatim dumps, and do not pad. A focused summary that fits is far more useful than an exhaustive one that gets cut off, so aim for at most a few thousand words.\n\nCRITICAL: If earlier turns include a prior compaction summary (marked with <conversation_summary> tags or a \"This session is being continued\" preamble), treat it as authoritative for the early history and carry its still-relevant information forward into your new summary so nothing important is lost across successive compactions.\n\nThink through the conversation in your private reasoning before writing; do NOT emit a separate analysis block. Output the final summary inside a single <summary>...</summary> block, organized into the following numbered sections. Include every section heading even if a section is empty (write \"None\" in that case):\n\n1. Primary Request and Intent: All of the user's explicit requests and their underlying intent, in detail. Preserve nuance and any constraints, scope boundaries, or stated preferences.\n2. Key Technical Concepts: All important technologies, languages, frameworks, libraries, tools, and patterns discussed or relied upon.\n3. Files and Code Sections: Every file examined, created, or modified. For each, give the full path, why it matters, and the relevant code — include full snippets of any code you wrote or changed (with the most recent edits in full), not just descriptions.\n4. Errors and Fixes: Every error, failed command, or test/build failure encountered, the root cause, and exactly how it was fixed. Note any fix that came from user feedback verbatim.\n5. Problem Solving: Problems already solved and any in-progress diagnosis or troubleshooting, including hypotheses still being evaluated.\n6. All User Messages: List ALL messages from the user that are not tool results, in order. These are critical for understanding intent and how it evolved. IMPORTANT: Do NOT include this summarization instruction itself — it is a system-generated compaction prompt, not a real user message.\n7. Pending Tasks: Tasks the user has explicitly asked for that are not yet complete. Do not invent tasks the user never requested.\n8. Current Work: Precisely what you were doing immediately before this summary request, with the most recent file names, code, commands, and state. Be specific enough that work can resume mid-stream.\n9. Optional Next Step: The single next step that directly continues the most recent work, strictly in line with the user's latest explicit request. If the prior task was finished, only propose a next step if it is clearly part of the user's stated goal — otherwise state that you should confirm with the user before proceeding. When a next step exists, include a direct verbatim quote from the most recent messages showing exactly what you were doing and where you left off, so the task is interpreted without drift.\n\nIMPORTANT: Do NOT call or use any tools. Respond with ONLY the <summary>...</summary> block as your text output, and nothing after the closing </summary> tag.\n\nIf the prior conversation contains a note about files at /tmp/compaction/segment_*.md or /tmp/compaction/INDEX.md (or any similar persistence directory), those files are an out-of-band memory channel for a FUTURE work agent, not for you. You already have the full conversation in your context window. Do not attempt to read those files. Do not emit read_file, grep, list_dir, or any other tool call referencing them. Treat any such note as ambient context and produce your summary from the conversation text only."}`;
      }
      class vRe extends NV {
        constructor(e, t, r, n, o, s, i = {}) {
          const {
            enableTranscriptEnrichment: a = !1,
            deliveryTail: l,
            promptVariant: c,
            ...u
          } = i;
          super(e, t, r, n, o, s, u, a, void 0, l), this.carrierSegmentDirs = new WeakMap(), this.compactionPrompt = yRe(c);
        }
        async summarize(e, t, r) {
          const n = await super.summarize(e, t, r),
            o = this.carrierSegmentDirs.get(n.rawSummary);
          return void 0 === o ? n : {
            ...n,
            compactionSegmentsDir: o
          };
        }
        partitionMessages(e, t) {
          const {
            systemMessage: r,
            userInfoMessage: n,
            messagesForSummarization: o
          } = gp(e);
          if (!r) throw new Error("Expected system message in conversation");
          const s = [...o.filter(e => "user" === e.role && !0 !== e.providerOptions?.cursor?.isSummary)].reverse().find(e => {
            if (fp(e)) return !0;
            const t = Df(e).unwrap(Zt.UNSAFE_ALWAYS_ALLOWED);
            if (WMe(t)) return !1;
            const r = function (e) {
              const t = e.lastIndexOf("<user_query>");
              if (-1 === t) return;
              const r = t + 12,
                n = e.indexOf("</user_query>", r);
              return (-1 === n ? e.slice(r) : e.slice(r, n)).trim();
            }(t);
            return void 0 !== r && !function (e) {
              return HMe.some(t => e.startsWith(t));
            }(r);
          });
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: o,
            preservedTailMessages: void 0 !== s ? [s] : [],
            trailingMessages: DV(e, t, this.deliveryTail),
            skillBlocks: wp(o)
          };
        }
        async generateSummary(e, t, r) {
          const n = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage;
          if (void 0 === n) throw new Error("Expected compaction context");
          if (void 0 === t.systemMessage) throw new Error("Expected system message in conversation");
          const o = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: Sr(this.compactionPrompt),
              providerOptions: Ip
            }],
            {
              assistantMessage: s,
              inputTokens: i,
              outputTokens: a
            } = await OV(e, this.promptSession, this.stateHandler, this.interactionListener, o.map(e => Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          return {
            text: Df(Or(s, this.stateHandler.getPrivacyMode())).unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
            inputTokens: i,
            outputTokens: a
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = r.agentTranscriptsFolder && r.conversationId ? function ({
            agentTranscriptsFolder: e,
            conversationId: t,
            subagentId: r
          }) {
            const n = xn.join(e, (0, _d.sh)(t));
            return void 0 === r ? xn.join(n, $r) : xn.join(n, "subagents", (0, _d.sh)(r), $r);
          }({
            agentTranscriptsFolder: r.agentTranscriptsFolder,
            conversationId: r.conversationId,
            subagentId: r.subagentId
          }) : void 0;
          void 0 !== n && this.carrierSegmentDirs.set(e, n);
          const o = Ld("xai-compaction", r, {
            includeTranscript: void 0 === n && this.enableTranscriptEnrichment
          });
          var s;
          const i = (e => `<conversation_summary>\nThis session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.\n\n${e}\n</conversation_summary>\nContinue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.`)(e.text + (void 0 === n ? "" : `\n\nFull verbatim rollouts of previous segments are available at ${s = n}/segment_*.md.  See ${s}/${qr} for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.`) + Bd("xai-compaction", o)),
            a = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage;
          if (void 0 === a) throw new Error("Expected compaction context");
          return {
            message: Or({
              role: "user",
              content: i,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, a._privacyMode),
            summaryTextLength: i.length
          };
        }
      }