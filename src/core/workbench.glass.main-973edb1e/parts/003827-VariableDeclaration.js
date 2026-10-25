var x9x = class {
    constructor() {
      this.instances = new Map();
    }
    capture(t, e = wgd()) {
      const n = this.pendingCapture = new df();
      try {
        t.invokeFunction(i => {
          for (const r of e) this.instances.set(r, i.get(r));
        });
      } finally {
        this.pendingCapture = void 0, n.complete();
      }
    }
    async injectInto(t) {
      this.pendingCapture && (await this.pendingCapture.p);
      for (const [e, n] of this.instances) t.set(e, n);
    }
  },
  A9x = class extends at {
    constructor(t) {
      super(), this.configuration = t, this.windowScopedServices = new x9x(), this.agentRepositoryProxy = new aog(), this.emptyWorkspaceCollectionService = {
        _serviceBrand: void 0,
        onDidChangeDiagnostics: sn.None,
        onDidChangeMaterializedWorkspaceIdentifiers: sn.None,
        onDidChangeMaterializedWorkspaceFolders: sn.None,
        createWorkspaceReference: () => {
          throw new Error("Workspace collection is not available");
        },
        getMaterializedWorkspaceIdentifiers: () => [],
        getMaterializedWorkspaceFolders: () => [],
        findWorkspaceOwningTextModel: () => {},
        getDiagnostics: () => ({
          totalCount: 0,
          workspaces: [],
          pendingOpenWorkspaceIds: [],
          pendingDisposalCount: 0,
          failedDisposalCount: 0
        })
      }, this._register(this.agentRepositoryProxy), this.init();
    }
    init() {
      this.reviveUris(), sXy(this.configuration.os.release), Uoi(!!this.configuration.fullscreen, Ut);
    }
    reviveUris() {
      const t = Y9(this.configuration.workspace);
      (Eh(t) || Kl(t)) && (this.configuration.workspace = t);
      const e = this.configuration.filesToWait,
        n = e?.paths;
      for (const i of [n, this.configuration.filesToOpenOrCreate, this.configuration.filesToDiff, this.configuration.filesToMerge]) if (Array.isArray(i)) for (const r of i) r.fileUri && (r.fileUri = st.revive(r.fileUri));
      e && (e.waitMarkerFileUri = st.revive(e.waitMarkerFileUri));
    }
    async open() {
      await this.openSingleWorkspace();
    }
    async prepareWorkspace() {
      await Kl1(Ut), this.applyWindowInWindowClasses();
    }
    applyWindowInWindowClasses() {
      if (this.configuration.windowInWindowBodyClass) {
        const t = this.configuration.windowInWindowBodyClass.split(" ");
        for (const e of t) Ut.document.body.classList.add(e);
      }
      this.configuration.windowInWindow !== void 0 && (Ut.document.body.classList.add("bc-window"), Ut.document.body.classList.add("window-in-window"));
    }
    ensureSharedMainProcessService() {
      if (!this.sharedMainProcessService) {
        const t = this.configuration.windowId;
        this.sharedMainProcessService = this._register(new h9x(t));
      }
    }
    async openSingleWorkspace() {
      await this.prepareWorkspace(), this.ensureSharedMainProcessService();
      const t = await this.initServicesWithWorkspace();
      ad("code/willOpenSingleWorkspace"), this.applyWindowZoomLevel(t.configurationService);
      const n = this.configuration.chat === !0 ? Ut.document.createElement("div") : Ut.document.body,
        i = new aty(n, {
          extraClasses: this.getExtraClasses()
        }, t.serviceCollection, t.logService);
      this.registerListeners(i, t.storageService);
      const r = i.startup();
      this.finalizeWorkbenchStartup(r), ad("code/didOpenSingleWorkspace");
    }
    finalizeWorkbenchStartup(t) {
      t.invokeFunction(e => {
        e.get(Ics);
      }), this._register(t.createInstance(oZi));
    }
    applyWindowZoomLevel(t) {
      let e;
      if (this.configuration.isCustomZoomLevel && typeof this.configuration.zoomLevel == "number") e = this.configuration.zoomLevel;else {
        const n = t.getValue();
        e = typeof n.window?.zoomLevel == "number" ? n.window.zoomLevel : 0;
      }
      Eon(e, Ut);
    }
    getExtraClasses() {
      return vr && sMo(this.configuration.os.release) ? ["macos-tahoe"] : [];
    }
    registerListeners(t, e) {
      this._register(t.onWillShutdown(n => n.join(e.close(), {
        id: "join.closeStorage",
        label: D(12027, null)
      }))), this.workspaceCollectionService || this._register(t.onDidShutdown(() => this.dispose()));
    }
    captureWindowScopedServices(t) {
      this.windowScopedServices.capture(t);
    }
    createLoggerService(t, e, n) {
      const i = this.configuration.loggers.map(r => ({
        ...r,
        resource: st.revive(r.resource)
      }));
      return new VCI(t, this.configuration.logLevel, e.windowLogsPath, i, n.getChannel("logger"));
    }
    disableLocalRecursiveWatches(t) {
      return this.configuration.windowInWindow !== void 0;
    }
    async initServicesWithWorkspace(t, e, n = this._store) {
      const i = this.configuration.windowId,
        r = e !== void 0 ? `${i}:${e}` : String(i),
        s = new EW();
      if (s.set(i0, this.workspaceCollectionService ?? this.emptyWorkspaceCollectionService), s.set(oa, this.agentRepositoryProxy), await this.windowScopedServices.injectInto(s), !this.sharedMainProcessService) throw new Error("sharedMainProcessService must be initialized before calling initServicesWithWorkspace");
      const o = this.sharedMainProcessService;
      s.set(XF, o);
      const a = new Dio(i, o);
      let l;
      t && (l = null, Kl(t) && t.uri.scheme === Mt.vscodeRemote ? l = t.uri.authority : Eh(t) && t.configPath.scheme === Mt.vscodeRemote ? l = t.configPath.authority : Eh(t) && t.configPath.scheme === Mt.file && (l = (await a.getRemoteAuthorityForWorkspaceConfigPath(t.configPath)) ?? null));
      const c = {
        _serviceBrand: void 0,
        ...Qw
      };
      s.set(_c, c);
      const u = t ?? Y9(this.configuration.workspace) ?? eI,
        d = S_0(u),
        h = new Wk(this.configuration, c, e, l, {
          isGlassCursorWorktreeAgentWorkspace: d,
          isFolderPickerWorkspace: nMv(u)
        });
      s.set(wb, h);
      const p = t ?? this.resolveWorkspaceIdentifier(h),
        f = this.createLoggerService(i, h, o);
      s.set(gA, f);
      const g = n.add(new m9x(f, h));
      s.set(Ni, g), sW && g.info("workbench#open()"), g.getLevel() === af.Trace && g.trace("workbench#open(): with configuration", Kai({
        ...this.configuration,
        nls: void 0
      }));
      const _ = n.add(new I9x());
      s.set(zdu, _);
      let b;
      const y = n.add(new Vdu(g, _));
      if (this.configuration.policiesData) {
        const G = n.add(new b9x(this.configuration.policiesData, o.getChannel("policy")));
        b = n.add(new Kdu([G, y], g));
      } else b = y;
      s.set(cey, b);
      const S = n.add(new Rio(r, g));
      s.set(GQe, S);
      const k = n.add(new Pio(String(i), g));
      s.set(kNt, k);
      const w = n.add(new pJs(i, p.id, g, o));
      s.set(Enu, w);
      const T = EP.toService(o.getChannel("sign"));
      s.set(Azi, T);
      const I = n.add(new Aer(g));
      s.set(Vr, I);
      const A = n.add(new UWn(h.window.id, o, I)),
        P = n.add(new Bdu(c, A));
      s.set(EF, P);
      const M = n.add(new v9x(o, w, g, f, this.disableLocalRecursiveWatches(h)));
      I.registerProvider(Mt.file, M);
      const N = n.add(new Nio(I));
      s.set(rh, N);
      const O = n.add(new wTb(this.configuration.profiles.all, st.revive(this.configuration.profiles.home).with({
        scheme: h.userRoamingDataHome.scheme
      }), o.getChannel("userDataProfiles")));
      s.set(dP, O);
      const U = n.add(new y9x(wAe(this.configuration.profiles.profile, O.profilesHome.scheme)));
      s.set(O0, U), I.registerProvider(Mt.vscodeUserData, n.add(new _9x(Mt.file, M, Mt.vscodeUserData, O, N, g)));
      const j = new $rf();
      n.add(j.register(0, new C9x(null))), s.set(Fxn, j);
      const $ = n.add(new jdu(j, U, h, c, P, T, g, new ngb()));
      s.set(Fh, $), n.add(s9x.register($, I, g));
      const [H, W] = await Promise.all([sve(this.createWorkspaceService(p, h, U, O, I, $, N, g, b), n).then(G => (s.set(kr, G), s.set(Fpt, G), G)), this.createStorageService(p, h, U, O, o, e).then(G => (s.set(yi, G), G)), sve(this.createKeyboardLayoutService(o), n).then(G => (s.set(tiy, G), G))]);
      e !== void 0 && s.set(Cp, new qp(Hie));
      const z = n.add(new R1s(H, h));
      s.set(vKt, z);
      const K = n.add(new P1s(H, P, W, N, h, H, z, I));
      return s.set(NM, K), H.updateWorkspaceTrust(K.isWorkspaceTrusted()), n.add(K.onDidChangeTrust(() => H.updateWorkspaceTrust(K.isWorkspaceTrusted()))), {
        serviceCollection: s,
        environmentService: h,
        logService: g,
        storageService: W,
        configurationService: H
      };
    }
    resolveWorkspaceIdentifier(t) {
      return this.configuration.workspace ? this.configuration.workspace : _w(this.configuration.backupPath, t.isExtensionDevelopment);
    }
    async createWorkspaceService(t, e, n, i, r, s, o, a, l) {
      const c = new o9x([Mt.file, Mt.vscodeUserData], e, r),
        u = new y3x({
          remoteAuthority: e.remoteAuthority,
          configurationCache: c
        }, e, n, i, r, s, o, a, l);
      try {
        return await u.initialize(t), u;
      } catch (d) {
        return Sr(d), u;
      }
    }
    async createStorageService(t, e, n, i, r, s) {
      const o = new W4x(t, n, i, r, e, this.sharedGlassApplicationStorage);
      try {
        return await o.initialize(), s === 0 && o.getBoolean(b4o, -1, !1) && (this.sharedGlassApplicationStorage = o.shareApplicationStorage()), o;
      } catch (a) {
        return Sr(a), o;
      }
    }
    async createKeyboardLayoutService(t) {
      const e = new Gdu(t);
      try {
        return await e.initialize(), e;
      } catch (n) {
        return Sr(n), e;
      }
    }
  };
E(), M_(), ds(), ur(), _d(), nu(), ED(), Xi(), au(), sa(), E(), Lt(), _d(), ED(), Xi(), rb(), E(), Lt(), qn(), iT(), FT(), Xnt(), N6e(), Jnt(), gu(), vs(), na(), jx(), Ve(), Ri(), ldh();
var R9x = class extends at {
  constructor(t, e, n, i) {
    super(), this.container = t, this.message = e, this.options = i, this.modalElement = this.container.appendChild(wi(".monaco-dialog-modal-block.dimmed")), this.shadowElement = this.modalElement.appendChild(wi(".dialog-shadow")), this.element = this.shadowElement.appendChild(wi(".monaco-dialog-box")), this.element.setAttribute("role", "dialog"), this.element.tabIndex = -1, P1(this.element), this.buttonStyles = i.buttonStyles, Array.isArray(n) && n.length > 0 ? this.buttons = n : this.options.disableDefaultAction ? this.buttons = [] : this.buttons = [D(2, null)];
    const r = this.element.appendChild(wi(".dialog-buttons-row"));
    this.buttonsContainer = r.appendChild(wi(".dialog-buttons"));
    const s = this.element.appendChild(wi(".dialog-message-row"));
    if (this.iconElement = s.appendChild(wi("#monaco-dialog-icon.dialog-icon")), this.iconElement.setAttribute("aria-label", this.getIconAriaLabel()), this.messageContainer = s.appendChild(wi(".dialog-message-container")), this.options.detail || this.options.renderBody) {
      const l = this.messageContainer.appendChild(wi(".dialog-message")).appendChild(wi("#monaco-dialog-message-text.dialog-message-text"));
      l.innerText = this.message;
    }
    if (this.messageDetailElement = this.messageContainer.appendChild(wi("#monaco-dialog-message-detail.dialog-message-detail")), this.options.detail || !this.options.renderBody ? this.messageDetailElement.innerText = this.options.detail ? this.options.detail : e : this.messageDetailElement.style.display = "none", this.options.renderBody) {
      const a = this.messageContainer.appendChild(wi("#monaco-dialog-message-body.dialog-message-body"));
      this.options.renderBody(a);
      for (const l of this.messageContainer.querySelectorAll("a")) l.tabIndex = 0;
    }
    if (this.options.inputs ? this.inputs = this.options.inputs.map(a => {
      const l = this.messageContainer.appendChild(wi(".dialog-message-input")),
        c = this._register(new Qbn(l, void 0, {
          placeholder: a.placeholder,
          type: a.type ?? "text",
          inputBoxStyles: i.inputBoxStyles
        }));
      return a.value && (c.value = a.value), c;
    }) : this.inputs = [], this.options.checkboxLabel) {
      const a = this.messageContainer.appendChild(wi(".dialog-checkbox-row")),
        l = this.checkbox = this._register(new xph(this.options.checkboxLabel, !!this.options.checkboxChecked, i.checkboxStyles));
      a.appendChild(l.domNode);
      const c = a.appendChild(wi(".dialog-checkbox-message"));
      c.innerText = this.options.checkboxLabel, this._register(si(c, Mr.CLICK, () => l.checked = !l.checked));
    }
    const o = this.element.appendChild(wi(".dialog-toolbar-row"));
    this.toolbarContainer = o.appendChild(wi(".dialog-toolbar")), this.applyStyles();
  }
  getIconAriaLabel() {
    let t = D(3, null);
    switch (this.options.type) {
      case "error":
        t = D(4, null);
        break;
      case "warning":
        t = D(5, null);
        break;
      case "pending":
        t = D(6, null);
        break;
      case "none":
      case "info":
      case "question":
      default:
        break;
    }
    return t;
  }
  updateMessage(t) {
    this.messageDetailElement.innerText = t;
  }
  async show() {
    return this.focusToReturn = this.container.ownerDocument.activeElement, new Promise(t => {
      ay(this.buttonsContainer);
      const e = () => {
        t({
          button: this.options.cancelId || 0,
          checkboxChecked: this.checkbox ? this.checkbox.checked : void 0
        });
      };
      this._register(On(e));
      const n = this.buttonBar = this._register(new aPr(this.buttonsContainer)),
        i = this.rearrangeButtons(this.buttons, this.options.cancelId),
        r = a => {
          t({
            button: i[a].index,
            checkboxChecked: this.checkbox ? this.checkbox.checked : void 0,
            values: this.inputs.length > 0 ? this.inputs.map(l => l.value) : void 0
          });
        };
      i.forEach((a, l) => {
        const c = i[l].index === 0;
        let u;
        if (c && this.options?.primaryButtonDropdown) {
          const d = cv1(this.options.primaryButtonDropdown.actions) ? this.options.primaryButtonDropdown.actions.getActions() : this.options.primaryButtonDropdown.actions;
          u = this._register(n.addButtonWithDropdown({
            ...this.options.primaryButtonDropdown,
            ...this.buttonStyles,
            dropdownLayer: 2600,
            actions: d.map(h => Cf({
              ...h,
              run: async () => {
                await h.run(), r(l);
              }
            }))
          }));
        } else this.options.buttonDetails ? u = this._register(n.addButtonWithDescription({
          secondary: !c,
          ...this.buttonStyles
        })) : u = this._register(n.addButton({
          secondary: !c,
          ...this.buttonStyles
        }));
        u.label = $Xr(i[l].label, !0), u instanceof ata && (u.description = this.options.buttonDetails[i[l].index]), this._register(u.onDidClick(d => {
          d && Md.stop(d), r(l);
        }));
      });
      const s = Qr(this.container);
      this._register(si(s, "keydown", a => {
        if (!this.isOnScreen()) return;
        const l = new tv(a);
        if (l.equals(512) && l.preventDefault(), l.equals(3)) {
          this.inputs.some(u => u.hasFocus()) && (Md.stop(a), t({
            button: i.find(u => u.index !== this.options.cancelId)?.index ?? 0,
            checkboxChecked: this.checkbox ? this.checkbox.checked : void 0,
            values: this.inputs.length > 0 ? this.inputs.map(u => u.value) : void 0
          }));
          return;
        }
        if (vr && l.equals(2082)) {
          Md.stop(a);
          const u = i.find(d => d.index === 1 && d.index !== this.options.cancelId);
          u && t({
            button: u.index,
            checkboxChecked: this.checkbox ? this.checkbox.checked : void 0,
            values: this.inputs.length > 0 ? this.inputs.map(d => d.value) : void 0
          });
          return;
        }
        if (l.equals(10)) return;
        let c = !1;
        if (l.equals(2) || l.equals(17) || l.equals(1026) || l.equals(15)) {
          const u = [];
          let d = -1;
          if (this.messageContainer) {
            const h = this.messageContainer.querySelectorAll("a");
            for (const p of h) u.push(p), Hte(p) && (d = u.length - 1);
          }
          for (const h of this.inputs) u.push(h), h.hasFocus() && (d = u.length - 1);
          if (this.checkbox && (u.push(this.checkbox), this.checkbox.hasFocus() && (d = u.length - 1)), this.buttonBar) for (const h of this.buttonBar.buttons) h instanceof ota ? (u.push(h.primaryButton), h.primaryButton.hasFocus() && (d = u.length - 1), u.push(h.dropdownButton), h.dropdownButton.hasFocus() && (d = u.length - 1)) : (u.push(h), h.hasFocus() && (d = u.length - 1));
          if (l.equals(2) || l.equals(17)) {
            const h = (d + 1) % u.length;
            u[h].focus();
          } else {
            d === -1 && (d = u.length);
            let h = d - 1;
            h === -1 && (h = u.length - 1), u[h].focus();
          }
          c = !0;
        }
        c ? Md.stop(a, !0) : this.options.keyEventProcessor && this.options.keyEventProcessor(l);
      }, !0)), this._register(si(s, "keyup", a => {
        if (!this.isOnScreen()) return;
        Md.stop(a, !0);
        const l = new tv(a);
        !this.options.disableCloseAction && l.equals(9) && e();
      }, !0)), this._register(si(this.element, "focusout", a => {
        a.relatedTarget && this.element && (iI(a.relatedTarget, this.element) || (this.focusToReturn = a.relatedTarget, a.target && (a.target.focus(), Md.stop(a, !0))));
      }, !1));
      const o = "codicon-modifier-spin";
      if (this.iconElement.classList.remove(...ni.asClassNameArray(yt.dialogError), ...ni.asClassNameArray(yt.dialogWarning), ...ni.asClassNameArray(yt.dialogInfo), ...ni.asClassNameArray(yt.loading), o), this.options.icon) this.iconElement.classList.add(...ni.asClassNameArray(this.options.icon));else switch (this.options.type) {
        case "error":
          this.iconElement.classList.add(...ni.asClassNameArray(yt.dialogError));
          break;
        case "warning":
          this.iconElement.classList.add(...ni.asClassNameArray(yt.dialogWarning));
          break;
        case "pending":
          this.iconElement.classList.add(...ni.asClassNameArray(yt.loading), o);
          break;
        case "none":
          this.iconElement.classList.add("no-codicon");
          break;
        case "info":
        case "question":
        default:
          this.iconElement.classList.add(...ni.asClassNameArray(yt.dialogInfo));
          break;
      }
      if (!this.options.disableCloseAction) {
        const a = this._register(new cR(this.toolbarContainer, {})),
          l = this._register(new rl("dialog.close", D(7, null), ni.asClassName(yt.dialogClose), !0, async () => {
            t({
              button: this.options.cancelId || 0,
              checkboxChecked: this.checkbox ? this.checkbox.checked : void 0
            });
          }));
        a.push(l, {
          icon: !0,
          label: !1
        });
      }
      this.applyStyles(), this.element.setAttribute("aria-modal", "true"), this.element.setAttribute("aria-labelledby", "monaco-dialog-icon monaco-dialog-message-text"), this.element.setAttribute("aria-describedby", "monaco-dialog-icon monaco-dialog-message-text monaco-dialog-message-detail monaco-dialog-message-body"), bw(this.element), this.inputs.length > 0 ? (this.inputs[0].focus(), this.inputs[0].select()) : i.forEach((a, l) => {
        a.index === 0 && n.buttons[l].focus();
      });
    });
  }
  isOnScreen() {
    const t = this.modalElement ?? this.element;
    if (!t.isConnected) return !1;
    const e = Qr(t);
    for (let n = t; n; n = n.parentElement) {
      const i = e.getComputedStyle(n);
      if (i.display === "none" || i.visibility === "hidden") return !1;
    }
    return !0;
  }
  applyStyles() {
    const t = this.options.dialogStyles,
      e = t.dialogForeground,
      n = t.dialogBackground,
      i = t.dialogShadow ? `0 0px 8px ${t.dialogShadow}` : "",
      r = t.dialogBorder ? `1px solid ${t.dialogBorder}` : "",
      s = t.textLinkForeground;
    if (this.shadowElement.style.boxShadow = i, this.element.style.color = e ?? "", this.element.style.backgroundColor = n ?? "", this.element.style.border = r, s) for (const a of this.messageContainer.getElementsByTagName("a")) a.style.color = s;
    let o;
    switch (this.options.type) {
      case "none":
        break;
      case "error":
        o = t.errorIconForeground;
        break;
      case "warning":
        o = t.warningIconForeground;
        break;
      default:
        o = t.infoIconForeground;
        break;
    }
    o && (this.iconElement.style.color = o);
  }
  dispose() {
    super.dispose(), this.modalElement && (this.modalElement.remove(), this.modalElement = void 0), this.focusToReturn && iI(this.focusToReturn, this.container.ownerDocument.body) && (this.focusToReturn.focus(), this.focusToReturn = void 0);
  }
  rearrangeButtons(t, e) {
    const n = t.map((i, r) => ({
      label: i,
      index: r
    }));
    if (t.length < 2) return n;
    if (vr || n_) {
      if (typeof e == "number" && n[e]) {
        const i = n.splice(e, 1)[0];
        n.splice(1, 0, i);
      }
      n.reverse();
    } else if (La && typeof e == "number" && n[e]) {
      const i = n.splice(e, 1)[0];
      n.push(i);
    }
    return n;
  }
};
Ve(), nu(), au(), M_(), xY(), kt(), Coe(), kc(), E(), qn(), pM();
var P9x = ["workbench.action.quit", "workbench.action.reloadWindow", "copy", "cut", "editor.action.selectAll", "editor.action.clipboardCopyAction", "editor.action.clipboardCutAction", "editor.action.clipboardPasteAction"];
function M9x(t, e, n, i = P9x) {
  return {
    keyEventProcessor: r => {
      const s = e.softDispatch(r, n.activeContainer);
      s.kind === 2 && s.commandId && (i.includes(s.commandId) || Md.stop(r, !0));
    },
    buttonStyles: X1t,
    checkboxStyles: vdh,
    inputBoxStyles: gRe,
    dialogStyles: _dh,
    ...t
  };
}
ym();
var Per = class extends sJa {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.logService = t, this.layoutService = e, this.keybindingService = n, this.productService = r, this.clipboardService = s, this.openerService = o, this.aboutSurfaceInfo = a, this.markdownRenderer = i.createInstance(FY, {});
  }
  async prompt(t) {
    this.logService.trace("DialogService#prompt", t.message);
    const e = this.getPromptButtons(t),
      {
        button: n,
        checkboxChecked: i
      } = await this.doShow(t.type, t.message, e, t.detail, t.cancelButton ? e.length - 1 : -1, t.checkbox, void 0, typeof t?.custom == "object" ? t.custom : void 0);
    return this.getPromptResult(t, n, i);
  }
  async confirm(t) {
    this.logService.trace("DialogService#confirm", t.message);
    const e = this.getConfirmationButtons(t),
      {
        button: n,
        checkboxChecked: i
      } = await this.doShow(t.type ?? "question", t.message, e, t.detail, e.length - 1, t.checkbox, void 0, typeof t?.custom == "object" ? t.custom : void 0);
    return {
      confirmed: n === 0,
      checkboxChecked: i
    };
  }
  async input(t) {
    this.logService.trace("DialogService#input", t.message);
    const e = this.getInputButtons(t),
      {
        button: n,
        checkboxChecked: i,
        values: r
      } = await this.doShow(t.type ?? "question", t.message, e, t.detail, e.length - 1, t?.checkbox, t.inputs, typeof t.custom == "object" ? t.custom : void 0);
    return {
      confirmed: n === 0,
      checkboxChecked: i,
      values: r
    };
  }
  async about() {
    const t = r => {
        const s = D(3289, null, this.productService.version || "Unknown", this.productService.commit || "Unknown", this.productService.date ? `${this.productService.date}${r ? " (" + IY(new Date(this.productService.date), !0) + ")" : ""}` : "Unknown", this.aboutSurfaceInfo.layoutLabel, navigator.userAgent);
        return Rl.localMode ? `${s}
${D(3290, null)}` : s;
      },
      e = t(!0),
      n = t(!1),
      {
        button: i
      } = await this.doShow(Wa.Info, this.productService.nameLong, [D(3291, null), D(3292, null)], e, 1);
    i === 0 && this.clipboardService.writeText(n);
  }
  async doShow(t, e, n, i, r, s, o, a) {
    const l = new Pt(),
      c = a ? h => {
        h.classList.add(...(a.classes || [])), a.markdownDetails?.forEach(p => {
          const f = this.markdownRenderer.render(p.markdown, {
            actionHandler: {
              callback: g => (p.dismissOnLinkClick && u.dispose(), oPr(this.openerService, g, p.markdown.isTrusted, !0)),
              disposables: l
            }
          });
          h.appendChild(f.element), f.element.classList.add(...(p.classes || [])), l.add(f);
        });
      } : void 0,
      u = new R9x(this.layoutService.activeContainer, e, n, M9x({
        detail: i,
        cancelId: r,
        type: this.getDialogType(t),
        renderBody: c,
        icon: a?.icon,
        disableCloseAction: a?.disableCloseAction,
        buttonDetails: a?.buttonDetails,
        checkboxLabel: s?.label,
        checkboxChecked: s?.checked,
        inputs: o
      }, this.keybindingService, this.layoutService, Per.ALLOWABLE_COMMANDS));
    l.add(u);
    const d = await u.show();
    return l.dispose(), d;
  }
};
Per.ALLOWABLE_COMMANDS = ["copy", "cut", "editor.action.selectAll", "editor.action.clipboardCopyAction", "editor.action.clipboardCutAction", "editor.action.clipboardPasteAction"], Per = Ae([F(0, Ni), F(1, WI), F(2, Nl), F(3, _n), F(4, _c), F(5, Wf), F(6, oc), F(7, ger)], Per), E(), Lt(), za(), xY(), Ri(), M_(), ds(), ur(), _d(), Xi(), au(), qn(), KVe(), ym(), E();
var iiy = "6.1.0-beta.291";
g$(), E(), Rt(), qn(), pb(), bi(), Ve(), Lt(), vme(), NOi(), Wut();
import { useCallback as Q8e, useEffect as Mer, useLayoutEffect as D9x, useRef as Lio, useState as riy, useSyncExternalStore as N9x } from "./react-runtime/react/esm-index-production.js";
YGs();
import { jsx as Dq, jsxs as SLt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ydu = 380,
  L9x = {
    width: Ydu,
    height: 400
  },
  O9x = 1500,
  siy = 40,
  F9x = "cursor-glass-os-vibrancy-on",
  B9x = 1.25,
  U9x = {
    top: 0,
    height: siy,
    WebkitAppRegion: "drag"
  };
function oiy(t) {
  return Math.ceil(t.scrollHeight);
}
function aiy(t, e, n) {
  const i = e.getComputedStyle(n),
    r = i.backgroundColor,
    s = hs.Format.CSS.parse(r);
  !s || s.isTransparent() || t.updateAboutWindowControls({
    backgroundColor: r,
    symbolColor: i.color
  }).catch(Sr);
}
function j9x(t) {
  const e = Q8e(i => {
      const r = new t.MutationObserver(i);
      return r.observe(t.document.body, {
        attributes: !0,
        attributeFilter: ["class"]
      }), () => r.disconnect();
    }, [t]),
    n = Q8e(() => t.document.body.classList.contains(F9x), [t]);
  return N9x(e, n, n);
}
var lft, Der;
function liy(t) {
  lft === t && (lft = void 0), t.window.closed || t.window.close();
}
function $9x({
  commandService: t,
  isTestingUpdateButton: e,
  lifecycleService: n,
  showUpToDate: i,
  updateState: r,
  updateStateChanges: s
}) {
  const [o, a] = riy(!1),
    l = Q8e(() => {
      a(!1);
    }, []),
    c = dbx(r, {
      isInstalling: o,
      isTestingUpdateButton: e,
      showUpToDate: i
    });
  VQt(s, g => {
    g.type !== "ready" && g.type !== "updating" && a(!1);
  }), Mer(() => {
    if (!o) return;
    const g = n.onShutdownVeto(() => {
        l();
      }),
      _ = n.onBeforeShutdownError(() => {
        l();
      });
    return () => {
      g.dispose(), _.dispose();
    };
  }, [o, n, l]);
  const u = Q8e(() => {
      t.executeCommand("update.checkForUpdate").catch(Sr);
    }, [t]),
    d = Q8e(() => {
      t.executeCommand("update.downloadUpdate").catch(Sr);
    }, [t]),
    h = Q8e(() => {
      t.executeCommand("update.installUpdate").catch(Sr);
    }, [t]),
    p = Q8e(() => {
      o || c.type !== "ready" || (a(!0), new Promise(g => {
        setTimeout(g, GKb);
      }).then(() => t.executeCommand("update.restartToUpdate", "about_dialog")).catch(g => {
        l(), Sr(g);
      }));
    }, [t, c.type, o, l]),
    f = c.action === void 0 ? void 0 : {
      check: u,
      download: d,
      apply: h,
      restart: p
    }[c.action];
  return SLt(Fn, {
    "aria-label": c.label,
    "data-component": "glass-about-dialog-update-button",
    "data-no-update-result": c.noUpdateResult || void 0,
    "data-update-state": c.type,
    disabled: c.disabled,
    onClick: f,
    size: "lg",
    variant: "secondary",
    children: [c.showProgress ? Dq(Ig, {
      "aria-hidden": !0,
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    }) : null, c.label]
  });
}
function ciy({
  clipboardService: t,
  copyAriaLabel: e,
  copyValue: n,
  title: i,
  children: r
}) {
  const [s, o] = riy(!1),
    [a, l] = Yie(O9x),
    c = D(3284, null),
    u = s || a,
    d = Q8e(() => {
      t.writeText(n), l();
    }, [t, n, l]);
  return SLt("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-11twubx glass-l56j7k glass-h8yej3",
    onMouseEnter: () => o(!0),
    onMouseLeave: () => o(!1),
    children: [Dq("div", {
      "aria-hidden": !0,
      className: "glass-2lah0s glass-1a6rlst glass-16bvwqk"
    }), Dq("div", {
      className: "glass-euugli glass-1hx0egp",
      title: i,
      children: r
    }), Dq(co, {
      "aria-label": a ? c : e,
      icon: a ? "check" : "copy",
      onClick: d,
      rootStyle: [uiy.copyButton, u && uiy.copyButtonVisible],
      size: "sm",
      tone: "tertiary",
      variant: "ghost"
    })]
  });
}
function H9x({
  clipboardService: t,
  info: e
}) {
  const n = D(3285, null, e.version);
  return Dq("div", {
    className: "glass-78zum5 glass-dt5ytf glass-euugli glass-87ps6o glass-eaf4i8 glass-h8yej3",
    "data-component": "glass-about-dialog-body",
    children: SLt("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-dt5ytf glass-1oot3zn glass-l56j7k glass-1ghz6dp glass-euugli glass-1717udv glass-2b8uid glass-h8yej3",
      children: [e.appIconSrc ? Dq("div", {
        className: "glass-gm0z5w glass-1pkpdue glass-2lah0s glass-1peatla glass-1ghz6dp glass-1717udv glass-1fu8urw",
        children: Dq("div", {
          className: "glass-1pkpdue glass-5yr21d glass-b3r6kr glass-h8yej3",
          children: Dq("img", {
            alt: "",
            "aria-hidden": !0,
            draggable: !1,
            src: e.appIconSrc,
            className: "glass-1lliihq glass-5yr21d glass-l1xv1r glass-h8yej3",
            style: {
              transform: `scale(${B9x})`
            }
          })
        })
      }) : null, SLt("div", {
        className: "glass-6s0dn4 glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli glass-2b8uid glass-h8yej3",
        children: [Dq(Jt, {
          as: "h2",
          color: "primary",
          size: "3xl",
          weight: "bold",
          children: e.productName
        }), Dq(ciy, {
          clipboardService: t,
          copyAriaLabel: D(3286, null),
          copyValue: e.version,
          title: e.version,
          children: Dq(Jt, {
            as: "p",
            color: "secondary",
            size: "lg",
            children: n
          })
        }), e.date ? Dq(ciy, {
          clipboardService: t,
          copyAriaLabel: D(3287, null),
          copyValue: e.date,
          title: e.date,
          children: Dq(Jt, {
            as: "p",
            color: "tertiary",
            size: "sm",
            children: fEI(e.date)
          })
        }) : null]
      })]
    })
  });
}
function W9x({
  auxiliaryWindow: t,
  clipboardService: e,
  commandService: n,
  info: i,
  lifecycleService: r,
  nativeHostService: s,
  onClose: o,
  onReadyToShow: a,
  uiOverlayService: l,
  updateService: c
}) {
  const u = Lio(null),
    d = Lio(!1),
    h = Lio(0),
    p = j9x(t.window),
    f = Q8e(() => c.state, [c]),
    g = Lp(c.onStateChange, f),
    [_, b, y] = Yie(abx),
    S = Lio(g);
  VQt(c.onStateChange, I => {
    const A = S.current;
    S.current = I, cbx({
      previous: A,
      next: I
    }) ? b() : ubx({
      previous: A,
      next: I
    }) || y();
  }), Mer(() => {
    const I = pEI();
    return () => I.dispose();
  }, []);
  const k = YO(l.isTestingUpdateButton),
    w = Q8e(() => {
      e.writeText(i.copyText), o();
    }, [e, i.copyText, o]),
    T = Q8e(I => {
      const A = oiy(I);
      A <= 0 || A === h.current || (h.current = A, s.fitAboutWindow({
        width: Ydu,
        height: A
      }).then(P => {
        P || (h.current = 0);
      }, P => {
        h.current = 0, Sr(P);
      }));
    }, [s]);
  return Mer(() => {
    const I = t.window,
      A = P => {
        if (P.key === "Escape") {
          P.preventDefault(), o();
          return;
        }
        if (P.key === "Enter" && !P.metaKey && !P.ctrlKey && !P.altKey) {
          if (Vc(P.target) && P.target.closest("button")) return;
          P.preventDefault(), w();
        }
      };
    return I.addEventListener("keydown", A), () => I.removeEventListener("keydown", A);
  }, [t.window, w, o]), D9x(() => {
    const I = u.current,
      A = t.window;
    if (!I || A.closed || d.current) return;
    let P = !1;
    return (async () => {
      const M = oiy(I),
        N = await s.revealAboutWindow(M > 0 ? {
          width: Ydu,
          height: M
        } : void 0);
      if (!(P || A.closed || d.current)) {
        if (!N) {
          o();
          return;
        }
        h.current = M, d.current = !0, aiy(s, A, I), a(), T(I);
      }
    })(), () => {
      P = !0;
    };
  }, [t.window, T, s, o, a]), Mer(() => {
    const I = u.current,
      A = t.window;
    if (!I || A.closed) return;
    const P = new A.ResizeObserver(() => {
      A.closed || !d.current || T(I);
    });
    return P.observe(I), () => P.disconnect();
  }, [t.window, T]), Mer(() => {
    const I = u.current,
      A = t.window;
    if (!I || A.closed) return;
    const P = new A.MutationObserver(() => {
      A.closed || !d.current || aiy(s, A, I);
    });
    for (const M of [A.document.body, t.container]) P.observe(M, {
      attributes: !0,
      attributeFilter: ["class"]
    });
    return () => P.disconnect();
  }, [t.container, t.window, s]), SLt("div", {
    ref: u,
    className: "glass-1ys0zz1 glass-19ig3qt glass-9f619 glass-1wd3ewq glass-78zum5 glass-1acoasx glass-dt5ytf glass-t7dq6l glass-b3r6kr",
    "data-component": "glass-about-dialog-window",
    "data-os-vibrancy": p || void 0,
    children: [Dq("div", {
      className: "glass-10l6tqk glass-3m8u43 glass-u96u03 glass-1n327nk glass-47corl",
      "data-component": "about-dialog-drag-region",
      style: U9x
    }), Dq("div", {
      "aria-hidden": !0,
      className: "glass-2lah0s",
      style: {
        height: siy
      }
    }), SLt("div", {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1qqbgdy glass-z3yncf glass-14x1fni glass-1rkehhm glass-13ly8rp",
      children: [Dq(H9x, {
        clipboardService: e,
        info: i
      }), SLt("div", {
        className: "glass-6s0dn4 glass-78zum5 glass-dt5ytf glass-2lah0s glass-1qqbgdy glass-l56j7k glass-euugli glass-h8yej3",
        children: [SLt("div", {
          className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-ehausa glass-l56j7k",
          children: [Dq($9x, {
            commandService: n,
            isTestingUpdateButton: k,
            lifecycleService: r,
            showUpToDate: _,
            updateState: g,
            updateStateChanges: c.onStateChange
          }), Dq(Fn, {
            kbs: "\u23CE",
            onClick: w,
            size: "lg",
            variant: "primary",
            children: D(3288, null)
          })]
        }), Dq(Jt, {
          as: "div",
          color: "tertiary",
          size: "xs",
          className: "glass-1ghz6dp glass-euugli glass-1717udv glass-2b8uid",
          children: i.copyright
        })]
      })]
    })]
  });
}