function zCS(e, t) {
  const n = new w8e({
    args: new wwt({
      pattern: e?.pattern,
      path: e?.path,
      glob: e?.glob,
      outputMode: e?.outputMode,
      contextBefore: e?.contextBefore,
      contextAfter: e?.contextAfter,
      context: e?.context,
      caseInsensitive: e?.caseInsensitive,
      type: e?.type
    })
  });
  if (t?.result.case === "success") {
    const i = t.result.value;
    n.result = new Cwt({
      result: {
        case: "success",
        value: {
          pattern: i.pattern,
          path: i.path,
          outputMode: i.outputMode
        }
      }
    });
  }
  return {
    case: "grepToolCall",
    value: n
  };
}
function KCS(e, t) {
  const n = new dNn({
    args: new jWi({
      targetDirectory: e?.targetDirectory || ".",
      globPattern: e?.globPattern
    })
  });
  if (t) {
    const i = [];
    for (const r of t.directories) for (const s of r.files) i.push(s.relPath);
    n.result = new VWi({
      result: {
        case: "success",
        value: {
          pattern: e?.globPattern ?? "",
          path: e?.targetDirectory ?? ".",
          files: i
        }
      }
    });
  }
  return {
    case: "globToolCall",
    value: n
  };
}
function YCS(e, t) {
  const n = new OQs({
    args: new FQs({
      query: e?.query,
      explanation: e?.explanation,
      targetDirectories: e?.includePattern ? [e.includePattern] : []
    })
  });
  return t && (n.result = new BQs({
    result: {
      case: "success",
      value: {
        results: "",
        codeResults: t.codeResults
      }
    }
  })), {
    case: "semSearchToolCall",
    value: n
  };
}
function XCS(e, t) {
  const n = new SQs({
    args: new kQs({
      paths: e?.paths && e.paths.length > 0 ? e.paths : e?.path ? [e.path] : []
    })
  });
  if (t) {
    const i = t.linterErrorsByFile.reduce((r, s) => r + s.errors.length, 0);
    n.result = new wQs({
      result: {
        case: "success",
        value: {
          totalFiles: t.linterErrorsByFile.length,
          totalDiagnostics: i
        }
      }
    });
  }
  return {
    case: "readLintsToolCall",
    value: n
  };
}
function ZCS(e, t) {
  const n = e?.tools[0];
  if (!n) return null;
  const i = {};
  try {
    const s = JSON.parse(n.parameters || "{}");
    for (const [o, a] of Object.entries(s)) i[o] = KU.fromJson(a);
  } catch {}
  return {
    case: "mcpToolCall",
    value: new xwt({
      args: new ctt({
        name: n.name,
        providerIdentifier: n.serverName,
        toolName: n.name,
        args: i
      })
    })
  };
}
function QCS(e, t) {
  return {
    case: "getMcpToolsToolCall",
    value: new fJs({
      args: new gJs({
        server: e?.server,
        toolName: e?.toolName,
        pattern: e?.pattern
      })
    })
  };
}
function JCS(e, t) {
  const n = new INn({
    args: new ENn({
      searchTerm: e?.searchTerm
    })
  });
  return t && (n.result = new cGi({
    result: {
      case: "success",
      value: {
        references: t.references?.map(i => new lGi({
          title: i.title,
          url: i.url,
          chunk: i.chunk
        })) || []
      }
    }
  })), {
    case: "webSearchToolCall",
    value: n
  };
}
function e0S(e, t) {
  const n = new sJs({
    args: new dGi({
      url: e?.url
    })
  });
  return t && (n.result = new rJs({
    result: {
      case: "success",
      value: {
        url: e?.url ?? "",
        markdown: t.markdown || ""
      }
    }
  })), {
    case: "webFetchToolCall",
    value: n
  };
}
function t0S(e, t) {
  const n = new WQs({
    args: new SNn({
      server: e?.server
    })
  });
  return t && (n.result = new kNn({
    result: {
      case: "success",
      value: new PQs({
        resources: t.resources.map(i => new DQs({
          uri: i.uri,
          name: i.name,
          description: i.description,
          mimeType: i.mimeType,
          server: i.server
        }))
      })
    }
  })), {
    case: "listMcpResourcesToolCall",
    value: n
  };
}
function n0S(e, t) {
  const n = new GQs({
    args: new wNn({
      server: e?.server,
      uri: e?.uri,
      downloadPath: e?.downloadPath
    })
  });
  if (t?.uri) {
    const i = new LQs({
      uri: t.uri,
      name: t.name,
      description: t.description,
      mimeType: t.mimeType,
      annotations: t.annotations,
      downloadPath: e?.downloadPath
    });
    t.content?.case === "text" ? i.content = {
      case: "text",
      value: t.content.value
    } : t.content?.case === "blob" && (i.content = {
      case: "blob",
      value: t.content.value
    }), n.result = new CNn({
      result: {
        case: "success",
        value: i
      }
    });
  }
  return {
    case: "readMcpResourceToolCall",
    value: n
  };
}
function i0S(e, t) {
  const n = new wHs({
    args: new CHs({
      agentId: e?.agentId
    })
  });
  return t && (n.result = t), {
    case: "applyAgentDiffToolCall",
    value: n
  };
}
function r0S(e, t) {
  const n = new jQs({
    args: new yGt({
      title: e?.title,
      questions: e?.questions.map(i => new VQs({
        id: i.id,
        prompt: i.prompt,
        allowMultiple: i.allowMultiple,
        options: i.options.map(r => new qQs({
          id: r.id,
          label: r.label
        }))
      })) ?? []
    })
  });
  if (t) {
    const i = t.answers ?? [],
      r = i.some(s => (s.selectedOptionIds?.length ?? 0) > 0 || (s.freeformText?.trim().length ?? 0) > 0);
    t.isAsync && !r ? n.result = new Coe({
      result: {
        case: "async",
        value: new zQs()
      }
    }) : n.result = new Coe({
      result: {
        case: "success",
        value: {
          answers: i.map(s => ({
            questionId: s.questionId,
            selectedOptionIds: s.selectedOptionIds,
            freeformText: s.freeformText
          }))
        }
      }
    });
  }
  return {
    case: "askQuestionToolCall",
    value: n
  };
}
function s0S(e, t) {
  const n = new QQs({
    args: new PNn({
      targetModeId: e?.toModeId,
      explanation: e?.explanation
    })
  });
  return t && (n.result = new ZQs({
    result: {
      case: "success",
      value: {
        fromModeId: t.fromModeId,
        toModeId: t.toModeId
      }
    }
  })), {
    case: "switchModeToolCall",
    value: n
  };
}
function o0S(e, t) {
  const n = e?.serverIdentifier,
    i = new hJs({
      args: new mGi({
        serverIdentifier: n
      })
    });
  if (!t) return {
    case: "mcpAuthToolCall",
    value: i
  };
  const r = ["Rejected: ", "Skipped: "].find(s => t.message.startsWith(s));
  return i.result = new cJs({
    result: t.success ? {
      case: "success",
      value: new lJs({
        serverIdentifier: n
      })
    } : r ? {
      case: "rejected",
      value: new dJs({
        reason: t.message.slice(r.length)
      })
    } : {
      case: "error",
      value: new uJs({
        error: t.message.startsWith("Error: ") ? t.message.slice(7) : t.message
      })
    }
  }), {
    case: "mcpAuthToolCall",
    value: i
  };
}
function a0S(e, t) {
  const n = new aWs({
    args: new _Dn({
      actions: e?.actions
    })
  });
  return t?.result?.case === "success" ? n.result = new bDn({
    result: {
      case: "success",
      value: t.result.value
    }
  }) : t?.result?.case === "error" && (n.result = new bDn({
    result: {
      case: "error",
      value: t.result.value
    }
  })), {
    case: "computerUseToolCall",
    value: n
  };
}
var Xum = "Skipped: ",
  Zum = "Error: ";
function c0S(e) {
  const t = e?.providerInstance;
  switch (e?.provider) {
    case "gitlab":
      return {
        case: "gitlab",
        value: new bJs({
          instanceId: t
        })
      };
    case "bitbucket":
      return {
        case: "bitbucket",
        value: new yJs({
          instanceId: t
        })
      };
    case "azureDevops":
      return {
        case: "azureDevops",
        value: new SJs()
      };
  }
  const n = e?.github;
  return n ? {
    case: "github",
    value: new kJs({
      repository: n.repository ? new wJs({
        owner: n.repository.owner,
        repo: n.repository.repo
      }) : void 0,
      gheApplication: n.gheApplication
    })
  } : {
    case: void 0
  };
}
function l0S(e, t) {
  const n = new xJs({
    args: new $Nn({
      target: c0S(e),
      reconnect: e?.reconnect,
      instanceHost: e?.instanceHost
    })
  });
  return t && (n.result = new CJs({
    result: t.success ? {
      case: "success",
      value: new TJs()
    } : t.message.startsWith(Xum) ? {
      case: "rejected",
      value: new IJs({
        reason: t.message.slice(Xum.length)
      })
    } : {
      case: "error",
      value: new EJs({
        error: t.message.startsWith(Zum) ? t.message.slice(Zum.length) : t.message
      })
    }
  })), {
    case: "connectScmToolCall",
    value: n
  };
}
function Qum(e, t) {
  const n = new IHs({
    args: new mHt({
      description: e?.description,
      filePath: e?.filePath,
      referenceImagePaths: e?.referenceImagePaths ?? [],
      aspectRatio: e?.aspectRatio
    })
  });
  return t && (n.result = t), {
    case: "generateImageToolCall",
    value: n
  };
}
function u0S(e, t) {
  const n = new tJs({
    args: new zUe({
      shellId: e?.shellId,
      chars: e?.chars
    })
  });
  return t && (n.result = t), {
    case: "writeShellStdinToolCall",
    value: n
  };
}
function d0S(e, t) {
  const n = new eJs({
    args: new pet({
      mode: e?.mode,
      toolCallId: e?.toolCallId,
      saveAsFilename: e?.saveAsFilename
    })
  });
  return t && (n.result = t), {
    case: "recordScreenToolCall",
    value: n
  };
}
function h0S(e, t) {
  return {
    case: "editToolCall",
    value: new woe({
      args: new Twt({
        path: e?.relativeWorkspacePath,
        streamContent: e?.streamingContent
      })
    })
  };
}
function p0S(e, t) {
  let n;
  e?.parsingResult && (n = new fkt({
    parsingFailed: e.parsingResult.parsingFailed,
    hasRedirects: e.parsingResult.hasRedirects,
    hasCommandSubstitution: e.parsingResult.hasCommandSubstitution,
    allRedirectsAreDevNull: e.parsingResult.allRedirectsAreDevNull,
    executableCommands: e.parsingResult.executableCommands.map(r => new HUi({
      name: r.name,
      fullText: r.fullText,
      args: r.args.map(s => new pHs({
        type: s.type,
        value: s.value
      }))
    })),
    redirects: e.parsingResult.redirects.map(r => new mHs({
      operator: r.operator,
      destinationFds: r.destinationFds,
      targetNodeType: r.targetNodeType,
      targetText: r.targetText
    }))
  }));
  const i = new koe({
    args: new qUe({
      command: e?.command,
      workingDirectory: e?.cwd || "",
      isBackground: e?.isBackground,
      timeout: e?.options?.timeout,
      description: e?.commandDescription,
      parsingResult: n,
      requestedSandboxPolicy: e?.requestedSandboxPolicy,
      classifierResult: e?.classifierResult
    })
  });
  return t && (i.result = new z$({
    result: {
      case: "success",
      value: {
        command: e?.command ?? "",
        workingDirectory: e?.cwd || "",
        stdout: t.output,
        exitCode: t.exitCodeV2 ?? 0
      }
    }
  })), {
    case: "shellToolCall",
    value: i
  };
}
function m0S(e, t) {
  const n = t?.initialTodos ?? [],
    i = t?.finalTodos ?? [],
    r = new gNn({
      args: new KWi({
        todos: n.map(_Cr),
        merge: e?.merge
      })
    });
  return t && (r.result = new YWi({
    result: {
      case: "success",
      value: new XWi({
        todos: i.map(_Cr),
        totalCount: i.length,
        wasMerge: t.wasMerge
      })
    }
  })), {
    case: "updateTodosToolCall",
    value: r
  };
}
function g0S(e, t) {
  const n = new _Gt({
    args: new bGt({
      plan: e?.plan,
      overview: e?.overview,
      name: e?.name,
      isProject: e?.isProject,
      todos: e?.todos.map(_Cr) ?? [],
      phases: e?.phases.map(i => new UQs({
        name: i.name,
        todos: i.todos.map(_Cr)
      })) ?? []
    })
  });
  return t && (n.result = new ltt({
    result: {
      case: "success",
      value: {}
    }
  })), {
    case: "createPlanToolCall",
    value: n
  };
}
function f0S(e, t) {
  const n = new mtt({
    args: new Nwt({
      description: e?.description,
      prompt: e?.prompt,
      model: e?.model,
      mode: e?.mode
    }),
    cloudAgentBcId: t?.cloudAgentBcId
  });
  return t && (t.agentId || t.isBackground) && (n.result = new fhe({
    result: {
      case: "success",
      value: new ptt({
        agentId: t.agentId,
        isBackground: t.isBackground
      })
    }
  })), {
    case: "taskToolCall",
    value: n
  };
}
function v0S(e, t) {
  const n = e.tool;
  let i = null;
  const r = t?.result?.value;
  switch (n) {
    case ct.READ_FILE_V2:
      i = jCS(e.params.value, r);
      break;
    case ct.DELETE_FILE:
      i = VCS(e.params.value, r);
      break;
    case ct.LIST_DIR_V2:
      i = qCS(e.params.value, r);
      break;
    case ct.RIPGREP_RAW_SEARCH:
      i = zCS(e.params.value, r);
      break;
    case ct.GLOB_FILE_SEARCH:
      i = KCS(e.params.value, r);
      break;
    case ct.SEMANTIC_SEARCH_FULL:
      i = YCS(e.params.value, r);
      break;
    case ct.READ_LINTS:
      i = XCS(e.params.value, r);
      break;
    case ct.MCP:
      i = ZCS(e.params.value, r);
      break;
    case ct.GET_MCP_TOOLS:
      i = QCS(e.params.value, r);
      break;
    case ct.WEB_SEARCH:
      i = JCS(e.params.value, r);
      break;
    case ct.WEB_FETCH:
      i = e0S(e.params.value, r);
      break;
    case ct.LIST_MCP_RESOURCES:
      i = t0S(e.params.value, r);
      break;
    case ct.READ_MCP_RESOURCE:
      i = n0S(e.params.value, r);
      break;
    case ct.APPLY_AGENT_DIFF:
      i = i0S(e.params.value, r);
      break;
    case ct.ASK_QUESTION:
      i = r0S(e.params.value, r);
      break;
    case ct.SWITCH_MODE:
      i = s0S(e.params.value, r);
      break;
    case ct.MCP_AUTH:
      i = o0S(e.params.value, r);
      break;
    case ct.COMPUTER_USE:
      i = a0S(e.params.value, r);
      break;
    case ct.CONNECT_SCM:
      i = l0S(e.params.value, r);
      break;
    case ct.GENERATE_IMAGE:
      i = Qum(e.params.value, r);
      break;
    case ct.WRITE_SHELL_STDIN:
      i = u0S(e.params.value, r);
      break;
    case ct.RECORD_SCREEN:
      i = d0S(e.params.value, r);
      break;
    case ct.EDIT_FILE_V2:
      i = h0S(e.params.value, r);
      break;
    case ct.RUN_TERMINAL_COMMAND_V2:
      i = p0S(e.params.value, r);
      break;
    case ct.TODO_WRITE:
      i = m0S(e.params.value, r);
      break;
    case ct.CREATE_PLAN:
      i = g0S(e.params.value, r);
      break;
    case ct.TASK_V2:
      i = f0S(e.params.value, r);
      break;
    case ct.UNSPECIFIED:
    case ct.READ_SEMSEARCH_FILES:
    case ct.RIPGREP_SEARCH:
    case ct.READ_FILE:
    case ct.LIST_DIR:
    case ct.EDIT_FILE:
    case ct.FILE_SEARCH:
    case ct.REAPPLY:
    case ct.FETCH_RULES:
    case ct.SEARCH_SYMBOLS:
    case ct.BACKGROUND_COMPOSER_FOLLOWUP:
    case ct.KNOWLEDGE_BASE:
    case ct.FETCH_PULL_REQUEST:
    case ct.DEEP_SEARCH:
    case ct.CREATE_DIAGRAM:
    case ct.FIX_LINTS:
    case ct.GO_TO_DEFINITION:
    case ct.TASK:
    case ct.AWAIT_TASK:
    case ct.TODO_READ:
    case ct.CALL_MCP_TOOL:
    case ct.READ_PROJECT:
    case ct.UPDATE_PROJECT:
    case ct.REPORT_BUGFIX_RESULTS:
    case ct.REFLECT:
    default:
      return null;
  }
  return i === null ? null : new ng({
    tool: i
  });
}
gst(), GLe(), A_(), N_(), I(), Jhe(), vEe();
function Jum(e) {
  if (!e.sourceComposerId) return !1;
  const t = e.composerDataService.getRootComposerId(e.sourceComposerId),
    n = e.getAgentHeader(t);
  return n !== void 0 && Kte(n);
}
function edm({
  targetComposerId: e,
  targetHeader: t,
  composerDataService: n,
  commandBridgeService: i,
  forceSplit: r
}) {
  if (Kte(t)) {
    const s = {
      handled: !1
    };
    if (i.emit({
      type: "projectConversationOpenRequested",
      payload: {
        projectAgentId: e,
        agentId: e,
        forceSplit: r === !0,
        onHandled: o => {
          s.handled = o;
        }
      }
    }), s.handled) {
      n.setLastFocusedComposerId(e);
      return;
    }
  }
  i.emit({
    type: "selectAgentRequested",
    payload: {
      agentId: e,
      resetSelectedSubagent: !0,
      markAgentReadOnOpen: !0,
      origin: {
        surface: "command"
      }
    }
  });
}
async function tdm({
  isGlass: e,
  sourceComposerId: t,
  targetComposerId: n,
  composerDataService: i,
  composerService: r,
  commandBridgeService: s,
  getAgentHeader: o,
  forceSplit: a
}) {
  if (!e || !t) return !1;
  i.getComposerDataIfLoaded(n) || (await r.openComposer(n, {
    skipShowAndFocus: !0
  }));
  const c = o(n),
    l = c?.subagentParentId?.trim() || i.getComposerDataIfLoaded(n)?.subagentInfo?.parentComposerId?.trim();
  if (c !== void 0 && H5n(l)) return edm({
    targetComposerId: n,
    targetHeader: c,
    composerDataService: i,
    commandBridgeService: s,
    forceSplit: a
  }), !0;
  const u = i.getRootComposerId(t),
    h = o(u),
    p = c === void 0 ? void 0 : ZS_({
      glassProjectsEnabled: !0,
      header: c,
      parentAgentId: l,
      getAgentHeader: o
    }),
    g = h !== void 0 && Kte(h) ? u : void 0,
    f = [p, g !== p ? g : void 0].filter(E => E !== void 0);
  for (const E of f) {
    const x = {
      handled: !1
    };
    if (s.emit({
      type: "projectConversationOpenRequested",
      payload: {
        projectAgentId: E,
        agentId: n,
        forceSplit: a === !0,
        onHandled: A => {
          x.handled = A;
        }
      }
    }), x.handled) return i.setLastFocusedComposerId(n), !0;
  }
  const v = c === void 0 ? void 0 : QS_({
    header: c,
    parentAgentId: l,
    getAgentHeader: o
  });
  if (c !== void 0 && v !== void 0 && v !== u) return edm({
    targetComposerId: n,
    targetHeader: c,
    composerDataService: i,
    commandBridgeService: s,
    forceSplit: a
  }), !0;
  const b = i.getRootComposerId(t),
    w = i.getHandleIfLoaded(b) ?? (await i.getComposerHandleById(b));
  return w ? (w.setData("selectedSubComposerId", n), i.setLastFocusedComposerId(n), !0) : !1;
}
CC(), h9(), ybe(), Yw();
function _0S(e) {
  return e.tool === ct.RUN_TERMINAL_COMMAND_V2 || e.tool === ct.WEB_SEARCH || e.tool === ct.ASK_QUESTION || e.tool === ct.MCP_AUTH && e.toolCall?.tool.case !== "mcpAuthToolCall";
}
function ndm(e) {
  if (e.tool === ct.GENERATE_IMAGE) return new ng({
    tool: Qum(e.params, e.result)
  });
  if (!_0S(e) && e.toolCall) return e.toolCall;
  const t = HFn(e.tool),
    n = t && e.params ? {
      case: t,
      value: e.params
    } : void 0,
    i = new ohe({
      tool: e.tool,
      params: n,
      toolCallId: e.toolCallId,
      toolIndex: e.toolIndex,
      modelCallId: e.modelCallId,
      name: e.name
    }),
    r = WFn(e.tool),
    s = e.result,
    o = r && s ? {
      case: r,
      value: s
    } : void 0,
    a = o ? new PR({
      tool: e.tool,
      result: o,
      toolCallId: e.toolCallId,
      toolIndex: e.toolIndex,
      modelCallId: e.modelCallId,
      attachments: e.attachments
    }) : void 0;
  return v0S(i, a);
}
function b0S(e) {
  return FYv(e) ? null : ndm(e);
}
function idm(e) {
  if (e.tool !== ct.EDIT_FILE_V2) return;
  const t = e.result,
    n = e.additionalData,
    i = n?.precomputedDiff,
    r = n?.isNewFile;
  if (!(!t?.afterContentId && i === void 0 && r === void 0)) return {
    beforeContentId: t?.beforeContentId,
    afterContentId: t?.afterContentId,
    precomputedDiff: i,
    isNewFile: r
  };
}
async function y0S(e, t) {
  const [n, i] = await Promise.all([e.beforeContentId ? t.cursorDiskKVGet(e.beforeContentId) : Promise.resolve(void 0), e.afterContentId ? t.cursorDiskKVGet(e.afterContentId) : Promise.resolve(void 0)]);
  return {
    beforeContent: n,
    afterContent: i,
    precomputedDiff: e.precomputedDiff,
    isNewFile: e.isNewFile
  };
}
function rdm(e, t) {
  try {
    const n = e.instantiationService.invokeFunction(i => i.get($f));
    return typeof n.getAgentHeader != "function" ? {
      header: void 0,
      failed: !1
    } : {
      header: n.getAgentHeader(t),
      failed: !1
    };
  } catch {
    return {
      header: void 0,
      failed: !0
    };
  }
}
function bCr(e, t) {
  return rdm(e, t).header;
}
async function S0S(e, t, n, i) {
  return tdm({
    isGlass: e.workbenchEnvironmentService.isGlass === !0,
    sourceComposerId: t.composerId,
    targetComposerId: n,
    composerDataService: e.composerDataService,
    composerService: e.composerService,
    commandBridgeService: e.instantiationService.invokeFunction(r => r.get(dae)),
    getAgentHeader: r => bCr(e, r),
    forceSplit: i?.forceSplit
  });
}
function k0S(e) {
  const {
    vsContext: t,
    sourceComposerId: n,
    targetComposerId: i
  } = e;
  if (Im(i) || Im(n) || bCr(t, i)?.source === "cloud") return "cloud";
  const s = t.composerDataService.getRootComposerId(n);
  return bCr(t, s)?.source === "cloud" ? "cloud" : void 0;
}
async function w0S(e, t, n) {
  const i = e.composerDataService.getComposerBubble(t, n);
  if (i !== void 0) return i;
  const r = t.data.fullConversationHeadersOnly?.find(s => s.bubbleId === n);
  if (r !== void 0) {
    const s = BNe(r);
    if (Kzi(s) !== void 0) return s;
  }
  try {
    await e.composerDataService.ensureBubbleBodies(t, [n]);
  } catch {
    return;
  }
  return e.composerDataService.getComposerBubble(t, n);
}
async function C0S(e, t, n, i) {
  const r = Kzi(n);
  if (!r) return;
  if (e.workbenchEnvironmentService.isGlass === !0) {
    const a = e.composerDataService.getRootComposerId(t.composerId),
      {
        failed: c
      } = rdm(e, a);
    if (!Jum({
      sourceComposerId: t.composerId,
      composerDataService: e.composerDataService,
      getAgentHeader: u => bCr(e, u)
    }) && !c) {
      const u = Fqv(e.composerDataService, n) ?? "Subagent";
      await e.commandService.executeCommand("glass.openSubagentPreviewInAgentsTray", {
        composerId: r,
        name: u,
        environment: k0S({
          vsContext: e,
          sourceComposerId: t.composerId,
          targetComposerId: r
        })
      });
      return;
    }
  }
  (await S0S(e, t, r, {
    forceSplit: i?.forceSplit
  })) || (e.composerViewsService.showAndFocus(r, {
    view: "editor"
  }), e.composerDataService.setLastFocusedComposerId(r));
}
async function T0S(e, t, n, i) {
  const r = await w0S(e, t, n);
  r !== void 0 && (await C0S(e, t, r, i));
}
s1t(), I(), Md(), Rp(), Nu(), A_(), wi(), em(), gst(), NA(), N_(), rjh(), O0(), e9(), Gc(), $i(), Ty(), rl(), p9(), WI(), I(), A_(), N_();
async function sdm(e, t, n, i) {
  if (!Im(e)) return {
    handle: await t.getComposerHandleById(e),
    source: "composer-data",
    dispose() {}
  };
  let r;
  try {
    r = await n.invokeFunction(async s => {
      const o = s.get($f);
      return o.getAgent(e) ?? (await o.loadAgent(e));
    });
  } catch {
    return {
      handle: await t.getComposerHandleById(i ?? e),
      source: "composer-data",
      dispose() {}
    };
  }
  return {
    handle: r.composerDataHandle,
    source: "agent-repository",
    dispose: () => r.dispose()
  };
}
I(), Nu(), dH(), If();
function odm(e) {
  e.structuredLogService.info("composer", "Task result standalone preview hydration", {
    outcome: e.outcome,
    stepCount: e.stepCount,
    convertedStepBubbleCount: e.convertedStepBubbleCount,
    preservedHumanBubbleCount: e.preservedHumanBubbleCount,
    sourceHeaderCount: e.sourceHeaderCount,
    hydratedHeaderCount: e.hydratedHeaderCount
  });
}
function E0S(e) {
  return e.find(t => t.type === kr.HUMAN);
}
function adm(e, t, n) {
  const i = t?.trim(),
    r = n?.trim();
  if (!i && !r) return e;
  const s = E0S(e.fullConversationHeadersOnly);
  if (s) {
    const a = e.conversationMap[s.bubbleId];
    return !r || a?.type !== kr.HUMAN || a.subagentSpawnTaskToolCallId === r ? e : {
      ...e,
      conversationMap: {
        ...e.conversationMap,
        [a.bubbleId]: {
          ...a,
          subagentSpawnTaskToolCallId: r
        }
      }
    };
  }
  if (!i) return e;
  const o = {
    ...Ef(),
    type: kr.HUMAN,
    text: i,
    richText: i,
    ...(r ? {
      subagentSpawnTaskToolCallId: r
    } : {})
  };
  return {
    ...e,
    lastUpdatedAt: Date.now(),
    conversationMap: {
      [o.bubbleId]: o,
      ...e.conversationMap
    },
    fullConversationHeadersOnly: [jE(o), ...e.fullConversationHeadersOnly]
  };
}
function I0S(e, t, n) {
  const i = t?.trim();
  if (!i || i === e.composerId || e.subagentInfo?.parentComposerId?.trim()) return e;
  const r = e.subagentInfo,
    s = r ? {
      ...r,
      parentComposerId: i
    } : {
      subagentType: _he.TASK,
      additionalData: {},
      parentComposerId: i,
      conversationLengthAtSpawn: 0,
      ...(n?.trim() ? {
        subagentTypeName: n.trim()
      } : {})
    };
  return {
    ...e,
    subagentInfo: s
  };
}
async function x0S(e) {
  const {
      composerData: t,
      steps: n,
      prompt: i,
      subagentSpawnTaskToolCallId: r,
      toolCallId: s,
      instantiationService: o,
      structuredLogService: a
    } = e,
    c = adm(t, i, r);
  if (!n || n.length === 0) return {
    composerData: c,
    didHydrateTaskResult: !1
  };
  const l = {},
    u = [];
  let h = 0;
  for (const g of c.fullConversationHeadersOnly) {
    if (g.type !== kr.HUMAN) continue;
    const f = c.conversationMap[g.bubbleId];
    f === void 0 ? u.push(g) : (l[f.bubbleId] = f, u.push(jE(f))), h++;
  }
  let p = 0;
  for (let g = 0; g < n.length; g++) {
    const f = await Ner({
      step: n[g],
      stepServerBubbleId: `task-result-step:${s}:${g}`,
      shouldSetServerBubbleId: !1,
      instantiationService: o,
      structuredLogService: a
    });
    f && (l[f.bubbleId] = f, u.push(jE(f)), p++);
  }
  return p === 0 ? (odm({
    structuredLogService: a,
    outcome: "no_converted_steps",
    stepCount: n.length,
    convertedStepBubbleCount: p,
    preservedHumanBubbleCount: h,
    sourceHeaderCount: c.fullConversationHeadersOnly.length,
    hydratedHeaderCount: u.length
  }), {
    composerData: c,
    didHydrateTaskResult: !1
  }) : (odm({
    structuredLogService: a,
    outcome: "hydrated",
    stepCount: n.length,
    convertedStepBubbleCount: p,
    preservedHumanBubbleCount: h,
    sourceHeaderCount: c.fullConversationHeadersOnly.length,
    hydratedHeaderCount: u.length
  }), {
    composerData: {
      ...c,
      conversationMap: l,
      fullConversationHeadersOnly: u,
      lastUpdatedAt: Date.now()
    },
    didHydrateTaskResult: !0
  });
}
one(), ybe(), x4n(), I(), VNe(), N_(), $i();
function cdm(e, t) {
  if (!t) return [];
  const n = [],
    i = new Set();
  let r = t;
  for (let s = 0; s < 10 && r && !i.has(r); s++) {
    i.add(r);
    const a = e.getComposerDataIfLoaded(r)?.subagentInfo?.parentComposerId;
    if (!a) break;
    e.getComposerDataIfLoaded(a)?.subagentInfo && n.push(a), r = a;
  }
  return n;
}
async function ldm(e, t, n) {
  e.isGlass && (await tdm({
    isGlass: e.isGlass,
    sourceComposerId: e.sourceComposerId ?? e.parentHandle.composerId,
    targetComposerId: t,
    composerDataService: e.composerDataService,
    composerService: e.composerService,
    commandBridgeService: e.instantiationService.invokeFunction(r => r.get(dae)),
    getAgentHeader: r => e.instantiationService.invokeFunction(s => s.get($f).getAgentHeader(r)),
    forceSplit: n.openToSide
  })) || (await A0S(e, t, n.openToSide, n.familyComposerIds ?? cdm(e.composerDataService, t)));
}
async function A0S(e, t, n, i) {
  const r = e.composerViewsService.createEditorInput(t),
    s = e.editorService.findEditors(r.resource);
  if (s.length > 0) {
    const c = e.editorGroupService.getGroup(s[0].groupId);
    if (c) {
      await c.openEditor(r, {
        pinned: !0
      }), e.composerDataService.setLastFocusedComposerId(t);
      return;
    }
  }
  if (n) {
    await e.editorService.openEditor(r, {
      pinned: !0
    }, cb), e.composerDataService.setLastFocusedComposerId(t);
    return;
  }
  for (const c of i) {
    if (c === t) continue;
    const l = e.composerViewsService.createEditorInput(c),
      u = e.editorService.findEditors(l.resource);
    if (u.length > 0) {
      const h = e.editorGroupService.getGroup(u[0].groupId);
      if (h) {
        await h.openEditor(r, {
          pinned: !0,
          override: l.resource.toString()
        }), await h.closeEditor(l), e.composerDataService.setLastFocusedComposerId(t);
        return;
      }
    }
  }
  const o = e.editorGroupService.getGroups(1),
    a = o.find(c => c.count > 0) || o[0];
  a && (await a.openEditor(r, {
    pinned: !0
  }), e.composerDataService.setLastFocusedComposerId(t));
}
function yCr(e) {
  return btn(e.composerDataService, e.parentHandle, e.bubbleId);
}
function udm(e, t) {
  if (!t) return;
  const n = yCr(e);
  if (n?.additionalData?.coordinatorWorker === !0) return;
  const i = (e.sourceComposerId ?? e.parentHandle.composerId)?.trim(),
    r = n?.toolCallId?.trim();
  !i || !r || ZOo(t, new Mjt({
    parentAgentId: i,
    parentToolCallId: r,
    parentAgentType: Im(i) ? q8e.CLOUD : q8e.LOCAL,
    subagentTypeName: n?.params?.name || void 0
  }));
}
async function Mda(e) {
  const t = e.getChildComposerId();
  if (!t || !Im(t)) return;
  const n = await sdm(t, e.composerDataService, e.instantiationService);
  if (!n.handle || n.source !== "agent-repository") {
    n.dispose();
    return;
  }
  return udm(e, n.handle), n;
}
function R0S(e) {
  const t = [],
    n = e.getSubagentHandle()?.data.composerId;
  n && t.push(n);
  for (const i of e.getNestedNodes()) i.composerId && t.push(i.composerId);
  for (const i of cdm(e.composerDataService, n ?? "")) i && !t.includes(i) && t.push(i);
  return t;
}
function M0S(e) {
  return e.sourceComposerId ?? e.parentHandle.composerId;
}
function ddm(e) {
  const t = e.instantiationService.invokeFunction(n => n.get($f));
  return Jum({
    sourceComposerId: M0S(e),
    composerDataService: e.composerDataService,
    getAgentHeader: n => t.getAgentHeader(n)
  });
}
async function SCr(e, t, n) {
  await ldm(e, t, {
    openToSide: n?.openToSide ?? !1,
    familyComposerIds: R0S(e)
  });
}
async function D0S(e, t) {
  if (Im(t)) return;
  const n = (await e.composerDataService.getComposerHandleById(t))?.data;
  return n?.fullConversationHeadersOnly.some(i => i.type === kr.AI) ? n : void 0;
}
async function hdm(e, t) {
  const n = t.additionalData?.composerData,
    i = e.getSubagentHandle()?.data,
    r = n ?? i;
  if (!r) return;
  const s = t.params?.description;
  let o = !r.name && s ? {
    ...r,
    name: s
  } : r;
  const a = t.params?.prompt,
    c = t.toolCallId;
  if (o = adm(o, a, c), o = I0S(o, e.sourceComposerId ?? e.parentHandle.composerId, t.params?.name), n) return {
    composerData: o,
    didHydrateTaskResult: !1
  };
  const l = await D0S(e, o.composerId);
  return l ? {
    composerData: l,
    didHydrateTaskResult: !1
  } : x0S({
    composerData: o,
    steps: xCS(t),
    prompt: a,
    subagentSpawnTaskToolCallId: c,
    toolCallId: c,
    instantiationService: e.instantiationService,
    structuredLogService: e.structuredLogService
  });
}
function pdm(e, t) {
  e.composerDataService.updateComposerBubbleSetStore(e.parentHandle, e.bubbleId, n => {
    n("toolFormerData", "additionalData", i => ({
      ...(i ?? {}),
      composerData: t
    }));
  });
}
async function P0S(e) {
  const t = yCr(e);
  if (!t) return;
  const n = kmo(Tda(t)),
    i = await Mda(e);
  if (i) {
    try {
      const u = i.handle?.composerId ?? e.getChildComposerId();
      if (!u) return;
      await e.commandService.executeCommand("glass.openSubagentPreviewInAgentsTray", {
        composerId: u,
        name: i.handle?.data.name?.trim() || e.getCardTitle(),
        initialPrompt: t.params?.prompt,
        initialPromptTaskToolCallId: t.toolCallId,
        environment: n
      });
    } finally {
      i.dispose();
    }
    return;
  }
  const r = t.additionalData?.composerData,
    s = await hdm(e, t),
    o = s?.composerData,
    a = s?.didHydrateTaskResult === !0,
    c = o?.composerId ?? e.getChildComposerId();
  if (!c) return;
  o && (a || r || o.composerId !== e.getChildComposerId()) && (r || pdm(e, o), await e.composerDataService.ensureSubagentPersistedForStandaloneOpen(o), await e.composerDataService.saveComposers(), await e.instantiationService.invokeFunction(async u => {
    await u.get($f).syncLocalAgentsFromComposerHeaders();
  }));
  const l = o?.name?.trim() || e.getCardTitle();
  await e.commandService.executeCommand("glass.openSubagentPreviewInAgentsTray", {
    composerId: c,
    name: l,
    initialPrompt: t.params?.prompt,
    initialPromptTaskToolCallId: t.toolCallId,
    environment: n
  });
}
async function L0S(e, t) {
  const n = await Mda(e);
  if (n) {
    try {
      const l = n.handle?.composerId ?? e.getChildComposerId();
      if (!l) return;
      await SCr(e, l, {
        openToSide: t
      });
    } finally {
      n.dispose();
    }
    return;
  }
  const i = yCr(e);
  if (!i) return;
  const r = i.additionalData?.composerData,
    s = await hdm(e, i),
    o = s?.composerData,
    a = s?.didHydrateTaskResult === !0,
    c = o?.composerId ?? e.getChildComposerId();
  !c || !o || ((a || o.composerId !== e.getChildComposerId()) && (r || pdm(e, o), await e.composerDataService.ensureSubagentPersistedForStandaloneOpen(o)), await SCr(e, c, {
    openToSide: t
  }));
}
async function Dda(e, t) {
  if (!e.isGlass || ddm(e)) {
    await L0S(e, t.openToSide);
    return;
  }
  await P0S(e);
}
function N0S(e) {
  const {
      instantiationService: t,
      childComposerId: n,
      title: i
    } = e,
    r = t.invokeFunction(s => {
      const o = s.get($0);
      return {
        instantiationService: t,
        parentHandle: e.parentHandle,
        bubbleId: e.bubbleId,
        sourceComposerId: e.isGlass ? e.parentHandle.composerId : void 0,
        isGlass: e.isGlass,
        composerDataService: s.get(Qs),
        backgroundComposerDataService: s.get(iE),
        aiServerConfigService: s.get(KS),
        commandService: s.get(Wn),
        composerService: s.get(Hh),
        composerUtilsService: s.get(HR),
        composerViewsService: s.get(v_),
        editorGroupService: s.get(ys),
        editorService: s.get(hn),
        structuredLogService: s.get(Yh),
        toolCallHumanReviewService: s.get(yz),
        getMcpServers: () => o.allServers(),
        getSubagentHandle: () => {},
        getChildComposerId: () => n,
        getNestedNodes: () => [],
        getCardTitle: () => i
      };
    });
  return Dda(r, {
    openToSide: e.openToSide
  });
}
async function O0S(e) {
  const t = await Mda(e);
  try {
    const n = t?.handle ?? e.getSubagentHandle();
    if (!n) return;
    const i = I4n(n, {
      composerDataService: e.composerDataService,
      aiServerConfigService: e.aiServerConfigService,
      mcpServers: e.getMcpServers()
    });
    U7h({
      handle: n,
      approval: i,
      services: {
        composerDataService: e.composerDataService,
        toolCallHumanReviewService: e.toolCallHumanReviewService
      }
    });
  } finally {
    t?.dispose();
  }
}
function F0S(e, t) {
  const n = yCr(e),
    i = n?.additionalData?.coordinatorWorker === !0,
    r = e.parentHandle.data.conversationActionManager;
  !i && r && n?.toolCallId && r.submitConversationAction(new T1({
    action: {
      case: "cancelSubagentAction",
      value: new ueo({
        subagentId: n.toolCallId
      })
    }
  }));
  const s = n?.result?.cloudAgentBcId ?? n?.result?.agentId,
    o = i ? s && Im(s) ? s : void 0 : e.getChildComposerId() ?? e.getSubagentHandle()?.composerId;
  o && e.composerService.cancelChat(o), e.composerDataService.updateComposerBubbleSetStore(e.parentHandle, e.bubbleId, a => {
    a("toolFormerData", "status", "cancelled"), a("toolFormerData", "additionalData", c => ({
      ...(c ?? {}),
      status: "cancelled"
    }));
  }), t.chatGenerationUUID && e.composerUtilsService.abortGenerationUUID(t.chatGenerationUUID);
}
async function mdm(e, t, n) {
  if (t) {
    if (!e.isGlass || ddm(e)) {
      await SCr(e, t, n);
      return;
    }
    await gdm(e, t);
  }
}
async function gdm(e, t) {
  const n = e.composerDataService.getHandleIfLoaded(t),
    i = e.getNestedNodes().find(r => r.composerId === t)?.name;
  await e.commandService.executeCommand("glass.openSubagentPreviewInAgentsTray", {
    composerId: t,
    name: n?.data.name?.trim() || i
  });
}