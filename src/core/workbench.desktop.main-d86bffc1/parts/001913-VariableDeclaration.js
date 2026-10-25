var m$h,
  g$h,
  UF_ = W({
    "mockAgentStreamController.js"() {
      "use strict";

      I(), Np(), fm(), Md(), _7e(), Awt(), uGt(), GWi(), fNn(), uZ(), dGt(), pNn(), YUe(), ZWi(), tTe(), oGi(), S2n(), gGt(), VUe(), PG(), lte(), lNn(), Stt(), Eq(), NNn(), T8e(), qm(), uu(), Su(), Ov(), Fo(), ii(), ga(), Qt(), eo(), Wi(), Vn(), di(), y8(), rl(), JKt(), d$h(), cae(), H2(), m$h = {
        delete: {
          buildToolCall: (e, t) => {
            const n = new lGt({
                path: t.path,
                toolCallId: e
              }),
              i = new kwt({
                args: n
              });
            return new ng({
              tool: {
                case: "deleteToolCall",
                value: i
              }
            });
          },
          buildExecMessage: (e, t) => {
            const n = new lGt({
              path: t.path,
              toolCallId: e
            });
            return new wte({
              id: 1,
              message: {
                case: "deleteArgs",
                value: n
              }
            });
          }
        },
        read: {
          buildToolCall: (e, t) => {
            const n = new _Le({
              args: {
                path: t.path,
                offset: t.offset,
                limit: t.limit
              }
            });
            return new ng({
              tool: {
                case: "readToolCall",
                value: n
              }
            });
          },
          buildExecMessage: (e, t) => {
            const n = new y2n({
              path: t.path,
              offset: t.offset,
              limit: t.limit,
              toolCallId: e
            });
            return new wte({
              id: 1,
              message: {
                case: "readArgs",
                value: n
              }
            });
          }
        },
        ls: {
          buildToolCall: (e, t) => {
            const n = new vHt({
                path: t.path,
                ignore: t.ignore ? [...t.ignore] : [],
                toolCallId: e
              }),
              i = new Ewt({
                args: n
              });
            return new ng({
              tool: {
                case: "lsToolCall",
                value: i
              }
            });
          },
          buildExecMessage: (e, t) => {
            const n = new vHt({
              path: t.path,
              ignore: t.ignore ? [...t.ignore] : [],
              toolCallId: e
            });
            return new wte({
              id: 1,
              message: {
                case: "lsArgs",
                value: n
              }
            });
          }
        },
        grep: {
          buildToolCall: (e, t) => {
            const n = new wwt({
                pattern: t.pattern,
                path: t.path,
                glob: t.glob,
                outputMode: t.outputMode,
                contextBefore: t.contextBefore,
                contextAfter: t.contextAfter,
                context: t.context,
                caseInsensitive: t.caseInsensitive,
                type: t.type,
                headLimit: t.headLimit,
                multiline: t.multiline,
                toolCallId: e
              }),
              i = new w8e({
                args: n
              });
            return new ng({
              tool: {
                case: "grepToolCall",
                value: i
              }
            });
          },
          buildExecMessage: (e, t) => {
            const n = new wwt({
              pattern: t.pattern,
              path: t.path,
              glob: t.glob,
              outputMode: t.outputMode,
              contextBefore: t.contextBefore,
              contextAfter: t.contextAfter,
              context: t.context,
              caseInsensitive: t.caseInsensitive,
              type: t.type,
              headLimit: t.headLimit,
              multiline: t.multiline,
              toolCallId: e
            });
            return new wte({
              id: 1,
              message: {
                case: "grepArgs",
                value: n
              }
            });
          }
        },
        shell: {
          buildToolCall: (e, t) => {
            const n = p$h(e, t),
              i = new koe({
                args: n
              });
            return new ng({
              tool: {
                case: "shellToolCall",
                value: i
              }
            });
          },
          buildExecMessage: (e, t) => {
            const n = p$h(e, t);
            return new wte({
              id: 1,
              message: {
                case: "shellArgs",
                value: n
              }
            });
          }
        },
        edit: {
          isStreaming: !0,
          buildToolCall: (e, t) => {
            const n = new Twt({
                path: t.path,
                streamContent: `<<<<<<< SEARCH
${t.old_string}
=======
${t.new_string}
>>>>>>> REPLACE`
              }),
              i = new woe({
                args: n
              });
            return new ng({
              tool: {
                case: "editToolCall",
                value: i
              }
            });
          }
        },
        create_plan: {
          isStreaming: !0,
          buildToolCall: (e, t) => {
            const n = o => {
                switch (o) {
                  case "pending":
                    return IN.PENDING;
                  case "in_progress":
                    return IN.IN_PROGRESS;
                  case "completed":
                    return IN.COMPLETED;
                  case "cancelled":
                    return IN.CANCELLED;
                  default:
                    return IN.PENDING;
                }
              },
              i = o => o ? o.map(a => new mbe({
                id: a.id,
                content: a.content,
                status: n(a.status),
                dependencies: a.dependencies ? [...a.dependencies] : []
              })) : [],
              r = new bGt({
                plan: t.plan,
                overview: t.overview ?? "",
                name: t.name ?? "",
                todos: i(t.todos),
                isProject: t.is_project ?? !1,
                phases: t.phases?.map(o => ({
                  name: o.name,
                  todos: i(o.todos)
                })) ?? []
              }),
              s = new _Gt({
                args: r
              });
            return new ng({
              tool: {
                case: "createPlanToolCall",
                value: s
              }
            });
          }
        },
        task: {
          buildToolCall: (e, t) => {
            const n = new mtt({
              args: {
                prompt: t.prompt,
                description: t.description ?? t.prompt,
                model: t.model,
                resume: t.resume,
                subagentType: t.subagent_type ? h$h(t.subagent_type) : void 0
              }
            });
            return new ng({
              tool: {
                case: "taskToolCall",
                value: n
              }
            });
          },
          buildCompletedToolCall: (e, t) => {
            const n = new mtt({
              args: {
                prompt: t.prompt,
                description: t.description ?? t.prompt,
                model: t.model,
                resume: t.resume,
                subagentType: t.subagent_type ? h$h(t.subagent_type) : void 0
              },
              result: {
                result: {
                  case: "success",
                  value: {
                    conversationSteps: []
                  }
                }
              }
            });
            return new ng({
              tool: {
                case: "taskToolCall",
                value: n
              }
            });
          }
        }
      }, g$h = class {
        constructor(e, t) {
          this.pendingMocks = new Map(), this.activeStreams = new Map(), this.interactionQueryIdCounter = 0, this.recordedRunRequests = [], this.logService = e, this.instantiationService = t;
        }
        createMock(e) {
          const t = zn(),
            n = {
              mockId: t,
              composerId: e,
              events: new ATe(void 0),
              pendingExecToolCallIds: new Set()
            };
          return this.pendingMocks.set(t, n), this.logService.info(`[mock agent] created mock ${t} (composer=${e})`), t;
        }
        createMockEvent(e) {
          if (e.kind !== "tool-call") return {
            step: e
          };
          try {
            const t = ohe.fromJsonString(JSON.stringify(e.toolCall));
            return {
              step: e,
              parsedToolCall: t
            };
          } catch (t) {
            const n = t instanceof Error ? t.message : String(t);
            throw new Error(`Failed to parse tool call event: ${n}`);
          }
        }
        pushEvent(e, t) {
          const n = this.pendingMocks.get(e);
          if (n === void 0) throw new Error(`Mock agent stream ${e} not found`);
          const i = this.createMockEvent(t);
          n.events.push(i), this.logService.info(`[mock agent] pushed event for mock ${e} (kind=${t.kind})`);
        }
        async completeMock(e) {
          const t = this.pendingMocks.get(e);
          if (t === void 0) {
            this.logService.warn(`[mock agent] completeMock called for unknown mock ${e}`);
            return;
          }
          t.pendingExecToolCallIds.size > 0 && (this.logService.info(`[mock agent] waiting for ${t.pendingExecToolCallIds.size} pending exec tool calls to complete`), await this.waitForPendingExecToolCalls(t)), t.events.push({
            step: {
              kind: "turn-ended"
            }
          }), t.events.end(), this.logService.info(`[mock agent] completed mock ${e}`);
        }
        async waitForPendingExecToolCalls(e) {
          const t = this.instantiationService.invokeFunction(a => a.get(Qs)),
            n = await t.getComposerHandleById(e.composerId);
          if (!n) {
            this.logService.warn(`[mock agent] could not get composer handle for ${e.composerId}`);
            return;
          }
          const i = t.getComposerCapability(n, fs.TOOL_FORMER);
          if (!i) {
            this.logService.warn(`[mock agent] could not get ToolFormer for ${e.composerId}`);
            return;
          }
          const r = 1e4,
            s = 100,
            o = Date.now();
          for (; e.pendingExecToolCallIds.size > 0 && Date.now() - o < r;) {
            for (const a of [...e.pendingExecToolCallIds]) {
              const c = i.getBubbleIdByToolCallId(a);
              if (!c) continue;
              const l = i.getBubbleData(c);
              (l?.status === "completed" || l?.status === "error") && (e.pendingExecToolCallIds.delete(a), this.logService.info(`[mock agent] tool call ${a} completed with status ${l.status}`));
            }
            e.pendingExecToolCallIds.size > 0 && (await new Promise(a => setTimeout(a, s)));
          }
          e.pendingExecToolCallIds.size > 0 && this.logService.warn(`[mock agent] timed out waiting for pending exec tool calls: ${[...e.pendingExecToolCallIds].join(", ")}`);
        }
        disposeMock(e) {
          const t = this.pendingMocks.get(e);
          if (t === void 0) {
            this.logService.warn(`[mock agent] disposeMock called for unknown mock ${e}`);
            return;
          }
          const n = t.conversationId,
            i = t.requestId;
          if (n !== void 0 && i !== void 0) {
            const r = `${n}:${i}`;
            this.logService.info(`[mock agent] disposing active mock ${e} (streamKey=${r})`), this.cleanupStream(r, new Ml());
          } else this.logService.info(`[mock agent] disposing pending mock ${e}`), this.pendingMocks.delete(e), t.events.error(new Ml());
        }
        abortMock(e) {
          this.disposeMock(e);
        }
        async buildSyntheticCheckpointMessage(e) {
          const t = e.conversationId ?? e.composerId,
            n = this.instantiationService.invokeFunction(y => y.get(Qs)),
            i = this.instantiationService.invokeFunction(y => y.get(_n)),
            r = await n.getComposerHandleById(t),
            s = r ? n.getLastHumanBubbleId(r) : void 0,
            o = r?.data.conversationState,
            a = o?.turns ?? [],
            c = a.length,
            l = new TextEncoder(),
            u = l.encode(`mock-turn-${e.mockId}-${c}`),
            h = l.encode(`mock-usermsg-${e.mockId}-${c}`),
            p = new o0({
              text: "",
              messageId: s ?? t
            }),
            g = new AN(i, t),
            f = Vh();
          await g.setBlob(f, h, p.toBinary());
          const v = new LG({
            turn: {
              case: "agentConversationTurn",
              value: new o2n({
                userMessage: h,
                steps: []
              })
            }
          });
          await g.setBlob(f, u, v.toBinary());
          const b = new ig({
            ...o,
            turns: [...a, u]
          });
          return this.logService.info(`[mock agent] built synthetic checkpoint for mock ${e.mockId} (turns=${b.turns.length}, messageId=${s ?? t})`), new BG({
            message: {
              case: "conversationCheckpointUpdate",
              value: b
            }
          });
        }
        getMockStream(e, t, n, i) {
          i !== void 0 && this.recordRunRequest(e, i);
          const r = this.pickPendingMock(e);
          if (r === void 0) return;
          r.composerId = e, r.conversationId = e, r.requestId = t;
          const s = `${e}:${t}`,
            o = () => {
              this.logService.info(`[mock agent] abort signaled for mock ${r.mockId} (streamKey=${s})`), this.disposeMock(r.mockId);
            };
          n.addEventListener("abort", o, {
            once: !0
          });
          const a = {
            mock: r,
            signal: n,
            abortListener: o
          };
          return this.activeStreams.set(s, a), this.logService.info(`[mock agent] attached mock ${r.mockId} to stream ${s}`), this.createStreamFromEvents(r, s);
        }
        recordRunRequest(e, t) {
          const n = t.action?.action.case === "userMessageAction" ? t.action.action.value.userMessage : void 0;
          this.recordedRunRequests.push({
            conversationId: e,
            subagentTypeName: t.subagentTypeName || void 0,
            modelId: t.requestedModel?.modelId || t.modelDetails?.modelId || void 0,
            maxMode: t.requestedModel?.maxMode ?? t.modelDetails?.maxMode,
            parameters: (t.requestedModel?.parameters ?? []).map(i => ({
              id: i.id,
              value: i.value
            })),
            externalLinkCount: n?.selectedContext?.externalLinks.length ?? 0
          });
        }
        getRecordedRunRequests() {
          return this.recordedRunRequests.map(e => ({
            ...e,
            parameters: e.parameters.map(t => ({
              ...t
            }))
          }));
        }
        pickPendingMock(e) {
          for (const t of this.pendingMocks.values()) if (t.conversationId === void 0 && t.composerId === e) return t;
          for (const t of this.pendingMocks.values()) if (t.conversationId === void 0) return t;
        }
        async *createStreamFromEvents(e, t) {
          try {
            let n = 0;
            for await (const i of e.events) {
              if (n++, "kind" in i && i.kind === "delayed-exec") {
                const s = i;
                this.logService.info(`[mock agent] emitting delayed exec message for ${s.toolCallId}`), yield new BG({
                  message: {
                    case: "execServerMessage",
                    value: s.execServerMessage
                  }
                });
                continue;
              }
              const r = i;
              if (r.step.kind === "checkpoint") try {
                const s = this.buildSyntheticCheckpointMessage(e),
                  o = new Promise(c => setTimeout(() => c(void 0), 3e3)),
                  a = await Promise.race([s, o]);
                a ? yield a : this.logService.warn(`[mock agent] synthetic checkpoint timed out for mock ${e.mockId}, skipping`);
              } catch (s) {
                this.logService.warn(`[mock agent] failed to build synthetic checkpoint for mock ${e.mockId}, skipping`, s instanceof Error ? s : void 0);
              } else if (r.step.kind === "agent-tool") for await (const s of this.createMessagesForAgentToolEvent(r, e, e.pendingExecToolCallIds)) yield s;else if (r.step.kind === "tool-call" && r.parsedToolCall?.tool === ct.CALL_MCP_TOOL) for await (const s of this.createMessagesForMcpToolCall(r.parsedToolCall, e)) yield s;else yield this.createMessageForEvent(r);
            }
            this.logService.info(`[mock agent] stream ${t} completed with ${n} events`);
          } catch (n) {
            const i = n instanceof Error ? n : new Error(String(n));
            throw this.logService.error(`[mock agent] stream error for ${t}`, i), this.cleanupStream(t, i), i;
          } finally {
            this.cleanupStream(t, void 0);
          }
        }
        nextInteractionQueryId() {
          return this.interactionQueryIdCounter += 1, this.interactionQueryIdCounter;
        }
        createInteractionQueryMessage(e) {
          if (e.tool !== ct.SWITCH_MODE) return;
          if (e.params.case !== "switchModeParams") {
            this.logService.warn("[mock agent] switch mode tool call missing switch_mode_params");
            return;
          }
          const t = e.params.value,
            n = new PNn({
              targetModeId: t.toModeId,
              explanation: t.explanation,
              toolCallId: e.toolCallId
            }),
            i = new Hwt({
              id: this.nextInteractionQueryId(),
              query: {
                case: "switchModeRequestQuery",
                value: new JQs({
                  args: n
                })
              }
            });
          return new BG({
            message: {
              case: "interactionQuery",
              value: i
            }
          });
        }
        createMessageForEvent(e) {
          if (e.step.kind === "tool-call") {
            const n = e.parsedToolCall ?? ohe.fromJsonString(JSON.stringify(e.step.toolCall));
            if (n.tool === ct.CALL_MCP_TOOL && n.params.case === "callMcpToolParams") {
              const r = n.params.value,
                s = new xwt({
                  args: new ctt({
                    name: `mcp-${r.server}-${r.toolName}`,
                    toolCallId: n.toolCallId,
                    providerIdentifier: r.server,
                    toolName: r.toolName
                  })
                }),
                o = new ng({
                  tool: {
                    case: "mcpToolCall",
                    value: s
                  }
                });
              return new BG({
                message: {
                  case: "interactionUpdate",
                  value: new dy({
                    message: {
                      case: "toolCallStarted",
                      value: new $wt({
                        callId: n.toolCallId,
                        toolCall: o,
                        modelCallId: n.toolCallId
                      })
                    }
                  })
                }
              });
            }
            const i = this.createInteractionQueryMessage(n);
            return i || (this.logService.warn("[mock agent] unsupported client-side tool call in mock stream"), new BG({
              message: {
                case: "interactionUpdate",
                value: new dy({
                  message: {
                    case: "textDelta",
                    value: new Uwt({
                      text: ""
                    })
                  }
                })
              }
            }));
          }
          let t;
          if (e.step.kind === "error") throw this.createConnectErrorFromStep(e.step);
          return e.step.kind === "thinking" ? t = new dy({
            message: {
              case: "thinkingDelta",
              value: new c2n({
                text: e.step.value
              })
            }
          }) : e.step.kind === "thinking-complete" ? t = new dy({
            message: {
              case: "thinkingCompleted",
              value: new l2n({})
            }
          }) : e.step.kind === "text" ? t = new dy({
            message: {
              case: "textDelta",
              value: new Uwt({
                text: e.step.value
              })
            }
          }) : e.step.kind === "turn-ended" ? t = new dy({
            message: {
              case: "turnEnded",
              value: new u2n({})
            }
          }) : t = new dy({
            message: {
              case: "textDelta",
              value: new Uwt({
                text: ""
              })
            }
          }), new BG({
            message: {
              case: "interactionUpdate",
              value: t
            }
          });
        }
        mapErrorCode(e) {
          switch (e) {
            case "RATE_LIMITED_CHANGEABLE":
              return uo.RATE_LIMITED_CHANGEABLE;
            case "FREE_USER_RATE_LIMIT_EXCEEDED":
              return uo.FREE_USER_RATE_LIMIT_EXCEEDED;
            case "PRO_USER_RATE_LIMIT_EXCEEDED":
              return uo.PRO_USER_RATE_LIMIT_EXCEEDED;
            case "RESOURCE_EXHAUSTED":
              return uo.RESOURCE_EXHAUSTED;
            case "TIMEOUT":
              return uo.TIMEOUT;
            case "CUSTOM":
              return uo.CUSTOM;
            default:
              {
                let t;
                throw new Error(`Unknown error code: ${e}`);
              }
          }
        }
        createConnectErrorFromStep(e) {
          const t = this.mapErrorCode(e.errorCode),
            n = new Mb({
              error: t,
              details: {
                title: e.title ?? "Error",
                detail: e.detail ?? "An error occurred",
                isRetryable: e.isRetryable ?? !0
              }
            }),
            i = new Wo(e.detail ?? "Mock error", ps.ResourceExhausted);
          return i.details.push({
            type: Mb.typeName,
            value: n.toBinary(),
            debug: n.toJson()
          }), this.logService.info(`[mock agent] throwing mock error (code=${e.errorCode})`), i;
        }
        async *createMessagesForAgentToolEvent(e, t, n) {
          if (e.step.kind !== "agent-tool") return;
          const i = e.step,
            r = t.composerId,
            s = i.tool,
            o = BF_(s);
          if (!o) {
            this.logService.warn(`[mock agent] unknown agent-tool ${i.tool}`);
            return;
          }
          const a = o.buildToolCall(i.toolCallId, i.args);
          if (o.isStreaming === !0) {
            const c = new GGi({
                callId: i.toolCallId,
                toolCall: a,
                modelCallId: i.toolCallId
              }),
              l = new dy({
                message: {
                  case: "partialToolCall",
                  value: c
                }
              });
            yield new BG({
              message: {
                case: "interactionUpdate",
                value: l
              }
            });
          } else {
            const c = new $wt({
                callId: i.toolCallId,
                toolCall: a,
                modelCallId: i.toolCallId
              }),
              l = new dy({
                message: {
                  case: "toolCallStarted",
                  value: c
                }
              });
            yield new BG({
              message: {
                case: "interactionUpdate",
                value: l
              }
            });
          }
          if (o.buildExecMessage !== void 0) {
            const c = o.buildExecMessage(i.toolCallId, i.args);
            n.add(i.toolCallId), this.logService.info(`[mock agent] tracking pending exec tool call ${i.toolCallId}`);
            const l = i.execDelayMs;
            l !== void 0 && l > 0 ? (this.logService.info(`[mock agent] scheduling delayed exec message for ${i.toolCallId} in ${l}ms`), setTimeout(() => {
              const u = {
                kind: "delayed-exec",
                toolCallId: i.toolCallId,
                execServerMessage: c
              };
              t.events.push(u);
            }, l)) : yield new BG({
              message: {
                case: "execServerMessage",
                value: c
              }
            });
          } else if (o.isStreaming === !0) {
            let c = a;
            if (i.tool === "edit") {
              const p = i;
              c = await this.performMockEdit(a, p.args, r, i.toolCallId);
            } else if (i.tool === "create_plan") {
              const p = i;
              c = this.performMockCreatePlan(a, p.args);
            }
            const l = i.completionDelayMs;
            l !== void 0 && l > 0 && (await new Promise(p => setTimeout(p, l)));
            const u = new gtt({
                callId: i.toolCallId,
                toolCall: c,
                modelCallId: i.toolCallId
              }),
              h = new dy({
                message: {
                  case: "toolCallCompleted",
                  value: u
                }
              });
            yield new BG({
              message: {
                case: "interactionUpdate",
                value: h
              }
            });
          } else if (i.tool === "task" && i.args.execute === !0) {
            const c = i,
              l = t.conversationId ?? t.composerId,
              u = new wte({
                id: 1,
                message: {
                  case: "subagentArgs",
                  value: new _tt({
                    toolCallId: i.toolCallId,
                    subagentType: c.args.subagent_type ?? "generalPurpose",
                    modelId: c.args.model ?? "",
                    prompt: c.args.prompt,
                    parentConversationId: l,
                    rootParentConversationId: l,
                    ...(c.args.resume !== void 0 ? {
                      resumeAgentId: c.args.resume
                    } : {}),
                    ...(c.args.external_link_attachments !== void 0 && c.args.external_link_attachments.length > 0 ? {
                      selectedContext: new Ste({
                        externalLinks: c.args.external_link_attachments.map((h, p) => new CGi({
                          url: h,
                          uuid: `${i.toolCallId}-attachment-${p}`
                        }))
                      })
                    } : {})
                  })
                }
              });
            n.add(i.toolCallId), this.logService.info(`[mock agent] emitting subagent exec message for task ${i.toolCallId}`), yield new BG({
              message: {
                case: "execServerMessage",
                value: u
              }
            });
          } else if (o.buildCompletedToolCall !== void 0) {
            const c = new gtt({
              callId: i.toolCallId,
              toolCall: o.buildCompletedToolCall(i.toolCallId, i.args),
              modelCallId: i.toolCallId
            });
            yield new BG({
              message: {
                case: "interactionUpdate",
                value: new dy({
                  message: {
                    case: "toolCallCompleted",
                    value: c
                  }
                })
              }
            });
          }
        }
        async *createMessagesForMcpToolCall(e, t) {
          const n = e.params.case === "callMcpToolParams" ? e.params.value : void 0,
            i = n?.server ?? "",
            r = n?.toolName ?? "",
            s = {};
          if (n?.toolArgs?.fields) for (const [u, h] of Object.entries(n.toolArgs.fields)) s[u] = h;
          const o = new ctt({
              name: `mcp-${i}-${r}`,
              toolCallId: e.toolCallId,
              providerIdentifier: i,
              toolName: r,
              args: s
            }),
            a = new ng({
              tool: {
                case: "mcpToolCall",
                value: new xwt({
                  args: o
                })
              }
            });
          yield new BG({
            message: {
              case: "interactionUpdate",
              value: new dy({
                message: {
                  case: "toolCallStarted",
                  value: new $wt({
                    callId: e.toolCallId,
                    toolCall: a,
                    modelCallId: e.toolCallId
                  })
                }
              })
            }
          });
          const c = this.instantiationService.invokeFunction(u => u.get(NTt));
          if (!c.getMcpToolApprovalForAppCall({
            toolName: r,
            serverIdentifier: i,
            composerId: t.composerId
          }).approved) {
            const h = await this.instantiationService.invokeFunction(p => p.get(Qs)).getComposerHandleById(t.composerId);
            h && (this.logService.info(`[mock agent] MCP tool "${i}:${r}" needs approval, routing through decisions service`), await c.handleApprovalRequest(h, {
              toolCallId: e.toolCallId,
              operation: {
                type: "mcp",
                details: {
                  name: `mcp-${i}-${r}`,
                  toolName: r,
                  providerIdentifier: i,
                  args: {},
                  reason: "notInAllowlist",
                  canAllowlist: !0
                }
              }
            }));
          }
          yield new BG({
            message: {
              case: "interactionUpdate",
              value: new dy({
                message: {
                  case: "toolCallCompleted",
                  value: new gtt({
                    callId: e.toolCallId,
                    toolCall: a,
                    modelCallId: e.toolCallId
                  })
                }
              })
            }
          });
        }
        isProtectedPath(e) {
          const t = e.replace(/\\/g, "/");
          if (t.startsWith(".vscode/") || t === ".vscode") return "Protected .vscode directory";
          if (t.startsWith(".git/") || t === ".git") return "Protected .git directory";
          if (t.startsWith(".cursor/") || t === ".cursor") return "Protected .cursor directory";
          if (t.endsWith(".code-workspace")) return "Protected .code-workspace file";
        }
        async performMockEdit(e, t, n, i) {
          if (e.tool.case !== "editToolCall") throw new Error("Expected editToolCall");
          const r = e.tool.value;
          try {
            let o = function (Z) {
              const X = Z.replace(/-/g, ""),
                K = new Uint8Array(X.length / 2);
              for (let Q = 0; Q < K.length; Q++) {
                const te = X.slice(Q * 2, Q * 2 + 2);
                K[Q] = Number.parseInt(te, 16);
              }
              return K;
            };
            var s = o;
            const a = this.instantiationService.invokeFunction(Z => Z.get(Mi)),
              c = this.instantiationService.invokeFunction(Z => Z.get(ei)),
              l = this.instantiationService.invokeFunction(Z => Z.get(iP)),
              u = this.instantiationService.invokeFunction(Z => Z.get(Qs)),
              h = this.isProtectedPath(t.path);
            if (h) {
              const Z = `${h}: ${t.path}`,
                X = new mhe({
                  result: {
                    case: "error",
                    value: new stt({
                      path: t.path,
                      error: Z,
                      modelVisibleError: Z
                    })
                  }
                });
              return new ng({
                tool: {
                  case: "editToolCall",
                  value: new woe({
                    args: r.args,
                    result: X
                  })
                }
              });
            }
            const p = u.getComposerDataIfLoaded(n),
              f = p?.selectedSubComposerId ?? n,
              v = u.getComposerDataIfLoaded(f);
            let b = v ?? p;
            const y = b?.subagentInfo?.parentComposerId,
              w = y !== void 0 ? u.getComposerDataIfLoaded(y) : void 0,
              E = p?.applied === !0 || v?.applied === !0 || w?.applied === !0;
            let x = E ? void 0 : b?.gitWorktree?.worktreePath;
            const A = (() => {
                if (nN(t.path)) return Ae.file(t.path);
                if (x !== void 0) return Ae.file(Lw(x, t.path));
                if (E) return c.resolveRelativePath(t.path);
                const Z = eTt(t.path, c, b);
                return Z || c.resolveRelativePath(t.path);
              })(),
              M = c.getWorkspace().folders;
            if (M.length > 0 && (await l.reloadCursorIgnoreForDirectory(M[0].uri)), await l.shouldIgnoreUri(A, b)) {
              const Z = `File is blocked by .cursorignore: ${t.path}`,
                X = new mhe({
                  result: {
                    case: "error",
                    value: new stt({
                      path: t.path,
                      error: Z,
                      modelVisibleError: Z
                    })
                  }
                });
              return new ng({
                tool: {
                  case: "editToolCall",
                  value: new woe({
                    args: r.args,
                    result: X
                  })
                }
              });
            }
            const L = await a.exists(A),
              O = async Z => {
                const X = this.instantiationService.invokeFunction(ne => ne.get(_n)),
                  K = new TextEncoder(),
                  Q = Vh(),
                  te = Z.targetUri.scheme === "file" ? Z.targetUri.fsPath : Z.targetUri.path,
                  ee = f === n ? [f] : [f, n];
                for (const ne of ee) {
                  const oe = u.getHandleIfLoaded(ne) ?? (await u.getComposerHandleById(ne));
                  if (!oe) continue;
                  const ce = new AN(X, ne);
                  let ue = u.getComposerData(oe)?.conversationState?.fileStatesV2?.[te]?.initialContent;
                  ue === void 0 && Z.beforeContent !== void 0 && (ue = o(zn()), await ce.setBlob(Q, ue, K.encode(Z.beforeContent)));
                  let de;
                  Z.afterContent !== void 0 && (de = o(zn()), await ce.setBlob(Q, de, K.encode(Z.afterContent))), u.updateComposerDataSetStore(oe, pe => {
                    pe("conversationState", "fileStatesV2", te, new Reo({
                      content: de,
                      initialContent: ue
                    }));
                  });
                }
              };
            if (!L && t.old_string === "") {
              const Z = t.new_string;
              await a.writeFile(A, Ai.fromString(Z)), await O({
                targetUri: A,
                beforeContent: void 0,
                afterContent: Z
              });
              const X = this.instantiationService.invokeFunction(ee => ee.get(M4n)),
                K = {
                  path: t.path,
                  before: void 0,
                  after: Z,
                  metadata: {
                    toolCallId: i
                  }
                };
              await X.handleFileChange(f, K);
              const Q = new fGt({
                  path: t.path,
                  beforeFullFileContent: void 0,
                  afterFullFileContent: Z
                }),
                te = new mhe({
                  result: {
                    case: "success",
                    value: Q
                  }
                });
              return new ng({
                tool: {
                  case: "editToolCall",
                  value: new woe({
                    args: r.args,
                    result: te
                  })
                }
              });
            }
            if (!L) {
              const Z = `File not found: ${t.path}`,
                X = new mhe({
                  result: {
                    case: "error",
                    value: new stt({
                      path: t.path,
                      error: Z,
                      modelVisibleError: Z
                    })
                  }
                });
              return new ng({
                tool: {
                  case: "editToolCall",
                  value: new woe({
                    args: r.args,
                    result: X
                  })
                }
              });
            }
            const F = A,
              B = (await a.readFile(A)).value.toString(),
              G = B.replace(t.old_string, t.new_string);
            if (t.old_string !== "" && B === G) {
              const Z = "The string to replace was not found in the file.",
                X = new mhe({
                  result: {
                    case: "error",
                    value: new stt({
                      path: t.path,
                      error: Z,
                      modelVisibleError: Z
                    })
                  }
                });
              return new ng({
                tool: {
                  case: "editToolCall",
                  value: new woe({
                    args: r.args,
                    result: X
                  })
                }
              });
            }
            await a.writeFile(F, Ai.fromString(G)), await O({
              targetUri: F,
              beforeContent: B,
              afterContent: G
            });
            const j = this.instantiationService.invokeFunction(Z => Z.get(M4n)),
              q = {
                path: t.path,
                before: B,
                after: G,
                metadata: {
                  toolCallId: i
                }
              };
            await j.handleFileChange(f, q);
            const z = new fGt({
                path: t.path,
                beforeFullFileContent: B,
                afterFullFileContent: G
              }),
              Y = new mhe({
                result: {
                  case: "success",
                  value: z
                }
              });
            return new ng({
              tool: {
                case: "editToolCall",
                value: new woe({
                  args: r.args,
                  result: Y
                })
              }
            });
          } catch (o) {
            const a = o instanceof Error ? o.message : String(o),
              c = new mhe({
                result: {
                  case: "error",
                  value: new stt({
                    path: t.path,
                    error: a,
                    modelVisibleError: a
                  })
                }
              });
            return new ng({
              tool: {
                case: "editToolCall",
                value: new woe({
                  args: r.args,
                  result: c
                })
              }
            });
          }
        }
        performMockCreatePlan(e, t) {
          if (e.tool.case !== "createPlanToolCall") throw new Error("Expected createPlanToolCall");
          const n = e.tool.value,
            i = new ltt({
              result: {
                case: "success",
                value: new TNn()
              },
              planUri: ""
            });
          return new ng({
            tool: {
              case: "createPlanToolCall",
              value: new _Gt({
                args: n.args,
                result: i
              })
            }
          });
        }
        cleanupStream(e, t) {
          const n = this.activeStreams.get(e);
          if (n === void 0) return;
          this.activeStreams.delete(e), n.signal.removeEventListener("abort", n.abortListener), t !== void 0 && !(t instanceof Ml) ? n.mock.events.error(t) : n.mock.events.end();
          const i = n.mock;
          i.conversationId = void 0, i.requestId = void 0, this.pendingMocks.delete(i.mockId);
        }
      };
    }
  }),
  D4n,
  Usr,
  f$h,
  $sr,
  Hsr = W({
    "mockAgentStreamService.js"() {
      "use strict";

      I(), we(), nt(), Xn(), Mn(), jr(), UF_(), D4n = Zu("mockAgentStreamService"), Usr = class extends Ee {
        constructor(e, t) {
          super(), this._controller = new g$h(e, t);
        }
        get isAvailable() {
          return !0;
        }
        createMock(e) {
          return this._controller.createMock(e);
        }
        pushEvent(e, t) {
          this._controller.pushEvent(e, t);
        }
        completeMock(e) {
          this._controller.completeMock(e);
        }
        disposeMock(e) {
          this._controller.disposeMock(e);
        }
        abortMock(e) {
          this.disposeMock(e);
        }
        getMockStream(e, t, n, i) {
          return this._controller.getMockStream(e, t, n, i);
        }
        getRecordedRunRequests() {
          return this._controller.getRecordedRunRequests();
        }
      }, Usr = re([C(0, Gn), C(1, wt)], Usr), f$h = class {
        get isAvailable() {
          return !1;
        }
        createMock(e) {
          throw new Error("MockAgentStreamService is not available (enableSmokeTestDriver must be true)");
        }
        pushEvent(e, t) {
          throw new Error("MockAgentStreamService is not available (enableSmokeTestDriver must be true)");
        }
        completeMock(e) {
          throw new Error("MockAgentStreamService is not available (enableSmokeTestDriver must be true)");
        }
        disposeMock(e) {
          throw new Error("MockAgentStreamService is not available (enableSmokeTestDriver must be true)");
        }
        abortMock(e) {
          this.disposeMock(e);
        }
        getMockStream(e, t, n, i) {}
        getRecordedRunRequests() {
          return [];
        }
      }, $sr = class extends Ee {
        constructor(e, t, n) {
          super(), e.enableSmokeTestDriver === !0 && e.smokeTestUseRealAgentHttp !== !0 ? this._delegate = new Usr(t, n) : this._delegate = new f$h();
        }
        get isAvailable() {
          return this._delegate.isAvailable;
        }
        createMock(e) {
          return this._delegate.createMock(e);
        }
        pushEvent(e, t) {
          this._delegate.pushEvent(e, t);
        }
        completeMock(e) {
          this._delegate.completeMock(e);
        }
        disposeMock(e) {
          this._delegate.disposeMock(e);
        }
        abortMock(e) {
          this.disposeMock(e);
        }
        getMockStream(e, t, n, i) {
          return this._delegate.getMockStream(e, t, n, i);
        }
        getRecordedRunRequests() {
          return this._delegate.getRecordedRunRequests();
        }
      }, $sr = re([C(0, nr), C(1, Gn), C(2, wt)], $sr), un(D4n, $sr, 1, 1);
    }
  }),
  v$h,
  $F_ = W({
    "nalClientTraceLogger.js"() {
      "use strict";

      I(), B1t(), gn(), Qt(), Il(), Fo(), UR(), v$h = class {
        constructor(e, t, n, i) {
          this.requestId = e, this.fileAppendService = t, this.workspaceContextService = n, this.pathService = i, this.pendingLines = [], this.logFilePath = null, this.initialized = !1, this.initPromise = null, this.flushDelayer = new qO(100);
        }
        async initialize() {
          if (!this.initialized) {
            if (this.initPromise) return this.initPromise;
            this.initPromise = this.doInitialize(), await this.initPromise;
          }
        }
        async doInitialize() {
          const e = await mH(this.workspaceContextService.getWorkspace(), this.pathService);
          if (e.scheme !== "file") {
            console.warn("[nal-trace] Non-local Cursor project directory, skipping trace logging");
            return;
          }
          this.logFilePath = Ae.joinPath(e, "nal-traces", jzt(this.requestId), "client.ndjson").fsPath, await this.fileAppendService.ensureDir(this.logFilePath), this.initialized = !0;
        }
        logMessage(e, t) {
          const {
              messageCase: n,
              messageSubCase: i
            } = ZGv(e),
            r = e.toJson(),
            s = JSON.stringify(r),
            o = {
              prefix: "[nal-trace]",
              timestamp: new Date().toISOString(),
              requestId: this.requestId,
              direction: t,
              messageCase: n,
              messageSubCase: i,
              messageContent: r,
              messageBinarySizeBytes: e.toBinary().byteLength,
              messageJsonSizeBytes: Ai.fromString(s).byteLength
            },
            a = JSON.stringify(o);
          this.pendingLines.push(a), this.flushDelayer.isTriggered() || this.flushDelayer.trigger(() => this.flush());
        }
        async flush() {
          if (await this.initialize(), !this.logFilePath || this.pendingLines.length === 0) return;
          const e = this.pendingLines;
          this.pendingLines = [];
          const t = e.join(`
`) + `
`;
          try {
            await this.fileAppendService.appendFile(this.logFilePath, t);
          } catch (n) {
            console.error("[nal-trace] Failed to write trace log:", n), this.pendingLines = [...e, ...this.pendingLines];
          }
        }
        async finalize() {
          this.flushDelayer.cancel(), await this.flushDelayer.trigger(() => this.flush(), 0);
        }
      };
    }
  }),
  rrt,
  OTt = W({
    "shellEnvironmentService.js"() {
      "use strict";

      I(), nt(), rrt = vn("shellEnvironmentService");
    }
  }),
  k2o,
  _$h = W({
    "agentExecProviderServiceId.js"() {
      "use strict";

      I(), nt(), k2o = vn("agentExecProviderService");
    }
  });