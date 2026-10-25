async _attachDiffModel({
          modifiedModel: t,
          originalModel: e,
          filePath: n,
          version: i
        }) {
          this._editor?.type !== "diff" || this._isStale(i, n) || (this._editor.widget.setModel({
            original: e,
            modified: t
          }), !(this._requestedViewType === "inline" && (await this._editor.widget.waitForDiff(), this._isStale(i, n))) && (this._layout(), this._restoreViewState(n), this._refreshDiffUriIdentityFromCurrentUris()));
        }
        registerTabHandlers(t) {
          return this._tabHandlers = t, this._syncTabMeta(), {
            dispose: () => {
              this._tabHandlers = void 0;
            }
          };
        }
        _syncTabMeta() {
          this._currentUri && this._tabHandlers?.onLabelChanged(Ta(this._currentUri)), this._tabHandlers?.onDirtyChanged(this._isDirty);
        }
        _computeIsDirty() {
          const t = this._latestModelHandle.value;
          return !t || !this._isResolvedModelRef(t) ? !1 : Wxn(t.object) && t.object.isDirty();
        }
        _installDirtyListener() {
          if (this._dirtyListener.clear(), this._editorOverlay) return;
          const t = this._latestModelHandle.value;
          if (!t || !this._isResolvedModelRef(t) || !Wxn(t.object)) return;
          const e = t.object;
          this._dirtyListener.value = e.onDidChangeDirty(() => {
            const n = e.isDirty();
            n !== this._isDirty && (this._isDirty = n, this._syncTabMeta(), this._setSnapshot({
              ...this._snapshot,
              isDirty: n
            }));
          });
        }
        _isInferredAutoSaveEnabled() {
          return this._filesConfigurationService.getAutoSaveMode(this._currentUri).mode !== 0;
        }
        _isAutoSaveEnabled() {
          return Eog(this._editorPrefs.autoSaveEnabled, this._isInferredAutoSaveEnabled());
        }
        _shouldAutoSaveCurrentResource() {
          return !this._isReadOnly && (this._forceAutoSave || this._isAutoSaveEnabled()) && this._currentUri !== void 0 && this._currentUri.scheme !== Mt.untitled;
        }
        _scheduleAutoSave() {
          if (!this._shouldAutoSaveCurrentResource()) {
            this._autoSaveScheduler.cancel();
            return;
          }
          const t = this._currentUri?.scheme === Mt.vscodeRemote ? ife._REMOTE_AUTO_SAVE_DELAY_MS : ife._LOCAL_AUTO_SAVE_DELAY_MS;
          this._autoSaveScheduler.schedule(t);
        }
        _installAutoSaveListener() {
          if (this._autoSaveListener.clear(), this._autoSaveScheduler.cancel(), !this._shouldAutoSaveCurrentResource()) return;
          if (this._editorOverlay) {
            this._editorOverlay.isDirty() && this._scheduleAutoSave();
            return;
          }
          const t = this._latestModelHandle.value;
          if (!t || !this._isResolvedModelRef(t) || !Wxn(t.object)) return;
          const e = t.object,
            n = new Pt();
          n.add(e.textEditorModel.onDidChangeContent(() => {
            e.isDirty() && this._scheduleAutoSave();
          })), n.add(e.onDidChangeDirty(() => {
            e.isDirty() || this._autoSaveScheduler.cancel();
          })), this._autoSaveListener.value = n, e.isDirty() && this._scheduleAutoSave();
        }
        async _runAutoSave() {
          if (!this._shouldAutoSaveCurrentResource()) return;
          if (this._editorOverlay) {
            if (!this._editorOverlay.isDirty()) return;
            try {
              await this._editorOverlay.save();
            } catch (i) {
              this._logService.error("[Glass] Auto-save failed for editor overlay", i);
            }
            return;
          }
          const t = this._latestModelHandle.value;
          if (!t || !this._isResolvedModelRef(t) || !Wxn(t.object) || !t.object.isDirty()) return;
          const n = this._currentUri;
          if (n) try {
            await this._saveCurrentTextFile(n, {
              reason: 2,
              skipSaveParticipants: !0
            });
          } catch (i) {
            this._logService.error("[Glass] Auto-save failed for text file", n.toString(), i);
          }
        }
        async _saveCurrentTextFile(t, e) {
          return (await this._textFileService.save(t, e)) !== void 0;
        }
        _isResolvedModelRef(t) {
          return !("isEmptyTextModelReference" in t);
        }
        _setSnapshot(t) {
          const e = this._snapshot;
          e.currentFilePath === t.currentFilePath && e.isLoading === t.isLoading && e.isDirty === t.isDirty && e.error === t.error && e.isFileNotFound === t.isFileNotFound && e.contentType === t.contentType && e.imageDataUrl === t.imageDataUrl && e.videoDataUrl === t.videoDataUrl && e.audioDataUrl === t.audioDataUrl && e.pdfBytesGeneration === t.pdfBytesGeneration && this._largeFileGatesEqual(e.largeFileGate, t.largeFileGate) || (this._snapshot = t, this._emit({
            type: "snapshotChanged",
            payload: t
          }), e.currentFilePath !== t.currentFilePath && this._emit({
            type: "fileChanged",
            payload: {
              filePath: t.currentFilePath
            }
          }), e.isDirty !== t.isDirty && this._emit({
            type: "dirtyChanged",
            payload: {
              isDirty: t.isDirty
            }
          }));
        }
        _emit(t) {
          for (const e of this._listeners) e(t);
        }
        _largeFileGatesEqual(t, e) {
          return t === e ? !0 : !t || !e ? !1 : t.sizeBytes === e.sizeBytes && t.thresholdBytes === e.thresholdBytes && t.isMarkdown === e.isMarkdown;
        }
        overrideLargeFileGate() {
          const t = this._snapshot.largeFileGate ? this._snapshot.currentFilePath : void 0;
          t && (this._largeFileGateOverrides.add(t), this._reloadCurrentFile());
        }
        _buildEditorOptions() {
          const t = this._requestedViewType === "inline",
            e = Sog(this._editorPrefs.lineNumbersVisible),
            n = sFs({
              uiFontSizePx: this._glassDisplayService.getFontSize({
                type: "normal"
              }),
              codeFontSizePx: this._glassDisplayService.getFontSize({
                type: "code"
              })
            }),
            i = this._glassDisplayService.getFontFamily({
              type: "code"
            }),
            r = yog(this._editorPrefs.keybindings),
            s = {
              ...kdc,
              fixedOverflowWidgets: !0,
              fontSize: n.fontSizePx,
              fontWeight: I9s,
              lineNumbers: this._editorPrefs.lineNumbersVisible ? "on" : "off",
              showFoldingControls: e,
              lineDecorationsWidth: kog(this._editorPrefs.lineNumbersVisible),
              lineNumbersMinChars: wog(this._editorPrefs.lineNumbersVisible),
              lineHeight: n.lineHeightPx,
              readOnly: t || this._isReadOnly,
              wordWrap: this._editorPrefs.wordWrapEnabled ? "on" : "off",
              scrollbar: {
                useShadows: !1
              }
            };
          return r !== void 0 && (s.cursorStyle = r), i !== void 0 && (s.fontFamily = i), !t && this._editorPrefs.lineNumbersVisible && (s.lineDecorationsWidth = 14), t && (s.scrollBeyondLastLine = !1, s.scrollbar = {
            vertical: "hidden",
            horizontal: "hidden",
            handleMouseWheel: !1,
            useShadows: !1
          }), s;
        }
        _buildDiffEditorOptions() {
          const t = this._requestedViewType === "inline",
            e = Sog(this._editorPrefs.lineNumbersVisible),
            n = sFs({
              uiFontSizePx: this._glassDisplayService.getFontSize({
                type: "normal"
              }),
              codeFontSizePx: this._glassDisplayService.getFontSize({
                type: "code"
              })
            }),
            i = this._glassDisplayService.getFontFamily({
              type: "code"
            }),
            r = yog(this._editorPrefs.keybindings),
            s = {
              ...kdc,
              fixedOverflowWidgets: !0,
              fontSize: n.fontSizePx,
              fontWeight: I9s,
              lineNumbers: this._editorPrefs.lineNumbersVisible ? "on" : "off",
              showFoldingControls: e,
              lineDecorationsWidth: kog(this._editorPrefs.lineNumbersVisible),
              lineNumbersMinChars: wog(this._editorPrefs.lineNumbersVisible),
              lineHeight: n.lineHeightPx,
              wordWrap: this._editorPrefs.wordWrapEnabled ? "on" : "off",
              readOnly: t || this._isReadOnly,
              renderSideBySide: !1,
              renderOverviewRuler: !t,
              renderGutterMenu: !1,
              originalEditable: !1,
              renderIndicators: !1,
              compactMode: t
            };
          return r !== void 0 && (s.cursorStyle = r), i !== void 0 && (s.fontFamily = i), t ? (s.hideUnchangedRegions = {
            enabled: !0
          }, s.renderLineHighlight = "none", s.scrollBeyondLastLine = !1, s.overviewRulerBorder = !1, s.overviewRulerLanes = 0, s.cursorBlinking = "hidden", s.scrollbar = {
            vertical: "hidden",
            horizontal: "hidden",
            handleMouseWheel: !1,
            useShadows: !1
          }) : s.scrollbar = {
            vertical: "hidden",
            useShadows: !1
          }, s;
        }
        _buildActiveEditor() {
          if (!this._container) return;
          this._disposeInlineListeners();
          const t = this._acquireOverflowWidgetsDomNode();
          if (this._requestedEditorType === "code") {
            const e = new Pt(),
              n = e.add(this._contextKeyService.createScoped(this._container));
            Lxt.bindTo(n).set(!0);
            const i = this._instantiationService.createChild(new EW(vx0(n)), e);
            this._editorScope.value = e;
            const r = i.createInstance(k4, this._container, {
              ...this._buildEditorOptions(),
              overflowWidgetsDomNode: t
            }, {
              isSimpleWidget: !1
            });
            this._editor = {
              type: "code",
              widget: r
            };
          } else {
            const e = this._instantiationService.createInstance(RZ, this._container, {
              ...this._buildDiffEditorOptions(),
              overflowWidgetsDomNode: t
            }, {});
            this._editor = {
              type: "diff",
              widget: e
            };
          }
          this._installInlineListeners(), this._setupResizeObserver(), this._syncHostKeybindingContext(), this._layout();
        }
        _acquireOverflowWidgetsDomNode() {
          if (!this._container) return;
          const t = this._container.ownerDocument.defaultView;
          if (!t) return;
          if (this._overflowWidgetsWindow === t) {
            const r = ife._overflowAnchorByWindow.get(t)?.anchor;
            if (r?.isConnected) return r;
            this._overflowWidgetsWindow = void 0;
          }
          this._releaseOverflowWidgetsDomNode();
          const e = pV.get(t) ?? this._container.ownerDocument.body,
            n = ife._overflowAnchorByWindow.get(t);
          if (n?.anchor.isConnected) return n.refCount += 1, this._overflowWidgetsWindow = t, n.anchor;
          const i = this._container.ownerDocument.createElement("div");
          return i.classList.add("monaco-editor"), i.setAttribute("data-glass-overflow-widgets", ""), i.style.position = "fixed", i.style.top = "0", i.style.left = "0", i.style.width = "0", i.style.height = "0", i.style.overflow = "visible", i.style.zIndex = "1000", e.appendChild(i), ife._overflowAnchorByWindow.set(t, {
            anchor: i,
            refCount: 1
          }), this._overflowWidgetsWindow = t, i;
        }
        _releaseOverflowWidgetsDomNode() {
          const t = this._overflowWidgetsWindow;
          if (!t) return;
          this._overflowWidgetsWindow = void 0;
          const e = ife._overflowAnchorByWindow.get(t);
          e && (e.refCount -= 1, !(e.refCount > 0) && (e.anchor.remove(), ife._overflowAnchorByWindow.delete(t)));
        }
        _installInlineListeners() {
          if (this._requestedViewType !== "inline" || !this._editor) return;
          this._contentHeightListener.value = this._editor.widget.onDidContentSizeChange(e => {
            e.contentHeightChanged && this._onContentHeightChanged.fire(e.contentHeight);
          });
          const t = this._editor.type === "diff" ? this._editor.widget.getModifiedEditor() : this._editor.widget;
          this._scrollListener.value = t.onDidScrollChange(e => {
            e.scrollTopChanged && this._onEditorScrollChanged.fire(e.scrollTop);
          });
        }
        _disposeInlineListeners() {
          this._contentHeightListener.clear(), this._scrollListener.clear();
        }
        _syncUnstagedStatusListener() {
          if (this._requestedEditorType !== "diff" || this._requestedDiffScope !== "unstaged") {
            this._unstagedStatusListener.clear();
            return;
          }
          const t = i => {
              if (i) return this._glassDiffService.getFileEntry({
                scope: "unstaged",
                filePath: i
              })?.status;
            },
            e = this._relativePath(this._currentUri);
          let n = t(e) === "untracked";
          this._unstagedStatusListener.value = this._glassDiffService.subscribe("unstaged", i => {
            const r = this._relativePath(this._currentUri);
            if (i.type === "fileGitStatusUpdated" && r === i.payload.path || i.type === "scopeSnapshotUpdated") {
              const s = t(r) === "untracked";
              if (s === n) return;
              n = s, this._rebuildDiffModelReferencesForCurrentFile();
            }
          });
        }
        _syncDiffContentListener() {
          if (this._requestedEditorType !== "diff") {
            this._diffContentListener.clear();
            return;
          }
          this._diffContentListener.value = this._glassDiffService.subscribe(this._requestedDiffScope, t => {
            const e = this._relativePath(this._currentUri);
            if (e) switch (t.type) {
              case "fileContentUpdated":
                if (e !== t.payload.path) return;
                this._rebuildDiffModelReferencesForCurrentFile(), this.touch();
                return;
              case "scopeSnapshotUpdated":
                {
                  if (this._requestedDiffScope !== "committed" && !t.payload.filePaths.includes(e)) return;
                  const n = this._computeDiffUriIdentity();
                  if (!n) return;
                  n !== this._lastDiffUriIdentity && this._rebuildDiffModelReferencesForCurrentFile(), this.touch();
                  return;
                }
              default:
                return;
            }
          });
        }
        _rebuildDiffModelReferencesForCurrentFile() {
          this._latestModelHandle.clear(), this._originalModelHandle.clear(), this._container && this._requestedEditorType === "diff" && this._reloadCurrentFile();
        }
        _updateEditorOptions() {
          this._editor?.type === "diff" ? this._editor.widget.updateOptions(this._buildDiffEditorOptions()) : this._editor?.type === "code" && this._editor.widget.updateOptions(this._buildEditorOptions());
        }
        refreshEditorOptions() {
          this._editorPrefs = this._readEditorPreferences(), this._updateEditorOptions();
        }
        _readEditorPreferences() {
          const t = this._storageService.get(Uh.EDITOR_PREFERENCES, qo.APPLICATION);
          if (t) try {
            const e = pye(JSON.parse(t));
            if (e) return e;
          } catch {}
          return jle;
        }
        _saveViewState() {
          if (this._requestedViewType === "inline") return;
          const t = this._currentUri?.toString(),
            e = this._editor?.widget.saveViewState();
          t && e && this._storageService.store(this._viewStateKey(t), JSON.stringify(e), qo.APPLICATION, qg.MACHINE);
        }
        _restoreViewState(t) {
          if (!this._editor || this._requestedViewType === "inline") return;
          const e = this._storageService.get(this._viewStateKey(t), qo.APPLICATION);
          if (e) try {
            this._editor.widget.restoreViewState(JSON.parse(e));
          } catch {}
        }
        _isStale(t, e) {
          return this._isDisposed || t !== this._setFileVersion || this._currentUri?.toString() !== e;
        }
        _teardownEditor() {
          this._saveViewState(), this._quickDiffDecorator.clear();
          const t = this._editor?.widget;
          this._editor = void 0;
          try {
            t?.dispose();
          } finally {
            this._editorScope.clear();
          }
        }
        _isShadowIsolationEnabled() {
          return this._shadowIsolationEnabled ??= this._experimentService.checkFeatureGate("glass_editor_shadow_isolation", {
            disableExposureLog: !1
          }), this._shadowIsolationEnabled;
        }
        _shouldDeferShadowStyleRebuild() {
          return this._deferShadowStyleRebuildEnabled ??= this._experimentService.checkFeatureGate("glass_defer_shadow_style_rebuild", {
            disableExposureLog: !1
          }), this._deferShadowStyleRebuildEnabled;
        }
        _resolveEffectiveContainer(t) {
          if (this._reactHost = t, !this._isShadowIsolationEnabled()) return this._teardownShadow(), t;
          if (this._shadowWrapper?.parentElement === t && this._shadowMountEl) return this._shadowMountEl;
          this._teardownShadow();
          try {
            const e = t.ownerDocument.createElement("div");
            e.className = "glass-editor-shadow-host", e.tabIndex = -1, e.style.width = "100%", e.style.height = "100%", e.style.background = "var(--cursor-bg-editor, var(--vscode-editor-background))", t.appendChild(e);
            const n = e.attachShadow({
                mode: "open",
                delegatesFocus: !0
              }),
              i = t.ownerDocument.createElement("div");
            return i.className = "glass-editor-shadow-mount", i.style.width = "100%", i.style.height = "100%", i.style.overflow = "hidden", i.style.background = "inherit", i.style.setProperty("--vscode-editor-background", "var(--cursor-bg-editor)"), n.appendChild(i), this._shadowWrapper = e, this._shadowMountEl = i, this._setupShadowSheetSync(n, t.ownerDocument), i;
          } catch (e) {
            return this._logService.warn("[GlassEditorHandle] shadow isolation failed; using light DOM", e), this._teardownShadow(), t;
          }
        }
        _setupShadowSheetSync(t, e) {
          this._shadowStyleMirrorDispose.value = tb_.register(t, e, this._shouldDeferShadowStyleRebuild()), this._shadowFocusListenerDispose?.();
          const n = () => this._syncHostKeybindingContext();
          t.addEventListener("focusin", n), this._shadowFocusListenerDispose = () => t.removeEventListener("focusin", n);
        }
        _syncHostKeybindingContext() {
          const t = this._shadowWrapper;
          if (!t) return;
          let e = t.shadowRoot?.activeElement ?? null;
          for (; e;) {
            const n = e.getAttribute?.("data-keybinding-context");
            if (n) {
              t.setAttribute("data-keybinding-context", n);
              return;
            }
            e = e.parentElement;
          }
          t.removeAttribute("data-keybinding-context");
        }
        _teardownShadow() {
          this._shadowStyleMirrorDispose.clear(), this._shadowFocusListenerDispose?.(), this._shadowFocusListenerDispose = void 0, this._shadowWrapper?.remove(), this._shadowWrapper = void 0, this._shadowMountEl = void 0;
        }
        _onShadowIsolationGateChanged() {
          if (this._isDisposed) return;
          const t = this._shadowIsolationEnabled;
          this._shadowIsolationEnabled = void 0, this._deferShadowStyleRebuildEnabled = void 0;
          const e = this._isShadowIsolationEnabled();
          if (t === e || !this._reactHost) return;
          const n = this._reactHost;
          this._detach(), this.attachToContainer(n);
        }
        _detach() {
          this._sizeObserverListener.clear(), this._sizeObserver?.dispose(), this._sizeObserver = void 0, this._disposeInlineListeners(), this._releaseOverflowWidgetsDomNode(), this._teardownShadow(), this._container = void 0, this._teardownEditor();
        }
        _setupResizeObserver() {
          !this._container || this._requestedViewType === "inline" || (this._sizeObserverListener.clear(), this._sizeObserver?.dispose(), this._sizeObserver = new WAr(this._container, void 0), this._sizeObserverListener.value = this._sizeObserver.onDidChange(() => this._layoutFromObserver()), this._sizeObserver.startObserving());
        }
        _layoutFromObserver() {
          if (!this._editor || !this._container || !this._sizeObserver) return;
          const t = this._sizeObserver.getWidth(),
            e = this._sizeObserver.getHeight();
          t <= 5 || e <= 5 || this._editor.widget.layout({
            width: t,
            height: e
          });
        }
        _layout() {
          if (!this._editor || !this._container) return;
          const t = this._container.clientWidth,
            e = this._container.clientHeight;
          t > 0 && e > 0 && this._editor.widget.layout({
            width: t,
            height: e
          });
        }
        _errorMessage(t) {
          return this._isBinaryFileError(t) ? jzl : t instanceof Error ? t.message : "Failed to open file";
        }
        _isBinaryFileError(t) {
          return jrs.isTextFileOperationError(t) && t.textFileOperationResult === 0;
        }