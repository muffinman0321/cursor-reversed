function qO0({
  isEnabled: t,
  begin: e,
  readThrown: n,
  open: i = K5g,
  ...r
}) {
  let s;
  const o = new N5g({
    ...r,
    begin: () => {
      if (!t()) return {
        kind: "refused",
        failure: f6g
      };
      const a = new AbortController(),
        l = e(a.signal);
      if (l.kind === "refused") return a.abort(), l;
      const c = {
        session: void 0
      };
      return s = c, {
        kind: "begun",
        host: {
          ...l.host,
          open: u => (c.session = i({
            ...u,
            signal: a.signal
          }), c.session),
          chimeDisconnect: Y5g,
          end: () => {
            l.host.end?.(), a.abort(), s === c && (s = void 0);
          }
        }
      };
    },
    words: p6g,
    failure: a => IL0(a, n),
    mintFault: a => YN0(n(a).mintRefusal),
    mintIsFinal: a => EL0(n(a)),
    lines: m6g,
    clock: Q0s
  });
  return {
    controller: o,
    lineAudio: () => o.state.phase === "live" ? s?.session?.lineAudio() : void 0
  };
}
var oFg,
  zO0 = L({
    "controller.ts"() {
      "use strict";

      E(), rBe(), MO0(), Z0s(), B0s(), oFg = "realtime_voice_steer_kill_switch";
    }
  }),
  J0s = L({
    "client.ts"() {
      E(), FL0(), zO0();
    }
  });
function fFl(t, e) {
  if (t.length === 0) return Promise.resolve(!1);
  const n = [];
  let i = !1;
  for (const r of t) {
    if (r === !0) return Promise.resolve(!0);
    xei(r) && n.push(r.then(s => {
      s && (i = !0);
    }, s => {
      e(s), i = !0;
    }));
  }
  return x_.settled(n).then(() => i);
}
var gFl = L({
  "lifecycle.js"() {
    "use strict";

    E(), Xn();
  }
});
function VO0(t) {
  return `code/LifecyclePhase/${vDo(t)}`;
}
function KO0(t, e) {
  return `perf: lifecycle ${vDo(t)} -> ${vDo(e)}`;
}
var Zct,
  aFg = L({
    "lifecycleService.js"() {
      "use strict";

      E(), qt(), Xn(), Ve(), jp(), Xi(), uP(), er(), Zct = class extends at {
        constructor(t, e) {
          super(), this.logService = t, this.storageService = e, this._onBeforeShutdown = this._register(new Ze()), this.onBeforeShutdown = this._onBeforeShutdown.event, this._onWillShutdown = this._register(new Ze()), this.onWillShutdown = this._onWillShutdown.event, this._onDidShutdown = this._register(new Ze()), this.onDidShutdown = this._onDidShutdown.event, this._onBeforeShutdownError = this._register(new Ze()), this.onBeforeShutdownError = this._onBeforeShutdownError.event, this._onShutdownVeto = this._register(new Ze()), this.onShutdownVeto = this._onShutdownVeto.event, this._phase = 1, this._willShutdown = !1, this.phaseWhen = new Map(), this._phaseStartMarks = new Map([[1, "code/willStartWorkbench"]]), this._startupKind = this.resolveStartupKind(), this._register(this.storageService.onWillSaveState(n => {
            n.reason === uve.SHUTDOWN && this.storageService.store(Zct.LAST_SHUTDOWN_REASON_KEY, this.shutdownReason, 1, 1);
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
          const t = this.doResolveStartupKind() ?? 1;
          return this.logService.trace(`[lifecycle] starting up (startup kind: ${t})`), t;
        }
        doResolveStartupKind() {
          const t = this.storageService.getNumber(Zct.LAST_SHUTDOWN_REASON_KEY, 1);
          this.storageService.remove(Zct.LAST_SHUTDOWN_REASON_KEY, 1);
          let e;
          switch (t) {
            case 3:
              e = 3;
              break;
            case 4:
              e = 4;
              break;
          }
          return e;
        }
        set phase(t) {
          if (t < this.phase) throw new Error("Lifecycle cannot go backwards");
          if (this._phase === t) return;
          const e = this._phase;
          this.logService.trace(`lifecycle: phase changed (value: ${t})`), this._phase = t;
          const n = VO0(t);
          ad(n);
          const i = this._phaseStartMarks.get(e);
          i !== void 0 && bDo(KO0(e, t), i, n, {
            track: "Lifecycle",
            trackGroup: Gfd,
            color: "secondary"
          }), this._phaseStartMarks.set(t, n);
          const r = this.phaseWhen.get(this._phase);
          r && (r.open(), this.phaseWhen.delete(this._phase));
        }
        async when(t) {
          if (t <= this._phase) return;
          let e = this.phaseWhen.get(t);
          e || (e = new b8(), this.phaseWhen.set(t, e)), await e.wait();
        }
      }, Zct.LAST_SHUTDOWN_REASON_KEY = "lifecyle.lastShutdownReason", Zct = Ae([F(0, Ni), F(1, yi)], Zct);
    }
  }),
  Hie,
  rNn = L({
    "workspaceLifecycleService.js"() {
      "use strict";

      E(), Xn(), fo(), nT(), Ve(), Xi(), gFl(), er(), jp(), aFg(), Hie = class extends Zct {
        constructor(t, e) {
          super(t, e), this.didShutdown = !1, this.processesStarted = !1, this.processesStopped = !1, this.processParticipants = new Map();
        }
        registerProcessParticipant(t) {
          return this.processParticipants.has(t.id) ? (this.logService.warn(`[lifecycle]: Duplicate process participant ignored (id: ${t.id})`), On(() => {})) : (this.processParticipants.set(t.id, t), this.processStopPromise ? this.stopParticipant(t, this.shutdownReason ?? 1) : this.processesStarted ? this.startParticipant(t) : this.processStartPromise && this.processStartPromise.finally(() => this.startParticipant(t)), On(() => {
            this.processParticipants.delete(t.id);
          }));
        }
        async startProcesses() {
          if (this.processStartPromise) return this.processStartPromise;
          if (this.processStopPromise || this.didShutdown) {
            this.logService.warn("[lifecycle]: startProcesses called after shutdown began");
            return;
          }
          const t = this.getOrderedParticipants(!1);
          return this.processStartPromise = (async () => {
            for (const e of t) await this.startParticipant(e);
          })().finally(() => {
            this.processesStarted = !0;
          }), this.processStartPromise;
        }
        async stopProcesses(t) {
          return this.processStopPromise ? this.processStopPromise : (this.shutdownReason = t, this.processStopPromise = (async () => {
            const e = this.getOrderedParticipants(!0);
            for (const n of e) await this.stopParticipant(n, t);
          })().finally(() => {
            this.processesStopped = !0;
          }), this.processStopPromise);
        }
        async requestShutdown(t, e) {
          return this.didShutdown ? !0 : (this.shutdownContext = e?.context, (await this.prepareShutdown(t)) ? (this.shutdownContext = void 0, !1) : (await this.stopProcesses(t), await this.completeShutdown(t), !0));
        }
        async prepareShutdown(t) {
          return this.didShutdown ? !1 : (this.pendingBeforeShutdown || (this.shutdownReason = t, this.pendingBeforeShutdown = this.handleBeforeShutdown(t).then(e => (e && this._onShutdownVeto.fire(), e)).finally(() => {
            this.pendingBeforeShutdown = void 0;
          })), this.pendingBeforeShutdown);
        }
        async completeShutdown(t) {
          if (!this.didShutdown) return this.pendingWillShutdown || (this.shutdownReason = t, this.pendingWillShutdown = this.handleWillShutdown(t).finally(() => {
            this.didShutdown || (this.didShutdown = !0, this._onDidShutdown.fire()), this.pendingWillShutdown = void 0;
          })), this.pendingWillShutdown;
        }
        async shutdown() {
          await this.requestShutdown(1);
        }
        async handleBeforeShutdown(t) {
          const e = [],
            n = new Set();
          let i, r;
          this._onBeforeShutdown.fire({
            reason: t,
            context: this.shutdownContext,
            veto: (o, a) => {
              e.push(o), o === !0 ? this.logService.info(`[lifecycle]: Shutdown was prevented (id: ${a})`) : o instanceof Promise && (n.add(a), o.then(l => {
                l === !0 && this.logService.info(`[lifecycle]: Shutdown was prevented (id: ${a})`);
              }).finally(() => n.delete(a)));
            },
            finalVeto: (o, a) => {
              if (!i) i = o, r = a;else throw new Error(`[lifecycle]: Final veto is already defined (id: ${a})`);
            }
          });
          const s = $l(() => {
            this.logService.warn(`[lifecycle] onBeforeShutdown is taking a long time, pending operations: ${Array.from(n).join(", ")}`);
          }, Hie.BEFORE_SHUTDOWN_WARNING_DELAY);
          try {
            let o = await fFl(e, a => this.handleBeforeShutdownError(a, t));
            if (o) return o;
            if (i) try {
              n.add(r), o = await i(), o && this.logService.info(`[lifecycle]: Shutdown was prevented by final veto (id: ${r})`);
            } catch (a) {
              o = !0, this.handleBeforeShutdownError(a, t);
            }
            return o;
          } finally {
            s.dispose();
          }
        }
        handleBeforeShutdownError(t, e) {
          this.logService.error(`[lifecycle]: Error during before-shutdown phase (error: ${Gg(t)})`), this._onBeforeShutdownError.fire({
            reason: e,
            error: t
          });
        }
        async handleWillShutdown(t) {
          this._willShutdown = !0;
          const e = [],
            n = [],
            i = new Set(),
            r = new Al();
          this._onWillShutdown.fire({
            reason: t,
            context: this.shutdownContext,
            token: r.token,
            joiners: () => Array.from(i.values()),
            join(o, a) {
              if (i.add(a), a.order === jei.Last) {
                const l = typeof o == "function" ? o : () => o;
                n.push(() => l().finally(() => i.delete(a)));
              } else {
                const l = typeof o == "function" ? o() : o;
                l.finally(() => i.delete(a)), e.push(l);
              }
            },
            force: () => {
              r.dispose(!0);
            }
          });
          const s = $l(() => {
            this.logService.warn(`[lifecycle] onWillShutdown is taking a long time, pending operations: ${Array.from(i).map(o => o.id).join(", ")}`);
          }, Hie.WILL_SHUTDOWN_WARNING_DELAY);
          try {
            await QE(x_.settled(e), r.token);
          } catch (o) {
            this.logService.error(`[lifecycle]: Error during will-shutdown phase in default joiners (error: ${Gg(o)})`);
          }
          try {
            await QE(x_.settled(n.map(o => o())), r.token);
          } catch (o) {
            this.logService.error(`[lifecycle]: Error during will-shutdown phase in last joiners (error: ${Gg(o)})`);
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
        getOrderedParticipants(t) {
          const e = Array.from(this.processParticipants.values()).sort((n, i) => (n.order ?? 1) - (i.order ?? 1));
          return t ? e.reverse() : e;
        }
        async startParticipant(t) {
          if (this.processStopPromise || this.processesStopped) return;
          const e = Date.now();
          try {
            if (!(await Xd(Promise.resolve(t.start()).then(() => !0), Hie.PROCESS_START_TIMEOUT))) throw new Error(`Process start timed out (id: ${t.id})`);
            this.logService.info(`[lifecycle]: Process participant started (id: ${t.id}, ms: ${Date.now() - e})`);
          } catch (n) {
            this.logService.error(`[lifecycle]: Process participant start failed (id: ${t.id}, ms: ${Date.now() - e})`, n);
          }
        }
        async stopParticipant(t, e) {
          const n = Date.now(),
            i = this.shutdownContext ? `, context: ${this.shutdownContext}` : "";
          try {
            if (!(await Xd(Promise.resolve(t.stop(e, this.shutdownContext)).then(() => !0), Hie.PROCESS_STOP_TIMEOUT))) throw new Error(`Process stop timed out (id: ${t.id})`);
            this.logService.info(`[lifecycle]: Process participant stopped (id: ${t.id}, ms: ${Date.now() - n}, reason: ${e}${i})`);
          } catch (r) {
            this.logService.error(`[lifecycle]: Process participant stop failed (id: ${t.id}, ms: ${Date.now() - n}, reason: ${e}${i})`, r);
          }
        }
      }, Hie.BEFORE_SHUTDOWN_WARNING_DELAY = 5e3, Hie.WILL_SHUTDOWN_WARNING_DELAY = 800, Hie.PROCESS_START_TIMEOUT = 15e3, Hie.PROCESS_STOP_TIMEOUT = 15e3, Hie = Ae([F(0, Ni), F(1, yi)], Hie);
    }
  });
function lFg(t) {
  return zLg({
    speed: Lh(t, "voiceModeSpeed"),
    language: Lh(t, "voiceModeLanguage")
  });
}
function YO0(t, {
  current: e,
  next: n
}) {
  const {
    speed: i,
    language: r
  } = qN0({
    current: e,
    next: n
  });
  i !== void 0 && gg(t, "voiceModeSpeed", i), r !== void 0 && gg(t, "voiceModeLanguage", r);
}
function XO0(t, e) {
  const n = sn.filter(t.onDidChangeValue(-1, void 0, e), i => vFl.has(i.key), e);
  return sn.map(n, () => lFg(t), e);
}
function QO0(t) {
  return {
    voiceModeSpeed: Lh(t, "voiceModeSpeed"),
    voiceModeLanguage: Lh(t, "voiceModeLanguage"),
    voiceModeInputDeviceId: Lh(t, "voiceModeInputDeviceId")
  };
}
function ZO0(t, e) {
  return sn.signal(sn.filter(t.onDidChangeValue(-1, void 0, e), n => vFl.has(n.key), e));
}
var BLi,
  vFl,
  _Fl = L({
    "realtimeVoiceSettings.js"() {
      "use strict";

      E(), rBe(), qt(), wu(), BLi = "[RealtimeVoice]", vFl = new Set([rwi("voiceModeSpeed"), rwi("voiceModeLanguage"), rwi("voiceModeInputDeviceId")]);
    }
  }),
  bFl,
  sNn,
  ews,
  ULi = L({
    "realtimeVoiceAgents.js"() {
      "use strict";

      E(), kt(), ul(), vT(), bFl = {
        skipClearInput: !0,
        skipFocusAfterSubmission: !0,
        _internalPreserveDraft: !0
      }, sNn = gl("realtimeVoiceAgents"), ews = class {
        constructor(t, e) {
          this.agentRepository = t, this.surface = "glass", this.onDidEndCloudTurn = e.onDidEndCloudAgentTurn;
        }
        acquire(t) {
          const e = this.peekAgent(t);
          return e !== void 0 ? Promise.resolve(e) : this.agentRepository.loadAgent(t);
        }
        hasPendingCloudApproval(t) {
          return this.agentRepository.getPendingCloudAgentApprovals(t).length > 0;
        }
        peekAgent(t) {
          return this.agentRepository.getAgent(t);
        }
      }, ews = Ae([F(0, oa), F(1, BC)], ews);
    }
  }),
  cFg,
  JO0 = L({
    "realtimeVoiceDraftAgent.js"() {
      "use strict";

      E(), qt(), cFg = class {
        constructor(t, e, n) {
          this.send = e, this.host = n, this.disposed = !1, this.swapping = Promise.resolve(), this.replaced = new Ze(), this.onDidReplace = this.replaced.event, this.callEnded = new AbortController(), this.current = t;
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
        ensureConversationBodies(t) {
          return this.current.ensureConversationBodies(t);
        }
        async submitMessage(t, e) {
          if (await this.creating, this.current.header.source !== "draft") return this.current.submitMessage(t, e);
          let n = () => {};
          const i = new Promise(s => {
            n = s;
          });
          this.creating = i;
          const r = this.onDidReplace(() => n());
          try {
            if ((await this.send(t, {
              forceBubbleId: e.forceBubbleId,
              callEnded: this.callEnded.signal
            }).finally(() => this.swapping)) === void 0) throw new Error("the draft did not start an agent");
          } finally {
            r.dispose(), n(), this.creating === i && (this.creating = void 0);
          }
        }
        follow({
          fromAgentId: t,
          toAgentId: e
        }) {
          return this.swapping = this.swapping.then(() => this.current.header.id === t ? this.swapTo(e) : void 0).catch(() => {}), this.swapping;
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.callEnded.abort(), this.current.dispose(), this.replaced.dispose());
        }
        async swapTo(t) {
          const e = await this.host.acquire(t);
          if (e === void 0) return;
          if (this.disposed) {
            e.dispose();
            return;
          }
          const n = this.current;
          this.current = e, n.dispose(), this.replaced.fire();
        }
      };
    }
  });
function uFg(t, e) {
  return e.some(n => !t.has(n.bubbleId) && n.grouping?.isSteer === !0);
}
function e60({
  notificationService: t,
  onOpenSettings: e
}) {
  const n = new Pt(),
    i = n.add(new rl("composer.firstSteerNotice.openSettings", D(5268, null), void 0, !0, async () => e())),
    r = t.notify({
      id: dFg,
      severity: ii.Info,
      message: D(5269, null),
      toastDescription: D(5270, null),
      toastDurationMs: hFg,
      closeNotificationOnToastDismiss: !0,
      actions: {
        primary: [i]
      }
    });
  return n.add(sn.once(r.onDidClose)(() => n.dispose())), r;
}
var dFg,
  hFg,
  yFl = L({
    "firstSteerNotice.js"() {
      "use strict";

      E(), gu(), qt(), Ve(), Lt(), Gs(), dFg = "composer.firstSteerNotice", hFg = 15e3;
    }
  });
function t60(t) {
  return new _Ci({
    callId: t.callId,
    anchorLineId: t.anchor?.lineId ?? "",
    ...(t.anchor?.serverLineId === void 0 ? {} : {
      anchorServerLineId: t.anchor.serverLineId
    }),
    startedAtMs: BigInt(t.startedAtMs),
    ...(t.connectedAtMs === void 0 ? {} : {
      connectedAtMs: BigInt(t.connectedAtMs)
    }),
    ...(t.endedAtMs === void 0 ? {} : {
      endedAtMs: BigInt(t.endedAtMs)
    }),
    turns: t.turns.map(s60),
    userTurnCount: t.turns.filter(e => e.speaker === "user").length,
    assistantTurnCount: t.turns.filter(e => e.speaker === "assistant").length
  });
}
function n60(t, e, n) {
  const i = Number(e.startedAtMs),
    r = e.connectedAtMs === void 0 ? void 0 : Number(e.connectedAtMs),
    s = e.endedAtMs === void 0 ? void 0 : Number(e.endedAtMs),
    o = e.turns.flatMap(o60);
  return {
    callId: e.callId,
    agentId: t,
    anchor: e.anchorServerLineId === void 0 || e.anchorServerLineId === "" ? void 0 : {
      lineId: e.anchorLineId || e.anchorServerLineId,
      serverLineId: e.anchorServerLineId
    },
    startedAtMs: i,
    ...(r === void 0 ? {} : {
      connectedAtMs: r
    }),
    ...(s === void 0 ? {} : {
      endedAtMs: s
    }),
    lastHeardAtMs: s ?? r60(e),
    turns: o.length === 0 && n !== void 0 ? n.turns : o
  };
}
function pFg(t, e) {
  return wc(e.agentId) && e.connectedAtMs !== void 0 && e.endedAtMs === void 0 && t.get(tws(e), -1) === void 0;
}
function mFg(t, e) {
  return pFg(t, e) ? FLg(e) : S0s(e);
}
function i60(t, e, n, i) {
  return pFg(t, e) ? BN0(e, i) : FN0({
    record: e,
    live: n,
    nowMs: i
  });
}
function r60(t) {
  return Number(t.lastHeardAtMs ?? t.connectedAtMs ?? t.startedAtMs);
}
function s60(t) {
  return new xYa({
    speaker: t.speaker === "user" ? azt.USER : azt.ASSISTANT,
    text: t.text,
    itemId: t.itemId
  });
}
function o60(t) {
  switch (t.speaker) {
    case azt.USER:
      return [{
        speaker: "user",
        text: t.text,
        itemId: t.itemId
      }];
    case azt.ASSISTANT:
      return [{
        speaker: "assistant",
        text: t.text,
        itemId: t.itemId
      }];
    case azt.UNSPECIFIED:
      return [];
    default:
      return t.speaker;
  }
}
function Jct({
  agentId: t,
  callId: e
}) {
  return `${t}/${e}`;
}
function tws(t) {
  return `${SFl}${Jct(t)}`;
}
function jLi(t, e) {
  return t.agentId === e.agentId && t.callId === e.callId;
}
function fFg(t) {
  return typeof t == "object" && t !== null && typeof t.agentId == "string" && typeof t.callId == "string";
}
function a60(t) {
  return t instanceof Error ? t.name : typeof t;
}
var gFg,
  vFg,
  SFl,
  $Li,
  oNn,
  nws,
  _Fg,
  bFg = L({
    "realtimeVoiceCallSync.js"() {
      "use strict";

      E(), mp(), Xn(), Ve(), Gd(), Hu(), rBe(), gFg = 3e4, vFg = 1e4, SFl = "realtimeVoice.unclosedCloudCall:", $Li = "realtimeVoice.unclosedCloudCalls", oNn = "realtimeVoice.removedCloudCalls", nws = 1e3, _Fg = class extends at {
        constructor(t, e, n, i, r = Date.now) {
          super(), this.records = t, this.saveCall = e, this.storage = n, this.log = i, this.now = r, this.held = new Map(), this.off = !1, this.closeLater = this._register(new ei()), this.controllerRecords = {
            write: (s, o) => {
              if (this.records.write(s, o), !wc(s.agentId) || s.connectedAtMs === void 0) return;
              const a = Jct(s),
                l = this.held.get(a);
              if (s.endedAtMs !== void 0) {
                this.held.delete(a), this.save(s);
                return;
              }
              if (l !== void 0) {
                const c = this.now() - l.atMs;
                if (!(s.turns.length > l.turns && c >= vFg) && c < gFg) return;
              } else this.setUnclosed(s, !0);
              this.held.set(a, {
                atMs: this.now(),
                turns: s.turns.length
              }), this.save(s);
            },
            remove: s => {
              const o = Jct(s),
                a = this.held.delete(o) || this.isUnclosed(s),
                l = this.records.call(s);
              if (this.records.remove(s), !a || l === void 0) {
                this.setUnclosed(s, !1), wc(s.agentId) && this.remember(oNn, s, nws);
                return;
              }
              this.remember(oNn, s, nws), this.save({
                ...l,
                endedAtMs: l.endedAtMs ?? l.lastHeardAtMs,
                turns: []
              });
            },
            move: s => {
              const o = this.records.calls(s.fromAgentId).map(a => a.callId);
              this.records.move(s);
              for (const a of o) {
                const l = {
                    agentId: s.fromAgentId,
                    callId: a
                  },
                  c = {
                    agentId: s.toAgentId,
                    callId: a
                  };
                wc(s.fromAgentId) && this.remember(oNn, l, nws);
                const u = this.held.get(Jct(l)),
                  h = this.held.delete(Jct(l)) || this.isUnclosed(l);
                u !== void 0 && this.held.set(Jct(c), u), h && this.setUnclosed(l, !1);
                const p = this.records.call(c);
                p?.connectedAtMs !== void 0 && wc(s.toAgentId) && (h || p.endedAtMs !== void 0) && (p.endedAtMs === void 0 && this.setUnclosed(c, !0), this.save(p));
              }
            },
            read: (s, o) => this.records.read(s, o)
          };
        }
        apply(t, e) {
          const n = this.unclosedRefs(),
            i = this.refs(oNn);
          for (const s of e) {
            const o = {
              agentId: t,
              callId: s.callId
            };
            if (this.held.has(Jct(o)) || n.some(c => jLi(c, o)) || i.some(c => jLi(c, o))) continue;
            const a = this.records.call(o),
              l = n60(t, s, a);
            (a === void 0 || l.endedAtMs !== void 0 && a.endedAtMs === void 0 || (l.endedAtMs !== void 0 || a.endedAtMs === void 0) && l.turns.length > a.turns.length || l.endedAtMs === void 0 && a.endedAtMs === void 0 && l.lastHeardAtMs > a.lastHeardAtMs) && this.records.write(l, {
              evictOlder: !0
            });
          }
          const r = i.filter(s => s.agentId !== t || e.some(o => o.callId === s.callId));
          r.length !== i.length && this.storeRefs(oNn, r);
        }
        closeUnclosed() {
          let t;
          for (const e of this.unclosedRefs()) {
            if (this.held.has(Jct(e))) continue;
            const n = this.records.call(e);
            if (n === void 0 || !wc(e.agentId)) {
              this.setUnclosed(e, !1);
              continue;
            }
            if (n.endedAtMs !== void 0) {
              this.save(n);
              continue;
            }
            const i = S0s(n) ?? 0;
            if (i > this.now()) {
              t = Math.min(t ?? i, i);
              continue;
            }
            const r = {
              ...n,
              endedAtMs: n.lastHeardAtMs
            };
            this.records.write(r, {}), this.save(r);
          }
          this.closeLater.value = t === void 0 ? void 0 : $l(() => this.closeUnclosed(), t - this.now() + 1e3);
        }
        reset() {
          this.held.clear(), this.closeLater.clear(), this.off = !1, this.closeUnclosed();
        }
        save(t) {
          this.off || this.saveCall(t.agentId, t60(t)).then(() => {
            t.endedAtMs !== void 0 && this.setUnclosed(t, !1);
          }, e => {
            if (Ts.from(e).code === tr.Unimplemented) {
              this.off = !0;
              return;
            }
            this.log.warn("voice call sync: could not save a call", a60(e));
          });
        }
        isUnclosed(t) {
          return this.unclosedRefs().some(e => jLi(e, t));
        }
        refs(t) {
          const e = this.storage.get(t, -1);
          if (e === void 0) return [];
          try {
            const n = JSON.parse(e);
            return Array.isArray(n) ? n.filter(fFg) : [];
          } catch {
            return [];
          }
        }
        unclosedRefs() {
          const t = this.storage.keys(-1, 1).filter(n => n.startsWith(SFl)).flatMap(n => {
              try {
                const i = JSON.parse(this.storage.get(n, -1) ?? "null");
                return fFg(i) ? [i] : [];
              } catch {
                return [];
              }
            }),
            e = new Map();
          for (const n of [...t, ...this.refs($Li)]) this.storage.get(tws(n), -1) !== void 0 && e.set(Jct(n), n);
          return [...e.values()];
        }
        setUnclosed(t, e) {
          const n = this.refs($Li).filter(i => !jLi(i, t));
          if (e) {
            const i = {
              agentId: t.agentId,
              callId: t.callId
            };
            this.storage.store(tws(t), JSON.stringify(i), -1, 1), this.storeRefs($Li, [...n, t]);
          } else this.storage.remove(tws(t), -1), this.storeRefs($Li, n);
        }
        remember(t, e, n) {
          const i = this.refs(t).filter(r => !jLi(r, e));
          this.storeRefs(t, [...i, e].slice(-n));
        }
        storeRefs(t, e) {
          if (e.length === 0) this.storage.remove(t, -1);else {
            const n = e.map(({
              agentId: i,
              callId: r
            }) => ({
              agentId: i,
              callId: r
            }));
            this.storage.store(t, JSON.stringify(n), -1, 1);
          }
        }
      };
    }
  }),
  yFg,
  kFl,
  wFl,
  CFl,
  iws,
  TFl = L({
    "composerVirtualRowHeights.js"() {
      "use strict";

      E(), Lu(), og(), JQr(), Bg(), yFg = 29, kFl = 52, wFl = 60, CFl = 36, iws = 36;
    }
  });
function SFg(t) {
  return t.speaker === "user" ? kFl : Math.max(wFl, Mts(t.text));
}
var kFg = L({
  "realtimeVoiceTurnEstimate.js"() {
    "use strict";

    E(), TFl(), Vg();
  }
});
function wFg(t) {
  return zgl({
    composer: t
  }).normalizationMode;
}
function l60(t, e) {
  return e.type !== qr.AI ? !1 : t === "active" ? e.grouping?.hasSentMessage === !0 : e.grouping?.hasText === !0 && e.grouping.capabilityType !== lo.SUMMARIZATION;
}
function c60(t, e) {
  if (e?.type !== qr.AI) return;
  const i = (t === "active" ? cTt(e.toolFormerData)?.message : e.capabilityType === lo.SUMMARIZATION ? void 0 : e.text)?.trim();
  return i === void 0 || i === "" ? void 0 : i;
}
function u60(t) {
  const e = t?.toolFormerData;
  return e?.status === "loading" && e.toolCall?.tool.case === "sendMessageToolCall";
}
function d60(t) {
  return t.type === qr.HUMAN && !vns(JPe(t));
}
function CFg(t) {
  return t.type === qr.HUMAN && t.grouping?.isSimulatedMsg !== !0 && !DKt(JPe(t));
}
function TFg(t, e) {
  return {
    isHuman: n => n.type === qr.HUMAN,
    startsATurn: d60,
    isTypedByThem: CFg,
    mayBeSaid: n => l60(t(), n),
    said: n => c60(t(), e(n.bubbleId)),
    words: n => e(n.bubbleId)?.text,
    lineId: n => n.bubbleId,
    get eachMessageStandsAlone() {
      return t() === "active";
    }
  };
}
var EFl = L({
  "realtimeVoiceUnheardMessages.js"() {
    "use strict";

    E(), ju(), og(), e7(), Vg(), hlt(), vTi();
  }
});
function h60(t) {
  let e = IFl.get(t);
  return e === void 0 && (e = new N6g({
    get: n => t.get(n, -1),
    keys: () => t.keys(-1, 0),
    store: (n, i) => t.store(n, i, -1, 0),
    remove: n => t.remove(n, -1)
  }, SFg, n => mFg(t, n)), IFl.set(t, e)), e;
}
function p60(t, e) {
  return EFg(t, e, NL0);
}
function m60(t, e) {
  return EFg(t, e, LL0);
}
function EFg(t, e, n) {
  const i = t.onDidChangeValue(-1, void 0, e);
  return (r, s, o) => i(a => {
    const l = n(a.key);
    l !== void 0 && r.call(s, l);
  }, void 0, o);
}
var IFl,
  xFl,
  AFl = L({
    "realtimeVoiceRecords.js"() {
      "use strict";

      E(), LC(), J0s(), bFg(), kFg(), EFl(), IFl = new WeakMap(), xFl = {
        isTypedByThem: CFg,
        lineId: t => t.bubbleId,
        serverLineId: t => t.serverBubbleId,
        stampedAtMs: bns
      };
    }
  });
function IFg(t) {
  return t === void 0 ? !1 : t.status.value === "needs_attention" || t.source !== "local" && t.hasPendingInteraction?.value === !0;
}
function f60(t) {
  const {
      agentReference: e,
      composerDataService: n,
      logService: i
    } = t,
    r = () => e.composerDataHandle.data,
    s = a => n.getComposerBubble(e.composerDataHandle, a),
    o = new AFg(e);
  return {
    reader: TFg(() => wFg(r()), s),
    clock: Q0s,
    log: {
      info: a => i.info(`${BLi} ${a}`),
      warn: (a, l) => i.warn(`${BLi} ${a}`, l)
    },
    get turnSignalComesWithTheRows() {
      return o.streamReadsTheTurn;
    },
    rows: () => r().fullConversationHeadersOnly ?? [],
    status: () => g60(e),
    isGone: () => e.isDisposed,
    turnIsInFlight: () => t.turnInFlightBecause(o.streamReadsTheTurn) !== void 0,
    whyInFlight: () => t.turnInFlightBecause(o.streamReadsTheTurn),
    rowsAtTheTurnEnd: () => o.rowsAtTheTurnEnd,
    submitFollowsTheQueueSetting: t.submitFollowsTheQueueSetting,
    isTheAgents: a => a.type === qr.AI,
    bodyIsLoaded: a => s(a.bubbleId) !== void 0,
    sendIsStillLoading: a => u60(s(a.bubbleId)),
    loadBodies: a => e.ensureConversationBodies(a.map(l => l.bubbleId)),
    newLineId: xi,
    watch: a => {
      const l = new Pt(),
        c = l.add(new ei());
      return c.value = xFg(e, o, a), e.onDidReplace !== void 0 && l.add(e.onDidReplace(() => {
        o.forget(), c.value = xFg(e, o, a), a.headerMoved();
      })), l.add(t.onDidEndCloudTurn(u => {
        u === e.header.id && (o.turnEnded(), a.changed());
      })), () => l.dispose();
    }
  };
}
function xFg(t, e, n) {
  const i = () => t.composerDataHandle.data,
    r = new Pt(),
    s = t.header;
  r.add(s.status.onChange(() => n.headerMoved()));
  const o = s.hasPendingInteraction;
  o !== void 0 && r.add(o.onChange(() => n.changed()));
  const a = t.connected;
  return a !== void 0 && r.add(a.onChange(() => n.changed())), r.add(On(Mx(l => (jn(q_(() => {
    const c = i(),
      u = c.fullConversationHeadersOnly ?? [],
      d = u.map(h => h.grouping?.hasSentMessage === !0 ? `${h.bubbleId}:${h.grouping.toolFormerStatus ?? ""}` : "").join(`
`);
    return [c.status, c.abortReason, c.chatGenerationUUID, c.queueItems?.length, u.length, u.at(-1)?.bubbleId, d];
  }, () => {
    e.composerChanged(), n.changed();
  }, {
    defer: !0
  })), l)))), r;
}
function g60(t) {
  const e = t.header,
    n = t.composerDataHandle.data;
  return {
    local: e.source === "local",
    coordinator: jf(e),
    parked: IFg(e),
    pendingInteraction: e.hasPendingInteraction?.value === !0,
    header: e.status.value,
    turn: v60(n.status),
    abortReason: n.abortReason,
    generationId: n.chatGenerationUUID,
    queued: (n.queueItems ?? []).map(i => i.query)
  };
}
function v60(t) {
  switch (t) {
    case "none":
      return;
    case "generating":
    case "aborted":
    case "completed":
      return t;
  }
}
var AFg,
  _60 = L({
    "realtimeVoiceListener.js"() {
      "use strict";

      E(), Z0s(), _i(), ju(), Ve(), ta(), ZB(), EFl(), _Fl(), AFg = class {
        constructor(t) {
          this.agentReference = t;
        }
        get isOrdinaryCloudAgent() {
          const t = this.agentReference.header;
          return t.source === "cloud" && !jf(t);
        }
        get streamReadsTheTurn() {
          return this.isOrdinaryCloudAgent && this.agentReference.connected?.value === !0;
        }
        get rowsAtTheTurnEnd() {
          return this.isOrdinaryCloudAgent ? this.rowsAtTheEnd : void 0;
        }
        turnEnded() {
          const t = this.agentReference.composerDataHandle.data;
          this.rowsAtTheEnd = t.status === "generating" ? t.fullConversationHeadersOnly?.length ?? 0 : void 0;
        }
        composerChanged() {
          const t = this.agentReference.composerDataHandle.data;
          this.rowsAtTheEnd !== void 0 && (t.status !== "generating" || (t.fullConversationHeadersOnly?.length ?? 0) < this.rowsAtTheEnd) && (this.rowsAtTheEnd = void 0);
        }
        forget() {
          this.rowsAtTheEnd = void 0;
        }
      };
    }
  });
function b60(t, e) {
  return uFg(t, e) ? "steered" : e.some(i => !t.has(i.bubbleId) && i.grouping?.isSteer !== !0 && i.type === qr.HUMAN) ? "stopped" : "queued";
}
function y60(t, e) {
  for (const n of e) {
    const i = t.getComposerDataIfLoadedReactive?.(n);
    if (i != null) {
      if (i.hasBlockingPendingActions === !0) return !0;
      continue;
    }
    if (t.allComposersData?.allComposers?.some(s => s.composerId === n && s.hasBlockingPendingActions === !0) === !0) return !0;
  }
  return !1;
}
function S60(t, {
  blockedOnlyByAChild: e,
  ownCloudApproval: n
}) {
  const i = t.composerDataHandle.data,
    r = t.header,
    s = r?.source !== "local" && r?.hasPendingInteraction?.value === !0;
  if (r?.status?.value !== "needs_attention" && !s && !n) return !1;
  const o = r.hasPendingInteraction?.value === !0 || i.hasPendingPlan === !0 || n || i.hasBlockingPendingActions === !0 && !e;
  return !(jf(r) && !w60(t) && !o);
}
function k60(t, e) {
  const n = t.composerDataHandle.data;
  if (n.status === "generating") return !0;
  const i = t.header;
  if (i?.source !== "cloud" || i.status?.value !== "in_progress") return !1;
  const r = t.backgroundComposerData;
  if (r?.status === void 0) return !0;
  if (r.isKilled === !0) return !1;
  const s = HKt({
    legacyStatus: r.status,
    workflowStatus: r.workflowStatus
  });
  return e ? s : lvl({
    legacyStatus: r.status,
    workflowStatus: r.workflowStatus,
    hasPendingQueueItems: (n.queueItems?.length ?? 0) > 0
  });
}
function w60(t) {
  return RFg(t, !1) !== void 0;
}
function RFg(t, e) {
  if (e) return PFg(t);
  const n = t.composerDataHandle.data;
  return PFg(t) ?? ((n.queueItems?.length ?? 0) !== 0 ? "queued follow-up" : void 0) ?? (t.header?.status?.value === "in_progress" ? "header in_progress" : void 0);
}
function PFg(t) {
  const e = t.composerDataHandle.data;
  return e.status === "generating" ? "generating" : e.chatGenerationUUID !== void 0 ? "generation id" : void 0;
}