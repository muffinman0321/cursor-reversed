createInitialDataForTool(e, t) {
    const i = this.composerDataService.getComposerData(this.getComposerHandle())?.isNAL;
    switch (e) {
      case ct.READ_SEMSEARCH_FILES:
        {
          if (t.case !== "readSemsearchFilesParams") throw new Error("[composer] ToolFormer: Invalid params for READ_SEMSEARCH_FILES");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.RIPGREP_SEARCH:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.RIPGREP_RAW_SEARCH:
        {
          if (t.case !== "ripgrepRawSearchParams") throw new Error("[composer] ToolFormer: Invalid params for RIPGREP_RAW_SEARCH");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.FILE_SEARCH:
        {
          if (t.case !== "fileSearchParams") throw new Error("[composer] ToolFormer: Invalid params for FILE_SEARCH");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.RUN_TERMINAL_COMMAND_V2:
        {
          if (t.case !== "runTerminalCommandV2Params") throw new Error("[composer] ToolFormer: Invalid params for RUN_TERMINAL_COMMAND_V2");
          return {
            params: t.value,
            result: void 0,
            additionalData: {
              status: i ? "loading" : "pending"
            }
          };
        }
      case ct.FETCH_RULES:
        {
          if (t.case !== "fetchRulesParams") throw new Error("[composer] ToolFormer: Invalid params for FETCH_RULES");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.READ_FILE:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.LIST_DIR:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.EDIT_FILE:
        {
          if (t.case !== "editFileParams") throw new Error("[composer] ToolFormer: Invalid params for EDIT_FILE");
          return {
            params: t.value,
            result: void 0,
            additionalData: {}
          };
        }
      case ct.EDIT_FILE_V2:
        {
          if (t.case !== "editFileV2Params") throw new Error("[composer] ToolFormer: Invalid params for EDIT_FILE_V2");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.SEMANTIC_SEARCH_FULL:
        {
          if (t.case !== "semanticSearchFullParams") throw new Error("[composer] ToolFormer: Invalid params for SEMANTIC_SEARCH_FULL");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.DELETE_FILE:
        {
          if (t.case !== "deleteFileParams") throw new Error("[composer] ToolFormer: Invalid params for DELETE_FILE");
          return {
            params: t.value,
            result: new Tkt(),
            additionalData: void 0
          };
        }
      case ct.REAPPLY:
        {
          if (t.case !== "reapplyParams") throw new Error("[composer] ToolFormer: Invalid params for REAPPLY");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.WEB_SEARCH:
        {
          if (t.case !== "webSearchParams") throw new Error("[composer] ToolFormer: Invalid params for WEB_SEARCH");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.WEB_FETCH:
        {
          if (t.case !== "webFetchParams") throw new Error("[composer] ToolFormer: Invalid params for WEB_FETCH");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.MCP:
        {
          if (this._composerLogService.info("[ToolFormer] Creating initial data for MCP", {
            params: t
          }), t.case !== "mcpParams") throw new Error("[composer] ToolFormer: Invalid params for MCP");
          return {
            params: t.value,
            result: void 0,
            additionalData: {
              status: i ? "loading" : "pending"
            }
          };
        }
      case ct.GET_MCP_TOOLS:
        {
          if (this._structuredLogService.info("composer", "Creating initial data for GET_MCP_TOOLS", {
            params: t
          }), t.case !== "getMcpToolsParams") throw new Error("[composer] ToolFormer: Invalid params for GET_MCP_TOOLS");
          return {
            params: t.value,
            result: void 0
          };
        }
      case ct.SEARCH_SYMBOLS:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.UNSPECIFIED:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.AWAIT:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.BACKGROUND_COMPOSER_FOLLOWUP:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.KNOWLEDGE_BASE:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.DEEP_SEARCH:
        {
          if (t.case !== "deepSearchParams") throw new Error("[composer] ToolFormer: Invalid params for DEEP_SEARCH");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.CREATE_DIAGRAM:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.FIX_LINTS:
        {
          if (t.case !== "fixLintsParams") throw new Error("[composer] ToolFormer: Invalid params for FIX_LINTS");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.READ_LINTS:
        {
          if (t.case !== "readLintsParams") throw new Error("[composer] ToolFormer: Invalid params for READ_LINTS");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.GO_TO_DEFINITION:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.TASK:
      case ct.AWAIT_TASK:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.TODO_READ:
        {
          if (t.case !== "todoReadParams") throw new Error("[composer] ToolFormer: Invalid params for TODO_READ");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.TODO_WRITE:
        {
          if (t.case !== "todoWriteParams") throw new Error("[composer] ToolFormer: Invalid params for TODO_WRITE");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.LIST_DIR_V2:
        {
          if (t.case !== "listDirV2Params") throw new Error("[composer] ToolFormer: Invalid params for LIST_DIR_V2");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.READ_FILE_V2:
        {
          if (t.case !== "readFileV2Params") throw new Error("[composer] ToolFormer: Invalid params for READ_FILE_V2");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.GLOB_FILE_SEARCH:
        {
          if (t.case !== "globFileSearchParams") throw new Error("[composer] ToolFormer: Invalid params for GLOB_FILE_SEARCH");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.LIST_MCP_RESOURCES:
        {
          if (t.case !== "listMcpResourcesParams") throw new Error("[composer] ToolFormer: Invalid params for LIST_MCP_RESOURCES");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.READ_MCP_RESOURCE:
        {
          if (t.case !== "readMcpResourceParams") throw new Error("[composer] ToolFormer: Invalid params for READ_MCP_RESOURCE");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.CALL_MCP_TOOL:
        {
          if (t.case !== "callMcpToolParams") throw new Error("[composer] ToolFormer: Invalid params for CALL_MCP_TOOL");
          return {
            params: t.value,
            result: void 0,
            additionalData: {
              status: "loading"
            }
          };
        }
      case ct.APPLY_AGENT_DIFF:
        {
          if (t.case !== "applyAgentDiffParams") throw new Error("[composer] ToolFormer: Invalid params for APPLY_AGENT_DIFF");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.CREATE_PLAN:
        {
          if (t.case !== "createPlanParams") throw new Error("[composer] ToolFormer: Invalid params for CREATE_PLAN");
          return {
            params: t.value,
            result: void 0,
            additionalData: {
              reviewData: {
                status: pg.REQUESTED,
                selectedOption: Wq.NONE,
                isShowingInput: !1,
                highlightedOption: void 0
              }
            }
          };
        }
      case ct.FETCH_PULL_REQUEST:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.READ_PROJECT:
        {
          if (t.case !== "readProjectParams") throw new Error("[composer] ToolFormer: Invalid params for READ_PROJECT");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.UPDATE_PROJECT:
        {
          if (t.case !== "updateProjectParams") throw new Error("[composer] ToolFormer: Invalid params for UPDATE_PROJECT");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.TASK_V2:
        {
          if (t.case !== "taskV2Params") throw new Error("[composer] ToolFormer: Invalid params for TASK_V2");
          return {
            params: t.value,
            result: void 0,
            additionalData: {
              status: "pending"
            }
          };
        }
      case ct.ASK_QUESTION:
        {
          if (t.case !== "askQuestionParams") throw new Error("[composer] ToolFormer: Invalid params for ASK_QUESTION");
          return {
            params: t.value,
            result: void 0,
            additionalData: {
              status: "pending"
            }
          };
        }
      case ct.SWITCH_MODE:
        {
          if (t.case !== "switchModeParams") throw new Error("[composer] ToolFormer: Invalid params for SWITCH_MODE");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.GENERATE_IMAGE:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.COMPUTER_USE:
        {
          if (t.case !== "computerUseParams") throw new Error("[composer] ToolFormer: Invalid params for COMPUTER_USE");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.WRITE_SHELL_STDIN:
        {
          if (t.case !== "writeShellStdinParams") throw new Error("[composer] ToolFormer: Invalid params for WRITE_SHELL_STDIN");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.RECORD_SCREEN:
        {
          if (t.case !== "recordScreenParams") throw new Error("[composer] ToolFormer: Invalid params for RECORD_SCREEN");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.REPORT_BUGFIX_RESULTS:
        {
          if (t.case !== "reportBugfixResultsParams") throw new Error("[composer] ToolFormer: Invalid params for REPORT_BUGFIX_RESULTS");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.AI_ATTRIBUTION:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.MCP_AUTH:
        return {
          params: void 0,
          result: void 0,
          additionalData: void 0
        };
      case ct.CONNECT_SCM:
        {
          if (t.case !== "connectScmParams") throw new Error("[composer] ToolFormer: Invalid params for CONNECT_SCM");
          return {
            params: t.value,
            result: void 0,
            additionalData: void 0
          };
        }
      case ct.REFLECT:
        return {
          params: void 0,
          result: void 0
        };
      case ct.SEND_TO_USER:
        return {
          params: void 0,
          result: void 0
        };
      default:
        return e;
    }
  }
  cancel() {
    super.cancel(), this.clearShowCancelAndResume();
  }
  clearShowCancelAndResume() {
    this.shouldShowCancelAndResumeTimeout && (clearTimeout(this.shouldShowCancelAndResumeTimeout), this.shouldShowCancelAndResumeTimeout = void 0), this.setShouldShowCancelAndResume(!1);
  }
  setLoadingToolsToCancelled(e) {
    const t = this.composerDataService.getLoadedConversation(this.getComposerHandle());
    for (const n of t) {
      const i = n.toolFormerData;
      if (i?.status === "loading" && !((i?.tool === ct.TASK_V2 || i?.tool === ct.RUN_TERMINAL_COMMAND_V2) && i.additionalData?.backgrounded === !0)) {
        if (e?.preservePendingApprovals) {
          const r = i?.additionalData?.reviewData;
          if (r?.status === "Requested" || r?.status === "Done") continue;
        }
        i?.tool === ct.TASK_V2 || i?.tool === ct.MCP || i?.tool === ct.CALL_MCP_TOOL ? this.setBubbleData(n.bubbleId, {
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
    const e = this.composerDataService.getLoadedConversation(this.getComposerHandle());
    for (const t of e) {
      const n = t.toolFormerData;
      if (!n) continue;
      let i = !1;
      if (n.tool === ct.RUN_TERMINAL_COMMAND_V2 || n.tool === ct.MCP) i = n.additionalData?.status === "pending";else if (n.tool === ct.CREATE_PLAN) {
        const r = n.additionalData;
        if (r?.planUri) try {
          const s = gZ(r.planUri);
          i = this.composerPlanService.isPlanPendingByUri(s);
        } catch {
          i = !0;
        } else i = !0;
      }
      i && (n.tool === ct.RUN_TERMINAL_COMMAND_V2 || n.tool === ct.MCP ? this.setBubbleData(t.bubbleId, {
        status: "cancelled",
        additionalData: {
          ...n.additionalData,
          status: "cancelled"
        }
      }) : n.tool === ct.CREATE_PLAN ? this.setBubbleData(t.bubbleId, {
        status: "cancelled",
        additionalData: {
          ...n.additionalData,
          status: "cancelled"
        }
      }) : this.setBubbleData(t.bubbleId, {
        status: "cancelled"
      }));
    }
  }
  setPendingAskQuestionToolsToCancelled() {
    const e = this.composerDataService.getLoadedConversation(this.getComposerHandle());
    for (const t of e) {
      const n = t.toolFormerData;
      if (!n || n.tool !== ct.ASK_QUESTION) continue;
      const r = n.additionalData?.status ?? "pending";
      r !== "pending" && r !== "loading" || (this.setBubbleData(t.bubbleId, {
        status: "cancelled",
        additionalData: {
          ...n.additionalData,
          status: "cancelled",
          skipReason: "user"
        }
      }), n.toolCallId && this.removePendingDecisionForToolCall(n.toolCallId));
    }
  }
  addDisposable(e) {
    this._disposableStore.add(e);
  }