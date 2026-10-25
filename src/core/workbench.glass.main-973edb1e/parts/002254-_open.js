_open() {
          if (!this.xterm || this.xterm.raw.element || !this._container || !this._container.isConnected) return;
          this._container.appendChild(this._wrapperElement);
          const t = this.xterm;
          this._xtermWrapperElement.xterm = t.raw;
          const e = t.attachToElement(this._xtermWrapperElement);
          this._applyXtermCursorAttachOptions();
          for (const n of this._contributions.values()) this.xterm ? n.xtermOpen?.(this.xterm) : this._xtermReadyPromise.then(i => {
            i && n.xtermOpen?.(i);
          });
          if (this._register(t.shellIntegration.onDidChangeStatus(() => {
            this.hasFocus ? this._setShellIntegrationContextKey() : this._terminalShellIntegrationEnabledContextKey.reset();
          })), !t.raw.element || !t.raw.textarea) throw new Error("xterm elements not set after open");
          this._setAriaLabel(t.raw, this._instanceId, this._title), t.raw.attachCustomKeyEventHandler(n => {
            if (this._isExiting) return !1;
            const i = new tv(n),
              r = this._keybindingService.softDispatch(i, i.target),
              s = r.kind === 1 && this._terminalConfigurationService.config.allowChords && n.key !== "Escape";
            if (this._keybindingService.inChordMode || s) return n.preventDefault(), !1;
            const o = "terminal.integrated.showTerminalConfigPrompt",
              a = ["RightArrow", "LeftArrow", "UpArrow", "DownArrow", "Space", "Meta", "Control", "Shift", "Alt", "", "Delete", "Backspace", "Tab"];
            return this._storageService.getBoolean(o, -1, !0) && !a.includes(n.key) && !n.ctrlKey && !n.shiftKey && !n.altKey && (this._hasHadInput = !0), r.kind === 2 && r.commandId && this._isGlassCommand(r.commandId) ? (n.preventDefault(), !1) : r.kind === 2 && r.commandId && this._terminalConfigurationService.shouldSkipTerminalCommand(r.commandId) && !this._terminalConfigurationService.config.sendKeybindingsToShell ? (this._storageService.getBoolean(o, -1, !0) && this._hasHadInput && !DGf.includes(r.commandId) && (this._notificationService.prompt(ii.Info, D(10293, null, this._productService.nameLong), [{
              label: D(10294, null),
              run: () => {
                this._preferencesService.openSettings({
                  jsonEditor: !1,
                  query: "@id:terminal.integrated.commandsToSkipShell,terminal.integrated.sendKeybindingsToShell,terminal.integrated.allowChords"
                });
              }
            }]), this._storageService.store(o, !1, -1, 0)), n.preventDefault(), !1) : this._terminalConfigurationService.config.allowMnemonics && !vr && n.altKey || oRe.getTabFocusMode() && n.key === "Tab" ? !1 : n.key === "Tab" && n.shiftKey ? (n.preventDefault(), !0) : !(La && n.altKey && n.key === "F4" && !n.ctrlKey || !jte.clipboard.readText && n.key === "v" && n.ctrlKey);
          }), this._register(si(t.raw.element, "mousedown", () => {
            const n = si(t.raw.element.ownerDocument, "mouseup", () => {
              setTimeout(() => this._refreshSelectionContextKey(), 0), n.dispose();
            });
          })), this._register(si(t.raw.element, "touchstart", () => {
            t.raw.focus();
          })), this._register(si(t.raw.element, "keyup", () => {
            setTimeout(() => this._refreshSelectionContextKey(), 0);
          })), this._register(si(t.raw.textarea, "focus", () => this._setFocus(!0))), this._register(si(t.raw.textarea, "blur", () => this._setFocus(!1))), this._register(si(t.raw.textarea, "focusout", () => this._setFocus(!1))), this._initDragAndDrop(this._container), this._widgetManager.attachToElement(e), this._lastLayoutDimensions && this.layout(this._lastLayoutDimensions), this.updateConfig(), t.raw.options.disableStdin && this._attachPressAnyKeyToCloseListener(t.raw);
        }
        _setFocus(t) {
          t ? (this._terminalFocusContextKey.set(!0), this._setShellIntegrationContextKey(), this._onDidFocus.fire(this), this._wrapperElement.classList.add("focus")) : (this.resetFocusContextKey(), this._onDidBlur.fire(this), this._refreshSelectionContextKey(), this._wrapperElement.classList.remove("focus"));
        }
        _setShellIntegrationContextKey() {
          this.xterm && this._terminalShellIntegrationEnabledContextKey.set(this.xterm.shellIntegration.status === 2);
        }
        resetFocusContextKey() {
          this._terminalFocusContextKey.reset(), this._terminalShellIntegrationEnabledContextKey.reset();
        }
        _initDragAndDrop(t) {
          const e = new Pt(),
            n = e.add(this._scopedInstantiationService.createInstance(yys, t));
          e.add(n.onDropTerminal(i => this._onRequestAddInstanceToGroup.fire(i))), e.add(n.onDropFile(async i => {
            this.focus(), await this.sendPath(i, !1);
          })), e.add(new loe(t, n)), this._dndObserver.value = e;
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
          const t = this._terminalAltBufferActiveContextKey.get(),
            e = !!(this.xterm && this.xterm.raw.buffer.active === this.xterm.raw.buffer.alternate);
          if (this._terminalAltBufferActiveContextKey.set(e), t && !e && this.xterm?.raw.element) {
            const n = this.xterm.raw.buffer.active.viewportY;
            sT(Qr(this.xterm.raw.element), () => {
              const i = this.xterm?.raw.element?.querySelector(".xterm-viewport");
              i && i.scrollTop !== 0 && (i.scrollTop = 0, this.xterm?.raw.scrollToLine(n));
            });
          }
        }
        dispose(t) {
          if (!(this.shellLaunchConfig.type === "Task" && t === MG.Process && this._exitCode !== 0 && !this.shellLaunchConfig.waitOnExit) && !this.isDisposed) {
            this._logService.trace(`terminalInstance#dispose (instanceId: ${this.instanceId})`), Bc(this._widgetManager), this.xterm?.raw.element && (this._hadFocusOnExit = this.hasFocus), this._xtermWrapperElement.xterm && (this._xtermWrapperElement.xterm = void 0), this._horizontalScrollbar && (this._store.delete(this._horizontalScrollbar), this._horizontalScrollbar = void 0), this._resizeDebouncer?.dispose(), this._resizeDebouncer = void 0;
            try {
              this.xterm?.dispose();
            } catch (e) {
              this._logService.error("Exception occurred during xterm disposal", e);
            }
            I8 && (this.resetFocusContextKey(), this._terminalHasTextContextKey.reset(), this._onDidBlur.fire(this)), this._pressAnyKeyToCloseListener.clear(), this._exitReason === void 0 && (this._exitReason = t ?? MG.Unknown), this._processManager.dispose(), this._onProcessExit(void 0), this._onDisposed.fire(this), super.dispose();
          }
        }
        async detachProcessAndDispose(t) {
          await this._processManager.detachFromProcess(t === MG.User), this.dispose(t);
        }
        focus(t) {
          this._refreshAltBufferContextKey(), this.xterm && (t || !al().getSelection()?.toString()) && (this.xterm.raw.focus(), this._onDidRequestFocus.fire());
        }
        async focusWhenReady(t) {
          await this._xtermReadyPromise, await this._attachBarrier.wait(), this.focus(t);
        }
        async sendText(t, e, n) {
          this._tooltipService.registerEvent("terminal.type"), n && this.xterm?.raw.modes.bracketedPasteMode && (t = `\x1B[200~${t}\x1B[201~`), t = t.replace(/\r?\n/g, "\r"), e && !t.endsWith("\r") && (t += "\r"), this._logService.debug("sending data (vscode)", t), await this._processManager.write(t), this._onDidInputData.fire(t), this._onDidSendText.fire(t), this.xterm?.scrollToBottom(), e && this._onDidExecuteText.fire();
        }
        async sendSignal(t) {
          this._logService.debug("sending signal (vscode)", t), await this._processManager.sendSignal(t);
        }
        async sendPath(t, e) {
          return this.sendText(await this.preparePathForShell(t), e);
        }
        async preparePathForShell(t) {
          return await this.processReady, org(t, this.shellLaunchConfig.executable, this.title, this.shellType, this._processManager.backend, this._processManager.os);
        }
        async getUriLabelForShell(t) {
          return await this.processReady, FE0(t, this._processManager.backend, this.shellType, this.os);
        }
        setVisible(t) {
          const e = this._isVisible !== t;
          this._isVisible = t, this._wrapperElement.classList.toggle("active", t), t && this.xterm && (this._open(), e && (this._resizeDebouncer?.flush(), this._resize())), e && this._onDidChangeVisibility.fire(t);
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
          const t = !!this._viewsService.getActiveViewWithId(OA);
          let e = !1;
          const n = this._editorService.activeEditor;
          n && (e = n instanceof jV), this._terminalHasTextContextKey.set((t || e) && this.hasSelection());
        }
        _createProcessManager() {
          let t;
          this.shellLaunchConfig.attachPersistentProcess?.environmentVariableCollections && (t = AE0(this.shellLaunchConfig.attachPersistentProcess.environmentVariableCollections));
          const e = this._scopedInstantiationService.createInstance(dys, this._instanceId, this.shellLaunchConfig?.cwd, t, this.shellLaunchConfig.shellIntegrationNonce ?? this.shellLaunchConfig.attachPersistentProcess?.shellIntegrationNonce);
          return this.capabilities.add(e.capabilities), this._register(e.onProcessReady(async n => {
            this._onProcessIdReady.fire(this), this._initialCwd = await this.getInitialCwd(), this._labelComputer || (this._labelComputer = this._register(this._scopedInstantiationService.createInstance(Sys)), this._register(this._labelComputer.onDidChangeLabel(i => {
              (this._title !== i.title || this._description !== i.description) && (this._title = i.title, this._description = i.description, this._onTitleChanged.fire(this));
            }))), this._shellLaunchConfig.name ? this._setTitle(this._shellLaunchConfig.name, ome.Api) : (setTimeout(() => {
              this._xtermReadyPromise.then(i => {
                i && (this._messageTitleDisposable.value = i.raw.onTitleChange(r => this._onTitleChange(r)));
              });
            }), this._setTitle(this._shellLaunchConfig.executable, ome.Process));
          })), this._register(e.onProcessExit(n => this._onProcessExit(n))), this._register(e.onDidChangeProperty(({
            type: n,
            value: i
          }) => {
            switch (n) {
              case "cwd":
                this._cwd = i, this._labelComputer?.refreshLabel(this);
                break;
              case "initialCwd":
                this._initialCwd = i, this._cwd = this._initialCwd, this._setTitle(this.title, ome.Config), this._icon = this._shellLaunchConfig.attachPersistentProcess?.icon || this._shellLaunchConfig.icon, this._onIconChanged.fire({
                  instance: this,
                  userInitiated: !1
                });
                break;
              case "title":
                this._setTitle(i ?? "", ome.Process);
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
          })), this._initialDataEventsListener.value = e.onProcessData(n => this._initialDataEvents?.push(n.data)), this._register(e.onProcessReplayComplete(() => this._onProcessReplayComplete.fire())), this._register(e.onEnvironmentVariableInfoChanged(n => this._onEnvironmentVariableInfoChanged(n))), this._register(e.onPtyDisconnect(() => {
            this.xterm && (this.xterm.raw.options.disableStdin = !0), this.statusList.add({
              id: "disconnected",
              severity: ii.Error,
              icon: yt.debugDisconnect,
              tooltip: D(10295, null)
            });
          })), this._register(e.onPtyReconnect(() => {
            this.xterm && (this.xterm.raw.options.disableStdin = !1), this.statusList.remove("disconnected");
          })), e;
        }
        createProcessManager() {
          return this._createProcessManager();
        }
        async _createProcess() {
          if (this.isDisposed) return;
          if (this._historyService.getLastActiveWorkspaceRoot(Mt.file)) {
            if (!(await this._trust())) {
              this._onProcessExit({
                message: D(10296, null)
              });
              return;
            }
          } else if (this._cwd && this._userHome && this._cwd !== this._userHome) {
            this._onProcessExit({
              message: D(10297, null, this._cwd, this._userHome)
            });
            return;
          }
          this._container && this._cols === 0 && this._rows === 0 && (this._initDimensions(), this.xterm?.raw.resize(this._cols || 80, this._rows || 30));
          const e = this.shellLaunchConfig.icon;
          await this._processManager.createProcess(this._shellLaunchConfig, this._cols || 80, this._rows || 30).then(n => {
            n && ("message" in n ? this._onProcessExit(n) : "injectedArgs" in n && (this._injectedArgs = n.injectedArgs));
          }), !this.isDisposed && (this.xterm?.shellIntegration && this.capabilities.add(this.xterm.shellIntegration.capabilities), (e !== this.shellLaunchConfig.icon || this.shellLaunchConfig.color) && (this._icon = this._shellLaunchConfig.attachPersistentProcess?.icon || this._shellLaunchConfig.icon, this._onIconChanged.fire({
            instance: this,
            userInitiated: !1
          })));
        }
        registerMarker(t) {
          return this.xterm?.raw.registerMarker(t);
        }
        addBufferMarker(t) {
          this.capabilities.get(4)?.addMark(t);
        }
        scrollToMark(t, e, n) {
          this.xterm?.markTracker.scrollToClosestMarker(t, e, n);
        }
        async freePortKillProcess(t, e) {
          await this._processManager?.freePortKillProcess(t), this.runCommand(e, !1);
        }
        _onProcessData(t) {
          const e = BE0(t.data, n => {
            this._writeProcessData(n);
          });
          t.trackCommit ? t.writePromise = new Promise(n => this._writeProcessData(e, n)) : this._writeProcessData(e);
        }
        _writeProcessData(t, e) {
          this._onWillData.fire(t);
          const n = ++this._latestXtermWriteData;
          this.xterm?.raw.write(t, () => {
            this._latestXtermParseData = n, this._processManager.acknowledgeDataEvent(t.length), e?.(), this._onData.fire(t), this._onDidData.fire(t);
          });
        }
        async _onProcessExit(t) {
          if (this._isExiting) return;
          const e = hI0(t, this.shellLaunchConfig, this._processManager.processState, this._initialCwd);
          if (this._usedShellIntegrationInjection && this._processManager.processState === 4 && e?.code !== 0) {
            this._relaunchWithShellIntegrationDisabled(e?.message), this._onExit.fire(t);
            return;
          }
          this._isExiting = !0, await this._flushXtermData(), this._exitCode = e?.code;
          const n = e?.message;
          this._logService.debug("Terminal process exit", "instanceId", this.instanceId, "code", this._exitCode, "processState", this._processManager.processState);
          const i = this.waitOnExit;
          if (i && this._processManager.processState !== 5) this._xtermReadyPromise.then(r => {
            if (!(!r || this.isDisposed)) {
              switch (n && r.raw.write(_9e(n)), typeof i) {
                case "string":
                  r.raw.write(_9e(i, {
                    excludeLeadingNewLine: !0
                  }));
                  break;
                case "function":
                  this.exitCode !== void 0 && r.raw.write(_9e(i(this.exitCode), {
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
                severity: ii.Error,
                actions: {
                  primary: [this._scopedInstantiationService.createInstance(tys)]
                }
              }) : this._logService.warn(n);
            }
            this.dispose(MG.Process);
          }
          this._onExit.fire(t), this.isDisposed && this._onExit.dispose();
        }
        _relaunchWithShellIntegrationDisabled(t) {
          this._shellLaunchConfig.ignoreShellIntegration = !0, this.relaunch(), this.statusList.add({
            id: "shell-integration-attention-needed",
            severity: ii.Warning,
            icon: yt.warning,
            tooltip: `${t} ` + D(10298, null),
            hoverActions: [{
              commandId: "workbench.action.terminal.learnMore",
              label: D(10299, null),
              run: () => {
                this._openerService.open("https://code.visualstudio.com/docs/editor/integrated-terminal#_shell-integration");
              }
            }, {
              commandId: "workbench.action.openSettings",
              label: D(10300, null),
              run: () => {
                this._commandService.executeCommand("workbench.action.openSettings", "terminal.integrated.shellIntegration.enabled");
              }
            }]
          });
        }
        _flushXtermData() {
          if (this._latestXtermWriteData === this._latestXtermParseData) return Promise.resolve();
          let t = 0;
          return new Promise(e => {
            const n = ont(al().window, () => {
              (this._latestXtermWriteData === this._latestXtermParseData || ++t === 5) && (n.dispose(), e());
            }, 20);
          });
        }
        _attachPressAnyKeyToCloseListener(t) {
          this.isDisposed || t.textarea && !this._pressAnyKeyToCloseListener.value && (this._pressAnyKeyToCloseListener.value = si(t.textarea, "keypress", e => {
            this._pressAnyKeyToCloseListener.value && (this._pressAnyKeyToCloseListener.clear(), this.dispose(MG.Process), e.preventDefault());
          }));
        }
        _writeInitialText(t, e) {
          if (!this._shellLaunchConfig.initialText) {
            e?.();
            return;
          }
          const n = typeof this._shellLaunchConfig.initialText == "string" ? this._shellLaunchConfig.initialText : this._shellLaunchConfig.initialText?.text;
          typeof this._shellLaunchConfig.initialText == "string" || this._shellLaunchConfig.initialText.trailingNewLine ? t.raw.writeln(n, e) : t.raw.write(n, e);
        }
        async reuseTerminal(t, e = !1) {
          this._pressAnyKeyToCloseListener.clear();
          const n = this.xterm;
          n && (e || (await new Promise(i => n.raw.write(`
\x1B[G`, i))), t.initialText && (this._shellLaunchConfig.initialText = t.initialText, await new Promise(i => this._writeInitialText(n, i))), this._isExiting && this._shellLaunchConfig.waitOnExit && (n.raw.options.disableStdin = !1, this._isExiting = !1), e && n.clearDecorations()), this.statusList.remove("relaunch-needed"), e || (t.initialText = " "), this._shellLaunchConfig = t, await this._processManager.relaunch(this._shellLaunchConfig, this._cols || 80, this._rows || 30, e).then(i => {
            i && ("message" in i ? this._onProcessExit(i) : "injectedArgs" in i && (this._injectedArgs = i.injectedArgs));
          });
        }
        relaunch() {
          this.reuseTerminal(this._shellLaunchConfig, !0);
        }
        _onTitleChange(t) {
          this.isTitleSetByProcess && this._setTitle(t, ome.Sequence);
        }
        async _trust() {
          return (await this._workspaceTrustRequestService.requestWorkspaceTrust({
            message: D(10301, null)
          })) === !0;
        }
        async _updateProcessCwd() {
          if (!(this.isDisposed || this.shellLaunchConfig.customPtyImplementation)) try {
            const t = await this._refreshProperty("cwd");
            if (typeof t != "string") throw new Error(`cwd is not a string ${t}`);
          } catch (t) {
            if (t instanceof Error && t.message === "Cannot refresh property when process is not set") return;
            throw t;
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
        _isGlassCommand(t) {
          return !1;
        }
        _registerLayoutSettingsInvalidators() {}
        async _invalidateLayoutSettings() {
          this._layoutSettingsChanged = !0, await this._resize();
        }
        layout(t) {
          if (this._lastLayoutDimensions = t, this.disableLayout) return;
          const e = Array.from(this._topUiContributionHeights.values()).reduce((r, s) => r + s, 0),
            n = new ed(t.width, Math.max(t.height - e, 21));
          if (this._isVisible && this._open(), !(n.width <= 0 || n.height <= 20 || !this._evaluateColsAndRows(n.width, n.height))) {
            this._resize(), this._containerReadyBarrier.isOpen() || this._containerReadyBarrier.open();
            for (const r of this._contributions.values()) this.xterm ? r.layout?.(this.xterm, n) : this._xtermReadyPromise.then(s => {
              s && r.layout?.(s, n);
            });
          }
        }
        async _resize(t) {
          if (!this.xterm || !this._resizeDebouncer) return;
          let e = this.cols,
            n = this.rows;
          if (this._isVisible && this._layoutSettingsChanged) {
            const i = this.xterm.getFont(),
              r = this._terminalConfigurationService.config;
            this.xterm.raw.options.letterSpacing = i.letterSpacing, this.xterm.raw.options.lineHeight = i.lineHeight, this.xterm.raw.options.fontSize = i.fontSize, this.xterm.raw.options.fontFamily = i.fontFamily, this.xterm.raw.options.fontWeight = r.fontWeight, this.xterm.raw.options.fontWeightBold = r.fontWeightBold, this._initDimensions(), e = this.cols, n = this.rows, this._layoutSettingsChanged = !1;
          }
          isNaN(e) || isNaN(n) || ((e !== this.xterm.raw.cols || n !== this.xterm.raw.rows) && ((this._fixedRows || this._fixedCols) && (await this._updateProperty("fixedDimensions", {
            cols: this._fixedCols,
            rows: this._fixedRows
          })), this._onDimensionsChanged.fire()), gU._lastKnownGridDimensions = {
            cols: e,
            rows: n
          }, this._resizeDebouncer?.resize(e, n, t ?? !1));
        }
        async _updatePtyDimensions(t) {
          await this._processManager.setDimensions(t.cols, t.rows);
        }
        setShellType(t) {
          this._shellType !== t && (this._shellType = t, t === void 0 ? this._terminalShellTypeContextKey.reset() : this._terminalShellTypeContextKey.set(t?.toString()), this._onDidChangeShellType.fire(t));
        }
        _setAriaLabel(t, e, n) {
          const i = [];
          if (t && t.textarea) {
            n && n.length > 0 ? i.push(D(10302, null, e, n)) : i.push(D(10303, null, e)), this._accessibilityService.isScreenReaderOptimized() || i.push(D(10304, null));
            const s = this._keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getLabel();
            this._configurationService.getValue("accessibility.verbosity.terminal") && s && i.push(D(10305, null, s)), t.textarea.setAttribute("aria-label", i.join(`
`));
          }
        }
        _updateTitleProperties(t, e) {
          if (!t) return this._processName;
          switch (e) {
            case ome.Process:
              if (this._processManager.os === Ju.Windows) t = Xw.parse(t).name;else {
                const n = t.indexOf(" ");
                t.startsWith("/") ? t = Yu(t) : n > -1 && (t = t.substring(0, n));
              }
              this._processName = t;
              break;
            case ome.Api:
              this._staticTitle = t, this._messageTitleDisposable.value = void 0;
              break;
            case ome.Sequence:
              this._sequence = t, this._processManager.os === Ju.Windows && t.match(/^[a-zA-Z]:\\.+\.[a-zA-Z]{1,3}/) && (this._sequence = Xw.parse(t).name);
              break;
          }
          return this._titleSource = e, t;
        }
        setOverrideDimensions(t, e = !1) {
          this._dimensionsOverride && this._dimensionsOverride.forceExactSize && !t && this._rows === 0 && this._cols === 0 && (this._cols = this._dimensionsOverride.cols, this._rows = this._dimensionsOverride.rows), this._dimensionsOverride = t, e ? this._resize(!0) : this._resize();
        }
        async setFixedDimensions() {
          const t = await this._quickInputService.input({
            title: D(10306, null),
            placeHolder: "Enter a number of columns or leave empty for automatic width",
            validateInput: async n => n.length > 0 && !n.match(/^\d+$/) ? {
              content: "Enter a number or leave empty size automatically",
              severity: ii.Error
            } : void 0
          });
          if (t === void 0) return;
          this._fixedCols = this._parseFixedDimension(t), this._labelComputer?.refreshLabel(this), this._terminalHasFixedWidth.set(!!this._fixedCols);
          const e = await this._quickInputService.input({
            title: D(10307, null),
            placeHolder: "Enter a number of rows or leave empty for automatic height",
            validateInput: async n => n.length > 0 && !n.match(/^\d+$/) ? {
              content: "Enter a number or leave empty size automatically",
              severity: ii.Error
            } : void 0
          });
          e !== void 0 && (this._fixedRows = this._parseFixedDimension(e), this._labelComputer?.refreshLabel(this), await this._refreshScrollbar(), this._resize(), this.focus());
        }
        _parseFixedDimension(t) {
          if (t === "") return;
          const e = parseInt(t);
          if (e <= 0) throw new Error(`Could not parse dimension "${t}"`);
          return e;
        }
        async toggleSizeToContentWidth() {
          if (this.xterm?.raw.buffer.active) {
            if (this._hasScrollBar) this._terminalHasFixedWidth.set(!1), this._fixedCols = void 0, this._fixedRows = void 0, this._hasScrollBar = !1, this._initDimensions(), await this._resize();else {
              const t = this.xterm ? this.xterm.getFont() : this._terminalConfigurationService.getFont(Qr(this.domElement)),
                e = Math.floor(4096 / (t.charWidth ?? 20)),
                n = Math.max(this.maxCols, Math.min(this.xterm.getLongestViewportWrappedLineLength(), e));
              n > this.xterm.raw.cols && (this._fixedCols = n);
            }
            await this._refreshScrollbar(), this._labelComputer?.refreshLabel(this), this.focus();
          }
        }
        _refreshScrollbar() {
          return this._fixedCols || this._fixedRows ? this._addScrollbar() : this._removeScrollbar();
        }
        async _addScrollbar() {
          const t = (this.xterm ? this.xterm.getFont() : this._terminalConfigurationService.getFont(Qr(this.domElement))).charWidth;
          if (!(!this.xterm?.raw.element || !this._container || !t || !this._fixedCols) && (this._wrapperElement.classList.add("fixed-dims"), this._hasScrollBar = !0, this._initDimensions(), await this._resize(), this._terminalHasFixedWidth.set(!0), this._horizontalScrollbar || (this._horizontalScrollbar = this._register(new f0e(this._wrapperElement, {
            vertical: oO.Hidden,
            horizontal: oO.Auto,
            useShadows: !1,
            scrollYToX: !1,
            consumeMouseWheelIfScrollbarIsNeeded: !1
          })), this._container.appendChild(this._horizontalScrollbar.getDomNode())), this._horizontalScrollbar.setScrollDimensions({
            width: this.xterm.raw.element.clientWidth,
            scrollWidth: this._fixedCols * t + 40
          }), this._horizontalScrollbar.getDomNode().style.paddingBottom = "16px", La)) for (let e = this.xterm.raw.buffer.active.viewportY; e < this.xterm.raw.buffer.active.length; e++) {
            const n = this.xterm.raw.buffer.active.getLine(e);
            n._line.isWrapped = !1;
          }
        }
        async _removeScrollbar() {
          !this._container || !this._horizontalScrollbar || (this._horizontalScrollbar.getDomNode().remove(), this._store.delete(this._horizontalScrollbar), this._horizontalScrollbar = void 0, this._wrapperElement.remove(), this._wrapperElement.classList.remove("fixed-dims"), this._container.appendChild(this._wrapperElement));
        }
        _setResolvedShellLaunchConfig(t) {
          this._shellLaunchConfig.args = t.args, this._shellLaunchConfig.cwd = t.cwd, this._shellLaunchConfig.executable = t.executable, this._shellLaunchConfig.env = t.env;
        }
        _onEnvironmentVariableInfoChanged(t) {
          t.requiresAction && this.xterm?.raw.textarea?.setAttribute("aria-label", D(10308, null, this._instanceId)), this._refreshEnvironmentVariableInfoWidgetState(t);
        }
        async _refreshEnvironmentVariableInfoWidgetState(t) {
          if (!t) {
            this.statusList.remove("relaunch-needed"), this.statusList.remove("env-var-info-changes-active");
            return;
          }
          if (t.requiresAction && this._terminalConfigurationService.config.environmentChangesRelaunch && !this._processManager.hasWrittenData && (!this._shellLaunchConfig.isFeatureTerminal || this.reconnectionProperties && this._configurationService.getValue("task.reconnection") === !0) && !this._shellLaunchConfig.customPtyImplementation && !this._shellLaunchConfig.isExtensionOwnedTerminal && !this._shellLaunchConfig.attachPersistentProcess && !(this._processManager.remoteAuthority && this._terminalConfigurationService.config.windowsEnableConpty && (await this._processManager.getBackendOS()) === Ju.Windows)) {
            this.relaunch();
            return;
          }
          const e = sys(this.shellLaunchConfig.cwd, this._workspaceContextService, this._historyService);
          this.statusList.add(t.getStatus({
            workspaceFolder: e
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
          const t = this.capabilities.get(0)?.getCwd();
          if (!t) return;
          let e;
          if (this.remoteAuthority ? e = await this._pathService.fileURI(t) : e = st.file(t), await this._fileService.exists(e)) return e;
        }
        async _refreshProperty(t) {
          return await this.processReady, this._processManager.refreshProperty(t);
        }
        async _updateProperty(t, e) {
          return this._processManager.updateProperty(t, e);
        }
        async rename(t) {
          this._setTitle(t, ome.Api);
        }
        _setTitle(t, e) {
          const n = !t;
          t = this._updateTitleProperties(t, e);
          const i = t !== this._title;
          this._title = t, this._labelComputer?.refreshLabel(this, n), this._setAriaLabel(this.xterm?.raw, this._instanceId, this._title), i && this._onTitleChanged.fire(this);
        }
        async changeIcon(t) {
          if (t) return this._icon = t, this._onIconChanged.fire({
            instance: this,
            userInitiated: !0
          }), t;
          const e = this._scopedInstantiationService.createInstance(cys),
            n = await e.pickIcons();
          if (e.dispose(), !!n) return this._icon = n, this._onIconChanged.fire({
            instance: this,
            userInitiated: !0
          }), n;
        }
        async changeColor(t, e) {
          if (t) return this.shellLaunchConfig.color = t, this._onIconChanged.fire({
            instance: this,
            userInitiated: !0
          }), t;
          if (e) {
            this.shellLaunchConfig.color = "", this._onIconChanged.fire({
              instance: this,
              userInitiated: !0
            });
            return;
          }
          if (!this._getIcon()) return;
          const i = this._themeService.getColorTheme(),
            r = xAl(i),
            s = AAl(i),
            o = [];
          for (const d of r) {
            const h = FVe(d);
            o.push({
              label: `$(${yt.circleFilled.id}) ${d.replace("terminal.ansi", "")}`,
              id: d,
              description: d,
              iconClasses: [h]
            });
          }
          o.push({
            type: "separator"
          });
          const a = {
            label: "Reset to default"
          };
          o.push(a);
          const l = [],
            c = this._quickInputService.createQuickPick({
              useSeparators: !0
            });
          l.push(c), c.items = o, c.matchOnDescription = !0, c.placeholder = D(10309, null), c.show();
          const u = await new Promise(d => {
            l.push(c.onDidHide(() => d(void 0))), l.push(c.onDidAccept(() => d(c.selectedItems[0])));
          });
          return Bc(l), u && (this.shellLaunchConfig.color = u.id, this._onIconChanged.fire({
            instance: this,
            userInitiated: !0
          })), c.hide(), s.dispose(), u?.id;
        }
        forceScrollbarVisibility() {
          this._wrapperElement.classList.add("force-scrollbar");
        }
        resetScrollbarVisibility() {
          this._wrapperElement.classList.remove("force-scrollbar");
        }
        setParentContextKeyService(t) {
          this._scopedContextKeyService.updateParent(t);
        }