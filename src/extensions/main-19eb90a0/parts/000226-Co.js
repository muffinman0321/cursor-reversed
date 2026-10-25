class Co {
        constructor(e) {
          this.options = e, this.activeRunsByChildId = new Map(), this.applyByChildId = new Map(), this.mountedChildIds = new Set();
        }
        async applyForRun(e, t, r) {
          const n = this.activeRunsByChildId.get(t) ?? 0;
          if (this.activeRunsByChildId.set(t, n + 1), n > 0) return (await this.applyByChildId.get(t)) ?? "unavailable";
          const s = this.options.resolveMounter();
          if (void 0 === s) return "unavailable";
          const o = (async () => {
            try {
              return await s.applySubagentStoreMounts({
                signal: e.signal,
                parentStoreId: this.options.resolveParentStoreId(t, r),
                childStoreId: t
              }), this.mountedChildIds.add(t), "ok";
            } catch (t) {
              return Eo.warn(e, "Subagent store-mount apply failed", {
                error: String(t)
              }), To(t, e.signal) ? "aborted" : "error";
            }
          })();
          this.applyByChildId.set(t, o);
          try {
            return await o;
          } finally {
            this.applyByChildId.delete(t);
          }
        }
        async clearAfterRun(e, t) {
          const r = this.activeRunsByChildId.get(t) ?? 0;
          if (r > 1) return void this.activeRunsByChildId.set(t, r - 1);
          if (this.activeRunsByChildId.delete(t), !this.mountedChildIds.delete(t)) return;
          const n = this.options.resolveMounter();
          if (void 0 !== n) try {
            await n.clearSubagentStoreMounts({
              childStoreId: t
            });
          } catch (t) {
            Eo.warn(e, "Subagent store-mount clear failed", {
              error: String(t)
            });
          }
        }
      }
      function To(e, t) {
        return t.aborted || e instanceof Error && ("AbortError" === e.name || "CancellationError" === e.name);
      }
      const Po = (0, s.h)("agent-host:subagent-spawn-metrics");
      class Ao {
        constructor(e, t) {
          this.metrics = e, this.getSurfaceKind = t, this.pending = new WeakMap();
        }
        async createOrResume(e, t, r, n) {
          const s = r ? xo.performance.now() : void 0,
            o = function (e) {
              if (e.resumeAgentId) return "resume";
              return e.forkAgentId ? "fork" : "create";
            }(t);
          let i = "ok";
          try {
            return await n();
          } catch (t) {
            throw i = Jo(t, e.signal), t;
          } finally {
            void 0 !== s && this.completeCreateOrResume(e, t, s, o, i);
          }
        }
        async run(e, t, r) {
          try {
            const n = await r(),
              s = this.pending.get(t);
            return "background" === n.status && !0 === s?.storeInheritanceStarted ? await s.settled : this.finish(e, t, function (e) {
              return "aborted" === e.status || "error" === e.status ? e.status : "ok";
            }(n)), n;
          } catch (r) {
            throw this.finish(e, t, Jo(r, e.signal)), r;
          }
        }
        async recordStoreInheritance(e, t, r) {
          const n = this.pending.get(t);
          void 0 !== n && (n.storeInheritanceStarted = !0);
          const s = xo.performance.now(),
            o = await r();
          return void 0 !== n && "ok" === o && this.record(e, {
            phase: "store_inherit",
            mode: n.mode,
            durationMs: xo.performance.now() - s,
            outcome: o
          }), this.finish(e, t, "ok"), o;
        }
        completeCreateOrResume(e, t, r, s, o) {
          if ("ok" === o && (0, n.UOG)(t.prompt)) {
            const e = Promise.withResolvers();
            this.pending.set(t, {
              startedAtMs: r,
              mode: s,
              settled: e.promise,
              settle: e.resolve,
              storeInheritanceStarted: !1
            });
          } else this.record(e, {
            phase: "total",
            mode: s,
            durationMs: xo.performance.now() - r,
            outcome: o
          });
        }
        finish(e, t, r) {
          const n = this.pending.get(t);
          void 0 !== n && (this.pending.delete(t), this.record(e, {
            phase: "total",
            mode: n.mode,
            durationMs: xo.performance.now() - n.startedAtMs,
            outcome: r
          }), n.settle());
        }
        record(e, t) {
          var r;
          if (void 0 !== this.metrics) try {
            this.metrics.distribution({
              stat: "composer.subagent.localSpawnMs",
              value: (r = t.durationMs, Number.isFinite(r) ? Math.round(Math.min(r, 18e5)) : 0),
              tags: {
                phase: t.phase,
                mode: t.mode,
                surface_kind: this.getSurfaceKind(),
                outcome: t.outcome,
                owner: "agent_host"
              }
            });
          } catch (t) {
            Po.warn(e, "Local subagent spawn metric emission failed", {
              error: String(t)
            });
          }
        }
      }
      function Jo(e, t) {
        return To(e, t) ? "aborted" : "error";
      }
      const Ro = (0, s.h)("agent-host:subagent-host-adapter");