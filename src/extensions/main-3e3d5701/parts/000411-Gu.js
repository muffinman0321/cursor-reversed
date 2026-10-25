function Gu(e, t) {
        const r = e.get(t);
        "open" === r?.kind && r.session.isClosed() && e.delete(t);
      }
      ju.RESUME_DRAIN_MAX_LAPS = 2;
      class zu {
        constructor() {
          this.slots = new Map(), this.trackedSessions = new Set(), this.keyGeneration = new Map(), this.openAttempts = new Map(), this.closeAllActive = !1, this.inFlightOpens = new Set(), this.abandonedSessions = new Set();
        }
        get(e) {
          Gu(this.slots, e);
          const t = this.slots.get(e);
          return function (e) {
            return "open" === e?.kind;
          }(t) ? t.session : void 0;
        }
        has(e) {
          return Gu(this.slots, e), this.slots.has(e);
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
          const r = this.currentGeneration(e);
          let n;
          const s = new Promise(e => {
            n = e;
          });
          this.inFlightOpens.add(s);
          try {
            const n = this.openAttempts.get(e),
              o = n?.get(r);
            if (void 0 !== o) return await o.promise;
            const i = n ?? new Map();
            void 0 === n && this.openAttempts.set(e, i);
            const a = this.openAfterTracked(e, t, r);
            i.set(r, {
              generation: r,
              promise: a,
              completion: s,
              closeOptions: void 0
            });
            try {
              return await a;
            } finally {
              const t = this.openAttempts.get(e);
              t?.get(r)?.promise === a && (t.delete(r), 0 === t.size && this.openAttempts.delete(e));
            }
          } finally {
            n(), this.inFlightOpens.delete(s);
          }
        }
        async openAfterTracked(e, t, r) {
          await this.awaitClosingSlot(e);
          for (const t of this.earlierOpenAttempts(e, r)) await t.completion;
          if (this.closeAllActive) throw new Error(`AgentStoreSyncSessionController is closing; refusing open for ${e}`);
          if (!this.isGenerationCurrent(e, r)) throw new Error(`AgentStoreSyncSession open for ${e} was superseded before starting`);
          Gu(this.slots, e);
          const n = this.slots.get(e);
          if ("open" === n?.kind) return n.session;
          if ("opening" === n?.kind) return await n.promise;
          const s = this.openInternal(e, t, r);
          this.slots.set(e, {
            kind: "opening",
            generation: r,
            promise: s
          });
          try {
            const t = await s;
            if (!this.isGenerationCurrent(e, r)) throw await this.closeSession(t, this.supersededCloseOptions(e, r)), new Error(`AgentStoreSyncSession open for ${e} was superseded before publish`);
            if (this.closeAllActive) throw await this.closeSession(t, this.supersededCloseOptions(e, r)), new Error(`AgentStoreSyncSessionController is closing; refusing open for ${e}`);
            const n = this.slots.get(e);
            if ("opening" === n?.kind && n.generation === r && n.promise === s) return this.slots.set(e, {
              kind: "open",
              generation: r,
              session: t
            }), t;
            throw await this.closeSession(t, this.supersededCloseOptions(e, r)), new Error(`AgentStoreSyncSession open for ${e} was superseded before publish`);
          } catch (t) {
            const n = this.slots.get(e);
            throw "opening" === n?.kind && n.generation === r && n.promise === s && this.slots.delete(e), t;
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
        async syncPaths(e, t, r) {
          const n = this.get(e);
          if (void 0 !== n) return await n.syncPaths(t, r);
        }
        async close(e, t) {
          const r = this.slots.get(e),
            n = this.currentGeneration(e),
            s = this.openAttempts.get(e)?.get(n),
            o = this.openAttempts.get(e);
          if (void 0 !== o) for (const e of o.values()) e.closeOptions = {
            flush: !0 === e.closeOptions?.flush || t.flush
          };
          if (void 0 === r && void 0 === s || this.supersedeKey(e), void 0 !== r) if ("closing" !== r.kind) {
            if ("opening" !== r.kind) await this.closeOpenSession(e, r.session, t, this.currentGeneration(e));else {
              const n = r.promise,
                s = {},
                o = n.then(async e => {
                  s.session = e, await this.closeSession(e, t);
                }).catch(() => {});
              this.slots.set(e, {
                kind: "closing",
                generation: this.currentGeneration(e),
                promise: o,
                get session() {
                  return s.session;
                }
              });
              try {
                await o;
              } finally {
                const t = this.slots.get(e);
                "closing" === t?.kind && t.promise === o && this.slots.delete(e);
              }
            }
          } else await r.promise;
        }
        async closeAll(e) {
          this.closeAllActive = !0;
          try {
            for (const t of this.openAttempts.values()) for (const r of t.values()) r.closeOptions = {
              flush: !0 === r.closeOptions?.flush || e.flush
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
          for (; "closing" === t?.kind;) await t.promise, Gu(this.slots, e), t = this.slots.get(e);
        }
        earlierOpenAttempts(e, t) {
          const r = this.openAttempts.get(e);
          return void 0 === r ? [] : [...r.values()].filter(e => e.generation < t);
        }
        supersededCloseOptions(e, t) {
          const r = this.openAttempts.get(e)?.get(t)?.closeOptions;
          return r ?? {
            flush: !1
          };
        }
        async openInternal(e, t, r) {
          const n = await t(e);
          if (!this.isGenerationCurrent(e, r)) throw await this.closeSession(n, this.supersededCloseOptions(e, r)), new Error(`AgentStoreSyncSession open for ${e} was superseded before publish`);
          const s = this.slots.get(e);
          if ("opening" !== s?.kind || s.generation !== r) throw await this.closeSession(n, this.supersededCloseOptions(e, r)), new Error(`AgentStoreSyncSession open for ${e} was superseded before publish`);
          if (n.isClosing()) throw await n.awaitTeardown(), new Error(`AgentStoreSyncSession open for ${e} was invalidated during open`);
          return n;
        }
        async closeOpenSession(e, t, r, n) {
          const s = this.slots.get(e);
          if ("closing" === s?.kind) return void (await s.promise);
          const o = this.closeSession(t, r);
          this.slots.set(e, {
            kind: "closing",
            generation: n,
            promise: o,
            session: t
          });
          try {
            await o;
          } finally {
            const t = this.slots.get(e);
            "closing" === t?.kind && t.promise === o && this.slots.delete(e);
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