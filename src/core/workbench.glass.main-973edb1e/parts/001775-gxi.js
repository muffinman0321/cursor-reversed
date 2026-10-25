async function gxi(t, e, n, i = {}) {
  const r = t.tool.case,
    s = Bzm(t, {
      parentAgentId: i.conversationParentAgentId
    });
  t = s.toolCall;
  const o = t.tool.case;
  if (!r || !o) throw new Error("Tool call has no tool name");
  const a = 0,
    l = e,
    c = KGk(t, r),
    u = JSON.stringify(t.tool.value.args || {});
  let d, h;
  switch (o) {
    case "readToolCall":
      {
        h = St.READ_FILE_V2;
        const w = t.tool.value.args;
        if (w) {
          const T = w.path;
          d = new wBt({
            targetFile: T,
            offset: w.offset,
            limit: w.limit,
            charsLimit: 1e6,
            effectiveUri: T
          });
        }
        break;
      }
    case "deleteToolCall":
      {
        h = St.DELETE_FILE;
        const w = t.tool.value.args;
        w && (d = new vBt({
          relativeWorkspacePath: w.path
        }));
        break;
      }
    case "lsToolCall":
      {
        h = St.LIST_DIR_V2;
        const w = t.tool.value.args;
        w && (d = new Sgn({
          targetDirectory: w.path || ".",
          ignoreGlobs: w.ignore
        }));
        break;
      }
    case "grepToolCall":
      {
        h = St.RIPGREP_RAW_SEARCH;
        const w = t.tool.value.args;
        w && (d = new SBt({
          pattern: w.pattern,
          path: w.path,
          glob: w.glob,
          outputMode: w.outputMode,
          contextBefore: w.contextBefore,
          contextAfter: w.contextAfter,
          context: w.context,
          caseInsensitive: w.caseInsensitive,
          type: w.type
        }));
        break;
      }
    case "globToolCall":
      {
        h = St.GLOB_FILE_SEARCH;
        const w = t.tool.value.args;
        w && (d = new wgn({
          targetDirectory: w.targetDirectory || ".",
          globPattern: w.globPattern
        }));
        break;
      }
    case "semSearchToolCall":
      {
        h = St.SEMANTIC_SEARCH_FULL;
        const w = t.tool.value.args;
        w && (d = new dgn({
          query: w.query,
          explanation: w.explanation,
          topK: 10,
          includePattern: w.targetDirectories[0],
          codeResults: []
        }));
        break;
      }
    case "readLintsToolCall":
      {
        h = St.READ_LINTS;
        const w = t.tool.value.args;
        w && (d = new _gn({
          paths: w.paths
        }));
        break;
      }
    case "getMcpToolsToolCall":
      {
        h = St.GET_MCP_TOOLS;
        const w = t.tool.value.args;
        w && (d = new vgn({
          server: w.server,
          toolName: w.toolName,
          pattern: w.pattern
        }));
        break;
      }
    case "mcpToolCall":
      {
        h = St.MCP;
        const w = t.tool.value.args;
        if (w) {
          const T = w.providerIdentifier ?? "",
            I = n.invokeFunction(O => O.get(Iw)),
            A = I.getServerDisplayName(T);
          I.mcpAllowlistLogger.info(`[agentTranslation] mcpToolCall bubble: serverName="${A}", toolName="${w.toolName}", providerIdentifier="${T}"`);
          const P = JSON.stringify(w.args ?? {}),
            M = I.getInternalToolTranscriptDisplay(T, w.toolName, {
              argsJson: P,
              resultText: zGk(t.tool.value.result)
            }),
            N = new Vbt({
              name: w.toolName,
              description: "",
              parameters: P,
              serverName: A,
              ...(M ? {
                transcriptDisplay: M
              } : {})
            });
          d = new mgn({
            tools: [N]
          });
        }
        break;
      }
    case "webSearchToolCall":
      {
        h = St.WEB_SEARCH;
        const w = t.tool.value.args;
        w && (d = new bBt({
          searchTerm: w.searchTerm
        }));
        break;
      }
    case "webFetchToolCall":
      {
        h = St.WEB_FETCH;
        const w = t.tool.value.args;
        d = new Xbt({
          url: w?.url ?? ""
        });
        break;
      }
    case "listMcpResourcesToolCall":
      {
        h = St.LIST_MCP_RESOURCES;
        const w = t.tool.value.args;
        w && (d = new fgn({
          server: w.server
        }));
        break;
      }
    case "readMcpResourceToolCall":
      {
        h = St.READ_MCP_RESOURCE;
        const w = t.tool.value.args;
        w && (d = new ggn({
          server: w.server,
          uri: w.uri,
          downloadPath: w.downloadPath
        }));
        break;
      }
    case "applyAgentDiffToolCall":
      {
        h = St.APPLY_AGENT_DIFF;
        const w = t.tool.value.args;
        w && (d = new lgn({
          agentId: w.agentId
        }));
        break;
      }
    case "askQuestionToolCall":
      {
        h = St.ASK_QUESTION;
        const w = t.tool.value.args;
        w && (d = new BAe({
          title: w.title,
          questions: (w.questions ?? []).map(T => new BCr({
            id: T.id,
            prompt: T.prompt,
            allowMultiple: T.allowMultiple,
            options: T.options.map(I => new UCr({
              id: I.id,
              label: I.label
            }))
          }))
        }));
        break;
      }
    case "switchModeToolCall":
      {
        h = St.SWITCH_MODE;
        const w = t.tool.value.args;
        w && (d = new Ybt({
          fromModeId: "",
          toModeId: w.targetModeId,
          explanation: w.explanation
        }));
        break;
      }
    case "mcpAuthToolCall":
      {
        h = St.MCP_AUTH;
        const w = t.tool.value.args;
        w && (d = new Qbt({
          serverIdentifier: w.serverIdentifier
        }));
        break;
      }
    case "connectScmToolCall":
      {
        h = St.CONNECT_SCM;
        const w = t.tool.value.args;
        if (w) {
          const T = w.target.case === "github" ? w.target.value : void 0,
            I = w.target;
          d = new EBt({
            github: new tsi({
              repository: T?.repository ? new nsi({
                owner: T.repository.owner,
                repo: T.repository.repo
              }) : void 0,
              gheApplication: T?.gheApplication
            }),
            provider: I.case === void 0 || I.case === "github" ? void 0 : I.case,
            providerInstance: I.case === "gitlab" || I.case === "bitbucket" ? I.value.instanceId : void 0,
            reconnect: w.reconnect,
            instanceHost: w.instanceHost
          });
        }
        break;
      }
    case "computerUseToolCall":
      {
        h = St.COMPUTER_USE;
        const w = t.tool.value.args;
        w && (d = new TBt({
          actions: w.actions
        }));
        break;
      }
    case "generateImageToolCall":
      {
        h = St.GENERATE_IMAGE;
        const w = t.tool.value.args;
        w && (d = new tgn({
          description: w.description,
          filePath: w.filePath,
          referenceImagePaths: w.referenceImagePaths ?? [],
          aspectRatio: w.aspectRatio
        }));
        break;
      }
    case "writeShellStdinToolCall":
      {
        h = St.WRITE_SHELL_STDIN;
        const w = t.tool.value.args;
        d = new Ett({
          shellId: w?.shellId,
          chars: w?.chars ?? ""
        });
        break;
      }
    case "recordScreenToolCall":
      {
        h = St.RECORD_SCREEN;
        const w = t.tool.value.args;
        w && (d = new Gbt({
          mode: w.mode,
          toolCallId: w.toolCallId,
          saveAsFilename: w.saveAsFilename
        }));
        break;
      }
    case "searchConversationsToolCall":
      {
        h = St.UNSPECIFIED;
        break;
      }
    case "createGoalToolCall":
    case "updateGoalToolCall":
      h = St.UNSPECIFIED;
      break;
    case "editToolCall":
      {
        h = St.EDIT_FILE_V2;
        const w = t.tool.value.args;
        w && (d = new zde({
          relativeWorkspacePath: w.path,
          noCodeblock: !0,
          streamingContent: w.streamContent
        }));
        break;
      }
    case "shellToolCall":
      {
        h = St.RUN_TERMINAL_COMMAND_V2;
        const w = t.tool.value.args,
          T = t.tool.value.result?.result?.case,
          I = t.tool.value.result?.result?.value,
          A = T === "spawnError" || T === "timeout" || T === "rejected" || T === "permissionDenied" || T === "success" || T === "failure" ? I?.command : void 0,
          P = T === "spawnError" || T === "timeout" || T === "rejected" || T === "permissionDenied" || T === "success" || T === "failure" ? I?.workingDirectory : void 0;
        (w || A) && (d = new s6e({
          command: w?.command || A || "",
          cwd: w?.workingDirectory || P || "",
          isBackground: w?.isBackground,
          requireUserApproval: !1,
          options: w?.timeout ? new Ari({
            timeout: w.timeout
          }) : void 0,
          parsingResult: w?.parsingResult,
          requestedSandboxPolicy: w?.requestedSandboxPolicy,
          commandDescription: w?.description ?? t.tool.value.description,
          classifierResult: w?.classifierResult
        }));
        break;
      }
    case "updateTodosToolCall":
      {
        h = St.TODO_WRITE;
        const w = t.tool.value.args;
        w && (d = new kBt({
          todos: (w.todos ?? []).map(T => new lM({
            id: T.id,
            content: T.content,
            status: ols(T.status),
            dependencies: T.dependencies
          })),
          merge: w.merge
        }));
        break;
      }
    case "createPlanToolCall":
      {
        h = St.CREATE_PLAN;
        const w = t.tool.value.args;
        w && (d = new Kbt({
          plan: w.plan,
          overview: w.overview,
          todos: (w.todos ?? []).map(T => new lM({
            id: T.id,
            content: T.content,
            status: ols(T.status),
            dependencies: T.dependencies
          })),
          name: w.name,
          isProject: w.isProject,
          phases: (w.phases ?? []).map(T => ({
            name: T.name,
            todos: (T.todos ?? []).map(I => new lM({
              id: I.id,
              content: I.content,
              status: ols(I.status),
              dependencies: I.dependencies
            }))
          }))
        }));
        break;
      }
    case "taskToolCall":
      {
        h = St.TASK_V2;
        const w = t.tool.value.args;
        if (w) {
          const T = w.subagentType,
            I = T?.type.case ?? "unspecified";
          let A;
          T?.type.case === "custom" ? A = T.type.value.name : T?.type.case === "unspecified" || !T ? A = "general-purpose" : A = T.type.case ?? "unknown", d = new Att({
            description: w.description,
            prompt: w.prompt,
            subagentType: I,
            model: w.model,
            name: A,
            mode: w.mode
          });
        }
        break;
      }
    case "aiAttributionToolCall":
      {
        h = St.AI_ATTRIBUTION;
        const w = t.tool.value.args;
        w && (d = w);
        break;
      }
    case "reflectToolCall":
      {
        h = St.REFLECT;
        break;
      }
    case "awaitToolCall":
      {
        h = St.AWAIT;
        break;
      }
    case "setActiveBranchToolCall":
      {
        h = St.UNSPECIFIED;
        break;
      }
    case "prManagementToolCall":
      {
        h = St.UNSPECIFIED;
        break;
      }
    case "editPrLabelsToolCall":
      {
        h = St.UNSPECIFIED;
        break;
      }
    case "fetchCloudAgentDataToolCall":
      {
        h = St.UNSPECIFIED;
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
        h = St.UNSPECIFIED;
        break;
      }
    case "communicateUpdateToolCall":
      {
        h = St.UNSPECIFIED;
        break;
      }
    case "sendFinalSummaryToolCall":
      {
        h = St.UNSPECIFIED;
        break;
      }
    case "sendMessageToolCall":
      {
        h = St.UNSPECIFIED;
        break;
      }
    case "sendToUserToolCall":
      {
        h = St.SEND_TO_USER;
        break;
      }
    case "writeCanvasToolCall":
    case "readCanvasToolCall":
    case "generateVideoToolCall":
    case "xSearchToolCall":
      {
        h = St.UNSPECIFIED;
        break;
      }
    case "updateOriginPrCodeTourToolCall":
    case "getOriginPrCodeTourToolCall":
      {
        h = St.UNSPECIFIED;
        break;
      }
    case "recordCiInvestigationFindingsToolCall":
      {
        h = St.UNSPECIFIED;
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
        h = St.UNSPECIFIED;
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
        const w = o;
        throw new Error(`Unsupported tool type: ${w}`);
      }
  }
  let p;
  const f = await VGk(t, e, n);
  f?.result && f.result.case !== void 0 && (p = f.result.value);
  const g = YGk(t);
  let _ = "loading",
    b;
  const y = t.tool.value.result?.result?.case;
  g ? (_ = "error", b = new yve({
    clientVisibleErrorMessage: g,
    modelVisibleErrorMessage: g
  })) : o === "recordScreenToolCall" ? (y === "saveSuccess" || y === "discardSuccess" || y === "startSuccess") && (_ = "completed") : o === "shellToolCall" && y === "rejected" ? _ = "completed" : y === "rejected" ? _ = "cancelled" : y !== void 0 && (_ = "completed");
  let S;
  if (o === "mcpToolCall") g ? S = {
    status: "error"
  } : y === "success" ? S = {
    status: "success"
  } : y === "rejected" && (S = {
    status: "cancelled"
  });else if (o === "askQuestionToolCall") y === "success" ? S = {
    status: "submitted"
  } : y === "async" ? S = {
    status: "pending"
  } : y === "rejected" && (S = {
    status: "cancelled"
  });else if (o === "shellToolCall") y === "success" ? S = {
    status: "success"
  } : y === "failure" || y === "spawnError" || y === "timeout" || y === "permissionDenied" ? S = {
    status: "error"
  } : y === "rejected" ? S = {
    status: "rejected"
  } : y === void 0 && (S = {
    status: t.tool.value.args ? "running" : "loading"
  });else if (o === "readMcpResourceToolCall") {
    const w = t.tool.value.args?.smartModeApproval;
    w?.reason && (S = {
      status: y === void 0 ? "pending" : y === "success" ? "success" : y === "rejected" ? "cancelled" : "error",
      smartModeApprovalReason: w.reason,
      smartModeApprovalRequestId: w.requestId
    });
  } else if (o === "editToolCall") {
    if (y === "success") {
      const w = t.tool.value.result?.result?.value,
        {
          precomputedDiff: T,
          usedDiffFallback: I
        } = pul({
          beforeFullFileContent: w?.beforeFullFileContent,
          afterFullFileContent: w?.afterFullFileContent,
          diffString: w?.diffString,
          streamingDiffString: t.tool.value.args?.streamContent
        });
      I && T && (S = {
        ...S,
        precomputedDiff: T
      });
    }
  } else if (o === "taskToolCall") {
    const w = s.coordinatorWorker ? s.targetsParent ? {
      coordinatorWorker: !0,
      targetsParent: !0
    } : {
      coordinatorWorker: !0
    } : {};
    y === "success" ? t.tool.value.result?.result?.value?.isBackground === !0 ? (_ = "loading", S = {
      status: "running",
      backgrounded: !0,
      ...w
    }) : S = {
      status: "success",
      terminationReason: "completed",
      ...w
    } : y === "error" ? S = {
      status: "error",
      terminationReason: "error",
      ...w,
      ...(s.coordinatorWorker && s.placementApproval !== void 0 ? {
        placementApproval: s.placementApproval
      } : {})
    } : y === void 0 && (S = {
      status: "loading",
      ...w
    });
  }
  let k = t;
  if (o === "grepToolCall" && _ === "completed" && p instanceof bgn) {
    const w = _Za(p, d instanceof SBt ? d : void 0);
    w && (S = w, p = void 0), k = ins(t);
  }
  return {
    toolCallId: e,
    toolIndex: a,
    modelCallId: l,
    status: _,
    name: c,
    rawArgs: u,
    tool: h,
    params: d,
    result: p,
    error: b,
    additionalData: S,
    toolCall: k
  };
}
function Cyf(t) {
  t.stdout && t.stdout === t.interleavedOutput && (t.stdout = t.interleavedOutput);
}