async function U5n(e, t, n, i = {}) {
  const r = e.tool.case,
    s = rXd(e, {
      parentAgentId: i.conversationParentAgentId
    });
  e = s.toolCall;
  const o = e.tool.case;
  if (!r || !o) throw new Error("Tool call has no tool name");
  const a = 0,
    c = t,
    l = dS_(e, r),
    u = JSON.stringify(e.tool.value.args || {});
  let h, p;
  switch (o) {
    case "readToolCall":
      {
        p = ct.READ_FILE_V2;
        const A = e.tool.value.args;
        if (A) {
          const M = A.path;
          h = new Rkt({
            targetFile: M,
            offset: A.offset,
            limit: A.limit,
            charsLimit: 1e6,
            effectiveUri: M
          });
        }
        break;
      }
    case "deleteToolCall":
      {
        p = ct.DELETE_FILE;
        const A = e.tool.value.args;
        A && (h = new Ckt({
          relativeWorkspacePath: A.path
        }));
        break;
      }
    case "lsToolCall":
      {
        p = ct.LIST_DIR_V2;
        const A = e.tool.value.args;
        A && (h = new LHt({
          targetDirectory: A.path || ".",
          ignoreGlobs: A.ignore
        }));
        break;
      }
    case "grepToolCall":
      {
        p = ct.RIPGREP_RAW_SEARCH;
        const A = e.tool.value.args;
        A && (h = new xkt({
          pattern: A.pattern,
          path: A.path,
          glob: A.glob,
          outputMode: A.outputMode,
          contextBefore: A.contextBefore,
          contextAfter: A.contextAfter,
          context: A.context,
          caseInsensitive: A.caseInsensitive,
          type: A.type
        }));
        break;
      }
    case "globToolCall":
      {
        p = ct.GLOB_FILE_SEARCH;
        const A = e.tool.value.args;
        A && (h = new OHt({
          targetDirectory: A.targetDirectory || ".",
          globPattern: A.globPattern
        }));
        break;
      }
    case "semSearchToolCall":
      {
        p = ct.SEMANTIC_SEARCH_FULL;
        const A = e.tool.value.args;
        A && (h = new CHt({
          query: A.query,
          explanation: A.explanation,
          topK: 10,
          includePattern: A.targetDirectories[0],
          codeResults: []
        }));
        break;
      }
    case "readLintsToolCall":
      {
        p = ct.READ_LINTS;
        const A = e.tool.value.args;
        A && (h = new MHt({
          paths: A.paths
        }));
        break;
      }
    case "getMcpToolsToolCall":
      {
        p = ct.GET_MCP_TOOLS;
        const A = e.tool.value.args;
        A && (h = new RHt({
          server: A.server,
          toolName: A.toolName,
          pattern: A.pattern
        }));
        break;
      }
    case "mcpToolCall":
      {
        p = ct.MCP;
        const A = e.tool.value.args;
        if (A) {
          const M = A.providerIdentifier ?? "",
            D = n.invokeFunction(B => B.get($0)),
            L = D.getServerDisplayName(M);
          D.mcpAllowlistLogger.info(`[agentTranslation] mcpToolCall bubble: serverName="${L}", toolName="${A.toolName}", providerIdentifier="${M}"`);
          const O = JSON.stringify(A.args ?? {}),
            F = D.getInternalToolTranscriptDisplay(M, A.toolName, {
              argsJson: O,
              resultText: lS_(e.tool.value.result)
            }),
            H = new fet({
              name: A.toolName,
              description: "",
              parameters: O,
              serverName: L,
              ...(F ? {
                transcriptDisplay: F
              } : {})
            });
          h = new IHt({
            tools: [H]
          });
        }
        break;
      }
    case "webSearchToolCall":
      {
        p = ct.WEB_SEARCH;
        const A = e.tool.value.args;
        A && (h = new Ekt({
          searchTerm: A.searchTerm
        }));
        break;
      }
    case "webFetchToolCall":
      {
        p = ct.WEB_FETCH;
        const A = e.tool.value.args;
        h = new bet({
          url: A?.url ?? ""
        });
        break;
      }
    case "listMcpResourcesToolCall":
      {
        p = ct.LIST_MCP_RESOURCES;
        const A = e.tool.value.args;
        A && (h = new xHt({
          server: A.server
        }));
        break;
      }
    case "readMcpResourceToolCall":
      {
        p = ct.READ_MCP_RESOURCE;
        const A = e.tool.value.args;
        A && (h = new AHt({
          server: A.server,
          uri: A.uri,
          downloadPath: A.downloadPath
        }));
        break;
      }
    case "applyAgentDiffToolCall":
      {
        p = ct.APPLY_AGENT_DIFF;
        const A = e.tool.value.args;
        A && (h = new SHt({
          agentId: A.agentId
        }));
        break;
      }
    case "askQuestionToolCall":
      {
        p = ct.ASK_QUESTION;
        const A = e.tool.value.args;
        A && (h = new tbe({
          title: A.title,
          questions: (A.questions ?? []).map(M => new j8i({
            id: M.id,
            prompt: M.prompt,
            allowMultiple: M.allowMultiple,
            options: M.options.map(D => new V8i({
              id: D.id,
              label: D.label
            }))
          }))
        }));
        break;
      }
    case "switchModeToolCall":
      {
        p = ct.SWITCH_MODE;
        const A = e.tool.value.args;
        A && (h = new _et({
          fromModeId: "",
          toModeId: A.targetModeId,
          explanation: A.explanation
        }));
        break;
      }
    case "mcpAuthToolCall":
      {
        p = ct.MCP_AUTH;
        const A = e.tool.value.args;
        A && (h = new yet({
          serverIdentifier: A.serverIdentifier
        }));
        break;
      }
    case "connectScmToolCall":
      {
        p = ct.CONNECT_SCM;
        const A = e.tool.value.args;
        if (A) {
          const M = A.target.case === "github" ? A.target.value : void 0,
            D = A.target;
          h = new Pkt({
            github: new sPn({
              repository: M?.repository ? new oPn({
                owner: M.repository.owner,
                repo: M.repository.repo
              }) : void 0,
              gheApplication: M?.gheApplication
            }),
            provider: D.case === void 0 || D.case === "github" ? void 0 : D.case,
            providerInstance: D.case === "gitlab" || D.case === "bitbucket" ? D.value.instanceId : void 0,
            reconnect: A.reconnect,
            instanceHost: A.instanceHost
          });
        }
        break;
      }
    case "computerUseToolCall":
      {
        p = ct.COMPUTER_USE;
        const A = e.tool.value.args;
        A && (h = new Dkt({
          actions: A.actions
        }));
        break;
      }
    case "generateImageToolCall":
      {
        p = ct.GENERATE_IMAGE;
        const A = e.tool.value.args;
        A && (h = new mHt({
          description: A.description,
          filePath: A.filePath,
          referenceImagePaths: A.referenceImagePaths ?? [],
          aspectRatio: A.aspectRatio
        }));
        break;
      }
    case "writeShellStdinToolCall":
      {
        p = ct.WRITE_SHELL_STDIN;
        const A = e.tool.value.args;
        h = new zUe({
          shellId: A?.shellId,
          chars: A?.chars ?? ""
        });
        break;
      }
    case "recordScreenToolCall":
      {
        p = ct.RECORD_SCREEN;
        const A = e.tool.value.args;
        A && (h = new pet({
          mode: A.mode,
          toolCallId: A.toolCallId,
          saveAsFilename: A.saveAsFilename
        }));
        break;
      }
    case "searchConversationsToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "createGoalToolCall":
    case "updateGoalToolCall":
      p = ct.UNSPECIFIED;
      break;
    case "editToolCall":
      {
        p = ct.EDIT_FILE_V2;
        const A = e.tool.value.args;
        A && (h = new ute({
          relativeWorkspacePath: A.path,
          noCodeblock: !0,
          streamingContent: A.streamContent
        }));
        break;
      }
    case "shellToolCall":
      {
        p = ct.RUN_TERMINAL_COMMAND_V2;
        const A = e.tool.value.args,
          M = e.tool.value.result?.result?.case,
          D = e.tool.value.result?.result?.value,
          L = M === "spawnError" || M === "timeout" || M === "rejected" || M === "permissionDenied" || M === "success" || M === "failure" ? D?.command : void 0,
          O = M === "spawnError" || M === "timeout" || M === "rejected" || M === "permissionDenied" || M === "success" || M === "failure" ? D?.workingDirectory : void 0;
        (A || L) && (h = new V1e({
          command: A?.command || L || "",
          cwd: A?.workingDirectory || O || "",
          isBackground: A?.isBackground,
          requireUserApproval: !1,
          options: A?.timeout ? new PDn({
            timeout: A.timeout
          }) : void 0,
          parsingResult: A?.parsingResult,
          requestedSandboxPolicy: A?.requestedSandboxPolicy,
          commandDescription: A?.description ?? e.tool.value.description,
          classifierResult: A?.classifierResult
        }));
        break;
      }
    case "updateTodosToolCall":
      {
        p = ct.TODO_WRITE;
        const A = e.tool.value.args;
        A && (h = new Akt({
          todos: (A.todos ?? []).map(M => new Dx({
            id: M.id,
            content: M.content,
            status: Der(M.status),
            dependencies: M.dependencies
          })),
          merge: A.merge
        }));
        break;
      }
    case "createPlanToolCall":
      {
        p = ct.CREATE_PLAN;
        const A = e.tool.value.args;
        A && (h = new vet({
          plan: A.plan,
          overview: A.overview,
          todos: (A.todos ?? []).map(M => new Dx({
            id: M.id,
            content: M.content,
            status: Der(M.status),
            dependencies: M.dependencies
          })),
          name: A.name,
          isProject: A.isProject,
          phases: (A.phases ?? []).map(M => ({
            name: M.name,
            todos: (M.todos ?? []).map(D => new Dx({
              id: D.id,
              content: D.content,
              status: Der(D.status),
              dependencies: D.dependencies
            }))
          }))
        }));
        break;
      }
    case "taskToolCall":
      {
        p = ct.TASK_V2;
        const A = e.tool.value.args;
        if (A) {
          const M = A.subagentType,
            D = M?.type.case ?? "unspecified";
          let L;
          M?.type.case === "custom" ? L = M.type.value.name : M?.type.case === "unspecified" || !M ? L = "general-purpose" : L = M.type.case ?? "unknown", h = new XUe({
            description: A.description,
            prompt: A.prompt,
            subagentType: D,
            model: A.model,
            name: L,
            mode: A.mode
          });
        }
        break;
      }
    case "aiAttributionToolCall":
      {
        p = ct.AI_ATTRIBUTION;
        const A = e.tool.value.args;
        A && (h = A);
        break;
      }
    case "reflectToolCall":
      {
        p = ct.REFLECT;
        break;
      }
    case "awaitToolCall":
      {
        p = ct.AWAIT;
        break;
      }
    case "setActiveBranchToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "prManagementToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "editPrLabelsToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "fetchCloudAgentDataToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "getAgentStatusToolCall":
    case "sendToAgentToolCall":
    case "readAgentTranscriptToolCall":
    case "createAgentToolCall":
    case "stopAgentToolCall":
    case "listTrackedTasksToolCall":
    case "createTrackedTasksToolCall":
    case "updateTrackedTasksToolCall":
    case "deleteTrackedTasksToolCall":
    case "updateTrackedTaskStatusesToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "communicateUpdateToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "sendFinalSummaryToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "sendMessageToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "sendToUserToolCall":
      {
        p = ct.SEND_TO_USER;
        break;
      }
    case "writeCanvasToolCall":
    case "readCanvasToolCall":
    case "generateVideoToolCall":
    case "xSearchToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "updateOriginPrCodeTourToolCall":
    case "getOriginPrCodeTourToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "recordCiInvestigationFindingsToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "piReadToolCall":
    case "piBashToolCall":
    case "piEditToolCall":
    case "piWriteToolCall":
    case "piGrepToolCall":
    case "piFindToolCall":
    case "piLsToolCall":
      {
        p = ct.UNSPECIFIED;
        break;
      }
    case "readTodosToolCall":
    case "fetchToolCall":
    case "setupVmEnvironmentToolCall":
    case "replaceEnvToolCall":
    case "truncatedToolCall":
    case "startGrindExecutionToolCall":
    case "startGrindPlanningToolCall":
    case "reportBugfixResultsToolCall":
    case "blameByFilePathToolCall":
    case "reportBugToolCall":
      throw new Error(`Unsupported tool type for bubble translation: ${o}`);
    default:
      {
        const A = o;
        throw new Error(`Unsupported tool type: ${A}`);
      }
  }
  let g;
  const f = await uS_(e, t, n);
  f?.result && f.result.case !== void 0 && (g = f.result.value);
  const v = hS_(e);
  let b = "loading",
    y;
  const w = e.tool.value.result?.result?.case;
  v ? (b = "error", y = new loe({
    clientVisibleErrorMessage: v,
    modelVisibleErrorMessage: v
  })) : o === "recordScreenToolCall" ? (w === "saveSuccess" || w === "discardSuccess" || w === "startSuccess") && (b = "completed") : o === "shellToolCall" && w === "rejected" ? b = "completed" : w === "rejected" ? b = "cancelled" : w !== void 0 && (b = "completed");
  let E;
  if (o === "mcpToolCall") v ? E = {
    status: "error"
  } : w === "success" ? E = {
    status: "success"
  } : w === "rejected" && (E = {
    status: "cancelled"
  });else if (o === "askQuestionToolCall") w === "success" ? E = {
    status: "submitted"
  } : w === "async" ? E = {
    status: "pending"
  } : w === "rejected" && (E = {
    status: "cancelled"
  });else if (o === "shellToolCall") w === "success" ? E = {
    status: "success"
  } : w === "failure" || w === "spawnError" || w === "timeout" || w === "permissionDenied" ? E = {
    status: "error"
  } : w === "rejected" ? E = {
    status: "rejected"
  } : w === void 0 && (E = {
    status: e.tool.value.args ? "running" : "loading"
  });else if (o === "readMcpResourceToolCall") {
    const A = e.tool.value.args?.smartModeApproval;
    A?.reason && (E = {
      status: w === void 0 ? "pending" : w === "success" ? "success" : w === "rejected" ? "cancelled" : "error",
      smartModeApprovalReason: A.reason,
      smartModeApprovalRequestId: A.requestId
    });
  } else if (o === "editToolCall") {
    if (w === "success") {
      const A = e.tool.value.result?.result?.value,
        {
          precomputedDiff: M,
          usedDiffFallback: D
        } = VTo({
          beforeFullFileContent: A?.beforeFullFileContent,
          afterFullFileContent: A?.afterFullFileContent,
          diffString: A?.diffString,
          streamingDiffString: e.tool.value.args?.streamContent
        });
      D && M && (E = {
        ...E,
        precomputedDiff: M
      });
    }
  } else if (o === "taskToolCall") {
    const A = s.coordinatorWorker ? s.targetsParent ? {
      coordinatorWorker: !0,
      targetsParent: !0
    } : {
      coordinatorWorker: !0
    } : {};
    w === "success" ? e.tool.value.result?.result?.value?.isBackground === !0 ? (b = "loading", E = {
      status: "running",
      backgrounded: !0,
      ...A
    }) : E = {
      status: "success",
      terminationReason: "completed",
      ...A
    } : w === "error" ? E = {
      status: "error",
      terminationReason: "error",
      ...A,
      ...(s.coordinatorWorker && s.placementApproval !== void 0 ? {
        placementApproval: s.placementApproval
      } : {})
    } : w === void 0 && (E = {
      status: "loading",
      ...A
    });
  }
  let x = e;
  if (o === "grepToolCall" && b === "completed" && g instanceof DHt) {
    const A = ugo(g, h instanceof xkt ? h : void 0);
    A && (E = A, g = void 0), x = yKi(e);
  }
  return {
    toolCallId: t,
    toolIndex: a,
    modelCallId: c,
    status: b,
    name: l,
    rawArgs: u,
    tool: p,
    params: h,
    result: g,
    error: y,
    additionalData: E,
    toolCall: x
  };
}
function C1h(e) {
  e.stdout && e.stdout === e.interleavedOutput && (e.stdout = e.interleavedOutput);
}