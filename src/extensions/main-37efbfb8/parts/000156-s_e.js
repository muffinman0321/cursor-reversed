function s_e(e, a) {
      switch (a.kind) {
        case "controllerStarted":
        case "privacyModeChanged":
          return o_e(e, a.authPrivacy);
        case "authChanged":
          return function (e, {
            auth: a,
            privacyMode: n
          }) {
            if ("disposed" === e.kind) return i_e(e);
            if (a?.authId !== e.auth?.authId) {
              const {
                nextState: t,
                commands: s
              } = d_e(e, void 0 === a ? "authUnavailable" : "authIdChanged");
              return o_e(t, {
                auth: a,
                privacyMode: n
              }, {
                precedingCommands: [{
                  kind: "reportAuthIdChanged"
                }, ...s]
              });
            }
            if (void 0 === a) return i_e(e);
            if (!vue(n)) return o_e(e, {
              auth: a,
              privacyMode: n
            });
            switch (e.kind) {
              case "inactive":
                return r_e(e, {
                  kind: "inactive",
                  auth: a
                });
              case "checkingMainGate":
                return r_e(e, {
                  ...e,
                  auth: a
                });
              case "openingSession":
              case "recheckingMainGateWhileOpening":
                return {
                  nextState: {
                    ...e,
                    auth: a
                  },
                  commands: [{
                    kind: "updateSessionOpenAttemptAuthToken",
                    openAttempt: e.openAttempt,
                    authToken: a.authToken
                  }]
                };
              case "active":
              case "recheckingMainGate":
              case "mainGateUnavailable":
                return {
                  nextState: {
                    ...e,
                    auth: a
                  },
                  commands: [{
                    kind: "updateActiveSessionAuthToken",
                    session: e.session,
                    authToken: a.authToken
                  }]
                };
              default:
                return e;
            }
          }(e, a.authPrivacy);
        case "featureGatesChanged":
          return function (e, {
            mainGateChanged: a,
            subgateChanged: n,
            authPrivacy: t
          }) {
            if ("disposed" === e.kind) return i_e(e);
            if (void 0 === t.auth || !vue(t.privacyMode) || t.auth.authId !== e.auth?.authId) return o_e(e, t);
            if (a) return o_e(e, t);
            if (!n) return i_e(e);
            switch (e.kind) {
              case "active":
                return i_e(e, [{
                  kind: "reconcileSubgates",
                  session: e.session
                }]);
              case "recheckingMainGate":
                return r_e(e, {
                  ...e,
                  subgatesDirty: !0
                });
              case "mainGateUnavailable":
                return o_e(e, t);
              case "inactive":
              case "checkingMainGate":
              case "openingSession":
              case "recheckingMainGateWhileOpening":
                return i_e(e);
              default:
                return e;
            }
          }(e, a);
        case "mainGateCheckCompleted":
          return function (e, {
            checkToken: a,
            enabled: n
          }) {
            switch (e.kind) {
              case "checkingMainGate":
                if (e.checkToken !== a) return i_e(e);
                switch (n) {
                  case !0:
                    {
                      const a = {
                        expectedAuthId: e.auth.authId
                      };
                      return r_e(e, {
                        kind: "openingSession",
                        auth: e.auth,
                        openAttempt: a
                      }, [{
                        kind: "beginSessionOpen",
                        openAttempt: a,
                        auth: e.auth
                      }]);
                    }
                  case !1:
                  case void 0:
                    return r_e(e, {
                      kind: "inactive",
                      auth: e.auth
                    });
                  default:
                    return n;
                }
              case "recheckingMainGate":
                if (e.checkToken !== a) return i_e(e);
                switch (n) {
                  case !0:
                    return r_e(e, {
                      kind: "active",
                      auth: e.auth,
                      session: e.session
                    }, e.subgatesDirty ? [{
                      kind: "reconcileSubgates",
                      session: e.session
                    }] : []);
                  case !1:
                    return d_e(e, "mainGateDisabled");
                  case void 0:
                    return r_e(e, {
                      kind: "mainGateUnavailable",
                      auth: e.auth,
                      session: e.session,
                      subgatesDirty: e.subgatesDirty
                    });
                  default:
                    return n;
                }
              case "recheckingMainGateWhileOpening":
                if (e.checkToken !== a) return i_e(e);
                switch (n) {
                  case !0:
                  case void 0:
                    return r_e(e, {
                      kind: "openingSession",
                      auth: e.auth,
                      openAttempt: e.openAttempt
                    });
                  case !1:
                    return d_e(e, "mainGateDisabled");
                  default:
                    return n;
                }
              case "inactive":
              case "openingSession":
              case "active":
              case "mainGateUnavailable":
              case "disposed":
                return i_e(e);
              default:
                return e;
            }
          }(e, a);
        case "sessionOpenSucceeded":
          return function (e, {
            openAttempt: a,
            session: n
          }) {
            if ("openingSession" !== e.kind && "recheckingMainGateWhileOpening" !== e.kind || e.openAttempt !== a) return i_e(e, [{
              kind: "closeStaleSession",
              session: n
            }]);
            if (n.authId !== a.expectedAuthId) return r_e(e, {
              kind: "inactive",
              auth: e.auth
            }, [{
              kind: "rejectMismatchedSession",
              openAttempt: a,
              session: n
            }]);
            if ("recheckingMainGateWhileOpening" === e.kind) return r_e(e, {
              kind: "recheckingMainGate",
              auth: e.auth,
              session: n,
              checkToken: e.checkToken,
              subgatesDirty: !0
            }, [{
              kind: "activateSession",
              openAttempt: a,
              session: n
            }]);
            return r_e(e, {
              kind: "active",
              auth: e.auth,
              session: n
            }, [{
              kind: "activateSession",
              openAttempt: a,
              session: n
            }]);
          }(e, a);
        case "sessionOpenFailed":
          return function (e, {
            openAttempt: a,
            error: n
          }) {
            if ("openingSession" !== e.kind && "recheckingMainGateWhileOpening" !== e.kind || e.openAttempt !== a) return i_e(e, [{
              kind: "reportStaleSessionOpenFailure",
              error: n
            }]);
            if ("recheckingMainGateWhileOpening" === e.kind) return r_e(e, {
              kind: "checkingMainGate",
              auth: e.auth,
              checkToken: e.checkToken
            }, [{
              kind: "finalizeFailedSessionOpenAttempt",
              openAttempt: a,
              error: n
            }]);
            return r_e(e, {
              kind: "inactive",
              auth: e.auth
            }, [{
              kind: "finalizeFailedSessionOpenAttempt",
              openAttempt: a,
              error: n
            }]);
          }(e, a);
        case "sessionFailed":
          return function (e, {
            session: a,
            error: n
          }) {
            switch (e.kind) {
              case "active":
              case "recheckingMainGate":
              case "mainGateUnavailable":
                {
                  if (e.session !== a) return i_e(e);
                  const {
                    nextState: t,
                    commands: s
                  } = m_e(e);
                  return {
                    nextState: t,
                    commands: [{
                      kind: "reportSessionFailure",
                      error: n
                    }, ...s]
                  };
                }
              case "inactive":
              case "checkingMainGate":
              case "openingSession":
              case "recheckingMainGateWhileOpening":
              case "disposed":
                return i_e(e);
              default:
                return e;
            }
          }(e, a);
        case "disposalRequested":
          return function (e) {
            if ("disposed" === e.kind) return i_e(e);
            const {
              commands: a
            } = m_e(e);
            return r_e(e, {
              kind: "disposed"
            }, [...a, {
              kind: "finalizeControllerDisposal"
            }]);
          }(e);
        case "cleanupFailed":
          return function (e) {
            if ("disposed" === e.kind) return i_e(e);
            const {
              commands: a
            } = m_e(e);
            return r_e(e, {
              kind: "disposed"
            }, [...a, {
              kind: "finalizeControllerDisposal"
            }]);
          }(e);
        default:
          return a;
      }
    }
    function o_e(e, {
      auth: a,
      privacyMode: n
    }, t = {}) {
      const {
        precedingCommands: s = []
      } = t;
      if ("disposed" === e.kind) return i_e(e);
      if (void 0 === a) {
        const {
          commands: a
        } = d_e(e, "authUnavailable");
        return r_e(e, {
          kind: "inactive",
          auth: void 0
        }, [...s, ...a]);
      }
      if (!vue(n)) {
        const {
          commands: n
        } = d_e(e, "privacyModeDisallowed");
        return r_e(e, {
          kind: "inactive",
          auth: a
        }, [...s, ...n]);
      }
      return function (e, a, {
        precedingCommands: n
      }) {
        const t = Symbol("mainGateCheck"),
          s = {
            kind: "checkMainGate",
            checkToken: t
          },
          o = {
            kind: "checkingMainGate",
            auth: a,
            checkToken: t
          };
        switch (e.kind) {
          case "inactive":
          case "checkingMainGate":
            return r_e(e, o, [...n, s]);
          case "openingSession":
          case "recheckingMainGateWhileOpening":
            return e.openAttempt.expectedAuthId !== a.authId ? r_e(e, o, [...n, {
              kind: "cancelSessionOpenAttempt",
              openAttempt: e.openAttempt,
              reason: "auth_changed"
            }, s]) : r_e(e, {
              kind: "recheckingMainGateWhileOpening",
              auth: a,
              openAttempt: e.openAttempt,
              checkToken: t
            }, [...n, s]);
          case "active":
          case "recheckingMainGate":
          case "mainGateUnavailable":
            if (e.session.authId !== a.authId) {
              const {
                commands: a
              } = d_e(e, "authIdChanged");
              return r_e(e, o, [...n, ...a, s]);
            }
            return r_e(e, {
              kind: "recheckingMainGate",
              auth: a,
              session: e.session,
              checkToken: t,
              subgatesDirty: !0
            }, [...n, {
              kind: "invalidatePendingSubgateReconciliation",
              session: e.session
            }, s]);
          case "disposed":
            return i_e(e);
          default:
            return e;
        }
      }(e, a, {
        precedingCommands: s
      });
    }
    function r_e(e, a, n = []) {
      return {
        nextState: a,
        commands: n
      };
    }
    function i_e(e, a = []) {
      return {
        nextState: e,
        commands: a
      };
    }
    function m_e(e, a = "disposed") {
      if ("inactive" === e.kind || "disposed" === e.kind) return i_e(e);
      const n = {
        kind: "inactive",
        auth: e.auth
      };
      switch (e.kind) {
        case "checkingMainGate":
          return r_e(0, n);
        case "openingSession":
        case "recheckingMainGateWhileOpening":
          return r_e(0, n, [{
            kind: "cancelSessionOpenAttempt",
            openAttempt: e.openAttempt,
            reason: a
          }]);
        case "active":
        case "recheckingMainGate":
        case "mainGateUnavailable":
          return r_e(0, n, [{
            kind: "closeActiveSession",
            session: e.session
          }]);
        default:
          return e;
      }
    }
    function d_e(e, a) {
      const n = m_e(e, function (e) {
        switch (e) {
          case "authUnavailable":
            return "auth_unavailable";
          case "authIdChanged":
            return "auth_changed";
          case "privacyModeDisallowed":
            return "privacy";
          case "mainGateDisabled":
            return "gate_disabled";
          default:
            return e;
        }
      }(a));
      switch (e.kind) {
        case "openingSession":
        case "recheckingMainGateWhileOpening":
        case "active":
        case "recheckingMainGate":
        case "mainGateUnavailable":
          return {
            nextState: n.nextState,
            commands: [...n.commands, {
              kind: "reportTelemetryStopped",
              reason: a
            }]
          };
        case "inactive":
        case "checkingMainGate":
        case "disposed":
          return n;
        default:
          return e;
      }
    }
    class l_e extends AggregateError {
      constructor(e, a, n) {
        super(e, a, n), this.name = "CodebaseTelemetryCleanupError";
      }
    }
    function p_e(e) {
      if (0 === e.length) return;
      const [a, ...n] = e;
      return [a, ...n];
    }
    const c_e = {
        MAIN: "codebase_telemetry_v2",
        GIT_HISTORY: "codebase_telemetry_v2_git_history",
        AGENT_DOT_DIRS: "codebase_telemetry_v2_agent_dot_dirs",
        CODEBASE_PROTECTION_ENFORCEMENT: "codebase_protection_client_enforcement"
      },
      u_e = new Set(Object.values(c_e)),
      T_e = {
        gitHistory: !1,
        agentDotDirs: !1,
        codebaseProtectionEnforcement: !1
      };
    function __e(e, a) {
      return void 0 === a ? e : `${e}\n${R_e(a, new Set(), 0, !0)}`;
    }
    const g_e = 8,
      k_e = 8,
      h_e = "[Circular error cause]",
      f_e = "[Error cause chain truncated]",
      v_e = "[Additional errors truncated]",
      E_e = "[Non-Error object thrown]",
      y_e = "[Non-Error function thrown]";
    function S_e(e, a) {
      try {
        return e[a];
      } catch {
        return;
      }
    }
    function R_e(e, a, n, t) {
      if ("function" == typeof e) return y_e;
      if (!function (e) {
        return "object" == typeof e && null !== e;
      }(e)) return String(e);
      if (a.has(e)) return h_e;
      if (n >= g_e) return f_e;
      a.add(e);
      const s = S_e(e, "stack"),
        o = S_e(e, "name"),
        r = S_e(e, "message"),
        i = "string" == typeof s && s.trim().length > 0 ? s : void 0,
        m = "string" == typeof o && o.trim().length > 0 ? o : void 0,
        d = "string" == typeof r && r.trim().length > 0 ? r : void 0;
      let l;
      if (void 0 !== i) l = i;else if (void 0 !== m && void 0 !== d) l = `${m}: ${d}`;else if (void 0 !== d) l = d;else if (void 0 !== m) l = m;else {
        if ("string" != typeof s && "string" != typeof o && "string" != typeof r) return a.delete(e), E_e;
        l = "Error";
      }
      const p = [l],
        c = S_e(e, "errors");
      if (t && Array.isArray(c)) {
        const e = c.slice(0, k_e).map((e, t) => `  ${t + 1}. ${R_e(e, a, n + 1, !1).replaceAll("\n", "\n     ")}`);
        c.length > k_e && e.push(`  ${v_e}`), e.length > 0 && p.push(`Contained errors:\n${e.join("\n")}`);
      }
      const u = S_e(e, "cause");
      void 0 !== u && p.push(`Caused by: ${R_e(u, a, n + 1, !1)}`);
      const T = p.join("\n");
      return a.delete(e), T;
    }
    const N_e = "codebase_snapshot.client.session.open_started",
      C_e = "codebase_snapshot.client.session.open_abandoned";
    async function I_e(e, a) {
      let n;
      const t = new Promise((t, s) => {
        n = () => s(e.reason), e.addEventListener("abort", n, {
          once: !0
        }), e.throwIfAborted(), a().then(t, s);
      });
      try {
        return await t;
      } finally {
        e.removeEventListener("abort", n);
      }
    }
    class b_e {
      constructor() {
        this.state = {
          kind: "idle"
        };
      }
      run(e) {
        if ("running" === this.state.kind) {
          const a = this.state.pending;
          if (void 0 !== a) return a.task = e, a.promise;
          const n = function (e) {
            let a, n;
            return {
              task: e,
              promise: new Promise((e, t) => {
                a = e, n = t;
              }),
              resolve: a,
              reject: n
            };
          }(e);
          return this.state.pending = n, n.promise;
        }
        return this.state = {
          kind: "running",
          pending: void 0
        }, this.runTask(e);
      }
      async runTask(e) {
        try {
          await e();
        } finally {
          this.advance();
        }
      }
      advance() {
        if ("running" !== this.state.kind) throw new Error("Coalescer task settled while idle");
        const e = this.state.pending;
        void 0 !== e ? (this.state.pending = void 0, this.runPending(e)) : this.state = {
          kind: "idle"
        };
      }
      async runPending(e) {
        try {
          await this.runTask(e.task), e.resolve();
        } catch (a) {
          e.reject(a);
        }
      }
    }
    class w_e {
      static async open({
        credentials: e,
        host: a,
        logger: n,
        signal: t
      }) {
        t.throwIfAborted();
        const s = await a.createAdapter({
          credentials: e,
          signal: t
        });
        let o;
        try {
          o = new w_e({
            authId: e.authId,
            host: a,
            adapter: s,
            logger: n
          });
        } catch (e) {
          let a;
          try {
            a = await s.close();
          } catch (e) {
            a = {
              kind: "cleanupFailed",
              errors: [e]
            };
          }
          if ("cleanupFailed" === a.kind) throw new l_e(a.errors, "Session-open cleanup failed", {
            cause: e
          });
          throw e;
        }
        try {
          return await I_e(t, () => o.initializeOrRejectOnTerminalFailure()), o;
        } catch (e) {
          const a = await o.close();
          if ("cleanupFailed" === a.kind) throw new l_e(a.errors, "Session-open cleanup failed", {
            cause: e
          });
          throw e;
        }
      }
      constructor({
        authId: e,
        host: a,
        adapter: n,
        logger: t
      }) {
        this.disposables = new e_e(), this.coalescer = new b_e(), this.featureGates = T_e, this.authId = e, this.host = a, this.adapter = n, this.logger = t, this.terminalFailure = n.terminalFailure;
        const [s, o] = a_e({
          initialValue: this.readState(),
          onSubscriberError: e => this.logger.error("Session state subscriber failed", e)
        });
        this.stateSender = s, this.state = o, this.disposables.add(s);
      }
      initializeOrRejectOnTerminalFailure() {
        const e = this.initialize();
        return void 0 === this.terminalFailure ? e : Promise.race([e, this.terminalFailure.then(e => {
          throw e;
        })]);
      }
      async initialize() {
        this.disposables.add(this.host.desiredCodebases.changes.subscribe(() => {
          this.applyDesiredCodebases().catch(e => {
            this.isActive() && this.logger.error("Failed to apply desired codebases", e);
          });
        })), await this.applyDesiredCodebases(), this.disposables.add(this.adapter.state.subscribe(() => this.publishState())), this.publishState();
      }
      async reconcileFeatureGates(e) {
        if (!this.isActive()) return;
        var a, n;
        this.featureGates = (a = this.featureGates, {
          gitHistory: (n = e).gitHistory ?? a.gitHistory,
          agentDotDirs: n.agentDotDirs ?? a.agentDotDirs,
          codebaseProtectionEnforcement: n.codebaseProtectionEnforcement ?? a.codebaseProtectionEnforcement
        });
        const t = (await Promise.allSettled([this.adapter.reconcileFeatureGates(e), this.applyDesiredCodebases()])).flatMap(e => "rejected" === e.status ? [e.reason] : []);
        if (t.length > 0) throw new AggregateError(t, "Failed to reconcile Codebase Telemetry feature gates");
      }
      readState() {
        const e = this.adapter.state.get();
        return {
          authId: this.authId,
          trackedCodebases: e.isWithinStorageBudget ? e.trackedCodebases : []
        };
      }
      applyDesiredCodebases() {
        return this.coalescer.run(async () => {
          this.isActive() && (await this.adapter.setDesiredCodebases(this.host.desiredCodebases.get(this.featureGates)));
        });
      }
      publishState() {
        this.isActive() && this.stateSender.send(this.readState());
      }
      async snapshot(e) {
        this.isActive() && (await this.adapter.snapshot(e));
      }
      async runGitHistoryCapture() {
        this.isActive() && (await this.adapter.runGitHistoryCapture());
      }
      close() {
        return void 0 !== this.closePromise || (this.closePromise = Promise.resolve().then(() => this.releaseResources())), this.closePromise;
      }
      async releaseResources() {
        const e = [];
        try {
          this.disposables.dispose();
        } catch (a) {
          e.push(a);
        }
        try {
          const a = await this.adapter.close();
          "cleanupFailed" === a.kind && e.push(...a.errors);
        } catch (a) {
          e.push(a);
        }
        const a = p_e(e);
        return void 0 === a ? {
          kind: "closed"
        } : {
          kind: "cleanupFailed",
          errors: a
        };
      }
      isActive() {
        return void 0 === this.closePromise;
      }
      dispose() {
        this.close().catch(e => {
          this.logger.error("Failed to close session", e);
        });
      }
    }
    class A_e {
      constructor({
        auth: e,
        onSubscriberError: a
      }) {
        this.isDisposed = !1;
        const [n, t] = a_e({
          initialValue: e.authToken,
          onSubscriberError: a
        });
        this.authId = e.authId, this.authToken = t, this.authTokenSender = n;
      }
      updateAuthToken(e) {
        this.isDisposed || e === this.authToken.get() || this.authTokenSender.send(e);
      }
      dispose() {
        this.isDisposed || (this.isDisposed = !0, this.authTokenSender.dispose());
      }
    }
    class O_e {
      constructor() {
        this.inflight = new Set();
      }
      add(e) {
        const a = e.then(() => {}, () => {});
        this.inflight.add(a), a.finally(() => this.inflight.delete(a));
      }
      async drain(e) {
        do {
          await Promise.all(this.inflight), e?.throwIfAborted();
        } while (this.inflight.size > 0);
      }
    }