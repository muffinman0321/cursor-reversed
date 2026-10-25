var HJ,
  qbs,
  EAl,
  aig,
  lig,
  lDn,
  cig,
  uig,
  dig,
  hig,
  pig,
  IAl,
  lE0,
  mig,
  fig,
  cE0,
  gig,
  vig,
  _ig,
  big,
  uE0,
  dE0,
  hE0,
  zbs,
  Txt = L({
    "terminalColorRegistry.js"() {
      "use strict";

      E(), doe(), Lt(), Ip(), L2(), HJ = [], qbs = bn("terminal.background", null, D(10419, null)), EAl = bn("terminal.foreground", {
        light: "#333333",
        dark: "#CCCCCC",
        hcDark: "#FFFFFF",
        hcLight: "#292929"
      }, D(10420, null)), aig = bn("terminalCursor.foreground", null, D(10421, null)), lig = bn("terminalCursor.background", null, D(10422, null)), lDn = bn("terminal.selectionBackground", y6e, D(10423, null)), cig = bn("terminal.inactiveSelectionBackground", {
        light: lu(lDn, .5),
        dark: lu(lDn, .5),
        hcDark: lu(lDn, .7),
        hcLight: lu(lDn, .5)
      }, D(10424, null)), uig = bn("terminal.selectionForeground", {
        light: null,
        dark: null,
        hcDark: "#000000",
        hcLight: "#ffffff"
      }, D(10425, null)), dig = bn("terminalCommandDecoration.defaultBackground", {
        light: "#00000040",
        dark: "#ffffff40",
        hcDark: "#ffffff80",
        hcLight: "#00000040"
      }, D(10426, null)), hig = bn("terminalCommandDecoration.successBackground", {
        dark: "#1B81A8",
        light: "#2090D3",
        hcDark: "#1B81A8",
        hcLight: "#007100"
      }, D(10427, null)), pig = bn("terminalCommandDecoration.errorBackground", {
        dark: "#F14C4C",
        light: "#E51400",
        hcDark: "#F14C4C",
        hcLight: "#B5200D"
      }, D(10428, null)), IAl = bn("terminalOverviewRuler.cursorForeground", "#A0A0A0CC", D(10429, null)), lE0 = bn("terminal.border", k9e, D(10430, null)), mig = bn("terminalOverviewRuler.border", xYo, D(10431, null)), fig = bn("terminal.findMatchBackground", {
        dark: Exr,
        light: Exr,
        hcDark: null,
        hcLight: "#0F4A85"
      }, D(10432, null), !0), cE0 = bn("terminal.hoverHighlightBackground", lu(UKo, .5), D(10433, null)), gig = bn("terminal.findMatchBorder", {
        dark: null,
        light: null,
        hcDark: "#f38518",
        hcLight: "#0F4A85"
      }, D(10434, null)), vig = bn("terminal.findMatchHighlightBackground", {
        dark: u0e,
        light: u0e,
        hcDark: null,
        hcLight: null
      }, D(10435, null), !0), _ig = bn("terminal.findMatchHighlightBorder", {
        dark: null,
        light: null,
        hcDark: "#f38518",
        hcLight: "#0F4A85"
      }, D(10436, null)), big = bn("terminalOverviewRuler.findMatchForeground", {
        dark: fnt,
        light: fnt,
        hcDark: "#f38518",
        hcLight: "#0F4A85"
      }, D(10437, null)), uE0 = bn("terminal.dropBackground", xXt, D(10438, null), !0), dE0 = bn("terminal.tab.activeBorder", iDi, D(10439, null)), hE0 = bn("terminal.initialHintForeground", {
        dark: "#ffffff56",
        light: "#0007",
        hcDark: null,
        hcLight: null
      }, D(10440, null)), zbs = {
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
function FVe(t) {
  let e;
  if (typeof t == "string" ? e = t : t.color ? e = t.color.replace(/\./g, "_") : ni.isThemeIcon(t.icon) && t.icon.color && (e = t.icon.color.id.replace(/\./g, "_")), e) return `terminal-icon-${e.replace(/\./g, "_")}`;
}
function xAl(t) {
  const e = [];
  for (const n in zbs) t.getColor(n) && !n.toLowerCase().includes("bright") && e.push(n);
  return e;
}
function AAl(t) {
  const e = new Pt(),
    n = xAl(t),
    i = mP(void 0, void 0, e);
  let r = "";
  for (const s of n) {
    const o = FVe(s),
      a = t.getColor(s);
    a && (r += `.monaco-workbench .${o} .codicon:first-child:not(.codicon-split-horizontal):not(.codicon-trashcan):not(.file-icon){ color: ${a} !important; }`);
  }
  return i.textContent = r, e;
}
function pE0(t, e) {
  const n = xAl(t);
  let i = "";
  for (const r of n) {
    const s = FVe(r),
      o = t.getColor(r);
    o && (e ? i += `.monaco-workbench .show-file-icons .predefined-file-icon.terminal-tab.${s}::before,.monaco-workbench .show-file-icons .file-icon.terminal-tab.${s}::before{ color: ${o} !important; }` : i += `.monaco-workbench .${s} .codicon:first-child:not(.codicon-split-horizontal):not(.codicon-trashcan):not(.file-icon){ color: ${o} !important; }`);
  }
  return i;
}
function cDn(t, e, n) {
  const i = t.icon;
  if (!i) return;
  const r = [];
  let s;
  if (n) {
    if (typeof i == "string" && (i.startsWith("$(") || x6e().getIcon(i))) return r;
    typeof i == "string" && (s = st.parse(i));
  }
  if (i instanceof st ? s = i : i instanceof Object && "light" in i && "dark" in i && (s = e === Lg.LIGHT ? i.light : i.dark), s instanceof st) {
    const a = `terminal-uri-icon-${sR(s.path).toString(36)}`;
    r.push(a), r.push("terminal-uri-icon");
  }
  return r;
}
function RAl(t, e) {
  return !e.icon || e.icon instanceof Object && !("id" in e.icon) ? t.get(hTe).getDefaultIcon().id : typeof e.icon == "string" ? e.icon : e.icon.id;
}
var Ext = L({
    "terminalIcon.js"() {
      "use strict";

      E(), yy(), Sn(), v_(), SE(), na(), wR(), Txt(), B3(), Ve();
    }
  }),
  mE0,
  yig,
  PAl,
  Sig,
  kig,
  wig,
  Cig,
  Tig,
  Eig,
  Iig,
  xig,
  Aig,
  Rig,
  kDi = L({
    "terminalIcons.js"() {
      "use strict";

      E(), vs(), Lt(), v_(), mE0 = Xa("terminal-view-icon", yt.terminal, D(10276, null)), yig = Xa("terminal-rename", yt.edit, D(10277, null)), PAl = Xa("terminal-kill", yt.trash, D(10278, null)), Sig = Xa("terminal-new", yt.add, D(10279, null)), kig = Xa("terminal-configure-profile", yt.gear, D(10280, null)), wig = Xa("terminal-decoration-mark", yt.circleSmallFilled, D(10281, null)), Cig = Xa("terminal-decoration-incomplete", yt.circle, D(10282, null)), Tig = Xa("terminal-decoration-error", yt.errorSmall, D(10283, null)), Eig = Xa("terminal-decoration-success", yt.circleFilled, D(10284, null)), Iig = Xa("terminal-command-history-remove", yt.close, D(10285, null)), xig = Xa("terminal-command-history-output", yt.output, D(10286, null)), Aig = Xa("terminal-command-history-fuzzy-search", yt.searchFuzzy, D(10287, null)), Rig = Xa("terminal-command-history-open-file", yt.symbolReference, D(10288, null));
    }
  });
function BVe(t) {
  if (!(!t || !t.resource)) return st.isUri(t.resource) ? t.resource : t.resource.primary;
}
function Pig(t) {
  return !t || typeof t == "string" ? t : {
    markdown: t.markdown,
    markdownNotSupportedFallback: t.markdownNotSupportedFallback
  };
}
function Mig(t, e) {
  return t === e ? !0 : !t || !e || typeof t != typeof e || typeof t == "string" || typeof e == "string" ? !1 : t.markdownNotSupportedFallback === e.markdownNotSupportedFallback && Jh(t.markdown, e.markdown);
}
function fE0(t, e) {
  return !!t && Jh(t.label, e.label) && t.description === e.description && Mig(t.title, e.title) && Mig(t.descriptionTitle, e.descriptionTitle) && t.suffix === e.suffix && Jh(t.extraClasses, e.extraClasses) && t.bold === e.bold && t.italic === e.italic && t.strikethrough === e.strikethrough && t.supportIcons === e.supportIcons && Jh(t.matches, e.matches) && Jh(t.descriptionMatches, e.descriptionMatches) && t.separator === e.separator && t.domId === e.domId && t.disabledCommand === e.disabledCommand && t.labelEscapeNewLines === e.labelEscapeNewLines && t.iconPath === e.iconPath && t.iconElement === e.iconElement;
}
var uDn,
  kct,
  wDi,
  Vbs,
  BXt = L({
    "labels.js"() {
      "use strict";

      E(), Lt(), Sn(), Rr(), rit(), Vp(), wr(), ur(), Ep(), y_(), n9e(), Yi(), fs(), jl(), qt(), Xf(), NB(), Ve(), kt(), jx(), Nrs(), ao(), sp(), uDn = {
        onDidChangeVisibility: sn.None
      }, kct = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u) {
          super(), this.instantiationService = e, this.configurationService = n, this.modelService = i, this.workspaceService = r, this.languageService = s, this.decorationsService = o, this.themeService = a, this.labelService = l, this.textFileService = c, this.environmentService = u, this._onDidChangeDecorations = this._register(new Ze()), this.onDidChangeDecorations = this._onDidChangeDecorations.event, this.widgets = [], this.labels = [], this.registerListeners(t);
        }
        registerListeners(t) {
          this._register(t.onDidChangeVisibility(e => {
            this.widgets.forEach(n => n.notifyVisibilityChanged(e));
          })), this._register(this.languageService.onDidChange(() => this.widgets.forEach(e => e.notifyExtensionsRegistered()))), this._register(this.modelService.onModelLanguageChanged(e => {
            e.model.uri && this.widgets.forEach(n => n.notifyModelLanguageChanged(e.model));
          })), this._register(this.modelService.onModelAdded(e => {
            e.uri && this.widgets.forEach(n => n.notifyModelAdded(e));
          })), this._register(this.workspaceService.onDidChangeWorkspaceFolders(() => {
            this.widgets.forEach(e => e.notifyWorkspaceFoldersChange());
          })), this._register(this.decorationsService.onDidChangeDecorations(e => {
            let n = !1;
            this.widgets.forEach(i => {
              i.notifyFileDecorationsChanges(e) && (n = !0);
            }), n && this._onDidChangeDecorations.fire();
          })), this._register(this.themeService.onDidColorThemeChange(() => this.widgets.forEach(e => e.notifyThemeChange()))), this._register(this.configurationService.onDidChangeConfiguration(e => {
            e.affectsConfiguration(Tmn) && this.widgets.forEach(n => n.notifyFileAssociationsChange());
          })), this._register(this.labelService.onDidChangeFormatters(e => {
            this.widgets.forEach(n => n.notifyFormattersChange(e.scheme));
          })), this._register(this.textFileService.untitled.onDidChangeLabel(e => {
            this.widgets.forEach(n => n.notifyUntitledLabelChange(e.resource));
          }));
        }
        get(t) {
          return this.labels[t];
        }
        create(t, e) {
          const n = this.instantiationService.createInstance(Vbs, t, e),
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
        disposeWidget(t) {
          const e = this.widgets.indexOf(t);
          e > -1 && (this.widgets.splice(e, 1), this.labels.splice(e, 1)), Bc(t);
        }
        clear() {
          this.widgets = Bc(this.widgets), this.labels = [];
        }
        dispose() {
          super.dispose(), this.clear();
        }
      }, kct = Ae([F(1, _n), F(2, fi), F(3, ld), F(4, kr), F(5, Dh), F(6, Zbe), F(7, Ul), F(8, Kp), F(9, lv), F(10, cs)], kct), wDi = class extends kct {
        get element() {
          return this.label;
        }
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(uDn, n, i, r, s, o, a, l, c, u, d), this.label = this._register(this.create(t, e));
        }
      }, wDi = Ae([F(2, _n), F(3, fi), F(4, ld), F(5, kr), F(6, Dh), F(7, Zbe), F(8, Ul), F(9, Kp), F(10, lv), F(11, cs)], wDi), Vbs = class extends ERe {
        constructor(t, e, n, i, r, s, o, a, l, c) {
          super(t, e), this.languageService = n, this.modelService = i, this.decorationsService = r, this.labelService = s, this.textFileService = o, this.contextService = a, this.notebookDocumentService = l, this.environmentService = c, this._onDidRender = this._register(new Ze()), this.onDidRender = this._onDidRender.event, this.label = void 0, this.decoration = this._register(new ei()), this.options = void 0, this.computedIconClasses = void 0, this.computedLanguageId = void 0, this.computedPathLabel = void 0, this.computedWorkspaceFolderLabel = void 0, this.lastRenderedLabelState = void 0, this.needsRedraw = void 0, this.isHidden = !1;
        }
        setLabel(t, e, n) {
          this.lastRenderedLabelState = void 0, super.setLabel(t, e, n);
        }
        notifyVisibilityChanged(t) {
          t === this.isHidden && (this.isHidden = !t, t && this.needsRedraw && (this.render({
            updateIcon: this.needsRedraw === 2,
            updateDecoration: this.needsRedraw === 2
          }), this.needsRedraw = void 0));
        }
        notifyModelLanguageChanged(t) {
          this.handleModelEvent(t);
        }
        notifyModelAdded(t) {
          this.handleModelEvent(t);
        }
        handleModelEvent(t) {
          const e = BVe(this.label);
          e && Xc(t.uri, e) && this.computedLanguageId !== t.getLanguageId() && (this.computedLanguageId = t.getLanguageId(), this.render({
            updateIcon: !0,
            updateDecoration: !1
          }));
        }
        notifyFileDecorationsChanges(t) {
          if (!this.options) return !1;
          const e = BVe(this.label);
          return e && this.options.fileDecorations && t.affectsResource(e) ? this.render({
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
        notifyFormattersChange(t) {
          BVe(this.label)?.scheme === t && this.render({
            updateIcon: !1,
            updateDecoration: !1
          });
        }
        notifyUntitledLabelChange(t) {
          Xc(t, BVe(this.label)) && this.render({
            updateIcon: !1,
            updateDecoration: !1
          });
        }
        notifyWorkspaceFoldersChange() {
          if (typeof this.computedWorkspaceFolderLabel == "string") {
            const t = BVe(this.label);
            st.isUri(t) && this.label?.name === this.computedWorkspaceFolderLabel && this.setFile(t, this.options);
          }
        }
        setFile(t, e) {
          const n = e?.hideLabel;
          let i;
          if (!n) {
            if (e?.fileKind === Ek.ROOT_FOLDER) {
              const s = this.contextService.getWorkspaceFolder(t);
              s && (i = s.name, this.computedWorkspaceFolderLabel = i);
            }
            i || (i = AFe(_8(t)));
          }
          let r;
          if (!e?.hidePath) {
            const s = this.labelService.getUriLabel(Dc(t), {
              relative: !0
            });
            s && s !== "." && (r = s);
          }
          this.setResource({
            resource: t,
            name: i,
            description: r,
            range: e?.range
          }, e);
        }
        setResource(t, e = Object.create(null)) {
          const n = BVe(t),
            i = t?.resource && !st.isUri(t.resource);
          if (!e.forceLabel && !i && n?.scheme === Mt.untitled) {
            const l = this.textFileService.untitled.get(n);
            if (l && !l.hasAssociatedFilePath) {
              if (typeof t.name == "string" && (t.name = l.name), typeof t.description == "string") {
                const u = l.resource.path;
                t.name !== u ? t.description = u : t.description = void 0;
              }
              const c = l.resource.path;
              l.name !== c ? e.title = `${l.name} \u2022 ${c}` : e.title = c;
            }
          }
          if (!e.forceLabel && !i && n?.scheme === Mt.vscodeNotebookCell) {
            const l = this.notebookDocumentService.getNotebook(n),
              c = l?.getCellIndex(n);
            l && c !== void 0 && typeof t.name == "string" && (e.title = D(3245, null, t.name, `${c + 1}`)), typeof t.name == "string" && l && c !== void 0 && typeof t.name == "string" && (t.name = D(3246, null, t.name, `${c + 1}`));
          }
          if (!e.forceLabel && !i && n?.scheme === Mt.vscodeNotebookCellOutput) {
            const l = this.notebookDocumentService.getNotebook(n),
              c = Jnl(n);
            if (c?.cellFragment) {
              if (!c.notebook) return;
              const u = c.notebook.with({
                  scheme: Mt.vscodeNotebookCell,
                  fragment: c.cellFragment
                }),
                d = l?.getCellIndex(u),
                h = c.outputIndex;
              d !== void 0 && h !== void 0 && typeof t.name == "string" ? t.name = D(3247, null, t.name, `${d + 1}`, `${h + 1}`) : d !== void 0 && typeof t.name == "string" && (t.name = D(3248, null, t.name, `${d + 1}`));
            }
          }
          const r = this.hasResourceChanged(t),
            s = r || this.hasPathLabelChanged(t),
            o = this.hasFileKindChanged(e),
            a = this.hasIconChanged(e);
          this.label = t, this.options = e, r && (this.computedLanguageId = void 0), s && (this.computedPathLabel = void 0), this.render({
            updateIcon: r || o || a,
            updateDecoration: r || o
          });
        }
        hasFileKindChanged(t) {
          const e = t?.fileKind,
            n = this.options?.fileKind;
          return e !== n;
        }
        hasResourceChanged(t) {
          const e = BVe(t),
            n = BVe(this.label);
          return e && n ? e.toString() !== n.toString() : !(!e && !n);
        }
        hasPathLabelChanged(t) {
          const e = BVe(t);
          return !!e && this.computedPathLabel !== this.labelService.getUriLabel(e);
        }
        hasIconChanged(t) {
          return this.options?.icon !== t?.icon;
        }
        clear() {
          this.label = void 0, this.options = void 0, this.computedLanguageId = void 0, this.computedIconClasses = void 0, this.computedPathLabel = void 0, this.lastRenderedLabelState = void 0, this.setLabel("");
        }
        render(t) {
          if (this.isHidden) return this.needsRedraw !== 2 && (this.needsRedraw = t.updateIcon || t.updateDecoration ? 2 : 1), !1;
          if (t.updateIcon && (this.computedIconClasses = void 0), !this.label) return !1;
          const e = {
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
            n = BVe(this.label);
          if (this.options?.title !== void 0 && (e.title = this.options.title), n && n.scheme !== Mt.data && (!this.options?.title || typeof this.options.title != "string" && !this.options.title.markdownNotSupportedFallback) && (this.computedPathLabel || (this.computedPathLabel = this.labelService.getUriLabel(n)), !e.title || typeof e.title == "string" ? e.title = this.computedPathLabel : e.title.markdownNotSupportedFallback || (e.title.markdownNotSupportedFallback = this.computedPathLabel)), this.options && !this.options.hideIcon && (this.computedIconClasses || (this.computedIconClasses = gR(this.modelService, this.languageService, n, this.options.fileKind, this.options.icon)), st.isUri(this.options.icon) && (e.iconPath = this.options.icon), this.options.iconElement && (e.iconElement = this.options.iconElement), e.extraClasses = this.computedIconClasses.slice(0)), this.options?.extraClasses && e.extraClasses.push(...this.options.extraClasses), this.options?.fileDecorations && n) {
            t.updateDecoration && (this.decoration.value = this.decorationsService.getDecoration(n, this.options.fileKind !== Ek.FILE));
            const s = this.decoration.value;
            if (s) {
              if (s.tooltip) {
                if (typeof e.title == "string") e.title = `${e.title} \u2022 ${s.tooltip}`;else if (typeof e.title?.markdown == "string") {
                  const o = `${e.title.markdown} \u2022 ${s.tooltip}`;
                  e.title = {
                    markdown: o,
                    markdownNotSupportedFallback: o
                  };
                }
              }
              s.strikethrough && (e.strikethrough = !0), this.options.fileDecorations.colors && e.extraClasses.push(s.labelClassName), this.options.fileDecorations.badges && (e.extraClasses.push(s.badgeClassName), e.extraClasses.push(s.iconClassName));
            }
          }
          this.label.range && (e.suffix = this.label.range.startLineNumber !== this.label.range.endLineNumber ? `:${this.label.range.startLineNumber}-${this.label.range.endLineNumber}` : `:${this.label.range.startLineNumber}`);
          const i = Array.isArray(this.label.name) ? [...this.label.name] : this.label.name ?? "",
            r = {
              label: i,
              description: this.label.description,
              title: Pig(e.title),
              descriptionTitle: Pig(e.descriptionTitle),
              suffix: e.suffix,
              extraClasses: [...e.extraClasses],
              bold: e.bold,
              italic: e.italic,
              strikethrough: e.strikethrough,
              supportIcons: e.supportIcons,
              matches: e.matches?.slice(0),
              descriptionMatches: e.descriptionMatches?.slice(0),
              separator: e.separator,
              domId: e.domId,
              disabledCommand: e.disabledCommand,
              labelEscapeNewLines: e.labelEscapeNewLines,
              iconPath: e.iconPath?.toString(),
              iconElement: e.iconElement
            };
          return fE0(this.lastRenderedLabelState, r) ? !1 : (this.setLabel(i, r.description, e), this.lastRenderedLabelState = r, this._onDidRender.fire(), !0);
        }
        dispose() {
          super.dispose(), this.label = void 0, this.options = void 0, this.computedLanguageId = void 0, this.computedIconClasses = void 0, this.computedPathLabel = void 0, this.computedWorkspaceFolderLabel = void 0, this.lastRenderedLabelState = void 0;
        }
      }, Vbs = Ae([F(2, Dh), F(3, ld), F(4, Zbe), F(5, Kp), F(6, lv), F(7, kr), F(8, Mrs), F(9, cs)], Vbs);
    }
  });
function gE0(t) {
  switch (t) {
    case Wa.Error:
      return Jyt;
    case Wa.Warning:
      return Fxr;
    default:
      return "";
  }
}
var Kbs,
  Dig = L({
    "terminalStatusList.js"() {
      "use strict";

      E(), vs(), qt(), Ve(), rb(), ur(), Ip(), v_(), na(), Ns(), Kbs = class extends at {
        constructor(t) {
          super(), this._configurationService = t, this._statuses = new Map(), this._statusTimeouts = this._register(new ua()), this._onDidAddStatus = this._register(new Ze()), this._onDidRemoveStatus = this._register(new Ze()), this._onDidChangePrimaryStatus = this._register(new Ze());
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
          let t;
          for (const e of this._statuses.values()) (!t || e.severity >= t.severity) && (e.icon || !t?.icon) && (t = e);
          return t;
        }
        get statuses() {
          return Array.from(this._statuses.values());
        }
        add(t, e) {
          if (t = this._applyAnimationSetting(t), this._statusTimeouts.deleteAndDispose(t.id), e && e > 0) {
            const i = Ut.setTimeout(() => this.remove(t), e);
            this._statusTimeouts.set(t.id, On(() => Ut.clearTimeout(i)));
          }
          const n = this._statuses.get(t.id);
          if (n && n !== t && (this._onDidRemoveStatus.fire(n), this._statuses.delete(n.id)), !this._statuses.has(t.id)) {
            const i = this.primary;
            this._statuses.set(t.id, t), this._onDidAddStatus.fire(t);
            const r = this.primary;
            i !== r && this._onDidChangePrimaryStatus.fire(r);
          }
        }
        remove(t) {
          const e = typeof t == "string" ? this._statuses.get(t) : t;
          if (e && this._statuses.get(e.id)) {
            this._statusTimeouts.deleteAndDispose(e.id);
            const n = this.primary?.id === e.id;
            this._statuses.delete(e.id), this._onDidRemoveStatus.fire(e), n && this._onDidChangePrimaryStatus.fire(this.primary);
          }
        }
        toggle(t, e) {
          e ? this.add(t) : this.remove(t);
        }
        _applyAnimationSetting(t) {
          if (!t.icon || ni.getModifier(t.icon) !== "spin" || this._configurationService.getValue("terminal.integrated.tabs.enableAnimation")) return t;
          let e;
          return t.icon.id === GJo.id ? e = yt.play : e = ni.modify(t.icon, void 0), {
            ...t,
            icon: e
          };
        }
      }, Kbs = Ae([F(0, fi)], Kbs);
    }
  });
function Nig(t, e) {
  const n = parseInt(e.get("terminal.integrated.tabs.showDetailed", -1) ?? "0");
  let i = "";
  const r = t.statusList.statuses,
    s = [];
  for (const l of r) n ? (l.detailedTooltip ?? l.tooltip) && (i += `

---

${l.icon ? `$(${l.icon?.id}) ` : ""}` + (l.detailedTooltip ?? l.tooltip ?? "")) : l.tooltip && (i += `

---

${l.icon ? `$(${l.icon?.id}) ` : ""}` + (l.tooltip ?? "")), l.hoverActions && s.push(...l.hoverActions);
  s.push({
    commandId: "toggleDetailedInfo",
    label: D(n ? 10373 : 10374, null),
    run() {
      e.store("terminal.integrated.tabs.showDetailed", (n + 1) % 2, -1, 0);
    }
  });
  const o = vE0(t, !!n);
  return {
    content: new zg(t.title + o + i, {
      supportThemeIcons: !0
    }),
    actions: s
  };
}
function vE0(t, e) {
  const n = [];
  if (t.processId && t.processId > 0 && n.push(D(10375, null, "PID", t.processId) + `
`), t.shellLaunchConfig.executable) {
    let i = "";
    if (!e && t.shellLaunchConfig.executable.length > 32) {
      const s = Yu(t.shellLaunchConfig.executable),
        o = t.shellLaunchConfig.executable.length - s.length - 1,
        a = t.shellLaunchConfig.executable.substring(o, o + 1);
      i += `\u2026${a}${s}`;
    } else i += t.shellLaunchConfig.executable;
    const r = Tte(t.injectedArgs || t.shellLaunchConfig.args || []).map(s => s.match(/\s/) ? `'${s}'` : s).join(" ");
    r && (i += ` ${r}`), n.push(D(10376, null, i));
  }
  return n.length ? `

---

${n.join(`
`)}` : "";
}
function _E0(t) {
  if (!t.xterm || t.isDisposed) return;
  const e = t.capabilities.get(2)?.hasRichCommandDetection ? D(10377, null) : t.capabilities.has(2) ? D(10378, null) : t.usedShellIntegrationInjection ? D(10379, null) : D(10380, null),
    n = [];
  t.shellType && n.push(`Shell type: \`${t.shellType}\``);
  const i = t.cwd;
  i && n.push(`Current working directory: \`${i}\``);
  const r = Array.from(t.xterm.shellIntegration.seenSequences);
  r.length > 0 && n.push(`Seen sequences: ${r.map(l => `\`${l}\``).join(", ")}`);
  const s = t.capabilities.get(6)?.promptType;
  s && n.push(`Prompt type: \`${s}\``);
  const o = t.capabilities.get(2)?.promptInputModel.getCombinedString();
  o !== void 0 && n.push(`Prompt input: \`\`\`${o}\`\`\``);
  const a = n.length > 0 ? `

` + n.map(l => `- ${l}`).join(`
`) : "";
  t.statusList.add({
    id: "shell-integration-info",
    severity: Wa.Info,
    tooltip: `${D(10381, null)}: ${e}`,
    detailedTooltip: `${D(10382, null)}: ${e}${a}`
  });
}
var Lig = L({
  "terminalTooltip.js"() {
    "use strict";

    E(), Lt(), ho(), Rk(), Gl(), rb();
  }
});
function dDn(t) {
  const [, e, n] = t.path.split("/");
  if (!e || !Number.parseInt(n)) throw new Error(`Could not parse terminal uri for resource ${t}`);
  return {
    workspaceId: e,
    instanceId: Number.parseInt(n)
  };
}
function Oig(t, e, n) {
  return st.from({
    scheme: Mt.vscodeTerminal,
    path: `/${t}/${e}`,
    fragment: n || void 0
  });
}
function Fig(t) {
  const e = t.dataTransfer?.getData("Terminals");
  if (e) {
    const n = JSON.parse(e),
      i = [];
    for (const r of n) i.push(st.parse(r));
    return i.length === 0 ? void 0 : i;
  }
}
function MAl(t, e) {
  if (e) {
    for (const n of t) if (n.resource.path === e.path) return n;
  }
}