_open() {
          if (!this.xterm || this.xterm.raw.element || !this._container || !this._container.isConnected) return;
          this._container.appendChild(this._wrapperElement);
          const e = this.xterm;
          this._xtermWrapperElement.xterm = e.raw;
          const t = e.attachToElement(this._xtermWrapperElement);
          this._applyXtermCursorAttachOptions();
          for (const n of this._contributions.values()) this.xterm ? n.xtermOpen?.(this.xterm) : this._xtermReadyPromise.then(i => {
            i && n.xtermOpen?.(i);
          });
          if (this._register(e.shellIntegration.onDidChangeStatus(() => {
            this.hasFocus ? this._setShellIntegrationContextKey() : this._terminalShellIntegrationEnabledContextKey.reset();
          })), !e.raw.element || !e.raw.textarea) throw new Error("xterm elements not set after open");
          this._setAriaLabel(e.raw, this._instanceId, this._title), e.raw.attachCustomKeyEventHandler(n => {
            if (this._isExiting) return !1;
            const i = new Cu(n),
              r = this._keybindingService.softDispatch(i, i.target),
              s = r.kind === 1 && this._terminalConfigurationService.config.allowChords && n.key !== "Escape";
            if (this._keybindingService.inChordMode || s) return n.preventDefault(), !1;
            const o = "terminal.integrated.showTerminalConfigPrompt",
              a = ["RightArrow", "LeftArrow", "UpArrow", "DownArrow", "Space", "Meta", "Control", "Shift", "Alt", "", "Delete", "Backspace", "Tab"];
            return this._storageService.getBoolean(o, -1, !0) && !a.includes(n.key) && !n.ctrlKey && !n.shiftKey && !n.altKey && (this._hasHadInput = !0), r.kind === 2 && r.commandId && this._isGlassCommand(r.commandId) ? (n.preventDefault(), !1) : r.kind === 2 && r.commandId && this._terminalConfigurationService.shouldSkipTerminalCommand(r.commandId) && !this._terminalConfigurationService.config.sendKeybindingsToShell ? (this._storageService.getBoolean(o, -1, !0) && this._hasHadInput && !DXh.includes(r.commandId) && (this._notificationService.prompt(_i.Info, k(10293, null, this._productService.nameLong), [{
              label: k(10294, null),
              run: () => {
                this._preferencesService.openSettings({
                  jsonEditor: !1,
                  query: "@id:terminal.integrated.commandsToSkipShell,terminal.integrated.sendKeybindingsToShell,terminal.integrated.allowChords"
                });
              }
            }]), this._storageService.store(o, !1, -1, 0)), n.preventDefault(), !1) : this._terminalConfigurationService.config.allowMnemonics && !Di && n.altKey || t0e.getTabFocusMode() && n.key === "Tab" ? !1 : n.key === "Tab" && n.shiftKey ? (n.preventDefault(), !0) : !(Ho && n.altKey && n.key === "F4" && !n.ctrlKey || !l$.clipboard.readText && n.key === "v" && n.ctrlKey);
          }), this._register(Yt(e.raw.element, "mousedown", () => {
            const n = Yt(e.raw.element.ownerDocument, "mouseup", () => {
              setTimeout(() => this._refreshSelectionContextKey(), 0), n.dispose();
            });
          })), this._register(Yt(e.raw.element, "touchstart", () => {
            e.raw.focus();
          })), this._register(Yt(e.raw.element, "keyup", () => {
            setTimeout(() => this._refreshSelectionContextKey(), 0);
          })), this._register(Yt(e.raw.textarea, "focus", () => this._setFocus(!0))), this._register(Yt(e.raw.textarea, "blur", () => this._setFocus(!1))), this._register(Yt(e.raw.textarea, "focusout", () => this._setFocus(!1))), this._initDragAndDrop(this._container), this._widgetManager.attachToElement(t), this._lastLayoutDimensions && this.layout(this._lastLayoutDimensions), this.updateConfig(), e.raw.options.disableStdin && this._attachPressAnyKeyToCloseListener(e.raw);
        }
        _setFocus(e) {
          e ? (this._terminalFocusContextKey.set(!0), this._setShellIntegrationContextKey(), this._onDidFocus.fire(this), this._wrapperElement.classList.add("focus")) : (this.resetFocusContextKey(), this._onDidBlur.fire(this), this._refreshSelectionContextKey(), this._wrapperElement.classList.remove("focus"));
        }
        _setShellIntegrationContextKey() {
          this.xterm && this._terminalShellIntegrationEnabledContextKey.set(this.xterm.shellIntegration.status === 2);
        }
        resetFocusContextKey() {
          this._terminalFocusContextKey.reset(), this._terminalShellIntegrationEnabledContextKey.reset();
        }
        _initDragAndDrop(e) {
          const t = new We(),
            n = t.add(this._scopedInstantiationService.createInstance(Mdr, e));
          t.add(n.onDropTerminal(i => this._onRequestAddInstanceToGroup.fire(i))), t.add(n.onDropFile(async i => {
            this.focus(), await this.sendPath(i, !1);
          })), t.add(new BW(e, n)), this._dndObserver.value = t;
        }
        hasSelection() {
          return this.xterm ? this.xterm.raw.hasSelection() : !1;
        }
        get selection() {
          return this.xterm && this.hasSelection() ? this.xterm.raw.getSelection() : void 0;
        }
        clearSelection() {
          this.xterm?.raw.clearSelection();
        }
        _refreshAltBufferContextKey() {
          const e = this._terminalAltBufferActiveContextKey.get(),
            t = !!(this.xterm && this.xterm.raw.buffer.active === this.xterm.raw.buffer.alternate);
          if (this._terminalAltBufferActiveContextKey.set(t), e && !t && this.xterm?.raw.element) {
            const n = this.xterm.raw.buffer.active.viewportY;
            E_(Ii(this.xterm.raw.element), () => {
              const i = this.xterm?.raw.element?.querySelector(".xterm-viewport");
              i && i.scrollTop !== 0 && (i.scrollTop = 0, this.xterm?.raw.scrollToLine(n));
            });
          }
        }
        dispose(e) {
          if (!(this.shellLaunchConfig.type === "Task" && e === rj.Process && this._exitCode !== 0 && !this.shellLaunchConfig.waitOnExit) && !this.isDisposed) {
            this._logService.trace(`terminalInstance#dispose (instanceId: ${this.instanceId})`), Oo(this._widgetManager), this.xterm?.raw.element && (this._hadFocusOnExit = this.hasFocus), this._xtermWrapperElement.xterm && (this._xtermWrapperElement.xterm = void 0), this._horizontalScrollbar && (this._store.delete(this._horizontalScrollbar), this._horizontalScrollbar = void 0), this._resizeDebouncer?.dispose(), this._resizeDebouncer = void 0;
            try {
              this.xterm?.dispose();
            } catch (t) {
              this._logService.error("Exception occurred during xterm disposal", t);
            }
            w5 && (this.resetFocusContextKey(), this._terminalHasTextContextKey.reset(), this._onDidBlur.fire(this)), this._pressAnyKeyToCloseListener.clear(), this._exitReason === void 0 && (this._exitReason = e ?? rj.Unknown), this._processManager.dispose(), this._onProcessExit(void 0), this._onDisposed.fire(this), super.dispose();
          }
        }
        async detachProcessAndDispose(e) {
          await this._processManager.detachFromProcess(e === rj.User), this.dispose(e);
        }
        focus(e) {
          this._refreshAltBufferContextKey(), this.xterm && (e || !ua().getSelection()?.toString()) && (this.xterm.raw.focus(), this._onDidRequestFocus.fire());
        }
        async focusWhenReady(e) {
          await this._xtermReadyPromise, await this._attachBarrier.wait(), this.focus(e);
        }
        async sendText(e, t, n) {
          this._tooltipService.registerEvent("terminal.type"), n && this.xterm?.raw.modes.bracketedPasteMode && (e = `\x1B[200~${e}\x1B[201~`), e = e.replace(/\r?\n/g, "\r"), t && !e.endsWith("\r") && (e += "\r"), this._logService.debug("sending data (vscode)", e), await this._processManager.write(e), this._onDidInputData.fire(e), this._onDidSendText.fire(e), this.xterm?.scrollToBottom(), t && this._onDidExecuteText.fire();
        }
        async sendSignal(e) {
          this._logService.debug("sending signal (vscode)", e), await this._processManager.sendSignal(e);
        }
        async sendPath(e, t) {
          return this.sendText(await this.preparePathForShell(e), t);
        }
        async preparePathForShell(e) {
          return await this.processReady, lop(e, this.shellLaunchConfig.executable, this.title, this.shellType, this._processManager.backend, this._processManager.os);
        }
        async getUriLabelForShell(e) {
          return await this.processReady, mz_(e, this._processManager.backend, this.shellType, this.os);
        }
        setVisible(e) {
          const t = this._isVisible !== e;
          this._isVisible = e, this._wrapperElement.classList.toggle("active", e), e && this.xterm && (this._open(), t && (this._resizeDebouncer?.flush(), this._resize())), t && this._onDidChangeVisibility.fire(e);
        }
        scrollDownLine() {
          this.xterm?.scrollDownLine();
        }
        scrollDownPage() {
          this.xterm?.scrollDownPage();
        }
        scrollToBottom() {
          this.xterm?.scrollToBottom();
        }
        scrollUpLine() {
          this.xterm?.scrollUpLine();
        }
        scrollUpPage() {
          this.xterm?.scrollUpPage();
        }
        scrollToTop() {
          this.xterm?.scrollToTop();
        }
        clearBuffer() {
          this._processManager.clearBuffer(), this.xterm?.clearBuffer();
        }
        _refreshSelectionContextKey() {
          const e = !!this._viewsService.getActiveViewWithId(O1);
          let t = !1;
          const n = this._editorService.activeEditor;
          n && (t = n instanceof K8), this._terminalHasTextContextKey.set((e || t) && this.hasSelection());
        }
        _createProcessManager() {
          let e;
          this.shellLaunchConfig.attachPersistentProcess?.environmentVariableCollections && (e = oz_(this.shellLaunchConfig.attachPersistentProcess.environmentVariableCollections));
          const t = this._scopedInstantiationService.createInstance(kdr, this._instanceId, this.shellLaunchConfig?.cwd, e, this.shellLaunchConfig.shellIntegrationNonce ?? this.shellLaunchConfig.attachPersistentProcess?.shellIntegrationNonce);
          return this.capabilities.add(t.capabilities), this._register(t.onProcessReady(async n => {
            this._onProcessIdReady.fire(this), this._initialCwd = await this.getInitialCwd(), this._labelComputer || (this._labelComputer = this._register(this._scopedInstantiationService.createInstance(Ddr)), this._register(this._labelComputer.onDidChangeLabel(i => {
              (this._title !== i.title || this._description !== i.description) && (this._title = i.title, this._description = i.description, this._onTitleChanged.fire(this));
            }))), this._shellLaunchConfig.name ? this._setTitle(this._shellLaunchConfig.name, ane.Api) : (setTimeout(() => {
              this._xtermReadyPromise.then(i => {
                i && (this._messageTitleDisposable.value = i.raw.onTitleChange(r => this._onTitleChange(r)));
              });
            }), this._setTitle(this._shellLaunchConfig.executable, ane.Process));
          })), this._register(t.onProcessExit(n => this._onProcessExit(n))), this._register(t.onDidChangeProperty(({
            type: n,
            value: i
          }) => {
            switch (n) {
              case "cwd":
                this._cwd = i, this._labelComputer?.refreshLabel(this);
                break;
              case "initialCwd":
                this._initialCwd = i, this._cwd = this._initialCwd, this._setTitle(this.title, ane.Config), this._icon = this._shellLaunchConfig.attachPersistentProcess?.icon || this._shellLaunchConfig.icon, this._onIconChanged.fire({
                  instance: this,
                  userInitiated: !1
                });
                break;
              case "title":
                this._setTitle(i ?? "", ane.Process);
                break;
              case "overrideDimensions":
                this.setOverrideDimensions(i, !0);
                break;
              case "resolvedShellLaunchConfig":
                this._setResolvedShellLaunchConfig(i);
                break;
              case "shellType":
                this.setShellType(i);
                break;
              case "hasChildProcesses":
                this._onDidChangeHasChildProcesses.fire(i);
                break;
              case "usedShellIntegrationInjection":
                this._usedShellIntegrationInjection = !0;
                break;
              case "shellIntegrationInjectionFailureReason":
                this._shellIntegrationInjectionInfo = i;
                break;
            }
          })), this._initialDataEventsListener.value = t.onProcessData(n => this._initialDataEvents?.push(n.data)), this._register(t.onProcessReplayComplete(() => this._onProcessReplayComplete.fire())), this._register(t.onEnvironmentVariableInfoChanged(n => this._onEnvironmentVariableInfoChanged(n))), this._register(t.onPtyDisconnect(() => {
            this.xterm && (this.xterm.raw.options.disableStdin = !0), this.statusList.add({
              id: "disconnected",
              severity: _i.Error,
              icon: Oe.debugDisconnect,
              tooltip: k(10295, null)
            });
          })), this._register(t.onPtyReconnect(() => {
            this.xterm && (this.xterm.raw.options.disableStdin = !1), this.statusList.remove("disconnected");
          })), t;
        }
        createProcessManager() {
          return this._createProcessManager();
        }
        async _createProcess() {
          if (this.isDisposed) return;
          if (this._historyService.getLastActiveWorkspaceRoot(ft.file)) {
            if (!(await this._trust())) {
              this._onProcessExit({
                message: k(10296, null)
              });
              return;
            }
          } else if (this._cwd && this._userHome && this._cwd !== this._userHome) {
            this._onProcessExit({
              message: k(10297, null, this._cwd, this._userHome)
            });
            return;
          }
          this._container && this._cols === 0 && this._rows === 0 && (this._initDimensions(), this.xterm?.raw.resize(this._cols || 80, this._rows || 30));
          const t = this.shellLaunchConfig.icon;
          await this._processManager.createProcess(this._shellLaunchConfig, this._cols || 80, this._rows || 30).then(n => {
            n && ("message" in n ? this._onProcessExit(n) : "injectedArgs" in n && (this._injectedArgs = n.injectedArgs));
          }), !this.isDisposed && (this.xterm?.shellIntegration && this.capabilities.add(this.xterm.shellIntegration.capabilities), (t !== this.shellLaunchConfig.icon || this.shellLaunchConfig.color) && (this._icon = this._shellLaunchConfig.attachPersistentProcess?.icon || this._shellLaunchConfig.icon, this._onIconChanged.fire({
            instance: this,
            userInitiated: !1
          })));
        }
        registerMarker(e) {
          return this.xterm?.raw.registerMarker(e);
        }
        addBufferMarker(e) {
          this.capabilities.get(4)?.addMark(e);
        }
        scrollToMark(e, t, n) {
          this.xterm?.markTracker.scrollToClosestMarker(e, t, n);
        }
        async freePortKillProcess(e, t) {
          await this._processManager?.freePortKillProcess(e), this.runCommand(t, !1);
        }
        _onProcessData(e) {
          const t = gz_(e.data, n => {
            this._writeProcessData(n);
          });
          e.trackCommit ? e.writePromise = new Promise(n => this._writeProcessData(t, n)) : this._writeProcessData(t);
        }
        _writeProcessData(e, t) {
          this._onWillData.fire(e);
          const n = ++this._latestXtermWriteData;
          this.xterm?.raw.write(e, () => {
            this._latestXtermParseData = n, this._processManager.acknowledgeDataEvent(e.length), t?.(), this._onData.fire(e), this._onDidData.fire(e);
          });
        }
        async _onProcessExit(e) {
          if (this._isExiting) return;
          const t = Hz_(e, this.shellLaunchConfig, this._processManager.processState, this._initialCwd);
          if (this._usedShellIntegrationInjection && this._processManager.processState === 4 && t?.code !== 0) {
            this._relaunchWithShellIntegrationDisabled(t?.message), this._onExit.fire(e);
            return;
          }
          this._isExiting = !0, await this._flushXtermData(), this._exitCode = t?.code;
          const n = t?.message;
          this._logService.debug("Terminal process exit", "instanceId", this.instanceId, "code", this._exitCode, "processState", this._processManager.processState);
          const i = this.waitOnExit;
          if (i && this._processManager.processState !== 5) this._xtermReadyPromise.then(r => {
            if (!(!r || this.isDisposed)) {
              switch (n && r.raw.write(Dye(n)), typeof i) {
                case "string":
                  r.raw.write(Dye(i, {
                    excludeLeadingNewLine: !0
                  }));
                  break;
                case "function":
                  this.exitCode !== void 0 && r.raw.write(Dye(i(this.exitCode), {
                    excludeLeadingNewLine: !0
                  }));
                  break;
              }
              r.raw.options.disableStdin = !0, r.raw.textarea && this._attachPressAnyKeyToCloseListener(r.raw);
            }
          });else {
            if (n) {
              const r = this._processManager.processState === 4;
              this.reconnectionProperties?.data?.agentOwned === !0 || this._shellLaunchConfig.hideFromUser === !0 ? this._logService.debug("Hidden/feature terminal exited with error, suppressing notification:", n) : r || this._terminalConfigurationService.config.showExitAlert && this.xterm?.lastInputEvent !== "" ? this._notificationService.notify({
                message: n,
                severity: _i.Error,
                actions: {
                  primary: [this._scopedInstantiationService.createInstance(hdr)]
                }
              }) : this._logService.warn(n);
            }
            this.dispose(rj.Process);
          }
          this._onExit.fire(e), this.isDisposed && this._onExit.dispose();
        }
        _relaunchWithShellIntegrationDisabled(e) {
          this._shellLaunchConfig.ignoreShellIntegration = !0, this.relaunch(), this.statusList.add({
            id: "shell-integration-attention-needed",
            severity: _i.Warning,
            icon: Oe.warning,
            tooltip: `${e} ` + k(10298, null),
            hoverActions: [{
              commandId: "workbench.action.terminal.learnMore",
              label: k(10299, null),
              run: () => {
                this._openerService.open("https://code.visualstudio.com/docs/editor/integrated-terminal#_shell-integration");
              }
            }, {
              commandId: "workbench.action.openSettings",
              label: k(10300, null),
              run: () => {
                this._commandService.executeCommand("workbench.action.openSettings", "terminal.integrated.shellIntegration.enabled");
              }
            }]
          });
        }
        _flushXtermData() {
          if (this._latestXtermWriteData === this._latestXtermParseData) return Promise.resolve();
          let e = 0;
          return new Promise(t => {
            const n = pMe(ua().window, () => {
              (this._latestXtermWriteData === this._latestXtermParseData || ++e === 5) && (n.dispose(), t());
            }, 20);
          });
        }
        _attachPressAnyKeyToCloseListener(e) {
          this.isDisposed || e.textarea && !this._pressAnyKeyToCloseListener.value && (this._pressAnyKeyToCloseListener.value = Yt(e.textarea, "keypress", t => {
            this._pressAnyKeyToCloseListener.value && (this._pressAnyKeyToCloseListener.clear(), this.dispose(rj.Process), t.preventDefault());
          }));
        }
        _writeInitialText(e, t) {
          if (!this._shellLaunchConfig.initialText) {
            t?.();
            return;
          }
          const n = typeof this._shellLaunchConfig.initialText == "string" ? this._shellLaunchConfig.initialText : this._shellLaunchConfig.initialText?.text;
          typeof this._shellLaunchConfig.initialText == "string" || this._shellLaunchConfig.initialText.trailingNewLine ? e.raw.writeln(n, t) : e.raw.write(n, t);
        }
        async reuseTerminal(e, t = !1) {
          this._pressAnyKeyToCloseListener.clear();
          const n = this.xterm;
          n && (t || (await new Promise(i => n.raw.write(`
\x1B[G`, i))), e.initialText && (this._shellLaunchConfig.initialText = e.initialText, await new Promise(i => this._writeInitialText(n, i))), this._isExiting && this._shellLaunchConfig.waitOnExit && (n.raw.options.disableStdin = !1, this._isExiting = !1), t && n.clearDecorations()), this.statusList.remove("relaunch-needed"), t || (e.initialText = " "), this._shellLaunchConfig = e, await this._processManager.relaunch(this._shellLaunchConfig, this._cols || 80, this._rows || 30, t).then(i => {
            i && ("message" in i ? this._onProcessExit(i) : "injectedArgs" in i && (this._injectedArgs = i.injectedArgs));
          });
        }
        relaunch() {
          this.reuseTerminal(this._shellLaunchConfig, !0);
        }
        _onTitleChange(e) {
          this.isTitleSetByProcess && this._setTitle(e, ane.Sequence);
        }
        async _trust() {
          return (await this._workspaceTrustRequestService.requestWorkspaceTrust({
            message: k(10301, null)
          })) === !0;
        }
        async _updateProcessCwd() {
          if (!(this.isDisposed || this.shellLaunchConfig.customPtyImplementation)) try {
            const e = await this._refreshProperty("cwd");
            if (typeof e != "string") throw new Error(`cwd is not a string ${e}`);
          } catch (e) {
            if (e instanceof Error && e.message === "Cannot refresh property when process is not set") return;
            throw e;
          }
        }
        updateConfig() {
          this._refreshEnvironmentVariableInfoWidgetState(this._processManager.environmentVariableInfo);
        }
        async _updateUnicodeVersion() {
          this._processManager.setUnicodeVersion(this._terminalConfigurationService.config.unicodeVersion);
        }
        updateAccessibilitySupport() {
          this.xterm.raw.options.screenReaderMode = this._accessibilityService.isScreenReaderOptimized();
        }
        _isGlassCommand(e) {
          return !1;
        }
        _registerLayoutSettingsInvalidators() {}
        async _invalidateLayoutSettings() {
          this._layoutSettingsChanged = !0, await this._resize();
        }
        layout(e) {
          if (this._lastLayoutDimensions = e, this.disableLayout) return;
          const t = Array.from(this._topUiContributionHeights.values()).reduce((r, s) => r + s, 0),
            n = new Pc(e.width, Math.max(e.height - t, 21));
          if (this._isVisible && this._open(), !(n.width <= 0 || n.height <= 20 || !this._evaluateColsAndRows(n.width, n.height))) {
            this._resize(), this._containerReadyBarrier.isOpen() || this._containerReadyBarrier.open();
            for (const r of this._contributions.values()) this.xterm ? r.layout?.(this.xterm, n) : this._xtermReadyPromise.then(s => {
              s && r.layout?.(s, n);
            });
          }
        }
        async _resize(e) {
          if (!this.xterm || !this._resizeDebouncer) return;
          let t = this.cols,
            n = this.rows;
          if (this._isVisible && this._layoutSettingsChanged) {
            const i = this.xterm.getFont(),
              r = this._terminalConfigurationService.config;
            this.xterm.raw.options.letterSpacing = i.letterSpacing, this.xterm.raw.options.lineHeight = i.lineHeight, this.xterm.raw.options.fontSize = i.fontSize, this.xterm.raw.options.fontFamily = i.fontFamily, this.xterm.raw.options.fontWeight = r.fontWeight, this.xterm.raw.options.fontWeightBold = r.fontWeightBold, this._initDimensions(), t = this.cols, n = this.rows, this._layoutSettingsChanged = !1;
          }
          isNaN(t) || isNaN(n) || ((t !== this.xterm.raw.cols || n !== this.xterm.raw.rows) && ((this._fixedRows || this._fixedCols) && (await this._updateProperty("fixedDimensions", {
            cols: this._fixedCols,
            rows: this._fixedRows
          })), this._onDimensionsChanged.fire()), S9._lastKnownGridDimensions = {
            cols: t,
            rows: n
          }, this._resizeDebouncer?.resize(t, n, e ?? !1));
        }
        async _updatePtyDimensions(e) {
          await this._processManager.setDimensions(e.cols, e.rows);
        }
        setShellType(e) {
          this._shellType !== e && (this._shellType = e, e === void 0 ? this._terminalShellTypeContextKey.reset() : this._terminalShellTypeContextKey.set(e?.toString()), this._onDidChangeShellType.fire(e));
        }
        _setAriaLabel(e, t, n) {
          const i = [];
          if (e && e.textarea) {
            n && n.length > 0 ? i.push(k(10302, null, t, n)) : i.push(k(10303, null, t)), this._accessibilityService.isScreenReaderOptimized() || i.push(k(10304, null));
            const s = this._keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getLabel();
            this._configurationService.getValue("accessibility.verbosity.terminal") && s && i.push(k(10305, null, s)), e.textarea.setAttribute("aria-label", i.join(`
`));
          }
        }
        _updateTitleProperties(e, t) {
          if (!e) return this._processName;
          switch (t) {
            case ane.Process:
              if (this._processManager.os === Wl.Windows) e = rw.parse(e).name;else {
                const n = e.indexOf(" ");
                e.startsWith("/") ? e = du(e) : n > -1 && (e = e.substring(0, n));
              }
              this._processName = e;
              break;
            case ane.Api:
              this._staticTitle = e, this._messageTitleDisposable.value = void 0;
              break;
            case ane.Sequence:
              this._sequence = e, this._processManager.os === Wl.Windows && e.match(/^[a-zA-Z]:\\.+\.[a-zA-Z]{1,3}/) && (this._sequence = rw.parse(e).name);
              break;
          }
          return this._titleSource = t, e;
        }
        setOverrideDimensions(e, t = !1) {
          this._dimensionsOverride && this._dimensionsOverride.forceExactSize && !e && this._rows === 0 && this._cols === 0 && (this._cols = this._dimensionsOverride.cols, this._rows = this._dimensionsOverride.rows), this._dimensionsOverride = e, t ? this._resize(!0) : this._resize();
        }
        async setFixedDimensions() {
          const e = await this._quickInputService.input({
            title: k(10306, null),
            placeHolder: "Enter a number of columns or leave empty for automatic width",
            validateInput: async n => n.length > 0 && !n.match(/^\d+$/) ? {
              content: "Enter a number or leave empty size automatically",
              severity: _i.Error
            } : void 0
          });
          if (e === void 0) return;
          this._fixedCols = this._parseFixedDimension(e), this._labelComputer?.refreshLabel(this), this._terminalHasFixedWidth.set(!!this._fixedCols);
          const t = await this._quickInputService.input({
            title: k(10307, null),
            placeHolder: "Enter a number of rows or leave empty for automatic height",
            validateInput: async n => n.length > 0 && !n.match(/^\d+$/) ? {
              content: "Enter a number or leave empty size automatically",
              severity: _i.Error
            } : void 0
          });
          t !== void 0 && (this._fixedRows = this._parseFixedDimension(t), this._labelComputer?.refreshLabel(this), await this._refreshScrollbar(), this._resize(), this.focus());
        }
        _parseFixedDimension(e) {
          if (e === "") return;
          const t = parseInt(e);
          if (t <= 0) throw new Error(`Could not parse dimension "${e}"`);
          return t;
        }
        async toggleSizeToContentWidth() {
          if (this.xterm?.raw.buffer.active) {
            if (this._hasScrollBar) this._terminalHasFixedWidth.set(!1), this._fixedCols = void 0, this._fixedRows = void 0, this._hasScrollBar = !1, this._initDimensions(), await this._resize();else {
              const e = this.xterm ? this.xterm.getFont() : this._terminalConfigurationService.getFont(Ii(this.domElement)),
                t = Math.floor(4096 / (e.charWidth ?? 20)),
                n = Math.max(this.maxCols, Math.min(this.xterm.getLongestViewportWrappedLineLength(), t));
              n > this.xterm.raw.cols && (this._fixedCols = n);
            }
            await this._refreshScrollbar(), this._labelComputer?.refreshLabel(this), this.focus();
          }
        }
        _refreshScrollbar() {
          return this._fixedCols || this._fixedRows ? this._addScrollbar() : this._removeScrollbar();
        }
        async _addScrollbar() {
          const e = (this.xterm ? this.xterm.getFont() : this._terminalConfigurationService.getFont(Ii(this.domElement))).charWidth;
          if (!(!this.xterm?.raw.element || !this._container || !e || !this._fixedCols) && (this._wrapperElement.classList.add("fixed-dims"), this._hasScrollBar = !0, this._initDimensions(), await this._resize(), this._terminalHasFixedWidth.set(!0), this._horizontalScrollbar || (this._horizontalScrollbar = this._register(new JO(this._wrapperElement, {
            vertical: u1.Hidden,
            horizontal: u1.Auto,
            useShadows: !1,
            scrollYToX: !1,
            consumeMouseWheelIfScrollbarIsNeeded: !1
          })), this._container.appendChild(this._horizontalScrollbar.getDomNode())), this._horizontalScrollbar.setScrollDimensions({
            width: this.xterm.raw.element.clientWidth,
            scrollWidth: this._fixedCols * e + 40
          }), this._horizontalScrollbar.getDomNode().style.paddingBottom = "16px", Ho)) for (let t = this.xterm.raw.buffer.active.viewportY; t < this.xterm.raw.buffer.active.length; t++) {
            const n = this.xterm.raw.buffer.active.getLine(t);
            n._line.isWrapped = !1;
          }
        }
        async _removeScrollbar() {
          !this._container || !this._horizontalScrollbar || (this._horizontalScrollbar.getDomNode().remove(), this._store.delete(this._horizontalScrollbar), this._horizontalScrollbar = void 0, this._wrapperElement.remove(), this._wrapperElement.classList.remove("fixed-dims"), this._container.appendChild(this._wrapperElement));
        }
        _setResolvedShellLaunchConfig(e) {
          this._shellLaunchConfig.args = e.args, this._shellLaunchConfig.cwd = e.cwd, this._shellLaunchConfig.executable = e.executable, this._shellLaunchConfig.env = e.env;
        }
        _onEnvironmentVariableInfoChanged(e) {
          e.requiresAction && this.xterm?.raw.textarea?.setAttribute("aria-label", k(10308, null, this._instanceId)), this._refreshEnvironmentVariableInfoWidgetState(e);
        }
        async _refreshEnvironmentVariableInfoWidgetState(e) {
          if (!e) {
            this.statusList.remove("relaunch-needed"), this.statusList.remove("env-var-info-changes-active");
            return;
          }
          if (e.requiresAction && this._terminalConfigurationService.config.environmentChangesRelaunch && !this._processManager.hasWrittenData && (!this._shellLaunchConfig.isFeatureTerminal || this.reconnectionProperties && this._configurationService.getValue("task.reconnection") === !0) && !this._shellLaunchConfig.customPtyImplementation && !this._shellLaunchConfig.isExtensionOwnedTerminal && !this._shellLaunchConfig.attachPersistentProcess && !(this._processManager.remoteAuthority && this._terminalConfigurationService.config.windowsEnableConpty && (await this._processManager.getBackendOS()) === Wl.Windows)) {
            this.relaunch();
            return;
          }
          const t = fdr(this.shellLaunchConfig.cwd, this._workspaceContextService, this._historyService);
          this.statusList.add(e.getStatus({
            workspaceFolder: t
          }));
        }
        async getInitialCwd() {
          return this._initialCwd || (this._initialCwd = this._processManager.initialCwd), this._initialCwd;
        }
        async getSpeculativeCwd() {
          return this.getCwd();
        }
        async getCwd() {
          return this.capabilities.has(0) ? this.capabilities.get(0).getCwd() : this.capabilities.has(1) ? this.capabilities.get(1).getCwd() : this._processManager.initialCwd;
        }
        async getCwdResource() {
          const e = this.capabilities.get(0)?.getCwd();
          if (!e) return;
          let t;
          if (this.remoteAuthority ? t = await this._pathService.fileURI(e) : t = Ae.file(e), await this._fileService.exists(t)) return t;
        }
        async _refreshProperty(e) {
          return await this.processReady, this._processManager.refreshProperty(e);
        }
        async _updateProperty(e, t) {
          return this._processManager.updateProperty(e, t);
        }
        async rename(e) {
          this._setTitle(e, ane.Api);
        }
        _setTitle(e, t) {
          const n = !e;
          e = this._updateTitleProperties(e, t);
          const i = e !== this._title;
          this._title = e, this._labelComputer?.refreshLabel(this, n), this._setAriaLabel(this.xterm?.raw, this._instanceId, this._title), i && this._onTitleChanged.fire(this);
        }
        async changeIcon(e) {
          if (e) return this._icon = e, this._onIconChanged.fire({
            instance: this,
            userInitiated: !0
          }), e;
          const t = this._scopedInstantiationService.createInstance(ydr),
            n = await t.pickIcons();
          if (t.dispose(), !!n) return this._icon = n, this._onIconChanged.fire({
            instance: this,
            userInitiated: !0
          }), n;
        }
        async changeColor(e, t) {
          if (e) return this.shellLaunchConfig.color = e, this._onIconChanged.fire({
            instance: this,
            userInitiated: !0
          }), e;
          if (t) {
            this.shellLaunchConfig.color = "", this._onIconChanged.fire({
              instance: this,
              userInitiated: !0
            });
            return;
          }
          if (!this._getIcon()) return;
          const i = this._themeService.getColorTheme(),
            r = F4o(i),
            s = B4o(i),
            o = [];
          for (const h of r) {
            const p = Uye(h);
            o.push({
              label: `$(${Oe.circleFilled.id}) ${h.replace("terminal.ansi", "")}`,
              id: h,
              description: h,
              iconClasses: [p]
            });
          }
          o.push({
            type: "separator"
          });
          const a = {
            label: "Reset to default"
          };
          o.push(a);
          const c = [],
            l = this._quickInputService.createQuickPick({
              useSeparators: !0
            });
          c.push(l), l.items = o, l.matchOnDescription = !0, l.placeholder = k(10309, null), l.show();
          const u = await new Promise(h => {
            c.push(l.onDidHide(() => h(void 0))), c.push(l.onDidAccept(() => h(l.selectedItems[0])));
          });
          return Oo(c), u && (this.shellLaunchConfig.color = u.id, this._onIconChanged.fire({
            instance: this,
            userInitiated: !0
          })), l.hide(), s.dispose(), u?.id;
        }
        forceScrollbarVisibility() {
          this._wrapperElement.classList.add("force-scrollbar");
        }
        resetScrollbarVisibility() {
          this._wrapperElement.classList.remove("force-scrollbar");
        }
        setParentContextKeyService(e) {
          this._scopedContextKeyService.updateParent(e);
        }