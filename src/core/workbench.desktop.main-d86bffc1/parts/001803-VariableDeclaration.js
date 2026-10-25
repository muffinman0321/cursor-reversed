var m3h,
  wD_ = W({
    "agentHostPrivateInferenceChatTitle.js"() {
      "use strict";

      I(), gn(), Lr(), m3h = 12e4;
    }
  }),
  hpe,
  Hir,
  dye = W({
    "agentHostProviderService.js"() {
      "use strict";

      I(), Ct(), we(), Nhe(), Mn(), nt(), Tp(), hpe = vn("agentHostProviderService"), Hir = class extends Ee {
        constructor(e) {
          super(), this._metricsService = e, this._handler = new S8(), this._onDidChangeRegistration = this._register(new be()), this.onDidChangeRegistration = this._onDidChangeRegistration.event, this._onDidChangePrivateInferenceCatalog = this._register(new be()), this.onDidChangePrivateInferenceCatalog = this._onDidChangePrivateInferenceCatalog.event, this._registrations = 0;
        }
        registerHandler(e) {
          const t = Date.now(),
            n = t - (this._lastRegistrationChangeAtMs ?? performance.timeOrigin),
            i = this._registrations === 0 ? "first" : "reregister",
            r = this._handler.set(e),
            s = e.onDidChangePrivateInferenceCatalog?.(() => {
              this._onDidChangePrivateInferenceCatalog.fire();
            });
          return this._registrations++, this._lastRegistrationChangeAtMs = t, this._metricsService.distribution({
            stat: "cursor.agent_host.provider_registered_gap_ms",
            value: n,
            tags: {
              kind: i
            }
          }), this._onDidChangeRegistration.fire(), en(() => {
            s?.dispose(), r.dispose(), this._lastRegistrationChangeAtMs = Date.now(), this._metricsService.increment({
              stat: "cursor.agent_host.provider_unregistered"
            }), this._onDidChangeRegistration.fire();
          });
        }
        hasProvider() {
          return this._handler.getState().state === "fulfilled";
        }
        providerLoop() {
          const e = this._handler.getState();
          return e.state === "fulfilled" ? e.value.loop : void 0;
        }
        getRegistrationDiagnostics() {
          const e = this._handler.getState().state;
          return {
            state: e,
            generation: this._handler.peekWriteVersion(),
            msSinceLastChange: this._lastRegistrationChangeAtMs === void 0 ? -1 : Date.now() - this._lastRegistrationChangeAtMs,
            registrations: this._registrations,
            reason: e === "fulfilled" ? "registered" : this._registrations === 0 ? "never_registered" : "unregistered"
          };
        }
        async waitForProviderRegistration(e) {
          await zg(this._handler, e);
        }
        async createSession(e, t) {
          await (await zg(this._handler)).createSession(e, t);
        }
        async ensureLoaded(e) {
          return (await zg(this._handler)).ensureLoaded(e);
        }
        async forkSession(e, t) {
          return (await zg(this._handler)).forkSession(e, t);
        }
        async listSessions(e) {
          return (await zg(this._handler)).listSessions(e);
        }
        async *watchSessions(e, t) {
          yield* (await zg(this._handler)).watchSessions(e, t);
        }
        async sendMessage(e, t) {
          return (await zg(this._handler)).sendMessage(e, t);
        }
        async sendAction(e, t) {
          return (await zg(this._handler)).sendAction(e, t);
        }
        async offerRequestContextOverlay(e, t) {
          await (await zg(this._handler)).offerRequestContextOverlay?.(e, t);
        }
        async deleteSession(e) {
          return (await zg(this._handler)).deleteSession(e);
        }
        async interruptTurn(e) {
          return (await zg(this._handler)).interruptTurn(e);
        }
        async cancelQueuedTurn(e) {
          return (await zg(this._handler)).cancelQueuedTurn(e);
        }
        async respondToInteraction(e) {
          return (await zg(this._handler)).respondToInteraction(e);
        }
        async *watchSessionInteractions(e) {
          yield* (await zg(this._handler)).watchSessionInteractions(e);
        }
        async *watchSessionBackgroundWork(e) {
          yield* (await zg(this._handler)).watchSessionBackgroundWork(e);
        }
        async *watchSessionTurnLifecycle(e) {
          yield* (await zg(this._handler)).watchSessionTurnLifecycle(e);
        }
        async *watchTurns(e) {
          yield* (await zg(this._handler)).watchTurns(e);
        }
        async abortBackgroundWork(e) {
          return (await zg(this._handler)).abortBackgroundWork(e);
        }
        async abortAllBackgroundWork(e) {
          return (await zg(this._handler)).abortAllBackgroundWork(e);
        }
        async *attachSession(e, t) {
          yield* (await zg(this._handler)).attachSession(e, t);
        }
        async getSessionBlobs(e) {
          return (await zg(this._handler)).getSessionBlobs(e);
        }
        async *readFile(e, t) {
          yield* (await zg(this._handler)).readFile(e, t);
        }
        async listWorkspaces(e) {
          return (await zg(this._handler)).listWorkspaces(e);
        }
        async setSessionTitle(e) {
          return (await zg(this._handler)).setSessionTitle(e);
        }
        async fetchPrivateInferenceCatalog() {
          return (await zg(this._handler)).fetchPrivateInferenceCatalog();
        }
        async fetchPromptQualityReport(e) {
          return (await zg(this._handler)).fetchPromptQualityReport(e);
        }
        async generatePrivateInferenceChatTitle(e, t) {
          return (await zg(this._handler)).generatePrivateInferenceChatTitle(e, t);
        }
      }, Hir = re([C(0, yp)], Hir), un(hpe, Hir, 1);
    }
  });
function CD_(e) {
  const t = e.requestedModel,
    n = t?.modelId.trim();
  if (t !== void 0 && n) return {
    modelId: n,
    parameters: t.parameters.map(r => ({
      id: r.id,
      value: r.value
    })),
    maxMode: t.maxMode
  };
  const i = e.modelId?.trim();
  if (i) return {
    modelId: i,
    parameters: void 0,
    maxMode: e.modelDetails?.maxMode
  };
}
function TD_(e, t, n) {
  const i = e.modelConfigService.getSelectedModelsForComposer(t),
    r = i.length === 1 ? i[0] : void 0;
  if (r === void 0 || r.modelId !== n.modelId || n.maxMode !== void 0 && e.modelConfigService.getEffectiveModelConfigForComposer(t).maxMode === !0 !== n.maxMode) return !1;
  if (n.parameters === void 0) return !0;
  const s = r.parameters ?? [];
  if (s.length !== n.parameters.length) return !1;
  const o = new Map(s.map(a => [a.id, a.value]));
  return n.parameters.every(a => o.get(a.id) === a.value);
}
function ED_(e) {
  return {
    selectedModels: [{
      modelId: e.modelId,
      parameters: e.parameters?.map(t => ({
        id: t.id,
        value: t.value
      })) ?? []
    }],
    ...(e.maxMode === void 0 ? {} : {
      maxMode: e.maxMode
    })
  };
}
function LDo(e, t, n) {
  const i = e.composerDataService.getComposerData(n),
    r = i?.fullConversationHeadersOnly.some(v => v.type === kr.AI && !v.isDisplayOnly) ?? !1,
    s = e.modelConfigService.getEffectiveModelConfigForComposer(n),
    o = r ? s : e.modelConfigService.applySubmitModelOverrides(s),
    a = o !== s && !!o.modelName;
  a && e.modelConfigService.setModelConfigForComposer(n, {
    modelName: o.modelName,
    selectedModels: o.selectedModels,
    maxMode: o.maxMode
  });
  const c = a ? o.selectedModels ?? [] : e.modelConfigService.getSelectedModelsForComposer(n),
    l = a ? o.modelName : i?.modelConfig?.modelName,
    u = a ? o.maxMode : t.maxMode,
    h = c[0]?.modelId ?? l ?? t.modelName ?? "",
    p = c.find(v => v.modelId === h),
    g = e.modelConfigService.resolveModelParametersForSubmission(h, p?.parameters, u),
    f = c[0]?.modelId ? "selectedModels[0]" : l ? "modelConfig.modelName" : "modelDetails.modelName";
  return e.logService.info("[buildRequestedModel]", `composerId=${n.composerId}`, `catalogModelId=${h}`, `idSource=${f}`, `experimentalOverrideApplied=${a}`, `hasAssistantTurn=${r}`, `composerModelName=${l ?? "(none)"}`, `selectedModelIds=${c.map(v => v.modelId).join(",") || "(none)"}`, `matchingSelectedModel=${!!p}`, `maxMode=${u}`, `resolvedParams=${g.length}`), new LM({
    modelId: h,
    maxMode: u,
    parameters: g.map(v => new NM({
      id: v.id,
      value: v.value
    })),
    credentials: g3h(t)
  });
}
function g3h(e) {
  return e.azureState?.useAzure === !0 ? {
    case: "azureCredentials",
    value: new R8e({
      apiKey: e.azureState.apiKey,
      baseUrl: e.azureState.baseUrl,
      deployment: e.azureState.deployment
    })
  } : e.bedrockState?.useBedrock === !0 ? {
    case: "bedrockCredentials",
    value: new M8e({
      accessKey: e.bedrockState.accessKey,
      secretKey: e.bedrockState.secretKey,
      region: e.bedrockState.region,
      sessionToken: e.bedrockState.sessionToken
    })
  } : e.apiKey ? {
    case: "apiKeyCredentials",
    value: new A8e({
      apiKey: e.apiKey,
      baseUrl: e.openaiApiBaseUrl
    })
  } : {
    case: void 0
  };
}
var NDo = W({
    "requestedModelForComposer.js"() {
      "use strict";

      I(), Dq(), Nu();
    }
  }),
  ODo,
  FDo,
  hKt,
  pKt,
  U6n,
  f3h,
  Wir = W({
    "checkoutProviderService.js"() {
      "use strict";

      I(), we(), Lr(), Nhe(), Mn(), nt(), ODo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), FDo = e => {
        throw TypeError(e);
      }, hKt = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && FDo("Object expected");
          var i, r;
          n && (i = t[ODo("asyncDispose")]), i === void 0 && (i = t[ODo("dispose")], n && (r = i)), typeof i != "function" && FDo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, pKt = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, U6n = vn("checkoutProviderService"), f3h = class extends Ee {
        constructor() {
          super(...arguments), this.handler = new S8();
        }
        registerHandler(e) {
          return this.handler.set(e);
        }
        async warmCheckoutBranch(e, t) {
          var n = [];
          try {
            const s = await zg(this.handler, t),
              o = hKt(n, Wre(t));
            await s.warmCheckoutBranch(e, o.token);
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            pKt(n, i, r);
          }
        }
        async checkout(e, t, n, i) {
          var r = [];
          try {
            const a = await zg(this.handler, i),
              c = hKt(r, Wre(i));
            await a.checkoutBranch(e, t, n, c.token);
          } catch (a) {
            var s = a,
              o = !0;
          } finally {
            pKt(r, s, o);
          }
        }
        async ensureCurrentBranchPushed(e, t) {
          var n = [];
          try {
            const s = await zg(this.handler, t),
              o = hKt(n, Wre(t));
            await s.ensureCurrentBranchPushed(e, o.token);
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            pKt(n, i, r);
          }
        }
        async snapshotAndPushCurrentBranch(e, t) {
          var n = [];
          try {
            const s = await zg(this.handler, t),
              o = hKt(n, Wre(t));
            return await s.snapshotAndPushCurrentBranch(e, o.token);
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            pKt(n, i, r);
          }
        }
        async hasDirtyWorkingTree(e) {
          var t = [];
          try {
            const r = await zg(this.handler, e),
              s = hKt(t, Wre(e));
            return await r.hasDirtyWorkingTree(s.token);
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            pKt(t, n, i);
          }
        }
      }, un(U6n, f3h, 1, 0);
    }
  }),
  $it,
  BDo = W({
    "errors.js"() {
      "use strict";

      I(), fm(), Su(), xo(), $it = class extends Wo {
        constructor(e, t, n) {
          super(`You have exceeded your usage limit for the ${e} model. Please upgrade your account.`), this.model = e, this.error = t, this.rerun = n;
        }
        toMessage() {
          switch (this.error) {
            case uo.FREE_USER_RATE_LIMIT_EXCEEDED:
              return `It seems like you're making an too many requests too quickly. Please try again in a minute. If you think this is a mistake, please contact ${n3t}`;
            case uo.PRO_USER_RATE_LIMIT_EXCEEDED:
              return `It seems like you're making an unusual number of AI requests. Please try again later. If you think this is a mistake, please contact ${n3t}`;
            case uo.FREE_USER_USAGE_LIMIT:
              return `Our servers are currently overloaded for non-pro users, and you've used your free quota. Please try again in a few minutes. If you think this is a mistake, please contact ${n3t}`;
            case uo.PRO_USER_USAGE_LIMIT:
              return `We're currently recieving a large number of slow requests and could not queue yours. Please try again. If you see this message often, please contact ${n3t}`;
            case uo.BAD_API_KEY:
              return "The provided API key is invalid. Please provide a valid API key.";
            case uo.BAD_MODEL_NAME:
              return `The model ${this.model} does not work with your current plan or api key`;
            case uo.INVALID_AUTH_ID:
            case uo.NOT_LOGGED_IN:
            case uo.AGENT_REQUIRES_LOGIN:
            case uo.USER_NOT_FOUND:
              return "You are not logged in. Please log in to continue.";
            case uo.NOT_HIGH_ENOUGH_PERMISSIONS:
              return "Without the pro plan, you do not have access to this feature/model.";
            case uo.UNSPECIFIED:
            default:
              return "An unspecified error occurred. Please try again";
          }
        }
      };
    }
  });
function sP(e) {
  (i => {
    i.details = i.details.map(r => {
      const s = "value" in r && r.value instanceof Uint8Array;
      if ("value" in r && s === !1) {
        const o = Object.values(r.value);
        r.value = Uint8Array.from(o);
      }
      return r;
    });
  })(e);
  const n = e.findDetails(Mb);
  if (n) return n.at(0);
}
var oTt,
  Gir,
  fz = W({
    "aiErrorService.js"() {
      "use strict";

      I(), fm(), Su(), wi(), Mn(), nt(), DI(), BDo(), wo(), xo(), RA(), vR(), em(), Xn(), oTt = vn("aiErrorService"), Gir = class {
        constructor(e, t, n, i, r, s, o) {
          this.layoutService = e, this.instantiationService = t, this.cursorAuthenticationService = n, this.commandService = i, this.uiOverlayService = r, this.structuredLogService = s, this.logService = o, this.rerunTimestamps = [], this.handlers = [];
        }
        logLoginDebug(e, t) {
          t ? this.logService.info(`[login-error-debug] ${e}`, t) : this.logService.info(`[login-error-debug] ${e}`);
        }
        addErrorPopupHandler(e) {
          this.handlers.push(e);
        }
        removeErrorPopupHandler(e) {
          this.handlers = this.handlers.filter(t => t !== e);
        }
        tryRerun(e) {
          const t = this.okToRerun();
          this.rerunTimestamps.push(Date.now()), (e !== !0 || t) && this.saveRerunFunc !== void 0 && this.saveRerunFunc();
        }
        okToRerun() {
          const n = Date.now(),
            i = this.rerunTimestamps.slice(-2),
            r = i.length < 2 || !i.every(s => n - s < 5e3);
          return this.rerunTimestamps = this.rerunTimestamps.slice(-2), r;
        }
        shouldShowImmediateErrorMessage(e) {
          if (!(e instanceof Wo) || e.code === ps.Canceled) return !1;
          const t = sP(e);
          if (!t) return !0;
          const n = t.error;
          return !(n === uo.NOT_LOGGED_IN || n === uo.AGENT_REQUIRES_LOGIN || n === uo.PRO_USER_USAGE_LIMIT || n === uo.FREE_USER_USAGE_LIMIT || n === uo.FREE_USER_RATE_LIMIT_EXCEEDED || n === uo.PRO_USER_RATE_LIMIT_EXCEEDED || n === uo.BAD_API_KEY || n === uo.BAD_MODEL_NAME || n === uo.AUTH_TOKEN_EXPIRED || n === uo.MAX_TOKENS || t.details?.shouldShowImmediateError === !1);
        }
        showImmediateErrorMessage(e, t, n, i, r, s, o) {
          if (t?.details?.shouldShowImmediateError === !1) return;
          if (!t?.isExpected) {
            const c = i.rawMessage ?? "unknown error",
              l = {
                bugId: r,
                bug: `automatic-from-connection-error.

request ID:${r}

error:${JSON.stringify(t?.error)}

error:${JSON.stringify(i)}`,
                priority: ALe.MEDIUM,
                protoURL: n,
                contactEmail: "automatic-from-connection-error",
                connectionErrorRaw: c,
                failingRequestID: r,
                connectErrorCode: i.code,
                errorDetailCode: e,
                errorDetailTitle: t?.details?.title,
                errorDetailDetail: t?.details?.detail
              },
              u = i.cause;
            this.structuredLogService.warn("transport", "Automatic bug report submitted for unexpected connection error", {
              requestId: r,
              source: s,
              protoURL: n,
              connectErrorCode: ps[i.code],
              errorDetailCode: e !== void 0 ? uo[e] : void 0,
              errorDetailTitle: t?.details?.title,
              errorMessage: i.message,
              causeCode: u?.code,
              causeSyscall: u?.syscall,
              causeErrno: String(u?.errno)
            }), this.commandService.executeCommand(x_n, l).catch(h => this.logService.error("[AIErrorService] Failed to submit automatic bug report", h));
          }
          const a = {
            case: "internet",
            generationUUID: r,
            errorCode: void 0,
            source: s,
            error: t
          };
          this.uiOverlayService.showErrorMetadata(a);
        }
        handleError(e, t, n, i, r, s) {
          const o = sP(e);
          this.logService.error("error", e), this.logService.error("errordetail", o);
          const a = o?.error,
            c = o;
          if (this.saveRerunFunc = s, this.shouldShowImmediateErrorMessage(e)) {
            this.showImmediateErrorMessage(a, c, i, e, n, r, s);
            return;
          }
          if (a === uo.NOT_LOGGED_IN || a === uo.AGENT_REQUIRES_LOGIN) this.logLoginDebug("NOT_LOGGED_IN error received", {
            errorType: a === uo.NOT_LOGGED_IN ? "NOT_LOGGED_IN" : "AGENT_REQUIRES_LOGIN",
            source: r,
            protoURL: i,
            generationUUID: n,
            model: t?.modelName,
            errorMessage: e.message,
            errorCode: ps[e.code],
            errorDetailTitle: o?.details?.title,
            errorDetailDetail: o?.details?.detail,
            hasRerunCallback: !!s
          }), this.logLoginDebug("Attempting token refresh via cursorAuth.triggerTokenRefresh"), this.commandService.executeCommand("cursorAuth.triggerTokenRefresh", !0).then(async () => {
            await new Promise(p => setTimeout(p, 100));
            const l = await this.cursorAuthenticationService.getAccessToken(),
              u = l ? this.cursorAuthenticationService.isTokenExpired(l) : !0;
            if (this.logLoginDebug("Token refresh completed", {
              hasNewAccessToken: !!l,
              isTokenExpired: u,
              hasRerunCallback: !!s,
              tokenLength: l ? l.length : 0
            }), s && l && !u) {
              const p = this.okToRerun();
              if (this.rerunTimestamps.push(Date.now()), this.logLoginDebug("Token valid, attempting rerun", {
                okToRerun: p,
                rerunTimestampsCount: this.rerunTimestamps.length
              }), p) {
                s();
                return;
              }
              this.logLoginDebug("Rerun rate-limited, showing login dialog");
            } else this.logLoginDebug("Token refresh did not help", {
              reason: l ? u ? "token_expired" : "no_rerun_callback" : "no_token"
            });
            const h = t?.modelName ?? "undefined";
            this.logLoginDebug("Showing login dialog", {
              model: h,
              handlersCount: this.handlers.length
            }), this.handlers.forEach(p => p(new $it(h, a, () => {
              if (this.logLoginDebug("Login dialog rerun callback triggered"), s) {
                const g = this.okToRerun();
                this.rerunTimestamps.push(Date.now()), this.logLoginDebug("Rerun from dialog", {
                  okToRerun: g
                }), g && s();
              }
            }), this.layoutService, this.instantiationService));
          }).catch(l => {
            this.logLoginDebug("Token refresh failed with error", {
              refreshError: String(l)
            });
            const u = t?.modelName ?? "undefined";
            this.handlers.forEach(h => h(new $it(u, a, () => {
              if (this.logLoginDebug("Login dialog rerun callback triggered (after refresh failure)"), s) {
                const p = this.okToRerun();
                this.rerunTimestamps.push(Date.now()), this.logLoginDebug("Rerun from dialog (after refresh failure)", {
                  okToRerun: p
                }), p && s();
              }
            }), this.layoutService, this.instantiationService));
          });else if (a === uo.PRO_USER_USAGE_LIMIT || a === uo.FREE_USER_USAGE_LIMIT || a === uo.FREE_USER_RATE_LIMIT_EXCEEDED || a === uo.PRO_USER_RATE_LIMIT_EXCEEDED || a === uo.BAD_API_KEY || a === uo.BAD_MODEL_NAME) {
            const l = t?.modelName ?? "undefined";
            this.handlers.forEach(u => u(new $it(l, a, () => {
              if (s) {
                const h = this.okToRerun();
                this.rerunTimestamps.push(Date.now()), h && s();
              }
            }), this.layoutService, this.instantiationService));
          } else a === uo.AUTH_TOKEN_EXPIRED ? this.cursorAuthenticationService.refreshAuthentication().then(async () => {
            const l = await this.cursorAuthenticationService.getAccessToken();
            if (s && l && !this.cursorAuthenticationService.isTokenExpired(l)) {
              const u = this.okToRerun();
              this.rerunTimestamps.push(Date.now()), u && s();
            } else this.uiOverlayService.showErrorMetadata({
              case: "internet",
              generationUUID: n,
              source: r,
              error: o,
              errorCode: void 0
            });
          }) : a !== uo.MAX_TOKENS && this.showImmediateErrorMessage(a, c, i, e, n, "other", s);
        }
      }, Gir = re([C(0, kC), C(1, wt), C(2, Xs), C(3, Wn), C(4, m1), C(5, Yh), C(6, Gn)], Gir), un(oTt, Gir, 1);
    }
  });
function ID_(e, t) {
  return xD_(e["inspect-extensions"], e["inspect-brk-extensions"], 5870, t, e.debugId, e.extensionEnvironment);
}
function xD_(e, t, n, i, r, s) {
  const o = t || e,
    a = o !== void 0 && o !== "" ? Number(o) : NaN,
    c = Number.isNaN(a) ? i ? null : n : a,
    l = c !== null ? !!t : !1;
  let u;
  if (s) try {
    u = JSON.parse(s);
  } catch {}
  return {
    port: c,
    break: l,
    debugId: r,
    env: u
  };
}