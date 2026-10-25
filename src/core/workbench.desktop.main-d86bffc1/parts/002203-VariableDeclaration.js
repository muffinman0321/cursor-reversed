var Ahp,
  Rhp = W({
    "transcript-book.ts"() {
      "use strict";

      I(), rIe(), dhr(), Ahp = class {
        constructor(e, t) {
          this.reader = e, this.heardCursor = j8o(e, t);
        }
        heardCursor;
        sent = [];
        get heard() {
          return this.heardCursor;
        }
        hearTheHistory(e) {
          this.heardCursor = j8o(this.reader, e);
        }
        record(e) {
          this.sent.push(e);
        }
        get requests() {
          return this.sent;
        }
        requestOf(e) {
          return this.sent.find(t => t.errand === e);
        }
        accepted(e, t) {
          const n = this.requestOf(e);
          n !== void 0 && t !== void 0 && (n.queuedBehindAnEarlierJob = t === "queued");
        }
        unheard(e, t) {
          const n = this.reader,
            i = V8o(n, e, this.heardCursor);
          return {
            ...i,
            rows: e,
            requestAt: t === void 0 ? -1 : q8o(n, t, {
              within: i.span,
              transcript: e
            })
          };
        }
        followARenamedAnchor(e) {
          const t = this.reader,
            n = V8o(t, e, this.heardCursor);
          return n.anchorMissed ? (this.heardCursor = j8o(t, e.slice(0, n.startsAt)), !0) : !1;
        }
        indexOfRequest(e, t) {
          return q8o(this.reader, e, t);
        }
        indexOfTheLastTurn(e) {
          return Ihp(this.reader, e);
        }
        typedOpenerOfTheNewestTurn(e) {
          const t = this.reader,
            n = e[Ihp(t, e)];
          return n !== void 0 && t.isTypedByThem(n) ? t.words(n) : void 0;
        }
        answeredBy(e) {
          return this.sent.filter(t => !t.errand.resolved && e.some(n => n.sentRequest === t.errand.request));
        }
        landedIn(e) {
          return wY_(this.reader, this.sent.filter(t => !t.errand.dropped), e);
        }
      };
    }
  }),
  yZt,
  Mhp,
  Dhp,
  Php,
  EY_ = W({
    "turn-feed.ts"() {
      "use strict";

      I(), Rhp(), dhr(), yZt = 1e3, Mhp = 3, Dhp = 10, Php = class {
        constructor(e, t) {
          this.host = e, this.feed = t, this.book = new Ahp(e.reader, e.rows()), this.pauseSpoken = e.status().parked, this.unwatch = e.watch({
            headerMoved: () => this.headerMoved(),
            changed: () => this.evaluate(),
            turnReplaced: () => this.turnReplaced()
          });
        }
        book;
        unwatch;
        disposed = !1;
        cancelSettle;
        pauseSpoken;
        pauseEndsAfterThisRefusal = !1;
        bodyLoadTries = 0;
        headerEpoch = 0;
        cloudDoneEpoch = -1;
        dispose() {
          this.disposed = !0, this.cancelTheSettle(), this.unwatch();
        }
        get owed() {
          const e = this.feed.owed();
          return e === void 0 ? void 0 : this.requestOf(e);
        }
        get pauseIsOpen() {
          return this.pauseSpoken;
        }
        requestOf(e) {
          return this.book.requestOf(e);
        }
        errandRecorded(e) {
          const t = this.host.status();
          this.book.record({
            errand: e,
            lineId: this.host.newLineId(),
            heardWhenRecorded: this.book.heard,
            sawRunning: !1,
            recordedWhileATurnWasRunning: this.recordedBesideAnEarlierTurn(),
            recordedBeside: {
              turn: t.turn,
              generationId: t.generationId
            },
            recordedAtHeaderEpoch: this.headerEpoch
          });
        }
        busyWith() {
          if (this.host.status().parked || !this.host.submitFollowsTheQueueSetting()) return;
          const e = this.book.typedOpenerOfTheNewestTurn(this.host.rows());
          return e === void 0 || e.trim() === "" ? {
            kind: "running"
          } : {
            kind: "typed",
            request: e
          };
        }
        askRefused() {
          this.host.status().coordinator || (this.pauseEndsAfterThisRefusal = !0);
        }
        errandAccepted(e, t) {
          if (this.disposed || this.host.isGone()) return;
          this.book.accepted(e, t), this.evaluate();
          const n = this.owed;
          if (n?.errand !== e || n.sawRunning || t !== void 0) return;
          const i = this.host.status();
          i.local && i.header === "done" && i.queued.length === 0 && (this.feed.settled({
            landed: void 0,
            closing: {
              kind: "never-started"
            },
            answers: [{
              errand: e,
              says: "the-closing"
            }]
          }), this.evaluate());
        }
        errandResolvedByTheController() {
          this.evaluate();
        }
        headerMoved() {
          this.headerEpoch += 1;
          const e = this.host.status();
          !e.local && !e.coordinator && e.header === "done" && (this.cloudDoneEpoch = this.headerEpoch), this.evaluate();
        }
        turnReplaced() {
          const e = this.owed;
          e !== void 0 && (e.sawRunning = !1), this.evaluate();
        }
        scheduleSettle(e) {
          this.cancelTheSettle(), this.cancelSettle = this.host.clock.setTimer(() => {
            this.cancelSettle = void 0, this.reportWhatSettled();
          }, e);
        }
        cancelTheSettle() {
          this.cancelSettle?.(), this.cancelSettle = void 0;
        }
        get settleIsScheduled() {
          return this.cancelSettle !== void 0;
        }
        followARenamedAnchor() {
          this.book.followARenamedAnchor(this.host.rows()) && this.host.log.info("heard cursor anchor is gone, counting from the last heard human");
        }
        evaluate() {
          if (this.disposed || this.host.isGone()) return;
          this.followARenamedAnchor(), this.noteTurnSeenRunning();
          const e = this.host.status();
          if (!e.parked && (e.header === "done" || e.header === "in_progress" && (this.owed !== void 0 || this.pauseEndsAfterThisRefusal || !e.coordinator)) ? (this.pauseSpoken = !1, this.pauseEndsAfterThisRefusal = !1) : e.parked && !this.pauseSpoken && (this.pauseSpoken = !0, this.feed.parked()), e.turn === "aborted") this.scheduleSettle(e.abortReason === void 0 ? yZt : 0);else if (this.readsSendsMidTurn() || this.readsAnEndedTurn()) this.settleIsScheduled || this.scheduleSettle(yZt);else if (this.turnIsOpen()) this.cancelTheSettle(), this.holdTheOwedReply(this.host.whyInFlight?.() ?? "turn in flight");else {
            const t = e.local && this.owed?.sawRunning === !0 && !this.host.reader.eachMessageStandsAlone;
            this.scheduleSettle(t ? 0 : yZt);
          }
        }
        holdTheOwedReply(e) {
          const t = this.owed;
          t === void 0 || t.heldBy === e || (t.heldBy = e, this.host.log.info(`reply for line ${t.lineId} held: ${e}`));
        }
        unheard(e) {
          return this.book.unheard(this.rows(), e);
        }
        rows() {
          const e = this.host.rows(),
            t = this.endOfAnUnheardTurn(e);
          return t === void 0 ? e : e.slice(0, t);
        }
        endOfAnUnheardTurn(e) {
          const t = this.host.rowsAtTheTurnEnd?.();
          if (t === void 0 || t > e.length) return;
          const n = e.slice(0, t),
            i = this.book.unheard(n, this.owed);
          if (i.span.length !== 0) return this.owed !== void 0 ? i.requestAt >= 0 && this.agentWroteAfter(i.span, i.requestAt) ? t : void 0 : this.agentWroteAfter(i.span, this.book.indexOfTheLastTurn(i.span)) ? t : void 0;
        }
        agentWroteAfter(e, t) {
          return e.slice(t + 1).some(n => this.host.isTheAgents(n));
        }
        readsAnEndedTurn() {
          return this.endOfAnUnheardTurn(this.host.rows()) !== void 0;
        }
        noteTurnSeenRunning() {
          const e = this.owed;
          if (!(e === void 0 || e.sawRunning || this.unheard(e).requestAt < 0)) {
            if (e.recordedWhileATurnWasRunning) {
              if (this.host.turnIsInFlight() && !this.aLaterTurnHasStarted(e)) return;
              e.recordedWhileATurnWasRunning = !1;
            }
            this.host.turnIsInFlight() && (e.sawRunning = !0);
          }
        }
        recordedBesideAnEarlierTurn() {
          const e = this.host.status();
          return this.host.turnIsInFlight() && (!e.local || e.turn !== "generating");
        }
        aLaterTurnHasStarted(e) {
          const {
            turn: t,
            generationId: n
          } = this.host.status();
          return t === "generating" && e.recordedBeside.turn !== "generating" ? !0 : n !== void 0 && n !== e.recordedBeside.generationId;
        }
        mayRead() {
          return this.disposed || this.host.isGone() ? !1 : !this.turnIsOpen() || this.readsSendsMidTurn();
        }
        turnIsOpen() {
          return this.host.status().turn !== "aborted" && this.host.turnIsInFlight() && !this.readsAnEndedTurn();
        }
        readsSendsMidTurn() {
          return this.turnIsOpen() && this.host.reader.eachMessageStandsAlone;
        }
        async reportWhatSettled() {
          if (!this.mayRead()) return;
          const e = this.host.reader,
            t = this.unheard(void 0).span.filter(n => e.mayBeSaid(n) || e.isTypedByThem(n));
          if (t.length > 0) try {
            await this.host.loadBodies(t);
          } catch (n) {
            this.host.log.warn("could not load the settled messages", n);
          }
          !this.mayRead() || this.settleIsScheduled && !this.readsSendsMidTurn() && !this.readsAnEndedTurn() || this.handOverTheSpan();
        }
        handOverTheSpan() {
          this.followARenamedAnchor();
          const {
              host: e
            } = this,
            t = e.reader,
            n = this.owed,
            i = this.unheard(n);
          if (n !== void 0 && i.requestAt >= 0 && !n.sawRunning && !this.agentWroteAfter(i.span, i.requestAt)) return;
          const r = e.status();
          if (n !== void 0 && i.requestAt >= 0 && !r.local && !r.coordinator && e.turnSignalComesWithTheRows !== !0 && n.recordedAtHeaderEpoch >= this.cloudDoneEpoch) {
            this.holdTheOwedReply("cloud header not done");
            return;
          }
          const s = r.turn === "aborted",
            o = this.book.indexOfTheLastTurn(i.span),
            a = s && !t.eachMessageStandsAlone ? i.span.slice(0, Math.max(o, 0)) : i.span,
            c = Q => t.mayBeSaid(Q) && !e.bodyIsLoaded(Q),
            l = Q => !s && e.sendIsStillLoading(Q),
            u = a.findIndex(Q => c(Q) || l(Q));
          if (this.readsSendsMidTurn()) {
            this.sayWhatLanded(i, n, u < 0 ? a.length : u), u >= 0 && this.scheduleSettle(yZt);
            return;
          }
          const h = a.some(l) ? Dhp : Mhp;
          if (u >= 0 && ++this.bodyLoadTries < h) {
            this.scheduleSettle(yZt);
            return;
          }
          this.bodyLoadTries = 0;
          const p = a.some(c),
            g = n !== void 0 && i.requestAt >= 0,
            f = this.landedIn(a);
          if (this.parkedOnItsOwnQuestion(f)) {
            const Q = this.book.indexOfTheLastTurn(a),
              te = Q > 0 ? a.slice(0, Q) : [],
              ee = this.landedIn(te);
            if (this.book.hearTheHistory(i.rows), ee.length > 0) {
              const ne = this.book.answeredBy(ee).filter(oe => this.book.indexOfRequest(oe, {
                within: te,
                transcript: i.rows
              }) >= 0);
              this.feed.settled({
                landed: z8o(ee),
                closing: void 0,
                answers: ne.map(({
                  errand: oe
                }) => ({
                  errand: oe,
                  says: "its-turn"
                }))
              });
            }
            return;
          }
          this.book.hearTheHistory(i.rows);
          const v = Q => this.book.indexOfRequest(Q, {
              within: i.span,
              transcript: i.rows
            }),
            b = Q => this.book.indexOfRequest(Q, {
              within: i.rows,
              transcript: i.rows
            }),
            y = n === void 0 ? -1 : b(n),
            w = n !== void 0 && !n.errand.resolved && v(n) < 0 && y >= 0 && y < i.startsAt,
            E = this.book.requests.filter(Q => !Q.errand.resolved && v(Q) >= 0),
            A = (s ? E.find(Q => o >= 0 && v(Q) === o) : void 0) ?? (s && w && o < 0 ? n : void 0),
            M = a.slice(i.requestAt + 1),
            D = M.findIndex(Q => t.isTypedByThem(Q)),
            L = D < 0 ? M : M.slice(0, D),
            O = this.landedIn(L);
          let F;
          A !== void 0 ? F = r.abortReason === "error" ? {
            kind: "error"
          } : {
            kind: "stopped",
            stillQueued: r.queued.map(Q => E7n(Q)).filter(Q => Q !== "")
          } : p ? F = {
            kind: "unreadable"
          } : g && O.length === 0 && (F = L.some(Q => e.isTheAgents(Q)) ? {
            kind: "no-reply"
          } : {
            kind: "never-started"
          });
          const H = O.length > 0 && O.every(Q => Q.sentRequest === void 0),
            B = o >= 0 ? i.span[o] : void 0,
            G = B !== void 0 && t.isHuman(B) && !t.isTypedByThem(B),
            j = this.book.requests.filter(Q => !Q.errand.resolved && Q.errand.landed.length > 0 && v(Q) < 0),
            q = this.book.answeredBy(f),
            z = [...E.filter(Q => A === Q || q.includes(Q) || Q === n && g && (H || F !== void 0)), ...(w && n !== void 0 && !j.includes(n) && (A === n || H && !G) ? [n] : []), ...j],
            Y = new Set(this.book.requests.map(b)),
            Z = i.span.flatMap((Q, te) => t.isTypedByThem(Q) && !Y.has(i.startsAt + te) && i.span.slice(te + 1).some(ee => e.isTheAgents(ee)) ? [i.startsAt + te] : []),
            X = Math.max(-1, ...z.map(b), ...Z),
            K = this.book.requests.filter(Q => {
              if (Q.errand.resolved || z.includes(Q)) return !1;
              const te = b(Q);
              return te >= 0 && te < X;
            });
          n?.heldBy !== void 0 && z.includes(n) && (e.log.info(`reply for line ${n.lineId} handed over, last held by: ${n.heldBy}`), n.heldBy = void 0), this.feed.settled({
            landed: f.length > 0 ? z8o(f) : void 0,
            closing: F,
            answers: [...z.map(Q => ({
              errand: Q.errand,
              says: (Q === n ? O.length === 0 : j.includes(Q)) ? "the-closing" : "its-turn"
            })), ...K.map(({
              errand: Q
            }) => ({
              errand: Q,
              says: "a-whole-turn-closing"
            }))]
          });
        }
        sayWhatLanded(e, t, n) {
          const i = a => t !== void 0 && (t.errand.landed.length > 0 || a.some(c => c.sentRequest === t.errand.request));
          let r = n,
            s = this.landedIn(e.span.slice(0, r));
          if (e.requestAt >= 0 && e.requestAt < r && !i(s) && (r = e.requestAt, s = this.landedIn(e.span.slice(0, r))), s.length === 0 || this.parkedOnItsOwnQuestion(s)) return;
          this.book.hearTheHistory(e.rows.slice(0, e.startsAt + r));
          const o = this.book.answeredBy(s).filter(a => a !== t);
          this.feed.settled({
            landed: z8o(s),
            closing: void 0,
            answers: [...o.map(({
              errand: a
            }) => ({
              errand: a,
              says: "its-turn"
            })), ...(t !== void 0 && i(s) ? [{
              errand: t.errand,
              says: "its-turn",
              turnStillRuns: !0
            }] : [])]
          });
        }
        landedIn(e) {
          return this.book.landedIn({
            within: e,
            transcript: this.rows()
          });
        }
        parkedOnItsOwnQuestion(e) {
          const t = this.host.status();
          return t.local || !t.parked ? !1 : t.coordinator ? e.length === 0 || t.pendingInteraction : !0;
        }
      };
    }
  }),
  Lhp,
  Nhp = W({
    "voice-storage.ts"() {
      "use strict";

      I(), rIe(), Lhp = 100;
    }
  }),
  Ohp = W({
    "index.ts"() {
      I(), gY_(), Rhp(), EY_(), Nhp(), dhr();
    }
  });
function phr({
  agentId: e,
  callId: t
}) {
  return `${ZEt}${e}/${t}`;
}
function IY_(e) {
  return e.startsWith(ZEt) ? e.slice(ZEt.length, e.lastIndexOf("/")) : void 0;
}
function xY_(e) {
  if (!e.startsWith(A7n)) return;
  const [t, n, i] = e.slice(A7n.length).split("/"),
    r = Number(i);
  return t && n && Number.isInteger(r) ? {
    agentId: t,
    callId: n,
    chunk: r
  } : void 0;
}
function K8o({
  agentId: e,
  callId: t
}, n) {
  return `${A7n}${e}/${t}/${n}`;
}
function Fhp(e) {
  const {
    callId: t,
    agentId: n,
    anchor: i,
    startedAtMs: r,
    connectedAtMs: s,
    endedAtMs: o,
    lastHeardAtMs: a
  } = e;
  return {
    callId: t,
    agentId: n,
    anchor: i,
    startedAtMs: r,
    ...(s === void 0 ? {} : {
      connectedAtMs: s
    }),
    ...(o === void 0 ? {} : {
      endedAtMs: o
    }),
    lastHeardAtMs: a
  };
}
function Bhp(e, t) {
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return;
  }
  const i = fPn(t, n);
  return i.success ? i.data : void 0;
}
function Uhp(e, t, n, i) {
  const r = e.filter(n).length - t;
  return r > 0 ? e.filter(i).slice(0, r) : [];
}
function $hp(e, t, n) {
  for (let i = e.length - 1; i >= 0; i--) {
    const r = e[i];
    if (r === void 0) continue;
    const s = n === void 0 ? void 0 : t.stampedAtMs(r);
    if (!(s !== void 0 && n !== void 0 && s > n) && t.isTypedByThem(r)) {
      const o = t.serverLineId(r);
      return o === void 0 ? {
        lineId: t.lineId(r)
      } : {
        lineId: t.lineId(r),
        serverLineId: o
      };
    }
  }
}
function AY_(e, t, n) {
  if (t === void 0) return e;
  let i = e;
  if (i.anchor === void 0) {
    const a = $hp(t, n, i.startedAtMs);
    if (a === void 0) return i;
    i = {
      ...i,
      anchor: a
    };
  }
  const r = i.anchor;
  if (r === void 0 || r.serverLineId !== void 0) return i;
  const s = t.find(a => n.lineId(a) === r.lineId),
    o = s === void 0 ? void 0 : n.serverLineId(s);
  return o === void 0 ? i : {
    ...i,
    anchor: {
      ...r,
      serverLineId: o
    }
  };
}
var ZEt,
  A7n,
  Hhp,
  Whp,
  Ghp,
  jhp,
  Vhp,
  RY_ = W({
    "call-records.ts"() {
      "use strict";

      I(), rIe(), Jit(), Nhp(), ZEt = "glass.realtimeVoice.calls/", A7n = "glass.realtimeVoice.callTurns/", Hhp = 20, Whp = eI({
        speaker: ETt(["user", "assistant"]),
        text: l_(),
        itemId: l_()
      }), Ghp = eI({
        callId: l_().check(poe(1)),
        agentId: l_().check(poe(1)),
        anchor: ssr(eI({
          lineId: l_().check(poe(1)),
          serverLineId: ssr(l_().check(poe(1)))
        })),
        startedAtMs: BKt(),
        connectedAtMs: ssr(BKt()),
        endedAtMs: ssr(BKt()),
        lastHeardAtMs: BKt(),
        turnCount: zN_().check(kPn()),
        chunkEstimatesPx: ZNe(BKt().check(kPn()))
      }).check(bUh(e => e.chunkEstimatesPx.length === zup(e.turnCount))), jhp = ZNe(Whp), Vhp = class {
        constructor(e, t, n = Kdr) {
          this.storage = e, this.turnEstimatePx = t, this.staleAtMs = n;
        }
        headers = new Map();
        chunks = new Map();
        calls(e) {
          return this.agentCalls(e).map(({
            header: t
          }) => t);
        }
        header(e) {
          const t = this.readHeader(phr(e));
          return t?.agentId === e.agentId ? t : void 0;
        }
        chunk(e, t) {
          const n = K8o(e, t),
            i = this.storage.get(n);
          if (i === void 0 || i.length === 0) return this.chunks.delete(n), [];
          const r = this.chunks.get(n);
          if (r?.raw === i) return r.turns;
          const s = Bhp(i, jhp) ?? [];
          return this.chunks.set(n, {
            raw: i,
            turns: s
          }), s;
        }
        call(e) {
          const t = this.header(e);
          if (t === void 0) return;
          const n = [];
          for (let i = 0; i < t.chunkEstimatesPx.length; i++) n.push(...this.chunk(t, i));
          return {
            ...Fhp(t),
            turns: n
          };
        }
        read(e, t) {
          return this.calls(e).filter(n => n.callId !== t).flatMap(n => this.call(n) ?? []);
        }
        write(e, t = {}) {
          const n = phr(e),
            i = zup(e.turns.length),
            r = new Set(t.chunks === void 0 ? Array.from({
              length: i
            }, (l, u) => u) : [...t.chunks].filter(l => l >= 0 && l < i)),
            s = this.readHeader(n)?.chunkEstimatesPx,
            o = [];
          for (let l = 0; l < i; l++) {
            const u = s?.[l];
            if (r.has(l) || u === void 0) {
              const h = AK_(e.turns, l);
              this.storage.store(K8o(e, l), JSON.stringify(h)), o.push(h.reduce((p, g) => p + this.turnEstimatePx(g), 0));
            } else o.push(u);
          }
          const a = {
              ...Fhp(e),
              turnCount: e.turns.length,
              chunkEstimatesPx: o
            },
            c = JSON.stringify(a);
          this.storage.store(n, c), this.cacheHeader(n, c, a), t.evictOlder === !0 && this.evictOlderCalls(e.agentId);
        }
        remove(e) {
          const t = phr(e);
          this.removeCall(t, e, this.readHeader(t)?.chunkEstimatesPx.length ?? 0);
        }
        move({
          fromAgentId: e,
          toAgentId: t
        }) {
          if (e !== t) for (const {
            key: n,
            header: i
          } of this.agentCalls(e)) {
            const r = {
              agentId: t,
              callId: i.callId
            };
            if (this.readHeader(phr(r)) === void 0) {
              const s = this.call(i);
              s !== void 0 && this.write({
                ...s,
                agentId: t
              });
            }
            this.removeCall(n, i, i.chunkEstimatesPx.length);
          }
        }
        readHeader(e) {
          const t = this.storage.get(e);
          if (t === void 0 || t.length === 0) {
            this.headers.delete(e);
            return;
          }
          const n = this.headers.get(e);
          if (n?.raw === t) return n.header;
          const i = Bhp(t, Ghp);
          if (i === void 0) {
            this.headers.delete(e);
            return;
          }
          return this.cacheHeader(e, t, {
            ...i,
            anchor: i.anchor
          });
        }
        cacheHeader(e, t, n) {
          const i = this.headers.get(e)?.header.chunkEstimatesPx,
            r = n.chunkEstimatesPx,
            o = i !== void 0 && i.length === r.length && i.every((a, c) => a === r[c]) ? {
              ...n,
              chunkEstimatesPx: i
            } : n;
          return this.headers.set(e, {
            raw: t,
            header: o
          }), o;
        }
        agentCalls(e) {
          const t = `${ZEt}${e}/`,
            n = [];
          for (const i of this.storage.keys()) {
            const r = i.startsWith(t) ? this.readHeader(i) : void 0;
            r !== void 0 && r.agentId === e && n.push({
              key: i,
              header: r
            });
          }
          return n.sort((i, r) => i.header.startedAtMs - r.header.startedAtMs);
        }
        callsByAgent() {
          const e = new Map();
          for (const t of this.storage.keys()) {
            const n = t.startsWith(ZEt) ? this.readHeader(t) : void 0;
            if (n === void 0 || !t.startsWith(`${ZEt}${n.agentId}/`)) continue;
            const i = e.get(n.agentId);
            i === void 0 ? e.set(n.agentId, [{
              key: t,
              header: n
            }]) : i.push({
              key: t,
              header: n
            });
          }
          return e;
        }
        evictOlderCalls(e) {
          const t = Date.now(),
            n = ({
              header: l
            }) => (this.staleAtMs(l) ?? 0) <= t,
            i = l => l.header.connectedAtMs !== void 0 || n(l),
            r = this.callsByAgent(),
            s = [...(r.get(e) ?? [])].sort((l, u) => l.header.startedAtMs - u.header.startedAtMs),
            o = l => Math.max(...l.map(({
              header: u
            }) => u.lastHeardAtMs)),
            a = [...r.values()].sort((l, u) => o(l) - o(u)),
            c = [...Uhp(s, Hhp, i, n), ...Uhp(a, Lhp, l => l.some(i), l => l.every(n)).flat()];
          for (const {
            key: l,
            header: u
          } of c) this.removeCall(l, u, u.chunkEstimatesPx.length);
        }
        removeCall(e, t, n) {
          const i = new Set(Array.from({
              length: n
            }, (s, o) => K8o(t, o))),
            r = `${A7n}${t.agentId}/${t.callId}/`;
          for (const s of this.storage.keys()) s.startsWith(r) && i.add(s);
          for (const s of i) this.chunks.delete(s), this.storage.get(s) !== void 0 && this.storage.remove(s);
          this.headers.delete(e), this.storage.get(e) !== void 0 && this.storage.remove(e);
        }
      };
    }
  });
function MY_(e, t) {
  const n = Array.from({
    length: e.length + 1
  }, () => []);
  for (const i of t) {
    const r = [i.anchor?.lineId, i.anchor?.serverLineId],
      s = e.findIndex(c => r.some(l => l !== void 0 && (l === c.id || l === c.serverId))),
      o = (s === -1 ? e.findLastIndex(c => c.atMs !== void 0 && c.atMs <= i.startedAtMs) : s) + 1,
      a = e.findIndex((c, l) => l >= o && (c.atMs === void 0 ? c.writer === "them" : i.startedAtMs < c.atMs));
    n[a === -1 ? e.length : a]?.push(i);
  }
  return n.flatMap((i, r) => {
    const s = e[r];
    return [...i.sort((o, a) => o.startedAtMs - a.startedAtMs).map(PY_), ...(s === void 0 ? [] : [DY_(s)])];
  });
}
function DY_(e) {
  const t = e.atMs === void 0 ? {} : {
    timestampMs: e.atMs
  };
  return e.writer === "them" ? {
    id: e.id,
    kind: "message",
    role: "user",
    content: e.text,
    ...t
  } : {
    id: e.id,
    kind: "send-message",
    message: {
      type: "text",
      content: e.text
    },
    ...t
  };
}
function PY_(e) {
  const t = e.endedAtMs ?? e.lastHeardAtMs;
  return {
    id: e.callId,
    kind: "voice-call",
    timestampMs: t,
    call: {
      endedAtMs: t,
      durationMs: t - (e.connectedAtMs ?? e.startedAtMs)
    },
    conversation: {
      turns: e.turns.map(n => ({
        id: `${e.callId}/${n.itemId}`,
        speaker: n.speaker,
        text: n.text,
        atMs: 0
      }))
    }
  };
}
var LY_ = W({
  "call-search-record.ts"() {
    "use strict";

    I();
  }
});
function NY_({
  instructions: e,
  messages: t,
  agentName: n
}) {
  const i = OY_(t, n);
  return i.length === 0 ? e : `${e}

${Zhp}
${i.join(`
`)}`;
}
function OY_(e, t) {
  const n = e.slice(-Khp).map(r => `${r.writer === "them" ? "User" : t}: ${FY_(r.text, Yhp)}`);
  let i = n.reduce((r, s) => r + s.length, 0);
  for (; n.length > 1 && i > Xhp;) i -= n.shift()?.length ?? 0;
  return n;
}
function FY_(e, t) {
  const n = e.replace(/\s*\n+\s*/g, " ").trim();
  return n.length <= t ? n : `${n.slice(0, t - 1)}\u2026`;
}
function BY_({
  now: e,
  timeZone: t
}) {
  return UY_(e, qhp(t));
}
function UY_(e, t) {
  const n = new Intl.DateTimeFormat("en-US", {
      timeZone: t,
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: !0,
      timeZoneName: "short"
    }).formatToParts(e),
    i = s => n.find(o => o.type === s)?.value ?? "";
  return `# Current time
The call started at ${`${i("weekday")}, ${i("month")} ${i("day")}, ${i("year")} at ${i("hour")}:${i("minute")} ${i("dayPeriod")} ${i("timeZoneName")}`} (timezone ${t});
some time may have passed since then. Do not infer anyone's location from it.
This is silent background context. Do not respond to this.
If they ask what day it is, or what today is, answer from this. Do not announce it otherwise.
As YYYY-MM-DD, today is ${$Y_(e, t)}.`;
}
function $Y_(e, t) {
  const n = new Intl.DateTimeFormat("en-CA", {
      timeZone: t,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(e),
    i = r => n.find(s => s.type === r)?.value ?? "";
  return `${i("year")}-${i("month")}-${i("day")}`;
}
function qhp(e) {
  const t = e?.trim() ?? "";
  if (zhp(t)) return t;
  const n = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return zhp(n) ? n : "UTC";
}
function zhp(e) {
  if (e.length === 0) return !1;
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: e
    }), !0;
  } catch {
    return !1;
  }
}
function HY_({
  instructions: e,
  messages: t,
  agentName: n,
  notInRecord: i = [],
  clock: r
}) {
  const s = NY_({
      instructions: e,
      messages: t,
      agentName: n
    }),
    o = [Qhp, ...i].join(`
`),
    a = `${s}

${o}

${Jhp}`;
  if (r === void 0) return a;
  const c = BY_({
    now: r.now ?? new Date(),
    timeZone: r.timeZone
  });
  return `${a}

${c}`;
}
var Khp,
  Yhp,
  Xhp,
  Zhp,
  Qhp,
  Jhp,
  mhr = W({
    "recent-conversation.ts"() {
      "use strict";

      I(), Khp = 6, Yhp = 240, Xhp = 1e3, Zhp = "RECENT CONVERSATION (context only \u2014 answer the latest user utterance; do not re-greet or reopen old topics unless the user asks):", Qhp = `### Searching
The recent lines are the tail of the chat, cut short. Answer from them only when they hold the answer. When they say no to that answer, search; do not guess again from the lines.
The answer waits for the hits. Never say you do not have it in the same breath as the call.
Speak only what a hit or a landed result says. A miss means those words did not match, nothing more. Never say the record has nothing, that something never came up, that you did not find it, or that you two never discussed it, unless a landed result says so. On a miss, send_task; the one line naming that job is all you say.
The query is the subject, not "earlier" or "before". A day or a span goes in from and to as YYYY-MM-DD, worked out from the Current time stamp, never in the query.
When one hit fits, open its id and answer from its text. When two different hits fit, name them, ask which, then open that one.
Two searches per question. If neither names it, send_task it.
Say the day as the hit says it. Do not count days yourself.
A last-call question is the newest earlier call.`, Jhp = `### Style guardrails
Be concise. Respond succinctly, addressing one topic at most.
Speak in short, natural, friendly sentences. Aim for one to three sentences whenever possible.
Avoid long explanations unless the caller asks for more detail.
Ask one question at a time when needed.`;
    }
  });
function WY_(e, t, n) {
  const i = tX_(n),
    r = i(t),
    s = a => {
      const c = i(a);
      return {
        when: JY_(c, r, a, t),
        day: c
      };
    },
    o = [];
  for (const a of e) {
    if (a.kind === "voice-call") {
      for (const h of a.conversation?.turns ?? []) {
        const p = h.text.trim();
        if (p.length === 0 || h.id.length === 0) continue;
        const {
          when: g,
          day: f
        } = s(KY_(h.atMs, a));
        o.push({
          id: h.id,
          where: "an earlier call",
          when: g,
          writer: h.speaker === "assistant" ? "you" : "them",
          text: p,
          place: "earlier",
          callKey: a.id,
          day: f
        });
      }
      continue;
    }
    const c = qY_(a);
    if (c === null) continue;
    const {
      when: l,
      day: u
    } = s(a.timestampMs);
    o.push({
      ...c,
      where: "this chat",
      when: l,
      place: "this-chat",
      callKey: cpp,
      day: u
    });
  }
  return o;
}
function GY_(e, t, n, i = {}) {
  const r = e.map((f, v) => ({
      line: f,
      index: v
    })).filter(f => n === "everything" ? !0 : n === "this-chat" ? f.line.place === "this-chat" : f.line.place === "earlier"),
    s = zY_(i),
    o = upp.test(t),
    a = epp(t).filter(f => !((o || s !== null) && dpp.has(f)) && !(s !== null && (YY_(f) || e7o.has(f))));
  if (s !== null) {
    const f = r.filter(y => y.line.day !== null && y.line.day.date >= s.from && y.line.day.date <= s.to),
      v = ghr(a),
      b = f.map(y => ({
        ...y,
        matched: v.filter(w => Y8o(y.line.text, w)).length
      })).filter(y => y.matched > 0).sort((y, w) => w.matched !== y.matched ? w.matched - y.matched : w.index - y.index);
    return X8o(e, b.length > 0 ? b : npp(f), v);
  }
  if (o && a.length === 0) {
    if (r.length === 0) return {
      hits: [],
      more: !1
    };
    const f = r.filter(E => E.line.place === "earlier"),
      v = f.length > 0 ? f : r,
      b = v.filter(E => !hpp.test(E.line.text)),
      y = b.length > 0 ? b : v,
      w = y.reduce((E, x) => x.index > E.index ? x : E);
    return X8o(e, npp(y.filter(E => E.line.callKey === w.line.callKey)), []);
  }
  if (a.length === 0) return {
    hits: [],
    more: !1
  };
  const c = ghr(a.filter(f => !Z8o.has(f))),
    l = a.filter(f => Z8o.has(f)),
    u = c.length > 0 ? [...c, ...l] : ghr(a),
    h = c.length > 0 ? c : u,
    p = o,
    g = r.map(f => ({
      ...f,
      matched: u.filter(v => Y8o(f.line.text, v)).length,
      callBias: p && f.line.place === "earlier" ? 1 : 0
    })).filter(f => h.some(v => Y8o(f.line.text, v))).sort((f, v) => v.matched !== f.matched ? v.matched - f.matched : v.callBias !== f.callBias ? v.callBias - f.callBias : v.index - f.index);
  return X8o(e, g, u);
}
function jY_(e, {
  id: t,
  query: n
}) {
  const i = e.findIndex(c => c.id === t);
  if (i < 0) return {
    hits: [],
    more: !1
  };
  const r = e[i];
  if (r === void 0) return {
    hits: [],
    more: !1
  };
  const s = ghr(epp(n)),
    o = fhr(e, i, -1),
    a = fhr(e, i, 1);
  return {
    hits: [{
      id: r.id,
      where: r.where,
      when: r.when,
      writer: r.writer,
      quote: ipp(r.text, s),
      text: XY_(r.text, s),
      ...(o === void 0 ? {} : {
        before: o
      }),
      ...(a === void 0 ? {} : {
        after: a
      })
    }],
    more: !1
  };
}
function VY_(e, t, n) {
  const i = WY_(e, n.nowMs, qhp(n.timeZone));
  return t.id !== void 0 && t.id.length > 0 ? jY_(i, {
    id: t.id,
    query: t.query
  }) : GY_(i, t.query, t.scope, {
    ...(t.from === void 0 ? {} : {
      from: t.from
    }),
    ...(t.to === void 0 ? {} : {
      to: t.to
    })
  });
}
function qY_(e) {
  if (e.id.length === 0) return null;
  if (e.kind === "message") {
    if (e.role !== "user" || e.channel !== void 0 || e.fromAgent !== void 0) return null;
    const i = e.content?.trim() ?? "";
    return i.length === 0 ? null : {
      id: e.id,
      writer: "them",
      text: i
    };
  }
  if (e.kind !== "send-message" || e.message?.type !== "text") return null;
  const t = e.message.content;
  if (typeof t != "string") return null;
  const n = t.trim();
  return n.length === 0 ? null : {
    id: e.id,
    writer: "you",
    text: n
  };
}
function epp(e) {
  const t = new Set(),
    n = [];
  for (const i of e.toLowerCase().split(/[^a-z0-9]+/)) i.length < 2 || lpp.has(i) || t.has(i) || (t.add(i), n.push(i));
  return n;
}
function ghr(e) {
  const t = e.filter(n => /\d/.test(n) || n.length > 4 && !e7o.has(n));
  return t.length > 0 ? t : e;
}
function Y8o(e, t) {
  const n = e.toLowerCase();
  if (n.includes(t)) return !0;
  const i = tpp(t);
  return i !== t && n.includes(i);
}
function tpp(e) {
  return e.length > 4 && e.endsWith("s") && !e.endsWith("ss") ? e.slice(0, -1) : e;
}
function zY_(e) {
  const t = e.from?.trim(),
    n = e.to?.trim(),
    i = t !== void 0 && t7o.test(t),
    r = n !== void 0 && t7o.test(n);
  if (!i && !r) return null;
  const s = i ? t : n,
    o = r ? n : t;
  return s <= o ? {
    from: s,
    to: o
  } : {
    from: o,
    to: s
  };
}
function KY_(e, t) {
  if (Number.isFinite(e) && e >= mpp) return e;
  const n = t.call?.endedAtMs,
    i = t.call?.durationMs;
  return n !== void 0 && i !== void 0 && Number.isFinite(n) && Number.isFinite(i) && Number.isFinite(e) ? n - Math.max(0, i) + Math.max(0, e) : t.timestampMs;
}
function YY_(e) {
  return ppp.has(e) || Q8o.includes(e) || /^(\d{1,2})(?:st|nd|rd|th)?$/.test(e) || /^\d{4}-\d{2}-\d{2}$/.test(e) || e === "yesterday" || e === "today";
}
function npp(e) {
  return [...e].sort((t, n) => n.index - t.index);
}
function X8o(e, t, n) {
  return {
    hits: t.slice(0, _7n).map(i => {
      const r = fhr(e, i.index, -1),
        s = fhr(e, i.index, 1);
      return {
        id: i.line.id,
        where: i.line.where,
        when: i.line.when,
        writer: i.line.writer,
        quote: ipp(i.line.text, n),
        ...(r === void 0 ? {} : {
          before: r
        }),
        ...(s === void 0 ? {} : {
          after: s
        })
      };
    }),
    more: t.length > _7n
  };
}