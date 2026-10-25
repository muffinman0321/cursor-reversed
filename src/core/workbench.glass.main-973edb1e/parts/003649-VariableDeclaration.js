var Rnu = "$smokeBigint",
  Pnu = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
      this.fileService = t, this.environmentService = e, this.lifecycleService = n, this.logService = i, this.composerChatService = r, this.composerDataService = s, this.mockAgentStreamService = o, this.codeEditorService = a, this.commandService = l, this.composerService = c, this.backgroundComposerService = u, this.backgroundComposerDataService = d, this.aiService = h, this.composerModesService = p, this.metricsService = f, this.cloudAgentRepositoryService = g, this.agentRepositoryService = _, this.workbenchCommandRegistry = b, this.mockIdToKind = new Map(), this.mockIdToComposerId = new Map(), this.mockBackgroundComposers = [], this.mockCloudBackendState = V9b(), this.mockAgentStoreScopePathsByAgentId = new Map(), this.mockAgentStoreResolverReasserting = !1, this.mockConversationSeedsByBcId = new Map(), this.installE2ECommandCompletionHook(), this.setupAIServiceMocking(), this.environmentService.enableSmokeTestDriver && this.restorePersistedMockCloudState();
    }
    installE2ECommandCompletionHook() {
      this.environmentService.enableSmokeTestDriver && (Ut.__e2eCommandSeqById || (Ut.__e2eCommandSeqById = Object.create(null)));
    }
    getOrCreateMockClient() {
      return (!this.cachedMockClient || !this.cachedMockClientInstance) && (this.logService.info("[driver] Creating new MockBackgroundComposerClient"), this.cachedMockClientInstance = new KNI(this.mockBackgroundComposers, this.mockCloudBackendState), this.cachedMockClient = this.cachedMockClientInstance.getClientSync()), this.cachedMockClient;
    }
    setupAIServiceMocking() {
      if (!this.environmentService.enableSmokeTestDriver) return;
      this.aiService.backgroundComposerServerBackendClient.get = async () => (this.logService.info(`[driver] backgroundComposerServerBackendClient.get called, cachedMockClient: ${!!this.cachedMockClient}`), this.getOrCreateMockClient());
      const t = this.aiService.backgroundComposerSyncBackendClient;
      t && Object.defineProperty(t, "client", {
        configurable: !0,
        get: () => this.getOrCreateMockClient(),
        set: () => {}
      });
    }
    async getLogs() {
      return HNI(this.fileService, this.environmentService);
    }
    async whenWorkbenchRestored() {
      this.logService.info("[driver] Waiting for restored lifecycle phase..."), await this.lifecycleService.when(3), this.logService.info("[driver] Restored lifecycle phase reached. Waiting for contributions..."), await Ui.as(gf.Workbench).whenRestored, this.logService.info("[driver] Workbench contributions created.");
    }
    async setValue(t, e) {
      const n = Ut.document.querySelector(t);
      if (!n) return Promise.reject(new Error(`Element not found: ${t}`));
      const i = n;
      i.value = e;
      const r = new Event("input", {
        bubbles: !0,
        cancelable: !0
      });
      i.dispatchEvent(r);
    }
    async isActiveElement(t) {
      if (Ut.document.querySelector(t) !== Ut.document.activeElement) {
        const n = [];
        let i = Ut.document.activeElement;
        for (; i;) {
          const r = i.tagName,
            s = i.id ? `#${i.id}` : "",
            o = xm(i.className.split(/\s+/g).map(a => a.trim())).map(a => `.${a}`).join("");
          n.unshift(`${r}${s}${o}`), i = i.parentElement;
        }
        throw new Error(`Active element not found. Current active element is '${n.join(" > ")}'. Looking for ${t}`);
      }
      return !0;
    }
    async getElements(t, e) {
      const n = Ut.document.querySelectorAll(t),
        i = [];
      for (let r = 0; r < n.length; r++) {
        const s = n.item(r);
        i.push(this.serializeElement(s, e));
      }
      return i;
    }
    serializeElement(t, e) {
      const n = Object.create(null);
      for (let o = 0; o < t.attributes.length; o++) {
        const a = t.attributes.item(o);
        a && (n[a.name] = a.value);
      }
      const i = [];
      if (e) for (let o = 0; o < t.children.length; o++) {
        const a = t.children.item(o);
        a && i.push(this.serializeElement(a, !0));
      }
      const {
        left: r,
        top: s
      } = f7t(t);
      return {
        tagName: t.tagName,
        className: t.className,
        textContent: t.textContent || "",
        attributes: n,
        children: i,
        left: r,
        top: s
      };
    }
    async getElementXY(t, e, n) {
      const i = typeof e == "number" && typeof n == "number" ? {
        x: e,
        y: n
      } : void 0;
      return this._getElementXY(t, i);
    }
    async typeInEditor(t, e) {
      const n = Ut.document.querySelector(t);
      if (!n) throw new Error(`Editor not found: ${t}`);
      if (FXd(n)) {
        const i = n.editContext;
        if (!i) throw new Error(`Edit context not found: ${t}`);
        const r = i.selectionStart,
          s = i.selectionEnd,
          o = new TextUpdateEvent("textupdate", {
            updateRangeStart: r,
            updateRangeEnd: s,
            text: e,
            selectionStart: r + e.length,
            selectionEnd: r + e.length,
            compositionStart: 0,
            compositionEnd: 0
          });
        i.dispatchEvent(o);
      } else if (ant(n)) {
        const i = n.selectionStart,
          r = i + e.length,
          s = n.value,
          o = s.substr(0, i) + e + s.substr(i);
        n.value = o, n.setSelectionRange(r, r);
        const a = new Event("input", {
          bubbles: !0,
          cancelable: !0
        });
        n.dispatchEvent(a);
      }
    }
    async getEditorSelection(t) {
      const e = Ut.document.querySelector(t);
      if (!e) throw new Error(`Editor not found: ${t}`);
      if (FXd(e)) {
        const n = e.editContext;
        if (!n) throw new Error(`Edit context not found: ${t}`);
        return {
          selectionStart: n.selectionStart,
          selectionEnd: n.selectionEnd
        };
      } else {
        if (ant(e)) return {
          selectionStart: e.selectionStart,
          selectionEnd: e.selectionEnd
        };
        throw new Error(`Unknown type of element: ${t}`);
      }
    }
    async getEditorLineSelection(t) {
      const n = this.codeEditorService.listCodeEditors().find(r => {
        const s = r.getModel();
        if (!s) return !1;
        const o = s.uri;
        return o && o.path && o.path.endsWith(t);
      });
      if (!n) return null;
      const i = n.getSelection();
      return i ? {
        startLineNumber: i.startLineNumber,
        endLineNumber: i.endLineNumber
      } : null;
    }
    async getTerminalBuffer(t) {
      const e = Ut.document.querySelector(t);
      if (!e) throw new Error(`Terminal not found: ${t}`);
      const n = e.xterm;
      if (!n) throw new Error(`Xterm not found: ${t}`);
      const i = [];
      for (let r = 0; r < n.buffer.active.length; r++) i.push(n.buffer.active.getLine(r).translateToString(!0));
      return i;
    }
    async writeInTerminal(t, e) {
      const n = Ut.document.querySelector(t);
      if (!n) throw new Error(`Element not found: ${t}`);
      const i = n.xterm;
      if (!i) throw new Error(`Xterm not found: ${t}`);
      i.input(e);
    }
    getLocaleInfo() {
      return Promise.resolve({
        language: oM,
        locale: mMo
      });
    }
    getLocalizedStrings() {
      return Promise.resolve({
        open: xnu.open,
        close: xnu.close,
        find: xnu.find
      });
    }
    async _getElementXY(t, e) {
      const n = Ut.document.querySelector(t);
      if (!n) return Promise.reject(new Error(`Element not found: ${t}`));
      const {
          left: i,
          top: r
        } = f7t(n),
        {
          width: s,
          height: o
        } = ehe(n);
      let a, l;
      return e ? (a = i + e.x, l = r + e.y) : (a = i + s / 2, l = r + o / 2), a = Math.round(a), l = Math.round(l), {
        x: a,
        y: l
      };
    }
    async exitApplication() {}
    async createMockComposer(t, e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("createMockComposer requires enableSmokeTestDriver to be true");
      const n = this.composerDataService.getHandleIfLoaded(t);
      (n ? this.composerDataService.getComposerData(n) : void 0)?.status === "none" && (await this.composerService.resetComposer(t));
      const s = (n ? this.composerDataService.getComposerData(n) : void 0)?.isNAL === !0;
      e !== void 0 && n && this.composerDataService.updateComposerData(n, {
        createdFromBackgroundAgent: {
          bcId: e,
          shouldStreamMessages: !0
        }
      });
      let o;
      return s ? (o = this.mockAgentStreamService.createMock(t), this.mockIdToKind.set(o, "agent"), this.mockIdToComposerId.set(o, t), this.logService.info(`[driver] created agent mock ${o} for NAL composer ${t}`)) : (o = await this.composerChatService.createMockComposer(t), this.mockIdToKind.set(o, "chat"), this.mockIdToComposerId.set(o, t), this.logService.info(`[driver] created chat mock ${o} for non-NAL composer ${t}`)), o;
    }
    async createMockAgentComposer(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("createMockAgentComposer requires enableSmokeTestDriver to be true");
      await this.waitForAgentWorkspaceProvider(t, n => n.get(Vbe).waitForProviderRegistration());
      const e = this.mockAgentStreamService.createMock(t);
      return this.mockIdToKind.set(e, "agent"), this.mockIdToComposerId.set(e, t), this.logService.info(`[driver] created agent mock ${e} for migratory composer ${t}`), e;
    }
    async waitForAgentHostWorkspace(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("waitForAgentHostWorkspace requires enableSmokeTestDriver to be true");
      await this.waitForAgentWorkspaceProvider(t, e => e.get(AV).waitForProviderRegistration());
    }
    async waitForAgentWorkspaceProvider(t, e) {
      const n = this.agentRepositoryService.getAgent(t);
      if (n === void 0) throw new Error(`Cannot resolve agent workspace for mock composer ${t}`);
      try {
        await (await n.workspaceFactory.load(Oc.Unknown)).instantiationService.invokeFunction(e);
      } finally {
        n.dispose();
      }
    }
    async pushMockEvent(t, e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("pushMockEvent requires enableSmokeTestDriver to be true");
      const n = this.mockIdToKind.get(t);
      if (n === void 0) throw new Error(`Unknown mock ${t} - was it created via createMockComposer?`);
      n === "agent" ? this.mockAgentStreamService.pushEvent(t, e) : await this.composerChatService.pushMockEvent(t, e);
    }
    async pushMockEvents(t, e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("pushMockEvents requires enableSmokeTestDriver to be true");
      for (const n of e) await this.pushMockEvent(t, n);
    }
    async pushMockEventsAndComplete(t, e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("pushMockEventsAndComplete requires enableSmokeTestDriver to be true");
      for (const n of e) await this.pushMockEvent(t, n);
      await this.completeMockComposer(t);
    }
    async completeMockComposer(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("completeMockComposer requires enableSmokeTestDriver to be true");
      const e = this.mockIdToKind.get(t);
      if (e === void 0) throw new Error(`Unknown mock ${t} - was it created via createMockComposer?`);
      e === "agent" ? this.mockAgentStreamService.completeMock(t) : await this.composerChatService.completeMockComposer(t);
    }
    async disposeMockComposer(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("disposeMockComposer requires enableSmokeTestDriver to be true");
      const e = this.mockIdToKind.get(t);
      if (e === void 0) {
        this.logService.warn(`[driver] disposeMockComposer called for unknown mock ${t}`);
        return;
      }
      const n = this.mockIdToComposerId.get(t);
      if (n !== void 0) {
        const i = this.composerDataService.getHandleIfLoaded(n);
        i?.data.conversationActionManager && i.data.conversationActionManager.abort("mock_abort");
      }
      e === "agent" ? this.mockAgentStreamService.disposeMock(t) : await this.composerChatService.disposeMockComposer(t), this.mockIdToKind.delete(t), this.mockIdToComposerId.delete(t);
    }
    async abortMockComposer(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("abortMockComposer requires enableSmokeTestDriver to be true");
      const e = this.mockIdToComposerId.get(t);
      if (e === void 0) throw new Error(`[driver] abortMockComposer called for unknown mock ${t} (missing composerId mapping)`);
      const n = this.composerDataService.getHandleIfLoaded(e);
      if (n === void 0) throw new Error(`[driver] abortMockComposer could not find loaded composer handle for mock ${t} (composerId=${e})`);
      this.composerDataService.getComposerData(n)?.conversationActionManager?.abort("smoke_test_driver_abort_mock"), this.composerService.cancelChat(e), await this.disposeMockComposer(t);
    }
    async executeCommand(t, ...e) {
      return this.logService.info(`[driver] executing command: ${t} with args:`, e), await this.commandService.executeCommand(t, ...e);
    }
    async setMockBackgroundComposers(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockBackgroundComposers requires enableSmokeTestDriver to be true");
      this.mockBackgroundComposers = t, this.cachedMockClient = void 0, this.cachedMockClientInstance = void 0, this.logService.info(`[driver] set mock background composers: ${t.length} composers`), this.injectMockBackgroundComposersIntoUi();
    }
    injectMockBackgroundComposersIntoUi() {
      const t = this.mockBackgroundComposers.filter(n => !this.mockCloudBackendState.loadableOnlyBcIds.has(n.bcId)),
        e = t.map(n => ({
          bcId: n.bcId,
          name: n.name || "",
          branchName: n.branchName || "",
          createdAt: Number(n.createdAtMs) || Date.now(),
          updatedAt: Number(n.updatedAtMs) || Date.now(),
          status: n.status ?? Io.RUNNING,
          isLoaded: !0,
          isArchived: !1,
          isUnread: !1,
          isOwnedByDifferentTeamMember: !1,
          hasStartedVm: !0,
          workspaceRootPath: "",
          warmedCommit: void 0
        }));
      this.backgroundComposerDataService.setData("backgroundComposers", e), this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0), this.environmentService.isGlass && this.cloudAgentRepositoryService.setMockCloudAgentsForTesting(t), this.logService.info(`[driver] populated backgroundComposerDataService with ${e.length} composers`);
    }
    async setMockWorkersForManager(t, e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockWorkersForManager requires enableSmokeTestDriver to be true");
      this.mockCloudBackendState.membershipsByManagerBcId.set(t, e.map(n => ({
        ...n
      }))), this.logService.info(`[driver] set mock workers for manager ${t}: ${e.length} memberships`);
    }
    async patchMockBackgroundComposer(t, e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("patchMockBackgroundComposer requires enableSmokeTestDriver to be true");
      const n = this.mockBackgroundComposers.find(i => i.bcId === t);
      if (!n) throw new Error(`patchMockBackgroundComposer: unknown bcId ${t}`);
      Object.assign(n, e), this.logService.info(`[driver] patched mock background composer ${t}: ${Object.keys(e).join(", ")}`), this.injectMockBackgroundComposersIntoUi();
    }
    async setMockLoadableOnlyBackgroundComposers(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockLoadableOnlyBackgroundComposers requires enableSmokeTestDriver to be true");
      this.mockCloudBackendState.loadableOnlyBcIds.clear();
      for (const e of t) this.mockCloudBackendState.loadableOnlyBcIds.add(e);
      this.logService.info(`[driver] set loadable-only mock composers: ${t.join(", ") || "(none)"}`);
    }
    async setMockCloudWorkspaceFiles(t, e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockCloudWorkspaceFiles requires enableSmokeTestDriver to be true");
      this.mockCloudBackendState.workspaceFilesByBcId.set(t, [...e]), this.logService.info(`[driver] set mock cloud workspace files for ${t}: ${e.length} paths`);
    }
    async holdNextMockWorkersForManager() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("holdNextMockWorkersForManager requires enableSmokeTestDriver to be true");
      this.mockCloudBackendState.membershipHoldArmed = !0, this.logService.info("[driver] armed one-shot hold for next listWorkersForManager call");
    }
    async waitForHeldMockWorkersForManager() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("waitForHeldMockWorkersForManager requires enableSmokeTestDriver to be true");
      const t = this.mockCloudBackendState;
      if (!(t.parkedMembershipReleases.length > 0)) {
        if (!t.membershipHoldArmed) throw new Error("waitForHeldMockWorkersForManager: no hold armed and no call parked");
        this.logService.info("[driver] waiting for a listWorkersForManager call to park under the armed hold"), await new Promise(e => t.membershipParkWaiters.push(e)), this.logService.info("[driver] a listWorkersForManager call parked under the hold");
      }
    }
    async releaseMockWorkersForManagerHold() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("releaseMockWorkersForManagerHold requires enableSmokeTestDriver to be true");
      const t = this.mockCloudBackendState;
      t.parkedMembershipReleases.length === 0 && t.membershipHoldArmed && (this.logService.info("[driver] release requested before any call parked; waiting for the held call"), await new Promise(n => t.membershipParkWaiters.push(n)));
      const e = t.parkedMembershipReleases.splice(0);
      for (const n of e) n();
      this.logService.info(`[driver] released ${e.length} parked listWorkersForManager call(s)`);
    }
    async pushMockBackgroundComposerUpdateEvent(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("pushMockBackgroundComposerUpdateEvent requires enableSmokeTestDriver to be true");
      const e = new XJr({
          bcId: t.bcId,
          kind: t.kind,
          workflowStatus: t.workflowStatus,
          isArchived: t.isArchived ?? !1,
          isUnread: t.isUnread ?? !1,
          hasPendingInteraction: t.hasPendingInteraction ?? !1,
          updatedAtMs: BigInt(t.updatedAtMs ?? Date.now()),
          lastMessageActivityAtMs: t.lastMessageActivityAtMs !== void 0 ? BigInt(t.lastMessageActivityAtMs) : void 0,
          managerBcId: t.managerBcId
        }),
        n = [...this.mockCloudBackendState.updateEventSinks];
      for (const i of n) i(e);
      return this.logService.info(`[driver] pushed update event kind=${t.kind} for ${t.bcId} to ${n.length} stream(s)`), n.length > 0;
    }
    mockCloudStatePersistenceResource() {
      return js(this.environmentService.userRoamingDataHome, "globalStorage", "smoke-mock-cloud-backend-state.json");
    }
    async persistMockCloudStateForRestart() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("persistMockCloudStateForRestart requires enableSmokeTestDriver to be true");
      const t = {
          composers: this.mockBackgroundComposers,
          loadableOnlyBcIds: [...this.mockCloudBackendState.loadableOnlyBcIds],
          membershipsByManagerBcId: [...this.mockCloudBackendState.membershipsByManagerBcId.entries()],
          conversationSeeds: [...this.mockConversationSeedsByBcId.entries()]
        },
        e = JSON.stringify(t, (n, i) => typeof i == "bigint" ? {
          [Rnu]: i.toString()
        } : i);
      await this.fileService.writeFile(this.mockCloudStatePersistenceResource(), Ar.fromString(e)), this.logService.info(`[driver] persisted mock cloud state for restart: ${t.composers.length} composers, ${t.membershipsByManagerBcId.length} manager membership sets`);
    }
    async restorePersistedMockCloudState() {
      let t;
      try {
        t = (await this.fileService.readFile(this.mockCloudStatePersistenceResource())).value.toString();
      } catch {
        return;
      }
      try {
        const e = JSON.parse(t, (n, i) => i !== null && typeof i == "object" && Rnu in i ? BigInt(i[Rnu]) : i);
        await this.setMockLoadableOnlyBackgroundComposers(e.loadableOnlyBcIds);
        for (const [n, i] of e.membershipsByManagerBcId) await this.setMockWorkersForManager(n, i);
        for (const [n, i] of e.conversationSeeds) await this.setMockConversationData(n, i);
        await this.setMockBackgroundComposers(e.composers), this.logService.info(`[driver] restored persisted mock cloud state: ${e.composers.length} composers`);
      } catch (e) {
        this.logService.error("[driver] failed to restore persisted mock cloud state", e);
      }
    }
    registerMockAgentStoreResolver() {
      this.mockAgentStoreResolverRegistration?.dispose(), this.mockAgentStoreResolverReasserting = !0;
      try {
        this.mockAgentStoreResolverRegistration = this.workbenchCommandRegistry.registerCommand("cursor-agent-exec.resolveAgentStoreScopePaths", (t, e) => e?.agentId !== void 0 ? this.mockAgentStoreScopePathsByAgentId.get(e.agentId) : void 0);
      } finally {
        this.mockAgentStoreResolverReasserting = !1;
      }
    }
    async setMockAgentStoreScopePaths(t, e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockAgentStoreScopePaths requires enableSmokeTestDriver to be true");
      this.mockAgentStoreScopePathsByAgentId.set(t, e), this.mockAgentStoreResolverRegistration === void 0 && (this.registerMockAgentStoreResolver(), this.workbenchCommandRegistry.onDidRegisterCommand(n => {
        n === "cursor-agent-exec.resolveAgentStoreScopePaths" && !this.mockAgentStoreResolverReasserting && (this.logService.info("[driver] re-asserting mock agent-store resolver over a later registration"), this.registerMockAgentStoreResolver());
      })), this.logService.info(`[driver] seeded agent-store scope paths for ${t}: ${e.scopes.map(n => `${n.scope}=${n.path}`).join(", ") || "(none)"}`);
    }
    async setMockConversationData(t, e) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setMockConversationData requires enableSmokeTestDriver to be true");
      this.mockConversationSeedsByBcId.set(t, e), this.logService.info(`[driver] setMockConversationData called for bcId: ${t}, cachedMockClientInstance: ${!!this.cachedMockClientInstance}`), this.getOrCreateMockClient(), this.cachedMockClientInstance.setMockConversationData(t, e);
      let n;
      const i = e,
        r = i.interactionUpdates,
        s = i.streamConversationResponseJson,
        o = i.messages;
      Array.isArray(r) ? n = `fixture: ${r.length} updates` : s !== void 0 ? n = "initialStateFixture" : Array.isArray(o) ? n = `messages: ${o.length}` : n = "unknown format", this.logService.info(`[driver] set mock conversation data for bcId: ${t}, ${n}`);
    }
    async setComposerAutoRun(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setComposerAutoRun requires enableSmokeTestDriver to be true");
      this.composerModesService.setComposerAutoRun(t), this.logService.info(`[driver] set composer auto-run mode: ${t ? "enabled" : "disabled (ask every time)"}`);
    }
    async setComposerSmartModeAutoRun(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("setComposerSmartModeAutoRun requires enableSmokeTestDriver to be true");
      this.composerModesService.setComposerSmartModeAutoRun(t), this.logService.info(`[driver] set composer smart auto-run mode: ${t ? "enabled" : "disabled"}`);
    }
    async invalidateTeamSettingsCache() {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("invalidateTeamSettingsCache requires enableSmokeTestDriver to be true");
      const t = globalThis.vscode?.cursor;
      t?.invalidateTeamSettingsCache ? (t.invalidateTeamSettingsCache(), this.logService.info("[driver] invalidated team settings cache")) : this.logService.warn("[driver] cursor.invalidateTeamSettingsCache not available");
    }
    async getMetricDistributionValues(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("getMetricDistributionValues requires enableSmokeTestDriver to be true");
      return this.metricsService.getDistributionValuesForSmokeTest?.(t) ?? [];
    }
    async ensureWorkbenchContribution(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("ensureWorkbenchContribution requires enableSmokeTestDriver to be true");
      f9t(t), this.logService.info(`[driver] ensured workbench contribution '${t}'`);
    }
    async ensureWorkbenchContributions(t) {
      if (!this.environmentService.enableSmokeTestDriver) throw new Error("ensureWorkbenchContributions requires enableSmokeTestDriver to be true");
      for (const e of t) f9t(e);
      this.logService.info(`[driver] ensured ${t.length} workbench contributions: ${t.join(", ")}`);
    }
  };
Pnu = Ae([F(0, Vr), F(1, cs), F(2, Cp), F(3, Ni), F(4, L0), F(5, no), F(6, A2i), F(7, Xu), F(8, sr), F(9, ep), F(10, XS), F(11, RA), F(12, Ql), F(13, hk), F(14, Mh), F(15, BC), F(16, oa), F(17, yV)], Pnu), jp(), ao(), xV(), Hl(), qps(), lf(), ds(), g1(), mI(), jB(), jc(), ME(), rp(), vT(), ul(), yX();
var Mnu = class extends Pnu {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
    super(e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y), this.helper = t;
  }
  exitApplication() {
    return this.helper.exitApplication();
  }
};
Mnu = Ae([F(1, Vr), F(2, cs), F(3, Cp), F(4, Ni), F(5, L0), F(6, no), F(7, A2i), F(8, Xu), F(9, sr), F(10, ep), F(11, XS), F(12, RA), F(13, Ql), F(14, hk), F(15, Mh), F(16, BC), F(17, oa), F(18, yV)], Mnu);
function YNI(t, e) {
  Object.assign(Ut, {
    driver: t.createInstance(Mnu, e)
  });
}
Ns(), bd(), fL(), FT(), na(), sa(), r5(), f1(), Hl(), Ja(), E(), nNv(), f9(E9i, "tray"), E(), qt(), Xn(), Ve(), Un(), kt(), Ja(), zx(), Rs(), bs(), Rw(), E(), kt();
var iZi = gl("trayMenuContentProvider");
E();
var rZi = {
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
function sZi(t, e, n) {
  return Number.isFinite(t) ? Math.min(n, Math.max(e, Math.trunc(t))) : n;
}
function XNI(t) {
  const e = rZi.pollIntervalMs;
  return {
    ...t,
    activeIntervalMs: sZi(t.activeIntervalMs, e.min, e.max),
    idleIntervalMs: sZi(t.idleIntervalMs, e.min, e.max),
    emptyIntervalMs: sZi(t.emptyIntervalMs, e.min, e.max),
    engagementThrottleMs: sZi(t.engagementThrottleMs, rZi.engagementThrottleMs.min, rZi.engagementThrottleMs.max),
    menuCap: sZi(t.menuCap, rZi.menuCap.min, rZi.menuCap.max)
  };
}
function QNI(t) {
  return t.isAutomationRun ? !1 : t.hasCapabilityNotification || t.hasUnreadMessages && !t.isRunning;
}
function ZNI(t) {
  return t.source !== "draft" && !t.isArchived && t.name.trim().length > 0;
}
function JNI(t, e) {
  const n = t.flatMap(i => {
    if (!i.name || i.composerId.startsWith("task-") || i.createdFromBackgroundAgent?.bcId || i.subagentInfo || i.isBestOfNSubcomposer || i.isArchived) return [];
    const r = i.hasUnreadMessages === !0 || e(i.composerId);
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
function eLI(t, e, n = Date.now()) {
  const i = new Set(e.map(r => r.composerId));
  for (const r of t.keys()) i.has(r) || t.delete(r);
  return e.map(r => {
    const s = t.get(r.composerId),
      o = s && !s.hasNotification && r.hasNotification && r.agentUpdatedAt < s.agentUpdatedAt ? !1 : r.hasNotification,
      a = s?.hasNotification === o ? s.notificationRevision : s ? Math.max(n, r.agentUpdatedAt, s.notificationRevision + 1) : r.agentUpdatedAt;
    return t.set(r.composerId, {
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
var K9b = gl("trayMenuContributionService"),
  Dnu = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.trayService = t, this.contentProvider = e, this.experimentService = n, this.reactiveStorageService = i, this.cursorAuthenticationService = r, this.userDataProfileService = s, this._onDidChangeContribution = this._register(new Ze()), this.onDidChangeContribution = this._onDidChangeContribution.event, this.notificationObservations = new Map(), this.lastContributionRevision = 0, this.contributionPushQueue = new yyr(), this.registerContributionListeners();
    }
    pushContribution(t) {
      return this.contributionPushQueue.queue(async () => {
        await this.trayService.updateSnapshot(t, await this.createContribution());
      });
    }
    async createContribution() {
      const t = Date.now(),
        e = this.userDataProfileService.currentProfile,
        n = await this.contentProvider.createContent({
          profileId: e.id,
          now: t
        }),
        i = Math.max(t, this.lastContributionRevision + 1);
      this.lastContributionRevision = i;
      const {
          enableMainProcessCloudRefresh: r,
          ...s
        } = this.experimentService.getDynamicConfig("tray_refresh_config", {
          disableExposureLog: !0
        }),
        o = XNI(s),
        a = eLI(this.notificationObservations, n.notificationCandidates);
      return {
        producerId: n.producerId,
        revision: i,
        authenticationIdentity: (() => {
          const l = this.cursorAuthenticationService.getCurrentAuthId();
          return typeof l == "string" && l.length > 0 ? l : void 0;
        })(),
        profileId: e.id,
        profileName: e.name,
        cloudDiscoveryScopes: n.cloudDiscoveryScopes,
        allowUnprojectedAdditions: n.allowUnprojectedAdditions,
        newComposerActionLabel: Pr0(this.experimentService.checkFeatureGate("custom_agents_enabled", {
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
      const t = () => this._onDidChangeContribution.fire();
      this._register(this.contentProvider.onDidChangeContent(t)), this._register(cw.onDidChangeTotalBadgeCount(t)), this._register(this.experimentService.onDidChangeGates(t)), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled],
        onChange: t
      })), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(t)), this._register(this.userDataProfileService.onDidChangeCurrentProfile(t));
    }
  };
Dnu = Ae([F(0, E9i), F(1, iZi), F(2, Pr), F(3, ia), F(4, ts), F(5, O0)], Dnu), Cn(K9b, Dnu, 1, 1), Ss(), OE(), fdt(), ul(), vT(), MO(), Rs();
function Y9b(t, e) {
  const n = !!(e.filesToDiff && e.filesToDiff.length === 2),
    i = !!(e.filesToMerge && e.filesToMerge.length === 4),
    r = e.filesToOpenOrCreate?.length ?? 0;
  return t && !n && !i && r >= 1;
}
function tLI(t) {
  if (t) return {
    startLineNumber: t.startLineNumber,
    startColumn: t.startColumn,
    endLineNumber: t.endLineNumber ?? t.startLineNumber,
    endColumn: t.endColumn ?? t.startColumn
  };
}
function X9b(t) {
  const e = [];
  for (const n of t.filesToOpenOrCreate ?? []) n.fileUri && e.push({
    fileUri: st.revive(n.fileUri),
    selection: tLI(n.options?.selection),
    ...(n.exists === !1 ? {
      missingFile: !0
    } : {})
  });
  return e;
}