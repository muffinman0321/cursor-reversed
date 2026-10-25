function Mo(e) {
        return `Subagent ${e} was started by another subagent and has not run here since it was loaded, so its type and model are not known. Send this follow-up through the subagent that started it.`;
      }
      function qo(e) {
        return {
          work: e.map(zr.C8)
        };
      }
      class Oo {
        constructor() {
          this.fanout = new qn.W();
        }
        subscribe(e, t) {
          return this.fanout.drain(e, () => {
            const e = {
              getSnapshot: t,
              events: new qn.l(),
              notify: void 0
            };
            return this.fanout.add(e), {
              queue: e,
              initial: () => this.fanout.isClosed ? [] : [{
                event: {
                  case: "snapshot",
                  value: qo(t())
                }
              }]
            };
          });
        }
        emitState() {
          this.fanout.isClosed || this.fanout.forEach(e => {
            this.fanout.enqueue(e, {
              event: {
                case: "state",
                value: qo(e.getSnapshot())
              }
            });
          });
        }
        close() {
          this.fanout.close();
        }
      }
      class Do {
        constructor() {
          this.current = 0;
        }
        startTurn() {
          return {
            basedOn: this.current,
            finished: !1
          };
        }
        finishTurn(e) {
          e.finished = !0;
        }
        isCurrent(e) {
          return e.basedOn === this.current;
        }
        advance() {
          this.current += 1;
        }
        acceptTurnChange(e) {
          this.advance(), e.basedOn = this.current;
        }
      }
      function No({
        checkpoint: e,
        checkpointGoal: t,
        storedState: r
      }) {
        const n = r.goalState;
        if (void 0 === n || n.goalId !== t.goalId) return 0n;
        const s = n.contextTokensAdded ?? 0n,
          o = e.tokenDetails?.usedTokens,
          i = r.tokenDetails?.usedTokens;
        if (!o || !i) return s;
        const a = o - i;
        return (n.status === or.O4.ACTIVE || t.status === or.O4.ACTIVE) && a > 0 ? s + BigInt(a) : s;
      }
      var Uo = r(77377);
      function Fo(e) {
        return `${Uo.w}${e.childSessionId}:${e.parentToolCallId}`;
      }
      function $o(e) {
        return `subagent-surfaced:${e.childSessionId}:${e.parentToolCallId}`;
      }
      class Lo {
        constructor(e, t, r) {
          this.sessionId = e, this.events = t, this.registry = r, this.bubbledInteractionSeq = 0, this.hostInteractionSeq = 0, this.surfacedInteractionSeq = 0;
        }
        setActiveTurnId(e) {
          const t = this.activeTurnId;
          this.activeTurnId = e, void 0 === e && void 0 !== t && this.registry.cancelTurn(t, new Error("Parent turn ended while interaction was still pending"), {
            bubbledReason: new po(this.sessionId)
          });
        }
        cancelBubbledFromChild(e, t) {
          this.registry.settleRejectByRequestId({
            requestId: Fo(e),
            reason: t ?? "Subagent force-backgrounded; cancelling pending bubbled interaction"
          });
        }
        getActiveTurnId() {
          return this.activeTurnId;
        }
        setUpdateInterceptor(e) {
          this.interceptUpdate = e;
        }
        async sendUpdate(e, t) {
          !0 !== this.interceptUpdate?.(t) && this.events.appendInteractionUpdate(t);
        }
        async query(e, t) {
          const r = this.activeTurnId;
          if (void 0 === r) throw new Error(`Agent host interaction query has no active turn: ${this.sessionId}`);
          return this.registry.query(e, r, t);
        }
        async queryFromChild(e, t, r) {
          const {
            turnId: n,
            key: s
          } = this.bubbledKey(r, t.id);
          return this.registry.query(e, n, t, s);
        }
        async querySurfacedForSubagent(e, t, r) {
          const {
            turnId: n,
            key: s
          } = this.surfacedKey(r, t.id);
          return this.registry.query(e, n, t, s);
        }
        async askHostQuestion(e, t) {
          const r = this.activeTurnId;
          if (void 0 === r) throw new Error(`Agent host question has no active turn: ${this.sessionId}`);
          const n = ++this.hostInteractionSeq;
          return this.registry.askHostQuestion(e, r, t, {
            requestId: `host:${n}`,
            interactionId: `${r}:host:${n}`
          });
        }
        async askHostQuestionFromChild(e, t, r) {
          const {
            turnId: n,
            key: s
          } = this.bubbledKey(r, 0);
          return this.registry.askHostQuestion(e, n, t, s);
        }
        async askHostQuestionSurfacedForSubagent(e, t, r) {
          const {
            turnId: n,
            key: s
          } = this.surfacedKey(r, 0);
          return this.registry.askHostQuestion(e, n, t, s);
        }
        bubbledKey(e, t) {
          const r = this.activeTurnId;
          if (void 0 === r) throw new po(this.sessionId);
          const n = ++this.bubbledInteractionSeq;
          return {
            turnId: r,
            key: {
              requestId: Fo(e),
              interactionId: (s = {
                turnId: r,
                correlation: e,
                queryId: t,
                seq: n
              }, `${s.turnId}:${Fo(s.correlation)}:${s.queryId}:${s.seq}`)
            }
          };
          var s;
        }
        surfacedKey(e, t) {
          const r = this.activeTurnId;
          if (void 0 === r) throw new Error(`Agent host surfaced interaction has no active child turn: ${this.sessionId}`);
          const n = ++this.surfacedInteractionSeq;
          return {
            turnId: r,
            key: {
              requestId: $o(e),
              interactionId: (s = {
                turnId: r,
                correlation: e,
                queryId: t,
                seq: n
              }, `${s.turnId}:${$o(s.correlation)}:${s.queryId}:${s.seq}`)
            }
          };
          var s;
        }
      }
      var jo = r(48677);
      class Go {
        constructor() {
          this.fanout = new qn.W(), this.unwatched = new qn.l();
        }
        subscribe(e) {
          return this.fanout.drain(e, () => {
            const e = {
              events: new qn.l(),
              notify: void 0
            };
            for (let t = this.unwatched.shift(); void 0 !== t; t = this.unwatched.shift()) e.events.push(t);
            return this.fanout.add(e), {
              queue: e,
              initial: () => [new Rr.m$({
                event: {
                  case: "ready",
                  value: new Rr.lX()
                }
              })]
            };
          });
        }
        emit(e) {
          if (!this.fanout.isClosed) return 0 === this.fanout.size ? (this.unwatched.length >= 256 && this.unwatched.shift(), void this.unwatched.push(this.lifecycleEvent(e))) : void this.fanout.forEach(t => {
            this.fanout.enqueue(t, this.lifecycleEvent(e));
          });
        }
        lifecycleEvent(e) {
          return new Rr.m$({
            event: {
              case: "lifecycle",
              value: e.clone()
            }
          });
        }
        close() {
          this.fanout.close(), this.unwatched = new qn.l();
        }
      }
      var zo,
        Ho = r(42956),
        Wo = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        };
      zo = new WeakMap();
      const Ko = new class {
        constructor() {
          zo.set(this, new WeakMap());
        }
        mark(e, t) {
          Wo(this, zo, "f").set(e, t);
        }
        get(e, t) {
          return Wo(this, zo, "f").get(e)?.get(t);
        }
      }();
      function Vo(e) {
        const t = new Map();
        for (const [r, n] of Zo(e)) {
          const e = n.history[n.history.length - 1];
          t.set(r, {
            latestStep: e?.step?.trim() || void 0,
            finalSummary: n.finalSummary || void 0,
            completedSubtitle: n.completedSubtitle || void 0
          });
        }
        return t;
      }
      function Yo(e, t) {
        const r = e.communicateUpdateStatesByParentToolCallId;
        return r instanceof Map ? r.get(t) : r?.[t];
      }
      function Zo(e) {
        const t = e.communicateUpdateStatesByParentToolCallId;
        return t instanceof Map ? [...t.entries()] : Object.entries(t ?? {});
      }
      function Qo(e, t, r) {
        e.activeTurnMaxModeHolds += 1, t?.(e.sessionId, r);
      }
      function Xo(e, t) {
        e.activeTurnMaxModeHolds = Math.max(0, e.activeTurnMaxModeHolds - 1), 0 === e.activeTurnMaxModeHolds && t?.(e.sessionId, void 0);
      }
      function ei(e, t, r) {
        e.pendingTurns = Math.max(0, e.pendingTurns - 1), e.hostedTaskTurnCompleters.get(t)?.(), e.hostedTaskTurnCompleters.delete(t), e.hostedTaskTurnAborts.delete(t), e.hostedTaskTurnClientInstanceIds.delete(t), Xo(e, r), e.onAwaitingInputChanged?.(), (0, Wr.YF)(e);
      }