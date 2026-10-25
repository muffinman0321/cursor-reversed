setLastDraftMessage(e) {
      this.lastDraftMessage = e;
    }
    getPreviousPrompts(e) {
      return [...this.previousPrompts.filter(t => e === void 0 || t.commandType === e).map(t => t.text)].concat(this.lastDraftMessage != null ? [this.lastDraftMessage] : []);
    }
    addToPromptHistory({
      prompt: e,
      commandType: t
    }) {
      e.length > QOe.MAX_PROMPT_LENGTH || (this.previousPrompts.length === 0 || this.previousPrompts[this.previousPrompts.length - 1].text !== e) && (this.previousPrompts.push({
        text: e,
        commandType: t
      }), this.previousPrompts.length > QOe.MAX_PROMPT_HISTORY_SIZE && this.previousPrompts.splice(0, this.previousPrompts.length - QOe.MAX_PROMPT_HISTORY_SIZE));
    }
    savePrompts() {
      const e = this.previousPrompts.map(t => ({
        text: t.text,
        commandType: t.commandType
      }));
      this._storageService.store(this.promptHistoryId, JSON.stringify(e), 1, 1);
    }
    loadPrompts() {
      return JSON.parse(this._storageService.get(this.promptHistoryId, 1, "[]")).filter(n => typeof n?.text == "string" && n.text.length <= QOe.MAX_PROMPT_LENGTH).slice(-QOe.MAX_PROMPT_HISTORY_SIZE);
    }
    async getMultipleModelDetails(e) {
      await this.whenByokSecretsHydrated();
      const t = this._modelConfigService.getModelConfig(e?.specificModelField ?? "composer"),
        n = t.modelName,
        r = t.maxMode ?? !1,
        o = (n && n.trim().length > 0 ? n : "default").split(",").map(a => a.trim()).filter(a => a.length > 0);
      return o.length === 0 ? [this.getModelDetailsFromName("default", r)] : o.map(a => this.getModelDetailsFromName(a, r));
    }
    async whenByokSecretsHydrated() {
      await m6S({
        cursorAuthenticationService: this._cursorAuthenticationService,
        reactiveStorageService: this._reactiveStorageService
      });
    }
    getModelDetailsFromName(e, t) {
      let n = this._cursorAuthenticationService.getApiKeyForModel(e);
      const i = this._aiSettingsService.getUseApiKeyForModel(e),
        r = this._reactiveStorageService.applicationUserPersistentStorage.azureState,
        s = this._reactiveStorageService.applicationUserPersistentStorage.bedrockState;
      (!i || !n) && (n = void 0);
      const o = this._aiSettingsService.getServerModelName(e);
      return new Cf({
        apiKey: n,
        modelName: o,
        azureState: r,
        openaiApiBaseUrl: this._reactiveStorageService.applicationUserPersistentStorage.openAIBaseUrl ?? void 0,
        bedrockState: s,
        maxMode: t
      });
    }
    async getModelDetails({
      specificModelField: e,
      composerId: t
    } = {}) {
      await this.whenByokSecretsHydrated();
      let n, i;
      const r = this._modelConfigService.getModelConfig(e ?? "composer");
      if (t) {
        const o = this._composerDataService.getComposerDataIfLoaded(t);
        n = o?.modelConfig?.modelName ?? r.modelName, i = o?.modelConfig?.maxMode ?? r.maxMode;
      } else if (e) {
        const o = this._modelConfigService.getModelConfig(e);
        n = o.modelName, i = o.maxMode;
      } else console.error("No model field or mode provided"), n = this._modelConfigService.getModelConfig("composer").modelName, i = this._modelConfigService.getModelConfig("composer").maxMode;
      const s = n?.includes(",") && n.split(",").map(o => o.trim()).filter(o => o.length > 0)[0] || n;
      return this.getModelDetailsFromName(s, i);
    }
    async *streamResponse({
      modelDetails: e,
      streamer: t,
      streamerURL: n,
      generationUUID: i,
      rethrowCancellation: r,
      rerun: s,
      failSilently: o = !1,
      source: a = "other",
      startTime: c
    }) {
      let l,
        u = !0;
      const h = () => {
        if (!u || e === void 0) {
          this.inprogressAIGenerations.change(this.inprogressAIGenerations.value.map(g => g.generationUUID === i ? {
            ...g,
            queuePositionResponse: void 0
          } : g));
          return;
        }
        l || (l = this.aiClient()), l.then(g => g.checkQueuePosition(new $ro({
          origRequestId: i,
          modelDetails: e
        }))).then(g => {
          this.inprogressAIGenerations.change(this.inprogressAIGenerations.value.map(f => f.generationUUID === i ? {
            ...f,
            queuePositionResponse: g
          } : f)), setTimeout(h, 1e3);
        }).catch(g => {});
      };
      setTimeout(h, 1e3);
      const p = c ?? Date.now();
      this._structuredLogService.info("transport", "AI service stream started", {
        generationUUID: i,
        source: a,
        streamerURL: n,
        modelName: e?.modelName ?? "unknown"
      });
      try {
        try {
          let g = 0,
            f = !1;
          for await (const b of t) {
            if (g++, !f && typeof b == "object" && b !== null && "text" in b && b.text !== "") {
              f = !0;
              const y = Date.now() - p;
              this._structuredLogService.info("transport", "First chunk received in AI service", {
                generationUUID: i,
                source: a,
                streamerURL: n,
                modelName: e?.modelName ?? "unknown",
                ttfbMs: String(y)
              });
            }
            yield b, u && (b instanceof L2n ? b.response.case === "editStream" && (u = !1) : typeof b != "object" || b === null ? u = !1 : "text" in b ? b.text !== "" && (u = !1) : u = !1);
          }
          const v = Date.now() - p;
          this._structuredLogService.info("transport", "AI service stream completed successfully", {
            generationUUID: i,
            source: a,
            streamerURL: n,
            modelName: e?.modelName ?? "unknown",
            totalTimeMs: String(v),
            chunkCount: String(g)
          }), this.streamingAbortControllers.delete(i);
        } catch (g) {
          if (u = !1, g.code !== ps.Canceled && console.error("[AiService] streamResponse", g), !(g instanceof Wo)) throw g;
          if (g.code !== ps.Canceled) {
            const f = g.cause;
            this._structuredLogService.error("transport", "Stream response error", g, {
              generationUUID: i,
              source: a,
              streamerURL: n,
              code: String(g.code),
              errorMessage: g.message,
              modelName: e?.modelName ?? "unknown",
              causeCode: f?.code,
              causeSyscall: f?.syscall,
              causeErrno: String(f?.errno),
              failSilently: String(o)
            }), o || this._aiErrorService.handleError(g, e, i, n, a, s);
          }
          if (r) throw g;
        }
      } finally {
        u = !1, this.removeInprogressAIGeneration(i);
      }
    }
    async *streamResponseText(e) {
      const t = this.streamResponse(e);
      for await (const {
        text: n
      } of t) yield n;
    }
    updatePersonalContext(e) {
      this._storageService.store("aicontext.personalContext", e, -1, 1);
    }
    getPersonalContext() {
      const e = this._storageService.get("aicontext.personalContext", -1, "");
      return e.trim() === "Always respond in" ? "" : e;
    }
    aiClient() {
      return this._aiClientService.aiClient();
    }
    forceRefreshAiClient() {
      this._aiClientService.forceRefreshAiClient();
    }
    async getComposerAutocomplete(e) {
      if (Dc.localMode) return new uro({
        suggestion: ""
      });
      const t = await this.aiClient(),
        {
          signal: n,
          ...i
        } = e;
      return await t.getComposerAutocomplete(new lro(i), {
        headers: od(zn()),
        signal: n
      });
    }
    uploadClient() {
      return this.uploadServerBackendClient.get();
    }
    cmdKClient() {
      return this.cmdKServerBackendClient.get();
    }
    backgroundComposerClient() {
      return this.backgroundComposerServerBackendClient.get();
    }
    get backgroundComposerSyncClient() {
      return this.backgroundComposerSyncBackendClient.client;
    }
    dashboardClient() {
      return this.dashboardBackendClient.get();
    }
    automationsClient() {
      return this.automationsBackendClient.get();
    }
    customerEvalsClient() {
      return this.customerEvalsBackendClient.get();
    }
    originClient() {
      return this.originBackendClient.get();
    }
    healthClient() {
      return this.healthServerBackendClient.get();
    }
    getLastActiveFileEditor() {
      return this._aiFileInfoService.getLastActiveFileEditor();
    }
    async getCurrentFileInfoFromRawWithScrubbingAndNotebookHandling(e, t, n, i, r) {
      let s = n;
      if (e.scheme === ft.aiChat) return;
      let o = t;
      if (i) {
        const c = o.split(`
`),
          l = s.startLineNumber - 1,
          u = s.endLineNumber - 1;
        c.splice(l, u - l + 1, i), o = c.join(`
`), s = new _t(s.startLineNumber, s.startColumn, s.startLineNumber + i.split(`
`).length - 1, s.startColumn);
      }
      const a = zv(this._editorService.activeEditorPane);
      if (a && r !== void 0) {
        const c = a.getCellsInRange();
        let l = c.findIndex(y => y.id === r);
        const u = c.map(y => y.getText()),
          p = c.map(y => y.model.outputs).map(y => {
            const w = y.map(E => E.outputs.map(A => {
              if (A.mime === "text/plain") return A.data.toString();
              if (A.mime === "application/vnd.code.notebook.error") {
                const M = A.data.toString();
                let D = JSON.parse(M);
                const L = D.stack.replace(/\x1B\[([0-9]{1,2}(;[0-9]{1,2})?)?[m|K]/g, "").replace(/\u001b\[0/g, "");
                return D = {
                  ...D,
                  stack: L
                }, JSON.stringify(D, null, 2);
              } else if (A.mime === "application/vnd.code.notebook.stderr") return A.data.toString();
              return "";
            }).join(`

`)).join(`

`);
            return w.length > 400 ? w.slice(0, 200) + `
...output cropped...
` + w.slice(-200) : w;
          }),
          g = u.map((y, w) => {
            if (y === "" || y === void 0) return "";
            const E = `in[${w}]: ${y}`;
            if (p[w] === "" || p[w] === void 0) return E;
            const x = `out[${w}]: ${p[w]}`;
            return `${E}

${x}`;
          }),
          f = g.slice(0, l).join(`

`) + `

`,
          v = `

` + g.slice(l + 1).join(`

`);
        o = f + o + v;
        const b = f.split(`
`).length - 1;
        s = new _t(b + s.startLineNumber, s.startColumn, b + s.endLineNumber, s.endColumn), e = a.textModel?.uri ?? e;
      }
      return new JC({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(e),
        contents: o,
        cursorPosition: new L6({
          line: s.startLineNumber - 1,
          column: s.startColumn - 1
        }),
        selection: new GV({
          startPosition: new L6({
            line: nm(s.startLineNumber - 1),
            column: nm(s.startColumn - 1)
          }),
          endPosition: new L6({
            line: nm(s.endLineNumber - 1),
            column: nm(s.endColumn - 1)
          })
        }),
        languageId: ""
      });
    }
    async getCurrentFileInfo(e, t) {
      return await this._aiFileInfoService.getCurrentFileInfo(e, t);
    }
    async getCursorRulesFile() {
      const e = performance.now();
      let t = [];
      try {
        const n = [".cursorrules"],
          r = (await Promise.allSettled(n.map(a => this._workspaceContextService.resolveRelativePath(a)))).filter(a => a.status === "fulfilled").map(a => a.value);
        if (r.length === 0 || (t = (await Promise.allSettled(r.map(a => this._textModelService.createModelReference(a, !0)))).filter(a => a.status === "fulfilled").map(a => a.value), t.length === 0)) return;
        const o = t.map(a => a.object.textEditorModel.getValue()).filter(a => a && a.trim().length > 0);
        return o.length === 0 ? void 0 : o.join(`

`);
      } catch {
        return;
      } finally {
        const n = performance.now();
        console.debug(`[Explicit context] took ${n - e}ms`);
        for (const i of t) i.dispose();
      }
    }
    async getExplicitContext(e) {
      const [t, n] = await Promise.all([this._cursorRulesService.getExplicitRules(), this._mcpService.getInstructionsForComposer(e)]);
      return new sF({
        context: this.getPersonalContext(),
        repoContext: await this.getCursorRulesFile(),
        rules: t.map(i => {
          const r = this._cursorRulesService.getRuleUriByFilename(i.filename),
            s = r ? this._workspaceContextService.asRelativePath(r) : void 0;
          return new sDe({
            name: i.filename.replace(fbm, ""),
            description: i.description,
            body: i.alwaysApply ? i.body : void 0,
            alwaysApply: i.alwaysApply,
            fullPath: s,
            environments: i.environments ?? [],
            disabledEnvironments: i.disabledEnvironments ?? [],
            plugin: i.plugin,
            marketplace: i.marketplace
          });
        }),
        mcpInstructions: n
      });
    }
    async reportGenerationFeedback({
      requestId: e,
      feedbackType: t,
      source: n,
      comment: i
    }) {
      const r = await this.aiClient(),
        s = n === "inline" ? wro.INLINE : void 0;
      await r.reportGenerationFeedback({
        requestId: e,
        feedbackType: t,
        ...(s !== void 0 ? {
          source: s
        } : {}),
        comment: i
      });
    }
    async reportAutoRoutingResultFeedback(e) {
      await (await this.aiClient()).reportAutoRoutingResultFeedback(e);
    }
    async reportAgentFeedback(e, t, n, i, r = "ide", s = "prominent") {
      await (await this.aiClient()).reportAgentFeedback({
        requestId: e,
        sentiment: t,
        canonicalModelName: n,
        categories: i?.categories !== void 0 ? [...i.categories] : [],
        comment: i?.comment,
        source: n6S(r),
        variant: EFy(s)
      });
    }
    async reportAgentMessageFeedback(e) {
      return await (await this.aiClient()).reportAgentMessageFeedback({
        requestId: e.requestId,
        bubbleId: e.bubbleId,
        composerId: e.composerId,
        selectedText: e.selectedText,
        selectionStart: e.selectionStart,
        selectionEnd: e.selectionEnd,
        comment: e.comment,
        canonicalModelName: e.canonicalModelName,
        category: e.category,
        sentiment: e.sentiment
      });
    }
    async reportAiCodeChangeMetrics(e) {
      await (await this.aiClient()).reportAiCodeChangeMetrics({
        changes: e
      }, {
        headers: od(zn())
      });
    }
    async *streamLines(e) {
      let t = "";
      for await (const n of e) for (t += n; t.includes(`
`) || t.includes(`\r
`);) {
        let i = t.search(/\r?\n/);
        yield t.slice(0, i), t = t.slice(i + (t[i] === "\r" ? 2 : 1));
      }
      for (; t.includes(`
`) || t.includes(`\r
`);) {
        let n = t.search(/\r?\n/);
        yield t.slice(0, n), t = t.slice(n + (t[n] === "\r" ? 2 : 1));
      }
      yield t.replace("\r", "");
    }
    get controlProvider() {
      return this._aiFileInfoService.controlProvider;
    }
    registerControlProvider(e, t) {
      return this._aiFileInfoService.registerControlProvider(e, t);
    }
    async getSimplePrompt(e, t) {
      const n = await this.aiClient(),
        i = new Wro({
          query: e,
          answerPlaceholder: t
        });
      return (await n.getSimplePrompt(i, {
        headers: od(zn())
      })).result;
    }
    async suggestQuickActions(e) {
      if (Dc.localMode) return [];
      const t = await this.aiClient(),
        n = new Gro({
          candidates: e.candidates.map(r => new jro({
            id: r.id,
            description: r.description ?? ""
          })),
          lastUserMessage: e.lastUserMessage,
          lastAssistantMessage: e.lastAssistantMessage,
          recentlyUsedSkillIds: e.recentlyUsedSkillIds ?? [],
          includeSkills: e.includeSkills,
          includeText: e.includeText
        });
      return (await t.suggestQuickActions(n, {
        headers: od(zn()),
        signal: e.signal
      })).suggestions.map(r => ({
        id: r.id,
        label: r.label || r.id,
        type: r.type || "skill"
      }));
    }
    async getPages(e) {
      const t = await this.uploadClient(),
        n = new j7p(e);
      return await t.getPages(n, {
        headers: od(zn())
      });
    }
    async getLocalInferenceProviderConfig() {
      const e = Dc.localMode ? await this._shellEnvironmentService.getShellEnv() : {},
        t = await this.getModelDetails({
          specificModelField: "composer"
        }),
        n = this._modelConfigService.getModelConfig("composer"),
        i = [_ye(n.selectedModels?.[0]?.modelId), _ye(t.modelName)].find(u => u !== void 0 && u !== "default") ?? _6S,
        r = this._reactiveStorageService.applicationUserPersistentStorage,
        s = this._cursorAuthenticationService.openAIKey() ?? void 0,
        o = E2o({
          rawStoredOpenAIKey: s,
          useOpenAIKey: r.useOpenAIKey,
          isLocalMode: Dc.localMode
        }),
        a = I2o({
          shellEnvironment: e,
          storedOpenAIKey: o,
          openAIBaseUrl: r.openAIBaseUrl,
          modelProvidedApiKey: t.apiKey,
          modelProvidedBaseUrl: t.openaiApiBaseUrl
        });
      let c;
      try {
        c = S$h(a);
      } catch (u) {
        throw Vsr(this._loggerService, {
          resolutionPath: "inference",
          apiKeyCandidates: a.apiKeyCandidates,
          baseUrlCandidates: a.baseUrlCandidates,
          useOpenAIKey: r.useOpenAIKey,
          rawStoredOpenAIKey: s,
          openAIBaseUrl: r.openAIBaseUrl,
          credentialsCase: void 0,
          useRequestedModel: !1,
          requestedModelSlug: i
        }), u;
      }
      Vsr(this._loggerService, {
        resolutionPath: "inference",
        apiKeyCandidates: a.apiKeyCandidates,
        baseUrlCandidates: a.baseUrlCandidates,
        providerConfig: c,
        useOpenAIKey: r.useOpenAIKey,
        rawStoredOpenAIKey: s,
        openAIBaseUrl: r.openAIBaseUrl,
        credentialsCase: void 0,
        useRequestedModel: !1,
        requestedModelSlug: i
      });
      const l = await P$h({
        shellEnvironment: e,
        teamId: this._cursorAuthenticationService.getTeamId(),
        workspaceContextService: this._workspaceContextService,
        workspaceMetadataService: this._workspaceMetadataService,
        gitContextService: this._gitContextService,
        environmentService: this._workbenchEnvironmentService
      });
      return {
        baseUrl: c.baseUrl,
        apiKey: c.apiKey,
        userAgent: `Cursor/${this.productService.version}`,
        customHeaders: l,
        modelId: i
      };
    }
    applyLocalModeLatestComposerModelSelection(e, t) {
      const n = u => this._adminSettingsService.isModelBlocked(u),
        i = e.filter(u => !UCt(u, n)),
        r = tVt(i, t),
        s = AKi(i, t),
        o = this._modelConfigService.getStoredModelConfig("composer");
      if (!o) return;
      const a = o.selectedModels?.length ? o.selectedModels[0]?.modelId : o.modelName?.split(",")[0]?.trim(),
        c = RKi(a, r, s);
      if (c === void 0 || n(c) || this._modelConfigService.isModelTurnedOff(c)) return;
      const l = o.selectedModels?.[0]?.parameters ?? [];
      this._modelConfigService.setModelConfig("composer", {
        modelName: c,
        selectedModels: [{
          modelId: c,
          parameters: l
        }],
        maxMode: o.maxMode
      });
    }
    deserializePickerModels(e) {
      const t = [];
      for (const n of e) try {
        t.push(eVi.fromJson(n));
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        this._structuredLogService.warn("transport", "Failed to deserialize picker model; skipping row", {
          error: r
        });
      }
      return t;
    }
    rankLocalPickerModelsByBackendCatalog(e, t) {
      const n = e.map(c => c.name),
        i = tYt(this._cursorAuthenticationService.getTeamId()) !== void 0,
        r = TYv(t, n, {
          promoteAllWithoutOverlap: () => i ? !1 : this._experimentService.checkFeatureGate(ZQd, {
            disableExposureLog: !1
          })
        }),
        s = new Map(e.map(c => [c.name, c])),
        o = new Set(),
        a = [];
      for (const c of r) {
        const l = s.get(c);
        l !== void 0 && (o.add(c), a.push(this.withLocalPickerSection(l, 1, !0)));
      }
      for (const c of e) o.has(c.name) || a.push(i ? this.withLocalPickerSection(c, 2, !0) : this.withLocalPickerSection(c, 99, !1));
      return a;
    }
    withLocalPickerSection(e, t, n) {
      return new eVi({
        ...e,
        namedModelSectionIndex: t,
        defaultOn: n
      });
    }
    reportLocalProviderReasoningDrift(e) {
      for (const t of e) this._structuredLogService.error("transport", "Local provider advertises reasoning support for a model with no hardcoded Bottlerocket effort family; reasoning controls will be unavailable until it is added to bottlerocket-families", void 0, {
        modelId: t
      });
    }
    async fetchLocalProviderModelEnrichment() {
      if (!Dc.localMode) return {
        allProviderModelIds: [],
        succeeded: !0
      };
      try {
        const e = await this.getLocalInferenceProviderConfig(),
          t = await this._localInferenceService.fetchLocalProviderModels({
            baseUrl: e.baseUrl,
            apiKey: e.apiKey,
            userAgent: e.userAgent,
            customHeaders: e.customHeaders
          }),
          n = t.pickerModels?.length ?? 0,
          i = t.allProviderModelIds.length > 0 && n > 0;
        return i || this._structuredLogService.warn("transport", "Local provider /models returned empty result; keeping persisted ids", {
          baseUrl: e.baseUrl,
          providerModelCount: t.allProviderModelIds.length,
          pickerModelCount: n
        }), {
          ...t,
          succeeded: i
        };
      } catch (e) {
        const t = e instanceof Error ? e.message : String(e);
        return this._structuredLogService.warn("transport", "Failed to fetch local provider models", {
          error: t
        }), {
          allProviderModelIds: [],
          succeeded: !1
        };
      }
    }
    async runLocalInference(e) {
      const t = await this.getLocalInferenceProviderConfig();
      return this._localInferenceService.runLocalInference({
        ...e,
        ...t
      });
    }
    async nameTab(e) {
      if (!XD(this._privateInferenceEnablementService, "chat-auto-title")) throw new $he("chat-auto-title");
      if (Dc.localMode) {
        const i = e.messages.map(s => s.text).filter(Boolean).join(`

`),
          r = await this.runLocalInference({
            kind: "agentName",
            userMessage: i
          });
        return new fro({
          name: r
        });
      }
      return await (await this.aiClient()).nameTab(new gro(e), {
        headers: od(zn())
      });
    }
    async generateCommitMessage(e) {
      if (!XD(this._privateInferenceEnablementService, "commit-message")) throw new $he("commit-message");
      return Dc.localMode ? this.runLocalInference({
        kind: "commitMessage",
        diffs: e.diffs,
        previousCommitMessages: e.previousCommitMessages,
        explicitContext: e.explicitContext?.context
      }) : (await (await this.aiClient()).writeGitCommitMessage(new eso(e), {
        headers: od(zn())
      })).commitMessage;
    }
    async generateBranchName(e) {
      if (!XD(this._privateInferenceEnablementService, "branch-name")) throw new $he("branch-name");
      return Dc.localMode ? this.runLocalInference({
        kind: "branchName",
        diff: e.diffs,
        context: e.context
      }) : (await (await this.aiClient()).writeGitBranchName(new tso(e), {
        headers: od(zn())
      })).branchName;
    }
    async testBedrockCredentials(e, t, n, i) {
      const s = await (await this.aiClient()).testBedrockCredentials({
        accessKey: e,
        secretKey: t,
        region: n,
        modelName: i
      });
      return {
        valid: s.success,
        error: s.error
      };
    }
    getBackgroundComposerUserSettings() {
      return this._backgroundComposerUserSettingsFetches.get(this._cursorAuthenticationService.getCurrentAuthId() ?? "", async e => (await this.backgroundComposerClient()).getBackgroundComposerUserSettings({}, {
        signal: e
      }));
    }
    async updateBackgroundComposerUserSettings(e) {
      try {
        const t = await this.backgroundComposerClient(),
          {
            modelName: n,
            ...i
          } = e;
        Object.keys(i).length > 0 && (await t.updateBackgroundComposerUserSettings(i));
      } catch (t) {
        throw console.error("[BackgroundComposer] Failed to update user settings:", t), t;
      } finally {
        this._backgroundComposerUserSettingsFetches.invalidateAll();
      }
    }
    removeInprogressAIGeneration(e) {
      this._aiGenerationRegistryService.removeInprogressAIGeneration(e);
    }
    setIntentDetermined(e, t) {
      this.inprogressAIGenerations.change(this.inprogressAIGenerations.value.map(n => n.metadata?.type === "chat" && n.metadata.bubbleId === e && n.metadata.tabId === t ? {
        ...n,
        metadata: {
          ...n.metadata,
          intentDetermined: !0
        }
      } : n));
    }
    getGenerationMetadata(e) {
      return this._aiGenerationRegistryService.getGenerationMetadata(e);
    }