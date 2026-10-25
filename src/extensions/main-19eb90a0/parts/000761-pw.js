class pw {
      constructor(e) {
        this.options = e, this.leaseSkipLogged = !1, this.pendingCheckpointSessions = new Set(), this.queuedResolvers = [], this.failureStateBySession = new Map(), this.disposed = !1, this.now = e.now ?? Date.now, this.setTimer = e.setTimeout ?? ((e, t) => setTimeout(e, t)), this.clearTimer = e.clearTimeout ?? (e => clearTimeout(e)), this.activationDelayMs = e.activationDelayMs ?? 15e3, this.intervalMs = e.intervalMs ?? 6e5, this.checkpointDebounceMs = e.checkpointDebounceMs ?? 6e4;
      }
      start() {
        this.disposed || void 0 !== this.periodicTimer || (this.periodicTimer = this.setTimer(() => {
          this.runGated("activation", this.options.periodicSessionIds), this.schedulePeriodic();
        }, this.activationDelayMs));
      }
      noteCheckpoint(e) {
        this.disposed || (this.pendingCheckpointSessions.add(e), void 0 !== this.checkpointTimer && this.clearTimer(this.checkpointTimer), this.checkpointTimer = this.setTimer(() => {
          this.checkpointTimer = void 0;
          const e = [...this.pendingCheckpointSessions].sort();
          this.pendingCheckpointSessions.clear(), this.run({
            trigger: "checkpoint",
            sessionIds: e
          });
        }, this.checkpointDebounceMs));
      }
      run(e) {
        return this.runGated(e.trigger, () => e.sessionIds);
      }
      runGated(e, t) {
        return this.disposed ? Promise.resolve() : "checkpoint" === e || this.canCompare(!0) ? this.runCovered({
          trigger: e,
          sessionIds: t()
        }) : (this.dropCatalogLease(), Promise.resolve());
      }
      runCovered(e) {
        return "checkpoint" === e.trigger || this.holdsCatalogLease() ? void 0 !== this.running ? (this.queued = void 0 === this.queued ? e : function (e, t) {
          if ("checkpoint" === e.trigger && "checkpoint" !== t.trigger) return e;
          if ("checkpoint" === t.trigger && "checkpoint" !== e.trigger) return t;
          const r = void 0 === e.sessionIds || void 0 === t.sessionIds ? void 0 : [...new Set([...e.sessionIds, ...t.sessionIds])].sort();
          return {
            trigger: e.trigger,
            sessionIds: r
          };
        }(this.queued, e), new Promise(e => {
          this.queuedResolvers.push(e);
        })) : (this.runningTrigger = e.trigger, this.running = this.runOne(e).finally(() => {
          this.running = void 0, this.runningTrigger = void 0;
          const e = this.queued,
            t = this.queuedResolvers;
          if (this.queued = void 0, this.queuedResolvers = [], void 0 !== e) this.run(e).finally(() => {
            for (const e of t) e();
          });else for (const e of t) e();
        }), this.running) : Promise.resolve();
      }
      dispose() {
        this.disposed = !0, void 0 !== this.periodicTimer && this.clearTimer(this.periodicTimer), void 0 !== this.checkpointTimer && this.clearTimer(this.checkpointTimer), this.dropCatalogLease(), this.pendingCheckpointSessions.clear(), this.failureStateBySession.clear(), this.queued = void 0;
        for (const e of this.queuedResolvers) e();
        this.queuedResolvers = [];
      }
      holdsCatalogLease() {
        const e = this.options.catalogLease;
        if (void 0 === e) return !0;
        let t;
        try {
          t = e.acquire();
        } catch (e) {
          return this.bestEffortSink(() => this.options.sinks.log.warn(`[hostStorage] catalog compare lease unavailable; skipping this catalog run: ${e instanceof Error ? e.message : String(e)}`), "interval"), !1;
        }
        if (!t) {
          let t;
          try {
            t = e.holderPid();
          } catch (e) {
            this.bestEffortSink(() => this.options.sinks.log.error("[hostStorage] catalog compare lease holder could not be read", e), "interval");
          }
          return void 0 !== this.heartbeatTimer && (this.clearTimer(this.heartbeatTimer), this.heartbeatTimer = void 0), this.releaseCatalogLease(e), this.leaseSkipLogged || (this.leaseSkipLogged = !0, this.bestEffortSink(() => this.options.sinks.log.info(`[hostStorage] catalog compares run in another window (pid ${t ?? "?"}); this host compares only the sessions it checkpoints`), "interval")), !1;
        }
        if (this.leaseSkipLogged = !1, void 0 === this.heartbeatTimer) {
          const t = () => {
            this.heartbeatTimer = this.setTimer(() => {
              if (this.heartbeatTimer = void 0, !this.canCompare(!1)) {
                const e = void 0 !== this.running && "checkpoint" !== this.runningTrigger;
                if (this.dropCatalogLease(), !e) return;
              }
              let r;
              try {
                r = e.acquire();
              } catch (e) {
                this.bestEffortSink(() => this.options.sinks.log.warn(`[hostStorage] catalog compare lease heartbeat failed; retaining ownership until stale: ${e instanceof Error ? e.message : String(e)}`), "interval");
              }
              !1 === r && this.releaseCatalogLease(e), !1 === r || this.disposed && (void 0 === this.running || "checkpoint" === this.runningTrigger) || t();
            }, e.heartbeatIntervalMs());
          };
          t();
        }
        return !0;
      }
      releaseCatalogLease(e) {
        this.options.onCatalogLeaseLost?.();
        try {
          e.release();
        } catch (e) {
          this.bestEffortSink(() => this.options.sinks.log.error("[hostStorage] catalog compare lease could not be released", e), "interval");
        }
      }
      schedulePeriodic() {
        this.disposed || (this.periodicTimer = this.setTimer(() => {
          this.runGated("interval", this.options.periodicSessionIds), this.schedulePeriodic();
        }, this.intervalMs));
      }
      canCompare(e) {
        return !this.disposed && this.options.shouldCompare(e);
      }
      dropCatalogLease() {
        if (void 0 !== this.running && "checkpoint" !== this.runningTrigger) return void this.running.finally(() => {
          this.canCompare(!1) || this.dropCatalogLease();
        });
        void 0 !== this.heartbeatTimer && (this.clearTimer(this.heartbeatTimer), this.heartbeatTimer = void 0);
        const e = this.options.catalogLease;
        void 0 !== e && this.releaseCatalogLease(e);
      }
      async runOne(e) {
        const {
            sinks: t
          } = this.options,
          r = this.now();
        let n;
        try {
          n = await this.options.runCompare(e);
        } catch (r) {
          return void this.bestEffortSink(() => t.log.error(`[hostStorage] compare (${e.trigger}) could not run`, r), e.trigger);
        }
        if (this.disposed) return;
        const s = Math.max(0, this.now() - r);
        this.bestEffortSink(() => {
          t.log.info(`[hostStorage] compare (${e.trigger}, ${n.sessions.length} session(s), ${s} ms)\n${this.options.formatSummary(n)}`);
        }, e.trigger);
        const o = this.options.currentEnablementSource ?? "sticky",
          i = {
            trigger: e.trigger,
            current_enablement_source: o
          };
        for (const r of dw) this.bestEffortSink(() => {
          t.metric(`${uw}.${r}`, n.counts[r], i);
        }, e.trigger);
        this.bestEffortSink(() => {
          t.metric(`${uw}.full_checks`, n.fullCheckSessions, i);
        }, e.trigger);
        const a = "interval" === e.trigger ? [["unchanged_skips", n.cachedPassSessions], ["rotation_checks", n.rotationCheckSessions], ["cache_entries", n.cacheEntries], ["cache_prunes", n.cachePrunes]] : [];
        for (const [r, n] of a) this.bestEffortSink(() => {
          t.metric(`${uw}.${r}`, n, i);
        }, e.trigger);
        if (this.bestEffortSink(() => {
          t.metric(`${uw}.duration_ms`, s, i);
        }, e.trigger), "checkpoint" !== e.trigger) {
          const r = n.counts.pass + n.counts.lag + n.counts.warn + n.counts.fail;
          for (const [s, o] of [["eligible_hosts", 1], ["eligible_stores", n.hostSessionCount], ["terminally_compared_stores", r]]) this.bestEffortSink(() => t.metric(`${uw}.coverage.${s}`, o, i), e.trigger);
        }
        const c = this.diagnosticsAllowed(),
          l = this.evictFailureState();
        c && l > 0 && this.emitOmitted("dedupe_evicted", l, e.trigger);
        const u = this.newOrChangedFailures(n, c, e.trigger),
          d = this.evictFailureState();
        c && d > 0 && this.emitOmitted("dedupe_evicted", d, e.trigger), c && this.emitFailureMetrics(n, e.trigger);
        const p = u.slice(0, 10);
        if (0 === p.length) return;
        if (!c) {
          let r = !1;
          return this.bestEffortSink(() => {
            t.fault({
              trigger: e.trigger,
              currentEnablementSource: o,
              counts: n.counts
            }), r = !0;
          }, e.trigger), void (r && this.markFailuresEmitted(p, !1));
        }
        const m = function (e) {
            const t = new Map();
            for (const r of e) {
              const e = mw(r.attribution),
                n = t.get(e);
              void 0 === n ? t.set(e, [r]) : n.push(r);
            }
            return [...t.entries()].map(([e, t]) => ({
              shapeFingerprintV2: e,
              failures: t
            }));
          }(p),
          h = m.slice(0, 4),
          f = m.slice(4).reduce((e, t) => e + t.failures.length, 0);
        f > 0 && this.emitOmitted("event_cap", f, e.trigger);
        for (const r of h) {
          const s = r.failures.slice(0, 3).map(hw),
            i = r.failures.length - s.length;
          i > 0 && this.emitOmitted("sample_cap", i, e.trigger);
          const a = r.failures[0].attribution;
          let c = !1;
          this.bestEffortSink(() => {
            t.fault({
              trigger: e.trigger,
              currentEnablementSource: o,
              counts: n.counts,
              diagnostic: {
                version: "v2",
                shapeFingerprintV2: r.shapeFingerprintV2,
                primaryCause: a.primaryCause,
                writerReason: a.writerReason,
                writerOwnership: fw(r.failures.map(e => e.attribution.writerOwnership)),
                writerMatch: a.writerMatch,
                divergentSide: a.divergentSide,
                changedField: a.changedField,
                hostOrigin: fw(r.failures.map(e => e.attribution.hostOrigin)),
                affectedCount: r.failures.length,
                selectedCount: p.length,
                pendingCount: u.length,
                clusterCap: 4,
                sampleCap: 3,
                samples: s
              }
            }), c = !0;
          }, e.trigger), c && this.markFailuresEmitted(r.failures, !0);
        }
      }
      newOrChangedFailures(e, t, r) {
        const n = new Map();
        for (const s of e.sessions) {
          if ("fail" !== s.verdict) {
            if ("busy" !== s.verdict) {
              const e = this.failureStateBySession.get(s.sessionId);
              t && void 0 !== e?.emittedSignature && this.bestEffortSink(() => this.options.sinks.metric(`${uw}.recovered`, 1, {
                trigger: r,
                previous_primary_cause: e.primaryCause,
                current_enablement_source: this.options.currentEnablementSource ?? "sticky"
              }), r), this.failureStateBySession.delete(s.sessionId);
            }
            continue;
          }
          const e = rw(s),
            o = ww(s, yw(s));
          let i = this.failureStateBySession.get(s.sessionId);
          void 0 === i && (i = {
            emittedSignature: void 0,
            diagnosticsEmitted: !1,
            primaryCause: e.primaryCause,
            lastSeenAtMs: this.now()
          }, this.failureStateBySession.set(s.sessionId, i)), i.primaryCause = e.primaryCause, i.lastSeenAtMs = this.now(), (i.emittedSignature !== o || t && !i.diagnosticsEmitted) && n.set(s.sessionId, {
            sessionId: s.sessionId,
            signature: o,
            attribution: e
          });
        }
        const s = [];
        for (const e of this.failureStateBySession.keys()) {
          const t = n.get(e);
          void 0 !== t && s.push(t);
        }
        return s;
      }
      diagnosticsAllowed() {
        try {
          return this.options.allowDiagnosticExport?.() ?? !0;
        } catch {
          return !1;
        }
      }
      evictFailureState() {
        const e = this.now() - 864e5;
        let t = 0;
        for (const [r, n] of this.failureStateBySession) n.lastSeenAtMs < e && (this.failureStateBySession.delete(r), t++);
        for (; this.failureStateBySession.size > 512;) {
          const e = this.failureStateBySession.keys().next().value;
          if (void 0 === e) break;
          this.failureStateBySession.delete(e), t++;
        }
        return t;
      }
      markFailuresEmitted(e, t) {
        for (const r of e) {
          const e = this.failureStateBySession.get(r.sessionId);
          if (void 0 === e) continue;
          const n = e.emittedSignature !== r.signature;
          e.emittedSignature = r.signature, e.diagnosticsEmitted = n ? t : e.diagnosticsEmitted || t, this.failureStateBySession.delete(r.sessionId), this.failureStateBySession.set(r.sessionId, e);
        }
      }
      emitFailureMetrics(e, t) {
        const r = new Map(),
          n = new Map();
        let s = 0,
          o = 0;
        for (const i of e.sessions) {
          if ("fail" !== i.verdict) continue;
          const e = rw(i);
          gw(r, {
            trigger: t,
            primary_cause: e.primaryCause,
            writer_reason: e.writerReason,
            writer_match: e.writerMatch,
            writer_ownership: e.writerOwnership,
            current_enablement_source: this.options.currentEnablementSource ?? "sticky"
          }), gw(n, {
            primary_failure_kind: e.primaryFailureKind,
            changed_field: e.changedField,
            divergent_side: e.divergentSide,
            host_origin: e.hostOrigin
          }), "unavailable" === e.writerMatch && s++, o += e.writersOmitted;
        }
        for (const e of r.values()) this.bestEffortSink(() => this.options.sinks.metric(`${uw}.failure_cause`, e.count, e.tags), t);
        for (const e of n.values()) this.bestEffortSink(() => this.options.sinks.metric(`${uw}.failure_shape`, e.count, e.tags), t);
        s > 0 && this.emitOmitted("journal_unavailable", s, t), o > 0 && this.emitOmitted("writer_overflow", o, t);
      }
      emitOmitted(e, t, r) {
        this.bestEffortSink(() => this.options.sinks.metric(`${uw}.diagnostic_omitted`, t, {
          stage: e,
          current_enablement_source: this.options.currentEnablementSource ?? "sticky"
        }), r);
      }
      bestEffortSink(e, t) {
        try {
          e();
        } catch (e) {
          try {
            this.options.sinks.log.error(`[hostStorage] compare (${t}) sink failed`, e);
          } catch (t) {
            e instanceof Error && e.name, t instanceof Error && t.name;
          }
        }
      }
    }
    function mw(e) {
      const t = JSON.stringify({
        primaryFailureKind: e.primaryFailureKind,
        primaryCause: e.primaryCause,
        writerReason: e.writerReason,
        writerMatch: e.writerMatch,
        divergentSide: e.divergentSide,
        changedField: e.changedField
      });
      return (0, Or.createHash)("sha256").update(t).digest("hex");
    }
    function hw(e) {
      const t = e.attribution,
        r = t.changedFields[0];
      return {
        primaryKind: t.primaryFailureKind,
        rootKind: t.rootKind,
        changedField: t.changedField,
        direction: r?.direction ?? "none",
        hostCountBucket: r?.hostCountBucket ?? "0",
        rendererCountBucket: r?.rendererCountBucket ?? "0",
        turnDelta: t.turnDelta,
        pieceBucket: t.pieceBucket,
        closureBucket: t.closureBucket,
        writerField: t.writerFields[0] ?? "none"
      };
    }
    function fw(e) {
      return 1 === new Set(e).size ? e[0] : "mixed";
    }
    function gw(e, t) {
      const r = JSON.stringify(Object.entries(t).sort(([e], [t]) => e.localeCompare(t))),
        n = e.get(r);
      void 0 === n ? e.set(r, {
        tags: t,
        count: 1
      }) : n.count++;
    }
    function yw(e) {
      const t = [];
      if (e.byteMismatches.length > 0 && t.push("piece-bytes"), e.hostReachableMissingInRenderer.length > 0 && t.push("renderer-missing-piece"), e.rendererReachableMissingInHost.length > 0 && t.push("host-missing-piece"), e.hostClosureFailures.length > 0 && t.push("host-closure"), "durable" === e.rootDifference?.kind) {
        const r = e.rootDifference.fields.map(e => e.field).sort().join(",");
        t.push(`root-${e.rootDifference.kind}:${r}`);
      }
      return 0 === t.length && t.push("host-root-or-transcript"), t.sort().join("+");
    }
    function ww(e, t) {
      const r = JSON.stringify({
        taxonomy: t,
        hostRootBlobIdHex: e.hostRootBlobIdHex,
        rendererRootBlobIdHex: e.rendererRootBlobIdHex,
        byteMismatches: [...e.byteMismatches].sort(),
        hostReachableMissingInRenderer: [...e.hostReachableMissingInRenderer].sort(),
        rendererReachableMissingInHost: [...e.rendererReachableMissingInHost].sort(),
        hostClosureFailures: e.hostClosureFailures.map(e => `${e.kind}:${e.blobIdHex}`).sort(),
        rendererClosureFailures: e.rendererClosureFailures.map(e => `${e.kind}:${e.blobIdHex}`).sort(),
        reasonHash: vw(e.reasons),
        hostClosureDetailHash: vw(e.hostClosureFailures.map(e => e.detail ?? "")),
        rendererClosureDetailHash: vw(e.rendererClosureFailures.map(e => e.detail ?? "")),
        hostTurns: e.host.turns,
        rendererTurns: e.renderer.turns
      });
      return (0, Or.createHash)("sha256").update(r).digest("hex");
    }
    function vw(e) {
      const t = (0, Or.createHash)("sha256");
      for (const r of e) t.update(String(Buffer.byteLength(r))), t.update(":"), t.update(r);
      return t.digest("hex");
    }
    function _w(e, t) {
      if (void 0 === t) return {};
      const r = `sample${e}`;
      return {
        [`${r}PrimaryKind`]: t.primaryKind,
        [`${r}RootKind`]: t.rootKind,
        [`${r}ChangedField`]: t.changedField,
        [`${r}Direction`]: t.direction,
        [`${r}HostCountBucket`]: t.hostCountBucket,
        [`${r}RendererCountBucket`]: t.rendererCountBucket,
        [`${r}TurnDelta`]: t.turnDelta,
        [`${r}PieceBucket`]: t.pieceBucket,
        [`${r}ClosureBucket`]: t.closureBucket,
        [`${r}WriterField`]: t.writerField
      };
    }
    const bw = 25;
    function Sw(e) {
      const {
          registry: t,
          storageRoot: r
        } = e,
        n = function (e) {
          return Fr().join(Fr().dirname(e), "state.vscdb");
        }(r),
        s = new Fy({
          intervalMs: 6e5
        });
      let o = new Map();
      const i = new pw({
        shouldCompare: e.shouldCompare,
        runCompare: e => {
          const t = function (e) {
            if ("interval" === e.trigger && void 0 !== e.sessionIds) return e.cache.retainScope(new Set(e.sessionIds)), {
              cache: e.cache,
              catalogIdentities: e.catalogIdentities
            };
          }({
            trigger: e.trigger,
            sessionIds: e.sessionIds,
            cache: s,
            catalogIdentities: o
          });
          return Xy({
            stateDbPath: n,
            storageRoot: r,
            sessionIds: e.sessionIds,
            scheduler: Py({
              maxSliceMs: 4,
              now: () => performance.now(),
              yieldControl: () => new Promise(e => setImmediate(e))
            }),
            ...(void 0 === t ? {} : {
              passCache: t
            })
          });
        },
        catalogLease: new lw((0, Ur.join)(r, cw), process.pid, Date.now),
        onCatalogLeaseLost: () => {
          s.clear();
        },
        formatSummary: qy,
        periodicSessionIds: () => {
          const e = function (e) {
            const t = new Set(e.ownedSessionIds()),
              r = new Map(e.listNativeCatalogEntries(bw).map(e => [e.sessionId, e])),
              n = [...new Set([...t, ...r.keys()])].sort();
            return {
              sessionIds: n,
              identities: new Map(n.map(e => {
                const n = r.get(e);
                return [e, Uy({
                  owned: t.has(e),
                  entry: n
                })];
              }))
            };
          }(t);
          return o = e.identities, e.sessionIds;
        },
        currentEnablementSource: e.currentEnablementSource,
        allowDiagnosticExport: () => c.cursor.getPrivacyModeEnum() === X.Y.USAGE_CODEBASE_TRAINING_ALLOWED,
        sinks: {
          log: oi.nx,
          metric: (e, t, r) => {
            c.cursor.metricsDistribution({
              stat: e,
              value: t,
              tags: {
                ...r
              }
            });
          },
          fault: kw
        }
      });
      "agentWorkspace" !== e.glassWorkspaceRole && i.start();
      const a = t.onRootAdvanced(e => {
          s.forget(e), i.noteCheckpoint(e);
        }),
        l = t.onHostOwnedStorageChanged(e => {
          s.forget(e);
        });
      return {
        dispose: () => {
          a(), l(), i.dispose();
        }
      };
    }
    function kw(e) {
      const t = function (e, t) {
        const r = e.diagnostic,
          n = {
            trigger: e.trigger,
            runPass: e.counts.pass,
            runLag: e.counts.lag,
            runWarn: e.counts.warn,
            runFail: e.counts.fail,
            runBusy: e.counts.busy
          };
        return void 0 !== r && Object.assign(n, {
          shapeFingerprintV2: r.shapeFingerprintV2,
          affectedCount: r.affectedCount,
          selectedCount: r.selectedCount,
          pendingCount: r.pendingCount,
          clusterCap: r.clusterCap,
          sampleCap: r.sampleCap,
          ..._w(0, r.samples[0]),
          ..._w(1, r.samples[1]),
          ..._w(2, r.samples[2])
        }), {
          message: `Agent host storage compare failed (${t})`,
          tags: {
            client_error_type: "agent_host_storage_failure",
            cursor_storage_event: "compare_failed",
            storage_kind: "session",
            force_upload: "forced",
            current_enablement_source: e.currentEnablementSource,
            ...(void 0 === r ? {} : {
              compare_diag_version: r.version,
              primary_cause: r.primaryCause,
              writer_reason: r.writerReason,
              writer_ownership: r.writerOwnership,
              writer_match: r.writerMatch,
              divergent_side: r.divergentSide,
              changed_field: r.changedField,
              host_origin: r.hostOrigin
            })
          },
          context: {
            level: "error",
            fingerprint: void 0 === r ? ["agent_host_storage", "compare_failed", "privacy_redacted"] : ["agent_host_storage", "compare_failed", "v2", r.shapeFingerprintV2],
            extra: n
          }
        };
      }(e, (0, Or.randomUUID)());
      c.cursor.captureException(new Error(t.message), t.tags, t.context);
    }
    function Iw(e) {
      const t = _y((e, t, r) => c.cursor.captureException(e, t, r)),
        r = {
          distribution: e => {
            c.cursor.metricsDistribution({
              stat: e.stat,
              value: e.value,
              ...(void 0 === e.tags ? {} : {
                tags: {
                  ...e.tags
                }
              })
            });
          },
          increment: e => {
            c.cursor.metricsIncrement({
              stat: e.stat,
              value: e.value ?? 1,
              ...(void 0 === e.tags ? {} : {
                tags: {
                  ...e.tags
                }
              })
            });
          },
          gauge: e => {
            c.cursor.metricsGauge({
              stat: e.stat,
              value: e.value,
              ...(void 0 === e.tags ? {} : {
                tags: {
                  ...e.tags
                }
              })
            });
          }
        },
        n = new $n.Pz({
          ctx: e.hostContext,
          metrics: r,
          onStorageFault: t
        }),
        s = (0, w.qU)({
          storageDir: e.storageDir,
          storageObserver: n.storageObserver
        });
      if (void 0 === s) throw new Error("Host session storage requires a storage directory");
      const o = new Js({
          storage: s,
          log: (0, $n.Qf)({
            ctx: e.hostContext,
            storageDir: e.storageDir
          }),
          clock: e.clock,
          instruments: n,
          hasLiveSession: e.hasLiveSession
        }),
        i = () => {
          return t = e.creationSource, r = fy.existsSync(s.sessionsDir), void 0 !== t || r;
          var t, r;
        },
        a = Sw({
          shouldCompare: t => void 0 !== e.creationSource || o.ownedSessionIds().length > 0 || o.hasNativeCatalogEntries({
            refresh: t
          }),
          registry: o,
          storageRoot: e.storageDir,
          currentEnablementSource: e.creationSource ?? "sticky",
          glassWorkspaceRole: e.glassWorkspaceRole
        }),
        l = t => void 0 !== e.creationSource || i() && o.hasNativeSession(t);
      return {
        hostOptions: {
          storageDir: e.storageDir,
          hostContext: e.hostContext,
          onStorageFault: t,
          metrics: r,
          storage: s
        },
        rejectHostOwnedLegacyBlobRead: () => n.rejectHostOwnedLegacyBlobRead(),
        mergeSessionCatalog: (e, t, r, n) => {
          if (!i()) return [...e];
          const s = new Map(e.map(e => [e.sessionId, e])),
            a = new Set(),
            c = o.listNativeCatalogEntries(t, r, e => {
              a.add(e.sessionId);
              const t = An(e, s.get(e.sessionId));
              return !1 === n?.(t) ? void 0 : t;
            }),
            l = new Set(c.map(e => e.sessionId)),
            u = e.filter(e => l.has(e.sessionId) || !a.has(e.sessionId) && !1 !== n?.(e)),
            d = new Map();
          for (const e of u) void 0 !== e.title && d.set(e.sessionId, e.title);
          for (const e of c) {
            const t = d.get(e.sessionId);
            void 0 === e.title && void 0 !== t && o.noteTitleChanged(e.sessionId, t);
          }
          return function (e, t, r) {
            const n = new Map(t.map(e => [e.sessionId, e])),
              s = [],
              o = new Set();
            for (const t of e) {
              const e = n.get(t.sessionId);
              o.add(t.sessionId), s.push(An(t, e));
            }
            for (const e of t) o.has(e.sessionId) || s.push(e);
            return s.sort((e, t) => (t.updatedAt ?? 0) - (e.updatedAt ?? 0)), s.slice(0, Math.max(0, r));
          }(c, u, t);
        },
        hasNativeSession: e => i() && o.hasNativeSession(e),
        noteTitleChanged: (e, t) => {
          l(e) && o.noteTitleChanged(e, t);
        },
        noteArchivedChanged: (e, t) => {
          l(e) && o.noteArchivedChanged(e, t);
        },
        onHostOwnedStorageChanged: e => o.onHostOwnedStorageChanged(e),
        resolveBlobStore: (e, t) => o.getPreparedBlobStore(e) ?? t(),
        consumePreparedSessionStore: o.consumePreparedSessionStore.bind(o),
        createSession: async t => {
          const r = t.options.sessionId;
          if (e.hasLiveSession(r) && !o.hasPreparedSession(r)) return t.bindOptions(void 0), {
            prepared: void 0,
            alreadyExisted: !0
          };
          const n = r => function (e) {
              return void 0 !== e.source && void 0 !== e.initialHistory && Os({
                catalogHydrate: e.catalogHydrate,
                initialHistory: e.initialHistory,
                migrateSettledHistory: !0 === e.migrateOnOpen
              });
            }({
              source: e.creationSource,
              catalogHydrate: t.catalogHydrate,
              initialHistory: r,
              migrateOnOpen: e.migrateOnOpen
            }),
            s = t.options.initialHistory,
            i = n(s),
            a = t.options.readCurrentHistory,
            c = i && void 0 !== s && !qs(s) && void 0 !== a ? {
              readCurrentHistory: async () => await a(),
              admitSeedHistory: n
            } : {},
            l = await o.prepareSession({
              sessionId: r,
              ...(i && void 0 !== s ? {
                initialHistory: s
              } : {}),
              ...c,
              ...(void 0 === s ? {} : {
                surfaceHistory: s
              }),
              allowCreate: i,
              workspacePaths: t.options.workspacePaths,
              legacyGetBlob: async e => await t.options.getBlob(e),
              mirror: async e => {
                await t.options.setBlob(e);
              },
              ctx: t.ctx
            });
          t.bindOptions(l);
          try {
            await t.createLiveSession(void 0 !== l || void 0 === t.options.initialHistory || 0 === t.options.initialHistory.byteLength ? void 0 : $t.Y9z.fromBinary(t.options.initialHistory), t.catalogHydrate ? "seed" : "persist");
          } catch (e) {
            if (e instanceof Error && /agent host session already exists/i.test(e.message)) return o.rollbackDanglingPreparedSession(r) && t.restoreRendererOptions(), {
              prepared: l,
              alreadyExisted: !0
            };
            throw t.clearOptions(), o.cleanupFailedSessionCreate(r), e;
          }
          return {
            prepared: l,
            alreadyExisted: !1
          };
        },
        deleteSession: async e => {
          try {
            await e.deleteLiveSession();
          } catch (e) {
            if (!(e instanceof Error && /agent host session not found/i.test(e.message))) throw e;
          }
          if (!o.deleteSessionStorage(e.sessionId)) throw new Error(`Failed to delete host-owned storage for session ${e.sessionId}`);
        },
        forkSession: async t => void 0 !== e.creationSource && o.forkSession({
          parentSessionId: t.parentSessionId,
          sessionId: t.sessionId,
          history: t.history,
          ...(void 0 === t.workspacePaths ? {} : {
            workspacePaths: t.workspacePaths
          }),
          ctx: t.ctx
        }),
        dispose: () => {
          a.dispose(), o.dispose();
        }
      };
    }
    const xw = 2048,
      Ew = new Set(["blobEncryptionKey"]);
    function Cw(e) {
      return JSON.stringify(e, (e, t) => Ew.has(e) && null != t ? "[redacted]" : "bigint" == typeof t ? t.toString() : "string" == typeof t && t.length > xw ? `[truncated ${t.length} bytes]` : t) ?? "undefined";
    }
    function Tw(e, t) {
      let r;
      try {
        r = Cw(t());
      } catch (e) {
        r = `[unserializable payload: ${e instanceof Error ? e.message : String(e)}]`;
      }
      oi.gW.trace(`${e} ${r}`);
    }
    function Pw(e, t) {
      Tw(e, () => {
        return "object" == typeof (e = t) && null !== e && "function" == typeof e.toJson ? t.toJson() : t;
        var e;
      });
    }
    function Aw(e, t) {
      Tw(e, () => function (e) {
        const t = {
          case: e.event.case,
          value: e.event.value?.toJson()
        };
        return void 0 !== e.eventId && (t.eventId = e.eventId.toString()), t;
      }(t));
    }
    function Jw(e) {
      Tw("createSession", () => ({
        sessionId: e.sessionId,
        workspacePaths: e.workspacePaths,
        worktreeMainPath: e.worktreeMainPath,
        isGlassRoot: e.isGlassRoot,
        initialHistoryBytes: e.initialHistory?.byteLength
      }));
    }
    const Rw = {
      get rpc() {
        return oi.gW.isTraceEnabled() ? Pw : void 0;
      },
      get streamEvent() {
        return oi.gW.isTraceEnabled() ? Aw : void 0;
      },
      get createSession() {
        return oi.gW.isTraceEnabled() ? Jw : void 0;
      }
    };
    const Bw = [{
      name: "AgentHostFileNotFoundError",
      code: "FILE_NOT_FOUND",
      connectCode: re.C.NotFound
    }, {
      name: "AgentHostFileChangedError",
      code: "FILE_CHANGED",
      connectCode: re.C.DataLoss
    }, {
      name: "AgentHostFileOutOfRangeError",
      code: "FILE_OUT_OF_RANGE",
      connectCode: re.C.OutOfRange
    }];
    function Mw(e) {
      if (null == e) return String(e);
      if ("object" == typeof e) {
        const t = function (e) {
          if (!("getType" in e)) return;
          const t = Reflect.get(e, "getType");
          if ("function" != typeof t) return;
          const r = t.call(e);
          if ("object" != typeof r || null === r) return;
          if (!("typeName" in r)) return;
          const n = Reflect.get(r, "typeName");
          return "string" == typeof n && n.length > 0 ? n : void 0;
        }(e);
        if (void 0 !== t) return t;
        const r = e.constructor.name;
        if (r.length > 0 && "Object" !== r) return r;
      }
      return typeof e;
    }
    function qw(e) {
      if ("object" != typeof e || null === e || !("toJson" in e)) return e;
      const t = Reflect.get(e, "toJson");
      if ("function" != typeof t) return e;
      try {
        return t.call(e);
      } catch {
        return e;
      }
    }
    class Ow {
      constructor(e, t) {
        this.inner = e, this.log = t;
      }
      get(e) {
        const t = this.inner.get(e);
        return "object" == typeof (r = t) && null !== r && "execute" in r && "function" == typeof Reflect.get(r, "execute") ? this.wrapExecutor(t) : t;
        var r;
      }
      *entries() {
        for (const [e] of this.inner.entries()) yield [e, this.get(e)];
      }
      wrapExecutor(e) {
        const t = e.execute.bind(e),
          r = this.log,
          n = (e, n, s) => {
            const o = Mw(n),
              i = qw(n),
              a = performance.now();
            let c;
            r({
              phase: "start",
              argsType: o,
              args: i
            });
            try {
              c = t(e, n, s);
            } catch (e) {
              throw r({
                phase: "error",
                argsType: o,
                args: i,
                error: e,
                durationMs: performance.now() - a
              }), e;
            }
            return "object" == typeof (l = c) && null !== l && Symbol.asyncIterator in l && "function" == typeof Reflect.get(l, Symbol.asyncIterator) ? function (e, t, r, n, s) {
              return {
                async *[Symbol.asyncIterator]() {
                  let o = 0;
                  try {
                    for await (const t of e) o += 1, yield t;
                    t({
                      phase: "ok",
                      argsType: r,
                      args: n,
                      eventCount: o,
                      durationMs: performance.now() - s
                    });
                  } catch (e) {
                    throw t({
                      phase: "error",
                      argsType: r,
                      args: n,
                      error: e,
                      eventCount: o,
                      durationMs: performance.now() - s
                    }), e;
                  }
                }
              };
            }(c, r, o, i, a) : c.then(e => (r({
              phase: "ok",
              argsType: o,
              args: i,
              result: qw(e),
              durationMs: performance.now() - a
            }), e), e => {
              throw r({
                phase: "error",
                argsType: o,
                args: i,
                error: e,
                durationMs: performance.now() - a
              }), e;
            });
            var l;
          };
        return new Proxy(e, {
          get: (e, t, r) => "execute" === t ? n : Reflect.get(e, t, r)
        });
      }
    }