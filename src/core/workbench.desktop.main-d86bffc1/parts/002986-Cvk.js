function Cvk(e) {
  const [t] = Fb(),
    n = He(() => {
      const c = e.footer;
      return typeof c == "function" ? c() : c;
    });
  let i = null,
    r = !1;
  const s = () => {
      const c = Qp(),
        l = c.getChildren(),
        u = [];
      for (const g of l) drn(g) && u.push(g);
      const h = l[l.length - 1],
        p = drn(h);
      if (u.length === 0) c.append(mTa());else {
        if (u.length === 1 && p) return;
        for (const g of u) g.remove();
        c.append(mTa());
      }
    },
    o = () => {
      const l = Qp().getChildren();
      for (const u of l) drn(u) && u.remove();
    },
    a = c => {
      i !== null && (clearTimeout(i), i = null), i = setTimeout(() => {
        i = null, !r && (r = !0, t.update(() => {
          c ? s() : o();
        }, {
          discrete: !0
        }), r = !1);
      }, 0);
    };
  return sn(() => {
    const c = !!n(),
      l = t.registerUpdateListener(({
        editorState: u
      }) => {
        r || u.read(() => {
          const p = Qp().getChildren(),
            g = [];
          for (const b of p) drn(b) && g.push(b);
          const f = p[p.length - 1],
            v = drn(f);
          c ? (g.length === 0 || g.length > 1 || !v) && a(!0) : g.length > 0 && a(!1);
        });
      });
    a(c), Rn(() => {
      l(), i !== null && (clearTimeout(i), i = null);
    });
  }), null;
}
function Tvk(e, t) {
  const n = [];
  let i = 0;
  for (const r of t) {
    if (r.startIndex > i) {
      const s = e.slice(i, r.startIndex);
      s && s.trim().length > 0 && n.push({
        type: "text",
        content: s
      });
    }
    n.push({
      type: "codeBlock",
      content: r
    }), i = r.endIndex;
  }
  if (i < e.length) {
    const r = e.slice(i);
    r && r.trim().length > 0 && n.push({
      type: "text",
      content: r
    });
  }
  return n;
}
function Evk(e) {
  const {
      header: t,
      content: n
    } = e,
    i = t.info.language ?? "",
    r = IMt(i);
  return r.setCodeText(n), t.info.filePath && r.setFilePath(t.info.filePath), t.info.autoApplyType && r.setAutoApplyType(t.info.autoApplyType), t.info.clickable && r.setIsClickable(!0), t.backtickCount !== void 0 && r.setBacktickCount(t.backtickCount), t.indentation !== void 0 && r.setIndentation(t.indentation), t.info.startLine !== void 0 && r.setStartLine(t.info.startLine), t.info.endLine !== void 0 && r.setEndLine(t.info.endLine), r;
}
function Ivk(e, t) {
  const n = e.getChildren(),
    i = n[n.length - 1];
  if (Bb(i)) {
    const r = i.getLastDescendant();
    let s = null;
    if (kT(r)) s = r;else if (kT(r?.getParent())) s = r.getParent();else {
      let o = r;
      for (; o && !kT(o);) o = o.getParent();
      kT(o) && (s = o);
    }
    if (s) {
      s.append(t);
      return;
    }
  }
  e.append(t);
}
function xvk(e, t) {
  if (t.length === 0) return;
  const n = e.getLastChild(),
    i = t[0];
  if (Bb(n) && Bb(i)) {
    const r = n,
      s = i;
    if (r.getListType() === s.getListType()) {
      const o = s.getChildren();
      for (const a of o) r.append(a);
      for (let a = 1; a < t.length; a++) e.append(t[a]);
      return;
    }
  }
  if (Wet(n) && Wet(i)) {
    const r = n,
      o = i.getChildren();
    for (const a of o) r.append(a);
    for (let a = 1; a < t.length; a++) e.append(t[a]);
    return;
  }
  for (const r of t) e.append(r);
}
function RPm(e, t) {
  const n = Qp();
  n.clear();
  const i = Nfk(t);
  try {
    const s = pvk(t);
    qIr.set(e, s);
  } catch {
    qIr.set(e, "    ");
  }
  if (i.length === 0) {
    rPm(t, kTa());
    return;
  }
  const r = Tvk(t, i);
  for (const s of r) if (s.type === "text") {
    const o = qIr.get(e) ?? "    ",
      c = gvk(s.content, o, "    "),
      l = Lx();
    rPm(c, kTa(), l);
    const u = l.getChildren();
    xvk(n, u);
  } else {
    const o = s.content,
      a = Evk(o);
    Ivk(n, a);
  }
}
function Avk(e) {
  const t = {
      dependencies: [TFe],
      export: c => {
        if (!GH(c)) return null;
        const l = c.getCodeText(),
          u = c.getLanguage() || "",
          h = c.getBacktickCount() ?? 3,
          p = {
            language: u,
            filePath: c.getFilePath() ?? void 0,
            startLine: c.getStartLine(),
            endLine: c.getEndLine(),
            autoApplyType: c.getAutoApplyType(),
            clickable: c.getIsClickable()
          },
          g = {
            rawHeader: "",
            backtickCount: h,
            indentation: c.getIndentation() ?? 0,
            info: p
          };
        return pPm(g, l);
      },
      regExp: /$^/,
      replace: () => {},
      type: "element"
    },
    n = {
      dependencies: [TFe],
      export: c => {
        if (!GH(c)) return null;
        const l = c.getCodeText(),
          u = c.getLanguage() || "",
          h = c.getBacktickCount() ?? 3,
          p = {
            language: u,
            filePath: c.getFilePath() ?? void 0,
            startLine: c.getStartLine(),
            endLine: c.getEndLine(),
            autoApplyType: c.getAutoApplyType(),
            clickable: c.getIsClickable()
          },
          g = {
            rawHeader: "",
            backtickCount: h,
            indentation: c.getIndentation() ?? 0,
            info: p
          };
        return `
${pPm(g, l)}
`;
      },
      importRegExp: /$^/,
      regExp: /$^/,
      replace: (c, l) => {},
      trigger: "",
      type: "text-match"
    },
    i = "__FOOTER_INLINE__",
    r = {
      dependencies: [GIr],
      export: c => drn(c) ? i : null,
      regExp: /$^/,
      replace: () => {},
      type: "element"
    },
    s = [...kTa(), t, r, n];
  let o = Tfk(s);
  o = o.replace(/\r?\n\r?\n__FOOTER_INLINE__$/, "").replace(/__FOOTER_INLINE__$/, "").replace(/\r?\n+$/, ""), o = o.replace(/(```[\t ]*)\r?\n\r?\n(```)/g, `$1
$2`);
  const a = qIr.get(e) ?? "    ";
  return mvk(o, a);
}
function Rvk(e) {
  const [t] = Fb(),
    [n, i] = $t(!1),
    [r, s] = $t(void 0);
  return sn(() => {
    e.initialMarkdown && !n() && (t.update(() => {
      const o = Qp();
      o.clear(), RPm(t, e.initialMarkdown), o.selectStart();
    }, {
      tag: "preserve-focus"
    }), requestAnimationFrame(() => {
      const o = t.getRootElement();
      o && (o.scrollTop = 0, o.closest(".markdown-lexical-editor-container")?.scrollTo?.(0, 0));
    }), i(!0), s(e.initialMarkdown));
  }), sn(() => {
    const o = e.markdown;
    if (o && o !== r() && n()) {
      const a = t.getRootElement(),
        c = a?.scrollTop ?? 0;
      t.update(() => {
        Qp().clear(), RPm(t, o);
      }), a && requestAnimationFrame(() => {
        a.scrollTop = c;
      }), s(o);
    }
  }), sn(() => {
    e.setEditor?.(t);
  }), null;
}
function Mvk() {
  const [e] = Fb(),
    t = He(() => () => {
      let i = !1;
      return e.getEditorState().read(() => {
        const r = dl();
        if (!r || !kc(r)) return;
        let o = r.anchor.getNode();
        for (; o;) {
          if (GH(o)) {
            i = !0;
            break;
          }
          const a = o.getParent();
          if (!a) break;
          o = a;
        }
      }), i;
    }),
    n = He(() => i => t()() ? (i.preventDefault(), i.stopPropagation(), e.update(() => {
      const r = dl();
      if (r && kc(r)) {
        const s = vte();
        r.insertNodes([s]);
      }
    }), !0) : !1);
  return sn(() => {
    const i = n(),
      r = e.registerCommand(b8e, i, Bf);
    return () => {
      r();
    };
  }), null;
}
function Dvk() {
  const [e] = Fb();
  return sn(() => {
    const t = e.registerCommand(ZLn, n => {
      const i = dl();
      if (!kc(i) || !i.isCollapsed() || n.shiftKey) return !1;
      const r = i.anchor.getNode();
      if (!_l(r) || !r.hasFormat("code")) return !1;
      const s = i.anchor.offset,
        o = r.getTextContentSize();
      return s !== o ? !1 : (n.preventDefault(), n.stopPropagation(), e.update(() => {
        const a = q_(" ");
        r.insertAfter(a), a.select(1, 1);
        const c = dl();
        kc(c) && c.formatText("code");
      }), !0);
    }, Bf);
    return () => t();
  }), null;
}
var Pvk = Et("<div class=global-command-preview-editor><div class=global-command-preview-editor__content>");
function Lvk(e, t, n) {
  return {
    ...IS(() => _e(Nvk, {
      input: n
    }), e, t),
    focus: () => {}
  };
}
function Nvk(e) {
  const t = xr();
  return (() => {
    var n = Pvk(),
      i = n.firstChild;
    return Fe(i, _e(kvk, {
      get initialMarkdown() {
        return e.input.getContent();
      },
      editable: !1,
      class: "global-command-preview-editor__richtext",
      style: {
        "--markdown-lexical-editor-max-width": "800px",
        "--markdown-lexical-editor-placeholder-top": "32px"
      },
      contentStyle: {
        "padding-top": "32px",
        "padding-bottom": "64px"
      },
      vsContext: t
    })), n;
  })();
}
var prn = class extends jx {
  constructor(e, t, n, i) {
    super(prn.ID, e, t, n), this.instantiationService = i, this.rendering = this._register(new on());
  }
  createEditor(e) {}
  async setInput(e, t, n, i) {
    await super.setInput(e, t, n, i), this.rendering.clear();
    const r = this.getContainer();
    r && (r.tabIndex = 0, r.setAttribute("role", "document"), r.style.outline = "none", this.rendering.value = Lvk(r, this.instantiationService, e));
  }
  focus() {
    super.focus(), this.rendering.value?.focus(), this.getContainer()?.focus();
  }
  layout(e) {}
  clearInput() {
    super.clearInput(), this.rendering.clear();
  }
};
prn.ID = "globalCommandPreviewEditor", prn = re([C(1, Gr), C(2, _n), C(3, wt)], prn), I(), Bx(), Si(), ga(), Qt();
var Ovk = "cursor-command-preview",
  wTa = class Uri extends p0 {
    constructor(t, n) {
      super(), this._commandName = t, this._content = n, this._resource = Ae.from({
        scheme: Ovk,
        authority: "global",
        path: `/${t}.md`
      });
    }
    get typeId() {
      return Uri.TypeID;
    }
    get editorId() {
      return Uri.EditorID;
    }
    get resource() {
      return this._resource;
    }
    getName() {
      return `/${this._commandName}`;
    }
    getDescription() {
      return "Global Command Preview";
    }
    getTitle() {
      return du(this._resource.path);
    }
    getIcon() {
      return Oe.markdown;
    }
    getContent() {
      return this._content;
    }
    async save(t, n) {}
    async revert(t, n) {}
    async resolve() {
      return null;
    }
    toUntyped() {
      return {
        resource: this.resource,
        options: {
          override: Uri.EditorID
        }
      };
    }
    matches(t) {
      return super.matches(t) ? !0 : t instanceof Uri && t.resource.toString() === this.resource.toString();
    }
  };
wTa.TypeID = "workbench.input.globalCommandPreview", wTa.EditorID = "workbench.editor.globalCommandPreview";
var CTa = wTa,
  Fvk = class {
    canSerialize(e) {
      return !1;
    }
    serialize(e) {}
    deserialize(e, t) {}
  };
yn.as(Bh.EditorPane).registerEditorPane(ZS.create(prn, prn.ID, "Global Command Preview"), [new uc(CTa)]), yn.as(Bh.EditorFactory).registerEditorSerializer(CTa.TypeID, Fvk), I(), ut(), SZ(), pr(), I(), ut(), pr(), we(), ao(), SZ(), tc();
var cje = class {
  constructor(e, t) {
    this.quickInputService = e, this.keybindingService = t, this.registry = yn.as(aH.Quickaccess);
  }
  provide(e) {
    const t = new We();
    return t.add(e.onDidAccept(() => {
      const [n] = e.selectedItems;
      n && this.quickInputService.quickAccess.show(n.prefix, {
        preserveValue: !0
      });
    })), t.add(e.onDidChangeValue(n => {
      const i = this.registry.getQuickAccessProvider(n.substr(cje.PREFIX.length));
      i && i.prefix && i.prefix !== cje.PREFIX && this.quickInputService.quickAccess.show(i.prefix, {
        preserveValue: !0
      });
    })), e.items = this.getQuickAccessProviders().filter(n => n.prefix !== cje.PREFIX), t;
  }
  getQuickAccessProviders() {
    return this.registry.getQuickAccessProviders().sort((t, n) => t.prefix.localeCompare(n.prefix)).flatMap(t => this.createPicks(t));
  }
  createPicks(e) {
    return e.helpEntries.map(t => {
      const n = t.prefix || e.prefix,
        i = n || "\u2026";
      return {
        prefix: n,
        label: i,
        keybinding: t.commandId ? this.keybindingService.lookupKeybinding(t.commandId) : void 0,
        ariaLabel: k(2189, null, i, t.description),
        description: t.description
      };
    });
  }
};
cje.PREFIX = "?", cje = re([C(0, Vs), C(1, Yr)], cje), I(), e_(), gn(), Si(), eG(), Hr(), qn(), Ar(), I(), eG(), nvt();
var Bvk = class extends jSe {
  constructor(e, t, n, i, r) {
    super(e, t, n, i, r);
  }
  getCodeEditorCommandPicks() {
    const e = this.activeTextEditorControl;
    if (!e) return [];
    const t = [];
    for (const n of e.getSupportedActions()) {
      let i;
      n.metadata?.description && (ekn(n.metadata.description) ? i = n.metadata.description : i = {
        original: n.metadata.description,
        value: n.metadata.description
      }), t.push({
        commandId: n.id,
        commandAlias: n.alias,
        commandDescription: i,
        label: vse(n.label) || n.id
      });
    }
    return t;
  }
};
ut(), nvt(), ni(), wi(), Sn(), jc(), nt(), ao(), Xa(), Vhe(), SZ(), tc(), Vn(), Gc(), $i(), mc(), QS(), dn();
var lje = class extends Bvk {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super({
      showAlias: !Jle.isDefaultVariant(),
      noResultsPick: () => ({
        label: k(8829, null),
        commandId: ""
      })
    }, i, r, s, o), this.editorService = e, this.menuService = t, this.extensionService = n, this.configurationService = a, this.editorGroupService = c, this.preferencesService = l, this.productService = u, this.aiRelatedInformationService = h, this.contextKeyService = p, this.useAiRelatedInfo = !1, this.extensionRegistrationRace = op(this.extensionService.whenInstalledExtensionsRegistered(), 800), this._register(a.onDidChangeConfiguration(g => this.updateOptions(g))), this.updateOptions();
  }
  get activeTextEditorControl() {
    return this.editorService.activeTextEditorControl;
  }
  get defaultFilterValue() {
    if (this.configuration.preserveInput) return oqt.LAST;
  }
  get configuration() {
    const e = this.configurationService.getValue().workbench.commandPalette;
    return {
      preserveInput: e.preserveInput,
      experimental: e.experimental
    };
  }
  updateOptions(e) {
    if (e && !e.affectsConfiguration("workbench.commandPalette.experimental")) return;
    const t = this.configuration,
      n = t.experimental.suggestCommands && this.productService.commandPaletteSuggestedCommandIds?.length ? new Set(this.productService.commandPaletteSuggestedCommandIds) : void 0;
    this.options.suggestedCommandIds = n, this.useAiRelatedInfo = t.experimental.enableNaturalLanguageSearch;
  }
  async getCommandPicks(e) {
    return await this.extensionRegistrationRace, e.isCancellationRequested ? [] : [...this.getCodeEditorCommandPicks(), ...this.getGlobalCommandPicks()].map(n => ({
      ...n,
      buttons: [{
        iconClass: Ft.asClassName(Oe.gear),
        tooltip: k(8830, null)
      }],
      trigger: () => (this.preferencesService.openGlobalKeybindingSettings(!1, {
        query: QOS(n.commandId, n.commandWhen)
      }), cH.CLOSE_PICKER)
    }));
  }
  hasAdditionalCommandPicks(e, t) {
    return !(!this.useAiRelatedInfo || t.isCancellationRequested || e === "" || !this.aiRelatedInformationService.isEnabled());
  }
  async getAdditionalCommandPicks(e, t, n, i) {
    if (!this.hasAdditionalCommandPicks(n, i)) return [];
    let r;
    try {
      await $l(lje.AI_RELATED_INFORMATION_DEBOUNCE, i), r = await this.getRelatedInformationPicks(e, t, n, i);
    } catch {
      return [];
    }
    return (t.length || r.length) && r.push({
      type: "separator"
    }), r;
  }
  async getRelatedInformationPicks(e, t, n, i) {
    const r = await this.aiRelatedInformationService.getRelatedInformation(n, [Jea.CommandInformation], i);
    r.sort((a, c) => c.weight - a.weight);
    const s = new Set(t.map(a => a.commandId)),
      o = new Array();
    for (const a of r) {
      if (o.length === lje.AI_RELATED_INFORMATION_MAX_PICKS) break;
      const c = e.find(l => l.commandId === a.command && !s.has(l.commandId));
      c && o.push(c);
    }
    return o;
  }
  getGlobalCommandPicks() {
    const e = [],
      t = this.editorService.activeEditorPane?.scopedContextKeyService ?? this.editorGroupService.activeGroup?.scopedContextKeyService ?? this.contextKeyService,
      i = this.menuService.getMenuActions(Le.CommandPalette, t).reduce((r, [, s]) => [...r, ...s], []).filter(r => r instanceof iv && r.enabled);
    for (const r of i) {
      let s = (typeof r.item.title == "string" ? r.item.title : r.item.title.value) || r.item.id;
      const o = typeof r.item.category == "string" ? r.item.category : r.item.category?.value;
      o && (s = k(8831, null, o, s));
      const a = typeof r.item.title != "string" ? r.item.title.original : void 0,
        c = o && r.item.category && typeof r.item.category != "string" ? r.item.category.original : void 0,
        l = a && o ? c ? `${c}: ${a}` : `${o}: ${a}` : a,
        u = r.item.metadata?.description,
        h = u === void 0 || ekn(u) ? u : {
          value: u,
          original: u
        };
      e.push({
        commandId: r.item.id,
        commandWhen: r.item.precondition?.serialize(),
        commandAlias: l,
        label: vse(s),
        commandDescription: h
      });
    }
    return e;
  }
};
lje.AI_RELATED_INFORMATION_MAX_PICKS = 5, lje.AI_RELATED_INFORMATION_DEBOUNCE = 200, lje = re([C(0, hn), C(1, hu), C(2, Ua), C(3, wt), C(4, Yr), C(5, Wn), C(6, Mc), C(7, qt), C(8, ys), C(9, sg), C(10, Ko), C(11, kGn), C(12, Tn)], lje);
var MPm = class Qtg extends vt {
  constructor() {
    super({
      id: Qtg.ID,
      title: De(8835, "Show All Commands"),
      keybinding: {
        weight: 200,
        when: void 0,
        primary: w5 ? void 0 : Me.CtrlCmd | Me.Shift | ve.KeyP,
        secondary: [ve.F1]
      },
      f1: !0
    });
  }
  async run(t) {
    t.get(Vs).quickAccess.show(lje.PREFIX);
  }
};
MPm.ID = "workbench.action.showCommands";
var mrn = MPm,
  Uvk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.clearCommandHistory",
        title: De(8836, "Clear Command History"),
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(qt),
        n = e.get(_n),
        i = e.get(Mc);
      if (U1.getConfiguredCommandHistoryLength(t) > 0) {
        const {
          confirmed: s
        } = await i.confirm({
          type: "warning",
          message: k(8832, null),
          detail: k(8833, null),
          primaryButton: k(8834, null)
        });
        if (!s) return;
        U1.clearHistory(t, n);
      }
    }
  };
ni(), dn(), Id(), wd();
var DPm = yn.as(aH.Quickaccess);
DPm.registerQuickAccessProvider({
  ctor: cje,
  prefix: cje.PREFIX,
  placeholder: k(8837, null, cje.PREFIX),
  helpEntries: [{
    description: k(8838, null),
    commandCenterOrder: 70,
    commandCenterLabel: k(8839, null)
  }]
}), DPm.registerQuickAccessProvider({
  ctor: lje,
  prefix: lje.PREFIX,
  contextKey: "inCommandsPicker",
  placeholder: k(8840, null),
  helpEntries: [{
    description: k(8841, null),
    commandId: mrn.ID,
    commandCenterOrder: 20
  }]
}), Fn.appendMenuItem(Le.MenubarViewMenu, {
  group: "1_open",
  command: {
    id: mrn.ID,
    title: k(8842, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarHelpMenu, {
  group: "1_welcome",
  command: {
    id: mrn.ID,
    title: k(8843, null)
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarGoMenu, {
  group: "5_infile_nav",
  command: {
    id: "workbench.action.gotoLine",
    title: k(8844, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.GlobalActivity, {
  group: "1_command",
  command: {
    id: mrn.ID,
    title: k(8845, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.EditorContext, {
  group: "z_commands",
  when: he.and(mn.editorSimpleInput.toNegated(), he.notEquals(nI.key, !0)),
  command: {
    id: mrn.ID,
    title: k(8846, null)
  },
  order: 1
}), Ye(Uvk), Ye(mrn), I(), ut(), SZ(), pr(), I(), ut(), tc(), Vhe(), bd(), Op(), OA(), rg(), dn(), Ky(), Ls(), ao(), ni(), Hr(), Uu(), Gx();
var Lct = class extends Ote {
  constructor(e, t, n, i, r, s, o, a) {
    super(Lct.PREFIX, {
      noResultsPick: {
        label: k(8850, null),
        containerLabel: ""
      }
    }), this.viewDescriptorService = e, this.viewsService = t, this.outputService = n, this.terminalService = i, this.terminalGroupService = r, this.debugService = s, this.paneCompositeService = o, this.contextKeyService = a;
  }
  _getPicks(e) {
    const t = this.doGetViewPickItems().filter(s => e ? (s.highlights = {
        label: kee(e, s.label, !0) ?? void 0
      }, s.highlights.label || Xvn(s.containerLabel, e)) : !0),
      n = new Map();
    for (const s of t) n.has(s.label) || n.set(s.label, s.containerLabel);
    const i = [];
    let r;
    for (const s of t) {
      if (r !== s.containerLabel) {
        r = s.containerLabel;
        let o;
        n.has(r) ? o = `${n.get(r)} / ${r}` : o = r, i.push({
          type: "separator",
          label: o
        });
      }
      i.push(s);
    }
    return i;
  }
  doGetViewPickItems() {
    const e = [],
      t = (s, o) => {
        const a = this.viewDescriptorService.getViewContainerModel(o),
          c = [];
        for (const l of a.allViewDescriptors) this.contextKeyService.contextMatchesRules(l.when) && c.push({
          label: l.name.value,
          containerLabel: a.title,
          accept: () => this.viewsService.openView(l.id, !0)
        });
        return c;
      },
      n = (s, o) => {
        const a = this.paneCompositeService.getPaneComposites(s),
          c = this.paneCompositeService.getVisiblePaneCompositeIds(s);
        a.sort((l, u) => {
          let h = c.findIndex(g => l.id === g),
            p = c.findIndex(g => u.id === g);
          return h < 0 && (h = a.indexOf(l) + c.length), p < 0 && (p = a.indexOf(u) + c.length), h - p;
        });
        for (const l of a) if (this.includeViewContainer(l)) {
          const u = this.viewDescriptorService.getViewContainerById(l.id);
          u && e.push({
            label: this.viewDescriptorService.getViewContainerModel(u).title,
            containerLabel: o,
            accept: () => this.paneCompositeService.openPaneComposite(l.id, s, !0)
          });
        }
      };
    n(0, k(8851, null)), n(1, k(8852, null)), n(2, k(8853, null));
    const i = s => {
      const o = this.paneCompositeService.getPaneComposites(s);
      for (const a of o) {
        const c = this.viewDescriptorService.getViewContainerById(a.id);
        c && e.push(...t(a, c));
      }
    };
    i(0), i(1), i(2), this.terminalGroupService.groups.forEach((s, o) => {
      s.terminalInstances.forEach((a, c) => {
        const l = k(8854, null, `${o + 1}.${c + 1}`, a.title);
        e.push({
          label: l,
          containerLabel: k(8855, null),
          accept: async () => {
            await this.terminalGroupService.showPanel(!0), this.terminalService.setActiveInstance(a);
          }
        });
      });
    }), this.debugService.getModel().getSessions(!0).filter(s => s.hasSeparateRepl()).forEach((s, o) => {
      const a = s.name;
      e.push({
        label: a,
        containerLabel: k(8856, null),
        accept: async () => {
          await this.debugService.focusStackFrame(void 0, void 0, s, {
            explicit: !0
          }), this.viewsService.isViewVisible(zR) || (await this.viewsService.openView(zR, !0));
        }
      });
    });
    const r = this.outputService.getChannelDescriptors();
    for (const s of r) e.push({
      label: s.label,
      containerLabel: k(8857, null),
      accept: () => this.outputService.showChannel(s.id)
    });
    return e;
  }
  includeViewContainer(e) {
    const t = this.viewDescriptorService.getViewContainerById(e.id);
    return t?.hideIfEmpty ? this.viewDescriptorService.getViewContainerModel(t).activeViewDescriptors.length > 0 : !0;
  }
};
Lct.PREFIX = "view ", Lct = re([C(0, ah), C(1, Oc), C(2, Vk), C(3, Af), C(4, rP), C(5, nu), C(6, UC), C(7, Tn)], Lct);
var PPm = class Jtg extends vt {
  constructor() {
    super({
      id: Jtg.ID,
      title: De(8858, "Open View"),
      category: Kn.View,
      f1: !0
    });
  }
  async run(t) {
    t.get(Vs).quickAccess.show(Lct.PREFIX);
  }
};
PPm.ID = "workbench.action.openView";
var TTa = PPm,
  ETa = class FLr extends vt {
    constructor() {
      super({
        id: FLr.ID,
        title: De(8859, "Quick Open View"),
        category: Kn.View,
        f1: !1,
        keybinding: {
          weight: 200,
          when: void 0,
          ...FLr.KEYBINDING
        }
      });
    }
    async run(t) {
      const n = t.get(Yr),
        i = t.get(Vs),
        r = n.lookupKeybindings(FLr.ID);
      i.quickAccess.show(Lct.PREFIX, {
        quickNavigateConfiguration: {
          keybindings: r
        },
        itemActivation: rG.FIRST
      });
    }
  };
ETa.ID = "workbench.action.quickOpenView", ETa.KEYBINDING = {
  primary: Me.CtrlCmd | ve.KeyQ,
  mac: {
    primary: Me.WinCtrl | ve.KeyQ
  },
  linux: {
    primary: 0
  }
};
var LPm = ETa;
ni(), Hr(), dn(), aEe(), ob(), yn.as(aH.Quickaccess).registerQuickAccessProvider({
  ctor: Lct,
  prefix: Lct.PREFIX,
  contextKey: "inViewsPicker",
  placeholder: k(8847, null),
  helpEntries: [{
    description: k(8848, null),
    commandId: TTa.ID
  }]
}), Fn.appendMenuItem(Le.MenubarViewMenu, {
  group: "1_open",
  command: {
    id: TTa.ID,
    title: k(8849, null)
  },
  order: 2
}), Ye(TTa), Ye(LPm);
var $vk = "inViewsPicker",
  NPm = he.and(eae, he.has($vk)),
  grn = LPm.KEYBINDING,
  OPm = "workbench.action.quickOpenNavigateNextInViewPicker";
rs.registerCommandAndKeybindingRule({
  id: OPm,
  weight: 250,
  handler: tye(OPm, !0),
  when: NPm,
  primary: grn.primary,
  linux: grn.linux,
  mac: grn.mac
});
var FPm = "workbench.action.quickOpenNavigatePreviousInViewPicker";
rs.registerCommandAndKeybindingRule({
  id: FPm,
  weight: 250,
  handler: tye(FPm, !1),
  when: NPm,
  primary: grn.primary | Me.Shift,
  linux: grn.linux,
  mac: {
    primary: grn.mac.primary | Me.Shift
  }
}), I(), ut(), ga(), pr(), _h(), ms(), Nc(), Wi(), UA(), I(), Dg(), Nd(), we(), br(), Ul(), $i(), gn(), kd(), aE(), UA(), hi(), PEt(), Nc(), Gc();
var hZn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.editorService = e, this.textFileService = t, this.lifecycleService = n, this.hostService = i, this.codeEditorService = r, this.filesConfigurationService = s, this.workingCopyEditorService = o, this.editorGroupService = a, this.ensureDirtyFilesAreOpenedWorker = this._register(new GFt(c => this.ensureDirtyTextFilesAreOpened(c), this.getDirtyTextFileTrackerDelay())), this.registerListeners();
  }
  registerListeners() {
    this._register(this.textFileService.files.onDidChangeDirty(e => this.ensureDirtyFilesAreOpenedWorker.work(e.resource))), this._register(this.textFileService.files.onDidSaveError(e => this.ensureDirtyFilesAreOpenedWorker.work(e.resource))), this._register(this.textFileService.untitled.onDidChangeDirty(e => this.ensureDirtyFilesAreOpenedWorker.work(e.resource))), this._register(this.hostService.onDidChangeFocus(e => e ? this.reloadVisibleTextFileEditors() : void 0)), this._register(this.lifecycleService.onDidShutdown(() => this.dispose()));
  }
  getDirtyTextFileTrackerDelay() {
    return 800;
  }
  ensureDirtyTextFilesAreOpened(e) {
    this.doEnsureDirtyTextFilesAreOpened(eg(e.filter(t => {
      if (!this.textFileService.isDirty(t)) return !1;
      const n = this.textFileService.files.get(t);
      if (n?.hasState(2) || t.scheme !== ft.untitled && !n?.hasState(5) && this.filesConfigurationService.hasShortAutoSaveDelay(t) || this.editorService.isOpened({
        resource: t,
        typeId: t.scheme === ft.untitled ? q8.ID : DEt,
        editorId: yS.id
      })) return !1;
      const i = n ?? this.textFileService.untitled.get(t);
      return !(i && this.workingCopyEditorService.findEditor(i));
    }), t => t.toString()));
  }
  doEnsureDirtyTextFilesAreOpened(e) {
    e.length && this.editorGroupService.count !== 0 && this.editorService.openEditors(e.map(t => ({
      resource: t,
      options: {
        inactive: !0,
        pinned: !0,
        preserveFocus: !0
      }
    })));
  }
  reloadVisibleTextFileEditors() {
    eg(id(this.codeEditorService.listCodeEditors().map(e => {
      const t = e.getModel()?.uri;
      if (!t) return;
      const n = this.textFileService.files.get(t);
      if (!(!n || n.isDirty() || !n.isResolved())) return n;
    })), e => e.resource.toString()).forEach(e => this.textFileService.files.resolve(e.resource, {
      reload: {
        async: !0
      }
    }));
  }
};
hZn.ID = "workbench.contrib.textFileEditorTracker", hZn = re([C(0, hn), C(1, tm), C(2, Ed), C(3, ec), C(4, ic), C(5, Zw), C(6, ome), C(7, ys)], hZn), I(), ut(), GS(), Ui(), zo(), Qt(), Dg(), nt(), we(), jl(), lc(), Rz(), dn(), UA(), I(), Nc(), hHe(), Wi(), Dg(), nt(), we(), jl(), UA(), xu(), aE(), $i(), Ui(), Ct(), hi(), Av(), Tu(), L_(), ipe();