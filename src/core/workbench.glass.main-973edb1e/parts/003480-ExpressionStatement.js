VGc = Ae([Hk(0, _n), Hk(1, kr), Hk(2, xG), Hk(3, no), Hk(4, FM), Hk(5, Xb), Hk(6, Ql), Hk(7, Fh), Hk(8, Vbe), Hk(9, WD), Hk(10, ia), Hk(11, PIt), Hk(12, TG), Hk(13, qh), Hk(14, uy), Hk(15, SR), Hk(16, YPe), Hk(17, Pr), Hk(18, PEt), Hk(19, cs), Hk(20, TV), Hk(21, yd), Hk(22, Iw), Hk(23, hk), Hk(24, Zr), Hk(25, ob), Hk(26, yi), Hk(27, $r), Hk(28, rMe), Hk(29, Vr), Hk(30, ld), Hk(31, clt), Hk(32, Om), Hk(33, oc), Hk(34, rVe), Hk(35, tg), Hk(36, OC), Hk(37, Mh), Hk(38, PYt), Hk(39, AV), Hk(40, Sie), Hk(41, nd), Hk(42, ts), Hk(43, sr), Hk(44, K4e), Hk(45, Jp), Hk(46, ES), Hk(47, rds)], VGc), Cn(s5, VGc, 1);
var KGc = class {
  constructor(t) {
    this.composerAgentService = t;
  }
  runSubscriptionNotificationAction(t, e, n) {
    return this.composerAgentService.runSubscriptionNotificationAction(t, e, n);
  }
};
KGc = Ae([Hk(0, s5)], KGc), Cn(QAb, KGc, 1), Hl();
var YGc = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.composerDataService = t, this.agentClientService = e, this.reactiveStorageService = n, this.workspaceContextService = i, this.environmentService = r, this.workspaceMetadataService = s, this.remoteAgentService = o, this.logService = a, this.composerDisposables = this._register(new ua()), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => Jc(this.composerDataService.loadedComposers.ids)],
      onChange: ({
        deps: [l]
      }) => {
        for (const c of l) this.composerDisposables.has(c) || this.composerDisposables.set(c, this.setupComposer(c));
        for (const c of this.composerDisposables.keys()) l.includes(c) || this.composerDisposables.deleteAndDispose(c);
      },
      runNowToo: !0
    }));
  }
  resolveWorkspacePathsForComposer(t) {
    const e = this.composerDataService.loadedComposers.byId[t],
      n = this.workspaceContextService.getWorkspace(),
      i = this.remoteAgentService.getConnection() !== null,
      r = e?.gitWorktree ?? e?.reservedWorktree,
      s = e?.workspaceIdentifier,
      o = s === void 0 ? void 0 : Ecs(this.workspaceMetadataService, s, i);
    return vRb({
      hasComposerData: e !== void 0,
      worktreePath: r?.worktreePath,
      hasFolderPin: hKi(e?.workspaceIdentifier),
      isPinnedElsewhere: !!this.environmentService.isGlass && hKi(e?.workspaceIdentifier) && e?.workspaceIdentifier?.id !== n.id,
      pinnedWorkspacePaths: o,
      liveWorkspaceFolderPaths: n.folders.map(a => iR(a.uri, !0, i))
    });
  }
  setupComposer(t) {
    const e = new Pt();
    return e.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.loadedComposers.getById(t)?.name, () => this.composerDataService.loadedComposers.getById(t)?.createdFromBackgroundAgent?.bcId, () => this.composerDataService.loadedComposers.getById(t)?.unifiedMode, () => this.composerDataService.loadedComposers.getById(t)?.subagentInfo],
      onChange: ({
        deps: n,
        prevDeps: i
      }) => {
        const r = n[0],
          s = n[1],
          o = n[2],
          a = n[3],
          l = i?.[0];
        if (s !== void 0 || a !== void 0 || o !== "agent" && o !== "multitask") return;
        const c = r?.trim(),
          u = l?.trim();
        if (!c || !(i === void 0) && c === u) return;
        const h = this.resolveWorkspacePathsForComposer(t);
        this.agentClientService.updateConversationMetadata(Yp(), {
          conversationId: t,
          name: c,
          ...(h !== void 0 ? {
            workspacePaths: h
          } : {})
        }).catch(p => {
          this.logService.error("[composer-local-metadata-sync] updateConversationMetadata failed", p instanceof Error ? p : String(p), {
            composerId: t
          });
        });
      },
      runNowToo: !0
    })), e;
  }
};
YGc = Ae([F(0, no), F(1, K4e), F(2, ia), F(3, kr), F(4, cs), F(5, tg), F(6, Fh), F(7, Ni)], YGc), E(), Ve(), fIt(), ao(), bs(), iS();
var mKi = class extends at {
  constructor(t, e, n, i) {
    if (super(), !n.isGlass) return;
    const r = this._register(new ei()),
      s = i.getFeatureGateProperty("local_agent_transcript_search_in_glass"),
      o = a => {
        if (!a) {
          r.clear();
          return;
        }
        if (r.value !== void 0) return;
        const l = new Pt();
        l.add(t.onDidPersistComposer(({
          composerId: c
        }) => e.conversationsChanged([c]))), l.add(t.onDidDeleteComposer(({
          composerId: c
        }) => e.conversationsDeleted([c]))), r.value = l;
      };
    o(s.nonReactive()), this._register(s.event(o));
  }
};
mKi.ID = "composer.conversationSearchIndexing", mKi = Ae([F(0, Xb), F(1, Ilt), F(2, cs), F(3, Pr)], mKi), E(), Ve(), U4(), Hsf(), rp();
var KsI = "composer.inline_diff.compute_ms";
function YsI(t) {
  return {
    stat: KsI,
    value: t.durationMs,
    tags: {
      is_final: t.isFinal ? "true" : "false",
      line_bucket: uNk(t.lineCount),
      trigger: t.trigger
    }
  };
}
var fKi = class extends at {
  constructor(t, e) {
    super(), this._register(t.onDidComputeDiff(n => {
      e.distribution(YsI(n));
    }));
  }
};
fKi.ID = "workbench.contrib.composer.inlineDiffComputeTelemetry", fKi = Ae([F(0, RO), F(1, Mh)], fKi), E(), ba(), Ve(), U4(), Lt(), ur(), Gs(), Fqe();
var XsI = /(?:^|\/)\.cursor(?:\/|$)/i;
function QsI(t) {
  const e = t.path.replace(/[\\/]+/g, "/");
  return XsI.test(e) || nat(e);
}
var gKi = class extends at {
  constructor(t, e, n) {
    super(), this._register(t.onDidSuppressVisibleInlineDiff(({
      uri: i
    }) => {
      QsI(i) || e.prompt(ii.Warning, D(5262, null), [{
        label: D(5263, null),
        run: () => {
          n.updateValue(Tfn, !1);
        }
      }], {
        neverShowAgain: {
          id: "inlineDiff.tooManyChangesWarning"
        }
      });
    }));
  }
};
gKi.ID = "workbench.contrib.composer.inlineDiffSuppressionNotification", gKi = Ae([F(0, RO), F(1, $r), F(2, fi)], gKi), E(), TP(), Ef(), Hu(), ju(), Xn(), Ve(), Yi(), ul(), gv(), _J(), C$(), Vg(), Hl(), t7(), E(), hr(), Su(), MBt(), osi(), ABt(), RBt(), zke(), Fgn(), nyt(), Mte(), IBt(), Ntt(), $gn();
var wRb = {
    frameMs: 1e3 / 60,
    charsPerFrame: 32,
    defaultRunMs: 400
  },
  ZsI = 2,
  CRb = 2;
function mXs(t, e) {
  const n = [];
  for (let i = 0; i < t.length; i += e) n.push(t.slice(i, i + e));
  return n;
}
function TRb(t, e, n) {
  return e === 0 ? t : Math.min(n, t / e);
}
function JsI(t, e, n) {
  return new Ik({
    message: {
      case: "toolCallStarted",
      value: new XBt({
        callId: t,
        modelCallId: e,
        toolCall: n
      })
    }
  });
}
function ERb(t, e, n) {
  return new Ik({
    message: {
      case: "toolCallCompleted",
      value: new pyt({
        callId: t,
        modelCallId: e,
        toolCall: n
      })
    }
  });
}
function eoI(t, e, n) {
  return new Ik({
    message: {
      case: "toolCallDelta",
      value: new qTr({
        callId: t,
        modelCallId: e,
        toolCallDelta: new P$o({
          delta: n
        })
      })
    }
  });
}
function IRb(t) {
  return new Ik({
    message: {
      case: "textDelta",
      value: new YBt({
        text: t
      })
    }
  });
}
function xRb(t, e) {
  const n = t.command,
    i = t.cwd ?? "",
    r = new B$e({
      command: n,
      workingDirectory: i,
      description: t.description,
      isBackground: t.background ?? !1
    });
  if (!e) return new Xm({
    tool: {
      case: "shellToolCall",
      value: new Yse({
        args: r,
        description: t.description
      })
    }
  });
  const s = t.exitCode ?? 0,
    o = (t.stdout ?? []).join(`
`),
    a = (t.stderr ?? []).join(`
`),
    l = s === 0 ? new Fj({
      result: {
        case: "success",
        value: new Ttt({
          command: n,
          workingDirectory: i,
          exitCode: s,
          stdout: o,
          stderr: a
        })
      }
    }) : new Fj({
      result: {
        case: "failure",
        value: new Jfn({
          command: n,
          workingDirectory: i,
          exitCode: s,
          stdout: o,
          stderr: a
        })
      }
    });
  return new Xm({
    tool: {
      case: "shellToolCall",
      value: new Yse({
        args: r,
        result: l,
        description: t.description
      })
    }
  });
}
function toI(t, e) {
  const n = new Ngn({
    path: t.path,
    offset: t.offset,
    limit: t.limit
  });
  if (!e) return new Xm({
    tool: {
      case: "readToolCall",
      value: new UAe({
        args: n
      })
    }
  });
  const i = (t.content ?? []).join(`
`),
    r = t.error !== void 0 ? new qke({
      result: {
        case: "error",
        value: new PBt({
          errorMessage: t.error
        })
      }
    }) : new qke({
      result: {
        case: "success",
        value: new lsi({
          output: {
            case: "content",
            value: i
          },
          path: t.path,
          totalLines: t.totalLines ?? (t.offset ?? 0) + (t.content?.length ?? 0),
          includeLineNumbers: !0
        })
      }
    });
  return new Xm({
    tool: {
      case: "readToolCall",
      value: new UAe({
        args: n,
        result: r
      })
    }
  });
}
function noI(t, e) {
  const n = t.content.join(`
`);
  if (!e) return new Xm({
    tool: {
      case: "editToolCall",
      value: new Lte({
        args: new Ltt({
          path: t.path
        })
      })
    }
  });
  const i = new Ltt({
      path: t.path,
      streamContent: n
    }),
    r = t.error !== void 0 ? new dZ({
      result: {
        case: "error",
        value: new $$e({
          path: t.path,
          error: t.error
        })
      }
    }) : new dZ({
      result: {
        case: "success",
        value: new Ott({
          path: t.path,
          linesAdded: t.linesAdded ?? t.content.length,
          linesRemoved: t.linesRemoved ?? t.before?.length ?? 0,
          beforeFullFileContent: t.before?.join(`
`),
          afterFullFileContent: n
        })
      }
    });
  return new Xm({
    tool: {
      case: "editToolCall",
      value: new Lte({
        args: i,
        result: r
      })
    }
  });
}
function ioI(t, e) {
  const n = t.outputMode ?? "content",
    i = new Jbt({
      pattern: t.pattern,
      path: t.path,
      glob: t.glob,
      outputMode: n
    });
  if (!e) return new Xm({
    tool: {
      case: "grepToolCall",
      value: new a6e({
        args: i
      })
    }
  });
  const r = t.matches.reduce((a, l) => a + l.lines.length, 0),
    s = n === "content" ? new eyt({
      result: {
        case: "content",
        value: new zCr({
          matches: t.matches.map(a => new VCr({
            file: a.file,
            matches: a.lines.map(([l, c]) => new KCr({
              lineNumber: l,
              content: c
            }))
          })),
          totalLines: r,
          totalMatchedLines: r
        })
      }
    }) : new eyt({
      result: {
        case: "files",
        value: new qCr({
          files: t.matches.map(a => a.file),
          totalFiles: t.matches.length
        })
      }
    }),
    o = new o6e({
      result: {
        case: "success",
        value: new Pgn({
          pattern: t.pattern,
          path: t.path ?? ".",
          outputMode: n,
          workspaceResults: {
            [t.path ?? "."]: s
          }
        })
      }
    });
  return new Xm({
    tool: {
      case: "grepToolCall",
      value: new a6e({
        args: i,
        result: o
      })
    }
  });
}
function roI(t, e) {
  const n = new ssi({
    globPattern: t.pattern,
    targetDirectory: t.directory
  });
  if (!e) return new Xm({
    tool: {
      case: "globToolCall",
      value: new Zbt({
        args: n
      })
    }
  });
  const i = new Rgn({
    result: {
      case: "success",
      value: new GCr({
        pattern: t.pattern,
        path: t.directory ?? ".",
        files: [...t.files],
        totalFiles: t.files.length
      })
    }
  });
  return new Xm({
    tool: {
      case: "globToolCall",
      value: new Zbt({
        args: n,
        result: i
      })
    }
  });
}
var soI = {
  pending: sF.PENDING,
  in_progress: sF.IN_PROGRESS,
  completed: sF.COMPLETED,
  cancelled: sF.CANCELLED
};
function ooI(t, e) {
  const n = t.todos.map(s => new jAe({
      id: s.id,
      content: s.content,
      status: soI[s.status]
    })),
    i = new YCr({
      todos: n,
      merge: t.merge ?? !1
    });
  if (!e) return new Xm({
    tool: {
      case: "updateTodosToolCall",
      value: new csi({
        args: i
      })
    }
  });
  const r = new XCr({
    result: {
      case: "success",
      value: new QCr({
        todos: n,
        totalCount: n.length,
        wasMerge: t.merge ?? !1
      })
    }
  });
  return new Xm({
    tool: {
      case: "updateTodosToolCall",
      value: new csi({
        args: i,
        result: r
      })
    }
  });
}
function aoI(t, e) {
  const n = new WBt({
      description: t.description,
      prompt: t.prompt
    }),
    i = e ? new Kke({
      result: {
        case: "success",
        value: new uyt({
          durationMs: BigInt(t.durationMs ?? t.runMs ?? 0)
        })
      }
    }) : void 0;
  return new Xm({
    tool: {
      case: "taskToolCall",
      value: new dyt({
        args: n,
        result: i
      })
    }
  });
}
function loI(t, e) {
  const n = {};
  for (const [s, o] of Object.entries(t.args)) n[s] = Lj.fromJson(o);
  const i = new W$e({
    name: `${t.server}/${t.tool}`,
    toolName: t.tool,
    providerIdentifier: t.server,
    serverIdentifier: t.server,
    args: n
  });
  if (!e) return new Xm({
    tool: {
      case: "mcpToolCall",
      value: new Btt({
        args: i
      })
    }
  });
  const r = t.error !== void 0 ? new Ogn({
    result: {
      case: "error",
      value: new aTr({
        error: t.error
      })
    }
  }) : new Ogn({
    result: {
      case: "success",
      value: new msi({
        content: [new oTr({
          content: {
            case: "text",
            value: new sTr({
              text: (t.result ?? []).join(`
`)
            })
          }
        })]
      })
    }
  });
  return new Xm({
    tool: {
      case: "mcpToolCall",
      value: new Btt({
        args: i,
        result: r
      })
    }
  });
}
function coI(t, e) {
  const n = new Bgn({
    searchTerm: t.query
  });
  if (!e) return new Xm({
    tool: {
      case: "webSearchToolCall",
      value: new jgn({
        args: n
      })
    }
  });
  const i = new Ugn({
    result: {
      case: "success",
      value: new cTr({
        references: t.references.map(r => new ysi(r))
      })
    }
  });
  return new Xm({
    tool: {
      case: "webSearchToolCall",
      value: new jgn({
        args: n,
        result: i
      })
    }
  });
}
function ARb(t, e) {
  switch (t.kind) {
    case "shell":
      return xRb(t, e);
    case "read":
      return toI(t, e);
    case "edit":
      return noI(t, e);
    case "grep":
      return ioI(t, e);
    case "glob":
      return roI(t, e);
    case "todos":
      return ooI(t, e);
    case "task":
      return aoI(t, e);
    case "mcp":
      return loI(t, e);
    case "webSearch":
      return coI(t, e);
  }
}
var uoI = class {
  constructor(t, e) {
    this.pacing = t, this.callIdPrefix = e, this.beats = [], this.modelCallCounter = 0;
  }
  nextModelCallId() {
    return this.modelCallCounter += 1, `${this.callIdPrefix}fixture-model-call-${this.modelCallCounter}`;
  }
  callIdFor(t) {
    return `${this.callIdPrefix}${t}`;
  }
  push(t, e, n) {
    this.beats.push(n === void 0 ? {
      update: t,
      delayMs: e
    } : {
      update: t,
      delayMs: e,
      mark: n
    });
  }
  text(t) {
    for (const e of mXs(t, this.pacing.charsPerFrame)) this.push(IRb(e), this.pacing.frameMs);
  }
  thinking(t) {
    const e = t.text.join(`
`);
    for (const n of mXs(e, this.pacing.charsPerFrame * ZsI)) this.push(new Ik({
      message: {
        case: "thinkingDelta",
        value: new ioi({
          text: n
        })
      }
    }), this.pacing.frameMs);
    this.push(new Ik({
      message: {
        case: "thinkingCompleted",
        value: new roi({
          thinkingDurationMs: t.durationMs
        })
      }
    }), this.pacing.frameMs);
  }
  tool(t) {
    const e = this.nextModelCallId(),
      n = this.callIdFor(t.id),
      i = this.pacing.frameMs,
      r = "runMs" in t && t.runMs !== void 0 ? t.runMs : this.pacing.defaultRunMs,
      s = c => ({
        callId: n,
        tool: t.kind,
        phase: c
      }),
      o = c => this.push(JsI(n, e, ARb(t, !1)), c, s("started")),
      a = (c, u) => this.push(eoI(n, e, c), u, s("delta")),
      l = () => this.push(ERb(n, e, ARb(t, !0)), i, s("completed"));
    switch (t.kind) {
      case "shell":
        {
          const c = t.stream ? t.stdout ?? [] : [],
            u = TRb(r, c.length, i * CRb);
          o(c.length === 0 ? r : u), c.forEach((d, h) => {
            const p = h === c.length - 1 ? d : `${d}
`;
            a({
              case: "shellToolCallDelta",
              value: new FUo({
                delta: {
                  case: "stdout",
                  value: new OUo({
                    content: p
                  })
                }
              })
            }, u);
          }), t.background || l();
          break;
        }
      case "edit":
        {
          o(i);
          const c = mXs(t.content.join(`
`), this.pacing.charsPerFrame);
          c.forEach((u, d) => {
            a({
              case: "editToolCallDelta",
              value: new zUo({
                streamContentDelta: u
              })
            }, d === c.length - 1 ? r : i);
          }), l();
          break;
        }
      case "task":
        {
          const c = mXs(t.text.join(`
`), this.pacing.charsPerFrame),
            u = TRb(r, c.length, i * CRb);
          o(c.length === 0 ? r : u);
          for (const d of c) a({
            case: "taskToolCallDelta",
            value: new R$o({
              interactionUpdate: IRb(d)
            })
          }, u);
          l();
          break;
        }
      case "todos":
        o(i), l();
        break;
      case "read":
      case "grep":
      case "glob":
      case "mcp":
      case "webSearch":
        o(r), l();
        break;
    }
    return e;
  }
  completeBackground(t, e, n) {
    const i = {
        ...e,
        exitCode: t.exitCode ?? e.exitCode,
        stdout: t.stdout ?? e.stdout,
        stderr: t.stderr ?? e.stderr
      },
      r = this.callIdFor(t.id);
    this.push(ERb(r, n, xRb(i, !0)), this.pacing.frameMs, {
      callId: r,
      tool: "shell",
      phase: "completed"
    });
  }
  turnEnds() {
    this.push(new Ik({
      message: {
        case: "turnEnded",
        value: new soi({
          inputTokens: BigInt(40),
          outputTokens: BigInt(4e3)
        })
      }
    }), 0);
  }
};
function doI(t, e = wRb, n = "") {
  const i = new uoI(e, n),
    r = new Map();
  for (const s of t.segments) {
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
function hoI(t) {
  return t.reduce((e, n) => e + n.delayMs, 0);
}
E(), Ng();
var wQe = Ge.array(Ge.string()),
  poI = Ge.enum(["pending", "in_progress", "completed", "cancelled"]),
  moI = Ge.discriminatedUnion("kind", [Ge.object({
    kind: Ge.literal("thinking"),
    text: wQe,
    durationMs: Ge.number().int().positive().optional()
  }), Ge.object({
    kind: Ge.literal("shell"),
    id: Ge.string().min(1),
    command: Ge.string().min(1),
    description: Ge.string().optional(),
    cwd: Ge.string().optional(),
    stdout: wQe.optional(),
    stderr: wQe.optional(),
    exitCode: Ge.number().int().optional(),
    stream: Ge.boolean().optional(),
    background: Ge.boolean().optional(),
    runMs: Ge.number().int().positive().optional()
  }), Ge.object({
    kind: Ge.literal("complete"),
    id: Ge.string().min(1),
    exitCode: Ge.number().int().optional(),
    stdout: wQe.optional(),
    stderr: wQe.optional()
  }), Ge.object({
    kind: Ge.literal("read"),
    id: Ge.string().min(1),
    path: Ge.string().min(1),
    content: wQe.optional(),
    offset: Ge.number().int().nonnegative().optional(),
    limit: Ge.number().int().positive().optional(),
    totalLines: Ge.number().int().nonnegative().optional(),
    error: Ge.string().optional(),
    runMs: Ge.number().int().positive().optional()
  }), Ge.object({
    kind: Ge.literal("edit"),
    id: Ge.string().min(1),
    path: Ge.string().min(1),
    content: wQe,
    before: wQe.optional(),
    linesAdded: Ge.number().int().nonnegative().optional(),
    linesRemoved: Ge.number().int().nonnegative().optional(),
    error: Ge.string().optional(),
    runMs: Ge.number().int().positive().optional()
  }), Ge.object({
    kind: Ge.literal("grep"),
    id: Ge.string().min(1),
    pattern: Ge.string().min(1),
    path: Ge.string().optional(),
    glob: Ge.string().optional(),
    outputMode: Ge.enum(["content", "files_with_matches", "count"]).optional(),
    matches: Ge.array(Ge.object({
      file: Ge.string().min(1),
      lines: Ge.array(Ge.tuple([Ge.number().int().positive(), Ge.string()]))
    })),
    runMs: Ge.number().int().positive().optional()
  }), Ge.object({
    kind: Ge.literal("glob"),
    id: Ge.string().min(1),
    pattern: Ge.string().min(1),
    directory: Ge.string().optional(),
    files: Ge.array(Ge.string()),
    runMs: Ge.number().int().positive().optional()
  }), Ge.object({
    kind: Ge.literal("todos"),
    id: Ge.string().min(1),
    merge: Ge.boolean().optional(),
    todos: Ge.array(Ge.object({
      id: Ge.string().min(1),
      content: Ge.string().min(1),
      status: poI
    }))
  }), Ge.object({
    kind: Ge.literal("task"),
    id: Ge.string().min(1),
    description: Ge.string().min(1),
    prompt: Ge.string().min(1),
    text: wQe,
    durationMs: Ge.number().int().positive().optional(),
    runMs: Ge.number().int().positive().optional()
  }), Ge.object({
    kind: Ge.literal("mcp"),
    id: Ge.string().min(1),
    server: Ge.string().min(1),
    tool: Ge.string().min(1),
    args: Ge.record(Ge.string(), Ge.unknown()),
    result: wQe.optional(),
    error: Ge.string().optional(),
    runMs: Ge.number().int().positive().optional()
  }), Ge.object({
    kind: Ge.literal("webSearch"),
    id: Ge.string().min(1),
    query: Ge.string().min(1),
    references: Ge.array(Ge.object({
      title: Ge.string(),
      url: Ge.string().url(),
      chunk: Ge.string()
    })),
    runMs: Ge.number().int().positive().optional()
  })]),
  XGc = "## User",
  QGc = "## Assistant",
  foI = /^```tool\s*$/,
  goI = /^```\s*$/;
function Gsn(t, e) {
  return new Error(`streaming fixture line ${e}: ${t}`);
}
function voI(t) {
  return t.replace(/^\n+/, "").replace(/\n+$/, "");
}
function _oI(t, e) {
  let n;
  try {
    n = JSON.parse(t);
  } catch (r) {
    throw Gsn(`directive is not valid JSON: ${r instanceof Error ? r.message : String(r)}`, e);
  }
  const i = moI.safeParse(n);
  if (!i.success) {
    const r = i.error.issues[0],
      s = r?.path.join(".") ?? "";
    throw Gsn(`directive rejected${s ? ` at ${s}` : ""}: ${r?.message ?? "unknown"}`, e);
  }
  return i.data;
}
function boI(t) {
  const e = t.indexOf(XGc),
    n = t.indexOf(QGc, e);
  if (e < 0 || n < 0) throw Gsn(`fixture must carry ${XGc} and ${QGc} sections`, 1);
  const i = t.slice(e + XGc.length, n).trim(),
    r = t.slice(0, n).split(`
`).length,
    s = t.slice(n + QGc.length),
    o = [],
    a = new Set(),
    l = new Set();
  let c = [];
  const u = () => {
      const h = voI(c.join(`
`));
      c = [], h.length > 0 && o.push({
        kind: "text",
        text: h
      });
    },
    d = s.split(`
`);
  for (let h = 0; h < d.length; h += 1) {
    const p = d[h];
    if (!foI.test(p)) {
      c.push(p);
      continue;
    }
    const f = r + h,
      g = [];
    for (h += 1; h < d.length && !goI.test(d[h]);) g.push(d[h]), h += 1;
    if (h >= d.length) throw Gsn("unterminated ```tool fence", f);
    const _ = _oI(g.join(`
`), f);
    if (_.kind === "complete") {
      if (!a.delete(_.id)) throw Gsn(`complete refers to "${_.id}", which is not a running background tool call`, f);
    } else if (_.kind !== "thinking") {
      if (l.has(_.id)) throw Gsn(`duplicate tool call id "${_.id}"`, f);
      l.add(_.id), _.kind === "shell" && _.background && a.add(_.id);
    }
    u(), o.push({
      kind: "directive",
      directive: _
    });
  }
  if (u(), a.size > 0) throw Gsn(`background tool call(s) never completed: ${[...a].join(", ")}`, r + d.length);
  return {
    prompt: i,
    segments: o
  };
}
var yoI = "vs/workbench/contrib/composer/test/browser/fixtures/streaming",
  SoI = "tool-calls-gallery",
  RRb = class extends Error {
    constructor() {
      super("streaming fixture replay complete"), this.name = "StreamingFixtureReplayComplete";
    }
  },
  vKi = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.composerDataService = e, this.composerAgentService = n, this.composerUtilsService = i, this.glassActiveAgentService = r, this.agentRepositoryService = s, this._register(t.register("replayStreamingFixture", (o, a) => this.replay(o ?? SoI, a ?? {})));
    }
    resolveTarget(t) {
      const e = t.composerId === void 0 ? this.glassActiveAgentService.getActiveAgentId()?.trim() : void 0;
      if (e) {
        const r = this.agentRepositoryService.getAgent(e);
        if (r === void 0) throw new Error(`active agent "${e}" is not loaded; open it first`);
        const s = r.workspaceFactory.workspace.value;
        if (s === void 0) throw r.dispose(), new Error(`active agent "${e}" has no materialized workspace yet; open it and retry`);
        const o = s.instantiationService.invokeFunction(a => ({
          composerDataService: a.get(no),
          composerAgentService: a.get(s5),
          composerUtilsService: a.get(FM)
        }));
        return {
          handle: r.composerDataHandle,
          ...o,
          dispose: () => r.dispose()
        };
      }
      const n = t.composerId ?? this.composerDataService.selectedComposerId,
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
    async replay(t, e) {
      const n = `${yoI}/${t}.md`,
        i = await fetch(Gp.asBrowserUri(n).toString(!0));
      if (!i.ok) throw new Error(`fixture "${t}" not found at ${n} (${i.status}); fixtures ship with the test tree in dev builds`);
      const r = boI(await i.text()),
        s = {
          ...wRb,
          ...e.pacing
        },
        o = doI(r, s, `replay-${Date.now().toString(36)}-`),
        a = this.resolveTarget(e);
      try {
        const l = Date.now();
        return await this.stream(a, t, r.prompt, o), {
          fixture: t,
          composerId: a.handle.composerId,
          updates: o.length,
          scriptedMs: Math.round(hoI(o)),
          wallMs: Date.now() - l
        };
      } finally {
        a.dispose();
      }
    }
    async stream(t, e, n, i) {
      const {
        handle: r,
        composerDataService: s,
        composerAgentService: o,
        composerUtilsService: a
      } = t;
      await a.ensureCapabilitiesAreLoaded(r);
      const l = r.data.conversationActionManager === void 0 ? new jzt() : void 0;
      l !== void 0 && s.updateComposerData(r, {
        conversationActionManager: l
      }), PRb(s, r, qr.HUMAN, n), s.updateComposerDataSetStore(r, h => h("status", "generating"));
      let c = 0;
      const u = {
          async *[Symbol.asyncIterator]() {
            for (const h of i) c += 1, yield new aes({
              offsetKey: `fixture-offset-${c}`,
              interactionUpdate: h.update
            }), h.delayMs > 0 && (await pd(h.delayMs));
            throw new RRb();
          }
        },
        d = o.handleCloudAgentInteractionUpdates({
          ctx: Yp(),
          interactionUpdates: u,
          composerDataHandle: r,
          abortController: new AbortController(),
          createEmptyAiBubble: () => PRb(s, r, qr.AI, ""),
          bcId: `streaming-fixture-${e}`,
          composerId: r.composerId
        });
      try {
        for await (const h of d);
      } catch (h) {
        if (!(h instanceof RRb)) throw h;
      } finally {
        s.updateComposerDataSetStore(r, h => {
          h("status", "completed"), h("generatingBubbleIds", []);
        }), l !== void 0 && r.data.conversationActionManager === l && (Cke(l) && l.dispose(), s.updateComposerDataSetStore(r, h => h("conversationActionManager", void 0)));
      }
    }
  };
vKi.ID = "workbench.contrib.composer.streamingFixtureReplay", vKi = Ae([F(0, KB), F(1, no), F(2, s5), F(3, FM), F(4, Jp), F(5, oa)], vKi);
function PRb(t, e, n, i) {
  const r = {
    ...Q_(),
    type: n,
    text: i,
    richText: i,
    createdAt: new Date().toISOString()
  };
  return t.appendComposerBubbles(e, [r]), r.bubbleId;
}
vTt(), E(), Ve(), Ri(), Un(), kt(), Ja(), Fae(), wu(), er(), bs(), NKl(), jp(), If(), x$(), TZl(), FB(), Ims(), ME(), cI();