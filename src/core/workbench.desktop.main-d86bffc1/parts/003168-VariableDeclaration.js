var DYk = class {
  constructor(e, t = w$m()) {
    this.mockBackgroundComposers = e, this.backendState = t, this.personalEnvironments = [];
  }
  get mockConversationData() {
    return this.backendState.conversationDataByBcId;
  }
  setMockConversationData(e, t) {
    let n;
    "type" in t ? n = t : n = {
      type: "simple",
      messages: t.messages,
      workflowStatus: this.convertWorkflowStatus(t.workflowStatus)
    };
    const i = n.type === "simple" ? `simple: ${n.messages.length} messages` : n.type === "fixture" ? `fixture: ${n.interactionUpdates.length} updates` : "initialStateFixture";
    console.log(`[driver] MockBackgroundComposerClient.setMockConversationData called for bcId: ${e}, ${i}`), console.log("[driver] Current mockBackgroundComposers:", this.mockBackgroundComposers.map(r => r.bcId)), this.mockConversationData.set(e, n), console.log("[driver] mockConversationData keys after set:", Array.from(this.mockConversationData.keys()));
  }
  convertWorkflowStatus(e) {
    if (e !== void 0) {
      if (typeof e == "string") return e;
      switch (e) {
        case _d.IDLE:
          return "idle";
        case _d.RUNNING:
          return "running";
        case _d.ERROR:
          return "error";
        default:
          return "idle";
      }
    }
  }
  workflowStatusToProto(e) {
    switch (e) {
      case "running":
        return _d.RUNNING;
      case "error":
        return _d.ERROR;
      case "idle":
      default:
        return _d.IDLE;
    }
  }
  async getClient() {
    return this.getClientSync();
  }
  getClientSync() {
    const e = this,
      t = {
        get: (n, i) => {
          const r = String(i);
          if (r !== "then") return r === "streamConversation" ? (console.log("[driver] MockBackgroundComposerClient proxy: streamConversation property accessed"), (s, o) => (console.log("[driver] MockBackgroundComposerClient.streamConversation called with bcId:", s.bcId), console.log("[driver] MockBackgroundComposerClient.streamConversation self.mockConversationData.size:", e.mockConversationData.size), e.handleStreamConversation(s))) : r === "streamBackgroundComposerUpdates" ? (s, o) => (console.log("[driver] MockBackgroundComposerClient.streamBackgroundComposerUpdates called, resumeCursor:", s.resumeCursor), e.handleStreamBackgroundComposerUpdates(s, o)) : async (...s) => (console.log(`[driver] MockBackgroundComposerClient.${r} called with args:`, s), r === "getBackgroundComposerConversation" ? e.handleGetBackgroundComposerConversation(...s) : r === "getOptimizedDiffDetails" ? e.handleGetOptimizedDiffDetails(...s) : r === "getBackgroundComposerInfo" ? e.handleGetBackgroundComposerInfo(...s) : r === "listBackgroundComposers" ? e.handleListBackgroundComposers() : r === "listDetailedBackgroundComposers" ? e.handleListDetailedBackgroundComposers(...s) : r === "listWorkersForManager" ? e.handleListWorkersForManager(...s) : r === "listWorkspaceFiles" ? e.handleListWorkspaceFiles(...s) : r === "pauseBackgroundComposer" ? e.handlePauseBackgroundComposer(...s) : r === "listEnvironments" ? new who({
            environments: e.personalEnvironments
          }) : r === "setPersonalEnvironmentJson" ? e.handleSetPersonalEnvironmentJson(...s) : r === "startBackgroundComposerFromSnapshot" ? e.handleStartBackgroundComposerFromSnapshot(s[0]) : r === "getBackgroundComposerChangesHash" ? {
            hash: ""
          } : r === "markBackgroundComposerRead" ? {} : r === "attachBackgroundComposerLogs" ? (async function* () {})() : (console.warn(`[driver] unimplemented method MockBackgroundComposerClient.${r} called - returning empty response`), {}));
        }
      };
    return new Proxy({}, t);
  }
  findComposerByBcId(e) {
    return console.log(`[driver] findComposerByBcId: ${e}`), console.log("[driver] mockBackgroundComposers", this.mockBackgroundComposers), this.mockBackgroundComposers.find(t => t.bcId === e);
  }
  async handleGetBackgroundComposerConversation(e) {
    if (!this.findComposerByBcId(e.bcId)) throw new Error(`[driver] composer not found: ${e.bcId}`);
    return Promise.resolve(new bho({
      conversation: []
    }));
  }
  async handleGetOptimizedDiffDetails(e) {
    if (!this.findComposerByBcId(e.bcId)) throw new Error(`[driver] composer not found: ${e.bcId}`);
    return Promise.resolve(new $On({
      diff: new B5({
        diffs: []
      }),
      submoduleDiffs: []
    }));
  }
  async handleGetBackgroundComposerInfo(e) {
    const t = this.findComposerByBcId(e.bcId);
    if (!t) throw new Error(`[driver] composer not found: ${e.bcId}`);
    const n = new kCt({
      composer: t,
      status: t.status ?? yo.RUNNING,
      unread: t.isUnread ?? !1
    });
    return Promise.resolve(new fho({
      composer: n
    }));
  }
  async handleStartBackgroundComposerFromSnapshot(e) {
    const t = new Moe({
        bcId: e.bcId ?? `bc-${crypto.randomUUID()}`,
        createdAtMs: Date.now(),
        hasStartedVm: !0,
        name: e.name ?? "Mock Cloud Agent",
        repoUrl: e.repoUrl,
        status: yo.RUNNING,
        updatedAtMs: Date.now()
      }),
      n = this.mockBackgroundComposers.findIndex(i => i.bcId === t.bcId);
    return n >= 0 ? this.mockBackgroundComposers[n] = t : this.mockBackgroundComposers.push(t), {
      composer: t
    };
  }
  listedComposers() {
    return this.mockBackgroundComposers.filter(e => !this.backendState.loadableOnlyBcIds.has(e.bcId));
  }
  async handleListBackgroundComposers() {
    const e = this.listedComposers();
    return console.log(`[driver] handleListBackgroundComposers called, returning ${e.length} composers`), new WOn({
      composers: e
    });
  }
  async handleListWorkspaceFiles(e) {
    return new vho({
      relativePaths: [...(this.backendState.workspaceFilesByBcId.get(e.bcId) ?? [])]
    });
  }
  async handleListWorkersForManager(e) {
    const t = this.backendState.membershipsByManagerBcId.get(e.managerBcId) ?? [],
      n = new Mdo({
        memberships: t.map(i => new Rdo({
          workerBcId: i.workerBcId,
          managerBcId: i.managerBcId,
          spawnKind: i.spawnKind ?? DLe.UNSPECIFIED,
          status: i.status ?? yo.UNSPECIFIED
        }))
      });
    return console.log(`[driver] handleListWorkersForManager for ${e.managerBcId}: ${n.memberships.length} memberships, holdArmed=${this.backendState.membershipHoldArmed}`), this.backendState.membershipHoldArmed && (this.backendState.membershipHoldArmed = !1, await new Promise(i => {
      this.backendState.parkedMembershipReleases.push(i);
      for (const r of this.backendState.membershipParkWaiters.splice(0)) r();
    })), n;
  }
  handleSetPersonalEnvironmentJson(e) {
    const t = this.personalEnvironments.length + 1,
      n = new FLe({
        id: BigInt(t),
        publicId: `mock-personal-environment-${t}`,
        name: "Personal environment",
        scope: PLe.PERSONAL,
        environmentJson: e.environmentJson,
        repoConfig: e.repoConfig ?? new dZ({
          repos: []
        })
      });
    return this.personalEnvironments.push(n), new kho({
      environment: n
    });
  }
  async handlePauseBackgroundComposer(e) {
    const t = this.findComposerByBcId(e.bcId);
    t !== void 0 && (t.status = yo.FINISHED, t.updatedAtMs = Date.now());
    for (const i of this.backendState.membershipsByManagerBcId.values()) for (const r of i) r.workerBcId === e.bcId && (r.status = yo.FINISHED);
    const n = new Wqi({
      bcId: e.bcId,
      kind: v8.STATUS_CHANGED,
      workflowStatus: _d.IDLE,
      updatedAtMs: BigInt(Date.now())
    });
    for (const i of [...this.backendState.updateEventSinks]) i(n);
    return console.log(`[driver] handlePauseBackgroundComposer parked ${e.bcId} FINISHED (streams notified: ${this.backendState.updateEventSinks.size})`), new zdo({});
  }
  async *handleStreamBackgroundComposerUpdates(e, t) {
    const n = this.backendState,
      i = [];
    let r;
    const s = c => {
      i.push(c), r?.();
    };
    n.updateEventSinks.add(s);
    const o = t?.signal,
      a = () => r?.();
    o?.addEventListener("abort", a);
    try {
      for (e.resumeCursor || (yield new Gqi({
        response: {
          case: "snapshot",
          value: new Ldo({
            list: new WOn({
              composers: this.listedComposers()
            }),
            resumeCursor: String(++n.updatesStreamCursor)
          })
        }
      })); o?.aborted !== !0;) {
        const c = i.shift();
        if (!c) {
          await new Promise(l => {
            r = l;
          }), r = void 0;
          continue;
        }
        yield new Gqi({
          response: {
            case: "event",
            value: new Ndo({
              event: c,
              resumeCursor: String(++n.updatesStreamCursor)
            })
          }
        });
      }
    } finally {
      o?.removeEventListener("abort", a), n.updateEventSinks.delete(s);
    }
  }
  async handleListDetailedBackgroundComposers(e) {
    const t = e.bcIds.length > 0 ? e.bcIds : e.bcId !== void 0 ? [e.bcId] : void 0,
      n = t === void 0 ? this.mockBackgroundComposers : this.mockBackgroundComposers.filter(i => t.includes(i.bcId));
    return new Wdo({
      composers: n.map(i => new kCt({
        composer: i,
        status: i.status ?? yo.RUNNING,
        unread: i.isUnread ?? !1
      }))
    });
  }
  async *handleStreamConversation(e) {
    console.log(`[driver] handleStreamConversation called for bcId: ${e.bcId}`), console.log("[driver] handleStreamConversation this.mockBackgroundComposers:", JSON.stringify(this.mockBackgroundComposers.map(o => ({
      bcId: o.bcId,
      name: o.name
    })))), console.log("[driver] handleStreamConversation this.mockConversationData.keys():", Array.from(this.mockConversationData.keys()));
    const t = this.findComposerByBcId(e.bcId);
    if (!t) throw console.error(`[driver] composer not found: ${e.bcId}`), console.error("[driver] Available composers:", this.mockBackgroundComposers.map(o => o.bcId)), new Error(`[driver] composer not found: ${e.bcId}`);
    const n = this.mockConversationData.get(e.bcId),
      i = n ? n.type === "simple" ? `simple: ${n.messages.length} messages` : n.type === "fixture" ? `fixture: ${n.interactionUpdates.length} updates` : "initialStateFixture" : "null";
    if (console.log(`[driver] conversationData for bcId ${e.bcId}: ${i}`), !n) {
      console.log(`[driver] No mock conversation data for bcId: ${e.bcId}, returning empty conversation`), t.status === yo.RUNNING && console.warn(`[driver] INCONSISTENT MOCK: streamConversation opened for RUNNING composer ${e.bcId} with no conversation data; replying IDLE demotes it to FINISHED. Seed setMockConversationData before setMockBackgroundComposers.`), yield new mTe({
        message: {
          case: "initialState",
          value: new jOn({
            blobId: Kje("empty-state"),
            cloudAgentState: new BLe({
              conversationState: new ig({
                turns: []
              })
            }),
            preFetchedBlobs: [],
            workflowStatus: _d.IDLE
          })
        }
      }), console.log("[driver] Mock stream keeping connection open indefinitely..."), await new Promise(() => {});
      return;
    }
    const r = [],
      s = [];
    n.type === "simple" ? yield* this.handleStreamConversationFromSimple(n, r, s) : n.type === "fixture" ? yield* this.handleStreamConversationFromFixture(n, r, s) : yield* this.handleStreamConversationFromInitialStateFixture(n), await new Promise(() => {});
  }
  async *handleStreamConversationFromSimple(e, t, n) {
    let i = 0,
      r = null;
    const s = [];
    for (const l of e.messages) if (l.role === "user") {
      if (r) {
        const u = this.createTurnBlob(i, r, s, t);
        n.push(u), i++, s.length = 0;
      }
      r = l;
    } else l.role === "assistant" && s.push(l);
    if (r) {
      const l = this.createTurnBlob(i, r, s, t);
      n.push(l);
    }
    const o = new ig({
        turns: n
      }),
      a = new BLe({
        conversationState: o
      }),
      c = new jOn({
        blobId: Kje("mock-state-blob"),
        cloudAgentState: a,
        preFetchedBlobs: t,
        workflowStatus: this.workflowStatusToProto(e.workflowStatus)
      });
    yield new mTe({
      message: {
        case: "initialState",
        value: c
      }
    });
  }
  async *handleStreamConversationFromFixture(e, t, n) {
    let i = 0,
      r = 0,
      s = null;
    const o = [];
    let a = "",
      c = 0,
      l = "";
    for (const g of e.interactionUpdates) {
      const f = g.value;
      switch (g.case) {
        case "userMessageAppended":
          {
            if (s) {
              l && (o.push(new Pq({
                message: {
                  case: "assistantMessage",
                  value: new Bwt({
                    text: l
                  })
                }
              })), l = "");
              const b = this.createTurnBlobFromProtos(i, s, o, t);
              n.push(b), i++, o.length = 0, r = 0;
            }
            const v = f.userMessage;
            s = new o0({
              text: v.text,
              messageId: v.messageId,
              selectedContext: this.convertSelectedContext(v.selectedContext)
            });
            break;
          }
        case "thinkingDelta":
          a += f.text;
          break;
        case "thinkingCompleted":
          c = f.thinkingDurationMs, a && (o.push(new Pq({
            message: {
              case: "thinkingMessage",
              value: new Teo({
                text: a,
                durationMs: c
              })
            }
          })), a = "", c = 0);
          break;
        case "textDelta":
          l += f.text;
          break;
        case "toolCallCompleted":
          {
            l && (o.push(new Pq({
              message: {
                case: "assistantMessage",
                value: new Bwt({
                  text: l
                })
              }
            })), l = "");
            const v = this.convertToolCallPayload(f.toolCall);
            o.push(new Pq({
              message: {
                case: "toolCall",
                value: v
              }
            })), r++;
            break;
          }
        case "turnEnded":
          l && (o.push(new Pq({
            message: {
              case: "assistantMessage",
              value: new Bwt({
                text: l
              })
            }
          })), l = "");
          break;
      }
    }
    if (s) {
      l && o.push(new Pq({
        message: {
          case: "assistantMessage",
          value: new Bwt({
            text: l
          })
        }
      }));
      const g = this.createTurnBlobFromProtos(i, s, o, t);
      n.push(g);
    }
    const u = new ig({
        turns: n,
        subagentStates: this.convertSubagentStates(e.subagentStates),
        subagentRunsByParentToolCallId: this.convertSubagentRuns(e.subagentRuns),
        plans: Object.fromEntries(Object.entries(e.plans ?? {}).map(([g, f]) => [g, new UGi({
          id: g,
          path: f
        })]))
      }),
      h = new BLe({
        conversationState: u
      }),
      p = new jOn({
        blobId: Kje("mock-state-blob"),
        cloudAgentState: h,
        preFetchedBlobs: t,
        workflowStatus: this.workflowStatusToProto(e.workflowStatus)
      });
    yield new mTe({
      message: {
        case: "initialState",
        value: p
      }
    });
  }
  createTurnBlobFromProtos(e, t, n, i) {
    const r = Kje(`user-message-${e}`);
    i.push(new _8({
      id: r,
      value: jon(t)
    }));
    const s = [];
    for (let c = 0; c < n.length; c++) {
      const l = Kje(`step-${e}-${c}`);
      i.push(new _8({
        id: l,
        value: jon(n[c])
      })), s.push(l);
    }
    const o = Kje(`turn-${e}`),
      a = new LG({
        turn: {
          case: "agentConversationTurn",
          value: new o2n({
            userMessage: r,
            steps: s
          })
        }
      });
    return i.push(new _8({
      id: o,
      value: jon(a)
    })), o;
  }
  createTurnBlob(e, t, n, i) {
    const r = Kje(`user-message-${e}`),
      s = new o0({
        text: t.text,
        messageId: `mock-user-msg-${e}`
      });
    i.push(new _8({
      id: r,
      value: jon(s)
    }));
    const o = [];
    for (let l = 0; l < n.length; l++) {
      const u = n[l],
        h = Kje(`step-${e}-${l}`),
        p = new Pq({
          message: {
            case: "assistantMessage",
            value: new Bwt({
              text: u.text
            })
          }
        });
      i.push(new _8({
        id: h,
        value: jon(p)
      })), o.push(h);
    }
    const a = Kje(`turn-${e}`),
      c = new LG({
        turn: {
          case: "agentConversationTurn",
          value: new o2n({
            userMessage: r,
            steps: o
          })
        }
      });
    return i.push(new _8({
      id: a,
      value: jon(c)
    })), a;
  }
  async *handleStreamConversationFromInitialStateFixture(e) {
    const t = mTe.fromJson(e.streamConversationResponseJson),
      n = t.message.case;
    n !== "initialState" && console.warn(`[driver] Expected initialState fixture, got StreamConversationResponse message case: ${n}`), yield t;
  }
  convertSubagentStates(e) {
    const t = {};
    if (!e) return t;
    for (const [n, i] of Object.entries(e)) t[n] = new OGt({
      cloudSubagent: i.cloudSubagentBcId ? new Deo({
        bcId: i.cloudSubagentBcId
      }) : void 0,
      firstClassBcId: i.firstClassBcId,
      subagentType: this.convertSubagentType(i.subagentType)
    });
    return t;
  }
  convertSubagentRuns(e) {
    const t = {};
    if (!e) return t;
    for (const [n, i] of Object.entries(e)) t[n] = new leo({
      parentToolCallId: n,
      subagentId: i.subagentId,
      status: this.convertSubagentRunStatus(i.status),
      title: i.title
    });
    return t;
  }
  convertSubagentRunStatus(e) {
    switch (e) {
      case "running":
        return UI.RUNNING;
      case "backgrounded":
        return UI.BACKGROUNDED;
      case "success":
        return UI.SUCCESS;
      case "error":
        return UI.ERROR;
      case "aborted":
        return UI.ABORTED;
      default:
        return UI.UNSPECIFIED;
    }
  }
  convertSubagentType(e) {
    if (e) {
      if (e.startsWith("custom:")) return new K$({
        type: {
          case: "custom",
          value: new i8i({
            name: e.slice(7)
          })
        }
      });
      switch (e) {
        case "explore":
          return new K$({
            type: {
              case: "explore",
              value: new e8i()
            }
          });
        case "shell":
          return new K$({
            type: {
              case: "shell",
              value: new t8i()
            }
          });
        case "debug":
          return new K$({
            type: {
              case: "debug",
              value: new n8i()
            }
          });
        case "computerUse":
          return new K$({
            type: {
              case: "computerUse",
              value: new JUi()
            }
          });
        default:
          return;
      }
    }
  }
  convertSelectedContext(e) {
    if (!e) return;
    const t = Array.isArray(e.selectedImages) ? e.selectedImages.map(i => this.convertSelectedImage(i)).filter(i => i !== void 0) : [],
      n = Array.isArray(e.selectedDocuments) ? e.selectedDocuments.map(i => this.convertSelectedDocument(i)).filter(i => i !== void 0) : [];
    if (!(t.length === 0 && n.length === 0)) return new Ste({
      selectedImages: t,
      selectedDocuments: n
    });
  }
  convertSelectedImage(e) {
    const t = e.uuid;
    if (typeof t != "string" || t.length === 0) return;
    const n = this.resolveFixtureBytes(e);
    if (!n || n.length === 0) return;
    const i = e.dimension;
    return new Pwt({
      uuid: t,
      path: typeof e.path == "string" ? e.path : void 0,
      mimeType: typeof e.mimeType == "string" ? e.mimeType : "image/png",
      dimension: i ? new HJs({
        width: Number(i.width ?? 0),
        height: Number(i.height ?? 0)
      }) : void 0,
      dataOrBlobId: {
        case: "data",
        value: n
      }
    });
  }
  convertSelectedDocument(e) {
    const t = e.uuid;
    if (typeof t != "string" || t.length === 0) return;
    const n = this.resolveFixtureBytes(e);
    if (!(!n || n.length === 0)) return new xGt({
      uuid: t,
      filename: typeof e.filename == "string" ? e.filename : `synthetic-${t}.txt`,
      mimeType: typeof e.mimeType == "string" ? e.mimeType : "text/plain",
      path: typeof e.path == "string" ? e.path : void 0,
      dataOrBlobId: {
        case: "data",
        value: n
      }
    });
  }
  resolveFixtureBytes(e) {
    if (typeof e.dataBase64 == "string" && e.dataBase64.length > 0) return IYk(e.dataBase64);
    if (e.data instanceof Uint8Array) return e.data;
    if (typeof e.syntheticPngSeed == "number") {
      const t = e.dimension;
      return RYk(e.syntheticPngSeed, Number(t?.width ?? 160), Number(t?.height ?? 120));
    }
    if (typeof e.syntheticTextSeed == "number") return MYk(e.syntheticTextSeed);
  }
  convertToolCallPayload(e) {
    const t = this.convertToolCallPayloadTool(e),
      n = e.toolCallId;
    return typeof n == "string" && n.length > 0 && (t.toolCallId = n), t;
  }
  convertToolCallPayloadTool(e) {
    if (e.taskToolCall) {
      const t = e.taskToolCall,
        n = t.args,
        i = t.result;
      return new ng({
        tool: {
          case: "taskToolCall",
          value: new mtt({
            args: n ? new Nwt({
              description: n.description,
              prompt: n.prompt,
              model: n.model,
              agentId: n.agentId,
              subagentType: this.convertSubagentType(n.subagentType)
            }) : void 0,
            result: i ? this.convertTaskResult(i) : void 0,
            cloudAgentBcId: t.cloudAgentBcId
          })
        }
      });
    }
    if (e.readToolCall) {
      const t = e.readToolCall,
        n = t.args,
        i = t.result;
      return new ng({
        tool: {
          case: "readToolCall",
          value: new _Le({
            args: n ? new mNn({
              path: n.path
            }) : void 0,
            result: i ? this.convertReadResult(i) : void 0
          })
        }
      });
    }
    if (e.editToolCall) {
      const t = e.editToolCall,
        n = t.args,
        i = t.result;
      return new ng({
        tool: {
          case: "editToolCall",
          value: new woe({
            args: n ? new Twt({
              path: n.path,
              streamContent: n.streamContent
            }) : void 0,
            result: i ? this.convertEditResult(i) : void 0
          })
        }
      });
    }
    if (e.createPlanToolCall) {
      const t = e.createPlanToolCall,
        n = t.args,
        i = t.result;
      return new ng({
        tool: {
          case: "createPlanToolCall",
          value: new _Gt({
            args: n ? new bGt({
              name: n.name
            }) : void 0,
            result: i ? new ltt({
              result: {
                case: "success",
                value: new TNn()
              },
              planUri: i.planUri
            }) : void 0
          })
        }
      });
    }
    return new ng({});
  }
  convertTaskResult(e) {
    const t = e.success;
    if (t) return new fhe({
      result: {
        case: "success",
        value: new ptt({
          agentId: t.agentId,
          isBackground: t.isBackground,
          resultSuffix: t.resultSuffix
        })
      }
    });
    const n = e.error;
    return n ? new fhe({
      result: {
        case: "error",
        value: new i2n({
          error: n.error
        })
      }
    }) : new fhe({});
  }
  convertReadResult(e) {
    const t = e.success;
    if (t) {
      const n = t.readRange;
      return new eTe({
        result: {
          case: "success",
          value: new zWi({
            output: {
              case: "content",
              value: t.content
            },
            isEmpty: t.isEmpty,
            exceededLimit: t.exceededLimit,
            totalLines: t.totalLines,
            fileSize: t.fileSize,
            path: t.path,
            readRange: n ? {
              startLine: n.startLine,
              endLine: n.endLine
            } : void 0
          })
        }
      });
    }
    return new eTe({});
  }
  convertEditResult(e) {
    const t = e.success;
    return t ? new mhe({
      result: {
        case: "success",
        value: new fGt({
          path: t.path,
          linesAdded: t.linesAdded,
          linesRemoved: t.linesRemoved,
          diffString: t.diffString,
          beforeFullFileContent: t.beforeFullFileContent,
          afterFullFileContent: t.afterFullFileContent,
          message: t.message
        })
      }
    }) : new mhe({});
  }
};
DA(), Tp(), wz(), bye(), dye(), N_(), Yw();