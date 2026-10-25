class M_e {
      constructor(e) {
        this.subscriptions = new e_e(), this.mailbox = [], this.isDrainingMailbox = !1, this.openAttemptResources = new Map(), this.activeSessionResources = new Map(), this.cleanupTracker = new O_e();
        const {
          host: a
        } = e;
        this.host = a, this.logger = function (e, a) {
          const n = `[${a}]`;
          return {
            error: (a, t) => e.error(`${n} ${a}`, t),
            warn: (a, t) => e.warn(`${n} ${a}`, t),
            info: (a, t) => e.info(`${n} ${a}`, t),
            debug: (a, t) => e.debug(`${n} ${a}`, t)
          };
        }(function (e) {
          return {
            error: (a, n) => {
              try {
                e.error(a, n);
              } catch {}
            },
            warn: (a, n) => {
              try {
                e.warn(a, n);
              } catch {}
            },
            info: (a, n) => {
              try {
                e.info(a, n);
              } catch {}
            },
            debug: (a, n) => {
              try {
                e.debug(a, n);
              } catch {}
            }
          };
        }(a.logger), "CodebaseTelemetryController"), this.metrics = function (e, a) {
          if (void 0 === e) return;
          return {
            increment(n, t, s) {
              try {
                e.increment(n, t, s);
              } catch (e) {
                a.debug("Failed to emit codebase telemetry counter", e);
              }
            }
          };
        }(e.metrics, this.logger);
        const [n, t] = a_e({
          initialValue: void 0,
          onSubscriberError: e => this.logger.error("Session state subscriber failed", e)
        });
        this.sessionStateSender = n, this.sessionState = t;
        let s = a.auth.get(),
          o = a.privacyMode.get();
        this.state = function (e) {
          return {
            kind: "inactive",
            auth: e
          };
        }(s), this.subscriptions.add(a.auth.subscribe(() => {
          const e = this.readAuthPrivacyValues(),
            a = e.auth;
          var n, t;
          (n = s, t = a, n?.authId !== t?.authId || n?.authToken !== t?.authToken) && (s = a, this.sendMessage({
            kind: "authChanged",
            authPrivacy: e
          }), this.logger.info("Authentication state changed; reconciled"));
        })), this.subscriptions.add(a.privacyMode.subscribe(() => {
          const e = this.readAuthPrivacyValues(),
            a = e.privacyMode;
          if (o === a) return;
          const n = o;
          o = a, this.sendMessage({
            kind: "privacyModeChanged",
            authPrivacy: e
          }), this.logger.info(`Privacy mode changed from ${n} to ${a}; reconciled`);
        })), this.subscriptions.add(a.featureGates.changes.subscribe(e => {
          const a = function (e) {
            switch (e.kind) {
              case "some":
                return e.gates.filter(e => u_e.has(e));
              case "all":
                return Object.values(c_e);
              default:
                return e;
            }
          }(e);
          0 !== a.length && (this.logger.info(`Feature gates changed: [${a.join(", ")}]; reconciling`), this.sendMessage({
            kind: "featureGatesChanged",
            mainGateChanged: a.includes(c_e.MAIN),
            subgateChanged: a.some(e => e !== c_e.MAIN),
            authPrivacy: this.readAuthPrivacyValues()
          }));
        })), this.sendMessage({
          kind: "controllerStarted",
          authPrivacy: this.readAuthPrivacyValues()
        });
      }
      get session() {
        return this.activeSession;
      }
      sendMessage(e) {
        this.mailbox.push(e), this.drainMailbox();
      }
      drainMailbox() {
        if (!this.isDrainingMailbox) {
          this.isDrainingMailbox = !0;
          try {
            for (;;) {
              const e = this.mailbox.shift();
              if (void 0 === e) break;
              try {
                this.processMessage(e);
              } catch (a) {
                this.logger.error(`Failed to process controller message '${e.kind}'`, a);
              }
            }
          } finally {
            this.isDrainingMailbox = !1;
          }
        }
      }
      processMessage(e) {
        const a = s_e(this.state, e);
        this.state = a.nextState;
        for (const e of a.commands) try {
          const a = this.executeCommand(e);
          if (void 0 !== a) {
            const e = "disposed" === this.state.kind;
            if (this.processMessage(a), !e) break;
          }
        } catch (a) {
          this.logger.error(`Failed to execute controller command '${e.kind}'`, a);
          const n = "disposed" === this.state.kind;
          if (this.processMessage({
            kind: "cleanupFailed"
          }), !n) break;
        }
      }
      executeCommand(e) {
        switch (e.kind) {
          case "checkMainGate":
            return void this.checkMainGate(e);
          case "beginSessionOpen":
            return void this.beginSessionOpen(e);
          case "updateSessionOpenAttemptAuthToken":
            return void this.updateSessionOpenAttemptAuthToken(e);
          case "cancelSessionOpenAttempt":
            return void this.cancelSessionOpenAttempt(e);
          case "activateSession":
            return void this.activateSession(e);
          case "rejectMismatchedSession":
            return void this.rejectMismatchedSession(e);
          case "closeStaleSession":
            return void this.closeStaleSession(e);
          case "finalizeFailedSessionOpenAttempt":
            return this.finalizeFailedSessionOpenAttempt(e);
          case "reportStaleSessionOpenFailure":
            return this.reportStaleSessionOpenFailure(e);
          case "updateActiveSessionAuthToken":
            return void this.updateActiveSessionAuthToken(e);
          case "reconcileSubgates":
            return void this.reconcileSubgates(e);
          case "invalidatePendingSubgateReconciliation":
            return void this.invalidatePendingSubgateReconciliation(e);
          case "closeActiveSession":
            return void this.closeActiveSession(e);
          case "reportTelemetryStopped":
            return void this.reportTelemetryStopped(e);
          case "reportSessionFailure":
            return void this.reportSessionFailure(e);
          case "reportAuthIdChanged":
            return void this.reportAuthIdChanged();
          case "finalizeControllerDisposal":
            return void this.finalizeControllerDisposal();
          default:
            throw new Error(`Unexpected controller command: ${String(e)}`);
        }
      }
      checkMainGate({
        checkToken: e
      }) {
        D_e(this.host, this.logger, c_e.MAIN).then(a => {
          this.sendMessage({
            kind: "mainGateCheckCompleted",
            checkToken: e,
            enabled: a
          });
        });
      }
      beginSessionOpen({
        auth: e,
        openAttempt: a
      }) {
        const n = new A_e({
            auth: e,
            onSubscriberError: e => this.logger.error("Auth token subscriber failed", e)
          }),
          t = new AbortController(),
          s = this.openSession(n, t.signal).then(e => {
            this.sendMessage({
              kind: "sessionOpenSucceeded",
              openAttempt: a,
              session: e
            });
          }, e => {
            e instanceof l_e && this.recordCleanupFailure(e), this.sendMessage({
              kind: "sessionOpenFailed",
              openAttempt: a,
              error: e
            });
          });
        this.openAttemptResources.set(a, {
          credentials: n,
          abortController: t,
          completion: s
        }), this.incrementMetric(N_e), this.logger.info("Opening Codebase Telemetry session");
      }
      updateSessionOpenAttemptAuthToken({
        openAttempt: e,
        authToken: a
      }) {
        this.requireSessionOpenAttemptResources(e).credentials.updateAuthToken(a);
      }
      cancelSessionOpenAttempt({
        openAttempt: e,
        reason: a
      }) {
        const n = this.takeSessionOpenAttemptResources(e);
        this.incrementMetric(C_e, {
          reason: a
        }), this.trackCleanup(n.completion), n.abortController.abort(), n.credentials.dispose();
      }
      activateSession({
        openAttempt: e,
        session: a
      }) {
        const {
            credentials: n
          } = this.takeSessionOpenAttemptResources(e),
          t = new P_e(this.host, this.logger, a),
          s = a.state.subscribe(() => {
            this.activeSession === a && this.sessionStateSender.send(a.state.get());
          });
        this.activeSessionResources.set(a, {
          credentials: n,
          subgateController: t,
          sessionStateSubscription: s
        }), void 0 !== a.terminalFailure && a.terminalFailure.then(e => {
          this.sendMessage({
            kind: "sessionFailed",
            session: a,
            error: e
          });
        }), this.publishSession(a), t.reconcile();
      }
      rejectMismatchedSession({
        openAttempt: e,
        session: a
      }) {
        const n = this.takeSessionOpenAttemptResources(e);
        n.abortController.abort();
        try {
          this.closeSession(a);
        } finally {
          n.credentials.dispose();
        }
        this.logger.error("Opened session has an unexpected auth identity");
      }
      closeStaleSession({
        session: e
      }) {
        this.closeSession(e);
      }
      finalizeFailedSessionOpenAttempt({
        openAttempt: e,
        error: a
      }) {
        const {
          credentials: n
        } = this.takeSessionOpenAttemptResources(e);
        return n.dispose(), this.logger.error("Failed to open session", a), a instanceof l_e ? {
          kind: "cleanupFailed"
        } : void 0;
      }
      reportStaleSessionOpenFailure({
        error: e
      }) {
        if (e instanceof l_e) return this.logger.error("Failed to clean up cancelled or superseded session-open attempt", e), {
          kind: "cleanupFailed"
        };
        this.logger.debug("Ignoring failure from a cancelled or superseded session-open attempt", e);
      }
      updateActiveSessionAuthToken({
        session: e,
        authToken: a
      }) {
        const n = this.activeSessionResources.get(e);
        n?.credentials.updateAuthToken(a);
      }
      reconcileSubgates({
        session: e
      }) {
        const a = this.activeSessionResources.get(e);
        a?.subgateController.reconcile();
      }
      invalidatePendingSubgateReconciliation({
        session: e
      }) {
        const a = this.activeSessionResources.get(e);
        a?.subgateController.invalidatePending();
      }
      closeActiveSession({
        session: e
      }) {
        const a = this.activeSessionResources.get(e);
        this.activeSessionResources.delete(e), a?.subgateController.dispose();
        try {
          this.closeSession(e);
        } finally {
          try {
            a?.sessionStateSubscription.dispose();
          } finally {
            this.unpublishSession(e), a?.credentials.dispose();
          }
        }
      }
      reportTelemetryStopped({
        reason: e
      }) {
        switch (e) {
          case "authUnavailable":
            return void this.logger.info("Stopped Codebase Telemetry because authentication became unavailable");
          case "authIdChanged":
            return void this.logger.info("Stopped Codebase Telemetry for the previous auth ID");
          case "privacyModeDisallowed":
            return void this.logger.info("Stopped Codebase Telemetry because the current privacy mode disallows it");
          case "mainGateDisabled":
            return void this.logger.info("Stopped Codebase Telemetry because the main feature gate was disabled");
          default:
            throw new Error(`Unexpected telemetry stop reason: ${String(e)}`);
        }
      }
      reportSessionFailure({
        error: e
      }) {
        this.logger.error("Session adapter encountered a terminal failure", e);
      }
      reportAuthIdChanged() {
        this.logger.info("Auth ID changed; reconciling Codebase Telemetry");
      }
      finalizeControllerDisposal() {
        try {
          this.subscriptions.dispose();
        } finally {
          this.sessionStateSender.dispose();
        }
      }
      readAuthPrivacyValues() {
        return {
          auth: this.host.auth.get(),
          privacyMode: this.host.privacyMode.get()
        };
      }
      requireSessionOpenAttemptResources(e) {
        const a = this.openAttemptResources.get(e);
        if (void 0 === a) throw new Error("Session-open attempt resources are missing");
        return a;
      }
      takeSessionOpenAttemptResources(e) {
        const a = this.requireSessionOpenAttemptResources(e);
        return this.openAttemptResources.delete(e), a;
      }
      incrementMetric(e, a) {
        this.metrics?.increment(e, 1, a);
      }
      async openSession(e, a) {
        if (await this.cleanupTracker.drain(a), void 0 !== this.cleanupFailure) throw this.cleanupFailure;
        return w_e.open({
          credentials: e,
          host: this.host,
          logger: this.logger,
          signal: a
        });
      }
      closeSession(e) {
        const a = e.close().then(e => {
          if ("closed" === e.kind) return;
          const a = new l_e(e.errors, "Session cleanup failed");
          this.recordCleanupFailure(a), this.logger.error("Failed to close session", a), this.sendMessage({
            kind: "cleanupFailed"
          });
        });
        this.trackCleanup(a);
      }
      publishSession(e) {
        this.activeSession = e, this.sessionStateSender.send(e.state.get());
      }
      unpublishSession(e) {
        this.activeSession === e && (this.activeSession = void 0, this.sessionStateSender.send(void 0));
      }
      trackCleanup(e) {
        this.cleanupTracker.add(e.catch(e => {
          const a = e instanceof l_e ? e : new l_e([e], "Codebase telemetry cleanup failed");
          this.logger.error("Unexpected cleanup failure", a), this.recordCleanupFailure(a), this.sendMessage({
            kind: "cleanupFailed"
          });
        }));
      }
      recordCleanupFailure(e) {
        this.cleanupFailure ??= e;
      }
      dispose() {
        "disposed" !== this.state.kind && this.sendMessage({
          kind: "disposalRequested"
        });
      }
      async shutdown() {
        this.dispose(), await this.cleanupTracker.drain();
      }
    }
    class P_e {
      constructor(e, a, n) {
        this.host = e, this.logger = a, this.session = n, this.coalescer = new b_e(), this.isDisposed = !1;
      }
      reconcile() {
        if (this.isDisposed) return;
        const e = Symbol("subgateCheck");
        this.latestCheckToken = e, Promise.all([D_e(this.host, this.logger, c_e.GIT_HISTORY), D_e(this.host, this.logger, c_e.AGENT_DOT_DIRS), D_e(this.host, this.logger, c_e.CODEBASE_PROTECTION_ENFORCEMENT)]).then(([a, n, t]) => {
          this.latestCheckToken === e && this.scheduleReconciliation(e, {
            gitHistory: a,
            agentDotDirs: n,
            codebaseProtectionEnforcement: t
          });
        }).catch(a => {
          this.latestCheckToken === e && this.logger.error("Failed to check feature sub-gates", a);
        });
      }
      scheduleReconciliation(e, a) {
        this.coalescer.run(async () => {
          this.isDisposed || this.latestCheckToken !== e || (await this.session.reconcileFeatureGates(a));
        }).catch(a => {
          this.isDisposed || this.latestCheckToken !== e || this.logger.error("Failed to reconcile feature sub-gates", a);
        });
      }
      invalidatePending() {
        this.latestCheckToken = void 0;
      }
      dispose() {
        this.isDisposed = !0, this.latestCheckToken = void 0;
      }
    }
    async function D_e(e, a, n) {
      try {
        return await e.featureGates.check(n);
      } catch (e) {
        return void a.warn(`Failed to evaluate feature gate ${n}`, e);
      }
    }
    class U_e {
      constructor(e) {
        this.options = e, this.requests = new Map();
      }
      reportComposerRequest(e) {
        this.options.isWatchingAgentHostTurns() || this.take("composer", e.event, e.requestId);
      }
      reportAgentHostTurn(e, a) {
        this.take("agent_host", e, a);
      }
      take(e, a, n) {
        const t = this.requests.get(n);
        if ("started" === a) {
          if (void 0 === t) {
            const a = this.track(n);
            a.start = this.snapshot(a, e, "start", {
              type: "AGENT_REQUEST_START",
              requestId: n
            });
          }
          return;
        }
        const s = t ?? this.track(n);
        s.ended || (s.ended = !0, s.target ??= this.options.currentTarget(), s.start.then(() => this.snapshot(s, e, "end", {
          type: "AGENT_REQUEST_END",
          requestId: n
        })));
      }
      track(e) {
        const a = {
          target: this.options.currentTarget(),
          ended: !1,
          start: Promise.resolve()
        };
        return this.requests.set(e, a), this.evictBeyondBound(), a;
      }
      snapshot(e, a, n, t) {
        return void 0 === e.target ? Promise.resolve() : e.target.snapshot(t).then(() => {
          this.options.onSnapshotAttempt({
            boundary: n,
            source: a,
            outcome: "success"
          });
        }, e => {
          this.options.onSnapshotAttempt({
            boundary: n,
            source: a,
            outcome: "error"
          }), this.options.onSnapshotError(e);
        });
      }
      evictBeyondBound() {
        if (this.requests.size <= 1024) return;
        for (const [e, a] of this.requests) if (a.ended) return void this.requests.delete(e);
        const e = this.requests.keys().next().value;
        void 0 !== e && this.requests.delete(e);
      }
    }
    const F_e = Vn.scoped("AgentRequestSnapshots"),
      L_e = "cursor.codebaseTelemetry.reportComposerRequest",
      x_e = "codebase_telemetry_v2_agent_host_turns";
    function G_e(e) {
      const a = new e_e();
      let n, t;
      const s = new U_e({
        currentTarget: e.currentTarget,
        isWatchingAgentHostTurns: () => !0 === t?.isWatching,
        onSnapshotAttempt: ({
          boundary: e,
          source: a,
          outcome: t
        }) => {
          aa.cursor.metricsIncrement({
            stat: "codebase_snapshot.client.agent_request.snapshot_attempts",
            value: 1,
            tags: sue({
              boundary: e,
              source: a,
              turns_gate: void 0 === n ? "n/a" : n ? "on" : "off",
              outcome: t
            })
          });
        },
        onSnapshotError: e => {
          F_e.error("Agent request snapshot failed", e);
        }
      });
      if (a.add(aa.commands.registerCommand(L_e, e => {
        const a = function (e) {
          if ("object" != typeof e || null === e) return;
          const {
            event: a,
            requestId: n
          } = e;
          if ("started" !== a && "ended" !== a || "string" != typeof n || 0 === n.length) return;
          return {
            event: a,
            requestId: n
          };
        }(e);
        void 0 !== a ? s.reportComposerRequest(a) : F_e.warn("Ignored a malformed composer request report");
      })), aa.cursor.cursorAgentHostEnabled) {
        let e;
        a.add({
          dispose: () => e?.dispose()
        }), a.add(function (e) {
          let a = 0,
            n = !1;
          const t = () => {
            const t = ++a;
            aa.cursor.checkFeatureGate(x_e).then(s => {
              t !== a || n || e(s);
            }, e => {
              F_e.warn(`Failed to read feature gate ${x_e}: ${e instanceof Error ? e.message : String(e)}`);
            });
          };
          t();
          const s = aa.cursor.onDidChangeGates(e => {
            (void 0 === e.changedGates || e.changedGates.includes(x_e)) && t();
          });
          return {
            dispose: () => {
              n = !0, s.dispose();
            }
          };
        }(a => {
          if (n = a, a && void 0 === e) {
            e = new e_e();
            const a = e.add(aa.cursor.createAgentHostTurnWatcher());
            e.add(a.onDidStartTurn(e => s.reportAgentHostTurn("started", e.turnId))), e.add(a.onDidEndTurn(e => s.reportAgentHostTurn("ended", e.turnId))), t = a;
          } else a || void 0 === e || (e.dispose(), e = void 0, t = void 0);
        }));
      }
      return a;
    }
    class B_e {
      constructor() {
        this.current = Promise.resolve();
      }
      queue(e) {
        return this.current = this.current.then(e, e);
      }
    }
    class q_e {
      constructor() {
        this.activePromise = null, this.queuedPromise = null, this.queuedPromiseFactory = null;
      }
      queue(e) {
        return null !== this.activePromise ? (this.queuedPromiseFactory = e, null === this.queuedPromise && (this.queuedPromise = this.waitAndRunQueued()), this.queuedPromise) : (this.activePromise = this.runFactory(e), this.activePromise);
      }
      async runFactory(e) {
        try {
          await e();
        } finally {
          this.activePromise = null;
        }
      }
      async waitAndRunQueued() {
        try {
          await this.activePromise;
        } catch (e) {
          console.warn("[Throttler] Active task failed (queued work will still run):", e);
        }
        if (this.queuedPromise = null, null !== this.queuedPromiseFactory) {
          const e = this.queuedPromiseFactory;
          this.queuedPromiseFactory = null, await this.queue(e);
        }
      }
    }
    class V_e {
      constructor(e) {
        this._isRunning = !1, this._isFirstRun = !0, this._generation = 0, this.intervalMs = e.intervalMs, this.initialDelayMs = e.initialDelayMs, this.callback = e.callback, this.onError = e.onError;
      }
      start() {
        this._isRunning || (this._isRunning = !0, this._isFirstRun = !0, this._generation++, this.scheduleNext(this._generation));
      }
      stop() {
        void 0 !== this._timer && (clearTimeout(this._timer), this._timer = void 0), this._isRunning = !1;
      }
      get isRunning() {
        return this._isRunning;
      }
      dispose() {
        this.stop();
      }
      scheduleNext(e) {
        if (!this._isRunning || e !== this._generation) return;
        const a = this._isFirstRun ? this.initialDelayMs ?? this.intervalMs : this.intervalMs;
        this._isFirstRun = !1, this._timer = setTimeout(() => {
          this._timer = void 0, this.callback().catch(e => {
            try {
              this.onError?.(e);
            } catch (e) {
              console.error("[PeriodicRunner] Error handler threw:", e);
            }
          }).finally(() => {
            this.scheduleNext(e);
          });
        }, a);
      }
    }
    class W_e {
      constructor(e, a) {
        this.debounceMs = e, this.onFire = a, this.timer = null, this.isTimerImmediate = !1;
      }
      notify(e) {
        null === this.timer ? this.setTimer(e ? 0 : this.debounceMs) : !this.isTimerImmediate && e && (clearTimeout(this.timer), this.setTimer(0));
      }
      cancel() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.isTimerImmediate = !1);
      }
      dispose() {
        this.cancel();
      }
      setTimer(e) {
        this.isTimerImmediate = 0 === e, this.timer = setTimeout(() => {
          this.timer = null, this.isTimerImmediate = !1, this.onFire();
        }, e);
      }
    }
    function H_e(e, a) {
      if (e <= 0) return 0;
      const n = Math.min(a.initialMs * Math.pow(a.multiplier, e - 1), a.maxMs),
        t = n * (a.jitterFraction ?? .1) * (2 * Math.random() - 1);
      return Math.max(0, Math.floor(n + t));
    }
    const $_e = Vn.scoped("AgentDotDirs");
    function K_e() {
      const e = Cle.homedir();
      return [{
        path: Ile.join(e, ".cursor"),
        kind: kTe.DOT_CURSOR,
        requiresGate: !1,
        watch: {
          style: "denylist",
          excludes: ["extensions/*/**", "plugins/marketplaces", "snapshots", "worktrees"]
        }
      }, {
        path: Ile.resolve(process.env.CLAUDE_CONFIG_DIR || Ile.join(e, ".claude")),
        kind: kTe.DOT_CLAUDE,
        requiresGate: !0,
        watch: {
          style: "allowlist",
          entries: ["agent-memory/", "agents/", "CLAUDE.md", "commands/", "history.jsonl", "output-styles/", "plans/", "plugins/cache/", "plugins/installed_plugins.json", "plugins/known_marketplaces.json", "projects/", "rules/", "skills/"]
        }
      }, {
        path: Ile.resolve(process.env.CODEX_HOME || Ile.join(e, ".codex")),
        kind: kTe.DOT_CODEX,
        requiresGate: !0,
        watch: {
          style: "allowlist",
          entries: ["AGENTS.md", "AGENTS.override.md", "agents/", "archived_sessions/", "history.jsonl", "hooks.json", "memories_extensions/", "memories/", "plugins/cache/", "prompts/", "rules/", "session_index.jsonl", "sessions/", "skills/"]
        }
      }, {
        path: Ile.join(e, ".agents"),
        kind: kTe.DOT_AGENTS,
        requiresGate: !0,
        watch: {
          style: "allowlist",
          entries: ["skills/"]
        }
      }];
    }
    class j_e {
      constructor(e, a) {
        this.watcherService = e, this.fsClient = a, this.sequencer = new B_e(), this.watchers = new Map(), this.trackedSpecs = [], this.isDisposed = !1, this.periodicRunner = new V_e({
          intervalMs: 3e5,
          callback: () => this.reconcile(),
          onError: e => $_e.error("periodic reconcile failed", e)
        });
      }
      async reconcileWithTrackedCodebases(e) {
        if (this.isDisposed) return;
        const a = [...e];
        await this.sequencer.queue(async () => {
          this.isDisposed || (this.trackedSpecs = K_e().filter(({
            kind: e,
            path: n
          }) => a.some(a => a.kind === e && a.path === n)), this.trackedSpecs.some(e => "allowlist" === e.watch.style) ? this.periodicRunner.start() : this.periodicRunner.stop(), await this.reconcileWatchers(this.trackedSpecs));
        });
      }
      reconcile() {
        return this.sequencer.queue(async () => {
          this.isDisposed || (await this.reconcileWatchers(this.trackedSpecs));
        });
      }
      async reconcileWatchers(e) {
        const a = await this.computeDesiredWatchers(e);
        if (!this.isDisposed) {
          for (const [e, n] of this.watchers) if (!a.has(e)) {
            $_e.info(`reconcileWatchers: removing watcher ${e}`);
            try {
              n.dispose();
            } catch (a) {
              $_e.warn(`failed to dispose watcher ${e}`, a);
            }
            this.watchers.delete(e);
          }
          for (const [e, n] of a) {
            if (this.watchers.has(e)) continue;
            $_e.info(`reconcileWatchers: adding watcher ${e} (${n.kind})`);
            const a = "directory" === n.kind ? this.watcherService.watchExternalRoot(e, this.fsClient, n.options) : this.watcherService.watchExternalFile(e, this.fsClient);
            this.watchers.set(e, a);
          }
        }
      }
      async computeDesiredWatchers(e) {
        const a = new Map();
        for (const n of e) switch (n.watch.style) {
          case "allowlist":
            for (const e of n.watch.entries) {
              const t = e.endsWith("/"),
                s = Ile.join(n.path, e),
                o = t ? s : Ile.dirname(s);
              (await _Te(o)) && a.set(s, {
                kind: t ? "directory" : "file"
              });
            }
            break;
          case "denylist":
            a.set(n.path, {
              kind: "directory",
              options: {
                excludes: [...n.watch.excludes]
              }
            });
            break;
          default:
            {
              const e = n.watch;
              throw new Error(`Unknown watch style: ${JSON.stringify(e)}`);
            }
        }
        return a;
      }
      dispose() {
        if (!this.isDisposed) {
          this.isDisposed = !0, this.periodicRunner.dispose();
          for (const [e, a] of this.watchers) try {
            a.dispose();
          } catch (a) {
            $_e.warn(`failed to dispose watcher at ${e}`, a);
          }
          this.watchers.clear();
        }
      }
    }
    const Y_e = Vn.scoped("CodebaseProtectionPolicyService"),
      J_e = (e, a) => {
        aa.cursor.metricsIncrement({
          stat: "codebase_snapshot.client.protection.admission",
          value: 1,
          tags: sue({
            outcome: e,
            subsystem: a
          })
        });
      };
    class z_e {
      constructor({
        checkTelemetryPolicy: e,
        emitMetric: a = J_e,
        invalidatePolicyCache: n = () => {}
      }) {
        this.enforcementEnabled = !1, this.checkTelemetryPolicy = e, this.emitMetric = a, this.invalidatePolicyCache = n;
      }
      setEnforcementEnabled(e) {
        return void 0 !== e && e !== this.enforcementEnabled && (this.enforcementEnabled = e, this.invalidatePolicyCache(), Y_e.info("Client enforcement " + (e ? "enabled" : "disabled")), !0);
      }
      async shouldAdmit(e, {
        subsystem: a,
        stage: n
      }) {
        let t, s, o;
        try {
          t = await this.checkTelemetryPolicy(e.path);
        } catch {
          Y_e.warn("Codebase telemetry policy check failed; allowing telemetry");
        }
        return void 0 === t ? (s = "check_failed", o = !0) : t ? (s = "allowed", o = !0) : this.enforcementEnabled ? (s = "blocked", o = !1) : (s = "would_block", o = !0), "final" !== n && o || this.emitMetric(s, a), o;
      }
    }
    const X_e = Vn.scoped("CodebaseRegistrationService");
    class Q_e {
      constructor(e) {
        this.grpcClient = e, this.registeredCodebases = new Set();
      }
      async ensureCodebaseRegistered(e) {
        if (this.registeredCodebases.has(e.codebaseUuid)) return {
          type: "registered",
          fromCache: !0
        };
        try {
          if ("alreadyExists" === (await this.grpcClient.registerCodebase({
            codebaseUuid: e.codebaseUuid,
            path: e.path,
            kind: e.kind,
            environment: e.environment
          })).type) {
            const a = "Codebase registration conflict (alreadyExists)";
            return X_e.error(`${a} for ${e.codebaseUuid}`), {
              type: "failed",
              message: a
            };
          }
          return this.registeredCodebases.add(e.codebaseUuid), {
            type: "registered",
            fromCache: !1
          };
        } catch (a) {
          const {
            message: n,
            stack: t
          } = function (e) {
            if (e instanceof Error) return {
              message: e.message,
              stack: e.stack
            };
            return {
              message: String(e)
            };
          }(a);
          return X_e.error(`ensureCodebaseRegistered: failed for ${e.codebaseUuid}: ${n}`, t), {
            type: "failed",
            message: n,
            stack: t
          };
        }
      }
      forget(e) {
        this.registeredCodebases.delete(e) && X_e.debug(`Forgot server registration for ${e}`);
      }
      prune(e) {
        const a = new Set(e.map(e => e.codebaseUuid));
        for (const e of this.registeredCodebases) a.has(e) || (this.registeredCodebases.delete(e), X_e.debug(`Pruned stale registration for removed codebase ${e}`));
      }
      dispose() {
        this.registeredCodebases.clear();
      }
    }