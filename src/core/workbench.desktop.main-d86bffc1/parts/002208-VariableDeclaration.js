var Hmp,
  _Z_ = W({
    "realtimeVoiceHeldAgent.js"() {
      "use strict";

      I(), Ohp(), Nu(), uu(), xo(), CC(), KX_(), lpe(), f$e(), R6n(), Jhe(), lL(), Yw(), GMo(), y7o(), Ehr(), A7o(), hZ_(), E7o(), v7o(), Hmp = class {
        constructor(e, t) {
          this.agentReference = e, this.services = t;
        }
        isGone() {
          return this.agentReference.isDisposed;
        }
        isParked() {
          const e = this.agentReference.header;
          return Omp(e) || e.status.value === "in_progress" && this.listener?.pauseIsOpen === !0;
        }
        sendWouldAbortAPark() {
          return gZ_(this.agentReference, {
            blockedOnlyByAChild: this.blockedOnlyByAChild(),
            ownCloudApproval: this.ownCloudApprovalIsPending()
          });
        }
        whenSubmittable() {
          const e = this.agentReference.workspaceFactory;
          return this.agentReference.header?.source === "local" && e !== void 0 ? Nit(e, P1.Composer, A6n) : void 0;
        }
        submitTakesTheQueueSetting() {
          return fZ_(this.agentReference, this.forceSubmitTheWayTypingWould());
        }
        async relay(e, t) {
          if (this.isGone()) return {
            kind: "refused",
            refusal: "agent-unavailable"
          };
          const n = this.listener?.requestOf(e),
            i = this.forceSubmitTheWayTypingWould(),
            r = t ? new Set((this.agentReference.composerDataHandle.data.fullConversationHeadersOnly ?? []).map(u => u.bubbleId)) : void 0,
            s = () => {
              if (r === void 0) return {
                kind: "accepted"
              };
              let u = pZ_(r, this.agentReference.composerDataHandle.data.fullConversationHeadersOnly ?? []);
              return u === "queued" && i && (u = "stopped"), u === "stopped" && !i && (u = void 0), u === void 0 ? {
                kind: "accepted"
              } : {
                kind: "accepted",
                handover: u
              };
            };
          let o;
          const a = new Promise(u => {
              o = u;
            }),
            c = this.agentReference.submitMessage(e.request, {
              ...(n === void 0 ? {} : {
                forceBubbleId: n.lineId
              }),
              ...ymp,
              context: zS(),
              sentByVoiceCall: !0,
              forceSubmit: i,
              modifierKeyStatus: OA_(void 0),
              preferSteer: this.steersARunningTurn(),
              onDidSendRequest: () => {
                o?.();
              }
            }).then(() => ({
              settled: "ok"
            }), u => ({
              settled: "error",
              error: u
            }));
          if (t) {
            const u = await Promise.race([c.then(h => ({
              kind: "submit",
              result: h
            })), a.then(() => ({
              kind: "started"
            }))]);
            if (u.kind === "started") {
              const h = s();
              return c.then(p => {
                p.settled === "error" && this.services.logService.error(`${M7n} composer submit failed after the receipt`, p.error);
              }), h;
            }
            if (u.result.settled === "error") throw u.result.error;
            return s();
          }
          const l = await c;
          if (l.settled === "error") throw l.error;
          return {
            kind: "accepted"
          };
        }
        async readWrittenLines(e) {
          const {
              composerDataService: t
            } = this.services,
            n = this.agentReference.composerDataHandle,
            i = t.getComposerData(n),
            r = (i?.fullConversationHeadersOnly ?? []).filter(l => l.type === kr.HUMAN || l.type === kr.AI),
            s = l => t.getComposerBubble(n, l),
            o = Lmp(() => Dmp(i), s);
          let a = [],
            c = r.length;
          for (; c > 0 && a.length < e;) {
            const l = Math.max(0, c - e);
            await this.agentReference.ensureConversationBodies(r.slice(l, c).map(u => u.bubbleId)), c = l, a = TY_(o, r.slice(c), e);
          }
          return a.map(({
            row: l,
            id: u,
            writer: h,
            text: p
          }) => {
            const g = s(l.bubbleId);
            return {
              id: u,
              writer: h,
              text: p,
              atMs: g === void 0 ? void 0 : NKi(g),
              serverId: l.serverBubbleId
            };
          });
        }
        listen(e) {
          if (this.agentReference.header?.status !== void 0) return this.listener = new Php(lZ_({
            agentReference: this.agentReference,
            composerDataService: this.services.composerDataService,
            logService: this.services.logService,
            onDidEndCloudTurn: this.services.agents.onDidEndCloudTurn,
            turnInFlightBecause: t => Ump(this.agentReference, t),
            submitFollowsTheQueueSetting: () => this.submitTakesTheQueueSetting()
          }), e), this.listener;
        }
        anchor(e) {
          return AY_(e, this.agentReference.composerDataHandle.data.fullConversationHeadersOnly, x7o);
        }
        forceSubmitTheWayTypingWould() {
          return NA_({
            queueDefaultBehavior: this.services.configurationService.getValue(Qre),
            promptInputForceSubmit: void 0
          });
        }
        steersARunningTurn() {
          return !this.services.experimentService.checkFeatureGate(vmp, {
            disableExposureLog: !0
          });
        }
        ownCloudApprovalIsPending() {
          const e = this.agentReference.header?.id;
          return e === void 0 || e.length === 0 ? !1 : this.services.agents.hasPendingCloudApproval(e);
        }
        blockedOnlyByAChild() {
          const e = this.agentReference.composerDataHandle.data.subagentComposerIds;
          return !Kte(this.agentReference.header) || e === void 0 || e.length === 0 || !mZ_(this.services.composerDataService, e) || this.recentBubbleBodyIsMissing() || this.ownQuestionIsPending() ? !1 : !this.services.composerDataService.getIsBlockingUserDecision(this.agentReference.composerDataHandle);
        }
        ownQuestionIsPending() {
          return this.services.composerUtilsService.getHasPendingQuestionnaireAwaitingInput(this.agentReference.composerDataHandle);
        }
        recentBubbleBodyIsMissing() {
          const t = this.agentReference.composerDataHandle.data.fullConversationHeadersOnly;
          for (let n = t.length - 1; n >= 0; n--) {
            const i = t[n];
            if (i === void 0) continue;
            if (i.type === kr.HUMAN) return !1;
            const r = i.grouping?.toolFormerTool;
            if (!(r !== void 0 && r !== ct.ASK_QUESTION) && this.services.composerDataService.getComposerBubble(this.agentReference.composerDataHandle, i.bubbleId) === void 0) return !0;
          }
          return !1;
        }
      };
    }
  });
function bZ_(e) {
  const t = Wo.from(e);
  return _Y_(t.code, t.message, t.findDetails(Mb));
}
var R7o,
  M7o,
  cQ,
  Wmp,
  Gmp,
  THe,
  jmp,
  mst,
  pne,
  Vmp,
  Mhr,
  Rae = W({
    "realtimeVoiceService.js"() {
      "use strict";

      I(), fm(), Su(), y3n(), b3n(), Sn(), gn(), Lr(), Ct(), we(), qn(), eo(), Mn(), nt(), Xa(), rIe(), Ohp(), Ehr(), rl(), p9(), ea(), eh(), lT(), wo(), Ks(), Ul(), Nd(), Ihr(), Xn(), sd(), Vn(), Thr(), v7o(), y7o(), qX_(), _Z_(), A7o(), xmp(), BIo(), Rp(), R7o = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), M7o = e => {
        throw TypeError(e);
      }, cQ = (e, t) => (n, i) => t(n, i, e), Wmp = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && M7o("Object expected");
          var i, r;
          n && (i = t[R7o("asyncDispose")]), i === void 0 && (i = t[R7o("dispose")], n && (r = i)), typeof i != "function" && M7o("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, Gmp = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, THe = "glass_realtime_voice", jmp = 500, mst = e => `${M7n} ${e}`, pne = Zu("realtimeVoiceService"), Vmp = 1e4, Mhr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
          super(), this.aiService = e, this.voiceInputService = t, this.experimentService = n, this.logService = i, this.composerDataService = r, this.agents = s, this.configurationService = o, this.storageService = a, this.composerUtilsService = c, this.cursorAuthenticationService = l, this.productService = h, this.instantiationService = p, this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event, this._onDidChangeTrayState = this._register(new be()), this.onDidChangeTrayState = this._onDidChangeTrayState.event, this._onDidChangeDefaultVoice = this._register(new be()), this.onDidChangeDefaultVoice = this._onDidChangeDefaultVoice.event, this.writingVoiceSettings = !1, this.rowsInFlight = new Set(), this.turnsPerChunk = mZt;
          const v = this._register(new We());
          this.onDidChangeCalls = aZ_(this.storageService, v), this.onDidChangeCallTurns = cZ_(this.storageService, v), this.records = oZ_(this.storageService), this.callSync = this._register(new Imp(this.records, async (A, M) => {
            await (await this.aiService.backgroundComposerClient()).saveCloudAgentVoiceCall(new spo({
              bcId: A,
              call: M
            }));
          }, this.storageService, {
            warn: (A, ...M) => this.logService.warn(mst(A), ...M)
          })), {
            controller: this.controller,
            lineAudio: this.lineAudio
          } = BX_({
            isEnabled: () => this.realtimeVoiceEnabled(),
            begin: A => this.begin(A),
            readThrown: bZ_,
            open: A => this.openSession({
              ...A,
              inputDeviceId: ph(this.storageService, "voiceModeInputDeviceId")
            }),
            records: {
              write: (A, M) => A.endedAtMs !== void 0 && A.agentId === this.draftCall?.draftId ? this.callSync.controllerRecords.remove(A) : this.callSync.controllerRecords.write(A, M),
              remove: A => this.callSync.controllerRecords.remove(A),
              move: A => this.callSync.controllerRecords.move(A),
              read: (A, M) => this.callSync.controllerRecords.read(A, M)
            },
            log: {
              info: A => this.logService.info(mst(A)),
              warn: (A, ...M) => this.logService.warn(mst(A), ...M),
              error: (A, ...M) => this.logService.error(mst(A), ...M)
            },
            newCallId: () => this.newCallId(),
            telemetry: A => this.sendRow(A),
            onDidChangeState: A => this._onDidChangeState.fire(A),
            settings: bmp(this.storageService),
            saveVoice: A => this.saveVoice(A),
            readDefaultVoice: () => this.readDefaultVoice(),
            onDidChangeDefaultVoice: () => this._onDidChangeDefaultVoice.fire()
          });
          const b = async () => {
            this.controller.hangUp("window_closed"), await op(Promise.allSettled([...this.rowsInFlight]), jmp);
          };
          this._register(u instanceof hne ? u.registerProcessParticipant({
            id: "realtime-voice-call",
            order: 1,
            start: () => {},
            stop: b
          }) : u.onWillShutdown(A => A.join(b(), {
            id: "join.realtimeVoiceCall",
            label: "Sending the voice call's last rows"
          })));
          let y = this.realtimeVoiceEnabled();
          const w = () => {
            for (const A of f.loadedAgentIds()) this.callSync.apply(A, f.getCalls(A));
          };
          y && (this.controller.refreshDefaultVoice(), this.callSync.closeUnclosed(), w()), this._register(f.onDidChange(A => {
            y && this.callSync.apply(A, f.getCalls(A));
          })), this._register(n.onDidChangeGates(() => {
            const A = y;
            y = this.realtimeVoiceEnabled(), y && !A && (this.controller.refreshDefaultVoice(), this.callSync.closeUnclosed(), w());
          })), this._register(g.onDidChangeFocus(A => {
            A && y && this.controller.refreshDefaultVoice();
          }));
          let E = l.getCurrentAuthId();
          this._register(l.onDidChangeAccessToken(() => {
            if (l.getCurrentAuthId() !== E) {
              E = l.getCurrentAuthId();
              const A = y;
              y = this.realtimeVoiceEnabled(), this.controller.resetDefaultVoice(), this.callSync.reset(), (A || y) && this.controller.dismissFailure(), y && this.controller.refreshDefaultVoice();
            }
          }));
          const x = this._register(new We());
          this.onDidChangeStoredVoiceSettings = VX_(this.storageService, x), x.add(GX_(this.storageService, x)(A => {
            this.writingVoiceSettings || this.controller.applySettings(A);
          }));
        }
        getState() {
          return this.controller.state;
        }
        getCalls(e) {
          return this.records.calls(e);
        }
        getCall(e) {
          return this.records.header(e);
        }
        getCallTurns(e, t) {
          return this.records.chunk(e, t);
        }
        deriveCardState(e) {
          return ZX_(this.storageService, e, this.controller.state, Date.now());
        }
        staleAtMs(e) {
          return wmp(this.storageService, e);
        }
        getTrayState() {
          return this.call?.tray ?? "closed";
        }
        setTrayState(e) {
          const t = this.call;
          t === void 0 || t.tray === e || (t.tray = e, e === "settings" && this.uiOpened("full_menu"), this._onDidChangeTrayState.fire());
        }
        uiOpened(e) {
          this.controller.uiOpened(e);
        }
        start(e, t, n) {
          return this.draftCall = n === void 0 ? void 0 : {
            draftId: e.agentId,
            send: n
          }, this.controller.start(e, t);
        }
        realtimeVoiceEnabled() {
          return this.experimentService.checkFeatureGate(THe, {
            disableExposureLog: !0
          });
        }
        begin(e) {
          const t = this.voiceInputService.reserveMicrophone();
          if (t === void 0) return {
            kind: "refused",
            failure: {
              code: "dictation-active",
              message: "Stop dictation before starting a voice session."
            }
          };
          const n = new We(),
            i = {
              tray: "closed",
              microphone: t,
              signal: e,
              agentLease: n,
              archiveWatch: n.add(new on()),
              ended: !1
            };
          return this.call = i, {
            kind: "begun",
            host: {
              userName: this.cursorAuthenticationService.getCachedAccountProfile()?.displayName,
              mint: r => this.mint(i, r.agentId),
              holdAgent: r => this.holdAgent(i, r.agentId),
              end: () => {
                i.ended = !0, i.agentLease.dispose(), i.microphone.dispose(), this.call === i && (this.call = void 0);
              }
            }
          };
        }
        setMuted(e) {
          this.controller.setMuted(e);
        }
        getLineAudio() {
          return this.lineAudio();
        }
        setVoiceSettings(e) {
          this.writingVoiceSettings = !0;
          try {
            WX_(this.storageService, {
              current: this.controller.settings,
              next: e
            });
          } finally {
            this.writingVoiceSettings = !1;
          }
          this.controller.pickCallSettings(e);
        }
        getStoredVoiceSettings() {
          return jX_(this.storageService);
        }
        storeVoiceSetting(e, t) {
          Lv(this.storageService, e, t);
        }
        getDefaultVoice() {
          return this.controller.defaultVoice;
        }
        pickDefaultVoice(e) {
          this.controller.pickDefaultVoice(e);
        }
        async readDefaultVoice() {
          const e = await this.aiService.aiClient(),
            {
              voiceId: t
            } = await e.getRealtimeVoice({});
          return tdp(t);
        }
        async saveVoice(e) {
          var t = [];
          try {
            const r = this.cursorAuthenticationService.getCurrentAuthId(),
              s = new AbortController(),
              o = Chr.setTimer(() => s.abort(new Error("voice save timed out")), Vmp),
              a = Wmp(t, Wre(s.signal));
            try {
              const c = await BP(this.aiService.aiClient(), a.token);
              this.cursorAuthenticationService.getCurrentAuthId() === r && (await c.setRealtimeVoice(e, {
                signal: s.signal
              }));
            } finally {
              o();
            }
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            Gmp(t, n, i);
          }
        }
        async holdAgent(e, t) {
          const n = await this.agents.acquire(t).catch(o => {
            this.logService.warn(mst("agent was not taken"), o);
          });
          if (n === void 0) throw this.logService.warn(mst("this window cannot hold the agent")), new Error("this window cannot hold the agent");
          if (e.ended) {
            n.dispose();
            return;
          }
          const i = this.draftCall?.draftId === t ? this.draftCall : void 0;
          i !== void 0 && (e.draft = new Smp(n, i.send, {
            acquire: o => this.agents.acquire(o)
          }));
          const r = e.draft ?? n;
          e.agentLease.add(r);
          const s = () => {
            const o = r.header?.isArchived;
            e.archiveWatch.value = o?.onChange(a => {
              a && !e.ended && this.controller.hangUp("agent_archived");
            }), o?.value === !0 && this.controller.hangUp("agent_archived");
          };
          return e.watchArchive = s, s(), new Hmp(r, {
            composerDataService: this.composerDataService,
            composerUtilsService: this.composerUtilsService,
            agents: this.agents,
            configurationService: this.configurationService,
            experimentService: this.experimentService,
            logService: this.logService
          });
        }
        moveAgent(e) {
          this.controller.moveAgent(e);
          const t = this.call,
            n = t?.draft;
          if (t === void 0 || n === void 0) return;
          t.archiveWatch.clear();
          const i = n.follow(e);
          t.settling = i, i.then(() => {
            !t.ended && t.settling === i && t.watchArchive?.();
          });
        }
        hangUp() {
          this.controller.hangUp();
        }
        dismissFailure() {
          this.controller.dismissFailure();
        }
        dispose() {
          this.hangUp(), super.dispose();
        }
        openSession(e) {
          return smp(e);
        }
        newCallId() {
          return `call-${zn()}`;
        }
        sendRow(e) {
          const t = pY_(e, {
            client: this.agents.surface,
            platform: Di ? "darwin" : Ho ? "win32" : "linux",
            app_version: this.productService.version
          });
          this.analytics ??= this._register(this.instantiationService.createInstance(fb, {
            service: wVt
          }));
          const n = this.analytics.get().then(i => i.submitLogs({
            logs: [new u_o({
              level: hY_(e) ? nXi.WARN : nXi.INFO,
              message: dY_(e),
              metadata: t,
              timestamp: BigInt(Date.now())
            })]
          })).catch(i => this.logService.warn(mst("call row not sent"), i));
          this.rowsInFlight.add(n), n.finally(() => this.rowsInFlight.delete(n));
        }
        async mint(e, t) {
          const i = await (await this.aiService.aiClient()).mintRealtimeVoiceSecret({
            agentId: t
          }, {
            signal: e.signal
          });
          return SY_(i);
        }
      }, Mhr = re([cQ(0, ju), cQ(1, vLe), cQ(2, zr), cQ(3, Gn), cQ(4, Qs), cQ(5, _7o), cQ(6, qt), cQ(7, _n), cQ(8, HR), cQ(9, Xs), cQ(10, Ed), cQ(11, Ko), cQ(12, wt), cQ(13, ec), cQ(14, ytr)], Mhr), un(pne, Mhr, 1, 1);
    }
  });
import { c as D7o } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as yZ_, useRef as P7o, useSyncExternalStore as SZ_ } from "./react-runtime/react/esm-index-production.js";
function qmp(e) {
  return typeof e == "function" ? e : () => e.dispose();
}
function zmp(e) {
  const t = D7o(3);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    windowStart: 0,
    attaches: 0,
    warned: !1
  }, t[0] = n) : n = t[0];
  const i = P7o(n);
  let r;
  return t[1] !== e ? (r = () => {
    const s = i.current;
    if (s.warned) return;
    const o = Date.now();
    o - s.windowStart > L7o && (s.windowStart = o, s.attaches = 0), s.attaches = s.attaches + 1, s.attaches >= Ymp && (s.warned = !0, console.warn(`[${e}] re-subscribed ${s.attaches} times within ${L7o}ms. The source changes identity every render; memoize the adapter (useCallback/useMemo) or pass the raw event field.`));
  }, t[1] = e, t[2] = r) : r = t[2], r;
}
function zx(e, t, n) {
  const i = D7o(6),
    r = n?.isEqual ?? Object.is,
    s = P7o(void 0),
    o = P7o(!1),
    a = zmp("useServiceEventState");
  let c;
  i[0] !== r || i[1] !== t ? (c = () => {
    const p = s.current;
    if (p !== void 0 && !o.current && p.read === t) return p.value;
    o.current = !1;
    const g = t();
    return p !== void 0 && r(p.value, g) ? (p.read = t, p.value) : (s.current = {
      value: g,
      read: t
    }, g);
  }, i[0] = r, i[1] = t, i[2] = c) : c = i[2];
  const l = c;
  let u;
  return i[3] !== a || i[4] !== e ? (u = p => {
    if (e === void 0) return kZ_;
    a();
    const g = e(() => {
      o.current = !0, p();
    });
    return o.current = !0, p(), qmp(g);
  }, i[3] = a, i[4] = e, i[5] = u) : u = i[5], SZ_(u, l, l);
}
function kZ_() {}
function Kmp(e, t) {
  const n = D7o(7),
    i = pu(t),
    r = zmp("useServiceEvent");
  let s;
  n[0] !== i || n[1] !== r || n[2] !== e ? (s = () => {
    if (e === void 0) return;
    r();
    const a = e(c => i.current(c));
    return qmp(a);
  }, n[0] = i, n[1] = r, n[2] = e, n[3] = s) : s = n[3];
  let o;
  n[4] !== r || n[5] !== e ? (o = [e, r], n[4] = r, n[5] = e, n[6] = o) : o = n[6], yZ_(s, o);
}
var L7o,
  Ymp,
  mne = W({
    "use-service-event-state.react.js"() {
      "use strict";

      I(), mi(), L7o = 1e3, Ymp = 15;
    }
  }),
  N7o,
  O7o,
  Xmp = W({
    "contextUsageCanvasConstants.js"() {
      "use strict";

      I(), N7o = "contextUsage", O7o = "__context_usage_canvas_top__";
    }
  }),
  Zmp = {};
rc(Zmp, {
  CONTEXT_USAGE_CANVAS_SOURCE: () => Qmp
});