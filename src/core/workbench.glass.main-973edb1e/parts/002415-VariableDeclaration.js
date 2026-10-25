var MFg,
  C60 = L({
    "realtimeVoiceHeldAgent.js"() {
      "use strict";

      E(), T6g(), ju(), Lu(), ba(), LC(), yFl(), Qpe(), Eie(), $ze(), ZB(), IM(), zd(), aRi(), ULi(), J0s(), AFl(), _60(), EFl(), _Fl(), MFg = class {
        constructor(t, e) {
          this.agentReference = t, this.services = e;
        }
        isGone() {
          return this.agentReference.isDisposed;
        }
        isParked() {
          const t = this.agentReference.header;
          return IFg(t) || t.status.value === "in_progress" && this.listener?.pauseIsOpen === !0;
        }
        sendWouldAbortAPark() {
          return S60(this.agentReference, {
            blockedOnlyByAChild: this.blockedOnlyByAChild(),
            ownCloudApproval: this.ownCloudApprovalIsPending()
          });
        }
        whenSubmittable() {
          const t = this.agentReference.workspaceFactory;
          return this.agentReference.header?.source === "local" && t !== void 0 ? AG(t, Oc.Composer, tme) : void 0;
        }
        submitTakesTheQueueSetting() {
          return k60(this.agentReference, this.forceSubmitTheWayTypingWould());
        }
        async relay(t, e) {
          if (this.isGone()) return {
            kind: "refused",
            refusal: "agent-unavailable"
          };
          const n = this.listener?.requestOf(t),
            i = this.forceSubmitTheWayTypingWould(),
            r = e ? new Set((this.agentReference.composerDataHandle.data.fullConversationHeadersOnly ?? []).map(u => u.bubbleId)) : void 0,
            s = () => {
              if (r === void 0) return {
                kind: "accepted"
              };
              let u = b60(r, this.agentReference.composerDataHandle.data.fullConversationHeadersOnly ?? []);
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
            l = this.agentReference.submitMessage(t.request, {
              ...(n === void 0 ? {} : {
                forceBubbleId: n.lineId
              }),
              ...bFl,
              context: Ly(),
              sentByVoiceCall: !0,
              forceSubmit: i,
              modifierKeyStatus: oRi(void 0),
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
          if (e) {
            const u = await Promise.race([l.then(d => ({
              kind: "submit",
              result: d
            })), a.then(() => ({
              kind: "started"
            }))]);
            if (u.kind === "started") {
              const d = s();
              return l.then(h => {
                h.settled === "error" && this.services.logService.error(`${BLi} composer submit failed after the receipt`, h.error);
              }), d;
            }
            if (u.result.settled === "error") throw u.result.error;
            return s();
          }
          const c = await l;
          if (c.settled === "error") throw c.error;
          return {
            kind: "accepted"
          };
        }
        async readWrittenLines(t) {
          const {
              composerDataService: e
            } = this.services,
            n = this.agentReference.composerDataHandle,
            i = e.getComposerData(n),
            r = (i?.fullConversationHeadersOnly ?? []).filter(c => c.type === qr.HUMAN || c.type === qr.AI),
            s = c => e.getComposerBubble(n, c),
            o = TFg(() => wFg(i), s);
          let a = [],
            l = r.length;
          for (; l > 0 && a.length < t;) {
            const c = Math.max(0, l - t);
            await this.agentReference.ensureConversationBodies(r.slice(c, l).map(u => u.bubbleId)), l = c, a = ML0(o, r.slice(l), t);
          }
          return a.map(({
            row: c,
            id: u,
            writer: d,
            text: h
          }) => {
            const p = s(c.bubbleId);
            return {
              id: u,
              writer: d,
              text: h,
              atMs: p === void 0 ? void 0 : bns(p),
              serverId: c.serverBubbleId
            };
          });
        }
        listen(t) {
          if (this.agentReference.header?.status !== void 0) return this.listener = new k6g(f60({
            agentReference: this.agentReference,
            composerDataService: this.services.composerDataService,
            logService: this.services.logService,
            onDidEndCloudTurn: this.services.agents.onDidEndCloudTurn,
            turnInFlightBecause: e => RFg(this.agentReference, e),
            submitFollowsTheQueueSetting: () => this.submitTakesTheQueueSetting()
          }), t), this.listener;
        }
        anchor(t) {
          return OL0(t, this.agentReference.composerDataHandle.data.fullConversationHeadersOnly, xFl);
        }
        forceSubmitTheWayTypingWould() {
          return Ugl({
            queueDefaultBehavior: this.services.configurationService.getValue(dW),
            promptInputForceSubmit: void 0
          });
        }
        steersARunningTurn() {
          return !this.services.experimentService.checkFeatureGate(oFg, {
            disableExposureLog: !0
          });
        }
        ownCloudApprovalIsPending() {
          const t = this.agentReference.header?.id;
          return t === void 0 || t.length === 0 ? !1 : this.services.agents.hasPendingCloudApproval(t);
        }
        blockedOnlyByAChild() {
          const t = this.agentReference.composerDataHandle.data.subagentComposerIds;
          return !jf(this.agentReference.header) || t === void 0 || t.length === 0 || !y60(this.services.composerDataService, t) || this.recentBubbleBodyIsMissing() || this.ownQuestionIsPending() ? !1 : !this.services.composerDataService.getIsBlockingUserDecision(this.agentReference.composerDataHandle);
        }
        ownQuestionIsPending() {
          return this.services.composerUtilsService.getHasPendingQuestionnaireAwaitingInput(this.agentReference.composerDataHandle);
        }
        recentBubbleBodyIsMissing() {
          const e = this.agentReference.composerDataHandle.data.fullConversationHeadersOnly;
          for (let n = e.length - 1; n >= 0; n--) {
            const i = e[n];
            if (i === void 0) continue;
            if (i.type === qr.HUMAN) return !1;
            const r = i.grouping?.toolFormerTool;
            if (!(r !== void 0 && r !== St.ASK_QUESTION) && this.services.composerDataService.getComposerBubble(this.agentReference.composerDataHandle, i.bubbleId) === void 0) return !0;
          }
          return !1;
        }
      };
    }
  });
function T60(t) {
  const e = Ts.from(t);
  return TL0(e.code, e.message, e.findDetails(Mb));
}
var RFl,
  PFl,
  Zle,
  DFg,
  NFg,
  eDe,
  LFg,
  OFg,
  kAt,
  HG,
  FFg,
  rws,
  WG = L({
    "realtimeVoiceService.js"() {
      "use strict";

      E(), Gd(), qu(), UTi(), BTi(), ur(), Xn(), fo(), qt(), Ve(), Ri(), ta(), Un(), kt(), au(), rBe(), T6g(), J0s(), Hl(), t7(), Ss(), jc(), cC(), Rs(), bs(), bd(), jp(), rNn(), Xi(), wu(), er(), Z0s(), _Fl(), ULi(), JO0(), C60(), AFl(), bFg(), rhl(), Hu(), RFl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), PFl = t => {
        throw TypeError(t);
      }, Zle = (t, e) => (n, i) => e(n, i, t), DFg = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && PFl("Object expected");
          var i, r;
          n && (i = e[RFl("asyncDispose")]), i === void 0 && (i = e[RFl("dispose")], n && (r = i)), typeof i != "function" && PFl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, NFg = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, eDe = "glass_realtime_voice", LFg = "glass_realtime_voice_new_agent", OFg = 500, kAt = t => `${BLi} ${t}`, HG = gl("realtimeVoiceService"), FFg = 1e4, rws = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
          super(), this.aiService = t, this.voiceInputService = e, this.experimentService = n, this.logService = i, this.composerDataService = r, this.agents = s, this.configurationService = o, this.storageService = a, this.composerUtilsService = l, this.cursorAuthenticationService = c, this.productService = d, this.instantiationService = h, this._onDidChangeState = this._register(new Ze()), this.onDidChangeState = this._onDidChangeState.event, this._onDidChangeTrayState = this._register(new Ze()), this.onDidChangeTrayState = this._onDidChangeTrayState.event, this._onDidChangeDefaultVoice = this._register(new Ze()), this.onDidChangeDefaultVoice = this._onDidChangeDefaultVoice.event, this.writingVoiceSettings = !1, this.rowsInFlight = new Set(), this.turnsPerChunk = G3n;
          const g = this._register(new Pt());
          this.onDidChangeCalls = p60(this.storageService, g), this.onDidChangeCallTurns = m60(this.storageService, g), this.records = h60(this.storageService), this.callSync = this._register(new _Fg(this.records, async (w, T) => {
            await (await this.aiService.backgroundComposerClient()).saveCloudAgentVoiceCall(new AYa({
              bcId: w,
              call: T
            }));
          }, this.storageService, {
            warn: (w, ...T) => this.logService.warn(kAt(w), ...T)
          })), {
            controller: this.controller,
            lineAudio: this.lineAudio
          } = qO0({
            isEnabled: () => this.realtimeVoiceEnabled(),
            begin: w => this.begin(w),
            readThrown: T60,
            open: w => this.openSession({
              ...w,
              inputDeviceId: Lh(this.storageService, "voiceModeInputDeviceId")
            }),
            records: {
              write: (w, T) => w.endedAtMs !== void 0 && w.agentId === this.draftCall?.draftId ? this.callSync.controllerRecords.remove(w) : this.callSync.controllerRecords.write(w, T),
              remove: w => this.callSync.controllerRecords.remove(w),
              move: w => this.callSync.controllerRecords.move(w),
              read: (w, T) => this.callSync.controllerRecords.read(w, T)
            },
            log: {
              info: w => this.logService.info(kAt(w)),
              warn: (w, ...T) => this.logService.warn(kAt(w), ...T),
              error: (w, ...T) => this.logService.error(kAt(w), ...T)
            },
            newCallId: () => this.newCallId(),
            telemetry: w => this.sendRow(w),
            onDidChangeState: w => this._onDidChangeState.fire(w),
            settings: lFg(this.storageService),
            saveVoice: w => this.saveVoice(w),
            readDefaultVoice: () => this.readDefaultVoice(),
            onDidChangeDefaultVoice: () => this._onDidChangeDefaultVoice.fire()
          });
          const _ = async () => {
            this.controller.hangUp("window_closed"), await Xd(Promise.allSettled([...this.rowsInFlight]), OFg);
          };
          this._register(u instanceof Hie ? u.registerProcessParticipant({
            id: "realtime-voice-call",
            order: 1,
            start: () => {},
            stop: _
          }) : u.onWillShutdown(w => w.join(_(), {
            id: "join.realtimeVoiceCall",
            label: "Sending the voice call's last rows"
          })));
          let b = this.realtimeVoiceEnabled();
          const y = () => {
            for (const w of f.loadedAgentIds()) this.callSync.apply(w, f.getCalls(w));
          };
          b && (this.controller.refreshDefaultVoice(), this.callSync.closeUnclosed(), y()), this._register(f.onDidChange(w => {
            b && this.callSync.apply(w, f.getCalls(w));
          })), this._register(n.onDidChangeGates(() => {
            const w = b;
            b = this.realtimeVoiceEnabled(), b && !w && (this.controller.refreshDefaultVoice(), this.callSync.closeUnclosed(), y());
          })), this._register(p.onDidChangeFocus(w => {
            w && b && this.controller.refreshDefaultVoice();
          }));
          let S = c.getCurrentAuthId();
          this._register(c.onDidChangeAccessToken(() => {
            if (c.getCurrentAuthId() !== S) {
              S = c.getCurrentAuthId();
              const w = b;
              b = this.realtimeVoiceEnabled(), this.controller.resetDefaultVoice(), this.callSync.reset(), (w || b) && this.controller.dismissFailure(), b && this.controller.refreshDefaultVoice();
            }
          }));
          const k = this._register(new Pt());
          this.onDidChangeStoredVoiceSettings = ZO0(this.storageService, k), k.add(XO0(this.storageService, k)(w => {
            this.writingVoiceSettings || this.controller.applySettings(w);
          }));
        }
        getState() {
          return this.controller.state;
        }
        getCalls(t) {
          return this.records.calls(t);
        }
        getCall(t) {
          return this.records.header(t);
        }
        getCallTurns(t, e) {
          return this.records.chunk(t, e);
        }
        deriveCardState(t) {
          return i60(this.storageService, t, this.controller.state, Date.now());
        }
        staleAtMs(t) {
          return mFg(this.storageService, t);
        }
        getTrayState() {
          return this.call?.tray ?? "closed";
        }
        setTrayState(t) {
          const e = this.call;
          e === void 0 || e.tray === t || (e.tray = t, t === "settings" && this.uiOpened("full_menu"), this._onDidChangeTrayState.fire());
        }
        uiOpened(t) {
          this.controller.uiOpened(t);
        }
        start(t, e, n) {
          return this.draftCall = n === void 0 ? void 0 : {
            draftId: t.agentId,
            send: n
          }, this.controller.start(t, e);
        }
        realtimeVoiceEnabled() {
          return this.experimentService.checkFeatureGate(eDe, {
            disableExposureLog: !0
          });
        }
        begin(t) {
          const e = this.voiceInputService.reserveMicrophone();
          if (e === void 0) return {
            kind: "refused",
            failure: {
              code: "dictation-active",
              message: "Stop dictation before starting a voice session."
            }
          };
          const n = new Pt(),
            i = {
              tray: "closed",
              microphone: e,
              signal: t,
              agentLease: n,
              archiveWatch: n.add(new ei()),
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
        setMuted(t) {
          this.controller.setMuted(t);
        }
        getLineAudio() {
          return this.lineAudio();
        }
        setVoiceSettings(t) {
          this.writingVoiceSettings = !0;
          try {
            YO0(this.storageService, {
              current: this.controller.settings,
              next: t
            });
          } finally {
            this.writingVoiceSettings = !1;
          }
          this.controller.pickCallSettings(t);
        }
        getStoredVoiceSettings() {
          return QO0(this.storageService);
        }
        storeVoiceSetting(t, e) {
          gg(this.storageService, t, e);
        }
        getDefaultVoice() {
          return this.controller.defaultVoice;
        }
        pickDefaultVoice(t) {
          this.controller.pickDefaultVoice(t);
        }
        async readDefaultVoice() {
          const t = await this.aiService.aiClient(),
            {
              voiceId: e
            } = await t.getRealtimeVoice({});
          return GLg(e);
        }
        async saveVoice(t) {
          var e = [];
          try {
            const r = this.cursorAuthenticationService.getCurrentAuthId(),
              s = new AbortController(),
              o = Q0s.setTimer(() => s.abort(new Error("voice save timed out")), FFg),
              a = DFg(e, Pde(s.signal));
            try {
              const l = await zN(this.aiService.aiClient(), a.token);
              this.cursorAuthenticationService.getCurrentAuthId() === r && (await l.setRealtimeVoice(t, {
                signal: s.signal
              }));
            } finally {
              o();
            }
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            NFg(e, n, i);
          }
        }
        async holdAgent(t, e) {
          const n = await this.agents.acquire(e).catch(o => {
            this.logService.warn(kAt("agent was not taken"), o);
          });
          if (n === void 0) throw this.logService.warn(kAt("this window cannot hold the agent")), new Error("this window cannot hold the agent");
          if (t.ended) {
            n.dispose();
            return;
          }
          const i = this.draftCall?.draftId === e ? this.draftCall : void 0;
          i !== void 0 && (t.draft = new cFg(n, i.send, {
            acquire: o => this.agents.acquire(o)
          }));
          const r = t.draft ?? n;
          t.agentLease.add(r);
          const s = () => {
            const o = r.header?.isArchived;
            t.archiveWatch.value = o?.onChange(a => {
              a && !t.ended && this.controller.hangUp("agent_archived");
            }), o?.value === !0 && this.controller.hangUp("agent_archived");
          };
          return t.watchArchive = s, s(), new MFg(r, {
            composerDataService: this.composerDataService,
            composerUtilsService: this.composerUtilsService,
            agents: this.agents,
            configurationService: this.configurationService,
            experimentService: this.experimentService,
            logService: this.logService
          });
        }
        moveAgent(t) {
          this.controller.moveAgent(t);
          const e = this.call,
            n = e?.draft;
          if (e === void 0 || n === void 0) return;
          e.archiveWatch.clear();
          const i = n.follow(t);
          e.settling = i, i.then(() => {
            !e.ended && e.settling === i && e.watchArchive?.();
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
        openSession(t) {
          return K5g(t);
        }
        newCallId() {
          return `call-${xi()}`;
        }
        sendRow(t) {
          const e = yL0(t, {
            client: this.agents.surface,
            platform: vr ? "darwin" : La ? "win32" : "linux",
            app_version: this.productService.version
          });
          this.analytics ??= this._register(this.instantiationService.createInstance(gb, {
            service: fxn
          }));
          const n = this.analytics.get().then(i => i.submitLogs({
            logs: [new GJa({
              level: bL0(t) ? lis.WARN : lis.INFO,
              message: _L0(t),
              metadata: e,
              timestamp: BigInt(Date.now())
            })]
          })).catch(i => this.logService.warn(kAt("call row not sent"), i));
          this.rowsInFlight.add(n), n.finally(() => this.rowsInFlight.delete(n));
        }
        async mint(t, e) {
          const i = await (await this.aiService.aiClient()).mintRealtimeVoiceSecret({
            agentId: e
          }, {
            signal: t.signal
          });
          return xL0(i);
        }
      }, rws = Ae([Zle(0, Ql), Zle(1, oCe), Zle(2, Pr), Zle(3, Ni), Zle(4, no), Zle(5, sNn), Zle(6, fi), Zle(7, yi), Zle(8, FM), Zle(9, ts), Zle(10, Cp), Zle(11, _c), Zle(12, _n), Zle(13, Ec), Zle(14, ecs)], rws), Cn(HG, rws, 1, 1);
    }
  });
function E60(t) {
  return t !== void 0 && t !== "idle" && t !== "error";
}
function BFg({
  agent: t,
  isReadOnly: e,
  dictationHoldsMic: n,
  createsDraft: i = !1
}) {
  return t.canHold && !e && !n && (!t.isDraft || i) && !t.isClaudeCode && !t.isSubagent && !t.isOwnedByDifferentTeamMember && !t.isArchived;
}
function I60({
  enabled: t,
  eligible: e,
  callUp: n
}) {
  return t && e && !n;
}
function UFg(t, e, n) {
  t.start({
    agentId: e.id,
    agentName: e.name()
  }, A6g(e.conversation(), xFl), n);
}
var MFl = L({
  "realtimeVoiceStart.js"() {
    "use strict";

    E(), J0s(), AFl();
  }
});
function x60() {
  if (jFg) return aNn;
  jFg = 1, Object.defineProperty(aNn, "__esModule", {
    value: !0
  }), aNn.styleq = void 0;
  var t = new WeakMap(),
    e = "$$css";
  function n(r) {
    var s, o, a;
    return r != null && (s = r.disableCache === !0, o = r.disableMix === !0, a = r.transform), function () {
      for (var c = [], u = "", d = null, h = "", p = s ? null : t, f = new Array(arguments.length), g = 0; g < arguments.length; g++) f[g] = arguments[g];
      for (; f.length > 0;) {
        var _ = f.pop();
        if (!(_ == null || _ === !1)) {
          if (Array.isArray(_)) {
            for (var b = 0; b < _.length; b++) f.push(_[b]);
            continue;
          }
          var y = a != null ? a(_) : _;
          if (y.$$css != null) {
            var S = "";
            if (p != null && p.has(y)) {
              var k = p.get(y);
              k != null && (S = k[0], h = k[2], c.push.apply(c, k[1]), p = k[3]);
            } else {
              var w = [];
              for (var T in y) {
                var I = y[T];
                if (T === e) {
                  var A = y[T];
                  A !== !0 && (h = h ? A + "; " + h : A);
                  continue;
                }
                typeof I == "string" || I === null ? c.includes(T) || (c.push(T), p != null && w.push(T), typeof I == "string" && (S += S ? " " + I : I)) : console.error("styleq: ".concat(T, " typeof ").concat(String(I), ' is not "string" or "null".'));
              }
              if (p != null) {
                var P = new WeakMap();
                p.set(y, [S, w, h, P]), p = P;
              }
            }
            S && (u = u ? S + " " + u : S);
          } else if (o) d == null && (d = {}), d = Object.assign({}, y, d);else {
            var M = null;
            for (var N in y) {
              var O = y[N];
              O !== void 0 && (c.includes(N) || (O != null && (d == null && (d = {}), M == null && (M = {}), M[N] = O), c.push(N), p = null));
            }
            M != null && (d = Object.assign(M, d));
          }
        }
      }
      var U = [u, d, h];
      return U;
    };
  }
  var i = aNn.styleq = n();
  return i.factory = n, aNn;
}
function Ma(...t) {
  const [e, n, i] = $Fg.styleq(t),
    r = {};
  return e != null && e !== "" && (r.className = e), n != null && Object.keys(n).length > 0 && (r.style = n), i != null && i !== "" && (r["data-style-src"] = i), r;
}
var aNn,
  jFg,
  $Fg,
  A60,
  nf = L({
    "stylex.mjs"() {
      E(), aNn = {}, $Fg = x60(), A60 = Object.freeze({});
    }
  });
import { jsx as sws } from "./react-runtime/react/esm-jsx-runtime-production.js";
function HFg({
  onClick: t,
  variant: e,
  isExpanded: n,
  size: i = "md"
}) {
  const r = Ma(Dwt({
    variant: e ?? "expanded",
    isExpanded: n ?? !1,
    size: i,
    state: "active",
    color: void 0
  }));
  return sws(Cs, {
    content: sws(to, {
      title: "Start voice chat"
    }),
    placement: "top",
    children: sws("button", {
      "aria-label": "Start voice chat",
      className: pi("ui-prompt-input-submit-button", r.className),
      "data-component": "realtime-voice-start",
      "data-size": i,
      "data-state": "active",
      onClick: t,
      style: {
        ...r.style
      },
      type: "button",
      children: sws($t, {
        "aria-hidden": !0,
        name: "waveform",
        size: "base"
      })
    })
  });
}
var WFg = L({
  "start-voice-chat-button.react.js"() {
    "use strict";

    E(), Rt(), nf();
  }
});
import { c as DFl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as R60, useRef as NFl, useSyncExternalStore as P60 } from "./react-runtime/react/esm-index-production.js";
function GFg(t) {
  return typeof t == "function" ? t : () => t.dispose();
}
function qFg(t) {
  const e = DFl(3);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    windowStart: 0,
    attaches: 0,
    warned: !1
  }, e[0] = n) : n = e[0];
  const i = NFl(n);
  let r;
  return e[1] !== t ? (r = () => {
    const s = i.current;
    if (s.warned) return;
    const o = Date.now();
    o - s.windowStart > LFl && (s.windowStart = o, s.attaches = 0), s.attaches = s.attaches + 1, s.attaches >= zFg && (s.warned = !0, console.warn(`[${t}] re-subscribed ${s.attaches} times within ${LFl}ms. The source changes identity every render; memoize the adapter (useCallback/useMemo) or pass the raw event field.`));
  }, e[1] = t, e[2] = r) : r = e[2], r;
}
function Lp(t, e, n) {
  const i = DFl(6),
    r = n?.isEqual ?? Object.is,
    s = NFl(void 0),
    o = NFl(!1),
    a = qFg("useServiceEventState");
  let l;
  i[0] !== r || i[1] !== e ? (l = () => {
    const h = s.current;
    if (h !== void 0 && !o.current && h.read === e) return h.value;
    o.current = !1;
    const p = e();
    return h !== void 0 && r(h.value, p) ? (h.read = e, h.value) : (s.current = {
      value: p,
      read: e
    }, p);
  }, i[0] = r, i[1] = e, i[2] = l) : l = i[2];
  const c = l;
  let u;
  return i[3] !== a || i[4] !== t ? (u = h => {
    if (t === void 0) return M60;
    a();
    const p = t(() => {
      o.current = !0, h();
    });
    return o.current = !0, h(), GFg(p);
  }, i[3] = a, i[4] = t, i[5] = u) : u = i[5], P60(u, c, c);
}
function M60() {}
function VQt(t, e) {
  const n = DFl(7),
    i = jo(e),
    r = qFg("useServiceEvent");
  let s;
  n[0] !== i || n[1] !== r || n[2] !== t ? (s = () => {
    if (t === void 0) return;
    r();
    const a = t(l => i.current(l));
    return GFg(a);
  }, n[0] = i, n[1] = r, n[2] = t, n[3] = s) : s = n[3];
  let o;
  n[4] !== r || n[5] !== t ? (o = [t, r], n[4] = r, n[5] = t, n[6] = o) : o = n[6], R60(s, o);
}
var LFl,
  zFg,
  vme = L({
    "use-service-event-state.react.js"() {
      "use strict";

      E(), Rt(), LFl = 1e3, zFg = 15;
    }
  });
import { useCallback as wAt } from "./react-runtime/react/esm-index-production.js";
function D60() {
  const t = jh(HG),
    e = wAt(() => t?.getState() ?? KQt, [t]),
    n = Lp(t?.onDidChangeState, e);
  return {
    service: t,
    state: n
  };
}
function VFg(t) {
  const e = jh(HG),
    n = wAt(() => {
      const i = e?.getState() ?? KQt;
      return i.phase !== "idle" && i.agent.agentId === t;
    }, [t, e]);
  return Lp(e?.onDidChangeState, n);
}
function N60(t) {
  const e = wAt(() => t.getTrayState(), [t]);
  return Lp(t.onDidChangeTrayState, e);
}
function HLi(t) {
  return t.phase === "connecting" || t.phase === "live";
}
function L60(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.agentId === e.agentId && t.agentName === e.agentName && t.connectedAtMs === e.connectedAtMs;
}
function KFg() {
  const t = jh(HG),
    e = wAt(() => {
      const n = t?.getState() ?? KQt;
      if (HLi(n)) return {
        agentId: n.agent.agentId,
        agentName: n.agent.agentName,
        connectedAtMs: n.phase === "live" ? n.connectedAtMs : void 0
      };
    }, [t]);
  return Lp(t?.onDidChangeState, e, {
    isEqual: L60
  });
}
function O60(t) {
  const e = wAt(() => {
    const n = t.getState();
    return HLi(n) && n.muted;
  }, [t]);
  return Lp(t.onDidChangeState, e);
}
function OFl(t) {
  const e = jh(HG),
    n = wAt(() => {
      const i = e?.getState() ?? KQt;
      return HLi(i) && i.agent.agentId === t;
    }, [t, e]);
  return Lp(e?.onDidChangeState, n);
}
function FFl() {
  const t = jh(HG),
    e = wAt(() => HLi(t?.getState() ?? KQt), [t]);
  return Lp(t?.onDidChangeState, e);
}
function YFg() {
  const t = jh(oCe),
    e = wAt(() => E60(t?.getState().status), [t]);
  return Lp(t?.onStateChanged, e);
}
var KQt,
  oBe = L({
    "use-realtime-voice.react.js"() {
      "use strict";

      E(), vme(), Ss(), Nc(), WG(), MFl(), KQt = {
        phase: "idle"
      };
    }
  });
import { useLayoutEffect as XFg } from "./react-runtime/react/esm-index-production.js";
import { jsx as QFg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function F60({
  agent: t,
  isIdleEmpty: e,
  onIsPrimaryChange: n
}) {
  const i = YFg(),
    r = BFg({
      agent: t,
      isReadOnly: !1,
      dictationHoldsMic: i
    });
  return !yb(eDe, r) || !r ? null : QFg(B60, {
    agent: t,
    isIdleEmpty: e,
    onIsPrimaryChange: n
  });
}
function B60({
  agent: t,
  isIdleEmpty: e,
  onIsPrimaryChange: n
}) {
  const i = Qe(HG),
    r = FFl(),
    s = e && !r;
  return XFg(() => {
    n(s);
  }, [s, n]), XFg(() => () => n(!1), [n]), s ? QFg(HFg, {
    onClick: () => UFg(i, t),
    size: "sm"
  }) : null;
}
var U60 = L({
  "composer-realtime-voice-start.react.js"() {
    "use strict";

    E(), pN(), Nc(), WG(), MFl(), WFg(), oBe();
  }
});
function qV(t) {
  return t.isBestOfNSubcomposer ? !1 : !!(t.composerId.startsWith(lIt) || t.subagentInfo?.parentComposerId);
}
var tDe = L({
  "agentFilteringUtils.js"() {
    "use strict";

    E(), Lps();
  }
});
function ZFg(t) {
  return !mG(t.data);
}
var ows,
  JFg,
  e4g = L({
    "composerRealtimeVoiceAgents.js"() {
      "use strict";

      E(), _i(), qt(), Ve(), Un(), S_(), MO(), Zms(), Ug(), bs(), xV(), Hl(), ULi(), ows = class {
        constructor(t, e, n, i) {
          this.composerDataService = t, this.surface = "ide", this.onDidEndCloudTurn = sn.None, this.services = {
            composerDataService: t,
            composerChatService: e,
            backgroundWorkService: n,
            experimentService: i
          };
        }
        async acquire(t) {
          const e = await this.composerDataService.getComposerHandleById(t);
          if (!(e === void 0 || !ZFg(e))) return new JFg(e, this.services);
        }
        hasPendingCloudApproval() {
          return !1;
        }
      }, ows = Ae([F(0, no), F(1, L0), F(2, WD), F(3, Pr)], ows), JFg = class extends at {
        constructor(t, e) {
          super(), this.composerDataHandle = t, this.services = e;
          const n = t.composerId,
            i = {
              backgroundWorkService: e.backgroundWorkService,
              composerId: n,
              experimentService: e.experimentService
            },
            r = new aa(nPi(t.data, i)),
            s = new aa(t.data.isArchived === !0);
          this.header = {
            id: n,
            source: "local",
            status: r,
            isArchived: s
          }, this._register(On(Mx(o => {
            const a = Qms(e.backgroundWorkService);
            return jn(() => {
              a();
              const l = e.composerDataService.getComposerDataIfLoadedReactive(n);
              l !== void 0 && (r.set(nPi(l, i)), s.set(l.isArchived === !0));
            }), o;
          })));
        }
        get isDisposed() {
          return this._store.isDisposed || this.services.composerDataService.getHandleIfLoaded(this.composerDataHandle.composerId) !== this.composerDataHandle;
        }
        ensureConversationBodies(t) {
          return this.services.composerDataService.ensureBubbleBodies(this.composerDataHandle, t);
        }
        submitMessage(t, e) {
          return this.services.composerChatService.submitChatMaybeAbortCurrent(this.composerDataHandle.composerId, t, {
            forceBubbleId: e.forceBubbleId,
            ignoreQueuing: e.forceSubmit,
            modifierKeyStatus: e.modifierKeyStatus,
            preferSteer: e.preferSteer,
            sentByVoiceCall: e.sentByVoiceCall,
            onDidSendRequest: e.onDidSendRequest,
            contextOverride: e.context,
            ...lRi(e)
          });
        }
      }, Cn(sNn, ows, 1, 1);
    }
  });
function j60(t) {
  const e = t.data;
  return {
    id: e.composerId,
    isDraft: e.fullConversationHeadersOnly.length === 0,
    isSubagent: qV(e),
    isClaudeCode: !1,
    isOwnedByDifferentTeamMember: !1,
    isArchived: e.isArchived === !0,
    canHold: ZFg(t),
    name: () => t.data.name ?? "Untitled",
    conversation: () => t.data.fullConversationHeadersOnly
  };
}
var $60 = L({
  "composerRealtimeVoiceStartAgent.js"() {
    "use strict";

    E(), tDe(), e4g();
  }
});
function H60(t) {
  const e = as();
  let n = null;
  return jn(q_(() => t.shouldOpenModelToggleDirectly, (i, r) => {
    if (i && !r) {
      const s = e.composerDataService.selectedComposerId,
        o = t.composerDataHandle.data.composerId;
      s === o && n && n.open("model-selection");
    }
  })), (() => {
    var i = aws();
    return i.style.setProperty("min-width", "0"), i.style.setProperty("overflow", "hidden"), je(i, Ie(SN0, {
      composerDataHandle: () => t.composerDataHandle,
      placement: "bottom-start",
      onHandleReady: r => {
        n = r;
      },
      onClose: () => t.onCloseDropdown?.(),
      get onPostPickerModelWarningRequest() {
        return t.onPostPickerModelWarningRequest;
      },
      get surface() {
        return t.surface;
      },
      get enforceMaxMode() {
        return t.enforceMaxMode;
      }
    })), i;
  })();
}
function W60(t) {
  const e = vt(() => t.disabled ? null : t.position()),
    n = vt(() => [{
      type: "items",
      items: [{
        title: "Local",
        icon: yt.laptop,
        id: "send-mode-local",
        showType: t.selectedMode() === "local" ? "check" : void 0,
        onClick: () => {
          t.onSelectMode("local"), t.onClose();
        }
      }, {
        title: "Cloud",
        icon: yt.cloud,
        id: "send-mode-cloud",
        showType: t.selectedMode() === "cloud" ? "check" : void 0,
        onClick: () => {
          t.onSelectMode("cloud"), t.onClose();
        }
      }]
    }]);
  return Ie(Bt, {
    get when() {
      return e();
    },
    children: i => Ie(RMe, {
      shouldMountInPortal: !0,
      get position() {
        return i();
      },
      anchor: "bottom-right",
      get onClose() {
        return t.onClose;
      },
      width: 140,
      maxHeight: 100,
      get sections() {
        return n();
      },
      get nonBlockingRoot() {
        return t.nonBlockingRoot;
      },
      nonBlockingDirection: "vertical",
      onMouseEnter: () => t.onMenuMouseEnter?.(),
      onMouseLeave: () => t.onMenuMouseLeave?.(),
      zIndexModifier: 2e3
    })
  });
}
function t4g(t, e, n) {
  let r = `${Number.isInteger(t) ? t : t.toFixed(1)}%`;
  return e !== void 0 && n !== void 0 ? r += ` \xB7 ${mat(e)} / ${mat(n, !1)} context used` : r += " context used", r;
}