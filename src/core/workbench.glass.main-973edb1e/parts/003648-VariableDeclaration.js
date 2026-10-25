var Enu = Qn("utilityProcessWorkerWorkbenchService"),
  pJs = class extends at {
    constructor(t, e, n, i) {
      super(), this.windowId = t, this.workspaceIdentifier = e, this.logService = n, this.mainProcessService = i, this._utilityProcessWorkerService = void 0, this.restoredBarrier = new b8(), this.activeWorkers = new Set();
    }
    get utilityProcessWorkerService() {
      if (!this._utilityProcessWorkerService) {
        const t = this.mainProcessService.getChannel(BNI);
        this._utilityProcessWorkerService = EP.toService(t);
      }
      return this._utilityProcessWorkerService;
    }
    async createWorker(t) {
      this.logService.trace("Renderer->UtilityProcess#createWorker"), await Promise.race([this.restoredBarrier.wait(), pd(2e3)]);
      const e = xi(),
        n = "vscode:createUtilityProcessWorkerMessageChannelResult",
        i = qQe(void 0, n, e),
        r = this.utilityProcessWorkerService.createWorker({
          workspaceIdentifier: this.workspaceIdentifier,
          process: t,
          reply: {
            windowId: this.windowId,
            channel: n,
            nonce: e
          }
        }),
        s = new Pt();
      s.add(On(() => {
        this.logService.trace("Renderer->UtilityProcess#disposeWorker", t), this.utilityProcessWorkerService.disposeWorker({
          workspaceIdentifier: this.workspaceIdentifier,
          process: t,
          reply: {
            windowId: this.windowId
          }
        });
      }));
      const o = await i,
        a = s.add(new Ion(o, `window:${this.windowId},workspace:${this.workspaceIdentifier},module:${t.moduleId}`));
      this.logService.trace("Renderer->UtilityProcess#createWorkerChannel: connection established"), r.then(({
        reason: c
      }) => {
        c?.code === 0 ? this.logService.trace(`[UtilityProcessWorker]: terminated normally with code ${c.code}, signal: ${c.signal}`) : this.logService.error(`[UtilityProcessWorker]: terminated unexpectedly with code ${c?.code}, signal: ${c?.signal}`);
      });
      const l = {
        client: a,
        onDidTerminate: r,
        dispose: () => {
          s.dispose(), this.activeWorkers.delete(l);
        }
      };
      return this.activeWorkers.add(l), l;
    }
    notifyRestored() {
      this.restoredBarrier.isOpen() || this.restoredBarrier.open();
    }
    shutdownWorkers() {
      for (const t of Array.from(this.activeWorkers.values())) t.dispose();
      this.activeWorkers.clear();
    }
  };
pJs = Ae([F(2, Ni), F(3, XF)], pJs), E(), Un(), kt(), ur(), er(), Ri(), nu(), jPn(), id(), ds(), Gs(), hb(), Ja(), Xi(), rNg();
var q9b = Qn("onFirstStartupService"),
  Inu = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      this._storageService = t, this.configurationService = e, this.keybindingService = n, this.keybindingEditingService = i, this._reactiveStorageService = a, this._environmentService = l, this._instantiationService = c, this.clientLoggerService = u, this.logService = d;
      let h = !0;
      this.keybindingService.onDidUpdateKeybindings(() => {
        h && (h30(this.keybindingService, this.keybindingEditingService, this._storageService), h = !1);
      }), this.previousKeyChord = this.keybindingService.lookupKeybinding(BKs.ID), this.keybindingService.onDidUpdateKeybindings(() => {
        const p = this.keybindingService.getKeybindings().filter(f => f.command === BKs.ID)[0]?.resolvedKeybinding;
        try {
          if (!this.previousKeyChord || !p || p.getUserSettingsLabel() === this.previousKeyChord.getUserSettingsLabel() || !p.getUserSettingsLabel() || !this.previousKeyChord.getUserSettingsLabel()) return;
          const g = [];
          for (const _ of this.keybindingService.getKeybindings()) if (_.resolvedKeybinding && this.previousKeyChord.isProperPrefixOf(_.resolvedKeybinding) && _.command !== BKs.ID) {
            const b = _.resolvedKeybinding.replacePrefixAndGetUserSettingsLabel(this.previousKeyChord, p);
            b && g.push(this.keybindingEditingService.editKeybinding(_, b, _.when?.serialize()));
          }
          Promise.all(g).then(() => {
            this.logService.trace("updated keybindings");
          }).catch(_ => {
            this.logService.error(_);
          });
        } catch (f) {
          this.logService.error(f, "error updating keybindings");
        } finally {
          this.previousKeyChord = p;
        }
      });
    }
    activate() {
      if (this._storageService.getBoolean("workbench.services.onFirstStartupService.hasNotResetJetBrainsMonoFont", -1, !0) && La) {
        this._storageService.store("workbench.services.onFirstStartupService.hasNotResetJetBrainsMonoFont", !1, -1, 1);
        const n = this.configurationService.getValue("editor.fontFamily");
        n && n.includes("JetBrains Mono") && this.configurationService.updateValue("editor.fontFamily", void 0);
      }
      this._storageService.getBoolean("workbench.services.onFirstStartupService.isVeryFirstTime", -1, !0) && this._storageService.store("workbench.services.onFirstStartupService.isVeryFirstTime", !1, -1, 1);
    }
  };
Inu = Ae([F(0, yi), F(1, fi), F(2, Nl), F(3, VYt), F(4, nd), F(5, sr), F(6, $r), F(7, ia), F(8, oy), F(9, _n), F(10, kjn), F(11, Ni)], Inu), Cn(q9b, Inu, 0), E(), Ns(), fs(), Xi(), E(), qn(), Ns(), ho(), za(), Ri(), Rr(), fs(), E(), Lt();
var UNI = D(2076, null),
  jNI = D(2077, null),
  $NI = D(2078, null),
  xnu = {
    open: UNI,
    close: jNI,
    find: $NI
  };
E(), Rr();
async function HNI(t, e) {
  const n = [];
  return await z9b(t, n, e.logsHome, e.logsHome), n;
}
async function z9b(t, e, n, i) {
  const r = await t.resolve(n);
  for (const {
    resource: s,
    isDirectory: o
  } of r.children || []) if (o) await z9b(t, e, s, i);else {
    const a = (await t.readFile(s)).value.toString();
    if (a) {
      const l = hD(i, s);
      l && e.push({
        relativePath: l,
        contents: a
      });
    }
  }
}
Xi(), To(), sa(), jp(), xV(), Hl(), ao(), lf(), ds(), yX(), qps(), g1(), mI(), jB(), Hu(), jc(), E(), Hu(), Su(), oyt(), Dte(), nyt(), MBt(), fW(), qu();
function Rmt(t) {
  return new TextEncoder().encode(t);
}
function WNI(t) {
  const e = atob(t),
    n = new Uint8Array(e.length);
  for (let i = 0; i < e.length; i++) n[i] = e.charCodeAt(i);
  return n;
}
function GNI(t) {
  let e = 4294967295;
  for (let n = 0; n < t.length; n++) {
    e ^= t[n];
    for (let i = 0; i < 8; i++) {
      const r = -(e & 1);
      e = e >>> 1 ^ 3988292384 & r;
    }
  }
  return (e ^ 4294967295) >>> 0;
}
function Anu(t, e) {
  const n = new TextEncoder().encode(t),
    i = new Uint8Array(8 + e.length + 4),
    r = new DataView(i.buffer);
  r.setUint32(0, e.length), i.set(n, 4), i.set(e, 8);
  const s = new Uint8Array(n.length + e.length);
  return s.set(n, 0), s.set(e, n.length), r.setUint32(8 + e.length, GNI(s)), i;
}
function qNI(t) {
  let e = 1,
    n = 0;
  for (let i = 0; i < t.length; i++) e = (e + t[i]) % 65521, n = (n + e) % 65521;
  return (n << 16 | e) >>> 0;
}
function zNI(t, e, n) {
  const i = Math.max(1, Math.min(e, 512)),
    r = Math.max(1, Math.min(n, 512)),
    s = t * 37 & 255,
    o = t * 91 & 255,
    a = t * 17 & 255,
    l = 1 + i * 3,
    c = new Uint8Array(l * r);
  for (let P = 0; P < r; P++) {
    const M = P * l;
    c[M] = 0;
    for (let N = 0; N < i; N++) {
      const O = M + 1 + N * 3;
      c[O] = s + P & 255, c[O + 1] = o + N & 255, c[O + 2] = a + t & 255;
    }
  }
  const u = 65535,
    d = Math.max(1, Math.ceil(c.length / u)),
    h = new Uint8Array(2 + c.length + d * 5 + 4);
  h[0] = 120, h[1] = 1;
  let p = 0,
    f = 2;
  for (let P = 0; P < d; P++) {
    const M = Math.min(u, c.length - p),
      N = P === d - 1 ? 1 : 0;
    h[f++] = N, h[f++] = M & 255, h[f++] = M >> 8 & 255, h[f++] = ~M & 255, h[f++] = ~M >> 8 & 255, h.set(c.subarray(p, p + M), f), f += M, p += M;
  }
  const g = qNI(c);
  h[f++] = g >>> 24 & 255, h[f++] = g >>> 16 & 255, h[f++] = g >>> 8 & 255, h[f++] = g & 255;
  const _ = h.subarray(0, f),
    b = new Uint8Array(13),
    y = new DataView(b.buffer);
  y.setUint32(0, i), y.setUint32(4, r), b[8] = 8, b[9] = 2, b[10] = 0, b[11] = 0, b[12] = 0;
  const S = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    k = Anu("IHDR", b),
    w = Anu("IDAT", _),
    T = Anu("IEND", new Uint8Array()),
    I = new Uint8Array(S.length + k.length + w.length + T.length);
  let A = 0;
  return I.set(S, A), A += S.length, I.set(k, A), A += k.length, I.set(w, A), A += w.length, I.set(T, A), I;
}
function VNI(t) {
  const e = Array.from({
    length: 24
  }, (n, i) => `Synthetic attachment document seed=${t} line=${String(i).padStart(3, "0")}`);
  return new TextEncoder().encode(e.join(`
`));
}
function V$n(t) {
  return t.toBinary();
}
function V9b() {
  return {
    membershipsByManagerBcId: new Map(),
    conversationDataByBcId: new Map(),
    loadableOnlyBcIds: new Set(),
    workspaceFilesByBcId: new Map(),
    membershipHoldArmed: !1,
    parkedMembershipReleases: [],
    membershipParkWaiters: [],
    updateEventSinks: new Set(),
    updatesStreamCursor: 0
  };
}
var KNI = class {
  constructor(t, e = V9b()) {
    this.mockBackgroundComposers = t, this.backendState = e, this.personalEnvironments = [];
  }
  get mockConversationData() {
    return this.backendState.conversationDataByBcId;
  }
  setMockConversationData(t, e) {
    let n;
    "type" in e ? n = e : n = {
      type: "simple",
      messages: e.messages,
      workflowStatus: this.convertWorkflowStatus(e.workflowStatus)
    };
    const i = n.type === "simple" ? `simple: ${n.messages.length} messages` : n.type === "fixture" ? `fixture: ${n.interactionUpdates.length} updates` : "initialStateFixture";
    console.log(`[driver] MockBackgroundComposerClient.setMockConversationData called for bcId: ${t}, ${i}`), console.log("[driver] Current mockBackgroundComposers:", this.mockBackgroundComposers.map(r => r.bcId)), this.mockConversationData.set(t, n), console.log("[driver] mockConversationData keys after set:", Array.from(this.mockConversationData.keys()));
  }
  convertWorkflowStatus(t) {
    if (t !== void 0) {
      if (typeof t == "string") return t;
      switch (t) {
        case Oh.IDLE:
          return "idle";
        case Oh.RUNNING:
          return "running";
        case Oh.ERROR:
          return "error";
        default:
          return "idle";
      }
    }
  }
  workflowStatusToProto(t) {
    switch (t) {
      case "running":
        return Oh.RUNNING;
      case "error":
        return Oh.ERROR;
      case "idle":
      default:
        return Oh.IDLE;
    }
  }
  async getClient() {
    return this.getClientSync();
  }
  getClientSync() {
    const t = this,
      e = {
        get: (n, i) => {
          const r = String(i);
          if (r !== "then") return r === "streamConversation" ? (console.log("[driver] MockBackgroundComposerClient proxy: streamConversation property accessed"), (s, o) => (console.log("[driver] MockBackgroundComposerClient.streamConversation called with bcId:", s.bcId), console.log("[driver] MockBackgroundComposerClient.streamConversation self.mockConversationData.size:", t.mockConversationData.size), t.handleStreamConversation(s))) : r === "streamBackgroundComposerUpdates" ? (s, o) => (console.log("[driver] MockBackgroundComposerClient.streamBackgroundComposerUpdates called, resumeCursor:", s.resumeCursor), t.handleStreamBackgroundComposerUpdates(s, o)) : async (...s) => (console.log(`[driver] MockBackgroundComposerClient.${r} called with args:`, s), r === "getBackgroundComposerConversation" ? t.handleGetBackgroundComposerConversation(...s) : r === "getOptimizedDiffDetails" ? t.handleGetOptimizedDiffDetails(...s) : r === "getBackgroundComposerInfo" ? t.handleGetBackgroundComposerInfo(...s) : r === "listBackgroundComposers" ? t.handleListBackgroundComposers() : r === "listDetailedBackgroundComposers" ? t.handleListDetailedBackgroundComposers(...s) : r === "listWorkersForManager" ? t.handleListWorkersForManager(...s) : r === "listWorkspaceFiles" ? t.handleListWorkspaceFiles(...s) : r === "pauseBackgroundComposer" ? t.handlePauseBackgroundComposer(...s) : r === "listEnvironments" ? new UKa({
            environments: t.personalEnvironments
          }) : r === "setPersonalEnvironmentJson" ? t.handleSetPersonalEnvironmentJson(...s) : r === "startBackgroundComposerFromSnapshot" ? t.handleStartBackgroundComposerFromSnapshot(s[0]) : r === "getBackgroundComposerChangesHash" ? {
            hash: ""
          } : r === "markBackgroundComposerRead" ? {} : r === "attachBackgroundComposerLogs" ? (async function* () {})() : (console.warn(`[driver] unimplemented method MockBackgroundComposerClient.${r} called - returning empty response`), {}));
        }
      };
    return new Proxy({}, e);
  }
  findComposerByBcId(t) {
    return console.log(`[driver] findComposerByBcId: ${t}`), console.log("[driver] mockBackgroundComposers", this.mockBackgroundComposers), this.mockBackgroundComposers.find(e => e.bcId === t);
  }
  async handleGetBackgroundComposerConversation(t) {
    if (!this.findComposerByBcId(t.bcId)) throw new Error(`[driver] composer not found: ${t.bcId}`);
    return Promise.resolve(new NKa({
      conversation: []
    }));
  }
  async handleGetOptimizedDiffDetails(t) {
    if (!this.findComposerByBcId(t.bcId)) throw new Error(`[driver] composer not found: ${t.bcId}`);
    return Promise.resolve(new rCi({
      diff: new Oj({
        diffs: []
      }),
      submoduleDiffs: []
    }));
  }
  async handleGetBackgroundComposerInfo(t) {
    const e = this.findComposerByBcId(t.bcId);
    if (!e) throw new Error(`[driver] composer not found: ${t.bcId}`);
    const n = new szt({
      composer: e,
      status: e.status ?? Io.RUNNING,
      unread: e.isUnread ?? !1
    });
    return Promise.resolve(new AKa({
      composer: n
    }));
  }
  async handleStartBackgroundComposerFromSnapshot(t) {
    const e = new abe({
        bcId: t.bcId ?? `bc-${crypto.randomUUID()}`,
        createdAtMs: Date.now(),
        hasStartedVm: !0,
        name: t.name ?? "Mock Cloud Agent",
        repoUrl: t.repoUrl,
        status: Io.RUNNING,
        updatedAtMs: Date.now()
      }),
      n = this.mockBackgroundComposers.findIndex(i => i.bcId === e.bcId);
    return n >= 0 ? this.mockBackgroundComposers[n] = e : this.mockBackgroundComposers.push(e), {
      composer: e
    };
  }
  listedComposers() {
    return this.mockBackgroundComposers.filter(t => !this.backendState.loadableOnlyBcIds.has(t.bcId));
  }
  async handleListBackgroundComposers() {
    const t = this.listedComposers();
    return console.log(`[driver] handleListBackgroundComposers called, returning ${t.length} composers`), new lCi({
      composers: t
    });
  }
  async handleListWorkspaceFiles(t) {
    return new RKa({
      relativePaths: [...(this.backendState.workspaceFilesByBcId.get(t.bcId) ?? [])]
    });
  }
  async handleListWorkersForManager(t) {
    const e = this.backendState.membershipsByManagerBcId.get(t.managerBcId) ?? [],
      n = new HVa({
        memberships: e.map(i => new $Va({
          workerBcId: i.workerBcId,
          managerBcId: i.managerBcId,
          spawnKind: i.spawnKind ?? kqe.UNSPECIFIED,
          status: i.status ?? Io.UNSPECIFIED
        }))
      });
    return console.log(`[driver] handleListWorkersForManager for ${t.managerBcId}: ${n.memberships.length} memberships, holdArmed=${this.backendState.membershipHoldArmed}`), this.backendState.membershipHoldArmed && (this.backendState.membershipHoldArmed = !1, await new Promise(i => {
      this.backendState.parkedMembershipReleases.push(i);
      for (const r of this.backendState.membershipParkWaiters.splice(0)) r();
    })), n;
  }
  handleSetPersonalEnvironmentJson(t) {
    const e = this.personalEnvironments.length + 1,
      n = new OFe({
        id: BigInt(e),
        publicId: `mock-personal-environment-${e}`,
        name: "Personal environment",
        scope: iV.PERSONAL,
        environmentJson: t.environmentJson,
        repoConfig: t.repoConfig ?? new lJ({
          repos: []
        })
      });
    return this.personalEnvironments.push(n), new OKa({
      environment: n
    });
  }
  async handlePauseBackgroundComposer(t) {
    const e = this.findComposerByBcId(t.bcId);
    e !== void 0 && (e.status = Io.FINISHED, e.updatedAtMs = Date.now());
    for (const i of this.backendState.membershipsByManagerBcId.values()) for (const r of i) r.workerBcId === t.bcId && (r.status = Io.FINISHED);
    const n = new XJr({
      bcId: t.bcId,
      kind: nV.STATUS_CHANGED,
      workflowStatus: Oh.IDLE,
      updatedAtMs: BigInt(Date.now())
    });
    for (const i of [...this.backendState.updateEventSinks]) i(n);
    return console.log(`[driver] handlePauseBackgroundComposer parked ${t.bcId} FINISHED (streams notified: ${this.backendState.updateEventSinks.size})`), new sKa({});
  }
  async *handleStreamBackgroundComposerUpdates(t, e) {
    const n = this.backendState,
      i = [];
    let r;
    const s = l => {
      i.push(l), r?.();
    };
    n.updateEventSinks.add(s);
    const o = e?.signal,
      a = () => r?.();
    o?.addEventListener("abort", a);
    try {
      for (t.resumeCursor || (yield new QJr({
        response: {
          case: "snapshot",
          value: new qVa({
            list: new lCi({
              composers: this.listedComposers()
            }),
            resumeCursor: String(++n.updatesStreamCursor)
          })
        }
      })); o?.aborted !== !0;) {
        const l = i.shift();
        if (!l) {
          await new Promise(c => {
            r = c;
          }), r = void 0;
          continue;
        }
        yield new QJr({
          response: {
            case: "event",
            value: new zVa({
              event: l,
              resumeCursor: String(++n.updatesStreamCursor)
            })
          }
        });
      }
    } finally {
      o?.removeEventListener("abort", a), n.updateEventSinks.delete(s);
    }
  }
  async handleListDetailedBackgroundComposers(t) {
    const e = t.bcIds.length > 0 ? t.bcIds : t.bcId !== void 0 ? [t.bcId] : void 0,
      n = e === void 0 ? this.mockBackgroundComposers : this.mockBackgroundComposers.filter(i => e.includes(i.bcId));
    return new eKa({
      composers: n.map(i => new szt({
        composer: i,
        status: i.status ?? Io.RUNNING,
        unread: i.isUnread ?? !1
      }))
    });
  }
  async *handleStreamConversation(t) {
    console.log(`[driver] handleStreamConversation called for bcId: ${t.bcId}`), console.log("[driver] handleStreamConversation this.mockBackgroundComposers:", JSON.stringify(this.mockBackgroundComposers.map(o => ({
      bcId: o.bcId,
      name: o.name
    })))), console.log("[driver] handleStreamConversation this.mockConversationData.keys():", Array.from(this.mockConversationData.keys()));
    const e = this.findComposerByBcId(t.bcId);
    if (!e) throw console.error(`[driver] composer not found: ${t.bcId}`), console.error("[driver] Available composers:", this.mockBackgroundComposers.map(o => o.bcId)), new Error(`[driver] composer not found: ${t.bcId}`);
    const n = this.mockConversationData.get(t.bcId),
      i = n ? n.type === "simple" ? `simple: ${n.messages.length} messages` : n.type === "fixture" ? `fixture: ${n.interactionUpdates.length} updates` : "initialStateFixture" : "null";
    if (console.log(`[driver] conversationData for bcId ${t.bcId}: ${i}`), !n) {
      console.log(`[driver] No mock conversation data for bcId: ${t.bcId}, returning empty conversation`), e.status === Io.RUNNING && console.warn(`[driver] INCONSISTENT MOCK: streamConversation opened for RUNNING composer ${t.bcId} with no conversation data; replying IDLE demotes it to FINISHED. Seed setMockConversationData before setMockBackgroundComposers.`), yield new LFe({
        message: {
          case: "initialState",
          value: new uCi({
            blobId: Rmt("empty-state"),
            cloudAgentState: new Aqe({
              conversationState: new mg({
                turns: []
              })
            }),
            preFetchedBlobs: [],
            workflowStatus: Oh.IDLE
          })
        }
      }), console.log("[driver] Mock stream keeping connection open indefinitely..."), await new Promise(() => {});
      return;
    }
    const r = [],
      s = [];
    n.type === "simple" ? yield* this.handleStreamConversationFromSimple(n, r, s) : n.type === "fixture" ? yield* this.handleStreamConversationFromFixture(n, r, s) : yield* this.handleStreamConversationFromInitialStateFixture(n), await new Promise(() => {});
  }
  async *handleStreamConversationFromSimple(t, e, n) {
    let i = 0,
      r = null;
    const s = [];
    for (const c of t.messages) if (c.role === "user") {
      if (r) {
        const u = this.createTurnBlob(i, r, s, e);
        n.push(u), i++, s.length = 0;
      }
      r = c;
    } else c.role === "assistant" && s.push(c);
    if (r) {
      const c = this.createTurnBlob(i, r, s, e);
      n.push(c);
    }
    const o = new mg({
        turns: n
      }),
      a = new Aqe({
        conversationState: o
      }),
      l = new uCi({
        blobId: Rmt("mock-state-blob"),
        cloudAgentState: a,
        preFetchedBlobs: e,
        workflowStatus: this.workflowStatusToProto(t.workflowStatus)
      });
    yield new LFe({
      message: {
        case: "initialState",
        value: l
      }
    });
  }
  async *handleStreamConversationFromFixture(t, e, n) {
    let i = 0,
      r = 0,
      s = null;
    const o = [];
    let a = "",
      l = 0,
      c = "";
    for (const p of t.interactionUpdates) {
      const f = p.value;
      switch (p.case) {
        case "userMessageAppended":
          {
            if (s) {
              c && (o.push(new gW({
                message: {
                  case: "assistantMessage",
                  value: new hyt({
                    text: c
                  })
                }
              })), c = "");
              const _ = this.createTurnBlobFromProtos(i, s, o, e);
              n.push(_), i++, o.length = 0, r = 0;
            }
            const g = f.userMessage;
            s = new Qk({
              text: g.text,
              messageId: g.messageId,
              selectedContext: this.convertSelectedContext(g.selectedContext)
            });
            break;
          }
        case "thinkingDelta":
          a += f.text;
          break;
        case "thinkingCompleted":
          l = f.thinkingDurationMs, a && (o.push(new gW({
            message: {
              case: "thinkingMessage",
              value: new jTr({
                text: a,
                durationMs: l
              })
            }
          })), a = "", l = 0);
          break;
        case "textDelta":
          c += f.text;
          break;
        case "toolCallCompleted":
          {
            c && (o.push(new gW({
              message: {
                case: "assistantMessage",
                value: new hyt({
                  text: c
                })
              }
            })), c = "");
            const g = this.convertToolCallPayload(f.toolCall);
            o.push(new gW({
              message: {
                case: "toolCall",
                value: g
              }
            })), r++;
            break;
          }
        case "turnEnded":
          c && (o.push(new gW({
            message: {
              case: "assistantMessage",
              value: new hyt({
                text: c
              })
            }
          })), c = "");
          break;
      }
    }
    if (s) {
      c && o.push(new gW({
        message: {
          case: "assistantMessage",
          value: new hyt({
            text: c
          })
        }
      }));
      const p = this.createTurnBlobFromProtos(i, s, o, e);
      n.push(p);
    }
    const u = new mg({
        turns: n,
        subagentStates: this.convertSubagentStates(t.subagentStates),
        subagentRunsByParentToolCallId: this.convertSubagentRuns(t.subagentRuns),
        plans: Object.fromEntries(Object.entries(t.plans ?? {}).map(([p, f]) => [p, new HTr({
          id: p,
          path: f
        })]))
      }),
      d = new Aqe({
        conversationState: u
      }),
      h = new uCi({
        blobId: Rmt("mock-state-blob"),
        cloudAgentState: d,
        preFetchedBlobs: e,
        workflowStatus: this.workflowStatusToProto(t.workflowStatus)
      });
    yield new LFe({
      message: {
        case: "initialState",
        value: h
      }
    });
  }
  createTurnBlobFromProtos(t, e, n, i) {
    const r = Rmt(`user-message-${t}`);
    i.push(new rV({
      id: r,
      value: V$n(e)
    }));
    const s = [];
    for (let l = 0; l < n.length; l++) {
      const c = Rmt(`step-${t}-${l}`);
      i.push(new rV({
        id: c,
        value: V$n(n[l])
      })), s.push(c);
    }
    const o = Rmt(`turn-${t}`),
      a = new vW({
        turn: {
          case: "agentConversationTurn",
          value: new zBt({
            userMessage: r,
            steps: s
          })
        }
      });
    return i.push(new rV({
      id: o,
      value: V$n(a)
    })), o;
  }
  createTurnBlob(t, e, n, i) {
    const r = Rmt(`user-message-${t}`),
      s = new Qk({
        text: e.text,
        messageId: `mock-user-msg-${t}`
      });
    i.push(new rV({
      id: r,
      value: V$n(s)
    }));
    const o = [];
    for (let c = 0; c < n.length; c++) {
      const u = n[c],
        d = Rmt(`step-${t}-${c}`),
        h = new gW({
          message: {
            case: "assistantMessage",
            value: new hyt({
              text: u.text
            })
          }
        });
      i.push(new rV({
        id: d,
        value: V$n(h)
      })), o.push(d);
    }
    const a = Rmt(`turn-${t}`),
      l = new vW({
        turn: {
          case: "agentConversationTurn",
          value: new zBt({
            userMessage: r,
            steps: o
          })
        }
      });
    return i.push(new rV({
      id: a,
      value: V$n(l)
    })), a;
  }
  async *handleStreamConversationFromInitialStateFixture(t) {
    const e = LFe.fromJson(t.streamConversationResponseJson),
      n = e.message.case;
    n !== "initialState" && console.warn(`[driver] Expected initialState fixture, got StreamConversationResponse message case: ${n}`), yield e;
  }
  convertSubagentStates(t) {
    const e = {};
    if (!t) return e;
    for (const [n, i] of Object.entries(t)) e[n] = new VBt({
      cloudSubagent: i.cloudSubagentBcId ? new tHo({
        bcId: i.cloudSubagentBcId
      }) : void 0,
      firstClassBcId: i.firstClassBcId,
      subagentType: this.convertSubagentType(i.subagentType)
    });
    return e;
  }
  convertSubagentRuns(t) {
    const e = {};
    if (!t) return e;
    for (const [n, i] of Object.entries(t)) e[n] = new D$o({
      parentToolCallId: n,
      subagentId: i.subagentId,
      status: this.convertSubagentRunStatus(i.status),
      title: i.title
    });
    return e;
  }
  convertSubagentRunStatus(t) {
    switch (t) {
      case "running":
        return pP.RUNNING;
      case "backgrounded":
        return pP.BACKGROUNDED;
      case "success":
        return pP.SUCCESS;
      case "error":
        return pP.ERROR;
      case "aborted":
        return pP.ABORTED;
      default:
        return pP.UNSPECIFIED;
    }
  }
  convertSubagentType(t) {
    if (t) {
      if (t.startsWith("custom:")) return new wY({
        type: {
          case: "custom",
          value: new Qwr({
            name: t.slice(7)
          })
        }
      });
      switch (t) {
        case "explore":
          return new wY({
            type: {
              case: "explore",
              value: new Kwr()
            }
          });
        case "shell":
          return new wY({
            type: {
              case: "shell",
              value: new Ywr()
            }
          });
        case "debug":
          return new wY({
            type: {
              case: "debug",
              value: new Xwr()
            }
          });
        case "computerUse":
          return new wY({
            type: {
              case: "computerUse",
              value: new Vwr()
            }
          });
        default:
          return;
      }
    }
  }
  convertSelectedContext(t) {
    if (!t) return;
    const e = Array.isArray(t.selectedImages) ? t.selectedImages.map(i => this.convertSelectedImage(i)).filter(i => i !== void 0) : [],
      n = Array.isArray(t.selectedDocuments) ? t.selectedDocuments.map(i => this.convertSelectedDocument(i)).filter(i => i !== void 0) : [];
    if (!(e.length === 0 && n.length === 0)) return new Xse({
      selectedImages: e,
      selectedDocuments: n
    });
  }
  convertSelectedImage(t) {
    const e = t.uuid;
    if (typeof e != "string" || e.length === 0) return;
    const n = this.resolveFixtureBytes(t);
    if (!n || n.length === 0) return;
    const i = t.dimension;
    return new jBt({
      uuid: e,
      path: typeof t.path == "string" ? t.path : void 0,
      mimeType: typeof t.mimeType == "string" ? t.mimeType : "image/png",
      dimension: i ? new u$o({
        width: Number(i.width ?? 0),
        height: Number(i.height ?? 0)
      }) : void 0,
      dataOrBlobId: {
        case: "data",
        value: n
      }
    });
  }
  convertSelectedDocument(t) {
    const e = t.uuid;
    if (typeof e != "string" || e.length === 0) return;
    const n = this.resolveFixtureBytes(t);
    if (!(!n || n.length === 0)) return new Xgn({
      uuid: e,
      filename: typeof t.filename == "string" ? t.filename : `synthetic-${e}.txt`,
      mimeType: typeof t.mimeType == "string" ? t.mimeType : "text/plain",
      path: typeof t.path == "string" ? t.path : void 0,
      dataOrBlobId: {
        case: "data",
        value: n
      }
    });
  }
  resolveFixtureBytes(t) {
    if (typeof t.dataBase64 == "string" && t.dataBase64.length > 0) return WNI(t.dataBase64);
    if (t.data instanceof Uint8Array) return t.data;
    if (typeof t.syntheticPngSeed == "number") {
      const e = t.dimension;
      return zNI(t.syntheticPngSeed, Number(e?.width ?? 160), Number(e?.height ?? 120));
    }
    if (typeof t.syntheticTextSeed == "number") return VNI(t.syntheticTextSeed);
  }
  convertToolCallPayload(t) {
    const e = this.convertToolCallPayloadTool(t),
      n = t.toolCallId;
    return typeof n == "string" && n.length > 0 && (e.toolCallId = n), e;
  }
  convertToolCallPayloadTool(t) {
    if (t.taskToolCall) {
      const e = t.taskToolCall,
        n = e.args,
        i = e.result;
      return new Xm({
        tool: {
          case: "taskToolCall",
          value: new dyt({
            args: n ? new WBt({
              description: n.description,
              prompt: n.prompt,
              model: n.model,
              agentId: n.agentId,
              subagentType: this.convertSubagentType(n.subagentType)
            }) : void 0,
            result: i ? this.convertTaskResult(i) : void 0,
            cloudAgentBcId: e.cloudAgentBcId
          })
        }
      });
    }
    if (t.readToolCall) {
      const e = t.readToolCall,
        n = e.args,
        i = e.result;
      return new Xm({
        tool: {
          case: "readToolCall",
          value: new UAe({
            args: n ? new Ngn({
              path: n.path
            }) : void 0,
            result: i ? this.convertReadResult(i) : void 0
          })
        }
      });
    }
    if (t.editToolCall) {
      const e = t.editToolCall,
        n = e.args,
        i = e.result;
      return new Xm({
        tool: {
          case: "editToolCall",
          value: new Lte({
            args: n ? new Ltt({
              path: n.path,
              streamContent: n.streamContent
            }) : void 0,
            result: i ? this.convertEditResult(i) : void 0
          })
        }
      });
    }
    if (t.createPlanToolCall) {
      const e = t.createPlanToolCall,
        n = e.args,
        i = e.result;
      return new Xm({
        tool: {
          case: "createPlanToolCall",
          value: new LBt({
            args: n ? new OBt({
              name: n.name
            }) : void 0,
            result: i ? new syt({
              result: {
                case: "success",
                value: new bsi()
              },
              planUri: i.planUri
            }) : void 0
          })
        }
      });
    }
    return new Xm({});
  }
  convertTaskResult(t) {
    const e = t.success;
    if (e) return new Kke({
      result: {
        case: "success",
        value: new uyt({
          agentId: e.agentId,
          isBackground: e.isBackground,
          resultSuffix: e.resultSuffix
        })
      }
    });
    const n = t.error;
    return n ? new Kke({
      result: {
        case: "error",
        value: new Zsi({
          error: n.error
        })
      }
    }) : new Kke({});
  }
  convertReadResult(t) {
    const e = t.success;
    if (e) {
      const n = e.readRange;
      return new qke({
        result: {
          case: "success",
          value: new lsi({
            output: {
              case: "content",
              value: e.content
            },
            isEmpty: e.isEmpty,
            exceededLimit: e.exceededLimit,
            totalLines: e.totalLines,
            fileSize: e.fileSize,
            path: e.path,
            readRange: n ? {
              startLine: n.startLine,
              endLine: n.endLine
            } : void 0
          })
        }
      });
    }
    return new qke({});
  }
  convertEditResult(t) {
    const e = t.success;
    return e ? new dZ({
      result: {
        case: "success",
        value: new Ott({
          path: e.path,
          linesAdded: e.linesAdded,
          linesRemoved: e.linesRemoved,
          diffString: e.diffString,
          beforeFullFileContent: e.beforeFullFileContent,
          afterFullFileContent: e.afterFullFileContent,
          message: e.message
        })
      }
    }) : new dZ({});
  }
};
ME(), rp(), vT(), lTe(), Iie(), ul(), zd();