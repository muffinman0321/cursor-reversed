function xc(e, t) {
      const i = e.get(t);
      "open" === i?.kind && i.session.isClosed() && e.delete(t);
    }
    Cc.RESUME_DRAIN_MAX_LAPS = 2;
    class Ac {
      constructor() {
        this.slots = new Map(), this.trackedSessions = new Set(), this.keyGeneration = new Map(), this.openAttempts = new Map(), this.closeAllActive = !1, this.inFlightOpens = new Set(), this.abandonedSessions = new Set();
      }
      get(e) {
        xc(this.slots, e);
        const t = this.slots.get(e);
        return function (e) {
          return "open" === e?.kind;
        }(t) ? t.session : void 0;
      }
      has(e) {
        return xc(this.slots, e), this.slots.has(e);
      }
      getSlot(e) {
        return this.slots.get(e);
      }
      track(e) {
        this.trackedSessions.add(e);
      }
      abandonLocks() {
        const e = new Set(),
          t = t => {
            void 0 === t || e.has(t) || (e.add(t), t.isClosed() ? this.trackedSessions.delete(t) : (t.abandonLock(), this.abandonedSessions.add(t)));
          };
        for (const e of this.trackedSessions) t(e);
        for (const e of this.slots.values()) "open" !== e.kind && "closing" !== e.kind || t(e.session);
      }
      holdsAbandonedLock() {
        let e = !1;
        for (const t of this.abandonedSessions) t.holdsAbandonedLock() ? e = !0 : this.abandonedSessions.delete(t);
        return e;
      }
      whenAbandonedLockReleased() {
        const e = [];
        for (const t of this.abandonedSessions) t.holdsAbandonedLock() && e.push(t.whenAbandonedLockReleased());
        return 0 === e.length ? Promise.resolve() : Promise.all(e).then(() => {});
      }
      async open(e, t) {
        if (this.closeAllActive) throw new Error(`AgentStoreSyncSessionController is closing; refusing open for ${e}`);
        const i = this.currentGeneration(e);
        let s;
        const n = new Promise(e => {
          s = e;
        });
        this.inFlightOpens.add(n);
        try {
          const s = this.openAttempts.get(e),
            r = s?.get(i);
          if (void 0 !== r) return await r.promise;
          const o = s ?? new Map();
          void 0 === s && this.openAttempts.set(e, o);
          const a = this.openAfterTracked(e, t, i);
          o.set(i, {
            generation: i,
            promise: a,
            completion: n,
            closeOptions: void 0
          });
          try {
            return await a;
          } finally {
            const t = this.openAttempts.get(e);
            t?.get(i)?.promise === a && (t.delete(i), 0 === t.size && this.openAttempts.delete(e));
          }
        } finally {
          s(), this.inFlightOpens.delete(n);
        }
      }
      async openAfterTracked(e, t, i) {
        await this.awaitClosingSlot(e);
        for (const t of this.earlierOpenAttempts(e, i)) await t.completion;
        if (this.closeAllActive) throw new Error(`AgentStoreSyncSessionController is closing; refusing open for ${e}`);
        if (!this.isGenerationCurrent(e, i)) throw new Error(`AgentStoreSyncSession open for ${e} was superseded before starting`);
        xc(this.slots, e);
        const s = this.slots.get(e);
        if ("open" === s?.kind) return s.session;
        if ("opening" === s?.kind) return await s.promise;
        const n = this.openInternal(e, t, i);
        this.slots.set(e, {
          kind: "opening",
          generation: i,
          promise: n
        });
        try {
          const t = await n;
          if (!this.isGenerationCurrent(e, i)) throw await this.closeSession(t, this.supersededCloseOptions(e, i)), new Error(`AgentStoreSyncSession open for ${e} was superseded before publish`);
          if (this.closeAllActive) throw await this.closeSession(t, this.supersededCloseOptions(e, i)), new Error(`AgentStoreSyncSessionController is closing; refusing open for ${e}`);
          const s = this.slots.get(e);
          if ("opening" === s?.kind && s.generation === i && s.promise === n) return this.slots.set(e, {
            kind: "open",
            generation: i,
            session: t
          }), t;
          throw await this.closeSession(t, this.supersededCloseOptions(e, i)), new Error(`AgentStoreSyncSession open for ${e} was superseded before publish`);
        } catch (t) {
          const s = this.slots.get(e);
          throw "opening" === s?.kind && s.generation === i && s.promise === n && this.slots.delete(e), t;
        }
      }
      async forceSync(e) {
        const t = this.get(e);
        if (void 0 !== t) return await t.forceSync();
      }
      async syncPath(e) {
        const t = this.get(e.key);
        if (void 0 !== t) return await t.syncPath(e.relPath, e.options);
      }
      async syncPaths(e, t, i) {
        const s = this.get(e);
        if (void 0 !== s) return await s.syncPaths(t, i);
      }
      async close(e, t) {
        const i = this.slots.get(e),
          s = this.currentGeneration(e),
          n = this.openAttempts.get(e)?.get(s),
          r = this.openAttempts.get(e);
        if (void 0 !== r) for (const e of r.values()) e.closeOptions = {
          flush: !0 === e.closeOptions?.flush || t.flush
        };
        if (void 0 === i && void 0 === n || this.supersedeKey(e), void 0 !== i) if ("closing" !== i.kind) {
          if ("opening" !== i.kind) await this.closeOpenSession(e, i.session, t, this.currentGeneration(e));else {
            const s = i.promise,
              n = {},
              r = s.then(async e => {
                n.session = e, await this.closeSession(e, t);
              }).catch(() => {});
            this.slots.set(e, {
              kind: "closing",
              generation: this.currentGeneration(e),
              promise: r,
              get session() {
                return n.session;
              }
            });
            try {
              await r;
            } finally {
              const t = this.slots.get(e);
              "closing" === t?.kind && t.promise === r && this.slots.delete(e);
            }
          }
        } else await i.promise;
      }
      async closeAll(e) {
        this.closeAllActive = !0;
        try {
          for (const t of this.openAttempts.values()) for (const i of t.values()) i.closeOptions = {
            flush: !0 === i.closeOptions?.flush || e.flush
          };
          const t = [...this.slots.keys()];
          await Promise.all(t.map(t => this.close(t, e))), this.inFlightOpens.size > 0 && (await Promise.all([...this.inFlightOpens])), this.slots.clear(), this.keyGeneration.clear(), this.openAttempts.clear();
        } finally {
          this.closeAllActive = !1;
        }
      }
      currentGeneration(e) {
        return this.keyGeneration.get(e) ?? 0;
      }
      supersedeKey(e) {
        this.keyGeneration.set(e, this.currentGeneration(e) + 1);
      }
      isGenerationCurrent(e, t) {
        return !this.closeAllActive && this.currentGeneration(e) === t;
      }
      async awaitClosingSlot(e) {
        let t = this.slots.get(e);
        for (; "closing" === t?.kind;) await t.promise, xc(this.slots, e), t = this.slots.get(e);
      }
      earlierOpenAttempts(e, t) {
        const i = this.openAttempts.get(e);
        return void 0 === i ? [] : [...i.values()].filter(e => e.generation < t);
      }
      supersededCloseOptions(e, t) {
        const i = this.openAttempts.get(e)?.get(t)?.closeOptions;
        return i ?? {
          flush: !1
        };
      }
      async openInternal(e, t, i) {
        const s = await t(e);
        if (!this.isGenerationCurrent(e, i)) throw await this.closeSession(s, this.supersededCloseOptions(e, i)), new Error(`AgentStoreSyncSession open for ${e} was superseded before publish`);
        const n = this.slots.get(e);
        if ("opening" !== n?.kind || n.generation !== i) throw await this.closeSession(s, this.supersededCloseOptions(e, i)), new Error(`AgentStoreSyncSession open for ${e} was superseded before publish`);
        if (s.isClosing()) throw await s.awaitTeardown(), new Error(`AgentStoreSyncSession open for ${e} was invalidated during open`);
        return s;
      }
      async closeOpenSession(e, t, i, s) {
        const n = this.slots.get(e);
        if ("closing" === n?.kind) return void (await n.promise);
        const r = this.closeSession(t, i);
        this.slots.set(e, {
          kind: "closing",
          generation: s,
          promise: r,
          session: t
        });
        try {
          await r;
        } finally {
          const t = this.slots.get(e);
          "closing" === t?.kind && t.promise === r && this.slots.delete(e);
        }
      }
      async closeSession(e, t) {
        if (e.isClosed()) this.trackedSessions.delete(e);else try {
          await e.close(t);
        } catch {} finally {
          e.isClosed() && this.trackedSessions.delete(e);
        }
      }
    }