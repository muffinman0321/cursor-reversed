function ho(e, t) {
      if ("absent" === e.kind || "passive" === e.kind || "denied" === e.kind) return e.kind;
      const {
        errors: i
      } = e.summary;
      if (i.some(e => void 0 === e.relPath)) return "error";
      if (0 === i.length) return "synced-path";
      const s = new Set();
      for (const e of i) {
        if (void 0 === e.relPath) continue;
        const t = co(e.relPath);
        if (void 0 === t) return "error";
        s.add(t);
      }
      for (const e of t) {
        const t = co(e);
        if (void 0 === t || s.has(t)) return "error";
      }
      return "synced-path";
    }
    class uo {
      constructor(e) {
        this.states = new Map(), this.run = e.run, this.resolveOutcome = e.resolveOutcome ?? (e => e);
      }
      request(e, t = [], i) {
        const s = this.stateFor(e),
          n = {
            relPaths: [...t],
            timeoutMs: i?.timeoutMs
          };
        if (void 0 === s.inFlight) return this.enqueueStart(e, s, n);
        const r = s.pending ?? this.createPendingBatch(s);
        for (const e of t) r.relPaths.add(e);
        return new Promise((e, t) => {
          r.waiters.push({
            ...n,
            resolve: e,
            reject: t
          });
        });
      }
      stateFor(e) {
        const t = this.states.get(e);
        if (void 0 !== t) return t;
        const i = {
          inFlight: void 0,
          pending: void 0
        };
        return this.states.set(e, i), i;
      }
      createPendingBatch(e) {
        const t = {
          relPaths: new Set(),
          waiters: []
        };
        return e.pending = t, t;
      }
      enqueueStart(e, t, i) {
        return new Promise((s, n) => {
          this.start(e, t, [{
            ...i,
            resolve: s,
            reject: n
          }]);
        });
      }
      start(e, t, i) {
        const s = new Set();
        let n;
        for (const e of i) {
          for (const t of e.relPaths) s.add(t);
          void 0 !== e.timeoutMs && (n = void 0 === n ? e.timeoutMs : Math.max(n, e.timeoutMs));
        }
        const r = this.run(e, [...s], {
          timeoutMs: n
        });
        t.inFlight = r.then(e => {
          for (const t of i) try {
            t.resolve(this.resolveOutcome(e, t.relPaths));
          } catch (e) {
            t.reject(e);
          }
        }, e => {
          for (const t of i) t.reject(e);
        }), t.inFlight.then(() => {
          t.inFlight = void 0;
          const i = t.pending;
          t.pending = void 0, void 0 !== i ? this.start(e, t, i.waiters) : this.states.get(e) === t && this.states.delete(e);
        });
      }
    }
    const mo = ws.EO,
      fo = 67108864,
      po = 16777216,
      go = 16777216,
      yo = 2592e6,
      vo = 864e5,
      Mo = 2592e5,
      So = Wi,
      wo = zi,
      Po = qi,
      bo = Ki,
      Ro = ji,
      ko = Vi,
      Io = Hi,
      _o = es,
      Eo = ts,
      Co = 864e5;
    function xo() {
      return {
        s3: new vt({
          max: 8,
          reservedForPriority: 1
        }),
        list: new vt({
          max: 4
        }),
        hash: new vt({
          max: 4,
          reservedForPriority: 1
        }),
        presign: new vt({
          max: 4,
          reservedForPriority: 1
        })
      };
    }
    class Ao extends Error {
      constructor(e) {
        super(e.message), this.name = "AgentStoreSyncError", this.code = e.code, this.relPath = e.relPath, this.cause = e.cause, this.httpStatus = e.httpStatus, this.retryable = e.retryable, this.timeoutClass = e.timeoutClass;
      }
    }
    const To = ["s3", "list", "hash", "presign"];
    function Do(e) {
      let t = f.join(e.keepDir, e.relPath);
      u.mkdirSync(f.dirname(t), {
        recursive: !0,
        mode: 448
      });
      for (let i = 2; void 0 !== u.lstatSync(t, {
        throwIfNoEntry: !1
      }); i++) t = f.join(e.keepDir, `${e.relPath}.${i}`);
      try {
        u.renameSync(e.from, t);
      } catch (e) {
        if (Ea(e) && "ENOENT" === e.code) return;
        throw e;
      }
      return t;
    }