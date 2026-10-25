var HFf,
  WFf,
  Vc0 = L({
    "mockAgentStreamController.js"() {
      "use strict";

      E(), Ef(), Gd(), Su(), XFe(), oyt(), Agn(), WCr(), MBt(), Zse(), ABt(), RBt(), xtt(), ZCr(), zke(), Fgn(), moi(), nyt(), Ctt(), fW(), Mte(), IBt(), byt(), Dte(), Isi(), Ntt(), og(), Lu(), qu(), Kg(), za(), bi(), Gl(), Sn(), ta(), fs(), er(), wr(), cG(), Hl(), rPn(), UFf(), JCe(), x2(), HFf = {
        delete: {
          buildToolCall: (t, e) => {
            const n = new xgn({
                path: e.path,
                toolCallId: t
              }),
              i = new xBt({
                args: n
              });
            return new Xm({
              tool: {
                case: "deleteToolCall",
                value: i
              }
            });
          },
          buildExecMessage: (t, e) => {
            const n = new xgn({
              path: e.path,
              toolCallId: t
            });
            return new Qde({
              id: 1,
              message: {
                case: "deleteArgs",
                value: n
              }
            });
          }
        },
        read: {
          buildToolCall: (t, e) => {
            const n = new UAe({
              args: {
                path: e.path,
                offset: e.offset,
                limit: e.limit
              }
            });
            return new Xm({
              tool: {
                case: "readToolCall",
                value: n
              }
            });
          },
          buildExecMessage: (t, e) => {
            const n = new poi({
              path: e.path,
              offset: e.offset,
              limit: e.limit,
              toolCallId: t
            });
            return new Qde({
              id: 1,
              message: {
                case: "readArgs",
                value: n
              }
            });
          }
        },
        ls: {
          buildToolCall: (t, e) => {
            const n = new rgn({
                path: e.path,
                ignore: e.ignore ? [...e.ignore] : [],
                toolCallId: t
              }),
              i = new DBt({
                args: n
              });
            return new Xm({
              tool: {
                case: "lsToolCall",
                value: i
              }
            });
          },
          buildExecMessage: (t, e) => {
            const n = new rgn({
              path: e.path,
              ignore: e.ignore ? [...e.ignore] : [],
              toolCallId: t
            });
            return new Qde({
              id: 1,
              message: {
                case: "lsArgs",
                value: n
              }
            });
          }
        },
        grep: {
          buildToolCall: (t, e) => {
            const n = new Jbt({
                pattern: e.pattern,
                path: e.path,
                glob: e.glob,
                outputMode: e.outputMode,
                contextBefore: e.contextBefore,
                contextAfter: e.contextAfter,
                context: e.context,
                caseInsensitive: e.caseInsensitive,
                type: e.type,
                headLimit: e.headLimit,
                multiline: e.multiline,
                toolCallId: t
              }),
              i = new a6e({
                args: n
              });
            return new Xm({
              tool: {
                case: "grepToolCall",
                value: i
              }
            });
          },
          buildExecMessage: (t, e) => {
            const n = new Jbt({
              pattern: e.pattern,
              path: e.path,
              glob: e.glob,
              outputMode: e.outputMode,
              contextBefore: e.contextBefore,
              contextAfter: e.contextAfter,
              context: e.context,
              caseInsensitive: e.caseInsensitive,
              type: e.type,
              headLimit: e.headLimit,
              multiline: e.multiline,
              toolCallId: t
            });
            return new Qde({
              id: 1,
              message: {
                case: "grepArgs",
                value: n
              }
            });
          }
        },
        shell: {
          buildToolCall: (t, e) => {
            const n = $Ff(t, e),
              i = new Yse({
                args: n
              });
            return new Xm({
              tool: {
                case: "shellToolCall",
                value: i
              }
            });
          },
          buildExecMessage: (t, e) => {
            const n = $Ff(t, e);
            return new Qde({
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
          buildToolCall: (t, e) => {
            const n = new Ltt({
                path: e.path,
                streamContent: `<<<<<<< SEARCH
${e.old_string}
=======
${e.new_string}
>>>>>>> REPLACE`
              }),
              i = new Lte({
                args: n
              });
            return new Xm({
              tool: {
                case: "editToolCall",
                value: i
              }
            });
          }
        },
        create_plan: {
          isStreaming: !0,
          buildToolCall: (t, e) => {
            const n = o => {
                switch (o) {
                  case "pending":
                    return sF.PENDING;
                  case "in_progress":
                    return sF.IN_PROGRESS;
                  case "completed":
                    return sF.COMPLETED;
                  case "cancelled":
                    return sF.CANCELLED;
                  default:
                    return sF.PENDING;
                }
              },
              i = o => o ? o.map(a => new jAe({
                id: a.id,
                content: a.content,
                status: n(a.status),
                dependencies: a.dependencies ? [...a.dependencies] : []
              })) : [],
              r = new OBt({
                plan: e.plan,
                overview: e.overview ?? "",
                name: e.name ?? "",
                todos: i(e.todos),
                isProject: e.is_project ?? !1,
                phases: e.phases?.map(o => ({
                  name: o.name,
                  todos: i(o.todos)
                })) ?? []
              }),
              s = new LBt({
                args: r
              });
            return new Xm({
              tool: {
                case: "createPlanToolCall",
                value: s
              }
            });
          }
        },
        task: {
          buildToolCall: (t, e) => {
            const n = new dyt({
              args: {
                prompt: e.prompt,
                description: e.description ?? e.prompt,
                model: e.model,
                resume: e.resume,
                subagentType: e.subagent_type ? jFf(e.subagent_type) : void 0
              }
            });
            return new Xm({
              tool: {
                case: "taskToolCall",
                value: n
              }
            });
          },
          buildCompletedToolCall: (t, e) => {
            const n = new dyt({
              args: {
                prompt: e.prompt,
                description: e.description ?? e.prompt,
                model: e.model,
                resume: e.resume,
                subagentType: e.subagent_type ? jFf(e.subagent_type) : void 0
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
            return new Xm({
              tool: {
                case: "taskToolCall",
                value: n
              }
            });
          }
        }
      }, WFf = class {
        constructor(t, e) {
          this.pendingMocks = new Map(), this.activeStreams = new Map(), this.interactionQueryIdCounter = 0, this.recordedRunRequests = [], this.logService = t, this.instantiationService = e;
        }
        createMock(t) {
          const e = xi(),
            n = {
              mockId: e,
              composerId: t,
              events: new mPe(void 0),
              pendingExecToolCallIds: new Set()
            };
          return this.pendingMocks.set(e, n), this.logService.info(`[mock agent] created mock ${e} (composer=${t})`), e;
        }
        createMockEvent(t) {
          if (t.kind !== "tool-call") return {
            step: t
          };
          try {
            const e = Gke.fromJsonString(JSON.stringify(t.toolCall));
            return {
              step: t,
              parsedToolCall: e
            };
          } catch (e) {
            const n = e instanceof Error ? e.message : String(e);
            throw new Error(`Failed to parse tool call event: ${n}`);
          }
        }
        pushEvent(t, e) {
          const n = this.pendingMocks.get(t);
          if (n === void 0) throw new Error(`Mock agent stream ${t} not found`);
          const i = this.createMockEvent(e);
          n.events.push(i), this.logService.info(`[mock agent] pushed event for mock ${t} (kind=${e.kind})`);
        }
        async completeMock(t) {
          const e = this.pendingMocks.get(t);
          if (e === void 0) {
            this.logService.warn(`[mock agent] completeMock called for unknown mock ${t}`);
            return;
          }
          e.pendingExecToolCallIds.size > 0 && (this.logService.info(`[mock agent] waiting for ${e.pendingExecToolCallIds.size} pending exec tool calls to complete`), await this.waitForPendingExecToolCalls(e)), e.events.push({
            step: {
              kind: "turn-ended"
            }
          }), e.events.end(), this.logService.info(`[mock agent] completed mock ${t}`);
        }
        async waitForPendingExecToolCalls(t) {
          const e = this.instantiationService.invokeFunction(a => a.get(no)),
            n = await e.getComposerHandleById(t.composerId);
          if (!n) {
            this.logService.warn(`[mock agent] could not get composer handle for ${t.composerId}`);
            return;
          }
          const i = e.getComposerCapability(n, lo.TOOL_FORMER);
          if (!i) {
            this.logService.warn(`[mock agent] could not get ToolFormer for ${t.composerId}`);
            return;
          }
          const r = 1e4,
            s = 100,
            o = Date.now();
          for (; t.pendingExecToolCallIds.size > 0 && Date.now() - o < r;) {
            for (const a of [...t.pendingExecToolCallIds]) {
              const l = i.getBubbleIdByToolCallId(a);
              if (!l) continue;
              const c = i.getBubbleData(l);
              (c?.status === "completed" || c?.status === "error") && (t.pendingExecToolCallIds.delete(a), this.logService.info(`[mock agent] tool call ${a} completed with status ${c.status}`));
            }
            t.pendingExecToolCallIds.size > 0 && (await new Promise(a => setTimeout(a, s)));
          }
          t.pendingExecToolCallIds.size > 0 && this.logService.warn(`[mock agent] timed out waiting for pending exec tool calls: ${[...t.pendingExecToolCallIds].join(", ")}`);
        }
        disposeMock(t) {
          const e = this.pendingMocks.get(t);
          if (e === void 0) {
            this.logService.warn(`[mock agent] disposeMock called for unknown mock ${t}`);
            return;
          }
          const n = e.conversationId,
            i = e.requestId;
          if (n !== void 0 && i !== void 0) {
            const r = `${n}:${i}`;
            this.logService.info(`[mock agent] disposing active mock ${t} (streamKey=${r})`), this.cleanupStream(r, new Mc());
          } else this.logService.info(`[mock agent] disposing pending mock ${t}`), this.pendingMocks.delete(t), e.events.error(new Mc());
        }
        abortMock(t) {
          this.disposeMock(t);
        }
        async buildSyntheticCheckpointMessage(t) {
          const e = t.conversationId ?? t.composerId,
            n = this.instantiationService.invokeFunction(b => b.get(no)),
            i = this.instantiationService.invokeFunction(b => b.get(yi)),
            r = await n.getComposerHandleById(e),
            s = r ? n.getLastHumanBubbleId(r) : void 0,
            o = r?.data.conversationState,
            a = o?.turns ?? [],
            l = a.length,
            c = new TextEncoder(),
            u = c.encode(`mock-turn-${t.mockId}-${l}`),
            d = c.encode(`mock-usermsg-${t.mockId}-${l}`),
            h = new Qk({
              text: "",
              messageId: s ?? e
            }),
            p = new UD(i, e),
            f = Yp();
          await p.setBlob(f, d, h.toBinary());
          const g = new vW({
            turn: {
              case: "agentConversationTurn",
              value: new zBt({
                userMessage: d,
                steps: []
              })
            }
          });
          await p.setBlob(f, u, g.toBinary());
          const _ = new mg({
            ...o,
            turns: [...a, u]
          });
          return this.logService.info(`[mock agent] built synthetic checkpoint for mock ${t.mockId} (turns=${_.turns.length}, messageId=${s ?? e})`), new mJ({
            message: {
              case: "conversationCheckpointUpdate",
              value: _
            }
          });
        }
        getMockStream(t, e, n, i) {
          i !== void 0 && this.recordRunRequest(t, i);
          const r = this.pickPendingMock(t);
          if (r === void 0) return;
          r.composerId = t, r.conversationId = t, r.requestId = e;
          const s = `${t}:${e}`,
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
        recordRunRequest(t, e) {
          const n = e.action?.action.case === "userMessageAction" ? e.action.action.value.userMessage : void 0;
          this.recordedRunRequests.push({
            conversationId: t,
            subagentTypeName: e.subagentTypeName || void 0,
            modelId: e.requestedModel?.modelId || e.modelDetails?.modelId || void 0,
            maxMode: e.requestedModel?.maxMode ?? e.modelDetails?.maxMode,
            parameters: (e.requestedModel?.parameters ?? []).map(i => ({
              id: i.id,
              value: i.value
            })),
            externalLinkCount: n?.selectedContext?.externalLinks.length ?? 0
          });
        }
        getRecordedRunRequests() {
          return this.recordedRunRequests.map(t => ({
            ...t,
            parameters: t.parameters.map(e => ({
              ...e
            }))
          }));
        }
        pickPendingMock(t) {
          for (const e of this.pendingMocks.values()) if (e.conversationId === void 0 && e.composerId === t) return e;
          for (const e of this.pendingMocks.values()) if (e.conversationId === void 0) return e;
        }
        async *createStreamFromEvents(t, e) {
          try {
            let n = 0;
            for await (const i of t.events) {
              if (n++, "kind" in i && i.kind === "delayed-exec") {
                const s = i;
                this.logService.info(`[mock agent] emitting delayed exec message for ${s.toolCallId}`), yield new mJ({
                  message: {
                    case: "execServerMessage",
                    value: s.execServerMessage
                  }
                });
                continue;
              }
              const r = i;
              if (r.step.kind === "checkpoint") try {
                const s = this.buildSyntheticCheckpointMessage(t),
                  o = new Promise(l => setTimeout(() => l(void 0), 3e3)),
                  a = await Promise.race([s, o]);
                a ? yield a : this.logService.warn(`[mock agent] synthetic checkpoint timed out for mock ${t.mockId}, skipping`);
              } catch (s) {
                this.logService.warn(`[mock agent] failed to build synthetic checkpoint for mock ${t.mockId}, skipping`, s instanceof Error ? s : void 0);
              } else if (r.step.kind === "agent-tool") for await (const s of this.createMessagesForAgentToolEvent(r, t, t.pendingExecToolCallIds)) yield s;else if (r.step.kind === "tool-call" && r.parsedToolCall?.tool === St.CALL_MCP_TOOL) for await (const s of this.createMessagesForMcpToolCall(r.parsedToolCall, t)) yield s;else yield this.createMessageForEvent(r);
            }
            this.logService.info(`[mock agent] stream ${e} completed with ${n} events`);
          } catch (n) {
            const i = n instanceof Error ? n : new Error(String(n));
            throw this.logService.error(`[mock agent] stream error for ${e}`, i), this.cleanupStream(e, i), i;
          } finally {
            this.cleanupStream(e, void 0);
          }
        }
        nextInteractionQueryId() {
          return this.interactionQueryIdCounter += 1, this.interactionQueryIdCounter;
        }
        createInteractionQueryMessage(t) {
          if (t.tool !== St.SWITCH_MODE) return;
          if (t.params.case !== "switchModeParams") {
            this.logService.warn("[mock agent] switch mode tool call missing switch_mode_params");
            return;
          }
          const e = t.params.value,
            n = new Tsi({
              targetModeId: e.toModeId,
              explanation: e.explanation,
              toolCallId: t.toolCallId
            }),
            i = new QBt({
              id: this.nextInteractionQueryId(),
              query: {
                case: "switchModeRequestQuery",
                value: new wjo({
                  args: n
                })
              }
            });
          return new mJ({
            message: {
              case: "interactionQuery",
              value: i
            }
          });
        }
        createMessageForEvent(t) {
          if (t.step.kind === "tool-call") {
            const n = t.parsedToolCall ?? Gke.fromJsonString(JSON.stringify(t.step.toolCall));
            if (n.tool === St.CALL_MCP_TOOL && n.params.case === "callMcpToolParams") {
              const r = n.params.value,
                s = new Btt({
                  args: new W$e({
                    name: `mcp-${r.server}-${r.toolName}`,
                    toolCallId: n.toolCallId,
                    providerIdentifier: r.server,
                    toolName: r.toolName
                  })
                }),
                o = new Xm({
                  tool: {
                    case: "mcpToolCall",
                    value: s
                  }
                });
              return new mJ({
                message: {
                  case: "interactionUpdate",
                  value: new Ik({
                    message: {
                      case: "toolCallStarted",
                      value: new XBt({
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
            return i || (this.logService.warn("[mock agent] unsupported client-side tool call in mock stream"), new mJ({
              message: {
                case: "interactionUpdate",
                value: new Ik({
                  message: {
                    case: "textDelta",
                    value: new YBt({
                      text: ""
                    })
                  }
                })
              }
            }));
          }
          let e;
          if (t.step.kind === "error") throw this.createConnectErrorFromStep(t.step);
          return t.step.kind === "thinking" ? e = new Ik({
            message: {
              case: "thinkingDelta",
              value: new ioi({
                text: t.step.value
              })
            }
          }) : t.step.kind === "thinking-complete" ? e = new Ik({
            message: {
              case: "thinkingCompleted",
              value: new roi({})
            }
          }) : t.step.kind === "text" ? e = new Ik({
            message: {
              case: "textDelta",
              value: new YBt({
                text: t.step.value
              })
            }
          }) : t.step.kind === "turn-ended" ? e = new Ik({
            message: {
              case: "turnEnded",
              value: new soi({})
            }
          }) : e = new Ik({
            message: {
              case: "textDelta",
              value: new YBt({
                text: ""
              })
            }
          }), new mJ({
            message: {
              case: "interactionUpdate",
              value: e
            }
          });
        }
        mapErrorCode(t) {
          switch (t) {
            case "RATE_LIMITED_CHANGEABLE":
              return ko.RATE_LIMITED_CHANGEABLE;
            case "FREE_USER_RATE_LIMIT_EXCEEDED":
              return ko.FREE_USER_RATE_LIMIT_EXCEEDED;
            case "PRO_USER_RATE_LIMIT_EXCEEDED":
              return ko.PRO_USER_RATE_LIMIT_EXCEEDED;
            case "RESOURCE_EXHAUSTED":
              return ko.RESOURCE_EXHAUSTED;
            case "TIMEOUT":
              return ko.TIMEOUT;
            case "CUSTOM":
              return ko.CUSTOM;
            default:
              {
                let e;
                throw new Error(`Unknown error code: ${t}`);
              }
          }
        }
        createConnectErrorFromStep(t) {
          const e = this.mapErrorCode(t.errorCode),
            n = new Mb({
              error: e,
              details: {
                title: t.title ?? "Error",
                detail: t.detail ?? "An error occurred",
                isRetryable: t.isRetryable ?? !0
              }
            }),
            i = new Ts(t.detail ?? "Mock error", tr.ResourceExhausted);
          return i.details.push({
            type: Mb.typeName,
            value: n.toBinary(),
            debug: n.toJson()
          }), this.logService.info(`[mock agent] throwing mock error (code=${t.errorCode})`), i;
        }
        async *createMessagesForAgentToolEvent(t, e, n) {
          if (t.step.kind !== "agent-tool") return;
          const i = t.step,
            r = e.composerId,
            s = i.tool,
            o = zc0(s);
          if (!o) {
            this.logService.warn(`[mock agent] unknown agent-tool ${i.tool}`);
            return;
          }
          const a = o.buildToolCall(i.toolCallId, i.args);
          if (o.isStreaming === !0) {
            const l = new zTr({
                callId: i.toolCallId,
                toolCall: a,
                modelCallId: i.toolCallId
              }),
              c = new Ik({
                message: {
                  case: "partialToolCall",
                  value: l
                }
              });
            yield new mJ({
              message: {
                case: "interactionUpdate",
                value: c
              }
            });
          } else {
            const l = new XBt({
                callId: i.toolCallId,
                toolCall: a,
                modelCallId: i.toolCallId
              }),
              c = new Ik({
                message: {
                  case: "toolCallStarted",
                  value: l
                }
              });
            yield new mJ({
              message: {
                case: "interactionUpdate",
                value: c
              }
            });
          }
          if (o.buildExecMessage !== void 0) {
            const l = o.buildExecMessage(i.toolCallId, i.args);
            n.add(i.toolCallId), this.logService.info(`[mock agent] tracking pending exec tool call ${i.toolCallId}`);
            const c = i.execDelayMs;
            c !== void 0 && c > 0 ? (this.logService.info(`[mock agent] scheduling delayed exec message for ${i.toolCallId} in ${c}ms`), setTimeout(() => {
              const u = {
                kind: "delayed-exec",
                toolCallId: i.toolCallId,
                execServerMessage: l
              };
              e.events.push(u);
            }, c)) : yield new mJ({
              message: {
                case: "execServerMessage",
                value: l
              }
            });
          } else if (o.isStreaming === !0) {
            let l = a;
            if (i.tool === "edit") {
              const h = i;
              l = await this.performMockEdit(a, h.args, r, i.toolCallId);
            } else if (i.tool === "create_plan") {
              const h = i;
              l = this.performMockCreatePlan(a, h.args);
            }
            const c = i.completionDelayMs;
            c !== void 0 && c > 0 && (await new Promise(h => setTimeout(h, c)));
            const u = new pyt({
                callId: i.toolCallId,
                toolCall: l,
                modelCallId: i.toolCallId
              }),
              d = new Ik({
                message: {
                  case: "toolCallCompleted",
                  value: u
                }
              });
            yield new mJ({
              message: {
                case: "interactionUpdate",
                value: d
              }
            });
          } else if (i.tool === "task" && i.args.execute === !0) {
            const l = i,
              c = e.conversationId ?? e.composerId,
              u = new Qde({
                id: 1,
                message: {
                  case: "subagentArgs",
                  value: new gyt({
                    toolCallId: i.toolCallId,
                    subagentType: l.args.subagent_type ?? "generalPurpose",
                    modelId: l.args.model ?? "",
                    prompt: l.args.prompt,
                    parentConversationId: c,
                    rootParentConversationId: c,
                    ...(l.args.resume !== void 0 ? {
                      resumeAgentId: l.args.resume
                    } : {}),
                    ...(l.args.external_link_attachments !== void 0 && l.args.external_link_attachments.length > 0 ? {
                      selectedContext: new Xse({
                        externalLinks: l.args.external_link_attachments.map((d, h) => new CTr({
                          url: d,
                          uuid: `${i.toolCallId}-attachment-${h}`
                        }))
                      })
                    } : {})
                  })
                }
              });
            n.add(i.toolCallId), this.logService.info(`[mock agent] emitting subagent exec message for task ${i.toolCallId}`), yield new mJ({
              message: {
                case: "execServerMessage",
                value: u
              }
            });
          } else if (o.buildCompletedToolCall !== void 0) {
            const l = new pyt({
              callId: i.toolCallId,
              toolCall: o.buildCompletedToolCall(i.toolCallId, i.args),
              modelCallId: i.toolCallId
            });
            yield new mJ({
              message: {
                case: "interactionUpdate",
                value: new Ik({
                  message: {
                    case: "toolCallCompleted",
                    value: l
                  }
                })
              }
            });
          }
        }
        async *createMessagesForMcpToolCall(t, e) {
          const n = t.params.case === "callMcpToolParams" ? t.params.value : void 0,
            i = n?.server ?? "",
            r = n?.toolName ?? "",
            s = {};
          if (n?.toolArgs?.fields) for (const [u, d] of Object.entries(n.toolArgs.fields)) s[u] = d;
          const o = new W$e({
              name: `mcp-${i}-${r}`,
              toolCallId: t.toolCallId,
              providerIdentifier: i,
              toolName: r,
              args: s
            }),
            a = new Xm({
              tool: {
                case: "mcpToolCall",
                value: new Btt({
                  args: o
                })
              }
            });
          yield new mJ({
            message: {
              case: "interactionUpdate",
              value: new Ik({
                message: {
                  case: "toolCallStarted",
                  value: new XBt({
                    callId: t.toolCallId,
                    toolCall: a,
                    modelCallId: t.toolCallId
                  })
                }
              })
            }
          });
          const l = this.instantiationService.invokeFunction(u => u.get(xYt));
          if (!l.getMcpToolApprovalForAppCall({
            toolName: r,
            serverIdentifier: i,
            composerId: e.composerId
          }).approved) {
            const d = await this.instantiationService.invokeFunction(h => h.get(no)).getComposerHandleById(e.composerId);
            d && (this.logService.info(`[mock agent] MCP tool "${i}:${r}" needs approval, routing through decisions service`), await l.handleApprovalRequest(d, {
              toolCallId: t.toolCallId,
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
          yield new mJ({
            message: {
              case: "interactionUpdate",
              value: new Ik({
                message: {
                  case: "toolCallCompleted",
                  value: new pyt({
                    callId: t.toolCallId,
                    toolCall: a,
                    modelCallId: t.toolCallId
                  })
                }
              })
            }
          });
        }
        isProtectedPath(t) {
          const e = t.replace(/\\/g, "/");
          if (e.startsWith(".vscode/") || e === ".vscode") return "Protected .vscode directory";
          if (e.startsWith(".git/") || e === ".git") return "Protected .git directory";
          if (e.startsWith(".cursor/") || e === ".cursor") return "Protected .cursor directory";
          if (e.endsWith(".code-workspace")) return "Protected .code-workspace file";
        }
        async performMockEdit(t, e, n, i) {
          if (t.tool.case !== "editToolCall") throw new Error("Expected editToolCall");
          const r = t.tool.value;
          try {
            let o = function (z) {
              const K = z.replace(/-/g, ""),
                G = new Uint8Array(K.length / 2);
              for (let Y = 0; Y < G.length; Y++) {
                const Q = K.slice(Y * 2, Y * 2 + 2);
                G[Y] = Number.parseInt(Q, 16);
              }
              return G;
            };
            var s = o;
            const a = this.instantiationService.invokeFunction(z => z.get(Vr)),
              l = this.instantiationService.invokeFunction(z => z.get(kr)),
              c = this.instantiationService.invokeFunction(z => z.get(NE)),
              u = this.instantiationService.invokeFunction(z => z.get(no)),
              d = this.isProtectedPath(e.path);
            if (d) {
              const z = `${d}: ${e.path}`,
                K = new dZ({
                  result: {
                    case: "error",
                    value: new $$e({
                      path: e.path,
                      error: z,
                      modelVisibleError: z
                    })
                  }
                });
              return new Xm({
                tool: {
                  case: "editToolCall",
                  value: new Lte({
                    args: r.args,
                    result: K
                  })
                }
              });
            }
            const h = u.getComposerDataIfLoaded(n),
              f = h?.selectedSubComposerId ?? n,
              g = u.getComposerDataIfLoaded(f);
            let _ = g ?? h;
            const b = _?.subagentInfo?.parentComposerId,
              y = b !== void 0 ? u.getComposerDataIfLoaded(b) : void 0,
              S = h?.applied === !0 || g?.applied === !0 || y?.applied === !0;
            let k = S ? void 0 : _?.gitWorktree?.worktreePath;
            const w = (() => {
                if (Aj(e.path)) return st.file(e.path);
                if (k !== void 0) return st.file(MT(k, e.path));
                if (S) return l.resolveRelativePath(e.path);
                const z = r2n(e.path, l, _);
                return z || l.resolveRelativePath(e.path);
              })(),
              T = l.getWorkspace().folders;
            if (T.length > 0 && (await c.reloadCursorIgnoreForDirectory(T[0].uri)), await c.shouldIgnoreUri(w, _)) {
              const z = `File is blocked by .cursorignore: ${e.path}`,
                K = new dZ({
                  result: {
                    case: "error",
                    value: new $$e({
                      path: e.path,
                      error: z,
                      modelVisibleError: z
                    })
                  }
                });
              return new Xm({
                tool: {
                  case: "editToolCall",
                  value: new Lte({
                    args: r.args,
                    result: K
                  })
                }
              });
            }
            const A = await a.exists(w),
              P = async z => {
                const K = this.instantiationService.invokeFunction(ee => ee.get(yi)),
                  G = new TextEncoder(),
                  Y = Yp(),
                  Q = z.targetUri.scheme === "file" ? z.targetUri.fsPath : z.targetUri.path,
                  X = f === n ? [f] : [f, n];
                for (const ee of X) {
                  const te = u.getHandleIfLoaded(ee) ?? (await u.getComposerHandleById(ee));
                  if (!te) continue;
                  const ie = new UD(K, ee);
                  let se = u.getComposerData(te)?.conversationState?.fileStatesV2?.[Q]?.initialContent;
                  se === void 0 && z.beforeContent !== void 0 && (se = o(xi()), await ie.setBlob(Y, se, G.encode(z.beforeContent)));
                  let oe;
                  z.afterContent !== void 0 && (oe = o(xi()), await ie.setBlob(Y, oe, G.encode(z.afterContent))), u.updateComposerDataSetStore(te, le => {
                    le("conversationState", "fileStatesV2", Q, new J$o({
                      content: oe,
                      initialContent: se
                    }));
                  });
                }
              };
            if (!A && e.old_string === "") {
              const z = e.new_string;
              await a.writeFile(w, Ar.fromString(z)), await P({
                targetUri: w,
                beforeContent: void 0,
                afterContent: z
              });
              const K = this.instantiationService.invokeFunction(X => X.get(x2i)),
                G = {
                  path: e.path,
                  before: void 0,
                  after: z,
                  metadata: {
                    toolCallId: i
                  }
                };
              await K.handleFileChange(f, G);
              const Y = new Ott({
                  path: e.path,
                  beforeFullFileContent: void 0,
                  afterFullFileContent: z
                }),
                Q = new dZ({
                  result: {
                    case: "success",
                    value: Y
                  }
                });
              return new Xm({
                tool: {
                  case: "editToolCall",
                  value: new Lte({
                    args: r.args,
                    result: Q
                  })
                }
              });
            }
            if (!A) {
              const z = `File not found: ${e.path}`,
                K = new dZ({
                  result: {
                    case: "error",
                    value: new $$e({
                      path: e.path,
                      error: z,
                      modelVisibleError: z
                    })
                  }
                });
              return new Xm({
                tool: {
                  case: "editToolCall",
                  value: new Lte({
                    args: r.args,
                    result: K
                  })
                }
              });
            }
            const M = w,
              O = (await a.readFile(w)).value.toString(),
              U = O.replace(e.old_string, e.new_string);
            if (e.old_string !== "" && O === U) {
              const z = "The string to replace was not found in the file.",
                K = new dZ({
                  result: {
                    case: "error",
                    value: new $$e({
                      path: e.path,
                      error: z,
                      modelVisibleError: z
                    })
                  }
                });
              return new Xm({
                tool: {
                  case: "editToolCall",
                  value: new Lte({
                    args: r.args,
                    result: K
                  })
                }
              });
            }
            await a.writeFile(M, Ar.fromString(U)), await P({
              targetUri: M,
              beforeContent: O,
              afterContent: U
            });
            const j = this.instantiationService.invokeFunction(z => z.get(x2i)),
              $ = {
                path: e.path,
                before: O,
                after: U,
                metadata: {
                  toolCallId: i
                }
              };
            await j.handleFileChange(f, $);
            const H = new Ott({
                path: e.path,
                beforeFullFileContent: O,
                afterFullFileContent: U
              }),
              W = new dZ({
                result: {
                  case: "success",
                  value: H
                }
              });
            return new Xm({
              tool: {
                case: "editToolCall",
                value: new Lte({
                  args: r.args,
                  result: W
                })
              }
            });
          } catch (o) {
            const a = o instanceof Error ? o.message : String(o),
              l = new dZ({
                result: {
                  case: "error",
                  value: new $$e({
                    path: e.path,
                    error: a,
                    modelVisibleError: a
                  })
                }
              });
            return new Xm({
              tool: {
                case: "editToolCall",
                value: new Lte({
                  args: r.args,
                  result: l
                })
              }
            });
          }
        }
        performMockCreatePlan(t, e) {
          if (t.tool.case !== "createPlanToolCall") throw new Error("Expected createPlanToolCall");
          const n = t.tool.value,
            i = new syt({
              result: {
                case: "success",
                value: new bsi()
              },
              planUri: ""
            });
          return new Xm({
            tool: {
              case: "createPlanToolCall",
              value: new LBt({
                args: n.args,
                result: i
              })
            }
          });
        }
        cleanupStream(t, e) {
          const n = this.activeStreams.get(t);
          if (n === void 0) return;
          this.activeStreams.delete(t), n.signal.removeEventListener("abort", n.abortListener), e !== void 0 && !(e instanceof Mc) ? n.mock.events.error(e) : n.mock.events.end();
          const i = n.mock;
          i.conversationId = void 0, i.requestId = void 0, this.pendingMocks.delete(i.mockId);
        }
      };
    }
  }),
  A2i,
  Wps,
  GFf,
  Gps,
  qps = L({
    "mockAgentStreamService.js"() {
      "use strict";

      E(), Ve(), kt(), Xi(), Un(), ao(), Vc0(), A2i = gl("mockAgentStreamService"), Wps = class extends at {
        constructor(t, e) {
          super(), this._controller = new WFf(t, e);
        }
        get isAvailable() {
          return !0;
        }
        createMock(t) {
          return this._controller.createMock(t);
        }
        pushEvent(t, e) {
          this._controller.pushEvent(t, e);
        }
        completeMock(t) {
          this._controller.completeMock(t);
        }
        disposeMock(t) {
          this._controller.disposeMock(t);
        }
        abortMock(t) {
          this.disposeMock(t);
        }
        getMockStream(t, e, n, i) {
          return this._controller.getMockStream(t, e, n, i);
        }
        getRecordedRunRequests() {
          return this._controller.getRecordedRunRequests();
        }
      }, Wps = Ae([F(0, Ni), F(1, _n)], Wps), GFf = class {
        get isAvailable() {
          return !1;
        }
        createMock(t) {
          throw new Error("MockAgentStreamService is not available (enableSmokeTestDriver must be true)");
        }
        pushEvent(t, e) {
          throw new Error("MockAgentStreamService is not available (enableSmokeTestDriver must be true)");
        }
        completeMock(t) {
          throw new Error("MockAgentStreamService is not available (enableSmokeTestDriver must be true)");
        }
        disposeMock(t) {
          throw new Error("MockAgentStreamService is not available (enableSmokeTestDriver must be true)");
        }
        abortMock(t) {
          this.disposeMock(t);
        }
        getMockStream(t, e, n, i) {}
        getRecordedRunRequests() {
          return [];
        }
      }, Gps = class extends at {
        constructor(t, e, n) {
          super(), t.enableSmokeTestDriver === !0 && t.smokeTestUseRealAgentHttp !== !0 ? this._delegate = new Wps(e, n) : this._delegate = new GFf();
        }
        get isAvailable() {
          return this._delegate.isAvailable;
        }
        createMock(t) {
          return this._delegate.createMock(t);
        }
        pushEvent(t, e) {
          this._delegate.pushEvent(t, e);
        }
        completeMock(t) {
          this._delegate.completeMock(t);
        }
        disposeMock(t) {
          this._delegate.disposeMock(t);
        }
        abortMock(t) {
          this.disposeMock(t);
        }
        getMockStream(t, e, n, i) {
          return this._delegate.getMockStream(t, e, n, i);
        }
        getRecordedRunRequests() {
          return this._delegate.getRecordedRunRequests();
        }
      }, Gps = Ae([F(0, cs), F(1, Ni), F(2, _n)], Gps), Cn(A2i, Gps, 1, 1);
    }
  }),
  qFf,
  Kc0 = L({
    "nalClientTraceLogger.js"() {
      "use strict";

      E(), slt(), Xn(), Sn(), zo(), za(), A2(), qFf = class {
        constructor(t, e, n, i) {
          this.requestId = t, this.fileAppendService = e, this.workspaceContextService = n, this.pathService = i, this.pendingLines = [], this.logFilePath = null, this.initialized = !1, this.initPromise = null, this.flushDelayer = new lW(100);
        }
        async initialize() {
          if (!this.initialized) {
            if (this.initPromise) return this.initPromise;
            this.initPromise = this.doInitialize(), await this.initPromise;
          }
        }
        async doInitialize() {
          const t = await SX(this.workspaceContextService.getWorkspace(), this.pathService);
          if (t.scheme !== "file") {
            console.warn("[nal-trace] Non-local Cursor project directory, skipping trace logging");
            return;
          }
          this.logFilePath = st.joinPath(t, "nal-traces", WRn(this.requestId), "client.ndjson").fsPath, await this.fileAppendService.ensureDir(this.logFilePath), this.initialized = !0;
        }
        logMessage(t, e) {
          const {
              messageCase: n,
              messageSubCase: i
            } = oSk(t),
            r = t.toJson(),
            s = JSON.stringify(r),
            o = {
              prefix: "[nal-trace]",
              timestamp: new Date().toISOString(),
              requestId: this.requestId,
              direction: e,
              messageCase: n,
              messageSubCase: i,
              messageContent: r,
              messageBinarySizeBytes: t.toBinary().byteLength,
              messageJsonSizeBytes: Ar.fromString(s).byteLength
            },
            a = JSON.stringify(o);
          this.pendingLines.push(a), this.flushDelayer.isTriggered() || this.flushDelayer.trigger(() => this.flush());
        }
        async flush() {
          if (await this.initialize(), !this.logFilePath || this.pendingLines.length === 0) return;
          const t = this.pendingLines;
          this.pendingLines = [];
          const e = t.join(`
`) + `
`;
          try {
            await this.fileAppendService.appendFile(this.logFilePath, e);
          } catch (n) {
            console.error("[nal-trace] Failed to write trace log:", n), this.pendingLines = [...t, ...this.pendingLines];
          }
        }
        async finalize() {
          this.flushDelayer.cancel(), await this.flushDelayer.trigger(() => this.flush(), 0);
        }
      };
    }
  }),
  Tlt,
  pIt = L({
    "shellEnvironmentService.js"() {
      "use strict";

      E(), kt(), Tlt = Qn("shellEnvironmentService");
    }
  }),
  D1l,
  zFf = L({
    "agentExecProviderServiceId.js"() {
      "use strict";

      E(), kt(), D1l = Qn("agentExecProviderService");
    }
  });