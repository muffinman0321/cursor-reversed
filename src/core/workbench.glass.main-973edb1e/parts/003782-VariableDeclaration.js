var fer = new pn("remoteFileDialogVisible", !1),
  fio = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
      super(), this.fileService = t, this.quickInputService = e, this.labelService = n, this.workspaceContextService = i, this.notificationService = r, this.fileDialogService = s, this.modelService = o, this.languageService = a, this.environmentService = l, this.remoteAgentService = c, this.pathService = u, this.keybindingService = d, this.accessibilityService = p, this.storageService = f, this.hidden = !1, this.allowFileSelection = !0, this.allowFolderSelection = !1, this.requiresTrailing = !1, this.userEnteredPathSegment = "", this.autoCompletePathSegment = "", this.isWindows = !1, this.separator = "/", this.onBusyChangeEmitter = this._register(new Ze()), this._showDotFiles = !0, this.remoteAuthority = this.environmentService.remoteAuthority, this.contextKey = fer.bindTo(h), this.scheme = this.pathService.defaultUriScheme, this.getShowDotFiles();
      const g = this._register(new Pt());
      g.add(this.storageService.onDidChangeValue(1, "remoteFileDialog.showDotFiles", g)(async _ => {
        this.getShowDotFiles(), this.setButtons();
        const b = this.filePickBox.value,
          y = this.pathFromUri(this.currentFolder, !0);
        this.filePickBox.value = y, await this.tryUpdateItems(y, this.currentFolder, !0), this.filePickBox.value = b;
      }));
    }
    setShowDotFiles(t) {
      this.storageService.store("remoteFileDialog.showDotFiles", t, 1, 0);
    }
    getShowDotFiles() {
      this._showDotFiles = this.storageService.getBoolean("remoteFileDialog.showDotFiles", 1, !0);
    }
    set busy(t) {
      this.filePickBox.busy !== t && (this.filePickBox.busy = t, this.onBusyChangeEmitter.fire(t));
    }
    get busy() {
      return this.filePickBox.busy;
    }
    async showOpenDialog(t = {}) {
      this.scheme = this.getScheme(t.availableFileSystems, t.defaultUri), this.userHome = await this.getUserHome(), this.trueHome = await this.getUserHome(!0);
      const e = this.getOptions(t);
      return e ? (this.options = e, this.pickResource()) : Promise.resolve(void 0);
    }
    async showSaveDialog(t) {
      this.scheme = this.getScheme(t.availableFileSystems, t.defaultUri), this.userHome = await this.getUserHome(), this.trueHome = await this.getUserHome(!0), this.requiresTrailing = !0;
      const e = this.getOptions(t, !0);
      return e ? (this.options = e, this.options.canSelectFolders = !0, this.options.canSelectFiles = !0, new Promise(n => {
        this.pickResource(!0).then(i => {
          n(i);
        });
      })) : Promise.resolve(void 0);
    }
    getOptions(t, e = !1) {
      let n, i;
      if (t.defaultUri && (n = this.scheme === t.defaultUri.scheme ? t.defaultUri : void 0, i = e ? Ta(t.defaultUri) : void 0), n || (n = this.userHome, i && (n = js(n, i))), this.scheme !== Mt.file && !this.fileService.hasProvider(n)) {
        this.notificationService.info(D(12381, null, n.toString()));
        return;
      }
      const r = Zh(t);
      return r.defaultUri = n, r;
    }
    remoteUriFrom(t, e) {
      t.startsWith("\\\\") || (t = t.replace(/\\/g, "/"));
      const n = this.scheme === Mt.file ? st.file(t) : st.from({
          scheme: this.scheme,
          path: t,
          query: e?.query,
          fragment: e?.fragment
        }),
        i = n.scheme === Mt.file ? void 0 : this.remoteAuthority ?? e?.authority;
      return A6(n, i, i ? this.pathService.defaultUriScheme : n.scheme);
    }
    getScheme(t, e) {
      return t && t.length > 0 ? e && t.indexOf(e.scheme) >= 0 ? e.scheme : t[0] : e ? e.scheme : Mt.file;
    }
    async getRemoteAgentEnvironment() {
      return this.remoteAgentEnvironment === void 0 && (this.remoteAgentEnvironment = await this.remoteAgentService.getEnvironment()), this.remoteAgentEnvironment;
    }
    getUserHome(t = !1) {
      return t ? this.pathService.userHome({
        preferLocal: this.scheme === Mt.file
      }) : this.fileDialogService.preferredHome(this.scheme);
    }
    async pickResource(t = !1) {
      this.allowFolderSelection = !!this.options.canSelectFolders, this.allowFileSelection = !!this.options.canSelectFiles, this.separator = this.labelService.getSeparator(this.scheme, this.remoteAuthority), this.hidden = !1, this.isWindows = await this.checkIsWindowsOS();
      let e = this.options.defaultUri ? this.options.defaultUri : this.workspaceContextService.getWorkspace().folders[0].uri,
        n;
      const i = n2(e);
      if (this.options.defaultUri) {
        try {
          n = await this.fileService.stat(this.options.defaultUri);
        } catch {}
        (!n || !n.isDirectory) && (e = Dc(this.options.defaultUri), this.trailing = Ta(this.options.defaultUri));
      }
      return new Promise(r => {
        if (this.filePickBox = this._register(this.quickInputService.createQuickPick()), this.busy = !0, this.filePickBox.matchOnLabel = !1, this.filePickBox.sortByLabel = !1, this.filePickBox.ignoreFocusOut = !0, this.filePickBox.ok = !0, this.filePickBox.okLabel = typeof this.options.openLabel == "string" ? this.options.openLabel : this.options.openLabel?.withoutMnemonic, this.scheme !== Mt.file && this.options && this.options.availableFileSystems && this.options.availableFileSystems.length > 1 && this.options.availableFileSystems.indexOf(Mt.file) > -1) {
          this.filePickBox.customButton = !0, this.filePickBox.customLabel = D(12382, null);
          let u;
          t ? u = AWn : u = this.allowFileSelection ? this.allowFolderSelection ? PWn : xWn : RWn;
          const d = this.keybindingService.lookupKeybinding(u.ID);
          if (d) {
            const h = d.getLabel();
            h && (this.filePickBox.customHover = gY("{0} ({1})", u.LABEL, h));
          }
        }
        this.setButtons(), this._register(this.filePickBox.onDidTriggerButton(u => {
          this.setShowDotFiles(!this._showDotFiles);
        }));
        let s = 0,
          o = !1;
        this.currentFolder = Dc(e), this.userEnteredPathSegment = "", this.autoCompletePathSegment = "", this.filePickBox.title = this.options.title, this.filePickBox.value = this.pathFromUri(this.currentFolder, !0), this.filePickBox.valueSelection = [this.filePickBox.value.length, this.filePickBox.value.length];
        const a = u => {
          u && (u = jOe(u, this.separator), u = abt(u)), r(u), this.contextKey.set(!1), this.dispose();
        };
        this._register(this.filePickBox.onDidCustom(() => {
          if (!(o || this.busy)) return o = !0, s++, this.options.availableFileSystems && this.options.availableFileSystems.length > 1 && (this.options.availableFileSystems = this.options.availableFileSystems.slice(1)), this.filePickBox.hide(), t ? this.fileDialogService.showSaveDialog(this.options).then(u => {
            a(u);
          }) : this.fileDialogService.showOpenDialog(this.options).then(u => {
            a(u ? u[0] : void 0);
          });
        }));
        const l = this._register(new ei()),
          c = () => {
            if (this.busy) {
              l.value = this.onBusyChangeEmitter.event(u => {
                u || c();
              });
              return;
            } else if (o) return;
            o = !0, s++, this.onDidAccept().then(u => {
              u ? (this.filePickBox.hide(), a(u)) : this.hidden ? a(void 0) : (s--, o = !1);
            });
          };
        this._register(this.filePickBox.onDidAccept(u => {
          c();
        })), this._register(this.filePickBox.onDidChangeActive(u => {
          if (o = !1, u.length === 1 && this.isSelectionChangeFromUser()) {
            this.filePickBox.validationMessage = void 0;
            const d = this.constructFullUserPath();
            q0(this.filePickBox.value.substring(0, d.length), d) || (this.filePickBox.valueSelection = [0, this.filePickBox.value.length], this.insertText(d, d)), this.setAutoComplete(d, this.userEnteredPathSegment, u[0], !0);
          }
        })), this._register(this.filePickBox.onDidChangeValue(async u => this.handleValueChange(u))), this._register(this.filePickBox.onDidHide(() => {
          this.hidden = !0, s === 0 && a(void 0);
        })), this.filePickBox.show(), this.contextKey.set(!0), this.updateItems(e, !0, this.trailing).then(() => {
          this.trailing ? this.filePickBox.valueSelection = [this.filePickBox.value.length - this.trailing.length, this.filePickBox.value.length - i.length] : this.filePickBox.valueSelection = [this.filePickBox.value.length, this.filePickBox.value.length], this.busy = !1;
        });
      });
    }
    dispose() {
      super.dispose();
    }
    async handleValueChange(t) {
      try {
        if (this.isValueChangeFromUser()) if (!q0(t, this.constructFullUserPath()) && (!this.isBadSubpath(t) || this.canTildaEscapeHatch(t))) {
          this.filePickBox.validationMessage = void 0;
          const e = this.filePickBoxValue();
          let n = 3;
          const i = abt(jOe(this.currentFolder)),
            r = abt(jOe(Dc(e)));
          if (!this.endsWithSlash(t) && h$e.isEqual(i, r)) {
            this.setActiveItems(t);
            return;
          } else h$e.isEqual(this.currentFolder, e) || (n = await this.tryUpdateItems(t, e));
          (n === 3 || n === 1) && this.setActiveItems(t);
        } else this.filePickBox.activeItems = [], this.userEnteredPathSegment = "";
      } catch {}
    }
    setButtons() {
      this.filePickBox.buttons = [{
        iconClass: this._showDotFiles ? ni.asClassName(yt.eye) : ni.asClassName(yt.eyeClosed),
        tooltip: this._showDotFiles ? D(12383, null) : D(12384, null),
        alwaysVisible: !0
      }];
    }
    isBadSubpath(t) {
      return this.badPath && t.length > this.badPath.length && q0(t.substring(0, this.badPath.length), this.badPath);
    }
    isValueChangeFromUser() {
      return !q0(this.filePickBox.value, this.pathAppend(this.currentFolder, this.userEnteredPathSegment + this.autoCompletePathSegment));
    }
    isSelectionChangeFromUser() {
      return this.activeItem !== (this.filePickBox.activeItems ? this.filePickBox.activeItems[0] : void 0);
    }
    constructFullUserPath() {
      const t = this.pathFromUri(this.currentFolder);
      return q0(this.filePickBox.value.substr(0, this.userEnteredPathSegment.length), this.userEnteredPathSegment) ? q0(this.filePickBox.value.substr(0, t.length), t) ? t : this.userEnteredPathSegment : this.pathAppend(this.currentFolder, this.userEnteredPathSegment);
    }
    filePickBoxValue() {
      const t = this.remoteUriFrom(this.filePickBox.value.trimRight(), this.currentFolder),
        e = this.pathFromUri(this.currentFolder);
      if (q0(this.filePickBox.value, e)) return this.currentFolder;
      const n = this.remoteUriFrom(e, this.currentFolder),
        i = hD(n, t),
        r = this.filePickBox.value.length > 1 && e.length > 1 ? q0(this.filePickBox.value.substr(0, 2), e.substr(0, 2)) : !1;
      if (i && r) {
        let s = js(this.currentFolder, i);
        const o = Ta(t);
        return (o === "." || o === "..") && (s = this.remoteUriFrom(this.pathAppend(s, o), this.currentFolder)), Kpn(t) ? jOe(s) : s;
      } else return t;
    }
    async onDidAccept() {
      if (this.busy = !0, !this.updatingPromise && this.filePickBox.activeItems.length === 1) {
        const e = this.filePickBox.selectedItems[0];
        if (e.isFolder) {
          if (this.trailing) await this.updateItems(e.uri, !0, this.trailing);else {
            const n = this.pathFromUri(e.uri);
            X_t(n, this.filePickBox.value) && q0(e.label, Ta(e.uri)) ? (this.filePickBox.valueSelection = [this.pathFromUri(this.currentFolder).length, this.filePickBox.value.length], this.insertText(n, this.basenameWithTrailingSlash(e.uri))) : e.label === ".." && X_t(this.filePickBox.value, n) ? (this.filePickBox.valueSelection = [n.length, this.filePickBox.value.length], this.insertText(n, "")) : await this.updateItems(e.uri, !0);
          }
          this.filePickBox.busy = !1;
          return;
        }
      } else if (!this.updatingPromise && (await this.tryUpdateItems(this.filePickBox.value, this.filePickBoxValue())) !== 3) {
        this.filePickBox.busy = !1;
        return;
      }
      let t;
      if (this.filePickBox.activeItems.length === 0 ? t = this.filePickBoxValue() : this.filePickBox.activeItems.length === 1 && (t = this.filePickBox.selectedItems[0].uri), t && (t = this.addPostfix(t)), await this.validate(t)) return this.busy = !1, t;
      this.busy = !1;
    }
    root(t) {
      let e = t,
        n = Dc(t);
      for (; !Xc(e, n);) e = n, n = Dc(n);
      return n;
    }
    canTildaEscapeHatch(t) {
      return !!(t.endsWith("~") && this.isBadSubpath(t));
    }
    tildaReplace(t) {
      const e = this.trueHome;
      return t.length > 0 && t[0] === "~" ? js(e, t.substring(1)) : this.canTildaEscapeHatch(t) ? e : this.remoteUriFrom(t);
    }
    tryAddTrailingSeparatorToDirectory(t, e) {
      return e.isDirectory && !this.endsWithSlash(t.path) ? jOe(t) : t;
    }
    async tryUpdateItems(t, e, n = !1) {
      if (t.length > 0 && (t[0] === "~" || this.canTildaEscapeHatch(t))) {
        const i = this.tildaReplace(t);
        return (await this.updateItems(i, !0)) ? 1 : 0;
      } else {
        if (t === "\\") return e = this.root(this.currentFolder), t = this.pathFromUri(e), (await this.updateItems(e, !0)) ? 1 : 0;
        {
          const i = h$e.isEqual(this.currentFolder, e),
            r = h$e.isEqual(this.currentFolder, Dc(e)),
            s = h$e.isEqualOrParent(this.currentFolder, Dc(e)),
            o = !s && !r;
          if (!i && (this.endsWithSlash(t) || s || o) || n) {
            let a;
            try {
              a = await this.fileService.stat(e);
            } catch {}
            if (a && a.isDirectory && Ta(e) !== "." && this.endsWithSlash(t)) return e = this.tryAddTrailingSeparatorToDirectory(e, a), (await this.updateItems(e)) ? 1 : 0;
            if (this.endsWithSlash(t)) return this.filePickBox.validationMessage = D(12385, null), this.badPath = t, 4;
            {
              let l = Dc(e);
              const c = abt(jOe(this.currentFolder)),
                u = abt(jOe(l));
              if (!h$e.isEqual(c, u) && (!/^[a-zA-Z]:$/.test(this.filePickBox.value) || !q0(this.pathFromUri(this.currentFolder).substring(0, this.filePickBox.value.length), this.filePickBox.value))) {
                let d;
                try {
                  d = await this.fileService.stat(l);
                } catch {}
                if (d && d.isDirectory) return this.badPath = void 0, l = this.tryAddTrailingSeparatorToDirectory(l, d), (await this.updateItems(l, !1, Ta(e))) ? 1 : 0;
              }
            }
          }
        }
      }
      return this.badPath = void 0, 3;
    }
    tryUpdateTrailing(t) {
      const e = n2(t);
      this.trailing && e && (this.trailing = Ta(t));
    }
    setActiveItems(t) {
      t = this.pathFromUri(this.tildaReplace(t));
      const e = this.remoteUriFrom(t),
        n = Ta(e),
        i = this.constructFullUserPath();
      if (q0(i, t.substring(0, i.length)) || q0(t, i.substring(0, t.length))) {
        let s = !1;
        for (let o = 0; o < this.filePickBox.items.length; o++) {
          const a = this.filePickBox.items[o];
          if (this.setAutoComplete(t, n, a)) {
            s = !0;
            break;
          }
        }
        if (!s) {
          const o = n.length >= 2 ? i.substring(i.length - n.length + 2) : "";
          this.userEnteredPathSegment = o === n ? n : "", this.autoCompletePathSegment = "", this.filePickBox.activeItems = [], this.tryUpdateTrailing(e);
        }
      } else this.userEnteredPathSegment = n, this.autoCompletePathSegment = "", this.filePickBox.activeItems = [], this.tryUpdateTrailing(e);
    }
    setAutoComplete(t, e, n, i = !1) {
      if (this.busy) return this.userEnteredPathSegment = e, this.autoCompletePathSegment = "", !1;
      const r = n.label;
      return r === ".." ? (this.userEnteredPathSegment = "", this.autoCompletePathSegment = "", this.activeItem = n, i && bE().execCommand("insertText", !1, ""), !1) : !i && r.length >= e.length && q0(r.substr(0, e.length), e) ? (this.userEnteredPathSegment = e, this.activeItem = n, this.autoCompletePathSegment = "", n.isFolder || !this.trailing ? this.filePickBox.activeItems = [n] : this.filePickBox.activeItems = [], !0) : i && !q0(this.basenameWithTrailingSlash(n.uri), this.userEnteredPathSegment + this.autoCompletePathSegment) ? (this.userEnteredPathSegment = "", this.accessibilityService.isScreenReaderOptimized() || (this.autoCompletePathSegment = this.trimTrailingSlash(r)), this.activeItem = n, this.accessibilityService.isScreenReaderOptimized() || (this.filePickBox.valueSelection = [this.pathFromUri(this.currentFolder, !0).length, this.filePickBox.value.length], this.insertText(this.pathAppend(this.currentFolder, this.autoCompletePathSegment), this.autoCompletePathSegment), this.filePickBox.valueSelection = [this.filePickBox.value.length - this.autoCompletePathSegment.length, this.filePickBox.value.length]), !0) : (this.userEnteredPathSegment = e, this.autoCompletePathSegment = "", !1);
    }
    insertText(t, e) {
      this.filePickBox.inputHasFocus() ? (bE().execCommand("insertText", !1, e), this.filePickBox.value !== t && (this.filePickBox.value = t, this.handleValueChange(t))) : (this.filePickBox.value = t, this.handleValueChange(t));
    }
    addPostfix(t) {
      let e = t;
      if (this.requiresTrailing && this.options.filters && this.options.filters.length > 0 && !Kpn(t)) {
        let n = !1;
        const i = n2(t).substr(1);
        for (let r = 0; r < this.options.filters.length; r++) {
          for (let s = 0; s < this.options.filters[r].extensions.length; s++) if (this.options.filters[r].extensions[s] === "*" || this.options.filters[r].extensions[s] === i) {
            n = !0;
            break;
          }
          if (n) break;
        }
        n || (e = js(Dc(t), Ta(t) + "." + this.options.filters[0].extensions[0]));
      }
      return e;
    }
    trimTrailingSlash(t) {
      return t.length > 1 && this.endsWithSlash(t) ? t.substr(0, t.length - 1) : t;
    }
    yesNoPrompt(t, e) {
      const n = new Pt(),
        i = n.add(this.quickInputService.createQuickPick());
      i.title = e, i.ignoreFocusOut = !0, i.ok = !0, i.customButton = !0, i.customLabel = D(12386, null), i.value = this.pathFromUri(t);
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
    async validate(t) {
      if (t === void 0) return this.filePickBox.validationMessage = D(12387, null), Promise.resolve(!1);
      let e, n;
      try {
        n = await this.fileService.stat(Dc(t)), e = await this.fileService.stat(t);
      } catch {}
      if (this.requiresTrailing) {
        if (e && e.isDirectory) return this.filePickBox.validationMessage = D(12388, null), Promise.resolve(!1);
        if (e) {
          const i = D(12389, null, Ta(t));
          return this.yesNoPrompt(t, i);
        } else if (uyr(Ta(t), this.isWindows)) {
          if (n) {
            if (n.isDirectory) {
              if (n.readonly) return this.filePickBox.validationMessage = D(12393, null), Promise.resolve(!1);
            } else return this.filePickBox.validationMessage = D(12392, null), Promise.resolve(!1);
          } else {
            const i = D(12391, null, Ta(Dc(t)));
            return this.yesNoPrompt(t, i);
          }
        } else return this.filePickBox.validationMessage = D(12390, null), Promise.resolve(!1);
      } else if (e) {
        if (t.path === "/" && this.isWindows) return this.filePickBox.validationMessage = D(12395, null), Promise.resolve(!1);
        if (e.isDirectory && !this.allowFolderSelection) return this.filePickBox.validationMessage = D(12396, null), Promise.resolve(!1);
        if (!e.isDirectory && !this.allowFileSelection) return this.filePickBox.validationMessage = D(12397, null), Promise.resolve(!1);
      } else return this.filePickBox.validationMessage = D(12394, null), Promise.resolve(!1);
      return Promise.resolve(!0);
    }
    async updateItems(t, e = !1, n) {
      this.busy = !0, this.autoCompletePathSegment = "";
      const i = n === "..";
      n = i ? void 0 : n;
      const r = !!n;
      let s = !1;
      const o = XE(async a => {
        let l;
        try {
          l = await this.fileService.resolve(t), l.isDirectory || (n = Ta(t), t = Dc(t), l = void 0, s = !0);
        } catch {}
        const c = n ? this.pathAppend(t, n) : this.pathFromUri(t, !0);
        return this.currentFolder = this.endsWithSlash(t.path) ? t : jOe(t, this.separator), this.userEnteredPathSegment = n || "", this.createItems(l, this.currentFolder, a).then(u => a.isCancellationRequested ? (this.busy = !1, !1) : (this.filePickBox.itemActivation = DW.NONE, this.filePickBox.items = u, !q0(this.filePickBox.value, c) && (e || i) && (this.filePickBox.valueSelection = [0, this.filePickBox.value.length], this.insertText(c, c)), e && n && r ? this.filePickBox.valueSelection = [this.filePickBox.value.length - n.length, this.filePickBox.value.length - n.length] : n || (this.filePickBox.valueSelection = [this.filePickBox.value.length, this.filePickBox.value.length]), this.busy = !1, this.updatingPromise = void 0, s));
      });
      return this.updatingPromise !== void 0 && this.updatingPromise.cancel(), this.updatingPromise = o, o;
    }
    pathFromUri(t, e = !1) {
      let n = AFe(t.fsPath, this.isWindows).replace(/\n/g, "");
      return this.separator === "/" ? n = n.replace(/\\/g, this.separator) : n = n.replace(/\//g, this.separator), e && !this.endsWithSlash(n) && (n = n + this.separator), n;
    }
    pathAppend(t, e) {
      return e === ".." || e === "." ? this.pathFromUri(t, !0) + e : this.pathFromUri(js(t, e));
    }
    async checkIsWindowsOS() {
      let t = La;
      const e = await this.getRemoteAgentEnvironment();
      return e && (t = e.os === Ju.Windows), t;
    }
    endsWithSlash(t) {
      return /[\/\\]$/.test(t);
    }
    basenameWithTrailingSlash(t) {
      const e = this.pathFromUri(t, !0),
        n = this.pathFromUri(Dc(t), !0);
      return e.substring(n.length);
    }
    async createBackItem(t) {
      const e = this.currentFolder.with({
          scheme: Mt.file,
          authority: ""
        }),
        n = Dc(e);
      if (!Xc(e, n)) {
        const i = Dc(t);
        if (await this.fileService.exists(i)) return {
          label: "..",
          uri: jOe(i, this.separator),
          isFolder: !0
        };
      }
    }
    async createItems(t, e, n) {
      const i = [],
        r = await this.createBackItem(e);
      try {
        t || (t = await this.fileService.resolve(e));
        const o = this._showDotFiles ? t.children : t.children?.filter(l => !l.name.startsWith(".")),
          a = o ? await Promise.all(o.map(l => this.createItem(l, e, n))) : [];
        for (const l of a) l && i.push(l);
      } catch (o) {
        console.log(o);
      }
      if (n.isCancellationRequested) return [];
      const s = i.sort((o, a) => {
        if (o.isFolder !== a.isFolder) return o.isFolder ? -1 : 1;
        const l = this.endsWithSlash(o.label) ? o.label.substr(0, o.label.length - 1) : o.label,
          c = this.endsWithSlash(a.label) ? a.label.substr(0, a.label.length - 1) : a.label;
        return l.localeCompare(c);
      });
      return r && s.unshift(r), s;
    }
    filterFile(t) {
      if (this.options.filters) {
        for (let e = 0; e < this.options.filters.length; e++) for (let n = 0; n < this.options.filters[e].extensions.length; n++) {
          const i = this.options.filters[e].extensions[n];
          if (i === "*" || t.path.endsWith("." + i)) return !0;
        }
        return !1;
      }
      return !0;
    }
    async createItem(t, e, n) {
      if (n.isCancellationRequested) return;
      let i = js(e, t.name);
      if (t.isDirectory) {
        const r = Ta(i);
        return i = jOe(i, this.separator), {
          label: r,
          uri: i,
          isFolder: !0,
          iconClasses: gR(this.modelService, this.languageService, i || void 0, Ek.FOLDER)
        };
      } else if (!t.isDirectory && this.allowFileSelection && this.filterFile(i)) return {
        label: t.name,
        uri: i,
        isFolder: !1,
        iconClasses: gR(this.modelService, this.languageService, i || void 0)
      };
    }
  };
fio = Ae([F(0, Vr), F(1, Pl), F(2, Kp), F(3, kr), F(4, $r), F(5, Zy), F(6, ld), F(7, Dh), F(8, cs), F(9, Fh), F(10, yd), F(11, Nl), F(12, Dr), F(13, Q1), F(14, yi)], fio), HD(), ur(), fs(), kc(), bd(), rb(), ho(), Da(), Vp(), Xf(), sh(), Yi(), b4(), ds(), lf(), $o(), dB(), Xi(), Ja(), zo();
var wuu = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
    this.hostService = t, this.contextService = e, this.historyService = n, this.environmentService = i, this.instantiationService = r, this.configurationService = s, this.fileService = o, this.openerService = a, this.dialogService = l, this.languageService = c, this.workspacesService = u, this.labelService = d, this.pathService = h, this.commandService = p, this.editorService = f, this.codeEditorService = g, this.logService = _, this.reactiveStorageService = b;
  }
  async defaultFilePath(t = this.getSchemeFilterForWindow(), e = this.getAuthorityFilterForWindow()) {
    let n = this.excludeInternalProjectState(this.historyService.getLastActiveFile(t, e));
    return n ? n = Dc(n) : n = this.excludeInternalProjectState(this.historyService.getLastActiveWorkspaceRoot(t, e)), n || (n = await this.preferredHome(t)), n;
  }
  async defaultFolderPath(t = this.getSchemeFilterForWindow(), e = this.getAuthorityFilterForWindow()) {
    let n = this.excludeInternalProjectState(this.historyService.getLastActiveWorkspaceRoot(t, e));
    return n || (n = this.excludeInternalProjectState(this.historyService.getLastActiveFile(t, e))), n ? Dc(n) : this.preferredHome(t);
  }
  excludeInternalProjectState(t) {
    if (!(t && lGm(t.path))) return t;
  }
  async preferredHome(t = this.getSchemeFilterForWindow()) {
    const e = t === Mt.file,
      n = this.configurationService.inspect("files.dialog.defaultPath"),
      i = e ? n.userLocalValue : n.userRemoteValue;
    if (i && (e ? Aj(i) : (await this.pathService.path).isAbsolute(i))) {
      const s = e ? qN(i) : (await this.pathService.path).normalize(i),
        o = A6(await this.pathService.fileURI(s), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
      if (await this.fileService.exists(o)) return o;
    }
    return this.pathService.userHome({
      preferLocal: e
    });
  }
  async defaultWorkspacePath(t = this.getSchemeFilterForWindow()) {
    let e;
    if (this.contextService.getWorkbenchState() === 3) {
      const n = this.contextService.getWorkspace().configuration;
      n?.scheme === t && sti(n, this.environmentService) && !ybt(n) && (e = Dc(n));
    }
    return e || (e = await this.defaultFilePath(t)), e;
  }
  async showSaveConfirm(t) {
    return this.skipDialogs() ? (this.logService.trace("FileDialogService: refused to show save confirmation dialog in tests."), 1) : this.doShowSaveConfirm(t);
  }
  skipDialogs() {
    return this.environmentService.isExtensionDevelopment && this.environmentService.extensionTestsLocationURI || this.environmentService.shadowWindowForWorkspaceId ? !0 : !!this.environmentService.enableSmokeTestDriver;
  }
  async doShowSaveConfirm(t) {
    if (t.length === 0) return 1;
    let e,
      n = D(12362, null);
    t.length === 1 ? e = D(12363, null, typeof t[0] == "string" ? t[0] : Ta(t[0])) : (e = D(12364, null, t.length), n = oat(t) + `
` + n);
    const {
      result: i
    } = await this.dialogService.prompt({
      type: Wa.Warning,
      message: e,
      detail: n,
      buttons: [{
        label: t.length > 1 ? D(12365, null) : D(12366, null),
        run: () => 0
      }, {
        label: D(12367, null),
        run: () => 1
      }],
      cancelButton: {
        run: () => 2
      }
    });
    return i;
  }
  addFileSchemaIfNeeded(t, e) {
    return t === Mt.untitled ? [Mt.file] : t !== Mt.file ? [t, Mt.file] : [t];
  }
  async pickFileFolderAndOpenSimplified(t, e, n) {
    const i = D(12368, null),
      r = this.addFileSchemaIfNeeded(t),
      s = await this.pickResource({
        canSelectFiles: !0,
        canSelectFolders: !0,
        canSelectMany: !1,
        defaultUri: e.defaultUri,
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
      !dss(a) && rLk(a) && this.addFileToRecentlyOpened(a.fileUri), o.isDirectory || e.forceNewWindow || e.cursorForceNewWindow || n ? await this.hostService.openWindow([a], {
        forceNewWindow: e.forceNewWindow,
        cursorForceNewWindow: e.cursorForceNewWindow,
        remoteAuthority: e.remoteAuthority
      }) : await this.editorService.openEditors([{
        resource: s,
        options: {
          source: pO.USER,
          pinned: !0
        }
      }], void 0, {
        validateTrust: !0
      });
    }
  }
  async pickFileAndOpenSimplified(t, e, n) {
    const i = D(12369, null),
      r = this.addFileSchemaIfNeeded(t),
      s = await this.pickResource({
        canSelectFiles: !0,
        canSelectFolders: !1,
        canSelectMany: !1,
        defaultUri: e.defaultUri,
        title: i,
        availableFileSystems: r
      });
    s && (this.addFileToRecentlyOpened(s), e.forceNewWindow || e.cursorForceNewWindow || n ? await this.hostService.openWindow([{
      fileUri: s
    }], {
      forceNewWindow: e.forceNewWindow,
      cursorForceNewWindow: e.cursorForceNewWindow,
      remoteAuthority: e.remoteAuthority
    }) : await this.editorService.openEditors([{
      resource: s,
      options: {
        source: pO.USER,
        pinned: !0
      }
    }], void 0, {
      validateTrust: !0
    }));
  }
  addFileToRecentlyOpened(t) {
    this.workspacesService.addRecentlyOpened([{
      fileUri: t,
      label: this.labelService.getUriLabel(t, {
        appendWorkspaceSuffix: !0
      })
    }]);
  }
  async pickFolderAndOpenSimplified(t, e) {
    const n = D(12370, null),
      i = this.addFileSchemaIfNeeded(t, !0),
      r = await this.pickResource({
        canSelectFiles: !1,
        canSelectFolders: !0,
        canSelectMany: !1,
        defaultUri: e.defaultUri,
        title: n,
        availableFileSystems: i
      });
    if (r) return this.hostService.openWindow([{
      folderUri: r
    }], {
      forceNewWindow: e.forceNewWindow,
      cursorForceNewWindow: e.cursorForceNewWindow,
      remoteAuthority: e.remoteAuthority
    });
  }
  async pickWorkspaceAndOpenSimplified(t, e) {
    const n = D(12371, null),
      i = [{
        name: D(12372, null),
        extensions: [jde]
      }],
      r = this.addFileSchemaIfNeeded(t, !0),
      s = await this.pickResource({
        canSelectFiles: !0,
        canSelectFolders: !1,
        canSelectMany: !1,
        defaultUri: e.defaultUri,
        title: n,
        filters: i,
        availableFileSystems: r
      });
    if (s) return this.hostService.openWindow([{
      workspaceUri: s
    }], {
      forceNewWindow: e.forceNewWindow,
      cursorForceNewWindow: e.cursorForceNewWindow,
      remoteAuthority: e.remoteAuthority
    });
  }
  async pickFileToSaveSimplified(t, e) {
    e.availableFileSystems || (e.availableFileSystems = this.addFileSchemaIfNeeded(t)), e.title = D(12373, null);
    const n = await this.saveRemoteResource(e);
    return n && this.addFileToRecentlyOpened(n), n;
  }
  async showSaveDialogSimplified(t, e) {
    return e.availableFileSystems || (e.availableFileSystems = this.addFileSchemaIfNeeded(t)), this.saveRemoteResource(e);
  }
  async showOpenDialogSimplified(t, e) {
    e.availableFileSystems || (e.availableFileSystems = this.addFileSchemaIfNeeded(t, e.canSelectFolders));
    const n = await this.pickResource(e);
    return n ? [n] : void 0;
  }
  getSimpleFileDialog() {
    return this.instantiationService.createInstance(fio);
  }
  pickResource(t) {
    return this.getSimpleFileDialog().showOpenDialog(t);
  }
  saveRemoteResource(t) {
    return this.getSimpleFileDialog().showSaveDialog(t);
  }
  getSchemeFilterForWindow(t) {
    return t ?? this.pathService.defaultUriScheme;
  }
  getAuthorityFilterForWindow() {
    return this.environmentService.remoteAuthority;
  }
  getFileSystemSchema(t) {
    return t.availableFileSystems && t.availableFileSystems[0] || this.getSchemeFilterForWindow(t.defaultUri?.scheme);
  }
  getWorkspaceAvailableFileSystems(t) {
    if (t.availableFileSystems && t.availableFileSystems.length > 0) return t.availableFileSystems;
    const e = [Mt.file];
    return this.environmentService.remoteAuthority && e.unshift(Mt.vscodeRemote), e;
  }
  getPickFileToSaveDialogOptions(t, e) {
    const n = {
        defaultUri: t,
        title: D(12374, null),
        availableFileSystems: e
      },
      i = t ? n2(t) : void 0;
    let r;
    const s = this.languageService.getSortedRegisteredLanguageNames(),
      o = xm(s.map(({
        languageName: a,
        languageId: l
      }) => {
        const c = this.languageService.getExtensions(l);
        if (!c.length) return null;
        const u = {
            name: a,
            extensions: Tk(c).slice(0, 10).map(h => Yet(h, "."))
          },
          d = i || oxr;
        if (!r && c.includes(d)) {
          r = u;
          const h = Yet(d, ".");
          return u.extensions.includes(h) || u.extensions.unshift(h), null;
        }
        return u;
      }));
    return !r && i && (r = {
      name: Yet(i, ".").toUpperCase(),
      extensions: [Yet(i, ".")]
    }), n.filters = xm([{
      name: D(12375, null),
      extensions: ["*"]
    }, r, ...o, {
      name: D(12376, null),
      extensions: [""]
    }]), n;
  }
};
wuu = Ae([F(0, Ec), F(1, kr), F(2, hI), F(3, cs), F(4, _n), F(5, fi), F(6, Vr), F(7, oc), F(8, ud), F(9, Dh), F(10, sN), F(11, Kp), F(12, yd), F(13, sr), F(14, mr), F(15, Xu), F(16, Ni), F(17, ia)], wuu), Yi(), Vp(), HD(), Xf(), sh(), ds(), lf(), $o(), Xi(), Ja(), qn();