var tti = new Mt("remoteFileDialogVisible", !1),
  o3a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(), this.fileService = e, this.quickInputService = t, this.labelService = n, this.workspaceContextService = i, this.notificationService = r, this.fileDialogService = s, this.modelService = o, this.languageService = a, this.environmentService = c, this.remoteAgentService = l, this.pathService = u, this.keybindingService = h, this.accessibilityService = g, this.storageService = f, this.hidden = !1, this.allowFileSelection = !0, this.allowFolderSelection = !1, this.requiresTrailing = !1, this.userEnteredPathSegment = "", this.autoCompletePathSegment = "", this.isWindows = !1, this.separator = "/", this.onBusyChangeEmitter = this._register(new be()), this._showDotFiles = !0, this.remoteAuthority = this.environmentService.remoteAuthority, this.contextKey = tti.bindTo(p), this.scheme = this.pathService.defaultUriScheme, this.getShowDotFiles();
      const v = this._register(new We());
      v.add(this.storageService.onDidChangeValue(1, "remoteFileDialog.showDotFiles", v)(async b => {
        this.getShowDotFiles(), this.setButtons();
        const y = this.filePickBox.value,
          w = this.pathFromUri(this.currentFolder, !0);
        this.filePickBox.value = w, await this.tryUpdateItems(w, this.currentFolder, !0), this.filePickBox.value = y;
      }));
    }
    setShowDotFiles(e) {
      this.storageService.store("remoteFileDialog.showDotFiles", e, 1, 0);
    }
    getShowDotFiles() {
      this._showDotFiles = this.storageService.getBoolean("remoteFileDialog.showDotFiles", 1, !0);
    }
    set busy(e) {
      this.filePickBox.busy !== e && (this.filePickBox.busy = e, this.onBusyChangeEmitter.fire(e));
    }
    get busy() {
      return this.filePickBox.busy;
    }
    async showOpenDialog(e = {}) {
      this.scheme = this.getScheme(e.availableFileSystems, e.defaultUri), this.userHome = await this.getUserHome(), this.trueHome = await this.getUserHome(!0);
      const t = this.getOptions(e);
      return t ? (this.options = t, this.pickResource()) : Promise.resolve(void 0);
    }
    async showSaveDialog(e) {
      this.scheme = this.getScheme(e.availableFileSystems, e.defaultUri), this.userHome = await this.getUserHome(), this.trueHome = await this.getUserHome(!0), this.requiresTrailing = !0;
      const t = this.getOptions(e, !0);
      return t ? (this.options = t, this.options.canSelectFolders = !0, this.options.canSelectFiles = !0, new Promise(n => {
        this.pickResource(!0).then(i => {
          n(i);
        });
      })) : Promise.resolve(void 0);
    }
    getOptions(e, t = !1) {
      let n, i;
      if (e.defaultUri && (n = this.scheme === e.defaultUri.scheme ? e.defaultUri : void 0, i = t ? _o(e.defaultUri) : void 0), n || (n = this.userHome, i && (n = Zr(n, i))), this.scheme !== ft.file && !this.fileService.hasProvider(n)) {
        this.notificationService.info(k(12381, null, n.toString()));
        return;
      }
      const r = lu(e);
      return r.defaultUri = n, r;
    }
    remoteUriFrom(e, t) {
      e.startsWith("\\\\") || (e = e.replace(/\\/g, "/"));
      const n = this.scheme === ft.file ? Ae.file(e) : Ae.from({
          scheme: this.scheme,
          path: e,
          query: t?.query,
          fragment: t?.fragment
        }),
        i = n.scheme === ft.file ? void 0 : this.remoteAuthority ?? t?.authority;
      return rN(n, i, i ? this.pathService.defaultUriScheme : n.scheme);
    }
    getScheme(e, t) {
      return e && e.length > 0 ? t && e.indexOf(t.scheme) >= 0 ? t.scheme : e[0] : t ? t.scheme : ft.file;
    }
    async getRemoteAgentEnvironment() {
      return this.remoteAgentEnvironment === void 0 && (this.remoteAgentEnvironment = await this.remoteAgentService.getEnvironment()), this.remoteAgentEnvironment;
    }
    getUserHome(e = !1) {
      return e ? this.pathService.userHome({
        preferLocal: this.scheme === ft.file
      }) : this.fileDialogService.preferredHome(this.scheme);
    }
    async pickResource(e = !1) {
      this.allowFolderSelection = !!this.options.canSelectFolders, this.allowFileSelection = !!this.options.canSelectFiles, this.separator = this.labelService.getSeparator(this.scheme, this.remoteAuthority), this.hidden = !1, this.isWindows = await this.checkIsWindowsOS();
      let t = this.options.defaultUri ? this.options.defaultUri : this.workspaceContextService.getWorkspace().folders[0].uri,
        n;
      const i = o1(t);
      if (this.options.defaultUri) {
        try {
          n = await this.fileService.stat(this.options.defaultUri);
        } catch {}
        (!n || !n.isDirectory) && (t = fl(this.options.defaultUri), this.trailing = _o(this.options.defaultUri));
      }
      return new Promise(r => {
        if (this.filePickBox = this._register(this.quickInputService.createQuickPick()), this.busy = !0, this.filePickBox.matchOnLabel = !1, this.filePickBox.sortByLabel = !1, this.filePickBox.ignoreFocusOut = !0, this.filePickBox.ok = !0, this.filePickBox.okLabel = typeof this.options.openLabel == "string" ? this.options.openLabel : this.options.openLabel?.withoutMnemonic, this.scheme !== ft.file && this.options && this.options.availableFileSystems && this.options.availableFileSystems.length > 1 && this.options.availableFileSystems.indexOf(ft.file) > -1) {
          this.filePickBox.customButton = !0, this.filePickBox.customLabel = k(12382, null);
          let u;
          e ? u = Kon : u = this.allowFileSelection ? this.allowFolderSelection ? Xon : zon : Yon;
          const h = this.keybindingService.lookupKeybinding(u.ID);
          if (h) {
            const p = h.getLabel();
            p && (this.filePickBox.customHover = GO("{0} ({1})", u.LABEL, p));
          }
        }
        this.setButtons(), this._register(this.filePickBox.onDidTriggerButton(u => {
          this.setShowDotFiles(!this._showDotFiles);
        }));
        let s = 0,
          o = !1;
        this.currentFolder = fl(t), this.userEnteredPathSegment = "", this.autoCompletePathSegment = "", this.filePickBox.title = this.options.title, this.filePickBox.value = this.pathFromUri(this.currentFolder, !0), this.filePickBox.valueSelection = [this.filePickBox.value.length, this.filePickBox.value.length];
        const a = u => {
          u && (u = OCe(u, this.separator), u = ZKe(u)), r(u), this.contextKey.set(!1), this.dispose();
        };
        this._register(this.filePickBox.onDidCustom(() => {
          if (!(o || this.busy)) return o = !0, s++, this.options.availableFileSystems && this.options.availableFileSystems.length > 1 && (this.options.availableFileSystems = this.options.availableFileSystems.slice(1)), this.filePickBox.hide(), e ? this.fileDialogService.showSaveDialog(this.options).then(u => {
            a(u);
          }) : this.fileDialogService.showOpenDialog(this.options).then(u => {
            a(u ? u[0] : void 0);
          });
        }));
        const c = this._register(new on()),
          l = () => {
            if (this.busy) {
              c.value = this.onBusyChangeEmitter.event(u => {
                u || l();
              });
              return;
            } else if (o) return;
            o = !0, s++, this.onDidAccept().then(u => {
              u ? (this.filePickBox.hide(), a(u)) : this.hidden ? a(void 0) : (s--, o = !1);
            });
          };
        this._register(this.filePickBox.onDidAccept(u => {
          l();
        })), this._register(this.filePickBox.onDidChangeActive(u => {
          if (o = !1, u.length === 1 && this.isSelectionChangeFromUser()) {
            this.filePickBox.validationMessage = void 0;
            const h = this.constructFullUserPath();
            jb(this.filePickBox.value.substring(0, h.length), h) || (this.filePickBox.valueSelection = [0, this.filePickBox.value.length], this.insertText(h, h)), this.setAutoComplete(h, this.userEnteredPathSegment, u[0], !0);
          }
        })), this._register(this.filePickBox.onDidChangeValue(async u => this.handleValueChange(u))), this._register(this.filePickBox.onDidHide(() => {
          this.hidden = !0, s === 0 && a(void 0);
        })), this.filePickBox.show(), this.contextKey.set(!0), this.updateItems(t, !0, this.trailing).then(() => {
          this.trailing ? this.filePickBox.valueSelection = [this.filePickBox.value.length - this.trailing.length, this.filePickBox.value.length - i.length] : this.filePickBox.valueSelection = [this.filePickBox.value.length, this.filePickBox.value.length], this.busy = !1;
        });
      });
    }
    dispose() {
      super.dispose();
    }
    async handleValueChange(e) {
      try {
        if (this.isValueChangeFromUser()) if (!jb(e, this.constructFullUserPath()) && (!this.isBadSubpath(e) || this.canTildaEscapeHatch(e))) {
          this.filePickBox.validationMessage = void 0;
          const t = this.filePickBoxValue();
          let n = 3;
          const i = ZKe(OCe(this.currentFolder)),
            r = ZKe(OCe(fl(t)));
          if (!this.endsWithSlash(e) && Wfe.isEqual(i, r)) {
            this.setActiveItems(e);
            return;
          } else Wfe.isEqual(this.currentFolder, t) || (n = await this.tryUpdateItems(e, t));
          (n === 3 || n === 1) && this.setActiveItems(e);
        } else this.filePickBox.activeItems = [], this.userEnteredPathSegment = "";
      } catch {}
    }
    setButtons() {
      this.filePickBox.buttons = [{
        iconClass: this._showDotFiles ? Ft.asClassName(Oe.eye) : Ft.asClassName(Oe.eyeClosed),
        tooltip: this._showDotFiles ? k(12383, null) : k(12384, null),
        alwaysVisible: !0
      }];
    }
    isBadSubpath(e) {
      return this.badPath && e.length > this.badPath.length && jb(e.substring(0, this.badPath.length), this.badPath);
    }
    isValueChangeFromUser() {
      return !jb(this.filePickBox.value, this.pathAppend(this.currentFolder, this.userEnteredPathSegment + this.autoCompletePathSegment));
    }
    isSelectionChangeFromUser() {
      return this.activeItem !== (this.filePickBox.activeItems ? this.filePickBox.activeItems[0] : void 0);
    }
    constructFullUserPath() {
      const e = this.pathFromUri(this.currentFolder);
      return jb(this.filePickBox.value.substr(0, this.userEnteredPathSegment.length), this.userEnteredPathSegment) ? jb(this.filePickBox.value.substr(0, e.length), e) ? e : this.userEnteredPathSegment : this.pathAppend(this.currentFolder, this.userEnteredPathSegment);
    }
    filePickBoxValue() {
      const e = this.remoteUriFrom(this.filePickBox.value.trimRight(), this.currentFolder),
        t = this.pathFromUri(this.currentFolder);
      if (jb(this.filePickBox.value, t)) return this.currentFolder;
      const n = this.remoteUriFrom(t, this.currentFolder),
        i = VO(n, e),
        r = this.filePickBox.value.length > 1 && t.length > 1 ? jb(this.filePickBox.value.substr(0, 2), t.substr(0, 2)) : !1;
      if (i && r) {
        let s = Zr(this.currentFolder, i);
        const o = _o(e);
        return (o === "." || o === "..") && (s = this.remoteUriFrom(this.pathAppend(s, o), this.currentFolder)), HFt(e) ? OCe(s) : s;
      } else return e;
    }
    async onDidAccept() {
      if (this.busy = !0, !this.updatingPromise && this.filePickBox.activeItems.length === 1) {
        const t = this.filePickBox.selectedItems[0];
        if (t.isFolder) {
          if (this.trailing) await this.updateItems(t.uri, !0, this.trailing);else {
            const n = this.pathFromUri(t.uri);
            WKe(n, this.filePickBox.value) && jb(t.label, _o(t.uri)) ? (this.filePickBox.valueSelection = [this.pathFromUri(this.currentFolder).length, this.filePickBox.value.length], this.insertText(n, this.basenameWithTrailingSlash(t.uri))) : t.label === ".." && WKe(this.filePickBox.value, n) ? (this.filePickBox.valueSelection = [n.length, this.filePickBox.value.length], this.insertText(n, "")) : await this.updateItems(t.uri, !0);
          }
          this.filePickBox.busy = !1;
          return;
        }
      } else if (!this.updatingPromise && (await this.tryUpdateItems(this.filePickBox.value, this.filePickBoxValue())) !== 3) {
        this.filePickBox.busy = !1;
        return;
      }
      let e;
      if (this.filePickBox.activeItems.length === 0 ? e = this.filePickBoxValue() : this.filePickBox.activeItems.length === 1 && (e = this.filePickBox.selectedItems[0].uri), e && (e = this.addPostfix(e)), await this.validate(e)) return this.busy = !1, e;
      this.busy = !1;
    }
    root(e) {
      let t = e,
        n = fl(e);
      for (; !xc(t, n);) t = n, n = fl(n);
      return n;
    }
    canTildaEscapeHatch(e) {
      return !!(e.endsWith("~") && this.isBadSubpath(e));
    }
    tildaReplace(e) {
      const t = this.trueHome;
      return e.length > 0 && e[0] === "~" ? Zr(t, e.substring(1)) : this.canTildaEscapeHatch(e) ? t : this.remoteUriFrom(e);
    }
    tryAddTrailingSeparatorToDirectory(e, t) {
      return t.isDirectory && !this.endsWithSlash(e.path) ? OCe(e) : e;
    }
    async tryUpdateItems(e, t, n = !1) {
      if (e.length > 0 && (e[0] === "~" || this.canTildaEscapeHatch(e))) {
        const i = this.tildaReplace(e);
        return (await this.updateItems(i, !0)) ? 1 : 0;
      } else {
        if (e === "\\") return t = this.root(this.currentFolder), e = this.pathFromUri(t), (await this.updateItems(t, !0)) ? 1 : 0;
        {
          const i = Wfe.isEqual(this.currentFolder, t),
            r = Wfe.isEqual(this.currentFolder, fl(t)),
            s = Wfe.isEqualOrParent(this.currentFolder, fl(t)),
            o = !s && !r;
          if (!i && (this.endsWithSlash(e) || s || o) || n) {
            let a;
            try {
              a = await this.fileService.stat(t);
            } catch {}
            if (a && a.isDirectory && _o(t) !== "." && this.endsWithSlash(e)) return t = this.tryAddTrailingSeparatorToDirectory(t, a), (await this.updateItems(t)) ? 1 : 0;
            if (this.endsWithSlash(e)) return this.filePickBox.validationMessage = k(12385, null), this.badPath = e, 4;
            {
              let c = fl(t);
              const l = ZKe(OCe(this.currentFolder)),
                u = ZKe(OCe(c));
              if (!Wfe.isEqual(l, u) && (!/^[a-zA-Z]:$/.test(this.filePickBox.value) || !jb(this.pathFromUri(this.currentFolder).substring(0, this.filePickBox.value.length), this.filePickBox.value))) {
                let h;
                try {
                  h = await this.fileService.stat(c);
                } catch {}
                if (h && h.isDirectory) return this.badPath = void 0, c = this.tryAddTrailingSeparatorToDirectory(c, h), (await this.updateItems(c, !1, _o(t))) ? 1 : 0;
              }
            }
          }
        }
      }
      return this.badPath = void 0, 3;
    }
    tryUpdateTrailing(e) {
      const t = o1(e);
      this.trailing && t && (this.trailing = _o(e));
    }
    setActiveItems(e) {
      e = this.pathFromUri(this.tildaReplace(e));
      const t = this.remoteUriFrom(e),
        n = _o(t),
        i = this.constructFullUserPath();
      if (jb(i, e.substring(0, i.length)) || jb(e, i.substring(0, e.length))) {
        let s = !1;
        for (let o = 0; o < this.filePickBox.items.length; o++) {
          const a = this.filePickBox.items[o];
          if (this.setAutoComplete(e, n, a)) {
            s = !0;
            break;
          }
        }
        if (!s) {
          const o = n.length >= 2 ? i.substring(i.length - n.length + 2) : "";
          this.userEnteredPathSegment = o === n ? n : "", this.autoCompletePathSegment = "", this.filePickBox.activeItems = [], this.tryUpdateTrailing(t);
        }
      } else this.userEnteredPathSegment = n, this.autoCompletePathSegment = "", this.filePickBox.activeItems = [], this.tryUpdateTrailing(t);
    }
    setAutoComplete(e, t, n, i = !1) {
      if (this.busy) return this.userEnteredPathSegment = t, this.autoCompletePathSegment = "", !1;
      const r = n.label;
      return r === ".." ? (this.userEnteredPathSegment = "", this.autoCompletePathSegment = "", this.activeItem = n, i && _C().execCommand("insertText", !1, ""), !1) : !i && r.length >= t.length && jb(r.substr(0, t.length), t) ? (this.userEnteredPathSegment = t, this.activeItem = n, this.autoCompletePathSegment = "", n.isFolder || !this.trailing ? this.filePickBox.activeItems = [n] : this.filePickBox.activeItems = [], !0) : i && !jb(this.basenameWithTrailingSlash(n.uri), this.userEnteredPathSegment + this.autoCompletePathSegment) ? (this.userEnteredPathSegment = "", this.accessibilityService.isScreenReaderOptimized() || (this.autoCompletePathSegment = this.trimTrailingSlash(r)), this.activeItem = n, this.accessibilityService.isScreenReaderOptimized() || (this.filePickBox.valueSelection = [this.pathFromUri(this.currentFolder, !0).length, this.filePickBox.value.length], this.insertText(this.pathAppend(this.currentFolder, this.autoCompletePathSegment), this.autoCompletePathSegment), this.filePickBox.valueSelection = [this.filePickBox.value.length - this.autoCompletePathSegment.length, this.filePickBox.value.length]), !0) : (this.userEnteredPathSegment = t, this.autoCompletePathSegment = "", !1);
    }
    insertText(e, t) {
      this.filePickBox.inputHasFocus() ? (_C().execCommand("insertText", !1, t), this.filePickBox.value !== e && (this.filePickBox.value = e, this.handleValueChange(e))) : (this.filePickBox.value = e, this.handleValueChange(e));
    }
    addPostfix(e) {
      let t = e;
      if (this.requiresTrailing && this.options.filters && this.options.filters.length > 0 && !HFt(e)) {
        let n = !1;
        const i = o1(e).substr(1);
        for (let r = 0; r < this.options.filters.length; r++) {
          for (let s = 0; s < this.options.filters[r].extensions.length; s++) if (this.options.filters[r].extensions[s] === "*" || this.options.filters[r].extensions[s] === i) {
            n = !0;
            break;
          }
          if (n) break;
        }
        n || (t = Zr(fl(e), _o(e) + "." + this.options.filters[0].extensions[0]));
      }
      return t;
    }
    trimTrailingSlash(e) {
      return e.length > 1 && this.endsWithSlash(e) ? e.substr(0, e.length - 1) : e;
    }
    yesNoPrompt(e, t) {
      const n = new We(),
        i = n.add(this.quickInputService.createQuickPick());
      i.title = t, i.ignoreFocusOut = !0, i.ok = !0, i.customButton = !0, i.customLabel = k(12386, null), i.value = this.pathFromUri(e);
      let r = !1;
      return new Promise(s => {
        n.add(i.onDidAccept(() => {
          r = !0, i.hide(), s(!0);
        })), n.add(i.onDidHide(() => {
          r || s(!1), this.filePickBox.show(), this.hidden = !1, n.dispose();
        })), n.add(i.onDidChangeValue(() => {
          i.hide();
        })), n.add(i.onDidCustom(() => {
          i.hide();
        })), i.show();
      });
    }
    async validate(e) {
      if (e === void 0) return this.filePickBox.validationMessage = k(12387, null), Promise.resolve(!1);
      let t, n;
      try {
        n = await this.fileService.stat(fl(e)), t = await this.fileService.stat(e);
      } catch {}
      if (this.requiresTrailing) {
        if (t && t.isDirectory) return this.filePickBox.validationMessage = k(12388, null), Promise.resolve(!1);
        if (t) {
          const i = k(12389, null, _o(e));
          return this.yesNoPrompt(e, i);
        } else if (Wts(_o(e), this.isWindows)) {
          if (n) {
            if (n.isDirectory) {
              if (n.readonly) return this.filePickBox.validationMessage = k(12393, null), Promise.resolve(!1);
            } else return this.filePickBox.validationMessage = k(12392, null), Promise.resolve(!1);
          } else {
            const i = k(12391, null, _o(fl(e)));
            return this.yesNoPrompt(e, i);
          }
        } else return this.filePickBox.validationMessage = k(12390, null), Promise.resolve(!1);
      } else if (t) {
        if (e.path === "/" && this.isWindows) return this.filePickBox.validationMessage = k(12395, null), Promise.resolve(!1);
        if (t.isDirectory && !this.allowFolderSelection) return this.filePickBox.validationMessage = k(12396, null), Promise.resolve(!1);
        if (!t.isDirectory && !this.allowFileSelection) return this.filePickBox.validationMessage = k(12397, null), Promise.resolve(!1);
      } else return this.filePickBox.validationMessage = k(12394, null), Promise.resolve(!1);
      return Promise.resolve(!0);
    }
    async updateItems(e, t = !1, n) {
      this.busy = !0, this.autoCompletePathSegment = "";
      const i = n === "..";
      n = i ? void 0 : n;
      const r = !!n;
      let s = !1;
      const o = Vb(async a => {
        let c;
        try {
          c = await this.fileService.resolve(e), c.isDirectory || (n = _o(e), e = fl(e), c = void 0, s = !0);
        } catch {}
        const l = n ? this.pathAppend(e, n) : this.pathFromUri(e, !0);
        return this.currentFolder = this.endsWithSlash(e.path) ? e : OCe(e, this.separator), this.userEnteredPathSegment = n || "", this.createItems(c, this.currentFolder, a).then(u => a.isCancellationRequested ? (this.busy = !1, !1) : (this.filePickBox.itemActivation = rG.NONE, this.filePickBox.items = u, !jb(this.filePickBox.value, l) && (t || i) && (this.filePickBox.valueSelection = [0, this.filePickBox.value.length], this.insertText(l, l)), t && n && r ? this.filePickBox.valueSelection = [this.filePickBox.value.length - n.length, this.filePickBox.value.length - n.length] : n || (this.filePickBox.valueSelection = [this.filePickBox.value.length, this.filePickBox.value.length]), this.busy = !1, this.updatingPromise = void 0, s));
      });
      return this.updatingPromise !== void 0 && this.updatingPromise.cancel(), this.updatingPromise = o, o;
    }
    pathFromUri(e, t = !1) {
      let n = Aq(e.fsPath, this.isWindows).replace(/\n/g, "");
      return this.separator === "/" ? n = n.replace(/\\/g, this.separator) : n = n.replace(/\//g, this.separator), t && !this.endsWithSlash(n) && (n = n + this.separator), n;
    }
    pathAppend(e, t) {
      return t === ".." || t === "." ? this.pathFromUri(e, !0) + t : this.pathFromUri(Zr(e, t));
    }
    async checkIsWindowsOS() {
      let e = Ho;
      const t = await this.getRemoteAgentEnvironment();
      return t && (e = t.os === Wl.Windows), e;
    }
    endsWithSlash(e) {
      return /[\/\\]$/.test(e);
    }
    basenameWithTrailingSlash(e) {
      const t = this.pathFromUri(e, !0),
        n = this.pathFromUri(fl(e), !0);
      return t.substring(n.length);
    }
    async createBackItem(e) {
      const t = this.currentFolder.with({
          scheme: ft.file,
          authority: ""
        }),
        n = fl(t);
      if (!xc(t, n)) {
        const i = fl(e);
        if (await this.fileService.exists(i)) return {
          label: "..",
          uri: OCe(i, this.separator),
          isFolder: !0
        };
      }
    }
    async createItems(e, t, n) {
      const i = [],
        r = await this.createBackItem(t);
      try {
        e || (e = await this.fileService.resolve(t));
        const o = this._showDotFiles ? e.children : e.children?.filter(c => !c.name.startsWith(".")),
          a = o ? await Promise.all(o.map(c => this.createItem(c, t, n))) : [];
        for (const c of a) c && i.push(c);
      } catch (o) {
        console.log(o);
      }
      if (n.isCancellationRequested) return [];
      const s = i.sort((o, a) => {
        if (o.isFolder !== a.isFolder) return o.isFolder ? -1 : 1;
        const c = this.endsWithSlash(o.label) ? o.label.substr(0, o.label.length - 1) : o.label,
          l = this.endsWithSlash(a.label) ? a.label.substr(0, a.label.length - 1) : a.label;
        return c.localeCompare(l);
      });
      return r && s.unshift(r), s;
    }
    filterFile(e) {
      if (this.options.filters) {
        for (let t = 0; t < this.options.filters.length; t++) for (let n = 0; n < this.options.filters[t].extensions.length; n++) {
          const i = this.options.filters[t].extensions[n];
          if (i === "*" || e.path.endsWith("." + i)) return !0;
        }
        return !1;
      }
      return !0;
    }
    async createItem(e, t, n) {
      if (n.isCancellationRequested) return;
      let i = Zr(t, e.name);
      if (e.isDirectory) {
        const r = _o(i);
        return i = OCe(i, this.separator), {
          label: r,
          uri: i,
          isFolder: !0,
          iconClasses: w1(this.modelService, this.languageService, i || void 0, Mg.FOLDER)
        };
      } else if (!e.isDirectory && this.allowFileSelection && this.filterFile(i)) return {
        label: e.name,
        uri: i,
        isFolder: !1,
        iconClasses: w1(this.modelService, this.languageService, i || void 0)
      };
    }
  };
o3a = re([C(0, Mi), C(1, Vs), C(2, pc), C(3, ei), C(4, pi), C(5, Uf), C(6, yc), C(7, gc), C(8, nr), C(9, Jd), C(10, ql), C(11, Yr), C(12, Tn), C(13, Cm), C(14, _n)], o3a), FR(), Sn(), Wi(), lo(), Ul(), Zp(), br(), Ls(), El(), xu(), Tu(), hi(), jT(), wi(), kd(), $i(), xD(), Xn(), Na(), Il();
var a3a = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
    this.hostService = e, this.contextService = t, this.historyService = n, this.environmentService = i, this.instantiationService = r, this.configurationService = s, this.fileService = o, this.openerService = a, this.dialogService = c, this.languageService = l, this.workspacesService = u, this.labelService = h, this.pathService = p, this.commandService = g, this.editorService = f, this.codeEditorService = v, this.logService = b, this.reactiveStorageService = y;
  }
  async defaultFilePath(e = this.getSchemeFilterForWindow(), t = this.getAuthorityFilterForWindow()) {
    let n = this.excludeInternalProjectState(this.historyService.getLastActiveFile(e, t));
    return n ? n = fl(n) : n = this.excludeInternalProjectState(this.historyService.getLastActiveWorkspaceRoot(e, t)), n || (n = await this.preferredHome(e)), n;
  }
  async defaultFolderPath(e = this.getSchemeFilterForWindow(), t = this.getAuthorityFilterForWindow()) {
    let n = this.excludeInternalProjectState(this.historyService.getLastActiveWorkspaceRoot(e, t));
    return n || (n = this.excludeInternalProjectState(this.historyService.getLastActiveFile(e, t))), n ? fl(n) : this.preferredHome(e);
  }
  excludeInternalProjectState(e) {
    if (!(e && JGv(e.path))) return e;
  }
  async preferredHome(e = this.getSchemeFilterForWindow()) {
    const t = e === ft.file,
      n = this.configurationService.inspect("files.dialog.defaultPath"),
      i = t ? n.userLocalValue : n.userRemoteValue;
    if (i && (t ? nN(i) : (await this.pathService.path).isAbsolute(i))) {
      const s = t ? yM(i) : (await this.pathService.path).normalize(i),
        o = rN(await this.pathService.fileURI(s), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
      if (await this.fileService.exists(o)) return o;
    }
    return this.pathService.userHome({
      preferLocal: t
    });
  }
  async defaultWorkspacePath(e = this.getSchemeFilterForWindow()) {
    let t;
    if (this.contextService.getWorkbenchState() === 3) {
      const n = this.contextService.getWorkspace().configuration;
      n?.scheme === e && cwi(n, this.environmentService) && !EMe(n) && (t = fl(n));
    }
    return t || (t = await this.defaultFilePath(e)), t;
  }
  async showSaveConfirm(e) {
    return this.skipDialogs() ? (this.logService.trace("FileDialogService: refused to show save confirmation dialog in tests."), 1) : this.doShowSaveConfirm(e);
  }
  skipDialogs() {
    return this.environmentService.isExtensionDevelopment && this.environmentService.extensionTestsLocationURI || this.environmentService.shadowWindowForWorkspaceId ? !0 : !!this.environmentService.enableSmokeTestDriver;
  }
  async doShowSaveConfirm(e) {
    if (e.length === 0) return 1;
    let t,
      n = k(12362, null);
    e.length === 1 ? t = k(12363, null, typeof e[0] == "string" ? e[0] : _o(e[0])) : (t = k(12364, null, e.length), n = ITe(e) + `
` + n);
    const {
      result: i
    } = await this.dialogService.prompt({
      type: Ws.Warning,
      message: t,
      detail: n,
      buttons: [{
        label: e.length > 1 ? k(12365, null) : k(12366, null),
        run: () => 0
      }, {
        label: k(12367, null),
        run: () => 1
      }],
      cancelButton: {
        run: () => 2
      }
    });
    return i;
  }
  addFileSchemaIfNeeded(e, t) {
    return e === ft.untitled ? [ft.file] : e !== ft.file ? [e, ft.file] : [e];
  }
  async pickFileFolderAndOpenSimplified(e, t, n) {
    const i = k(12368, null),
      r = this.addFileSchemaIfNeeded(e),
      s = await this.pickResource({
        canSelectFiles: !0,
        canSelectFolders: !0,
        canSelectMany: !1,
        defaultUri: t.defaultUri,
        title: i,
        availableFileSystems: r
      });
    if (s) {
      const o = await this.fileService.stat(s),
        a = o.isDirectory ? {
          folderUri: s
        } : {
          fileUri: s
        };
      !nQi(a) && ya_(a) && this.addFileToRecentlyOpened(a.fileUri), o.isDirectory || t.forceNewWindow || t.cursorForceNewWindow || n ? await this.hostService.openWindow([a], {
        forceNewWindow: t.forceNewWindow,
        cursorForceNewWindow: t.cursorForceNewWindow,
        remoteAuthority: t.remoteAuthority
      }) : await this.editorService.openEditors([{
        resource: s,
        options: {
          source: SR.USER,
          pinned: !0
        }
      }], void 0, {
        validateTrust: !0
      });
    }
  }
  async pickFileAndOpenSimplified(e, t, n) {
    const i = k(12369, null),
      r = this.addFileSchemaIfNeeded(e),
      s = await this.pickResource({
        canSelectFiles: !0,
        canSelectFolders: !1,
        canSelectMany: !1,
        defaultUri: t.defaultUri,
        title: i,
        availableFileSystems: r
      });
    s && (this.addFileToRecentlyOpened(s), t.forceNewWindow || t.cursorForceNewWindow || n ? await this.hostService.openWindow([{
      fileUri: s
    }], {
      forceNewWindow: t.forceNewWindow,
      cursorForceNewWindow: t.cursorForceNewWindow,
      remoteAuthority: t.remoteAuthority
    }) : await this.editorService.openEditors([{
      resource: s,
      options: {
        source: SR.USER,
        pinned: !0
      }
    }], void 0, {
      validateTrust: !0
    }));
  }
  addFileToRecentlyOpened(e) {
    this.workspacesService.addRecentlyOpened([{
      fileUri: e,
      label: this.labelService.getUriLabel(e, {
        appendWorkspaceSuffix: !0
      })
    }]);
  }
  async pickFolderAndOpenSimplified(e, t) {
    const n = k(12370, null),
      i = this.addFileSchemaIfNeeded(e, !0),
      r = await this.pickResource({
        canSelectFiles: !1,
        canSelectFolders: !0,
        canSelectMany: !1,
        defaultUri: t.defaultUri,
        title: n,
        availableFileSystems: i
      });
    if (r) return this.hostService.openWindow([{
      folderUri: r
    }], {
      forceNewWindow: t.forceNewWindow,
      cursorForceNewWindow: t.cursorForceNewWindow,
      remoteAuthority: t.remoteAuthority
    });
  }
  async pickWorkspaceAndOpenSimplified(e, t) {
    const n = k(12371, null),
      i = [{
        name: k(12372, null),
        extensions: [vee]
      }],
      r = this.addFileSchemaIfNeeded(e, !0),
      s = await this.pickResource({
        canSelectFiles: !0,
        canSelectFolders: !1,
        canSelectMany: !1,
        defaultUri: t.defaultUri,
        title: n,
        filters: i,
        availableFileSystems: r
      });
    if (s) return this.hostService.openWindow([{
      workspaceUri: s
    }], {
      forceNewWindow: t.forceNewWindow,
      cursorForceNewWindow: t.cursorForceNewWindow,
      remoteAuthority: t.remoteAuthority
    });
  }
  async pickFileToSaveSimplified(e, t) {
    t.availableFileSystems || (t.availableFileSystems = this.addFileSchemaIfNeeded(e)), t.title = k(12373, null);
    const n = await this.saveRemoteResource(t);
    return n && this.addFileToRecentlyOpened(n), n;
  }
  async showSaveDialogSimplified(e, t) {
    return t.availableFileSystems || (t.availableFileSystems = this.addFileSchemaIfNeeded(e)), this.saveRemoteResource(t);
  }
  async showOpenDialogSimplified(e, t) {
    t.availableFileSystems || (t.availableFileSystems = this.addFileSchemaIfNeeded(e, t.canSelectFolders));
    const n = await this.pickResource(t);
    return n ? [n] : void 0;
  }
  getSimpleFileDialog() {
    return this.instantiationService.createInstance(o3a);
  }
  pickResource(e) {
    return this.getSimpleFileDialog().showOpenDialog(e);
  }
  saveRemoteResource(e) {
    return this.getSimpleFileDialog().showSaveDialog(e);
  }
  getSchemeFilterForWindow(e) {
    return e ?? this.pathService.defaultUriScheme;
  }
  getAuthorityFilterForWindow() {
    return this.environmentService.remoteAuthority;
  }
  getFileSystemSchema(e) {
    return e.availableFileSystems && e.availableFileSystems[0] || this.getSchemeFilterForWindow(e.defaultUri?.scheme);
  }
  getWorkspaceAvailableFileSystems(e) {
    if (e.availableFileSystems && e.availableFileSystems.length > 0) return e.availableFileSystems;
    const t = [ft.file];
    return this.environmentService.remoteAuthority && t.unshift(ft.vscodeRemote), t;
  }
  getPickFileToSaveDialogOptions(e, t) {
    const n = {
        defaultUri: e,
        title: k(12374, null),
        availableFileSystems: t
      },
      i = e ? o1(e) : void 0;
    let r;
    const s = this.languageService.getSortedRegisteredLanguageNames(),
      o = id(s.map(({
        languageName: a,
        languageId: c
      }) => {
        const l = this.languageService.getExtensions(c);
        if (!l.length) return null;
        const u = {
            name: a,
            extensions: eg(l).slice(0, 10).map(p => Q5e(p, "."))
          },
          h = i || Iki;
        if (!r && l.includes(h)) {
          r = u;
          const p = Q5e(h, ".");
          return u.extensions.includes(p) || u.extensions.unshift(p), null;
        }
        return u;
      }));
    return !r && i && (r = {
      name: Q5e(i, ".").toUpperCase(),
      extensions: [Q5e(i, ".")]
    }), n.filters = id([{
      name: k(12375, null),
      extensions: ["*"]
    }, r, ...o, {
      name: k(12376, null),
      extensions: [""]
    }]), n;
  }
};
a3a = re([C(0, ec), C(1, ei), C(2, h0), C(3, nr), C(4, wt), C(5, qt), C(6, Mi), C(7, zs), C(8, Mc), C(9, gc), C(10, JD), C(11, pc), C(12, ql), C(13, Wn), C(14, hn), C(15, ic), C(16, Gn), C(17, Co)], a3a), hi(), El(), FR(), xu(), Tu(), wi(), kd(), $i(), Xn(), Na(), Jt();