p3e,
  ib_ = L({
    "glass-editor-service.contract.js"() {
      "use strict";

      E(), kt(), EKg(), p3e = gEs;
    }
  }),
  u9n,
  pMt,
  cnn,
  mMt = L({
    "glass-editor-service.js"() {
      "use strict";

      E(), EYe(), qn(), Xn(), bi(), Ve(), A0(), lf(), s0(), Un(), kt(), id(), F_(), Dp(), fu(), nb_(), ib_(), fme(), nb_(), ib_(), u9n = {
        extensionId: "vscodevim.vim",
        activeContextKey: "vim.active",
        toggleCommand: "toggleVim"
      }, pMt = {
        extensionId: "asvetliakov.vscode-neovim",
        initContextKey: "neovim.init",
        modeContextKey: "neovim.mode",
        restartCommand: "vscode-neovim.restart",
        stopCommand: "vscode-neovim.stop"
      }, cnn = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this._instantiationService = t, this._storageService = e, this._commandService = n, this._extensionService = i, this._contextKeyService = r, this._codeEditorService = s, this._lifecycleService = o, this._handles = new Map(), this._pendingFileWaitersByTabId = new Map(), this._tabIdByEditor = new Map(), this._editorFocusListeners = this._register(new ua()), this._pendingEditorHandleWaits = this._register(new Pt()), this._currentKeybindingStyle = "default", this._pendingVimModeSync = Promise.resolve(), this._currentKeybindingStyle = this._readKeybindingStyle(), this._reconcileInitialKeybindingStyle(), this._register(this._storageService.onDidChangeValue(qo.APPLICATION, Uh.EDITOR_PREFERENCES, this._store)(async () => {
            const l = this._readKeybindingStyle();
            this._currentKeybindingStyle !== l && (this._currentKeybindingStyle = l, await this._enqueueVimModeSync(l));
          }));
          const a = this._codeEditorService.listCodeEditors();
          for (const l of a) this._trackCodeEditor(l);
          a.length > 0 && this._enqueueVimModeSync(this._currentKeybindingStyle), this._register(this._codeEditorService.onCodeEditorAdd(l => {
            this._trackCodeEditor(l), this._enqueueVimModeSync(this._currentKeybindingStyle);
          })), this._register(this._contextKeyService.onDidChangeContext(l => {
            l.affectsSome(cnn._VIM_CONTEXT_KEYS) && this._currentKeybindingStyle !== "vim" && (this._refreshEditorCursorStyles(), this._enqueueVimModeSync(this._currentKeybindingStyle));
          })), this._register(this._codeEditorService.onCodeEditorRemove(l => {
            this._editorFocusListeners.deleteAndDispose(l), this._tabIdByEditor.delete(l);
          })), this._register(this._lifecycleService.onBeforeShutdown(() => {
            this._flushAllOverlayPendingContent();
          }));
        }
        _readKeybindingStyle() {
          const t = this._storageService.get(Uh.EDITOR_PREFERENCES, qo.APPLICATION);
          if (t) try {
            const e = pye(JSON.parse(t));
            if (e) return e.keybindings;
          } catch {}
          return "default";
        }
        _trackCodeEditor(t) {
          this._editorFocusListeners.has(t) || this._editorFocusListeners.set(t, t.onDidFocusEditorText(() => {
            this._enqueueVimModeSync(this._currentKeybindingStyle);
          }));
        }
        _flushAllOverlayPendingContent() {
          for (const t of this._handles.values()) t.flushOverlayPendingContent();
        }
        async _enqueueVimModeSync(t) {
          const e = this._pendingVimModeSync.then(() => this._syncVimModeForKeybindingStyle(t));
          return this._pendingVimModeSync = e.catch(() => {}), e;
        }
        async _reconcileInitialKeybindingStyle() {
          await this._extensionService.whenInstalledExtensionsRegistered(), await this._enqueueVimModeSync(this._currentKeybindingStyle);
        }
        async _syncVimModeForKeybindingStyle(t) {
          const e = t === "vim";
          e || this._refreshEditorCursorStyles();
          const [n, i] = await Promise.all([this._extensionService.getExtension(u9n.extensionId), this._extensionService.getExtension(pMt.extensionId)]),
            r = e ? n ? "vscodevim" : i ? "neovim" : void 0 : void 0,
            s = r === "vscodevim",
            o = r === "neovim";
          if (n && s) {
            const c = {
              startup: !1,
              extensionId: n.identifier,
              activationEvent: `onCommand:${u9n.toggleCommand}`
            };
            try {
              await this._extensionService.activateById(n.identifier, c);
            } catch (u) {
              Sr(u);
            }
          }
          const a = this._contextKeyService.getContext(null),
            l = (a.getValue(pMt.initContextKey) ?? !1) || a.getValue(pMt.modeContextKey) !== void 0;
          if (n && (await this._ensureVscodeVimActiveState(s)), i && l !== o) try {
            await this._commandService.executeCommand(o ? pMt.restartCommand : pMt.stopCommand);
          } catch (c) {
            Sr(c);
          }
          e || this._refreshEditorCursorStyles();
        }
        _readVscodeVimActive() {
          return this._contextKeyService.getContext(null).getValue(u9n.activeContextKey) ?? !1;
        }
        async _ensureVscodeVimActiveState(t) {
          for (let n = 0; n < 5; n++) {
            if (this._readVscodeVimActive() === t) return;
            const i = this._waitForVimContextChange(1e3);
            try {
              await this._commandService.executeCommand(u9n.toggleCommand);
            } catch (r) {
              Sr(r);
              return;
            }
            await i;
          }
        }
        _waitForVimContextChange(t) {
          return new Promise(e => {
            const n = new Pt(),
              i = () => {
                n.dispose(), e();
              };
            n.add(this._contextKeyService.onDidChangeContext(r => {
              r.affectsSome(cnn._VIM_CONTEXT_KEYS) && i();
            })), n.add($l(i, t));
          });
        }
        _refreshEditorCursorStyles() {
          for (const t of this._handles.values()) t.refreshEditorOptions();
        }
        getHandle(t) {
          return this._handles.get(t);
        }
        getTabIdForEditor(t) {
          return this._resolveTabIdForEditor(t);
        }
        _waitForEditorHandle(t, e = 5e3) {
          const n = this._handles.get(t);
          return n ? Promise.resolve(n) : this._store.isDisposed || this._pendingEditorHandleWaits.isDisposed ? Promise.resolve(void 0) : new Promise(i => {
            const r = Date.now() + e,
              s = al(),
              o = new Pt(),
              a = o.add(new ei());
            if (this._store.isDisposed || this._pendingEditorHandleWaits.isDisposed) {
              o.dispose(), i(void 0);
              return;
            }
            this._pendingEditorHandleWaits.add(o);
            let l = !1;
            const c = d => {
                l || (l = !0, this._pendingEditorHandleWaits.delete(o), i(d));
              },
              u = () => {
                const d = this._handles.get(t);
                if (d) {
                  c(d);
                  return;
                }
                if (Date.now() >= r) {
                  c(void 0);
                  return;
                }
                a.value = sT(s, u);
              };
            o.add(On(() => {
              l || (l = !0, this._pendingEditorHandleWaits.deleteAndLeak(o), i(void 0));
            })), a.value = sT(s, u);
          });
        }
        async waitForFileEditor(t, e) {
          const n = await this._waitForEditorHandle(t);
          if (!n) return;
          const i = () => {
              const s = n.getSnapshot(),
                o = n.getEditorControl();
              if (!(s.currentFilePath !== e || s.isLoading || s.error !== void 0 || s.largeFileGate !== void 0 || !o || !Z1(o))) return o;
            },
            r = i();
          return r || new Promise(s => {
            const o = n.getSnapshot().currentFilePath,
              a = c => {
                l(), this._removePendingFileWaiter(t, a), s(c);
              };
            this._addPendingFileWaiter(t, a);
            const l = n.subscribe("snapshotChanged", () => {
              const c = i();
              if (c) {
                a(c);
                return;
              }
              const u = n.getSnapshot();
              if (u.currentFilePath === e && !u.isLoading && (u.error !== void 0 || u.largeFileGate !== void 0)) {
                a(void 0);
                return;
              }
              u.currentFilePath !== void 0 && u.currentFilePath !== e && u.currentFilePath !== o && a(void 0);
            });
          });
        }
        _addPendingFileWaiter(t, e) {
          const n = this._pendingFileWaitersByTabId.get(t) ?? new Set();
          n.add(e), this._pendingFileWaitersByTabId.set(t, n);
        }
        _removePendingFileWaiter(t, e) {
          const n = this._pendingFileWaitersByTabId.get(t);
          n && (n.delete(e), n.size === 0 && this._pendingFileWaitersByTabId.delete(t));
        }
        _settlePendingFileWaiters(t, e) {
          const n = this._pendingFileWaitersByTabId.get(t);
          if (n) {
            this._pendingFileWaitersByTabId.delete(t);
            for (const i of n) i(e);
          }
        }
        _resolveTabIdForEditor(t) {
          const e = this._tabIdByEditor.get(t);
          if (e) return e;
          for (const [n, i] of this._handles) if (i.getEditorControl() === t) return this._tabIdByEditor.set(t, n), n;
        }
        createHandle(t, e = {}) {
          const n = this._handles.get(t);
          if (n) return n;
          const i = this._instantiationService.createInstance(ife, {
            ...e,
            tabId: t
          });
          return this._handles.set(t, i), i;
        }
        releaseHandle(t) {
          const e = this._handles.get(t);
          e && (this._settlePendingFileWaiters(t, void 0), e.dispose(), this._handles.delete(t));
        }
        dispose() {
          this._pendingEditorHandleWaits.dispose();
          for (const [t, e] of this._handles.entries()) this._settlePendingFileWaiters(t, void 0), e.dispose();
          this._handles.clear(), super.dispose();
        }
      }, cnn._VIM_CONTEXT_KEYS = new Set([u9n.activeContextKey, pMt.initContextKey, pMt.modeContextKey]), cnn = Ae([F(0, _n), F(1, Vu), F(2, iu), F(3, nd), F(4, QD), F(5, Xu), F(6, KBe)], cnn), Cn(p3e, cnn, 1);
    }
  }),
  oji,
  rb_,
  A9s,
  NSc = L({
    "glass-file-decoration-service.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), n9e(), oji = Qn("glassFileDecorationService"), rb_ = {
        M: "modified",
        A: "added",
        D: "deleted",
        R: "renamed",
        U: "untracked",
        T: "modified",
        C: "added"
      }, A9s = class extends at {
        constructor(t) {
          super(), this._decorationsService = t;
        }
        getDecoration(t, e) {
          const n = this._decorationsService.getDecoration(t, e ?? !1);
          if (!n) return;
          const i = n.letter;
          if (!i) {
            n.dispose();
            return;
          }
          const r = rb_[i];
          if (!r) {
            n.dispose();
            return;
          }
          return n.dispose(), {
            letter: i,
            status: r
          };
        }
        onDidChange(t) {
          return this._decorationsService.onDidChangeDecorations(t);
        }
      }, A9s = Ae([F(0, Zbe)], A9s), Cn(oji, A9s, 1);
    }
  }),
  sb_,
  RGC = L({
    "ignoreFile.js"() {
      "use strict";

      E(), WB(), Da(), sb_ = class {
        constructor(t, e, n, i = !1) {
          if (this.location = e, this.parent = n, this.ignoreCase = i, e[e.length - 1] === "\\") throw Error("Unexpected path format, do not use trailing backslashes");
          e[e.length - 1] !== "/" && (e += "/"), this.isPathIgnored = this.parseIgnoreFile(t, this.location, this.parent);
        }
        updateContents(t) {
          this.isPathIgnored = this.parseIgnoreFile(t, this.location, this.parent);
        }
        isPathIncludedInTraversal(t, e) {
          if (t[0] !== "/" || t[t.length - 1] === "/") throw Error("Unexpected path format, expectred to begin with slash and end without. got:" + t);
          return !this.isPathIgnored(t, e);
        }
        isArbitraryPathIgnored(t, e) {
          if (t[0] !== "/" || t[t.length - 1] === "/") throw Error("Unexpected path format, expectred to begin with slash and end without. got:" + t);
          const n = t.split("/").filter(s => s);
          let i = !1,
            r = "";
          for (let s = 0; s < n.length; s++) {
            const o = s === n.length - 1,
              a = n[s];
            if (r = r + "/" + a, !this.isPathIncludedInTraversal(r, o ? e : !0)) {
              i = !0;
              break;
            }
          }
          return i;
        }
        gitignoreLinesToExpression(t, e, n) {
          const i = t.map(s => this.gitignoreLineToGlob(s, e)),
            r = Object.create(null);
          for (const s of i) r[s] = !0;
          return ACe(r, {
            trimForExclusions: n,
            ignoreCase: this.ignoreCase
          });
        }
        parseIgnoreFile(t, e, n) {
          const i = t.split(`
`).map(f => f.trim()).filter(f => f && f[0] !== "#"),
            r = i.filter(f => !f.endsWith("/")),
            s = r.filter(f => !f.includes("!")),
            o = this.gitignoreLinesToExpression(s, e, !0),
            a = r.filter(f => f.includes("!")).map(f => f.replace(/!/g, "")),
            l = this.gitignoreLinesToExpression(a, e, !1),
            c = i.filter(f => !f.includes("!")),
            u = this.gitignoreLinesToExpression(c, e, !0),
            d = i.filter(f => f.includes("!")).map(f => f.replace(/!/g, "")),
            h = this.gitignoreLinesToExpression(d, e, !1);
          return (f, g) => {
            if (!(this.ignoreCase ? X_t(f, e) : f.startsWith(e))) return !1;
            const _ = g && h(f);
            if (g && u(f) && !_) return !0;
            const b = l(f);
            return o(f) && !b ? !0 : _ || b ? !1 : n ? n.isPathIgnored(f, g) : !1;
          };
        }
        gitignoreLineToGlob(t, e) {
          const n = t.indexOf("/");
          return n === -1 || n === t.length - 1 ? t = "**/" + t : (n === 0 ? e.slice(-1) === "/" && (t = t.slice(1)) : e.slice(-1) !== "/" && (t = "/" + t), t = e + t), t;
        }
      };
    }
  }),
  LSc,
  R9s,
  PGC = L({
    "glass-ignore-tree-service.js"() {
      "use strict";

      E(), Ve(), hu(), Rr(), cve(), vv(), Un(), kt(), Odt(), RGC(), LSc = Qn("glassIgnoreTreeService"), R9s = class extends at {
        constructor(t, e) {
          super(), this._fileService = t, this._uriIdentityService = e, this._rootState = new Map();
        }
        async getIgnoredStates({
          rootUri: t,
          directoryUri: e,
          children: n
        }) {
          if (n.length === 0) return [];
          const i = this._getOrCreateRootState(t);
          return await this._ensureIgnoreChain({
            rootUri: t,
            directoryUri: e,
            rootState: i
          }), n.map(r => this._isIgnored(i, r.resource, r.isDirectory));
        }
        getKnownIgnoreFileUris() {
          if (this._knownIgnoreFileUrisCache === void 0) {
            const t = [];
            for (const e of this._rootState.values()) for (const n of e.loadedIgnoreFiles) t.push(n);
            this._knownIgnoreFileUrisCache = t;
          }
          return this._knownIgnoreFileUrisCache;
        }
        invalidateSubtree({
          rootUri: t,
          directoryUri: e
        }) {
          const n = this._rootState.get(t.toString());
          if (!n) return;
          n.ignoreTree.deleteSuperstr(e), n.ignoreTree.delete(e), this._deleteResourceSetSubtree(n.loadedIgnoreFiles, e), this._deleteResourceSetSubtree(n.missingIgnoreFiles, e);
          const i = [];
          for (const r of n.pendingIgnoreLoads.keys()) this._uriIdentityService.extUri.isEqualOrParent(r, e) && i.push(r);
          for (const r of i) n.pendingIgnoreLoads.delete(r);
          this._knownIgnoreFileUrisCache = void 0;
        }
        clearAll() {
          this._rootState.clear(), this._knownIgnoreFileUrisCache = void 0;
        }
        _deleteResourceSetSubtree(t, e) {
          const n = [];
          for (const i of t) this._uriIdentityService.extUri.isEqualOrParent(i, e) && n.push(i);
          for (const i of n) t.delete(i);
        }
        _isIgnored(t, e, n) {
          const r = t.ignoreTree.findSubstr(e)?.isPathIncludedInTraversal(e.path, n);
          return r === void 0 ? !1 : !r;
        }
        async _ensureIgnoreChain({
          rootUri: t,
          directoryUri: e,
          rootState: n
        }) {
          const i = this._getDirectoryChain({
            rootUri: t,
            directoryUri: e
          });
          for (const r of i) await this._ensureIgnoreFile(n, r);
        }
        _ensureIgnoreFile(t, e) {
          const n = js(e, ".gitignore");
          if (t.loadedIgnoreFiles.has(n) || t.missingIgnoreFiles.has(n)) return Promise.resolve();
          const i = t.pendingIgnoreLoads.get(e);
          if (i) return i;
          const r = this._loadIgnoreFile(t, e, n).finally(() => {
            t.pendingIgnoreLoads.delete(e);
          });
          return t.pendingIgnoreLoads.set(e, r), r;
        }
        async _loadIgnoreFile(t, e, n) {
          let i = !1;
          try {
            i = await this._fileService.exists(n);
          } catch {
            i = !1;
          }
          if (!i) {
            t.missingIgnoreFiles.add(n);
            return;
          }
          try {
            const r = await this._fileService.readFile(n),
              s = this._uriIdentityService.extUri.dirname(e),
              o = t.ignoreTree.findSubstr(s),
              a = !this._fileService.hasCapability(n, stt.PathCaseSensitive);
            t.ignoreTree.set(e, new sb_(r.value.toString(), e.path, o, a)), t.loadedIgnoreFiles.add(n), t.missingIgnoreFiles.delete(n), this._knownIgnoreFileUrisCache = void 0;
          } catch {
            t.missingIgnoreFiles.add(n);
          }
        }
        _getDirectoryChain({
          rootUri: t,
          directoryUri: e
        }) {
          const n = hD(t, e);
          if (!n || n.startsWith("..")) return [t];
          const i = n.replace(/\\/g, "/").split("/").filter(o => o.length > 0);
          if (i.length === 0) return [t];
          const r = [t];
          let s = t;
          for (const o of i) s = js(s, o), r.push(s);
          return r;
        }
        _getOrCreateRootState(t) {
          const e = t.toString();
          let n = this._rootState.get(e);
          return n || (n = {
            ignoreTree: dz.forUris(i => this._uriIdentityService.extUri.ignorePathCasing(i)),
            loadedIgnoreFiles: new lZ(i => this._uriIdentityService.extUri.getComparisonKey(i)),
            missingIgnoreFiles: new lZ(i => this._uriIdentityService.extUri.getComparisonKey(i)),
            pendingIgnoreLoads: new od(i => this._uriIdentityService.extUri.getComparisonKey(i))
          }, this._rootState.set(e, n)), n;
        }
      }, R9s = Ae([F(0, a_), F(1, YBe)], R9s), Cn(LSc, R9s, 1);
    }
  }),
  OSc,
  fMt