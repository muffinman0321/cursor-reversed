function Kvw(t, e) {
  const n = new xBt({
    args: new xgn({
      path: t?.relativeWorkspacePath
    })
  });
  if (e) {
    const i = t?.relativeWorkspacePath ?? "";
    e.fileDeletedSuccessfully ? n.result = new Mtt({
      result: {
        case: "success",
        value: new BUo({
          path: i,
          deletedFile: i
        })
      }
    }) : e.fileNonExistent ? n.result = new Mtt({
      result: {
        case: "fileNotFound",
        value: new UUo({
          path: i
        })
      }
    }) : e.rejected ? n.result = new Mtt({
      result: {
        case: "rejected",
        value: new jUo({
          path: i
        })
      }
    }) : n.result = new Mtt({
      result: {
        case: "error",
        value: new rsi({
          path: i,
          error: "Failed to delete file"
        })
      }
    });
  }
  return {
    case: "deleteToolCall",
    value: n
  };
}
function Yvw(t, e) {
  const n = new DBt({
    args: new rgn({
      path: t?.targetDirectory || ".",
      ignore: t?.ignoreGlobs
    })
  });
  return e && (n.result = new fBt({
    result: {
      case: "success",
      value: {
        directoryTreeRoot: e.directoryTreeRoot
      }
    }
  })), {
    case: "lsToolCall",
    value: n
  };
}
function Xvw(t, e) {
  const n = new a6e({
    args: new Jbt({
      pattern: t?.pattern,
      path: t?.path,
      glob: t?.glob,
      outputMode: t?.outputMode,
      contextBefore: t?.contextBefore,
      contextAfter: t?.contextAfter,
      context: t?.context,
      caseInsensitive: t?.caseInsensitive,
      type: t?.type
    })
  });
  if (e?.result.case === "success") {
    const i = e.result.value;
    n.result = new o6e({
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
function Qvw(t, e) {
  const n = new Zbt({
    args: new ssi({
      targetDirectory: t?.targetDirectory || ".",
      globPattern: t?.globPattern
    })
  });
  if (e) {
    const i = [];
    for (const r of e.directories) for (const s of r.files) i.push(s.relPath);
    n.result = new Rgn({
      result: {
        case: "success",
        value: {
          pattern: t?.globPattern ?? "",
          path: t?.targetDirectory ?? ".",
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
function Zvw(t, e) {
  const n = new ojo({
    args: new ajo({
      query: t?.query,
      explanation: t?.explanation,
      targetDirectories: t?.includePattern ? [t.includePattern] : []
    })
  });
  return e && (n.result = new ljo({
    result: {
      case: "success",
      value: {
        results: "",
        codeResults: e.codeResults
      }
    }
  })), {
    case: "semSearchToolCall",
    value: n
  };
}
function Jvw(t, e) {
  const n = new KUo({
    args: new YUo({
      paths: t?.paths && t.paths.length > 0 ? t.paths : t?.path ? [t.path] : []
    })
  });
  if (e) {
    const i = e.linterErrorsByFile.reduce((r, s) => r + s.errors.length, 0);
    n.result = new XUo({
      result: {
        case: "success",
        value: {
          totalFiles: e.linterErrorsByFile.length,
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
function e_w(t, e) {
  const n = t?.tools[0];
  if (!n) return null;
  const i = {};
  try {
    const s = JSON.parse(n.parameters || "{}");
    for (const [o, a] of Object.entries(s)) i[o] = Lj.fromJson(a);
  } catch {}
  return {
    case: "mcpToolCall",
    value: new Btt({
      args: new W$e({
        name: n.name,
        providerIdentifier: n.serverName,
        toolName: n.name,
        args: i
      })
    })
  };
}
function t_w(t, e) {
  return {
    case: "getMcpToolsToolCall",
    value: new jjo({
      args: new Ujo({
        server: t?.server,
        toolName: t?.toolName,
        pattern: t?.pattern
      })
    })
  };
}
function n_w(t, e) {
  const n = new jgn({
    args: new Bgn({
      searchTerm: t?.searchTerm
    })
  });
  return e && (n.result = new Ugn({
    result: {
      case: "success",
      value: {
        references: e.references?.map(i => new ysi({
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
function i_w(t, e) {
  const n = new dTr({
    args: new Asi({
      url: t?.url
    })
  });
  return e && (n.result = new Rsi({
    result: {
      case: "success",
      value: {
        url: t?.url ?? "",
        markdown: e.markdown || ""
      }
    }
  })), {
    case: "webFetchToolCall",
    value: n
  };
}
function r_w(t, e) {
  const n = new hjo({
    args: new fsi({
      server: t?.server
    })
  });
  return e && (n.result = new gsi({
    result: {
      case: "success",
      value: new rjo({
        resources: e.resources.map(i => new ijo({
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
function s_w(t, e) {
  const n = new pjo({
    args: new vsi({
      server: t?.server,
      uri: t?.uri,
      downloadPath: t?.downloadPath
    })
  });
  if (e?.uri) {
    const i = new sjo({
      uri: e.uri,
      name: e.name,
      description: e.description,
      mimeType: e.mimeType,
      annotations: e.annotations,
      downloadPath: t?.downloadPath
    });
    e.content?.case === "text" ? i.content = {
      case: "text",
      value: e.content.value
    } : e.content?.case === "blob" && (i.content = {
      case: "blob",
      value: e.content.value
    }), n.result = new _si({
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
function o_w(t, e) {
  const n = new $9o({
    args: new H9o({
      agentId: t?.agentId
    })
  });
  return e && (n.result = e), {
    case: "applyAgentDiffToolCall",
    value: n
  };
}
function a_w(t, e) {
  const n = new mjo({
    args: new Hgn({
      title: t?.title,
      questions: t?.questions.map(i => new fjo({
        id: i.id,
        prompt: i.prompt,
        allowMultiple: i.allowMultiple,
        options: i.options.map(r => new gjo({
          id: r.id,
          label: r.label
        }))
      })) ?? []
    })
  });
  if (e) {
    const i = e.answers ?? [],
      r = i.some(s => (s.selectedOptionIds?.length ?? 0) > 0 || (s.freeformText?.trim().length ?? 0) > 0);
    e.isAsync && !r ? n.result = new kve({
      result: {
        case: "async",
        value: new vjo()
      }
    }) : n.result = new kve({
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
function l_w(t, e) {
  const n = new kjo({
    args: new Tsi({
      targetModeId: t?.toModeId,
      explanation: t?.explanation
    })
  });
  return e && (n.result = new Sjo({
    result: {
      case: "success",
      value: {
        fromModeId: e.fromModeId,
        toModeId: e.toModeId
      }
    }
  })), {
    case: "switchModeToolCall",
    value: n
  };
}
function c_w(t, e) {
  const n = t?.serverIdentifier,
    i = new Ojo({
      args: new pTr({
        serverIdentifier: n
      })
    });
  if (!e) return {
    case: "mcpAuthToolCall",
    value: i
  };
  const r = ["Rejected: ", "Skipped: "].find(s => e.message.startsWith(s));
  return i.result = new Mjo({
    result: e.success ? {
      case: "success",
      value: new Djo({
        serverIdentifier: n
      })
    } : r ? {
      case: "rejected",
      value: new Ljo({
        reason: e.message.slice(r.length)
      })
    } : {
      case: "error",
      value: new Njo({
        error: e.message.startsWith("Error: ") ? e.message.slice(7) : e.message
      })
    }
  }), {
    case: "mcpAuthToolCall",
    value: i
  };
}
function u_w(t, e) {
  const n = new TBo({
    args: new mri({
      actions: t?.actions
    })
  });
  return e?.result?.case === "success" ? n.result = new fri({
    result: {
      case: "success",
      value: e.result.value
    }
  }) : e?.result?.case === "error" && (n.result = new fri({
    result: {
      case: "error",
      value: e.result.value
    }
  })), {
    case: "computerUseToolCall",
    value: n
  };
}
function d_w(t) {
  const e = t?.providerInstance;
  switch (t?.provider) {
    case "gitlab":
      return {
        case: "gitlab",
        value: new Wjo({
          instanceId: e
        })
      };
    case "bitbucket":
      return {
        case: "bitbucket",
        value: new Gjo({
          instanceId: e
        })
      };
    case "azureDevops":
      return {
        case: "azureDevops",
        value: new qjo()
      };
  }
  const n = t?.github;
  return n ? {
    case: "github",
    value: new zjo({
      repository: n.repository ? new Vjo({
        owner: n.repository.owner,
        repo: n.repository.repo
      }) : void 0,
      gheApplication: n.gheApplication
    })
  } : {
    case: void 0
  };
}
function h_w(t, e) {
  const n = new Zjo({
    args: new Lsi({
      target: d_w(t),
      reconnect: t?.reconnect,
      instanceHost: t?.instanceHost
    })
  });
  return e && (n.result = new Kjo({
    result: e.success ? {
      case: "success",
      value: new Yjo()
    } : e.message.startsWith(IKl) ? {
      case: "rejected",
      value: new Qjo({
        reason: e.message.slice(IKl.length)
      })
    } : {
      case: "error",
      value: new Xjo({
        error: e.message.startsWith(xKl) ? e.message.slice(xKl.length) : e.message
      })
    }
  })), {
    case: "connectScmToolCall",
    value: n
  };
}
function Vmv(t, e) {
  const n = new q9o({
    args: new tgn({
      description: t?.description,
      filePath: t?.filePath,
      referenceImagePaths: t?.referenceImagePaths ?? [],
      aspectRatio: t?.aspectRatio
    })
  });
  return e && (n.result = e), {
    case: "generateImageToolCall",
    value: n
  };
}
function p_w(t, e) {
  const n = new Tjo({
    args: new Ett({
      shellId: t?.shellId,
      chars: t?.chars
    })
  });
  return e && (n.result = e), {
    case: "writeShellStdinToolCall",
    value: n
  };
}
function m_w(t, e) {
  const n = new Cjo({
    args: new Gbt({
      mode: t?.mode,
      toolCallId: t?.toolCallId,
      saveAsFilename: t?.saveAsFilename
    })
  });
  return e && (n.result = e), {
    case: "recordScreenToolCall",
    value: n
  };
}
function f_w(t, e) {
  return {
    case: "editToolCall",
    value: new Lte({
      args: new Ltt({
        path: t?.relativeWorkspacePath,
        streamContent: t?.streamingContent
      })
    })
  };
}
function g_w(t, e) {
  let n;
  t?.parsingResult && (n = new uBt({
    parsingFailed: t.parsingResult.parsingFailed,
    hasRedirects: t.parsingResult.hasRedirects,
    hasCommandSubstitution: t.parsingResult.hasCommandSubstitution,
    allRedirectsAreDevNull: t.parsingResult.allRedirectsAreDevNull,
    executableCommands: t.parsingResult.executableCommands.map(r => new Lwr({
      name: r.name,
      fullText: r.fullText,
      args: r.args.map(s => new P9o({
        type: s.type,
        value: s.value
      }))
    })),
    redirects: t.parsingResult.redirects.map(r => new M9o({
      operator: r.operator,
      destinationFds: r.destinationFds,
      targetNodeType: r.targetNodeType,
      targetText: r.targetText
    }))
  }));
  const i = new Yse({
    args: new B$e({
      command: t?.command,
      workingDirectory: t?.cwd || "",
      isBackground: t?.isBackground,
      timeout: t?.options?.timeout,
      description: t?.commandDescription,
      parsingResult: n,
      requestedSandboxPolicy: t?.requestedSandboxPolicy,
      classifierResult: t?.classifierResult
    })
  });
  return e && (i.result = new Fj({
    result: {
      case: "success",
      value: {
        command: t?.command ?? "",
        workingDirectory: t?.cwd || "",
        stdout: e.output,
        exitCode: e.exitCodeV2 ?? 0
      }
    }
  })), {
    case: "shellToolCall",
    value: i
  };
}
function v_w(t, e) {
  const n = e?.initialTodos ?? [],
    i = e?.finalTodos ?? [],
    r = new csi({
      args: new YCr({
        todos: n.map(xAs),
        merge: t?.merge
      })
    });
  return e && (r.result = new XCr({
    result: {
      case: "success",
      value: new QCr({
        todos: i.map(xAs),
        totalCount: i.length,
        wasMerge: e.wasMerge
      })
    }
  })), {
    case: "updateTodosToolCall",
    value: r
  };
}
function __w(t, e) {
  const n = new LBt({
    args: new OBt({
      plan: t?.plan,
      overview: t?.overview,
      name: t?.name,
      isProject: t?.isProject,
      todos: t?.todos.map(xAs) ?? [],
      phases: t?.phases.map(i => new cjo({
        name: i.name,
        todos: i.todos.map(xAs)
      })) ?? []
    })
  });
  return e && (n.result = new syt({
    result: {
      case: "success",
      value: {}
    }
  })), {
    case: "createPlanToolCall",
    value: n
  };
}
function b_w(t, e) {
  const n = new dyt({
    args: new WBt({
      description: t?.description,
      prompt: t?.prompt,
      model: t?.model,
      mode: t?.mode
    }),
    cloudAgentBcId: e?.cloudAgentBcId
  });
  return e && (e.agentId || e.isBackground) && (n.result = new Kke({
    result: {
      case: "success",
      value: new uyt({
        agentId: e.agentId,
        isBackground: e.isBackground
      })
    }
  })), {
    case: "taskToolCall",
    value: n
  };
}
function y_w(t, e) {
  const n = t.tool;
  let i = null;
  const r = e?.result?.value;
  switch (n) {
    case St.READ_FILE_V2:
      i = Vvw(t.params.value, r);
      break;
    case St.DELETE_FILE:
      i = Kvw(t.params.value, r);
      break;
    case St.LIST_DIR_V2:
      i = Yvw(t.params.value, r);
      break;
    case St.RIPGREP_RAW_SEARCH:
      i = Xvw(t.params.value, r);
      break;
    case St.GLOB_FILE_SEARCH:
      i = Qvw(t.params.value, r);
      break;
    case St.SEMANTIC_SEARCH_FULL:
      i = Zvw(t.params.value, r);
      break;
    case St.READ_LINTS:
      i = Jvw(t.params.value, r);
      break;
    case St.MCP:
      i = e_w(t.params.value, r);
      break;
    case St.GET_MCP_TOOLS:
      i = t_w(t.params.value, r);
      break;
    case St.WEB_SEARCH:
      i = n_w(t.params.value, r);
      break;
    case St.WEB_FETCH:
      i = i_w(t.params.value, r);
      break;
    case St.LIST_MCP_RESOURCES:
      i = r_w(t.params.value, r);
      break;
    case St.READ_MCP_RESOURCE:
      i = s_w(t.params.value, r);
      break;
    case St.APPLY_AGENT_DIFF:
      i = o_w(t.params.value, r);
      break;
    case St.ASK_QUESTION:
      i = a_w(t.params.value, r);
      break;
    case St.SWITCH_MODE:
      i = l_w(t.params.value, r);
      break;
    case St.MCP_AUTH:
      i = c_w(t.params.value, r);
      break;
    case St.COMPUTER_USE:
      i = u_w(t.params.value, r);
      break;
    case St.CONNECT_SCM:
      i = h_w(t.params.value, r);
      break;
    case St.GENERATE_IMAGE:
      i = Vmv(t.params.value, r);
      break;
    case St.WRITE_SHELL_STDIN:
      i = p_w(t.params.value, r);
      break;
    case St.RECORD_SCREEN:
      i = m_w(t.params.value, r);
      break;
    case St.EDIT_FILE_V2:
      i = f_w(t.params.value, r);
      break;
    case St.RUN_TERMINAL_COMMAND_V2:
      i = g_w(t.params.value, r);
      break;
    case St.TODO_WRITE:
      i = v_w(t.params.value, r);
      break;
    case St.CREATE_PLAN:
      i = __w(t.params.value, r);
      break;
    case St.TASK_V2:
      i = b_w(t.params.value, r);
      break;
    case St.UNSPECIFIED:
    case St.READ_SEMSEARCH_FILES:
    case St.RIPGREP_SEARCH:
    case St.READ_FILE:
    case St.LIST_DIR:
    case St.EDIT_FILE:
    case St.FILE_SEARCH:
    case St.REAPPLY:
    case St.FETCH_RULES:
    case St.SEARCH_SYMBOLS:
    case St.BACKGROUND_COMPOSER_FOLLOWUP:
    case St.KNOWLEDGE_BASE:
    case St.FETCH_PULL_REQUEST:
    case St.DEEP_SEARCH:
    case St.CREATE_DIAGRAM:
    case St.FIX_LINTS:
    case St.GO_TO_DEFINITION:
    case St.TASK:
    case St.AWAIT_TASK:
    case St.TODO_READ:
    case St.CALL_MCP_TOOL:
    case St.READ_PROJECT:
    case St.UPDATE_PROJECT:
    case St.REPORT_BUGFIX_RESULTS:
    case St.REFLECT:
    default:
      return null;
  }
  return i === null ? null : new Xm({
    tool: i
  });
}
var IKl,
  xKl,
  S_w = L({
    "clientSideToolToAgentToolCall.js"() {
      "use strict";

      E(), $ii(), Su(), cri(), Wgn(), Wbt(), ZMd(), gri(), Bsi(), oyt(), Agn(), WCr(), MBt(), qbt(), VDd(), osi(), ABt(), RBt(), xtt(), ZCr(), zke(), qgn(), Fgn(), HMd(), _Md(), nyt(), pBt(), QMd(), BMd(), Mte(), IBt(), Isi(), Ntt(), Msi(), $gn(), Lu(), IKl = "Skipped: ", xKl = "Error: ";
    }
  });
function Kmv(t) {
  if (!t.sourceComposerId) return !1;
  const e = t.composerDataService.getRootComposerId(t.sourceComposerId),
    n = t.getAgentHeader(e);
  return n !== void 0 && jf(n);
}
function Ymv({
  targetComposerId: t,
  targetHeader: e,
  composerDataService: n,
  commandBridgeService: i,
  forceSplit: r
}) {
  if (jf(e)) {
    const s = {
      handled: !1
    };
    if (i.emit({
      type: "projectConversationOpenRequested",
      payload: {
        projectAgentId: t,
        agentId: t,
        forceSplit: r === !0,
        onHandled: o => {
          s.handled = o;
        }
      }
    }), s.handled) {
      n.setLastFocusedComposerId(t);
      return;
    }
  }
  i.emit({
    type: "selectAgentRequested",
    payload: {
      agentId: t,
      resetSelectedSubagent: !0,
      markAgentReadOnOpen: !0,
      origin: {
        surface: "command"
      }
    }
  });
}
async function Xmv({
  isGlass: t,
  sourceComposerId: e,
  targetComposerId: n,
  composerDataService: i,
  composerService: r,
  commandBridgeService: s,
  getAgentHeader: o,
  forceSplit: a
}) {
  if (!t || !e) return !1;
  i.getComposerDataIfLoaded(n) || (await r.openComposer(n, {
    skipShowAndFocus: !0
  }));
  const l = o(n),
    c = l?.subagentParentId?.trim() || i.getComposerDataIfLoaded(n)?.subagentInfo?.parentComposerId?.trim();
  if (l !== void 0 && qat(c)) return Ymv({
    targetComposerId: n,
    targetHeader: l,
    composerDataService: i,
    commandBridgeService: s,
    forceSplit: a
  }), !0;
  const u = i.getRootComposerId(e),
    d = o(u),
    h = l === void 0 ? void 0 : yxi({
      glassProjectsEnabled: !0,
      header: l,
      parentAgentId: c,
      getAgentHeader: o
    }),
    p = d !== void 0 && jf(d) ? u : void 0,
    f = [h, p !== h ? p : void 0].filter(S => S !== void 0);
  for (const S of f) {
    const k = {
      handled: !1
    };
    if (s.emit({
      type: "projectConversationOpenRequested",
      payload: {
        projectAgentId: S,
        agentId: n,
        forceSplit: a === !0,
        onHandled: w => {
          k.handled = w;
        }
      }
    }), k.handled) return i.setLastFocusedComposerId(n), !0;
  }
  const g = l === void 0 ? void 0 : $yf({
    header: l,
    parentAgentId: c,
    getAgentHeader: o
  });
  if (l !== void 0 && g !== void 0 && g !== u) return Ymv({
    targetComposerId: n,
    targetHeader: l,
    composerDataService: i,
    commandBridgeService: s,
    forceSplit: a
  }), !0;
  const _ = i.getRootComposerId(e),
    y = i.getHandleIfLoaded(_) ?? (await i.getComposerHandleById(_));
  return y ? (y.setData("selectedSubComposerId", n), i.setLastFocusedComposerId(n), !0) : !1;
}
var AKl = L({
  "glassSubagentNavigation.js"() {
    "use strict";

    E(), ZB(), oS();
  }
});
function k_w(t) {
  return t.tool === St.RUN_TERMINAL_COMMAND_V2 || t.tool === St.WEB_SEARCH || t.tool === St.ASK_QUESTION || t.tool === St.MCP_AUTH && t.toolCall?.tool.case !== "mcpAuthToolCall";
}
function Qmv(t) {
  if (t.tool === St.GENERATE_IMAGE) return new Xm({
    tool: Vmv(t.params, t.result)
  });
  if (!k_w(t) && t.toolCall) return t.toolCall;
  const e = _Ti(t.tool),
    n = e && t.params ? {
      case: e,
      value: t.params
    } : void 0,
    i = new Gke({
      tool: t.tool,
      params: n,
      toolCallId: t.toolCallId,
      toolIndex: t.toolIndex,
      modelCallId: t.modelCallId,
      name: t.name
    }),
    r = bTi(t.tool),
    s = t.result,
    o = r && s ? {
      case: r,
      value: s
    } : void 0,
    a = o ? new O3({
      tool: t.tool,
      result: o,
      toolCallId: t.toolCallId,
      toolIndex: t.toolIndex,
      modelCallId: t.modelCallId,
      attachments: t.attachments
    }) : void 0;
  return y_w(i, a);
}
function w_w(t) {
  return FEk(t) ? null : Qmv(t);
}
function RKl(t) {
  if (t.tool !== St.EDIT_FILE_V2) return;
  const e = t.result,
    n = t.additionalData,
    i = n?.precomputedDiff,
    r = n?.isNewFile;
  if (!(!e?.afterContentId && i === void 0 && r === void 0)) return {
    beforeContentId: e?.beforeContentId,
    afterContentId: e?.afterContentId,
    precomputedDiff: i,
    isNewFile: r
  };
}
async function C_w(t, e) {
  const [n, i] = await Promise.all([t.beforeContentId ? e.cursorDiskKVGet(t.beforeContentId) : Promise.resolve(void 0), t.afterContentId ? e.cursorDiskKVGet(t.afterContentId) : Promise.resolve(void 0)]);
  return {
    beforeContent: n,
    afterContent: i,
    precomputedDiff: t.precomputedDiff,
    isNewFile: t.isNewFile
  };
}
function Zmv(t, e) {
  try {
    const n = t.instantiationService.invokeFunction(i => i.get(oa));
    return typeof n.getAgentHeader != "function" ? {
      header: void 0,
      failed: !1
    } : {
      header: n.getAgentHeader(e),
      failed: !1
    };
  } catch {
    return {
      header: void 0,
      failed: !0
    };
  }
}
function AAs(t, e) {
  return Zmv(t, e).header;
}
async function T_w(t, e, n, i) {
  return Xmv({
    isGlass: t.workbenchEnvironmentService.isGlass === !0,
    sourceComposerId: e.composerId,
    targetComposerId: n,
    composerDataService: t.composerDataService,
    composerService: t.composerService,
    commandBridgeService: t.instantiationService.invokeFunction(r => r.get(nTe)),
    getAgentHeader: r => AAs(t, r),
    forceSplit: i?.forceSplit
  });
}
function E_w(t) {
  const {
    vsContext: e,
    sourceComposerId: n,
    targetComposerId: i
  } = t;
  if (wc(i) || wc(n) || AAs(e, i)?.source === "cloud") return "cloud";
  const s = e.composerDataService.getRootComposerId(n);
  return AAs(e, s)?.source === "cloud" ? "cloud" : void 0;
}
async function I_w(t, e, n) {
  const i = t.composerDataService.getComposerBubble(e, n);
  if (i !== void 0) return i;
  const r = e.data.fullConversationHeadersOnly?.find(s => s.bubbleId === n);
  if (r !== void 0) {
    const s = JPe(r);
    if (xts(s) !== void 0) return s;
  }
  try {
    await t.composerDataService.ensureBubbleBodies(e, [n]);
  } catch {
    return;
  }
  return t.composerDataService.getComposerBubble(e, n);
}
async function x_w(t, e, n, i) {
  const r = xts(n);
  if (!r) return;
  if (t.workbenchEnvironmentService.isGlass === !0) {
    const a = t.composerDataService.getRootComposerId(e.composerId),
      {
        failed: l
      } = Zmv(t, a);
    if (!Kmv({
      sourceComposerId: e.composerId,
      composerDataService: t.composerDataService,
      getAgentHeader: u => AAs(t, u)
    }) && !l) {
      const u = jwk(t.composerDataService, n) ?? "Subagent";
      await t.commandService.executeCommand("glass.openSubagentPreviewInAgentsTray", {
        composerId: r,
        name: u,
        environment: E_w({
          vsContext: t,
          sourceComposerId: e.composerId,
          targetComposerId: r
        })
      });
      return;
    }
  }
  (await T_w(t, e, r, {
    forceSplit: i?.forceSplit
  })) || (t.composerViewsService.showAndFocus(r, {
    view: "editor"
  }), t.composerDataService.setLastFocusedComposerId(r));
}
async function A_w(t, e, n, i) {
  const r = await I_w(t, e, n);
  r !== void 0 && (await x_w(t, e, r, i));
}
var vFi = L({
  "composerMessagesToolCalls.js"() {
    "use strict";

    E(), Su(), Lu(), glt(), S_w(), Act(), Fqe(), mp(), ul(), AKl(), LC(), e7(), hbe(), zd();
  }
});
async function Jmv(t, e, n, i) {
  if (!wc(t)) return {
    handle: await e.getComposerHandleById(t),
    source: "composer-data",
    dispose() {}
  };
  let r;
  try {
    r = await n.invokeFunction(async s => {
      const o = s.get(oa);
      return o.getAgent(t) ?? (await o.loadAgent(t));
    });
  } catch {
    return {
      handle: await e.getComposerHandleById(i ?? t),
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
var efv = L({
  "taskSubagentHandleResolution.js"() {
    "use strict";

    E(), mp(), ul();
  }
});
function tfv(t) {
  t.structuredLogService.info("composer", "Task result standalone preview hydration", {
    outcome: t.outcome,
    stepCount: t.stepCount,
    convertedStepBubbleCount: t.convertedStepBubbleCount,
    preservedHumanBubbleCount: t.preservedHumanBubbleCount,
    sourceHeaderCount: t.sourceHeaderCount,
    hydratedHeaderCount: t.hydratedHeaderCount
  });
}
function PKl(t) {
  return t.find(e => e.type === qr.HUMAN);
}
function nfv(t, e, n) {
  const i = e?.trim(),
    r = n?.trim();
  if (!i && !r) return t;
  const s = PKl(t.fullConversationHeadersOnly);
  if (s) {
    const a = t.conversationMap[s.bubbleId];
    return !r || a?.type !== qr.HUMAN || a.subagentSpawnTaskToolCallId === r ? t : {
      ...t,
      conversationMap: {
        ...t.conversationMap,
        [a.bubbleId]: {
          ...a,
          subagentSpawnTaskToolCallId: r
        }
      }
    };
  }
  if (!i) return t;
  const o = {
    ...Q_(),
    type: qr.HUMAN,
    text: i,
    richText: i,
    ...(r ? {
      subagentSpawnTaskToolCallId: r
    } : {})
  };
  return {
    ...t,
    lastUpdatedAt: Date.now(),
    conversationMap: {
      [o.bubbleId]: o,
      ...t.conversationMap
    },
    fullConversationHeadersOnly: [_R(o), ...t.fullConversationHeadersOnly]
  };
}
function R_w(t, e, n) {
  const i = e?.trim();
  if (!i || i === t.composerId || t.subagentInfo?.parentComposerId?.trim()) return t;
  const r = t.subagentInfo,
    s = r ? {
      ...r,
      parentComposerId: i
    } : {
      subagentType: Qse.TASK,
      additionalData: {},
      parentComposerId: i,
      conversationLengthAtSpawn: 0,
      ...(n?.trim() ? {
        subagentTypeName: n.trim()
      } : {})
    };
  return {
    ...t,
    subagentInfo: s
  };
}
async function P_w(t) {
  const {
      composerData: e,
      steps: n,
      prompt: i,
      subagentSpawnTaskToolCallId: r,
      toolCallId: s,
      instantiationService: o,
      structuredLogService: a
    } = t,
    l = nfv(e, i, r);
  if (!n || n.length === 0) return {
    composerData: l,
    didHydrateTaskResult: !1
  };
  const c = {},
    u = [];
  let d = 0;
  for (const p of l.fullConversationHeadersOnly) {
    if (p.type !== qr.HUMAN) continue;
    const f = l.conversationMap[p.bubbleId];
    f === void 0 ? u.push(p) : (c[f.bubbleId] = f, u.push(_R(f))), d++;
  }
  let h = 0;
  for (let p = 0; p < n.length; p++) {
    const f = await uls({
      step: n[p],
      stepServerBubbleId: `task-result-step:${s}:${p}`,
      shouldSetServerBubbleId: !1,
      instantiationService: o,
      structuredLogService: a
    });
    f && (c[f.bubbleId] = f, u.push(_R(f)), h++);
  }
  return h === 0 ? (tfv({
    structuredLogService: a,
    outcome: "no_converted_steps",
    stepCount: n.length,
    convertedStepBubbleCount: h,
    preservedHumanBubbleCount: d,
    sourceHeaderCount: l.fullConversationHeadersOnly.length,
    hydratedHeaderCount: u.length
  }), {
    composerData: l,
    didHydrateTaskResult: !1
  }) : (tfv({
    structuredLogService: a,
    outcome: "hydrated",
    stepCount: n.length,
    convertedStepBubbleCount: h,
    preservedHumanBubbleCount: d,
    sourceHeaderCount: l.fullConversationHeadersOnly.length,
    hydratedHeaderCount: u.length
  }), {
    composerData: {
      ...l,
      conversationMap: c,
      fullConversationHeadersOnly: u,
      lastUpdatedAt: Date.now()
    },
    didHydrateTaskResult: !0
  });
}
var ifv = L({
  "taskResultComposerDataHydration.js"() {
    "use strict";

    E(), ju(), S$(), Vg();
  }
});
function rfv(t, e) {
  if (!e) return [];
  const n = [],
    i = new Set();
  let r = e;
  for (let s = 0; s < 10 && r && !i.has(r); s++) {
    i.add(r);
    const a = t.getComposerDataIfLoaded(r)?.subagentInfo?.parentComposerId;
    if (!a) break;
    t.getComposerDataIfLoaded(a)?.subagentInfo && n.push(a), r = a;
  }
  return n;
}
async function sfv(t, e, n) {
  t.isGlass && (await Xmv({
    isGlass: t.isGlass,
    sourceComposerId: t.sourceComposerId ?? t.parentHandle.composerId,
    targetComposerId: e,
    composerDataService: t.composerDataService,
    composerService: t.composerService,
    commandBridgeService: t.instantiationService.invokeFunction(r => r.get(nTe)),
    getAgentHeader: r => t.instantiationService.invokeFunction(s => s.get(oa).getAgentHeader(r)),
    forceSplit: n.openToSide
  })) || (await M_w(t, e, n.openToSide, n.familyComposerIds ?? rfv(t.composerDataService, e)));
}
async function M_w(t, e, n, i) {
  const r = t.composerViewsService.createEditorInput(e),
    s = t.editorService.findEditors(r.resource);
  if (s.length > 0) {
    const l = t.editorGroupService.getGroup(s[0].groupId);
    if (l) {
      await l.openEditor(r, {
        pinned: !0
      }), t.composerDataService.setLastFocusedComposerId(e);
      return;
    }
  }
  if (n) {
    await t.editorService.openEditor(r, {
      pinned: !0
    }, _2), t.composerDataService.setLastFocusedComposerId(e);
    return;
  }
  for (const l of i) {
    if (l === e) continue;
    const c = t.composerViewsService.createEditorInput(l),
      u = t.editorService.findEditors(c.resource);
    if (u.length > 0) {
      const d = t.editorGroupService.getGroup(u[0].groupId);
      if (d) {
        await d.openEditor(r, {
          pinned: !0,
          override: c.resource.toString()
        }), await d.closeEditor(c), t.composerDataService.setLastFocusedComposerId(e);
        return;
      }
    }
  }
  const o = t.editorGroupService.getGroups(1),
    a = o.find(l => l.count > 0) || o[0];
  a && (await a.openEditor(r, {
    pinned: !0
  }), t.composerDataService.setLastFocusedComposerId(e));
}
var ofv = L({
  "composerAgentNavigation.js"() {
    "use strict";

    E(), glt(), ul(), $o(), AKl();
  }
});
function RAs(t) {
  return SOn(t.composerDataService, t.parentHandle, t.bubbleId);
}
function afv(t, e) {
  if (!e) return;
  const n = RAs(t);
  if (n?.additionalData?.coordinatorWorker === !0) return;
  const i = (t.sourceComposerId ?? t.parentHandle.composerId)?.trim(),
    r = n?.toolCallId?.trim();
  !i || !r || ukl(e, new xIn({
    parentAgentId: i,
    parentToolCallId: r,
    parentAgentType: wc(i) ? $ot.CLOUD : $ot.LOCAL,
    subagentTypeName: n?.params?.name || void 0
  }));
}
async function MKl(t) {
  const e = t.getChildComposerId();
  if (!e || !wc(e)) return;
  const n = await Jmv(e, t.composerDataService, t.instantiationService);
  if (!n.handle || n.source !== "agent-repository") {
    n.dispose();
    return;
  }
  return afv(t, n.handle), n;
}
function D_w(t) {
  const e = [],
    n = t.getSubagentHandle()?.data.composerId;
  n && e.push(n);
  for (const i of t.getNestedNodes()) i.composerId && e.push(i.composerId);
  for (const i of rfv(t.composerDataService, n ?? "")) i && !e.includes(i) && e.push(i);
  return e;
}
function N_w(t) {
  return t.sourceComposerId ?? t.parentHandle.composerId;
}
function lfv(t) {
  const e = t.instantiationService.invokeFunction(n => n.get(oa));
  return Kmv({
    sourceComposerId: N_w(t),
    composerDataService: t.composerDataService,
    getAgentHeader: n => e.getAgentHeader(n)
  });
}
async function PAs(t, e, n) {
  await sfv(t, e, {
    openToSide: n?.openToSide ?? !1,
    familyComposerIds: D_w(t)
  });
}
async function L_w(t, e) {
  if (wc(e)) return;
  const n = (await t.composerDataService.getComposerHandleById(e))?.data;
  return n?.fullConversationHeadersOnly.some(i => i.type === qr.AI) ? n : void 0;
}
async function cfv(t, e) {
  const n = e.additionalData?.composerData,
    i = t.getSubagentHandle()?.data,
    r = n ?? i;
  if (!r) return;
  const s = e.params?.description;
  let o = !r.name && s ? {
    ...r,
    name: s
  } : r;
  const a = e.params?.prompt,
    l = e.toolCallId;
  if (o = nfv(o, a, l), o = R_w(o, t.sourceComposerId ?? t.parentHandle.composerId, e.params?.name), n) return {
    composerData: o,
    didHydrateTaskResult: !1
  };
  const c = await L_w(t, o.composerId);
  return c ? {
    composerData: c,
    didHydrateTaskResult: !1
  } : P_w({
    composerData: o,
    steps: Dvw(e),
    prompt: a,
    subagentSpawnTaskToolCallId: l,
    toolCallId: l,
    instantiationService: t.instantiationService,
    structuredLogService: t.structuredLogService
  });
}
function ufv(t, e) {
  t.composerDataService.updateComposerBubbleSetStore(t.parentHandle, t.bubbleId, n => {
    n("toolFormerData", "additionalData", i => ({
      ...(i ?? {}),
      composerData: e
    }));
  });
}
async function O_w(t) {
  const e = RAs(t);
  if (!e) return;
  const n = Rts(kKl(e)),
    i = await MKl(t);
  if (i) {
    try {
      const u = i.handle?.composerId ?? t.getChildComposerId();
      if (!u) return;
      await t.commandService.executeCommand("glass.openSubagentPreviewInAgentsTray", {
        composerId: u,
        name: i.handle?.data.name?.trim() || t.getCardTitle(),
        initialPrompt: e.params?.prompt,
        initialPromptTaskToolCallId: e.toolCallId,
        environment: n
      });
    } finally {
      i.dispose();
    }
    return;
  }
  const r = e.additionalData?.composerData,
    s = await cfv(t, e),
    o = s?.composerData,
    a = s?.didHydrateTaskResult === !0,
    l = o?.composerId ?? t.getChildComposerId();
  if (!l) return;
  o && (a || r || o.composerId !== t.getChildComposerId()) && (r || ufv(t, o), await t.composerDataService.ensureSubagentPersistedForStandaloneOpen(o), await t.composerDataService.saveComposers(), await t.instantiationService.invokeFunction(async u => {
    await u.get(oa).syncLocalAgentsFromComposerHeaders();
  }));
  const c = o?.name?.trim() || t.getCardTitle();
  await t.commandService.executeCommand("glass.openSubagentPreviewInAgentsTray", {
    composerId: l,
    name: c,
    initialPrompt: e.params?.prompt,
    initialPromptTaskToolCallId: e.toolCallId,
    environment: n
  });
}
async function F_w(t, e) {
  const n = await MKl(t);
  if (n) {
    try {
      const c = n.handle?.composerId ?? t.getChildComposerId();
      if (!c) return;
      await PAs(t, c, {
        openToSide: e
      });
    } finally {
      n.dispose();
    }
    return;
  }
  const i = RAs(t);
  if (!i) return;
  const r = i.additionalData?.composerData,
    s = await cfv(t, i),
    o = s?.composerData,
    a = s?.didHydrateTaskResult === !0,
    l = o?.composerId ?? t.getChildComposerId();
  !l || !o || ((a || o.composerId !== t.getChildComposerId()) && (r || ufv(t, o), await t.composerDataService.ensureSubagentPersistedForStandaloneOpen(o)), await PAs(t, l, {
    openToSide: e
  }));
}
async function DKl(t, e) {
  if (!t.isGlass || lfv(t)) {
    await F_w(t, e.openToSide);
    return;
  }
  await O_w(t);
}
function B_w(t) {
  const {
      instantiationService: e,
      childComposerId: n,
      title: i
    } = t,
    r = e.invokeFunction(s => {
      const o = s.get(Iw);
      return {
        instantiationService: e,
        parentHandle: t.parentHandle,
        bubbleId: t.bubbleId,
        sourceComposerId: t.isGlass ? t.parentHandle.composerId : void 0,
        isGlass: t.isGlass,
        composerDataService: s.get(no),
        backgroundComposerDataService: s.get(RA),
        aiServerConfigService: s.get(Fy),
        commandService: s.get(sr),
        composerService: s.get(ep),
        composerUtilsService: s.get(FM),
        composerViewsService: s.get(Uy),
        editorGroupService: s.get(wa),
        editorService: s.get(mr),
        structuredLogService: s.get(qh),
        toolCallHumanReviewService: s.get(TX),
        getMcpServers: () => o.allServers(),
        getSubagentHandle: () => {},
        getChildComposerId: () => n,
        getNestedNodes: () => [],
        getCardTitle: () => i
      };
    });
  return DKl(r, {
    openToSide: t.openToSide
  });
}