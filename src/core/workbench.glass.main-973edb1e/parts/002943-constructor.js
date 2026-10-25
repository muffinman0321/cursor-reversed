constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
          super(), this._instantiationService = e, this._textModelService = n, this._textFileService = i, this._untitledTextEditorService = r, this._languageService = s, this._fileService = o, this._modelService = a, this._storageService = l, this._filesConfigurationService = c, this._logService = u, this._contextKeyService = d, this._workspaceContextService = h, this._glassDiffService = p, this._glassDisplayService = f, this._quickDiffModelService = g, this._experimentService = _, this._editorScope = new ei(), this._listeners = new Set(), this._snapshot = Pog, this._requestedEditorType = "code", this._requestedViewType = "fixed", this._requestedDiffScope = "unstaged", this._isReadOnly = !1, this._latestModelHandle = this._register(new ei()), this._originalModelHandle = this._register(new ei()), this._dirtyListener = this._register(new ei()), this._autoSaveListener = this._register(new ei()), this._saveParticipantsCancellation = this._register(new ei()), this._autoSaveScheduler = this._register(new Wu(() => {
            this._runAutoSave();
          }, ife._LOCAL_AUTO_SAVE_DELAY_MS)), this._scrollListener = this._register(new ei()), this._unstagedStatusListener = this._register(new ei()), this._diffContentListener = this._register(new ei()), this._contentHeightListener = this._register(new ei()), this._imageFileWatcher = this._register(new ei()), this._currentFileWatcher = this._register(new ei()), this._providerWait = this._register(new ei()), this._quickDiffDecorator = this._register(new ei()), this._onContentHeightChanged = this._register(new Ze()), this.onContentHeightChanged = this._onContentHeightChanged.event, this._onEditorScrollChanged = this._register(new Ze()), this.onEditorScrollChanged = this._onEditorScrollChanged.event, this._sizeObserverListener = this._register(new ei()), this._shadowStyleMirrorDispose = this._register(new ei()), this._isDirty = !1, this._setFileVersion = 0, this._largeFileGateOverrides = new Set(), this._mediaSourceVersion = 0, this._pdfBytesGeneration = 0, this._overlayDirtyListener = this._register(new ei()), this.containerRef = b => {
            if (b) return this.attachToContainer(b), () => {
              this.detachFromContainer();
            };
          }, this.tabId = t.tabId ?? "", this.markdownWysiwygSurface = this._register(this._instantiationService.createInstance(zF, this, this.tabId)), this._requestedEditorType = t.editorType ?? this._requestedEditorType, this._requestedViewType = t.viewType ?? this._requestedViewType, this._requestedDiffScope = t.diffScope ?? this._requestedDiffScope, this._forceAutoSave = t.forceAutoSave ?? !1, this._viewStateKeyPrefix = i3i(Uh.FILE_TAB_VIEW_STATE, this._workspaceContextService.getWorkspace().id), this._editorPrefs = this._readEditorPreferences(), this._keybindingStyleKey = this._contextKeyService.createKey("glassKeybindingStyle", this._editorPrefs.keybindings), this._register(this._storageService.onDidChangeValue(qo.APPLICATION, Uh.EDITOR_PREFERENCES, this._store)(() => {
            const b = this._editorPrefs.keybindings;
            this._editorPrefs = this._readEditorPreferences(), this._updateEditorOptions(), this._installAutoSaveListener();
            const y = this._editorPrefs.keybindings;
            b !== y && this._keybindingStyleKey.set(y);
          })), this._register(this._glassDisplayService.onDidChange(() => {
            this._updateEditorOptions();
          })), this._register(this._experimentService.onDidChangeGates(b => {
            (!b.changedGates || b.changedGates.has("glass_editor_shadow_isolation")) && this._onShadowIsolationGateChanged();
          })), this._register(this._filesConfigurationService.onDidChangeAutoSaveConfiguration(() => {
            this._installAutoSaveListener();
          })), this._syncUnstagedStatusListener(), this._syncDiffContentListener();
        }
        _viewStateKey(t) {
          return `${this._viewStateKeyPrefix}/${t}`;
        }
        get _isDisposed() {
          return this._store.isDisposed;
        }
        _relativePath(t) {
          const e = this._workspaceContextService.getWorkspace().folders[0]?.uri;
          if (!(!e || !t || !t.path.startsWith(`${e.path}/`))) return t.path.slice(e.path.length + 1);
        }
        getSnapshot() {
          return this._snapshot;
        }
        getPdfBytes() {
          return this._pdfBytes;
        }
        subscribe(t, e) {
          const n = i => {
            i.type === t && e(i.payload);
          };
          return this._listeners.add(n), () => {
            this._listeners.delete(n);
          };
        }
        subscribeAll(t) {
          return this._listeners.add(t), () => {
            this._listeners.delete(t);
          };
        }
        syncEditorType(t) {
          t !== this._requestedEditorType && (this._requestedEditorType = t, this._syncUnstagedStatusListener(), this._syncDiffContentListener(), this._container && (this._teardownEditor(), this._buildActiveEditor(), this._reloadCurrentFile()));
        }
        syncDiffScope(t) {
          t !== this._requestedDiffScope && (this._requestedDiffScope = t, this._syncUnstagedStatusListener(), this._syncDiffContentListener(), this._requestedEditorType === "diff" && (this._rebuildDiffModelReferencesForCurrentFile(), this.touch()));
        }
        syncViewType(t) {
          this._requestedViewType = t;
        }
        layout() {
          this._isDisposed || this._layout();
        }
        async touch() {
          if (!(!this._container || this._requestedViewType !== "inline")) {
            if (this._editor?.type !== "diff") {
              this._layout();
              return;
            }
            await this._editor.widget.waitForDiff(), !(this._isDisposed || this._requestedViewType !== "inline" || this._editor?.type !== "diff") && (this._editor.widget.collapseAllUnchangedRegions(), this._layout());
          }
        }
        setEditorScrollTop(t) {
          !this._editor || this._requestedViewType !== "inline" || (this._editor.type === "diff" ? this._editor.widget.getModifiedEditor().setScrollTop(t) : this._editor.widget.setScrollTop(t));
        }
        scrollEditorHorizontallyBy(t) {
          if (!this._editor || this._requestedViewType !== "inline" || !Number.isFinite(t) || t === 0) return !1;
          if (this._editor.type === "diff") {
            const n = this._editor.widget.getOriginalEditor(),
              i = this._editor.widget.getModifiedEditor(),
              r = Math.max(0, n.getContentWidth() - n.getLayoutInfo().contentWidth),
              o = Math.max(0, i.getContentWidth() - i.getLayoutInfo().contentWidth) > r ? i : n,
              a = o.getScrollLeft();
            return o.setScrollLeft(a + t), o.getScrollLeft() !== a;
          }
          const e = this._editor.widget.getScrollLeft();
          return this._editor.widget.setScrollLeft(e + t), this._editor.widget.getScrollLeft() !== e;
        }
        attachToContainer(t) {
          if (this._isDisposed) return;
          const e = this._resolveEffectiveContainer(t);
          if (this._container === e && this._editor) {
            this._layout();
            return;
          }
          if (this._container && this._container !== e && this._detach(), this._container = e, this._buildActiveEditor(), this._editor?.type === "code" && this._currentUri) {
            const n = this._latestModelHandle.value?.object.textEditorModel;
            n ? this._attachCodeModel({
              model: n,
              filePath: this._currentUri.toString(),
              focus: !1
            }) : this._providerWait.value || (this._latestModelHandle.clear(), this._reloadCurrentFile());
          } else if (this._editor?.type === "diff" && this._currentUri) {
            const n = this._latestModelHandle.value?.object.textEditorModel,
              i = this._originalModelHandle.value?.object.textEditorModel;
            n && i ? this._attachDiffModel({
              modifiedModel: n,
              originalModel: i,
              filePath: this._currentUri.toString(),
              version: this._setFileVersion
            }) : (this._latestModelHandle.clear(), this._originalModelHandle.clear(), this._reloadCurrentFile());
          }
        }
        detachFromContainer() {
          this._isDisposed || (this._reactHost = void 0, this._detach());
        }
        async setFile(t, e, n) {
          const i = typeof t == "string" ? st.parse(t) : t;
          if (this._isDisposed) return;
          const r = i?.toString();
          if (i && e ? (this._pendingSelection = {
            resource: i,
            selection: e,
            preserveFocus: n?.preserveFocus === !0
          }, this.markdownWysiwygSurface.setRangedOpen(i)) : this._currentUri?.toString() !== r && (this._pendingSelection = void 0, this.markdownWysiwygSurface.setRangedOpen(void 0)), this._currentUri?.toString() === r && !this._snapshot.isLoading) {
            this._applyPendingSelection();
            return;
          }
          const s = ++this._setFileVersion;
          if (!i) {
            this._providerWait.clear(), this._clearCurrentFile(), this._currentUri = i, this._isDirty = !1, this._syncTabMeta(), this._syncUnstagedStatusListener(), this._setSnapshot({
              currentFilePath: void 0,
              isLoading: !1,
              isDirty: !1,
              error: void 0,
              contentType: "text",
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0
            });
            return;
          }
          const o = i.toString();
          if (this._currentUri !== void 0 && this._saveViewState(), this._currentUri = i, this._isDirty = !1, this._syncTabMeta(), this._syncUnstagedStatusListener(), this._providerWait.clear(), i.scheme !== Mt.untitled && !this._fileService.hasProvider(i)) {
            const l = DSc(i.path);
            l && this._editor?.widget.setModel(null), this._setSnapshot({
              currentFilePath: o,
              isLoading: !0,
              isDirty: !1,
              error: void 0,
              contentType: l ? "pdf" : "text",
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0,
              pdfBytesGeneration: void 0
            }), this._waitForFileProvider(i, e, n);
            return;
          }
          if (this._installCurrentFileWatcher(i), this._prepareFileLoad(), DSc(i.path)) {
            this._editor?.widget.setModel(null), this._setSnapshot({
              currentFilePath: o,
              isLoading: !0,
              isDirty: !1,
              error: void 0,
              contentType: "pdf",
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0,
              pdfBytesGeneration: void 0
            }), await this._tryLoadBinaryMedia(i, o, s);
            return;
          }
          this._setSnapshot({
            currentFilePath: o,
            isLoading: !0,
            isDirty: !1,
            error: void 0,
            contentType: "text",
            imageDataUrl: void 0,
            videoDataUrl: void 0,
            audioDataUrl: void 0,
            pdfBytesGeneration: void 0
          });
          try {
            const l = await this._loadFile({
              uri: i,
              filePath: o,
              version: s,
              preserveFocus: n?.preserveFocus
            });
            !this._isStale(s, o) && !l && (e || this._resetToTop(), this._setFileReadySnapshot(o));
          } catch (l) {
            if (this._isStale(s, o)) return;
            if (jrs.isTextFileOperationError(l) && l.textFileOperationResult === 0) {
              await this._tryLoadBinaryMedia(i, o, s);
              return;
            }
            this._setFileError(o, l);
          }
        }
        _waitForFileProvider(t, e, n) {
          if (this._fileService.hasProvider(t)) {
            this.setFile(t, e, n);
            return;
          }
          let i = !1,
            r;
          const s = () => {
              i || (i = !0, r?.dispose(), this._providerWait.value === a && this._providerWait.clear());
            },
            o = () => {
              if (!(i || !this._fileService.hasProvider(t))) {
                if (this._currentUri?.toString() !== t.toString()) {
                  s();
                  return;
                }
                s(), this.setFile(t, e, n);
              }
            },
            a = {
              dispose: s
            },
            l = () => {
              this._fileService.hasProvider(t) && o();
            },
            c = async () => {
              try {
                await this._fileService.canHandleResource(t), o();
              } catch (u) {
                i || this._logService.warn(`[GlassEditorHandle] file_provider_activation_failed fileScheme=${t.scheme}`, u);
              }
            };
          r = this._fileService.onDidChangeFileSystemProviderRegistrations(u => {
            u.scheme === t.scheme && u.added && o();
          }), this._providerWait.value = a, l(), queueMicrotask(l), c();
        }
        async setFilePath(t) {
          const e = this._workspaceContextService.getWorkspace().folders[0]?.uri;
          e && (await this.setFile(st.joinPath(e, t)));
        }
        setReadOnly(t) {
          this._isReadOnly !== t && (this._isReadOnly = t, t ? this._autoSaveScheduler.cancel() : (this._isDirty || this._editorOverlay?.isDirty()) && this._scheduleAutoSave(), this._updateEditorOptions());
        }
        get isReadOnly() {
          return this._isReadOnly;
        }
        async save() {
          if (this._autoSaveScheduler.cancel(), this._isReadOnly) return !1;
          if (this._editorOverlay) return this._editorOverlay.save();
          const t = this._currentUri;
          return t ? (await this._runExplicitSaveParticipants(t), this._autoSaveScheduler.cancel(), this._saveCurrentTextFile(t, {
            skipSaveParticipants: !0
          })) : !1;
        }
        async _runExplicitSaveParticipants(t) {
          const e = new Al();
          this._saveParticipantsCancellation.value = On(() => e.dispose(!0)), await bGC({
            files: this._textFileService.files,
            uri: t,
            logService: this._logService,
            token: e.token
          });
        }
        async revert() {
          if (this._autoSaveScheduler.cancel(), this._editorOverlay) {
            await this._editorOverlay.revert();
            return;
          }
          this._currentUri && (await this._textFileService.revert(this._currentUri));
        }
        focus() {
          if (this._editorOverlay) {
            this._editorOverlay.focus();
            return;
          }
          if (this._editor) {
            this._editor.widget.focus();
            return;
          }
          Qr(this._container).requestAnimationFrame(() => {
            this._editor?.widget.focus();
          });
        }
        get isEditorOverlayActive() {
          return this._editorOverlay !== void 0;
        }
        selectAllInEditorOverlay() {
          this._editorOverlay?.selectAll?.();
        }
        flushOverlayPendingContent() {
          const t = this._editorOverlay;
          t && (t.flushPendingContent?.(), this._syncOverlayDirtyState(t));
        }
        attachOverlay(t) {
          this._detachOverlay(), this._editorOverlay = t, this._dirtyListener.clear(), this._overlayDirtyListener.value = t.onDidChangeDirty(() => {
            this._syncOverlayDirtyState(t);
          }), this._isDirty = t.isDirty(), this._syncTabMeta(), this._setSnapshot({
            ...this._snapshot,
            isDirty: this._isDirty
          }), this._installAutoSaveListener();
        }
        _syncOverlayDirtyState(t) {
          if (this._editorOverlay !== t) return;
          const e = t.isDirty();
          e !== this._isDirty && (this._isDirty = e, this._syncTabMeta(), this._setSnapshot({
            ...this._snapshot,
            isDirty: e
          })), e ? this._scheduleAutoSave() : this._autoSaveScheduler.cancel();
        }
        async detachOverlay(t) {
          this._detachOverlay(), t?.revertMonaco && this._currentUri && (await this._textFileService.revert(this._currentUri));
        }
        _detachOverlay() {
          this._editorOverlay && (this._overlayDirtyListener.clear(), this._editorOverlay.dispose(), this._editorOverlay = void 0, this._isDirty = this._computeIsDirty(), this._installDirtyListener(), this._installAutoSaveListener(), this._syncTabMeta(), this._setSnapshot({
            ...this._snapshot,
            isDirty: this._isDirty
          }));
        }
        getEditorControl() {
          return this._editor?.widget;
        }
        getTextModel() {
          return this._latestModelHandle.value?.object.textEditorModel ?? null;
        }
        dispose() {
          this._detachOverlay(), super.dispose(), this._detach(), this._editorScope.dispose(), this._revokeMediaBlobUrls(), this._listeners.clear();
        }
        _prepareFileLoad() {
          this._dirtyListener.clear(), this._autoSaveListener.clear(), this._autoSaveScheduler.cancel(), this._imageFileWatcher.clear(), this._quickDiffDecorator.clear(), this._revokeMediaBlobUrls(), this._requestedEditorType === "diff" && (this._lastDiffUriIdentity = void 0);
        }
        async _loadFile(t) {
          let e = !1;
          return this._requestedEditorType === "diff" ? await this._loadDiffFile(t) : e = await this._loadCodeFile(t), this._isStale(t.version, t.filePath) || (this._isDirty = this._computeIsDirty(), this._syncTabMeta(), this._installDirtyListener(), this._installAutoSaveListener()), e;
        }
        _installCurrentFileWatcher(t) {
          if (t.scheme !== Mt.file && t.scheme !== Mt.vscodeRemote && t.scheme !== Mt.cursorWorker) {
            this._currentFileWatcher.clear();
            return;
          }
          this._currentFileWatcher.value = this._fileService.watch(t);
        }
        _setFileReadySnapshot(t) {
          this._clearPdfBytes(), this._setSnapshot({
            currentFilePath: t,
            isLoading: !1,
            isDirty: this._isDirty,
            error: void 0,
            contentType: "text",
            imageDataUrl: void 0,
            videoDataUrl: void 0,
            audioDataUrl: void 0,
            pdfBytesGeneration: void 0
          });
        }
        _reloadCurrentFile() {
          if (!this._currentUri) return;
          this._saveViewState();
          const t = this._currentUri,
            e = ++this._setFileVersion,
            n = t.toString();
          if (this._setSnapshot({
            ...this._snapshot,
            isLoading: !0,
            largeFileGate: void 0
          }), this._prepareFileLoad(), DSc(t.path)) {
            this._editor?.widget.setModel(null), this._setSnapshot({
              ...this._snapshot,
              isLoading: !0,
              largeFileGate: void 0,
              error: void 0,
              contentType: "pdf",
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0,
              pdfBytesGeneration: void 0
            }), this._tryLoadBinaryMedia(t, n, e);
            return;
          }
          this._loadFile({
            uri: t,
            filePath: n,
            version: e
          }).then(i => {
            this._isStale(e, n) || i || this._setFileReadySnapshot(n);
          }).catch(async i => {
            if (!this._isStale(e, n)) {
              if (this._isBinaryFileError(i)) {
                await this._tryLoadBinaryMedia(t, n, e);
                return;
              }
              this._setFileError(n, i);
            }
          });
        }
        _setFileError(t, e) {
          this._editor?.widget.setModel(null), this._setSnapshot({
            currentFilePath: t,
            isLoading: !1,
            isDirty: !1,
            error: this._errorMessage(e),
            ...(e instanceof Error && aM(e) === Ude.FILE_NOT_FOUND ? {
              isFileNotFound: !0
            } : {}),
            contentType: this._isBinaryFileError(e) ? "binary" : "text",
            imageDataUrl: void 0,
            videoDataUrl: void 0,
            audioDataUrl: void 0
          });
        }
        async _tryLoadBinaryMedia(t, e, n) {
          const i = _6e(t.path);
          if (_Bi(i)) {
            this._snapshot.contentType !== "pdf" && (this._editor?.widget.setModel(null), this._setSnapshot({
              currentFilePath: e,
              isLoading: !0,
              isDirty: !1,
              error: void 0,
              contentType: "pdf",
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0,
              pdfBytesGeneration: void 0
            })), await this._tryLoadPdfPreview(t, e, n);
            return;
          }
          const r = sNs(i);
          if (!r || !i) {
            this._editor?.widget.setModel(null), this._clearPdfBytes(), this._setSnapshot({
              currentFilePath: e,
              isLoading: !1,
              isDirty: !1,
              error: jzl,
              contentType: "binary",
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0,
              pdfBytesGeneration: void 0
            });
            return;
          }
          const s = oNs({
            resource: t,
            version: ++this._mediaSourceVersion
          });
          if (s) {
            this._installMediaFileWatcher(t, e), this._publishMediaSource({
              filePath: e,
              mediaKind: r,
              source: s
            });
            return;
          }
          try {
            const o = await this._readMediaAsBlobUrl(t, i);
            if (this._isStale(n, e)) {
              URL.revokeObjectURL(o);
              return;
            }
            this._installMediaFileWatcher(t, e), this._publishMediaSource({
              filePath: e,
              mediaKind: r,
              source: o,
              ownedBlobUrl: o
            });
          } catch {
            if (this._isStale(n, e)) return;
            this._editor?.widget.setModel(null), this._clearPdfBytes(), this._setSnapshot({
              currentFilePath: e,
              isLoading: !1,
              isDirty: !1,
              error: `Failed to load ${r}`,
              contentType: r,
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0,
              pdfBytesGeneration: void 0
            });
          }
        }
        async _tryLoadPdfPreview(t, e, n) {
          try {
            const i = await this._fileService.stat(t);
            if (this._isStale(n, e)) return;
            if (i.size > bBi) {
              this._editor?.widget.setModel(null), this._setPdfTooLargeSnapshot(e);
              return;
            }
            const r = await this._readFileBytes(t);
            if (this._isStale(n, e)) return;
            if (r.byteLength > bBi) {
              this._editor?.widget.setModel(null), this._setPdfTooLargeSnapshot(e);
              return;
            }
            this._installMediaFileWatcher(t, e), this._publishPdfBytes(e, r);
          } catch {
            if (this._isStale(n, e)) return;
            this._editor?.widget.setModel(null), this._clearPdfBytes(), this._setSnapshot({
              currentFilePath: e,
              isLoading: !1,
              isDirty: !1,
              error: "Failed to load PDF",
              contentType: "binary",
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0,
              pdfBytesGeneration: void 0
            });
          }
        }
        async _readFileBytes(t) {
          const n = (await this._fileService.readFile(t)).value.buffer;
          return n.buffer instanceof ArrayBuffer ? new Uint8Array(n.buffer, n.byteOffset, n.byteLength) : new Uint8Array(n);
        }
        async _readMediaAsBlobUrl(t, e) {
          const n = await this._readFileBytes(t),
            i = new Blob([n], {
              type: e
            });
          return URL.createObjectURL(i);
        }
        _publishPdfBytes(t, e) {
          this._revokeMediaBlobUrls(), this._editor?.widget.setModel(null), this._pdfBytes = e, this._pdfBytesGeneration += 1, this._setSnapshot({
            currentFilePath: t,
            isLoading: !1,
            isDirty: !1,
            error: void 0,
            contentType: "pdf",
            imageDataUrl: void 0,
            videoDataUrl: void 0,
            audioDataUrl: void 0,
            pdfBytesGeneration: this._pdfBytesGeneration
          });
        }
        _clearPdfBytes() {
          this._pdfBytes = void 0;
        }
        _setPdfTooLargeSnapshot(t) {
          this._clearPdfBytes(), this._setSnapshot({
            currentFilePath: t,
            isLoading: !1,
            isDirty: !1,
            error: yuv,
            contentType: "binary",
            imageDataUrl: void 0,
            videoDataUrl: void 0,
            audioDataUrl: void 0,
            pdfBytesGeneration: void 0
          });
        }
        _publishMediaSource({
          filePath: t,
          mediaKind: e,
          source: n,
          ownedBlobUrl: i
        }) {
          this._revokeMediaBlobUrls(), this._clearPdfBytes(), this._editor?.widget.setModel(null), this._mediaBlobUrl = i, this._setSnapshot({
            currentFilePath: t,
            isLoading: !1,
            isDirty: !1,
            error: void 0,
            contentType: e,
            imageDataUrl: e === "image" ? n : void 0,
            videoDataUrl: e === "video" ? n : void 0,
            audioDataUrl: e === "audio" ? n : void 0,
            pdfBytesGeneration: void 0
          });
        }
        _installMediaFileWatcher(t, e) {
          this._imageFileWatcher.clear(), this._imageFileWatcher.value = this._fileService.onDidFilesChange(n => {
            !n.affects(t, hz.UPDATED) || this._currentUri?.toString() !== e || this._refreshMedia(t, e);
          });
        }
        async _refreshMedia(t, e) {
          const n = _6e(t.path);
          if (_Bi(n)) {
            const a = this._setFileVersion,
              l = ++this._mediaSourceVersion,
              c = () => this._isStale(a, e) || l !== this._mediaSourceVersion;
            try {
              const u = await this._fileService.stat(t);
              if (c()) return;
              if (u.size > bBi) {
                this._setPdfTooLargeSnapshot(e);
                return;
              }
              const d = await this._readFileBytes(t);
              if (c()) return;
              if (d.byteLength > bBi) {
                this._setPdfTooLargeSnapshot(e);
                return;
              }
              this._publishPdfBytes(e, d);
            } catch {}
            return;
          }
          const i = sNs(n);
          if (!i || !n) return;
          const r = this._setFileVersion,
            s = ++this._mediaSourceVersion,
            o = oNs({
              resource: t,
              version: s
            });
          if (o) {
            this._publishMediaSource({
              filePath: e,
              mediaKind: i,
              source: o
            });
            return;
          }
          try {
            const a = await this._readMediaAsBlobUrl(t, n);
            if (this._isStale(r, e) || s !== this._mediaSourceVersion) {
              URL.revokeObjectURL(a);
              return;
            }
            this._publishMediaSource({
              filePath: e,
              mediaKind: i,
              source: a,
              ownedBlobUrl: a
            });
          } catch {}
        }
        _clearCurrentFile() {
          this._saveViewState(), this._dirtyListener.clear(), this._autoSaveListener.clear(), this._autoSaveScheduler.cancel(), this._imageFileWatcher.clear(), this._currentFileWatcher.clear(), this._providerWait.clear(), this._quickDiffDecorator.clear(), this._originalModelHandle.clear(), this._latestModelHandle.clear(), this._lastDiffUriIdentity = void 0, this._editor?.widget.setModel(null), this._revokeMediaBlobUrls();
        }
        _revokeMediaBlobUrls() {
          this._mediaBlobUrl && (URL.revokeObjectURL(this._mediaBlobUrl), this._mediaBlobUrl = void 0), this._clearPdfBytes();
        }
        _detectLanguage(t, e) {
          const n = t.getLanguageId();
          if (n !== "plaintext" && n !== "unknown") return;
          const i = this._languageService.guessLanguageIdByFilepathOrFirstLine(e);
          if (i && i !== "unknown" && i !== "plaintext") {
            t.setLanguage(i);
            return;
          }
          const r = pVv[n2(e).toLowerCase()];
          r && t.setLanguage(r);
        }
        async _loadCodeFile(t) {
          const {
            uri: e,
            filePath: n,
            version: i
          } = t;
          if (e.scheme === Mt.untitled) Cd.isAbsolute(e.path) ? this._untitledTextEditorService.create({
            associatedResource: e
          }) : this._untitledTextEditorService.create({
            untitledResource: e
          });else {
            const o = ZCl(e),
              a = cuC(o ? "wysiwyg-markdown" : Cy0(e) || T__(n) ? "heavy-preview" : "plain", SGC(this._experimentService)),
              l = _6e(e.path),
              d = !(sNs(l) !== void 0 || _Bi(l)) && !this._largeFileGateOverrides.has(n) ? Math.min(a, Z2t) : Z2t;
            let h;
            try {
              const p = await this._textFileService.files.resolve(e, {
                  reason: 2,
                  limits: {
                    size: d
                  }
                }),
                f = p.isDirty() ? 0 : p.textEditorModel?.getValueLength() ?? 0;
              h = f > d ? f : void 0;
            } catch (p) {
              if (!(p instanceof I9t)) throw p;
              h = p.size;
            }
            if (h !== void 0) return this._isStale(i, n) ? !1 : h > Z2t ? (this._setSnapshot({
              currentFilePath: n,
              isLoading: !1,
              isDirty: !1,
              error: "File is too large to preview",
              contentType: "text",
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0
            }), !0) : (this._editor?.widget.setModel(null), this._latestModelHandle.clear(), this._originalModelHandle.clear(), this._setSnapshot({
              currentFilePath: n,
              isLoading: !1,
              isDirty: !1,
              error: void 0,
              contentType: "text",
              imageDataUrl: void 0,
              videoDataUrl: void 0,
              audioDataUrl: void 0,
              largeFileGate: {
                sizeBytes: h,
                thresholdBytes: a,
                isMarkdown: o
              }
            }), !0);
          }
          const r = await this._textModelService.createModelReference(e);
          if (this._isStale(i, n)) return r.dispose(), !1;
          this._originalModelHandle.clear(), this._latestModelHandle.value = r;
          const s = r.object.textEditorModel;
          return this._detectLanguage(s, e), this._updateEditorOptions(), this._attachCodeModel({
            model: s,
            filePath: n,
            focus: !t.preserveFocus
          }), !1;
        }
        _attachCodeModel({
          model: t,
          filePath: e,
          focus: n = !0
        }) {
          this._editor?.type === "code" && (this._editor.widget.setModel(t), this._layout(), this._restoreViewState(e), this._applyPendingSelection(), this._syncQuickDiffDecorator(t), n && this._editor.widget.focus());
        }
        _syncQuickDiffDecorator(t) {
          if (this._editor?.type !== "code") {
            this._quickDiffDecorator.clear();
            return;
          }
          const e = this._quickDiffModelService.createQuickDiffModelReference(t.uri);
          if (!e) {
            this._quickDiffDecorator.clear();
            return;
          }
          this._quickDiffDecorator.value = this._instantiationService.createInstance(XKe, this._editor.widget, e, !0);
        }
        _applyPendingSelection() {
          const t = this._pendingSelection;
          if (!t || this._editor?.type !== "code" || !Xc(this._editor.widget.getModel()?.uri, t.resource)) return;
          this._pendingSelection = void 0;
          const {
              selection: e,
              preserveFocus: n
            } = t,
            i = Math.max(1, e.startLineNumber),
            r = Math.max(1, e.startColumn),
            s = Math.max(i, e.endLineNumber),
            o = Math.max(1, e.endColumn),
            a = new zt(i, r, s, o);
          this._editor.widget.setSelection(new _u(i, r, s, o)), (() => {
            this._editor?.type === "code" && (this._editor.widget.revealRangeNearTopIfOutsideViewport(a, 0), n || this._editor.widget.focus());
          })();
        }
        _resetToTop() {
          this._editor?.type === "code" && (this._editor.widget.setPosition({
            lineNumber: 1,
            column: 1
          }), this._editor.widget.setScrollTop(0));
        }
        _buildDiffUris({
          fileUri: t
        }) {
          const e = n => t.with({
            scheme: "git",
            query: JSON.stringify({
              path: t.fsPath,
              ref: n
            })
          });
          switch (this._requestedDiffScope) {
            case "unstaged":
              return {
                originalUri: e(""),
                modifiedUri: t
              };
            case "staged":
              return {
                originalUri: e("HEAD"),
                modifiedUri: e("")
              };
            case "committed":
              {
                const n = this._glassDiffService.getCommittedBranchModel(),
                  i = n.mergeBaseRefName,
                  r = n.effectiveTargetRefName;
                return {
                  originalUri: i ? e(i) : void 0,
                  modifiedUri: e(r)
                };
              }
            default:
              {
                const n = this._requestedDiffScope;
                throw new Error(`Unknown diff scope: ${n}`);
              }
          }
        }
        async _loadDiffFile({
          uri: t,
          filePath: e,
          version: n
        }) {
          this._refreshDiffUriIdentityFromCurrentUris();
          const {
            originalUri: i,
            modifiedUri: r
          } = this._buildDiffUris({
            fileUri: t
          });
          let s, o;
          try {
            s = await this._textModelService.createModelReference(r);
          } catch {
            s = this._createEmptyTextModelReference();
          }
          if (i) try {
            o = await this._textModelService.createModelReference(i);
          } catch {
            o = void 0;
          }
          if (this._isStale(n, e)) {
            s.dispose(), o?.dispose();
            return;
          }
          o || (o = this._createEmptyTextModelReference()), this._latestModelHandle.value = s, this._originalModelHandle.value = o, this._detectLanguage(s.object.textEditorModel, t), await this._attachDiffModel({
            modifiedModel: s.object.textEditorModel,
            originalModel: o.object.textEditorModel,
            filePath: e,
            version: n
          });
        }
        _computeDiffUriIdentity() {
          if (!this._currentUri) return;
          const {
            originalUri: t,
            modifiedUri: e
          } = this._buildDiffUris({
            fileUri: this._currentUri
          });
          return String(sR({
            scope: this._requestedDiffScope,
            original: t?.toString() ?? null,
            modified: e.toString()
          }));
        }
        _refreshDiffUriIdentityFromCurrentUris() {
          this._lastDiffUriIdentity = this._computeDiffUriIdentity();
        }
        _createEmptyTextModelReference() {
          const t = this._modelService.createModel("", null);
          return {
            isEmptyTextModelReference: !0,
            object: {
              textEditorModel: t
            },
            dispose: () => t.dispose()
          };
        }