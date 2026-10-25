var qz_ = W({
    "terminalReconnection.js"() {
      "use strict";

      I();
    }
  }),
  bHe,
  Dz,
  Ldr,
  nZt = W({
    "terminalService.js"() {
      "use strict";

      I(), eF(), cw(), ro(), gn(), dw(), Ct(), we(), hi(), Sx(), qn(), Ar(), Qt(), ut(), wi(), Sn(), dn(), jc(), nt(), ao(), tr(), ap(), AXt(), Tw(), b8n(), oc(), hh(), yC(), us(), di(), Id(), F$e(), Tu(), zEe(), Gc(), $i(), jr(), mc(), Nd(), Mp(), iHe(), Op(), UR(), fT(), jI(), xip(), rg(), wB(), G8n(), sz_(), vHe(), t7n(), Gz_(), qz_(), $Et(), cUo(), bHe = 6, Dz = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L) {
          super(), this._contextKeyService = e, this._lifecycleService = t, this._logService = n, this._dialogService = i, this._instantiationService = r, this._remoteAgentService = s, this._viewsService = o, this._configurationService = a, this._terminalConfigService = c, this._environmentService = l, this._terminalConfigurationService = u, this._terminalEditorService = h, this._terminalGroupService = p, this._terminalInstanceService = g, this._editorGroupsService = f, this._terminalProfileService = v, this._extensionService = b, this._notificationService = y, this._workspaceContextService = w, this._pathService = E, this._commandService = x, this._telemetryService = A, this._keybindingService = M, this._timerService = D, this._fastContextService = L, this._hostActiveTerminals = new Map(), this._detachedXterms = new Set(), this._isShuttingDown = !1, this._backgroundedTerminalInstances = [], this._backgroundedTerminalDisposables = new Map(), this._connectionState = 0, this._whenConnected = new $p(), this._restoredGroupCount = 0, this._reconnectedTerminals = new Map(), this._onDidCreateInstance = this._register(new be()), this._onDidChangeInstanceDimensions = this._register(new be()), this._onDidRegisterProcessSupport = this._register(new be()), this._onDidChangeConnectionState = this._register(new be()), this._onDidRequestStartExtensionTerminal = this._register(new be()), this._onDidDisposeInstance = this._register(new be()), this._onDidFocusInstance = this._register(new be()), this._onDidChangeActiveInstance = this._register(new be()), this._onDidChangeInstances = this._register(new be()), this._onDidChangeInstanceCapability = this._register(new be()), this._onDidChangeActiveGroup = this._register(new be()), this._onHighlightRequest = this._register(new be()), this._terminalsPathPromise = cI_(this._workspaceContextService.getWorkspace(), this._pathService), this._register(this.onDidCreateInstance(() => this._terminalProfileService.refreshAvailableProfiles())), this._forwardInstanceHostEvents(this._terminalGroupService), this._forwardInstanceHostEvents(this._terminalEditorService), this._register(this.onDidDisposeInstance(O => this._removeFromReconnected(O))), this._register(en(() => this._reconnectedTerminals.clear())), this._register(this._terminalGroupService.onDidChangeActiveGroup(this._onDidChangeActiveGroup.fire, this._onDidChangeActiveGroup)), this._register(this._terminalInstanceService.onDidCreateInstance(O => {
            this._initInstanceListeners(O), this._onDidCreateInstance.fire(O);
          })), this._register(this._terminalGroupService.onDidChangeActiveInstance(O => {
            !O && !this._isShuttingDown && this._terminalConfigService.config.hideOnLastClosed && this._terminalGroupService.hidePanel(), O?.shellType ? this._terminalShellTypeContextKey.set(O.shellType.toString()) : (!O || !O.shellType) && this._terminalShellTypeContextKey.reset();
          })), this._handleInstanceContextKeys(), this._terminalShellTypeContextKey = Or.shellType.bindTo(this._contextKeyService), this._processSupportContextKey = Or.processSupported.bindTo(this._contextKeyService), this._processSupportContextKey.set(!Fl || this._remoteAgentService.getConnection() !== null), this._terminalHasBeenCreated = Or.terminalHasBeenCreated.bindTo(this._contextKeyService), this._terminalCountContextKey = Or.count.bindTo(this._contextKeyService), this._terminalEditorActive = Or.terminalEditorActive.bindTo(this._contextKeyService), this._register(this.onDidChangeActiveInstance(O => {
            this._terminalEditorActive.set(!!O?.target && O.target === Mf.Editor);
          })), this.registerLastTerminalCommandTimingListenersForCmdk(), this._register(t.onBeforeShutdown(async O => O.veto(this._onBeforeShutdown(O.reason, O.context), "veto.terminal"))), this._register(t.onWillShutdown(O => this._onWillShutdown(O))), this._initializePrimaryBackend(), $l(0).then(() => this._register(this._instantiationService.createInstance(Ldr, rn.document.head)));
        }
        get isProcessSupportRegistered() {
          return !!this._processSupportContextKey.get();
        }
        get connectionState() {
          return this._connectionState;
        }
        get whenConnected() {
          return this._whenConnected.p;
        }
        get restoredGroupCount() {
          return this._restoredGroupCount;
        }
        get instances() {
          return this._terminalGroupService.instances.concat(this._terminalEditorService.instances).concat(this._backgroundedTerminalInstances);
        }
        get foregroundInstances() {
          return this._terminalGroupService.instances.concat(this._terminalEditorService.instances);
        }
        get detachedInstances() {
          return this._detachedXterms;
        }
        getReconnectedTerminals(e) {
          return this._reconnectedTerminals.get(e);
        }
        findTerminalByMetadata(e, t) {
          return this.instances.find(n => {
            const i = n.reconnectionProperties;
            return !i || i.ownerId !== e ? !1 : t(i.data);
          });
        }
        get defaultLocation() {
          return this._terminalConfigurationService.config.defaultLocation === "editor" ? Mf.Editor : Mf.Panel;
        }
        get activeInstance() {
          for (const e of this._hostActiveTerminals.values()) if (e?.hasFocus) return e;
          return this._activeInstance;
        }
        get onDidCreateInstance() {
          return this._onDidCreateInstance.event;
        }
        get onDidChangeInstanceDimensions() {
          return this._onDidChangeInstanceDimensions.event;
        }
        get onDidRegisterProcessSupport() {
          return this._onDidRegisterProcessSupport.event;
        }
        get onDidChangeConnectionState() {
          return this._onDidChangeConnectionState.event;
        }
        get onDidRequestStartExtensionTerminal() {
          return this._onDidRequestStartExtensionTerminal.event;
        }
        get onDidDisposeInstance() {
          return this._onDidDisposeInstance.event;
        }
        get onDidFocusInstance() {
          return this._onDidFocusInstance.event;
        }
        get onDidChangeActiveInstance() {
          return this._onDidChangeActiveInstance.event;
        }
        get onDidChangeInstances() {
          return this._onDidChangeInstances.event;
        }
        get onDidChangeInstanceCapability() {
          return this._onDidChangeInstanceCapability.event;
        }
        get onDidChangeActiveGroup() {
          return this._onDidChangeActiveGroup.event;
        }
        get onAnyInstanceData() {
          return this._register(this.createOnInstanceEvent(e => It.map(e.onData, t => ({
            instance: e,
            data: t
          })))).event;
        }
        get onAnyInstanceDataInput() {
          return this._register(this.createOnInstanceEvent(e => It.map(e.onDidInputData, () => e, e.store))).event;
        }
        get onAnyInstanceIconChange() {
          return this._register(this.createOnInstanceEvent(e => e.onIconChanged)).event;
        }
        get onAnyInstanceMaximumDimensionsChange() {
          return this._register(this.createOnInstanceEvent(e => It.map(e.onMaximumDimensionsChanged, () => e, e.store))).event;
        }
        get onAnyInstancePrimaryStatusChange() {
          return this._register(this.createOnInstanceEvent(e => It.map(e.statusList.onDidChangePrimaryStatus, () => e, e.store))).event;
        }
        get onAnyInstanceProcessIdReady() {
          return this._register(this.createOnInstanceEvent(e => e.onProcessIdReady)).event;
        }
        get onAnyInstanceSelectionChange() {
          return this._register(this.createOnInstanceEvent(e => e.onDidChangeSelection)).event;
        }
        get onAnyInstanceTitleChange() {
          return this._register(this.createOnInstanceEvent(e => e.onTitleChanged)).event;
        }
        get onAnyInstanceShellTypeChanged() {
          return this._register(this.createOnInstanceEvent(e => It.map(e.onDidChangeShellType, () => e))).event;
        }
        get onAnyInstanceAddedCapabilityType() {
          return this._register(this.createOnInstanceEvent(e => e.capabilities.onDidAddCapabilityType)).event;
        }
        get onHighlightRequest() {
          return this._onHighlightRequest.event;
        }
        highlightTerminalContainer(e = 500) {
          this._onHighlightRequest.fire({
            delayInMs: e
          });
        }
        registerLastTerminalCommandTimingListenersForCmdk() {
          this._register(this.onAnyInstanceDataInput(() => {
            this._fastContextService?.markNowAsLastTerminalCommand();
          }));
        }
        async showProfileQuickPick(e, t) {
          const i = await this._instantiationService.createInstance(Pdr).showAndGetResult(e);
          if (!i || typeof i == "string") return;
          const r = i.keyMods;
          if (e === "createInstance") {
            const s = this.getDefaultInstanceHost().activeInstance;
            let o;
            if (i.config && "id" in i?.config) {
              await this.createContributedTerminalProfile(i.config.extensionIdentifier, i.config.id, {
                icon: i.config.options?.icon,
                color: i.config.options?.color,
                location: r?.alt && s ? {
                  splitActiveTerminal: !0
                } : this.defaultLocation
              });
              return;
            } else i.config && "profileName" in i.config && (r?.alt && s ? o = await this.createTerminal({
              location: {
                parentTerminal: s
              },
              config: i.config,
              cwd: t
            }) : o = await this.createTerminal({
              location: this.defaultLocation,
              config: i.config,
              cwd: t
            }));
            if (o && this.defaultLocation !== Mf.Editor) return this._terminalGroupService.showPanel(!0), this.setActiveInstance(o), o;
          }
        }
        async _initializePrimaryBackend() {
          Vl("code/terminal/willGetTerminalBackend"), this._primaryBackend = await this._terminalInstanceService.getBackend(this._environmentService.remoteAuthority), Vl("code/terminal/didGetTerminalBackend"), this._primaryBackend && this._timerService.registerTerminalBackendReadiness(this._primaryBackend.whenReady);
          const e = this._terminalConfigurationService.config.enablePersistentSessions;
          this._connectionState = 0;
          const t = !!this._environmentService.remoteAuthority && e;
          this._primaryBackend && this._register(this._primaryBackend.onDidRequestDetach(async i => {
            const r = this.getInstanceFromResource($sp(i.workspaceId, i.instanceId));
            if (r) {
              const s = r?.persistentProcessId;
              s && !r.shellLaunchConfig.isFeatureTerminal && !r.shellLaunchConfig.customPtyImplementation ? (r.target === Mf.Editor ? this._terminalEditorService.detachInstance(r) : this._terminalGroupService.getGroupForInstance(r)?.removeInstance(r), await r.detachProcessAndDispose(rj.User), await this._primaryBackend?.acceptDetachInstanceReply(i.requestId, s)) : await this._primaryBackend?.acceptDetachInstanceReply(i.requestId, void 0);
            }
          })), Vl("code/terminal/willReconnect");
          let n;
          t ? n = this._reconnectToRemoteTerminals() : e ? n = this._reconnectToLocalTerminals() : n = Promise.resolve(), n.then(async () => {
            this._setConnected(), Vl("code/terminal/didReconnect"), Vl("code/terminal/willReplay");
            const i = (await this._reconnectedTerminalGroups?.then(o => o.map(a => a.terminalInstances).flat())) ?? [];
            await Promise.all(i.map(o => new Promise(a => It.once(o.onProcessReplayComplete)(a)))), Vl("code/terminal/didReplay"), Vl("code/terminal/willGetPerformanceMarks");
            const r = this._environmentService.remoteAuthority,
              s = Array.from(this._terminalInstanceService.getRegisteredBackends()).filter(o => o.remoteAuthority === void 0 || o.remoteAuthority === r);
            for (const o of s) o.setReady();
            this._whenConnected.complete(), await Promise.all(s.map(async o => {
              this._timerService.setPerformanceMarks(o.remoteAuthority === void 0 ? "localPtyHost" : "remotePtyHost", await o.getPerformanceMarks());
            })), Vl("code/terminal/didGetPerformanceMarks");
          });
        }
        getPrimaryBackend() {
          return this._primaryBackend;
        }
        _forwardInstanceHostEvents(e) {
          this._register(e.onDidChangeInstances(this._onDidChangeInstances.fire, this._onDidChangeInstances)), this._register(e.onDidDisposeInstance(this._onDidDisposeInstance.fire, this._onDidDisposeInstance)), this._register(e.onDidChangeActiveInstance(t => this._evaluateActiveInstance(e, t))), this._register(e.onDidFocusInstance(t => {
            this._onDidFocusInstance.fire(t), this._evaluateActiveInstance(e, t);
          })), this._register(e.onDidChangeInstanceCapability(t => {
            this._onDidChangeInstanceCapability.fire(t);
          })), this._hostActiveTerminals.set(e, void 0);
        }
        _evaluateActiveInstance(e, t) {
          if (this._hostActiveTerminals.set(e, t), t === void 0) for (const n of this._hostActiveTerminals.values()) n && (t = n);
          this._activeInstance = t, this._onDidChangeActiveInstance.fire(t);
        }
        setActiveInstance(e) {
          e.shellLaunchConfig.hideFromUser && this._showBackgroundTerminal(e), e.target === Mf.Editor ? this._terminalEditorService.setActiveInstance(e) : this._terminalGroupService.setActiveInstance(e);
        }
        async focusInstance(e) {
          return e.target === Mf.Editor ? this._terminalEditorService.focusInstance(e) : this._terminalGroupService.focusInstance(e);
        }
        async focusActiveInstance() {
          if (this._activeInstance) return this.focusInstance(this._activeInstance);
        }
        async createContributedTerminalProfile(e, t, n) {
          await this._extensionService.activateByEvent(`onTerminalProfile:${t}`);
          const i = this._terminalProfileService.getContributedProfileProvider(e, t);
          if (!i) {
            this._notificationService.error(`No terminal profile provider registered for id "${t}"`);
            return;
          }
          try {
            await i.createContributedTerminalProfile(n), this._terminalGroupService.setActiveInstanceByIndex(this._terminalGroupService.instances.length - 1), await this._terminalGroupService.activeInstance?.focusWhenReady();
          } catch (r) {
            this._notificationService.error(r.message);
          }
        }
        async safeDisposeTerminal(e) {
          if (!(e.target !== Mf.Editor && e.hasChildProcesses && (this._terminalConfigurationService.config.confirmOnKill === "panel" || this._terminalConfigurationService.config.confirmOnKill === "always") && (await this._showTerminalCloseConfirmation(!0)))) return new Promise(t => {
            It.once(e.onExit)(() => t()), e.dispose(rj.User);
          });
        }
        _setConnected() {
          this._connectionState = 1, this._onDidChangeConnectionState.fire(), this._logService.trace("Pty host ready");
        }
        async _reconnectToRemoteTerminals() {
          const e = this._environmentService.remoteAuthority;
          if (!e) return;
          const t = await this._terminalInstanceService.getBackend(e);
          if (!t) return;
          Vl("code/terminal/willGetTerminalLayoutInfo");
          const n = await t.getTerminalLayoutInfo();
          Vl("code/terminal/didGetTerminalLayoutInfo"), t.reduceConnectionGraceTime(), Vl("code/terminal/willRecreateTerminalGroups"), await this._recreateTerminalGroups(n), Vl("code/terminal/didRecreateTerminalGroups"), this._attachProcessLayoutListeners(), this._logService.trace("Reconnected to remote terminals");
        }
        async _reconnectToLocalTerminals() {
          const e = await this._terminalInstanceService.getBackend();
          if (!e) return;
          Vl("code/terminal/willGetTerminalLayoutInfo");
          const t = await e.getTerminalLayoutInfo();
          Vl("code/terminal/didGetTerminalLayoutInfo"), t && t.tabs.length > 0 && (Vl("code/terminal/willRecreateTerminalGroups"), this._reconnectedTerminalGroups = this._recreateTerminalGroups(t), Vl("code/terminal/didRecreateTerminalGroups")), this._attachProcessLayoutListeners(), this._logService.trace("Reconnected to local terminals");
        }
        _recreateTerminalGroups(e) {
          const t = [];
          let n;
          if (e) {
            for (const i of e.tabs) {
              const r = i.terminals.filter(s => s.terminal && s.terminal.isOrphan);
              if (r.length) {
                this._restoredGroupCount += r.length;
                const s = this._recreateTerminalGroup(i, r);
                t.push(s), i.isActive && (n = s);
                const o = this.instances.find(a => a.shellLaunchConfig.attachPersistentProcess?.id === i.activePersistentProcessId);
                o && this.setActiveInstance(o);
              }
            }
            e.tabs.length && n?.then(i => this._terminalGroupService.activeGroup = i);
          }
          return Promise.all(t).then(i => i.filter(r => !!r));
        }
        async _recreateTerminalGroup(e, t) {
          let n;
          for (const r of t) {
            const s = r.terminal;
            this._lifecycleService.startupKind !== 3 && s.type === "Task" || (Vl(`code/terminal/willRecreateTerminal/${s.id}-${s.pid}`), n = this.createTerminal({
              config: {
                attachPersistentProcess: s
              },
              location: n ? {
                parentTerminal: n
              } : Mf.Panel
            }), n.then(() => Vl(`code/terminal/didRecreateTerminal/${s.id}-${s.pid}`)));
          }
          return n?.then(r => {
            const s = this._terminalGroupService.getGroupForInstance(r);
            return s?.resizePanes(e.terminals.map(o => o.relativeSize)), s;
          });
        }
        _attachProcessLayoutListeners() {
          this._register(this.onDidChangeActiveGroup(() => this._saveState())), this._register(this.onDidChangeActiveInstance(() => this._saveState())), this._register(this.onDidChangeInstances(() => this._saveState())), this._register(this.onAnyInstanceProcessIdReady(() => this._saveState())), this._register(this.onAnyInstanceTitleChange(e => this._updateTitle(e))), this._register(this.onAnyInstanceIconChange(e => this._updateIcon(e.instance, e.userInitiated)));
        }
        _handleInstanceContextKeys() {
          const e = Or.isOpen.bindTo(this._contextKeyService),
            t = () => {
              e.set(this.instances.length > 0), this._terminalCountContextKey.set(this.instances.length);
            };
          this._register(this.onDidChangeInstances(() => t()));
        }
        async getActiveOrCreateInstance(e) {
          const t = this.activeInstance;
          if (!t) return this.createTerminal();
          if (!e?.acceptsInput || t.xterm?.isStdinDisabled !== !0) return t;
          const n = await this.createTerminal();
          return this.setActiveInstance(n), await this.revealActiveTerminal(), n;
        }
        getActiveInstance() {
          return this.activeInstance;
        }
        async revealTerminal(e, t) {
          e.target === Mf.Editor ? await this._terminalEditorService.revealActiveEditor(t) : await this._terminalGroupService.showPanel(t === void 0 ? void 0 : !t);
        }
        async revealActiveTerminal(e) {
          const t = this.activeInstance;
          t && (await this.revealTerminal(t, e));
        }
        setEditable(e, t) {
          t ? this._editable = {
            instance: e,
            data: t
          } : this._editable = void 0;
          const n = this._viewsService.getActiveViewWithId(O1),
            i = this.isEditable(e);
          n?.terminalTabbedView?.setEditable(i);
        }
        isEditable(e) {
          return !!this._editable && (this._editable.instance === e || !e);
        }
        getEditableData(e) {
          return this._editable && this._editable.instance === e ? this._editable.data : void 0;
        }
        requestStartExtensionTerminal(e, t, n) {
          return new Promise(i => {
            this._onDidRequestStartExtensionTerminal.fire({
              proxy: e,
              cols: t,
              rows: n,
              callback: i
            });
          });
        }
        _onBeforeShutdown(e, t) {
          return Fl ? (this._isShuttingDown = !0, !1) : this._onBeforeShutdownAsync(e, t);
        }
        async _onBeforeShutdownAsync(e, t) {
          if (this.instances.length === 0) return !1;
          try {
            if (this._shutdownWindowCount = await this._nativeDelegate?.getWindowCount(), this._shouldReviveProcesses(e) && (await Promise.race([this._primaryBackend?.persistTerminalState(), $l(2e3)])), !this._shouldPersistTerminalsOnShutdown(e, t) && (this._terminalConfigurationService.config.confirmOnExit === "always" && this.foregroundInstances.length > 0 || this._terminalConfigurationService.config.confirmOnExit === "hasChildProcesses" && this.foregroundInstances.some(s => s.hasChildProcesses))) return this._onBeforeShutdownConfirmation(e);
          } catch (n) {
            this._logService.warn("Exception occurred during terminal shutdown", n);
          }
          return this._isShuttingDown = !0, !1;
        }
        setNativeDelegate(e) {
          this._nativeDelegate = e;
        }
        _shouldReviveProcesses(e) {
          if (!this._terminalConfigurationService.config.enablePersistentSessions) return !1;
          switch (this._terminalConfigurationService.config.persistentSessionReviveProcess) {
            case "onExit":
              return e === 1 && this._shutdownWindowCount === 1 && !Di ? !0 : e === 4 || e === 2;
            case "onExitAndWindowClose":
              return e !== 3;
            default:
              return !1;
          }
        }
        _shouldPersistTerminalsOnShutdown(e, t) {
          return this._terminalConfigurationService.config.enablePersistentSessions ? e === 3 ? !0 : t === "no-refs" : !1;
        }
        async _onBeforeShutdownConfirmation(e) {
          const t = await this._showTerminalCloseConfirmation();
          return t || (this._isShuttingDown = !0), t;
        }
        _onWillShutdown(e) {
          const t = this._shouldPersistTerminalsOnShutdown(e.reason, e.context);
          for (const n of [...this._terminalGroupService.instances, ...this._backgroundedTerminalInstances]) t && n.shouldPersist ? n.detachProcessAndDispose(rj.Shutdown) : n.dispose(rj.Shutdown);
          !t && !this._shouldReviveProcesses(e.reason) && this._primaryBackend?.setTerminalLayoutInfo(void 0);
        }
        _saveState() {
          if (this._isShuttingDown || !this._terminalConfigurationService.config.enablePersistentSessions) return;
          const t = {
            tabs: this._terminalGroupService.groups.map(n => n.getLayoutInfo(n === this._terminalGroupService.activeGroup))
          };
          this._primaryBackend?.setTerminalLayoutInfo(t);
        }
        _updateTitle(e) {
          !this._terminalConfigurationService.config.enablePersistentSessions || !e || !e.persistentProcessId || !e.title || e.isDisposed || (e.staticTitle ? this._primaryBackend?.updateTitle(e.persistentProcessId, e.staticTitle, ane.Api) : this._primaryBackend?.updateTitle(e.persistentProcessId, e.title, e.titleSource));
        }
        _updateIcon(e, t) {
          !this._terminalConfigurationService.config.enablePersistentSessions || !e || !e.persistentProcessId || !e.icon || e.isDisposed || this._primaryBackend?.updateIcon(e.persistentProcessId, t, e.icon, e.color);
        }
        refreshActiveGroup() {
          this._onDidChangeActiveGroup.fire(this._terminalGroupService.activeGroup);
        }
        getInstanceFromId(e) {
          let t = -1;
          if (this._backgroundedTerminalInstances.forEach((n, i) => {
            n.instanceId === e && (t = i);
          }), t !== -1) return this._backgroundedTerminalInstances[t];
          try {
            return this.instances[this._getIndexFromId(e)];
          } catch {
            return;
          }
        }
        getInstanceFromIndex(e) {
          return this.instances[e];
        }
        getInstanceFromResource(e) {
          return G4o(this.instances, e);
        }
        async getTerminalFileUriFromResource(e) {
          if (e.scheme !== ft.vscodeTerminal) throw new Error(`Expected vscode-terminal URI, got: ${e.scheme}`);
          const n = U8n(e).instanceId;
          if (n === void 0) throw new Error(`Terminal URI missing instanceId: ${e.toString()}`);
          const i = await this._terminalsPathPromise;
          return Ae.joinPath(i, `${n}.txt`);
        }
        async getTerminalFilePathFromResource(e) {
          return (await this.getTerminalFileUriFromResource(e)).fsPath;
        }
        isAttachedToTerminal(e) {
          return this.instances.some(t => t.processId === e.pid);
        }
        moveToEditor(e, t) {
          if (e.target === Mf.Editor) return;
          const n = this._terminalGroupService.getGroupForInstance(e);
          n && (n.removeInstance(e), this._terminalEditorService.openEditor(e, t ? {
            viewColumn: t
          } : void 0));
        }
        moveIntoNewEditor(e) {
          this.moveToEditor(e, WEi);
        }
        async moveToTerminalView(e, t, n) {
          if (Ae.isUri(e) && (e = this.getInstanceFromResource(e)), !e) return;
          if (this._terminalEditorService.detachInstance(e), e.target !== Mf.Editor) {
            await this._terminalGroupService.showPanel(!0);
            return;
          }
          e.target = Mf.Panel;
          let i;
          if (t && (i = this._terminalGroupService.getGroupForInstance(t)), i || (i = this._terminalGroupService.createGroup()), i.addInstance(e), this.setActiveInstance(e), await this._terminalGroupService.showPanel(!0), t && n) {
            const r = i.terminalInstances.indexOf(t) + (n === "after" ? 1 : 0);
            i.moveInstance(e, r, n);
          }
          this._onDidChangeInstances.fire(), this._onDidChangeActiveGroup.fire(this._terminalGroupService.activeGroup);
        }
        _initInstanceListeners(e) {
          const t = new We();
          t.add(e.onDimensionsChanged(() => {
            this._onDidChangeInstanceDimensions.fire(e), this._terminalConfigurationService.config.enablePersistentSessions && this.isProcessSupportRegistered && this._saveState();
          })), t.add(e.onDidFocus(this._onDidChangeActiveInstance.fire, this._onDidChangeActiveInstance)), t.add(e.onRequestAddInstanceToGroup(async i => await this._addInstanceToGroup(e, i))), t.add(e.onDidChangeShellType(() => this._extensionService.activateByEvent(`onTerminal:${e.shellType}`))), t.add(It.runAndSubscribe(e.capabilities.onDidAddCapability, () => {
            e.capabilities.has(2) && this._extensionService.activateByEvent(`onTerminalShellIntegration:${e.shellType}`);
          }));
          const n = this._register(e.onDisposed(() => {
            t.dispose(), this._store.delete(n), this.instances.includes(e) || this._onDidDisposeInstance.fire(e);
          }));
        }
        async _addInstanceToGroup(e, t) {
          const n = U8n(t.uri);
          if (n.instanceId === void 0) return;
          let i = this.getInstanceFromResource(t.uri);
          if (!i) {
            const r = await this._primaryBackend?.requestDetachInstance(n.workspaceId, n.instanceId);
            if (r) {
              i = await this.createTerminal({
                config: {
                  attachPersistentProcess: r
                },
                resource: t.uri
              }), this._terminalGroupService.moveInstance(i, e, t.side);
              return;
            }
          }
          if (i = this._terminalGroupService.getInstanceFromResource(t.uri), i) {
            this._terminalGroupService.moveInstance(i, e, t.side);
            return;
          }
          if (i = this._terminalEditorService.getInstanceFromResource(t.uri), i) {
            this.moveToTerminalView(i, e, t.side);
            return;
          }
        }
        registerProcessSupport(e) {
          e && (this._processSupportContextKey.set(e), this._onDidRegisterProcessSupport.fire());
        }
        _getIndexFromId(e) {
          let t = -1;
          if (this.instances.forEach((n, i) => {
            n.instanceId === e && (t = i);
          }), t === -1) throw new Error(`Terminal with ID ${e} does not exist (has it already been disposed?)`);
          return t;
        }
        async _showTerminalCloseConfirmation(e) {
          let t;
          const n = this.foregroundInstances;
          n.length === 1 || e ? t = k(10360, null) : t = k(10361, null, n.length);
          const {
            confirmed: i
          } = await this._dialogService.confirm({
            type: "warning",
            message: t,
            primaryButton: k(10362, null)
          });
          return !i;
        }
        getDefaultInstanceHost() {
          return this.defaultLocation === Mf.Editor ? this._terminalEditorService : this._terminalGroupService;
        }
        async getInstanceHost(e) {
          if (e) {
            if (e === Mf.Editor) return this._terminalEditorService;
            if (typeof e == "object") {
              if ("viewColumn" in e) return this._terminalEditorService;
              if ("parentTerminal" in e) return (await e.parentTerminal).target === Mf.Editor ? this._terminalEditorService : this._terminalGroupService;
            } else return this._terminalGroupService;
          }
          return this;
        }
        async createTerminal(e) {
          if (this._telemetryService.publicLogCapture("terminal:create"), this._terminalProfileService.availableProfiles.length === 0) {
            const c = e?.config && "customPtyImplementation" in e.config,
              l = e?.config && "attachPersistentProcess" in e.config && e.config.attachPersistentProcess,
              u = this._remoteAgentService.getConnection() && Ae.isUri(e?.cwd) && e?.cwd.scheme === ft.vscodeFileResource;
            !c && !l && !u && (this._connectionState === 0 && Vl("code/terminal/willGetProfiles"), await this._terminalProfileService.profilesReady, this._connectionState === 0 && Vl("code/terminal/didGetProfiles"));
          }
          const t = e?.config || this._terminalProfileService.getDefaultProfile(),
            n = t && "extensionIdentifier" in t ? {} : this._terminalInstanceService.convertProfileToShellLaunchConfig(t || {}),
            i = e?.skipContributedProfileCheck || n.attachPersistentProcess ? void 0 : await this._getContributedProfile(n, e),
            r = typeof e?.location == "object" && "splitActiveTerminal" in e.location ? e.location.splitActiveTerminal : typeof e?.location == "object" ? "parentTerminal" in e.location : !1;
          if (await this._resolveCwd(n, r, e), !n.customPtyImplementation && i) {
            const c = await this.resolveLocation(e?.location);
            let l;
            r ? l = c === Mf.Editor ? {
              viewColumn: cb
            } : {
              splitActiveTerminal: !0
            } : l = typeof e?.location == "object" && "viewColumn" in e.location ? e.location : c, await this.createContributedTerminalProfile(i.extensionIdentifier, i.id, {
              icon: i.icon,
              color: i.color,
              location: l,
              cwd: n.cwd
            });
            const u = c === Mf.Editor ? this._terminalEditorService : this._terminalGroupService,
              h = u.instances[u.instances.length - 1];
            return await h?.focusWhenReady(), this._terminalHasBeenCreated.set(!0), h;
          }
          if (!n.customPtyImplementation && !this.isProcessSupportRegistered) throw new Error("Could not create terminal when process support is not registered");
          if (n.hideFromUser) {
            const c = this._terminalInstanceService.createInstance(n, Mf.Panel);
            this._backgroundedTerminalInstances.push(c);
            const l = c.onDisposed(u => {
              this._onDidDisposeInstance.fire(u);
              const h = this._backgroundedTerminalInstances.indexOf(u);
              h !== -1 && this._backgroundedTerminalInstances.splice(h, 1);
              const p = this._backgroundedTerminalDisposables.get(u.instanceId);
              p && Oo(p), this._backgroundedTerminalDisposables.delete(u.instanceId);
            });
            return this._backgroundedTerminalDisposables.set(c.instanceId, [l]), this._terminalHasBeenCreated.set(!0), c;
          }
          this._evaluateLocalCwd(n);
          const s = (await this.resolveLocation(e?.location)) || this.defaultLocation,
            o = await this._getSplitParent(e?.location);
          this._terminalHasBeenCreated.set(!0), this._extensionService.activateByEvent("onTerminal:*");
          let a;
          return o ? a = this._splitTerminal(n, s, o) : a = this._createTerminal(n, s, e), a.shellType && this._extensionService.activateByEvent(`onTerminal:${a.shellType}`), a;
        }
        async _getContributedProfile(e, t) {
          return t?.config && "extensionIdentifier" in t.config ? t.config : this._terminalProfileService.getContributedDefaultProfile(e);
        }
        async createDetachedTerminal(e) {
          const t = await S9.getXtermConstructor(this._keybindingService, this._contextKeyService),
            n = this._instantiationService.createInstance(eIe, t, {
              cols: e.cols,
              rows: e.rows,
              xtermColorProvider: e.colorProvider,
              capabilities: e.capabilities || new wEt(),
              disableOverviewRuler: e.disableOverviewRuler,
              detached: !0
            }, void 0);
          e.readonly && n.raw.attachCustomKeyEventHandler(() => !1);
          const i = new fur(n, e, this._instantiationService);
          this._detachedXterms.add(i);
          const r = n.onDidDispose(() => {
            this._detachedXterms.delete(i), r.dispose();
          });
          return i;
        }
        async _resolveCwd(e, t, n) {
          if (!e.cwd) {
            if (n?.cwd) e.cwd = n.cwd;else if (t && n?.location) {
              let r = this.activeInstance;
              if (typeof n.location == "object" && "parentTerminal" in n.location && (r = await n.location.parentTerminal), !r) throw new Error("Cannot split without an active instance");
              e.cwd = await Gsp(r, this._workspaceContextService.getWorkspace().folders, this._commandService, this._terminalConfigService);
            }
          }
        }
        _splitTerminal(e, t, n) {
          let i;
          if (typeof e.cwd != "object" && typeof n.shellLaunchConfig.cwd == "object" && (e.cwd = Ae.from({
            scheme: n.shellLaunchConfig.cwd.scheme,
            authority: n.shellLaunchConfig.cwd.authority,
            path: e.cwd || n.shellLaunchConfig.cwd.path
          })), t === Mf.Editor || n.target === Mf.Editor) i = this._terminalEditorService.splitInstance(n, e);else {
            const r = this._terminalGroupService.getGroupForInstance(n);
            if (!r) throw new Error(`Cannot split a terminal without a group (instanceId: ${n.instanceId}, title: ${n.title})`);
            e.parentTerminalId = n.instanceId, i = r.split(e);
          }
          return this._addToReconnected(i), i;
        }
        _addToReconnected(e) {
          jz_(this._reconnectedTerminals, e);
        }
        _removeFromReconnected(e) {
          Vz_(this._reconnectedTerminals, e);
        }
        _createTerminal(e, t, n) {
          let i;
          const r = this._getEditorOptions(n?.location);
          return t === Mf.Editor ? (i = this._terminalInstanceService.createInstance(e, Mf.Editor), this._terminalEditorService.openEditor(i, r)) : i = this._terminalGroupService.createGroup(e).terminalInstances[0], this._addToReconnected(i), i;
        }
        async resolveLocation(e) {
          if (e && typeof e == "object") if ("parentTerminal" in e) {
            const t = await e.parentTerminal;
            return t.target ? t.target : Mf.Panel;
          } else {
            if ("viewColumn" in e) return Mf.Editor;
            if ("splitActiveTerminal" in e) return this._activeInstance?.target ? this._activeInstance?.target : Mf.Panel;
          }
          return e;
        }
        async _getSplitParent(e) {
          if (e && typeof e == "object" && "parentTerminal" in e) return e.parentTerminal;
          if (e && typeof e == "object" && "splitActiveTerminal" in e) return this.activeInstance;
        }
        _getEditorOptions(e) {
          if (e && typeof e == "object" && "viewColumn" in e) return e.viewColumn = eHe(this._editorGroupsService, this._configurationService, e.viewColumn), e;
        }
        _evaluateLocalCwd(e) {
          typeof e.cwd != "string" && e.cwd?.scheme === ft.file && (yrt.getValue(this._contextKeyService) ? (e.initialText = Dye(k(10363, null, "\x1B[3m", "\x1B[23m"), {
            excludeLeadingNewLine: !0,
            loudFormatting: !0
          }), e.type = "Local") : this._remoteAgentService.getConnection() && (e.initialText = Dye(k(10364, null, "\x1B[3m", "\x1B[23m"), {
            excludeLeadingNewLine: !0,
            loudFormatting: !0
          }), e.type = "Local"));
        }
        _showBackgroundTerminal(e) {
          if (this._backgroundedTerminalInstances.indexOf(e) === -1) return;
          this._backgroundedTerminalInstances.splice(this._backgroundedTerminalInstances.indexOf(e), 1);
          const n = this._backgroundedTerminalDisposables.get(e.instanceId);
          n && Oo(n), this._backgroundedTerminalDisposables.delete(e.instanceId), this._terminalGroupService.createGroup(e), this.instances.length === 1 && this._terminalGroupService.setActiveInstanceByIndex(0), this._onDidChangeInstances.fire();
        }
        async setContainers(e, t) {
          this._terminalConfigurationService.setPanelContainer(e), this._terminalGroupService.setContainer(t);
        }
        getEditingTerminal() {
          return this._editingTerminal;
        }
        setEditingTerminal(e) {
          this._editingTerminal = e;
        }
        createOnInstanceEvent(e) {
          return new ayi(this.instances, this.onDidCreateInstance, this.onDidDisposeInstance, e);
        }
        createOnInstanceCapabilityEvent(e, t) {
          return rz_(this.instances, this.onDidCreateInstance, this.onDidDisposeInstance, e, t);
        }
      }, re([Po], Dz.prototype, "onAnyInstanceData", null), re([Po], Dz.prototype, "onAnyInstanceDataInput", null), re([Po], Dz.prototype, "onAnyInstanceIconChange", null), re([Po], Dz.prototype, "onAnyInstanceMaximumDimensionsChange", null), re([Po], Dz.prototype, "onAnyInstancePrimaryStatusChange", null), re([Po], Dz.prototype, "onAnyInstanceProcessIdReady", null), re([Po], Dz.prototype, "onAnyInstanceSelectionChange", null), re([Po], Dz.prototype, "onAnyInstanceTitleChange", null), re([Po], Dz.prototype, "onAnyInstanceShellTypeChanged", null), re([Po], Dz.prototype, "onAnyInstanceAddedCapabilityType", null), re([FU(500)], Dz.prototype, "_saveState", null), re([FU(500)], Dz.prototype, "_updateTitle", null), re([FU(500)], Dz.prototype, "_updateIcon", null), Dz = re([C(0, Tn), C(1, Ed), C(2, FN), C(3, Mc), C(4, wt), C(5, Jd), C(6, Oc), C(7, qt), C(8, N8), C(9, nr), C(10, N8), C(11, a$e), C(12, rP), C(13, dz), C(14, ys), C(15, Cye), C(16, Ua), C(17, pi), C(18, ei), C(19, ql), C(20, Wn), C(21, jh), C(22, Yr), C(23, k2e), C(24, o2e)], Dz), Ldr = class extends GW {
        constructor(e, t, n, i, r) {
          super(n), this._terminalService = t, this._themeService = n, this._terminalProfileService = i, this._editorService = r, this._registerListeners(), this._styleElement = pS(e), this._register(en(() => this._styleElement.remove())), this.updateStyles();
        }
        _registerListeners() {
          this._register(this._terminalService.onAnyInstanceIconChange(() => this.updateStyles())), this._register(this._terminalService.onDidCreateInstance(() => this.updateStyles())), this._register(this._editorService.onDidActiveEditorChange(() => {
            this._editorService.activeEditor instanceof K8 && this.updateStyles();
          })), this._register(this._editorService.onDidCloseEditor(() => {
            this._editorService.activeEditor instanceof K8 && this.updateStyles();
          })), this._register(this._terminalProfileService.onDidChangeAvailableProfiles(() => this.updateStyles()));
        }
        updateStyles() {
          super.updateStyles();
          const e = this._themeService.getColorTheme();
          let t = "";
          const n = this._themeService.getProductIconTheme();
          for (const r of this._terminalService.instances) {
            const s = r.icon;
            if (!s) continue;
            let o;
            s instanceof Ae ? o = s : s instanceof Object && "light" in s && "dark" in s && (o = e.type === ef.LIGHT ? s.light : s.dark);
            const a = ist(r, e.type);
            if (o instanceof Ae && a && a.length > 1 && (t += Rv`.monaco-workbench .terminal-tab.${Vft(a[0])}::before
					{content: ''; background-image: ${PE(o)};}`), Ft.isThemeIcon(s)) {
              const l = u0e().getIcon(s.id);
              if (l) {
                const u = n.getIcon(l);
                u && (t += Rv`.monaco-workbench .terminal-tab.codicon-${Vft(s.id)}::before
							{content: ${y$(u.fontCharacter)} !important; font-family: ${y$(u.font?.id ?? "codicon")} !important;}`);
              }
            }
          }
          const i = e.getColor(X3t);
          i && (t += Rv`.monaco-workbench .show-file-icons .file-icon.terminal-tab::before { color: ${i}; }`), t += zq_(e, !0), this._styleElement.textContent !== t && (this._styleElement.textContent = t);
        }
      }, Ldr = re([C(1, Af), C(2, Gr), C(3, Cye), C(4, hn)], Ldr);
    }
  });