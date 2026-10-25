_handleToolResultInner(t, e, n, i) {
          if (t.tool === e.tool && t.result.value !== void 0) {
            let r = t.result.value;
            if (e.tool === St.ASK_QUESTION) {
              const s = r && typeof r == "object" && "isAsync" in r ? r.isAsync : !1;
              if (e.result) {
                const o = e.result,
                  a = r;
                if (o && typeof o == "object" && "answers" in o && a && typeof a == "object" && "answers" in a) {
                  const l = o,
                    c = a,
                    u = qbe(l),
                    d = qbe(c);
                  u && !d && (r = o);
                }
              }
              if (i && s) {
                this.setBubbleData(n, {
                  status: "completed",
                  additionalData: {
                    status: "pending"
                  },
                  attachments: t.attachments ?? e.attachments
                });
                return;
              }
            }
            if (e.tool === St.TODO_WRITE && i && t.result.value && typeof t.result.value == "object" && "finalTodos" in t.result.value) {
              const o = t.result.value.finalTodos;
              if (o && Array.isArray(o)) {
                const a = this.composerDataService.getComposerData(this.getComposerHandle());
                if (a) {
                  const l = a.todos || [],
                    c = AIw(l, o),
                    u = l.map(_ => new lM({
                      id: _.id,
                      content: _.content,
                      status: _.status,
                      dependencies: _.dependencies || []
                    }));
                  t.result.value.initialTodos = u, c !== a.todos && this.composerDataService.updateComposerData(this.getComposerHandle(), {
                    todos: c
                  });
                  const d = this.composerDataService.getComposerData(this.getComposerHandle());
                  let h = !1,
                    p,
                    f;
                  if (d) {
                    const _ = d.fullConversationHeadersOnly.findIndex(b => b.bubbleId === n);
                    if (_ !== -1) for (let b = _ - 1; b >= 0; b--) {
                      const y = d.fullConversationHeadersOnly[b]?.bubbleId;
                      if (!y) continue;
                      const S = d.conversationMap[y];
                      if (S?.type === qr.HUMAN) {
                        if (f = y, h = S.isPlanExecution === !0, h && S.planUri) try {
                          p = Gae(S.planUri);
                        } catch {}
                        break;
                      }
                    }
                  }
                  const g = new Map();
                  for (const _ of c) {
                    const b = l.find(y => y.id === _.id);
                    (h || b && b.status !== _.status) && g.set(_.id, _.status);
                  }
                  g.size > 0 && this.composerPlanService.syncTodoUpdatesToFile(a.composerId, g, p).catch(_ => {
                    this._composerLogService.error("[ToolFormer] Failed to sync todo updates to plan file:", _);
                  });
                }
              }
            }
            if (e.tool === St.FETCH_RULES && i && e.result === void 0) {
              const s = r;
              if (s?.rules.length) for (const [o, a, l] of Wkf(s.rules)) this.analyticsService.trackEvent("rules.attached", {
                source: "tool",
                origin: o,
                plugin: a,
                marketplace: l
              });
            }
            if (e.tool === St.READ_FILE_V2 && r.images.length > 0 && (r = new j$e({
              ...r,
              images: []
            })), e.tool === St.MCP && i) {
              const s = e.userDecision === "rejected";
              let o = !1;
              if (r && typeof r == "object" && "result" in r) try {
                const a = JSON.parse(r.result);
                o = a?.rejected === !0 || a?.skipped === !0;
              } catch {}
              if (!s && !o) e.status === "cancelled" ? this.setBubbleData(n, {
                result: r,
                status: "cancelled",
                additionalData: {
                  status: "cancelled"
                },
                attachments: t.attachments ?? e.attachments
              }) : this.setBubbleData(n, {
                result: r,
                status: "completed",
                additionalData: {
                  status: "success"
                },
                attachments: t.attachments ?? e.attachments
              });else {
                const a = e.additionalData || {};
                this.setBubbleData(n, {
                  result: r,
                  status: "completed",
                  additionalData: a,
                  attachments: t.attachments ?? e.attachments
                });
              }
            } else if (e.tool === St.ASK_QUESTION) {
              const s = i ? "completed" : e.status;
              this.setBubbleData(n, {
                result: r,
                status: s,
                additionalData: e.additionalData,
                attachments: t.attachments ?? e.attachments
              });
            } else {
              const s = i ? "completed" : e.status;
              if (e.tool === St.TODO_WRITE && t.result.case === "todoWriteResult") {
                if (e.result && "initialTodos" in e.result && Array.isArray(e.result.initialTodos)) t.result.value.initialTodos = e.result.initialTodos;else if (!t.result.value.initialTodos || t.result.value.initialTodos.length === 0) {
                  const o = this.composerDataService.getComposerData(this.getComposerHandle());
                  if (o) {
                    const a = o.todos || [];
                    t.result.value.initialTodos = a.map(l => new lM({
                      id: l.id,
                      content: l.content,
                      status: l.status,
                      dependencies: l.dependencies || []
                    }));
                  }
                }
              }
              if (e.tool === St.RIPGREP_RAW_SEARCH && i) {
                const o = t.result.value,
                  a = _Za(o, e.params);
                if (a) {
                  this.setBubbleData(n, {
                    result: void 0,
                    status: s,
                    additionalData: a,
                    attachments: t.attachments ?? e.attachments,
                    ...(e.toolCall ? {
                      toolCall: ins(e.toolCall)
                    } : {})
                  });
                  return;
                }
              }
              this.setBubbleData(n, {
                result: t.result.value,
                status: s,
                attachments: t.attachments ?? e.attachments
              });
            }
          } else if (e.tool === St.MCP ? this.setBubbleData(n, {
            status: "error",
            error: t.error,
            additionalData: {
              status: "error"
            }
          }) : e.tool === St.GET_MCP_TOOLS ? this.setBubbleData(n, {
            error: t.error
          }) : this.setBubbleData(n, {
            status: "error",
            error: t.error
          }), t.tool !== e.tool) throw new Uts({
            clientVisibleErrorMessage: "Invalid tool result",
            modelVisibleErrorMessage: "Invalid tool result",
            actualErrorMessage: "Invalid tool result"
          });
        }
        handleToolError(t) {
          const e = this.composerDataService.getLoadedConversation(this.getComposerHandle());
          for (const n of e) n.toolFormerData?.status !== "completed" && this.setBubbleData(n.bubbleId, {
            additionalData: {
              status: "error"
            }
          });
        }
        createInitialDataForTool(t, e) {
          const i = this.composerDataService.getComposerData(this.getComposerHandle())?.isNAL;
          switch (t) {
            case St.READ_SEMSEARCH_FILES:
              {
                if (e.case !== "readSemsearchFilesParams") throw new Error("[composer] ToolFormer: Invalid params for READ_SEMSEARCH_FILES");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.RIPGREP_SEARCH:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.RIPGREP_RAW_SEARCH:
              {
                if (e.case !== "ripgrepRawSearchParams") throw new Error("[composer] ToolFormer: Invalid params for RIPGREP_RAW_SEARCH");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.FILE_SEARCH:
              {
                if (e.case !== "fileSearchParams") throw new Error("[composer] ToolFormer: Invalid params for FILE_SEARCH");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.RUN_TERMINAL_COMMAND_V2:
              {
                if (e.case !== "runTerminalCommandV2Params") throw new Error("[composer] ToolFormer: Invalid params for RUN_TERMINAL_COMMAND_V2");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: {
                    status: i ? "loading" : "pending"
                  }
                };
              }
            case St.FETCH_RULES:
              {
                if (e.case !== "fetchRulesParams") throw new Error("[composer] ToolFormer: Invalid params for FETCH_RULES");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.READ_FILE:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.LIST_DIR:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.EDIT_FILE:
              {
                if (e.case !== "editFileParams") throw new Error("[composer] ToolFormer: Invalid params for EDIT_FILE");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: {}
                };
              }
            case St.EDIT_FILE_V2:
              {
                if (e.case !== "editFileV2Params") throw new Error("[composer] ToolFormer: Invalid params for EDIT_FILE_V2");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.SEMANTIC_SEARCH_FULL:
              {
                if (e.case !== "semanticSearchFullParams") throw new Error("[composer] ToolFormer: Invalid params for SEMANTIC_SEARCH_FULL");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.DELETE_FILE:
              {
                if (e.case !== "deleteFileParams") throw new Error("[composer] ToolFormer: Invalid params for DELETE_FILE");
                return {
                  params: e.value,
                  result: new _Bt(),
                  additionalData: void 0
                };
              }
            case St.REAPPLY:
              {
                if (e.case !== "reapplyParams") throw new Error("[composer] ToolFormer: Invalid params for REAPPLY");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.WEB_SEARCH:
              {
                if (e.case !== "webSearchParams") throw new Error("[composer] ToolFormer: Invalid params for WEB_SEARCH");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.WEB_FETCH:
              {
                if (e.case !== "webFetchParams") throw new Error("[composer] ToolFormer: Invalid params for WEB_FETCH");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.MCP:
              {
                if (this._composerLogService.info("[ToolFormer] Creating initial data for MCP", {
                  params: e
                }), e.case !== "mcpParams") throw new Error("[composer] ToolFormer: Invalid params for MCP");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: {
                    status: i ? "loading" : "pending"
                  }
                };
              }
            case St.GET_MCP_TOOLS:
              {
                if (this._structuredLogService.info("composer", "Creating initial data for GET_MCP_TOOLS", {
                  params: e
                }), e.case !== "getMcpToolsParams") throw new Error("[composer] ToolFormer: Invalid params for GET_MCP_TOOLS");
                return {
                  params: e.value,
                  result: void 0
                };
              }
            case St.SEARCH_SYMBOLS:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.UNSPECIFIED:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.AWAIT:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.BACKGROUND_COMPOSER_FOLLOWUP:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.KNOWLEDGE_BASE:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.DEEP_SEARCH:
              {
                if (e.case !== "deepSearchParams") throw new Error("[composer] ToolFormer: Invalid params for DEEP_SEARCH");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.CREATE_DIAGRAM:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.FIX_LINTS:
              {
                if (e.case !== "fixLintsParams") throw new Error("[composer] ToolFormer: Invalid params for FIX_LINTS");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.READ_LINTS:
              {
                if (e.case !== "readLintsParams") throw new Error("[composer] ToolFormer: Invalid params for READ_LINTS");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.GO_TO_DEFINITION:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.TASK:
            case St.AWAIT_TASK:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.TODO_READ:
              {
                if (e.case !== "todoReadParams") throw new Error("[composer] ToolFormer: Invalid params for TODO_READ");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.TODO_WRITE:
              {
                if (e.case !== "todoWriteParams") throw new Error("[composer] ToolFormer: Invalid params for TODO_WRITE");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.LIST_DIR_V2:
              {
                if (e.case !== "listDirV2Params") throw new Error("[composer] ToolFormer: Invalid params for LIST_DIR_V2");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.READ_FILE_V2:
              {
                if (e.case !== "readFileV2Params") throw new Error("[composer] ToolFormer: Invalid params for READ_FILE_V2");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.GLOB_FILE_SEARCH:
              {
                if (e.case !== "globFileSearchParams") throw new Error("[composer] ToolFormer: Invalid params for GLOB_FILE_SEARCH");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.LIST_MCP_RESOURCES:
              {
                if (e.case !== "listMcpResourcesParams") throw new Error("[composer] ToolFormer: Invalid params for LIST_MCP_RESOURCES");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.READ_MCP_RESOURCE:
              {
                if (e.case !== "readMcpResourceParams") throw new Error("[composer] ToolFormer: Invalid params for READ_MCP_RESOURCE");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.CALL_MCP_TOOL:
              {
                if (e.case !== "callMcpToolParams") throw new Error("[composer] ToolFormer: Invalid params for CALL_MCP_TOOL");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: {
                    status: "loading"
                  }
                };
              }
            case St.APPLY_AGENT_DIFF:
              {
                if (e.case !== "applyAgentDiffParams") throw new Error("[composer] ToolFormer: Invalid params for APPLY_AGENT_DIFF");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.CREATE_PLAN:
              {
                if (e.case !== "createPlanParams") throw new Error("[composer] ToolFormer: Invalid params for CREATE_PLAN");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: {
                    reviewData: {
                      status: fv.REQUESTED,
                      selectedOption: aie.NONE,
                      isShowingInput: !1,
                      highlightedOption: void 0
                    }
                  }
                };
              }
            case St.FETCH_PULL_REQUEST:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.READ_PROJECT:
              {
                if (e.case !== "readProjectParams") throw new Error("[composer] ToolFormer: Invalid params for READ_PROJECT");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.UPDATE_PROJECT:
              {
                if (e.case !== "updateProjectParams") throw new Error("[composer] ToolFormer: Invalid params for UPDATE_PROJECT");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.TASK_V2:
              {
                if (e.case !== "taskV2Params") throw new Error("[composer] ToolFormer: Invalid params for TASK_V2");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: {
                    status: "pending"
                  }
                };
              }
            case St.ASK_QUESTION:
              {
                if (e.case !== "askQuestionParams") throw new Error("[composer] ToolFormer: Invalid params for ASK_QUESTION");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: {
                    status: "pending"
                  }
                };
              }
            case St.SWITCH_MODE:
              {
                if (e.case !== "switchModeParams") throw new Error("[composer] ToolFormer: Invalid params for SWITCH_MODE");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.GENERATE_IMAGE:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.COMPUTER_USE:
              {
                if (e.case !== "computerUseParams") throw new Error("[composer] ToolFormer: Invalid params for COMPUTER_USE");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.WRITE_SHELL_STDIN:
              {
                if (e.case !== "writeShellStdinParams") throw new Error("[composer] ToolFormer: Invalid params for WRITE_SHELL_STDIN");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.RECORD_SCREEN:
              {
                if (e.case !== "recordScreenParams") throw new Error("[composer] ToolFormer: Invalid params for RECORD_SCREEN");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.REPORT_BUGFIX_RESULTS:
              {
                if (e.case !== "reportBugfixResultsParams") throw new Error("[composer] ToolFormer: Invalid params for REPORT_BUGFIX_RESULTS");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.AI_ATTRIBUTION:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.MCP_AUTH:
              return {
                params: void 0,
                result: void 0,
                additionalData: void 0
              };
            case St.CONNECT_SCM:
              {
                if (e.case !== "connectScmParams") throw new Error("[composer] ToolFormer: Invalid params for CONNECT_SCM");
                return {
                  params: e.value,
                  result: void 0,
                  additionalData: void 0
                };
              }
            case St.REFLECT:
              return {
                params: void 0,
                result: void 0
              };
            case St.SEND_TO_USER:
              return {
                params: void 0,
                result: void 0
              };
            default:
              return t;
          }
        }
        cancel() {
          super.cancel(), this.clearShowCancelAndResume();
        }
        clearShowCancelAndResume() {
          this.shouldShowCancelAndResumeTimeout && (clearTimeout(this.shouldShowCancelAndResumeTimeout), this.shouldShowCancelAndResumeTimeout = void 0), this.setShouldShowCancelAndResume(!1);
        }
        setLoadingToolsToCancelled(t) {
          const e = this.composerDataService.getLoadedConversation(this.getComposerHandle());
          for (const n of e) {
            const i = n.toolFormerData;
            if (i?.status === "loading" && !((i?.tool === St.TASK_V2 || i?.tool === St.RUN_TERMINAL_COMMAND_V2) && i.additionalData?.backgrounded === !0)) {
              if (t?.preservePendingApprovals) {
                const r = i?.additionalData?.reviewData;
                if (r?.status === "Requested" || r?.status === "Done") continue;
              }
              i?.tool === St.TASK_V2 || i?.tool === St.MCP || i?.tool === St.CALL_MCP_TOOL ? this.setBubbleData(n.bubbleId, {
                status: "cancelled",
                additionalData: {
                  ...i.additionalData,
                  status: "cancelled"
                }
              }) : this.setBubbleData(n.bubbleId, {
                status: "cancelled"
              });
            }
          }
        }
        setPendingToolsToCancelled() {
          const t = this.composerDataService.getLoadedConversation(this.getComposerHandle());
          for (const e of t) {
            const n = e.toolFormerData;
            if (!n) continue;
            let i = !1;
            if (n.tool === St.RUN_TERMINAL_COMMAND_V2 || n.tool === St.MCP) i = n.additionalData?.status === "pending";else if (n.tool === St.CREATE_PLAN) {
              const r = n.additionalData;
              if (r?.planUri) try {
                const s = Gae(r.planUri);
                i = this.composerPlanService.isPlanPendingByUri(s);
              } catch {
                i = !0;
              } else i = !0;
            }
            i && (n.tool === St.RUN_TERMINAL_COMMAND_V2 || n.tool === St.MCP ? this.setBubbleData(e.bubbleId, {
              status: "cancelled",
              additionalData: {
                ...n.additionalData,
                status: "cancelled"
              }
            }) : n.tool === St.CREATE_PLAN ? this.setBubbleData(e.bubbleId, {
              status: "cancelled",
              additionalData: {
                ...n.additionalData,
                status: "cancelled"
              }
            }) : this.setBubbleData(e.bubbleId, {
              status: "cancelled"
            }));
          }
        }
        setPendingAskQuestionToolsToCancelled() {
          const t = this.composerDataService.getLoadedConversation(this.getComposerHandle());
          for (const e of t) {
            const n = e.toolFormerData;
            if (!n || n.tool !== St.ASK_QUESTION) continue;
            const r = n.additionalData?.status ?? "pending";
            r !== "pending" && r !== "loading" || (this.setBubbleData(e.bubbleId, {
              status: "cancelled",
              additionalData: {
                ...n.additionalData,
                status: "cancelled",
                skipReason: "user"
              }
            }), n.toolCallId && this.removePendingDecisionForToolCall(n.toolCallId));
          }
        }
        addDisposable(t) {
          this._disposableStore.add(t);
        }