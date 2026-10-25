var yFa = "$smokeBigint",
  SFa = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
      this.fileService = e, this.environmentService = t, this.lifecycleService = n, this.logService = i, this.composerChatService = r, this.composerDataService = s, this.mockAgentStreamService = o, this.codeEditorService = a, this.commandService = c, this.composerService = l, this.backgroundComposerService = u, this.backgroundComposerDataService = h, this.aiService = p, this.composerModesService = g, this.metricsService = f, this.cloudAgentRepositoryService = v, this.agentRepositoryService = b, this.workbenchCommandRegistry = y, this.mockIdToKind = new Map(), this.mockIdToComposerId = new Map(), this.mockBackgroundComposers = [], this.mockCloudBackendState = w$m(), this.mockAgentStoreScopePathsByAgentId = new Map(), this.mockAgentStoreResolverReasserting = !1, this.mockConversationSeedsByBcId = new Map(), this.installE2ECommandCompletionHook(), this.setupAIServiceMocking(), this.environmentService.enableSmokeTestDriver && this.restorePersistedMockCloudState();
    }
    installE2ECommandCompletionHook() {
      this.environmentService.enableSmokeTestDriver && (rn.__e2eCommandSeqById || (rn.__e2eCommandSeqById = Object.create(null)));
    }
    getOrCreateMockClient() {
      return (!this.cachedMockClient || !this.cachedMockClientInstance) && (this.logService.info("[driver] Creating new MockBackgroundComposerClient"), this.cachedMockClientInstance = new DYk(this.mockBackgroundComposers, this.mockCloudBackendState), this.cachedMockClient = this.cachedMockClientInstance.getClientSync()), this.cachedMockClient;
    }
    setupAIServiceMocking() {
      if (!this.environmentService.enableSmokeTestDriver) return;
      this.aiService.backgroundComposerServerBackendClient.get = async () => (this.logService.info(`[driver] backgroundComposerServerBackendClient.get called, cachedMockClient: ${!!this.cachedMockClient}`), this.getOrCreateMockClient());
      const e = this.aiService.backgroundComposerSyncBackendClient;
      e && Object.defineProperty(e, "client", {
        configurable: !0,
        get: () => this.getOrCreateMockClient(),
        set: () => {}
      });
    }
    async getLogs() {
      return EYk(this.fileService, this.environmentService);
    }
    async whenWorkbenchRestored() {
      this.logService.info("[driver] Waiting for restored lifecycle phase..."), await this.lifecycleService.when(3), this.logService.info("[driver] Restored lifecycle phase reached. Waiting for contributions..."), await yn.as(Mu.Workbench).whenRestored, this.logService.info("[driver] Workbench contributions created.");
    }
    async setValue(e, t) {
      const n = rn.document.querySelector(e);
      if (!n) return Promise.reject(new Error(`Element not found: ${e}`));
      const i = n;
      i.value = t;
      const r = new Event("input", {
        bubbles: !0,
        cancelable: !0
      });
      i.dispatchEvent(r);
    }
    async isActiveElement(e) {
      if (rn.document.querySelector(e) !== rn.document.activeElement) {
        const n = [];
        let i = rn.document.activeElement;
        for (; i;) {
          const r = i.tagName,
            s = i.id ? `#${i.id}` : "",
            o = id(i.className.split(/\s+/g).map(a => a.trim())).map(a => `.${a}`).join("");
          n.unshift(`${r}${s}${o}`), i = i.parentElement;
        }
        throw new Error(`Active element not found. Current active element is '${n.join(" > ")}'. Looking for ${e}`);
      }
      return !0;
    }
    async getElements(e, t) {
      const n = rn.document.querySelectorAll(e),
        i = [];
      for (let r = 0; r < n.length; r++) {
        const s = n.item(r);
        i.push(this.serializeElement(s, t));
      }
      return i;
    }
    serializeElement(e, t) {
      const n = Object.create(null);
      for (let o = 0; o < e.attributes.length; o++) {
        const a = e.attributes.item(o);
        a && (n[a.name] = a.value);
      }
      const i = [];
      if (t) for (let o = 0; o < e.children.length; o++) {
        const a = e.children.item(o);
        a && i.push(this.serializeElement(a, !0));
      }
      const {
        left: r,
        top: s
      } = Dgt(e);
      return {
        tagName: e.tagName,
        className: e.className,
        textContent: e.textContent || "",
        attributes: n,
        children: i,
        left: r,
        top: s
      };
    }
    async getElementXY(e, t, n) {
      const i = typeof t == "number" && typeof n == "number" ? {
        x: t,
        y: n
      } : void 0;
      return this._getElementXY(e, i);
    }
    async typeInEditor(e, t) {
      const n = rn.document.querySelector(e);
      if (!n) throw new Error(`Editor not found: ${e}`);
      if (r$c(n)) {
        const i = n.editContext;
        if (!i) throw new Error(`Edit context not found: ${e}`);
        const r = i.selectionStart,
          s = i.selectionEnd,
          o = new TextUpdateEvent("textupdate", {
            updateRangeStart: r,
            updateRangeEnd: s,
            text: t,
            selectionStart: r + t.length,
            selectionEnd: r + t.length,
            compositionStart: 0,
            compositionEnd: 0
          });
        i.dispatchEvent(o);
      } else if (Lgt(n)) {
        const i = n.selectionStart,
          r = i + t.length,
          s = n.value,
          o = s.substr(0, i) + t + s.substr(i);
        n.value = o, n.setSelectionRange(r, r);
        const a = new Event("input", {
          bubbles: !0,
          cancelable: !0
        });
        n.dispatchEvent(a);
      }
    }
    async getEditorSelection(e) {
      const t = rn.document.querySelector(e);
      if (!t) throw new Error(`Editor not found: ${e}`);
      if (r$c(t)) {
        const n = t.editContext;
        if (!n) throw new Error(`Edit context not found: ${e}`);
        return {
          selectionStart: n.selectionStart,
          selectionEnd: n.selectionEnd
        };
      } else {
        if (Lgt(t)) return {
          selectionStart: t.selectionStart,
          selectionEnd: t.selectionEnd
        };
        throw new Error(`Unknown type of element: ${e}`);
      }
    }
    async getEditorLineSelection(e) {
      const n = this.codeEditorService.listCodeEditors().find(r => {
        const s = r.getModel();
        if (!s) return !1;
        const o = s.uri;
        return o && o.path && o.path.endsWith(e);
      });
      if (!n) return null;
      const i = n.getSelection();
      return i ? {
        startLineNumber: i.startLineNumber,
        endLineNumber: i.endLineNumber
      } : null;
    }
    async getTerminalBuffer(e) {
      const t = rn.document.querySelector(e);
      if (!t) throw new Error(`Terminal not found: ${e}`);
      const n = t.xterm;
      if (!n) throw new Error(`Xterm not found: ${e}`);
      const i = [];
      for (let r = 0; r < n.buffer.active.length; r++) i.push(n.buffer.active.getLine(r).translateToString(!0));
      return i;
    }
    async writeInTerminal(e, t) {
      const n = rn.document.querySelector(e);
      if (!n) throw new Error(`Element not found: ${e}`);
      const i = n.xterm;
      if (!i) throw new Error(`Xterm not found: ${e}`);
      i.input(t);
    }
    getLocaleInfo() {
      return Promise.resolve({
        language: nw,
        locale: kts
      });
    }
    getLocalizedStrings() {
      return Promise.resolve({
        open: _Fa.open,
        close: _Fa.close,
        find: _Fa.find
      });
    }
    async _getElementXY(e, t) {
      const n = rn.document.querySelector(e);
      if (!n) return Promise.reject(new Error(`Element not found: ${e}`));
      const {
          left: i,
          top: r
        } = Dgt(n),
        {
          width: s,
          height: o
        } = wV(n);
      let a, c;
      return t ? (a = i + t.x, c = r + t.y) : (a = i + s / 2, c = r + o / 2), a = Math.round(a), c = Math.round(c), {
        x: a,
        y: c
      };
    }
    async exitApplication() {}
    async createMockComposer(e, t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("createMockComposer requires enableSmokeTestDriver to be true");
      const n = this.composerDataService.getHandleIfLoaded(e);
      (n ? this.composerDataService.getComposerData(n) : void 0)?.status === "none" && (await this.composerService.resetComposer(e));
      const s = (n ? this.composerDataService.getComposerData(n) : void 0)?.isNAL === !0;
      t !== void 0 && n && this.composerDataService.updateComposerData(n, {
        createdFromBackgroundAgent: {
          bcId: t,
          shouldStreamMessages: !0
        }
      });
      let o;
      return s ? (o = this.mockAgentStreamService.createMock(e), this.mockIdToKind.set(o, "agent"), this.mockIdToComposerId.set(o, e), this.logService.info(`[driver] created agent mock ${o} for NAL composer ${e}`)) : (o = await this.composerChatService.createMockComposer(e), this.mockIdToKind.set(o, "chat"), this.mockIdToComposerId.set(o, e), this.logService.info(`[driver] created chat mock ${o} for non-NAL composer ${e}`)), o;
    }
    async createMockAgentComposer(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("createMockAgentComposer requires enableSmokeTestDriver to be true");
      await this.waitForAgentWorkspaceProvider(e, n => n.get(mae).waitForProviderRegistration());
      const t = this.mockAgentStreamService.createMock(e);
      return this.mockIdToKind.set(t, "agent"), this.mockIdToComposerId.set(t, e), this.logService.info(`[driver] created agent mock ${t} for migratory composer ${e}`), t;
    }
    async waitForAgentHostWorkspace(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("waitForAgentHostWorkspace requires enableSmokeTestDriver to be true");
      await this.waitForAgentWorkspaceProvider(e, t => t.get(hpe).waitForProviderRegistration());
    }
    async waitForAgentWorkspaceProvider(e, t) {
      const n = this.agentRepositoryService.getAgent(e);
      if (n === void 0) throw new Error(`Cannot resolve agent workspace for mock composer ${e}`);
      try {
        await (await n.workspaceFactory.load(P1.Unknown)).instantiationService.invokeFunction(t);
      } finally {
        n.dispose();
      }
    }
    async pushMockEvent(e, t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("pushMockEvent requires enableSmokeTestDriver to be true");
      const n = this.mockIdToKind.get(e);
      if (n === void 0) throw new Error(`Unknown mock ${e} - was it created via createMockComposer?`);
      n === "agent" ? this.mockAgentStreamService.pushEvent(e, t) : await this.composerChatService.pushMockEvent(e, t);
    }
    async pushMockEvents(e, t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("pushMockEvents requires enableSmokeTestDriver to be true");
      for (const n of t) await this.pushMockEvent(e, n);
    }
    async pushMockEventsAndComplete(e, t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("pushMockEventsAndComplete requires enableSmokeTestDriver to be true");
      for (const n of t) await this.pushMockEvent(e, n);
      await this.completeMockComposer(e);
    }
    async completeMockComposer(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("completeMockComposer requires enableSmokeTestDriver to be true");
      const t = this.mockIdToKind.get(e);
      if (t === void 0) throw new Error(`Unknown mock ${e} - was it created via createMockComposer?`);
      t === "agent" ? this.mockAgentStreamService.completeMock(e) : await this.composerChatService.completeMockComposer(e);
    }
    async disposeMockComposer(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("disposeMockComposer requires enableSmokeTestDriver to be true");
      const t = this.mockIdToKind.get(e);
      if (t === void 0) {
        this.logService.warn(`[driver] disposeMockComposer called for unknown mock ${e}`);
        return;
      }
      const n = this.mockIdToComposerId.get(e);
      if (n !== void 0) {
        const i = this.composerDataService.getHandleIfLoaded(n);
        i?.data.conversationActionManager && i.data.conversationActionManager.abort("mock_abort");
      }
      t === "agent" ? this.mockAgentStreamService.disposeMock(e) : await this.composerChatService.disposeMockComposer(e), this.mockIdToKind.delete(e), this.mockIdToComposerId.delete(e);
    }
    async abortMockComposer(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("abortMockComposer requires enableSmokeTestDriver to be true");
      const t = this.mockIdToComposerId.get(e);
      if (t === void 0) throw new Error(`[driver] abortMockComposer called for unknown mock ${e} (missing composerId mapping)`);
      const n = this.composerDataService.getHandleIfLoaded(t);
      if (n === void 0) throw new Error(`[driver] abortMockComposer could not find loaded composer handle for mock ${e} (composerId=${t})`);
      this.composerDataService.getComposerData(n)?.conversationActionManager?.abort("smoke_test_driver_abort_mock"), this.composerService.cancelChat(t), await this.disposeMockComposer(e);
    }
    async executeCommand(e, ...t) {
      return this.logService.info(`[driver] executing command: ${e} with args:`, t), await this.commandService.executeCommand(e, ...t);
    }
    async setMockBackgroundComposers(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockBackgroundComposers requires enableSmokeTestDriver to be true");
      this.mockBackgroundComposers = e, this.cachedMockClient = void 0, this.cachedMockClientInstance = void 0, this.logService.info(`[driver] set mock background composers: ${e.length} composers`), this.injectMockBackgroundComposersIntoUi();
    }
    injectMockBackgroundComposersIntoUi() {
      const e = this.mockBackgroundComposers.filter(n => !this.mockCloudBackendState.loadableOnlyBcIds.has(n.bcId)),
        t = e.map(n => ({
          bcId: n.bcId,
          name: n.name || "",
          branchName: n.branchName || "",
          createdAt: Number(n.createdAtMs) || Date.now(),
          updatedAt: Number(n.updatedAtMs) || Date.now(),
          status: n.status ?? yo.RUNNING,
          isLoaded: !0,
          isArchived: !1,
          isUnread: !1,
          isOwnedByDifferentTeamMember: !1,
          hasStartedVm: !0,
          workspaceRootPath: "",
          warmedCommit: void 0
        }));
      this.backgroundComposerDataService.setData("backgroundComposers", t), this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0), this.environmentService.isGlass && this.cloudAgentRepositoryService.setMockCloudAgentsForTesting(e), this.logService.info(`[driver] populated backgroundComposerDataService with ${t.length} composers`);
    }
    async setMockWorkersForManager(e, t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockWorkersForManager requires enableSmokeTestDriver to be true");
      this.mockCloudBackendState.membershipsByManagerBcId.set(e, t.map(n => ({
        ...n
      }))), this.logService.info(`[driver] set mock workers for manager ${e}: ${t.length} memberships`);
    }
    async patchMockBackgroundComposer(e, t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("patchMockBackgroundComposer requires enableSmokeTestDriver to be true");
      const n = this.mockBackgroundComposers.find(i => i.bcId === e);
      if (!n) throw new Error(`patchMockBackgroundComposer: unknown bcId ${e}`);
      Object.assign(n, t), this.logService.info(`[driver] patched mock background composer ${e}: ${Object.keys(t).join(", ")}`), this.injectMockBackgroundComposersIntoUi();
    }
    async setMockLoadableOnlyBackgroundComposers(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockLoadableOnlyBackgroundComposers requires enableSmokeTestDriver to be true");
      this.mockCloudBackendState.loadableOnlyBcIds.clear();
      for (const t of e) this.mockCloudBackendState.loadableOnlyBcIds.add(t);
      this.logService.info(`[driver] set loadable-only mock composers: ${e.join(", ") || "(none)"}`);
    }
    async setMockCloudWorkspaceFiles(e, t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockCloudWorkspaceFiles requires enableSmokeTestDriver to be true");
      this.mockCloudBackendState.workspaceFilesByBcId.set(e, [...t]), this.logService.info(`[driver] set mock cloud workspace files for ${e}: ${t.length} paths`);
    }
    async holdNextMockWorkersForManager() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("holdNextMockWorkersForManager requires enableSmokeTestDriver to be true");
      this.mockCloudBackendState.membershipHoldArmed = !0, this.logService.info("[driver] armed one-shot hold for next listWorkersForManager call");
    }
    async waitForHeldMockWorkersForManager() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("waitForHeldMockWorkersForManager requires enableSmokeTestDriver to be true");
      const e = this.mockCloudBackendState;
      if (!(e.parkedMembershipReleases.length > 0)) {
        if (!e.membershipHoldArmed) throw new Error("waitForHeldMockWorkersForManager: no hold armed and no call parked");
        this.logService.info("[driver] waiting for a listWorkersForManager call to park under the armed hold"), await new Promise(t => e.membershipParkWaiters.push(t)), this.logService.info("[driver] a listWorkersForManager call parked under the hold");
      }
    }
    async releaseMockWorkersForManagerHold() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("releaseMockWorkersForManagerHold requires enableSmokeTestDriver to be true");
      const e = this.mockCloudBackendState;
      e.parkedMembershipReleases.length === 0 && e.membershipHoldArmed && (this.logService.info("[driver] release requested before any call parked; waiting for the held call"), await new Promise(n => e.membershipParkWaiters.push(n)));
      const t = e.parkedMembershipReleases.splice(0);
      for (const n of t) n();
      this.logService.info(`[driver] released ${t.length} parked listWorkersForManager call(s)`);
    }
    async pushMockBackgroundComposerUpdateEvent(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("pushMockBackgroundComposerUpdateEvent requires enableSmokeTestDriver to be true");
      const t = new Wqi({
          bcId: e.bcId,
          kind: e.kind,
          workflowStatus: e.workflowStatus,
          isArchived: e.isArchived ?? !1,
          isUnread: e.isUnread ?? !1,
          hasPendingInteraction: e.hasPendingInteraction ?? !1,
          updatedAtMs: BigInt(e.updatedAtMs ?? Date.now()),
          lastMessageActivityAtMs: e.lastMessageActivityAtMs !== void 0 ? BigInt(e.lastMessageActivityAtMs) : void 0,
          managerBcId: e.managerBcId
        }),
        n = [...this.mockCloudBackendState.updateEventSinks];
      for (const i of n) i(t);
      return this.logService.info(`[driver] pushed update event kind=${e.kind} for ${e.bcId} to ${n.length} stream(s)`), n.length > 0;
    }
    mockCloudStatePersistenceResource() {
      return Zr(this.environmentService.userRoamingDataHome, "globalStorage", "smoke-mock-cloud-backend-state.json");
    }
    async persistMockCloudStateForRestart() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("persistMockCloudStateForRestart requires enableSmokeTestDriver to be true");
      const e = {
          composers: this.mockBackgroundComposers,
          loadableOnlyBcIds: [...this.mockCloudBackendState.loadableOnlyBcIds],
          membershipsByManagerBcId: [...this.mockCloudBackendState.membershipsByManagerBcId.entries()],
          conversationSeeds: [...this.mockConversationSeedsByBcId.entries()]
        },
        t = JSON.stringify(e, (n, i) => typeof i == "bigint" ? {
          [yFa]: i.toString()
        } : i);
      await this.fileService.writeFile(this.mockCloudStatePersistenceResource(), Ai.fromString(t)), this.logService.info(`[driver] persisted mock cloud state for restart: ${e.composers.length} composers, ${e.membershipsByManagerBcId.length} manager membership sets`);
    }
    async restorePersistedMockCloudState() {
      let e;
      try {
        e = (await this.fileService.readFile(this.mockCloudStatePersistenceResource())).value.toString();
      } catch {
        return;
      }
      try {
        const t = JSON.parse(e, (n, i) => i !== null && typeof i == "object" && yFa in i ? BigInt(i[yFa]) : i);
        await this.setMockLoadableOnlyBackgroundComposers(t.loadableOnlyBcIds);
        for (const [n, i] of t.membershipsByManagerBcId) await this.setMockWorkersForManager(n, i);
        for (const [n, i] of t.conversationSeeds) await this.setMockConversationData(n, i);
        await this.setMockBackgroundComposers(t.composers), this.logService.info(`[driver] restored persisted mock cloud state: ${t.composers.length} composers`);
      } catch (t) {
        this.logService.error("[driver] failed to restore persisted mock cloud state", t);
      }
    }
    registerMockAgentStoreResolver() {
      this.mockAgentStoreResolverRegistration?.dispose(), this.mockAgentStoreResolverReasserting = !0;
      try {
        this.mockAgentStoreResolverRegistration = this.workbenchCommandRegistry.registerCommand("cursor-agent-exec.resolveAgentStoreScopePaths", (e, t) => t?.agentId !== void 0 ? this.mockAgentStoreScopePathsByAgentId.get(t.agentId) : void 0);
      } finally {
        this.mockAgentStoreResolverReasserting = !1;
      }
    }
    async setMockAgentStoreScopePaths(e, t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockAgentStoreScopePaths requires enableSmokeTestDriver to be true");
      this.mockAgentStoreScopePathsByAgentId.set(e, t), this.mockAgentStoreResolverRegistration === void 0 && (this.registerMockAgentStoreResolver(), this.workbenchCommandRegistry.onDidRegisterCommand(n => {
        n === "cursor-agent-exec.resolveAgentStoreScopePaths" && !this.mockAgentStoreResolverReasserting && (this.logService.info("[driver] re-asserting mock agent-store resolver over a later registration"), this.registerMockAgentStoreResolver());
      })), this.logService.info(`[driver] seeded agent-store scope paths for ${e}: ${t.scopes.map(n => `${n.scope}=${n.path}`).join(", ") || "(none)"}`);
    }
    async setMockConversationData(e, t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockConversationData requires enableSmokeTestDriver to be true");
      this.mockConversationSeedsByBcId.set(e, t), this.logService.info(`[driver] setMockConversationData called for bcId: ${e}, cachedMockClientInstance: ${!!this.cachedMockClientInstance}`), this.getOrCreateMockClient(), this.cachedMockClientInstance.setMockConversationData(e, t);
      let n;
      const i = t,
        r = i.interactionUpdates,
        s = i.streamConversationResponseJson,
        o = i.messages;
      Array.isArray(r) ? n = `fixture: ${r.length} updates` : s !== void 0 ? n = "initialStateFixture" : Array.isArray(o) ? n = `messages: ${o.length}` : n = "unknown format", this.logService.info(`[driver] set mock conversation data for bcId: ${e}, ${n}`);
    }
    async setComposerAutoRun(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setComposerAutoRun requires enableSmokeTestDriver to be true");
      this.composerModesService.setComposerAutoRun(e), this.logService.info(`[driver] set composer auto-run mode: ${e ? "enabled" : "disabled (ask every time)"}`);
    }
    async setComposerSmartModeAutoRun(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setComposerSmartModeAutoRun requires enableSmokeTestDriver to be true");
      this.composerModesService.setComposerSmartModeAutoRun(e), this.logService.info(`[driver] set composer smart auto-run mode: ${e ? "enabled" : "disabled"}`);
    }
    async invalidateTeamSettingsCache() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("invalidateTeamSettingsCache requires enableSmokeTestDriver to be true");
      const e = globalThis.vscode?.cursor;
      e?.invalidateTeamSettingsCache ? (e.invalidateTeamSettingsCache(), this.logService.info("[driver] invalidated team settings cache")) : this.logService.warn("[driver] cursor.invalidateTeamSettingsCache not available");
    }
    async getMetricDistributionValues(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("getMetricDistributionValues requires enableSmokeTestDriver to be true");
      return this.metricsService.getDistributionValuesForSmokeTest?.(e) ?? [];
    }
    async ensureWorkbenchContribution(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("ensureWorkbenchContribution requires enableSmokeTestDriver to be true");
      dEt(e), this.logService.info(`[driver] ensured workbench contribution '${e}'`);
    }
    async ensureWorkbenchContributions(e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("ensureWorkbenchContributions requires enableSmokeTestDriver to be true");
      for (const t of e) dEt(t);
      this.logService.info(`[driver] ensured ${e.length} workbench contributions: ${e.join(", ")}`);
    }
  };
SFa = re([C(0, Mi), C(1, nr), C(2, Ed), C(3, Gn), C(4, $R), C(5, Qs), C(6, D4n), C(7, ic), C(8, Wn), C(9, Hh), C(10, vT), C(11, iE), C(12, ju), C(13, PC), C(14, yp), C(15, kz), C(16, $f), C(17, f4)], SFa), Nd(), jr(), sae(), rl(), Hsr(), kd(), wi(), Ty(), BN(), e9(), eh(), DA(), Tp(), wz(), N_(), M8();
var kFa = class extends SFa {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
    super(t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w), this.helper = e;
  }
  exitApplication() {
    return this.helper.exitApplication();
  }
};
kFa = re([C(1, Mi), C(2, nr), C(3, Ed), C(4, Gn), C(5, $R), C(6, Qs), C(7, D4n), C(8, ic), C(9, Wn), C(10, Hh), C(11, vT), C(12, iE), C(13, ju), C(14, PC), C(15, yp), C(16, kz), C(17, $f), C(18, f4)], kFa);
function PYk(e, t) {
  Object.assign(rn, {
    driver: e.createInstance(kFa, t)
  });
}
ro(), Ul(), M1(), tg(), Ar(), ms(), Ux(), yu(), rl(), Na(), I(), aO(nRr, "tray"), I(), Ct(), gn(), we(), Mn(), nt(), Na(), m9(), wo(), Ks(), py(), I(), nt();
var C$m = Zu("trayMenuContentProvider");
I();
var Hei = {
  pollIntervalMs: {
    min: 5e3,
    max: 36e5
  },
  engagementThrottleMs: {
    min: 1e3,
    max: 6e4
  },
  menuCap: {
    min: 1,
    max: 100
  }
};
function Wei(e, t, n) {
  return Number.isFinite(e) ? Math.min(n, Math.max(t, Math.trunc(e))) : n;
}
function LYk(e) {
  const t = Hei.pollIntervalMs;
  return {
    ...e,
    activeIntervalMs: Wei(e.activeIntervalMs, t.min, t.max),
    idleIntervalMs: Wei(e.idleIntervalMs, t.min, t.max),
    emptyIntervalMs: Wei(e.emptyIntervalMs, t.min, t.max),
    engagementThrottleMs: Wei(e.engagementThrottleMs, Hei.engagementThrottleMs.min, Hei.engagementThrottleMs.max),
    menuCap: Wei(e.menuCap, Hei.menuCap.min, Hei.menuCap.max)
  };
}
function NYk(e, t) {
  const n = e.flatMap(i => {
    if (!i.name || i.composerId.startsWith("task-") || i.createdFromBackgroundAgent?.bcId || i.subagentInfo || i.isBestOfNSubcomposer || i.isArchived) return [];
    const r = i.hasUnreadMessages === !0 || t(i.composerId);
    return [{
      item: {
        composerId: i.composerId,
        name: i.name,
        source: "local",
        agentUpdatedAt: i.lastUpdatedAt ?? i.createdAt ?? 0,
        statusIcon: r ? "unread" : "seen",
        hasNotification: r
      },
      recency: i.lastUpdatedAt ?? i.createdAt ?? 0
    }];
  });
  return n.sort((i, r) => Number(r.item.hasNotification) - Number(i.item.hasNotification) || r.recency - i.recency), {
    items: n.map(i => i.item),
    notificationCandidates: n.map(i => ({
      composerId: i.item.composerId,
      hasNotification: i.item.hasNotification,
      agentUpdatedAt: i.recency
    }))
  };
}
function OYk(e, t, n = Date.now()) {
  const i = new Set(t.map(r => r.composerId));
  for (const r of e.keys()) i.has(r) || e.delete(r);
  return t.map(r => {
    const s = e.get(r.composerId),
      o = s && !s.hasNotification && r.hasNotification && r.agentUpdatedAt < s.agentUpdatedAt ? !1 : r.hasNotification,
      a = s?.hasNotification === o ? s.notificationRevision : s ? Math.max(n, r.agentUpdatedAt, s.notificationRevision + 1) : r.agentUpdatedAt;
    return e.set(r.composerId, {
      hasNotification: o,
      notificationRevision: a,
      agentUpdatedAt: o ? Math.max(r.agentUpdatedAt, s?.agentUpdatedAt ?? 0) : r.agentUpdatedAt
    }), {
      ...r,
      hasNotification: o,
      notificationRevision: a
    };
  });
}
var T$m = Zu("trayMenuContributionService"),
  wFa = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.trayService = e, this.contentProvider = t, this.experimentService = n, this.reactiveStorageService = i, this.cursorAuthenticationService = r, this.userDataProfileService = s, this._onDidChangeContribution = this._register(new be()), this.onDidChangeContribution = this._onDidChangeContribution.event, this.notificationObservations = new Map(), this.lastContributionRevision = 0, this.contributionPushQueue = new Lyi(), this.registerContributionListeners();
    }
    pushContribution(e) {
      return this.contributionPushQueue.queue(async () => {
        await this.trayService.updateSnapshot(e, await this.createContribution());
      });
    }
    async createContribution() {
      const e = Date.now(),
        t = this.userDataProfileService.currentProfile,
        n = await this.contentProvider.createContent({
          profileId: t.id,
          now: e
        }),
        i = Math.max(e, this.lastContributionRevision + 1);
      this.lastContributionRevision = i;
      const {
          enableMainProcessCloudRefresh: r,
          ...s
        } = this.experimentService.getDynamicConfig("tray_refresh_config", {
          disableExposureLog: !0
        }),
        o = LYk(s),
        a = OYk(this.notificationObservations, n.notificationCandidates);
      return {
        producerId: n.producerId,
        revision: i,
        authenticationIdentity: (() => {
          const c = this.cursorAuthenticationService.getCurrentAuthId();
          return typeof c == "string" && c.length > 0 ? c : void 0;
        })(),
        profileId: t.id,
        profileName: t.name,
        cloudDiscoveryScopes: n.cloudDiscoveryScopes,
        allowUnprojectedAdditions: n.allowUnprojectedAdditions,
        newComposerActionLabel: lP_(this.experimentService.checkFeatureGate("custom_agents_enabled", {
          disableExposureLog: !0
        })),
        sections: n.sections,
        notificationStates: a,
        mainProcessCloudRefreshEnabled: r,
        systemNotificationsEnabled: this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1,
        refresh: o
      };
    }
    registerContributionListeners() {
      const e = () => this._onDidChangeContribution.fire();
      this._register(this.contentProvider.onDidChangeContent(e)), this._register(ik.onDidChangeTotalBadgeCount(e)), this._register(this.experimentService.onDidChangeGates(e)), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled],
        onChange: e
      })), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(e)), this._register(this.userDataProfileService.onDidChangeCurrentProfile(e));
    }
  };
wFa = re([C(0, nRr), C(1, C$m), C(2, zr), C(3, Co), C(4, Xs), C(5, Z_)], wFa), un(T$m, wFa, 1, 1), ea(), WR(), N_(), wz(), kZ(), wo();
function FYk(e, t) {
  const n = !!(t.filesToDiff && t.filesToDiff.length === 2),
    i = !!(t.filesToMerge && t.filesToMerge.length === 4),
    r = t.filesToOpenOrCreate?.length ?? 0;
  return e && !n && !i && r >= 1;
}
function BYk(e) {
  if (e) return {
    startLineNumber: e.startLineNumber,
    startColumn: e.startColumn,
    endLineNumber: e.endLineNumber ?? e.startLineNumber,
    endColumn: e.endColumn ?? e.startColumn
  };
}
function UYk(e) {
  const t = [];
  for (const n of e.filesToOpenOrCreate ?? []) n.fileUri && t.push({
    fileUri: Ae.revive(n.fileUri),
    selection: BYk(n.options?.selection),
    ...(n.exists === !1 ? {
      missingFile: !0
    } : {})
  });
  return t;
}