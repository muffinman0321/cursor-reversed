class oo {
        constructor(e, t = {}) {
          if (this.inner = e, this.throttleGates = new Map(), this.maxAttempts = t.maxAttempts ?? 3, !Number.isInteger(this.maxAttempts) || this.maxAttempts < 1) throw new RangeError(`RetryingAgentStoreClient maxAttempts must be a positive integer, got ${this.maxAttempts}`);
          if (this.baseDelayMs = n({
            value: t.baseDelayMs ?? 250,
            name: "baseDelayMs",
            context: "RetryingAgentStoreClient"
          }), this.maxDelayMs = n({
            value: t.maxDelayMs ?? 5e3,
            name: "maxDelayMs",
            context: "RetryingAgentStoreClient"
          }), this.baseDelayMs > this.maxDelayMs) throw new RangeError(`RetryingAgentStoreClient baseDelayMs (${this.baseDelayMs}) must be <= maxDelayMs (${this.maxDelayMs})`);
          const r = t.multiplier ?? 2;
          if (!Number.isFinite(r) || r < 1) throw new RangeError(`RetryingAgentStoreClient multiplier must be >= 1, got ${r}`);
          var s;
          this.multiplier = r, this.sleep = t.sleep ?? ho, this.currentMintRetryPolicyVersion = () => ao(t.mintRetryPolicyVersion), this.shouldRetry = t.shouldRetry ?? (s = t.mintRetryPolicyVersion, e => e instanceof ae && ao(s) < 1 ? co(e.cause) : co(e)), this.listener = t.listener, this.now = t.now ?? Date.now, this.random = t.random ?? Math.random;
          const o = e.completeMultipartWrites;
          void 0 !== o && (this.completeMultipartWrites = t => this.callWithRetries({
            agentId: t.agentId,
            op: "complete_multipart_writes",
            signal: t.signal
          }, () => o.call(e, t)));
          const i = e.abortMultipartWrites;
          void 0 !== i && (this.abortMultipartWrites = t => this.callWithRetries({
            agentId: t.agentId,
            op: "abort_multipart_writes",
            signal: t.signal
          }, () => i.call(e, t)));
          const a = e.rmdir;
          void 0 !== a && (this.rmdir = t => this.callWithRetries({
            agentId: t.agentId,
            op: "rmdir",
            signal: t.signal
          }, () => a.call(e, t)));
        }
        getResolvedStoreId(e) {
          return this.inner.getResolvedStoreId?.(e);
        }
        countStoreIdMoves(e) {
          return this.inner.countStoreIdMoves?.(e);
        }
        pinStoreId(e, t) {
          this.inner.pinStoreId?.(e, t);
        }
        async resolveStoreId(e) {
          return await this.inner.resolveStoreId?.(e);
        }
        async listFiles(e) {
          return await this.callWithRetries({
            agentId: e.agentId,
            op: "list",
            signal: e.signal
          }, () => this.inner.listFiles(e));
        }
        async presignReads(e) {
          return await this.callWithRetries({
            agentId: e.agentId,
            op: "presign_reads",
            signal: e.signal
          }, () => this.inner.presignReads(e));
        }
        async presignWrites(e) {
          return await this.callWithRetries({
            agentId: e.agentId,
            op: "presign_writes",
            signal: e.signal
          }, () => this.inner.presignWrites(e));
        }
        async deleteFiles(e) {
          const t = this.inner.deleteFiles?.bind(this.inner);
          if (void 0 === t) throw new Error("RetryingAgentStoreClient: inner client does not support deleteFiles");
          return await this.callWithRetries({
            agentId: e.agentId,
            op: "delete_files",
            signal: e.signal
          }, () => t(e));
        }
        invalidateListCache(e) {
          this.inner.invalidateListCache?.(e);
        }
        versionProbeTarget(e) {
          return this.inner.versionProbeTarget?.(e);
        }
        async callWithRetries(e, t) {
          let r,
            n = 0;
          for (; n < this.maxAttempts;) {
            n += 1;
            try {
              await this.awaitThrottleGate(e);
            } catch (t) {
              this.rethrowThrottleWait({
                context: e,
                waitError: t,
                lastError: r,
                attempt: n
              });
            }
            try {
              const r = await t();
              return this.clearThrottleGate(e.agentId), r;
            } catch (t) {
              t instanceof ae && this.currentMintRetryPolicyVersion() >= 1 && this.rethrowMintFailure({
                context: e,
                error: t,
                attempt: n
              }), r = t;
              const s = this.shouldRetry(t) && !0 !== e.signal?.aborted,
                o = s && n < this.maxAttempts,
                i = Re(t);
              if (s && (void 0 !== i ? this.notifyThrottled({
                context: e,
                error: t,
                attempt: n,
                exhausted: !o,
                retryAfterMs: i.retryAfterMs,
                scope: i.scope
              }) : this.notifyNetworkError({
                context: e,
                error: t,
                attempt: n,
                exhausted: !o
              })), void 0 !== i && this.armThrottleGate(e.agentId, i.retryAfterMs), !o) throw t;
              if (void 0 !== i) continue;
              try {
                await this.sleep(this.computeAttemptDelayMs(n));
              } catch {
                throw s && this.notifyNetworkError({
                  context: e,
                  error: t,
                  attempt: n,
                  exhausted: !0
                }), t;
              }
            }
          }
          throw r ?? new Error("RetryingAgentStoreClient: no result");
        }
        rethrowMintFailure({
          context: e,
          error: t,
          attempt: r
        }) {
          const n = Re(t);
          throw void 0 !== n ? (this.notifyThrottled({
            context: e,
            error: t,
            attempt: r,
            exhausted: !0,
            retryAfterMs: t.retryAfterMs ?? n.retryAfterMs,
            scope: n.scope
          }), this.armThrottleGate(e.agentId, t.retryAfterMs ?? n.retryAfterMs)) : De(t) && this.notifyNetworkError({
            context: e,
            error: t,
            attempt: r,
            exhausted: !0
          }), t;
        }
        notifyNetworkError({
          context: e,
          error: t,
          attempt: r,
          exhausted: n
        }) {
          const s = {
            agentId: e.agentId,
            op: e.op,
            errorClass: po(t),
            attempt: r,
            exhausted: n
          };
          $s(this.listener, "onNetworkError", s);
        }
        notifyThrottled({
          context: e,
          error: t,
          attempt: r,
          exhausted: n,
          retryAfterMs: s,
          scope: o
        }) {
          const i = {
            agentId: e.agentId,
            op: e.op,
            errorClass: uo(t),
            attempt: r,
            exhausted: n,
            retryAfterMs: s,
            scope: o
          };
          $s(this.listener, "onThrottled", i);
        }
        computeAttemptDelayMs(e) {
          const t = this.baseDelayMs * this.multiplier ** (e - 1);
          return Math.max(0, Math.min(this.maxDelayMs, Math.floor(t)));
        }
        rethrowThrottleWait({
          context: e,
          waitError: t,
          lastError: r,
          attempt: n
        }) {
          if (!(lo(t) || !0 === e.signal?.aborted)) throw r ?? t;
          if (void 0 !== r) {
            const t = Re(r);
            void 0 !== t ? this.notifyThrottled({
              context: e,
              error: r,
              attempt: n,
              exhausted: !0,
              retryAfterMs: t.retryAfterMs,
              scope: t.scope
            }) : this.shouldRetry(r) && this.notifyNetworkError({
              context: e,
              error: r,
              attempt: n,
              exhausted: !0
            });
          }
          if (lo(t)) throw t;
          if (void 0 !== e.signal) throw mo(e.signal);
          throw t;
        }
        async awaitThrottleGate(e) {
          const t = this.throttleGates.get(e.agentId);
          if (void 0 === t) return;
          const r = t.untilMs - this.now();
          r <= 0 || (await async function (e, t) {
            if (void 0 === t) return await e;
            if (t.aborted) throw mo(t);
            return await new Promise((r, n) => {
              const s = () => {
                  o(), n(mo(t));
                },
                o = () => {
                  t.removeEventListener("abort", s);
                };
              t.addEventListener("abort", s, {
                once: !0
              }), e.then(e => {
                o(), r(e);
              }, e => {
                o(), n(e);
              });
            });
          }(this.sleep(r), e.signal));
        }
        armThrottleGate(e, t) {
          const r = this.now();
          let n = this.throttleGates.get(e);
          void 0 === n && (n = {
            untilMs: r,
            backoff: new s({
              baseDelayMs: this.baseDelayMs,
              maxDelayMs: this.maxDelayMs,
              multiplier: this.multiplier,
              jitter: .2,
              random: this.random
            })
          }, this.throttleGates.set(e, n));
          const o = n.untilMs > r ? n.untilMs - r : n.backoff.recordFailure(),
            i = Math.max(o, this.jitterDelayMs(t));
          return n.untilMs = Math.max(n.untilMs, r + i), n.untilMs - r;
        }
        jitterDelayMs(e) {
          const t = this.random(),
            r = .8 + 2 * (Number.isFinite(t) ? Math.max(0, Math.min(t, 1)) : 0) * .2;
          return Math.max(1, Math.floor(e * r));
        }
        clearThrottleGate(e) {
          const t = this.throttleGates.get(e);
          void 0 !== t && t.untilMs <= this.now() && this.throttleGates.delete(e);
        }
      }
      const io = new Set([se.C.Unavailable, se.C.ResourceExhausted, se.C.Internal, se.C.Aborted, se.C.DeadlineExceeded]);
      function ao(e) {
        return "function" == typeof e ? e() : e ?? 1;
      }
      function co(e) {
        if (e instanceof ae) return !1;
        if (e instanceof c || e instanceof a || e instanceof l) return !1;
        if (function (e) {
          return "object" == typeof e && null !== e && "code" in e && "round_aborted" === e.code;
        }(e) || lo(e)) return !1;
        if (function (e) {
          if (e instanceof Error) return so(e);
          if ("object" == typeof e && null !== e) return so(e);
          return !1;
        }(e)) return !1;
        const t = oe(e);
        return void 0 !== t ? !!io.has(t) || t === se.C.Unknown && (Ne(e) || Fe(e)) : !(!Ne(e) && !Fe(e)) || (e instanceof TypeError || e instanceof RangeError || e instanceof SyntaxError || ReferenceError, !1);
      }
      function lo(e) {
        if (e instanceof Error && "AbortError" === e.name) return !0;
        return oe(e) === se.C.Canceled;
      }
      function uo(e) {
        const t = oe(e);
        return t === se.C.ResourceExhausted ? "resource_exhausted" : t === se.C.Unavailable ? "unavailable" : po(e);
      }
      function po(e) {
        if (e instanceof ae) return po(e.cause);
        if (e instanceof Error) {
          const t = e.code;
          return "string" == typeof t && t.length > 0 ? t : "number" == typeof t && Number.isFinite(t) ? `code_${t}` : e.name;
        }
        if ("object" == typeof e && null !== e) {
          const t = e.code;
          if ("string" == typeof t && t.length > 0) return t;
        }
        return "unknown";
      }
      function mo(e) {
        const t = e.reason;
        return t instanceof Error ? t : new DOMException("The operation was aborted", "AbortError");
      }
      function ho(e) {
        return e <= 0 ? Promise.resolve() : new Promise(t => {
          setTimeout(t, e);
        });
      }
      const fo = "root-id",
        go = 384,
        yo = new Int32Array(new SharedArrayBuffer(4));
      let wo = 0;
      const vo = new Set(["ENOENT", "ENOTDIR", "ELOOP"]);
      function _o(e) {
        const t = To(e);
        return "id" === t.kind ? {
          kind: "present",
          rootId: t.id
        } : "refused" === t.kind ? {
          kind: "unreadable"
        } : {
          kind: "missing"
        };
      }
      function bo(e) {
        const t = To(e);
        return "id" === t.kind ? t.id : void 0;
      }
      function So(e) {
        const t = To(e);
        if ("id" === t.kind) return t.id;
        if ("absent" === t.kind) {
          try {
            (0, Jt.rs)(e);
          } catch {
            return;
          }
          return function (e, t) {
            if (wo > 0) return t();
            const r = `${e}.lock`,
              n = function (e) {
                const t = xo(e);
                if ("notadb" !== t) return t;
                Atomics.wait(yo, 0, 0, 2);
                const r = xo(e);
                if ("notadb" !== r) return r;
                !function (e) {
                  let t;
                  try {
                    t = p.openSync(e, function () {
                      const e = p.constants;
                      let t = e.O_RDWR ?? 0;
                      "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW);
                      "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC);
                      return t;
                    }());
                    const r = p.fstatSync(t);
                    if (!r.isFile() || r.size > 1048576) return;
                    const n = p.lstatSync(e);
                    if (!n.isFile() || n.dev !== r.dev || n.ino !== r.ino) return;
                    p.ftruncateSync(t, 0), p.fsyncSync(t);
                  } catch {
                    return;
                  } finally {
                    if (void 0 !== t) try {
                      p.closeSync(t);
                    } catch {}
                  }
                }(e);
                const n = xo(e);
                return "notadb" === n ? "failed" : n;
              }(r);
            if ("busy" === n) return Io(e);
            if ("failed" === n) return;
            wo += 1;
            try {
              return t();
            } finally {
              wo -= 1;
              try {
                n.close();
              } catch {}
            }
          }(e, () => {
            const t = To(e);
            return "id" === t.kind ? t.id : "absent" === t.kind && function (e) {
              let t;
              try {
                t = p.openSync(e, Wt());
              } catch (e) {
                return Co(e) && "ENOENT" === e.code;
              }
              let r = !1;
              try {
                const e = p.fstatSync(t);
                if (!e.isFile()) return !1;
                r = 0 === e.size;
              } catch {
                return !1;
              } finally {
                p.closeSync(t);
              }
              if (!r) return !0;
              try {
                return p.unlinkSync(e), !0;
              } catch (e) {
                return Co(e) && "ENOENT" === e.code;
              }
            }(e) ? function (e) {
              const t = (0, Ps.randomUUID)();
              let r;
              try {
                return r = p.openSync(e, Ht(), go), p.writeFileSync(r, t, {
                  encoding: "utf8"
                }), p.fsyncSync(r), p.fchmodSync(r, go), t;
              } catch (t) {
                if (void 0 !== r) try {
                  p.unlinkSync(e);
                } catch {}
                return Co(t) && "EEXIST" === t.code ? Io(e) : void 0;
              } finally {
                if (void 0 !== r) try {
                  p.closeSync(r);
                } catch {}
              }
            }(e) : void 0;
          });
        }
      }
      const ko = new Set([5, 6]);
      function xo(e) {
        try {
          (0, Jt.rs)(e);
        } catch {
          return "failed";
        }
        if (!function (e) {
          try {
            const t = p.openSync(e, Ht(), go);
            return p.closeSync(t), !0;
          } catch (e) {
            if (!Co(e) || "EEXIST" !== e.code) return !1;
          }
          let t;
          try {
            return t = p.openSync(e, Wt()), p.fstatSync(t).isFile();
          } catch {
            return !1;
          } finally {
            if (void 0 !== t) try {
              p.closeSync(t);
            } catch {}
          }
        }(e)) return "failed";
        let t, r;
        try {
          t = p.lstatSync(e);
        } catch {
          return "failed";
        }
        if (!t.isFile()) return "failed";
        try {
          r = function (e) {
            return new (process.getBuiltinModule("node:sqlite").DatabaseSync)(e);
          }(e);
          const n = p.lstatSync(e);
          return n.isFile() && n.dev === t.dev && n.ino === t.ino ? (r.exec("PRAGMA busy_timeout = 0"), r.exec("PRAGMA journal_mode = OFF"), r.exec("BEGIN EXCLUSIVE"), r) : (r.close(), "failed");
        } catch (e) {
          try {
            r?.close();
          } catch {}
          return function (e) {
            const t = Eo(e);
            return void 0 !== t && ko.has(t);
          }(e) ? "busy" : 26 === Eo(e) ? "notadb" : "failed";
        }
      }
      function Eo(e) {
        if (e instanceof Error && "errcode" in e) return "number" == typeof e.errcode ? e.errcode : void 0;
      }
      function Io(e) {
        const t = Date.now() + 50;
        for (;;) {
          const r = To(e);
          if ("id" === r.kind) return r.id;
          if ("absent" !== r.kind || Date.now() >= t) return;
          Atomics.wait(yo, 0, 0, 2);
        }
      }
      function To(e) {
        let t;
        try {
          t = p.openSync(e, Wt());
        } catch (e) {
          return Co(e) && vo.has(e.code ?? "") ? {
            kind: "absent"
          } : {
            kind: "refused"
          };
        }
        try {
          const e = p.fstatSync(t);
          if (!e.isFile() || e.size > 128) return {
            kind: "invalid"
          };
          if (0 === e.size) return {
            kind: "absent"
          };
          const r = p.readFileSync(t, "utf8").trim();
          return (0, Mn.Ae)(r) ? {
            kind: "id",
            id: r
          } : {
            kind: "invalid"
          };
        } catch {
          return {
            kind: "refused"
          };
        } finally {
          p.closeSync(t);
        }
      }
      function Co(e) {
        return e instanceof Error && "code" in e;
      }
      var Po = r(65716),
        Ao = r(68388);
      const Ro = {
        totalMs: 6e3,
        pollMs: 200
      };
      function Mo(e, t) {
        return "passive" !== t || e.listingComplete ? {
          kind: "ran",
          summary: e
        } : {
          kind: "holder-owns-fetch"
        };
      }
      function Jo(e) {
        try {
          (0, Jt.rs)(e);
          const t = p.statSync(e);
          return t.isFile() ? t.size : void 0;
        } catch {
          return;
        }
      }
      function Oo(e) {
        return void 0 !== Jo(e);
      }
      async function Bo(e) {
        const {
          citedPath: t,
          relPath: r,
          mountReady: n,
          indexTierEnabled: s,
          waitBudget: o,
          lookupIndex: i,
          pullPaths: a,
          onStaleness: c
        } = e;
        if (!n) return {
          tier: "mirror",
          outcome: Oo(t) ? "served" : "unavailable",
          reason: "mount-not-ready"
        };
        const l = s ? function (e, t, r) {
          if ("unavailable" === e.kind) return "index-unavailable";
          if ("miss" === e.kind) return "index-miss";
          if ("tombstoned" === e.entry.state) return "index-tombstoned";
          if (Jo(t) !== e.entry.size) return "index-size-mismatch";
          return function (e, t) {
            try {
              const r = t.split("/").at(-1);
              return void 0 !== r && "" !== r && p.readdirSync((0, h.dirname)(e)).includes(r);
            } catch {
              return !1;
            }
          }(t, r) ? "index-hit" : "index-case-mismatch";
        }(i(), t, r) : "index-gate-off";
        if ("index-hit" === l) return a([r]).then(e => {
          c(function (e) {
            if ("ran" !== e.kind) return "unknown";
            const {
              summary: t
            } = e;
            if (t.errors.length > 0 || t.refusals > 0) return "unknown";
            if (t.filesPulled > 0) return "behind";
            if (t.filesSkipped > 0) return "current";
            if (!t.listingComplete || t.pullsSkippedPendingDelete > 0 || t.pullsDeferred > 0) return "unknown";
            return "orphaned";
          }(e));
        }).catch(() => {
          c("unknown");
        }), {
          tier: "index",
          outcome: "served",
          reason: "index-hit"
        };
        const u = await a([r]);
        if (Oo(t)) return {
          tier: "pull",
          outcome: "served",
          reason: l
        };
        if ("holder-owns-fetch" !== u.kind) return {
          tier: "pull",
          outcome: "unavailable",
          reason: Do(u)
        };
        const d = await async function (e, t) {
          const r = Date.now() + t.totalMs;
          for (;;) {
            if (Oo(e)) return !0;
            if (Date.now() >= r) return !1;
            await (0, Po.cb)(t.pollMs);
          }
        }(t, o);
        return {
          tier: "holder-wait",
          outcome: d ? "served" : "unavailable",
          reason: d ? "holder-served" : "holder-timeout"
        };
      }
      function Do(e) {
        if ("failed" === e.kind) return "pull-failed";
        if ("ran" !== e.kind) return "pull-unavailable";
        const {
          summary: t
        } = e;
        return t.errors.length > 0 ? "pull-failed" : t.listingComplete ? t.pullsSkippedPendingDelete > 0 ? "pull-unavailable" : "absent" : "pull-unavailable";
      }
      const qo = Symbol.for("anysphere.agent-store-sync.cloud-subagent-store-preparers.v1");
      function No() {
        const e = Reflect.get(globalThis, qo);
        if (e instanceof Set) return e;
        const t = new Set();
        return Reflect.set(globalThis, qo, t), t;
      }
      function Fo() {
        return performance.now();
      }
      class Uo {
        constructor() {
          this.timers = new Map(), this.disposed = !1;
        }
        schedule(e, t, r, n) {
          if (this.disposed) return;
          this.cancel(e);
          const s = Math.max(0, t - Date.now()),
            o = setTimeout(() => {
              this.timers.get(e) === o && (this.timers.delete(e), r());
            }, s);
          o.unref?.(), this.timers.set(e, o);
        }
        cancel(e) {
          const t = this.timers.get(e);
          void 0 !== t && (clearTimeout(t), this.timers.delete(e));
        }
        dispose() {
          this.disposed = !0;
          for (const e of [...this.timers.keys()]) this.cancel(e);
        }
      }
      class Lo {
        constructor(e) {
          this.entries = new Map(), this.timerToken = 0, this.firing = !1, this.disposed = !1, this.coalesceMs = zo(e.coalesceMs), this.onTick = e.onTick;
        }
        setCoalesceMs(e) {
          const t = zo(e);
          if (t !== this.coalesceMs) {
            this.coalesceMs = t;
            for (const [e, t] of this.entries) {
              const r = this.gridMsFor(t.requestedDueAtMs);
              this.entries.set(e, {
                ...t,
                gridMs: r,
                dueAtMs: this.placedDueAtMs(t.requestedDueAtMs, r)
              });
            }
            this.firing || this.arm();
          }
        }
        schedule(e, t, r, n) {
          if (this.disposed) return;
          const s = this.gridMsFor(t);
          this.entries.set(e, {
            requestedDueAtMs: t,
            dueAtMs: this.placedDueAtMs(t, s),
            gridMs: s,
            run: r,
            group: n ?? e
          }), this.firing || this.arm();
        }
        cancel(e) {
          this.entries.delete(e) && (this.firing || this.arm());
        }
        dispose() {
          this.disposed = !0, this.entries.clear(), this.clearTimer();
        }
        placedDueAtMs(e, t) {
          return e <= Date.now() ? e : jo(e, t);
        }
        gridMsFor(e) {
          const t = e - Date.now();
          return t > 0 && t < this.coalesceMs ? 0 : this.coalesceMs;
        }
        arm() {
          let e;
          for (const t of this.entries.values()) (void 0 === e || t.dueAtMs < e) && (e = t.dueAtMs);
          if (void 0 === e) return void this.clearTimer();
          if (void 0 !== this.timer && this.timerDueAtMs === e) return;
          this.clearTimer(), this.timerDueAtMs = e;
          const t = Math.max(0, e - Date.now()),
            r = this.timerToken;
          this.timer = setTimeout(() => {
            r === this.timerToken && this.fire();
          }, t), this.timer.unref?.();
        }
        fire() {
          this.timer = void 0, this.timerDueAtMs = void 0, this.timerToken += 1;
          const e = Date.now() + this.coalesceMs,
            t = [];
          for (const [r, n] of this.entries) n.dueAtMs <= e && t.push([r, n]);
          t.sort((e, t) => e[1].dueAtMs - t[1].dueAtMs), this.firing = !0;
          try {
            const e = new Set();
            for (const [r, n] of t) if (this.entries.get(r) === n) {
              this.entries.delete(r), e.add(n.group);
              try {
                n.run();
              } catch {}
            }
            if (e.size > 0) try {
              this.onTick?.(e.size);
            } catch {}
          } finally {
            this.firing = !1, this.arm();
          }
        }
        clearTimer() {
          this.timerToken += 1, void 0 !== this.timer && (clearTimeout(this.timer), this.timer = void 0), this.timerDueAtMs = void 0;
        }
      }
      function $o(e, t) {
        return e.sharedScheduler ? new Lo({
          coalesceMs: e.periodicCoalesceMs,
          onTick: t
        }) : new Uo();
      }
      function jo(e, t) {
        if (!Number.isFinite(e) || t <= 1) return e;
        const r = e % t;
        return 0 === r ? e : e + (t - r);
      }
      function Go(e) {
        const t = e.nowMs ?? Date.now();
        if (void 0 === e.previousDueAtMs) return t + e.intervalMs;
        const r = e.previousDueAtMs + e.intervalMs;
        return r <= t ? t + e.intervalMs : r;
      }
      function zo(e) {
        return !Number.isFinite(e) || e < 1 ? 1 : Math.floor(e);
      }
      async function Wo(e) {
        if (!Number.isFinite(e.maxIdleMs) || e.maxIdleMs <= 0) return [];
        const t = e.now ?? Date.now,
          r = e.isMountLive ?? (() => !1),
          n = e.windowId ?? `stale-root-sweep-${process.pid}`,
          s = e.lockIdentity ?? er(),
          o = h.join(e.store.base, e.store.tmpDirName);
        let i;
        try {
          i = await p.promises.readdir(o, {
            withFileTypes: !0
          });
        } catch (e) {
          if (Yo(e) && "ENOENT" === e.code) return [];
          throw e;
        }
        const a = [];
        for (const c of i) {
          const i = c.name;
          if (!c.isDirectory() || c.isSymbolicLink()) continue;
          if (i.startsWith(Ho)) {
            await Ko(h.join(o, i));
            continue;
          }
          try {
            (0, Jt.qh)(i);
          } catch {
            continue;
          }
          if (r(i)) continue;
          const l = (0, Jt.WX)(e.store, i),
            u = (0, Jt.dv)(l);
          try {
            (0, Jt.rs)(u);
            const r = Vo(h.join(u, ".sync"));
            if (void 0 === r || !r.isDirectory()) continue;
            if (t() - r.mtimeMs < e.maxIdleMs) continue;
            const c = await Xt({
              lockPath: (0, Jt.N1)(l),
              windowId: n,
              identity: s,
              now: t,
              staleLockMs: Number.POSITIVE_INFINITY,
              mtimeUpdateMs: 0
            });
            if ("acquired" !== c.kind) continue;
            try {
              (0, Jt.rs)(u);
              const e = h.join(o, `${Ho}${i}-${(0, Ps.randomUUID)()}`);
              await p.promises.rename(u, e), a.push(i), await p.promises.rm(e, {
                recursive: !0,
                force: !0
              });
            } finally {
              await c.lock.dispose().catch(() => {});
            }
          } catch {}
        }
        return a;
      }
      const Ho = ".sweep-trash-";
      async function Ko(e) {
        try {
          (0, Jt.rs)(e), await p.promises.rm(e, {
            recursive: !0,
            force: !0
          });
        } catch {}
      }
      function Vo(e) {
        try {
          return p.lstatSync(e);
        } catch (e) {
          if (Yo(e) && "ENOENT" === e.code) return;
          throw e;
        }
      }
      function Yo(e) {
        return e instanceof Error && "string" == typeof e.code;
      }
      const Qo = require("node:timers");
      var Xo = r(37067),
        Zo = r.t(Xo, 2),
        ei = r(44708),
        ti = r.t(ei, 2);
      const ri = require("node:tls");
      var ni = r(57075),
        si = r(46466);
      function oi(e, t) {
        return void 0 !== e && 0 !== e.length && !(!Number.isFinite(t) || t <= 0) && String(Math.trunc(t)) === e;
      }
      const ii = "The database connection is not open",
        ai = "agent store local index is closed",
        ci = "agent store audit index is closed";
      function li(e) {
        let t = e;
        const r = new Set();
        for (; "object" == typeof t && null !== t && !r.has(t);) {
          if (r.add(t), void 0 !== ui(t)) return !0;
          t = "cause" in t ? t.cause : void 0;
        }
        return !1;
      }
      function ui(e) {
        if (!("message" in e) || "string" != typeof e.message) return;
        const t = e.message;
        return t === ii ? e instanceof TypeError ? t : void 0 : t === ai || t === ci ? t : void 0;
      }
      function di(e) {
        return e === ii || e === ai || e === ci;
      }
      function pi({
        agentId: e,
        summary: t,
        listener: r,
        pathHashSalt: n
      }) {
        if (void 0 === r) return;
        let s;
        for (const o of t.errors) try {
          mi({
            agentId: e,
            error: o,
            listener: r,
            pathHashSalt: n
          });
        } catch (e) {
          void 0 === s && (s = e);
        }
        if (void 0 !== s) throw s;
      }
      function mi({
        agentId: e,
        error: t,
        listener: r,
        pathHashSalt: n
      }) {
        "symlink_refused" !== t.code && "toctou_swap_refused" !== t.code ? function (e) {
          return "fs_write_failed" === e.code || "fs_read_failed" === e.code;
        }(t) && $s(r, "onDiskFull", {
          agentId: e,
          op: "fs_read_failed" === t.code ? "fs_read" : "fs_write"
        }) : $s(r, "onSymlinkRefused", {
          agentId: e,
          op: "fs_read",
          relPathHash: hi({
            relPath: t.relPath,
            salt: fi(n)
          })
        });
      }
      function hi({
        relPath: e,
        salt: t
      }) {
        return (0, Ps.createHash)("sha256").update(t).update("\0").update(e ?? "<unknown>").digest("hex").slice(0, 32);
      }
      function fi(e) {
        if (void 0 === e || 0 === e.length) throw new Error("notifySummaryResult: pathHashSalt is required when emitting symlink-refused events");
        return e;
      }
      const gi = new Set(["symlink_refused", "toctou_swap_refused", "fs_write_failed", "fs_read_failed"]);
      function yi({
        agentId: e,
        summary: t,
        listener: r,
        metricsEmitter: n,
        pathHashSalt: s,
        sinceLastSuccessMs: o
      }) {
        let i;
        if (void 0 !== n) try {
          !function ({
            agentId: e,
            summary: t,
            metricsEmitter: r,
            pathHashSalt: n,
            sinceLastSuccessMs: s
          }) {
            let o;
            const i = e => {
              void 0 === o && (o = e);
            };
            try {
              r.onRoundCompleted?.(Bn({
                agentId: e,
                summary: t,
                sinceLastSuccessMs: s
              }));
            } catch (e) {
              i(e);
            }
            const a = void 0 !== n && n.length > 0 ? n : void 0;
            if (void 0 !== r.onError) for (const n of t.errors) {
              const t = {
                agentId: e,
                op: wi(n.code),
                errorClass: di(n.message) ? "index_closed" : n.code,
                relPathHash: void 0 === n.relPath || void 0 === a ? void 0 : hi({
                  relPath: n.relPath,
                  salt: a
                }),
                ...(void 0 === n.timeoutClass ? {} : {
                  timeoutClass: n.timeoutClass
                })
              };
              try {
                r.onError(t);
              } catch (e) {
                i(e);
              }
            }
            if (void 0 !== r.onConflict && t.conflicts.length > 0) {
              const n = (0, Jt.Pz)(e);
              for (const s of t.conflicts) {
                const t = {
                  agentId: e,
                  storeKind: n,
                  relPathHash: void 0 === a ? void 0 : hi({
                    relPath: s.relPath,
                    salt: a
                  }),
                  conflictRelPathHash: void 0 === a ? void 0 : hi({
                    relPath: s.conflictRelPath,
                    salt: a
                  })
                };
                try {
                  r.onConflict(t);
                } catch (e) {
                  i(e);
                }
              }
            }
            if (void 0 !== r.recordQueueOccupancy && void 0 !== t.queueOccupancy) for (const n of ["s3", "list", "hash", "presign"]) {
              const s = t.queueOccupancy[n];
              if (void 0 !== s) try {
                r.recordQueueOccupancy({
                  agentId: e,
                  queue: n,
                  inFlight: s.inFlight,
                  waiting: s.waiting,
                  overcommitted: s.overcommitted
                });
              } catch (e) {
                i(e);
              }
            }
            if (void 0 !== o) throw o;
          }({
            agentId: e,
            summary: t,
            metricsEmitter: n,
            pathHashSalt: s,
            sinceLastSuccessMs: o
          });
        } catch (e) {
          i = e;
        }
        try {
          pi({
            agentId: e,
            summary: t,
            listener: r,
            pathHashSalt: s
          });
        } catch (e) {
          void 0 === i && (i = e);
        }
        if (void 0 !== i) throw i;
      }
      function wi(e) {
        switch (e) {
          case "symlink_refused":
          case "toctou_swap_refused":
          case "fs_read_failed":
            return "fs_read";
          case "fs_write_failed":
            return "fs_write";
          case "upload_failed":
          case "write_conflict":
            return "blob_put";
          case "delete_failed":
            return "delete_files";
          case "download_failed":
            return "blob_get";
          default:
            return "unknown";
        }
      }
      const vi = Symbol("sync-round-abandoned");
      class _i extends Error {
        constructor() {
          super("Agent store full sync stood aside for path sync"), this.name = "SyncRoundStoodAsideError";
        }
      }
      function bi(e) {
        return e instanceof _i;
      }
      function Si(e) {
        return "path" === e || "path-yield" === e;
      }