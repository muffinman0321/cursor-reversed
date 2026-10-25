var Upp,
  $pp,
  Hpp,
  Wpp,
  Gpp,
  gX_ = W({
    "call-in-progress.ts"() {
      "use strict";

      I(), LY_(), gpp(), mhr(), n7o(), r7o(), wpp(), _hr(), s7o(), ehp(), Pz(), N8o(), _Zt(), Kdp(), E8o(), S7n(), sX_(), oX_(), cX_(), uX_(), dX_(), hX_(), o7o(), Upp = 1500, $pp = 3e3, Hpp = 400, Wpp = 3e4, Gpp = class {
        constructor(e, t, n, i, r) {
          this.host = n, this.ports = i, this.owner = r, this.agentValue = e, this.tally = new App(i.clock), this.telemetry = new jdp({
            callId: t.callId,
            clock: i.clock,
            emit: o => i.telemetry(o)
          }), this.connectTelemetry = new zdp(o => i.telemetry(o), {
            now: () => i.clock.now(),
            schedule: (o, a) => ({
              dispose: i.clock.setTimer(a, o)
            })
          }), this.connectTelemetry.beginConnecting(t.callId), this.staySilent = new bhr(i.lines.staySilentRefusals);
          const s = [new kpp(async o => VY_(await this.searchRecord(), o, {
            nowMs: this.ports.clock.now()
          })), this.staySilent, new i7o()];
          this.tools = new fpp(s), this.descriptors = [vhr.definition, ...s.map(o => o.definition)].map(o => o.descriptor), this.errands = new Rpp(), this.work = new Lpp(this, i.lines, i.log), this.writer = new Fpp(t, {
            clock: i.clock,
            records: i.records,
            anchor: o => this.held?.anchor(o) ?? o
          }), this.sendTask = new Bpp(this, i), this.writer.stamp();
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
        moveTo(e) {
          this.agentValue.agentId === e.fromAgentId && (this.agentValue = {
            ...this.agentValue,
            agentId: e.toAgentId
          }, this.writer.update({
            agentId: e.toAgentId
          }));
        }
        async connect() {
          let e;
          this.tally.mintStarted();
          try {
            let i;
            ({
              credential: e,
              idleSeconds: i
            } = await this.host.mint(this.agent)), this.idleHangUpMs = aX_(i), this.connectTelemetry.noteMintOk();
          } catch (i) {
            throw this.connectTelemetry.noteMintFailed(i), i;
          } finally {
            this.tally.minted();
          }
          if (this.ended) return;
          this.tally.stage = "holding";
          const t = await this.host.holdAgent(this.agent);
          if (this.tally.stage = "opening", this.ended) return;
          this.held = t;
          const n = await this.readRecent();
          this.ended || (this.planOf = i => {
            const r = XK_(this.ports.words, this.descriptors, i.language, this.host.userName);
            return {
              ...r,
              instructions: HY_({
                ...this.ports.words,
                instructions: r.instructions,
                messages: n,
                clock: {
                  now: new Date(this.record.startedAtMs)
                }
              })
            };
          }, this.openLine(e, void 0));
        }
        openLine(e, t) {
          const n = this.planOf;
          if (n === void 0) return;
          const i = this.lineGeneration,
            r = () => this.isCurrent(i),
            s = c => (...l) => {
              r() && c(...l);
            },
            {
              settings: o,
              muted: a
            } = this.owner.lineOpensWith();
          this.lineValue = this.host.open({
            credential: e,
            plan: n,
            settings: o,
            ...(t === void 0 ? {} : {
              redial: t
            }),
            probeWhenSilent: this.silentPathRedials < bZt.maxSilentPathRedials,
            handlers: {
              onConnectEdge: s(c => this.connectTelemetry.noteTransportEdge(this.record.callId, c)),
              onConversationCreated: s(c => {
                this.conversationId = c, this.lineConversationId = c, this.conversationNamed.set(i, c), this.connectTelemetry.noteConversationCreated(this.record.callId, c);
              }),
              onCallAudible: s(() => {
                if (this.lineCanChime = !0, this.countTheDrop(!0), this.connectTelemetry.noteAudible(), this.cancelDialTimeout?.(), this.redialAttempt = 0, this.record.connectedAtMs !== void 0) {
                  this.idleHangUp?.resume();
                  const l = this.lineValue;
                  l !== void 0 && this.answerToolsAwaitingALine(l), this.owner.redialed();
                  return;
                }
                this.armFeed(), this.armIdleHangUp();
                const c = this.ports.clock.now();
                this.writer.update({
                  connectedAtMs: c
                }), this.writer.writeSoon(), this.telemetry.connected(e.model), this.armUsageTick(), this.owner.audible(c);
              }),
              onClosed: s(c => {
                if (c.recoverable !== !0) {
                  this.closeWith(c);
                  return;
                }
                if (this.lineCanChime = !1, c.reason === lhr && (this.silentPathRedials += 1), this.sayingGoodbye) {
                  this.owner.hangUp();
                  return;
                }
                this.ports.log.warn(`realtime line dropped, redialing: code=${c.code} reason=${c.reason || "none"} live=${this.record.connectedAtMs !== void 0}`), this.holdTheLine(c);
              }),
              onCallerSpeechStarted: s(({
                bargedIn: c
              }) => {
                this.telemetry.speechStarted(), c && this.tally.interrupted(), this.idleHangUp?.restart(), this.callerSpeaking = !0, this.work.callerSpoke();
              }),
              onCallerSpeechStopped: s(() => this.telemetry.speechStopped()),
              onAudioPlayed: s(() => this.telemetry.audioReceived()),
              onTranscriptTurn: s(c => this.recordTranscript(c)),
              onToolCall: s(c => this.dispatchTool(c)),
              onAsyncUpdateRejected: c => {
                this.ports.log.warn(`async_update.add work_landed rejected by server: ${c}`);
              },
              onWorkLandedOnWire: s(() => this.work.landedOnTheWire()),
              onAskSettled: ({
                settlement: c,
                carries: l
              }) => {
                this.ports.log.info(`response ask ${c} (${l})`), (this.ended ? c === "dropped_call_closed" && !this.signedByTheNextAccount : r() || this.dropped !== void 0) && this.ports.telemetry({
                  kind: "voice_call_delivery",
                  settlement: c,
                  carries: l,
                  callId: this.record.callId
                });
              },
              onLostSpeechStopped: () => {
                this.ports.log.info("lost speech_stopped stopgap");
              },
              onEmptyAskedReply: s(({
                text: c,
                askWasResult: l
              }) => this.work.retryEmptyResultAsk(c, l)),
              onProtocolFault: s(c => this.telemetry.fault({
                kind: "protocol",
                ...c
              })),
              onWireError: s(c => {
                this.tally.wireError(), this.ports.log.warn(`realtime wire error: ${c}`);
              })
            }
          }), a && this.lineValue.setMuted(!0), this.work.lineOpened();
        }
        isCurrent(e) {
          return !this.ended && e === this.lineGeneration;
        }
        closeWith(e) {
          this.countTheDrop(!1), this.endWith(e, this.faultDetail(e));
        }
        endWithTheDrop(e) {
          this.dropped = void 0, this.endWith(e, {
            ...e.detail,
            fault_recovered: !1
          });
        }
        endWith(e, t) {
          P8o(e) === "ended" && this.ports.log.warn(`realtime line closed cleanly: code=${e.code} reason=${e.reason || "none"} ${JSON.stringify(t)}`), this.owner.closed({
            ...e,
            detail: t
          });
        }
        faultDetail(e) {
          return {
            ...e.detail,
            fault_send_task_owed: this.errands.owed() !== void 0,
            fault_agent_running: this.held?.submitTakesTheQueueSetting() === !0,
            fault_news_owed: this.work.newsOwed
          };
        }
        countTheDrop(e) {
          const t = this.dropped;
          t !== void 0 && (this.dropped = void 0, this.telemetry.fault({
            ...lhp(t),
            detail: {
              ...t.detail,
              fault_recovered: e
            }
          }));
        }
        recordTheDrop(e) {
          this.dropped = {
            ...e,
            detail: this.faultDetail(e)
          };
        }
        holdTheLine(e) {
          this.letGoOfTheLine(), this.dropped === void 0 && e !== void 0 && this.recordTheDrop(e);
          const t = this.dropped;
          if (t === void 0) return;
          const n = this.record.connectedAtMs !== void 0;
          if (this.redialAttempt >= (n ? bZt.maxAttempts : 1)) {
            e === void 0 ? this.endWithTheDrop(t) : this.closeWith(e);
            return;
          }
          const i = this.lineGeneration,
            r = lY_(this.redialAttempt);
          if (this.redialAttempt += 1, r === 0) {
            this.redial(i);
            return;
          }
          this.cancelRedialWait = this.ports.clock.setTimer(() => void this.redial(i), r);
        }
        async redial(e) {
          if (!this.isCurrent(e)) return;
          this.tally.reconnected(), this.connectTelemetry.noteAbandoned(), this.connectTelemetry.beginConnecting(this.record.callId), this.cancelDialTimeout = this.ports.clock.setTimer(() => {
            if (this.isCurrent(e)) {
              this.ports.log.warn(`realtime redial timed out: attempt=${this.redialAttempt} after=${bZt.dialTimeoutMs}ms`), this.connectTelemetry.noteAbandoned("DialTimeout");
              const n = this.lineValue;
              this.holdTheLine(), n?.close("superseded");
            }
          }, bZt.dialTimeoutMs);
          const t = await this.mintAgain(e);
          if (t !== "stale") {
            if (typeof t == "object" && "refused" in t) {
              this.countTheDrop(!1), this.owner.mintRefused(t.refused);
              return;
            }
            if (t === void 0) {
              this.holdTheLine();
              return;
            }
            this.openLine(t, this.record.connectedAtMs === void 0 ? void 0 : {
              conversationId: this.conversationId
            });
          }
        }
        async mintAgain(e) {
          try {
            const {
              credential: t
            } = await this.host.mint(this.agent);
            return this.connectTelemetry.noteMintOk(), this.isCurrent(e) ? t : "stale";
          } catch (t) {
            return this.connectTelemetry.noteMintFailed(t), this.isCurrent(e) ? (this.ports.log.warn("realtime line mint failed dialing again", t), this.ports.mintIsFinal(t) ? {
              refused: t
            } : void 0) : "stale";
          }
        }
        letGoOfTheLine() {
          const e = this.lineValue;
          return this.lineCanChime = !1, this.idleHangUp?.pause(), this.work.holdForTheNextLine(e?.takeHeldWork() ?? []), this.lineValue = void 0, this.lineConversationId = void 0, this.lineGeneration += 1, this.cancelRedialWait?.(), this.cancelDialTimeout?.(), e;
        }
        end(e) {
          this.ended = !0, this.signedByTheNextAccount = e.kind === "hung_up" && e.by === "account_changed", this.toolAnswersAwaitingALine.length = 0, this.record.connectedAtMs !== void 0 && !this.lineCanChime && this.host.chimeDisconnect?.(), this.cancelRedialWait?.(), this.cancelDialTimeout?.(), this.cancelUsageTick?.(), this.idleHangUp?.dispose(), this.feed?.dispose(), this.feed = void 0, this.writer.fillAnchor(), this.held = void 0, this.host.end(), this.writer.finish();
        }
        report(e) {
          if (this.signedByTheNextAccount) {
            this.connectTelemetry.dispose();
            return;
          }
          e.kind === "hung_up" && this.countTheDrop(!1), this.connectTelemetry.noteAbandoned(), rX_(this.telemetry, this.tally.report(this.record, e));
        }
        uiOpened(e) {
          this.telemetry.uiOpened(e);
        }
        relayUnreachable(e) {
          this.reportExchangeFault(hdp, xS, e);
        }
        reportExchangeFault(e, t, {
          errorClass: n,
          failureCode: i
        }) {
          this.telemetry.fault({
            kind: pdp[e]
          });
          const r = rhr(this.conversationId);
          this.ports.telemetry({
            kind: "voice_call_fault",
            fault: e,
            tool: UK_(t),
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
        dispatchTool(e) {
          const t = this.lineValue;
          if (t === void 0 || this.ended) return;
          this.tally.toolCall(e.name), this.idleHangUp?.restart();
          const n = {
            agentId: this.agentValue.agentId,
            callId: e.callId,
            name: e.name,
            input: pX_(e.arguments),
            line: this.lineOf(e.alreadySpoke === !0)
          };
          if (e.name === xS) {
            this.sendTask.handOver(t, e);
            return;
          }
          if (e.name === Npe) {
            this.sayingGoodbye = !0, t.sendToolResult({
              callId: e.callId,
              output: "{}",
              speak: !1
            }), this.tools.callTool(n).catch(o => {
              this.ports.log.error("hang-up failed", o), this.ended || this.reportExchangeFault(_8o, e.name, {
                errorClass: y7n(o)
              });
            }), t.whenSpokenAudioEnds().then(() => {
              this.ended || this.owner.hangUp();
            });
            return;
          }
          const i = e.name === hj && bhr.definition.input.safeParse(n.input).success,
            r = this.lineGeneration;
          (i ? this.staySilent.execute({}, n).then(o => a => this.answerStaySilent(a, e.callId, o)) : this.tools.callTool(n).then(o => a => a.sendToolResult({
            callId: e.callId,
            output: JSON.stringify(o.output)
          }))).then(o => this.answerTool(t, r, o), o => {
            this.ports.log.error(`${e.name} failed`, o), this.ended || (this.reportExchangeFault(_8o, e.name, {
              errorClass: y7n(o)
            }), this.answerTool(t, r, a => wZt(a, e, this.ports.lines.toolFailedError)));
          });
        }
        answerTool(e, t, n) {
          if (this.ended) return;
          const i = this.lineValue;
          if (i === e) {
            n(i);
            return;
          }
          const r = this.conversationNamed.get(t);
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
        answerToolsAwaitingALine(e) {
          for (const {
            conversationId: t,
            send: n
          } of this.toolAnswersAwaitingALine.splice(0)) t === this.lineConversationId && n(e);
        }
        readWrittenLines(e) {
          const t = this.held;
          return t === void 0 || t.isGone() ? Promise.reject(new Error("agent not held")) : t.readWrittenLines(e);
        }
        async readRecent() {
          try {
            const e = this.readWrittenLines(Jdr).then(mX_);
            return (await this.within(e, Upp, () => {
              this.ended || this.ports.log.warn("recent conversation read timed out");
            })) ?? [];
          } catch (e) {
            return this.ended || this.ports.log.warn("recent conversation unread", e), [];
          }
        }
        async searchRecord() {
          const e = await this.within(this.readWrittenLines(Hpp), $pp);
          if (e === void 0) throw new Error("search chat read timed out");
          return MY_(e, this.ports.records.read(this.agentValue.agentId, this.record.callId));
        }
        within(e, t, n) {
          let i;
          return Promise.race([e.finally(() => i?.()), new Promise(r => {
            i = this.ports.clock.setTimer(() => {
              r(void 0), n?.();
            }, t);
          })]);
        }
        answerStaySilent(e, t, n) {
          if (n.plan === "silent" && this.telemetry.speechUnanswered(), n.plan === "spoken") {
            e.sendToolResult({
              callId: t,
              output: JSON.stringify({
                error: n.error
              }),
              instructions: n.error
            });
            return;
          }
          e.sendToolResult({
            callId: t,
            output: "{}",
            speak: !1
          });
        }
        lineOf(e) {
          const t = this.record.turns.at(-1);
          return {
            theyJustTalked: this.callerSpeaking || t?.speaker === "user",
            newsOwed: this.work.newsOwed,
            receiptOwed: this.work.receiptOwed,
            alreadySpokeThisTurn: e
          };
        }
        armFeed() {
          const e = this.held;
          this.feed !== void 0 || e === void 0 || e.isGone() || (this.feed = e.listen({
            parked: () => {
              this.idleHangUp?.restart(), this.errands.parkedAgain(), this.work.publishPause();
            },
            settled: t => {
              this.idleHangUp?.restart(), this.work.settled(t);
            },
            owed: () => this.errands.owed()
          }));
        }
        armUsageTick() {
          this.cancelUsageTick = this.ports.clock.setTimer(() => {
            this.telemetry.tick(), this.armUsageTick();
          }, Wpp);
        }
        armIdleHangUp() {
          this.idleHangUp = new Mpp(this.ports.clock, this.idleHangUpMs, () => this.idleHangUpWaitsOnWork(), () => this.owner.idleTimedOut()), this.idleHangUp.restart();
        }
        idleHangUpWaitsOnWork() {
          return this.held?.isParked() === !0 ? !1 : this.errands.owed() !== void 0 || this.work.newsOwed || this.work.waitsForTheLine || this.held?.submitTakesTheQueueSetting() === !0;
        }
        recordTranscript(e) {
          if (this.ended || this.record.connectedAtMs === void 0) return;
          if (e.speaker === "user" && this.idleHangUp?.restart(), e.speaker === "assistant" && e.talkedOver !== !0 && (this.callerSpeaking = !1), e.speaker === "assistant" && e.final === !0 && e.text.trim() !== "") {
            this.idleHangUp?.restart();
            const s = this.lineGeneration;
            this.lineValue?.whenSpokenAudioEnds().then(() => {
              this.isCurrent(s) && this.idleHangUp?.restart();
            }), this.work.assistantFinal(e);
          }
          const t = {
              speaker: e.speaker,
              text: e.text,
              itemId: e.itemId
            },
            n = this.record.turns,
            i = n.findLastIndex(s => s.itemId === e.itemId && s.speaker === e.speaker);
          if (i >= 0 && n[i]?.text === e.text) return;
          const r = i >= 0 ? n.with(i, t) : [...n, t];
          this.writer.setTurns(r, i >= 0 ? i : r.length - 1), this.owner.turnsChanged(r);
        }
      };
    }
  }),
  jpp,
  fX_ = W({
    "default-voice.ts"() {
      "use strict";

      I(), jpp = class {
        constructor(e) {
          this.ports = e;
        }
        value;
        edits = 0;
        account = 0;
        saves = Promise.resolve();
        get voiceId() {
          return this.value;
        }
        pick(e) {
          this.adopt(e.voiceId);
          const t = this.account;
          this.saves = this.saves.then(() => {
            if (t === this.account) return this.ports.saveVoice(e);
            this.ports.log.info("a voice picked before the account changed was not saved");
          }).catch(n => this.ports.log.warn("voice was not saved", n));
        }
        refresh() {
          const e = ++this.edits;
          this.saves.then(() => this.ports.readDefaultVoice()).then(t => {
            e === this.edits && this.show(t);
          }, t => this.ports.log.warn("default voice was not read", t));
        }
        reset() {
          this.account += 1, this.saves = Promise.resolve(), this.adopt(void 0);
        }
        savesSettled() {
          return this.saves;
        }
        adopt(e) {
          this.edits += 1, this.show(e);
        }
        show(e) {
          e !== this.value && (this.value = e, this.ports.onDidChangeDefaultVoice(e));
        }
      };
    }
  }),
  Vpp,
  vX_ = W({
    "controller.ts"() {
      "use strict";

      I(), _Zt(), Zdr(), gX_(), fX_(), Vpp = class {
        constructor(e) {
          this.ports = e, this.defaults = new jpp(e);
          const {
            speed: t,
            language: n
          } = e.settings;
          this.settingsValue = {
            ...gZt,
            speed: t,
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
        async start(e, t) {
          if (this.call !== void 0) return;
          const n = this.ports.begin(e);
          if (n.kind === "refused") {
            this.setState({
              phase: "failed",
              agent: e,
              ...n.failure
            });
            return;
          }
          const i = this.ports.clock.now();
          this.voicePickedThisCall = !1, this.settingsValue = {
            ...this.settingsValue,
            voiceId: this.defaults.voiceId ?? gZt.voiceId
          };
          const r = new Gpp(e, {
            callId: this.ports.newCallId(),
            agentId: e.agentId,
            anchor: t,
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
              const o = P8o(s),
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
            agent: e,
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
        mintingHost(e, t) {
          return {
            ...e,
            mint: async n => {
              const i = await e.mint(n);
              if (!t() && !this.voicePickedThisCall) {
                const r = i.voiceId ?? this.defaults.voiceId ?? gZt.voiceId;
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
        setMuted(e) {
          this.stateValue.phase !== "live" && this.stateValue.phase !== "connecting" || (this.call?.line?.setMuted(e), this.setState({
            ...this.stateValue,
            muted: e
          }));
        }
        applySettings({
          speed: e,
          language: t
        }) {
          this.setSettings({
            ...this.settingsValue,
            speed: e,
            language: t
          });
        }
        pickCallSettings(e) {
          const t = this.call?.agent.agentId;
          if (t === void 0) {
            this.applySettings(e);
            return;
          }
          e.voiceId !== this.settingsValue.voiceId && (this.defaults.pick({
            agentId: t,
            voiceId: e.voiceId
          }), this.voicePickedThisCall = !0), this.setSettings(e);
        }
        pickDefaultVoice(e) {
          this.defaults.pick({
            voiceId: e
          });
        }
        refreshDefaultVoice() {
          this.defaults.refresh();
        }
        resetDefaultVoice() {
          this.hangUp("account_changed"), this.defaults.reset();
        }
        setSettings(e) {
          rdp(e, this.settingsValue) || (this.settingsValue = e, this.call?.line?.updateVoiceSettings(e), (this.stateValue.phase === "live" || this.stateValue.phase === "connecting") && this.setState({
            ...this.stateValue,
            settings: e
          }));
        }
        moveAgent(e) {
          this.call?.moveTo(e), this.ports.records.move(e);
          const t = this.stateValue;
          t.phase !== "idle" && t.agent.agentId === e.fromAgentId && this.setState({
            ...t,
            agent: {
              ...t.agent,
              agentId: e.toAgentId
            }
          });
        }
        hangUp(e = "hang_up") {
          const t = this.call;
          t !== void 0 && (this.endCall(t, {
            phase: "idle"
          }, {
            kind: "hung_up",
            by: e
          }), t.line?.close());
        }
        uiOpened(e) {
          this.call?.uiOpened(e);
        }
        dismissFailure() {
          this.stateValue.phase === "failed" && this.setState({
            phase: "idle"
          });
        }
        fail(e, {
          code: t,
          message: n
        }, i) {
          this.ports.log.warn(`${t}: ${n}`), this.endCall(e, {
            phase: "failed",
            callId: e.record.callId,
            agent: e.agent,
            code: t,
            message: n
          }, i);
        }
        endCall(e, t, n) {
          e.ended || (this.call = void 0, e.end(n), this.setState(t), e.report(n));
        }
        setState(e) {
          this.stateValue = e, this.ports.onDidChangeState(e);
        }
      };
    }
  }),
  _X_ = W({
    "package-harness.ts"() {
      "use strict";

      I(), D8o(), mhr(), n7o();
    }
  }),
  qpp,
  zpp,
  Kpp,
  Ypp = W({
    "recall-text-messages.ts"() {
      "use strict";

      I(), Jit(), pst(), Pz(), kZt(), qpp = eI({}), zpp = eI({
        messages: ZNe(eI({
          id: l_(),
          writer: ETt(["you", "them"]),
          text: l_()
        })).check(tZ(Jdr))
      }), Kpp = class xZm extends SZt {
        static definition = {
          name: sQ,
          descriptor: O2e.descriptor(sQ),
          input: qpp,
          output: zpp,
          invalidInputError: `invalid arguments for ${sQ}`
        };
        read;
        constructor(t) {
          super(xZm.definition), this.read = t;
        }
        async execute(t, {
          agentId: n
        }) {
          return {
            messages: (await this.read(n)).slice(-Jdr)
          };
        }
      };
    }
  }),
  bX_,
  Xpp = W({
    "tool-definitions.ts"() {
      "use strict";

      I(), r7o(), Ypp(), _hr(), s7o(), bX_ = [vhr.definition, Kpp.definition, bhr.definition, i7o.definition];
    }
  }),
  yhr,
  R7n,
  Zpp,
  CZt,
  yX_,
  Qpp,
  SX_,
  Jpp,
  kX_,
  a7o,
  wX_,
  emp = W({
    "wire.ts"() {
      "use strict";

      I(), Jit(), yhr = 128, R7n = 200, Zpp = 2e4, CZt = e => l_().check(eLe(), poe(1), tZ(e)), yX_ = eI({
        agentId: CZt(yhr),
        agentName: CZt(R7n),
        userName: JN_(l_().check(tZ(R7n))),
        description: vL(l_().check(tZ(Zpp))),
        spokenLanguage: vL(l_().check(tZ(R7n)))
      }), Qpp = eI({
        theyJustTalked: UKt(),
        newsOwed: UKt(),
        receiptOwed: UKt(),
        alreadySpokeThisTurn: UKt()
      }), SX_ = eI({
        agentId: CZt(yhr),
        callId: CZt(yhr),
        name: CZt(R7n),
        input: isr(),
        line: Qpp
      }), Jpp = eI({
        type: vye("function"),
        name: l_(),
        description: l_(),
        parameters: _Uh({
          type: vye("object"),
          properties: rsr(l_(), _Uh({
            type: l_(),
            description: l_()
          })),
          required: vL(ZNe(l_()))
        })
      }), kX_ = eI({
        instructions: l_(),
        tools: ZNe(Jpp),
        hasOverheard: UKt(),
        greeting: eI({
          direction: l_(),
          withLandedWork: l_()
        }),
        receipt: eI({
          output: eI({
            receipt: l_()
          }),
          instructions: l_()
        })
      }), a7o = eI({
        error: l_()
      }), wX_ = SNo("kind", [eI({
        kind: vye("served"),
        output: isr()
      }), eI({
        kind: vye("unknown_tool"),
        output: a7o
      }), eI({
        kind: vye("invalid_input"),
        output: a7o
      })]);
    }
  }),
  CX_ = W({
    "rpc-harness.ts"() {
      "use strict";

      I(), Xpp(), emp();
    }
  }),
  TX_ = W({
    "index.ts"() {
      I(), vX_(), Dpp(), _X_(), CX_(), gpp(), mhr(), kZt(), Xpp(), n7o(), r7o(), Ypp(), wpp(), _hr(), s7o(), emp();
    }
  }),
  tmp,
  EX_ = W({
    "playback-gate.ts"() {
      "use strict";

      I(), tmp = class {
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
        onWireEvent(e) {
          switch (e) {
            case "response-created":
              {
                const t = this.thisAskWasCutWhileWaiting;
                this.isAssistantResponding = !0, this.awaitingTheResponseWeAskedFor = !1, this.sawAResponse = !0, this.theyTalkedOverThisResponse = t, this.thisAskWasCutWhileWaiting = !1;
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
function IX_(e, t) {
  return {
    value: e.find(i => i.deviceId === t)?.deviceId ?? "",
    options: [{
      value: "",
      label: "System Default"
    }, ...e.map((i, r) => ({
      value: i.deviceId,
      label: i.label || `Microphone ${r + 1}`
    }))]
  };
}
function c7o() {
  return typeof navigator > "u" ? void 0 : navigator.mediaDevices;
}
function xX_(e, t) {
  return e.length === t.length && e.every((n, i) => n.deviceId === t[i]?.deviceId && n.label === t[i]?.label);
}
async function nmp() {
  const e = c7o();
  if (e?.enumerateDevices === void 0) return;
  const t = ++u7o;
  let n;
  try {
    n = (await e.enumerateDevices()).filter(i => i.kind === "audioinput" && i.deviceId !== "").map(({
      deviceId: i,
      label: r
    }) => ({
      deviceId: i,
      label: r
    }));
  } catch {
    return;
  }
  if (!(t !== u7o || xX_(khr, n))) {
    khr = n;
    for (const i of TZt) i();
  }
}
function imp() {
  nmp();
}
function AX_(e) {
  const t = typeof e == "object" && e !== null && "name" in e ? e.name : null;
  return t === "OverconstrainedError" || t === "NotFoundError" || t === "NotReadableError";
}
function RX_(e) {
  const t = navigator.mediaDevices;
  return e ? t.getUserMedia({
    audio: {
      ...Shr,
      deviceId: {
        exact: e
      }
    }
  }).catch(n => {
    if (!AX_(n)) throw n;
    return t.getUserMedia({
      audio: Shr
    });
  }) : t.getUserMedia({
    audio: Shr
  });
}
var Shr,
  l7o,
  khr,
  u7o,
  TZt,
  d7o,
  rmp = W({
    "microphones.ts"() {
      "use strict";

      I(), Shr = {
        channelCount: 1,
        echoCancellation: !0,
        noiseSuppression: !0
      }, l7o = [], khr = l7o, u7o = 0, TZt = new Set(), d7o = {
        subscribe: e => (TZt.add(e), TZt.size === 1 && (c7o()?.addEventListener("devicechange", imp), nmp()), () => {
          TZt.delete(e), TZt.size === 0 && c7o()?.removeEventListener("devicechange", imp);
        }),
        getSnapshot: () => khr,
        getServerSnapshot: () => l7o
      };
    }
  });
function MX_(e, t) {
  if (!e.websocketUrl.startsWith(cmp)) throw new Error("Realtime voice host is not allowed.");
  const n = new URL(e.websocketUrl);
  return n.searchParams.set("model", e.model), t !== void 0 && t.length > 0 && n.searchParams.set("conversation_id", t), n.toString();
}
function smp(e) {
  return new fmp(e);
}
function omp() {
  try {
    const e = shp.render(sIe),
      t = new AudioContext({
        sampleRate: sIe
      }),
      n = t.createBuffer(1, e.length, sIe);
    n.getChannelData(0).set(e);
    const i = t.createBufferSource();
    i.buffer = n, i.connect(t.destination), i.onended = () => {
      t.close();
    }, i.start();
  } catch {}
}