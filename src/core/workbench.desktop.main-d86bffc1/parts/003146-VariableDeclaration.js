var _Dt = class extends jx {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(_Dt.ID, e, t, n), this.workspaceService = i, this.extensionWorkbenchService = r, this.extensionManifestPropertiesService = s, this.instantiationService = o, this.workspaceTrustManagementService = a, this.configurationService = c, this.extensionEnablementService = l, this.productService = u, this.keybindingService = h, this.rendering = !1, this.rerenderDisposables = this._register(new We()), this.layoutParticipants = [];
  }
  createEditor(e) {
    this.rootElement = Ze(e, ze(".workspace-trust-editor", {
      tabindex: "0"
    })), this.createHeaderElement(this.rootElement);
    const t = ze(".workspace-trust-editor-body");
    this.bodyScrollBar = this._register(new JO(t, {
      horizontal: u1.Hidden,
      vertical: u1.Auto
    })), Ze(this.rootElement, this.bodyScrollBar.getDomNode()), this.createAffectedFeaturesElement(t), this.createConfigurationElement(t), this.rootElement.style.setProperty("--workspace-trust-selected-color", Ps(pee)), this.rootElement.style.setProperty("--workspace-trust-unselected-color", Ps(nBt)), this.rootElement.style.setProperty("--workspace-trust-check-color", Ps(RTr)), this.rootElement.style.setProperty("--workspace-trust-x-color", Ps(sse)), this._register(Yt(this.rootElement, On.KEY_DOWN, n => {
      const i = new Cu(n);
      if (i.equals(ve.UpArrow) || i.equals(ve.DownArrow)) {
        const r = [this.headerContainer, this.trustedContainer, this.untrustedContainer, this.configurationContainer];
        let o = r.findIndex(a => SM(a));
        i.equals(ve.DownArrow) ? o++ : i.equals(ve.UpArrow) && (o = Math.max(0, o), o--), o += r.length, o %= r.length, r[o].focus();
      } else i.equals(ve.Escape) ? this.rootElement.focus() : i.equals(Me.CtrlCmd | ve.Enter) ? this.workspaceTrustManagementService.canSetWorkspaceTrust() && this.workspaceTrustManagementService.setWorkspaceTrust(!this.workspaceTrustManagementService.isWorkspaceTrusted()) : i.equals(Me.CtrlCmd | Me.Shift | ve.Enter) && this.workspaceTrustManagementService.canSetParentFolderTrust() && this.workspaceTrustManagementService.setParentFolderTrust(!0);
    }));
  }
  focus() {
    super.focus(), this.rootElement.focus();
  }
  async setInput(e, t, n, i) {
    await super.setInput(e, t, n, i), !i.isCancellationRequested && (await this.workspaceTrustManagementService.workspaceTrustInitialized, this.registerListeners(), await this.render());
  }
  registerListeners() {
    this._register(this.extensionWorkbenchService.onChange(() => this.render())), this._register(this.configurationService.onDidChangeRestrictedSettings(() => this.render())), this._register(this.workspaceTrustManagementService.onDidChangeTrust(() => this.render())), this._register(this.workspaceTrustManagementService.onDidChangeTrustedFolders(() => this.render()));
  }
  getHeaderContainerClass(e) {
    return e ? "workspace-trust-header workspace-trust-trusted" : "workspace-trust-header workspace-trust-untrusted";
  }
  getHeaderTitleText(e) {
    if (e) {
      if (this.workspaceTrustManagementService.isWorkspaceTrustForced()) return k(11847, null);
      switch (this.workspaceService.getWorkbenchState()) {
        case 1:
          return k(11848, null);
        case 2:
          return k(11849, null);
        case 3:
          return k(11850, null);
      }
    }
    return k(11851, null);
  }
  getHeaderTitleIconClassNames(e) {
    return Ft.asClassNameArray(z8m);
  }
  getFeaturesHeaderText(e) {
    let t = "",
      n = "";
    switch (this.workspaceService.getWorkbenchState()) {
      case 1:
        {
          t = k(e ? 11852 : 11853, null), n = k(e ? 11854 : 11855, null);
          break;
        }
      case 2:
        {
          t = k(e ? 11856 : 11857, null), n = k(e ? 11858 : 11859, null);
          break;
        }
      case 3:
        {
          t = k(e ? 11860 : 11861, null), n = k(e ? 11862 : 11863, null);
          break;
        }
    }
    return [t, n];
  }
  async render() {
    if (this.rendering) return;
    this.rendering = !0, this.rerenderDisposables.clear();
    const e = this.workspaceTrustManagementService.isWorkspaceTrusted();
    this.rootElement.classList.toggle("trusted", e), this.rootElement.classList.toggle("untrusted", !e), this.headerTitleText.innerText = this.getHeaderTitleText(e), this.headerTitleIcon.className = "workspace-trust-title-icon", this.headerTitleIcon.classList.add(...this.getHeaderTitleIconClassNames(e)), this.headerDescription.innerText = "";
    const t = Ze(this.headerDescription, ze("div"));
    t.innerText = e ? k(11864, null) : k(11865, null, this.productService.nameShort);
    const n = Ze(this.headerDescription, ze("div")),
      i = k(11866, null, "command:workbench.trust.configure");
    for (const a of DIe(i).nodes) typeof a == "string" ? Ze(n, document.createTextNode(a)) : this.rerenderDisposables.add(this.instantiationService.createInstance(Bae, n, {
      ...a,
      tabIndex: -1
    }, {}));
    this.headerContainer.className = this.getHeaderContainerClass(e), this.rootElement.setAttribute("aria-label", `${k(11867, null)}:  ${this.headerContainer.innerText}`);
    const r = this.configurationService.restrictedSettings,
      s = yn.as(gu.Configuration),
      o = r.default.filter(a => {
        const c = s.getConfigurationProperties()[a];
        if (c.scope && (NIe.includes(c.scope) || c.scope === 2)) return !1;
        if (c.deprecationMessage || c.markdownDeprecationMessage) {
          if (r.workspace?.includes(a)) return !0;
          if (r.workspaceFolder) {
            for (const l of r.workspaceFolder.values()) if (l.includes(a)) return !0;
          }
          return !1;
        }
        return !0;
      }).length;
    this.renderAffectedFeatures(o, this.getExtensionCount()), this.workspaceTrustedUrisTable.updateTable(), this.bodyScrollBar.getDomNode().style.height = `calc(100% - ${this.headerContainer.clientHeight}px)`, this.bodyScrollBar.scanDomNode(), this.rendering = !1;
  }
  getExtensionCount() {
    const e = new Set(),
      t = GVt(this.workspaceService.getWorkspace()),
      n = this.extensionWorkbenchService.local.filter(i => i.local).map(i => i.local);
    for (const i of n) {
      const r = this.extensionEnablementService.getEnablementState(i);
      if (r !== 11 && r !== 12 && r !== 0 && r !== 8 || t && this.extensionManifestPropertiesService.getExtensionVirtualWorkspaceSupportType(i.manifest) === !1) continue;
      if (this.extensionManifestPropertiesService.getExtensionUntrustedWorkspaceSupportType(i.manifest) !== !0) {
        e.add(i.identifier.id);
        continue;
      }
      Vtr(n, i).some(o => this.extensionManifestPropertiesService.getExtensionUntrustedWorkspaceSupportType(o.manifest) === !1) && e.add(i.identifier.id);
    }
    return e.size;
  }
  createHeaderElement(e) {
    this.headerContainer = Ze(e, ze(".workspace-trust-header", {
      tabIndex: "0"
    })), this.headerTitleContainer = Ze(this.headerContainer, ze(".workspace-trust-title")), this.headerTitleIcon = Ze(this.headerTitleContainer, ze(".workspace-trust-title-icon")), this.headerTitleText = Ze(this.headerTitleContainer, ze(".workspace-trust-title-text")), this.headerDescription = Ze(this.headerContainer, ze(".workspace-trust-description"));
  }
  createConfigurationElement(e) {
    this.configurationContainer = Ze(e, ze(".workspace-trust-settings", {
      tabIndex: "0"
    }));
    const t = Ze(this.configurationContainer, ze(".workspace-trusted-folders-title"));
    t.innerText = k(11868, null), this.workspaceTrustedUrisTable = this._register(this.instantiationService.createInstance(fOa, this.configurationContainer));
  }
  createAffectedFeaturesElement(e) {
    this.affectedFeaturesContainer = Ze(e, ze(".workspace-trust-features")), this.trustedContainer = Ze(this.affectedFeaturesContainer, ze(".workspace-trust-limitations.trusted", {
      tabIndex: "0"
    })), this.untrustedContainer = Ze(this.affectedFeaturesContainer, ze(".workspace-trust-limitations.untrusted", {
      tabIndex: "0"
    }));
  }
  async renderAffectedFeatures(e, t) {
    Hd(this.trustedContainer), Hd(this.untrustedContainer);
    const [n, i] = this.getFeaturesHeaderText(!0);
    this.renderLimitationsHeaderElement(this.trustedContainer, n, i);
    const r = this.workspaceService.getWorkbenchState() === 1 ? [k(11869, null), k(11870, null), k(11871, null)] : [k(11872, null), k(11873, null), k(11874, null), k(11875, null)];
    this.renderLimitationsListElement(this.trustedContainer, r, Ft.asClassNameArray(tVk));
    const [s, o] = this.getFeaturesHeaderText(!1);
    this.renderLimitationsHeaderElement(this.untrustedContainer, s, o);
    const a = this.workspaceService.getWorkbenchState() === 1 ? [k(11876, null), k(11877, null), bOa(k(11878, null, t, `command:${sxt}`))] : [k(11879, null), k(11880, null), bOa(e ? k(11881, null, e, "command:settings.filterUntrusted") : k(11882, null)), bOa(k(11883, null, t, `command:${sxt}`))];
    this.renderLimitationsListElement(this.untrustedContainer, a, Ft.asClassNameArray(nVk)), this.workspaceTrustManagementService.isWorkspaceTrusted() ? this.workspaceTrustManagementService.canSetWorkspaceTrust() ? this.addDontTrustButtonToElement(this.untrustedContainer) : this.addTrustedTextToElement(this.untrustedContainer) : this.workspaceTrustManagementService.canSetWorkspaceTrust() && this.addTrustButtonToElement(this.trustedContainer);
  }
  createButtonRow(e, t, n) {
    const i = Ze(e, ze(".workspace-trust-buttons-row")),
      r = Ze(i, ze(".workspace-trust-buttons")),
      s = this.rerenderDisposables.add(new EIt(r));
    for (const {
      action: o,
      keybinding: a
    } of t) {
      const c = s.addButtonWithDescription(RI);
      c.label = o.label, c.enabled = n !== void 0 ? n : o.enabled, c.description = a.getLabel(), c.element.ariaLabel = o.label + ", " + k(11884, null, a.getAriaLabel()), this.rerenderDisposables.add(c.onDidClick(l => {
        l && Xc.stop(l, !0), o.run();
      }));
    }
  }
  addTrustButtonToElement(e) {
    const n = [{
      action: this.rerenderDisposables.add(new dr("workspace.trust.button.action.grant", k(11885, null), void 0, !0, async () => {
        await this.workspaceTrustManagementService.setWorkspaceTrust(!0);
      })),
      keybinding: this.keybindingService.resolveUserBinding(Di ? "Cmd+Enter" : "Ctrl+Enter")[0]
    }];
    if (this.workspaceTrustManagementService.canSetParentFolderTrust()) {
      const i = fS(this.workspaceService.getWorkspace()),
        r = _o(fl(i.uri)),
        s = Ze(e, ze(".trust-message-box"));
      s.innerText = k(11886, null, r);
      const o = this.rerenderDisposables.add(new dr("workspace.trust.button.action.grantParent", k(11887, null), void 0, !0, async () => {
        await this.workspaceTrustManagementService.setParentFolderTrust(!0);
      }));
      n.push({
        action: o,
        keybinding: this.keybindingService.resolveUserBinding(Di ? "Cmd+Shift+Enter" : "Ctrl+Shift+Enter")[0]
      });
    }
    this.createButtonRow(e, n);
  }
  addDontTrustButtonToElement(e) {
    this.createButtonRow(e, [{
      action: this.rerenderDisposables.add(new dr("workspace.trust.button.action.deny", k(11888, null), void 0, !0, async () => {
        await this.workspaceTrustManagementService.setWorkspaceTrust(!1);
      })),
      keybinding: this.keybindingService.resolveUserBinding(Di ? "Cmd+Enter" : "Ctrl+Enter")[0]
    }]);
  }
  addTrustedTextToElement(e) {
    if (this.workspaceService.getWorkbenchState() === 1) return;
    const t = Ze(e, ze(".workspace-trust-untrusted-description"));
    this.workspaceTrustManagementService.isWorkspaceTrustForced() ? t.innerText = k(11891, null) : t.innerText = this.workspaceService.getWorkbenchState() === 3 ? k(11889, null) : k(11890, null);
  }
  renderLimitationsHeaderElement(e, t, n) {
    const i = Ze(e, ze(".workspace-trust-limitations-header")),
      r = Ze(i, ze(".workspace-trust-limitations-title")),
      s = Ze(r, ze(".workspace-trust-limitations-title-text")),
      o = Ze(i, ze(".workspace-trust-limitations-subtitle"));
    s.innerText = t, o.innerText = n;
  }
  renderLimitationsListElement(e, t, n) {
    const i = Ze(e, ze(".workspace-trust-limitations-list-container")),
      r = Ze(i, ze("ul"));
    for (const s of t) {
      const o = Ze(r, ze("li")),
        a = Ze(o, ze(".list-item-icon")),
        c = Ze(o, ze(".list-item-text"));
      a.classList.add(...n);
      const l = DIe(s);
      for (const u of l.nodes) typeof u == "string" ? Ze(c, document.createTextNode(u)) : this.rerenderDisposables.add(this.instantiationService.createInstance(Bae, c, {
        ...u,
        tabIndex: -1
      }, {}));
    }
  }
  layout(e) {
    this.isVisible() && (this.workspaceTrustedUrisTable.layout(), this.layoutParticipants.forEach(t => {
      t.layout();
    }), this.bodyScrollBar.scanDomNode());
  }
};
_Dt.ID = "workbench.editor.workspaceTrust", re([FU(100)], _Dt.prototype, "render", null), _Dt = re([C(1, Gr), C(2, _n), C(3, ei), C(4, mh), C(5, N4), C(6, wt), C(7, oE), C(8, Une), C(9, qk), C(10, Ko), C(11, Yr)], _Dt);
function bOa(e) {
  const t = /(.*)\[(.+)\]\s*\((.+)\)(.*)/;
  return e.replace(t, "$1[$2]($3)$4");
}
var K8m = "workbench.banner.restrictedMode",
  Y8m = "workbench.banner.restrictedMode.dismissed",
  dei = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.dialogService = e, this.commandService = t, this.workspaceContextService = n, this.workspaceTrustManagementService = i, this.workspaceTrustRequestService = r, this.registerListeners();
    }
    get useWorkspaceLanguage() {
      return !hp(fS(this.workspaceContextService.getWorkspace()));
    }
    registerListeners() {
      this._register(this.workspaceTrustRequestService.onDidInitiateOpenFilesTrustRequest(async () => {
        await this.workspaceTrustManagementService.workspaceResolved;
        const e = [this.workspaceContextService.getWorkbenchState() !== 1 ? k(11770, null) : k(11771, null), k(11772, null)];
        await this.dialogService.prompt({
          type: _i.Info,
          message: this.workspaceContextService.getWorkbenchState() !== 1 ? k(11773, null) : k(11774, null),
          buttons: [{
            label: k(11775, null),
            run: ({
              checkboxChecked: t
            }) => this.workspaceTrustRequestService.completeOpenFilesTrustRequest(1, !!t)
          }, {
            label: k(11776, null),
            run: ({
              checkboxChecked: t
            }) => this.workspaceTrustRequestService.completeOpenFilesTrustRequest(2, !!t)
          }],
          cancelButton: {
            run: () => this.workspaceTrustRequestService.completeOpenFilesTrustRequest(3)
          },
          checkbox: {
            label: k(11777, null),
            checked: !1
          },
          custom: {
            icon: Oe.shield,
            markdownDetails: e.map(t => ({
              markdown: new Lc(t)
            }))
          }
        });
      })), this._register(this.workspaceTrustRequestService.onDidInitiateWorkspaceTrustRequest(async e => {
        await this.workspaceTrustManagementService.workspaceResolved;
        const t = this.useWorkspaceLanguage ? k(11778, null) : k(11779, null),
          n = k(11780, null),
          i = e?.message ?? n,
          r = e?.buttons ?? [{
            label: this.useWorkspaceLanguage ? k(11781, null) : k(11782, null),
            type: "ContinueWithTrust"
          }, {
            label: k(11783, null),
            type: "Manage"
          }];
        r.some(o => o.type === "Cancel") || r.push({
          label: k(11784, null),
          type: "Cancel"
        });
        const {
          result: s
        } = await this.dialogService.prompt({
          type: _i.Info,
          message: t,
          custom: {
            icon: Oe.shield,
            markdownDetails: [{
              markdown: new Lc(i)
            }, {
              markdown: new Lc(k(11785, null))
            }]
          },
          buttons: r.filter(o => o.type !== "Cancel").map(o => ({
            label: o.label,
            run: () => o.type
          })),
          cancelButton: (() => {
            const o = r.find(a => a.type === "Cancel");
            if (o) return {
              label: o.label,
              run: () => o.type
            };
          })()
        });
        switch (s) {
          case "ContinueWithTrust":
            await this.workspaceTrustRequestService.completeWorkspaceTrustRequest(!0);
            break;
          case "ContinueWithoutTrust":
            await this.workspaceTrustRequestService.completeWorkspaceTrustRequest(void 0);
            break;
          case "Manage":
            this.workspaceTrustRequestService.cancelWorkspaceTrustRequest(), await this.commandService.executeCommand(Hct);
            break;
          case "Cancel":
            this.workspaceTrustRequestService.cancelWorkspaceTrustRequest();
            break;
        }
      }));
    }
  };
dei.ID = "workbench.contrib.workspaceTrustRequestHandler", dei = re([C(0, Mc), C(1, Wn), C(2, ei), C(3, oE), C(4, cz)], dei);
var yOa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this.dialogService = e, this.workspaceContextService = t, this.workspaceTrustEnablementService = n, this.workspaceTrustManagementService = i, this.configurationService = r, this.statusbarService = s, this.storageService = o, this.workspaceTrustRequestService = a, this.bannerService = c, this.labelService = l, this.hostService = u, this.productService = h, this.environmentService = p, this.fileService = g, this.entryId = "status.workspaceTrust", this.statusbarEntryAccessor = this._register(new on()), (async () => {
      if (await this.workspaceTrustManagementService.workspaceTrustInitialized, this.workspaceTrustEnablementService.isWorkspaceTrustEnabled()) if (this.registerListeners(), this.updateStatusbarEntry(this.workspaceTrustManagementService.isWorkspaceTrusted()), this.hostService.hasFocus) this.showModalOnStart();else {
        const f = this.hostService.onDidChangeFocus(v => {
          v && (f.dispose(), this.showModalOnStart());
        });
      }
    })();
  }
  registerListeners() {
    this._register(this.workspaceContextService.onWillChangeWorkspaceFolders(e => {
      if (e.fromCache || !this.workspaceTrustEnablementService.isWorkspaceTrustEnabled()) return;
      const t = async n => {
        if (this.workspaceTrustManagementService.isWorkspaceTrusted() && (n.changes.added.length || n.changes.changed.length)) {
          const r = await Promise.all(n.changes.added.map(s => this.workspaceTrustManagementService.getUriTrustInfo(s.uri)));
          if (!r.map(s => s.trusted).every(s => s)) {
            const {
              confirmed: s
            } = await this.dialogService.confirm({
              type: _i.Info,
              message: k(11786, null),
              detail: k(11787, null),
              cancelButton: k(11788, null),
              custom: {
                icon: Oe.shield
              }
            });
            await this.workspaceTrustManagementService.setUrisTrust(r.map(o => o.uri), s);
          }
        }
      };
      return e.join(t(e));
    })), this._register(this.workspaceTrustManagementService.onDidChangeTrust(e => {
      this.updateWorkbenchIndicators(e);
    })), this._register(this.workspaceTrustRequestService.onDidInitiateWorkspaceTrustRequestOnStartup(async () => {
      const e = await this.isAiGeneratedWorkspace(),
        t = this.useWorkspaceLanguage ? k(11789, null) : k(11790, null);
      let n;
      const i = fS(this.workspaceContextService.getWorkspace()),
        r = hp(i),
        s = fee(i);
      if (!e && this.workspaceTrustManagementService.canSetParentFolderTrust()) {
        const o = _o(fl(i.uri));
        n = k(11791, null, o);
      }
      this.doShowModal(t, {
        label: k(11792, null),
        sublabel: k(r ? 11793 : 11794, null)
      }, {
        label: k(11795, null),
        sublabel: k(r ? 11796 : 11797, null)
      }, [r ? k(11799, null, this.productService.nameShort) : k(11798, null, this.productService.nameShort), k(11800, null), s ? "" : `\`${this.labelService.getWorkspaceLabel(i, {
        verbose: 2
      })}\``], n);
    }));
  }
  updateWorkbenchIndicators(e) {
    const t = this.getBannerItem(!e);
    this.updateStatusbarEntry(e), t && (e ? this.bannerService.hide(K8m) : this.bannerService.show(t));
  }
  async doShowModal(e, t, n, i, r) {
    await this.dialogService.prompt({
      type: _i.Info,
      message: e,
      checkbox: r ? {
        label: r
      } : void 0,
      buttons: [{
        label: t.label,
        run: async ({
          checkboxChecked: s
        }) => {
          s ? await this.workspaceTrustManagementService.setParentFolderTrust(!0) : await this.workspaceTrustRequestService.completeWorkspaceTrustRequest(!0);
        }
      }, {
        label: n.label,
        run: () => {
          this.updateWorkbenchIndicators(!1), this.workspaceTrustRequestService.cancelWorkspaceTrustRequest();
        }
      }],
      custom: {
        buttonDetails: [t.sublabel, n.sublabel],
        disableCloseAction: !0,
        icon: Oe.shield,
        markdownDetails: i.map(s => ({
          markdown: new Lc(s)
        }))
      }
    }), this.storageService.store(s3p, !0, 1, 1);
  }
  async showModalOnStart() {
    if (this.workspaceTrustManagementService.isWorkspaceTrusted()) {
      this.updateWorkbenchIndicators(!0);
      return;
    }
    if (this.workspaceTrustManagementService.canSetWorkspaceTrust()) {
      if (GVt(this.workspaceContextService.getWorkspace())) {
        this.updateWorkbenchIndicators(!1);
        return;
      }
      if (this.workspaceContextService.getWorkbenchState() === 1) {
        this.updateWorkbenchIndicators(!1);
        return;
      }
      if (this.startupPromptSetting === "never") {
        this.updateWorkbenchIndicators(!1);
        return;
      }
      if (this.startupPromptSetting === "once" && this.storageService.getBoolean(s3p, 1, !1)) {
        this.updateWorkbenchIndicators(!1);
        return;
      }
      this.workspaceTrustRequestService.requestWorkspaceTrustOnStartup();
    }
  }
  get startupPromptSetting() {
    return this.configurationService.getValue(n3p);
  }
  get useWorkspaceLanguage() {
    return !hp(fS(this.workspaceContextService.getWorkspace()));
  }
  async isAiGeneratedWorkspace() {
    const e = Ae.joinPath(this.environmentService.workspaceStorageHome, "aiGeneratedWorkspaces.json");
    return await this.fileService.exists(e).then(async t => {
      if (t) try {
        const n = await this.fileService.readFile(e);
        if (JSON.parse(n.value.toString()).indexOf(this.workspaceContextService.getWorkspace().folders[0].uri.toString()) > -1) return !0;
      } catch {}
      return !1;
    });
  }
  getBannerItem(e) {
    const t = this.storageService.getBoolean(Y8m, 1, !1);
    if (this.bannerSetting === "never" || this.bannerSetting === "untilDismissed" && t) return;
    const n = [{
      label: k(11801, null),
      href: "command:" + Hct
    }, {
      label: k(11802, null),
      href: "https://aka.ms/vscode-workspace-trust"
    }];
    return {
      id: K8m,
      icon: z8m,
      ariaLabel: this.getBannerItemAriaLabels(),
      message: this.getBannerItemMessages(),
      actions: n,
      onClose: () => {
        e && this.storageService.store(Y8m, !0, 1, 1);
      }
    };
  }
  getBannerItemAriaLabels() {
    switch (this.workspaceContextService.getWorkbenchState()) {
      case 1:
        return k(11803, null);
      case 2:
        return k(11804, null);
      case 3:
        return k(11805, null);
    }
  }
  getBannerItemMessages() {
    switch (this.workspaceContextService.getWorkbenchState()) {
      case 1:
        return k(11806, null);
      case 2:
        return k(11807, null);
      case 3:
        return k(11808, null);
    }
  }
  get bannerSetting() {
    return this.configurationService.getValue(i3p);
  }
  getRestrictedModeStatusbarEntry() {
    let e = "",
      t;
    switch (this.workspaceContextService.getWorkbenchState()) {
      case 1:
        {
          e = k(11809, null), t = {
            value: k(11810, null, `command:${sxt}`, `command:${Hct}`),
            isTrusted: !0,
            supportThemeIcons: !0
          };
          break;
        }
      case 2:
        {
          e = k(11811, null), t = {
            value: k(11812, null, `command:${sxt}`, `command:${Hct}`),
            isTrusted: !0,
            supportThemeIcons: !0
          };
          break;
        }
      case 3:
        {
          e = k(11813, null), t = {
            value: k(11814, null, `command:${sxt}`, `command:${Hct}`),
            isTrusted: !0,
            supportThemeIcons: !0
          };
          break;
        }
    }
    return {
      name: k(11815, null),
      text: `$(shield) ${k(11816, null)}`,
      ariaLabel: e,
      tooltip: t,
      command: Hct,
      kind: "prominent"
    };
  }
  updateStatusbarEntry(e) {
    if (e && this.statusbarEntryAccessor.value) {
      this.statusbarEntryAccessor.clear();
      return;
    }
    if (!e && !this.statusbarEntryAccessor.value) {
      const t = this.getRestrictedModeStatusbarEntry();
      this.statusbarEntryAccessor.value = this.statusbarService.addEntry(t, this.entryId, 0, {
        location: {
          id: "status.host",
          priority: Number.POSITIVE_INFINITY
        },
        alignment: 1
      });
    }
  }
};
yOa = re([C(0, Mc), C(1, ei), C(2, wit), C(3, oE), C(4, qt), C(5, CS), C(6, _n), C(7, cz), C(8, Uat), C(9, pc), C(10, ec), C(11, Ko), C(12, rv), C(13, Mi)], yOa), ls(dei.ID, dei, ds.BlockRestore), ls("workbench.contrib.workspaceTrustUXHandler", yOa, ds.AfterRestored);
var SOa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.statusbarService = e, this.workspaceContextService = t, this.labelService = n, this.scmService = i, this.entryId = "status.workspaceName", this.statusbarEntryAccessor = this._register(new on()), this.updateStatusbarEntry(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.workspaceContextService.onDidChangeWorkspaceName(() => {
      this.updateStatusbarEntry();
    })), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
      this.updateStatusbarEntry();
    })), this._register(this.scmService.onDidAddRepository(() => {
      this.updateStatusbarEntry();
    })), this._register(this.scmService.onDidRemoveRepository(() => {
      this.updateStatusbarEntry();
    })), this._register(this.scmService.onDidUpdateRepository(() => {
      this.updateStatusbarEntry();
    })), this._register(this.labelService.onDidChangeFormatters(() => {
      this.updateStatusbarEntry();
    }));
  }
  getWorkspaceName() {
    const e = this.workspaceContextService.getWorkspace();
    if (e.folders.length > 0) {
      const t = e.folders[0],
        n = this.scmService.getRepository(t.uri);
      if (n && n.provider.rootUri) {
        const i = this.workspaceContextService.getWorkspaceFolder(n.provider.rootUri);
        return i?.uri.toString() === n.provider.rootUri.toString() ? i.name : _o(n.provider.rootUri);
      }
    }
    return this.labelService.getWorkspaceLabel(e, {
      verbose: 0
    });
  }
  updateStatusbarEntry() {
    const e = this.getWorkspaceName();
    if (!e) {
      this.statusbarEntryAccessor.value && this.statusbarEntryAccessor.clear();
      return;
    }
    const t = {
      name: k(11817, null),
      text: e,
      ariaLabel: k(11818, null, e),
      tooltip: k(11819, null, e)
    };
    this.statusbarEntryAccessor.value ? this.statusbarEntryAccessor.value.update(t) : this.statusbarEntryAccessor.value = this.statusbarService.addEntry(t, this.entryId, 0, 50);
  }
};
SOa = re([C(0, CS), C(1, ei), C(2, pc), C(3, H0)], SOa), yn.as(Mu.Workbench).registerWorkbenchContribution(SOa, 3);
var oVk = class {
  canSerialize(e) {
    return !0;
  }
  serialize(e) {
    return "";
  }
  deserialize(e) {
    return e.createInstance(JRr);
  }
};
yn.as(Bh.EditorFactory).registerEditorSerializer(JRr.ID, oVk), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(_Dt, _Dt.ID, k(11820, null)), [new uc(JRr)]), I(), ut(), pr(), ms(), di(), we(), Wi(), tr(), Ui(), Ul(), tc(), Vn(), Hhe(), ni(), Id(), dn(), UA();
var kOa = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.contextService = e, this.notificationService = t, this.fileService = n, this.quickInputService = i, this.hostService = r, this.storageService = s, this.findWorkspaces();
  }
  async findWorkspaces() {
    const e = this.contextService.getWorkspace().folders[0];
    if (!e || this.contextService.getWorkbenchState() !== 2 || GVt(this.contextService.getWorkspace())) return;
    const t = (await this.fileService.resolve(e.uri)).children?.map(n => n.name);
    if (Array.isArray(t)) {
      const n = t.filter(mBt);
      n.length > 0 && this.doHandleWorkspaceFiles(e.uri, n);
    }
  }
  doHandleWorkspaceFiles(e, t) {
    const n = {
      id: "workspaces.dontPromptToOpen",
      scope: mue.WORKSPACE,
      isSecondary: !0
    };
    if (t.length === 1) {
      const i = t[0];
      this.notificationService.prompt(_i.Info, k(11894, null, i, "https://go.microsoft.com/fwlink/?linkid=2025315"), [{
        label: k(11895, null),
        run: () => this.hostService.openWindow([{
          workspaceUri: Zr(e, i)
        }])
      }], {
        neverShowAgain: n,
        priority: this.storageService.isNew(1) ? void 0 : Cy.SILENT
      });
    } else t.length > 1 && this.notificationService.prompt(_i.Info, k(11896, null, "https://go.microsoft.com/fwlink/?linkid=2025315"), [{
      label: k(11897, null),
      run: () => {
        this.quickInputService.pick(t.map(i => ({
          label: i
        })), {
          placeHolder: k(11898, null)
        }).then(i => {
          i && this.hostService.openWindow([{
            workspaceUri: Zr(e, i.label)
          }]);
        });
      }
    }], {
      neverShowAgain: n,
      priority: this.storageService.isNew(1) ? void 0 : Cy.SILENT
    });
  }
};
kOa = re([C(0, ei), C(1, pi), C(2, Mi), C(3, Vs), C(4, ec), C(5, _n)], kOa), yn.as(Mu.Workbench).registerWorkbenchContribution(kOa, 4), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.openWorkspaceFromEditor",
      title: De(11900, "Open Workspace"),
      f1: !1,
      menu: {
        id: Le.EditorContent,
        when: he.and(Ru.Extension.isEqualTo(ove), Uv.isEqualTo(MEt), PBo.toNegated())
      }
    });
  }
  async run(e, t) {
    const n = e.get(ec),
      i = e.get(ei),
      r = e.get(pi);
    if (i.getWorkbenchState() === 3) {
      const s = i.getWorkspace().configuration;
      if (s && xc(s, t)) {
        r.info(k(11899, null));
        return;
      }
    }
    return n.openWindow([{
      workspaceUri: t
    }]);
  }
}), I(), dn(), ms(), ni(), I(), I(), we(), ut(), tc();
var wOa = class extends Ee {
  constructor(e, t) {
    super(), this._table = e, this._quickInputService = t;
  }
  async show() {
    const e = [];
    this._table.getColumnLabels().forEach((r, s) => {
      r && e.push({
        label: r,
        index: s
      });
    });
    const t = await this._quickInputService.pick(e, {
      placeHolder: k(7472, null)
    });
    if (!t) return;
    const n = await this._quickInputService.input({
        placeHolder: k(7473, null),
        prompt: k(7474, null, t.label),
        validateInput: r => this._validateColumnResizeValue(r)
      }),
      i = n ? Number.parseInt(n) : void 0;
    i && this._table.resizeColumn(t.index, i);
  }
  async _validateColumnResizeValue(e) {
    const t = Number.parseInt(e);
    return e && !Number.isInteger(t) ? k(7475, null) : t < 0 || t > 100 ? k(7476, null) : null;
  }
};
wOa = re([C(1, Vs)], wOa), ips(), nt(), Em(), ni(), ut();
var aVk = class extends vt {
    constructor() {
      super({
        id: "list.resizeColumn",
        title: {
          value: k(7470, null),
          original: "Resize Column"
        },
        category: {
          value: k(7471, null),
          original: "List"
        },
        precondition: QC,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(fu),
        n = e.get(wt),
        i = t.lastFocusedList;
      i instanceof NXe && (await n.createInstance(wOa, i).show());
    }
  },
  hei = class {
    constructor(e) {
      e.createKey("listSupportsTypeNavigation", !0), e.createKey("listSupportsKeyboardNavigation", !0);
    }
  };
hei.ID = "workbench.contrib.listContext", hei = re([C(0, Tn)], hei), ls(hei.ID, hei, ds.BlockStartup), Ye(aVk), I(), QT(), ni(), Mn(), ms(), I(), we(), Ya(), QT();
var COa = class extends Ee {
  constructor(e, t) {
    super(), this.accessibilitySignalService = t;
    const n = Yp(this, t.onSoundEnabledChanged(Of.onDebugBreak), () => t.isSoundEnabled(Of.onDebugBreak));
    this._register(aw((i, r) => {
      if (!n.read(i)) return;
      const s = new Map();
      r.add(en(() => {
        s.forEach(o => o.dispose()), s.clear();
      })), r.add(e.onDidNewSession(o => s.set(o, this.handleSession(o)))), r.add(e.onDidEndSession(({
        session: o
      }) => {
        s.get(o)?.dispose(), s.delete(o);
      })), e.getModel().getSessions().forEach(o => s.set(o, this.handleSession(o)));
    }));
  }
  handleSession(e) {
    return e.onDidChangeState(t => {
      const n = e.getStoppedDetails();
      n && n.reason === "breakpoint" && this.accessibilitySignalService.playSignal(Of.onDebugBreak);
    });
  }
};
COa = re([C(0, nu), C(1, P0)], COa), I(), Si(), Ar(), ut(), Hp(), ni(), QT(), Sn(), tc(), QS(), we();
var X8m = class Ung extends vt {
  constructor() {
    super({
      id: Ung.ID,
      title: De(4721, "Help: List Signal Sounds"),
      f1: !0,
      metadata: {
        description: k(4714, null)
      }
    });
  }
  async run(t) {
    const n = t.get(P0),
      i = t.get(Vs),
      r = t.get(qt),
      s = t.get(Cm),
      o = t.get(sg),
      a = [Of.save, Of.format],
      c = Of.allAccessibilitySignals.map((h, p) => ({
        label: a.includes(h) ? `${h.name} (${r.getValue(h.settingsKey + ".sound")})` : h.name,
        signal: h,
        buttons: a.includes(h) ? [{
          iconClass: Ft.asClassName(Oe.settingsGear),
          tooltip: k(4715, null),
          alwaysVisible: !0
        }] : []
      })).sort((h, p) => h.label.localeCompare(p.label)),
      l = new We(),
      u = l.add(i.createQuickPick());
    u.items = c, u.selectedItems = c.filter(h => n.isSoundEnabled(h.signal) || a.includes(h.signal) && r.getValue(h.signal.settingsKey + ".sound") !== "never"), l.add(u.onDidAccept(() => {
      const h = u.selectedItems.map(g => g.signal),
        p = u.items.map(g => g.signal).filter(g => !h.includes(g));
      for (const g of h) {
        let {
          sound: f,
          announcement: v
        } = r.getValue(g.settingsKey);
        f = a.includes(g) ? "userGesture" : s.isScreenReaderOptimized() ? "auto" : "on", v ? r.updateValue(g.settingsKey, {
          sound: f,
          announcement: v
        }) : r.updateValue(g.settingsKey, {
          sound: f
        });
      }
      for (const g of p) {
        const f = r.getValue(g.settingsKey + ".announcement"),
          v = Z8m(a.includes(g), s.isScreenReaderOptimized()),
          b = f ? {
            sound: v,
            announcement: f
          } : {
            sound: v
          };
        r.updateValue(g.settingsKey, b);
      }
      u.hide();
    })), l.add(u.onDidTriggerItemButton(h => {
      o.openUserSettings({
        jsonEditor: !0,
        revealSetting: {
          key: h.item.signal.settingsKey,
          edit: !0
        }
      });
    })), l.add(u.onDidChangeActive(() => {
      n.playSound(u.activeItems[0].signal.sound.getSound(!0), !0, y5t);
    })), l.add(u.onDidHide(() => l.dispose())), u.placeholder = k(4716, null), u.canSelectMany = !0, await u.show();
  }
};
X8m.ID = "signals.sounds.help";
var cVk = X8m;
function Z8m(e, t) {
  return t ? e ? "never" : "off" : e ? "never" : "auto";
}