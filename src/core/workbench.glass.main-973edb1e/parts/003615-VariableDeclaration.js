var QTI = GJc,
  ZTI = class extends U6b {
    constructor() {
      super({
        id: "editor.action.insertSnippet",
        title: xt(9687, "Insert Snippet"),
        f1: !0,
        precondition: ui.writable,
        metadata: {
          description: "Insert Snippet",
          args: [{
            name: "args",
            schema: {
              type: "object",
              properties: {
                snippet: {
                  type: "string"
                },
                langId: {
                  type: "string"
                },
                name: {
                  type: "string"
                }
              }
            }
          }]
        }
      });
    }
    async runEditorCommand(t, e, n) {
      const i = t.get(Dh),
        r = t.get(F8e);
      if (!e.hasModel()) return;
      const s = t.get(Wf),
        o = t.get(_n),
        a = await new Promise((c, u) => {
          const {
              lineNumber: d,
              column: h
            } = e.getPosition(),
            {
              snippet: p,
              name: f,
              langId: g
            } = QTI.fromUser(n);
          if (p) return c(new CJc(!1, [], "", "", "", p, "", 1, `random/${Math.random()}`));
          let _;
          if (g) {
            if (!i.isRegisteredLanguageId(g)) return c(void 0);
            _ = g;
          } else e.getModel().tokenization.tokenizeIfCheap(d), _ = e.getModel().getLanguageIdAtPosition(d, h), i.getLanguageName(_) || (_ = e.getModel().getLanguageId());
          f ? r.getSnippets(_, {
            includeNoPrefixSnippets: !0
          }).then(b => b.find(y => y.name === f)).then(c, u) : c(o.invokeFunction(W6b, _));
        });
      if (!a) return;
      let l;
      a.needsClipboard && (l = await s.readText()), e.focus(), $x.get(e)?.insert(a.codeSnippet, {
        clipboardText: l
      }), r.updateUsageTimestamp(a);
    }
  };
E(), hf(), tCe(), M_(), Vi(), kt(), Lt();
async function G6b(t, e, n, i) {
  const {
    lineNumber: r,
    column: s
  } = n;
  e.tokenization.tokenizeIfCheap(r);
  const o = e.getLanguageIdAtPosition(r, s);
  return (await t.getSnippets(o, {
    includeNoPrefixSnippets: !0,
    includeDisabledSnippets: i
  })).filter(l => l.usesSelection);
}
var q6b = class ogy extends U6b {
  constructor() {
    super({
      ...ogy.options,
      precondition: ft.and(ui.writable, ui.hasNonEmptySelection),
      f1: !0
    });
  }
  async runEditorCommand(e, n) {
    if (!n.hasModel()) return;
    const i = e.get(_n),
      r = e.get(F8e),
      s = e.get(Wf),
      o = await G6b(r, n.getModel(), n.getPosition(), !0);
    if (!o.length) return;
    const a = await i.invokeFunction(W6b, o);
    if (!a) return;
    let l;
    a.needsClipboard && (l = await s.readText()), n.focus(), $x.get(n)?.insert(a.codeSnippet, {
      clipboardText: l
    }), r.updateUsageTimestamp(a);
  }
};
q6b.options = {
  id: "editor.action.surroundWithSnippet",
  title: xt(9688, "Surround with Snippet...")
};
var qJc = q6b;
E(), Ve(), wy(), Bf(), Lt(), ur(), kt();
var gon = class {
  constructor(t) {
    this._snippetService = t;
  }
  async provideCodeActions(t, e) {
    if (e.isEmpty()) return;
    const n = _u.isISelection(e) ? e.getPosition() : e.getStartPosition(),
      i = await G6b(this._snippetService, t, n, !1);
    if (!i.length) return;
    const r = [];
    for (const s of i) {
      if (r.length >= gon._MAX_CODE_ACTIONS) {
        r.push(gon._overflowCommandCodeAction);
        break;
      }
      r.push({
        title: D(9690, null, s.name),
        kind: dS.SurroundWith.value,
        edit: z6b(t, e, s)
      });
    }
    return {
      actions: r,
      dispose() {}
    };
  }
};
gon._MAX_CODE_ACTIONS = 4, gon._overflowCommandCodeAction = {
  kind: dS.SurroundWith.value,
  title: D(9689, null),
  command: {
    id: qJc.options.id,
    title: qJc.options.title.value
  }
}, gon = Ae([F(0, F8e)], gon);
var von = class {
  constructor(t) {
    this._snippetService = t, this.providedCodeActionKinds = [dS.SurroundWith.value];
  }
  async provideCodeActions(t) {
    if (t.getValueLength() !== 0) return;
    const e = await this._snippetService.getSnippets(t.getLanguageId(), {
        fileTemplateSnippets: !0,
        includeNoPrefixSnippets: !0
      }),
      n = [];
    for (const i of e) {
      if (n.length >= von._MAX_CODE_ACTIONS) {
        n.push(von._overflowCommandCodeAction);
        break;
      }
      n.push({
        title: D(9692, null, i.name),
        kind: dS.SurroundWith.value,
        edit: z6b(t, t.getFullModelRange(), i)
      });
    }
    return {
      actions: n,
      dispose() {}
    };
  }
};
von._MAX_CODE_ACTIONS = 4, von._overflowCommandCodeAction = {
  title: D(9691, null),
  kind: dS.SurroundWith.value,
  command: {
    id: UJc.Id,
    title: ""
  }
}, von = Ae([F(0, F8e)], von);
function z6b(t, e, n) {
  return {
    edits: [{
      versionId: t.getVersionId(),
      resource: t.uri,
      textEdit: {
        range: e,
        text: n.body,
        insertAsSnippet: !0
      }
    }]
  };
}
var zJc = class {
  constructor(t, e, n) {
    this._store = new Pt();
    const i = "editor.snippets.codeActions.enabled",
      r = new Pt(),
      s = () => {
        r.clear(), n.getValue(i) && (r.add(e.codeActionProvider.register("*", t.createInstance(gon))), r.add(e.codeActionProvider.register("*", t.createInstance(von))));
      };
    s(), this._store.add(n.onDidChangeConfiguration(o => o.affectsConfiguration(i) && s())), this._store.add(r);
  }
  dispose() {
    this._store.dispose();
  }
};
zJc = Ae([F(0, _n), F(1, Dd), F(2, fi)], zJc), Jf(), Cn(F8e, IJc, 1), Ht(ZTI), us.registerCommandAlias("editor.action.showSnippets", "editor.action.insertSnippet"), Ht(qJc), Ht(UJc), Ht(XTI);
var JTI = Ui.as(gf.Workbench);
JTI.registerWorkbenchContribution(zJc, 3), Ui.as(_p.Configuration).registerConfiguration({
  ...c8e,
  properties: {
    "editor.snippets.codeActions.enabled": {
      description: D(9703, null),
      type: "boolean",
      default: !0
    }
  }
});
var V6b = "vscode://schemas/snippets",
  K6b = {
    prefix: {
      description: D(9704, null),
      type: ["string", "array"]
    },
    isFileTemplate: {
      description: D(9705, null),
      type: "boolean"
    },
    body: {
      markdownDescription: D(9706, null),
      type: ["string", "array"],
      items: {
        type: "string"
      }
    },
    description: {
      description: D(9707, null),
      type: ["string", "array"]
    }
  },
  eEI = {
    id: V6b,
    allowComments: !0,
    allowTrailingCommas: !0,
    defaultSnippets: [{
      label: D(9708, null),
      body: {
        "${1:snippetName}": {
          prefix: "${2:prefix}",
          body: "${3:snippet}",
          description: "${4:description}"
        }
      }
    }],
    type: "object",
    description: D(9709, null),
    additionalProperties: {
      type: "object",
      required: ["body"],
      properties: K6b,
      additionalProperties: !1
    }
  },
  Y6b = "vscode://schemas/global-snippets",
  tEI = {
    id: Y6b,
    allowComments: !0,
    allowTrailingCommas: !0,
    defaultSnippets: [{
      label: D(9710, null),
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
    description: D(9711, null),
    additionalProperties: {
      type: "object",
      required: ["body"],
      properties: {
        ...K6b,
        scope: {
          description: D(9712, null),
          type: "string"
        }
      },
      additionalProperties: !1
    }
  },
  X6b = Ui.as(w8.JSONContribution);
X6b.registerSchema(V6b, eEI), X6b.registerSchema(Y6b, tEI), E(), E(), Oa(), Fd(), hf(), Lt(), Vi(), ds(), Gs(), F$(), _d(), Bf(), Il(class extends xu {
  constructor() {
    super({
      id: "editor.action.formatDocument.none",
      label: xt(7374, "Format Document"),
      precondition: ft.and(ui.writable, ui.hasDocumentFormattingProvider.toNegated()),
      kbOpts: {
        kbExpr: ui.editorTextFocus,
        primary: dt.Shift | dt.Alt | Xe.KeyF,
        linux: {
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyI
        },
        weight: 100
      }
    });
  }
  async run(e, n) {
    if (!n.hasModel()) return;
    const i = e.get(sr),
      r = e.get(O$),
      s = e.get($r),
      o = e.get(ud),
      a = e.get(Dd),
      l = n.getModel(),
      c = a.documentFormattingEditProvider.all(l).length;
    if (c > 1) return i.executeCommand("editor.action.formatDocument.multiple");
    if (c === 1) return i.executeCommand("editor.action.formatDocument");
    if (l.isTooLargeForSyncing()) s.warn(D(7371, null));else {
      const u = l.getLanguageId(),
        d = D(7372, null, u),
        {
          confirmed: h
        } = await o.confirm({
          message: d,
          primaryButton: D(7373, null)
        });
      h && r.openSearch(`category:formatters ${u}`);
    }
  }
}), E(), Ve(), Lt(), To(), sa(), Jf(), id(), ur();
var O7 = class extends at {
  constructor(t, e) {
    super(), this._extensionService = t, this._configurationService = e, this._store.add(this._extensionService.onDidChangeExtensions(this._updateConfigValues, this)), this._store.add(vH.setFoldingRangeProviderSelector(this._selectFoldingRangeProvider.bind(this))), this._updateConfigValues();
  }
  async _updateConfigValues() {
    await this._extensionService.whenInstalledExtensionsRegistered(), O7.extensionIds.length = 0, O7.extensionItemLabels.length = 0, O7.extensionDescriptions.length = 0, O7.extensionIds.push(null), O7.extensionItemLabels.push(D(7348, null)), O7.extensionDescriptions.push(D(7349, null));
    const t = [],
      e = [];
    for (const i of this._extensionService.extensions) (i.main || i.browser) && (i.categories?.find(r => r === "Programming Languages") ? t.push(i) : e.push(i));
    const n = (i, r) => i.name.localeCompare(r.name);
    for (const i of t.sort(n)) O7.extensionIds.push(i.identifier.value), O7.extensionItemLabels.push(i.displayName ?? ""), O7.extensionDescriptions.push(i.description ?? "");
    for (const i of e.sort(n)) O7.extensionIds.push(i.identifier.value), O7.extensionItemLabels.push(i.displayName ?? ""), O7.extensionDescriptions.push(i.description ?? "");
  }
  _selectFoldingRangeProvider(t, e) {
    const n = this._configurationService.getValue(O7.configName, {
      overrideIdentifier: e.getLanguageId()
    });
    if (n) return t.filter(i => i.id === n);
  }
};
O7.configName = "editor.defaultFoldingRangeProvider", O7.extensionIds = [], O7.extensionItemLabels = [], O7.extensionDescriptions = [], O7 = Ae([F(0, nd), F(1, fi)], O7), Ui.as(_p.Configuration).registerConfiguration({
  ...c8e,
  properties: {
    [O7.configName]: {
      description: D(7350, null),
      type: ["string", "null"],
      default: null,
      enum: O7.extensionIds,
      enumItemLabels: O7.extensionItemLabels,
      markdownEnumDescriptions: O7.extensionDescriptions
    }
  }
}), Ui.as(gf.Workbench).registerWorkbenchContribution(O7, 3), E(), Ve(), rb(), A0(), $o(), To(), sa(), Lt(), iui();
var nEI = "workbench.action.openSettings",
  iEI = D(7462, null),
  VJc = class extends at {
    constructor(t, e) {
      super();
      const i = [new rEI(), new sEI()].map(o => new oEI(e, o));
      i.forEach(o => this._register(o));
      let r;
      const s = () => {
        const o = t.activeTextEditorControl;
        if (o === r) return;
        r = o;
        const a = hO(o);
        i.forEach(l => l.onActiveEditorChanged(a));
      };
      this._register(t.onDidActiveEditorChange(s)), s();
    }
  };
VJc = Ae([F(0, mr), F(1, kzi)], VJc);
var rEI = class {
    constructor() {
      this.id = "decoratorsLimitInfo", this.name = D(7463, null), this.label = D(7464, null), this.source = D(7465, null), this.settingsId = "editor.colorDecoratorsLimit";
    }
    getLimitReporter(t) {
      return D6e.get(t)?.limitReporter;
    }
  },
  sEI = class {
    constructor() {
      this.id = "foldingLimitInfo", this.name = D(7466, null), this.label = D(7467, null), this.source = D(7468, null), this.settingsId = "editor.foldingMaximumRegions";
    }
    getLimitReporter(t) {
      return vH.get(t)?.limitReporter;
    }
  },
  oEI = class extends at {
    constructor(t, e) {
      super(), this.languageStatusService = t, this.accessor = e, this._limitStatusItem = this._register(new ei()), this._indicatorChangeListener = this._register(new ei());
    }
    onActiveEditorChanged(t) {
      this._indicatorChangeListener.clear();
      let e;
      return t && (e = this.accessor.getLimitReporter(t)), this.updateStatusItem(e), e ? (this._indicatorChangeListener.value = e.onDidChange(n => {
        this.updateStatusItem(e);
      }), !0) : !1;
    }
    updateStatusItem(t) {
      if (this._limitStatusItem.clear(), t && t.limited !== !1) {
        const e = {
          id: this.accessor.id,
          selector: "*",
          name: this.accessor.name,
          severity: Wa.Warning,
          label: this.accessor.label,
          detail: D(7469, null, t.limited),
          command: {
            id: nEI,
            arguments: [this.accessor.settingsId],
            title: iEI
          },
          accessibilityInfo: void 0,
          source: this.accessor.source,
          busy: !1
        };
        this._limitStatusItem.value = this.languageStatusService.addStatus(e);
      }
    }
  };
Ui.as(gf.Workbench).registerWorkbenchContribution(VJc, 3), E(), qn(), fo(), Oa(), Ve(), Fd(), hf(), $ta(), W8a(), Lt(), ss(), p2(), Vi(), kt();
var B8e = class {
  constructor(t, e, n, i) {
    this._editor = t, this._accessibilitySignalService = n, this._instaService = i, this._sessionDispoosables = new Pt(), this._ariaElement = document.createElement("span"), this._ariaElement.style.position = "fixed", this._ariaElement.className = "inlayhint-accessibility-element", this._ariaElement.tabIndex = 0, this._ariaElement.setAttribute("aria-description", D(7377, null)), this._ctxIsReading = B8e.IsReading.bindTo(e);
  }
  static get(t) {
    return t.getContribution(B8e.ID) ?? void 0;
  }
  dispose() {
    this._sessionDispoosables.dispose(), this._ctxIsReading.reset(), this._ariaElement.remove();
  }
  _reset() {
    ay(this._ariaElement), this._sessionDispoosables.clear(), this._ctxIsReading.reset();
  }
  async _read(t, e) {
    if (this._sessionDispoosables.clear(), this._ariaElement.isConnected || this._editor.getDomNode()?.appendChild(this._ariaElement), !this._editor.hasModel() || !this._ariaElement.isConnected) {
      this._ctxIsReading.set(!1);
      return;
    }
    const n = new Al();
    this._sessionDispoosables.add(n);
    for (const a of e) await a.resolve(n.token);
    if (n.token.isCancellationRequested) return;
    const i = this._editor.getModel(),
      r = [];
    let s = 0,
      o = !1;
    for (const a of e) {
      const l = i.getValueInRange({
        startLineNumber: t,
        startColumn: s + 1,
        endLineNumber: t,
        endColumn: a.hint.position.column
      });
      if (l.length > 0 && (r.push(l), s = a.hint.position.column - 1), s > 750) {
        r.push("\u2026"), o = !0;
        break;
      }
      const c = document.createElement("em"),
        {
          label: u
        } = a.hint;
      if (typeof u == "string") c.innerText = u;else for (const d of u) if (d.command) {
        const h = this._instaService.createInstance(Dqi, c, {
          href: hph(d.command),
          label: d.label,
          title: d.command.title
        }, void 0);
        this._sessionDispoosables.add(h);
      } else c.innerText += d.label;
      r.push(c);
    }
    o || r.push(i.getValueInRange({
      startLineNumber: t,
      startColumn: s + 1,
      endLineNumber: t,
      endColumn: Number.MAX_SAFE_INTEGER
    })), yE(this._ariaElement, ...r), this._ariaElement.focus(), this._ctxIsReading.set(!0), this._sessionDispoosables.add(si(this._ariaElement, "focusout", () => {
      this._reset();
    }));
  }
  startInlayHintsReading() {
    if (!this._editor.hasModel()) return;
    const t = this._editor.getPosition().lineNumber,
      e = J_e.get(this._editor)?.getInlayHintsForLine(t);
    !e || e.length === 0 ? this._accessibilitySignalService.playSignal(Nb.noInlayHints) : this._read(t, e);
  }
  stopInlayHintsReading() {
    this._reset(), this._editor.focus();
  }
};
B8e.IsReading = new pn("isReadingLineWithInlayHints", !1, {
  type: "boolean",
  description: D(7376, null)
}), B8e.ID = "editor.contrib.InlayHintsAccessibility", B8e = Ae([F(1, Dr), F(2, Fx), F(3, _n)], B8e), Ht(class extends fP {
  constructor() {
    super({
      id: "inlayHints.startReadingLineWithHint",
      title: xt(7378, "Read Line with Inline Hints"),
      precondition: ui.hasInlayHintsProvider,
      f1: !0
    });
  }
  runEditorCommand(e, n) {
    B8e.get(n)?.startInlayHintsReading();
  }
}), Ht(class extends fP {
  constructor() {
    super({
      id: "inlayHints.stopReadingLineWithHint",
      title: xt(7379, "Stop Inlay Hints Reading"),
      precondition: B8e.IsReading,
      f1: !0,
      keybinding: {
        weight: 100,
        primary: Xe.Escape
      }
    });
  }
  runEditorCommand(e, n) {
    B8e.get(n)?.stopInlayHintsReading();
  }
}), nv(B8e.ID, B8e, 4), E(), Lt(), Oa(), ss(), Da(), To(), Wm(), DF(), F$(), By(), Ip(), $o(), pb(), SE(), bi(), Gu(), Xn(), fo(), Xi(), sb(), vs(), v_(), na(), qt(), zxt(), kt(), ds(), ur(), _d(), Gs(), Ns(), jM(), N6e(), pM(), Ve();
var aEI = Xa("theme-selection-manage-extension", yt.gear, D(11266, null)),
  SZs = class {
    constructor(t, e, n, i, r, s, o, a, l) {
      this.getMarketplaceColorThemes = t, this.marketplaceQuery = e, this.extensionGalleryService = n, this.extensionManagementService = i, this.quickInputService = r, this.logService = s, this.progressService = o, this.extensionsWorkbenchService = a, this.dialogService = l, this._marketplaceExtensions = new Set(), this._marketplaceThemes = [], this._searchOngoing = !1, this._searchError = void 0, this._onDidChange = new Ze(), this._queryDelayer = new lW(200), this._installedExtensions = i.getInstalled().then(c => {
        const u = new Set();
        for (const d of c) u.add(d.identifier.id);
        return u;
      });
    }
    get themes() {
      return this._marketplaceThemes;
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    trigger(t) {
      this._tokenSource && (this._tokenSource.cancel(), this._tokenSource = void 0), this._queryDelayer.trigger(() => (this._tokenSource = new Al(), this.doSearch(t, this._tokenSource.token)));
    }
    async doSearch(t, e) {
      this._searchOngoing = !0, this._onDidChange.fire();
      try {
        const n = await this._installedExtensions,
          i = {
            text: `${this.marketplaceQuery} ${t}`,
            pageSize: 20
          },
          r = await this.extensionGalleryService.query(i, e);
        for (let s = 0; s < r.total && s < 1 && !e.isCancellationRequested; s++) {
          const o = this._marketplaceThemes.length,
            a = s === 0 ? r.firstPage : await r.getPage(s, e),
            l = [],
            c = [];
          for (let d = 0; d < a.length && !e.isCancellationRequested; d++) {
            const h = a[d];
            !n.has(h.identifier.id) && !this._marketplaceExtensions.has(h.identifier.id) && (this._marketplaceExtensions.add(h.identifier.id), l.push(this.getMarketplaceColorThemes(h.publisher, h.name, h.version)), c.push(h));
          }
          const u = await Promise.all(l);
          for (let d = 0; d < u.length; d++) {
            const h = c[d];
            for (const p of u[d]) this._marketplaceThemes.push({
              id: p.id,
              theme: p,
              label: p.label,
              description: `${h.displayName} \xB7 ${h.publisherDisplayName}`,
              galleryExtension: h,
              buttons: [KJc]
            });
          }
          o !== this._marketplaceThemes.length && (this._marketplaceThemes.sort((d, h) => d.label.localeCompare(h.label)), this._onDidChange.fire());
        }
      } catch (n) {
        Ra(n) || (this.logService.error("Error while searching for themes:", n), this._searchError = "message" in n ? n.message : String(n));
      } finally {
        this._searchOngoing = !1, this._onDidChange.fire();
      }
    }
    openQuickPick(t, e, n) {
      let i;
      const r = new Pt();
      return new Promise((s, o) => {
        const a = r.add(this.quickInputService.createQuickPick());
        a.items = [], a.sortByLabel = !1, a.matchOnDescription = !0, a.buttons = [this.quickInputService.backButton], a.title = "Marketplace Themes", a.placeholder = D(11267, null), a.canSelectMany = !1, r.add(a.onDidChangeValue(() => this.trigger(a.value))), r.add(a.onDidAccept(async l => {
          const c = a.selectedItems[0];
          if (c?.galleryExtension) {
            i = "selected", a.hide();
            const u = await this.installExtension(c.galleryExtension);
            n(u ? c.theme : e, !0);
          }
        })), r.add(a.onDidTriggerItemButton(l => {
          if (kZs(l.item)) {
            const c = l.item.theme?.extensionData?.extensionId;
            c ? this.extensionsWorkbenchService.openSearch(`@id:${c}`) : this.extensionsWorkbenchService.openSearch(`${this.marketplaceQuery} ${a.value}`);
          }
        })), r.add(a.onDidChangeActive(l => {
          i === void 0 && n(l[0]?.theme, !1);
        })), r.add(a.onDidHide(() => {
          i === void 0 && (n(e, !0), i = "cancelled"), s(i);
        })), r.add(a.onDidTriggerButton(l => {
          l === this.quickInputService.backButton && (i = "back", a.hide());
        })), r.add(this.onDidChange(() => {
          let l = this.themes;
          this._searchOngoing ? l = l.concat({
            label: "$(loading~spin) Searching for themes...",
            id: void 0,
            alwaysShow: !0
          }) : l.length === 0 && this._searchError && (l = [{
            label: `$(error) ${D(11268, null, this._searchError)}`,
            id: void 0,
            alwaysShow: !0
          }]);
          const c = a.activeItems[0]?.id,
            u = c ? l.find(d => kZs(d) && d.id === c) : void 0;
          a.items = l, u && (a.activeItems = [u]);
        })), this.trigger(t), a.show();
      }).finally(() => {
        r.dispose();
      });
    }
    async installExtension(t) {
      if (this.extensionsWorkbenchService.openSearch(`@id:${t.identifier.id}`), !(await this.dialogService.confirm({
        message: D(11269, null, t.displayName, t.publisherDisplayName),
        primaryButton: D(11270, null)
      })).confirmed) return !1;
      try {
        return await this.progressService.withProgress({
          location: 15,
          title: D(11271, null, t.displayName)
        }, async () => {
          await this.extensionManagementService.installFromGallery(t, {
            isMachineScoped: !1
          });
        }), !0;
      } catch (n) {
        return this.logService.error(`Problem installing extension ${t.identifier.id}`, n), !1;
      }
    }
    dispose() {
      this._tokenSource && (this._tokenSource.cancel(), this._tokenSource = void 0), this._queryDelayer.dispose(), this._marketplaceExtensions.clear(), this._marketplaceThemes.length = 0, this._onDidChange.dispose();
    }
  };
SZs = Ae([F(2, $D), F(3, hL), F(4, Pl), F(5, Ni), F(6, HS), F(7, O$), F(8, ud)], SZs);
var nQi = class {
  constructor(t, e, n, i, r, s, o, a) {
    this.options = t, this.setTheme = e, this.getMarketplaceColorThemes = n, this.quickInputService = i, this.extensionGalleryService = r, this.extensionsWorkbenchService = s, this.extensionResourceLoaderService = o, this.instantiationService = a;
  }
  async openQuickPick(t, e) {
    let n;
    this.extensionGalleryService.isEnabled() && ((await this.extensionResourceLoaderService.supportsExtensionGalleryResources()) && this.options.browseMessage ? (n = this.instantiationService.createInstance(SZs, this.getMarketplaceColorThemes.bind(this), this.options.marketplaceTag), t = [e5b(this.options.browseMessage, "marketplace"), ...t]) : t = [...t, {
      type: "separator"
    }, e5b(this.options.installMessage, "extensions")]);
    let i;
    const r = (o, a) => {
        i && clearTimeout(i), i = Ut.setTimeout(() => {
          i = void 0;
          const l = o ?? e;
          this.setTheme(l, a ? "auto" : "preview").then(void 0, c => {
            Sr(c), this.setTheme(e, void 0);
          });
        }, a ? 0 : 200);
      },
      s = o => {
        const a = new Pt();
        return new Promise((l, c) => {
          let u = !1;
          const d = t.findIndex(p => kZs(p) && p.id === o),
            h = a.add(this.quickInputService.createQuickPick({
              useSeparators: !0
            }));
          h.items = t, h.title = this.options.title, h.description = this.options.description, h.placeholder = this.options.placeholderMessage, h.activeItems = [t[d]], h.canSelectMany = !1, h.toggles = this.options.toggles, h.toggles?.forEach(p => {
            a.add(p.onChange(() => this.options.onToggle?.(p, h)));
          }), h.matchOnDescription = !0, a.add(h.onDidAccept(async p => {
            u = !0;
            const f = h.selectedItems[0];
            !f || f.configureItem ? !f || f.configureItem === "extensions" ? this.extensionsWorkbenchService.openSearch(`${this.options.marketplaceTag} ${h.value}`) : f.configureItem === "marketplace" && n && (await n.openQuickPick(h.value, e, r)) === "back" && (await s(void 0)) : r(f.theme, !0), h.hide(), l();
          })), a.add(h.onDidChangeActive(p => r(p[0]?.theme, !1))), a.add(h.onDidHide(() => {
            u || (r(e, !0), l()), h.dispose();
          })), a.add(h.onDidTriggerItemButton(p => {
            if (kZs(p.item)) {
              const f = p.item.theme?.extensionData?.extensionId;
              f ? this.extensionsWorkbenchService.openSearch(`@id:${f}`) : this.extensionsWorkbenchService.openSearch(`${this.options.marketplaceTag} ${h.value}`);
            }
          })), h.show();
        }).finally(() => {
          a.dispose();
        });
      };
    await s(e.id), n?.dispose();
  }
};
nQi = Ae([F(3, Pl), F(4, $D), F(5, O$), F(6, qVe), F(7, _n)], nQi);
var Q6b = "workbench.action.selectTheme";
Ht(class extends ln {
  constructor() {
    super({
      id: Q6b,
      title: xt(11302, "Color Theme"),
      category: Zi.Preferences,
      f1: !0,
      keybinding: {
        weight: 200,
        primary: Xl(wf, dt.CtrlCmd | Xe.KeyT),
        mac: {
          primary: Xl(ag, dt.CtrlCmd | Xe.KeyT)
        }
      }
    });
  }
  getTitle(t) {
    switch (t) {
      case Lg.DARK:
        return D(11272, null);
      case Lg.LIGHT:
        return D(11273, null);
      case Lg.HIGH_CONTRAST_DARK:
        return D(11274, null);
      case Lg.HIGH_CONTRAST_LIGHT:
        return D(11275, null);
      default:
        return D(11276, null);
    }
  }
  async run(t) {
    const e = t.get(M$),
      n = t.get(xy),
      i = e.getPreferredColorScheme();
    let r;
    i ? r = new fhe({
      title: D(11277, null),
      icon: yt.colorMode,
      isChecked: !1,
      ...CHe
    }) : r = new fhe({
      title: D(11278, null),
      icon: yt.colorMode,
      isChecked: !1,
      ...CHe
    });
    const s = {
        installMessage: D(11279, null),
        browseMessage: "$(plus) " + D(11280, null),
        placeholderMessage: this.getTitle(i),
        marketplaceTag: "category:themes",
        toggles: [r],
        onToggle: async (_, b) => {
          b.hide(), await n.openSettings({
            query: yh.DETECT_COLOR_SCHEME
          });
        }
      },
      o = (_, b) => e.setColorTheme(_, b),
      a = (_, b, y) => e.getMarketplaceColorThemes(_, b, y),
      c = t.get(_n).createInstance(nQi, s, o, a),
      u = await e.getColorThemes(),
      d = e.getColorTheme(),
      h = iQi(u.filter(_ => _.type === Lg.LIGHT), D(11281, null)),
      p = iQi(u.filter(_ => _.type === Lg.DARK), D(11282, null)),
      f = iQi(u.filter(_ => JAe(_.type)), D(11283, null));
    let g;
    switch (i) {
      case Lg.DARK:
        g = [...p, ...h, ...f];
        break;
      case Lg.HIGH_CONTRAST_DARK:
      case Lg.HIGH_CONTRAST_LIGHT:
        g = [...f, ...h, ...p];
        break;
      case Lg.LIGHT:
      default:
        g = [...h, ...p, ...f];
        break;
    }
    await c.openQuickPick(g, d);
  }
});
var Z6b = "workbench.action.selectIconTheme";
Ht(class extends ln {
  constructor() {
    super({
      id: Z6b,
      title: xt(11303, "File Icon Theme"),
      category: Zi.Preferences,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(M$),
      n = {
        installMessage: D(11284, null),
        placeholderMessage: D(11285, null),
        marketplaceTag: "tag:icon-theme"
      },
      i = (l, c) => e.setFileIconTheme(l, c),
      r = (l, c, u) => e.getMarketplaceFileIconThemes(l, c, u),
      o = t.get(_n).createInstance(nQi, n, i, r),
      a = [{
        type: "separator",
        label: D(11286, null)
      }, {
        id: "",
        theme: Tsn.noIconTheme,
        label: D(11287, null),
        description: D(11288, null)
      }, ...iQi(await e.getFileIconThemes())];
    await o.openQuickPick(a, e.getFileIconTheme());
  }
});
var J6b = "workbench.action.selectProductIconTheme";
Ht(class extends ln {
  constructor() {
    super({
      id: J6b,
      title: xt(11304, "Product Icon Theme"),
      category: Zi.Preferences,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(M$),
      n = {
        installMessage: D(11289, null),
        browseMessage: "$(plus) " + D(11290, null),
        placeholderMessage: D(11291, null),
        marketplaceTag: "tag:product-icon-theme"
      },
      i = (l, c) => e.setProductIconTheme(l, c),
      r = (l, c, u) => e.getMarketplaceProductIconThemes(l, c, u),
      o = t.get(_n).createInstance(nQi, n, i, r),
      a = [{
        type: "separator",
        label: D(11292, null)
      }, {
        id: TVi,
        theme: Rsn.defaultTheme,
        label: D(11293, null)
      }, ...iQi(await e.getProductIconThemes())];
    await o.openQuickPick(a, e.getProductIconTheme());
  }
}), us.registerCommand("workbench.action.previewColorTheme", async function (t, e, n) {
  const i = t.get(M$);
  let r = lEI(await i.getColorThemes(), e);
  r.length === 0 && (r = await i.getMarketplaceColorThemes(e.publisher, e.name, e.version));
  for (const s of r) if (!n || s.settingsId === n) return await i.setColorTheme(s, "preview"), s.settingsId;
});
function lEI(t, e) {
  return t.filter(({
    extensionData: n
  }) => n && n.extensionIsBuiltin && q0(n.extensionPublisher, e.publisher) && q0(n.extensionName, e.name));
}
function e5b(t, e) {
  return {
    id: void 0,
    label: t,
    alwaysShow: !0,
    buttons: [KJc],
    configureItem: e
  };
}
function kZs(t) {
  return t.type !== "separator";
}
function cEI(t) {
  const e = t.settingsId ?? void 0,
    n = {
      id: t.id,
      theme: t,
      label: t.label,
      description: t.description || (t.label === e ? void 0 : e)
    };
  return t.extensionData && (n.buttons = [KJc]), n;
}
function iQi(t, e) {
  const n = (r, s) => r.label.localeCompare(s.label),
    i = t.map(cEI).sort(n);
  return i.length > 0 && e && i.unshift({
    type: "separator",
    label: e
  }), i;
}
var KJc = {
  iconClass: ni.asClassName(aEI),
  tooltip: D(11294, null)
};
Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.generateColorTheme",
      title: xt(11305, "Generate Color Theme From Current Settings"),
      category: Zi.Developer,
      f1: !0
    });
  }
  run(t) {
    const n = t.get(M$).getColorTheme(),
      r = Ui.as(Iai.ColorContribution).getColors().filter(u => !u.deprecationMessage).map(u => u.id).sort(),
      s = {},
      o = [];
    for (const u of r) {
      const d = n.getColor(u, !1);
      d ? s[u] = hs.Format.CSS.formatHexA(d, !0) : o.push(u);
    }
    const a = [];
    for (const u of o) {
      const d = n.getColor(u);
      d ? s["__" + u] = hs.Format.CSS.formatHexA(d, !0) : a.push(u);
    }
    for (const u of a) s["__" + u] = null;
    let l = JSON.stringify({
      $schema: LCb,
      type: n.type,
      colors: s,
      tokenColors: n.tokenColors.filter(u => !!u.scope)
    }, null, "	");
    return l = l.replace(/\"__/g, '//"'), t.get(mr).openEditor({
      resource: void 0,
      contents: l,
      languageId: "jsonc",
      options: {
        pinned: !0
      }
    });
  }
});
var uEI = "workbench.action.toggleLightDarkThemes";
Ht(class extends ln {
  constructor() {
    super({
      id: uEI,
      title: xt(11306, "Toggle between Light/Dark Themes"),
      category: Zi.Preferences,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(M$),
      n = t.get(fi),
      i = t.get($r),
      r = t.get(xy);
    if (n.getValue(yh.DETECT_COLOR_SCHEME)) {
      const l = D(11295, null, yh.DETECT_COLOR_SCHEME);
      i.prompt(ii.Info, l, [{
        label: D(11296, null),
        run: () => r.openUserSettings({
          query: yh.DETECT_COLOR_SCHEME
        })
      }]);
      return;
    }
    const s = e.getColorTheme();
    let o = yh.PREFERRED_DARK_THEME;
    switch (s.type) {
      case Lg.LIGHT:
        o = yh.PREFERRED_DARK_THEME;
        break;
      case Lg.DARK:
        o = yh.PREFERRED_LIGHT_THEME;
        break;
      case Lg.HIGH_CONTRAST_LIGHT:
        o = yh.PREFERRED_HC_DARK_THEME;
        break;
      case Lg.HIGH_CONTRAST_DARK:
        o = yh.PREFERRED_HC_LIGHT_THEME;
        break;
    }
    const a = n.getValue(o);
    if (a && typeof a == "string") {
      const l = (await e.getColorThemes()).find(c => c.settingsId === a);
      l && e.setColorTheme(l.id, "auto");
    }
  }
});
var dEI = "workbench.action.browseColorThemesInMarketplace";
Ht(class extends ln {
  constructor() {
    super({
      id: dEI,
      title: xt(11307, "Browse Color Themes in Marketplace"),
      category: Zi.Preferences,
      f1: !0
    });
  }
  async run(t) {
    const e = "category:themes",
      n = t.get(M$),
      i = t.get($D),
      r = t.get(qVe),
      s = t.get(_n);
    if (!i.isEnabled() || !(await r.supportsExtensionGalleryResources())) return;
    const o = n.getColorTheme(),
      a = (d, h, p) => n.getMarketplaceColorThemes(d, h, p);
    let l;
    const c = (d, h) => {
      l && clearTimeout(l), l = Ut.setTimeout(() => {
        l = void 0;
        const p = d ?? o;
        n.setColorTheme(p, h ? "auto" : "preview").then(void 0, f => {
          Sr(f), n.setColorTheme(o, void 0);
        });
      }, h ? 0 : 200);
    };
    await s.createInstance(SZs, a, e).openQuickPick("", n.getColorTheme(), c).then(void 0, Sr);
  }
});
var rQi = new Nt("ThemesSubMenu");
Gi.appendMenuItem(Nt.GlobalActivity, {
  title: D(11297, null),
  submenu: rQi,
  group: "2_configuration",
  order: 7
}), Gi.appendMenuItem(Nt.MenubarPreferencesMenu, {
  title: D(11298, null),
  submenu: rQi,
  group: "2_configuration",
  order: 7
}), Gi.appendMenuItem(rQi, {
  command: {
    id: Q6b,
    title: D(11299, null)
  },
  order: 1
}), Gi.appendMenuItem(rQi, {
  command: {
    id: Z6b,
    title: D(11300, null)
  },
  order: 3
}), Gi.appendMenuItem(rQi, {
  command: {
    id: J6b,
    title: D(11301, null)
  },
  order: 4
}), E(), E(), Ri(), Lt(), Jf(), To(), KVe();
var hEI = Ui.as(_p.Configuration);
hEI.registerConfiguration({
  id: "update",
  order: 15,
  title: D(2610, null),
  type: "object",
  properties: {
    "update.mode": {
      type: "string",
      enum: ["none", "manual", "start", "default", "silentlyApplyOnQuit"],
      default: "default",
      scope: 1,
      markdownDescription: D(2611, null),
      tags: ["usesOnlineServices"],
      description: D(2612, null),
      enumDescriptions: [D(2613, null), D(2614, null), D(2615, null), D(2616, null), D(2617, null)],
      policy: {
        name: "UpdateMode",
        minimumVersion: "1.67"
      }
    },
    "update.channel": {
      type: "string",
      default: "default",
      scope: 1,
      description: D(2618, null),
      deprecationMessage: D(2619, null, "update.mode")
    },
    "update.enableWindowsBackgroundUpdates": {
      type: "boolean",
      default: !0,
      scope: 1,
      title: D(2620, null),
      description: D(2621, null),
      included: La && !ih
    },
    [Bct]: {
      type: "string",
      default: "stable",
      scope: 1,
      description: D(2622, null)
    },
    [Uct]: {
      type: "string",
      default: "",
      scope: 1,
      description: D(2623, null)
    }
  }
}), Lt(), To(), sa(), Wm(), ss(), E(), Lt(), rb(), Ve(), Sn(), qt(), Ns(), kt(), kc(), E(), Ns(), xY(), Ve();
var YJc = 0;
function pEI() {
  return YJc++, On(() => {
    YJc--;
  });
}
function mEI() {
  return YJc > 0;
}