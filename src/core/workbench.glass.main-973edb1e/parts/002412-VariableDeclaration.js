var x5g,
  A5g,
  R5g,
  P5g,
  M5g,
  kO0 = L({
    "call-in-progress.ts"() {
      "use strict";

      E(), $L0(), r5g(), $0s(), iFl(), sFl(), h5g(), q0s(), oFl(), WOg(), jie(), O5l(), K3n(), FOg(), I5l(), xLi(), hO0(), pO0(), fO0(), vO0(), _O0(), bO0(), aFl(), x5g = 1500, A5g = 3e3, R5g = 400, P5g = 3e4, M5g = class {
        constructor(t, e, n, i, r) {
          this.host = n, this.ports = i, this.owner = r, this.agentValue = t, this.tally = new _5g(i.clock), this.telemetry = new DOg({
            callId: e.callId,
            clock: i.clock,
            emit: o => i.telemetry(o)
          }), this.connectTelemetry = new OOg(o => i.telemetry(o), {
            now: () => i.clock.now(),
            schedule: (o, a) => ({
              dispose: i.clock.setTimer(a, o)
            })
          }), this.connectTelemetry.beginConnecting(e.callId), this.staySilent = new z0s(i.lines.staySilentRefusals);
          const s = [new d5g(async o => ZL0(await this.searchRecord(), o, {
            nowMs: this.ports.clock.now()
          })), this.staySilent, new rFl()];
          this.tools = new s5g(s), this.descriptors = [G0s.definition, ...s.map(o => o.definition)].map(o => o.descriptor), this.errands = new b5g(), this.work = new w5g(this, i.lines, i.log), this.writer = new E5g(e, {
            clock: i.clock,
            records: i.records,
            anchor: o => this.held?.anchor(o) ?? o
          }), this.sendTask = new I5g(this, i), this.writer.stamp();
        }
        ended = !1;
        signedByTheNextAccount = !1;
        held;
        errands;
        feed;
        work;
        writer;
        lineValue;
        agentValue;
        callerSpeaking = !1;
        tools;
        staySilent;
        sendTask;
        descriptors;
        tally;
        telemetry;
        connectTelemetry;
        cancelUsageTick;
        idleHangUp;
        idleHangUpMs = 0;
        lineGeneration = 0;
        planOf;
        conversationId;
        lineConversationId;
        conversationNamed = new Map();
        redialAttempt = 0;
        silentPathRedials = 0;
        cancelRedialWait;
        cancelDialTimeout;
        dropped;
        sayingGoodbye = !1;
        lineCanChime = !1;
        toolAnswersAwaitingALine = [];
        get record() {
          return this.writer.record;
        }
        get agent() {
          return this.agentValue;
        }
        get line() {
          return this.lineValue;
        }
        moveTo(t) {
          this.agentValue.agentId === t.fromAgentId && (this.agentValue = {
            ...this.agentValue,
            agentId: t.toAgentId
          }, this.writer.update({
            agentId: t.toAgentId
          }));
        }
        async connect() {
          let t;
          this.tally.mintStarted();
          try {
            let i;
            ({
              credential: t,
              idleSeconds: i
            } = await this.host.mint(this.agent)), this.idleHangUpMs = mO0(i), this.connectTelemetry.noteMintOk();
          } catch (i) {
            throw this.connectTelemetry.noteMintFailed(i), i;
          } finally {
            this.tally.minted();
          }
          if (this.ended) return;
          this.tally.stage = "holding";
          const e = await this.host.holdAgent(this.agent);
          if (this.tally.stage = "opening", this.ended) return;
          this.held = e;
          const n = await this.readRecent();
          this.ended || (this.planOf = i => {
            const r = iL0(this.ports.words, this.descriptors, i.language, this.host.userName);
            return {
              ...r,
              instructions: KL0({
                ...this.ports.words,
                instructions: r.instructions,
                messages: n,
                clock: {
                  now: new Date(this.record.startedAtMs)
                }
              })
            };
          }, this.openLine(t, void 0));
        }
        openLine(t, e) {
          const n = this.planOf;
          if (n === void 0) return;
          const i = this.lineGeneration,
            r = () => this.isCurrent(i),
            s = l => (...c) => {
              r() && l(...c);
            },
            {
              settings: o,
              muted: a
            } = this.owner.lineOpensWith();
          this.lineValue = this.host.open({
            credential: t,
            plan: n,
            settings: o,
            ...(e === void 0 ? {} : {
              redial: e
            }),
            probeWhenSilent: this.silentPathRedials < Y3n.maxSilentPathRedials,
            handlers: {
              onConnectEdge: s(l => this.connectTelemetry.noteTransportEdge(this.record.callId, l)),
              onConversationCreated: s(l => {
                this.conversationId = l, this.lineConversationId = l, this.conversationNamed.set(i, l), this.connectTelemetry.noteConversationCreated(this.record.callId, l);
              }),
              onCallAudible: s(() => {
                if (this.lineCanChime = !0, this.countTheDrop(!0), this.connectTelemetry.noteAudible(), this.cancelDialTimeout?.(), this.redialAttempt = 0, this.record.connectedAtMs !== void 0) {
                  this.idleHangUp?.resume();
                  const c = this.lineValue;
                  c !== void 0 && this.answerToolsAwaitingALine(c), this.owner.redialed();
                  return;
                }
                this.armFeed(), this.armIdleHangUp();
                const l = this.ports.clock.now();
                this.writer.update({
                  connectedAtMs: l
                }), this.writer.writeSoon(), this.telemetry.connected(t.model), this.armUsageTick(), this.owner.audible(l);
              }),
              onClosed: s(l => {
                if (l.recoverable !== !0) {
                  this.closeWith(l);
                  return;
                }
                if (this.lineCanChime = !1, l.reason === O0s && (this.silentPathRedials += 1), this.sayingGoodbye) {
                  this.owner.hangUp();
                  return;
                }
                this.ports.log.warn(`realtime line dropped, redialing: code=${l.code} reason=${l.reason || "none"} live=${this.record.connectedAtMs !== void 0}`), this.holdTheLine(l);
              }),
              onCallerSpeechStarted: s(({
                bargedIn: l
              }) => {
                this.telemetry.speechStarted(), l && this.tally.interrupted(), this.idleHangUp?.restart(), this.callerSpeaking = !0, this.work.callerSpoke();
              }),
              onCallerSpeechStopped: s(() => this.telemetry.speechStopped()),
              onAudioPlayed: s(() => this.telemetry.audioReceived()),
              onTranscriptTurn: s(l => this.recordTranscript(l)),
              onToolCall: s(l => this.dispatchTool(l)),
              onAsyncUpdateRejected: l => {
                this.ports.log.warn(`async_update.add work_landed rejected by server: ${l}`);
              },
              onWorkLandedOnWire: s(() => this.work.landedOnTheWire()),
              onAskSettled: ({
                settlement: l,
                carries: c
              }) => {
                this.ports.log.info(`response ask ${l} (${c})`), (this.ended ? l === "dropped_call_closed" && !this.signedByTheNextAccount : r() || this.dropped !== void 0) && this.ports.telemetry({
                  kind: "voice_call_delivery",
                  settlement: l,
                  carries: c,
                  callId: this.record.callId
                });
              },
              onLostSpeechStopped: () => {
                this.ports.log.info("lost speech_stopped stopgap");
              },
              onEmptyAskedReply: s(({
                text: l,
                askWasResult: c
              }) => this.work.retryEmptyResultAsk(l, c)),
              onProtocolFault: s(l => this.telemetry.fault({
                kind: "protocol",
                ...l
              })),
              onWireError: s(l => {
                this.tally.wireError(), this.ports.log.warn(`realtime wire error: ${l}`);
              })
            }
          }), a && this.lineValue.setMuted(!0), this.work.lineOpened();
        }
        isCurrent(t) {
          return !this.ended && t === this.lineGeneration;
        }
        closeWith(t) {
          this.countTheDrop(!1), this.endWith(t, this.faultDetail(t));
        }
        endWithTheDrop(t) {
          this.dropped = void 0, this.endWith(t, {
            ...t.detail,
            fault_recovered: !1
          });
        }
        endWith(t, e) {
          N5l(t) === "ended" && this.ports.log.warn(`realtime line closed cleanly: code=${t.code} reason=${t.reason || "none"} ${JSON.stringify(e)}`), this.owner.closed({
            ...t,
            detail: e
          });
        }
        faultDetail(t) {
          return {
            ...t.detail,
            fault_send_task_owed: this.errands.owed() !== void 0,
            fault_agent_running: this.held?.submitTakesTheQueueSetting() === !0,
            fault_news_owed: this.work.newsOwed
          };
        }
        countTheDrop(t) {
          const e = this.dropped;
          e !== void 0 && (this.dropped = void 0, this.telemetry.fault({
            ...ZOg(e),
            detail: {
              ...e.detail,
              fault_recovered: t
            }
          }));
        }
        recordTheDrop(t) {
          this.dropped = {
            ...t,
            detail: this.faultDetail(t)
          };
        }
        holdTheLine(t) {
          this.letGoOfTheLine(), this.dropped === void 0 && t !== void 0 && this.recordTheDrop(t);
          const e = this.dropped;
          if (e === void 0) return;
          const n = this.record.connectedAtMs !== void 0;
          if (this.redialAttempt >= (n ? Y3n.maxAttempts : 1)) {
            t === void 0 ? this.endWithTheDrop(e) : this.closeWith(t);
            return;
          }
          const i = this.lineGeneration,
            r = gL0(this.redialAttempt);
          if (this.redialAttempt += 1, r === 0) {
            this.redial(i);
            return;
          }
          this.cancelRedialWait = this.ports.clock.setTimer(() => void this.redial(i), r);
        }
        async redial(t) {
          if (!this.isCurrent(t)) return;
          this.tally.reconnected(), this.connectTelemetry.noteAbandoned(), this.connectTelemetry.beginConnecting(this.record.callId), this.cancelDialTimeout = this.ports.clock.setTimer(() => {
            if (this.isCurrent(t)) {
              this.ports.log.warn(`realtime redial timed out: attempt=${this.redialAttempt} after=${Y3n.dialTimeoutMs}ms`), this.connectTelemetry.noteAbandoned("DialTimeout");
              const n = this.lineValue;
              this.holdTheLine(), n?.close("superseded");
            }
          }, Y3n.dialTimeoutMs);
          const e = await this.mintAgain(t);
          if (e !== "stale") {
            if (typeof e == "object" && "refused" in e) {
              this.countTheDrop(!1), this.owner.mintRefused(e.refused);
              return;
            }
            if (e === void 0) {
              this.holdTheLine();
              return;
            }
            this.openLine(e, this.record.connectedAtMs === void 0 ? void 0 : {
              conversationId: this.conversationId
            });
          }
        }
        async mintAgain(t) {
          try {
            const {
              credential: e
            } = await this.host.mint(this.agent);
            return this.connectTelemetry.noteMintOk(), this.isCurrent(t) ? e : "stale";
          } catch (e) {
            return this.connectTelemetry.noteMintFailed(e), this.isCurrent(t) ? (this.ports.log.warn("realtime line mint failed dialing again", e), this.ports.mintIsFinal(e) ? {
              refused: e
            } : void 0) : "stale";
          }
        }
        letGoOfTheLine() {
          const t = this.lineValue;
          return this.lineCanChime = !1, this.idleHangUp?.pause(), this.work.holdForTheNextLine(t?.takeHeldWork() ?? []), this.lineValue = void 0, this.lineConversationId = void 0, this.lineGeneration += 1, this.cancelRedialWait?.(), this.cancelDialTimeout?.(), t;
        }
        end(t) {
          this.ended = !0, this.signedByTheNextAccount = t.kind === "hung_up" && t.by === "account_changed", this.toolAnswersAwaitingALine.length = 0, this.record.connectedAtMs !== void 0 && !this.lineCanChime && this.host.chimeDisconnect?.(), this.cancelRedialWait?.(), this.cancelDialTimeout?.(), this.cancelUsageTick?.(), this.idleHangUp?.dispose(), this.feed?.dispose(), this.feed = void 0, this.writer.fillAnchor(), this.held = void 0, this.host.end(), this.writer.finish();
        }
        report(t) {
          if (this.signedByTheNextAccount) {
            this.connectTelemetry.dispose();
            return;
          }
          t.kind === "hung_up" && this.countTheDrop(!1), this.connectTelemetry.noteAbandoned(), dO0(this.telemetry, this.tally.report(this.record, t));
        }
        uiOpened(t) {
          this.telemetry.uiOpened(t);
        }
        relayUnreachable(t) {
          this.reportExchangeFault(tOg, rw, t);
        }
        reportExchangeFault(t, e, {
          errorClass: n,
          failureCode: i
        }) {
          this.telemetry.fault({
            kind: nOg[t]
          });
          const r = P0s(this.conversationId);
          this.ports.telemetry({
            kind: "voice_call_fault",
            fault: t,
            tool: zN0(e),
            callId: this.record.callId,
            ...(r === void 0 ? {} : {
              realtimeConversationId: r
            }),
            errorClass: n,
            ...(i === void 0 ? {} : {
              failureCode: i
            })
          });
        }
        dispatchTool(t) {
          const e = this.lineValue;
          if (e === void 0 || this.ended) return;
          this.tally.toolCall(t.name), this.idleHangUp?.restart();
          const n = {
            agentId: this.agentValue.agentId,
            callId: t.callId,
            name: t.name,
            input: yO0(t.arguments),
            line: this.lineOf(t.alreadySpoke === !0)
          };
          if (t.name === rw) {
            this.sendTask.handOver(e, t);
            return;
          }
          if (t.name === HTe) {
            this.sayingGoodbye = !0, e.sendToolResult({
              callId: t.callId,
              output: "{}",
              speak: !1
            }), this.tools.callTool(n).catch(o => {
              this.ports.log.error("hang-up failed", o), this.ended || this.reportExchangeFault(b5l, t.name, {
                errorClass: ILi(o)
              });
            }), e.whenSpokenAudioEnds().then(() => {
              this.ended || this.owner.hangUp();
            });
            return;
          }
          const i = t.name === QJ && z0s.definition.input.safeParse(n.input).success,
            r = this.lineGeneration;
          (i ? this.staySilent.execute({}, n).then(o => a => this.answerStaySilent(a, t.callId, o)) : this.tools.callTool(n).then(o => a => a.sendToolResult({
            callId: t.callId,
            output: JSON.stringify(o.output)
          }))).then(o => this.answerTool(e, r, o), o => {
            this.ports.log.error(`${t.name} failed`, o), this.ended || (this.reportExchangeFault(b5l, t.name, {
              errorClass: ILi(o)
            }), this.answerTool(e, r, a => J3n(a, t, this.ports.lines.toolFailedError)));
          });
        }
        answerTool(t, e, n) {
          if (this.ended) return;
          const i = this.lineValue;
          if (i === t) {
            n(i);
            return;
          }
          const r = this.conversationNamed.get(e);
          if (r !== void 0) {
            if (i !== void 0 && this.lineCanChime) {
              this.lineConversationId === r && n(i);
              return;
            }
            this.toolAnswersAwaitingALine.push({
              conversationId: r,
              send: n
            });
          }
        }
        answerToolsAwaitingALine(t) {
          for (const {
            conversationId: e,
            send: n
          } of this.toolAnswersAwaitingALine.splice(0)) e === this.lineConversationId && n(t);
        }
        readWrittenLines(t) {
          const e = this.held;
          return e === void 0 || e.isGone() ? Promise.reject(new Error("agent not held")) : e.readWrittenLines(t);
        }
        async readRecent() {
          try {
            const t = this.readWrittenLines(E0s).then(SO0);
            return (await this.within(t, x5g, () => {
              this.ended || this.ports.log.warn("recent conversation read timed out");
            })) ?? [];
          } catch (t) {
            return this.ended || this.ports.log.warn("recent conversation unread", t), [];
          }
        }
        async searchRecord() {
          const t = await this.within(this.readWrittenLines(R5g), A5g);
          if (t === void 0) throw new Error("search chat read timed out");
          return BL0(t, this.ports.records.read(this.agentValue.agentId, this.record.callId));
        }
        within(t, e, n) {
          let i;
          return Promise.race([t.finally(() => i?.()), new Promise(r => {
            i = this.ports.clock.setTimer(() => {
              r(void 0), n?.();
            }, e);
          })]);
        }
        answerStaySilent(t, e, n) {
          if (n.plan === "silent" && this.telemetry.speechUnanswered(), n.plan === "spoken") {
            t.sendToolResult({
              callId: e,
              output: JSON.stringify({
                error: n.error
              }),
              instructions: n.error
            });
            return;
          }
          t.sendToolResult({
            callId: e,
            output: "{}",
            speak: !1
          });
        }
        lineOf(t) {
          const e = this.record.turns.at(-1);
          return {
            theyJustTalked: this.callerSpeaking || e?.speaker === "user",
            newsOwed: this.work.newsOwed,
            receiptOwed: this.work.receiptOwed,
            alreadySpokeThisTurn: t
          };
        }
        armFeed() {
          const t = this.held;
          this.feed !== void 0 || t === void 0 || t.isGone() || (this.feed = t.listen({
            parked: () => {
              this.idleHangUp?.restart(), this.errands.parkedAgain(), this.work.publishPause();
            },
            settled: e => {
              this.idleHangUp?.restart(), this.work.settled(e);
            },
            owed: () => this.errands.owed()
          }));
        }
        armUsageTick() {
          this.cancelUsageTick = this.ports.clock.setTimer(() => {
            this.telemetry.tick(), this.armUsageTick();
          }, P5g);
        }
        armIdleHangUp() {
          this.idleHangUp = new y5g(this.ports.clock, this.idleHangUpMs, () => this.idleHangUpWaitsOnWork(), () => this.owner.idleTimedOut()), this.idleHangUp.restart();
        }
        idleHangUpWaitsOnWork() {
          return this.held?.isParked() === !0 ? !1 : this.errands.owed() !== void 0 || this.work.newsOwed || this.work.waitsForTheLine || this.held?.submitTakesTheQueueSetting() === !0;
        }
        recordTranscript(t) {
          if (this.ended || this.record.connectedAtMs === void 0) return;
          if (t.speaker === "user" && this.idleHangUp?.restart(), t.speaker === "assistant" && t.talkedOver !== !0 && (this.callerSpeaking = !1), t.speaker === "assistant" && t.final === !0 && t.text.trim() !== "") {
            this.idleHangUp?.restart();
            const s = this.lineGeneration;
            this.lineValue?.whenSpokenAudioEnds().then(() => {
              this.isCurrent(s) && this.idleHangUp?.restart();
            }), this.work.assistantFinal(t);
          }
          const e = {
              speaker: t.speaker,
              text: t.text,
              itemId: t.itemId
            },
            n = this.record.turns,
            i = n.findLastIndex(s => s.itemId === t.itemId && s.speaker === t.speaker);
          if (i >= 0 && n[i]?.text === t.text) return;
          const r = i >= 0 ? n.with(i, e) : [...n, e];
          this.writer.setTurns(r, i >= 0 ? i : r.length - 1), this.owner.turnsChanged(r);
        }
      };
    }
  }),
  D5g,
  wO0 = L({
    "default-voice.ts"() {
      "use strict";

      E(), D5g = class {
        constructor(t) {
          this.ports = t;
        }
        value;
        edits = 0;
        account = 0;
        saves = Promise.resolve();
        get voiceId() {
          return this.value;
        }
        pick(t) {
          this.adopt(t.voiceId);
          const e = this.account;
          this.saves = this.saves.then(() => {
            if (e === this.account) return this.ports.saveVoice(t);
            this.ports.log.info("a voice picked before the account changed was not saved");
          }).catch(n => this.ports.log.warn("voice was not saved", n));
        }
        refresh() {
          const t = ++this.edits;
          this.saves.then(() => this.ports.readDefaultVoice()).then(e => {
            t === this.edits && this.show(e);
          }, e => this.ports.log.warn("default voice was not read", e));
        }
        reset() {
          this.account += 1, this.saves = Promise.resolve(), this.adopt(void 0);
        }
        savesSettled() {
          return this.saves;
        }
        adopt(t) {
          this.edits += 1, this.show(t);
        }
        show(t) {
          t !== this.value && (this.value = t, this.ports.onDidChangeDefaultVoice(t));
        }
      };
    }
  }),
  N5g,
  CO0 = L({
    "controller.ts"() {
      "use strict";

      E(), K3n(), C0s(), kO0(), wO0(), N5g = class {
        constructor(t) {
          this.ports = t, this.defaults = new D5g(t);
          const {
            speed: e,
            language: n
          } = t.settings;
          this.settingsValue = {
            ...q3n,
            speed: e,
            language: n
          };
        }
        stateValue = {
          phase: "idle"
        };
        call;
        settingsValue;
        voicePickedThisCall = !1;
        defaults;
        get state() {
          return this.stateValue;
        }
        get settings() {
          return this.settingsValue;
        }
        get defaultVoice() {
          return this.defaults.voiceId;
        }
        async start(t, e) {
          if (this.call !== void 0) return;
          const n = this.ports.begin(t);
          if (n.kind === "refused") {
            this.setState({
              phase: "failed",
              agent: t,
              ...n.failure
            });
            return;
          }
          const i = this.ports.clock.now();
          this.voicePickedThisCall = !1, this.settingsValue = {
            ...this.settingsValue,
            voiceId: this.defaults.voiceId ?? q3n.voiceId
          };
          const r = new M5g(t, {
            callId: this.ports.newCallId(),
            agentId: t.agentId,
            anchor: e,
            startedAtMs: i,
            lastHeardAtMs: i,
            turns: []
          }, this.mintingHost(n.host, () => r.ended), this.ports, {
            lineOpensWith: () => ({
              settings: this.settingsValue,
              muted: this.muted
            }),
            audible: s => {
              this.setState({
                phase: "live",
                callId: r.record.callId,
                agent: r.agent,
                connectedAtMs: s,
                muted: this.muted,
                turns: [],
                settings: this.settingsValue
              });
            },
            redialed: () => {
              this.stateValue.phase === "live" && this.setState({
                ...this.stateValue
              });
            },
            turnsChanged: s => {
              this.stateValue.phase === "live" && this.setState({
                ...this.stateValue,
                turns: s
              });
            },
            closed: s => {
              const o = N5l(s),
                a = {
                  kind: "closed",
                  close: s
                };
              if (o === "ended") {
                this.endCall(r, {
                  phase: "idle"
                }, a);
                return;
              }
              this.fail(r, this.ports.failure(o), a);
            },
            mintRefused: s => {
              this.fail(r, this.ports.failure({
                thrown: s
              }), {
                kind: "thrown",
                fault: this.ports.mintFault(s)
              });
            },
            hangUp: () => this.hangUp("voice_goodbye"),
            idleTimedOut: () => this.hangUp("idle")
          });
          this.call = r, this.setState({
            phase: "connecting",
            callId: r.record.callId,
            agent: t,
            muted: !1,
            settings: this.settingsValue
          });
          try {
            if (await this.defaults.savesSettled(), r.ended) return;
            await r.connect();
          } catch (s) {
            r.ended || this.fail(r, this.ports.failure({
              thrown: s
            }), {
              kind: "thrown",
              fault: this.ports.mintFault(s)
            });
          }
        }
        mintingHost(t, e) {
          return {
            ...t,
            mint: async n => {
              const i = await t.mint(n);
              if (!e() && !this.voicePickedThisCall) {
                const r = i.voiceId ?? this.defaults.voiceId ?? q3n.voiceId;
                this.setSettings({
                  ...this.settingsValue,
                  voiceId: r
                });
              }
              return i;
            }
          };
        }
        get muted() {
          return (this.stateValue.phase === "connecting" || this.stateValue.phase === "live") && this.stateValue.muted;
        }
        setMuted(t) {
          this.stateValue.phase !== "live" && this.stateValue.phase !== "connecting" || (this.call?.line?.setMuted(t), this.setState({
            ...this.stateValue,
            muted: t
          }));
        }
        applySettings({
          speed: t,
          language: e
        }) {
          this.setSettings({
            ...this.settingsValue,
            speed: t,
            language: e
          });
        }
        pickCallSettings(t) {
          const e = this.call?.agent.agentId;
          if (e === void 0) {
            this.applySettings(t);
            return;
          }
          t.voiceId !== this.settingsValue.voiceId && (this.defaults.pick({
            agentId: e,
            voiceId: t.voiceId
          }), this.voicePickedThisCall = !0), this.setSettings(t);
        }
        pickDefaultVoice(t) {
          this.defaults.pick({
            voiceId: t
          });
        }
        refreshDefaultVoice() {
          this.defaults.refresh();
        }
        resetDefaultVoice() {
          this.hangUp("account_changed"), this.defaults.reset();
        }
        setSettings(t) {
          VLg(t, this.settingsValue) || (this.settingsValue = t, this.call?.line?.updateVoiceSettings(t), (this.stateValue.phase === "live" || this.stateValue.phase === "connecting") && this.setState({
            ...this.stateValue,
            settings: t
          }));
        }
        moveAgent(t) {
          this.call?.moveTo(t), this.ports.records.move(t);
          const e = this.stateValue;
          e.phase !== "idle" && e.agent.agentId === t.fromAgentId && this.setState({
            ...e,
            agent: {
              ...e.agent,
              agentId: t.toAgentId
            }
          });
        }
        hangUp(t = "hang_up") {
          const e = this.call;
          e !== void 0 && (this.endCall(e, {
            phase: "idle"
          }, {
            kind: "hung_up",
            by: t
          }), e.line?.close());
        }
        uiOpened(t) {
          this.call?.uiOpened(t);
        }
        dismissFailure() {
          this.stateValue.phase === "failed" && this.setState({
            phase: "idle"
          });
        }
        fail(t, {
          code: e,
          message: n
        }, i) {
          this.ports.log.warn(`${e}: ${n}`), this.endCall(t, {
            phase: "failed",
            callId: t.record.callId,
            agent: t.agent,
            code: e,
            message: n
          }, i);
        }
        endCall(t, e, n) {
          t.ended || (this.call = void 0, t.end(n), this.setState(e), t.report(n));
        }
        setState(t) {
          this.stateValue = t, this.ports.onDidChangeState(t);
        }
      };
    }
  }),
  TO0 = L({
    "package-harness.ts"() {
      "use strict";

      E(), D5l(), $0s(), iFl();
    }
  }),
  L5g,
  O5g,
  F5g,
  B5g = L({
    "recall-text-messages.ts"() {
      "use strict";

      E(), oIt(), SAt(), jie(), Z3n(), L5g = P2({}), O5g = P2({
        messages: eVe(P2({
          id: r1(),
          writer: yYt(["you", "them"]),
          text: r1()
        })).check(jse(E0s))
      }), F5g = class Lhy extends Q3n {
        static definition = {
          name: Yle,
          descriptor: aKe.descriptor(Yle),
          input: L5g,
          output: O5g,
          invalidInputError: `invalid arguments for ${Yle}`
        };
        read;
        constructor(e) {
          super(Lhy.definition), this.read = e;
        }
        async execute(e, {
          agentId: n
        }) {
          return {
            messages: (await this.read(n)).slice(-E0s)
          };
        }
      };
    }
  }),
  EO0,
  U5g = L({
    "tool-definitions.ts"() {
      "use strict";

      E(), sFl(), B5g(), q0s(), oFl(), EO0 = [G0s.definition, F5g.definition, z0s.definition, rFl.definition];
    }
  }),
  V0s,
  FLi,
  j5g,
  eNn,
  IO0,
  $5g,
  xO0,
  H5g,
  AO0,
  lFl,
  RO0,
  W5g = L({
    "wire.ts"() {
      "use strict";

      E(), oIt(), V0s = 128, FLi = 200, j5g = 2e4, eNn = t => r1().check(v$e(), fve(1), jse(t)), IO0 = P2({
        agentId: eNn(V0s),
        agentName: eNn(FLi),
        userName: ga0(r1().check(jse(FLi))),
        description: o5(r1().check(jse(j5g))),
        spokenLanguage: o5(r1().check(jse(FLi)))
      }), $5g = P2({
        theyJustTalked: W2n(),
        newsOwed: W2n(),
        receiptOwed: W2n(),
        alreadySpokeThisTurn: W2n()
      }), xO0 = P2({
        agentId: eNn(V0s),
        callId: eNn(V0s),
        name: eNn(FLi),
        input: rps(),
        line: $5g
      }), H5g = P2({
        type: hMe("function"),
        name: r1(),
        description: r1(),
        parameters: WOf({
          type: hMe("object"),
          properties: sps(r1(), WOf({
            type: r1(),
            description: r1()
          })),
          required: o5(eVe(r1()))
        })
      }), AO0 = P2({
        instructions: r1(),
        tools: eVe(H5g),
        hasOverheard: W2n(),
        greeting: P2({
          direction: r1(),
          withLandedWork: r1()
        }),
        receipt: P2({
          output: P2({
            receipt: r1()
          }),
          instructions: r1()
        })
      }), lFl = P2({
        error: r1()
      }), RO0 = Cyl("kind", [P2({
        kind: hMe("served"),
        output: rps()
      }), P2({
        kind: hMe("unknown_tool"),
        output: lFl
      }), P2({
        kind: hMe("invalid_input"),
        output: lFl
      })]);
    }
  }),
  PO0 = L({
    "rpc-harness.ts"() {
      "use strict";

      E(), U5g(), W5g();
    }
  }),
  MO0 = L({
    "index.ts"() {
      E(), CO0(), S5g(), TO0(), PO0(), r5g(), $0s(), Z3n(), U5g(), iFl(), sFl(), B5g(), h5g(), q0s(), oFl(), W5g();
    }
  }),
  G5g,
  DO0 = L({
    "playback-gate.ts"() {
      "use strict";

      E(), G5g = class {
        theyTalkedOverThisResponse = !1;
        thisAskWasCutWhileWaiting = !1;
        isCallerSpeaking = !1;
        isAssistantResponding = !1;
        awaitingTheResponseWeAskedFor = !1;
        sawAResponse = !1;
        noteResponseRequested() {
          this.thisAskWasCutWhileWaiting = this.isCallerSpeaking && this.theyTalkedOverThisResponse, this.awaitingTheResponseWeAskedFor = !0, this.sawAResponse = !0;
        }
        callHasHadAResponse() {
          return this.sawAResponse;
        }
        assistantIsResponding() {
          return this.isAssistantResponding;
        }
        callerIsSpeaking() {
          return this.isCallerSpeaking;
        }
        noteCallerQuietStopgap() {
          this.isCallerSpeaking = !1;
        }
        responseIsInFlight() {
          return this.isAssistantResponding || this.awaitingTheResponseWeAskedFor;
        }
        awaitingOurResponse() {
          return this.awaitingTheResponseWeAskedFor;
        }
        callerTookTheResponse() {
          return this.theyTalkedOverThisResponse;
        }
        noteAsyncUpdateCut() {
          this.isAssistantResponding = !1, this.awaitingTheResponseWeAskedFor = !1;
        }
        mayPlayAudio() {
          return !this.theyTalkedOverThisResponse && !this.isCallerSpeaking;
        }
        onWireEvent(t) {
          switch (t) {
            case "response-created":
              {
                const e = this.thisAskWasCutWhileWaiting;
                this.isAssistantResponding = !0, this.awaitingTheResponseWeAskedFor = !1, this.sawAResponse = !0, this.theyTalkedOverThisResponse = e, this.thisAskWasCutWhileWaiting = !1;
                return;
              }
            case "response-ended":
              this.isAssistantResponding = !1, this.awaitingTheResponseWeAskedFor = !1, this.theyTalkedOverThisResponse = !1, this.thisAskWasCutWhileWaiting = !1;
              return;
            case "speech-started":
              this.isCallerSpeaking = !0, (this.isAssistantResponding || this.awaitingTheResponseWeAskedFor) && (this.theyTalkedOverThisResponse = !0, this.awaitingTheResponseWeAskedFor && (this.thisAskWasCutWhileWaiting = !0));
              return;
            case "speech-stopped":
              this.isCallerSpeaking = !1;
              return;
          }
        }
      };
    }
  });
function NO0(t, e) {
  return {
    value: t.find(i => i.deviceId === e)?.deviceId ?? "",
    options: [{
      value: "",
      label: "System Default"
    }, ...t.map((i, r) => ({
      value: i.deviceId,
      label: i.label || `Microphone ${r + 1}`
    }))]
  };
}
function cFl() {
  return typeof navigator > "u" ? void 0 : navigator.mediaDevices;
}
function LO0(t, e) {
  return t.length === e.length && t.every((n, i) => n.deviceId === e[i]?.deviceId && n.label === e[i]?.label);
}
async function q5g() {
  const t = cFl();
  if (t?.enumerateDevices === void 0) return;
  const e = ++dFl;
  let n;
  try {
    n = (await t.enumerateDevices()).filter(i => i.kind === "audioinput" && i.deviceId !== "").map(({
      deviceId: i,
      label: r
    }) => ({
      deviceId: i,
      label: r
    }));
  } catch {
    return;
  }
  if (!(e !== dFl || LO0(Y0s, n))) {
    Y0s = n;
    for (const i of tNn) i();
  }
}
function z5g() {
  q5g();
}
function OO0(t) {
  const e = typeof t == "object" && t !== null && "name" in t ? t.name : null;
  return e === "OverconstrainedError" || e === "NotFoundError" || e === "NotReadableError";
}
function FO0(t) {
  const e = navigator.mediaDevices;
  return t ? e.getUserMedia({
    audio: {
      ...K0s,
      deviceId: {
        exact: t
      }
    }
  }).catch(n => {
    if (!OO0(n)) throw n;
    return e.getUserMedia({
      audio: K0s
    });
  }) : e.getUserMedia({
    audio: K0s
  });
}
var K0s,
  uFl,
  Y0s,
  dFl,
  tNn,
  hFl,
  V5g = L({
    "microphones.ts"() {
      "use strict";

      E(), K0s = {
        channelCount: 1,
        echoCancellation: !0,
        noiseSuppression: !0
      }, uFl = [], Y0s = uFl, dFl = 0, tNn = new Set(), hFl = {
        subscribe: t => (tNn.add(t), tNn.size === 1 && (cFl()?.addEventListener("devicechange", z5g), q5g()), () => {
          tNn.delete(t), tNn.size === 0 && cFl()?.removeEventListener("devicechange", z5g);
        }),
        getSnapshot: () => Y0s,
        getServerSnapshot: () => uFl
      };
    }
  });
function BO0(t, e) {
  if (!t.websocketUrl.startsWith(Q5g)) throw new Error("Realtime voice host is not allowed.");
  const n = new URL(t.websocketUrl);
  return n.searchParams.set("model", t.model), e !== void 0 && e.length > 0 && n.searchParams.set("conversation_id", e), n.toString();
}
function K5g(t) {
  return new sFg(t);
}
function Y5g() {
  try {
    const t = KOg.render(sBe),
      e = new AudioContext({
        sampleRate: sBe
      }),
      n = e.createBuffer(1, t.length, sBe);
    n.getChannelData(0).set(t);
    const i = e.createBufferSource();
    i.buffer = n, i.connect(e.destination), i.onended = () => {
      e.close();
    }, i.start();
  } catch {}
}