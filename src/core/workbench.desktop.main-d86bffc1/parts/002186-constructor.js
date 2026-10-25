constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G) {
          super(), this._terminalShellTypeContextKey = e, this._shellLaunchConfig = t, this._contextKeyService = n, this._contextMenuService = i, this._instantiationService = r, this._terminalConfigurationService = s, this._terminalProfileResolverService = o, this._pathService = a, this._fileService = c, this._keybindingService = l, this._notificationService = u, this._preferencesService = h, this._viewsService = p, this._themeService = g, this._configurationService = f, this._logService = v, this._storageService = b, this._accessibilityService = y, this._productService = w, this._quickInputService = E, this._workbenchEnvironmentService = x, this._workspaceContextService = A, this._editorService = M, this._workspaceTrustRequestService = D, this._historyService = L, this._openerService = O, this._commandService = F, this._tooltipService = H, this._accessibilitySignalService = B, this._viewDescriptorService = G, this._contributions = new Map(), this._pressAnyKeyToCloseListener = this._register(new on()), this._latestXtermWriteData = 0, this._latestXtermParseData = 0, this._title = "", this._titleSource = ane.Process, this._topUiContributionHeights = new Map(), this._cursorAttachStyleClasses = new Map(), this._cols = 0, this._rows = 0, this._cwd = void 0, this._initialCwd = void 0, this._injectedArgs = void 0, this._layoutSettingsChanged = !0, this._areLinksReady = !1, this._initialDataEventsListener = this._register(new on()), this._initialDataEvents = [], this._contributionStates = new Map(), this._messageTitleDisposable = this._register(new on()), this._dndObserver = this._register(new on()), this._processName = "", this._usedShellIntegrationInjection = !1, this.capabilities = this._register(new sip()), this.disableLayout = !1, this._targetRef = new M6c(void 0), this._onExit = new be(), this._onDisposed = this._register(new be()), this._onProcessIdReady = this._register(new be()), this._onProcessReplayComplete = this._register(new be()), this._onTitleChanged = this._register(new be()), this._onIconChanged = this._register(new be()), this._onWillData = this._register(new be()), this._onData = this._register(new be()), this._onDidData = this._register(new be()), this._onBinary = this._register(new be()), this._onRequestExtHostProcess = this._register(new be()), this._onDimensionsChanged = this._register(new be()), this._onMaximumDimensionsChanged = this._register(new be()), this._onDidFocus = this._register(new be()), this._onDidRequestFocus = this._register(new be()), this._onDidBlur = this._register(new be()), this._onDidInputData = this._register(new be()), this._onDidChangeSelection = this._register(new be()), this._onRequestAddInstanceToGroup = this._register(new be()), this._onDidChangeHasChildProcesses = this._register(new be()), this._onDidExecuteText = this._register(new be()), this._onDidChangeTarget = this._register(new be()), this._onDidSendText = this._register(new be()), this._onDidChangeShellType = this._register(new be()), this._onDidChangeVisibility = this._register(new be()), this._onLineData = this._register(new be({
            onDidAddFirstListener: async () => (this.xterm ?? (await this._xtermReadyPromise))?.raw.loadAddon(this._lineDataEventAddon)
          })), this.sessionId = zn(), this._wrapperElement = ze("div.terminal-wrapper"), this._xtermWrapperElement = ze("div.xterm-wrapper"), this._wrapperElement.appendChild(this._xtermWrapperElement), this._wrapperElement.style.display = "flex", this._wrapperElement.style.flexDirection = "column", this._xtermWrapperElement.style.flexGrow = "1", this._xtermWrapperElement.style.flexShrink = "1", this._xtermWrapperElement.style.minHeight = "0", this._widgetManager = this._register(r.createInstance(E6o)), this._isExiting = !1, this._hadFocusOnExit = !1, this._isVisible = !1, this._instanceId = S9._instanceIdCounter++, this._createdAt = Date.now(), this._hasHadInput = !1, this._fixedRows = t.attachPersistentProcess?.fixedDimensions?.rows, this._fixedCols = t.attachPersistentProcess?.fixedDimensions?.cols, this._shellLaunchConfig.shellIntegrationEnvironmentReporting = this._configurationService.getValue("terminal.integrated.shellIntegration.environmentReporting");
          const j = Pnr(this._workspaceContextService.getWorkspace());
          if (this._resource = $sp(j, this.instanceId, this.title), this._shellLaunchConfig.attachPersistentProcess?.hideFromUser && (this._shellLaunchConfig.hideFromUser = this._shellLaunchConfig.attachPersistentProcess.hideFromUser), this._shellLaunchConfig.attachPersistentProcess?.isFeatureTerminal && (this._shellLaunchConfig.isFeatureTerminal = this._shellLaunchConfig.attachPersistentProcess.isFeatureTerminal), this._shellLaunchConfig.attachPersistentProcess?.type && (this._shellLaunchConfig.type = this._shellLaunchConfig.attachPersistentProcess.type), this._shellLaunchConfig.attachPersistentProcess?.tabActions && (this._shellLaunchConfig.tabActions = this._shellLaunchConfig.attachPersistentProcess.tabActions), this.shellLaunchConfig.cwd) {
            const X = typeof this._shellLaunchConfig.cwd == "string" ? Ae.from({
              scheme: ft.file,
              path: this._shellLaunchConfig.cwd
            }) : this._shellLaunchConfig.cwd;
            X && (this._workspaceFolder = this._workspaceContextService.getWorkspaceFolder(X) ?? void 0);
          }
          if (!this._workspaceFolder) {
            const X = this._historyService.getLastActiveWorkspaceRoot();
            this._workspaceFolder = X ? this._workspaceContextService.getWorkspaceFolder(X) ?? void 0 : void 0;
          }
          const q = this._register(n.createScoped(this._wrapperElement));
          this._scopedContextKeyService = q, this._scopedInstantiationService = this._register(r.createChild(new wy([Tn, q]))), this._terminalFocusContextKey = Or.focus.bindTo(q), this._terminalHasFixedWidth = Or.terminalHasFixedWidth.bindTo(q), this._terminalHasTextContextKey = Or.textSelected.bindTo(q), this._terminalAltBufferActiveContextKey = Or.altBufferActive.bindTo(q), this._terminalShellIntegrationEnabledContextKey = Or.terminalShellIntegrationEnabled.bindTo(q), this._logService.trace(`terminalInstance#ctor (instanceId: ${this.instanceId})`, this._shellLaunchConfig), this._register(this.capabilities.onDidAddCapabilityType(X => this._logService.debug("terminalInstance added capability", X))), this._register(this.capabilities.onDidRemoveCapabilityType(X => this._logService.debug("terminalInstance removed capability", X)));
          const z = this._register(new fo());
          this._register(this.capabilities.onDidAddCapabilityType(X => {
            if (z.get(X)?.dispose(), X === 0) {
              const K = this.capabilities.get(X);
              K && z.set(X, K.onDidChangeCwd(Q => {
                this._cwd = Q, this._setTitle(this.title, ane.Config), this._refreshShellIntegrationInfoStatus();
              }));
            }
            if (X === 2) {
              const K = this.capabilities.get(X);
              if (K) {
                K.promptInputModel.setShellType(this.shellType);
                const Q = new We();
                Q.add(It.any(K.promptInputModel.onDidStartInput, K.promptInputModel.onDidChangeInput, K.promptInputModel.onDidFinishInput)(() => {
                  this._labelComputer?.refreshLabel(this), this._refreshShellIntegrationInfoStatus();
                })), z.set(X, Q);
              }
            }
            if (X === 6) {
              const K = this.capabilities.get(X);
              K && z.set(X, K.onPromptTypeChanged(() => {
                this._labelComputer?.refreshLabel(this), this._refreshShellIntegrationInfoStatus();
              }));
            }
          })), this._register(this.onDidChangeShellType(() => this._refreshShellIntegrationInfoStatus())), this._register(this.capabilities.onDidRemoveCapabilityType(X => {
            z.get(X)?.dispose();
          })), !this.shellLaunchConfig.executable && !this._workbenchEnvironmentService.remoteAuthority && this._terminalProfileResolverService.resolveIcon(this._shellLaunchConfig, dp), this._icon = t.attachPersistentProcess?.icon || t.icon, this.shellLaunchConfig.customPtyImplementation && this._setTitle(this._shellLaunchConfig.name, ane.Api), this.statusList = this._register(this._scopedInstantiationService.createInstance(rdr)), this._initDimensions(), this._processManager = this._createProcessManager(), this._containerReadyBarrier = new t_n(100), this._attachBarrier = new t_n(1e3), this._xtermReadyPromise = this._createXterm(), this._xtermReadyPromise.then(async () => {
            await this._containerReadyBarrier.wait();
            let X;
            const K = !this.shellLaunchConfig.customPtyImplementation && this._terminalConfigurationService.config.shellIntegration?.enabled && !this.shellLaunchConfig.executable;
            if (K && this.shellLaunchConfig.attachPersistentProcess) this._processManager.getBackendOS().then(Q => this._terminalProfileResolverService.getDefaultProfile({
              remoteAuthority: this.remoteAuthority,
              os: Q
            })).then(Q => {
              this.shellLaunchConfig.executable ??= Q.path, this.shellLaunchConfig.args ??= Q.args;
            }, Vr);else if (K) {
              X = await this._processManager.getBackendOS();
              const Q = await this._terminalProfileResolverService.getDefaultProfile({
                remoteAuthority: this.remoteAuthority,
                os: X
              });
              this.shellLaunchConfig.executable = Q.path, this.shellLaunchConfig.args = Q.args, this.shellLaunchConfig.icon ??= Q.icon, this.shellLaunchConfig.color ??= Q.color, this.shellLaunchConfig.env ??= Q.env;
            }
            X && this.shellLaunchConfig.executable && this.setShellType(Wz_(X, this.shellLaunchConfig.executable)), await this._createProcess(), this.shellLaunchConfig.attachPersistentProcess && (this._cwd = this.shellLaunchConfig.attachPersistentProcess.cwd, this._setTitle(this.shellLaunchConfig.attachPersistentProcess.title, this.shellLaunchConfig.attachPersistentProcess.titleSource), this.setShellType(this.shellType)), this._fixedCols && (await this._addScrollbar());
          }).catch(X => {
            if (!this.isDisposed) throw X;
          }), this._register(this._configurationService.onDidChangeConfiguration(async X => {
            X.affectsConfiguration("accessibility.verbosity.terminal") && this._setAriaLabel(this.xterm?.raw, this._instanceId, this.title), X.affectsConfiguration("terminal.integrated") && (this.updateConfig(), this.setVisible(this._isVisible)), ["terminal.integrated.fontSize", "terminal.integrated.fontFamily", "terminal.integrated.fontWeight", "terminal.integrated.fontWeightBold", "terminal.integrated.letterSpacing", "terminal.integrated.lineHeight", "editor.fontFamily"].some(Q => X.affectsConfiguration(Q)) && (this._layoutSettingsChanged = !0, await this._resize()), X.affectsConfiguration("terminal.integrated.unicodeVersion") && this._updateUnicodeVersion(), X.affectsConfiguration("editor.accessibilitySupport") && this.updateAccessibilitySupport(), (X.affectsConfiguration("terminal.integrated.tabs.title") || X.affectsConfiguration("terminal.integrated.tabs.separator") || X.affectsConfiguration("terminal.integrated.tabs.description")) && this._labelComputer?.refreshLabel(this);
          })), this._registerLayoutSettingsInvalidators(), this._register(this._workspaceContextService.onDidChangeWorkspaceFolders(() => this._labelComputer?.refreshLabel(this)));
          let Y = Ii(this._container).setTimeout(() => {
            Y = void 0, this._initialDataEvents = void 0, this._initialDataEventsListener.clear();
          }, 1e4);
          this._register(en(() => {
            Y && Ii(this._container).clearTimeout(Y);
          }));
          const Z = pur.getTerminalContributions();
          for (const X of Z) {
            if (this._contributions.has(X.id)) {
              Vr(new Error(`Cannot have two terminal contributions with the same id ${X.id}`));
              continue;
            }
            let K;
            try {
              K = this._register(this._scopedInstantiationService.createInstance(X.ctor, {
                instance: this,
                processManager: this._processManager,
                widgetManager: this._widgetManager
              })), this._contributions.set(X.id, K);
            } catch (Q) {
              Vr(Q);
            }
            this._xtermReadyPromise.then(Q => {
              Q && !this.isDisposed && K.xtermReady?.(Q);
            }), this._register(this.onDisposed(() => {
              K.dispose(), this._contributions.delete(X.id), "instance" in K && delete K.instance, "_instance" in K && delete K._instance;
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
        pauseInputEvents(e) {
          this._pauseInputEventBarrier = e;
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
        set waitOnExit(e) {
          this._shellLaunchConfig.waitOnExit = e;
        }
        get targetRef() {
          return this._targetRef;
        }
        get target() {
          return this._targetRef.object;
        }
        set target(e) {
          this._targetRef.object = e, this._onDidChangeTarget.fire(e);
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
          return SM(this._wrapperElement);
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
          return this._someContributionState(e => e.hasAttention === !0);
        }
        get hasContributedActions() {
          return this._someContributionState(e => e.hasActions === !0);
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
              return Bm.typeTask;
            case "Local":
              return Bm.typeLocal;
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
        getContribution(e) {
          return this._contributions.get(e);
        }
        setTopUiContributionHeight(e, t) {
          t <= 0 ? this._topUiContributionHeights.delete(e) : this._topUiContributionHeights.set(e, t), this._lastLayoutDimensions ? this.layout(this._lastLayoutDimensions) : this._resize();
        }
        clearLine() {
          this.xterm?.raw.write("\x1B[2K"), this.xterm?.raw.write("\r");
        }
        interrupt() {
          this.os === Wl.Windows ? this.sendText("q", !1) : this.sendText("", !1);
        }
        async parseCommand(e) {
          let t = this.capabilities.get(2);
          if (!t && (this._processManager.processState === 1 || this._processManager.processState === 2)) {
            const i = new We();
            await Promise.race([new Promise(r => {
              i.add(this.capabilities.onDidAddCapabilityType(s => {
                s === 2 && (t = this.capabilities.get(2), r());
              }));
            }), $l(2e3)]), i.dispose();
          }
          if (!t) return;
          const n = e ?? (this.xterm?.raw.buffer.normal.length ?? 1) - 1;
          return this.capabilities.get(3), t.currentCommand ? t.currentCommand : t.getCommandForLine(n);
        }
        async _getAllLinesContent() {
          const e = this.xterm?.getBufferLength();
          if (e !== void 0) return this.xterm?.getBufferLines(0, e).join(`
`);
        }
        setContributionState(e, t) {
          const n = this._contributionStates.get(e);
          n === t || $z_(n, t) || (t ? this._contributionStates.set(e, t) : this._contributionStates.delete(e), this._onIconChanged.fire({
            instance: this,
            userInitiated: !1
          }));
        }
        _getIcon() {
          const e = this._getContributedIcon();
          return e || (this._icon || (this._icon = this._processManager.processState >= 2 ? u0e().getIcon(this._configurationService.getValue("terminal.integrated.tabs.defaultIcon")) : void 0), this._icon);
        }
        _getContributedIcon() {
          for (const e of this._contributionStates.values()) if (e.icon) return e.icon;
        }
        _someContributionState(e) {
          for (const t of this._contributionStates.values()) if (e(t)) return !0;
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
          const e = Ii(this._xtermWrapperElement).getComputedStyle(this._xtermWrapperElement),
            t = parseInt(e.width),
            n = parseInt(e.height);
          this._evaluateColsAndRows(t, n);
        }
        _evaluateColsAndRows(e, t) {
          if (!e || !t) return this._setLastKnownColsAndRows(), null;
          const n = this._getDimension(e, t);
          if (!n) return this._setLastKnownColsAndRows(), null;
          const i = this.xterm ? this.xterm.getFont() : this._terminalConfigurationService.getFont(Ii(this.domElement)),
            r = Wop(Ii(this.domElement), i, n.width, n.height);
          return r ? ((this._cols !== r.cols || this._rows !== r.rows) && (this._cols = r.cols, this._rows = r.rows, this._fireMaximumDimensionsChanged()), n.width) : (this._setLastKnownColsAndRows(), null);
        }
        _setLastKnownColsAndRows() {
          S9._lastKnownGridDimensions && (this._cols = S9._lastKnownGridDimensions.cols, this._rows = S9._lastKnownGridDimensions.rows);
        }
        _fireMaximumDimensionsChanged() {
          this._onMaximumDimensionsChanged.fire();
        }
        _getDimension(e, t) {
          const n = this.xterm ? this.xterm.getFont() : this._terminalConfigurationService.getFont(Ii(this.domElement));
          if (!n || !n.charWidth || !n.charHeight || !this.xterm?.raw.element) return;
          const i = Ii(this.xterm.raw.element).getComputedStyle(this.xterm.raw.element),
            r = parseInt(i.paddingLeft) + parseInt(i.paddingRight) + 14,
            s = parseInt(i.paddingTop) + parseInt(i.paddingBottom);
          return S9._lastKnownCanvasDimensions = new Pc(Math.min(4096, e - r), t - s + (this._hasScrollBar && this._horizontalScrollbar ? -5 : 0)), S9._lastKnownCanvasDimensions;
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
        static getXtermConstructor(e, t) {
          const n = e.lookupKeybinding(Har.A11yFocusAccessibleBuffer, t);
          return Rdr || (Rdr = Lm.withAsyncBody(async i => {
            const r = (await Mz("@xterm/xterm", "lib/xterm.js")).Terminal;
            r.strings.promptLabel = k(10289, null), r.strings.tooMuchOutput = n ? k(10290, null, n.getLabel()) : k(10291, null), i(r);
          }), Rdr);
        }
        async _createXterm() {
          const e = await S9.getXtermConstructor(this._keybindingService, this._contextKeyService);
          if (this.isDisposed) return;
          const t = this.shellLaunchConfig.executable === void 0 || this.shellType === void 0 || !jop.includes(this.shellType),
            n = this._scopedInstantiationService.createInstance(eIe, e, {
              cols: this._cols,
              rows: this._rows,
              xtermColorProvider: this._scopedInstantiationService.createInstance(e7n, this._targetRef),
              capabilities: this.capabilities,
              shellIntegrationNonce: this._processManager.shellIntegrationNonce,
              disableShellIntegrationReporting: t,
              nativeOptions: this._shellLaunchConfig.convertEol ? {
                convertEol: !0
              } : void 0,
              terminalUri: this.resource,
              terminalInstanceGetter: () => this
            }, this.onDidExecuteText);
          this.xterm = n, this._resizeDebouncer = this._register(new wop(() => this._isVisible, () => n, async (s, o) => {
            n.raw.resize(s, o), await this._updatePtyDimensions(n.raw);
          }, async s => {
            n.raw.resize(s, n.raw.rows), await this._updatePtyDimensions(n.raw);
          }, async s => {
            n.raw.resize(n.raw.cols, s), await this._updatePtyDimensions(n.raw);
          })), this._register(en(() => this._resizeDebouncer = void 0)), this.updateAccessibilitySupport(), this._register(this.xterm.onDidRequestRunCommand(s => {
            this.sendText(s.command.command, !s.noNewLine);
          })), this._register(this.xterm.onDidRequestRefreshDimensions(() => {
            this._lastLayoutDimensions && this.layout(this._lastLayoutDimensions);
          }));
          const i = this._shellLaunchConfig.initialText ? new Promise(s => this._writeInitialText(n, s)) : void 0,
            r = this._register(new Cop(i));
          if (this._register(r.onLineData(s => this._onLineData.fire(s))), this._lineDataEventAddon = r, nl(() => {
            this._register(n.raw.onBell(() => {
              (this._configurationService.getValue("terminal.integrated.enableBell") || this._configurationService.getValue("terminal.integrated.enableVisualBell")) && this.statusList.add({
                id: "bell",
                severity: _i.Warning,
                icon: Oe.bell,
                tooltip: k(10292, null)
              }, this._terminalConfigurationService.config.bellDuration), this._accessibilitySignalService.playSignal(Of.terminalBell);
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
            s.some(o => o.id === O1) && n.refresh();
          })), this._register(n.onDidChangeProgress(() => this._labelComputer?.refreshLabel(this))), this._register(It.runAndSubscribe(n.shellIntegration.onDidChangeSeenSequences, () => {
            n.shellIntegration.seenSequences.size > 0 && this._refreshShellIntegrationInfoStatus();
          })), !this.capabilities.has(0)) {
            let s = n.raw.onKey(o => {
              new Cu(o.domEvent).equals(ve.Enter) && this._updateProcessCwd();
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
          Xq_(this);
        }
        async runCommand(e, t) {
          let n = this.capabilities.get(2);
          if (!n && (this._processManager.processState === 1 || this._processManager.processState === 2)) {
            const i = new We();
            await Promise.race([new Promise(r => {
              i.add(this.capabilities.onDidAddCapabilityType(s => {
                s === 2 && (n = this.capabilities.get(2), r());
              }));
            }), $l(2e3)]), i.dispose();
          }
          (!n || n.promptInputModel.value.length > 0) && (await this.sendText("", !1), await $l(100)), await this.sendText(e, t, !t);
        }
        detachFromElement() {
          this._wrapperElement.remove(), this._container = void 0, this._dndObserver.clear();
        }
        _setCursorAttachStyleClasses(e, t) {
          for (const i of this._cursorAttachStyleClasses.get(e) ?? []) e.classList.remove(i);
          const n = [];
          for (const i of new Set(t?.split(/\s+/).filter(Boolean) ?? [])) e.classList.contains(i) || (e.classList.add(i), n.push(i));
          this._cursorAttachStyleClasses.set(e, n);
        }
        _applyCursorAttachStyleSlots() {
          const e = this._cursorAttachOptions?.styleSlots;
          this._setCursorAttachStyleClasses(this._wrapperElement, e?.terminalWrapperClassName), this._setCursorAttachStyleClasses(this._xtermWrapperElement, e?.xtermWrapperClassName);
        }
        _applyXtermCursorAttachOptions() {
          this.xterm?.setDecorationsVisible(this._cursorAttachOptions?.decorationsVisible ?? !0);
        }
        attachToElement(e, t) {
          this._cursorAttachOptions = t, this._applyCursorAttachStyleSlots(), this._applyXtermCursorAttachOptions(), this._container !== e && (this._attachBarrier.isOpen() || this._attachBarrier.open(), this._container = e, this._container.appendChild(this._wrapperElement), this.xterm?.raw.element && (this._xtermWrapperElement.xterm = this.xterm.raw, this.xterm.attachToElement(this._xtermWrapperElement), this._applyXtermCursorAttachOptions()), this.xterm?.refresh(), setTimeout(() => {
            this._store.isDisposed || this._container !== e || this._initDragAndDrop(e);
          }, 0));
        }