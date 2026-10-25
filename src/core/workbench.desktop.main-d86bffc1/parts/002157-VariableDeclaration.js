var A4,
  tdr,
  N4o,
  psp,
  msp,
  XXt,
  gsp,
  fsp,
  vsp,
  _sp,
  bsp,
  O4o,
  Wq_,
  ysp,
  Ssp,
  Gq_,
  ksp,
  wsp,
  Csp,
  Tsp,
  jq_,
  Vq_,
  qq_,
  ndr,
  fHe = W({
    "terminalColorRegistry.js"() {
      "use strict";

      I(), RV(), ut(), oc(), My(), A4 = [], tdr = Nt("terminal.background", null, k(10419, null)), N4o = Nt("terminal.foreground", {
        light: "#333333",
        dark: "#CCCCCC",
        hcDark: "#FFFFFF",
        hcLight: "#292929"
      }, k(10420, null)), psp = Nt("terminalCursor.foreground", null, k(10421, null)), msp = Nt("terminalCursor.background", null, k(10422, null)), XXt = Nt("terminal.selectionBackground", nve, k(10423, null)), gsp = Nt("terminal.inactiveSelectionBackground", {
        light: pa(XXt, .5),
        dark: pa(XXt, .5),
        hcDark: pa(XXt, .7),
        hcLight: pa(XXt, .5)
      }, k(10424, null)), fsp = Nt("terminal.selectionForeground", {
        light: null,
        dark: null,
        hcDark: "#000000",
        hcLight: "#ffffff"
      }, k(10425, null)), vsp = Nt("terminalCommandDecoration.defaultBackground", {
        light: "#00000040",
        dark: "#ffffff40",
        hcDark: "#ffffff80",
        hcLight: "#00000040"
      }, k(10426, null)), _sp = Nt("terminalCommandDecoration.successBackground", {
        dark: "#1B81A8",
        light: "#2090D3",
        hcDark: "#1B81A8",
        hcLight: "#007100"
      }, k(10427, null)), bsp = Nt("terminalCommandDecoration.errorBackground", {
        dark: "#F14C4C",
        light: "#E51400",
        hcDark: "#F14C4C",
        hcLight: "#B5200D"
      }, k(10428, null)), O4o = Nt("terminalOverviewRuler.cursorForeground", "#A0A0A0CC", k(10429, null)), Wq_ = Nt("terminal.border", Az, k(10430, null)), ysp = Nt("terminalOverviewRuler.border", Zos, k(10431, null)), Ssp = Nt("terminal.findMatchBackground", {
        dark: Mbn,
        light: Mbn,
        hcDark: null,
        hcLight: "#0F4A85"
      }, k(10432, null), !0), Gq_ = Nt("terminal.hoverHighlightBackground", pa($ss, .5), k(10433, null)), ksp = Nt("terminal.findMatchBorder", {
        dark: null,
        light: null,
        hcDark: "#f38518",
        hcLight: "#0F4A85"
      }, k(10434, null)), wsp = Nt("terminal.findMatchHighlightBackground", {
        dark: ose,
        light: ose,
        hcDark: null,
        hcLight: null
      }, k(10435, null), !0), Csp = Nt("terminal.findMatchHighlightBorder", {
        dark: null,
        light: null,
        hcDark: "#f38518",
        hcLight: "#0F4A85"
      }, k(10436, null)), Tsp = Nt("terminalOverviewRuler.findMatchForeground", {
        dark: P9e,
        light: P9e,
        hcDark: "#f38518",
        hcLight: "#0F4A85"
      }, k(10437, null)), jq_ = Nt("terminal.dropBackground", EEt, k(10438, null), !0), Vq_ = Nt("terminal.tab.activeBorder", w8n, k(10439, null)), qq_ = Nt("terminal.initialHintForeground", {
        dark: "#ffffff56",
        light: "#0007",
        hcDark: null,
        hcLight: null
      }, k(10440, null)), ndr = {
        "terminal.ansiBlack": {
          index: 0,
          defaults: {
            light: "#000000",
            dark: "#000000",
            hcDark: "#000000",
            hcLight: "#292929"
          }
        },
        "terminal.ansiRed": {
          index: 1,
          defaults: {
            light: "#cd3131",
            dark: "#cd3131",
            hcDark: "#cd0000",
            hcLight: "#cd3131"
          }
        },
        "terminal.ansiGreen": {
          index: 2,
          defaults: {
            light: "#107C10",
            dark: "#0DBC79",
            hcDark: "#00cd00",
            hcLight: "#136C13"
          }
        },
        "terminal.ansiYellow": {
          index: 3,
          defaults: {
            light: "#949800",
            dark: "#e5e510",
            hcDark: "#cdcd00",
            hcLight: "#949800"
          }
        },
        "terminal.ansiBlue": {
          index: 4,
          defaults: {
            light: "#0451a5",
            dark: "#2472c8",
            hcDark: "#0000ee",
            hcLight: "#0451a5"
          }
        },
        "terminal.ansiMagenta": {
          index: 5,
          defaults: {
            light: "#bc05bc",
            dark: "#bc3fbc",
            hcDark: "#cd00cd",
            hcLight: "#bc05bc"
          }
        },
        "terminal.ansiCyan": {
          index: 6,
          defaults: {
            light: "#0598bc",
            dark: "#11a8cd",
            hcDark: "#00cdcd",
            hcLight: "#0598bc"
          }
        },
        "terminal.ansiWhite": {
          index: 7,
          defaults: {
            light: "#555555",
            dark: "#e5e5e5",
            hcDark: "#e5e5e5",
            hcLight: "#555555"
          }
        },
        "terminal.ansiBrightBlack": {
          index: 8,
          defaults: {
            light: "#666666",
            dark: "#666666",
            hcDark: "#7f7f7f",
            hcLight: "#666666"
          }
        },
        "terminal.ansiBrightRed": {
          index: 9,
          defaults: {
            light: "#cd3131",
            dark: "#f14c4c",
            hcDark: "#ff0000",
            hcLight: "#cd3131"
          }
        },
        "terminal.ansiBrightGreen": {
          index: 10,
          defaults: {
            light: "#14CE14",
            dark: "#23d18b",
            hcDark: "#00ff00",
            hcLight: "#00bc00"
          }
        },
        "terminal.ansiBrightYellow": {
          index: 11,
          defaults: {
            light: "#b5ba00",
            dark: "#f5f543",
            hcDark: "#ffff00",
            hcLight: "#b5ba00"
          }
        },
        "terminal.ansiBrightBlue": {
          index: 12,
          defaults: {
            light: "#0451a5",
            dark: "#3b8eea",
            hcDark: "#5c5cff",
            hcLight: "#0451a5"
          }
        },
        "terminal.ansiBrightMagenta": {
          index: 13,
          defaults: {
            light: "#bc05bc",
            dark: "#d670d6",
            hcDark: "#ff00ff",
            hcLight: "#bc05bc"
          }
        },
        "terminal.ansiBrightCyan": {
          index: 14,
          defaults: {
            light: "#0598bc",
            dark: "#29b8db",
            hcDark: "#00ffff",
            hcLight: "#0598bc"
          }
        },
        "terminal.ansiBrightWhite": {
          index: 15,
          defaults: {
            light: "#a5a5a5",
            dark: "#e5e5e5",
            hcDark: "#ffffff",
            hcLight: "#a5a5a5"
          }
        }
      };
    }
  });
function Uye(e) {
  let t;
  if (typeof e == "string" ? t = e : e.color ? t = e.color.replace(/\./g, "_") : Ft.isThemeIcon(e.icon) && e.icon.color && (t = e.icon.color.id.replace(/\./g, "_")), t) return `terminal-icon-${t.replace(/\./g, "_")}`;
}
function F4o(e) {
  const t = [];
  for (const n in ndr) e.getColor(n) && !n.toLowerCase().includes("bright") && t.push(n);
  return t;
}
function B4o(e) {
  const t = new We(),
    n = F4o(e),
    i = pS(void 0, void 0, t);
  let r = "";
  for (const s of n) {
    const o = Uye(s),
      a = e.getColor(s);
    a && (r += `.monaco-workbench .${o} .codicon:first-child:not(.codicon-split-horizontal):not(.codicon-trashcan):not(.file-icon){ color: ${a} !important; }`);
  }
  return i.textContent = r, t;
}
function zq_(e, t) {
  const n = F4o(e);
  let i = "";
  for (const r of n) {
    const s = Uye(r),
      o = e.getColor(r);
    o && (t ? i += `.monaco-workbench .show-file-icons .predefined-file-icon.terminal-tab.${s}::before,.monaco-workbench .show-file-icons .file-icon.terminal-tab.${s}::before{ color: ${o} !important; }` : i += `.monaco-workbench .${s} .codicon:first-child:not(.codicon-split-horizontal):not(.codicon-trashcan):not(.file-icon){ color: ${o} !important; }`);
  }
  return i;
}
function ist(e, t, n) {
  const i = e.icon;
  if (!i) return;
  const r = [];
  let s;
  if (n) {
    if (typeof i == "string" && (i.startsWith("$(") || u0e().getIcon(i))) return r;
    typeof i == "string" && (s = Ae.parse(i));
  }
  if (i instanceof Ae ? s = i : i instanceof Object && "light" in i && "dark" in i && (s = t === ef.LIGHT ? i.light : i.dark), s instanceof Ae) {
    const a = `terminal-uri-icon-${vC(s.path).toString(36)}`;
    r.push(a), r.push("terminal-uri-icon");
  }
  return r;
}
function U4o(e, t) {
  return !t.icon || t.icon instanceof Object && !("id" in t.icon) ? e.get(lne).getDefaultIcon().id : typeof t.icon == "string" ? t.icon : t.icon.id;
}
var vHe = W({
    "terminalIcon.js"() {
      "use strict";

      I(), t_(), Qt(), hh(), yC(), Ar(), fT(), fHe(), cw(), we();
    }
  }),
  $4o,
  Esp,
  H4o,
  Isp,
  xsp,
  Asp,
  Rsp,
  Msp,
  Dsp,
  Psp,
  Lsp,
  Nsp,
  Osp,
  ZXt = W({
    "terminalIcons.js"() {
      "use strict";

      I(), Si(), ut(), hh(), $4o = Fi("terminal-view-icon", Oe.terminal, k(10276, null)), Esp = Fi("terminal-rename", Oe.edit, k(10277, null)), H4o = Fi("terminal-kill", Oe.trash, k(10278, null)), Isp = Fi("terminal-new", Oe.add, k(10279, null)), xsp = Fi("terminal-configure-profile", Oe.gear, k(10280, null)), Asp = Fi("terminal-decoration-mark", Oe.circleSmallFilled, k(10281, null)), Rsp = Fi("terminal-decoration-incomplete", Oe.circle, k(10282, null)), Msp = Fi("terminal-decoration-error", Oe.errorSmall, k(10283, null)), Dsp = Fi("terminal-decoration-success", Oe.circleFilled, k(10284, null)), Psp = Fi("terminal-command-history-remove", Oe.close, k(10285, null)), Lsp = Fi("terminal-command-history-output", Oe.output, k(10286, null)), Nsp = Fi("terminal-command-history-fuzzy-search", Oe.searchFuzzy, k(10287, null)), Osp = Fi("terminal-command-history-open-file", Oe.symbolReference, k(10288, null));
    }
  });
function M2e(e) {
  if (!(!e || !e.resource)) return Ae.isUri(e.resource) ? e.resource : e.resource.primary;
}
function Fsp(e) {
  return !e || typeof e == "string" ? e : {
    markdown: e.markdown,
    markdownNotSupportedFallback: e.markdownNotSupportedFallback
  };
}
function Bsp(e, t) {
  return e === t ? !0 : !e || !t || typeof e != typeof t || typeof e == "string" || typeof t == "string" ? !1 : e.markdownNotSupportedFallback === t.markdownNotSupportedFallback && Wd(e.markdown, t.markdown);
}
function Kq_(e, t) {
  return !!e && Wd(e.label, t.label) && e.description === t.description && Bsp(e.title, t.title) && Bsp(e.descriptionTitle, t.descriptionTitle) && e.suffix === t.suffix && Wd(e.extraClasses, t.extraClasses) && e.bold === t.bold && e.italic === t.italic && e.strikethrough === t.strikethrough && e.supportIcons === t.supportIcons && Wd(e.matches, t.matches) && Wd(e.descriptionMatches, t.descriptionMatches) && e.separator === t.separator && e.domId === t.domId && e.disabledCommand === t.disabledCommand && e.labelEscapeNewLines === t.labelEscapeNewLines && e.iconPath === t.iconPath && e.iconElement === t.iconElement;
}
var UEt,
  CH,
  rst,
  idr,
  TH = W({
    "labels.js"() {
      "use strict";

      I(), ut(), Qt(), Ui(), Cse(), El(), di(), Sn(), Gl(), Dg(), OEe(), hi(), Wi(), us(), Ct(), xu(), VD(), we(), nt(), aT(), iBn(), jr(), bu(), UEt = {
        onDidChangeVisibility: It.None
      }, CH = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u) {
          super(), this.instantiationService = t, this.configurationService = n, this.modelService = i, this.workspaceService = r, this.languageService = s, this.decorationsService = o, this.themeService = a, this.labelService = c, this.textFileService = l, this.environmentService = u, this._onDidChangeDecorations = this._register(new be()), this.onDidChangeDecorations = this._onDidChangeDecorations.event, this.widgets = [], this.labels = [], this.registerListeners(e);
        }
        registerListeners(e) {
          this._register(e.onDidChangeVisibility(t => {
            this.widgets.forEach(n => n.notifyVisibilityChanged(t));
          })), this._register(this.languageService.onDidChange(() => this.widgets.forEach(t => t.notifyExtensionsRegistered()))), this._register(this.modelService.onModelLanguageChanged(t => {
            t.model.uri && this.widgets.forEach(n => n.notifyModelLanguageChanged(t.model));
          })), this._register(this.modelService.onModelAdded(t => {
            t.uri && this.widgets.forEach(n => n.notifyModelAdded(t));
          })), this._register(this.workspaceService.onDidChangeWorkspaceFolders(() => {
            this.widgets.forEach(t => t.notifyWorkspaceFoldersChange());
          })), this._register(this.decorationsService.onDidChangeDecorations(t => {
            let n = !1;
            this.widgets.forEach(i => {
              i.notifyFileDecorationsChanges(t) && (n = !0);
            }), n && this._onDidChangeDecorations.fire();
          })), this._register(this.themeService.onDidColorThemeChange(() => this.widgets.forEach(t => t.notifyThemeChange()))), this._register(this.configurationService.onDidChangeConfiguration(t => {
            t.affectsConfiguration(hBt) && this.widgets.forEach(n => n.notifyFileAssociationsChange());
          })), this._register(this.labelService.onDidChangeFormatters(t => {
            this.widgets.forEach(n => n.notifyFormattersChange(t.scheme));
          })), this._register(this.textFileService.untitled.onDidChangeLabel(t => {
            this.widgets.forEach(n => n.notifyUntitledLabelChange(t.resource));
          }));
        }
        get(e) {
          return this.labels[e];
        }
        create(e, t) {
          const n = this.instantiationService.createInstance(idr, e, t),
            i = {
              element: n.element,
              onDidRender: n.onDidRender,
              setLabel: (r, s, o) => n.setLabel(r, s, o),
              setResource: (r, s) => n.setResource(r, s),
              setFile: (r, s) => n.setFile(r, s),
              clear: () => n.clear(),
              dispose: () => this.disposeWidget(n)
            };
          return this.labels.push(i), this.widgets.push(n), i;
        }
        disposeWidget(e) {
          const t = this.widgets.indexOf(e);
          t > -1 && (this.widgets.splice(t, 1), this.labels.splice(t, 1)), Oo(e);
        }
        clear() {
          this.widgets = Oo(this.widgets), this.labels = [];
        }
        dispose() {
          super.dispose(), this.clear();
        }
      }, CH = re([C(1, wt), C(2, qt), C(3, yc), C(4, ei), C(5, gc), C(6, _ae), C(7, Gr), C(8, pc), C(9, tm), C(10, nr)], CH), rst = class extends CH {
        get element() {
          return this.label;
        }
        constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
          super(UEt, n, i, r, s, o, a, c, l, u, h), this.label = this._register(this.create(e, t));
        }
      }, rst = re([C(2, wt), C(3, qt), C(4, yc), C(5, ei), C(6, gc), C(7, _ae), C(8, Gr), C(9, pc), C(10, tm), C(11, nr)], rst), idr = class extends oG {
        constructor(e, t, n, i, r, s, o, a, c, l) {
          super(e, t), this.languageService = n, this.modelService = i, this.decorationsService = r, this.labelService = s, this.textFileService = o, this.contextService = a, this.notebookDocumentService = c, this.environmentService = l, this._onDidRender = this._register(new be()), this.onDidRender = this._onDidRender.event, this.label = void 0, this.decoration = this._register(new on()), this.options = void 0, this.computedIconClasses = void 0, this.computedLanguageId = void 0, this.computedPathLabel = void 0, this.computedWorkspaceFolderLabel = void 0, this.lastRenderedLabelState = void 0, this.needsRedraw = void 0, this.isHidden = !1;
        }
        setLabel(e, t, n) {
          this.lastRenderedLabelState = void 0, super.setLabel(e, t, n);
        }
        notifyVisibilityChanged(e) {
          e === this.isHidden && (this.isHidden = !e, e && this.needsRedraw && (this.render({
            updateIcon: this.needsRedraw === 2,
            updateDecoration: this.needsRedraw === 2
          }), this.needsRedraw = void 0));
        }
        notifyModelLanguageChanged(e) {
          this.handleModelEvent(e);
        }
        notifyModelAdded(e) {
          this.handleModelEvent(e);
        }
        handleModelEvent(e) {
          const t = M2e(this.label);
          t && xc(e.uri, t) && this.computedLanguageId !== e.getLanguageId() && (this.computedLanguageId = e.getLanguageId(), this.render({
            updateIcon: !0,
            updateDecoration: !1
          }));
        }
        notifyFileDecorationsChanges(e) {
          if (!this.options) return !1;
          const t = M2e(this.label);
          return t && this.options.fileDecorations && e.affectsResource(t) ? this.render({
            updateIcon: !1,
            updateDecoration: !0
          }) : !1;
        }
        notifyExtensionsRegistered() {
          this.render({
            updateIcon: !0,
            updateDecoration: !1
          });
        }
        notifyThemeChange() {
          this.render({
            updateIcon: !1,
            updateDecoration: !1
          });
        }
        notifyFileAssociationsChange() {
          this.render({
            updateIcon: !0,
            updateDecoration: !1
          });
        }
        notifyFormattersChange(e) {
          M2e(this.label)?.scheme === e && this.render({
            updateIcon: !1,
            updateDecoration: !1
          });
        }
        notifyUntitledLabelChange(e) {
          xc(e, M2e(this.label)) && this.render({
            updateIcon: !1,
            updateDecoration: !1
          });
        }
        notifyWorkspaceFoldersChange() {
          if (typeof this.computedWorkspaceFolderLabel == "string") {
            const e = M2e(this.label);
            Ae.isUri(e) && this.label?.name === this.computedWorkspaceFolderLabel && this.setFile(e, this.options);
          }
        }
        setFile(e, t) {
          const n = t?.hideLabel;
          let i;
          if (!n) {
            if (t?.fileKind === Mg.ROOT_FOLDER) {
              const s = this.contextService.getWorkspaceFolder(e);
              s && (i = s.name, this.computedWorkspaceFolderLabel = i);
            }
            i || (i = Aq(_D(e)));
          }
          let r;
          if (!t?.hidePath) {
            const s = this.labelService.getUriLabel(fl(e), {
              relative: !0
            });
            s && s !== "." && (r = s);
          }
          this.setResource({
            resource: e,
            name: i,
            description: r,
            range: t?.range
          }, t);
        }
        setResource(e, t = Object.create(null)) {
          const n = M2e(e),
            i = e?.resource && !Ae.isUri(e.resource);
          if (!t.forceLabel && !i && n?.scheme === ft.untitled) {
            const c = this.textFileService.untitled.get(n);
            if (c && !c.hasAssociatedFilePath) {
              if (typeof e.name == "string" && (e.name = c.name), typeof e.description == "string") {
                const u = c.resource.path;
                e.name !== u ? e.description = u : e.description = void 0;
              }
              const l = c.resource.path;
              c.name !== l ? t.title = `${c.name} \u2022 ${l}` : t.title = l;
            }
          }
          if (!t.forceLabel && !i && n?.scheme === ft.vscodeNotebookCell) {
            const c = this.notebookDocumentService.getNotebook(n),
              l = c?.getCellIndex(n);
            c && l !== void 0 && typeof e.name == "string" && (t.title = k(3245, null, e.name, `${l + 1}`)), typeof e.name == "string" && c && l !== void 0 && typeof e.name == "string" && (e.name = k(3246, null, e.name, `${l + 1}`));
          }
          if (!t.forceLabel && !i && n?.scheme === ft.vscodeNotebookCellOutput) {
            const c = this.notebookDocumentService.getNotebook(n),
              l = cSo(n);
            if (l?.cellFragment) {
              if (!l.notebook) return;
              const u = l.notebook.with({
                  scheme: ft.vscodeNotebookCell,
                  fragment: l.cellFragment
                }),
                h = c?.getCellIndex(u),
                p = l.outputIndex;
              h !== void 0 && p !== void 0 && typeof e.name == "string" ? e.name = k(3247, null, e.name, `${h + 1}`, `${p + 1}`) : h !== void 0 && typeof e.name == "string" && (e.name = k(3248, null, e.name, `${h + 1}`));
            }
          }
          const r = this.hasResourceChanged(e),
            s = r || this.hasPathLabelChanged(e),
            o = this.hasFileKindChanged(t),
            a = this.hasIconChanged(t);
          this.label = e, this.options = t, r && (this.computedLanguageId = void 0), s && (this.computedPathLabel = void 0), this.render({
            updateIcon: r || o || a,
            updateDecoration: r || o
          });
        }
        hasFileKindChanged(e) {
          const t = e?.fileKind,
            n = this.options?.fileKind;
          return t !== n;
        }
        hasResourceChanged(e) {
          const t = M2e(e),
            n = M2e(this.label);
          return t && n ? t.toString() !== n.toString() : !(!t && !n);
        }
        hasPathLabelChanged(e) {
          const t = M2e(e);
          return !!t && this.computedPathLabel !== this.labelService.getUriLabel(t);
        }
        hasIconChanged(e) {
          return this.options?.icon !== e?.icon;
        }
        clear() {
          this.label = void 0, this.options = void 0, this.computedLanguageId = void 0, this.computedIconClasses = void 0, this.computedPathLabel = void 0, this.lastRenderedLabelState = void 0, this.setLabel("");
        }
        render(e) {
          if (this.isHidden) return this.needsRedraw !== 2 && (this.needsRedraw = e.updateIcon || e.updateDecoration ? 2 : 1), !1;
          if (e.updateIcon && (this.computedIconClasses = void 0), !this.label) return !1;
          const t = {
              title: "",
              bold: this.options?.bold,
              italic: this.options?.italic,
              strikethrough: this.options?.strikethrough,
              matches: this.options?.matches,
              descriptionMatches: this.options?.descriptionMatches,
              extraClasses: [],
              separator: this.options?.separator,
              domId: this.options?.domId,
              disabledCommand: this.options?.disabledCommand,
              labelEscapeNewLines: this.options?.labelEscapeNewLines,
              descriptionTitle: this.options?.descriptionTitle,
              supportIcons: this.options?.supportIcons
            },
            n = M2e(this.label);
          if (this.options?.title !== void 0 && (t.title = this.options.title), n && n.scheme !== ft.data && (!this.options?.title || typeof this.options.title != "string" && !this.options.title.markdownNotSupportedFallback) && (this.computedPathLabel || (this.computedPathLabel = this.labelService.getUriLabel(n)), !t.title || typeof t.title == "string" ? t.title = this.computedPathLabel : t.title.markdownNotSupportedFallback || (t.title.markdownNotSupportedFallback = this.computedPathLabel)), this.options && !this.options.hideIcon && (this.computedIconClasses || (this.computedIconClasses = w1(this.modelService, this.languageService, n, this.options.fileKind, this.options.icon)), Ae.isUri(this.options.icon) && (t.iconPath = this.options.icon), this.options.iconElement && (t.iconElement = this.options.iconElement), t.extraClasses = this.computedIconClasses.slice(0)), this.options?.extraClasses && t.extraClasses.push(...this.options.extraClasses), this.options?.fileDecorations && n) {
            e.updateDecoration && (this.decoration.value = this.decorationsService.getDecoration(n, this.options.fileKind !== Mg.FILE));
            const s = this.decoration.value;
            if (s) {
              if (s.tooltip) {
                if (typeof t.title == "string") t.title = `${t.title} \u2022 ${s.tooltip}`;else if (typeof t.title?.markdown == "string") {
                  const o = `${t.title.markdown} \u2022 ${s.tooltip}`;
                  t.title = {
                    markdown: o,
                    markdownNotSupportedFallback: o
                  };
                }
              }
              s.strikethrough && (t.strikethrough = !0), this.options.fileDecorations.colors && t.extraClasses.push(s.labelClassName), this.options.fileDecorations.badges && (t.extraClasses.push(s.badgeClassName), t.extraClasses.push(s.iconClassName));
            }
          }
          this.label.range && (t.suffix = this.label.range.startLineNumber !== this.label.range.endLineNumber ? `:${this.label.range.startLineNumber}-${this.label.range.endLineNumber}` : `:${this.label.range.startLineNumber}`);
          const i = Array.isArray(this.label.name) ? [...this.label.name] : this.label.name ?? "",
            r = {
              label: i,
              description: this.label.description,
              title: Fsp(t.title),
              descriptionTitle: Fsp(t.descriptionTitle),
              suffix: t.suffix,
              extraClasses: [...t.extraClasses],
              bold: t.bold,
              italic: t.italic,
              strikethrough: t.strikethrough,
              supportIcons: t.supportIcons,
              matches: t.matches?.slice(0),
              descriptionMatches: t.descriptionMatches?.slice(0),
              separator: t.separator,
              domId: t.domId,
              disabledCommand: t.disabledCommand,
              labelEscapeNewLines: t.labelEscapeNewLines,
              iconPath: t.iconPath?.toString(),
              iconElement: t.iconElement
            };
          return Kq_(this.lastRenderedLabelState, r) ? !1 : (this.setLabel(i, r.description, t), this.lastRenderedLabelState = r, this._onDidRender.fire(), !0);
        }
        dispose() {
          super.dispose(), this.label = void 0, this.options = void 0, this.computedLanguageId = void 0, this.computedIconClasses = void 0, this.computedPathLabel = void 0, this.computedWorkspaceFolderLabel = void 0, this.lastRenderedLabelState = void 0;
        }
      }, idr = re([C(2, gc), C(3, yc), C(4, _ae), C(5, pc), C(6, tm), C(7, ei), C(8, nBn), C(9, nr)], idr);
    }
  });
function Usp(e) {
  switch (e) {
    case Ws.Error:
      return N9e;
    case Ws.Warning:
      return Hbn;
    default:
      return "";
  }
}
var rdr,
  W4o = W({
    "terminalStatusList.js"() {
      "use strict";

      I(), Si(), Ct(), we(), Zp(), Sn(), oc(), hh(), Ar(), ro(), rdr = class extends Ee {
        constructor(e) {
          super(), this._configurationService = e, this._statuses = new Map(), this._statusTimeouts = this._register(new fo()), this._onDidAddStatus = this._register(new be()), this._onDidRemoveStatus = this._register(new be()), this._onDidChangePrimaryStatus = this._register(new be());
        }
        get onDidAddStatus() {
          return this._onDidAddStatus.event;
        }
        get onDidRemoveStatus() {
          return this._onDidRemoveStatus.event;
        }
        get onDidChangePrimaryStatus() {
          return this._onDidChangePrimaryStatus.event;
        }
        get primary() {
          let e;
          for (const t of this._statuses.values()) (!e || t.severity >= e.severity) && (t.icon || !e?.icon) && (e = t);
          return e;
        }
        get statuses() {
          return Array.from(this._statuses.values());
        }
        add(e, t) {
          if (e = this._applyAnimationSetting(e), this._statusTimeouts.deleteAndDispose(e.id), t && t > 0) {
            const i = rn.setTimeout(() => this.remove(e), t);
            this._statusTimeouts.set(e.id, en(() => rn.clearTimeout(i)));
          }
          const n = this._statuses.get(e.id);
          if (n && n !== e && (this._onDidRemoveStatus.fire(n), this._statuses.delete(n.id)), !this._statuses.has(e.id)) {
            const i = this.primary;
            this._statuses.set(e.id, e), this._onDidAddStatus.fire(e);
            const r = this.primary;
            i !== r && this._onDidChangePrimaryStatus.fire(r);
          }
        }
        remove(e) {
          const t = typeof e == "string" ? this._statuses.get(e) : e;
          if (t && this._statuses.get(t.id)) {
            this._statusTimeouts.deleteAndDispose(t.id);
            const n = this.primary?.id === t.id;
            this._statuses.delete(t.id), this._onDidRemoveStatus.fire(t), n && this._onDidChangePrimaryStatus.fire(this.primary);
          }
        }
        toggle(e, t) {
          t ? this.add(e) : this.remove(e);
        }
        _applyAnimationSetting(e) {
          if (!e.icon || Ft.getModifier(e.icon) !== "spin" || this._configurationService.getValue("terminal.integrated.tabs.enableAnimation")) return e;
          let t;
          return e.icon.id === B5t.id ? t = Oe.play : t = Ft.modify(e.icon, void 0), {
            ...e,
            icon: t
          };
        }
      }, rdr = re([C(0, qt)], rdr);
    }
  });
function sdr(e, t) {
  const n = parseInt(t.get("terminal.integrated.tabs.showDetailed", -1) ?? "0");
  let i = "";
  const r = e.statusList.statuses,
    s = [];
  for (const c of r) n ? (c.detailedTooltip ?? c.tooltip) && (i += `

---

${c.icon ? `$(${c.icon?.id}) ` : ""}` + (c.detailedTooltip ?? c.tooltip ?? "")) : c.tooltip && (i += `

---

${c.icon ? `$(${c.icon?.id}) ` : ""}` + (c.tooltip ?? "")), c.hoverActions && s.push(...c.hoverActions);
  s.push({
    commandId: "toggleDetailedInfo",
    label: k(n ? 10373 : 10374, null),
    run() {
      t.store("terminal.integrated.tabs.showDetailed", (n + 1) % 2, -1, 0);
    }
  });
  const o = Yq_(e, !!n);
  return {
    content: new Lc(e.title + o + i, {
      supportThemeIcons: !0
    }),
    actions: s
  };
}
function Yq_(e, t) {
  const n = [];
  if (e.processId && e.processId > 0 && n.push(k(10375, null, "PID", e.processId) + `
`), e.shellLaunchConfig.executable) {
    let i = "";
    if (!t && e.shellLaunchConfig.executable.length > 32) {
      const s = du(e.shellLaunchConfig.executable),
        o = e.shellLaunchConfig.executable.length - s.length - 1,
        a = e.shellLaunchConfig.executable.substring(o, o + 1);
      i += `\u2026${a}${s}`;
    } else i += e.shellLaunchConfig.executable;
    const r = fV(e.injectedArgs || e.shellLaunchConfig.args || []).map(s => s.match(/\s/) ? `'${s}'` : s).join(" ");
    r && (i += ` ${r}`), n.push(k(10376, null, i));
  }
  return n.length ? `

---

${n.join(`
`)}` : "";
}
function Xq_(e) {
  if (!e.xterm || e.isDisposed) return;
  const t = e.capabilities.get(2)?.hasRichCommandDetection ? k(10377, null) : e.capabilities.has(2) ? k(10378, null) : e.usedShellIntegrationInjection ? k(10379, null) : k(10380, null),
    n = [];
  e.shellType && n.push(`Shell type: \`${e.shellType}\``);
  const i = e.cwd;
  i && n.push(`Current working directory: \`${i}\``);
  const r = Array.from(e.xterm.shellIntegration.seenSequences);
  r.length > 0 && n.push(`Seen sequences: ${r.map(c => `\`${c}\``).join(", ")}`);
  const s = e.capabilities.get(6)?.promptType;
  s && n.push(`Prompt type: \`${s}\``);
  const o = e.capabilities.get(2)?.promptInputModel.getCombinedString();
  o !== void 0 && n.push(`Prompt input: \`\`\`${o}\`\`\``);
  const a = n.length > 0 ? `

` + n.map(c => `- ${c}`).join(`
`) : "";
  e.statusList.add({
    id: "shell-integration-info",
    severity: Ws.Info,
    tooltip: `${k(10381, null)}: ${t}`,
    detailedTooltip: `${k(10382, null)}: ${t}${a}`
  });
}
var odr = W({
  "terminalTooltip.js"() {
    "use strict";

    I(), ut(), br(), kg(), ga(), Zp();
  }
});
function U8n(e) {
  const [, t, n] = e.path.split("/");
  if (!t || !Number.parseInt(n)) throw new Error(`Could not parse terminal uri for resource ${e}`);
  return {
    workspaceId: t,
    instanceId: Number.parseInt(n)
  };
}
function $sp(e, t, n) {
  return Ae.from({
    scheme: ft.vscodeTerminal,
    path: `/${e}/${t}`,
    fragment: n || void 0
  });
}
function Hsp(e) {
  const t = e.dataTransfer?.getData("Terminals");
  if (t) {
    const n = JSON.parse(t),
      i = [];
    for (const r of n) i.push(Ae.parse(r));
    return i.length === 0 ? void 0 : i;
  }
}
function G4o(e, t) {
  if (t) {
    for (const n of e) if (n.resource.path === t.path) return n;
  }
}