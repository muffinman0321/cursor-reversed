var PSc,
  MSc,
  sXe,
  Z__,
  J__,
  eb_,
  zF,
  xGC = L({
    "glass-markdown-wysiwyg-surface.js"() {
      "use strict";

      E(), qn(), Xn(), qt(), Ve(), Ri(), Rr(), Sn(), kt(), sXt(), rMn(), Qlt(), sPv(), ul(), gv(), F_(), Av(), Bm(), RR(), Dp(), vv(), ax(), fu(), Sd(), CGC(), EGC(), PSc = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), MSc = t => {
        throw TypeError(t);
      }, sXe = (t, e) => (n, i) => e(n, i, t), Z__ = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && MSc("Object expected");
          var i, r;
          n && (i = e[PSc("asyncDispose")]), i === void 0 && (i = e[PSc("dispose")], n && (r = i)), typeof i != "function" && MSc("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, J__ = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, eb_ = 2e3, zF = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u) {
          super(), this._handle = t, this._tabId = e, this._instantiationService = n, this._fileService = i, this._markdownModeService = r, this._keybindingRouterService = s, this._commandService = o, this._activeAgentService = a, this._agentRepositoryService = l, this._storageService = c, this._onDidChangeMarkdownUi = this._register(new Ze()), this._onDidChangeRichTextEditor = this._register(new Ze()), this._fileChangeListener = this._register(new ei()), this._previewViewStateTracking = this._register(new ei()), this._richTextEditor = null, this._flushEnqueued = !1, this._formattingSelectionActive = !1, this._viewStateKeyPrefix = i3i(Uh.FILE_TAB_MARKDOWN_PREVIEW_VIEW_STATE, u.getWorkspace().id), zF._surfaceByTabId.set(this._tabId, this), this._register(this._markdownModeService.onDidModeChange(d => {
            const h = this._getMarkdownResource();
            h && d.uri.toString() === h.toString() && (this._maybeNotifySnapshotChanged(), this._queueFlush());
          }));
        }
        static _runAfterChain(t, e) {
          const r = (zF._mountChains.get(t) ?? Promise.resolve()).then(e).catch(s => {
            console.error("[Glass markdown preview]", s);
          }).finally(() => {
            zF._mountChains.get(t) === r && zF._mountChains.delete(t);
          });
          return zF._mountChains.set(t, r), r;
        }
        _isAskSideChatAvailable() {
          var t = [];
          try {
            const i = this._activeAgentService.getActiveAgentId();
            if (!i) return !1;
            const r = Z__(t, this._agentRepositoryService.getAgent(i));
            return r !== void 0 && r.header.source !== "draft" && r.header.source !== "cloud" && !y1(r.header) && hOi(r.composerDataHandle.data);
          } catch (i) {
            var e = i,
              n = !0;
          } finally {
            J__(t, e, n);
          }
        }
        dispose() {
          this._setFormattingSelectionActive(!1), zF._surfaceByTabId.delete(this._tabId);
          const t = this._lastMountedMarkdownResourceKey ?? this._getMarkdownResource()?.toString();
          zF._runAfterChain(this._tabId, async () => {
            await this._teardownWysiwygOverlay(t);
          }), super.dispose();
        }
        subscribeMarkdownUi(t) {
          return this._onDidChangeMarkdownUi.event(t);
        }
        subscribeRichTextEditor(t) {
          return this._onDidChangeRichTextEditor.event(t);
        }
        getRichTextEditor() {
          return this._richTextEditor;
        }
        _setRichTextEditor(t) {
          this._richTextEditor !== t && (this._richTextEditor = t, this._onDidChangeRichTextEditor.fire());
        }
        getMarkdownUiSnapshot() {
          const t = this._computeUiSnapshot(),
            e = this._cachedUiSnapshotForExternalStore;
          return e !== void 0 && this._snapshotsEqual(e, t) ? e : (this._cachedUiSnapshotForExternalStore = t, t);
        }
        isPreviewAvailableForFind() {
          const t = this._rendererInput;
          return !t?.isActiveTab || !t.hostElement ? !1 : this._handle.isEditorOverlayActive && this._computeUiSnapshot().showPreview;
        }
        syncRendererLayout(t) {
          this._rendererInput = t, (!t.isActiveTab || !t.showPreview) && this._setFormattingSelectionActive(!1), this._maybeNotifySnapshotChanged(), this._queueFlush();
        }
        reactEffectCleanup() {
          const t = this._getMarkdownResource()?.toString();
          zF._runAfterChain(this._tabId, async () => {
            this._store.isDisposed || (await this._teardownWysiwygOverlay(t));
          });
        }
        setRangedOpen(t) {
          Xc(this._rangedOpenResource, t) || (this._rangedOpenResource = t, this._maybeNotifySnapshotChanged(), this._queueFlush());
        }
        async setHeaderMode(t) {
          const e = this._getMarkdownResource();
          if (!e) return;
          const n = this._rangedOpenResource !== void 0;
          this._rangedOpenResource = void 0;
          const i = t === "rich" ? D2.RICH : D2.RAW;
          if (this._handle.flushOverlayPendingContent(), i === D2.RICH) this._markdownModeService.setMode(e, D2.RICH);else {
            this._setFormattingSelectionActive(!1);
            const r = this._lastMountedHost;
            r && (r.style.display = "none"), this._markdownModeService.setMode(e, D2.RAW);
          }
          n && (this._maybeNotifySnapshotChanged(), this._queueFlush());
        }
        _maybeNotifySnapshotChanged() {
          const t = this._computeUiSnapshot();
          this._snapshotsEqual(this._lastNotifiedSnapshot, t) || (this._lastNotifiedSnapshot = t, this._onDidChangeMarkdownUi.fire());
        }
        _snapshotsEqual(t, e) {
          return t ? t.filePath === e.filePath && t.editorType === e.editorType && t.showPreview === e.showPreview && t.showModeSwitcher === e.showModeSwitcher && t.headerMode === e.headerMode : !1;
        }
        _queueFlush() {
          this._flushEnqueued || (this._flushEnqueued = !0, zF._runAfterChain(this._tabId, async () => {
            this._flushEnqueued = !1, !this._store.isDisposed && this._flushMountAndWatcher();
          }));
        }
        _computeUiSnapshot() {
          return this.computeUiSnapshotFor(this._rendererInput?.filePath, this._rendererInput?.editorType ?? "code");
        }
        computeUiSnapshotFor(t, e) {
          const n = this._parseResource(t),
            i = this._computeShowModeSwitcher(n, e),
            r = n && Xc(n, this._rangedOpenResource) ? D2.RAW : this._getMarkdownMode(n),
            s = i && r === D2.RICH,
            o = r === D2.RICH ? "rich" : "raw";
          return {
            filePath: t,
            editorType: e,
            showPreview: s,
            showModeSwitcher: i,
            headerMode: o
          };
        }
        _getMarkdownResource() {
          return this._parseResource(this._rendererInput?.filePath);
        }
        _parseResource(t) {
          if (t) try {
            return st.parse(t);
          } catch {
            return;
          }
        }
        _computeShowModeSwitcher(t, e) {
          return !t || e !== "code" ? !1 : ZCl(t);
        }
        _getMarkdownMode(t) {
          return t ? this._markdownModeService.getMode(t, {
            defaultWhenUnset: D2.RICH
          }) : D2.RICH;
        }
        _viewStateKey(t) {
          return `${this._viewStateKeyPrefix}/${t}`;
        }
        _trackPreviewViewState(t, e) {
          const n = new Pt();
          return n.add(si(t, "scroll", () => {
            t.checkVisibility() && (this._capturedViewState = e.getViewState?.());
          }, {
            capture: !0,
            passive: !0
          })), this._previewViewStateTracking.value = n, n;
        }
        _persistCapturedViewState() {
          const t = this._lastMountedMarkdownResourceKey,
            e = this._capturedViewState;
          this._capturedViewState = void 0, !(t === void 0 || e === void 0) && this._storageService.store(this._viewStateKey(t), JSON.stringify(e), qo.APPLICATION, qg.MACHINE);
        }
        async _teardownWysiwygOverlay(t) {
          this._setFormattingSelectionActive(!1), t !== void 0 && zF._ownerByResource.get(t) === this._tabId && zF._ownerByResource.delete(t), this._previewViewStateTracking.clear(), this._persistCapturedViewState(), this._lastMountedMarkdownResourceKey = void 0, this._lastMountedHost = void 0, this._setRichTextEditor(null), this._handle.isEditorOverlayActive && (this._handle.flushOverlayPendingContent(), await this._handle.detachOverlay({
            revertMonaco: !1
          }));
        }
        _mayStillOwnResource(t) {
          if (this._lastMountedMarkdownResourceKey === t) return !0;
          const e = this._getMarkdownResource();
          return !e || e.toString() !== t ? !1 : this._handle.isEditorOverlayActive || this._computeUiSnapshot().showPreview;
        }
        _flushMountAndWatcher() {
          const t = this._computeUiSnapshot(),
            e = this._getMarkdownResource(),
            n = this._rendererInput,
            i = n?.isActiveTab ?? !1,
            r = n?.hostElement ?? null;
          if (this._fileChangeListener.clear(), t.showPreview && e && i && (this._fileChangeListener.value = this._fileService.onDidFilesChange(async s => {
            this._store.isDisposed || s.contains(e, hz.UPDATED) && (this._handle.flushOverlayPendingContent(), this._handle.getSnapshot().isDirty || (await this._handle.revert()));
          })), t.showPreview && e && i && r) {
            const s = e,
              o = r;
            zF._runAfterChain(this._tabId, async () => {
              if (this._store.isDisposed || !this._isMountScenarioStillActive(s, o)) return;
              o.style.display = "";
              const a = s.toString();
              if (this._handle.isEditorOverlayActive) {
                if (this._lastMountedMarkdownResourceKey === a && this._lastMountedHost === o) return;
                const h = this._lastMountedMarkdownResourceKey;
                if (await this._teardownWysiwygOverlay(h), !this._isMountScenarioStillActive(s, o)) return;
              }
              const l = zF._ownerByResource.get(a);
              if (l && l !== this._tabId) {
                if (zF._surfaceByTabId.get(l)?._mayStillOwnResource(a)) return;
                zF._ownerByResource.delete(a);
              }
              zF._ownerByResource.set(a, this._tabId);
              let c, u;
              try {
                o.replaceChildren(), o.style.removeProperty("display"), o.style.removeProperty("visibility"), c = this._instantiationService.createInstance(OG, s), u = this._instantiationService.createInstance(x9s);
                const d = mnc(o, this._instantiationService, c, {
                    subscribeMonacoModelChanges: !1,
                    enableFrontmatterUi: !0,
                    fileIconVariant: "cursor-mixed",
                    linkContextMenu: !0,
                    onAskAgent: g => {
                      this._commandService.executeCommand(mle, {
                        markdownPreviewSelection: {
                          text: g,
                          uri: s.toJSON()
                        }
                      });
                    },
                    onAskSideChat: g => {
                      this._commandService.executeCommand(XZt, {
                        markdownPreviewSelection: {
                          text: g,
                          uri: s.toJSON()
                        }
                      });
                    },
                    askSideChatAvailable: this._isAskSideChatAvailable(),
                    askAgentShortcut: vr ? "\u2318L" : "Ctrl+L",
                    onEditableTextSelectionFocusChange: g => {
                      this._isMountScenarioStillActive(s, o) && this._setFormattingSelectionActive(g);
                    },
                    onEditorReady: g => {
                      g && this._setRichTextEditor(g);
                    },
                    richLinkPresentationProvider: u,
                    rootWorkspaceServices: this._rendererInput?.rootWorkspaceServices
                  }),
                  h = {
                    dispose: () => {
                      u?.dispose(), (o.ownerDocument.defaultView ?? globalThis).setTimeout(() => {
                        d.dispose();
                      }, 0), c.dispose();
                    },
                    isDirty: () => c.isDirty(),
                    flushPendingContent: () => {
                      d.flushPendingContent?.();
                    },
                    save: async () => (await c.save(0, {}), !0),
                    revert: async () => {
                      await IGC(c, d.reload);
                    },
                    focus: () => d.focus(),
                    selectAll: () => d.selectAll?.(),
                    onDidChangeDirty: c.onDidChangeDirty
                  };
                this._handle.attachOverlay(h), this._lastMountedMarkdownResourceKey = a, this._lastMountedHost = o;
                const p = this._trackPreviewViewState(o, d),
                  f = wGC(this._storageService.get(this._viewStateKey(a), qo.APPLICATION));
                if (f) {
                  o.style.visibility = "hidden";
                  const g = () => {
                    p.isDisposed || o.style.removeProperty("visibility");
                  };
                  d.setViewState?.(f).then(g), p.add($l(g, eb_));
                }
              } catch (d) {
                throw zF._ownerByResource.get(a) === this._tabId && zF._ownerByResource.delete(a), u?.dispose(), c?.dispose(), d;
              }
            });
          } else zF._runAfterChain(this._tabId, async () => {
            this._store.isDisposed || (await this._teardownWysiwygOverlay(this._getMarkdownResource()?.toString()));
          });
        }
        _isMountScenarioStillActive(t, e) {
          const n = this._computeUiSnapshot(),
            i = this._getMarkdownResource(),
            r = this._rendererInput;
          return !n.showPreview || !r?.isActiveTab || !i || i.toString() !== t.toString() ? !1 : r.hostElement === e;
        }
        _setFormattingSelectionActive(t) {
          this._formattingSelectionActive !== t && (this._formattingSelectionActive = t, this._keybindingRouterService.setContext(Qys.key, t));
        }
      }, zF._mountChains = new Map(), zF._ownerByResource = new Map(), zF._surfaceByTabId = new Map(), zF = Ae([sXe(2, _n), sXe(3, a_), sXe(4, Xlt), sXe(5, fC), sXe(6, iu), sXe(7, Jp), sXe(8, oa), sXe(9, Vu), sXe(10, J_)], zF);
    }
  });
function DSc(t) {
  return _Bi(_6e(t));
}