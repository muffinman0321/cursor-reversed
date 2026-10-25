constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U) {
          super(), this._terminalShellTypeContextKey = t, this._shellLaunchConfig = e, this._contextKeyService = n, this._contextMenuService = i, this._instantiationService = r, this._terminalConfigurationService = s, this._terminalProfileResolverService = o, this._pathService = a, this._fileService = l, this._keybindingService = c, this._notificationService = u, this._preferencesService = d, this._viewsService = h, this._themeService = p, this._configurationService = f, this._logService = g, this._storageService = _, this._accessibilityService = b, this._productService = y, this._quickInputService = S, this._workbenchEnvironmentService = k, this._workspaceContextService = w, this._editorService = T, this._workspaceTrustRequestService = I, this._historyService = A, this._openerService = P, this._commandService = M, this._tooltipService = N, this._accessibilitySignalService = O, this._viewDescriptorService = U, this._contributions = new Map(), this._pressAnyKeyToCloseListener = this._register(new ei()), this._latestXtermWriteData = 0, this._latestXtermParseData = 0, this._title = "", this._titleSource = ome.Process, this._topUiContributionHeights = new Map(), this._cursorAttachStyleClasses = new Map(), this._cols = 0, this._rows = 0, this._cwd = void 0, this._initialCwd = void 0, this._injectedArgs = void 0, this._layoutSettingsChanged = !0, this._areLinksReady = !1, this._initialDataEventsListener = this._register(new ei()), this._initialDataEvents = [], this._contributionStates = new Map(), this._messageTitleDisposable = this._register(new ei()), this._dndObserver = this._register(new ei()), this._processName = "", this._usedShellIntegrationInjection = !1, this.capabilities = this._register(new ntg()), this.disableLayout = !1, this._targetRef = new Ipd(void 0), this._onExit = new Ze(), this._onDisposed = this._register(new Ze()), this._onProcessIdReady = this._register(new Ze()), this._onProcessReplayComplete = this._register(new Ze()), this._onTitleChanged = this._register(new Ze()), this._onIconChanged = this._register(new Ze()), this._onWillData = this._register(new Ze()), this._onData = this._register(new Ze()), this._onDidData = this._register(new Ze()), this._onBinary = this._register(new Ze()), this._onRequestExtHostProcess = this._register(new Ze()), this._onDimensionsChanged = this._register(new Ze()), this._onMaximumDimensionsChanged = this._register(new Ze()), this._onDidFocus = this._register(new Ze()), this._onDidRequestFocus = this._register(new Ze()), this._onDidBlur = this._register(new Ze()), this._onDidInputData = this._register(new Ze()), this._onDidChangeSelection = this._register(new Ze()), this._onRequestAddInstanceToGroup = this._register(new Ze()), this._onDidChangeHasChildProcesses = this._register(new Ze()), this._onDidExecuteText = this._register(new Ze()), this._onDidChangeTarget = this._register(new Ze()), this._onDidSendText = this._register(new Ze()), this._onDidChangeShellType = this._register(new Ze()), this._onDidChangeVisibility = this._register(new Ze()), this._onLineData = this._register(new Ze({
            onDidAddFirstListener: async () => (this.xterm ?? (await this._xtermReadyPromise))?.raw.loadAddon(this._lineDataEventAddon)
          })), this.sessionId = xi(), this._wrapperElement = wi("div.terminal-wrapper"), this._xtermWrapperElement = wi("div.xterm-wrapper"), this._wrapperElement.appendChild(this._xtermWrapperElement), this._wrapperElement.style.display = "flex", this._wrapperElement.style.flexDirection = "column", this._xtermWrapperElement.style.flexGrow = "1", this._xtermWrapperElement.style.flexShrink = "1", this._xtermWrapperElement.style.minHeight = "0", this._widgetManager = this._register(r.createInstance(kxl)), this._isExiting = !1, this._hadFocusOnExit = !1, this._isVisible = !1, this._instanceId = gU._instanceIdCounter++, this._createdAt = Date.now(), this._hasHadInput = !1, this._fixedRows = e.attachPersistentProcess?.fixedDimensions?.rows, this._fixedCols = e.attachPersistentProcess?.fixedDimensions?.cols, this._shellLaunchConfig.shellIntegrationEnvironmentReporting = this._configurationService.getValue("terminal.integrated.shellIntegration.environmentReporting");
          const j = EKt(this._workspaceContextService.getWorkspace());
          if (this._resource = Oig(j, this.instanceId, this.title), this._shellLaunchConfig.attachPersistentProcess?.hideFromUser && (this._shellLaunchConfig.hideFromUser = this._shellLaunchConfig.attachPersistentProcess.hideFromUser), this._shellLaunchConfig.attachPersistentProcess?.isFeatureTerminal && (this._shellLaunchConfig.isFeatureTerminal = this._shellLaunchConfig.attachPersistentProcess.isFeatureTerminal), this._shellLaunchConfig.attachPersistentProcess?.type && (this._shellLaunchConfig.type = this._shellLaunchConfig.attachPersistentProcess.type), this._shellLaunchConfig.attachPersistentProcess?.tabActions && (this._shellLaunchConfig.tabActions = this._shellLaunchConfig.attachPersistentProcess.tabActions), this.shellLaunchConfig.cwd) {
            const K = typeof this._shellLaunchConfig.cwd == "string" ? st.from({
              scheme: Mt.file,
              path: this._shellLaunchConfig.cwd
            }) : this._shellLaunchConfig.cwd;
            K && (this._workspaceFolder = this._workspaceContextService.getWorkspaceFolder(K) ?? void 0);
          }
          if (!this._workspaceFolder) {
            const K = this._historyService.getLastActiveWorkspaceRoot();
            this._workspaceFolder = K ? this._workspaceContextService.getWorkspaceFolder(K) ?? void 0 : void 0;
          }
          const $ = this._register(n.createScoped(this._wrapperElement));
          this._scopedContextKeyService = $, this._scopedInstantiationService = this._register(r.createChild(new EW([Dr, $]))), this._terminalFocusContextKey = is.focus.bindTo($), this._terminalHasFixedWidth = is.terminalHasFixedWidth.bindTo($), this._terminalHasTextContextKey = is.textSelected.bindTo($), this._terminalAltBufferActiveContextKey = is.altBufferActive.bindTo($), this._terminalShellIntegrationEnabledContextKey = is.terminalShellIntegrationEnabled.bindTo($), this._logService.trace(`terminalInstance#ctor (instanceId: ${this.instanceId})`, this._shellLaunchConfig), this._register(this.capabilities.onDidAddCapabilityType(K => this._logService.debug("terminalInstance added capability", K))), this._register(this.capabilities.onDidRemoveCapabilityType(K => this._logService.debug("terminalInstance removed capability", K)));
          const H = this._register(new ua());
          this._register(this.capabilities.onDidAddCapabilityType(K => {
            if (H.get(K)?.dispose(), K === 0) {
              const G = this.capabilities.get(K);
              G && H.set(K, G.onDidChangeCwd(Y => {
                this._cwd = Y, this._setTitle(this.title, ome.Config), this._refreshShellIntegrationInfoStatus();
              }));
            }
            if (K === 2) {
              const G = this.capabilities.get(K);
              if (G) {
                G.promptInputModel.setShellType(this.shellType);
                const Y = new Pt();
                Y.add(sn.any(G.promptInputModel.onDidStartInput, G.promptInputModel.onDidChangeInput, G.promptInputModel.onDidFinishInput)(() => {
                  this._labelComputer?.refreshLabel(this), this._refreshShellIntegrationInfoStatus();
                })), H.set(K, Y);
              }
            }
            if (K === 6) {
              const G = this.capabilities.get(K);
              G && H.set(K, G.onPromptTypeChanged(() => {
                this._labelComputer?.refreshLabel(this), this._refreshShellIntegrationInfoStatus();
              }));
            }
          })), this._register(this.onDidChangeShellType(() => this._refreshShellIntegrationInfoStatus())), this._register(this.capabilities.onDidRemoveCapabilityType(K => {
            H.get(K)?.dispose();
          })), !this.shellLaunchConfig.executable && !this._workbenchEnvironmentService.remoteAuthority && this._terminalProfileResolverService.resolveIcon(this._shellLaunchConfig, Hf), this._icon = e.attachPersistentProcess?.icon || e.icon, this.shellLaunchConfig.customPtyImplementation && this._setTitle(this._shellLaunchConfig.name, ome.Api), this.statusList = this._register(this._scopedInstantiationService.createInstance(Kbs)), this._initDimensions(), this._processManager = this._createProcessManager(), this._containerReadyBarrier = new Aei(100), this._attachBarrier = new Aei(1e3), this._xtermReadyPromise = this._createXterm(), this._xtermReadyPromise.then(async () => {
            await this._containerReadyBarrier.wait();
            let K;
            const G = !this.shellLaunchConfig.customPtyImplementation && this._terminalConfigurationService.config.shellIntegration?.enabled && !this.shellLaunchConfig.executable;
            if (G && this.shellLaunchConfig.attachPersistentProcess) this._processManager.getBackendOS().then(Y => this._terminalProfileResolverService.getDefaultProfile({
              remoteAuthority: this.remoteAuthority,
              os: Y
            })).then(Y => {
              this.shellLaunchConfig.executable ??= Y.path, this.shellLaunchConfig.args ??= Y.args;
            }, Sr);else if (G) {
              K = await this._processManager.getBackendOS();
              const Y = await this._terminalProfileResolverService.getDefaultProfile({
                remoteAuthority: this.remoteAuthority,
                os: K
              });
              this.shellLaunchConfig.executable = Y.path, this.shellLaunchConfig.args = Y.args, this.shellLaunchConfig.icon ??= Y.icon, this.shellLaunchConfig.color ??= Y.color, this.shellLaunchConfig.env ??= Y.env;
            }
            K && this.shellLaunchConfig.executable && this.setShellType(pI0(K, this.shellLaunchConfig.executable)), await this._createProcess(), this.shellLaunchConfig.attachPersistentProcess && (this._cwd = this.shellLaunchConfig.attachPersistentProcess.cwd, this._setTitle(this.shellLaunchConfig.attachPersistentProcess.title, this.shellLaunchConfig.attachPersistentProcess.titleSource), this.setShellType(this.shellType)), this._fixedCols && (await this._addScrollbar());
          }).catch(K => {
            if (!this.isDisposed) throw K;
          }), this._register(this._configurationService.onDidChangeConfiguration(async K => {
            K.affectsConfiguration("accessibility.verbosity.terminal") && this._setAriaLabel(this.xterm?.raw, this._instanceId, this.title), K.affectsConfiguration("terminal.integrated") && (this.updateConfig(), this.setVisible(this._isVisible)), ["terminal.integrated.fontSize", "terminal.integrated.fontFamily", "terminal.integrated.fontWeight", "terminal.integrated.fontWeightBold", "terminal.integrated.letterSpacing", "terminal.integrated.lineHeight", "editor.fontFamily"].some(Y => K.affectsConfiguration(Y)) && (this._layoutSettingsChanged = !0, await this._resize()), K.affectsConfiguration("terminal.integrated.unicodeVersion") && this._updateUnicodeVersion(), K.affectsConfiguration("editor.accessibilitySupport") && this.updateAccessibilitySupport(), (K.affectsConfiguration("terminal.integrated.tabs.title") || K.affectsConfiguration("terminal.integrated.tabs.separator") || K.affectsConfiguration("terminal.integrated.tabs.description")) && this._labelComputer?.refreshLabel(this);
          })), this._registerLayoutSettingsInvalidators(), this._register(this._workspaceContextService.onDidChangeWorkspaceFolders(() => this._labelComputer?.refreshLabel(this)));
          let W = Qr(this._container).setTimeout(() => {
            W = void 0, this._initialDataEvents = void 0, this._initialDataEventsListener.clear();
          }, 1e4);
          this._register(On(() => {
            W && Qr(this._container).clearTimeout(W);
          }));
          const z = abs.getTerminalContributions();
          for (const K of z) {
            if (this._contributions.has(K.id)) {
              Sr(new Error(`Cannot have two terminal contributions with the same id ${K.id}`));
              continue;
            }
            let G;
            try {
              G = this._register(this._scopedInstantiationService.createInstance(K.ctor, {
                instance: this,
                processManager: this._processManager,
                widgetManager: this._widgetManager
              })), this._contributions.set(K.id, G);
            } catch (Y) {
              Sr(Y);
            }
            this._xtermReadyPromise.then(Y => {
              Y && !this.isDisposed && G.xtermReady?.(Y);
            }), this._register(this.onDisposed(() => {
              G.dispose(), this._contributions.delete(K.id), "instance" in G && delete G.instance, "_instance" in G && delete G._instance;
            }));
          }
        }
        get xtermReadyPromise() {
          return this._xtermReadyPromise;
        }
        get domElement() {
          return this._wrapperElement;
        }
        get usedShellIntegrationInjection() {
          return this._usedShellIntegrationInjection;
        }
        get shellIntegrationInjectionFailureReason() {
          return this._shellIntegrationInjectionInfo;
        }
        pauseInputEvents(t) {
          this._pauseInputEventBarrier = t;
        }
        get store() {
          return this._store;
        }
        get extEnvironmentVariableCollection() {
          return this._processManager.extEnvironmentVariableCollection;
        }
        get waitOnExit() {
          return this._shellLaunchConfig.attachPersistentProcess?.waitOnExit || this._shellLaunchConfig.waitOnExit;
        }
        set waitOnExit(t) {
          this._shellLaunchConfig.waitOnExit = t;
        }
        get targetRef() {
          return this._targetRef;
        }
        get target() {
          return this._targetRef.object;
        }
        set target(t) {
          this._targetRef.object = t, this._onDidChangeTarget.fire(t);
        }
        get instanceId() {
          return this._instanceId;
        }
        get createdAt() {
          return this._createdAt;
        }
        get resource() {
          return this._resource;
        }
        get cols() {
          return this._fixedCols !== void 0 ? this._fixedCols : this._dimensionsOverride && this._dimensionsOverride.cols ? this._dimensionsOverride.forceExactSize ? this._dimensionsOverride.cols : Math.min(Math.max(this._dimensionsOverride.cols, 2), this._cols) : this._cols;
        }
        get rows() {
          return this._fixedRows !== void 0 ? this._fixedRows : this._dimensionsOverride && this._dimensionsOverride.rows ? this._dimensionsOverride.forceExactSize ? this._dimensionsOverride.rows : Math.min(Math.max(this._dimensionsOverride.rows, 2), this._rows) : this._rows;
        }
        get isDisposed() {
          return this._store.isDisposed;
        }
        get fixedCols() {
          return this._fixedCols;
        }
        get fixedRows() {
          return this._fixedRows;
        }
        get maxCols() {
          return this._cols;
        }
        get maxRows() {
          return this._rows;
        }
        get processId() {
          return this._processManager.shellProcessId;
        }
        get processReady() {
          return this._processManager.ptyProcessReady;
        }
        get hasChildProcesses() {
          return this.shellLaunchConfig.attachPersistentProcess?.hasChildProcesses || this._processManager.hasChildProcesses;
        }
        get reconnectionProperties() {
          return this.shellLaunchConfig.attachPersistentProcess?.reconnectionProperties || this.shellLaunchConfig.reconnectionProperties;
        }
        get areLinksReady() {
          return this._areLinksReady;
        }
        get initialDataEvents() {
          return this._initialDataEvents;
        }
        get exitCode() {
          return this._exitCode;
        }
        get exitReason() {
          return this._exitReason;
        }
        get hadFocusOnExit() {
          return this._hadFocusOnExit;
        }
        get isTitleSetByProcess() {
          return !!this._messageTitleDisposable.value;
        }
        get shellLaunchConfig() {
          return this._shellLaunchConfig;
        }
        get shellType() {
          return this._shellType;
        }
        get os() {
          return this._processManager.os;
        }
        get isRemote() {
          return this._processManager.remoteAuthority !== void 0;
        }
        get remoteAuthority() {
          return this._processManager.remoteAuthority;
        }
        get hasFocus() {
          return ooe(this._wrapperElement);
        }
        get isVisible() {
          return this._isVisible;
        }
        get title() {
          return this._title;
        }
        get titleSource() {
          return this._titleSource;
        }
        get icon() {
          return this._getIcon();
        }
        get color() {
          return this._getColor();
        }
        get hasContributedAttention() {
          return this._someContributionState(t => t.hasAttention === !0);
        }
        get hasContributedActions() {
          return this._someContributionState(t => t.hasActions === !0);
        }
        get processName() {
          return this._processName;
        }
        get sequence() {
          return this._sequence;
        }
        get staticTitle() {
          return this._staticTitle;
        }
        get progressState() {
          return this.xterm?.progressState;
        }
        get workspaceFolder() {
          return this._workspaceFolder;
        }
        get cwd() {
          return this._cwd;
        }
        get initialCwd() {
          return this._initialCwd;
        }
        get description() {
          if (this._description) return this._description;
          switch (this.shellLaunchConfig.attachPersistentProcess?.type || this.shellLaunchConfig.type) {
            case "Task":
              return jg.typeTask;
            case "Local":
              return jg.typeLocal;
            default:
              return;
          }
        }
        get userHome() {
          return this._userHome;
        }
        get shellIntegrationNonce() {
          return this._processManager.shellIntegrationNonce;
        }
        get injectedArgs() {
          return this._injectedArgs;
        }
        get cursorAttachOptions() {
          return this._cursorAttachOptions;
        }
        get onExit() {
          return this._onExit.event;
        }
        get onDisposed() {
          return this._onDisposed.event;
        }
        get onProcessIdReady() {
          return this._onProcessIdReady.event;
        }
        get onProcessReplayComplete() {
          return this._onProcessReplayComplete.event;
        }
        get onTitleChanged() {
          return this._onTitleChanged.event;
        }
        get onIconChanged() {
          return this._onIconChanged.event;
        }
        get onWillData() {
          return this._onWillData.event;
        }
        get onData() {
          return this._onData.event;
        }
        get onDidData() {
          return this._onDidData.event;
        }
        get onBinary() {
          return this._onBinary.event;
        }
        get onRequestExtHostProcess() {
          return this._onRequestExtHostProcess.event;
        }
        get onDimensionsChanged() {
          return this._onDimensionsChanged.event;
        }
        get onMaximumDimensionsChanged() {
          return this._onMaximumDimensionsChanged.event;
        }
        get onDidFocus() {
          return this._onDidFocus.event;
        }
        get onDidRequestFocus() {
          return this._onDidRequestFocus.event;
        }
        get onDidBlur() {
          return this._onDidBlur.event;
        }
        get onDidInputData() {
          return this._onDidInputData.event;
        }
        get onDidChangeSelection() {
          return this._onDidChangeSelection.event;
        }
        get onRequestAddInstanceToGroup() {
          return this._onRequestAddInstanceToGroup.event;
        }
        get onDidChangeHasChildProcesses() {
          return this._onDidChangeHasChildProcesses.event;
        }
        get onDidExecuteText() {
          return this._onDidExecuteText.event;
        }
        get onDidChangeTarget() {
          return this._onDidChangeTarget.event;
        }
        get onDidSendText() {
          return this._onDidSendText.event;
        }
        get onDidChangeShellType() {
          return this._onDidChangeShellType.event;
        }
        get onDidChangeVisibility() {
          return this._onDidChangeVisibility.event;
        }
        get onLineData() {
          return this._onLineData.event;
        }
        getContribution(t) {
          return this._contributions.get(t);
        }
        setTopUiContributionHeight(t, e) {
          e <= 0 ? this._topUiContributionHeights.delete(t) : this._topUiContributionHeights.set(t, e), this._lastLayoutDimensions ? this.layout(this._lastLayoutDimensions) : this._resize();
        }
        clearLine() {
          this.xterm?.raw.write("\x1B[2K"), this.xterm?.raw.write("\r");
        }
        interrupt() {
          this.os === Ju.Windows ? this.sendText("q", !1) : this.sendText("", !1);
        }
        async parseCommand(t) {
          let e = this.capabilities.get(2);
          if (!e && (this._processManager.processState === 1 || this._processManager.processState === 2)) {
            const i = new Pt();
            await Promise.race([new Promise(r => {
              i.add(this.capabilities.onDidAddCapabilityType(s => {
                s === 2 && (e = this.capabilities.get(2), r());
              }));
            }), pd(2e3)]), i.dispose();
          }
          if (!e) return;
          const n = t ?? (this.xterm?.raw.buffer.normal.length ?? 1) - 1;
          return this.capabilities.get(3), e.currentCommand ? e.currentCommand : e.getCommandForLine(n);
        }
        async _getAllLinesContent() {
          const t = this.xterm?.getBufferLength();
          if (t !== void 0) return this.xterm?.getBufferLines(0, t).join(`
`);
        }
        setContributionState(t, e) {
          const n = this._contributionStates.get(t);
          n === e || dI0(n, e) || (e ? this._contributionStates.set(t, e) : this._contributionStates.delete(t), this._onIconChanged.fire({
            instance: this,
            userInitiated: !1
          }));
        }
        _getIcon() {
          const t = this._getContributedIcon();
          return t || (this._icon || (this._icon = this._processManager.processState >= 2 ? x6e().getIcon(this._configurationService.getValue("terminal.integrated.tabs.defaultIcon")) : void 0), this._icon);
        }
        _getContributedIcon() {
          for (const t of this._contributionStates.values()) if (t.icon) return t.icon;
        }
        _someContributionState(t) {
          for (const e of this._contributionStates.values()) if (t(e)) return !0;
          return !1;
        }
        _getColor() {
          if (this.shellLaunchConfig.color) return this.shellLaunchConfig.color;
          if (this.shellLaunchConfig?.attachPersistentProcess?.color) return this.shellLaunchConfig.attachPersistentProcess.color;
          this._processManager.processState >= 2;
        }
        _initDimensions() {
          if (!this._container) {
            this._cols = 80, this._rows = 30;
            return;
          }
          const t = Qr(this._xtermWrapperElement).getComputedStyle(this._xtermWrapperElement),
            e = parseInt(t.width),
            n = parseInt(t.height);
          this._evaluateColsAndRows(e, n);
        }
        _evaluateColsAndRows(t, e) {
          if (!t || !e) return this._setLastKnownColsAndRows(), null;
          const n = this._getDimension(t, e);
          if (!n) return this._setLastKnownColsAndRows(), null;
          const i = this.xterm ? this.xterm.getFont() : this._terminalConfigurationService.getFont(Qr(this.domElement)),
            r = cI0(Qr(this.domElement), i, n.width, n.height);
          return r ? ((this._cols !== r.cols || this._rows !== r.rows) && (this._cols = r.cols, this._rows = r.rows, this._fireMaximumDimensionsChanged()), n.width) : (this._setLastKnownColsAndRows(), null);
        }
        _setLastKnownColsAndRows() {
          gU._lastKnownGridDimensions && (this._cols = gU._lastKnownGridDimensions.cols, this._rows = gU._lastKnownGridDimensions.rows);
        }
        _fireMaximumDimensionsChanged() {
          this._onMaximumDimensionsChanged.fire();
        }
        _getDimension(t, e) {
          const n = this.xterm ? this.xterm.getFont() : this._terminalConfigurationService.getFont(Qr(this.domElement));
          if (!n || !n.charWidth || !n.charHeight || !this.xterm?.raw.element) return;
          const i = Qr(this.xterm.raw.element).getComputedStyle(this.xterm.raw.element),
            r = parseInt(i.paddingLeft) + parseInt(i.paddingRight) + 14,
            s = parseInt(i.paddingTop) + parseInt(i.paddingBottom);
          return gU._lastKnownCanvasDimensions = new ed(Math.min(4096, t - r), e - s + (this._hasScrollBar && this._horizontalScrollbar ? -5 : 0)), gU._lastKnownCanvasDimensions;
        }
        _flashReadOnlyTerminal() {
          this._wrapperElement && (this._readOnlyFlashTimeout && clearTimeout(this._readOnlyFlashTimeout), this._wrapperElement.classList.remove("flash-read-only"), this._wrapperElement.offsetWidth, this._wrapperElement.classList.add("flash-read-only"), this._readOnlyFlashTimeout = setTimeout(() => {
            this._wrapperElement?.classList.remove("flash-read-only");
          }, 300));
        }
        get persistentProcessId() {
          return this._processManager.persistentProcessId;
        }
        get shouldPersist() {
          return this._processManager.shouldPersist && !this.shellLaunchConfig.isTransient && (!this.reconnectionProperties || this._configurationService.getValue("task.reconnection") === !0);
        }
        static getXtermConstructor(t, e) {
          const n = t.lookupKeybinding(Zfs.A11yFocusAccessibleBuffer, e);
          return bys || (bys = x_.withAsyncBody(async i => {
            const r = (await Lie("@xterm/xterm", "lib/xterm.js")).Terminal;
            r.strings.promptLabel = D(10289, null), r.strings.tooMuchOutput = n ? D(10290, null, n.getLabel()) : D(10291, null), i(r);
          }), bys);
        }
        async _createXterm() {
          const t = await gU.getXtermConstructor(this._keybindingService, this._contextKeyService);
          if (this.isDisposed) return;
          const e = this.shellLaunchConfig.executable === void 0 || this.shellType === void 0 || !jrg.includes(this.shellType),
            n = this._scopedInstantiationService.createInstance(R9e, t, {
              cols: this._cols,
              rows: this._rows,
              xtermColorProvider: this._scopedInstantiationService.createInstance(ODi, this._targetRef),
              capabilities: this.capabilities,
              shellIntegrationNonce: this._processManager.shellIntegrationNonce,
              disableShellIntegrationReporting: e,
              nativeOptions: this._shellLaunchConfig.convertEol ? {
                convertEol: !0
              } : void 0,
              terminalUri: this.resource,
              terminalInstanceGetter: () => this
            }, this.onDidExecuteText);
          this.xterm = n, this._resizeDebouncer = this._register(new brg(() => this._isVisible, () => n, async (s, o) => {
            n.raw.resize(s, o), await this._updatePtyDimensions(n.raw);
          }, async s => {
            n.raw.resize(s, n.raw.rows), await this._updatePtyDimensions(n.raw);
          }, async s => {
            n.raw.resize(n.raw.cols, s), await this._updatePtyDimensions(n.raw);
          })), this._register(On(() => this._resizeDebouncer = void 0)), this.updateAccessibilitySupport(), this._register(this.xterm.onDidRequestRunCommand(s => {
            this.sendText(s.command.command, !s.noNewLine);
          })), this._register(this.xterm.onDidRequestRefreshDimensions(() => {
            this._lastLayoutDimensions && this.layout(this._lastLayoutDimensions);
          }));
          const i = this._shellLaunchConfig.initialText ? new Promise(s => this._writeInitialText(n, s)) : void 0,
            r = this._register(new yrg(i));
          if (this._register(r.onLineData(s => this._onLineData.fire(s))), this._lineDataEventAddon = r, $l(() => {
            this._register(n.raw.onBell(() => {
              (this._configurationService.getValue("terminal.integrated.enableBell") || this._configurationService.getValue("terminal.integrated.enableVisualBell")) && this.statusList.add({
                id: "bell",
                severity: ii.Warning,
                icon: yt.bell,
                tooltip: D(10292, null)
              }, this._terminalConfigurationService.config.bellDuration), this._accessibilitySignalService.playSignal(Nb.terminalBell);
            }));
          }, 1e3, this._store), this._register(n.raw.onSelectionChange(() => this._onDidChangeSelection.fire(this))), this._register(n.raw.buffer.onBufferChange(() => this._refreshAltBufferContextKey())), this._register(this._processManager.onProcessData(s => this._onProcessData(s))), this._register(n.raw.onData(async s => {
            this._tooltipService.registerEvent("terminal.type"), await this._pauseInputEventBarrier?.wait(), await this._processManager.write(s), this._onDidInputData.fire(s);
          })), this._register(n.raw.onBinary(s => this._processManager.processBinary(s))), this._register(this._processManager.onProcessReady(async s => {
            const o = this._processManager._process;
            o?.onReadOnlyInput && this._register(o.onReadOnlyInput(() => {
              this._flashReadOnlyTerminal();
            })), s?.windowsPty?.backend === "conpty" && this._register(n.raw.parser.registerCsiHandler({
              final: "c"
            }, a => a.length === 0 || a.length === 1 && a[0] === 0 ? (this._processManager.write("\x1B[?61;4c"), !0) : !1)), this._processManager.os && r.setOperatingSystem(this._processManager.os), n.raw.options.windowsPty = s.windowsPty;
          })), this._register(this._processManager.onRestoreCommands(s => this.xterm?.shellIntegration.deserialize(s))), this._register(this._viewDescriptorService.onDidChangeLocation(({
            views: s
          }) => {
            s.some(o => o.id === OA) && n.refresh();
          })), this._register(n.onDidChangeProgress(() => this._labelComputer?.refreshLabel(this))), this._register(sn.runAndSubscribe(n.shellIntegration.onDidChangeSeenSequences, () => {
            n.shellIntegration.seenSequences.size > 0 && this._refreshShellIntegrationInfoStatus();
          })), !this.capabilities.has(0)) {
            let s = n.raw.onKey(o => {
              new tv(o.domEvent).equals(Xe.Enter) && this._updateProcessCwd();
            });
            this._register(this.capabilities.onDidAddCapabilityType(o => {
              o === 0 && (s?.dispose(), s = void 0);
            }));
          }
          return this._pathService.userHome().then(s => {
            this._userHome = s.fsPath;
          }), this._isVisible && this._open(), n;
        }
        _refreshShellIntegrationInfoStatus() {
          _E0(this);
        }
        async runCommand(t, e) {
          let n = this.capabilities.get(2);
          if (!n && (this._processManager.processState === 1 || this._processManager.processState === 2)) {
            const i = new Pt();
            await Promise.race([new Promise(r => {
              i.add(this.capabilities.onDidAddCapabilityType(s => {
                s === 2 && (n = this.capabilities.get(2), r());
              }));
            }), pd(2e3)]), i.dispose();
          }
          (!n || n.promptInputModel.value.length > 0) && (await this.sendText("", !1), await pd(100)), await this.sendText(t, e, !e);
        }
        detachFromElement() {
          this._wrapperElement.remove(), this._container = void 0, this._dndObserver.clear();
        }
        _setCursorAttachStyleClasses(t, e) {
          for (const i of this._cursorAttachStyleClasses.get(t) ?? []) t.classList.remove(i);
          const n = [];
          for (const i of new Set(e?.split(/\s+/).filter(Boolean) ?? [])) t.classList.contains(i) || (t.classList.add(i), n.push(i));
          this._cursorAttachStyleClasses.set(t, n);
        }
        _applyCursorAttachStyleSlots() {
          const t = this._cursorAttachOptions?.styleSlots;
          this._setCursorAttachStyleClasses(this._wrapperElement, t?.terminalWrapperClassName), this._setCursorAttachStyleClasses(this._xtermWrapperElement, t?.xtermWrapperClassName);
        }
        _applyXtermCursorAttachOptions() {
          this.xterm?.setDecorationsVisible(this._cursorAttachOptions?.decorationsVisible ?? !0);
        }
        attachToElement(t, e) {
          this._cursorAttachOptions = e, this._applyCursorAttachStyleSlots(), this._applyXtermCursorAttachOptions(), this._container !== t && (this._attachBarrier.isOpen() || this._attachBarrier.open(), this._container = t, this._container.appendChild(this._wrapperElement), this.xterm?.raw.element && (this._xtermWrapperElement.xterm = this.xterm.raw, this.xterm.attachToElement(this._xtermWrapperElement), this._applyXtermCursorAttachOptions()), this.xterm?.refresh(), setTimeout(() => {
            this._store.isDisposed || this._container !== t || this._initDragAndDrop(t);
          }, 0));
        }