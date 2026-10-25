class ki {
        constructor() {
          this.pending = [], this.yielding = !1;
        }
        enqueue(e, t) {
          return new Promise((r, n) => {
            const s = {
              kind: e,
              run: t,
              resolve: r,
              reject: n
            };
            if (Si(e)) {
              "path" === e && this.fullRoundStandAside?.abort(new _i());
              const t = this.pending.findIndex(e => "full" === e.kind);
              -1 === t ? this.pending.push(s) : this.pending.splice(t, 0, s);
            } else this.pending.push(s);
            this.ensurePump();
          });
        }
        hasPendingPathRounds() {
          return this.pending.some(e => Si(e.kind));
        }
        async yieldToPathRounds(e) {
          if (void 0 !== this.fullRoundStandAside && !this.yielding && this.hasPendingPathRounds()) {
            this.yielding = !0;
            try {
              for (;;) {
                if (!0 === e?.aborted) return;
                if (!0 === this.fullRoundStandAside?.signal.aborted) return;
                const t = this.pending.findIndex(e => Si(e.kind));
                if (-1 === t) return;
                const [r] = this.pending.splice(t, 1);
                try {
                  r.resolve(await r.run(void 0));
                } catch (e) {
                  r.reject(e);
                }
              }
            } finally {
              this.yielding = !1;
            }
          }
        }
        abandonInFlight() {
          const e = this.pending.splice(0);
          for (const t of e) t.reject(new Error("Agent store sync round abandoned by watchdog"));
          this.abandonInFlightReject?.(vi), this.abandonInFlightReject = void 0, this.fullRoundStandAside = void 0;
        }
        async drain() {
          for (; this.pending.length > 0 || void 0 !== this.pumping;) await (this.pumping ?? Promise.resolve());
        }
        ensurePump() {
          void 0 === this.pumping && (this.pumping = this.pump().finally(() => {
            this.pumping = void 0, this.pending.length > 0 && this.ensurePump();
          }));
        }
        async pump() {
          for (; this.pending.length > 0;) {
            const e = this.pending.shift(),
              t = "full" === e.kind ? new AbortController() : void 0;
            void 0 !== t && (this.fullRoundStandAside = t);
            const r = e.run(t?.signal),
              n = new Promise((e, t) => {
                this.abandonInFlightReject = t;
              });
            try {
              const t = await Promise.race([r, n]);
              e.resolve(t);
            } catch (t) {
              if (t === vi) {
                r.then(e.resolve, e.reject);
                break;
              }
              e.reject(t);
            } finally {
              void 0 !== this.abandonInFlightReject && (this.abandonInFlightReject = void 0), this.fullRoundStandAside === t && (this.fullRoundStandAside = void 0);
            }
          }
        }
      }
      function xi(e) {
        try {
          return w(e);
        } catch {
          return;
        }
      }
      function Ei(e, t) {
        if ("absent" === e.kind || "passive" === e.kind || "denied" === e.kind) return e.kind;
        const {
          errors: r
        } = e.summary;
        if (r.some(e => void 0 === e.relPath)) return "error";
        if (0 === r.length) return "synced-path";
        const n = new Set();
        for (const e of r) {
          if (void 0 === e.relPath) continue;
          const t = xi(e.relPath);
          if (void 0 === t) return "error";
          n.add(t);
        }
        for (const e of t) {
          const t = xi(e);
          if (void 0 === t || n.has(t)) return "error";
        }
        return "synced-path";
      }
      class Ii {
        constructor(e) {
          this.states = new Map(), this.run = e.run, this.resolveOutcome = e.resolveOutcome ?? (e => e);
        }
        request(e, t = [], r) {
          const n = this.stateFor(e),
            s = {
              relPaths: [...t],
              timeoutMs: r?.timeoutMs
            };
          if (void 0 === n.inFlight) return this.enqueueStart(e, n, s);
          const o = n.pending ?? this.createPendingBatch(n);
          for (const e of t) o.relPaths.add(e);
          return new Promise((e, t) => {
            o.waiters.push({
              ...s,
              resolve: e,
              reject: t
            });
          });
        }
        stateFor(e) {
          const t = this.states.get(e);
          if (void 0 !== t) return t;
          const r = {
            inFlight: void 0,
            pending: void 0
          };
          return this.states.set(e, r), r;
        }
        createPendingBatch(e) {
          const t = {
            relPaths: new Set(),
            waiters: []
          };
          return e.pending = t, t;
        }
        enqueueStart(e, t, r) {
          return new Promise((n, s) => {
            this.start(e, t, [{
              ...r,
              resolve: n,
              reject: s
            }]);
          });
        }
        start(e, t, r) {
          const n = new Set();
          let s;
          for (const e of r) {
            for (const t of e.relPaths) n.add(t);
            void 0 !== e.timeoutMs && (s = void 0 === s ? e.timeoutMs : Math.max(s, e.timeoutMs));
          }
          const o = this.run(e, [...n], {
            timeoutMs: s
          });
          t.inFlight = o.then(e => {
            for (const t of r) try {
              t.resolve(this.resolveOutcome(e, t.relPaths));
            } catch (e) {
              t.reject(e);
            }
          }, e => {
            for (const t of r) t.reject(e);
          }), t.inFlight.then(() => {
            t.inFlight = void 0;
            const r = t.pending;
            t.pending = void 0, void 0 !== r ? this.start(e, t, r.waiters) : this.states.get(e) === t && this.states.delete(e);
          });
        }
      }
      const Ti = Mn.EO,
        Ci = 67108864,
        Pi = 16777216,
        Ai = 16777216,
        Ri = 2592e6,
        Mi = 864e5,
        Ji = 2592e5,
        Oi = Qr,
        Bi = Xr,
        Di = Zr,
        qi = en,
        Ni = tn,
        Fi = sn,
        Ui = rn,
        Li = dn,
        $i = pn,
        ji = 864e5;
      function Gi() {
        return {
          s3: new Ct({
            max: 8,
            reservedForPriority: 1
          }),
          list: new Ct({
            max: 4
          }),
          hash: new Ct({
            max: 4,
            reservedForPriority: 1
          }),
          presign: new Ct({
            max: 4,
            reservedForPriority: 1
          })
        };
      }
      class zi extends Error {
        constructor(e) {
          super(e.message), this.name = "AgentStoreSyncError", this.code = e.code, this.relPath = e.relPath, this.cause = e.cause, this.httpStatus = e.httpStatus, this.retryable = e.retryable, this.timeoutClass = e.timeoutClass;
        }
      }
      const Wi = ["s3", "list", "hash", "presign"];
      function Hi(e) {
        let t = h.join(e.keepDir, e.relPath);
        p.mkdirSync(h.dirname(t), {
          recursive: !0,
          mode: 448
        });
        for (let r = 2; void 0 !== p.lstatSync(t, {
          throwIfNoEntry: !1
        }); r++) t = h.join(e.keepDir, `${e.relPath}.${r}`);
        try {
          p.renameSync(e.from, t);
        } catch (e) {
          if ($a(e) && "ENOENT" === e.code) return;
          throw e;
        }
        return t;
      }