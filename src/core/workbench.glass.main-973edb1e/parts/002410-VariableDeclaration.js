var _6g,
  b6g = L({
    "transcript-book.ts"() {
      "use strict";

      E(), rBe(), B0s(), _6g = class {
        constructor(t, e) {
          this.reader = t, this.heardCursor = q5l(t, e);
        }
        heardCursor;
        sent = [];
        get heard() {
          return this.heardCursor;
        }
        hearTheHistory(t) {
          this.heardCursor = q5l(this.reader, t);
        }
        record(t) {
          this.sent.push(t);
        }
        get requests() {
          return this.sent;
        }
        requestOf(t) {
          return this.sent.find(e => e.errand === t);
        }
        accepted(t, e) {
          const n = this.requestOf(t);
          n !== void 0 && e !== void 0 && (n.queuedBehindAnEarlierJob = e === "queued");
        }
        unheard(t, e) {
          const n = this.reader,
            i = z5l(n, t, this.heardCursor);
          return {
            ...i,
            rows: t,
            requestAt: e === void 0 ? -1 : V5l(n, e, {
              within: i.span,
              transcript: t
            })
          };
        }
        followARenamedAnchor(t) {
          const e = this.reader,
            n = z5l(e, t, this.heardCursor);
          return n.anchorMissed ? (this.heardCursor = q5l(e, t.slice(0, n.startsAt)), !0) : !1;
        }
        indexOfRequest(t, e) {
          return V5l(this.reader, t, e);
        }
        indexOfTheLastTurn(t) {
          return g6g(this.reader, t);
        }
        typedOpenerOfTheNewestTurn(t) {
          const e = this.reader,
            n = t[g6g(e, t)];
          return n !== void 0 && e.isTypedByThem(n) ? e.words(n) : void 0;
        }
        answeredBy(t) {
          return this.sent.filter(e => !e.errand.resolved && t.some(n => n.sentRequest === e.errand.request));
        }
        landedIn(t) {
          return RL0(this.reader, this.sent.filter(e => !e.errand.dropped), t);
        }
      };
    }
  }),
  X3n,
  y6g,
  S6g,
  k6g,
  DL0 = L({
    "turn-feed.ts"() {
      "use strict";

      E(), b6g(), B0s(), X3n = 1e3, y6g = 3, S6g = 10, k6g = class {
        constructor(t, e) {
          this.host = t, this.feed = e, this.book = new _6g(t.reader, t.rows()), this.pauseSpoken = t.status().parked, this.unwatch = t.watch({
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
          const t = this.feed.owed();
          return t === void 0 ? void 0 : this.requestOf(t);
        }
        get pauseIsOpen() {
          return this.pauseSpoken;
        }
        requestOf(t) {
          return this.book.requestOf(t);
        }
        errandRecorded(t) {
          const e = this.host.status();
          this.book.record({
            errand: t,
            lineId: this.host.newLineId(),
            heardWhenRecorded: this.book.heard,
            sawRunning: !1,
            recordedWhileATurnWasRunning: this.recordedBesideAnEarlierTurn(),
            recordedBeside: {
              turn: e.turn,
              generationId: e.generationId
            },
            recordedAtHeaderEpoch: this.headerEpoch
          });
        }
        busyWith() {
          if (this.host.status().parked || !this.host.submitFollowsTheQueueSetting()) return;
          const t = this.book.typedOpenerOfTheNewestTurn(this.host.rows());
          return t === void 0 || t.trim() === "" ? {
            kind: "running"
          } : {
            kind: "typed",
            request: t
          };
        }
        askRefused() {
          this.host.status().coordinator || (this.pauseEndsAfterThisRefusal = !0);
        }
        errandAccepted(t, e) {
          if (this.disposed || this.host.isGone()) return;
          this.book.accepted(t, e), this.evaluate();
          const n = this.owed;
          if (n?.errand !== t || n.sawRunning || e !== void 0) return;
          const i = this.host.status();
          i.local && i.header === "done" && i.queued.length === 0 && (this.feed.settled({
            landed: void 0,
            closing: {
              kind: "never-started"
            },
            answers: [{
              errand: t,
              says: "the-closing"
            }]
          }), this.evaluate());
        }
        errandResolvedByTheController() {
          this.evaluate();
        }
        headerMoved() {
          this.headerEpoch += 1;
          const t = this.host.status();
          !t.local && !t.coordinator && t.header === "done" && (this.cloudDoneEpoch = this.headerEpoch), this.evaluate();
        }
        turnReplaced() {
          const t = this.owed;
          t !== void 0 && (t.sawRunning = !1), this.evaluate();
        }
        scheduleSettle(t) {
          this.cancelTheSettle(), this.cancelSettle = this.host.clock.setTimer(() => {
            this.cancelSettle = void 0, this.reportWhatSettled();
          }, t);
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
          const t = this.host.status();
          if (!t.parked && (t.header === "done" || t.header === "in_progress" && (this.owed !== void 0 || this.pauseEndsAfterThisRefusal || !t.coordinator)) ? (this.pauseSpoken = !1, this.pauseEndsAfterThisRefusal = !1) : t.parked && !this.pauseSpoken && (this.pauseSpoken = !0, this.feed.parked()), t.turn === "aborted") this.scheduleSettle(t.abortReason === void 0 ? X3n : 0);else if (this.readsSendsMidTurn() || this.readsAnEndedTurn()) this.settleIsScheduled || this.scheduleSettle(X3n);else if (this.turnIsOpen()) this.cancelTheSettle(), this.holdTheOwedReply(this.host.whyInFlight?.() ?? "turn in flight");else {
            const e = t.local && this.owed?.sawRunning === !0 && !this.host.reader.eachMessageStandsAlone;
            this.scheduleSettle(e ? 0 : X3n);
          }
        }
        holdTheOwedReply(t) {
          const e = this.owed;
          e === void 0 || e.heldBy === t || (e.heldBy = t, this.host.log.info(`reply for line ${e.lineId} held: ${t}`));
        }
        unheard(t) {
          return this.book.unheard(this.rows(), t);
        }
        rows() {
          const t = this.host.rows(),
            e = this.endOfAnUnheardTurn(t);
          return e === void 0 ? t : t.slice(0, e);
        }
        endOfAnUnheardTurn(t) {
          const e = this.host.rowsAtTheTurnEnd?.();
          if (e === void 0 || e > t.length) return;
          const n = t.slice(0, e),
            i = this.book.unheard(n, this.owed);
          if (i.span.length !== 0) return this.owed !== void 0 ? i.requestAt >= 0 && this.agentWroteAfter(i.span, i.requestAt) ? e : void 0 : this.agentWroteAfter(i.span, this.book.indexOfTheLastTurn(i.span)) ? e : void 0;
        }
        agentWroteAfter(t, e) {
          return t.slice(e + 1).some(n => this.host.isTheAgents(n));
        }
        readsAnEndedTurn() {
          return this.endOfAnUnheardTurn(this.host.rows()) !== void 0;
        }
        noteTurnSeenRunning() {
          const t = this.owed;
          if (!(t === void 0 || t.sawRunning || this.unheard(t).requestAt < 0)) {
            if (t.recordedWhileATurnWasRunning) {
              if (this.host.turnIsInFlight() && !this.aLaterTurnHasStarted(t)) return;
              t.recordedWhileATurnWasRunning = !1;
            }
            this.host.turnIsInFlight() && (t.sawRunning = !0);
          }
        }
        recordedBesideAnEarlierTurn() {
          const t = this.host.status();
          return this.host.turnIsInFlight() && (!t.local || t.turn !== "generating");
        }
        aLaterTurnHasStarted(t) {
          const {
            turn: e,
            generationId: n
          } = this.host.status();
          return e === "generating" && t.recordedBeside.turn !== "generating" ? !0 : n !== void 0 && n !== t.recordedBeside.generationId;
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
          const t = this.host.reader,
            e = this.unheard(void 0).span.filter(n => t.mayBeSaid(n) || t.isTypedByThem(n));
          if (e.length > 0) try {
            await this.host.loadBodies(e);
          } catch (n) {
            this.host.log.warn("could not load the settled messages", n);
          }
          !this.mayRead() || this.settleIsScheduled && !this.readsSendsMidTurn() && !this.readsAnEndedTurn() || this.handOverTheSpan();
        }
        handOverTheSpan() {
          this.followARenamedAnchor();
          const {
              host: t
            } = this,
            e = t.reader,
            n = this.owed,
            i = this.unheard(n);
          if (n !== void 0 && i.requestAt >= 0 && !n.sawRunning && !this.agentWroteAfter(i.span, i.requestAt)) return;
          const r = t.status();
          if (n !== void 0 && i.requestAt >= 0 && !r.local && !r.coordinator && t.turnSignalComesWithTheRows !== !0 && n.recordedAtHeaderEpoch >= this.cloudDoneEpoch) {
            this.holdTheOwedReply("cloud header not done");
            return;
          }
          const s = r.turn === "aborted",
            o = this.book.indexOfTheLastTurn(i.span),
            a = s && !e.eachMessageStandsAlone ? i.span.slice(0, Math.max(o, 0)) : i.span,
            l = Y => e.mayBeSaid(Y) && !t.bodyIsLoaded(Y),
            c = Y => !s && t.sendIsStillLoading(Y),
            u = a.findIndex(Y => l(Y) || c(Y));
          if (this.readsSendsMidTurn()) {
            this.sayWhatLanded(i, n, u < 0 ? a.length : u), u >= 0 && this.scheduleSettle(X3n);
            return;
          }
          const d = a.some(c) ? S6g : y6g;
          if (u >= 0 && ++this.bodyLoadTries < d) {
            this.scheduleSettle(X3n);
            return;
          }
          this.bodyLoadTries = 0;
          const h = a.some(l),
            p = n !== void 0 && i.requestAt >= 0,
            f = this.landedIn(a);
          if (this.parkedOnItsOwnQuestion(f)) {
            const Y = this.book.indexOfTheLastTurn(a),
              Q = Y > 0 ? a.slice(0, Y) : [],
              X = this.landedIn(Q);
            if (this.book.hearTheHistory(i.rows), X.length > 0) {
              const ee = this.book.answeredBy(X).filter(te => this.book.indexOfRequest(te, {
                within: Q,
                transcript: i.rows
              }) >= 0);
              this.feed.settled({
                landed: K5l(X),
                closing: void 0,
                answers: ee.map(({
                  errand: te
                }) => ({
                  errand: te,
                  says: "its-turn"
                }))
              });
            }
            return;
          }
          this.book.hearTheHistory(i.rows);
          const g = Y => this.book.indexOfRequest(Y, {
              within: i.span,
              transcript: i.rows
            }),
            _ = Y => this.book.indexOfRequest(Y, {
              within: i.rows,
              transcript: i.rows
            }),
            b = n === void 0 ? -1 : _(n),
            y = n !== void 0 && !n.errand.resolved && g(n) < 0 && b >= 0 && b < i.startsAt,
            S = this.book.requests.filter(Y => !Y.errand.resolved && g(Y) >= 0),
            w = (s ? S.find(Y => o >= 0 && g(Y) === o) : void 0) ?? (s && y && o < 0 ? n : void 0),
            T = a.slice(i.requestAt + 1),
            I = T.findIndex(Y => e.isTypedByThem(Y)),
            A = I < 0 ? T : T.slice(0, I),
            P = this.landedIn(A);
          let M;
          w !== void 0 ? M = r.abortReason === "error" ? {
            kind: "error"
          } : {
            kind: "stopped",
            stillQueued: r.queued.map(Y => DLi(Y)).filter(Y => Y !== "")
          } : h ? M = {
            kind: "unreadable"
          } : p && P.length === 0 && (M = A.some(Y => t.isTheAgents(Y)) ? {
            kind: "no-reply"
          } : {
            kind: "never-started"
          });
          const N = P.length > 0 && P.every(Y => Y.sentRequest === void 0),
            O = o >= 0 ? i.span[o] : void 0,
            U = O !== void 0 && e.isHuman(O) && !e.isTypedByThem(O),
            j = this.book.requests.filter(Y => !Y.errand.resolved && Y.errand.landed.length > 0 && g(Y) < 0),
            $ = this.book.answeredBy(f),
            H = [...S.filter(Y => w === Y || $.includes(Y) || Y === n && p && (N || M !== void 0)), ...(y && n !== void 0 && !j.includes(n) && (w === n || N && !U) ? [n] : []), ...j],
            W = new Set(this.book.requests.map(_)),
            z = i.span.flatMap((Y, Q) => e.isTypedByThem(Y) && !W.has(i.startsAt + Q) && i.span.slice(Q + 1).some(X => t.isTheAgents(X)) ? [i.startsAt + Q] : []),
            K = Math.max(-1, ...H.map(_), ...z),
            G = this.book.requests.filter(Y => {
              if (Y.errand.resolved || H.includes(Y)) return !1;
              const Q = _(Y);
              return Q >= 0 && Q < K;
            });
          n?.heldBy !== void 0 && H.includes(n) && (t.log.info(`reply for line ${n.lineId} handed over, last held by: ${n.heldBy}`), n.heldBy = void 0), this.feed.settled({
            landed: f.length > 0 ? K5l(f) : void 0,
            closing: M,
            answers: [...H.map(Y => ({
              errand: Y.errand,
              says: (Y === n ? P.length === 0 : j.includes(Y)) ? "the-closing" : "its-turn"
            })), ...G.map(({
              errand: Y
            }) => ({
              errand: Y,
              says: "a-whole-turn-closing"
            }))]
          });
        }
        sayWhatLanded(t, e, n) {
          const i = a => e !== void 0 && (e.errand.landed.length > 0 || a.some(l => l.sentRequest === e.errand.request));
          let r = n,
            s = this.landedIn(t.span.slice(0, r));
          if (t.requestAt >= 0 && t.requestAt < r && !i(s) && (r = t.requestAt, s = this.landedIn(t.span.slice(0, r))), s.length === 0 || this.parkedOnItsOwnQuestion(s)) return;
          this.book.hearTheHistory(t.rows.slice(0, t.startsAt + r));
          const o = this.book.answeredBy(s).filter(a => a !== e);
          this.feed.settled({
            landed: K5l(s),
            closing: void 0,
            answers: [...o.map(({
              errand: a
            }) => ({
              errand: a,
              says: "its-turn"
            })), ...(e !== void 0 && i(s) ? [{
              errand: e.errand,
              says: "its-turn",
              turnStillRuns: !0
            }] : [])]
          });
        }
        landedIn(t) {
          return this.book.landedIn({
            within: t,
            transcript: this.rows()
          });
        }
        parkedOnItsOwnQuestion(t) {
          const e = this.host.status();
          return e.local || !e.parked ? !1 : e.coordinator ? t.length === 0 || e.pendingInteraction : !0;
        }
      };
    }
  }),
  w6g,
  C6g = L({
    "voice-storage.ts"() {
      "use strict";

      E(), rBe(), w6g = 100;
    }
  }),
  T6g = L({
    "index.ts"() {
      E(), kL0(), b6g(), DL0(), C6g(), B0s();
    }
  });
function j0s({
  agentId: t,
  callId: e
}) {
  return `${zQt}${t}/${e}`;
}
function NL0(t) {
  return t.startsWith(zQt) ? t.slice(zQt.length, t.lastIndexOf("/")) : void 0;
}
function LL0(t) {
  if (!t.startsWith(OLi)) return;
  const [e, n, i] = t.slice(OLi.length).split("/"),
    r = Number(i);
  return e && n && Number.isInteger(r) ? {
    agentId: e,
    callId: n,
    chunk: r
  } : void 0;
}
function Y5l({
  agentId: t,
  callId: e
}, n) {
  return `${OLi}${t}/${e}/${n}`;
}
function E6g(t) {
  const {
    callId: e,
    agentId: n,
    anchor: i,
    startedAtMs: r,
    connectedAtMs: s,
    endedAtMs: o,
    lastHeardAtMs: a
  } = t;
  return {
    callId: e,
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
function I6g(t, e) {
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return;
  }
  const i = Mti(e, n);
  return i.success ? i.data : void 0;
}
function x6g(t, e, n, i) {
  const r = t.filter(n).length - e;
  return r > 0 ? t.filter(i).slice(0, r) : [];
}
function A6g(t, e, n) {
  for (let i = t.length - 1; i >= 0; i--) {
    const r = t[i];
    if (r === void 0) continue;
    const s = n === void 0 ? void 0 : e.stampedAtMs(r);
    if (!(s !== void 0 && n !== void 0 && s > n) && e.isTypedByThem(r)) {
      const o = e.serverLineId(r);
      return o === void 0 ? {
        lineId: e.lineId(r)
      } : {
        lineId: e.lineId(r),
        serverLineId: o
      };
    }
  }
}
function OL0(t, e, n) {
  if (e === void 0) return t;
  let i = t;
  if (i.anchor === void 0) {
    const a = A6g(e, n, i.startedAtMs);
    if (a === void 0) return i;
    i = {
      ...i,
      anchor: a
    };
  }
  const r = i.anchor;
  if (r === void 0 || r.serverLineId !== void 0) return i;
  const s = e.find(a => n.lineId(a) === r.lineId),
    o = s === void 0 ? void 0 : n.serverLineId(s);
  return o === void 0 ? i : {
    ...i,
    anchor: {
      ...r,
      serverLineId: o
    }
  };
}
var zQt,
  OLi,
  R6g,
  P6g,
  M6g,
  D6g,
  N6g,
  FL0 = L({
    "call-records.ts"() {
      "use strict";

      E(), rBe(), oIt(), C6g(), zQt = "glass.realtimeVoice.calls/", OLi = "glass.realtimeVoice.callTurns/", R6g = 20, P6g = P2({
        speaker: yYt(["user", "assistant"]),
        text: r1(),
        itemId: r1()
      }), M6g = P2({
        callId: r1().check(fve(1)),
        agentId: r1().check(fve(1)),
        anchor: ops(P2({
          lineId: r1().check(fve(1)),
          serverLineId: ops(r1().check(fve(1)))
        })),
        startedAtMs: H2n(),
        connectedAtMs: ops(H2n()),
        endedAtMs: ops(H2n()),
        lastHeardAtMs: H2n(),
        turnCount: ua0().check(Bti()),
        chunkEstimatesPx: eVe(H2n().check(Bti()))
      }).check(GOf(t => t.chunkEstimatesPx.length === OLg(t.turnCount))), D6g = eVe(P6g), N6g = class {
        constructor(t, e, n = S0s) {
          this.storage = t, this.turnEstimatePx = e, this.staleAtMs = n;
        }
        headers = new Map();
        chunks = new Map();
        calls(t) {
          return this.agentCalls(t).map(({
            header: e
          }) => e);
        }
        header(t) {
          const e = this.readHeader(j0s(t));
          return e?.agentId === t.agentId ? e : void 0;
        }
        chunk(t, e) {
          const n = Y5l(t, e),
            i = this.storage.get(n);
          if (i === void 0 || i.length === 0) return this.chunks.delete(n), [];
          const r = this.chunks.get(n);
          if (r?.raw === i) return r.turns;
          const s = I6g(i, D6g) ?? [];
          return this.chunks.set(n, {
            raw: i,
            turns: s
          }), s;
        }
        call(t) {
          const e = this.header(t);
          if (e === void 0) return;
          const n = [];
          for (let i = 0; i < e.chunkEstimatesPx.length; i++) n.push(...this.chunk(e, i));
          return {
            ...E6g(e),
            turns: n
          };
        }
        read(t, e) {
          return this.calls(t).filter(n => n.callId !== e).flatMap(n => this.call(n) ?? []);
        }
        write(t, e = {}) {
          const n = j0s(t),
            i = OLg(t.turns.length),
            r = new Set(e.chunks === void 0 ? Array.from({
              length: i
            }, (c, u) => u) : [...e.chunks].filter(c => c >= 0 && c < i)),
            s = this.readHeader(n)?.chunkEstimatesPx,
            o = [];
          for (let c = 0; c < i; c++) {
            const u = s?.[c];
            if (r.has(c) || u === void 0) {
              const d = ON0(t.turns, c);
              this.storage.store(Y5l(t, c), JSON.stringify(d)), o.push(d.reduce((h, p) => h + this.turnEstimatePx(p), 0));
            } else o.push(u);
          }
          const a = {
              ...E6g(t),
              turnCount: t.turns.length,
              chunkEstimatesPx: o
            },
            l = JSON.stringify(a);
          this.storage.store(n, l), this.cacheHeader(n, l, a), e.evictOlder === !0 && this.evictOlderCalls(t.agentId);
        }
        remove(t) {
          const e = j0s(t);
          this.removeCall(e, t, this.readHeader(e)?.chunkEstimatesPx.length ?? 0);
        }
        move({
          fromAgentId: t,
          toAgentId: e
        }) {
          if (t !== e) for (const {
            key: n,
            header: i
          } of this.agentCalls(t)) {
            const r = {
              agentId: e,
              callId: i.callId
            };
            if (this.readHeader(j0s(r)) === void 0) {
              const s = this.call(i);
              s !== void 0 && this.write({
                ...s,
                agentId: e
              });
            }
            this.removeCall(n, i, i.chunkEstimatesPx.length);
          }
        }
        readHeader(t) {
          const e = this.storage.get(t);
          if (e === void 0 || e.length === 0) {
            this.headers.delete(t);
            return;
          }
          const n = this.headers.get(t);
          if (n?.raw === e) return n.header;
          const i = I6g(e, M6g);
          if (i === void 0) {
            this.headers.delete(t);
            return;
          }
          return this.cacheHeader(t, e, {
            ...i,
            anchor: i.anchor
          });
        }
        cacheHeader(t, e, n) {
          const i = this.headers.get(t)?.header.chunkEstimatesPx,
            r = n.chunkEstimatesPx,
            o = i !== void 0 && i.length === r.length && i.every((a, l) => a === r[l]) ? {
              ...n,
              chunkEstimatesPx: i
            } : n;
          return this.headers.set(t, {
            raw: e,
            header: o
          }), o;
        }
        agentCalls(t) {
          const e = `${zQt}${t}/`,
            n = [];
          for (const i of this.storage.keys()) {
            const r = i.startsWith(e) ? this.readHeader(i) : void 0;
            r !== void 0 && r.agentId === t && n.push({
              key: i,
              header: r
            });
          }
          return n.sort((i, r) => i.header.startedAtMs - r.header.startedAtMs);
        }
        callsByAgent() {
          const t = new Map();
          for (const e of this.storage.keys()) {
            const n = e.startsWith(zQt) ? this.readHeader(e) : void 0;
            if (n === void 0 || !e.startsWith(`${zQt}${n.agentId}/`)) continue;
            const i = t.get(n.agentId);
            i === void 0 ? t.set(n.agentId, [{
              key: e,
              header: n
            }]) : i.push({
              key: e,
              header: n
            });
          }
          return t;
        }
        evictOlderCalls(t) {
          const e = Date.now(),
            n = ({
              header: c
            }) => (this.staleAtMs(c) ?? 0) <= e,
            i = c => c.header.connectedAtMs !== void 0 || n(c),
            r = this.callsByAgent(),
            s = [...(r.get(t) ?? [])].sort((c, u) => c.header.startedAtMs - u.header.startedAtMs),
            o = c => Math.max(...c.map(({
              header: u
            }) => u.lastHeardAtMs)),
            a = [...r.values()].sort((c, u) => o(c) - o(u)),
            l = [...x6g(s, R6g, i, n), ...x6g(a, w6g, c => c.some(i), c => c.every(n)).flat()];
          for (const {
            key: c,
            header: u
          } of l) this.removeCall(c, u, u.chunkEstimatesPx.length);
        }
        removeCall(t, e, n) {
          const i = new Set(Array.from({
              length: n
            }, (s, o) => Y5l(e, o))),
            r = `${OLi}${e.agentId}/${e.callId}/`;
          for (const s of this.storage.keys()) s.startsWith(r) && i.add(s);
          for (const s of i) this.chunks.delete(s), this.storage.get(s) !== void 0 && this.storage.remove(s);
          this.headers.delete(t), this.storage.get(t) !== void 0 && this.storage.remove(t);
        }
      };
    }
  });
function BL0(t, e) {
  const n = Array.from({
    length: t.length + 1
  }, () => []);
  for (const i of e) {
    const r = [i.anchor?.lineId, i.anchor?.serverLineId],
      s = t.findIndex(l => r.some(c => c !== void 0 && (c === l.id || c === l.serverId))),
      o = (s === -1 ? t.findLastIndex(l => l.atMs !== void 0 && l.atMs <= i.startedAtMs) : s) + 1,
      a = t.findIndex((l, c) => c >= o && (l.atMs === void 0 ? l.writer === "them" : i.startedAtMs < l.atMs));
    n[a === -1 ? t.length : a]?.push(i);
  }
  return n.flatMap((i, r) => {
    const s = t[r];
    return [...i.sort((o, a) => o.startedAtMs - a.startedAtMs).map(jL0), ...(s === void 0 ? [] : [UL0(s)])];
  });
}
function UL0(t) {
  const e = t.atMs === void 0 ? {} : {
    timestampMs: t.atMs
  };
  return t.writer === "them" ? {
    id: t.id,
    kind: "message",
    role: "user",
    content: t.text,
    ...e
  } : {
    id: t.id,
    kind: "send-message",
    message: {
      type: "text",
      content: t.text
    },
    ...e
  };
}
function jL0(t) {
  const e = t.endedAtMs ?? t.lastHeardAtMs;
  return {
    id: t.callId,
    kind: "voice-call",
    timestampMs: e,
    call: {
      endedAtMs: e,
      durationMs: e - (t.connectedAtMs ?? t.startedAtMs)
    },
    conversation: {
      turns: t.turns.map(n => ({
        id: `${t.callId}/${n.itemId}`,
        speaker: n.speaker,
        text: n.text,
        atMs: 0
      }))
    }
  };
}
var $L0 = L({
  "call-search-record.ts"() {
    "use strict";

    E();
  }
});
function HL0({
  instructions: t,
  messages: e,
  agentName: n
}) {
  const i = WL0(e, n);
  return i.length === 0 ? t : `${t}

${j6g}
${i.join(`
`)}`;
}
function WL0(t, e) {
  const n = t.slice(-F6g).map(r => `${r.writer === "them" ? "User" : e}: ${GL0(r.text, B6g)}`);
  let i = n.reduce((r, s) => r + s.length, 0);
  for (; n.length > 1 && i > U6g;) i -= n.shift()?.length ?? 0;
  return n;
}
function GL0(t, e) {
  const n = t.replace(/\s*\n+\s*/g, " ").trim();
  return n.length <= e ? n : `${n.slice(0, e - 1)}\u2026`;
}
function qL0({
  now: t,
  timeZone: e
}) {
  return zL0(t, L6g(e));
}
function zL0(t, e) {
  const n = new Intl.DateTimeFormat("en-US", {
      timeZone: e,
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: !0,
      timeZoneName: "short"
    }).formatToParts(t),
    i = s => n.find(o => o.type === s)?.value ?? "";
  return `# Current time
The call started at ${`${i("weekday")}, ${i("month")} ${i("day")}, ${i("year")} at ${i("hour")}:${i("minute")} ${i("dayPeriod")} ${i("timeZoneName")}`} (timezone ${e});
some time may have passed since then. Do not infer anyone's location from it.
This is silent background context. Do not respond to this.
If they ask what day it is, or what today is, answer from this. Do not announce it otherwise.
As YYYY-MM-DD, today is ${VL0(t, e)}.`;
}
function VL0(t, e) {
  const n = new Intl.DateTimeFormat("en-CA", {
      timeZone: e,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(t),
    i = r => n.find(s => s.type === r)?.value ?? "";
  return `${i("year")}-${i("month")}-${i("day")}`;
}
function L6g(t) {
  const e = t?.trim() ?? "";
  if (O6g(e)) return e;
  const n = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return O6g(n) ? n : "UTC";
}
function O6g(t) {
  if (t.length === 0) return !1;
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: t
    }), !0;
  } catch {
    return !1;
  }
}
function KL0({
  instructions: t,
  messages: e,
  agentName: n,
  notInRecord: i = [],
  clock: r
}) {
  const s = HL0({
      instructions: t,
      messages: e,
      agentName: n
    }),
    o = [$6g, ...i].join(`
`),
    a = `${s}

${o}

${H6g}`;
  if (r === void 0) return a;
  const l = qL0({
    now: r.now ?? new Date(),
    timeZone: r.timeZone
  });
  return `${a}

${l}`;
}
var F6g,
  B6g,
  U6g,
  j6g,
  $6g,
  H6g,
  $0s = L({
    "recent-conversation.ts"() {
      "use strict";

      E(), F6g = 6, B6g = 240, U6g = 1e3, j6g = "RECENT CONVERSATION (context only \u2014 answer the latest user utterance; do not re-greet or reopen old topics unless the user asks):", $6g = `### Searching
The recent lines are the tail of the chat, cut short. Answer from them only when they hold the answer. When they say no to that answer, search; do not guess again from the lines.
The answer waits for the hits. Never say you do not have it in the same breath as the call.
Speak only what a hit or a landed result says. A miss means those words did not match, nothing more. Never say the record has nothing, that something never came up, that you did not find it, or that you two never discussed it, unless a landed result says so. On a miss, send_task; the one line naming that job is all you say.
The query is the subject, not "earlier" or "before". A day or a span goes in from and to as YYYY-MM-DD, worked out from the Current time stamp, never in the query.
When one hit fits, open its id and answer from its text. When two different hits fit, name them, ask which, then open that one.
Two searches per question. If neither names it, send_task it.
Say the day as the hit says it. Do not count days yourself.
A last-call question is the newest earlier call.`, H6g = `### Style guardrails
Be concise. Respond succinctly, addressing one topic at most.
Speak in short, natural, friendly sentences. Aim for one to three sentences whenever possible.
Avoid long explanations unless the caller asks for more detail.
Ask one question at a time when needed.`;
    }
  });
function YL0(t, e, n) {
  const i = lO0(n),
    r = i(e),
    s = a => {
      const l = i(a);
      return {
        when: oO0(l, r, a, e),
        day: l
      };
    },
    o = [];
  for (const a of t) {
    if (a.kind === "voice-call") {
      for (const d of a.conversation?.turns ?? []) {
        const h = d.text.trim();
        if (h.length === 0 || d.id.length === 0) continue;
        const {
          when: p,
          day: f
        } = s(tO0(d.atMs, a));
        o.push({
          id: d.id,
          where: "an earlier call",
          when: p,
          writer: d.speaker === "assistant" ? "you" : "them",
          text: h,
          place: "earlier",
          callKey: a.id,
          day: f
        });
      }
      continue;
    }
    const l = JL0(a);
    if (l === null) continue;
    const {
      when: c,
      day: u
    } = s(a.timestampMs);
    o.push({
      ...l,
      where: "this chat",
      when: c,
      place: "this-chat",
      callKey: Q6g,
      day: u
    });
  }
  return o;
}
function XL0(t, e, n, i = {}) {
  const r = t.map((f, g) => ({
      line: f,
      index: g
    })).filter(f => n === "everything" ? !0 : n === "this-chat" ? f.line.place === "this-chat" : f.line.place === "earlier"),
    s = eO0(i),
    o = J6g.test(e),
    a = W6g(e).filter(f => !((o || s !== null) && e5g.has(f)) && !(s !== null && (nO0(f) || tFl.has(f))));
  if (s !== null) {
    const f = r.filter(b => b.line.day !== null && b.line.day.date >= s.from && b.line.day.date <= s.to),
      g = H0s(a),
      _ = f.map(b => ({
        ...b,
        matched: g.filter(y => X5l(b.line.text, y)).length
      })).filter(b => b.matched > 0).sort((b, y) => y.matched !== b.matched ? y.matched - b.matched : y.index - b.index);
    return Q5l(t, _.length > 0 ? _ : q6g(f), g);
  }
  if (o && a.length === 0) {
    if (r.length === 0) return {
      hits: [],
      more: !1
    };
    const f = r.filter(S => S.line.place === "earlier"),
      g = f.length > 0 ? f : r,
      _ = g.filter(S => !t5g.test(S.line.text)),
      b = _.length > 0 ? _ : g,
      y = b.reduce((S, k) => k.index > S.index ? k : S);
    return Q5l(t, q6g(b.filter(S => S.line.callKey === y.line.callKey)), []);
  }
  if (a.length === 0) return {
    hits: [],
    more: !1
  };
  const l = H0s(a.filter(f => !Z5l.has(f))),
    c = a.filter(f => Z5l.has(f)),
    u = l.length > 0 ? [...l, ...c] : H0s(a),
    d = l.length > 0 ? l : u,
    h = o,
    p = r.map(f => ({
      ...f,
      matched: u.filter(g => X5l(f.line.text, g)).length,
      callBias: h && f.line.place === "earlier" ? 1 : 0
    })).filter(f => d.some(g => X5l(f.line.text, g))).sort((f, g) => g.matched !== f.matched ? g.matched - f.matched : g.callBias !== f.callBias ? g.callBias - f.callBias : g.index - f.index);
  return Q5l(t, p, u);
}
function QL0(t, {
  id: e,
  query: n
}) {
  const i = t.findIndex(l => l.id === e);
  if (i < 0) return {
    hits: [],
    more: !1
  };
  const r = t[i];
  if (r === void 0) return {
    hits: [],
    more: !1
  };
  const s = H0s(W6g(n)),
    o = W0s(t, i, -1),
    a = W0s(t, i, 1);
  return {
    hits: [{
      id: r.id,
      where: r.where,
      when: r.when,
      writer: r.writer,
      quote: z6g(r.text, s),
      text: iO0(r.text, s),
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
function ZL0(t, e, n) {
  const i = YL0(t, n.nowMs, L6g(n.timeZone));
  return e.id !== void 0 && e.id.length > 0 ? QL0(i, {
    id: e.id,
    query: e.query
  }) : XL0(i, e.query, e.scope, {
    ...(e.from === void 0 ? {} : {
      from: e.from
    }),
    ...(e.to === void 0 ? {} : {
      to: e.to
    })
  });
}
function JL0(t) {
  if (t.id.length === 0) return null;
  if (t.kind === "message") {
    if (t.role !== "user" || t.channel !== void 0 || t.fromAgent !== void 0) return null;
    const i = t.content?.trim() ?? "";
    return i.length === 0 ? null : {
      id: t.id,
      writer: "them",
      text: i
    };
  }
  if (t.kind !== "send-message" || t.message?.type !== "text") return null;
  const e = t.message.content;
  if (typeof e != "string") return null;
  const n = e.trim();
  return n.length === 0 ? null : {
    id: t.id,
    writer: "you",
    text: n
  };
}
function W6g(t) {
  const e = new Set(),
    n = [];
  for (const i of t.toLowerCase().split(/[^a-z0-9]+/)) i.length < 2 || Z6g.has(i) || e.has(i) || (e.add(i), n.push(i));
  return n;
}
function H0s(t) {
  const e = t.filter(n => /\d/.test(n) || n.length > 4 && !tFl.has(n));
  return e.length > 0 ? e : t;
}
function X5l(t, e) {
  const n = t.toLowerCase();
  if (n.includes(e)) return !0;
  const i = G6g(e);
  return i !== e && n.includes(i);
}
function G6g(t) {
  return t.length > 4 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t;
}
function eO0(t) {
  const e = t.from?.trim(),
    n = t.to?.trim(),
    i = e !== void 0 && nFl.test(e),
    r = n !== void 0 && nFl.test(n);
  if (!i && !r) return null;
  const s = i ? e : n,
    o = r ? n : e;
  return s <= o ? {
    from: s,
    to: o
  } : {
    from: o,
    to: s
  };
}
function tO0(t, e) {
  if (Number.isFinite(t) && t >= i5g) return t;
  const n = e.call?.endedAtMs,
    i = e.call?.durationMs;
  return n !== void 0 && i !== void 0 && Number.isFinite(n) && Number.isFinite(i) && Number.isFinite(t) ? n - Math.max(0, i) + Math.max(0, t) : e.timestampMs;
}
function nO0(t) {
  return n5g.has(t) || J5l.includes(t) || /^(\d{1,2})(?:st|nd|rd|th)?$/.test(t) || /^\d{4}-\d{2}-\d{2}$/.test(t) || t === "yesterday" || t === "today";
}
function q6g(t) {
  return [...t].sort((e, n) => n.index - e.index);
}
function Q5l(t, e, n) {
  return {
    hits: e.slice(0, TLi).map(i => {
      const r = W0s(t, i.index, -1),
        s = W0s(t, i.index, 1);
      return {
        id: i.line.id,
        where: i.line.where,
        when: i.line.when,
        writer: i.line.writer,
        quote: z6g(i.line.text, n),
        ...(r === void 0 ? {} : {
          before: r
        }),
        ...(s === void 0 ? {} : {
          after: s
        })
      };
    }),
    more: e.length > TLi
  };
}