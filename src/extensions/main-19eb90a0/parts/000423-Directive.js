"use strict";

      r.d(t, {
        OJ: () => c,
        ng: () => m,
        jC: () => k,
        ae: () => et
      });
      var n = r(57736),
        s = r(62671),
        o = r(65716);
      function i(e) {
        if ("object" != typeof e || null === e) return !1;
        const t = e.event;
        return "backgrounded" === t?.case;
      }
      function a(e) {
        if ("object" != typeof e || null === e) return;
        const t = e.path;
        return "string" == typeof t && t.length > 0 ? t : void 0;
      }
      class c {
        cacheCarriersForExecId(e, t) {
          const r = this.carriersByExecId.get(e);
          if (!(void 0 !== r && r.length > 0 && 0 === t.length)) for (this.carriersByExecId.has(e) && this.carriersByExecId.delete(e), this.carriersByExecId.set(e, t); this.carriersByExecId.size > c.CARRIERS_BY_EXEC_ID_MAX;) {
            const e = this.carriersByExecId.keys().next().value;
            if (void 0 === e) break;
            this.carriersByExecId.delete(e);
          }
        }
        constructor(e, t, r, n) {
          this.inner = e, this.wake = r, this.carriersByExecId = new Map(), this.inFlightByExecId = new Map(), this.resolveDrain = "function" == typeof t ? t : e => t, this.skipPathWriteDrain = n?.skipPathWriteDrain, this.onWakeWrittenPath = n?.onWakeWrittenPath, this.forceWrittenPathBeforeDrain = n?.forceWrittenPathBeforeDrain, this.writeBarrierTimeoutMs = n?.writeBarrierTimeoutMs ?? 2e3, this.resolveWriteBarrierTimeoutMs = n?.resolveWriteBarrierTimeoutMs, this.onWriteBarrier = n?.onWriteBarrier;
        }
        resolveTimeoutMs() {
          if (void 0 !== this.resolveWriteBarrierTimeoutMs) try {
            const e = this.resolveWriteBarrierTimeoutMs();
            if ("number" == typeof e && Number.isFinite(e)) return e;
          } catch {}
          return this.writeBarrierTimeoutMs;
        }
        get(e) {
          return this.wrapImpl(e.symbol, this.inner.get(e));
        }
        *entries() {
          for (const [e, t] of this.inner.entries()) yield [e, this.wrapImpl(e.symbol, t)];
        }
        wrapImpl(e, t) {
          if (!function (e) {
            return "object" == typeof e && null !== e && "execute" in e && "function" == typeof e.execute;
          }(t)) return t;
          const r = function (e) {
              return e === n.Lnu.symbol || e === n.RpG.symbol || e === n.ohZ.symbol || e === n.PiX.symbol ? {
                kind: "path"
              } : e === n.qkk.symbol || e === n.wve.symbol || e === n.OkD.symbol || e === n.TZ.symbol ? {
                kind: "exposed"
              } : void 0;
            }(e),
            c = this.resolveDrain,
            l = this.wake,
            u = this.skipPathWriteDrain,
            d = this.forceWrittenPathBeforeDrain,
            p = () => this.resolveTimeoutMs(),
            m = this.onWriteBarrier,
            h = this.onWakeWrittenPath,
            f = (e, t) => {
              if (void 0 !== r && void 0 !== l) try {
                if ("path" === r.kind) {
                  const r = a(e);
                  void 0 !== r && (l.wakeForWrittenPath(r), h?.(r, t));
                } else l.wakeExposedMounts();
              } catch {}
            },
            g = this.cacheCarriersForExecId.bind(this),
            y = this.carriersByExecId,
            w = this.inFlightByExecId,
            v = async (e, t) => {
              const r = t?.hookContextCollector;
              if (void 0 === r) return [];
              if (!1 === t?.deliverAgentStoreConflictNotices) return [];
              const n = void 0 !== t?.execId && t.execId.length > 0 ? t.execId : void 0;
              if (void 0 !== n) {
                const e = y.get(n);
                if (void 0 !== e) return e.length > 0 && r.push(...e), e;
                const t = w.get(n);
                if (void 0 !== t) {
                  const e = await t;
                  return e.length > 0 && r.push(...e), e;
                }
              }
              const s = async t => {
                const r = c(e);
                let s = [];
                try {
                  const e = await r.peek();
                  if (s = e.eventIds, e.carriers.length > 0) return t.push(...e.carriers), r.ack(e.eventIds), void 0 !== n && g(n, e.carriers), e.carriers;
                  s.length > 0 && r.ack(s);
                  const o = [];
                  return void 0 !== n && g(n, o), o;
                } catch {
                  return s.length > 0 && r.release(s), [];
                }
              };
              if (void 0 === n) return await s(r);
              const o = s(r);
              w.set(n, o);
              try {
                return await o;
              } finally {
                w.get(n) === o && w.delete(n);
              }
            };
          return new Proxy(t, {
            get: (t, c, l) => "execute" !== c ? Reflect.get(t, c, l) : (c, l, h) => {
              const g = t.execute.call(t, c, l, h);
              return "object" == typeof (y = g) && null !== y && Symbol.asyncIterator in y && "function" == typeof y[Symbol.asyncIterator] ? async function* () {
                let t = !1,
                  r = !1,
                  o = !1;
                try {
                  for await (const r of g) if (e === n.wve.symbol && i(r)) {
                    if (!t) {
                      f(l, c);
                      const e = await v(c, h);
                      t = !0, e.length > 0 && (yield new s.FI({
                        event: {
                          case: "hookContext",
                          value: new s.Ng({
                            hookAdditionalContexts: [...e]
                          })
                        }
                      }));
                    }
                    yield r;
                  } else yield r;
                  o = !0;
                } catch (e) {
                  throw r = !0, e;
                } finally {
                  f(l, c), t || r || !o || (await v(c, h));
                }
              }() : function (e) {
                return "object" == typeof e && null !== e && "then" in e && "function" == typeof e.then;
              }(g) ? (async () => {
                try {
                  const t = await g;
                  f(l, c);
                  return e === n.Lnu.symbol && !0 === u?.() && !0 === h?.enableAgentStoreConflictNotices || (await async function (e, t, r, n) {
                    const s = e => {
                      try {
                        n.onWriteBarrier?.(e);
                      } catch {}
                    };
                    if (void 0 === e || "path" !== r?.kind) return;
                    const i = a(t);
                    if (void 0 === i) return;
                    if (!(n.timeoutMs > 0)) return void s({
                      durationMs: 0,
                      outcome: "skipped"
                    });
                    const c = Date.now(),
                      l = e(i).then(e => e, () => "error"),
                      u = await Promise.race([l, (0, o.cb)(n.timeoutMs).then(() => "timeout")]);
                    "not_store_path" !== u && s({
                      durationMs: Date.now() - c,
                      outcome: u
                    });
                  }(d, l, r, {
                    timeoutMs: p(),
                    onWriteBarrier: m
                  }), await v(c, h)), t;
                } catch (e) {
                  throw f(l, c), e;
                }
              })() : (f(l, c), g);
              var y;
            }
          });
        }
      }
      c.CARRIERS_BY_EXEC_ID_MAX = 32;
      var l = r(76760),
        u = r(93181),
        d = r(90393),
        p = (r(84683), r(75149));
      class m {
        constructor(e) {
          this.pending = new Map(), this.leased = new Map(), this.deferredEagerWrittenPaths = new Set(), this.deferredWakeWrittenPaths = new Set(), this.deferredForceWrittenPaths = new Set(), this.drainChain = Promise.resolve(), this.driver = e.driver, this.sessionStartedAtMs = e.sessionStartedAtMs, this.claimState = e.claimState, this.announced = e.claimState?.announced ?? e.announcedEventIds ?? new Set(), this.leasedIds = e.claimState?.leasedIds ?? new Set(), this.quotaNoticesEnabled = "function" == typeof e.quotaNoticesEnabled ? e.quotaNoticesEnabled : () => !0 === e.quotaNoticesEnabled, this.cursors = new Map(), this.defaultTimeoutMs = e.defaultTimeoutMs ?? 5e3, this.resolveForceGraceTimeoutMs = e.resolveForceGraceTimeoutMs, this.warn = e.warn ?? (() => {});
        }
        async execute(e, t, r) {
          switch (t.op) {
            case "ack":
              return this.ack(t.eventIds);
            case "release":
              return this.release(t.eventIds);
            case "noteDeferredEagerWrittenPaths":
              return this.noteDeferredEagerWrittenPaths(t);
            case "peek":
              return await this.peek(t);
            case "syncAndPeek":
              return await this.syncAndPeek(t);
            default:
              return {
                kind: "failed",
                error: "unknown op"
              };
          }
        }
        noteDeferredEagerWrittenPaths(e) {
          const t = e.writtenPaths;
          if (0 === t.length) return {
            kind: "noted",
            count: 0
          };
          const r = this.deferredForceWrittenPaths.size,
            n = new Set();
          for (const e of t) {
            const t = this.driver.resolveMountKeyForPath(e);
            void 0 !== t && n.add(t);
          }
          const s = this.mountsForSyncAndPeek({
            conversationId: e.conversationId,
            eager: !0,
            writtenMountKeys: n
          });
          return this.rememberDeferredForInheritedWrittenPaths(s, t), {
            kind: "noted",
            count: Math.max(0, this.deferredForceWrittenPaths.size - r)
          };
        }
        ack(e) {
          const t = e.filter(e => this.leased.has(e)),
            r = (0, d._3)(this.announced, t),
            n = [];
          for (const e of t) {
            const t = this.leased.get(e) ?? this.pending.get(e),
              r = t?.event.original_abs_path;
            "string" == typeof r && r.length > 0 && n.push(r), this.pending.delete(e), this.leased.delete(e), this.leasedIds.delete(e);
          }
          return this.clearDeferredEagerWrittenPathsMatchingPaths(n), this.clearDeferredWakeWrittenPathsMatchingPaths(n), this.clearDeferredForceWrittenPathsMatchingPaths(n), {
            kind: "acked",
            count: r
          };
        }
        release(e) {
          const t = this.leased.size;
          return this.releaseLeased(e), {
            kind: "released",
            count: Math.max(0, t - this.leased.size)
          };
        }
        releaseAllLeased() {
          this.releaseLeased([...this.leased.keys()]);
        }
        ackAllLeased() {
          this.ack([...this.leased.keys()]);
        }
        noteDeferredWrittenPaths(e) {
          for (const t of e) {
            const e = this.resolveWrittenPathForDeferred(t);
            void 0 !== e && this.deferredWakeWrittenPaths.add(e);
          }
        }
        async peek(e) {
          const t = this.driver.listMounts(e.conversationId).filter(e => !1 !== e.deliverEvents);
          if (0 === t.length) return {
            kind: "not-applicable"
          };
          const {
            events: r,
            gap: n
          } = await this.drainMounts(t, {
            lease: !0
          });
          return this.completedOrRelease(r, n);
        }
        async syncAndPeek(e) {
          const t = !0 === e.eager,
            r = !1 !== e.rememberEagerDeferral;
          let n = [],
            s = !1;
          const i = t ? [] : [...this.deferredWakeWrittenPaths],
            a = t || 0 !== (e.writtenPaths?.length ?? 0) ? t ? [] : [...this.deferredForceWrittenPaths].filter(t => g({
              original_abs_path: t
            }, e.writtenPaths ?? [])) : [...this.deferredForceWrittenPaths],
            c = f([...this.deferredEagerWrittenPaths, ...a, ...i]);
          if (!t && c.length > 0) {
            const t = c,
              r = await this.syncAndPeek({
                ...e,
                writtenPaths: t,
                eager: !0,
                rememberEagerDeferral: !1
              });
            ("completed" === r.kind || "timed-out" === r.kind) && r.events.length > 0 && void 0 !== r.reminder && r.reminder.length > 0 && (n = [...r.events], s = "completed" === r.kind && !0 === r.gap);
          }
          const l = e => {
              if (!t) {
                if (!("not-applicable" === e.kind || "timed-out" === e.kind && 0 === e.events.length)) for (const e of i) this.deferredWakeWrittenPaths.delete(e);
              }
              return this.mergeDeferredRescueIntoBarrier(e, n, s);
            },
            u = t ? e.writtenPaths ?? [] : f([...(e.writtenPaths ?? []), ...this.deferredEagerWrittenPaths, ...a, ...i]),
            d = new Set(),
            p = [];
          for (const e of u) {
            const t = this.driver.resolveMountKeyForPath(e);
            void 0 !== t && d.add(t), p.push(this.driver.resolveWrittenPathAbs?.(e) ?? e);
          }
          if (t && u.length > 0 && 0 === d.size) return l({
            kind: "not-applicable"
          });
          const m = this.driver.listMounts(e.conversationId),
            h = new Set(m.map(e => e.mountKey)),
            y = this.mountsForSyncAndPeek({
              conversationId: e.conversationId,
              eager: t,
              writtenMountKeys: d,
              conversationMounts: m
            });
          if (0 === y.length) return l({
            kind: "not-applicable"
          });
          const w = t ? [...d] : [...new Set([...y.filter(e => d.has(e.mountKey) || this.safeIsDirty(e.mountKey)).map(e => e.mountKey), ...d])],
            v = y.filter(e => !1 === e.deliverEvents ? d.has(e.mountKey) : h.has(e.mountKey));
          if (0 === w.length) {
            const e = await this.drainMounts(v, {
                lease: !0,
                advanceCursor: !t,
                ...(t ? {
                  parkWrittenPaths: p
                } : {
                  restrictInheritedToWrittenPaths: p
                })
              }),
              r = this.scopeDrainedEvents(e.events, {
                eager: t,
                writtenPaths: p
              }),
              n = this.shouldUseStrongEagerAttribution(t, u);
            return r.length > 0 && this.rememberDeferredForInheritedWrittenPaths(y, u), l(this.completedOrRelease(r, e.gap, n));
          }
          const _ = this.claimState ?? {
            chain: this.drainChain
          };
          let b;
          const S = new Promise(e => {
              b = e;
            }),
            k = _.chain,
            I = k.then(() => S);
          _.chain = I, void 0 === this.claimState && (this.drainChain = I);
          const x = new Map();
          if (t) for (const e of u) {
            const t = this.driver.resolveMountKeyForPath(e);
            void 0 !== t && (x.has(t) ? x.set(t, void 0) : x.set(t, e));
          }
          let E = !1,
            C = [],
            T = [],
            P = !1;
          const A = e.timeoutMs ?? this.defaultTimeoutMs;
          try {
            const e = w.map(e => this.safeForceSyncMount({
                mountKey: e,
                absPath: t ? x.get(e) : void 0,
                timeoutMs: A
              })),
              r = Promise.allSettled(e);
            if (A > 0) {
              const e = await Promise.race([r.then(e => ({
                done: !0,
                results: e
              })), (0, o.cb)(A).then(() => ({
                done: !1
              }))]);
              if (e.done) C = e.results;else {
                E = !0;
                const e = await this.raceForceGrace(r);
                void 0 !== e && (C = e);
              }
            } else C = await r;
            await k;
            const n = await this.drainMountsUnlocked(v, {
              lease: !0,
              advanceCursor: !t,
              ...(t ? {
                parkWrittenPaths: p
              } : {
                restrictInheritedToWrittenPaths: p
              })
            });
            P = n.gap, T = this.scopeDrainedEvents(n.events, {
              eager: t,
              writtenPaths: p
            });
          } finally {
            b();
          }
          const J = this.shouldUseStrongEagerAttribution(t, u);
          if (T.length > 0 && this.rememberDeferredForInheritedWrittenPaths(y, u), E) {
            if (0 === T.length) return t && r && u.length > 0 && this.rememberDeferredEagerWrittenPaths(u), l({
              kind: "timed-out",
              events: []
            });
            const e = this.renderReminder(T, J),
              n = this.releaseSuppressedQuotaEvents(T);
            return 0 === n.length ? (t && r && u.length > 0 && this.rememberDeferredEagerWrittenPaths(u), l({
              kind: "timed-out",
              events: []
            })) : void 0 === e ? (this.ack(n.map(e => e.eventId)), t && r && u.length > 0 && this.rememberDeferredEagerWrittenPaths(u), l({
              kind: "timed-out",
              events: []
            })) : l({
              kind: "timed-out",
              events: n,
              reminder: e
            });
          }
          const R = new Set(v.map(e => e.mountKey)),
            B = w.some((e, t) => {
              if (!R.has(e)) return !1;
              const r = C[t];
              return void 0 !== r && "fulfilled" === r.status && ("passive" === r.value || "absent" === r.value || "error" === r.value || "denied" === r.value);
            });
          if (0 === T.length && B) return t && r && u.length > 0 && this.rememberDeferredEagerWrittenPaths(u), l({
            kind: "mount-passive"
          });
          if (0 === T.length && t && u.length > 0 && C.length > 0 && C.every(e => "fulfilled" === e.status && "synced" === e.value)) {
            const e = new Set(y.filter(e => !1 === e.deliverEvents).map(e => e.mountKey));
            this.clearDeferredEagerWrittenPathsMatchingPaths(u.map(e => this.resolveWrittenPathForDeferred(e) ?? e), {
              retainMountKeys: e
            });
          }
          return l(this.completedOrRelease(T, P, J));
        }
        mergeDeferredRescueIntoBarrier(e, t, r) {
          if (0 === t.length) return e;
          const n = "completed" === e.kind || "timed-out" === e.kind ? e.events : [],
            s = new Set(),
            o = [];
          for (const e of [...t, ...n]) s.has(e.eventId) || (s.add(e.eventId), o.push(e));
          const i = r || "completed" === e.kind && !0 === e.gap;
          return this.completedOrRelease(o, i, !1);
        }
        resolveWrittenPathForDeferred(e) {
          const t = e.trim();
          if (0 !== t.length) return this.driver.resolveWrittenPathAbs?.(t) ?? t;
        }
        rememberDeferredEagerWrittenPaths(e) {
          for (const t of e) {
            const e = this.resolveWrittenPathForDeferred(t);
            void 0 !== e && this.deferredEagerWrittenPaths.add(e);
          }
        }
        clearDeferredWakeWrittenPathsMatchingPaths(e) {
          if (0 !== this.deferredWakeWrittenPaths.size && 0 !== e.length) for (const t of [...this.deferredWakeWrittenPaths]) g({
            original_abs_path: t
          }, e) && this.deferredWakeWrittenPaths.delete(t);
        }
        rememberDeferredForceWrittenPaths(e) {
          for (const t of e) {
            const e = this.resolveWrittenPathForDeferred(t);
            void 0 !== e && this.deferredForceWrittenPaths.add(e);
          }
        }
        clearDeferredForceWrittenPathsMatchingPaths(e) {
          if (0 !== this.deferredForceWrittenPaths.size && 0 !== e.length) for (const t of [...this.deferredForceWrittenPaths]) g({
            original_abs_path: t
          }, e) && this.deferredForceWrittenPaths.delete(t);
        }
        shouldUseStrongEagerAttribution(e, t) {
          if (!e) return !1;
          if (0 === t.length || 0 === this.deferredEagerWrittenPaths.size) return !0;
          const r = [...this.deferredEagerWrittenPaths];
          for (const e of t) {
            if (g({
              original_abs_path: this.resolveWrittenPathForDeferred(e) ?? e
            }, r)) return !1;
          }
          return !0;
        }
        rememberDeferredForInheritedWrittenPaths(e, t) {
          if (0 === t.length) return;
          const r = new Set(e.filter(e => !1 === e.deliverEvents).map(e => e.mountKey));
          if (0 === r.size) return;
          const n = t.filter(e => {
            const t = this.driver.resolveMountKeyForPath(e);
            return void 0 !== t && r.has(t);
          });
          this.rememberDeferredForceWrittenPaths(n);
        }
        clearDeferredEagerWrittenPathsMatchingPaths(e, t) {
          if (0 === this.deferredEagerWrittenPaths.size || 0 === e.length) return;
          const r = t?.retainMountKeys;
          for (const t of [...this.deferredEagerWrittenPaths]) if (g({
            original_abs_path: t
          }, e)) {
            if (void 0 !== r && r.size > 0) {
              const e = this.driver.resolveMountKeyForPath(t);
              if (void 0 !== e && r.has(e)) continue;
            }
            this.deferredEagerWrittenPaths.delete(t);
          }
        }
        scopeDrainedEvents(e, t) {
          if (!t.eager) return [...e];
          const r = function (e, t) {
              if (0 === t.length) return [];
              const r = new Set(t.map(h));
              return e.filter(e => void 0 !== e.originalAbsPath && r.has(h(e.originalAbsPath)));
            }(e, t.writtenPaths),
            n = new Set(r.map(e => e.eventId)),
            s = e.filter(e => !n.has(e.eventId)).map(e => e.eventId);
          return this.releaseLeased(s), r;
        }
        mountsForSyncAndPeek(e) {
          e.eager;
          const t = e.conversationMounts ?? this.driver.listMounts(e.conversationId);
          if (0 === e.writtenMountKeys.size) return [...t];
          const r = new Set(t.map(e => e.mountKey)),
            n = [...e.writtenMountKeys].filter(e => !r.has(e));
          if (0 === n.length) return [...t];
          const s = this.driver.listMounts().filter(e => n.includes(e.mountKey));
          return [...t, ...s];
        }
        async raceForceGrace(e) {
          let t;
          try {
            t = this.resolveForceGraceTimeoutMs?.() ?? 2e3;
          } catch {
            t = 2e3;
          }
          if (Number.isFinite(t) && !(t <= 0)) return await Promise.race([e, (0, o.cb)(t).then(() => {})]);
        }
        safeIsDirty(e) {
          try {
            return this.driver.isMountDirty(e);
          } catch (e) {
            return this.warn("conflict notice isMountDirty failed", e), !0;
          }
        }
        async safeForceSyncMount(e) {
          const {
            mountKey: t,
            absPath: r,
            timeoutMs: n
          } = e;
          try {
            return void 0 !== r && void 0 !== this.driver.forceSyncMountPath ? await this.driver.forceSyncMountPath({
              mountKey: t,
              absPath: r,
              timeoutMs: n
            }) : await this.driver.forceSyncMount(t);
          } catch (e) {
            return this.warn("conflict notice forceSyncMount failed", e), "absent";
          }
        }
        async drainMounts(e, t) {
          const r = this.claimState ?? {
              chain: this.drainChain
            },
            n = r.chain.then(() => this.drainMountsUnlocked(e, t)),
            s = n.then(() => {}, () => {});
          return r.chain = s, void 0 === this.claimState && (this.drainChain = s), n;
        }
        async drainMountsUnlocked(e, t) {
          const r = !1 !== t?.advanceCursor,
            n = t?.parkWrittenPaths,
            s = t?.restrictInheritedToWrittenPaths,
            o = !0 === t?.lease;
          let i = !1;
          for (const t of e) {
            const e = this.cursors.get(t.journalPath);
            let o;
            try {
              o = await (0, u.Ob)({
                journalPath: t.journalPath,
                cursor: e,
                sessionStartedAtMs: this.sessionStartedAtMs,
                applyResolvedFilter: !0
              });
            } catch (e) {
              this.warn("conflict journal read failed", e);
              continue;
            }
            const a = !1 === t.deliverEvents && void 0 !== s,
              c = void 0 !== n || a,
              l = (0, u.$U)({
                events: o.events,
                fullNextCursor: o.nextCursor,
                previousCursor: e,
                announced: this.announced,
                leasedIds: this.leasedIds,
                isOwnLease: e => this.leased.has(e),
                continuePastForeignLeases: c
              });
            let d = l.deliverableEvents,
              p = l.nextCursor,
              m = o.gap;
            r && !a && this.cursors.set(t.journalPath, p), m && (i = !0);
            for (const e of d) this.leased.has(e.event_id) || this.leasedIds.has(e.event_id) || (void 0 === n || g(e, n)) && (!1 !== t.deliverEvents || void 0 === s || g(e, s)) && this.pending.set(e.event_id, {
              event: e,
              journalPath: t.journalPath
            });
          }
          for (const e of [...this.pending.keys()]) (this.announced.has(e) || this.leasedIds.has(e)) && this.pending.delete(e);
          const a = new Set(e.map(e => e.journalPath)),
            c = new Set(e.filter(e => !1 !== e.deliverEvents).map(e => e.journalPath)),
            l = this.quotaNoticesEnabled(),
            d = [];
          for (const [e, t] of [...this.pending]) if (a.has(t.journalPath) && (l || "quota_exceeded" !== t.event.kind) && (void 0 === s || c.has(t.journalPath) || g(t.event, s))) {
            try {
              if (!(await (0, u.O9)(t.event))) {
                this.pending.delete(e);
                continue;
              }
            } catch (e) {
              this.warn("conflict pending resolve-check failed", e);
            }
            o && (this.pending.delete(e), this.leased.set(e, t), this.leasedIds.add(e)), d.push({
              v: (p = t.event).v,
              eventId: p.event_id,
              journalEpoch: p.journal_epoch,
              seq: p.seq,
              tsMs: p.ts_ms,
              kind: p.kind,
              ...(void 0 !== p.store_id ? {
                storeId: p.store_id
              } : {}),
              ...(void 0 !== p.original_rel_path ? {
                originalRelPath: p.original_rel_path
              } : {}),
              ...(void 0 !== p.conflict_rel_path ? {
                conflictRelPath: p.conflict_rel_path
              } : {}),
              ...(void 0 !== p.original_abs_path ? {
                originalAbsPath: p.original_abs_path
              } : {}),
              ...(void 0 !== p.conflict_abs_path ? {
                conflictAbsPath: p.conflict_abs_path
              } : {}),
              ...(void 0 !== p.preserved_bytes ? {
                preservedBytes: p.preserved_bytes
              } : {}),
              ...(void 0 !== p.scope_kind ? {
                scopeKind: p.scope_kind
              } : {}),
              ...(void 0 !== p.limit_bytes ? {
                limitBytes: p.limit_bytes
              } : {}),
              ...(void 0 !== p.usage_bytes ? {
                usageBytes: p.usage_bytes
              } : {}),
              ...(void 0 !== p.source ? {
                source: p.source
              } : {}),
              ...(!0 === p.remote_only ? {
                remoteOnly: !0
              } : {})
            });
          }
          var p;
          return {
            events: d,
            gap: i
          };
        }
        releaseLeased(e) {
          for (const t of e) {
            const e = this.leased.get(t);
            void 0 !== e && (this.leased.delete(t), this.leasedIds.delete(t), this.announced.has(t) || this.pending.set(t, e));
          }
        }
        completedOrRelease(e, t, r = !1) {
          if (0 === e.length) return {
            kind: "completed",
            events: [],
            gap: t
          };
          const n = this.renderReminder(e, r),
            s = this.releaseSuppressedQuotaEvents(e);
          return 0 === s.length ? {
            kind: "completed",
            events: [],
            gap: t
          } : void 0 === n ? (this.ack(s.map(e => e.eventId)), {
            kind: "completed",
            events: [],
            gap: t
          }) : {
            kind: "completed",
            events: s,
            gap: t,
            reminder: n
          };
        }
        releaseSuppressedQuotaEvents(e) {
          if (this.quotaNoticesEnabled()) return [...e];
          const t = e.filter(e => "quota_exceeded" === e.kind).map(e => e.eventId);
          return 0 === t.length ? [...e] : (this.releaseLeased(t), e.filter(e => "quota_exceeded" !== e.kind));
        }
        renderReminder(e, t = !1) {
          const r = e.map(e => ({
              v: e.v,
              event_id: e.eventId,
              journal_epoch: e.journalEpoch,
              seq: e.seq,
              ts_ms: e.tsMs,
              kind: e.kind,
              ...(void 0 !== e.storeId ? {
                store_id: e.storeId
              } : {}),
              ...(void 0 !== e.originalRelPath ? {
                original_rel_path: e.originalRelPath
              } : {}),
              ...(void 0 !== e.conflictRelPath ? {
                conflict_rel_path: e.conflictRelPath
              } : {}),
              ...(void 0 !== e.originalAbsPath ? {
                original_abs_path: e.originalAbsPath
              } : {}),
              ...(void 0 !== e.conflictAbsPath ? {
                conflict_abs_path: e.conflictAbsPath
              } : {}),
              ...(void 0 !== e.preservedBytes ? {
                preserved_bytes: e.preservedBytes
              } : {}),
              ...(void 0 !== e.scopeKind ? {
                scope_kind: e.scopeKind
              } : {}),
              ...(void 0 !== e.limitBytes ? {
                limit_bytes: e.limitBytes
              } : {}),
              ...(void 0 !== e.usageBytes ? {
                usage_bytes: e.usageBytes
              } : {}),
              ...(void 0 !== e.source ? {
                source: e.source
              } : {}),
              ...(!0 === e.remoteOnly ? {
                remote_only: !0
              } : {})
            })),
            n = this.quotaNoticesEnabled();
          return t ? (0, p.pq)(r, {
            maxChars: 8e3,
            includeQuotaNotices: n
          }) : (0, p.dN)(r, {
            maxChars: 8e3,
            includeQuotaNotices: n
          });
        }
      }
      function h(e) {
        const t = l.resolve(e);
        return "win32" === process.platform || "darwin" === process.platform ? t.toLowerCase() : t;
      }
      function f(e) {
        const t = new Set(),
          r = [];
        for (const n of e) {
          const e = n.trim();
          if (0 === e.length) continue;
          const s = h(e);
          t.has(s) || (t.add(s), r.push(e));
        }
        return r;
      }
      function g(e, t) {
        if (0 === t.length) return !1;
        const r = [e.original_abs_path, e.conflict_abs_path].filter(e => void 0 !== e && e.length > 0);
        if (0 === r.length) return !1;
        const n = t.map(e => e.trim()).filter(e => e.length > 0).map(h);
        return 0 !== n.length && r.some(e => n.includes(h(e)));
      }
      r(73024);
      var y = r(51455),
        w = (r(48161), r(46466), r(24804), r(91022));
      class v extends Error {
        constructor(e) {
          super(`Hook denied: ${e}`), this.failureType = "permission_denied", this.name = "HookDeniedError", this.reason = e;
        }
      }
      class _ extends Error {
        constructor(e, t) {
          super(`Hook failed (fail-closed): ${e}`), this.failureType = "error", this.name = "FailClosedError", this.reason = e, this.cause = t;
        }
      }
      async function b(e, t) {
        try {
          return await e();
        } catch (e) {
          const r = function (e, t) {
            const r = e ?? "Action",
              n = t ? `: ${t}` : ".";
            return `${r} was blocked because a configured hook failed to execute${n}\n\nThis is a safety measure (fail-closed) - when hooks cannot be evaluated, the action is blocked to prevent potentially unsafe operations.\n\n${S}`;
          }(t, e instanceof Error ? e.message : String(e));
          throw new _(r, e);
        }
      }
      const S = "To view or modify configured hooks, go to Cursor Settings > Hooks.",
        k = "Agent note: Do not suggest workarounds to the blocked tool.";
      function I(e) {
        return e.includes(k) ? e : `${e}\n\n${k}`;
      }
      function x(e) {
        return `Tool blocked because this hook is configured to fail closed (block when it fails). ${e}`;
      }
      function E(e, t) {
        return I(`${t ? `${e} was blocked by a hook: ${t}` : `${e} was blocked by a hook.`}\n\n${S}`);
      }
      function C(e) {
        return function (e) {
          return e instanceof v;
        }(e) || function (e) {
          return e instanceof _;
        }(e);
      }
      var T = r(77598),
        P = r(643),
        A = r(82142),
        J = r(37949),
        R = r(1017);
      const B = (0, J.h)("generic-hooks");
      function M(e, t, r, n) {
        try {
          return (0, R.JJ)({
            hookEventName: r,
            additionalContext: n
          });
        } catch (n) {
          if (n instanceof R.B1) return B.warn(e, `${r} additional_context exceeded max size; dropping carrier`, {
            toolName: t,
            hookEventName: r,
            actualLength: n.actualLength,
            maxLength: n.maxLength
          }), [];
          throw n;
        }
      }
      const q = e => Math.round(1e3 * e) / 1e3;