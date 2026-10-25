xva = re([gy(0, wt), gy(1, ei), gy(2, pz), gy(3, Qs), gy(4, HR), gy(5, Qy), gy(6, ju), gy(7, Jd), gy(8, mae), gy(9, Zq), gy(10, Co), gy(11, YTt), gy(12, OZ), gy(13, Yh), gy(14, Af), gy(15, BR), gy(16, sye), gy(17, zr), gy(18, Iit), gy(19, nr), gy(20, FZ), gy(21, ql), gy(22, $0), gy(23, PC), gy(24, Yo), gy(25, Gk), gy(26, _n), gy(27, pi), gy(28, uye), gy(29, Mi), gy(30, yc), gy(31, l$e), gy(32, Jy), gy(33, zs), gy(34, e2e), gy(35, G2), gy(36, H0), gy(37, yp), gy(38, Sor), gy(39, hpe), gy(40, rpe), gy(41, Ua), gy(42, Xs), gy(43, Wn), gy(44, k$e), gy(45, B8), gy(46, gb), gy(47, gir)], xva), un(S4, xva, 1);
var Ava = class {
  constructor(e) {
    this.composerAgentService = e;
  }
  runSubscriptionNotificationAction(e, t, n) {
    return this.composerAgentService.runSubscriptionNotificationAction(e, t, n);
  }
};
Ava = re([gy(0, S4)], Ava), un(T7S, Ava, 1), rl();
var Rva = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.composerDataService = e, this.agentClientService = t, this.reactiveStorageService = n, this.workspaceContextService = i, this.environmentService = r, this.workspaceMetadataService = s, this.remoteAgentService = o, this.logService = a, this.composerDisposables = this._register(new fo()), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => xl(this.composerDataService.loadedComposers.ids)],
      onChange: ({
        deps: [c]
      }) => {
        for (const l of c) this.composerDisposables.has(l) || this.composerDisposables.set(l, this.setupComposer(l));
        for (const l of this.composerDisposables.keys()) c.includes(l) || this.composerDisposables.deleteAndDispose(l);
      },
      runNowToo: !0
    }));
  }
  resolveWorkspacePathsForComposer(e) {
    const t = this.composerDataService.loadedComposers.byId[e],
      n = this.workspaceContextService.getWorkspace(),
      i = this.remoteAgentService.getConnection() !== null,
      r = t?.gitWorktree ?? t?.reservedWorktree,
      s = t?.workspaceIdentifier,
      o = s === void 0 ? void 0 : GAh(this.workspaceMetadataService, s, i);
    return BSm({
      hasComposerData: t !== void 0,
      worktreePath: r?.worktreePath,
      hasFolderPin: Hzn(t?.workspaceIdentifier),
      isPinnedElsewhere: !!this.environmentService.isGlass && Hzn(t?.workspaceIdentifier) && t?.workspaceIdentifier?.id !== n.id,
      pinnedWorkspacePaths: o,
      liveWorkspaceFolderPaths: n.folders.map(a => aR(a.uri, !0, i))
    });
  }
  setupComposer(e) {
    const t = new We();
    return t.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.loadedComposers.getById(e)?.name, () => this.composerDataService.loadedComposers.getById(e)?.createdFromBackgroundAgent?.bcId, () => this.composerDataService.loadedComposers.getById(e)?.unifiedMode, () => this.composerDataService.loadedComposers.getById(e)?.subagentInfo],
      onChange: ({
        deps: n,
        prevDeps: i
      }) => {
        const r = n[0],
          s = n[1],
          o = n[2],
          a = n[3],
          c = i?.[0];
        if (s !== void 0 || a !== void 0 || o !== "agent" && o !== "multitask") return;
        const l = r?.trim(),
          u = c?.trim();
        if (!l || !(i === void 0) && l === u) return;
        const p = this.resolveWorkspacePathsForComposer(e);
        this.agentClientService.updateConversationMetadata(Vh(), {
          conversationId: e,
          name: l,
          ...(p !== void 0 ? {
            workspacePaths: p
          } : {})
        }).catch(g => {
          this.logService.error("[composer-local-metadata-sync] updateConversationMetadata failed", g instanceof Error ? g : String(g), {
            composerId: e
          });
        });
      },
      runNowToo: !0
    })), t;
  }
};
Rva = re([C(0, Qs), C(1, k$e), C(2, Co), C(3, ei), C(4, nr), C(5, G2), C(6, Jd), C(7, Gn)], Rva), I(), we(), iYt(), jr(), Ks(), EC();
var Gzn = class extends Ee {
  constructor(e, t, n, i) {
    if (super(), !n.isGlass) return;
    const r = this._register(new on()),
      s = i.getFeatureGateProperty("local_agent_transcript_search_in_glass"),
      o = a => {
        if (!a) {
          r.clear();
          return;
        }
        if (r.value !== void 0) return;
        const c = new We();
        c.add(e.onDidPersistComposer(({
          composerId: l
        }) => t.conversationsChanged([l]))), c.add(e.onDidDeleteComposer(({
          composerId: l
        }) => t.conversationsDeleted([l]))), r.value = c;
      };
    o(s.nonReactive()), this._register(s.event(o));
  }
};
Gzn.ID = "composer.conversationSearchIndexing", Gzn = re([C(0, Qy), C(1, FTt), C(2, nr), C(3, zr)], Gzn), I(), we(), MN(), Xhh(), Tp();
var _$S = "composer.inline_diff.compute_ms";
function b$S(e) {
  return {
    stat: _$S,
    value: e.durationMs,
    tags: {
      is_final: e.isFinal ? "true" : "false",
      line_bucket: So_(e.lineCount),
      trigger: e.trigger
    }
  };
}
var jzn = class extends Ee {
  constructor(e, t) {
    super(), this._register(e.onDidComputeDiff(n => {
      t.distribution(b$S(n));
    }));
  }
};
jzn.ID = "workbench.contrib.composer.inlineDiffComputeTelemetry", jzn = re([C(0, QD), C(1, yp)], jzn), I(), xo(), we(), MN(), ut(), Sn(), tr(), GLe();
var y$S = /(?:^|\/)\.cursor(?:\/|$)/i;
function S$S(e) {
  const t = e.path.replace(/[\\/]+/g, "/");
  return y$S.test(t) || Jtt(t);
}
var Vzn = class extends Ee {
  constructor(e, t, n) {
    super(), this._register(e.onDidSuppressVisibleInlineDiff(({
      uri: i
    }) => {
      S$S(i) || t.prompt(_i.Warning, k(5262, null), [{
        label: k(5263, null),
        run: () => {
          n.updateValue(o3t, !1);
        }
      }], {
        neverShowAgain: {
          id: "inlineDiff.tooManyChangesWarning"
        }
      });
    }));
  }
};
Vzn.ID = "workbench.contrib.composer.inlineDiffSuppressionNotification", Vzn = re([C(0, QD), C(1, pi), C(2, qt)], Vzn), I(), YD(), Np(), Rp(), Nu(), gn(), we(), hi(), N_(), QG(), Bte(), hz(), If(), rl(), p9(), I(), yi(), Md(), fNn(), dQs(), dGt(), pNn(), tTe(), oGi(), gGt(), lte(), lNn(), T8e(), RNn();
var jSm = {
    frameMs: 1e3 / 60,
    charsPerFrame: 32,
    defaultRunMs: 400
  },
  k$S = 2,
  VSm = 2;
function a1r(e, t) {
  const n = [];
  for (let i = 0; i < e.length; i += t) n.push(e.slice(i, i + t));
  return n;
}
function qSm(e, t, n) {
  return t === 0 ? e : Math.min(n, e / t);
}
function w$S(e, t, n) {
  return new dy({
    message: {
      case: "toolCallStarted",
      value: new $wt({
        callId: e,
        modelCallId: t,
        toolCall: n
      })
    }
  });
}
function zSm(e, t, n) {
  return new dy({
    message: {
      case: "toolCallCompleted",
      value: new gtt({
        callId: e,
        modelCallId: t,
        toolCall: n
      })
    }
  });
}
function C$S(e, t, n) {
  return new dy({
    message: {
      case: "toolCallDelta",
      value: new WGi({
        callId: e,
        modelCallId: t,
        toolCallDelta: new aeo({
          delta: n
        })
      })
    }
  });
}
function KSm(e) {
  return new dy({
    message: {
      case: "textDelta",
      value: new Uwt({
        text: e
      })
    }
  });
}
function YSm(e, t) {
  const n = e.command,
    i = e.cwd ?? "",
    r = new qUe({
      command: n,
      workingDirectory: i,
      description: e.description,
      isBackground: e.background ?? !1
    });
  if (!t) return new ng({
    tool: {
      case: "shellToolCall",
      value: new koe({
        args: r,
        description: e.description
      })
    }
  });
  const s = e.exitCode ?? 0,
    o = (e.stdout ?? []).join(`
`),
    a = (e.stderr ?? []).join(`
`),
    c = s === 0 ? new z$({
      result: {
        case: "success",
        value: new vkt({
          command: n,
          workingDirectory: i,
          exitCode: s,
          stdout: o,
          stderr: a
        })
      }
    }) : new z$({
      result: {
        case: "failure",
        value: new lDn({
          command: n,
          workingDirectory: i,
          exitCode: s,
          stdout: o,
          stderr: a
        })
      }
    });
  return new ng({
    tool: {
      case: "shellToolCall",
      value: new koe({
        args: r,
        result: c,
        description: e.description
      })
    }
  });
}
function T$S(e, t) {
  const n = new mNn({
    path: e.path,
    offset: e.offset,
    limit: e.limit
  });
  if (!t) return new ng({
    tool: {
      case: "readToolCall",
      value: new _Le({
        args: n
      })
    }
  });
  const i = (e.content ?? []).join(`
`),
    r = e.error !== void 0 ? new eTe({
      result: {
        case: "error",
        value: new mGt({
          errorMessage: e.error
        })
      }
    }) : new eTe({
      result: {
        case: "success",
        value: new zWi({
          output: {
            case: "content",
            value: i
          },
          path: e.path,
          totalLines: e.totalLines ?? (e.offset ?? 0) + (e.content?.length ?? 0),
          includeLineNumbers: !0
        })
      }
    });
  return new ng({
    tool: {
      case: "readToolCall",
      value: new _Le({
        args: n,
        result: r
      })
    }
  });
}
function E$S(e, t) {
  const n = e.content.join(`
`);
  if (!t) return new ng({
    tool: {
      case: "editToolCall",
      value: new woe({
        args: new Twt({
          path: e.path
        })
      })
    }
  });
  const i = new Twt({
      path: e.path,
      streamContent: n
    }),
    r = e.error !== void 0 ? new mhe({
      result: {
        case: "error",
        value: new stt({
          path: e.path,
          error: e.error
        })
      }
    }) : new mhe({
      result: {
        case: "success",
        value: new fGt({
          path: e.path,
          linesAdded: e.linesAdded ?? e.content.length,
          linesRemoved: e.linesRemoved ?? e.before?.length ?? 0,
          beforeFullFileContent: e.before?.join(`
`),
          afterFullFileContent: n
        })
      }
    });
  return new ng({
    tool: {
      case: "editToolCall",
      value: new woe({
        args: i,
        result: r
      })
    }
  });
}
function I$S(e, t) {
  const n = e.outputMode ?? "content",
    i = new wwt({
      pattern: e.pattern,
      path: e.path,
      glob: e.glob,
      outputMode: n
    });
  if (!t) return new ng({
    tool: {
      case: "grepToolCall",
      value: new w8e({
        args: i
      })
    }
  });
  const r = e.matches.reduce((a, c) => a + c.lines.length, 0),
    s = n === "content" ? new hNn({
      result: {
        case: "content",
        value: new mQs({
          matches: e.matches.map(a => new gQs({
            file: a.file,
            matches: a.lines.map(([c, l]) => new fQs({
              lineNumber: c,
              content: l
            }))
          })),
          totalLines: r,
          totalMatchedLines: r
        })
      }
    }) : new hNn({
      result: {
        case: "files",
        value: new pQs({
          files: e.matches.map(a => a.file),
          totalFiles: e.matches.length
        })
      }
    }),
    o = new Cwt({
      result: {
        case: "success",
        value: new hQs({
          pattern: e.pattern,
          path: e.path ?? ".",
          outputMode: n,
          workspaceResults: {
            [e.path ?? "."]: s
          }
        })
      }
    });
  return new ng({
    tool: {
      case: "grepToolCall",
      value: new w8e({
        args: i,
        result: o
      })
    }
  });
}
function x$S(e, t) {
  const n = new jWi({
    globPattern: e.pattern,
    targetDirectory: e.directory
  });
  if (!t) return new ng({
    tool: {
      case: "globToolCall",
      value: new dNn({
        args: n
      })
    }
  });
  const i = new VWi({
    result: {
      case: "success",
      value: new uQs({
        pattern: e.pattern,
        path: e.directory ?? ".",
        files: [...e.files],
        totalFiles: e.files.length
      })
    }
  });
  return new ng({
    tool: {
      case: "globToolCall",
      value: new dNn({
        args: n,
        result: i
      })
    }
  });
}
var A$S = {
  pending: IN.PENDING,
  in_progress: IN.IN_PROGRESS,
  completed: IN.COMPLETED,
  cancelled: IN.CANCELLED
};
function R$S(e, t) {
  const n = e.todos.map(s => new mbe({
      id: s.id,
      content: s.content,
      status: A$S[s.status]
    })),
    i = new KWi({
      todos: n,
      merge: e.merge ?? !1
    });
  if (!t) return new ng({
    tool: {
      case: "updateTodosToolCall",
      value: new gNn({
        args: i
      })
    }
  });
  const r = new YWi({
    result: {
      case: "success",
      value: new XWi({
        todos: n,
        totalCount: n.length,
        wasMerge: e.merge ?? !1
      })
    }
  });
  return new ng({
    tool: {
      case: "updateTodosToolCall",
      value: new gNn({
        args: i,
        result: r
      })
    }
  });
}
function M$S(e, t) {
  const n = new Nwt({
      description: e.description,
      prompt: e.prompt
    }),
    i = t ? new fhe({
      result: {
        case: "success",
        value: new ptt({
          durationMs: BigInt(e.durationMs ?? e.runMs ?? 0)
        })
      }
    }) : void 0;
  return new ng({
    tool: {
      case: "taskToolCall",
      value: new mtt({
        args: n,
        result: i
      })
    }
  });
}
function D$S(e, t) {
  const n = {};
  for (const [s, o] of Object.entries(e.args)) n[s] = KU.fromJson(o);
  const i = new ctt({
    name: `${e.server}/${e.tool}`,
    toolName: e.tool,
    providerIdentifier: e.server,
    serverIdentifier: e.server,
    args: n
  });
  if (!t) return new ng({
    tool: {
      case: "mcpToolCall",
      value: new xwt({
        args: i
      })
    }
  });
  const r = e.error !== void 0 ? new sGi({
    result: {
      case: "error",
      value: new NQs({
        error: e.error
      })
    }
  }) : new sGi({
    result: {
      case: "success",
      value: new rGi({
        content: [new TQs({
          content: {
            case: "text",
            value: new CQs({
              text: (e.result ?? []).join(`
`)
            })
          }
        })]
      })
    }
  });
  return new ng({
    tool: {
      case: "mcpToolCall",
      value: new xwt({
        args: i,
        result: r
      })
    }
  });
}
function P$S(e, t) {
  const n = new ENn({
    searchTerm: e.query
  });
  if (!t) return new ng({
    tool: {
      case: "webSearchToolCall",
      value: new INn({
        args: n
      })
    }
  });
  const i = new cGi({
    result: {
      case: "success",
      value: new HQs({
        references: e.references.map(r => new lGi(r))
      })
    }
  });
  return new ng({
    tool: {
      case: "webSearchToolCall",
      value: new INn({
        args: n,
        result: i
      })
    }
  });
}
function XSm(e, t) {
  switch (e.kind) {
    case "shell":
      return YSm(e, t);
    case "read":
      return T$S(e, t);
    case "edit":
      return E$S(e, t);
    case "grep":
      return I$S(e, t);
    case "glob":
      return x$S(e, t);
    case "todos":
      return R$S(e, t);
    case "task":
      return M$S(e, t);
    case "mcp":
      return D$S(e, t);
    case "webSearch":
      return P$S(e, t);
  }
}
var L$S = class {
  constructor(e, t) {
    this.pacing = e, this.callIdPrefix = t, this.beats = [], this.modelCallCounter = 0;
  }
  nextModelCallId() {
    return this.modelCallCounter += 1, `${this.callIdPrefix}fixture-model-call-${this.modelCallCounter}`;
  }
  callIdFor(e) {
    return `${this.callIdPrefix}${e}`;
  }
  push(e, t, n) {
    this.beats.push(n === void 0 ? {
      update: e,
      delayMs: t
    } : {
      update: e,
      delayMs: t,
      mark: n
    });
  }
  text(e) {
    for (const t of a1r(e, this.pacing.charsPerFrame)) this.push(KSm(t), this.pacing.frameMs);
  }
  thinking(e) {
    const t = e.text.join(`
`);
    for (const n of a1r(t, this.pacing.charsPerFrame * k$S)) this.push(new dy({
      message: {
        case: "thinkingDelta",
        value: new c2n({
          text: n
        })
      }
    }), this.pacing.frameMs);
    this.push(new dy({
      message: {
        case: "thinkingCompleted",
        value: new l2n({
          thinkingDurationMs: e.durationMs
        })
      }
    }), this.pacing.frameMs);
  }
  tool(e) {
    const t = this.nextModelCallId(),
      n = this.callIdFor(e.id),
      i = this.pacing.frameMs,
      r = "runMs" in e && e.runMs !== void 0 ? e.runMs : this.pacing.defaultRunMs,
      s = l => ({
        callId: n,
        tool: e.kind,
        phase: l
      }),
      o = l => this.push(w$S(n, t, XSm(e, !1)), l, s("started")),
      a = (l, u) => this.push(C$S(n, t, l), u, s("delta")),
      c = () => this.push(zSm(n, t, XSm(e, !0)), i, s("completed"));
    switch (e.kind) {
      case "shell":
        {
          const l = e.stream ? e.stdout ?? [] : [],
            u = qSm(r, l.length, i * VSm);
          o(l.length === 0 ? r : u), l.forEach((h, p) => {
            const g = p === l.length - 1 ? h : `${h}
`;
            a({
              case: "shellToolCallDelta",
              value: new oQs({
                delta: {
                  case: "stdout",
                  value: new sQs({
                    content: g
                  })
                }
              })
            }, u);
          }), e.background || c();
          break;
        }
      case "edit":
        {
          o(i);
          const l = a1r(e.content.join(`
`), this.pacing.charsPerFrame);
          l.forEach((u, h) => {
            a({
              case: "editToolCallDelta",
              value: new bQs({
                streamContentDelta: u
              })
            }, h === l.length - 1 ? r : i);
          }), c();
          break;
        }
      case "task":
        {
          const l = a1r(e.text.join(`
`), this.pacing.charsPerFrame),
            u = qSm(r, l.length, i * VSm);
          o(l.length === 0 ? r : u);
          for (const h of l) a({
            case: "taskToolCallDelta",
            value: new oeo({
              interactionUpdate: KSm(h)
            })
          }, u);
          c();
          break;
        }
      case "todos":
        o(i), c();
        break;
      case "read":
      case "grep":
      case "glob":
      case "mcp":
      case "webSearch":
        o(r), c();
        break;
    }
    return t;
  }
  completeBackground(e, t, n) {
    const i = {
        ...t,
        exitCode: e.exitCode ?? t.exitCode,
        stdout: e.stdout ?? t.stdout,
        stderr: e.stderr ?? t.stderr
      },
      r = this.callIdFor(e.id);
    this.push(zSm(r, n, YSm(i, !0)), this.pacing.frameMs, {
      callId: r,
      tool: "shell",
      phase: "completed"
    });
  }
  turnEnds() {
    this.push(new dy({
      message: {
        case: "turnEnded",
        value: new u2n({
          inputTokens: BigInt(40),
          outputTokens: BigInt(4e3)
        })
      }
    }), 0);
  }
};
function N$S(e, t = jSm, n = "") {
  const i = new L$S(t, n),
    r = new Map();
  for (const s of e.segments) {
    if (s.kind === "text") {
      i.text(s.text);
      continue;
    }
    const o = s.directive;
    if (o.kind === "thinking") i.thinking(o);else if (o.kind === "complete") {
      const a = r.get(o.id);
      r.delete(o.id), i.completeBackground(o, a.directive, a.modelCallId);
    } else {
      const a = i.tool(o);
      o.kind === "shell" && o.background && r.set(o.id, {
        directive: o,
        modelCallId: a
      });
    }
  }
  return i.turnEnds(), i.beats;
}
function O$S(e) {
  return e.reduce((t, n) => t + n.delayMs, 0);
}
I(), PM();
var tFe = Pe.array(Pe.string()),
  F$S = Pe.enum(["pending", "in_progress", "completed", "cancelled"]),
  B$S = Pe.discriminatedUnion("kind", [Pe.object({
    kind: Pe.literal("thinking"),
    text: tFe,
    durationMs: Pe.number().int().positive().optional()
  }), Pe.object({
    kind: Pe.literal("shell"),
    id: Pe.string().min(1),
    command: Pe.string().min(1),
    description: Pe.string().optional(),
    cwd: Pe.string().optional(),
    stdout: tFe.optional(),
    stderr: tFe.optional(),
    exitCode: Pe.number().int().optional(),
    stream: Pe.boolean().optional(),
    background: Pe.boolean().optional(),
    runMs: Pe.number().int().positive().optional()
  }), Pe.object({
    kind: Pe.literal("complete"),
    id: Pe.string().min(1),
    exitCode: Pe.number().int().optional(),
    stdout: tFe.optional(),
    stderr: tFe.optional()
  }), Pe.object({
    kind: Pe.literal("read"),
    id: Pe.string().min(1),
    path: Pe.string().min(1),
    content: tFe.optional(),
    offset: Pe.number().int().nonnegative().optional(),
    limit: Pe.number().int().positive().optional(),
    totalLines: Pe.number().int().nonnegative().optional(),
    error: Pe.string().optional(),
    runMs: Pe.number().int().positive().optional()
  }), Pe.object({
    kind: Pe.literal("edit"),
    id: Pe.string().min(1),
    path: Pe.string().min(1),
    content: tFe,
    before: tFe.optional(),
    linesAdded: Pe.number().int().nonnegative().optional(),
    linesRemoved: Pe.number().int().nonnegative().optional(),
    error: Pe.string().optional(),
    runMs: Pe.number().int().positive().optional()
  }), Pe.object({
    kind: Pe.literal("grep"),
    id: Pe.string().min(1),
    pattern: Pe.string().min(1),
    path: Pe.string().optional(),
    glob: Pe.string().optional(),
    outputMode: Pe.enum(["content", "files_with_matches", "count"]).optional(),
    matches: Pe.array(Pe.object({
      file: Pe.string().min(1),
      lines: Pe.array(Pe.tuple([Pe.number().int().positive(), Pe.string()]))
    })),
    runMs: Pe.number().int().positive().optional()
  }), Pe.object({
    kind: Pe.literal("glob"),
    id: Pe.string().min(1),
    pattern: Pe.string().min(1),
    directory: Pe.string().optional(),
    files: Pe.array(Pe.string()),
    runMs: Pe.number().int().positive().optional()
  }), Pe.object({
    kind: Pe.literal("todos"),
    id: Pe.string().min(1),
    merge: Pe.boolean().optional(),
    todos: Pe.array(Pe.object({
      id: Pe.string().min(1),
      content: Pe.string().min(1),
      status: F$S
    }))
  }), Pe.object({
    kind: Pe.literal("task"),
    id: Pe.string().min(1),
    description: Pe.string().min(1),
    prompt: Pe.string().min(1),
    text: tFe,
    durationMs: Pe.number().int().positive().optional(),
    runMs: Pe.number().int().positive().optional()
  }), Pe.object({
    kind: Pe.literal("mcp"),
    id: Pe.string().min(1),
    server: Pe.string().min(1),
    tool: Pe.string().min(1),
    args: Pe.record(Pe.string(), Pe.unknown()),
    result: tFe.optional(),
    error: Pe.string().optional(),
    runMs: Pe.number().int().positive().optional()
  }), Pe.object({
    kind: Pe.literal("webSearch"),
    id: Pe.string().min(1),
    query: Pe.string().min(1),
    references: Pe.array(Pe.object({
      title: Pe.string(),
      url: Pe.string().url(),
      chunk: Pe.string()
    })),
    runMs: Pe.number().int().positive().optional()
  })]),
  Mva = "## User",
  Dva = "## Assistant",
  U$S = /^```tool\s*$/,
  $$S = /^```\s*$/;
function _Rt(e, t) {
  return new Error(`streaming fixture line ${t}: ${e}`);
}
function H$S(e) {
  return e.replace(/^\n+/, "").replace(/\n+$/, "");
}
function W$S(e, t) {
  let n;
  try {
    n = JSON.parse(e);
  } catch (r) {
    throw _Rt(`directive is not valid JSON: ${r instanceof Error ? r.message : String(r)}`, t);
  }
  const i = B$S.safeParse(n);
  if (!i.success) {
    const r = i.error.issues[0],
      s = r?.path.join(".") ?? "";
    throw _Rt(`directive rejected${s ? ` at ${s}` : ""}: ${r?.message ?? "unknown"}`, t);
  }
  return i.data;
}
function G$S(e) {
  const t = e.indexOf(Mva),
    n = e.indexOf(Dva, t);
  if (t < 0 || n < 0) throw _Rt(`fixture must carry ${Mva} and ${Dva} sections`, 1);
  const i = e.slice(t + Mva.length, n).trim(),
    r = e.slice(0, n).split(`
`).length,
    s = e.slice(n + Dva.length),
    o = [],
    a = new Set(),
    c = new Set();
  let l = [];
  const u = () => {
      const p = H$S(l.join(`
`));
      l = [], p.length > 0 && o.push({
        kind: "text",
        text: p
      });
    },
    h = s.split(`
`);
  for (let p = 0; p < h.length; p += 1) {
    const g = h[p];
    if (!U$S.test(g)) {
      l.push(g);
      continue;
    }
    const f = r + p,
      v = [];
    for (p += 1; p < h.length && !$$S.test(h[p]);) v.push(h[p]), p += 1;
    if (p >= h.length) throw _Rt("unterminated ```tool fence", f);
    const b = W$S(v.join(`
`), f);
    if (b.kind === "complete") {
      if (!a.delete(b.id)) throw _Rt(`complete refers to "${b.id}", which is not a running background tool call`, f);
    } else if (b.kind !== "thinking") {
      if (c.has(b.id)) throw _Rt(`duplicate tool call id "${b.id}"`, f);
      c.add(b.id), b.kind === "shell" && b.background && a.add(b.id);
    }
    u(), o.push({
      kind: "directive",
      directive: b
    });
  }
  if (u(), a.size > 0) throw _Rt(`background tool call(s) never completed: ${[...a].join(", ")}`, r + h.length);
  return {
    prompt: i,
    segments: o
  };
}
var j$S = "vs/workbench/contrib/composer/test/browser/fixtures/streaming",
  V$S = "tool-calls-gallery",
  ZSm = class extends Error {
    constructor() {
      super("streaming fixture replay complete"), this.name = "StreamingFixtureReplayComplete";
    }
  },
  qzn = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.composerDataService = t, this.composerAgentService = n, this.composerUtilsService = i, this.glassActiveAgentService = r, this.agentRepositoryService = s, this._register(e.register("replayStreamingFixture", (o, a) => this.replay(o ?? V$S, a ?? {})));
    }
    resolveTarget(e) {
      const t = e.composerId === void 0 ? this.glassActiveAgentService.getActiveAgentId()?.trim() : void 0;
      if (t) {
        const r = this.agentRepositoryService.getAgent(t);
        if (r === void 0) throw new Error(`active agent "${t}" is not loaded; open it first`);
        const s = r.workspaceFactory.workspace.value;
        if (s === void 0) throw r.dispose(), new Error(`active agent "${t}" has no materialized workspace yet; open it and retry`);
        const o = s.instantiationService.invokeFunction(a => ({
          composerDataService: a.get(Qs),
          composerAgentService: a.get(S4),
          composerUtilsService: a.get(HR)
        }));
        return {
          handle: r.composerDataHandle,
          ...o,
          dispose: () => r.dispose()
        };
      }
      const n = e.composerId ?? this.composerDataService.selectedComposerId,
        i = this.composerDataService.getHandleIfLoaded(n);
      if (i === void 0) {
        const r = this.composerDataService.loadedComposers.store.ids;
        throw new Error(`composer "${n}" is not loaded in this workspace; open it first or pass { composerId } (loaded: ${r.join(", ") || "none"})`);
      }
      return {
        handle: i,
        composerDataService: this.composerDataService,
        composerAgentService: this.composerAgentService,
        composerUtilsService: this.composerUtilsService,
        dispose: () => {}
      };
    }
    async replay(e, t) {
      const n = `${j$S}/${e}.md`,
        i = await fetch($d.asBrowserUri(n).toString(!0));
      if (!i.ok) throw new Error(`fixture "${e}" not found at ${n} (${i.status}); fixtures ship with the test tree in dev builds`);
      const r = G$S(await i.text()),
        s = {
          ...jSm,
          ...t.pacing
        },
        o = N$S(r, s, `replay-${Date.now().toString(36)}-`),
        a = this.resolveTarget(t);
      try {
        const c = Date.now();
        return await this.stream(a, e, r.prompt, o), {
          fixture: e,
          composerId: a.handle.composerId,
          updates: o.length,
          scriptedMs: Math.round(O$S(o)),
          wallMs: Date.now() - c
        };
      } finally {
        a.dispose();
      }
    }
    async stream(e, t, n, i) {
      const {
        handle: r,
        composerDataService: s,
        composerAgentService: o,
        composerUtilsService: a
      } = e;
      await a.ensureCapabilitiesAreLoaded(r);
      const c = r.data.conversationActionManager === void 0 ? new h0t() : void 0;
      c !== void 0 && s.updateComposerData(r, {
        conversationActionManager: c
      }), QSm(s, r, kr.HUMAN, n), s.updateComposerDataSetStore(r, p => p("status", "generating"));
      let l = 0;
      const u = {
          async *[Symbol.asyncIterator]() {
            for (const p of i) l += 1, yield new Yqi({
              offsetKey: `fixture-offset-${l}`,
              interactionUpdate: p.update
            }), p.delayMs > 0 && (await $l(p.delayMs));
            throw new ZSm();
          }
        },
        h = o.handleCloudAgentInteractionUpdates({
          ctx: Vh(),
          interactionUpdates: u,
          composerDataHandle: r,
          abortController: new AbortController(),
          createEmptyAiBubble: () => QSm(s, r, kr.AI, ""),
          bcId: `streaming-fixture-${t}`,
          composerId: r.composerId
        });
      try {
        for await (const p of h);
      } catch (p) {
        if (!(p instanceof ZSm)) throw p;
      } finally {
        s.updateComposerDataSetStore(r, p => {
          p("status", "completed"), p("generatingBubbleIds", []);
        }), c !== void 0 && r.data.conversationActionManager === c && (o$(c) && c.dispose(), s.updateComposerDataSetStore(r, p => p("conversationActionManager", void 0)));
      }
    }
  };
qzn.ID = "workbench.contrib.composer.streamingFixtureReplay", qzn = re([C(0, I8), C(1, Qs), C(2, S4), C(3, HR), C(4, B8), C(5, $f)], qzn);
function QSm(e, t, n, i) {
  const r = {
    ...Ef(),
    type: n,
    text: i,
    richText: i,
    createdAt: new Date().toISOString()
  };
  return e.appendComposerBubbles(t, [r]), r.bubbleId;
}
rnt(), I(), we(), qn(), Mn(), nt(), Na(), aZ(), sd(), Vn(), Ks(), Nd(), Mp(), g9(), I();
function Pva({
  settings: e,
  legacyTerminalEnabled: t,
  sandboxSupported: n,
  sandboxSettingsGateEnabled: i
}) {
  return t || n !== !0 || e.isAdminControlled && e.sandboxingControls?.sandboxing === "disabled" ? !1 : i;
}
cB(), xor(), DA(), c0();