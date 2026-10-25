var lfa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.opts = e, this._reactiveStorageService = t, this._aiConnectRequestService = n, this._structuredLogService = i, this._metricsService = r, this._authWaitedOnce = !1, this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this));
    const s = c => {
        c.transport = c.createSingleTransport(), c.client = peh(c.opts.service, c.transport);
      },
      o = new WeakRef(this),
      a = this._aiConnectRequestService.onDidChangeTransport(() => {
        const c = o.deref();
        if (!c) {
          a.dispose();
          return;
        }
        s(c);
      });
    this._register(a), c_o.register(this, a), s(this);
  }
  createSingleTransport() {
    let e = async () => {
        const o = this.opts.service.typeName;
        if (this.opts.waitForAuth !== !1 && !this._authWaitedOnce) {
          const c = await this._aiConnectRequestService.waitForAuthReady();
          this._authWaitedOnce = !0, this._metricsService.distribution({
            stat: "backendClient.authReadyWaitMs",
            value: c.waitedMs ?? 0,
            tags: {
              service: o,
              isReady: c.isReady ? "true" : "false",
              hasToken: c.hasToken ? "true" : "false",
              raceConditionPrevented: c.raceConditionPrevented ? "true" : "false"
            }
          }), c.raceConditionPrevented && this._structuredLogService.info("auth", "BackendClient waited for auth before creating server", {
            subkey: "backend_client_auth_wait",
            service: o,
            waitedMs: String(c.waitedMs ?? 0),
            hasToken: String(c.hasToken)
          }), c.isReady || this._structuredLogService.warn("auth", "BackendClient proceeding without auth ready (timeout or logged out)", {
            subkey: "backend_client_no_auth",
            service: o,
            waitedMs: String(c.waitedMs ?? 0)
          });
        }
        return await this._aiConnectRequestService.transport();
      },
      t;
    const n = async () => {
        if (t === void 0) {
          const o = e();
          t = o, o.catch(() => {
            t === o && (t = void 0);
          });
        }
        return await t;
      },
      i = o => {
        if (o?.aborted) return Promise.reject(Wo.from(o.reason));
        const a = n();
        return o === void 0 ? a : new Promise((c, l) => {
          const u = () => l(Wo.from(o.reason));
          o.addEventListener("abort", u, {
            once: !0
          }), a.then(c, l).finally(() => o.removeEventListener("abort", u));
        });
      };
    let r = {
      unary: async (o, a, c, l, u, h, p) => (await i(c)).unary(o, a, c, l, u, h, p),
      stream: async (o, a, c, l, u, h, p) => (await i(c)).stream(o, a, c, l, u, h, p)
    };
    const s = r;
    if (this.opts.headerInjector) {
      const o = this.opts.headerInjector;
      r = {
        unary: async (a, c, l, u, h, p, g) => {
          const f = new Headers(h);
          for (const [v, b] of Object.entries(await o())) f.set(v, b);
          return s.unary(a, c, l, u, f, p, g);
        },
        stream: async (a, c, l, u, h, p, g) => {
          const f = new Headers(h);
          for (const [v, b] of Object.entries(await o())) f.set(v, b);
          return s.stream(a, c, l, u, Object.fromEntries(f), p, g);
        }
      };
    }
    return r;
  }
};
lfa = re([C(1, Co), C(2, YLe), C(3, Yh), C(4, yp)], lfa), I(), mi(), nVt();
function Sbm(e, t) {
  return t || e.supportsNonMaxMode === !1 ? e.supportsMaxMode === !1 ? void 0 : !0 : !1;
}
function a6S({
  modelId: e,
  parameters: t,
  availableModels: n,
  disabledModels: i,
  isModelBlocked: r
}) {
  const s = n.find(h => h.name === e);
  if (!e || s === void 0 || i?.includes(e) || UCt(s, r)) return;
  if (e === "default") return {
    modelId: "default",
    parameters: [],
    maxMode: !1
  };
  const o = t.map(h => ({
    id: h.id,
    value: h.value
  }));
  if ((s.parameterDefinitions?.length ?? 0) === 0) {
    if (o.length > 0) return;
    const h = Sbm(s, !1);
    return h === void 0 ? void 0 : {
      modelId: e,
      parameters: [],
      maxMode: h
    };
  }
  const a = k1e(s, o, !1);
  if (!o.every(h => a.some(p => p.id === h.id && p.value === h.value))) return;
  const l = F3i(s, a, !1),
    u = Sbm(s, l?.isMaxMode === !0);
  if (u !== void 0) return {
    modelId: e,
    parameters: a,
    maxMode: u
  };
}
I(), Wit();
var wzn = "grok_45_app_open_recent_composers_2026_08",
  kbm = "app_open_model_nudge_pre_render_only";
function wbm(e, t) {
  return t && e.maxMode ? {
    ...e,
    maxMode: !1
  } : e;
}
function c6S(e) {
  return e.trigger === "cold-start" && e.modelNudgesEnabled;
}
function l6S(e) {
  return e.hasPendingInitialModel && e.isGlobalPlaceholder && e.isSelectedComposerPlaceholder && e.isCatalogReady;
}
function u6S(e) {
  return e.isByok || !e.isGlobalPlaceholder || !e.isSelectedComposerPlaceholder;
}
function ufa(e) {
  return e.maxMode === !0 || (e.selectedModels?.length ?? 0) > 1 ? !1 : !e.modelName.includes(",");
}
function d6S(e, t, n) {
  if (!ufa(e)) return !1;
  const i = e.selectedModels?.[0],
    r = i?.modelId ?? e.modelName,
    s = n.resolveModelNameToCatalog(r) ?? r,
    o = n.resolveModelParametersForSubmission(s, i?.parameters, e.maxMode);
  return s === t.modelId && (e.maxMode ?? !1) === t.maxMode && Hit(o, t.parameters);
}
function h6S(e) {
  const {
      currentDefaultConfig: t,
      source: n,
      target: i,
      modelConfigService: r
    } = e,
    s = t.selectedModels?.[0],
    o = r.resolveModelNameToCatalog(s?.modelId ?? t.modelName) ?? t.modelName,
    a = r.resolveModelParametersForSubmission(o, s?.parameters, t.maxMode);
  return o === i.modelId && (t.maxMode ?? !1) === i.maxMode && Hit(a, i.parameters) ? {
    kind: "already_on_target"
  } : d6S(t, n, r) ? {
    kind: "ready",
    previousModel: o,
    nextModelConfig: {
      selectedModels: [{
        modelId: i.modelId,
        parameters: i.parameters
      }],
      ...(i.maxMode ? {
        maxMode: !0
      } : {})
    }
  } : {
    kind: "source_changed"
  };
}
I(), nt(), Mn(), bye();
var Cbm = vn("localInferenceService"),
  dfa = class {
    constructor(e) {
      this.instantiationService = e;
    }
    async runLocalInference(e) {
      const t = this.instantiationService.invokeFunction(n => n.get(mae));
      return await t.waitForProviderRegistration(), t.runLocalInference(e);
    }
    async fetchLocalProviderModels(e) {
      const t = this.instantiationService.invokeFunction(n => n.get(mae));
      return await t.waitForProviderRegistration(), t.fetchLocalProviderModels(e);
    }
  };
dfa = re([C(0, wt)], dfa), un(Cbm, dfa, 1), dye(), I(), rrr();
function p6S(e, t) {
  return {
    models: e,
    defaultModelId: aPo(e, t)
  };
}
L$h(), d0(), B0(), jr(), eYt(), jsr(), Ksr(), qsr(), OTt(), nVt(), I();
async function m6S(e) {
  await Promise.all([e.cursorAuthenticationService.whenByokProviderKeysHydrated(), e.reactiveStorageService.whenApplicationUserByokSecretsHydrated()]);
}
I();
function gRt(e) {
  return /^(?:us|apac|eu|ca|global)\.anthropic\.claude(?:[.-]|$)/.test(e ?? "");
}
function g6S(e, t) {
  return e.name === t || e.clientDisplayName === t || e.serverModelName === t;
}
function f6S(e, t) {
  return e.filter(n => t.some(i => g6S(i, n) && !i.isUserAdded));
}
function v6S(e) {
  const t = f6S(e.userAddedModels, e.effectiveModels);
  return {
    userAddedModelsToRemove: t,
    properties: {
      bedrockRequestedModelCount: e.userAddedModels.filter(gRt).length,
      bedrockReturnedModelCount: e.returnedModels.filter(n => gRt(n.name) || gRt(n.clientDisplayName) || gRt(n.serverModelName)).length,
      bedrockPrunedModelCount: t.filter(gRt).length,
      hasBedrockIamRole: e.hasBedrockIamRole,
      useBedrock: e.useBedrock
    }
  };
}
G1t(), mye(), Ks(), tH(), _Kt();