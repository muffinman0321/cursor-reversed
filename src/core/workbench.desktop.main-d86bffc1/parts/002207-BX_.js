function BX_({
  isEnabled: e,
  begin: t,
  readThrown: n,
  open: i = smp,
  ...r
}) {
  let s;
  const o = new Vpp({
    ...r,
    begin: () => {
      if (!e()) return {
        kind: "refused",
        failure: Ehp
      };
      const a = new AbortController(),
        c = t(a.signal);
      if (c.kind === "refused") return a.abort(), c;
      const l = {
        session: void 0
      };
      return s = l, {
        kind: "begun",
        host: {
          ...c.host,
          open: u => (l.session = i({
            ...u,
            signal: a.signal
          }), l.session),
          chimeDisconnect: omp,
          end: () => {
            c.host.end?.(), a.abort(), s === l && (s = void 0);
          }
        }
      };
    },
    words: Chp,
    failure: a => yY_(a, n),
    mintFault: a => WK_(n(a).mintRefusal),
    mintIsFinal: a => bY_(n(a)),
    lines: Thp,
    clock: Chr
  });
  return {
    controller: o,
    lineAudio: () => o.state.phase === "live" ? s?.session?.lineAudio() : void 0
  };
}
var vmp,
  UX_ = W({
    "controller.ts"() {
      "use strict";

      I(), rIe(), TX_(), Thr(), dhr(), vmp = "realtime_voice_steer_kill_switch";
    }
  }),
  Ehr = W({
    "client.ts"() {
      I(), RY_(), UX_();
    }
  });
function m7o(e, t) {
  if (e.length === 0) return Promise.resolve(!1);
  const n = [];
  let i = !1;
  for (const r of e) {
    if (r === !0) return Promise.resolve(!0);
    e_n(r) && n.push(r.then(s => {
      s && (i = !0);
    }, s => {
      t(s), i = !0;
    }));
  }
  return Lm.settled(n).then(() => i);
}
var g7o = W({
  "lifecycle.js"() {
    "use strict";

    I(), gn();
  }
});
function $X_(e) {
  return `code/LifecyclePhase/${t_o(e)}`;
}
function HX_(e, t) {
  return `perf: lifecycle ${t_o(e)} -> ${t_o(t)}`;
}
var wHe,
  _mp = W({
    "lifecycleService.js"() {
      "use strict";

      I(), Ct(), gn(), we(), Nd(), Xn(), Sx(), Vn(), wHe = class extends Ee {
        constructor(e, t) {
          super(), this.logService = e, this.storageService = t, this._onBeforeShutdown = this._register(new be()), this.onBeforeShutdown = this._onBeforeShutdown.event, this._onWillShutdown = this._register(new be()), this.onWillShutdown = this._onWillShutdown.event, this._onDidShutdown = this._register(new be()), this.onDidShutdown = this._onDidShutdown.event, this._onBeforeShutdownError = this._register(new be()), this.onBeforeShutdownError = this._onBeforeShutdownError.event, this._onShutdownVeto = this._register(new be()), this.onShutdownVeto = this._onShutdownVeto.event, this._phase = 1, this._willShutdown = !1, this.phaseWhen = new Map(), this._phaseStartMarks = new Map([[1, "code/willStartWorkbench"]]), this._startupKind = this.resolveStartupKind(), this._register(this.storageService.onWillSaveState(n => {
            n.reason === TY.SHUTDOWN && this.storageService.store(wHe.LAST_SHUTDOWN_REASON_KEY, this.shutdownReason, 1, 1);
          }));
        }
        get startupKind() {
          return this._startupKind;
        }
        get phase() {
          return this._phase;
        }
        get willShutdown() {
          return this._willShutdown;
        }
        resolveStartupKind() {
          const e = this.doResolveStartupKind() ?? 1;
          return this.logService.trace(`[lifecycle] starting up (startup kind: ${e})`), e;
        }
        doResolveStartupKind() {
          const e = this.storageService.getNumber(wHe.LAST_SHUTDOWN_REASON_KEY, 1);
          this.storageService.remove(wHe.LAST_SHUTDOWN_REASON_KEY, 1);
          let t;
          switch (e) {
            case 3:
              t = 3;
              break;
            case 4:
              t = 4;
              break;
          }
          return t;
        }
        set phase(e) {
          if (e < this.phase) throw new Error("Lifecycle cannot go backwards");
          if (this._phase === e) return;
          const t = this._phase;
          this.logService.trace(`lifecycle: phase changed (value: ${e})`), this._phase = e;
          const n = $X_(e);
          Vl(n);
          const i = this._phaseStartMarks.get(t);
          i !== void 0 && vos(HX_(t, e), i, n, {
            track: "Lifecycle",
            trackGroup: _jc,
            color: "secondary"
          }), this._phaseStartMarks.set(e, n);
          const r = this.phaseWhen.get(this._phase);
          r && (r.open(), this.phaseWhen.delete(this._phase));
        }
        async when(e) {
          if (e <= this._phase) return;
          let t = this.phaseWhen.get(e);
          t || (t = new L3(), this.phaseWhen.set(e, t)), await t.wait();
        }
      }, wHe.LAST_SHUTDOWN_REASON_KEY = "lifecyle.lastShutdownReason", wHe = re([C(0, Gn), C(1, _n)], wHe);
    }
  }),
  hne,
  Ihr = W({
    "workspaceLifecycleService.js"() {
      "use strict";

      I(), gn(), Lr(), GS(), we(), Xn(), g7o(), Vn(), Nd(), _mp(), hne = class extends wHe {
        constructor(e, t) {
          super(e, t), this.didShutdown = !1, this.processesStarted = !1, this.processesStopped = !1, this.processParticipants = new Map();
        }
        registerProcessParticipant(e) {
          return this.processParticipants.has(e.id) ? (this.logService.warn(`[lifecycle]: Duplicate process participant ignored (id: ${e.id})`), en(() => {})) : (this.processParticipants.set(e.id, e), this.processStopPromise ? this.stopParticipant(e, this.shutdownReason ?? 1) : this.processesStarted ? this.startParticipant(e) : this.processStartPromise && this.processStartPromise.finally(() => this.startParticipant(e)), en(() => {
            this.processParticipants.delete(e.id);
          }));
        }
        async startProcesses() {
          if (this.processStartPromise) return this.processStartPromise;
          if (this.processStopPromise || this.didShutdown) {
            this.logService.warn("[lifecycle]: startProcesses called after shutdown began");
            return;
          }
          const e = this.getOrderedParticipants(!1);
          return this.processStartPromise = (async () => {
            for (const t of e) await this.startParticipant(t);
          })().finally(() => {
            this.processesStarted = !0;
          }), this.processStartPromise;
        }
        async stopProcesses(e) {
          return this.processStopPromise ? this.processStopPromise : (this.shutdownReason = e, this.processStopPromise = (async () => {
            const t = this.getOrderedParticipants(!0);
            for (const n of t) await this.stopParticipant(n, e);
          })().finally(() => {
            this.processesStopped = !0;
          }), this.processStopPromise);
        }
        async requestShutdown(e, t) {
          return this.didShutdown ? !0 : (this.shutdownContext = t?.context, (await this.prepareShutdown(e)) ? (this.shutdownContext = void 0, !1) : (await this.stopProcesses(e), await this.completeShutdown(e), !0));
        }
        async prepareShutdown(e) {
          return this.didShutdown ? !1 : (this.pendingBeforeShutdown || (this.shutdownReason = e, this.pendingBeforeShutdown = this.handleBeforeShutdown(e).then(t => (t && this._onShutdownVeto.fire(), t)).finally(() => {
            this.pendingBeforeShutdown = void 0;
          })), this.pendingBeforeShutdown);
        }
        async completeShutdown(e) {
          if (!this.didShutdown) return this.pendingWillShutdown || (this.shutdownReason = e, this.pendingWillShutdown = this.handleWillShutdown(e).finally(() => {
            this.didShutdown || (this.didShutdown = !0, this._onDidShutdown.fire()), this.pendingWillShutdown = void 0;
          })), this.pendingWillShutdown;
        }
        async shutdown() {
          await this.requestShutdown(1);
        }
        async handleBeforeShutdown(e) {
          const t = [],
            n = new Set();
          let i, r;
          this._onBeforeShutdown.fire({
            reason: e,
            context: this.shutdownContext,
            veto: (o, a) => {
              t.push(o), o === !0 ? this.logService.info(`[lifecycle]: Shutdown was prevented (id: ${a})`) : o instanceof Promise && (n.add(a), o.then(c => {
                c === !0 && this.logService.info(`[lifecycle]: Shutdown was prevented (id: ${a})`);
              }).finally(() => n.delete(a)));
            },
            finalVeto: (o, a) => {
              if (!i) i = o, r = a;else throw new Error(`[lifecycle]: Final veto is already defined (id: ${a})`);
            }
          });
          const s = nl(() => {
            this.logService.warn(`[lifecycle] onBeforeShutdown is taking a long time, pending operations: ${Array.from(n).join(", ")}`);
          }, hne.BEFORE_SHUTDOWN_WARNING_DELAY);
          try {
            let o = await m7o(t, a => this.handleBeforeShutdownError(a, e));
            if (o) return o;
            if (i) try {
              n.add(r), o = await i(), o && this.logService.info(`[lifecycle]: Shutdown was prevented by final veto (id: ${r})`);
            } catch (a) {
              o = !0, this.handleBeforeShutdownError(a, e);
            }
            return o;
          } finally {
            s.dispose();
          }
        }
        handleBeforeShutdownError(e, t) {
          this.logService.error(`[lifecycle]: Error during before-shutdown phase (error: ${Rg(e)})`), this._onBeforeShutdownError.fire({
            reason: t,
            error: e
          });
        }
        async handleWillShutdown(e) {
          this._willShutdown = !0;
          const t = [],
            n = [],
            i = new Set(),
            r = new So();
          this._onWillShutdown.fire({
            reason: e,
            context: this.shutdownContext,
            token: r.token,
            joiners: () => Array.from(i.values()),
            join(o, a) {
              if (i.add(a), a.order === g3n.Last) {
                const c = typeof o == "function" ? o : () => o;
                n.push(() => c().finally(() => i.delete(a)));
              } else {
                const c = typeof o == "function" ? o() : o;
                c.finally(() => i.delete(a)), t.push(c);
              }
            },
            force: () => {
              r.dispose(!0);
            }
          });
          const s = nl(() => {
            this.logService.warn(`[lifecycle] onWillShutdown is taking a long time, pending operations: ${Array.from(i).map(o => o.id).join(", ")}`);
          }, hne.WILL_SHUTDOWN_WARNING_DELAY);
          try {
            await Pk(Lm.settled(t), r.token);
          } catch (o) {
            this.logService.error(`[lifecycle]: Error during will-shutdown phase in default joiners (error: ${Rg(o)})`);
          }
          try {
            await Pk(Lm.settled(n.map(o => o())), r.token);
          } catch (o) {
            this.logService.error(`[lifecycle]: Error during will-shutdown phase in last joiners (error: ${Rg(o)})`);
          }
          s.dispose();
        }
        getDiagnosticState() {
          return {
            processesStarted: this.processesStarted,
            processesStopped: this.processesStopped,
            didShutdown: this.didShutdown,
            isStarting: !!this.processStartPromise && !this.processesStarted,
            isStopping: !!this.processStopPromise && !this.processesStopped,
            processParticipants: Array.from(this.processParticipants.keys())
          };
        }
        getOrderedParticipants(e) {
          const t = Array.from(this.processParticipants.values()).sort((n, i) => (n.order ?? 1) - (i.order ?? 1));
          return e ? t.reverse() : t;
        }
        async startParticipant(e) {
          if (this.processStopPromise || this.processesStopped) return;
          const t = Date.now();
          try {
            if (!(await op(Promise.resolve(e.start()).then(() => !0), hne.PROCESS_START_TIMEOUT))) throw new Error(`Process start timed out (id: ${e.id})`);
            this.logService.info(`[lifecycle]: Process participant started (id: ${e.id}, ms: ${Date.now() - t})`);
          } catch (n) {
            this.logService.error(`[lifecycle]: Process participant start failed (id: ${e.id}, ms: ${Date.now() - t})`, n);
          }
        }
        async stopParticipant(e, t) {
          const n = Date.now(),
            i = this.shutdownContext ? `, context: ${this.shutdownContext}` : "";
          try {
            if (!(await op(Promise.resolve(e.stop(t, this.shutdownContext)).then(() => !0), hne.PROCESS_STOP_TIMEOUT))) throw new Error(`Process stop timed out (id: ${e.id})`);
            this.logService.info(`[lifecycle]: Process participant stopped (id: ${e.id}, ms: ${Date.now() - n}, reason: ${t}${i})`);
          } catch (r) {
            this.logService.error(`[lifecycle]: Process participant stop failed (id: ${e.id}, ms: ${Date.now() - n}, reason: ${t}${i})`, r);
          }
        }
      }, hne.BEFORE_SHUTDOWN_WARNING_DELAY = 5e3, hne.WILL_SHUTDOWN_WARNING_DELAY = 800, hne.PROCESS_START_TIMEOUT = 15e3, hne.PROCESS_STOP_TIMEOUT = 15e3, hne = re([C(0, Gn), C(1, _n)], hne);
    }
  });
function bmp(e) {
  return idp({
    speed: ph(e, "voiceModeSpeed"),
    language: ph(e, "voiceModeLanguage")
  });
}
function WX_(e, {
  current: t,
  next: n
}) {
  const {
    speed: i,
    language: r
  } = BK_({
    current: t,
    next: n
  });
  i !== void 0 && Lv(e, "voiceModeSpeed", i), r !== void 0 && Lv(e, "voiceModeLanguage", r);
}
function GX_(e, t) {
  const n = It.filter(e.onDidChangeValue(-1, void 0, t), i => f7o.has(i.key), t);
  return It.map(n, () => bmp(e), t);
}
function jX_(e) {
  return {
    voiceModeSpeed: ph(e, "voiceModeSpeed"),
    voiceModeLanguage: ph(e, "voiceModeLanguage"),
    voiceModeInputDeviceId: ph(e, "voiceModeInputDeviceId")
  };
}
function VX_(e, t) {
  return It.signal(It.filter(e.onDidChangeValue(-1, void 0, t), n => f7o.has(n.key), t));
}
var M7n,
  f7o,
  v7o = W({
    "realtimeVoiceSettings.js"() {
      "use strict";

      I(), rIe(), Ct(), sd(), M7n = "[RealtimeVoice]", f7o = new Set([cNn("voiceModeSpeed"), cNn("voiceModeLanguage"), cNn("voiceModeInputDeviceId")]);
    }
  }),
  ymp,
  _7o,
  b7o,
  y7o = W({
    "realtimeVoiceAgents.js"() {
      "use strict";

      I(), nt(), N_(), wz(), ymp = {
        skipClearInput: !0,
        skipFocusAfterSubmission: !0,
        _internalPreserveDraft: !0
      }, _7o = Zu("realtimeVoiceAgents"), b7o = class {
        constructor(e, t) {
          this.agentRepository = e, this.surface = "glass", this.onDidEndCloudTurn = t.onDidEndCloudAgentTurn;
        }
        acquire(e) {
          const t = this.peekAgent(e);
          return t !== void 0 ? Promise.resolve(t) : this.agentRepository.loadAgent(e);
        }
        hasPendingCloudApproval(e) {
          return this.agentRepository.getPendingCloudAgentApprovals(e).length > 0;
        }
        peekAgent(e) {
          return this.agentRepository.getAgent(e);
        }
      }, b7o = re([C(0, $f), C(1, kz)], b7o);
    }
  }),
  Smp,
  qX_ = W({
    "realtimeVoiceDraftAgent.js"() {
      "use strict";

      I(), Ct(), Smp = class {
        constructor(e, t, n) {
          this.send = t, this.host = n, this.disposed = !1, this.swapping = Promise.resolve(), this.replaced = new be(), this.onDidReplace = this.replaced.event, this.callEnded = new AbortController(), this.current = e;
        }
        get header() {
          return this.current.header;
        }
        get composerDataHandle() {
          return this.current.composerDataHandle;
        }
        get backgroundComposerData() {
          return this.current.backgroundComposerData;
        }
        get workspaceFactory() {
          return this.current.workspaceFactory;
        }
        get connected() {
          return this.current.connected;
        }
        get isDisposed() {
          return this.disposed || this.current.isDisposed;
        }
        ensureConversationBodies(e) {
          return this.current.ensureConversationBodies(e);
        }
        async submitMessage(e, t) {
          if (await this.creating, this.current.header.source !== "draft") return this.current.submitMessage(e, t);
          let n = () => {};
          const i = new Promise(s => {
            n = s;
          });
          this.creating = i;
          const r = this.onDidReplace(() => n());
          try {
            if ((await this.send(e, {
              forceBubbleId: t.forceBubbleId,
              callEnded: this.callEnded.signal
            }).finally(() => this.swapping)) === void 0) throw new Error("the draft did not start an agent");
          } finally {
            r.dispose(), n(), this.creating === i && (this.creating = void 0);
          }
        }
        follow({
          fromAgentId: e,
          toAgentId: t
        }) {
          return this.swapping = this.swapping.then(() => this.current.header.id === e ? this.swapTo(t) : void 0).catch(() => {}), this.swapping;
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.callEnded.abort(), this.current.dispose(), this.replaced.dispose());
        }
        async swapTo(e) {
          const t = await this.host.acquire(e);
          if (t === void 0) return;
          if (this.disposed) {
            t.dispose();
            return;
          }
          const n = this.current;
          this.current = t, n.dispose(), this.replaced.fire();
        }
      };
    }
  });
function zX_(e, t) {
  return t.some(n => !e.has(n.bubbleId) && n.grouping?.isSteer === !0);
}
var KX_ = W({
  "firstSteerNotice.js"() {
    "use strict";

    I(), zo(), Ct(), we(), ut(), tr();
  }
});
function YX_(e) {
  return new YOn({
    callId: e.callId,
    anchorLineId: e.anchor?.lineId ?? "",
    ...(e.anchor?.serverLineId === void 0 ? {} : {
      anchorServerLineId: e.anchor.serverLineId
    }),
    startedAtMs: BigInt(e.startedAtMs),
    ...(e.connectedAtMs === void 0 ? {} : {
      connectedAtMs: BigInt(e.connectedAtMs)
    }),
    ...(e.endedAtMs === void 0 ? {} : {
      endedAtMs: BigInt(e.endedAtMs)
    }),
    turns: e.turns.map(JX_),
    userTurnCount: e.turns.filter(t => t.speaker === "user").length,
    assistantTurnCount: e.turns.filter(t => t.speaker === "assistant").length
  });
}
function XX_(e, t, n) {
  const i = Number(t.startedAtMs),
    r = t.connectedAtMs === void 0 ? void 0 : Number(t.connectedAtMs),
    s = t.endedAtMs === void 0 ? void 0 : Number(t.endedAtMs),
    o = t.turns.flatMap(eZ_);
  return {
    callId: t.callId,
    agentId: e,
    anchor: t.anchorServerLineId === void 0 || t.anchorServerLineId === "" ? void 0 : {
      lineId: t.anchorLineId || t.anchorServerLineId,
      serverLineId: t.anchorServerLineId
    },
    startedAtMs: i,
    ...(r === void 0 ? {} : {
      connectedAtMs: r
    }),
    ...(s === void 0 ? {} : {
      endedAtMs: s
    }),
    lastHeardAtMs: s ?? QX_(t),
    turns: o.length === 0 && n !== void 0 ? n.turns : o
  };
}
function kmp(e, t) {
  return Im(t.agentId) && t.connectedAtMs !== void 0 && t.endedAtMs === void 0 && e.get(xhr(t), -1) === void 0;
}
function wmp(e, t) {
  return kmp(e, t) ? Kup(t) : Kdr(t);
}
function ZX_(e, t, n, i) {
  return kmp(e, t) ? MK_(t, i) : RK_({
    record: t,
    live: n,
    nowMs: i
  });
}
function QX_(e) {
  return Number(e.lastHeardAtMs ?? e.connectedAtMs ?? e.startedAtMs);
}
function JX_(e) {
  return new rpo({
    speaker: e.speaker === "user" ? TCt.USER : TCt.ASSISTANT,
    text: e.text,
    itemId: e.itemId
  });
}
function eZ_(e) {
  switch (e.speaker) {
    case TCt.USER:
      return [{
        speaker: "user",
        text: e.text,
        itemId: e.itemId
      }];
    case TCt.ASSISTANT:
      return [{
        speaker: "assistant",
        text: e.text,
        itemId: e.itemId
      }];
    case TCt.UNSPECIFIED:
      return [];
    default:
      return e.speaker;
  }
}
function CHe({
  agentId: e,
  callId: t
}) {
  return `${e}/${t}`;
}
function xhr(e) {
  return `${S7o}${CHe(e)}`;
}
function D7n(e, t) {
  return e.agentId === t.agentId && e.callId === t.callId;
}
function Cmp(e) {
  return typeof e == "object" && e !== null && typeof e.agentId == "string" && typeof e.callId == "string";
}
function tZ_(e) {
  return e instanceof Error ? e.name : typeof e;
}
var Tmp,
  Emp,
  S7o,
  P7n,
  xZt,
  Ahr,
  Imp,
  xmp = W({
    "realtimeVoiceCallSync.js"() {
      "use strict";

      I(), A_(), gn(), we(), fm(), Rp(), rIe(), Tmp = 3e4, Emp = 1e4, S7o = "realtimeVoice.unclosedCloudCall:", P7n = "realtimeVoice.unclosedCloudCalls", xZt = "realtimeVoice.removedCloudCalls", Ahr = 1e3, Imp = class extends Ee {
        constructor(e, t, n, i, r = Date.now) {
          super(), this.records = e, this.saveCall = t, this.storage = n, this.log = i, this.now = r, this.held = new Map(), this.off = !1, this.closeLater = this._register(new on()), this.controllerRecords = {
            write: (s, o) => {
              if (this.records.write(s, o), !Im(s.agentId) || s.connectedAtMs === void 0) return;
              const a = CHe(s),
                c = this.held.get(a);
              if (s.endedAtMs !== void 0) {
                this.held.delete(a), this.save(s);
                return;
              }
              if (c !== void 0) {
                const l = this.now() - c.atMs;
                if (!(s.turns.length > c.turns && l >= Emp) && l < Tmp) return;
              } else this.setUnclosed(s, !0);
              this.held.set(a, {
                atMs: this.now(),
                turns: s.turns.length
              }), this.save(s);
            },
            remove: s => {
              const o = CHe(s),
                a = this.held.delete(o) || this.isUnclosed(s),
                c = this.records.call(s);
              if (this.records.remove(s), !a || c === void 0) {
                this.setUnclosed(s, !1), Im(s.agentId) && this.remember(xZt, s, Ahr);
                return;
              }
              this.remember(xZt, s, Ahr), this.save({
                ...c,
                endedAtMs: c.endedAtMs ?? c.lastHeardAtMs,
                turns: []
              });
            },
            move: s => {
              const o = this.records.calls(s.fromAgentId).map(a => a.callId);
              this.records.move(s);
              for (const a of o) {
                const c = {
                    agentId: s.fromAgentId,
                    callId: a
                  },
                  l = {
                    agentId: s.toAgentId,
                    callId: a
                  };
                Im(s.fromAgentId) && this.remember(xZt, c, Ahr);
                const u = this.held.get(CHe(c)),
                  p = this.held.delete(CHe(c)) || this.isUnclosed(c);
                u !== void 0 && this.held.set(CHe(l), u), p && this.setUnclosed(c, !1);
                const g = this.records.call(l);
                g?.connectedAtMs !== void 0 && Im(s.toAgentId) && (p || g.endedAtMs !== void 0) && (g.endedAtMs === void 0 && this.setUnclosed(l, !0), this.save(g));
              }
            },
            read: (s, o) => this.records.read(s, o)
          };
        }
        apply(e, t) {
          const n = this.unclosedRefs(),
            i = this.refs(xZt);
          for (const s of t) {
            const o = {
              agentId: e,
              callId: s.callId
            };
            if (this.held.has(CHe(o)) || n.some(l => D7n(l, o)) || i.some(l => D7n(l, o))) continue;
            const a = this.records.call(o),
              c = XX_(e, s, a);
            (a === void 0 || c.endedAtMs !== void 0 && a.endedAtMs === void 0 || (c.endedAtMs !== void 0 || a.endedAtMs === void 0) && c.turns.length > a.turns.length || c.endedAtMs === void 0 && a.endedAtMs === void 0 && c.lastHeardAtMs > a.lastHeardAtMs) && this.records.write(c, {
              evictOlder: !0
            });
          }
          const r = i.filter(s => s.agentId !== e || t.some(o => o.callId === s.callId));
          r.length !== i.length && this.storeRefs(xZt, r);
        }
        closeUnclosed() {
          let e;
          for (const t of this.unclosedRefs()) {
            if (this.held.has(CHe(t))) continue;
            const n = this.records.call(t);
            if (n === void 0 || !Im(t.agentId)) {
              this.setUnclosed(t, !1);
              continue;
            }
            if (n.endedAtMs !== void 0) {
              this.save(n);
              continue;
            }
            const i = Kdr(n) ?? 0;
            if (i > this.now()) {
              e = Math.min(e ?? i, i);
              continue;
            }
            const r = {
              ...n,
              endedAtMs: n.lastHeardAtMs
            };
            this.records.write(r, {}), this.save(r);
          }
          this.closeLater.value = e === void 0 ? void 0 : nl(() => this.closeUnclosed(), e - this.now() + 1e3);
        }
        reset() {
          this.held.clear(), this.closeLater.clear(), this.off = !1, this.closeUnclosed();
        }
        save(e) {
          this.off || this.saveCall(e.agentId, YX_(e)).then(() => {
            e.endedAtMs !== void 0 && this.setUnclosed(e, !1);
          }, t => {
            if (Wo.from(t).code === ps.Unimplemented) {
              this.off = !0;
              return;
            }
            this.log.warn("voice call sync: could not save a call", tZ_(t));
          });
        }
        isUnclosed(e) {
          return this.unclosedRefs().some(t => D7n(t, e));
        }
        refs(e) {
          const t = this.storage.get(e, -1);
          if (t === void 0) return [];
          try {
            const n = JSON.parse(t);
            return Array.isArray(n) ? n.filter(Cmp) : [];
          } catch {
            return [];
          }
        }
        unclosedRefs() {
          const e = this.storage.keys(-1, 1).filter(n => n.startsWith(S7o)).flatMap(n => {
              try {
                const i = JSON.parse(this.storage.get(n, -1) ?? "null");
                return Cmp(i) ? [i] : [];
              } catch {
                return [];
              }
            }),
            t = new Map();
          for (const n of [...e, ...this.refs(P7n)]) this.storage.get(xhr(n), -1) !== void 0 && t.set(CHe(n), n);
          return [...t.values()];
        }
        setUnclosed(e, t) {
          const n = this.refs(P7n).filter(i => !D7n(i, e));
          if (t) {
            const i = {
              agentId: e.agentId,
              callId: e.callId
            };
            this.storage.store(xhr(e), JSON.stringify(i), -1, 1), this.storeRefs(P7n, [...n, e]);
          } else this.storage.remove(xhr(e), -1), this.storeRefs(P7n, n);
        }
        remember(e, t, n) {
          const i = this.refs(e).filter(r => !D7n(r, t));
          this.storeRefs(e, [...i, t].slice(-n));
        }
        storeRefs(e, t) {
          if (t.length === 0) this.storage.remove(e, -1);else {
            const n = t.map(({
              agentId: i,
              callId: r
            }) => ({
              agentId: i,
              callId: r
            }));
            this.storage.store(e, JSON.stringify(n), -1, 1);
          }
        }
      };
    }
  }),
  Amp,
  k7o,
  w7o,
  C7o,
  Rhr,
  T7o = W({
    "composerVirtualRowHeights.js"() {
      "use strict";

      I(), uu(), qm(), gji(), Tg(), Amp = 29, k7o = 52, w7o = 60, C7o = 36, Rhr = 36;
    }
  });
function Rmp(e) {
  return e.speaker === "user" ? k7o : Math.max(w7o, Zzi(e.text));
}
var Mmp = W({
  "realtimeVoiceTurnEstimate.js"() {
    "use strict";

    I(), T7o(), If();
  }
});
function Dmp(e) {
  return OOh({
    composer: e
  }).normalizationMode;
}
function nZ_(e, t) {
  return t.type !== kr.AI ? !1 : e === "active" ? t.grouping?.hasSentMessage === !0 : t.grouping?.hasText === !0 && t.grouping.capabilityType !== fs.SUMMARIZATION;
}
function iZ_(e, t) {
  if (t?.type !== kr.AI) return;
  const i = (e === "active" ? Ktt(t.toolFormerData)?.message : t.capabilityType === fs.SUMMARIZATION ? void 0 : t.text)?.trim();
  return i === void 0 || i === "" ? void 0 : i;
}
function rZ_(e) {
  const t = e?.toolFormerData;
  return t?.status === "loading" && t.toolCall?.tool.case === "sendMessageToolCall";
}
function sZ_(e) {
  return e.type === kr.HUMAN && !Lgo(BNe(e));
}
function Pmp(e) {
  return e.type === kr.HUMAN && e.grouping?.isSimulatedMsg !== !0 && !K1t(BNe(e));
}
function Lmp(e, t) {
  return {
    isHuman: n => n.type === kr.HUMAN,
    startsATurn: sZ_,
    isTypedByThem: Pmp,
    mayBeSaid: n => nZ_(e(), n),
    said: n => iZ_(e(), t(n.bubbleId)),
    words: n => t(n.bubbleId)?.text,
    lineId: n => n.bubbleId,
    get eachMessageStandsAlone() {
      return e() === "active";
    }
  };
}
var E7o = W({
  "realtimeVoiceUnheardMessages.js"() {
    "use strict";

    I(), Nu(), qm(), h9(), If(), Dit(), PKi();
  }
});
function oZ_(e) {
  let t = I7o.get(e);
  return t === void 0 && (t = new Vhp({
    get: n => e.get(n, -1),
    keys: () => e.keys(-1, 0),
    store: (n, i) => e.store(n, i, -1, 0),
    remove: n => e.remove(n, -1)
  }, Rmp, n => wmp(e, n)), I7o.set(e, t)), t;
}
function aZ_(e, t) {
  return Nmp(e, t, IY_);
}
function cZ_(e, t) {
  return Nmp(e, t, xY_);
}
function Nmp(e, t, n) {
  const i = e.onDidChangeValue(-1, void 0, t);
  return (r, s, o) => i(a => {
    const c = n(a.key);
    c !== void 0 && r.call(s, c);
  }, void 0, o);
}
var I7o,
  x7o,
  A7o = W({
    "realtimeVoiceRecords.js"() {
      "use strict";

      I(), CC(), Ehr(), xmp(), Mmp(), E7o(), I7o = new WeakMap(), x7o = {
        isTypedByThem: Pmp,
        lineId: e => e.bubbleId,
        serverLineId: e => e.serverBubbleId,
        stampedAtMs: NKi
      };
    }
  });
function Omp(e) {
  return e === void 0 ? !1 : e.status.value === "needs_attention" || e.source !== "local" && e.hasPendingInteraction?.value === !0;
}
function lZ_(e) {
  const {
      agentReference: t,
      composerDataService: n,
      logService: i
    } = e,
    r = () => t.composerDataHandle.data,
    s = a => n.getComposerBubble(t.composerDataHandle, a),
    o = new Bmp(t);
  return {
    reader: Lmp(() => Dmp(r()), s),
    clock: Chr,
    log: {
      info: a => i.info(`${M7n} ${a}`),
      warn: (a, c) => i.warn(`${M7n} ${a}`, c)
    },
    get turnSignalComesWithTheRows() {
      return o.streamReadsTheTurn;
    },
    rows: () => r().fullConversationHeadersOnly ?? [],
    status: () => uZ_(t),
    isGone: () => t.isDisposed,
    turnIsInFlight: () => e.turnInFlightBecause(o.streamReadsTheTurn) !== void 0,
    whyInFlight: () => e.turnInFlightBecause(o.streamReadsTheTurn),
    rowsAtTheTurnEnd: () => o.rowsAtTheTurnEnd,
    submitFollowsTheQueueSetting: e.submitFollowsTheQueueSetting,
    isTheAgents: a => a.type === kr.AI,
    bodyIsLoaded: a => s(a.bubbleId) !== void 0,
    sendIsStillLoading: a => rZ_(s(a.bubbleId)),
    loadBodies: a => t.ensureConversationBodies(a.map(c => c.bubbleId)),
    newLineId: zn,
    watch: a => {
      const c = new We(),
        l = c.add(new on());
      return l.value = Fmp(t, o, a), t.onDidReplace !== void 0 && c.add(t.onDidReplace(() => {
        o.forget(), l.value = Fmp(t, o, a), a.headerMoved();
      })), c.add(e.onDidEndCloudTurn(u => {
        u === t.header.id && (o.turnEnded(), a.changed());
      })), () => c.dispose();
    }
  };
}
function Fmp(e, t, n) {
  const i = () => e.composerDataHandle.data,
    r = new We(),
    s = e.header;
  r.add(s.status.onChange(() => n.headerMoved()));
  const o = s.hasPendingInteraction;
  o !== void 0 && r.add(o.onChange(() => n.changed()));
  const a = e.connected;
  return a !== void 0 && r.add(a.onChange(() => n.changed())), r.add(en(kD(c => (sn(xv(() => {
    const l = i(),
      u = l.fullConversationHeadersOnly ?? [],
      h = u.map(p => p.grouping?.hasSentMessage === !0 ? `${p.bubbleId}:${p.grouping.toolFormerStatus ?? ""}` : "").join(`
`);
    return [l.status, l.abortReason, l.chatGenerationUUID, l.queueItems?.length, u.length, u.at(-1)?.bubbleId, h];
  }, () => {
    t.composerChanged(), n.changed();
  }, {
    defer: !0
  })), c)))), r;
}
function uZ_(e) {
  const t = e.header,
    n = e.composerDataHandle.data;
  return {
    local: t.source === "local",
    coordinator: Kte(t),
    parked: Omp(t),
    pendingInteraction: t.hasPendingInteraction?.value === !0,
    header: t.status.value,
    turn: dZ_(n.status),
    abortReason: n.abortReason,
    generationId: n.chatGenerationUUID,
    queued: (n.queueItems ?? []).map(i => i.query)
  };
}
function dZ_(e) {
  switch (e) {
    case "none":
      return;
    case "generating":
    case "aborted":
    case "completed":
      return e;
  }
}
var Bmp,
  hZ_ = W({
    "realtimeVoiceListener.js"() {
      "use strict";

      I(), Thr(), ti(), Nu(), we(), eo(), Jhe(), E7o(), v7o(), Bmp = class {
        constructor(e) {
          this.agentReference = e;
        }
        get isOrdinaryCloudAgent() {
          const e = this.agentReference.header;
          return e.source === "cloud" && !Kte(e);
        }
        get streamReadsTheTurn() {
          return this.isOrdinaryCloudAgent && this.agentReference.connected?.value === !0;
        }
        get rowsAtTheTurnEnd() {
          return this.isOrdinaryCloudAgent ? this.rowsAtTheEnd : void 0;
        }
        turnEnded() {
          const e = this.agentReference.composerDataHandle.data;
          this.rowsAtTheEnd = e.status === "generating" ? e.fullConversationHeadersOnly?.length ?? 0 : void 0;
        }
        composerChanged() {
          const e = this.agentReference.composerDataHandle.data;
          this.rowsAtTheEnd !== void 0 && (e.status !== "generating" || (e.fullConversationHeadersOnly?.length ?? 0) < this.rowsAtTheEnd) && (this.rowsAtTheEnd = void 0);
        }
        forget() {
          this.rowsAtTheEnd = void 0;
        }
      };
    }
  });
function pZ_(e, t) {
  return zX_(e, t) ? "steered" : t.some(i => !e.has(i.bubbleId) && i.grouping?.isSteer !== !0 && i.type === kr.HUMAN) ? "stopped" : "queued";
}
function mZ_(e, t) {
  for (const n of t) {
    const i = e.getComposerDataIfLoadedReactive?.(n);
    if (i != null) {
      if (i.hasBlockingPendingActions === !0) return !0;
      continue;
    }
    if (e.allComposersData?.allComposers?.some(s => s.composerId === n && s.hasBlockingPendingActions === !0) === !0) return !0;
  }
  return !1;
}
function gZ_(e, {
  blockedOnlyByAChild: t,
  ownCloudApproval: n
}) {
  const i = e.composerDataHandle.data,
    r = e.header,
    s = r?.source !== "local" && r?.hasPendingInteraction?.value === !0;
  if (r?.status?.value !== "needs_attention" && !s && !n) return !1;
  const o = r.hasPendingInteraction?.value === !0 || i.hasPendingPlan === !0 || n || i.hasBlockingPendingActions === !0 && !t;
  return !(Kte(r) && !vZ_(e) && !o);
}
function fZ_(e, t) {
  const n = e.composerDataHandle.data;
  if (n.status === "generating") return !0;
  const i = e.header;
  if (i?.source !== "cloud" || i.status?.value !== "in_progress") return !1;
  const r = e.backgroundComposerData;
  if (r?.status === void 0) return !0;
  if (r.isKilled === !0) return !1;
  const s = nKt({
    legacyStatus: r.status,
    workflowStatus: r.workflowStatus
  });
  return t ? s : _Fh({
    legacyStatus: r.status,
    workflowStatus: r.workflowStatus,
    hasPendingQueueItems: (n.queueItems?.length ?? 0) > 0
  });
}
function vZ_(e) {
  return Ump(e, !1) !== void 0;
}
function Ump(e, t) {
  if (t) return $mp(e);
  const n = e.composerDataHandle.data;
  return $mp(e) ?? ((n.queueItems?.length ?? 0) !== 0 ? "queued follow-up" : void 0) ?? (e.header?.status?.value === "in_progress" ? "header in_progress" : void 0);
}
function $mp(e) {
  const t = e.composerDataHandle.data;
  return t.status === "generating" ? "generating" : t.chatGenerationUUID !== void 0 ? "generation id" : void 0;
}