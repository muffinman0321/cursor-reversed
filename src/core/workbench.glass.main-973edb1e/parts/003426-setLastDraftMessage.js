setLastDraftMessage(t) {
      this.lastDraftMessage = t;
    }
    getPreviousPrompts(t) {
      return [...this.previousPrompts.filter(e => t === void 0 || e.commandType === t).map(e => e.text)].concat(this.lastDraftMessage != null ? [this.lastDraftMessage] : []);
    }
    addToPromptHistory({
      prompt: t,
      commandType: e
    }) {
      t.length > yQe.MAX_PROMPT_LENGTH || (this.previousPrompts.length === 0 || this.previousPrompts[this.previousPrompts.length - 1].text !== t) && (this.previousPrompts.push({
        text: t,
        commandType: e
      }), this.previousPrompts.length > yQe.MAX_PROMPT_HISTORY_SIZE && this.previousPrompts.splice(0, this.previousPrompts.length - yQe.MAX_PROMPT_HISTORY_SIZE));
    }
    savePrompts() {
      const t = this.previousPrompts.map(e => ({
        text: e.text,
        commandType: e.commandType
      }));
      this._storageService.store(this.promptHistoryId, JSON.stringify(t), 1, 1);
    }
    loadPrompts() {
      return JSON.parse(this._storageService.get(this.promptHistoryId, 1, "[]")).filter(n => typeof n?.text == "string" && n.text.length <= yQe.MAX_PROMPT_LENGTH).slice(-yQe.MAX_PROMPT_HISTORY_SIZE);
    }
    async getMultipleModelDetails(t) {
      await this.whenByokSecretsHydrated();
      const e = this._modelConfigService.getModelConfig(t?.specificModelField ?? "composer"),
        n = e.modelName,
        r = e.maxMode ?? !1,
        o = (n && n.trim().length > 0 ? n : "default").split(",").map(a => a.trim()).filter(a => a.length > 0);
      return o.length === 0 ? [this.getModelDetailsFromName("default", r)] : o.map(a => this.getModelDetailsFromName(a, r));
    }
    async whenByokSecretsHydrated() {
      await uJE({
        cursorAuthenticationService: this._cursorAuthenticationService,
        reactiveStorageService: this._reactiveStorageService
      });
    }
    getModelDetailsFromName(t, e) {
      let n = this._cursorAuthenticationService.getApiKeyForModel(t);
      const i = this._aiSettingsService.getUseApiKeyForModel(t),
        r = this._reactiveStorageService.applicationUserPersistentStorage.azureState,
        s = this._reactiveStorageService.applicationUserPersistentStorage.bedrockState;
      (!i || !n) && (n = void 0);
      const o = this._aiSettingsService.getServerModelName(t);
      return new Ff({
        apiKey: n,
        modelName: o,
        azureState: r,
        openaiApiBaseUrl: this._reactiveStorageService.applicationUserPersistentStorage.openAIBaseUrl ?? void 0,
        bedrockState: s,
        maxMode: e
      });
    }
    async getModelDetails({
      specificModelField: t,
      composerId: e
    } = {}) {
      await this.whenByokSecretsHydrated();
      let n, i;
      const r = this._modelConfigService.getModelConfig(t ?? "composer");
      if (e) {
        const o = this._composerDataService.getComposerDataIfLoaded(e);
        n = o?.modelConfig?.modelName ?? r.modelName, i = o?.modelConfig?.maxMode ?? r.maxMode;
      } else if (t) {
        const o = this._modelConfigService.getModelConfig(t);
        n = o.modelName, i = o.maxMode;
      } else console.error("No model field or mode provided"), n = this._modelConfigService.getModelConfig("composer").modelName, i = this._modelConfigService.getModelConfig("composer").maxMode;
      const s = n?.includes(",") && n.split(",").map(o => o.trim()).filter(o => o.length > 0)[0] || n;
      return this.getModelDetailsFromName(s, i);
    }
    async *streamResponse({
      modelDetails: t,
      streamer: e,
      streamerURL: n,
      generationUUID: i,
      rethrowCancellation: r,
      rerun: s,
      failSilently: o = !1,
      source: a = "other",
      startTime: l
    }) {
      let c,
        u = !0;
      const d = () => {
        if (!u || t === void 0) {
          this.inprogressAIGenerations.change(this.inprogressAIGenerations.value.map(p => p.generationUUID === i ? {
            ...p,
            queuePositionResponse: void 0
          } : p));
          return;
        }
        c || (c = this.aiClient()), c.then(p => p.checkQueuePosition(new Jqo({
          origRequestId: i,
          modelDetails: t
        }))).then(p => {
          this.inprogressAIGenerations.change(this.inprogressAIGenerations.value.map(f => f.generationUUID === i ? {
            ...f,
            queuePositionResponse: p
          } : f)), setTimeout(d, 1e3);
        }).catch(p => {});
      };
      setTimeout(d, 1e3);
      const h = l ?? Date.now();
      this._structuredLogService.info("transport", "AI service stream started", {
        generationUUID: i,
        source: a,
        streamerURL: n,
        modelName: t?.modelName ?? "unknown"
      });
      try {
        try {
          let p = 0,
            f = !1;
          for await (const _ of e) {
            if (p++, !f && typeof _ == "object" && _ !== null && "text" in _ && _.text !== "") {
              f = !0;
              const b = Date.now() - h;
              this._structuredLogService.info("transport", "First chunk received in AI service", {
                generationUUID: i,
                source: a,
                streamerURL: n,
                modelName: t?.modelName ?? "unknown",
                ttfbMs: String(b)
              });
            }
            yield _, u && (_ instanceof xoi ? _.response.case === "editStream" && (u = !1) : typeof _ != "object" || _ === null ? u = !1 : "text" in _ ? _.text !== "" && (u = !1) : u = !1);
          }
          const g = Date.now() - h;
          this._structuredLogService.info("transport", "AI service stream completed successfully", {
            generationUUID: i,
            source: a,
            streamerURL: n,
            modelName: t?.modelName ?? "unknown",
            totalTimeMs: String(g),
            chunkCount: String(p)
          }), this.streamingAbortControllers.delete(i);
        } catch (p) {
          if (u = !1, p.code !== tr.Canceled && console.error("[AiService] streamResponse", p), !(p instanceof Ts)) throw p;
          if (p.code !== tr.Canceled) {
            const f = p.cause;
            this._structuredLogService.error("transport", "Stream response error", p, {
              generationUUID: i,
              source: a,
              streamerURL: n,
              code: String(p.code),
              errorMessage: p.message,
              modelName: t?.modelName ?? "unknown",
              causeCode: f?.code,
              causeSyscall: f?.syscall,
              causeErrno: String(f?.errno),
              failSilently: String(o)
            }), o || this._aiErrorService.handleError(p, t, i, n, a, s);
          }
          if (r) throw p;
        }
      } finally {
        u = !1, this.removeInprogressAIGeneration(i);
      }
    }
    async *streamResponseText(t) {
      const e = this.streamResponse(t);
      for await (const {
        text: n
      } of e) yield n;
    }
    updatePersonalContext(t) {
      this._storageService.store("aicontext.personalContext", t, -1, 1);
    }
    getPersonalContext() {
      const t = this._storageService.get("aicontext.personalContext", -1, "");
      return t.trim() === "Always respond in" ? "" : t;
    }
    aiClient() {
      return this._aiClientService.aiClient();
    }
    forceRefreshAiClient() {
      this._aiClientService.forceRefreshAiClient();
    }
    async getComposerAutocomplete(t) {
      if (Rl.localMode) return new wqo({
        suggestion: ""
      });
      const e = await this.aiClient(),
        {
          signal: n,
          ...i
        } = t;
      return await e.getComposerAutocomplete(new kqo(i), {
        headers: bh(xi()),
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
    async getCurrentFileInfoFromRawWithScrubbingAndNotebookHandling(t, e, n, i, r) {
      let s = n;
      if (t.scheme === Mt.aiChat) return;
      let o = e;
      if (i) {
        const l = o.split(`
`),
          c = s.startLineNumber - 1,
          u = s.endLineNumber - 1;
        l.splice(c, u - c + 1, i), o = l.join(`
`), s = new zt(s.startLineNumber, s.startColumn, s.startLineNumber + i.split(`
`).length - 1, s.startColumn);
      }
      const a = WYt(this._editorService.activeEditorPane);
      if (a && r !== void 0) {
        const l = a.getCellsInRange();
        let c = l.findIndex(b => b.id === r);
        const u = l.map(b => b.getText()),
          h = l.map(b => b.model.outputs).map(b => {
            const y = b.map(S => S.outputs.map(w => {
              if (w.mime === "text/plain") return w.data.toString();
              if (w.mime === "application/vnd.code.notebook.error") {
                const T = w.data.toString();
                let I = JSON.parse(T);
                const A = I.stack.replace(/\x1B\[([0-9]{1,2}(;[0-9]{1,2})?)?[m|K]/g, "").replace(/\u001b\[0/g, "");
                return I = {
                  ...I,
                  stack: A
                }, JSON.stringify(I, null, 2);
              } else if (w.mime === "application/vnd.code.notebook.stderr") return w.data.toString();
              return "";
            }).join(`

`)).join(`

`);
            return y.length > 400 ? y.slice(0, 200) + `
...output cropped...
` + y.slice(-200) : y;
          }),
          p = u.map((b, y) => {
            if (b === "" || b === void 0) return "";
            const S = `in[${y}]: ${b}`;
            if (h[y] === "" || h[y] === void 0) return S;
            const k = `out[${y}]: ${h[y]}`;
            return `${S}

${k}`;
          }),
          f = p.slice(0, c).join(`

`) + `

`,
          g = `

` + p.slice(c + 1).join(`

`);
        o = f + o + g;
        const _ = f.split(`
`).length - 1;
        s = new zt(_ + s.startLineNumber, s.startColumn, _ + s.endLineNumber, s.endColumn), t = a.textModel?.uri ?? t;
      }
      return new nI({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(t),
        contents: o,
        cursorPosition: new pW({
          line: s.startLineNumber - 1,
          column: s.startColumn - 1
        }),
        selection: new Pte({
          startPosition: new pW({
            line: vg(s.startLineNumber - 1),
            column: vg(s.startColumn - 1)
          }),
          endPosition: new pW({
            line: vg(s.endLineNumber - 1),
            column: vg(s.endColumn - 1)
          })
        }),
        languageId: ""
      });
    }
    async getCurrentFileInfo(t, e) {
      return await this._aiFileInfoService.getCurrentFileInfo(t, e);
    }
    async getCursorRulesFile() {
      const t = performance.now();
      let e = [];
      try {
        const n = [".cursorrules"],
          r = (await Promise.allSettled(n.map(a => this._workspaceContextService.resolveRelativePath(a)))).filter(a => a.status === "fulfilled").map(a => a.value);
        if (r.length === 0 || (e = (await Promise.allSettled(r.map(a => this._textModelService.createModelReference(a, !0)))).filter(a => a.status === "fulfilled").map(a => a.value), e.length === 0)) return;
        const o = e.map(a => a.object.textEditorModel.getValue()).filter(a => a && a.trim().length > 0);
        return o.length === 0 ? void 0 : o.join(`

`);
      } catch {
        return;
      } finally {
        const n = performance.now();
        console.debug(`[Explicit context] took ${n - t}ms`);
        for (const i of e) i.dispose();
      }
    }
    async getExplicitContext(t) {
      const [e, n] = await Promise.all([this._cursorRulesService.getExplicitRules(), this._mcpService.getInstructionsForComposer(t)]);
      return new Q9({
        context: this.getPersonalContext(),
        repoContext: await this.getCursorRulesFile(),
        rules: e.map(i => {
          const r = this._cursorRulesService.getRuleUriByFilename(i.filename),
            s = r ? this._workspaceContextService.asRelativePath(r) : void 0;
          return new L$e({
            name: i.filename.replace(xEb, ""),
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
      requestId: t,
      feedbackType: e,
      source: n,
      comment: i
    }) {
      const r = await this.aiClient(),
        s = n === "inline" ? Oqo.INLINE : void 0;
      await r.reportGenerationFeedback({
        requestId: t,
        feedbackType: e,
        ...(s !== void 0 ? {
          source: s
        } : {}),
        comment: i
      });
    }
    async reportAutoRoutingResultFeedback(t) {
      await (await this.aiClient()).reportAutoRoutingResultFeedback(t);
    }
    async reportAgentFeedback(t, e, n, i, r = "ide", s = "prominent") {
      await (await this.aiClient()).reportAgentFeedback({
        requestId: t,
        sentiment: e,
        canonicalModelName: n,
        categories: i?.categories !== void 0 ? [...i.categories] : [],
        comment: i?.comment,
        source: ZZE(r),
        variant: oP0(s)
      });
    }
    async reportAgentMessageFeedback(t) {
      return await (await this.aiClient()).reportAgentMessageFeedback({
        requestId: t.requestId,
        bubbleId: t.bubbleId,
        composerId: t.composerId,
        selectedText: t.selectedText,
        selectionStart: t.selectionStart,
        selectionEnd: t.selectionEnd,
        comment: t.comment,
        canonicalModelName: t.canonicalModelName,
        category: t.category,
        sentiment: t.sentiment
      });
    }
    async reportAiCodeChangeMetrics(t) {
      await (await this.aiClient()).reportAiCodeChangeMetrics({
        changes: t
      }, {
        headers: bh(xi())
      });
    }
    async *streamLines(t) {
      let e = "";
      for await (const n of t) for (e += n; e.includes(`
`) || e.includes(`\r
`);) {
        let i = e.search(/\r?\n/);
        yield e.slice(0, i), e = e.slice(i + (e[i] === "\r" ? 2 : 1));
      }
      for (; e.includes(`
`) || e.includes(`\r
`);) {
        let n = e.search(/\r?\n/);
        yield e.slice(0, n), e = e.slice(n + (e[n] === "\r" ? 2 : 1));
      }
      yield e.replace("\r", "");
    }
    get controlProvider() {
      return this._aiFileInfoService.controlProvider;
    }
    registerControlProvider(t, e) {
      return this._aiFileInfoService.registerControlProvider(t, e);
    }
    async getSimplePrompt(t, e) {
      const n = await this.aiClient(),
        i = new tzo({
          query: t,
          answerPlaceholder: e
        });
      return (await n.getSimplePrompt(i, {
        headers: bh(xi())
      })).result;
    }
    async suggestQuickActions(t) {
      if (Rl.localMode) return [];
      const e = await this.aiClient(),
        n = new nzo({
          candidates: t.candidates.map(r => new izo({
            id: r.id,
            description: r.description ?? ""
          })),
          lastUserMessage: t.lastUserMessage,
          lastAssistantMessage: t.lastAssistantMessage,
          recentlyUsedSkillIds: t.recentlyUsedSkillIds ?? [],
          includeSkills: t.includeSkills,
          includeText: t.includeText
        });
      return (await e.suggestQuickActions(n, {
        headers: bh(xi()),
        signal: t.signal
      })).suggestions.map(r => ({
        id: r.id,
        label: r.label || r.id,
        type: r.type || "skill"
      }));
    }
    async getPages(t) {
      const e = await this.uploadClient(),
        n = new Fyb(t);
      return await e.getPages(n, {
        headers: bh(xi())
      });
    }
    async getLocalInferenceProviderConfig() {
      const t = Rl.localMode ? await this._shellEnvironmentService.getShellEnv() : {},
        e = await this.getModelDetails({
          specificModelField: "composer"
        }),
        n = this._modelConfigService.getModelConfig("composer"),
        i = [fMe(n.selectedModels?.[0]?.modelId), fMe(e.modelName)].find(u => u !== void 0 && u !== "default") ?? mJE,
        r = this._reactiveStorageService.applicationUserPersistentStorage,
        s = this._cursorAuthenticationService.openAIKey() ?? void 0,
        o = F1l({
          rawStoredOpenAIKey: s,
          useOpenAIKey: r.useOpenAIKey,
          isLocalMode: Rl.localMode
        }),
        a = B1l({
          shellEnvironment: t,
          storedOpenAIKey: o,
          openAIBaseUrl: r.openAIBaseUrl,
          modelProvidedApiKey: e.apiKey,
          modelProvidedBaseUrl: e.openaiApiBaseUrl
        });
      let l;
      try {
        l = YFf(a);
      } catch (u) {
        throw Yps(this._loggerService, {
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
      Yps(this._loggerService, {
        resolutionPath: "inference",
        apiKeyCandidates: a.apiKeyCandidates,
        baseUrlCandidates: a.baseUrlCandidates,
        providerConfig: l,
        useOpenAIKey: r.useOpenAIKey,
        rawStoredOpenAIKey: s,
        openAIBaseUrl: r.openAIBaseUrl,
        credentialsCase: void 0,
        useRequestedModel: !1,
        requestedModelSlug: i
      });
      const c = await c4f({
        shellEnvironment: t,
        teamId: this._cursorAuthenticationService.getTeamId(),
        workspaceContextService: this._workspaceContextService,
        workspaceMetadataService: this._workspaceMetadataService,
        gitContextService: this._gitContextService,
        environmentService: this._workbenchEnvironmentService
      });
      return {
        baseUrl: l.baseUrl,
        apiKey: l.apiKey,
        userAgent: `Cursor/${this.productService.version}`,
        customHeaders: c,
        modelId: i
      };
    }
    applyLocalModeLatestComposerModelSelection(t, e) {
      const n = u => this._adminSettingsService.isModelBlocked(u),
        i = t.filter(u => !wzt(u, n)),
        r = ixn(i, e),
        s = pns(i, e),
        o = this._modelConfigService.getStoredModelConfig("composer");
      if (!o) return;
      const a = o.selectedModels?.length ? o.selectedModels[0]?.modelId : o.modelName?.split(",")[0]?.trim(),
        l = mns(a, r, s);
      if (l === void 0 || n(l) || this._modelConfigService.isModelTurnedOff(l)) return;
      const c = o.selectedModels?.[0]?.parameters ?? [];
      this._modelConfigService.setModelConfig("composer", {
        modelName: l,
        selectedModels: [{
          modelId: l,
          parameters: c
        }],
        maxMode: o.maxMode
      });
    }
    deserializePickerModels(t) {
      const e = [];
      for (const n of t) try {
        e.push(XEr.fromJson(n));
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        this._structuredLogService.warn("transport", "Failed to deserialize picker model; skipping row", {
          error: r
        });
      }
      return e;
    }
    rankLocalPickerModelsByBackendCatalog(t, e) {
      const n = t.map(l => l.name),
        i = AYt(this._cursorAuthenticationService.getTeamId()) !== void 0,
        r = EEk(e, n, {
          promoteAllWithoutOverlap: () => i ? !1 : this._experimentService.checkFeatureGate(AYm, {
            disableExposureLog: !1
          })
        }),
        s = new Map(t.map(l => [l.name, l])),
        o = new Set(),
        a = [];
      for (const l of r) {
        const c = s.get(l);
        c !== void 0 && (o.add(l), a.push(this.withLocalPickerSection(c, 1, !0)));
      }
      for (const l of t) o.has(l.name) || a.push(i ? this.withLocalPickerSection(l, 2, !0) : this.withLocalPickerSection(l, 99, !1));
      return a;
    }
    withLocalPickerSection(t, e, n) {
      return new XEr({
        ...t,
        namedModelSectionIndex: e,
        defaultOn: n
      });
    }
    reportLocalProviderReasoningDrift(t) {
      for (const e of t) this._structuredLogService.error("transport", "Local provider advertises reasoning support for a model with no hardcoded Bottlerocket effort family; reasoning controls will be unavailable until it is added to bottlerocket-families", void 0, {
        modelId: e
      });
    }
    async fetchLocalProviderModelEnrichment() {
      if (!Rl.localMode) return {
        allProviderModelIds: [],
        succeeded: !0
      };
      try {
        const t = await this.getLocalInferenceProviderConfig(),
          e = await this._localInferenceService.fetchLocalProviderModels({
            baseUrl: t.baseUrl,
            apiKey: t.apiKey,
            userAgent: t.userAgent,
            customHeaders: t.customHeaders
          }),
          n = e.pickerModels?.length ?? 0,
          i = e.allProviderModelIds.length > 0 && n > 0;
        return i || this._structuredLogService.warn("transport", "Local provider /models returned empty result; keeping persisted ids", {
          baseUrl: t.baseUrl,
          providerModelCount: e.allProviderModelIds.length,
          pickerModelCount: n
        }), {
          ...e,
          succeeded: i
        };
      } catch (t) {
        const e = t instanceof Error ? t.message : String(t);
        return this._structuredLogService.warn("transport", "Failed to fetch local provider models", {
          error: e
        }), {
          allProviderModelIds: [],
          succeeded: !1
        };
      }
    }
    async runLocalInference(t) {
      const e = await this.getLocalInferenceProviderConfig();
      return this._localInferenceService.runLocalInference({
        ...t,
        ...e
      });
    }
    async nameTab(t) {
      if (!dL(this._privateInferenceEnablementService, "chat-auto-title")) throw new ECe("chat-auto-title");
      if (Rl.localMode) {
        const i = t.messages.map(s => s.text).filter(Boolean).join(`

`),
          r = await this.runLocalInference({
            kind: "agentName",
            userMessage: i
          });
        return new Aqo({
          name: r
        });
      }
      return await (await this.aiClient()).nameTab(new xqo(t), {
        headers: bh(xi())
      });
    }
    async generateCommitMessage(t) {
      if (!dL(this._privateInferenceEnablementService, "commit-message")) throw new ECe("commit-message");
      return Rl.localMode ? this.runLocalInference({
        kind: "commitMessage",
        diffs: t.diffs,
        previousCommitMessages: t.previousCommitMessages,
        explicitContext: t.explicitContext?.context
      }) : (await (await this.aiClient()).writeGitCommitMessage(new pzo(t), {
        headers: bh(xi())
      })).commitMessage;
    }
    async generateBranchName(t) {
      if (!dL(this._privateInferenceEnablementService, "branch-name")) throw new ECe("branch-name");
      return Rl.localMode ? this.runLocalInference({
        kind: "branchName",
        diff: t.diffs,
        context: t.context
      }) : (await (await this.aiClient()).writeGitBranchName(new mzo(t), {
        headers: bh(xi())
      })).branchName;
    }
    async testBedrockCredentials(t, e, n, i) {
      const s = await (await this.aiClient()).testBedrockCredentials({
        accessKey: t,
        secretKey: e,
        region: n,
        modelName: i
      });
      return {
        valid: s.success,
        error: s.error
      };
    }
    getBackgroundComposerUserSettings() {
      return this._backgroundComposerUserSettingsFetches.get(this._cursorAuthenticationService.getCurrentAuthId() ?? "", async t => (await this.backgroundComposerClient()).getBackgroundComposerUserSettings({}, {
        signal: t
      }));
    }
    async updateBackgroundComposerUserSettings(t) {
      try {
        const e = await this.backgroundComposerClient(),
          {
            modelName: n,
            ...i
          } = t;
        Object.keys(i).length > 0 && (await e.updateBackgroundComposerUserSettings(i));
      } catch (e) {
        throw console.error("[BackgroundComposer] Failed to update user settings:", e), e;
      } finally {
        this._backgroundComposerUserSettingsFetches.invalidateAll();
      }
    }
    removeInprogressAIGeneration(t) {
      this._aiGenerationRegistryService.removeInprogressAIGeneration(t);
    }
    setIntentDetermined(t, e) {
      this.inprogressAIGenerations.change(this.inprogressAIGenerations.value.map(n => n.metadata?.type === "chat" && n.metadata.bubbleId === t && n.metadata.tabId === e ? {
        ...n,
        metadata: {
          ...n.metadata,
          intentDetermined: !0
        }
      } : n));
    }
    getGenerationMetadata(t) {
      return this._aiGenerationRegistryService.getGenerationMetadata(t);
    }