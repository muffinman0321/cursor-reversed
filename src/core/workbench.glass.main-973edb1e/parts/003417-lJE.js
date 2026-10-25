function lJE(t) {
  const {
      currentDefaultConfig: e,
      source: n,
      target: i,
      modelConfigService: r
    } = t,
    s = e.selectedModels?.[0],
    o = r.resolveModelNameToCatalog(s?.modelId ?? e.modelName) ?? e.modelName,
    a = r.resolveModelParametersForSubmission(o, s?.parameters, e.maxMode);
  return o === i.modelId && (e.maxMode ?? !1) === i.maxMode && _lt(a, i.parameters) ? {
    kind: "already_on_target"
  } : aJE(e, n, r) ? {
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
E(), kt(), Un(), lTe();
var OEb = Qn("localInferenceService"),
  AWc = class {
    constructor(t) {
      this.instantiationService = t;
    }
    async runLocalInference(t) {
      const e = this.instantiationService.invokeFunction(n => n.get(Vbe));
      return await e.waitForProviderRegistration(), e.runLocalInference(t);
    }
    async fetchLocalProviderModels(t) {
      const e = this.instantiationService.invokeFunction(n => n.get(Vbe));
      return await e.waitForProviderRegistration(), e.fetchLocalProviderModels(t);
    }
  };
AWc = Ae([F(0, _n)], AWc), Cn(OEb, AWc, 1), Iie(), E(), k2n();
function cJE(t, e) {
  return {
    models: t,
    defaultModelId: d_l(t, e)
  };
}
u4f(), Bh(), j1(), ao(), sPn(), Kps(), P2i(), Xps(), pIt(), rxn(), E();
async function uJE(t) {
  await Promise.all([t.cursorAuthenticationService.whenByokProviderKeysHydrated(), t.reactiveStorageService.whenApplicationUserByokSecretsHydrated()]);
}
E();
function Bsn(t) {
  return /^(?:us|apac|eu|ca|global)\.anthropic\.claude(?:[.-]|$)/.test(t ?? "");
}
function dJE(t, e) {
  return t.name === e || t.clientDisplayName === e || t.serverModelName === e;
}
function hJE(t, e) {
  return t.filter(n => e.some(i => dJE(i, n) && !i.isUserAdded));
}
function pJE(t) {
  const e = hJE(t.userAddedModels, t.effectiveModels);
  return {
    userAddedModelsToRemove: e,
    properties: {
      bedrockRequestedModelCount: t.userAddedModels.filter(Bsn).length,
      bedrockReturnedModelCount: t.returnedModels.filter(n => Bsn(n.name) || Bsn(n.clientDisplayName) || Bsn(n.serverModelName)).length,
      bedrockPrunedModelCount: e.filter(Bsn).length,
      hasBedrockIamRole: t.hasBedrockIamRole,
      useBedrock: t.useBedrock
    }
  };
}
NEt(), cMe(), bs(), CF(), w2n();