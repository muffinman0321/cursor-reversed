function Z6e(e, t) {
        return e instanceof xQe ? e : new xQe("User aborted request", {
          cause: e instanceof Error ? e : void 0,
          requestId: t
        });
      }
      function X6e(e) {
        const t = {};
        if (e instanceof Error) {
          t.errorName = e.name;
          const r = e.code;
          "string" == typeof r && (t.errorCode = r);
          const n = e.cause;
          if (n instanceof Error) {
            t.causeName = n.name;
            const e = n.code;
            "string" == typeof e && (t.causeCode = e);
          }
        }
        const r = B6e(e);
        if (void 0 !== r?.statusCode) {
          t.httpStatus = r.statusCode;
          const e = I6e(r.responseHeaders);
          void 0 !== e && (t.retryAfterMs = e);
        }
        return t;
      }
      class Q6e extends SQe {
        get name() {
          return "LocalProviderError";
        }
      }
      const e8e = "Local Provider Error",
        t8e = "Local agent request failed";
      function r8e(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      function n8e(e, t) {
        const r = e[t];
        if ("string" != typeof r) return;
        const n = r.trim();
        return n.length > 0 ? n : void 0;
      }
      function o8e(e) {
        return e.replace(/\s+/gu, " ").trim().slice(0, 1e3);
      }
      function s8e(e, t) {
        return new X.Gmx({
          modelId: e,
          displayModelId: e,
          displayName: t ?? e,
          displayNameShort: t ?? e,
          aliases: []
        });
      }
      class i8e {
        constructor(e) {
          this.pickerModels = [], this.modelMetadataById = new Map(), this.extendedCapabilitiesDetectedById = new Map(), this.primaryExtendedCapabilitiesDetected = !1, this.listeners = new Set();
          const t = e.configProvider.get(),
            r = e.initialModel?.trim(),
            n = t.selectedModel,
            o = t.model?.modelId,
            s = "bedrock" === e.localProvider?.kind,
            i = s ? void 0 : n?.modelId?.trim() || o?.trim(),
            a = r || i || e.fallbackModelId,
            l = !r && Boolean(i) && !function (e) {
              const t = e.trim(),
                r = B4e.get(t);
              return void 0 !== r && !r.some(e => e.id === t);
            }(a),
            c = l ? void 0 : $4e(a).find(e => !0 === e.defaultSelected);
          void 0 !== c && (this.companionSeedModelId = a);
          const u = c?.id ?? a;
          if (this.currentModel = s8e(u, c?.displayName), this.availableModels = [this.currentModel], this.currentSelectedModel = {
            modelId: u,
            parameters: s || r || n?.modelId !== u ? [] : n.parameters.map(e => ({
              id: e.id,
              value: e.value
            }))
          }, "bedrock" === e.localProvider?.kind) {
            const e = f.map(e => s8e(e));
            this.availableModels = p8e([this.currentModel], e), this.pickerModels = this.buildPickerModels();
          } else void 0 !== C0e(e) && (this.modelFetchPromise = this.refreshAvailableModelsFromProvider(e));
        }
        async awaitCurrentModelWithStartupCache() {
          return this.currentModel;
        }
        async awaitCurrentModel() {
          return this.currentModel;
        }
        getCurrentModel() {
          return this.currentModel;
        }
        buildRequestedModel() {
          return new ae.G4({
            modelId: this.currentSelectedModel.modelId,
            maxMode: this.currentModel.maxMode ?? !1,
            parameters: this.currentSelectedModel.parameters.map(e => new ae.SR({
              id: e.id,
              value: e.value
            }))
          });
        }
        createModelResolver() {
          return async e => e?.trim() ? s8e(e.trim()) : this.currentModel;
        }
        createRequestedModelResolver(e) {
          return async (t, r) => {
            const n = t?.trim();
            return n ? void 0 !== this.getParameterizedModel(n) ? new ae.G4({
              modelId: n,
              maxMode: r?.maxMode ?? this.getCurrentModel()?.maxMode ?? !1,
              parameters: this.getParametersForModel(n, e).map(e => new ae.SR({
                id: e.id,
                value: e.value
              }))
            }) : void 0 : this.buildRequestedModel();
          };
        }
        setCurrentModelWithoutPersistence(e) {
          this.currentModel = e, this.availableModels = p8e([e], this.availableModels), this.currentSelectedModel = {
            modelId: e.modelId,
            parameters: []
          }, this.notifyListeners();
        }
        async setCurrentModel(e, t) {
          this.setCurrentModelWithoutPersistence(e);
        }
        async setCurrentModelWithParameters(e, t, r) {
          this.currentModel = s8e(e), this.availableModels = p8e([this.currentModel], this.availableModels), this.currentSelectedModel = {
            modelId: e,
            parameters: t
          }, await r.transform(r => ({
            ...r,
            selectedModel: this.currentSelectedModel,
            modelParameters: {
              ...r.modelParameters,
              [e]: t
            },
            hasChangedDefaultModel: !0,
            model: this.currentModel
          })), this.notifyListeners();
        }
        async setModelFromStoredId(e, t) {
          return !!e?.trim() && (await this.setCurrentModelWithParameters(e.trim(), [], t), !0);
        }
        getAvailableModels() {
          return this.availableModels;
        }
        async awaitAvailableModels() {
          return await this.modelFetchPromise, this.getAvailableModels();
        }
        normalizeModelId(e) {
          return e.trim() ? s8e(e.trim()) : void 0;
        }
        async refreshModels() {
          await this.modelFetchPromise;
        }
        async ensureParameterizedModelsLoaded() {
          await this.modelFetchPromise;
        }
        async fetchAvailableModelsForAcp() {
          return this.pickerModels.length > 0 ? this.pickerModels : void 0;
        }
        async switchToFirstAvailableModel() {}
        getParameterizedModels() {
          return this.pickerModels;
        }
        hasParameterizedModels() {
          return this.pickerModels.length > 0;
        }
        getParameterizedModel(e) {
          return this.pickerModels.find(t => t.name === e);
        }
        getCurrentSelectedModel() {
          return this.currentSelectedModel;
        }
        getHookModelString(e) {
          return this.currentSelectedModel.modelId || this.currentModel.modelId || e || "unknown";
        }
        getSavedModelParameters(e, t) {
          return t.get().modelParameters?.[e];
        }
        getParametersForModel(e, t) {
          if (this.currentSelectedModel.modelId === e) return this.currentSelectedModel.parameters.map(e => ({
            id: e.id,
            value: e.value
          }));
          const r = this.getSavedModelParameters(e, t);
          if (void 0 !== r) return r.map(e => ({
            id: e.id,
            value: e.value
          }));
          const n = this.getParameterizedModel(e),
            o = n?.variants.find(e => e.isDefaultNonMaxConfig) ?? n?.variants.find(e => e.isDefaultMaxConfig) ?? n?.variants[0];
          return o?.parameterValues.map(e => ({
            id: e.id,
            value: e.value
          })) ?? [];
        }
        async saveModelParameters(e, t, r) {
          const n = this.currentSelectedModel.modelId === e ? {
            modelId: e,
            parameters: t
          } : void 0;
          return await r.transform(r => ({
            ...r,
            modelParameters: {
              ...r.modelParameters,
              [e]: t
            },
            ...(n ? {
              selectedModel: n
            } : {})
          })), this.currentSelectedModel.modelId === e && (this.currentSelectedModel = {
            modelId: e,
            parameters: t
          }), t;
        }
        async clearModelParameters(e, t) {}
        subscribe(e) {
          this.listeners.add(e);
          try {
            e(this.currentModel);
          } catch (t) {
            throw this.listeners.delete(e), t;
          }
          return () => {
            this.listeners.delete(e);
          };
        }
        notifyListeners() {
          for (const e of this.listeners) try {
            e(this.currentModel);
          } catch {}
        }
        async refreshAvailableModelsFromProvider(e) {
          const t = C0e(e);
          if (void 0 === t) return;
          const r = t.endpoints,
            n = await Promise.all(r.map(t => async function (e) {
              if (!e.baseUrl) return {
                models: [],
                metadataById: new Map(),
                extendedCapabilitiesDetectedById: new Map(),
                extendedCapabilitiesDetected: !1
              };
              try {
                const t = m1e(e);
                e.apiKey && (t.Authorization = `Bearer ${e.apiKey}`);
                const r = await l8e({
                    headers: t
                  }, e),
                  n = await c8e(x1e(e.baseUrl, "/models"), r, fetch);
                if (void 0 === n) return {
                  models: [],
                  metadataById: new Map(),
                  extendedCapabilitiesDetectedById: new Map(),
                  extendedCapabilitiesDetected: !1
                };
                E1e(e.baseUrl, n);
                const o = F0e(n),
                  s = U0e(n),
                  i = new Map(),
                  a = new Map();
                return {
                  models: o.flatMap(e => {
                    const t = e.id.trim();
                    return t && u8e(e) ? (i.set(t, e), a.set(t, s), [s8e(t)]) : [];
                  }),
                  metadataById: i,
                  extendedCapabilitiesDetectedById: a,
                  extendedCapabilitiesDetected: s
                };
              } catch (e) {
                return console.warn(`[local-agent] local provider model discovery failed (${e instanceof Error ? e.name : "unknown error"})`), {
                  models: [],
                  metadataById: new Map(),
                  extendedCapabilitiesDetectedById: new Map(),
                  extendedCapabilitiesDetected: !1
                };
              }
            }({
              baseUrl: t.baseUrl,
              apiKey: t.apiKey,
              apiKeyHelper: t.apiKeyHelper,
              userAgent: e.userAgent,
              customHeaders: e.customHeaders
            }))),
            {
              models: o,
              metadataById: s,
              extendedCapabilitiesDetectedById: i
            } = function (e) {
              const t = [],
                r = new Set(),
                n = new Map(),
                o = new Map();
              for (const s of e) {
                for (const e of s.models) e.modelId && !r.has(e.modelId) && (r.add(e.modelId), t.push(e));
                for (const [e, t] of s.metadataById) n.has(e) || n.set(e, t);
                for (const [e, t] of s.extendedCapabilitiesDetectedById) o.has(e) || o.set(e, t);
              }
              return {
                models: t,
                metadataById: n,
                extendedCapabilitiesDetectedById: o
              };
            }(n),
            a = n[0]?.extendedCapabilitiesDetected ?? !1;
          if (0 === o.length) return this.applyCuratedFallbackModels(r), void this.applyCompanionFallbackModels();
          const l = Boolean(e.initialModel?.trim()),
            c = Boolean(e.configProvider.get().model?.modelId?.trim() || e.configProvider.get().selectedModel?.modelId?.trim());
          !l && !c ? (this.currentModel = o[0], this.currentSelectedModel = {
            modelId: o[0].modelId,
            parameters: []
          }) : this.reconcileCompanionDefaultWithDiscovery(o), this.availableModels = p8e([this.currentModel], o), this.modelMetadataById = s, this.extendedCapabilitiesDetectedById = i, this.primaryExtendedCapabilitiesDetected = a, this.pickerModels = this.buildPickerModels(), this.notifyListeners();
        }
        applyCuratedFallbackModels(e) {
          if (!e.some(e => function (e) {
            let t;
            try {
              t = new URL(e).hostname.toLowerCase();
            } catch (e) {
              return console.warn(`[local-agent] could not parse provider base URL for Tesla gateway check (${e instanceof Error ? e.name : "unknown error"})`), !1;
            }
            return "inference.tesla.com" === t || t.endsWith(".inference.tesla.com");
          }(e.baseUrl))) return;
          const t = P.map(e => {
            const t = E(e);
            return {
              id: e,
              supportsReasoning: void 0 !== t?.effort,
              ...(void 0 !== t?.outputCap ? {
                maxOutputTokens: t.outputCap
              } : {})
            };
          });
          if (0 === t.length) return;
          console.warn(`[local-agent] local provider model discovery failed; using a curated fallback catalog of ${t.length} models`);
          const r = t.map(e => s8e(e.id));
          this.availableModels = p8e([this.currentModel], r), this.pickerModels = Fe(this.availableModels.map(e => {
            const r = t.find(t => t.id === e.modelId);
            return {
              id: e.modelId,
              displayName: e.displayName || e.displayNameShort || e.displayModelId || e.modelId,
              supportsReasoning: r?.supportsReasoning ?? !1,
              extendedCapabilitiesDetected: !0,
              ...(void 0 !== r?.maxOutputTokens ? {
                maxOutputTokens: r.maxOutputTokens
              } : {})
            };
          }), {
            defaultEffortTier: "curated"
          }), this.notifyListeners();
        }
        reconcileCompanionDefaultWithDiscovery(e) {
          if (void 0 === this.companionSeedModelId) return;
          const t = $4e(this.companionSeedModelId),
            r = t.find(e => !0 === e.defaultSelected)?.id;
          if (void 0 === r || this.currentSelectedModel.modelId !== r || e.some(e => e.modelId === r)) return;
          const n = new Set(t.map(e => e.id)),
            o = e.find(e => e.modelId === this.companionSeedModelId) ?? e.find(e => n.has(e.modelId)) ?? e[0];
          void 0 !== o && (this.currentModel = o, this.currentSelectedModel = {
            modelId: o.modelId,
            parameters: []
          });
        }
        applyCompanionFallbackModels() {
          if (this.pickerModels.length > 0) return;
          const e = $4e(this.companionSeedModelId ?? this.currentModel.modelId);
          if (0 === e.length) return;
          console.warn(`[local-agent] local provider model discovery failed; seeding ${e.length} companion models for the selected model`);
          const t = e.map(e => s8e(e.id, e.displayName)),
            r = e.some(e => !0 === e.defaultSelected);
          this.availableModels = r ? p8e(t, this.availableModels) : p8e(this.availableModels, t), this.pickerModels = Fe(this.availableModels.map(t => {
            const r = e.find(e => e.id === t.modelId);
            return void 0 !== r ? {
              id: r.id,
              displayName: r.displayName,
              supportsReasoning: r.supportsReasoning,
              contextLength: r.contextLength
            } : this.toPickerInput(t);
          }), {
            defaultEffortTier: "curated"
          }), this.notifyListeners();
        }
        buildPickerModels() {
          return Fe(this.availableModels.map(e => this.toPickerInput(e)), {
            defaultEffortTier: "curated"
          });
        }
        toPickerInput(e) {
          const t = this.modelMetadataById.get(e.modelId),
            r = t?.capabilities;
          return {
            id: e.modelId,
            displayName: e.displayName || e.displayNameShort || e.displayModelId || e.modelId,
            supportsReasoning: "boolean" == typeof r?.supports_reasoning ? r.supports_reasoning : void 0,
            supportsVision: !0 === r?.supports_vision,
            contextLength: d8e(r?.context_length),
            maxOutputTokens: d8e(r?.max_output_tokens),
            longContextThresholdTokens: d8e(t?.long_context_threshold_tokens),
            extendedCapabilitiesDetected: this.extendedCapabilitiesDetectedById.get(e.modelId) ?? this.primaryExtendedCapabilitiesDetected
          };
        }
      }
      async function a8e(e) {
        if (!e.baseUrl) return {
          models: [],
          allModelIds: []
        };
        try {
          const t = m1e(e);
          e.apiKey && (t.Authorization = `Bearer ${e.apiKey}`);
          const r = await l8e({
              headers: t
            }, e),
            n = await c8e(x1e(e.baseUrl, "/models"), r, e.fetchImpl ?? fetch);
          if (void 0 === n) return {
            models: [],
            allModelIds: []
          };
          E1e(e.baseUrl, n);
          const o = F0e(n),
            s = U0e(n),
            i = o.flatMap(e => {
              const t = e.id.trim();
              return t.length > 0 ? [t] : [];
            });
          return {
            models: o.flatMap(e => {
              const t = function (e, t) {
                const r = e.id.trim();
                if (!r) return;
                const n = t ? function (e) {
                  const t = e.api_types,
                    r = e.capabilities;
                  if (void 0 === t || void 0 === r) return !1;
                  return v1e(t) && !0 === r.supports_tool_use && !0 === r.supports_streaming && !0 === r.output_modalities?.includes("text");
                }(e) : u8e(e);
                if (!n) return;
                return {
                  id: r,
                  contextLength: d8e(e.capabilities?.context_length),
                  maxOutputTokens: d8e(e.capabilities?.max_output_tokens),
                  longContextThresholdTokens: d8e(e.long_context_threshold_tokens),
                  supportsReasoning: !0 === e.capabilities?.supports_reasoning,
                  supportsVision: !0 === e.capabilities?.supports_vision,
                  extendedCapabilitiesDetected: t
                };
              }(e, s);
              return void 0 === t ? [] : [t];
            }),
            allModelIds: i
          };
        } catch (e) {
          return console.warn(`[local-agent] local provider model discovery failed (${e instanceof Error ? e.name : "unknown error"})`), {
            models: [],
            allModelIds: []
          };
        }
      }
      async function l8e(e, t) {
        return void 0 !== t.apiKey || void 0 === t.apiKeyHelper ? e : M0e(e, P0e(t.apiKeyHelper));
      }
      async function c8e(e, t, r) {
        try {
          const n = await r(e, t);
          if (!n.ok) return void console.warn(`[local-agent] models endpoint returned non-OK status ${n.status}; provider catalog unavailable`);
          const o = L0e(await n.json());
          return 0 === o.length ? void console.warn("[local-agent] models endpoint returned an empty or invalid catalog") : o;
        } catch (e) {
          return void console.warn(`[local-agent] failed to read models catalog (${e instanceof Error ? e.name : "unknown error"})`);
        }
      }
      function u8e(e) {
        const t = e.api_types;
        if (void 0 === t) return !0;
        return (void 0 === e.capabilities?.output_modalities || e.capabilities.output_modalities.includes("text")) && v1e(t) && !0 === e.capabilities?.supports_tool_use;
      }
      function d8e(e) {
        return "number" == typeof e && Number.isFinite(e) && e > 0 ? Math.floor(e) : void 0;
      }
      function p8e(e, t) {
        const r = [],
          n = new Set();
        for (const o of [...e, ...t]) o.modelId && !n.has(o.modelId) && (n.add(o.modelId), r.push(o));
        return r;
      }