class Vue extends Kle {
        constructor() {
          super(...arguments), this.actionClass = "BackgroundTaskCompletionActionHandler", this.emptyResponseRetryAction = "ok_background_task_completion_action";
        }
        async prepareFollowupTurn(e, t, r, n, s, o) {
          const i = IU(t, Xe.UNSAFE_ALWAYS_ALLOWED);
          await n.ensureSubagentStatesLoaded(e);
          for (const t of i.completions) n.recordSubagentRunCompletion(t), zue(e, t);
          const a = !0 === this.config.featureFlags?.glassMetaParentAgent;
          if (this.config.featureFlags?.disableBackgroundTaskFollowUp && !a) return Gue(e, "skipped_disabled", Uue(i.completions), {
            is_meta_parent: a,
            task_ids: Hue(i.completions)
          }), {
            kind: "skip",
            ctx: e,
            state: await n.computeNewStructure(e)
          };
          const c = i.completions.filter(e => !e.recordOnly);
          if (0 === c.length && i.completions.length > 0) return Gue(e, "skipped_record_only", Uue(i.completions), {
            is_meta_parent: a,
            task_ids: Hue(i.completions)
          }), {
            kind: "record_only",
            ctx: e,
            state: await n.computeNewStructure(e)
          };
          const l = this.config.featureFlags?.enableBackgroundTaskProgress ? c : c.filter(e => !Lue(e)),
            u = Uue(l);
          if (0 === l.length) return Gue(e, "skipped_empty", u, {
            is_meta_parent: a,
            task_ids: Hue(i.completions)
          }), {
            kind: "skip",
            ctx: e,
            state: await n.computeNewStructure(e)
          };
          await lne(e, n, o);
          const d = n.turns.at(-1);
          let p;
          if (d) {
            const t = await d.get(e);
            t instanceof Hre && (p = await t.userMessage.get(e));
          }
          const {
              requestContext: m,
              provenance: h
            } = await I8({
              parentCtx: e,
              maybeRequestContext: t.requestContext ? xM(t.requestContext, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: K9(this.config)
            }),
            f = this.mergeRequestContextTools(s, m.tools),
            g = m.repositoryInfo,
            y = n.mode ?? p?.mode ?? L.xyI.AGENT,
            w = !1 !== this.config.featureFlags?.enableAgentChatLinks,
            v = this.config.agentType === TV.IDE || !0 === this.config.useLocalAgentPrompting,
            _ = {
              timeZone: m.env?.timeZone,
              mockNow: m.env?.devMockPromptTime?.toDate(),
              includeTimestamp: !0 === this.config.featureFlags?.userMessageTimestamps && !n.isDsv3(),
              parentModelInfo: this.config.modelInfo,
              enableAgentChatLinks: w,
              includeCloudSubagentViewLinks: v,
              workerFileLinks: w && !0 === this.config.featureFlags?.projectCoordinatorWorkerFileLinks
            };
          n.isRootProjectConversation || (n.isRootProjectConversation = (await aX(e, n)).isRootProject);
          const b = hH(n),
            S = !a && n.isRootProjectConversation,
            k = S ? void 0 : fue(l, _),
            x = i.systemReminder?.trim(),
            E = l.map((e, t) => {
              const r = t === l.length - 1,
                s = a ? function (e, t) {
                  return `${t.includeTimestamp ? Bre(t.timeZone, t.mockNow) : ""}<system_reminder>\nDo not reiterate or repeat the contents of this agent notification to the user unless asked to do so.\n\nFollow your instructions for Handling subagent notifications.\n</system_reminder>\n\n${e.map(e => {
                    const t = i2(e.detail ?? e.outputPath ?? e.title ?? "No result was provided."),
                      r = yue(e.status),
                      n = e.title ? `title: ${r2(e.title)}\n` : "";
                    switch (e.status) {
                      case L.uHL.SUCCESS:
                      case L.uHL.ERROR:
                      case L.uHL.ABORTED:
                      case L.uHL.UNSPECIFIED:
                        return `${s2}\nagent_id: ${r2(e.taskId)}\nstatus: ${r}\n${n}response:\n${t}\n${o2}`;
                      default:
                        return e.status;
                    }
                  }).join("\n\n")}`;
                }([e], _) : S ? function (e, t, r) {
                  return `${r.includeTimestamp ? Bre(r.timeZone, r.mockNow) : ""}${_H(lH(que, {
                    completion: e,
                    batch: t,
                    opts: r
                  }))}`;
                }(e, r ? l : void 0, _) : function (e, t) {
                  return `${t.includeTimestamp ? Bre(t.timeZone, t.mockNow) : ""}${_H(lH(wue, {
                    completions: e
                  }))}`;
                }([e], _),
                o = r && void 0 !== k ? `${s}\n${k}` : s,
                i = r && void 0 !== x && "" !== x ? x : void 0,
                c = (0, Vu.randomUUID)(),
                u = b ? are(c) : void 0;
              return {
                completionMessage: o,
                promptBody: void 0 === u ? s : `${u}\n${s}`,
                promptAcknowledgementQuery: r ? k : void 0,
                systemReminder: i,
                completionMetadata: Wue([e]),
                completionThreadId: Kue([e], n),
                messageId: c
              };
            });
          Gue(e, "ran_followup", u, {
            is_meta_parent: a,
            has_source_user_message: void 0 !== p,
            task_ids: Hue(l)
          });
          const I = this.config.toolsGenerator({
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
              requestContext: m,
              fileOperationLockManager: new Yre(),
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            T = I.getTool("GET_PR_CODE_TOUR")?.name,
            C = {
              ...S2(I),
              ...(void 0 !== T ? {
                prCodeTourToolName: T
              } : {})
            };
          let P;
          for (const {
            completionMessage: t,
            promptBody: s,
            promptAcknowledgementQuery: o,
            systemReminder: i,
            completionMetadata: a,
            completionThreadId: c,
            messageId: l
          } of E) {
            const u = new L.RGk({
              text: t,
              messageId: l,
              selectedContext: p?.selectedContext ? GJ(p.selectedContext, Xe.UNSAFE_ALWAYS_ALLOWED) : new WM.xv(),
              mode: y,
              isSimulatedMsg: !0,
              simulatedMsgReason: L.c_h.BACKGROUND_TASK_COMPLETION,
              ...(void 0 !== a && {
                simulatedMessageMetadata: a
              }),
              ...(void 0 !== i && {
                subagentSystemReminder: i
              })
            });
            Kre(u), void 0 !== c && c.length > 0 && (u.threadId = c), await this.interactionListener.sendUpdate(e, Qj($.userMessageAppended(u), n.getPrivacyMode()));
            const {
              turn: d,
              systemReminder: h
            } = await n.createBackgroundTaskCompletionTurn(e, u, m, this.config, this.resourceAccessor, C);
            P = d, r.appendMessages(Dt([{
              role: "user",
              content: hue({
                promptBody: s,
                systemReminderBlocks: [...(void 0 !== i ? [`<system_reminder>\n${i}\n</system_reminder>`] : []), ...(void 0 !== h ? [h] : [])],
                acknowledgementQuery: o
              })
            }], n.getPrivacyMode()));
          }
          return void 0 === P ? {
            kind: "skip",
            ctx: e,
            state: await n.computeNewStructure(e)
          } : {
            kind: "ready",
            ctx: e,
            latestTurn: P,
            mergedMcpTools: f,
            repositoryInfos: g,
            requestContext: m,
            requestContextProvenance: h
          };
        }
        async handle(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = Vle(i, (0, Ju.VI)(e.withName("handleBackgroundTaskCompletionAction")), !1),
              c = await this.prepareFollowupTurn(a.ctx, t, r, n, s, o);
            return "ready" === c.kind && (await this.runTurnLoop(c.ctx, r, n, c.latestTurn, this.config.toolsGenerator, c.mergedMcpTools, c.repositoryInfos, c.requestContext, o)), await n.computeNewStructure(c.ctx);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            Yle(i);
          }
        }
        async handleSingleStep(e, t, r, n, s, o) {
          const i = IU(t, Xe.UNSAFE_ALWAYS_ALLOWED);
          await n.ensureSubagentStatesLoaded(e);
          for (const t of i.completions) n.recordSubagentRunCompletion(t), zue(e, t);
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
            const a = Vle(i, (0, Ju.VI)(e.withName("handleBackgroundTaskCompletionModelStep")), !1),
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
            Yle(i);
          }
        }
      }
      var Yue = function (e, t, r) {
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
        Que = function (e) {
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
      const Xue = (0, pe.h)("@anysphere/agent"),
        Zue = (0, te.v5)("openai_compaction.input_token", {
          description: "Input tokens consumed during OpenAI compaction"
        }),
        ede = (0, te.v5)("openai_compaction.output_token", {
          description: "Output tokens generated during OpenAI compaction"
        }),
        tde = (0, te.v5)("openai_compaction.cache_read_token", {
          description: "Cache read tokens during OpenAI compaction"
        }),
        rde = (0, te.v5)("openai_compaction.cache_write_token", {
          description: "Cache write tokens during OpenAI compaction"
        }),
        nde = (0, te.v5)("openai_compaction.time_taken_ms", {
          description: "Time taken for OpenAI compaction in milliseconds"
        }),
        sde = (0, te.Pu)("openai_compaction.status", {
          description: "Count of OpenAI compaction attempts and their outcomes",
          labelNames: ["outcome", "errorKind"]
        });
      function ode(e) {
        return "generalized" === e ? "You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.\n\nInclude:\n- Current progress and key decisions made, and their reasons\n- Important context, and especially the user's corrections, constraints and preferences\n- Names of relevant skills that were followed\n- What remains to be done (clear next steps)\n- Any critical data, examples, or references needed to continue\n\nBe concise, structured, and focused on helping the next LLM seamlessly continue the work.\nDo not make any tool calls." : "You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.\n\nInclude:\n- Current progress and key decisions made\n- Important context, constraints, or user preferences\n- What remains to be done (clear next steps)\n- Any critical data, examples, or references needed to continue\n\nBe concise, structured, and focused on helping the next LLM seamlessly continue the work.\nDo not make any tool calls.";
      }
      class ide {
        constructor(e, t, r, n, s, o, i = {}) {
          this.promptSession = e, this.stateHandler = t, this.interactionListener = r, this.tools = n, this.extraT = s, this.modelId = o;
          const {
            deliveryTail: a,
            promptVariant: c,
            ...l
          } = i;
          this.retryOptions = l, this.deliveryTail = a, this.compactionPrompt = ode(c);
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
              messagesForSummarization: s
            } = ql(e),
            o = Ul(s),
            i = function (e, t) {
              const r = e.filter(cde).map(lde).filter(e => void 0 !== e),
                n = [];
              let s = t;
              for (let e = r.length - 1; e >= 0 && s > 0; e--) {
                const t = r[e],
                  o = Math.ceil(ade(t) / 4);
                if (!(o <= s)) break;
                n.push(t), s -= o;
              }
              return n.reverse(), n;
            }(s, 1e4);
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: s,
            preservedTailMessages: i,
            trailingMessages: YW(e, t, this.deliveryTail),
            skillBlocks: o
          };
        }
        async generateSummary(e, t, r) {
          if (!t.systemMessage) throw new Error("Expected system message in conversation");
          const n = t.preservedTailMessages.at(-1) ?? t.userInfoMessage ?? t.systemMessage;
          Xue.info(e, "[openai-compaction] generating summary via compaction prompt", {
            preservedUserMessageCount: t.preservedTailMessages.length
          });
          const s = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: kt(this.compactionPrompt),
              providerOptions: Vl
            }],
            {
              assistantMessage: o,
              inputTokens: i,
              outputTokens: a,
              cacheReadTokens: c,
              cacheWriteTokens: l
            } = await VW(e, this.promptSession, this.stateHandler, this.interactionListener, s.map(e => Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          Zue.histogram(e, i), ede.histogram(e, a), tde.histogram(e, c), rde.histogram(e, l);
          return {
            text: Qp(Ot(o, this.stateHandler.getPrivacyMode())).unwrap(Xe.UNSAFE_ALWAYS_ALLOWED),
            inputTokens: i,
            outputTokens: a
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = sl("openai-compaction", r),
            s = `${al("openai-compaction", n)}${il("openai-compaction", n)}\n\nAnother language model started to solve this problem and produced a summary of its thinking process. The workspace and transcript reflects changes made by the previous model — use your tools to inspect the current state of files, terminals, and other resources. Build on the work that has already been done and avoid duplicating work. Here is the summary produced by the other language model, use the information in this summary to assist with your own analysis:\n${e.text}`;
          return {
            message: Ot({
              role: "user",
              content: s,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, (t.preservedTailMessages.at(-1) ?? t.userInfoMessage ?? t.systemMessage)._privacyMode ?? this.stateHandler.getPrivacyMode()),
            summaryTextLength: s.length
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
            const s = Yue(n, (0, Ju.VI)(e.withName("OpenAICompactionHandler.summarize")), !1).ctx,
              o = performance.now();
            Xue.info(s, "[openai-compaction] summarize starting", {
              messageCount: t.length,
              modelId: this.modelId
            });
            try {
              const e = await Cl(this, s, t, r),
                n = bt(e.rawSummary.text, Ye.CODE, "compaction-summary", this.stateHandler.getPrivacyMode());
              return Xue.info(s, "[openai-compaction] summarize completed", {
                summaryTextLength: e.rawSummary.text.length,
                fullReplacementMessagesCount: e.fullReplacementMessages.length,
                messagesActuallySummarizedCount: e.messagesActuallySummarized.length
              }), sde.increment(s, 1, {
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
              const t = kl(e, {
                transientRetryDelayMs: 0
              }).errorType;
              throw sde.increment(s, 1, {
                outcome: "failed",
                errorKind: t
              }), e;
            } finally {
              nde.histogram(s, performance.now() - o);
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Que(n);
          }
        }
      }
      function ade(e) {
        const t = e.content;
        return _t(t) ? t.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED).length : Array.isArray(t) ? t.reduce((e, t) => "text" === t.type ? e + t.text.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED).length : e, 0) : 0;
      }
      function cde(e) {
        return "user" === e.role && !function (e) {
          return !0 === e.providerOptions?.cursor?.isSummary;
        }(e);
      }
      function lde(e) {
        const t = function (e) {
          const t = e.content;
          return _t(t) ? t.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED) : Array.isArray(t) ? t.map(e => "text" === e.type ? e.text.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED) : "").join("") : "";
        }(e);
        if (Dl(e)) return {
          ...e,
          content: kt(Hte(t) ?? t)
        };
        if (Fue(t)) return;
        const r = function (e) {
          const t = e.match(/<user_query>[\s\S]*?<\/user_query>/g);
          if (null === t) return;
          const r = t.join("\n\n").trim();
          return r.length > 0 ? r : void 0;
        }(t);
        return void 0 !== r ? {
          ...e,
          content: kt(r)
        } : void 0;
      }
      function ude(e) {
        return `You are a conversation compactor. Your job is to read the full execution history of an AI coding agent and produce a detailed summary that captures everything needed to continue the work seamlessly. You have NO tools available — respond with text only.\n\n${"generalized" === e ? "Your task is to produce a faithful, concise summary of the conversation so far so that a successor assistant can continue the work seamlessly after the earlier turns are discarded. The successor will see the user's original query plus this summary. Capture what is needed to continue — the user's explicit requests and especially corrections, constraints and preferences, your most recent actions, key decisions and their reasons, names of relevant skills that were followed, key technical details, files/artifacts and specifics, commands, and configuration — but be economical: prefer tight prose and short references over long verbatim dumps, and do not pad. A focused summary that fits is far more useful than an exhaustive one that gets cut off, so aim for at most a few thousand words.\n\nCRITICAL: If earlier turns include a prior compaction summary (marked with <conversation_summary> tags or a \"This session is being continued\" preamble), treat it as authoritative for the early history and carry its still-relevant information forward into your new summary so nothing important is lost across successive compactions.\n\nThink through the conversation in your private reasoning before writing; do NOT emit a separate analysis block. Output the final summary inside a single <summary>...</summary> block, organized into the following numbered sections. Include every section heading even if a section is empty (write \"None\" in that case):\n\n1. Primary Request and Intent: All of the user's explicit requests and their underlying intent, in detail. Preserve nuance and especially any corrections, constraints, scope boundaries, or stated preferences.\n2. Key Technical Concepts: All important technologies, languages, frameworks, libraries, tools, and patterns discussed or relied upon.\n3. Files and Artifacts: Every file or artifact examined, created, or modified. For each, give the full path, why it matters, and the relevant specifics — include full snippets of anything you wrote or changed (with the most recent edits in full), not just descriptions.\n4. Issues and Fixes: Every issue, failed command, or test/build failure encountered, the root cause, and exactly how it was fixed. Note any fix that came from user feedback verbatim.\n5. Problem Solving: Problems already solved and any in-progress diagnosis or troubleshooting, including hypotheses still being evaluated.\n6. All User Messages: List ALL messages from the user that are not tool results, in order. These are critical for understanding intent and how it evolved. IMPORTANT: Do NOT include this summarization instruction itself — it is a system-generated compaction prompt, not a real user message.\n7. Pending Tasks: Tasks the user has explicitly asked for that are not yet complete. Do not invent tasks the user never requested.\n8. Current Work: Precisely what you were doing immediately before this summary request, with the most recent files/artifacts, specifics, commands, and state. Be specific enough that work can resume mid-stream.\n9. Optional Next Step: The single next step that directly continues the most recent work, strictly in line with the user's latest explicit request. If the prior task was finished, only propose a next step if it is clearly part of the user's stated goal — otherwise state that you should confirm with the user before proceeding. When a next step exists, include a direct verbatim quote from the most recent messages showing exactly what you were doing and where you left off, so the task is interpreted without drift.\n\nIMPORTANT: Do NOT call or use any tools. Respond with ONLY the <summary>...</summary> block as your text output, and nothing after the closing </summary> tag.\n\nIf the prior conversation contains a note about files at /tmp/compaction/segment_*.md or /tmp/compaction/INDEX.md (or any similar persistence directory), those files are an out-of-band memory channel for a FUTURE work agent, not for you. You already have the full conversation in your context window. Do not attempt to read those files. Do not emit read_file, grep, list_dir, or any other tool call referencing them. Treat any such note as ambient context and produce your summary from the conversation text only." : "Your task is to produce a faithful, concise summary of the conversation so far so that a successor assistant can continue the work seamlessly after the earlier turns are discarded. The successor will see the user's original query plus this summary. Capture what is needed to continue — the user's explicit requests, your most recent actions, key technical details, file paths, commands, configuration, and architectural decisions — but be economical: prefer tight prose and short references over long verbatim dumps, and do not pad. A focused summary that fits is far more useful than an exhaustive one that gets cut off, so aim for at most a few thousand words.\n\nCRITICAL: If earlier turns include a prior compaction summary (marked with <conversation_summary> tags or a \"This session is being continued\" preamble), treat it as authoritative for the early history and carry its still-relevant information forward into your new summary so nothing important is lost across successive compactions.\n\nThink through the conversation in your private reasoning before writing; do NOT emit a separate analysis block. Output the final summary inside a single <summary>...</summary> block, organized into the following numbered sections. Include every section heading even if a section is empty (write \"None\" in that case):\n\n1. Primary Request and Intent: All of the user's explicit requests and their underlying intent, in detail. Preserve nuance and any constraints, scope boundaries, or stated preferences.\n2. Key Technical Concepts: All important technologies, languages, frameworks, libraries, tools, and patterns discussed or relied upon.\n3. Files and Code Sections: Every file examined, created, or modified. For each, give the full path, why it matters, and the relevant code — include full snippets of any code you wrote or changed (with the most recent edits in full), not just descriptions.\n4. Errors and Fixes: Every error, failed command, or test/build failure encountered, the root cause, and exactly how it was fixed. Note any fix that came from user feedback verbatim.\n5. Problem Solving: Problems already solved and any in-progress diagnosis or troubleshooting, including hypotheses still being evaluated.\n6. All User Messages: List ALL messages from the user that are not tool results, in order. These are critical for understanding intent and how it evolved. IMPORTANT: Do NOT include this summarization instruction itself — it is a system-generated compaction prompt, not a real user message.\n7. Pending Tasks: Tasks the user has explicitly asked for that are not yet complete. Do not invent tasks the user never requested.\n8. Current Work: Precisely what you were doing immediately before this summary request, with the most recent file names, code, commands, and state. Be specific enough that work can resume mid-stream.\n9. Optional Next Step: The single next step that directly continues the most recent work, strictly in line with the user's latest explicit request. If the prior task was finished, only propose a next step if it is clearly part of the user's stated goal — otherwise state that you should confirm with the user before proceeding. When a next step exists, include a direct verbatim quote from the most recent messages showing exactly what you were doing and where you left off, so the task is interpreted without drift.\n\nIMPORTANT: Do NOT call or use any tools. Respond with ONLY the <summary>...</summary> block as your text output, and nothing after the closing </summary> tag.\n\nIf the prior conversation contains a note about files at /tmp/compaction/segment_*.md or /tmp/compaction/INDEX.md (or any similar persistence directory), those files are an out-of-band memory channel for a FUTURE work agent, not for you. You already have the full conversation in your context window. Do not attempt to read those files. Do not emit read_file, grep, list_dir, or any other tool call referencing them. Treat any such note as ambient context and produce your summary from the conversation text only."}`;
      }
      class dde extends QW {
        constructor(e, t, r, n, s, o, i = {}) {
          const {
            enableTranscriptEnrichment: a = !1,
            deliveryTail: c,
            promptVariant: l,
            ...u
          } = i;
          super(e, t, r, n, s, o, u, a, void 0, c), this.carrierSegmentDirs = new WeakMap(), this.compactionPrompt = ude(l);
        }
        async summarize(e, t, r) {
          const n = await super.summarize(e, t, r),
            s = this.carrierSegmentDirs.get(n.rawSummary);
          return void 0 === s ? n : {
            ...n,
            compactionSegmentsDir: s
          };
        }
        partitionMessages(e, t) {
          const {
            systemMessage: r,
            userInfoMessage: n,
            messagesForSummarization: s
          } = ql(e);
          if (!r) throw new Error("Expected system message in conversation");
          const o = [...s.filter(e => "user" === e.role && !0 !== e.providerOptions?.cursor?.isSummary)].reverse().find(e => {
            if (Dl(e)) return !0;
            const t = Qp(e).unwrap(Xe.UNSAFE_ALWAYS_ALLOWED);
            if (Fue(t)) return !1;
            const r = function (e) {
              const t = e.lastIndexOf("<user_query>");
              if (-1 === t) return;
              const r = t + 12,
                n = e.indexOf("</user_query>", r);
              return (-1 === n ? e.slice(r) : e.slice(r, n)).trim();
            }(t);
            return void 0 !== r && !function (e) {
              return Nue.some(t => e.startsWith(t));
            }(r);
          });
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: s,
            preservedTailMessages: void 0 !== o ? [o] : [],
            trailingMessages: YW(e, t, this.deliveryTail),
            skillBlocks: Ul(s)
          };
        }
        async generateSummary(e, t, r) {
          const n = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage;
          if (void 0 === n) throw new Error("Expected compaction context");
          if (void 0 === t.systemMessage) throw new Error("Expected system message in conversation");
          const s = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: kt(this.compactionPrompt),
              providerOptions: Vl
            }],
            {
              assistantMessage: o,
              inputTokens: i,
              outputTokens: a
            } = await VW(e, this.promptSession, this.stateHandler, this.interactionListener, s.map(e => Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          return {
            text: Qp(Ot(o, this.stateHandler.getPrivacyMode())).unwrap(Xe.UNSAFE_ALWAYS_ALLOWED),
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
            const n = kr.join(e, (0, aoe.sh)(t));
            return void 0 === r ? kr.join(n, Lt) : kr.join(n, "subagents", (0, aoe.sh)(r), Lt);
          }({
            agentTranscriptsFolder: r.agentTranscriptsFolder,
            conversationId: r.conversationId,
            subagentId: r.subagentId
          }) : void 0;
          void 0 !== n && this.carrierSegmentDirs.set(e, n);
          const s = sl("xai-compaction", r, {
            includeTranscript: void 0 === n && this.enableTranscriptEnrichment
          });
          var o;
          const i = (e => `<conversation_summary>\nThis session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.\n\n${e}\n</conversation_summary>\nContinue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.`)(e.text + (void 0 === n ? "" : `\n\nFull verbatim rollouts of previous segments are available at ${o = n}/segment_*.md.  See ${o}/${$t} for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.`) + il("xai-compaction", s)),
            a = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage;
          if (void 0 === a) throw new Error("Expected compaction context");
          return {
            message: Ot({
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