function cUe(e, t) {
        return e instanceof MMe ? e : new MMe("User aborted request", {
          cause: e instanceof Error ? e : void 0,
          requestId: t
        });
      }
      function lUe(e) {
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
        const r = YFe(e);
        if (void 0 !== r?.statusCode) {
          t.httpStatus = r.statusCode;
          const e = FFe(r.responseHeaders);
          void 0 !== e && (t.retryAfterMs = e);
        }
        return t;
      }
      class uUe extends RMe {
        get name() {
          return "LocalProviderError";
        }
      }
      const dUe = "Local Provider Error",
        pUe = "Local agent request failed";
      function mUe(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      function hUe(e, t) {
        const r = e[t];
        if ("string" != typeof r) return;
        const n = r.trim();
        return n.length > 0 ? n : void 0;
      }
      function fUe(e) {
        return e.replace(/\s+/gu, " ").trim().slice(0, 1e3);
      }
      function gUe(e, t) {
        return new L.Gmx({
          modelId: e,
          displayModelId: e,
          displayName: t ?? e,
          displayNameShort: t ?? e,
          aliases: []
        });
      }
      class yUe {
        constructor(e) {
          this.pickerModels = [], this.modelMetadataById = new Map(), this.extendedCapabilitiesDetectedById = new Map(), this.primaryExtendedCapabilitiesDetected = !1, this.listeners = new Set();
          const t = e.configProvider.get(),
            r = e.initialModel?.trim(),
            n = t.selectedModel,
            s = t.model?.modelId,
            o = "bedrock" === e.localProvider?.kind,
            i = o ? void 0 : n?.modelId?.trim() || s?.trim(),
            a = r || i || e.fallbackModelId,
            c = !r && Boolean(i) && !function (e) {
              const t = e.trim(),
                r = Yqe.get(t);
              return void 0 !== r && !r.some(e => e.id === t);
            }(a),
            l = c ? void 0 : Qqe(a).find(e => !0 === e.defaultSelected);
          void 0 !== l && (this.companionSeedModelId = a);
          const u = l?.id ?? a;
          if (this.currentModel = gUe(u, l?.displayName), this.availableModels = [this.currentModel], this.currentSelectedModel = {
            modelId: u,
            parameters: o || r || n?.modelId !== u ? [] : n.parameters.map(e => ({
              id: e.id,
              value: e.value
            }))
          }, "bedrock" === e.localProvider?.kind) {
            const e = f.map(e => gUe(e));
            this.availableModels = kUe([this.currentModel], e), this.pickerModels = this.buildPickerModels();
          } else void 0 !== DJe(e) && (this.modelFetchPromise = this.refreshAvailableModelsFromProvider(e));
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
          return new LG.G4({
            modelId: this.currentSelectedModel.modelId,
            maxMode: this.currentModel.maxMode ?? !1,
            parameters: this.currentSelectedModel.parameters.map(e => new LG.SR({
              id: e.id,
              value: e.value
            }))
          });
        }
        createModelResolver() {
          return async e => e?.trim() ? gUe(e.trim()) : this.currentModel;
        }
        createRequestedModelResolver(e) {
          return async (t, r) => {
            const n = t?.trim();
            return n ? void 0 !== this.getParameterizedModel(n) ? new LG.G4({
              modelId: n,
              maxMode: r?.maxMode ?? this.getCurrentModel()?.maxMode ?? !1,
              parameters: this.getParametersForModel(n, e).map(e => new LG.SR({
                id: e.id,
                value: e.value
              }))
            }) : void 0 : this.buildRequestedModel();
          };
        }
        setCurrentModelWithoutPersistence(e) {
          this.currentModel = e, this.availableModels = kUe([e], this.availableModels), this.currentSelectedModel = {
            modelId: e.modelId,
            parameters: []
          }, this.notifyListeners();
        }
        async setCurrentModel(e, t) {
          this.setCurrentModelWithoutPersistence(e);
        }
        async setCurrentModelWithParameters(e, t, r) {
          this.currentModel = gUe(e), this.availableModels = kUe([this.currentModel], this.availableModels), this.currentSelectedModel = {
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
          return e.trim() ? gUe(e.trim()) : void 0;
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
            s = n?.variants.find(e => e.isDefaultNonMaxConfig) ?? n?.variants.find(e => e.isDefaultMaxConfig) ?? n?.variants[0];
          return s?.parameterValues.map(e => ({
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
          const t = DJe(e);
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
                const t = xOe(e);
                e.apiKey && (t.Authorization = `Bearer ${e.apiKey}`);
                const r = await vUe({
                    headers: t
                  }, e),
                  n = await _Ue(JOe(e.baseUrl, "/models"), r, fetch);
                if (void 0 === n) return {
                  models: [],
                  metadataById: new Map(),
                  extendedCapabilitiesDetectedById: new Map(),
                  extendedCapabilitiesDetected: !1
                };
                DOe(e.baseUrl, n);
                const s = zJe(n),
                  o = HJe(n),
                  i = new Map(),
                  a = new Map();
                return {
                  models: s.flatMap(e => {
                    const t = e.id.trim();
                    return t && bUe(e) ? (i.set(t, e), a.set(t, o), [gUe(t)]) : [];
                  }),
                  metadataById: i,
                  extendedCapabilitiesDetectedById: a,
                  extendedCapabilitiesDetected: o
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
              models: s,
              metadataById: o,
              extendedCapabilitiesDetectedById: i
            } = function (e) {
              const t = [],
                r = new Set(),
                n = new Map(),
                s = new Map();
              for (const o of e) {
                for (const e of o.models) e.modelId && !r.has(e.modelId) && (r.add(e.modelId), t.push(e));
                for (const [e, t] of o.metadataById) n.has(e) || n.set(e, t);
                for (const [e, t] of o.extendedCapabilitiesDetectedById) s.has(e) || s.set(e, t);
              }
              return {
                models: t,
                metadataById: n,
                extendedCapabilitiesDetectedById: s
              };
            }(n),
            a = n[0]?.extendedCapabilitiesDetected ?? !1;
          if (0 === s.length) return this.applyCuratedFallbackModels(r), void this.applyCompanionFallbackModels();
          const c = Boolean(e.initialModel?.trim()),
            l = Boolean(e.configProvider.get().model?.modelId?.trim() || e.configProvider.get().selectedModel?.modelId?.trim());
          !c && !l ? (this.currentModel = s[0], this.currentSelectedModel = {
            modelId: s[0].modelId,
            parameters: []
          }) : this.reconcileCompanionDefaultWithDiscovery(s), this.availableModels = kUe([this.currentModel], s), this.modelMetadataById = o, this.extendedCapabilitiesDetectedById = i, this.primaryExtendedCapabilitiesDetected = a, this.pickerModels = this.buildPickerModels(), this.notifyListeners();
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
          const t = A.map(e => {
            const t = I(e);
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
          const r = t.map(e => gUe(e.id));
          this.availableModels = kUe([this.currentModel], r), this.pickerModels = B(this.availableModels.map(e => {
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
          const t = Qqe(this.companionSeedModelId),
            r = t.find(e => !0 === e.defaultSelected)?.id;
          if (void 0 === r || this.currentSelectedModel.modelId !== r || e.some(e => e.modelId === r)) return;
          const n = new Set(t.map(e => e.id)),
            s = e.find(e => e.modelId === this.companionSeedModelId) ?? e.find(e => n.has(e.modelId)) ?? e[0];
          void 0 !== s && (this.currentModel = s, this.currentSelectedModel = {
            modelId: s.modelId,
            parameters: []
          });
        }
        applyCompanionFallbackModels() {
          if (this.pickerModels.length > 0) return;
          const e = Qqe(this.companionSeedModelId ?? this.currentModel.modelId);
          if (0 === e.length) return;
          console.warn(`[local-agent] local provider model discovery failed; seeding ${e.length} companion models for the selected model`);
          const t = e.map(e => gUe(e.id, e.displayName)),
            r = e.some(e => !0 === e.defaultSelected);
          this.availableModels = r ? kUe(t, this.availableModels) : kUe(this.availableModels, t), this.pickerModels = B(this.availableModels.map(t => {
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
          return B(this.availableModels.map(e => this.toPickerInput(e)), {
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
            contextLength: SUe(r?.context_length),
            maxOutputTokens: SUe(r?.max_output_tokens),
            longContextThresholdTokens: SUe(t?.long_context_threshold_tokens),
            extendedCapabilitiesDetected: this.extendedCapabilitiesDetectedById.get(e.modelId) ?? this.primaryExtendedCapabilitiesDetected
          };
        }
      }
      async function wUe(e) {
        if (!e.baseUrl) return {
          models: [],
          allModelIds: []
        };
        try {
          const t = xOe(e);
          e.apiKey && (t.Authorization = `Bearer ${e.apiKey}`);
          const r = await vUe({
              headers: t
            }, e),
            n = await _Ue(JOe(e.baseUrl, "/models"), r, e.fetchImpl ?? fetch);
          if (void 0 === n) return {
            models: [],
            allModelIds: []
          };
          DOe(e.baseUrl, n);
          const s = zJe(n),
            o = HJe(n),
            i = s.flatMap(e => {
              const t = e.id.trim();
              return t.length > 0 ? [t] : [];
            });
          return {
            models: s.flatMap(e => {
              const t = function (e, t) {
                const r = e.id.trim();
                if (!r) return;
                const n = t ? function (e) {
                  const t = e.api_types,
                    r = e.capabilities;
                  if (void 0 === t || void 0 === r) return !1;
                  return COe(t) && !0 === r.supports_tool_use && !0 === r.supports_streaming && !0 === r.output_modalities?.includes("text");
                }(e) : bUe(e);
                if (!n) return;
                return {
                  id: r,
                  contextLength: SUe(e.capabilities?.context_length),
                  maxOutputTokens: SUe(e.capabilities?.max_output_tokens),
                  longContextThresholdTokens: SUe(e.long_context_threshold_tokens),
                  supportsReasoning: !0 === e.capabilities?.supports_reasoning,
                  supportsVision: !0 === e.capabilities?.supports_vision,
                  extendedCapabilitiesDetected: t
                };
              }(e, o);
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
      async function vUe(e, t) {
        return void 0 !== t.apiKey || void 0 === t.apiKeyHelper ? e : UJe(e, FJe(t.apiKeyHelper));
      }
      async function _Ue(e, t, r) {
        try {
          const n = await r(e, t);
          if (!n.ok) return void console.warn(`[local-agent] models endpoint returned non-OK status ${n.status}; provider catalog unavailable`);
          const s = WJe(await n.json());
          return 0 === s.length ? void console.warn("[local-agent] models endpoint returned an empty or invalid catalog") : s;
        } catch (e) {
          return void console.warn(`[local-agent] failed to read models catalog (${e instanceof Error ? e.name : "unknown error"})`);
        }
      }
      function bUe(e) {
        const t = e.api_types;
        if (void 0 === t) return !0;
        return (void 0 === e.capabilities?.output_modalities || e.capabilities.output_modalities.includes("text")) && COe(t) && !0 === e.capabilities?.supports_tool_use;
      }
      function SUe(e) {
        return "number" == typeof e && Number.isFinite(e) && e > 0 ? Math.floor(e) : void 0;
      }
      function kUe(e, t) {
        const r = [],
          n = new Set();
        for (const s of [...e, ...t]) s.modelId && !n.has(s.modelId) && (n.add(s.modelId), r.push(s));
        return r;
      }