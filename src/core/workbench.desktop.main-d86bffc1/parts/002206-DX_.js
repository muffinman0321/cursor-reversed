function DX_(e) {
  if (e.length === 0) return !1;
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const i = e[n] ?? 0;
    t += i * i;
  }
  return Math.sqrt(t / e.length) >= dmp;
}
function h7o(e) {
  for (const t of e.getTracks()) t.stop();
}
function PX_(e) {
  const t = atob(e),
    n = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) n[i] = t.charCodeAt(i);
  return n;
}
function LX_(e) {
  const t = new Int16Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 2));
  return Float32Array.from(t, n => n / 32768);
}
function NX_(e) {
  const t = Int16Array.from(e, n => {
    const i = Math.max(-1, Math.min(1, n));
    return i < 0 ? i * 32768 : i * 32767;
  });
  return new Uint8Array(t.buffer);
}
function amp(e) {
  let t = "";
  for (const n of e) t += String.fromCharCode(n);
  return btoa(t);
}
var cmp,
  sIe,
  lmp,
  ump,
  EZt,
  IZt,
  dmp,
  hmp,
  pmp,
  whr,
  mmp,
  p7o,
  gmp,
  fmp,
  OX_ = W({
    "realtime-session.ts"() {
      "use strict";

      I(), Zdr(), S7n(), dst(), ohp(), chp(), EX_(), _Zt(), N8o(), ghp(), k7n(), _hp(), rmp(), cmp = "wss://api.x.ai/", sIe = 24e3, lmp = 2048, ump = amp(new Uint8Array(new Int16Array(sIe / 2).buffer)), EZt = 3e3, IZt = 400, dmp = .02, hmp = 15e3, pmp = 3e4, whr = 1e4, mmp = 5e3, p7o = {
        type: "session.update",
        session: {}
      }, gmp = 2 * sIe * 2 * 4 / 3, fmp = class {
        constructor(e) {
          this.args = e, this.resumed = e.redial?.conversationId === void 0 ? !1 : void 0, this.workLandedWire = e.nudgeWire ?? "async-update", this.settings = e.settings ?? gZt, this.greetingGrace = new vhp({
            schedule: (t, n) => {
              const i = setTimeout(n, t);
              return () => clearTimeout(i);
            },
            onFire: () => {
              this.gate.callHasHadAResponse() || this.speakGreeting();
            }
          }), this.socket = new WebSocket(MX_(e.credential, e.redial?.conversationId), [`xai-client-secret.${e.credential.clientSecret}`]), this.responses = new O8o({
            line: () => ({
              ...this.line(),
              callerIsSpeaking: this.gate.callerIsSpeaking()
            }),
            send: t => this.sendResponseCreate(t),
            onAskSettled: t => this.args.handlers.onAskSettled?.(t)
          }), this.socket.addEventListener("open", () => {
            e.handlers.onConnectEdge?.({
              phase: "socket_open"
            }), this.invite();
          }), this.socket.addEventListener("message", t => this.onMessage(t.data)), this.socket.addEventListener("error", () => {
            e.handlers.onConnectEdge?.({
              phase: "socket_error",
              errorClass: "WebSocketError"
            }), this.sawSocketError = !0;
          }), this.socket.addEventListener("close", t => {
            e.handlers.onConnectEdge?.({
              phase: "socket_close",
              closeCode: t.code,
              closeClean: t.wasClean
            }), this.finish({
              closeClean: t.wasClean,
              code: t.code,
              reason: t.reason || (this.sawSocketError ? "socket_error" : ""),
              detail: this.lastFrames(this.sawSocketError ? "error" : "close"),
              recoverable: cY_(t.code, t.wasClean)
            });
          }), e.signal?.addEventListener("abort", () => this.close(), {
            once: !0
          }), this.startCapture();
        }
        socket;
        gate = new tmp();
        muted = !1;
        finished = !1;
        audible = !1;
        captureReady = !1;
        sessionReady = !1;
        context;
        stream;
        processor;
        speakerTap;
        playbackCursor = 0;
        scheduled = new Set();
        heardSpans = new Map();
        cutsOwed = [];
        responseEnded = [];
        asyncUpdateResponse = !1;
        asyncUpdateCutAwaitingGateEnd = !1;
        ignoreOneAsyncUpdateEnd = !1;
        ignoreAsyncUpdateEndResponseId;
        playbackDrains = new Set();
        settings;
        greetingGrace;
        responses;
        heldWorkLanded = [];
        quietRelease;
        quietReleaseKind;
        micLoudAt = -1;
        micLoudSince = -1;
        playedAudioThisResponse = !1;
        responseSerialValue = 0;
        assistantItemSerial = new Map();
        responsePlayedAudio = new Map();
        askedThisResponse = !1;
        carriesAskThisResponse = !1;
        carriedAskText;
        carriedAskTexts;
        thisAskText;
        thisAskTexts;
        carriedAskIsResult = !1;
        thisAskIsResult = !1;
        returnedUnheard = new Set();
        spokeWordsThisResponse = !1;
        sawToolThisResponse = !1;
        toolAnswersOwed = 0;
        pendingWorkLanded = new Map();
        acceptedPendingWorkLanded = new Set();
        workLandedWire;
        workLandedSeq = 0;
        assistantText = new Map();
        assistantDeltas = new Map();
        closedAssistant = new Set();
        sealedAssistantItems = new Set();
        supersededAssistantItems = new Set();
        openResponseId;
        sealedResponseIds = new Set();
        openedAssistantItems = new Set();
        callerTookAssistantTranscript = !1;
        completedCallerItems = new Set();
        callerText = new Map();
        lastIn;
        lastOut;
        lastInControl;
        lastOutControl;
        liveUpdates = 0;
        lastLiveUpdateAtMs;
        conversationId;
        resumed;
        sawSocketError = !1;
        lineAudioValue;
        lastServerFrameAtMs = 0;
        probeSentAtMs;
        silenceWait;
        setMuted(e) {
          const t = e && !this.muted;
          this.muted = e, e && (this.micLoudAt = -1, t && this.audible && this.send({
            type: "input_audio_buffer.append",
            audio: ump
          }));
        }
        lineAudio() {
          if (!(this.context === void 0 || this.stream === void 0)) {
            if (this.speakerTap === void 0) {
              this.speakerTap = this.context.createMediaStreamDestination();
              for (const e of this.scheduled) e.connect(this.speakerTap);
            }
            return this.lineAudioValue ??= {
              microphone: this.stream,
              speaker: this.speakerTap.stream
            }, this.lineAudioValue;
          }
        }
        updateVoiceSettings(e) {
          const t = rdp(e, this.settings);
          this.settings = e, !(t || this.socket.readyState !== WebSocket.OPEN) && this.send(this.sessionUpdateFrame());
        }
        sendToolResult(e) {
          const t = this.toolAnswersOwed > 0;
          this.send({
            type: "conversation.item.create",
            item: {
              type: "function_call_output",
              call_id: e.callId,
              output: e.output
            }
          }), e.speak !== !1 && (e.landed !== void 0 && (this.carriedAskText = e.landed[0], this.carriedAskTexts = e.landed, this.carriedAskIsResult = !0), this.responses.ask({
            deliversNudgeId: e.landed === void 0 ? null : e.callId,
            instructions: e.instructions ?? null,
            isAResult: e.landed !== void 0
          })), t && (this.toolAnswersOwed -= 1, this.toolAnswersOwed === 0 && this.responses.speechEnded()), this.releaseHeldWorkLanded();
        }
        sendWorkLanded(e) {
          const t = (typeof e == "string" ? [e] : e).map(n => n.slice(0, N2e).trim()).filter(n => n.length > 0);
          if (!(t.length === 0 || this.finished)) return this.heldWorkLanded.push(t), this.releaseHeldWorkLanded(), this.workLandedWire;
        }
        handedOverWorkIsWaiting() {
          return this.heldWorkLanded.length > 0;
        }
        tellingResponseSerial() {
          return this.thisAskIsResult ? this.responseSerialValue : this.responseSerialValue + 1;
        }
        takeHeldWork() {
          return this.heldWorkLanded.splice(0);
        }
        retractUnspoken(e) {
          const t = e.slice(0, N2e).trim();
          for (let n = this.heldWorkLanded.length - 1; n >= 0; n--) this.heldWorkLanded[n]?.[0] === t && this.heldWorkLanded.splice(n, 1);
        }
        armQuietRelease(e, t) {
          this.clearQuietRelease(), this.quietReleaseKind = t, this.quietRelease = setTimeout(() => {
            if (this.quietRelease = void 0, this.quietReleaseKind = void 0, !this.finished) {
              if (t === "lost") {
                if (!this.gate.callerIsSpeaking()) return;
                this.gate.noteCallerQuietStopgap(), this.endCutAsyncUpdate(), this.args.handlers.onLostSpeechStopped?.();
              }
              this.responses.speechEnded(), this.releaseHeldWorkLanded();
            }
          }, e);
        }
        clearQuietRelease() {
          this.quietRelease !== void 0 && (clearTimeout(this.quietRelease), this.quietRelease = void 0, this.quietReleaseKind = void 0);
        }
        noteLocalMic(e) {
          if (this.muted || !DX_(e)) return;
          const t = Date.now();
          if ((this.micLoudAt < 0 || t - this.micLoudAt >= IZt) && (this.micLoudSince = t), this.micLoudAt = t, this.quietRelease === void 0) return;
          if (this.quietReleaseKind === "lost") {
            this.armQuietRelease(EZt, "lost");
            return;
          }
          if (!this.localMicHoldsTheLine()) return;
          const n = EZt - (t - this.micLoudSince);
          this.armQuietRelease(Math.min(IZt, Math.max(0, n)), "defer");
        }
        localMicHoldsTheLine() {
          const e = Date.now();
          return this.micLoudAt >= 0 && e - this.micLoudAt < IZt && e - this.micLoudSince < EZt;
        }
        endCutAsyncUpdate() {
          this.asyncUpdateCutAwaitingGateEnd && (this.asyncUpdateCutAwaitingGateEnd = !1, this.ignoreOneAsyncUpdateEnd = !0, this.ignoreAsyncUpdateEndResponseId = this.openResponseId, this.responses.responseEnded(this.gate.callerTookTheResponse()), this.reseedCutPendingWorkLanded());
        }
        releaseHeldWorkLanded() {
          if (this.heldWorkLanded.length === 0 || !this.audible) return;
          const e = this.line();
          if (O8o.readTheLine(e) !== "free") {
            if (this.localMicHoldsTheLine() && !this.gate.callerIsSpeaking() && !e.responseIsInFlight && !e.speakerIsBusy && e.socketIsWritable && this.quietRelease === void 0) {
              const n = EZt - (Date.now() - this.micLoudSince);
              this.armQuietRelease(Math.min(IZt, Math.max(0, n)), "defer");
            }
            return;
          }
          if (this.workLandedWire === "async-update") {
            for (const n of this.heldWorkLanded.splice(0)) this.putWorkLandedOnTheWire(n);
            return;
          }
          const t = this.heldWorkLanded.shift();
          t !== void 0 && this.putWorkLandedOnTheWire(t);
        }
        responseIsInFlight() {
          return this.gate.responseIsInFlight() || this.toolAnswersOwed > 0 || this.quietReleaseKind === "defer";
        }
        line() {
          return {
            callerIsSpeaking: this.gate.callerIsSpeaking() || this.localMicHoldsTheLine(),
            responseIsInFlight: this.responseIsInFlight(),
            speakerIsBusy: this.speakerIsBusy(),
            socketIsWritable: this.socket.readyState === WebSocket.OPEN
          };
        }
        reseedCutPendingWorkLanded() {
          const e = this.pendingWorkLanded.keys().next();
          if (e.done) return;
          const t = this.pendingWorkLanded.get(e.value);
          this.pendingWorkLanded.delete(e.value), this.acceptedPendingWorkLanded.delete(e.value), !(t === void 0 || t.texts.length === 0) && (this.workLandedWire = "seeded-tool-pair", this.heldWorkLanded.unshift(t.texts));
        }
        unsaidOnTheWire() {
          const e = this.asyncUpdateResponse && this.playedAudioThisResponse,
            t = [...this.pendingWorkLanded.entries()].filter(([r]) => !(e && this.acceptedPendingWorkLanded.has(r))).map(([, r]) => r.texts).filter(r => r.length > 0),
            n = this.carriedAskIsResult ? this.carriedAskTexts : this.carriesAskThisResponse && this.thisAskIsResult && !this.playedAudioThisResponse ? this.thisAskTexts : void 0,
            i = new Set([...t, ...this.heldWorkLanded].map(r => r[0]));
          return n !== void 0 && n.length > 0 && !i.has(n[0]) && t.push(n), t;
        }
        acknowledgeOldestPendingWorkLanded() {
          const e = this.pendingWorkLanded.keys().next();
          e.done || (this.pendingWorkLanded.delete(e.value), this.acceptedPendingWorkLanded.delete(e.value));
        }
        acceptOldestPendingWorkLanded() {
          const e = this.pendingWorkLanded.keys().next();
          e.done || this.acceptedPendingWorkLanded.add(e.value);
        }
        putWorkLandedOnTheWire(e) {
          const t = Date.now(),
            n = `work-landed-${t}-${this.workLandedSeq}`;
          this.workLandedSeq += 1;
          const i = {
            callId: vZt.callId(n),
            request: "",
            kind: "outcome",
            texts: e,
            atMs: t
          };
          for (const r of vZt.frames(i, this.workLandedWire)) this.send(r);
          switch (vZt.delivery(i, this.workLandedWire)) {
            case "orchestrated":
              this.pendingWorkLanded.set(i.callId, {
                texts: e,
                atMs: t
              });
              break;
            case "asked":
              this.carriedAskText = e[0], this.carriedAskTexts = e, this.carriedAskIsResult = !0, this.responses.ask({
                deliversNudgeId: n,
                instructions: null,
                isAResult: !0
              });
              break;
            case "filed":
              break;
          }
          this.args.handlers.onWorkLandedOnWire?.();
        }
        close(e) {
          this.finish(e === "superseded" ? {
            closeClean: !0,
            code: L8o,
            reason: e,
            recoverable: !0
          } : {
            closeClean: !0,
            code: 1e3,
            reason: "hang_up"
          });
        }
        whenSpokenAudioEnds() {
          const e = this.gate.assistantIsResponding() ? new Promise(n => {
            this.responseEnded.push(n);
          }) : Promise.resolve();
          return new Promise(n => {
            const i = setTimeout(n, hmp);
            e.then(() => {
              clearTimeout(i), n();
            });
          }).then(() => this.drainPlayback());
        }
        releaseSpokenAudioWaiters() {
          for (const e of this.responseEnded.splice(0)) e();
        }
        drainPlayback() {
          const e = this.context;
          if (e === void 0) return Promise.resolve();
          const t = Math.max(0, (this.playbackCursor - e.currentTime) * 1e3);
          return t === 0 ? Promise.resolve() : new Promise(n => {
            const i = {
              resolve: n,
              timer: setTimeout(() => {
                this.playbackDrains.delete(i), n();
              }, t)
            };
            this.playbackDrains.add(i);
          });
        }
        releasePlaybackDrain() {
          for (const e of this.playbackDrains) clearTimeout(e.timer), e.resolve();
          this.playbackDrains.clear();
        }
        invite() {
          this.send(this.sessionUpdateFrame());
        }
        speakGreeting() {
          this.responses.greet({
            deliversNudgeId: null,
            instructions: this.args.plan(this.settings).greeting,
            isAResult: !1
          });
        }
        sendResponseCreate(e) {
          e.isAResult ? this.carriedAskIsResult = !0 : e.instructions !== null ? (this.carriedAskText = e.instructions, this.carriedAskTexts = void 0, this.carriedAskIsResult = !1) : (this.carriedAskText = void 0, this.carriedAskTexts = void 0, this.carriedAskIsResult = !1), this.gate.noteResponseRequested(), this.send(e.instructions === null ? {
            type: "response.create"
          } : {
            type: "response.create",
            response: {
              instructions: e.instructions
            }
          });
        }
        speakerIsBusy() {
          return this.scheduled.size > 0;
        }
        sessionUpdateFrame() {
          const {
              voiceId: e,
              speed: t,
              language: n
            } = this.settings,
            {
              instructions: i,
              tools: r
            } = this.args.plan(this.settings);
          return {
            type: "session.update",
            session: {
              voice: e,
              resumption: {
                enabled: !0
              },
              instructions: i,
              turn_detection: {
                type: "server_vad"
              },
              audio: {
                input: {
                  format: {
                    type: "audio/pcm",
                    rate: sIe
                  },
                  transcription: {
                    model: "grok-transcribe",
                    ...(n === f7n ? {} : {
                      language_hint: n
                    })
                  }
                },
                output: {
                  format: {
                    type: "audio/pcm",
                    rate: sIe
                  },
                  speed: t
                }
              },
              tools: r
            }
          };
        }
        onMessage(e) {
          if (typeof e != "string") return;
          const t = nY_(e);
          if (t === void 0) return;
          if (this.noteServerFrame(t), this.lastIn = {
            frame: t.kind,
            atMs: Date.now()
          }, t.kind !== "audio" && t.kind !== "assistant-delta" && (this.lastInControl = this.lastIn), t.kind === "conversation-created" && (this.conversationId = t.conversationId, t.conversationId !== void 0 && this.args.handlers.onConversationCreated?.(t.conversationId), this.resumed === void 0 && (this.resumed = t.conversationId === this.args.redial?.conversationId, this.goAudible())), t.kind === "response-ended") {
            if (this.ignoreAsyncUpdateEndResponseId !== void 0 && t.responseId === this.ignoreAsyncUpdateEndResponseId) {
              this.ignoreOneAsyncUpdateEnd = !1, this.ignoreAsyncUpdateEndResponseId = void 0;
              return;
            }
            if (this.ignoreOneAsyncUpdateEnd) {
              this.ignoreOneAsyncUpdateEnd = !1;
              return;
            }
          }
          t.kind === "response-created" && this.endCutAsyncUpdate();
          const n = this.gate.awaitingOurResponse(),
            i = this.gate.callerTookTheResponse(),
            r = this.gate.responseIsInFlight();
          if (this.gate.onWireEvent(t.kind), t.kind === "speech-stopped" && (this.args.handlers.onCallerSpeechStopped?.(), this.micLoudAt = -1, this.endCutAsyncUpdate(), this.armQuietRelease(IZt, "defer")), t.kind === "speech-started") {
            this.armQuietRelease(EZt, "lost"), this.responses.callerInterrupted(), this.audible && this.greetingGrace.callerSpoke(), this.args.handlers.onCallerSpeechStarted?.({
              bargedIn: r
            }), this.releaseSpokenAudioWaiters(), (this.gate.callerTookTheResponse() || this.assistantText.size > 0 || this.heardSpans.size > 0) && this.closeHeardAssistantTranscripts(), this.gate.callerTookTheResponse() && this.openResponseId !== void 0 && this.sealedResponseIds.add(this.openResponseId);
            const o = this.dropScheduledSpeech();
            this.asyncUpdateResponse && (this.gate.noteAsyncUpdateCut(), this.asyncUpdateCutAwaitingGateEnd = !0), o.length > 0 && (this.cutsOwed = this.gate.assistantIsResponding() && !this.asyncUpdateResponse ? o : [], this.sendTruncations(o));
          }
          if (t.kind === "response-created") {
            this.responsePlayedAudio.set(this.responseSerialValue, this.playedAudioThisResponse), this.responseSerialValue += 1, this.quietReleaseKind === "defer" && this.clearQuietRelease(), this.ignoreOneAsyncUpdateEnd = !1, this.openResponseId !== void 0 && t.responseId !== void 0 && t.responseId !== this.openResponseId && this.sealedResponseIds.add(this.openResponseId), t.responseId !== void 0 && (this.openResponseId = t.responseId), this.playedAudioThisResponse = !1, this.askedThisResponse = n;
            let o = n;
            n || (t.responseTrigger === "async_update" ? this.responses.orchestratorStartedAResponse() : o = this.responses.serverStartedAResponse()), this.carriesAskThisResponse = o, this.thisAskText = o ? this.carriedAskText : void 0, this.thisAskTexts = o ? this.carriedAskTexts : void 0, this.thisAskIsResult = o && this.carriedAskIsResult, o && (this.carriedAskText = void 0, this.carriedAskTexts = void 0, this.carriedAskIsResult = !1), this.spokeWordsThisResponse = !1, this.sawToolThisResponse = !1;
            for (const a of this.closedAssistant) a !== "assistant" && (this.sealedAssistantItems.add(a), this.supersededAssistantItems.add(a));
            this.assistantText.delete("assistant"), this.assistantDeltas.delete("assistant"), this.cutsOwed = [], this.asyncUpdateResponse = t.responseTrigger === "async_update", this.asyncUpdateResponse && this.acceptOldestPendingWorkLanded(), this.callerTookAssistantTranscript = !1, this.openedAssistantItems.clear(), this.closedAssistant.delete("assistant");
          }
          if (t.kind === "response-ended") {
            const o = !t.cancelled && this.askedThisResponse && !this.playedAudioThisResponse && !this.spokeWordsThisResponse && !this.sawToolThisResponse,
              a = this.thisAskText,
              c = this.carriesAskThisResponse && this.thisAskIsResult && !this.playedAudioThisResponse && (i || this.callerTookAssistantTranscript) && a !== void 0 && !this.returnedUnheard.has(a);
            c && a !== void 0 && (this.returnedUnheard.add(a), this.heldWorkLanded.push(this.thisAskTexts ?? [a])), this.askedThisResponse = !1, this.carriesAskThisResponse = !1, this.asyncUpdateCutAwaitingGateEnd = !1, this.sendTruncations(this.cutsOwed), this.cutsOwed = [], this.releaseSpokenAudioWaiters(), this.responses.responseEnded(i), this.asyncUpdateResponse && this.acknowledgeOldestPendingWorkLanded(), this.asyncUpdateResponse = !1, this.releaseHeldWorkLanded(), o && !c && this.args.handlers.onEmptyAskedReply?.({
              text: this.thisAskText,
              askWasResult: this.thisAskIsResult
            });
          }
          if (t.kind === "audio" && this.gate.mayPlayAudio() && this.context !== void 0) {
            const o = LX_(PX_(t.audioBase64));
            o.length > 0 && (this.responses.responseSpoke(), this.playedAudioThisResponse = !0, this.play(o, t.playback), this.args.handlers.onAudioPlayed?.());
          }
          t.kind === "session-ready" && (this.sessionReady || this.args.handlers.onConnectEdge?.({
            phase: "session_created"
          }), this.sessionReady = !0, this.goAudible());
          const s = this.spokenTurn(t);
          if (s !== void 0) {
            s.speaker === "assistant" && s.text.trim() !== "" && (this.spokeWordsThisResponse = !0);
            const o = s.speaker === "assistant" && t.kind === "transcript",
              c = (s.speaker === "assistant" ? this.assistantItemSerial.get(s.itemId) : void 0) ?? this.responseSerialValue,
              l = c === this.responseSerialValue ? this.playedAudioThisResponse : this.responsePlayedAudio.get(c) ?? !1;
            this.args.handlers.onTranscriptTurn({
              ...s,
              final: o,
              responseSerial: c,
              ...(o ? {
                heard: l
              } : {})
            });
          }
          if (t.kind === "tool" && (this.sawToolThisResponse = !0, this.toolAnswersOwed += 1, this.args.handlers.onToolCall({
            ...t.tool,
            alreadySpoke: this.spokeWordsThisResponse
          })), t.kind === "error") {
            this.audible && this.args.handlers.onProtocolFault?.(t.fault);
            const o = t.error ?? "",
              a = iY_(this.pendingWorkLanded, this.acceptedPendingWorkLanded, o, t.errorEventId).map(c => {
                const l = this.pendingWorkLanded.get(c);
                return this.pendingWorkLanded.delete(c), {
                  eventId: c,
                  texts: l?.texts ?? [],
                  atMs: l?.atMs ?? 0
                };
              });
            if (a.length > 0) {
              this.workLandedWire = "seeded-tool-pair", this.args.handlers.onAsyncUpdateRejected?.(o);
              const c = a.map(l => l.texts).filter(l => l.length > 0);
              this.heldWorkLanded.unshift(...c), this.releaseHeldWorkLanded();
              return;
            }
            if (this.workLandedWire === "seeded-tool-pair" && o.toLowerCase().includes("async_update")) return;
            if (this.audible) {
              this.args.handlers.onWireError?.(o);
              return;
            }
            this.finish({
              closeClean: !1,
              code: 1011,
              reason: o,
              protocolFault: t.fault
            });
          }
        }
        spokenTurn(e) {
          if (e.kind === "assistant-delta") {
            const i = e.assistantDelta.itemId;
            if (this.sealedAssistantItems.has(i) || this.dropSealedResponse(i, e.responseId)) return;
            const r = (this.assistantDeltas.get(i) ?? "") + e.assistantDelta.delta;
            this.openedAssistantItems.add(i), this.noteAssistantItem(i), this.assistantDeltas.set(i, r);
            const s = this.assistantText.get(i) ?? "",
              o = r.length >= s.length ? r : s;
            this.assistantText.set(i, o);
            const a = this.gate.callerTookTheResponse() || this.callerTookAssistantTranscript;
            return {
              speaker: "assistant",
              text: o,
              itemId: i,
              ...(a ? {
                talkedOver: !0
              } : {})
            };
          }
          if (e.kind === "truncation") {
            const i = e.transcript.itemId;
            if (this.supersededAssistantItems.has(i)) return;
            this.closedAssistant.add(i);
            const r = this.assistantText.get(i) ?? "";
            return e.transcript.text.length <= r.length ? void 0 : (this.assistantText.set(i, e.transcript.text), e.transcript);
          }
          if (e.kind !== "transcript") return;
          if (e.transcript.speaker === "user") return this.callerTurn(e.transcript, e.finished);
          const t = e.transcript.itemId;
          if (this.sealedAssistantItems.has(t) || this.dropSealedResponse(t, e.responseId)) return;
          const n = this.closedAssistant.has(t);
          if (this.closedAssistant.add(t), !(n || this.gate.callerTookTheResponse() || this.gate.callerIsSpeaking() || this.callerTookAssistantTranscript || this.openedAssistantItems.size > 0 && !this.openedAssistantItems.has(t))) return this.openedAssistantItems.add(t), this.noteAssistantItem(t), this.assistantText.set(t, e.transcript.text), e.transcript;
        }
        noteAssistantItem(e) {
          this.assistantItemSerial.has(e) || this.assistantItemSerial.set(e, this.responseSerialValue);
        }
        dropSealedResponse(e, t) {
          return t === void 0 || !this.sealedResponseIds.has(t) ? !1 : (e !== "" && e !== "assistant" && this.sealedAssistantItems.add(e), !0);
        }
        closeHeardAssistantTranscripts() {
          for (const e of this.assistantText.keys()) this.closedAssistant.add(e);
          for (const e of this.heardSpans.values()) e.itemId !== "" && this.closedAssistant.add(e.itemId);
          this.closedAssistant.add("assistant"), this.callerTookAssistantTranscript = !0;
        }
        callerTurn(e, t) {
          if (t) this.completedCallerItems.add(e.itemId);else if (this.completedCallerItems.has(e.itemId) && e.text.length <= (this.callerText.get(e.itemId) ?? "").length) return;
          return this.callerText.set(e.itemId, e.text), e;
        }
        noteServerFrame(e) {
          this.args.probeWhenSilent === !0 && (this.lastServerFrameAtMs = Date.now(), this.probeSentAtMs = void 0, this.silenceWait === void 0 && e.kind === "session-ready" && this.waitForSilence(whr));
        }
        waitForSilence(e) {
          this.silenceWait = setTimeout(() => {
            if (this.probeSentAtMs === void 0) {
              const t = Date.now() - this.lastServerFrameAtMs;
              if (t < whr) {
                this.waitForSilence(whr - t);
                return;
              }
              this.probeSentAtMs = Date.now(), this.send(p7o), this.waitForSilence(mmp);
              return;
            }
            this.finish({
              closeClean: !1,
              code: 1006,
              reason: lhr,
              detail: this.lastFrames("close"),
              recoverable: !0
            });
          }, e);
        }
        async startCapture() {
          let e;
          const t = setTimeout(() => {
            this.finished || (this.args.handlers.onConnectEdge?.({
              phase: "mic_timeout"
            }), this.finish({
              closeClean: !1,
              code: 1011,
              reason: "microphone"
            }));
          }, pmp);
          try {
            if (e = await RX_(this.args.inputDeviceId), clearTimeout(t), this.finished) {
              h7o(e);
              return;
            }
            const n = new AudioContext({
                sampleRate: sIe
              }),
              i = n.createMediaStreamSource(e),
              r = n.createScriptProcessor(lmp, 1, 1);
            r.onaudioprocess = o => {
              const a = o.inputBuffer.getChannelData(0);
              this.noteLocalMic(a), !(this.muted || !this.audible || this.socket.readyState !== WebSocket.OPEN || this.socket.bufferedAmount > gmp) && this.send({
                type: "input_audio_buffer.append",
                audio: amp(NX_(a))
              });
            };
            const s = n.createGain();
            s.gain.value = 0, i.connect(r), r.connect(s), s.connect(n.destination), this.context = n, this.stream = e, this.processor = r, this.captureReady = !0, this.args.handlers.onConnectEdge?.({
              phase: "mic_granted"
            }), this.goAudible();
          } catch (n) {
            if (clearTimeout(t), e !== void 0 && h7o(e), this.finished) return;
            this.args.handlers.onConnectEdge?.({
              phase: "mic_denied",
              errorClass: y7n(n)
            }), this.finish({
              closeClean: !1,
              code: 1011,
              reason: "microphone"
            });
          }
        }
        play(e, t) {
          const n = this.context;
          if (n === void 0 || e.length === 0) return;
          const i = n.createBuffer(1, e.length, sIe);
          i.getChannelData(0).set(e);
          const r = n.createBufferSource();
          r.buffer = i, r.connect(n.destination), this.speakerTap !== void 0 && r.connect(this.speakerTap);
          const s = Math.max(n.currentTime, this.playbackCursor);
          if (r.start(s), this.scheduled.add(r), r.onended = () => {
            this.scheduled.delete(r), this.scheduled.size === 0 && (this.responses.speechEnded(), this.releaseHeldWorkLanded(), this.heardSpans.clear());
          }, this.playbackCursor = s + i.duration, t === void 0 || t.itemId === "") return;
          const o = `${t.itemId}:${t.contentIndex}`,
            a = this.heardSpans.get(o);
          if (a === void 0) {
            this.heardSpans.set(o, {
              itemId: t.itemId,
              contentIndex: t.contentIndex,
              startsAt: s,
              endsAt: this.playbackCursor
            });
            return;
          }
          a.endsAt = this.playbackCursor;
        }
        unheardCuts() {
          const e = this.context;
          if (e === void 0) return [];
          const t = e.currentTime,
            n = [];
          for (const i of this.heardSpans.values()) t >= i.endsAt || n.push({
            itemId: i.itemId,
            contentIndex: i.contentIndex,
            audioEndMs: Math.max(0, (t - i.startsAt) * 1e3)
          });
          return n;
        }
        sendTruncations(e) {
          for (const t of e) this.send(ahp.frame(t));
        }
        dropScheduledSpeech() {
          if (this.scheduled.size === 0) return [];
          const e = this.unheardCuts();
          for (const t of this.scheduled) t.onended = null, t.stop(), t.disconnect();
          return this.scheduled.clear(), this.heardSpans.clear(), this.playbackCursor = 0, this.releasePlaybackDrain(), e;
        }
        goAudible() {
          this.audible || this.finished || !this.captureReady || !this.sessionReady || this.resumed === void 0 || (this.audible = !0, this.resumed ? this.releaseHeldWorkLanded() : (this.greetingGrace.start(), this.args.redial === void 0 && this.play(rhp.render(sIe), void 0)), this.args.handlers.onCallAudible());
        }
        send(e) {
          this.socket.readyState === WebSocket.OPEN && (this.lastOut = {
            frame: e.type,
            atMs: Date.now()
          }, e.type !== "input_audio_buffer.append" && (this.lastOutControl = this.lastOut), e.type === "session.update" && this.audible && e !== p7o && (this.liveUpdates += 1, this.lastLiveUpdateAtMs = this.lastOut.atMs), this.socket.send(JSON.stringify(e)));
        }
        lastFrames(e) {
          const t = Date.now(),
            {
              lastIn: n,
              lastOut: i,
              lastInControl: r,
              lastOutControl: s,
              lastLiveUpdateAtMs: o
            } = this;
          return {
            fault_last_in: n?.frame ?? "absent",
            ...(n && {
              fault_last_in_ms: t - n.atMs
            }),
            fault_last_out: i?.frame ?? "absent",
            ...(i && {
              fault_last_out_ms: t - i.atMs
            }),
            fault_last_in_control: r?.frame ?? "absent",
            ...(r && {
              fault_last_in_control_ms: t - r.atMs
            }),
            fault_last_out_control: s?.frame ?? "absent",
            ...(s && {
              fault_last_out_control_ms: t - s.atMs
            }),
            fault_updates: this.liveUpdates,
            ...(o !== void 0 && {
              fault_last_update_ms: t - o
            }),
            fault_responding: this.responseIsInFlight(),
            fault_muted: this.muted,
            fault_via: e,
            ...(typeof document < "u" && {
              fault_hidden: document.visibilityState === "hidden"
            }),
            ...(typeof navigator < "u" && {
              fault_online: navigator.onLine
            }),
            ...(this.context && {
              fault_audio: this.context.state
            }),
            ...(this.conversationId && {
              realtime_conversation_id: this.conversationId
            })
          };
        }
        finish(e) {
          if (this.finished) return;
          const t = this.audible,
            n = e.recoverable === !0;
          this.finished = !0, clearTimeout(this.silenceWait), this.clearQuietRelease(), this.responses.close(), n ? this.heldWorkLanded.unshift(...this.unsaidOnTheWire()) : this.heldWorkLanded.length = 0, this.lineAudioValue = void 0, this.pendingWorkLanded.clear(), this.acceptedPendingWorkLanded.clear(), this.greetingGrace.dispose(), this.releaseSpokenAudioWaiters(), this.dropScheduledSpeech(), this.processor !== void 0 && (this.processor.onaudioprocess = null, this.processor.disconnect()), this.stream !== void 0 && h7o(this.stream), this.speakerTap?.disconnect(), this.context?.close(), this.processor = void 0, this.speakerTap = void 0, this.stream = void 0, this.context = void 0, t && !n && omp(), (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING) && this.socket.close(n ? L8o : 1e3), this.args.handlers.onClosed(e);
        }
      };
    }
  }),
  Chr,
  FX_ = W({
    "system-clock.ts"() {
      "use strict";

      I(), Chr = {
        now: () => Date.now(),
        setTimer: (e, t) => {
          const n = setTimeout(e, t);
          return () => clearTimeout(n);
        }
      };
    }
  }),
  Thr = W({
    "index.ts"() {
      I(), _Zt(), OX_(), rmp(), FX_();
    }
  });