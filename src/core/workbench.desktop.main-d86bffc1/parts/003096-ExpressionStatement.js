vPa = re([C(0, wt), C(1, sl), C(2, qt)], vPa), _h(), un(xIe, zta, 1), Ye(jRk), xi.registerCommandAlias("editor.action.showSnippets", "editor.action.insertSnippet"), Ye(fPa), Ye(Cwa), Ye(WRk);
var VRk = yn.as(Mu.Workbench);
VRk.registerWorkbenchContribution(vPa, 3), yn.as(gu.Configuration).registerConfiguration({
  ...lIe,
  properties: {
    "editor.snippets.codeActions.enabled": {
      description: k(9703, null),
      type: "boolean",
      default: !0
    }
  }
});
var l5m = "vscode://schemas/snippets",
  u5m = {
    prefix: {
      description: k(9704, null),
      type: ["string", "array"]
    },
    isFileTemplate: {
      description: k(9705, null),
      type: "boolean"
    },
    body: {
      markdownDescription: k(9706, null),
      type: ["string", "array"],
      items: {
        type: "string"
      }
    },
    description: {
      description: k(9707, null),
      type: ["string", "array"]
    }
  },
  qRk = {
    id: l5m,
    allowComments: !0,
    allowTrailingCommas: !0,
    defaultSnippets: [{
      label: k(9708, null),
      body: {
        "${1:snippetName}": {
          prefix: "${2:prefix}",
          body: "${3:snippet}",
          description: "${4:description}"
        }
      }
    }],
    type: "object",
    description: k(9709, null),
    additionalProperties: {
      type: "object",
      required: ["body"],
      properties: u5m,
      additionalProperties: !1
    }
  },
  d5m = "vscode://schemas/global-snippets",
  zRk = {
    id: d5m,
    allowComments: !0,
    allowTrailingCommas: !0,
    defaultSnippets: [{
      label: k(9710, null),
      body: {
        "${1:snippetName}": {
          scope: "${2:scope}",
          prefix: "${3:prefix}",
          body: "${4:snippet}",
          description: "${5:description}"
        }
      }
    }],
    type: "object",
    description: k(9711, null),
    additionalProperties: {
      type: "object",
      required: ["body"],
      properties: {
        ...u5m,
        scope: {
          description: k(9712, null),
          type: "string"
        }
      },
      additionalProperties: !1
    }
  },
  h5m = yn.as(p2.JSONContribution);
h5m.registerSchema(l5m, qRk), h5m.registerSchema(d5m, zRk), I(), I(), Hr(), Cc(), wd(), ut(), dn(), wi(), tr(), jc(), Ih(), vo(class extends Ka {
  constructor() {
    super({
      id: "editor.action.formatDocument.none",
      label: De(7374, "Format Document"),
      precondition: he.and(mn.writable, mn.hasDocumentFormattingProvider.toNegated()),
      kbOpts: {
        kbExpr: mn.editorTextFocus,
        primary: Me.Shift | Me.Alt | ve.KeyF,
        linux: {
          primary: Me.CtrlCmd | Me.Shift | ve.KeyI
        },
        weight: 100
      }
    });
  }
  async run(t, n) {
    if (!n.hasModel()) return;
    const i = t.get(Wn),
      r = t.get(mh),
      s = t.get(pi),
      o = t.get(Mc),
      a = t.get(sl),
      c = n.getModel(),
      l = a.documentFormattingEditProvider.all(c).length;
    if (l > 1) return i.executeCommand("editor.action.formatDocument.multiple");
    if (l === 1) return i.executeCommand("editor.action.formatDocument");
    if (c.isTooLargeForSyncing()) s.warn(k(7371, null));else {
      const u = c.getLanguageId(),
        h = k(7372, null, u),
        {
          confirmed: p
        } = await o.confirm({
          message: h,
          primaryButton: k(7373, null)
        });
      p && r.openSearch(`category:formatters ${u}`);
    }
  }
}), I(), we(), ut(), pr(), ms(), _h(), mc(), Sn();
var i3 = class extends Ee {
  constructor(e, t) {
    super(), this._extensionService = e, this._configurationService = t, this._store.add(this._extensionService.onDidChangeExtensions(this._updateConfigValues, this)), this._store.add(T9.setFoldingRangeProviderSelector(this._selectFoldingRangeProvider.bind(this))), this._updateConfigValues();
  }
  async _updateConfigValues() {
    await this._extensionService.whenInstalledExtensionsRegistered(), i3.extensionIds.length = 0, i3.extensionItemLabels.length = 0, i3.extensionDescriptions.length = 0, i3.extensionIds.push(null), i3.extensionItemLabels.push(k(7348, null)), i3.extensionDescriptions.push(k(7349, null));
    const e = [],
      t = [];
    for (const i of this._extensionService.extensions) (i.main || i.browser) && (i.categories?.find(r => r === "Programming Languages") ? e.push(i) : t.push(i));
    const n = (i, r) => i.name.localeCompare(r.name);
    for (const i of e.sort(n)) i3.extensionIds.push(i.identifier.value), i3.extensionItemLabels.push(i.displayName ?? ""), i3.extensionDescriptions.push(i.description ?? "");
    for (const i of t.sort(n)) i3.extensionIds.push(i.identifier.value), i3.extensionItemLabels.push(i.displayName ?? ""), i3.extensionDescriptions.push(i.description ?? "");
  }
  _selectFoldingRangeProvider(e, t) {
    const n = this._configurationService.getValue(i3.configName, {
      overrideIdentifier: t.getLanguageId()
    });
    if (n) return e.filter(i => i.id === n);
  }
};
i3.configName = "editor.defaultFoldingRangeProvider", i3.extensionIds = [], i3.extensionItemLabels = [], i3.extensionDescriptions = [], i3 = re([C(0, Ua), C(1, qt)], i3), yn.as(gu.Configuration).registerConfiguration({
  ...lIe,
  properties: {
    [i3.configName]: {
      description: k(7350, null),
      type: ["string", "null"],
      default: null,
      enum: i3.extensionIds,
      enumItemLabels: i3.extensionItemLabels,
      markdownEnumDescriptions: i3.extensionDescriptions
    }
  }
}), yn.as(Mu.Workbench).registerWorkbenchContribution(i3, 3), I(), we(), Zp(), Dv(), $i(), pr(), ms(), ut(), e9t();
var KRk = "workbench.action.openSettings",
  YRk = k(7462, null),
  _Pa = class extends Ee {
    constructor(e, t) {
      super();
      const i = [new XRk(), new ZRk()].map(o => new QRk(t, o));
      i.forEach(o => this._register(o));
      let r;
      const s = () => {
        const o = e.activeTextEditorControl;
        if (o === r) return;
        r = o;
        const a = iF(o);
        i.forEach(c => c.onActiveEditorChanged(a));
      };
      this._register(e.onDidActiveEditorChange(s)), s();
    }
  };
_Pa = re([C(0, hn), C(1, gJt)], _Pa);
var XRk = class {
    constructor() {
      this.id = "decoratorsLimitInfo", this.name = k(7463, null), this.label = k(7464, null), this.source = k(7465, null), this.settingsId = "editor.colorDecoratorsLimit";
    }
    getLimitReporter(e) {
      return Ive.get(e)?.limitReporter;
    }
  },
  ZRk = class {
    constructor() {
      this.id = "foldingLimitInfo", this.name = k(7466, null), this.label = k(7467, null), this.source = k(7468, null), this.settingsId = "editor.foldingMaximumRegions";
    }
    getLimitReporter(e) {
      return T9.get(e)?.limitReporter;
    }
  },
  QRk = class extends Ee {
    constructor(e, t) {
      super(), this.languageStatusService = e, this.accessor = t, this._limitStatusItem = this._register(new on()), this._indicatorChangeListener = this._register(new on());
    }
    onActiveEditorChanged(e) {
      this._indicatorChangeListener.clear();
      let t;
      return e && (t = this.accessor.getLimitReporter(e)), this.updateStatusItem(t), t ? (this._indicatorChangeListener.value = t.onDidChange(n => {
        this.updateStatusItem(t);
      }), !0) : !1;
    }
    updateStatusItem(e) {
      if (this._limitStatusItem.clear(), e && e.limited !== !1) {
        const t = {
          id: this.accessor.id,
          selector: "*",
          name: this.accessor.name,
          severity: Ws.Warning,
          label: this.accessor.label,
          detail: k(7469, null, e.limited),
          command: {
            id: KRk,
            arguments: [this.accessor.settingsId],
            title: YRk
          },
          accessibilityInfo: void 0,
          source: this.accessor.source,
          busy: !1
        };
        this._limitStatusItem.value = this.languageStatusService.addStatus(t);
      }
    }
  };
yn.as(Mu.Workbench).registerWorkbenchContribution(_Pa, 3), I(), Jt(), Lr(), Hr(), we(), Cc(), wd(), zhs(), pXs(), ut(), ni(), QT(), dn(), nt();
var Mxe = class {
  constructor(e, t, n, i) {
    this._editor = e, this._accessibilitySignalService = n, this._instaService = i, this._sessionDispoosables = new We(), this._ariaElement = document.createElement("span"), this._ariaElement.style.position = "fixed", this._ariaElement.className = "inlayhint-accessibility-element", this._ariaElement.tabIndex = 0, this._ariaElement.setAttribute("aria-description", k(7377, null)), this._ctxIsReading = Mxe.IsReading.bindTo(t);
  }
  static get(e) {
    return e.getContribution(Mxe.ID) ?? void 0;
  }
  dispose() {
    this._sessionDispoosables.dispose(), this._ctxIsReading.reset(), this._ariaElement.remove();
  }
  _reset() {
    Hd(this._ariaElement), this._sessionDispoosables.clear(), this._ctxIsReading.reset();
  }
  async _read(e, t) {
    if (this._sessionDispoosables.clear(), this._ariaElement.isConnected || this._editor.getDomNode()?.appendChild(this._ariaElement), !this._editor.hasModel() || !this._ariaElement.isConnected) {
      this._ctxIsReading.set(!1);
      return;
    }
    const n = new So();
    this._sessionDispoosables.add(n);
    for (const a of t) await a.resolve(n.token);
    if (n.token.isCancellationRequested) return;
    const i = this._editor.getModel(),
      r = [];
    let s = 0,
      o = !1;
    for (const a of t) {
      const c = i.getValueInRange({
        startLineNumber: e,
        startColumn: s + 1,
        endLineNumber: e,
        endColumn: a.hint.position.column
      });
      if (c.length > 0 && (r.push(c), s = a.hint.position.column - 1), s > 750) {
        r.push("\u2026"), o = !0;
        break;
      }
      const l = document.createElement("em"),
        {
          label: u
        } = a.hint;
      if (typeof u == "string") l.innerText = u;else for (const h of u) if (h.command) {
        const p = this._instaService.createInstance(Bae, l, {
          href: Oil(h.command),
          label: h.label,
          title: h.command.title
        }, void 0);
        this._sessionDispoosables.add(p);
      } else l.innerText += h.label;
      r.push(l);
    }
    o || r.push(i.getValueInRange({
      startLineNumber: e,
      startColumn: s + 1,
      endLineNumber: e,
      endColumn: Number.MAX_SAFE_INTEGER
    })), Cp(this._ariaElement, ...r), this._ariaElement.focus(), this._ctxIsReading.set(!0), this._sessionDispoosables.add(Yt(this._ariaElement, "focusout", () => {
      this._reset();
    }));
  }
  startInlayHintsReading() {
    if (!this._editor.hasModel()) return;
    const e = this._editor.getPosition().lineNumber,
      t = foe.get(this._editor)?.getInlayHintsForLine(e);
    !t || t.length === 0 ? this._accessibilitySignalService.playSignal(Of.noInlayHints) : this._read(e, t);
  }
  stopInlayHintsReading() {
    this._reset(), this._editor.focus();
  }
};
Mxe.IsReading = new Mt("isReadingLineWithInlayHints", !1, {
  type: "boolean",
  description: k(7376, null)
}), Mxe.ID = "editor.contrib.InlayHintsAccessibility", Mxe = re([C(1, Tn), C(2, P0), C(3, wt)], Mxe), Ye(class extends bx {
  constructor() {
    super({
      id: "inlayHints.startReadingLineWithHint",
      title: De(7378, "Read Line with Inline Hints"),
      precondition: mn.hasInlayHintsProvider,
      f1: !0
    });
  }
  runEditorCommand(t, n) {
    Mxe.get(n)?.startInlayHintsReading();
  }
}), Ye(class extends bx {
  constructor() {
    super({
      id: "inlayHints.stopReadingLineWithHint",
      title: De(7379, "Stop Inlay Hints Reading"),
      precondition: Mxe.IsReading,
      f1: !0,
      keybinding: {
        weight: 100,
        primary: ve.Escape
      }
    });
  }
  runEditorCommand(t, n) {
    Mxe.get(n)?.stopInlayHintsReading();
  }
}), vp(Mxe.ID, Mxe, 4), I(), ut(), Hr(), ni(), Ls(), pr(), Uu(), w4(), Bg(), oc(), $i(), Tm(), yC(), ii(), tc(), gn(), Lr(), Xn(), bp(), Si(), hh(), Ar(), Ct(), nt(), wi(), Sn(), jc(), tr(), ro(), QS(), $U(), rf(), we();
var JRk = Fi("theme-selection-manage-extension", Oe.gear, k(11266, null)),
  RAr = class {
    constructor(e, t, n, i, r, s, o, a, c) {
      this.getMarketplaceColorThemes = e, this.marketplaceQuery = t, this.extensionGalleryService = n, this.extensionManagementService = i, this.quickInputService = r, this.logService = s, this.progressService = o, this.extensionsWorkbenchService = a, this.dialogService = c, this._marketplaceExtensions = new Set(), this._marketplaceThemes = [], this._searchOngoing = !1, this._searchError = void 0, this._onDidChange = new be(), this._queryDelayer = new qO(200), this._installedExtensions = i.getInstalled().then(l => {
        const u = new Set();
        for (const h of l) u.add(h.identifier.id);
        return u;
      });
    }
    get themes() {
      return this._marketplaceThemes;
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    trigger(e) {
      this._tokenSource && (this._tokenSource.cancel(), this._tokenSource = void 0), this._queryDelayer.trigger(() => (this._tokenSource = new So(), this.doSearch(e, this._tokenSource.token)));
    }
    async doSearch(e, t) {
      this._searchOngoing = !0, this._onDidChange.fire();
      try {
        const n = await this._installedExtensions,
          i = {
            text: `${this.marketplaceQuery} ${e}`,
            pageSize: 20
          },
          r = await this.extensionGalleryService.query(i, t);
        for (let s = 0; s < r.total && s < 1 && !t.isCancellationRequested; s++) {
          const o = this._marketplaceThemes.length,
            a = s === 0 ? r.firstPage : await r.getPage(s, t),
            c = [],
            l = [];
          for (let h = 0; h < a.length && !t.isCancellationRequested; h++) {
            const p = a[h];
            !n.has(p.identifier.id) && !this._marketplaceExtensions.has(p.identifier.id) && (this._marketplaceExtensions.add(p.identifier.id), c.push(this.getMarketplaceColorThemes(p.publisher, p.name, p.version)), l.push(p));
          }
          const u = await Promise.all(c);
          for (let h = 0; h < u.length; h++) {
            const p = l[h];
            for (const g of u[h]) this._marketplaceThemes.push({
              id: g.id,
              theme: g,
              label: g.label,
              description: `${p.displayName} \xB7 ${p.publisherDisplayName}`,
              galleryExtension: p,
              buttons: [bPa]
            });
          }
          o !== this._marketplaceThemes.length && (this._marketplaceThemes.sort((h, p) => h.label.localeCompare(p.label)), this._onDidChange.fire());
        }
      } catch (n) {
        Ia(n) || (this.logService.error("Error while searching for themes:", n), this._searchError = "message" in n ? n.message : String(n));
      } finally {
        this._searchOngoing = !1, this._onDidChange.fire();
      }
    }
    openQuickPick(e, t, n) {
      let i;
      const r = new We();
      return new Promise((s, o) => {
        const a = r.add(this.quickInputService.createQuickPick());
        a.items = [], a.sortByLabel = !1, a.matchOnDescription = !0, a.buttons = [this.quickInputService.backButton], a.title = "Marketplace Themes", a.placeholder = k(11267, null), a.canSelectMany = !1, r.add(a.onDidChangeValue(() => this.trigger(a.value))), r.add(a.onDidAccept(async c => {
          const l = a.selectedItems[0];
          if (l?.galleryExtension) {
            i = "selected", a.hide();
            const u = await this.installExtension(l.galleryExtension);
            n(u ? l.theme : t, !0);
          }
        })), r.add(a.onDidTriggerItemButton(c => {
          if (MAr(c.item)) {
            const l = c.item.theme?.extensionData?.extensionId;
            l ? this.extensionsWorkbenchService.openSearch(`@id:${l}`) : this.extensionsWorkbenchService.openSearch(`${this.marketplaceQuery} ${a.value}`);
          }
        })), r.add(a.onDidChangeActive(c => {
          i === void 0 && n(c[0]?.theme, !1);
        })), r.add(a.onDidHide(() => {
          i === void 0 && (n(t, !0), i = "cancelled"), s(i);
        })), r.add(a.onDidTriggerButton(c => {
          c === this.quickInputService.backButton && (i = "back", a.hide());
        })), r.add(this.onDidChange(() => {
          let c = this.themes;
          this._searchOngoing ? c = c.concat({
            label: "$(loading~spin) Searching for themes...",
            id: void 0,
            alwaysShow: !0
          }) : c.length === 0 && this._searchError && (c = [{
            label: `$(error) ${k(11268, null, this._searchError)}`,
            id: void 0,
            alwaysShow: !0
          }]);
          const l = a.activeItems[0]?.id,
            u = l ? c.find(h => MAr(h) && h.id === l) : void 0;
          a.items = c, u && (a.activeItems = [u]);
        })), this.trigger(e), a.show();
      }).finally(() => {
        r.dispose();
      });
    }
    async installExtension(e) {
      if (this.extensionsWorkbenchService.openSearch(`@id:${e.identifier.id}`), !(await this.dialogService.confirm({
        message: k(11269, null, e.displayName, e.publisherDisplayName),
        primaryButton: k(11270, null)
      })).confirmed) return !1;
      try {
        return await this.progressService.withProgress({
          location: 15,
          title: k(11271, null, e.displayName)
        }, async () => {
          await this.extensionManagementService.installFromGallery(e, {
            isMachineScoped: !1
          });
        }), !0;
      } catch (n) {
        return this.logService.error(`Problem installing extension ${e.identifier.id}`, n), !1;
      }
    }
    dispose() {
      this._tokenSource && (this._tokenSource.cancel(), this._tokenSource = void 0), this._queryDelayer.dispose(), this._marketplaceExtensions.clear(), this._marketplaceThemes.length = 0, this._onDidChange.dispose();
    }
  };
RAr = re([C(2, l0), C(3, KE), C(4, Vs), C(5, Gn), C(6, Om), C(7, mh), C(8, Mc)], RAr);
var cJn = class {
  constructor(e, t, n, i, r, s, o, a) {
    this.options = e, this.setTheme = t, this.getMarketplaceColorThemes = n, this.quickInputService = i, this.extensionGalleryService = r, this.extensionsWorkbenchService = s, this.extensionResourceLoaderService = o, this.instantiationService = a;
  }
  async openQuickPick(e, t) {
    let n;
    this.extensionGalleryService.isEnabled() && ((await this.extensionResourceLoaderService.supportsExtensionGalleryResources()) && this.options.browseMessage ? (n = this.instantiationService.createInstance(RAr, this.getMarketplaceColorThemes.bind(this), this.options.marketplaceTag), e = [f5m(this.options.browseMessage, "marketplace"), ...e]) : e = [...e, {
      type: "separator"
    }, f5m(this.options.installMessage, "extensions")]);
    let i;
    const r = (o, a) => {
        i && clearTimeout(i), i = rn.setTimeout(() => {
          i = void 0;
          const c = o ?? t;
          this.setTheme(c, a ? "auto" : "preview").then(void 0, l => {
            Vr(l), this.setTheme(t, void 0);
          });
        }, a ? 0 : 200);
      },
      s = o => {
        const a = new We();
        return new Promise((c, l) => {
          let u = !1;
          const h = e.findIndex(g => MAr(g) && g.id === o),
            p = a.add(this.quickInputService.createQuickPick({
              useSeparators: !0
            }));
          p.items = e, p.title = this.options.title, p.description = this.options.description, p.placeholder = this.options.placeholderMessage, p.activeItems = [e[h]], p.canSelectMany = !1, p.toggles = this.options.toggles, p.toggles?.forEach(g => {
            a.add(g.onChange(() => this.options.onToggle?.(g, p)));
          }), p.matchOnDescription = !0, a.add(p.onDidAccept(async g => {
            u = !0;
            const f = p.selectedItems[0];
            !f || f.configureItem ? !f || f.configureItem === "extensions" ? this.extensionsWorkbenchService.openSearch(`${this.options.marketplaceTag} ${p.value}`) : f.configureItem === "marketplace" && n && (await n.openQuickPick(p.value, t, r)) === "back" && (await s(void 0)) : r(f.theme, !0), p.hide(), c();
          })), a.add(p.onDidChangeActive(g => r(g[0]?.theme, !1))), a.add(p.onDidHide(() => {
            u || (r(t, !0), c()), p.dispose();
          })), a.add(p.onDidTriggerItemButton(g => {
            if (MAr(g.item)) {
              const f = g.item.theme?.extensionData?.extensionId;
              f ? this.extensionsWorkbenchService.openSearch(`@id:${f}`) : this.extensionsWorkbenchService.openSearch(`${this.options.marketplaceTag} ${p.value}`);
            }
          })), p.show();
        }).finally(() => {
          a.dispose();
        });
      };
    await s(t.id), n?.dispose();
  }
};
cJn = re([C(3, Vs), C(4, l0), C(5, mh), C(6, dot), C(7, wt)], cJn);
var p5m = "workbench.action.selectTheme";
Ye(class extends vt {
  constructor() {
    super({
      id: p5m,
      title: De(11302, "Color Theme"),
      category: Kn.Preferences,
      f1: !0,
      keybinding: {
        weight: 200,
        primary: Js(Pd, Me.CtrlCmd | ve.KeyT),
        mac: {
          primary: Js(Th, Me.CtrlCmd | ve.KeyT)
        }
      }
    });
  }
  getTitle(e) {
    switch (e) {
      case ef.DARK:
        return k(11272, null);
      case ef.LIGHT:
        return k(11273, null);
      case ef.HIGH_CONTRAST_DARK:
        return k(11274, null);
      case ef.HIGH_CONTRAST_LIGHT:
        return k(11275, null);
      default:
        return k(11276, null);
    }
  }
  async run(e) {
    const t = e.get(OF),
      n = e.get(sg),
      i = t.getPreferredColorScheme();
    let r;
    i ? r = new z3({
      title: k(11277, null),
      icon: Oe.colorMode,
      isChecked: !1,
      ...C$
    }) : r = new z3({
      title: k(11278, null),
      icon: Oe.colorMode,
      isChecked: !1,
      ...C$
    });
    const s = {
        installMessage: k(11279, null),
        browseMessage: "$(plus) " + k(11280, null),
        placeholderMessage: this.getTitle(i),
        marketplaceTag: "category:themes",
        toggles: [r],
        onToggle: async (b, y) => {
          y.hide(), await n.openSettings({
            query: Fp.DETECT_COLOR_SCHEME
          });
        }
      },
      o = (b, y) => t.setColorTheme(b, y),
      a = (b, y, w) => t.getMarketplaceColorThemes(b, y, w),
      l = e.get(wt).createInstance(cJn, s, o, a),
      u = await t.getColorThemes(),
      h = t.getColorTheme(),
      p = lJn(u.filter(b => b.type === ef.LIGHT), k(11281, null)),
      g = lJn(u.filter(b => b.type === ef.DARK), k(11282, null)),
      f = lJn(u.filter(b => ase(b.type)), k(11283, null));
    let v;
    switch (i) {
      case ef.DARK:
        v = [...g, ...p, ...f];
        break;
      case ef.HIGH_CONTRAST_DARK:
      case ef.HIGH_CONTRAST_LIGHT:
        v = [...f, ...p, ...g];
        break;
      case ef.LIGHT:
      default:
        v = [...p, ...g, ...f];
        break;
    }
    await l.openQuickPick(v, h);
  }
});
var m5m = "workbench.action.selectIconTheme";
Ye(class extends vt {
  constructor() {
    super({
      id: m5m,
      title: De(11303, "File Icon Theme"),
      category: Kn.Preferences,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(OF),
      n = {
        installMessage: k(11284, null),
        placeholderMessage: k(11285, null),
        marketplaceTag: "tag:icon-theme"
      },
      i = (c, l) => t.setFileIconTheme(c, l),
      r = (c, l, u) => t.getMarketplaceFileIconThemes(c, l, u),
      o = e.get(wt).createInstance(cJn, n, i, r),
      a = [{
        type: "separator",
        label: k(11286, null)
      }, {
        id: "",
        theme: rRt.noIconTheme,
        label: k(11287, null),
        description: k(11288, null)
      }, ...lJn(await t.getFileIconThemes())];
    await o.openQuickPick(a, t.getFileIconTheme());
  }
});
var g5m = "workbench.action.selectProductIconTheme";
Ye(class extends vt {
  constructor() {
    super({
      id: g5m,
      title: De(11304, "Product Icon Theme"),
      category: Kn.Preferences,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(OF),
      n = {
        installMessage: k(11289, null),
        browseMessage: "$(plus) " + k(11290, null),
        placeholderMessage: k(11291, null),
        marketplaceTag: "tag:product-icon-theme"
      },
      i = (c, l) => t.setProductIconTheme(c, l),
      r = (c, l, u) => t.getMarketplaceProductIconThemes(c, l, u),
      o = e.get(wt).createInstance(cJn, n, i, r),
      a = [{
        type: "separator",
        label: k(11292, null)
      }, {
        id: Xqn,
        theme: lRt.defaultTheme,
        label: k(11293, null)
      }, ...lJn(await t.getProductIconThemes())];
    await o.openQuickPick(a, t.getProductIconTheme());
  }
}), xi.registerCommand("workbench.action.previewColorTheme", async function (e, t, n) {
  const i = e.get(OF);
  let r = eMk(await i.getColorThemes(), t);
  r.length === 0 && (r = await i.getMarketplaceColorThemes(t.publisher, t.name, t.version));
  for (const s of r) if (!n || s.settingsId === n) return await i.setColorTheme(s, "preview"), s.settingsId;
});
function eMk(e, t) {
  return e.filter(({
    extensionData: n
  }) => n && n.extensionIsBuiltin && jb(n.extensionPublisher, t.publisher) && jb(n.extensionName, t.name));
}
function f5m(e, t) {
  return {
    id: void 0,
    label: e,
    alwaysShow: !0,
    buttons: [bPa],
    configureItem: t
  };
}
function MAr(e) {
  return e.type !== "separator";
}
function tMk(e) {
  const t = e.settingsId ?? void 0,
    n = {
      id: e.id,
      theme: e,
      label: e.label,
      description: e.description || (e.label === t ? void 0 : t)
    };
  return e.extensionData && (n.buttons = [bPa]), n;
}
function lJn(e, t) {
  const n = (r, s) => r.label.localeCompare(s.label),
    i = e.map(tMk).sort(n);
  return i.length > 0 && t && i.unshift({
    type: "separator",
    label: t
  }), i;
}
var bPa = {
  iconClass: Ft.asClassName(JRk),
  tooltip: k(11294, null)
};
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.generateColorTheme",
      title: De(11305, "Generate Color Theme From Current Settings"),
      category: Kn.Developer,
      f1: !0
    });
  }
  run(e) {
    const n = e.get(OF).getColorTheme(),
      r = yn.as(Ibn.ColorContribution).getColors().filter(u => !u.deprecationMessage).map(u => u.id).sort(),
      s = {},
      o = [];
    for (const u of r) {
      const h = n.getColor(u, !1);
      h ? s[u] = Ri.Format.CSS.formatHexA(h, !0) : o.push(u);
    }
    const a = [];
    for (const u of o) {
      const h = n.getColor(u);
      h ? s["__" + u] = Ri.Format.CSS.formatHexA(h, !0) : a.push(u);
    }
    for (const u of a) s["__" + u] = null;
    let c = JSON.stringify({
      $schema: yvm,
      type: n.type,
      colors: s,
      tokenColors: n.tokenColors.filter(u => !!u.scope)
    }, null, "	");
    return c = c.replace(/\"__/g, '//"'), e.get(hn).openEditor({
      resource: void 0,
      contents: c,
      languageId: "jsonc",
      options: {
        pinned: !0
      }
    });
  }
});
var nMk = "workbench.action.toggleLightDarkThemes";
Ye(class extends vt {
  constructor() {
    super({
      id: nMk,
      title: De(11306, "Toggle between Light/Dark Themes"),
      category: Kn.Preferences,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(OF),
      n = e.get(qt),
      i = e.get(pi),
      r = e.get(sg);
    if (n.getValue(Fp.DETECT_COLOR_SCHEME)) {
      const c = k(11295, null, Fp.DETECT_COLOR_SCHEME);
      i.prompt(_i.Info, c, [{
        label: k(11296, null),
        run: () => r.openUserSettings({
          query: Fp.DETECT_COLOR_SCHEME
        })
      }]);
      return;
    }
    const s = t.getColorTheme();
    let o = Fp.PREFERRED_DARK_THEME;
    switch (s.type) {
      case ef.LIGHT:
        o = Fp.PREFERRED_DARK_THEME;
        break;
      case ef.DARK:
        o = Fp.PREFERRED_LIGHT_THEME;
        break;
      case ef.HIGH_CONTRAST_LIGHT:
        o = Fp.PREFERRED_HC_DARK_THEME;
        break;
      case ef.HIGH_CONTRAST_DARK:
        o = Fp.PREFERRED_HC_LIGHT_THEME;
        break;
    }
    const a = n.getValue(o);
    if (a && typeof a == "string") {
      const c = (await t.getColorThemes()).find(l => l.settingsId === a);
      c && t.setColorTheme(c.id, "auto");
    }
  }
});
var iMk = "workbench.action.browseColorThemesInMarketplace";
Ye(class extends vt {
  constructor() {
    super({
      id: iMk,
      title: De(11307, "Browse Color Themes in Marketplace"),
      category: Kn.Preferences,
      f1: !0
    });
  }
  async run(e) {
    const t = "category:themes",
      n = e.get(OF),
      i = e.get(l0),
      r = e.get(dot),
      s = e.get(wt);
    if (!i.isEnabled() || !(await r.supportsExtensionGalleryResources())) return;
    const o = n.getColorTheme(),
      a = (h, p, g) => n.getMarketplaceColorThemes(h, p, g);
    let c;
    const l = (h, p) => {
      c && clearTimeout(c), c = rn.setTimeout(() => {
        c = void 0;
        const g = h ?? o;
        n.setColorTheme(g, p ? "auto" : "preview").then(void 0, f => {
          Vr(f), n.setColorTheme(o, void 0);
        });
      }, p ? 0 : 200);
    };
    await s.createInstance(RAr, a, t).openQuickPick("", n.getColorTheme(), l).then(void 0, Vr);
  }
});
var uJn = new Le("ThemesSubMenu");
Fn.appendMenuItem(Le.GlobalActivity, {
  title: k(11297, null),
  submenu: uJn,
  group: "2_configuration",
  order: 7
}), Fn.appendMenuItem(Le.MenubarPreferencesMenu, {
  title: k(11298, null),
  submenu: uJn,
  group: "2_configuration",
  order: 7
}), Fn.appendMenuItem(uJn, {
  command: {
    id: p5m,
    title: k(11299, null)
  },
  order: 1
}), Fn.appendMenuItem(uJn, {
  command: {
    id: m5m,
    title: k(11300, null)
  },
  order: 3
}), Fn.appendMenuItem(uJn, {
  command: {
    id: g5m,
    title: k(11301, null)
  },
  order: 4
}), I(), I(), qn(), ut(), _h(), pr();
var rMk = yn.as(gu.Configuration);
rMk.registerConfiguration({
  id: "update",
  order: 15,
  title: k(2610, null),
  type: "object",
  properties: {
    "update.mode": {
      type: "string",
      enum: ["none", "manual", "start", "default", "silentlyApplyOnQuit"],
      default: "default",
      scope: 1,
      markdownDescription: k(2611, null),
      tags: ["usesOnlineServices"],
      description: k(2612, null),
      enumDescriptions: [k(2613, null), k(2614, null), k(2615, null), k(2616, null), k(2617, null)],
      policy: {
        name: "UpdateMode",
        minimumVersion: "1.67"
      }
    },
    "update.channel": {
      type: "string",
      default: "default",
      scope: 1,
      description: k(2618, null),
      deprecationMessage: k(2619, null, "update.mode")
    },
    "update.enableWindowsBackgroundUpdates": {
      type: "boolean",
      default: !0,
      scope: 1,
      title: k(2620, null),
      description: k(2621, null),
      included: Ho && !Fl
    },
    [gxt]: {
      type: "string",
      default: "stable",
      scope: 1,
      description: k(2622, null)
    },
    [fxt]: {
      type: "string",
      default: "",
      scope: 1,
      description: k(2623, null)
    }
  }
}), ut(), pr(), ms(), Uu(), ni(), I(), ut(), Zp(), we(), Qt(), Ct(), ro(), nt(), lo(), I(), ro(), C6(), we();
var yPa = 0;
function sMk() {
  return yPa++, en(() => {
    yPa--;
  });
}
function oMk() {
  return yPa > 0;
}
function aMk(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : `${new Intl.DateTimeFormat(void 0, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(t)} (${E5(t, !0)})`;
}
var SPa = "monaco-workbench",
  cMk = ["vs", "vs-dark", "hc-light", "hc-black"];
function lMk(e, t) {
  if (rn.document.body.dataset.cursorGlassMode === "true") return;
  const n = rn.document.querySelector(`.${SPa}`);
  if (!n) return;
  const i = e.container,
    r = () => {
      i.classList.add(SPa);
      for (const o of cMk) i.classList.toggle(o, n.classList.contains(o));
    };
  r();
  const s = new MutationObserver(r);
  s.observe(n, {
    attributes: !0,
    attributeFilter: ["class"]
  }), t.add(en(() => s.disconnect()));
}
function uMk(e) {
  const t = rn.document.querySelector(`.${SPa}`);
  if (!t) return;
  const n = rn.getComputedStyle(t),
    i = e.container,
    r = n.fontFamily.trim();
  r && i.style.setProperty("--cursor-font-family-sans", r);
  const s = n.getPropertyValue("--cursor-font-family-mono").trim();
  s && i.style.setProperty("--cursor-font-family-mono", s);
}
Vn(), l4(), tr(), jc(), qn(), Sn(), dn(), ni(), wi(), Ul(), Xa(), zo(), mcr(), fv(), Kre(), em(), ea(), I();
function v5m(e, t, n, i) {
  const r = t.state,
    s = r.type === "ready" ? r.update.version : void 0,
    o = r.type === "ready" ? r.update.productVersion ?? r.update.version : void 0;
  e.trackEvent("update.restart_to_update.clicked", {
    source: i,
    updateState: r.type,
    updateVersion: s,
    targetVersion: o,
    currentVersion: n.version
  });
}
I(), ut();
var kPa = De(2624, "Check for Updates..."),
  _5m = De(2625, "Checking for Updates..."),
  b5m = De(2626, "Download Update"),
  y5m = De(2627, "Downloading Update..."),
  S5m = De(2628, "Install Update"),
  k5m = De(2629, "Installing Update..."),
  w5m = De(2630, "Restart to Update");
function dMk(e) {
  switch (e) {
    case "idle":
      return kPa.value;
    case "checking for updates":
      return _5m.value;
    case "available for download":
      return b5m.value;
    case "downloading":
      return y5m.value;
    case "downloaded":
      return S5m.value;
    case "updating":
      return k5m.value;
    case "ready":
      return w5m.value;
    default:
      return;
  }
}
var kce = new Mt("updateState", "uninitialized"),
  C5m = new Mt("majorMinorUpdateAvailable", !1),
  wPa = new Mt("releaseNotesUrl", ""),
  CPa = new Mt("downloadUrl", ""),
  hMk = "cursor.startupMetrics.updateSnapshot",
  T5m = "cursor.startupMetrics.lastVersion",
  E5m = "update/linuxPackageSnoozedVersion";
function pMk() {
  return `${hMk}/${Mfe(rn)}`;
}
function mMk(e) {
  switch (e.type) {
    case "cursor.update.ready":
    case "cursor.update.installationStarted":
    case "cursor.update.restartCompleted":
    case "cursor.update.win32.postRestartSnapshot":
    case "cursor.update.win32.shutdownDuringPendingUpdate":
    case "cursor.update.win32.promotionTriggered":
      return !0;
    default:
      return !1;
  }
}
async function DAr(e) {
  const t = e.get(zs),
    n = e.get(Ko);
  if (n.releaseNotesUrl) await t.open(Ae.parse(n.releaseNotesUrl));else throw new Error(k(11424, null, n.nameLong));
}
function PAr(e) {
  const t = /([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(e);
  if (t) return {
    major: parseInt(t[1]),
    minor: parseInt(t[2]),
    patch: parseInt(t[3])
  };
}
function I5m(e, t) {
  return e.major < t.major || e.minor < t.minor;
}
var jsn = class extends Ee {
  constructor(e, t, n, i, r) {
    if (super(), this.updateNotificationService = r, n.releaseNotesUrl && wPa.bindTo(i).set(n.releaseNotesUrl), n.downloadUrl && CPa.bindTo(i).set(n.downloadUrl), Fl) return;
    const s = e.get(jsn.KEY, -1, ""),
      o = e.get(T5m, -1, s);
    e.store(pMk(), JSON.stringify({
      currentVersion: n.version,
      isFirstLaunchAfterUpdate: o !== "" && o !== n.version,
      previousVersion: o || void 0
    }), -1, 1), t.hadLastFocus().then(async a => {
      if (!a) return;
      const c = PAr(s),
        l = PAr(n.version);
      c && l && I5m(c, l) && this.updateNotificationService.setShouldShowReleaseNotes(!0), e.store(jsn.KEY, n.version, -1, 1), e.store(T5m, n.version, -1, 1);
    });
  }
};
jsn.KEY = "releaseNotes/lastVersion", jsn = re([C(0, _n), C(1, ec), C(2, Ko), C(3, Tn), C(4, xUn)], jsn);