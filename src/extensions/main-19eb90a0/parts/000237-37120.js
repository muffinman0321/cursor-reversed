37120(e, t, r) {
      "use strict";

      r.d(t, {
        S: () => h,
        X: () => m
      });
      var n,
        s,
        o,
        i,
        a,
        c,
        l = r(56151),
        u = r(17479),
        d = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        },
        p = function (e, t, r, n, s) {
          if ("m" === n) throw new TypeError("Private method is not writable");
          if ("a" === n && !s) throw new TypeError("Private accessor was defined without a setter");
          if ("function" == typeof t ? e !== t || !s : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
          return "a" === n ? s.call(e, r) : s ? s.value = r : t.set(e, r), r;
        };
      class m {
        constructor() {
          n.set(this, new l.eS()), s.set(this, new Set()), o.set(this, void 0), i.set(this, void 0);
        }
        beginAttempt(e) {
          e !== d(this, o, "f") && (void 0 !== d(this, o, "f") && d(this, s, "f").add(d(this, o, "f")), p(this, o, e, "f"), d(this, n, "f").dropHeld());
        }
        hold(e, t) {
          d(this, s, "f").has(e) || (d(this, n, "f").sink.book(t), void 0 !== d(this, i, "f") && d(this, n, "f").flushHeld(d(this, i, "f")));
        }
        flushHeld(e) {
          p(this, i, e, "f"), d(this, n, "f").flushHeld(e);
        }
      }
      n = new WeakMap(), s = new WeakMap(), o = new WeakMap(), i = new WeakMap();
      class h {
        constructor() {
          a.set(this, new Map()), c.set(this, new Map());
        }
        start(e, t) {
          d(this, c, "f").delete(e), d(this, a, "f").set(e, t);
        }
        end(e, t) {
          if (d(this, a, "f").get(e) === t) {
            d(this, a, "f").delete(e), d(this, c, "f").set(e, t);
            for (const e of d(this, c, "f").keys()) {
              if (d(this, c, "f").size <= h.ENDED_TURNS_KEPT) break;
              d(this, c, "f").delete(e);
            }
          }
        }
        lend(e) {
          return (t, r) => {
            const n = d(this, a, "f").get(t.originalRequestId) ?? d(this, c, "f").get(t.originalRequestId);
            if (void 0 === n) try {
              r();
            } catch (t) {
              e(`turn teardown not recorded: ${(0, u.g)(t)}`);
            } else n.hold(t.attemptRequestId, r);
          };
        }
      }
      a = new WeakMap(), c = new WeakMap(), h.ENDED_TURNS_KEPT = 64;
    },
    81888(e, t, r) {
      "use strict";

      r.d(t, {
        Wn: () => M,
        y: () => J
      });
      var n = r(78877),
        s = r(95226),
        o = r(61754),
        i = r(33002),
        a = r(37949),
        c = r(56151),
        l = r(56215),
        u = r(49273),
        d = r(17479),
        p = r(57618),
        m = r(59950),
        h = r(88405);
      const f = (0, a.h)("HarnessRoutingAdapter");
      function g(e) {
        return void 0 === e.standIn ? [e] : [e, e.standIn];
      }
      const y = "agent_host.module.fault",
        w = "agent_host.module.revert",
        v = "agent_host.module.rerun",
        _ = "The agent stopped because of an internal error. Try again.";
      function b(e) {
        return e < 3e5 ? "lt_5m" : e < 9e5 ? "lt_15m" : "ge_15m";
      }
      function S(e) {
        return new s.DN(_, {
          cause: e,
          displayInfo: {
            title: "Request Failed",
            detail: _,
            isRetryable: !0
          }
        });
      }
      const k = "agent_host.module.host_lost",
        I = "agent_host.module.turn",
        x = "agent_host.module.load",
        E = "agent_host.module.swap_ms",
        C = "agent_host.module.heap_mb",
        T = "agent_host.module.serve",
        P = "agent_host.module.write_failed",
        A = String(2);
      function J(e, t, r, n) {
        const s = "static" === e.source ? void 0 : e,
          i = s?.builtAt,
          a = void 0 !== i && /(?:Z|[+-]\d{2}:\d{2})$/.test(i) ? Date.parse(i) : Number.NaN;
        return {
          module_version: e.generation.slice(0, 12),
          module_channel: t ?? "unknown",
          serving: "installed" === e.source ? "module" : "static",
          harness_revision: A,
          ...(void 0 === n ? {} : {
            module_mode: n
          }),
          ...(0, o.CQ)(r),
          ...(void 0 !== s?.commit && /^[0-9a-f]{40}$/.test(s.commit) ? {
            module_commit: s.commit
          } : {}),
          ...(Number.isNaN(a) ? {} : {
            module_built: new Date(a).toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "-")
          })
        };
      }
      const R = J({
        generation: "static",
        source: "static"
      }, void 0, void 0);
      function B(e) {
        return Math.round(e / 1024 / 1024);
      }
      class M {
        constructor(e) {
          this.disposed = !1, this.recentTurns = new Map(), this.retriesOnFloor = new Map(), this.onRevert = e.onRevert, this.loader = e.loader, this.compose = e.compose, this.log = e.log, this.sink = (0, m.r)(e.metrics, e.log), this.logContext = e.logContext ?? i.q6, this.disposeShared = e.disposeShared, this.clock = e.clock ?? u.l, this.now = e.now ?? (() => performance.now()), this.stopCounting = [this.loader.onDidLoad(({
            module: e,
            channel: t,
            sequence: r,
            verdict: n,
            reason: s,
            when: o
          }) => this.sink.increment(x, {
            verdict: n,
            reason: s,
            when: o,
            ...J(e, t, r)
          })), this.loader.onDidServe(({
            module: e,
            channel: t,
            sequence: r,
            cause: n,
            when: s,
            refused: o,
            currentChangedAt: i
          }) => {
            const a = {
              cause: n,
              when: s,
              ...(void 0 === o ? {} : {
                verdict: o.verdict,
                reason: o.reason
              }),
              ...J(e, t, r)
            };
            this.sink.increment(T, a), void 0 !== i && this.sink.distribution("agent_host.module.pickup_delay_ms", Math.max(0, Math.round(Date.now() - i)), a);
          }), this.loader.onDidFailToWrite(({
            file: e,
            code: t,
            channel: r
          }) => this.sink.increment(P, {
            file: e,
            code: t,
            module_channel: r ?? "unknown"
          })), this.loader.onDidRevert(e => this.countLoaderRevert(e)), this.loader.onDidLoseHost(({
            generation: e,
            phase: t,
            channel: r,
            sequence: n
          }) => this.sink.increment(k, {
            phase: t,
            ...J({
              generation: e,
              source: "installed"
            }, r, n)
          }))];
        }
        countLoaderRevert({
          module: e,
          channel: t,
          sequence: r,
          trigger: n,
          fallback: s
        }) {
          this.log(`${e.label} (${(0, h.rw)(e.generation)}) ${"crash_loop" === n ? "kept killing extension hosts" : "was reverted by another window"}; serving ${(0, h.KC)(s)}`);
          const o = {
            error_class: "crash_loop" === n ? "host_lost" : "none",
            trigger: n,
            late_faults: "0",
            ...J(e, t, r)
          };
          this.sink.increment(w, o), this.warn(this.logContext(), "Agent host module reverted", {
            ...o,
            fallback_version: s.generation.slice(0, 12),
            fallback_serving: "installed" === s.source ? "module" : "static"
          }), this.tellOfRevert({
            label: e.label,
            version: e.generation.slice(0, 12),
            channel: t,
            fallback: {
              label: s.label,
              version: s.generation.slice(0, 12),
              builtIn: "installed" !== s.source
            },
            trigger: n
          });
          const i = this.slot;
          void 0 !== i && i.harness.info.generation === e.generation && (this.slot = void 0, this.retire(i));
        }
        activeHarness() {
          return (this.slot?.harness ?? this.loader.current()).info;
        }
        async run(e) {
          if (this.disposed) throw new Error("HarnessRoutingAdapter is disposed");
          const t = this.now();
          let r;
          try {
            const n = this.slotForTurn(this.pollSlot(t), e),
              s = this.takeRetryOnFloor(e, n);
            if (void 0 !== s) return void (await this.runOnFloor(e, e => `running the next turn of a conversation on ${e} after a late module fault on ${s.tags.module_version ?? "?"}`, {
              after: "late_fault",
              error_class: s.errorClass,
              ...s.tags
            }, {
              countsAsTurn: !0
            }));
            r = n.harness, this.sink.increment(I, this.tagsOf(n.harness)), await this.runOn(n, e);
          } catch (n) {
            if (!(n instanceof p.R2)) throw n;
            if ("installed" !== n.module.source || void 0 === r) throw S(n);
            if (!n.early) throw this.keepRetryOnFloor(e, {
              generation: n.module.generation,
              errorClass: n.errorClass,
              tags: this.tagsOf(r)
            }), S(n);
            e.conversationActionManager.reopen();
            const s = (0, h.KC)(n.module);
            await this.runOnFloor(e, e => `running the turn again on ${e} after an early module fault on ${s}`, {
              after: "early_fault",
              error_class: n.errorClass,
              ...this.tagsOf(r)
            }, {
              countsAsTurn: !1,
              waitingSince: t
            });
          }
        }
        async runOnFloor(e, t, {
          after: r,
          ...n
        }, {
          countsAsTurn: o,
          waitingSince: i
        }) {
          const a = {
              ...(void 0 === r ? {} : {
                after: r
              }),
              ...n
            },
            c = this.now(),
            l = this.composeSlot(this.loader.floor());
          this.measureSwap(l, {
            started: c,
            when: "rerun",
            from: "module"
          }), l.retired = !0, this.log(t((0, h.KC)(l.harness.info))), o && this.sink.increment(I, this.tagsOf(l.harness)), void 0 !== i && this.sink.distribution("agent_host.module.rerun_delay_ms", this.now() - i, n);
          try {
            await this.runOn(l, e);
          } catch (e) {
            const t = e instanceof s.cc ? "aborted" : "failed";
            throw this.sink.increment(v, {
              ...a,
              result: t
            }), e instanceof p.R2 ? S(e) : e;
          }
          this.sink.increment(v, {
            ...a,
            result: "ok"
          });
        }
        keepRetryOnFloor(e, t) {
          const r = e.runOptions.conversationId;
          if (void 0 !== r && "" !== r) {
            this.retriesOnFloor.delete(r), this.retriesOnFloor.set(r, t);
            for (const e of this.retriesOnFloor.keys()) {
              if (this.retriesOnFloor.size <= 64) break;
              this.retriesOnFloor.delete(e);
            }
          }
        }
        takeRetryOnFloor(e, t) {
          const r = e.runOptions.conversationId,
            n = void 0 === r ? void 0 : this.retriesOnFloor.get(r);
          if (void 0 === n || void 0 === r) return;
          this.retriesOnFloor.delete(r);
          const s = t.harness.info;
          return "installed" === s.source && s.generation === n.generation ? n : void 0;
        }
        pollSlot(e) {
          const t = this.loader.poll();
          return void 0 !== t.rejected && this.log(`pinned generation ${(0, h.rw)(t.rejected.generation)} rejected (${t.rejected.reason}); serving ${(0, h.KC)(t.active.info)}`), this.slotFor(t.active, e);
        }
        slotFor(e, t) {
          const r = this.slot;
          if (void 0 !== r && r.harness.harness === e.harness) return r;
          const n = this.composeSlot(e);
          this.loader.markComposed(n.harness.harness), this.slot = n;
          const s = this.composedOn;
          var o;
          return this.composedOn = e.info, void 0 !== r ? this.retire(r) : this.releaseUncomposed(n.harness.harness), this.measureSwap(n, {
            started: t,
            when: void 0 === s ? "start" : "turn",
            from: (o = s, void 0 === o ? "none" : "installed" === o.source ? "module" : "static")
          }), n;
        }
        measureSwap(e, {
          started: t,
          when: r,
          from: s
        }) {
          const o = Math.round(this.now() - t),
            i = this.tagsOf(e.harness);
          this.sink.distribution(E, o, {
            when: r,
            result: e.composeFailed ? "compose_failed" : "ok",
            from: s,
            ...i
          });
          const a = this.loader.serving().length;
          this.sink.distribution(C, B((0, n.getHeapStatistics)().used_heap_size), {
            live: a >= 3 ? "3+" : String(a),
            when: r,
            module_channel: i.module_channel ?? "unknown",
            serving: i.serving ?? "static"
          });
        }
        slotForTurn(e, t) {
          return "installed" !== e.harness.info.source || e.harness.capabilities.has(l.eN.seamRunOptions) || !(0, s.Xs)(t.runOptions) ? e : (void 0 === e.standIn && (e.standIn = this.composeSlot(this.loader.floor()), this.log(`serving child turns on ${(0, h.KC)(e.standIn.harness.info)}: ${(0, h.KC)(e.harness.info)} does not announce ${l.eN.seamRunOptions}`)), e.standIn);
        }
        composeSlot(e) {
          let t,
            r = !1;
          try {
            t = this.compose(e, t => {
              for (const r of t ?? []) {
                this.log(`module fault on ${(0, h.KC)(r.module)} after the turn completed: ${r.errorClass}: ${r.reason}`);
                const t = {
                  timing: "after_turn",
                  error_class: r.errorClass,
                  ...this.tagsOf(e)
                };
                this.sink.increment(y, t), this.warn(this.logContext(), "Agent host module fault", t);
              }
              this.countTurn(e.info.generation, {
                fault: !1,
                late: !1
              }), this.loader.markServed(e.info);
            }, t => {
              this.log(`turn on ${(0, h.KC)(e.info)} stopped after ${Math.round(t / 1e3)} s with only heartbeats crossing`), this.sink.increment("agent_host.module.quiet_stop", {
                quiet: b(t),
                ...this.tagsOf(e)
              });
            }), this.log(`composed managed-local adapter on ${(0, h.KC)(e.info)}`);
          } catch (n) {
            this.log(`composition on ${(0, h.KC)(e.info)} failed: ${(0, d.g)(n)}`), t = {
              run: () => Promise.reject(n),
              dispose: () => {}
            }, r = !0;
          }
          return {
            adapter: t,
            harness: e,
            composeFailed: r,
            inFlight: 0,
            retired: !1,
            disposed: !1
          };
        }
        releaseUncomposed(e) {
          for (const t of this.loader.releaseExcept(e)) this.log(`released generation ${(0, h.rw)(t)} loaded before this host composed it`);
        }
        retire(e) {
          for (const t of g(e)) this.log(`retiring ${(0, h.KC)(t.harness.info)}`), t.retired = !0, this.release(t);
        }
        async runOn(e, t) {
          e.inFlight += 1, this.log(`turn -> ${(0, h.KC)(e.harness.info)}, model=${t.runOptions.requestedModel?.modelId || t.modelDetails?.modelId || "?"}`), this.loader.turnStarted(e.harness.info);
          const r = (0, c.qt)(t);
          try {
            await e.adapter.run(r.options);
          } catch (n) {
            throw n instanceof p.R2 && this.countFault(n, e.harness, t.ctx, r.transportMode()), n;
          } finally {
            this.loader.turnSettled(e.harness.info), e.inFlight -= 1, e.retired && this.release(e);
          }
        }
        countTurn(e, t) {
          const r = [...(this.recentTurns.get(e) ?? []), t].slice(-5);
          return this.recentTurns.set(e, r), r;
        }
        countFault(e, t, r, n) {
          const {
              generation: s
            } = e.module,
            o = this.countTurn(s, {
              fault: !0,
              late: !e.early
            }),
            i = o.filter(e => e.fault),
            a = o.length - 1 - o.findLastIndex(e => !e.fault),
            c = e.early ? "early" : "late";
          this.log(`module fault on ${(0, h.KC)(e.module)}: ${e.errorClass}, ${c}, ${a} in a row, ${i.length} of the last ${o.length}: ${e.reason}`);
          const l = {
            timing: c,
            error_class: e.errorClass,
            transport_mode: n,
            ...this.tagsOf(t)
          };
          if (this.sink.increment(y, l), this.warn(r, "Agent host module fault", {
            ...l,
            in_a_row: a,
            in_window: i.length
          }), i.length < 3 || "installed" !== e.module.source) return;
          this.recentTurns.delete(s);
          const u = a >= 3,
            d = u ? `${a} module faults in a row` : `${i.length} module faults in its last ${o.length} turns`,
            p = u ? "in_a_row" : "window",
            m = this.loader.markIncompatible({
              generation: s,
              reason: `${d}, the last ${e.errorClass}: ${e.reason}`,
              revert: {
                label: e.module.label,
                trigger: p
              }
            });
          if (void 0 === m) return;
          this.log(`reverted ${(0, h.KC)(e.module)} for every window on this machine after ${d}; serving ${(0, h.KC)(m.info)}`);
          const f = {
            error_class: e.errorClass,
            trigger: p,
            late_faults: String(i.filter(e => e.late).length),
            ...this.tagsOf(t)
          };
          this.sink.increment(w, f), this.warn(r, "Agent host module reverted", {
            ...f,
            fallback_version: m.info.generation.slice(0, 12),
            fallback_serving: "installed" === m.info.source ? "module" : "static"
          }), this.tellOfRevert({
            label: e.module.label,
            version: s.slice(0, 12),
            channel: t.channel,
            fallback: {
              label: m.info.label,
              version: m.info.generation.slice(0, 12),
              builtIn: "installed" !== m.info.source
            },
            trigger: p
          });
          const g = this.slot;
          void 0 !== g && g.harness.info.generation === s && (this.slot = void 0, this.retire(g));
        }
        tellOfRevert(e) {
          try {
            this.onRevert?.(e);
          } catch (e) {
            this.log(`revert not told: ${(0, d.g)(e)}`);
          }
        }
        tagsOf(e) {
          return J(e.info, e.channel, e.sequence);
        }
        warn(e, t, r) {
          try {
            f.warn(e, t, r);
          } catch (e) {
            this.log(`"${t}" not logged: ${(0, d.g)(e)}`);
          }
        }
        release(e) {
          if (!(e.disposed || e.inFlight > 0)) try {
            this.disposeSlot(e), this.log(`released ${(0, h.KC)(e.harness.info)}; ${this.footprint()}`), this.logFootprintAfterGc(e.harness.info);
          } catch (t) {
            this.log(`dispose of ${(0, h.KC)(e.harness.info)} threw: ${(0, d.g)(t)}`);
          }
        }
        footprint() {
          const {
              heapUsed: e,
              rss: t
            } = process.memoryUsage(),
            r = this.loader.serving().length;
          return `heapUsed ${B(e)} MB, rss ${B(t)} MB, installed generations live: ${r}`;
        }
        logFootprintAfterGc(e) {
          const t = globalThis.gc;
          "function" == typeof t && this.clock.schedule(0, () => {
            try {
              t(), this.log(`after gc, ${(0, h.KC)(e)} released: ${this.footprint()}`);
            } catch (e) {
              this.log(`gc after release threw: ${(0, d.g)(e)}`);
            }
          });
        }
        disposeSlot(e) {
          e.disposed = !0;
          try {
            e.adapter.dispose();
          } finally {
            this.loader.current().harness !== e.harness.harness && this.loader.release(e.harness);
          }
        }
        dispose() {
          if (this.disposed) return;
          this.disposed = !0;
          for (const e of this.stopCounting) e();
          const e = this.slot;
          let t;
          this.slot = void 0;
          for (const r of void 0 === e ? [] : g(e)) if (!r.disposed) try {
            this.disposeSlot(r);
          } catch (e) {
            t ??= e;
          }
          try {
            this.disposeShared?.();
          } catch (e) {
            t ??= e;
          }
          if (void 0 !== t) throw t;
        }
      }
      r.d(t, ["Rf", 0, y, "ad", 0, T, "eE", 0, P, "hi", 0, C, "k5", 0, k, "kW", 0, E, "rd", 0, w, "yi", 0, R, "zk", 0, x]);
    },
    56215(e, t, r) {
      "use strict";

      const n = {
          managedLocalRun: "managed-local-run",
          seamRunOptions: "seam-run-options"
        },
        s = [n.managedLocalRun],
        o = ["debug", "info", "warn", "error"];
      r.d(t, ["eN", 0, n, "g3", 0, o, "mj", 0, "x-agent-harness-failure", "us", 0, s]);
    },
    49273(e, t, r) {
      "use strict";

      r.d(t, {
        H: () => o
      });
      var n = r(33002);
      const s = {
        schedule(e, t) {
          const [r, s] = (0, n.q6)().withTimeoutAndCancel(e);
          let o = !1;
          return r.signal.addEventListener("abort", () => {
            o || t();
          }, {
            once: !0
          }), {
            dispose() {
              o = !0, s();
            }
          };
        }
      };
      function o(e, t, r) {
        let n,
          s = !1;
        const o = () => {
          n = e.schedule(t, () => {
            r().then(() => {
              s || o();
            }, () => {
              s = !0;
            });
          });
        };
        return o(), {
          dispose() {
            s = !0, n?.dispose();
          }
        };
      }
      r.d(t, ["l", 0, s]);
    },
    70656(e, t, r) {
      "use strict";

      r.d(t, {
        _: () => s
      });
      var n = r(14254);
      function s(e, t) {
        const r = `[${(0, n.s)(t)}]`;
        return e === r ? "" : e.startsWith(`${r} `) ? e.slice(r.length + 1) : e;
      }
    },
    14507(e, t, r) {
      "use strict";

      function n(e) {
        if (e instanceof Error && "code" in e) return "string" == typeof e.code ? e.code : void 0;
      }
      function s(e, t) {
        return n(e) === t;
      }
      r.d(t, {
        U: () => n,
        _: () => s
      });
    },
    17479(e, t, r) {
      "use strict";

      function n(e) {
        return e instanceof Error ? e.message : String(e);
      }
      r.d(t, {
        g: () => n
      });
    },
    28967(e, t, r) {
      "use strict";

      r.d(t, {
        Q$: () => o,
        pg: () => d,
        d3: () => l,
        _r: () => i,
        Mt: () => p,
        kx: () => u
      });
      var n = r(73024),
        s = r(98995);
      const o = JSON.parse('{"xh":["@anysphere/tree-chunk-napi","@napi-rs/canvas","tree-sitter","tree-sitter-bash"]}').xh;
      function i(e) {
        return Object.assign(new Error(e), {
          code: "MODULE_NOT_FOUND"
        });
      }
      function a(e) {
        const t = e.split("/");
        return e.startsWith("@") ? t.slice(0, 2).join("/") : t[0];
      }
      function c(e) {
        return "" !== e && "." !== e && ".." !== e && !/[\\\u0000-\u001f\u007f]/.test(e);
      }
      function l(e, t = o) {
        const r = a(e);
        if (!t.includes(r)) return !1;
        const n = e.slice(r.length);
        return "" === n || n.startsWith("/") && n.slice(1).split("/").every(c);
      }
      function u(e) {
        return `agent-harness:host-natives:${n.realpathSync(e)}`;
      }
      function d(e, t) {
        const r = a(t),
          n = Object.hasOwn(e, r) ? e[r] : void 0;
        if (void 0 === n) throw i(`agent harness: this host does not serve native "${r}"`);
        return t === r ? n : (0, s.createRequire)(n).resolve(t);
      }
      function p(e, {
        provided: t = o
      } = {}) {
        return e.filter(e => !l(e, t));
      }
    },
    36781(e, t, r) {
      "use strict";

      r.d(t, {
        d: () => o
      });
      var n = r(81958);
      const s = n.g1(n.L5());
      function o(e) {
        let t;
        try {
          t = JSON.parse(e);
        } catch {
          return;
        }
        const r = s.safeParse(t);
        return r.success ? r.data : void 0;
      }
    },
    84990(e, t, r) {
      "use strict";

      r.d(t, {
        K1: () => F,
        Oj: () => b,
        P9: () => U,
        Sh: () => y,
        VW: () => _,
        WI: () => D,
        fg: () => w,
        k_: () => O,
        sr: () => $,
        wF: () => q,
        xL: () => L
      });
      var n = r(77598),
        s = r(73024),
        o = r(76760),
        i = r(81958),
        a = r(82590),
        c = r(56215),
        l = r(17479),
        u = r(28967);
      const d = "manifest.json",
        p = {
          manifestBytes: 1048576,
          files: 1024,
          fileBytes: 536870912,
          name: 255,
          label: 200,
          commit: 128,
          builtAt: 64,
          mainVersion: 64,
          kind: 32,
          list: 256,
          capability: 64,
          packDepth: 8,
          packBytes: 65536,
          requiredRevision: 1e6
        },
        m = /[\u0000-\u001f\u007f]/,
        h = /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i,
        f = /[<>:"|?*]/;
      const g = /\.(?:node|dylib|dll)$|\.so(?:\.\d+)*$/i;
      class y extends Error {
        constructor(e, t) {
          super(e), this.check = t, this.name = "ManifestError";
        }
      }
      function w(e) {
        return n.createHash("sha256").update(e).digest("hex");
      }
      const v = /^(\d{1,9})\.(\d{1,9})\.(\d{1,9})(?:-pre\.(\d{1,9})(?:\.patch\.(\d{1,9}))?)?$/;
      function _(e) {
        const t = v.exec(e);
        if (null === t) return;
        const [, r, n, s, o, i] = t;
        return {
          major: Number(r),
          minor: Number(n),
          patch: Number(s),
          pre: void 0 === o ? void 0 : [Number(o), Number(i ?? 0)]
        };
      }
      function b(e, t) {
        const r = e.major - t.major || e.minor - t.minor || e.patch - t.patch;
        return 0 !== r ? r : void 0 === e.pre || void 0 === t.pre ? (void 0 === e.pre ? 1 : 0) - (void 0 === t.pre ? 1 : 0) : e.pre[0] - t.pre[0] || e.pre[1] - t.pre[1];
      }
      function S(e) {
        return _(e.startsWith(">=") ? e.slice(2) : e);
      }
      const k = i.Yj().regex(/^[0-9a-f]{64}$/, "expected a sha256 hex digest"),
        I = i.Yj().min(1),
        x = e => I.max(e).refine(e => !m.test(e), {
          message: "contains a control character"
        }),
        E = i.Yj().refine((function (e) {
          return e.length > 0 && e.length <= p.name && !m.test(e) && !e.includes("/") && !e.includes("\\") && "." !== e && ".." !== e && "__proto__" !== e && e !== d && !function (e) {
            return h.test(e) || f.test(e) || e.endsWith(".") || e.endsWith(" ");
          }(e);
        }), {
          message: "is not a plain name"
        }),
        C = E.refine(e => !function (e) {
          return g.test(e);
        }(e), {
          message: "is a native binary; a generation carries code only"
        }),
        T = i.Yj().max(p.name).regex(/^(@[a-z0-9~-][a-z0-9._~-]*\/)?[a-z0-9~-][a-z0-9._~-]*$/, "is not a package name"),
        P = i.Yj().max(p.capability).regex(/^[a-z0-9][a-z0-9-]*$/, "is not a capability name"),
        A = e => i.YO(e).max(p.list),
        J = (e, t) => {
          if (void 0 === e) return;
          if (function (e, t) {
            let r = 0,
              n = [e];
            for (; n.length > 0 && r < t + 1;) {
              r += 1;
              const e = [];
              for (const t of n) if (Array.isArray(t)) for (const r of t) e.push(r);else if ("object" == typeof t && null !== t) for (const r of Object.values(t)) e.push(r);
              n = e;
            }
            return r;
          }(e, p.packDepth) > p.packDepth) return void t.addIssue({
            code: a.eq.custom,
            message: `nests deeper than ${p.packDepth} levels`
          });
          const r = JSON.stringify(e);
          (void 0 === r || r.length > p.packBytes) && t.addIssue({
            code: a.eq.custom,
            message: `serializes to more than ${p.packBytes} bytes`
          });
        },
        R = i.L5().superRefine(J),
        B = i.Ik({
          algorithm: i.Yj()
        }).passthrough().superRefine(J),
        M = i.Ik({
          schema: i.eu(1),
          generation: k,
          label: x(p.label),
          commit: x(p.commit),
          builtAt: x(p.builtAt),
          entry: E,
          workers: A(C),
          natives: A(T),
          requiredRevision: i.ai().int().min(0).max(p.requiredRevision),
          capabilities: A(P),
          engines: i.Ik({
            cursor: i.Yj().refine(e => void 0 !== S(e), {
              message: "is not >=X.Y.Z, >=X.Y.Z-pre.N or >=X.Y.Z-pre.N.patch.M"
            })
          }).optional(),
          files: i.g1(C, i.Ik({
            bytes: i.ai().int().min(0).max(p.fileBytes),
            sha256: k
          })).refine(e => Object.keys(e).length <= p.files, {
            message: `lists more than ${p.files} files`
          }),
          mainVersion: i.Yj().max(p.mainVersion).refine(e => void 0 !== _(e), {
            message: "is not X.Y.Z, X.Y.Z-pre.N or X.Y.Z-pre.N.patch.M"
          }).optional(),
          kind: x(p.kind).optional(),
          pack: R.optional(),
          signature: B.optional()
        }).superRefine((e, t) => {
          Object.hasOwn(e.files, e.entry) || t.addIssue({
            code: a.eq.custom,
            path: ["entry"],
            message: `entry ${e.entry} is not in files`
          }), e.workers.forEach((r, n) => {
            Object.hasOwn(e.files, r) || t.addIssue({
              code: a.eq.custom,
              path: ["workers", n],
              message: `worker ${r} is not in files`
            });
          });
        });
      function q(e) {
        return e.map(e => 0 === e.path.length ? e.message : `${e.path.join(".")}: ${e.message}`).join("; ");
      }
      function O(e, t) {
        const r = "string" == typeof e ? Buffer.byteLength(e, "utf8") : e.byteLength;
        if (r > p.manifestBytes) throw new y(`${t}: ${r} bytes, more than the ${p.manifestBytes} a manifest may have`, "schema");
        let n;
        try {
          n = JSON.parse("string" == typeof e ? e : Buffer.from(e).toString("utf8"));
        } catch (e) {
          throw new y(`${t}: not JSON: ${(0, l.g)(e)}`, "schema");
        }
        return function (e, t) {
          const r = M.safeParse(e);
          if (!r.success) throw new y(`${t}: ${q(r.error.issues)}`, "schema");
          return r.data;
        }(n, t);
      }
      function D(e) {
        const t = o.join(e, d);
        let r;
        try {
          r = N(t, p.manifestBytes);
        } catch (e) {
          throw new y(`unreadable ${t}: ${(0, l.g)(e)}`, "schema");
        }
        return O(r, t);
      }
      function N(e, t) {
        const r = o.basename(e);
        if (!s.lstatSync(e).isFile()) throw new y(`${r}: is not a regular file`, "files");
        const n = s.openSync(e, "r");
        try {
          const e = s.fstatSync(n);
          if (!e.isFile()) throw new y(`${r}: is not a regular file`, "files");
          if (e.size > t) throw new y(`${r}: ${e.size} bytes on disk, more than the ${t} allowed`, "files");
          return s.readFileSync(n);
        } finally {
          s.closeSync(n);
        }
      }
      function U(e) {
        if (2 !== e.requiredRevision) throw new y(`built against interface revision ${e.requiredRevision}; this host requires 2`, "revision");
        const t = c.us.filter(t => !e.capabilities.includes(t));
        if (t.length > 0) throw new y(`lacks required capabilities: ${t.join(", ")}`, "capabilities");
        const r = (0, u.Mt)(e.natives);
        if (r.length > 0) throw new y(`requires natives this host does not provide: ${r.join(", ")}`, "natives");
      }
      function F({
        candidateBuiltAt: e,
        floorBuiltAt: t
      }) {
        const r = void 0 === t ? Number.NaN : Date.parse(t);
        if (Number.isNaN(r)) return;
        const n = Date.parse(e);
        return Number.isNaN(n) ? `builtAt ${JSON.stringify(e)} is not a date, so it cannot be ordered against the floor built ${t}` : n < r ? `built ${e}, before the floor built ${t}; never below the floor` : void 0;
      }
      function $(e, t) {
        const r = function ({
          range: e,
          clientVersion: t
        }) {
          const r = void 0 === e ? void 0 : S(e),
            n = void 0 === t ? void 0 : _(t);
          if (!(void 0 === r || void 0 === n || b(n, r) >= 0)) return `engines.cursor is ${e}; this client is ${t}`;
        }({
          range: e.engines?.cursor,
          clientVersion: t
        });
        if (void 0 !== r) throw new y(r, "client");
      }
      function L(e, t) {
        const r = function (e) {
          const t = n.createHash("sha256");
          for (const r of Object.keys(e).sort()) t.update(`${r}\n${e[r].sha256}\n`);
          return t.digest("hex");
        }(t.files);
        if (t.generation !== r) throw new y(`generation ${t.generation.slice(0, 12)} does not match its files (${r.slice(0, 12)})`, "hash");
        for (const [r, n] of Object.entries(t.files)) {
          let t;
          try {
            t = N(o.join(e, r), n.bytes);
          } catch (e) {
            if (e instanceof y) throw e;
            throw new y(`${r}: ${(0, l.g)(e)}`, "files");
          }
          if (t.length !== n.bytes) throw new y(`${r}: ${t.length} bytes on disk, manifest says ${n.bytes}`, "files");
          const s = w(t);
          if (s !== n.sha256) throw new y(`${r}: sha256 ${s.slice(0, 12)} on disk, manifest says ${n.sha256.slice(0, 12)}`, "files");
        }
      }
      r.d(t, ["T1", 0, p, "h1", 0, d]);
    },
    67963(e, t, r) {
      "use strict";

      r.d(t, ["k", 0, 4294967295]);
    }