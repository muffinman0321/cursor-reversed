function zqw(t) {
  return t.phase !== "idle" && t.phase !== "complete" && t.phase !== "error";
}
function Vqw(t) {
  switch (t) {
    case "success":
      return "complete";
    case "error":
      return "failed";
    case "cancelled":
      return "cancelled";
    default:
      return t;
  }
}
var T4v,
  Kqw = L({
    "agent-migration-telemetry.js"() {
      "use strict";

      E(), y2i(), T4v = class {
        constructor(t, e, n, i) {
          this._context = t, this._analyticsService = e, this._metricsService = n, this._logService = i, this._startedAtMs = Date.now(), this._pipelineFinished = !1, this._endToEndFinished = !1;
        }
        start() {
          this._trackEvent({
            name: "agent.migration.triggered",
            properties: this._context
          }), this._increment("agent.migration.attempts");
        }
        recordPipelineStatus(t) {
          zqw(t) && this._startStage(t.phase);
        }
        finishPipeline({
          outcome: t,
          error: e,
          completionKind: n
        }) {
          if (this._pipelineFinished) return;
          this._pipelineFinished = !0;
          const i = E3s(e),
            r = n ?? Vqw(t),
            s = this._activeStage?.stage;
          this._finishActiveStage({
            outcome: t,
            failure: i
          });
          const o = this._wallTimeMs(),
            a = {
              ...this._context,
              outcome: t,
              durationMs: o,
              completionKind: r,
              ...(s ? {
                terminalStage: s
              } : {}),
              ...i,
              ...(this._asyncRequestId ? {
                requestId: this._asyncRequestId
              } : {})
            };
          this._trackEvent({
            name: "agent.migration.pipeline_finished",
            properties: a
          }), this._increment("agent.migration.pipeline.runs", {
            outcome: t,
            completion_kind: r,
            failure_category: i?.failureCategory
          }), this._distribution("agent.migration.pipeline.duration_ms", o, {
            outcome: t,
            completion_kind: r
          }), (t !== "success" || this._context.targetKind !== "cloud") && this.finishEndToEnd({
            outcome: t,
            error: e,
            finalState: t === "success" ? "completed" : t === "cancelled" ? "cancelled" : "failed"
          });
        }
        recordFinalizeFailed(t, e) {
          const n = E3s(t),
            i = {
              ...this._context,
              wallTimeMs: this._wallTimeMs(),
              ...n,
              ...(e ? {
                requestId: e
              } : {})
            };
          this._trackEvent({
            name: "agent.migration.finalize_failed",
            properties: i
          }), this._increment("agent.migration.finalize.runs", {
            outcome: "error",
            failure_category: n?.failureCategory
          });
        }
        recordAsyncMigrationStarted(t) {
          if (this._asyncRequestId = t.requestId, !t.requestId) return;
          const e = {
            ...this._context,
            requestId: t.requestId,
            targetAgentId: t.agentId
          };
          this._trackEvent({
            name: "agent.migration.async_started",
            properties: e
          }), this._increment("agent.migration.async.started");
        }
        recordAsyncMigrationCompleted(t) {
          this.finishEndToEnd({
            outcome: "success",
            requestId: t.requestId,
            finalState: this._getCompletedFinalState()
          });
        }
        recordAsyncMigrationFailed(t) {
          this.finishEndToEnd({
            outcome: "error",
            error: t.error,
            requestId: t.requestId,
            finalState: t.restoredAgentId ? "rolled_back" : "failed"
          });
        }
        recordMigrationStageStarted(t) {
          this._startLifecycleStage(t.stage, t.requestId);
        }
        recordMigrationStageCompleted(t) {
          this._finishLifecycleStage({
            outcome: "success",
            requestId: t.requestId
          });
        }
        recordMigrationStageFailed(t) {
          const e = E3s(t.error);
          this._finishLifecycleStage({
            outcome: "error",
            failure: e ?? {
              errorKind: "Error"
            },
            requestId: t.requestId
          }), t.stage === "cloud_finalize_source" && this.recordFinalizeFailed(t.error, t.requestId), t.stage === "cloud_flush_pending_queue" ? this._recordPostHandoffFailure("flush") : t.stage === "cloud_finalize_source" && this._recordPostHandoffFailure("finalize");
        }
        finishEndToEnd({
          outcome: t,
          error: e,
          requestId: n,
          finalState: i
        }) {
          if (this._endToEndFinished) return;
          this._endToEndFinished = !0;
          const r = E3s(e),
            s = this._wallTimeMs(),
            o = {
              ...this._context,
              outcome: t,
              durationMs: s,
              finalState: i,
              ...r,
              ...(n ? {
                requestId: n
              } : {})
            };
          this._trackEvent({
            name: "agent.migration.end_to_end_finished",
            properties: o
          }), this._increment("agent.migration.end_to_end.runs", {
            outcome: t,
            final_state: i,
            failure_category: r?.failureCategory
          }), this._distribution("agent.migration.end_to_end.duration_ms", s, {
            outcome: t,
            final_state: i
          });
        }
        _startStage(t) {
          this._activeStage?.stage !== t && (this._finishActiveStage({
            outcome: "success"
          }), this._activeStage = {
            stage: t,
            startedAtMs: Date.now()
          });
        }
        _finishActiveStage({
          outcome: t,
          failure: e
        }) {
          const n = this._activeStage;
          n && (this._activeStage = void 0, this._recordStageFinished({
            stage: n.stage,
            outcome: t,
            durationMs: Date.now() - n.startedAtMs,
            failure: e,
            requestId: n.requestId,
            stageKind: "pipeline"
          }));
        }
        _startLifecycleStage(t, e) {
          this._activeLifecycleStage?.stage !== t && (this._finishLifecycleStage({
            outcome: "success"
          }), this._activeLifecycleStage = {
            stage: t,
            startedAtMs: Date.now(),
            requestId: e
          });
        }
        _finishLifecycleStage({
          outcome: t,
          failure: e,
          requestId: n
        }) {
          const i = this._activeLifecycleStage;
          i && (this._activeLifecycleStage = void 0, this._recordStageFinished({
            stage: i.stage,
            outcome: t,
            durationMs: Date.now() - i.startedAtMs,
            failure: e,
            requestId: n ?? i.requestId,
            stageKind: "lifecycle"
          }));
        }
        _recordStageFinished({
          stage: t,
          outcome: e,
          durationMs: n,
          failure: i,
          requestId: r,
          stageKind: s
        }) {
          const o = {
            ...this._context,
            stage: t,
            stageKind: s,
            outcome: e,
            durationMs: n,
            wallTimeMs: this._wallTimeMs(),
            ...i,
            ...(r ? {
              requestId: r
            } : {})
          };
          this._trackEvent({
            name: "agent.migration.stage_finished",
            properties: o
          }), this._increment("agent.migration.stage.runs", {
            stage: t,
            stage_kind: s,
            outcome: e,
            failure_category: i?.failureCategory
          }), this._distribution("agent.migration.stage.duration_ms", n, {
            stage: t,
            stage_kind: s,
            outcome: e
          });
        }
        _recordPostHandoffFailure(t) {
          if (this._postHandoffFailure === void 0) {
            this._postHandoffFailure = t;
            return;
          }
          this._postHandoffFailure !== t && (this._postHandoffFailure = "flush_and_finalize");
        }
        _getCompletedFinalState() {
          switch (this._postHandoffFailure) {
            case void 0:
              return "completed";
            case "flush":
              return "completed_with_flush_error";
            case "finalize":
              return "completed_with_finalize_error";
            case "flush_and_finalize":
              return "completed_with_post_handoff_errors";
            default:
              return this._postHandoffFailure;
          }
        }
        _wallTimeMs() {
          return Date.now() - this._startedAtMs;
        }
        _metricTags(t = {}) {
          const e = {
            direction: this._context.direction,
            source_kind: this._context.sourceKind,
            target_kind: this._context.targetKind,
            source_env: this._context.sourceEnv,
            dest_env: this._context.destEnv,
            entrypoint: this._context.entrypoint,
            ...t
          };
          return Object.fromEntries(Object.entries(e).filter(n => typeof n[1] == "string"));
        }
        _increment(t, e) {
          try {
            this._metricsService.increment({
              stat: t,
              value: 1,
              tags: this._metricTags(e)
            });
          } catch (n) {
            this._logService.warn("[AgentMigrationTelemetry] Failed to record migration metric.", n);
          }
        }
        _distribution(t, e, n) {
          try {
            this._metricsService.distribution({
              stat: t,
              value: e,
              tags: this._metricTags(n)
            });
          } catch (i) {
            this._logService.warn("[AgentMigrationTelemetry] Failed to record migration metric.", i);
          }
        }
        _trackEvent(t) {
          try {
            switch (t.name) {
              case "agent.migration.triggered":
                this._analyticsService.trackEvent(t.name, t.properties);
                break;
              case "agent.migration.async_started":
                this._analyticsService.trackEvent(t.name, t.properties);
                break;
              case "agent.migration.stage_finished":
                this._analyticsService.trackEvent(t.name, t.properties);
                break;
              case "agent.migration.pipeline_finished":
                this._analyticsService.trackEvent(t.name, t.properties);
                break;
              case "agent.migration.end_to_end_finished":
                this._analyticsService.trackEvent(t.name, t.properties);
                break;
              case "agent.migration.finalize_failed":
                this._analyticsService.trackEvent(t.name, t.properties);
                break;
              default:
                {
                  const e = t;
                }
            }
          } catch (e) {
            this._logService.warn("[AgentMigrationTelemetry] Failed to record migration analytics.", e);
          }
        }
      };
    }
  });
function E4v(t) {
  const e = new Uint8Array(t);
  return globalThis.crypto.getRandomValues(e), e2(Ar.wrap(e), !1, !0);
}
async function I4v(t) {
  const e = new TextEncoder().encode(t),
    n = await globalThis.crypto.subtle.digest("SHA-256", e);
  return Array.from(new Uint8Array(n)).map(i => i.toString(16).padStart(2, "0")).join("");
}
function x4v(t) {
  switch (t) {
    case "cloud-agent":
      return _wi.GLASS_CLOUD_AGENT;
    case "diff":
      return _wi.GLASS_DIFF;
    case "automations":
      return _wi.GLASS_AUTOMATIONS;
  }
}
function Yqw(t) {
  switch (t) {
    case "cloud-agent":
      return nIn.GLASS_CLOUD_AGENT;
    case "diff":
      return nIn.GLASS_DIFF;
    case "automations":
      return nIn.GLASS_AUTOMATIONS;
  }
}
function Xqw(t) {
  if (t !== void 0) try {
    const e = JSON.parse(t);
    return typeof e.flowId != "string" || typeof e.state != "string" || typeof e.verifier != "string" || typeof e.source != "string" || typeof e.expiresAtMs != "number" ? void 0 : {
      flowId: e.flowId,
      state: e.state,
      verifier: e.verifier,
      source: e.source,
      githubRepo: typeof e.githubRepo == "string" ? e.githubRepo : void 0,
      instanceHost: typeof e.instanceHost == "string" ? e.instanceHost : void 0,
      shouldInstall: e.shouldInstall === !0,
      expiresAtMs: e.expiresAtMs
    };
  } catch {
    return;
  }
}
function Qqw({
  url: t,
  instanceHost: e
}) {
  if (e === void 0 || e === "") return !1;
  try {
    const n = new URL(t);
    return n.protocol === "https:" && n.username === "" && n.password === "" && n.host.toLowerCase() === e.toLowerCase();
  } catch {
    return !1;
  }
}
function Zqw(t, e) {
  if (e !== void 0) return t.data.value.githubRepos.some(n => n.url === e);
}
function Jqw(t) {
  const e = t.pendingFlow.shouldInstall || t.payload.installationId !== void 0 && t.payload.installationId !== "",
    n = t.payload.gheApplication !== void 0 && t.payload.gheApplication !== "" ? "GitHub Enterprise" : "GitHub";
  return e && t.targetRepoAccessible === !0 ? "Repository access granted. Cloud Agent setup is refreshing." : e ? `${n} app access updated. Cloud Agent setup is refreshing.` : `${n} connected. Cloud Agent setup is refreshing.`;
}
var T2t,
  A4v,
  I3s,
  koc,
  hEe,
  R4v,
  x3s,
  aYe = L({
    "glass-github-connect-service.js"() {
      "use strict";

      E(), Mu(), Kg(), Xn(), za(), bi(), qt(), Ve(), Un(), kt(), xS(), xls(), Ug(), Ss(), jc(), bs(), Dp(), ree(), Cu(), xc(), Bb(), fu(), T2t = "glass_direct_github_connect", A4v = "cursor.githubConnect.completeCallback", I3s = "cursor/glass.githubConnect.pendingFlow", koc = 32, hEe = gl("glassGithubConnectService"), R4v = class {
        constructor(t) {
          this._storageService = t;
        }
        get() {
          return Xqw(this._storageService.get(I3s, qo.APPLICATION));
        }
        set(t) {
          this._storageService.store(I3s, JSON.stringify(t), qo.APPLICATION, qg.USER);
        }
        clear() {
          this._storageService.remove(I3s, qo.APPLICATION);
        }
      }, us.registerCommand(A4v, (t, e) => t.get(hEe).completeGithubConnectFlow(e)), us.registerCommand(Ils, async (t, e) => {
        const n = t.get(hEe);
        return t.get(Pr).checkFeatureGate(T2t, {
          disableExposureLog: !0
        }) ? (await n.startGithubConnectFlow({
          source: "cloud-agent",
          githubRepo: e.githubRepo,
          gheApplication: e.gheApplication,
          instanceHost: e.instanceHost,
          forceOauth: e.forceOauth
        }), !0) : !1;
      }), x3s = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this._aiService = t, this._analyticsService = e, this._cloudEnvironmentTemplateService = n, this._alertDialogService = i, this._logService = r, this._notificationService = s, this._openerService = o, this._onDidConnect = this._register(new Ze()), this.onDidConnect = this._onDidConnect.event, this._pendingFlowExpiryTimeout = this._register(new ei()), this._startFlight = this._register(new hJ()), this.busy = new aa(!1), this.completingConnect = new aa(!1), this._pendingFlowStore = new R4v(a);
        }
        _setBusy(t) {
          this.busy.set(t);
        }
        _setCompletingConnect(t) {
          this.completingConnect.set(t);
        }
        resetHandoffBusy() {
          this.completingConnect.value || this._setBusy(!1);
        }
        _clearPendingFlow() {
          this._pendingFlowStore.clear(), this._pendingFlowExpiryTimeout.clear();
        }
        _schedulePendingFlowExpiry(t) {
          this._pendingFlowExpiryTimeout.value = $l(() => {
            const e = this._pendingFlowStore.get();
            e?.state !== t.state || e.expiresAtMs > Date.now() || (this._clearPendingFlow(), this._setBusy(!1));
          }, Math.max(t.expiresAtMs - Date.now(), 0));
        }
        async startGithubConnectFlow(t) {
          this._startFlight.invalidate(), this._setBusy(!0);
          try {
            await this._startFlight.run(e => this._startFlow(t, e));
          } catch (e) {
            if (Ra(e)) return;
            throw e;
          }
        }
        async _startFlow(t, e) {
          try {
            this._analyticsService.trackEvent("glass.github_connect_direct.started", {
              source: t.source
            });
            const n = E4v(koc),
              i = await this._aiService.dashboardClient();
            e.throwIfStale();
            const r = await i.prepareGithubConnectFlow(new yZr({
              githubRepo: t.githubRepo ?? "",
              gheApplication: t.gheApplication,
              source: x4v(t.source),
              connectSource: Yqw(t.source),
              verifierHash: await I4v(n),
              forceOauth: t.forceOauth === !0
            }));
            e.throwIfStale();
            const s = {
              flowId: r.flowId,
              state: r.state,
              verifier: n,
              source: t.source,
              githubRepo: t.githubRepo,
              instanceHost: t.instanceHost,
              shouldInstall: r.shouldInstall,
              expiresAtMs: Number(r.expiresAtMs)
            };
            this._pendingFlowStore.set(s), this._schedulePendingFlowExpiry(s), this._analyticsService.trackEvent("glass.github_connect_direct.github_opened", {
              source: t.source
            }), await this._openGithubUrl({
              url: r.githubUrl,
              instanceHost: t.instanceHost
            });
          } catch (n) {
            if (!e.isCurrent()) return;
            throw this._clearPendingFlow(), this._setBusy(!1), n;
          }
        }
        async completeGithubConnectFlow(t) {
          const e = this.busy.value;
          this._setBusy(!0), this._setCompletingConnect(!0);
          let n = "done";
          try {
            n = await this._completeGithubConnectFlow(t);
          } finally {
            this._setCompletingConnect(!1), n === "ignored" ? this._setBusy(e) : n === "done" && this._setBusy(!1);
          }
        }
        async _refreshCloudGithubState() {
          await this._cloudEnvironmentTemplateService.refreshGitRepoEnvironmentTemplates();
        }
        _readPendingFlowForCallback(t) {
          const e = this._pendingFlowStore.get();
          return e === void 0 || e.expiresAtMs < Date.now() ? (this._notificationService.notify({
            severity: ii.Error,
            message: "Your GitHub connection session expired. Please try connecting again."
          }), this._clearPendingFlow(), {
            kind: "failed"
          }) : e.state !== t.state ? (this._logService.info("[GlassGithubConnectService] ignoring a GitHub callback for a superseded flow"), {
            kind: "superseded"
          }) : t.error !== void 0 ? (this._notificationService.notify({
            severity: ii.Error,
            message: "GitHub did not complete the connection. Please try again."
          }), this._clearPendingFlow(), {
            kind: "failed"
          }) : {
            kind: "ready",
            flow: e
          };
        }
        async _completeGithubConnectFlow(t) {
          this._analyticsService.trackEvent("glass.github_connect_direct.callback_received");
          const e = this._readPendingFlowForCallback(t);
          if (e.kind === "superseded") return "ignored";
          if (e.kind === "failed") return "done";
          const n = e.flow;
          try {
            const i = await this._aiService.dashboardClient(),
              r = await i.completeGithubConnectFlow(new aWa({
                state: t.state,
                verifier: n.verifier,
                code: t.code ?? "",
                installationId: t.installationId ?? "",
                setupAction: t.setupAction ?? "",
                gheApplication: t.gheApplication
              }));
            this._clearPendingFlow();
            const s = await this._handleCompletedFlow({
              dashboardClient: i,
              payload: t,
              pendingFlow: n,
              response: r
            });
            if (s === "not-connected") return "done";
            if (this._analyticsService.trackEvent("glass.github_connect_direct.complete_success", {
              source: n.source
            }), this._onDidConnect.fire(), s === "pending-approval") return this._trackRepoAccessResolved(n, "pending_admin_approval"), "done";
            try {
              const o = await this._maybeContinueGithubAppInstall({
                pendingFlow: n,
                payload: t,
                source: n.source,
                githubRepo: n.githubRepo,
                gheApplication: t.gheApplication
              });
              return this._trackRepoAccessResolved(n, o), o === "install_browser_opened" ? "waiting-for-callback" : "done";
            } catch (o) {
              return this._logService.error("[GlassGithubConnectService] failed to continue GitHub app install", o), this._clearPendingFlow(), this._notificationService.notify({
                severity: ii.Warning,
                message: "GitHub connected, but Cursor could not open repository access setup. Please try granting repo access again."
              }), this._trackRepoAccessResolved(n, "install_failed"), "done";
            }
          } catch (i) {
            return this._logService.error("[GlassGithubConnectService] failed to complete GitHub connect flow", i), this._analyticsService.trackEvent("glass.github_connect_direct.complete_error", {
              source: n.source
            }), this._notificationService.notify({
              severity: ii.Error,
              message: "Failed to connect GitHub. Please try again."
            }), "done";
          }
        }
        async _handleCompletedFlow(t) {
          const {
            dashboardClient: e,
            payload: n,
            pendingFlow: i,
            response: r
          } = t;
          if (r.outcome === SZr.PENDING_APPROVAL) return this._notificationService.notify({
            severity: ii.Info,
            message: "GitHub installation request sent to your admin."
          }), "pending-approval";
          if (r.outcome === SZr.NEEDS_CONFIRMATION) {
            if (this._analyticsService.trackEvent("glass.github_connect_direct.confirmation_shown", {
              source: i.source
            }), !(await this._alertDialogService.confirm({
              title: "Link GitHub account",
              description: r.githubLogin ? `Link GitHub account ${r.githubLogin} to your current Cursor account?` : "Link this GitHub account to your current Cursor account?",
              primaryLabel: "Link Account"
            }))) return this._notificationService.notify({
              severity: ii.Warning,
              message: "GitHub connection was not confirmed."
            }), "not-connected";
            await e.confirmGithubInstallation(new dWa({
              confirmationCode: r.confirmationCode
            })), this._analyticsService.trackEvent("glass.github_connect_direct.confirmation_success", {
              source: i.source
            });
          }
          return await this._refreshCloudGithubState(), this._notificationService.notify({
            severity: ii.Info,
            message: Jqw({
              pendingFlow: i,
              payload: n,
              targetRepoAccessible: Zqw(this._cloudEnvironmentTemplateService, i.githubRepo)
            })
          }), "connected";
        }
        async _maybeContinueGithubAppInstall(t) {
          if (t.payload.installationId !== void 0 && t.payload.installationId !== "") return "granted_in_callback";
          const e = await this._aiService.dashboardClient(),
            n = E4v(koc),
            i = await e.prepareGithubConnectFlow(new yZr({
              githubRepo: t.githubRepo ?? "",
              gheApplication: t.gheApplication,
              source: x4v(t.source),
              verifierHash: await I4v(n)
            }));
          if (!i.shouldInstall) return t.githubRepo !== void 0 && t.githubRepo !== "" && this._cloudEnvironmentTemplateService.markGithubRepoAccessible(t.githubRepo), "install_not_required";
          const r = {
            flowId: i.flowId,
            state: i.state,
            verifier: n,
            source: t.source,
            githubRepo: t.githubRepo,
            instanceHost: t.pendingFlow.instanceHost,
            shouldInstall: i.shouldInstall,
            expiresAtMs: Number(i.expiresAtMs)
          };
          return this._pendingFlowStore.set(r), this._schedulePendingFlowExpiry(r), await this._openGithubUrl({
            url: i.githubUrl,
            instanceHost: t.pendingFlow.instanceHost
          }), this._notificationService.notify({
            severity: ii.Info,
            message: "Cursor still needs GitHub app access to this repository. Finish setup in your browser."
          }), "install_browser_opened";
        }
        async _openGithubUrl(t) {
          await this._openerService.open(t.url, {
            openExternal: !0,
            fromUserGesture: !0,
            skipValidation: Qqw(t)
          });
        }
        _trackRepoAccessResolved(t, e) {
          this._analyticsService.trackEvent("glass.github_connect_direct.repo_access_resolved", {
            outcome: e,
            source: t.source,
            installHandoffReturn: t.shouldInstall
          });
        }
      }, x3s = Ae([F(0, Ql), F(1, Zr), F(2, $1), F(3, zX), F(4, Lc), F(5, el), F(6, eb), F(7, Vu)], x3s), Cn(hEe, x3s, 1, 1);
    }
  }),
  Nw,
  P4v = L({
    "glass-modal-service.contract.js"() {
      "use strict";

      E(), kt(), Nw = gl("glassModalService");
    }
  });
function M4v(t) {
  return t === "diagnostics" || t === "indexed-agent-search-dev-tools" || t === "chat-switch-trace-dev-tools";
}
function ezw(t, e) {
  let n = "";
  for (const i of t) i.open && !M4v(i.id) && (n = i.id);
  return n === "" && e ? "palette" : n;
}
function l5n(t, e) {
  return t?.id === e;
}
function D4v(t, e) {
  return t === "palette" && e?.props !== void 0 ? {
    id: t,
    open: !1,
    props: e.props
  } : {
    id: t,
    open: !1
  };
}
function N4v(t) {
  if (!(t === null || typeof t != "object" || !("onClose" in t) || typeof t.onClose != "function")) return t.onClose;
}
function tzw(t, e) {
  return {
    next: D4v(t, e),
    onClose: N4v(e?.props)
  };
}
function L4v(t) {
  for (const e of t) if (e !== void 0) try {
    e();
  } catch (n) {
    Sr(n);
  }
}
var woc,
  O4v,
  kce = L({
    "glass-modal-service.js"() {
      "use strict";

      E(), bi(), Un(), P4v(), P4v(), woc = {
        palette: 1,
        "recent-agent-switcher": 1,
        "configure-ssh-workspace": 2,
        "configure-wsl-workspace": 2,
        "github-connect": 2,
        "env-setup": 2,
        diagnostics: 3,
        "indexed-agent-search-dev-tools": 3,
        "chat-switch-trace-dev-tools": 3,
        "startup-performance": 3,
        storage: 3,
        "workspace-metadata": 3,
        "explorer-orchestrator-cache": 3,
        "theme-builder": 2,
        "clone-repository": 2,
        "workspace-trust": 3,
        "quit-background-terminals": 3,
        "quit-streaming-agents": 3,
        "create-file-tree-item": 2,
        "create-project": 3,
        "preview-staged-projects": 3,
        "edit-workspace": 2,
        "claude-code-import": 2,
        "heavy-load": 3,
        "buy-credits": 4
      }, O4v = class {
        constructor() {
          this.state = new Map(), this.listeners = new Set();
        }
        openModal(t, e) {
          const n = woc[t],
            i = [];
          for (const [s, o] of this.state) if (o.open && woc[s] <= n) {
            const a = tzw(s, l5n(o, s) ? o : void 0);
            this.state.set(s, a.next), i.push(a.onClose);
          }
          const r = e === void 0 ? {
            id: t,
            open: !0
          } : {
            id: t,
            open: !0,
            props: e
          };
          this.state.set(t, r), this.notify(), L4v(i);
        }
        openPalette(t) {
          this.openModal("palette", t);
        }
        getProps(t) {
          const e = this.state.get(t);
          if (l5n(e, t)) return e.props;
        }
        updateModalProps(t, e) {
          const n = this.state.get(t);
          if (!l5n(n, t)) return;
          const r = {
            ...(n.props ?? {}),
            ...e
          };
          this.state.set(t, {
            id: t,
            open: n.open,
            props: r
          }), this.notify();
        }
        closeModal(t) {
          const e = this.state.get(t);
          e?.open && (this.state.set(t, D4v(t, l5n(e, t) ? e : void 0)), this.notify());
        }
        isOpen(t) {
          return this.state.get(t)?.open ?? !1;
        }
        subscribe(t) {
          return this.listeners.add(t), t(new Map(this.state)), () => {
            this.listeners.delete(t);
          };
        }
        resetAll() {
          if (this.state.size === 0) return;
          const t = [];
          for (const [e, n] of this.state) n.open && t.push(N4v(l5n(n, e) ? n.props : void 0));
          this.state.clear(), this.notify(), L4v(t);
        }
        notify() {
          const t = new Map(this.state);
          for (const e of this.listeners) try {
            e(t);
          } catch (n) {
            Sr(n);
          }
        }
      }, Cn(Nw, O4v, 1, 1);
    }
  });
function F4v(t) {
  const e = t.hasTeam ? t.teamAllowsPrivateWorkers : t.userAllowsPrivateWorkers,
    n = t.hasTeam ? t.teamAllowsRemoteControl || t.teamAllowsPrivateWorkers : !0,
    i = t.hasTeam && t.teamAllowsPrivateWorkers && t.teamRequiresPrivateWorkers,
    r = e !== !1 || t.hasTeam && n === !0 || t.allowSharedPrivateWorkerAssignment;
  return {
    selfHostedAvailable: e,
    remoteControlAvailable: n,
    requirePrivateWorkers: i,
    shouldLoadPrivateWorkers: r
  };
}
function nzw(t, e) {
  return t.selfHostedAvailable === e.selfHostedAvailable && t.remoteControlAvailable === e.remoteControlAvailable && t.requirePrivateWorkers === e.requirePrivateWorkers && t.shouldLoadPrivateWorkers === e.shouldLoadPrivateWorkers;
}
var uBi,
  A3s,
  R3s = L({
    "glass-private-worker-gating-service.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), jc(), Jy(), Rs(), bs(), uBi = gl("glassPrivateWorkerGatingService"), A3s = class extends at {
        constructor(t, e, n, i) {
          super(), this.aiService = t, this.adminSettingsService = e, this.authenticationService = n, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._personalSettingsFetchToken = 0, this._hasTeam = this.authenticationService.getTeamId() !== void 0, this._userAllowsPrivateWorkers = void 0;
          const r = i.getFeatureGateProperty("allow_shared_private_worker_assignment"),
            s = () => {
              const u = this.adminSettingsService.getCached().backgroundAgentSettings;
              return {
                hasTeam: this._hasTeam,
                teamAllowsPrivateWorkers: u?.allowPrivateWorkers === !0,
                teamAllowsRemoteControl: u?.allowRemoteControl === !0,
                teamRequiresPrivateWorkers: u?.requirePrivateWorkers === !0,
                userAllowsPrivateWorkers: this._userAllowsPrivateWorkers,
                allowSharedPrivateWorkerAssignment: r.nonReactive() === !0
              };
            };
          this._snapshot = F4v(s());
          const o = () => {
            const u = F4v(s());
            nzw(this._snapshot, u) || (this._snapshot = u, this._onDidChange.fire(u));
          };
          this._register(this.adminSettingsService.onDidChange(o)), this._register(r.event(o));
          const a = () => {
              this._refetchPersonalSettings(o), o();
            },
            l = this.authenticationService.onDidChangeTeamIds(u => {
              this._hasTeam = u.length > 0, a();
            });
          this._register(l);
          const c = () => {
            this._hasTeam = this.authenticationService.getTeamId() !== void 0, a();
          };
          this.authenticationService.addLoginChangedListener(c), this._register({
            dispose: () => {
              this.authenticationService.removeLoginChangedListener(c);
            }
          }), this._refetchPersonalSettings(o);
        }
        getSnapshot() {
          return this._snapshot;
        }
        _refetchPersonalSettings(t) {
          const e = ++this._personalSettingsFetchToken;
          if (!this.authenticationService.isAuthenticated()) {
            this._userAllowsPrivateWorkers = !1, t?.();
            return;
          }
          if (this._hasTeam) {
            this._userAllowsPrivateWorkers = !1, t?.();
            return;
          }
          this._userAllowsPrivateWorkers = void 0, (async () => {
            try {
              const n = await this.aiService.getBackgroundComposerUserSettings();
              if (e !== this._personalSettingsFetchToken) return;
              this._userAllowsPrivateWorkers = n.allowPrivateWorkers === !0;
            } catch {
              if (e !== this._personalSettingsFetchToken) return;
              this._userAllowsPrivateWorkers = !1;
            } finally {
              e === this._personalSettingsFetchToken && t?.();
            }
          })();
        }
      }, A3s = Ae([F(0, Ql), F(1, fb), F(2, ts), F(3, Pr)], A3s), Cn(uBi, A3s, 1, 1);
    }
  });
function NcR(t) {
  return t;
}
function dBi(t) {
  const {
    name: e,
    activeWorkers: n,
    totalWorkers: i,
    lastSeenAtMs: r
  } = t;
  return {
    name: e,
    activeWorkers: n,
    totalWorkers: i,
    isBusy: i > 0 && n === i,
    ...(r !== void 0 ? {
      lastSeenAtMs: r
    } : {})
  };
}
function izw(t) {
  if (t.repoOwner && t.repoName) return `${t.repoOwner}/${t.repoName}`;
}
function rzw(t) {
  if (t.repoUrl && t.repoUrl.length > 0) return t.repoUrl;
}
function szw(t) {
  const e = t.labels.find(n => n.key === Coc)?.value.trim();
  return e && e.length > 0 ? e : c5n;
}
function P3s(t, e) {
  return t === c5n ? e === c5n ? 0 : -1 : e === c5n ? 1 : t.localeCompare(e);
}
function B4v(t) {
  const e = new Map();
  for (const n of t) {
    const i = izw(n),
      r = rzw(n);
    if (!i || !r) continue;
    const s = szw(n);
    let o = e.get(i);
    o || (o = {
      repoLabel: i,
      repoUrl: r,
      pools: new Map()
    }, e.set(i, o));
    const a = o.pools.get(s) ?? {
      activeWorkers: 0,
      totalWorkers: 0
    };
    a.totalWorkers += 1, n.isInUse && (a.activeWorkers += 1), o.pools.set(s, a);
  }
  return [...e.values()].map(n => {
    const i = n.repoLabel,
      r = [...n.pools.entries()].filter(([, s]) => s.totalWorkers > 0).sort(([s], [o]) => P3s(s, o)).map(([s, o]) => dBi({
        name: s,
        activeWorkers: o.activeWorkers,
        totalWorkers: o.totalWorkers
      }));
    return {
      repoLabel: n.repoLabel,
      repoUrl: n.repoUrl,
      displayName: i,
      pools: r
    };
  }).sort((n, i) => n.displayName.localeCompare(i.displayName));
}
async function U4v(t, e = {}) {
  const n = e.timeoutMs ?? D3s,
    i = [];
  let r;
  for (let s = 0; s < $4v; s++) {
    const o = await t.listPrivateWorkers({
      pageSize: j4v,
      listScope: wIn.TEAM_POOL,
      ...(r !== void 0 ? {
        pageToken: r
      } : {})
    }, {
      headers: {
        "x-private-worker-repo-discovery": "true"
      },
      timeoutMs: n,
      ...(e.signal !== void 0 ? {
        signal: e.signal
      } : {})
    });
    for (const a of o.workers) i.push({
      isInUse: a.isInUse,
      labels: a.labels.filter(l => l.key === Coc),
      repoUrl: a.repoUrl || void 0,
      repoOwner: a.repoOwner,
      repoName: a.repoName
    });
    if (!o.nextPageToken || o.nextPageToken.length === 0) break;
    r = o.nextPageToken;
  }
  return i;
}