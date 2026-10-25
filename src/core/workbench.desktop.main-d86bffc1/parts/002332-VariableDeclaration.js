var lIe = Object.freeze({
    id: "editor",
    order: 5,
    type: "object",
    title: k(268, null),
    scope: 6
  }),
  SQt = {
    ...lIe,
    properties: {
      "editor.tabSize": {
        type: "number",
        default: RU.tabSize,
        minimum: 1,
        maximum: 16,
        markdownDescription: k(269, null, "`#editor.detectIndentation#`")
      },
      "editor.indentSize": {
        anyOf: [{
          type: "string",
          enum: ["tabSize"]
        }, {
          type: "number",
          minimum: 1
        }],
        default: "tabSize",
        markdownDescription: k(270, null)
      },
      "editor.insertSpaces": {
        type: "boolean",
        default: RU.insertSpaces,
        markdownDescription: k(271, null, "`#editor.detectIndentation#`")
      },
      "editor.detectIndentation": {
        type: "boolean",
        default: RU.detectIndentation,
        markdownDescription: k(272, null, "`#editor.tabSize#`", "`#editor.insertSpaces#`")
      },
      "editor.trimAutoWhitespace": {
        type: "boolean",
        default: RU.trimAutoWhitespace,
        description: k(273, null)
      },
      "editor.largeFileOptimizations": {
        type: "boolean",
        default: RU.largeFileOptimizations,
        description: k(274, null)
      },
      "editor.wordBasedSuggestions": {
        enum: ["off", "currentDocument", "matchingDocuments", "allDocuments"],
        default: "matchingDocuments",
        enumDescriptions: [k(275, null), k(276, null), k(277, null), k(278, null)],
        description: k(279, null)
      },
      "editor.semanticHighlighting.enabled": {
        enum: [!0, !1, "configuredByTheme"],
        enumDescriptions: [k(280, null), k(281, null), k(282, null)],
        default: "configuredByTheme",
        description: k(283, null)
      },
      "editor.stablePeek": {
        type: "boolean",
        default: !1,
        markdownDescription: k(284, null)
      },
      "editor.maxTokenizationLineLength": {
        type: "integer",
        default: 2e4,
        description: k(285, null)
      },
      "editor.experimental.asyncTokenization": {
        type: "boolean",
        default: !0,
        description: k(286, null),
        tags: ["experimental"]
      },
      "editor.experimental.asyncTokenizationLogging": {
        type: "boolean",
        default: !1,
        description: k(287, null)
      },
      "editor.experimental.asyncTokenizationVerification": {
        type: "boolean",
        default: !1,
        description: k(288, null),
        tags: ["experimental"]
      },
      "editor.experimental.treeSitterTelemetry": {
        type: "boolean",
        default: !1,
        markdownDescription: k(289, null),
        tags: ["experimental", "onExP"]
      },
      "editor.experimental.preferTreeSitter.css": {
        type: "boolean",
        default: !1,
        markdownDescription: k(290, null),
        tags: ["experimental", "onExP"]
      },
      "editor.experimental.preferTreeSitter.typescript": {
        type: "boolean",
        default: !1,
        markdownDescription: k(291, null),
        tags: ["experimental", "onExP"]
      },
      "editor.experimental.preferTreeSitter.ini": {
        type: "boolean",
        default: !1,
        markdownDescription: k(292, null),
        tags: ["experimental", "onExP"]
      },
      "editor.experimental.preferTreeSitter.regex": {
        type: "boolean",
        default: !1,
        markdownDescription: k(293, null),
        tags: ["experimental", "onExP"]
      },
      "editor.language.brackets": {
        type: ["array", "null"],
        default: null,
        description: k(294, null),
        items: {
          type: "array",
          items: [{
            type: "string",
            description: k(295, null)
          }, {
            type: "string",
            description: k(296, null)
          }]
        }
      },
      "editor.language.colorizedBracketPairs": {
        type: ["array", "null"],
        default: null,
        description: k(297, null),
        items: {
          type: "array",
          items: [{
            type: "string",
            description: k(298, null)
          }, {
            type: "string",
            description: k(299, null)
          }]
        }
      },
      "diffEditor.maxComputationTime": {
        type: "number",
        default: R6.maxComputationTime,
        description: k(300, null)
      },
      "diffEditor.maxFileSize": {
        type: "number",
        default: R6.maxFileSize,
        description: k(301, null)
      },
      "diffEditor.renderSideBySide": {
        type: "boolean",
        default: R6.renderSideBySide,
        description: k(302, null)
      },
      "diffEditor.renderSideBySideInlineBreakpoint": {
        type: "number",
        default: R6.renderSideBySideInlineBreakpoint,
        description: k(303, null)
      },
      "diffEditor.useInlineViewWhenSpaceIsLimited": {
        type: "boolean",
        default: R6.useInlineViewWhenSpaceIsLimited,
        description: k(304, null)
      },
      "diffEditor.renderMarginRevertIcon": {
        type: "boolean",
        default: R6.renderMarginRevertIcon,
        description: k(305, null)
      },
      "diffEditor.renderGutterMenu": {
        type: "boolean",
        default: R6.renderGutterMenu,
        description: k(306, null)
      },
      "diffEditor.ignoreTrimWhitespace": {
        type: "boolean",
        default: R6.ignoreTrimWhitespace,
        description: k(307, null)
      },
      "diffEditor.renderIndicators": {
        type: "boolean",
        default: R6.renderIndicators,
        description: k(308, null)
      },
      "diffEditor.codeLens": {
        type: "boolean",
        default: R6.diffCodeLens,
        description: k(309, null)
      },
      "diffEditor.wordWrap": {
        type: "string",
        enum: ["off", "on", "inherit"],
        default: R6.diffWordWrap,
        markdownEnumDescriptions: [k(310, null), k(311, null), k(312, null, "`#editor.wordWrap#`")]
      },
      "diffEditor.diffAlgorithm": {
        type: "string",
        enum: ["legacy", "advanced"],
        default: R6.diffAlgorithm,
        markdownEnumDescriptions: [k(313, null), k(314, null)]
      },
      "diffEditor.hideUnchangedRegions.enabled": {
        type: "boolean",
        default: R6.hideUnchangedRegions.enabled,
        markdownDescription: k(315, null)
      },
      "diffEditor.hideUnchangedRegions.revealLineCount": {
        type: "integer",
        default: R6.hideUnchangedRegions.revealLineCount,
        markdownDescription: k(316, null),
        minimum: 1
      },
      "diffEditor.hideUnchangedRegions.minimumLineCount": {
        type: "integer",
        default: R6.hideUnchangedRegions.minimumLineCount,
        markdownDescription: k(317, null),
        minimum: 1
      },
      "diffEditor.hideUnchangedRegions.contextLineCount": {
        type: "integer",
        default: R6.hideUnchangedRegions.contextLineCount,
        markdownDescription: k(318, null),
        minimum: 1
      },
      "diffEditor.experimental.showMoves": {
        type: "boolean",
        default: R6.experimental.showMoves,
        markdownDescription: k(319, null)
      },
      "diffEditor.experimental.showEmptyDecorations": {
        type: "boolean",
        default: R6.experimental.showEmptyDecorations,
        description: k(320, null)
      },
      "diffEditor.experimental.useTrueInlineView": {
        type: "boolean",
        default: R6.experimental.useTrueInlineView,
        description: k(321, null)
      }
    }
  };
function F1b(e) {
  return typeof e.type < "u" || typeof e.anyOf < "u";
}
for (const e of MYe) {
  const t = e.schema;
  if (typeof t < "u") if (F1b(t)) SQt.properties[`editor.${e.name}`] = t;else for (const n in t) Object.hasOwnProperty.call(t, n) && (SQt.properties[n] = t[n]);
}
var B1b = yn.as(gu.Configuration);
B1b.registerConfiguration(SQt);
async function U1b(e) {
  const t = ["editor.fontFamily"],
    n = await e();
  for (const i of t) SQt.properties && SQt.properties[i] && (SQt.properties[i].defaultSnippets = n);
}
I(), Hr(), Ls(), Cc(), wd(), I(), br(), Lr(), ii(), we(), Qt(), ut(), QT(), wi(), tr(), bp(), rr(), vf(), Vp(), Ih(), Gl(), wve(), I(), ii();
var lv = new class {
    constructor() {
      this.QuickFix = new Ck("quickfix"), this.Refactor = new Ck("refactor"), this.RefactorExtract = this.Refactor.append("extract"), this.RefactorInline = this.Refactor.append("inline"), this.RefactorMove = this.Refactor.append("move"), this.RefactorRewrite = this.Refactor.append("rewrite"), this.Notebook = new Ck("notebook"), this.Source = new Ck("source"), this.SourceOrganizeImports = this.Source.append("organizeImports"), this.SourceFixAll = this.Source.append("fixAll"), this.SurroundWith = this.Refactor.append("surround");
    }
  }(),
  D4 = (e => (e.Refactor = "refactor", e.RefactorPreview = "refactor preview", e.Lightbulb = "lightbulb", e.Default = "other (default)", e.SourceAction = "source action", e.QuickFix = "quick fix action", e.FixAll = "fix all", e.OrganizeImports = "organize imports", e.AutoFix = "auto fix", e.QuickFixHover = "quick fix hover window", e.OnSave = "save participants", e.ProblemsView = "problems view", e))(D4 || {});
function $1b(e, t) {
  return !(e.include && !e.include.intersects(t) || e.excludes && e.excludes.some(n => EMp(t, n, e.include)) || !e.includeSourceActions && lv.Source.contains(t));
}
function H1b(e, t) {
  const n = t.kind ? new Ck(t.kind) : void 0;
  return !(e.include && (!n || !e.include.contains(n)) || e.excludes && n && e.excludes.some(i => EMp(n, i, e.include)) || !e.includeSourceActions && n && lv.Source.contains(n) || e.onlyIncludePreferredActions && !t.isPreferred);
}
function EMp(e, t, n) {
  return !(!t.contains(e) || n && t.contains(n));
}
var Cgr = class Zan {
    constructor(t, n, i) {
      this.kind = t, this.apply = n, this.preferred = i;
    }
    static fromUser(t, n) {
      return !t || typeof t != "object" ? new Zan(n.kind, n.apply, !1) : new Zan(Zan.getKindFromUser(t, n.kind), Zan.getApplyFromUser(t, n.apply), Zan.getPreferredUser(t));
    }
    static getApplyFromUser(t, n) {
      switch (typeof t.apply == "string" ? t.apply.toLowerCase() : "") {
        case "first":
          return "first";
        case "never":
          return "never";
        case "ifsingle":
          return "ifSingle";
        default:
          return n;
      }
    }
    static getKindFromUser(t, n) {
      return typeof t.kind == "string" ? new Ck(t.kind) : n;
    }
    static getPreferredUser(t) {
      return typeof t.preferred == "boolean" ? t.preferred : !1;
    }
  },
  W1b = class {
    constructor(e, t, n) {
      this.action = e, this.provider = t, this.highlightRange = n;
    }
    async resolve(e) {
      if (this.provider?.resolveCodeAction && !this.action.edit) {
        let t;
        try {
          t = await this.provider.resolveCodeAction(this.action, e);
        } catch (n) {
          s1(n);
        }
        t && (this.action.edit = t.edit);
      }
      return this;
    }
  },
  mqo = "editor.action.codeAction",
  gqo = "editor.action.quickFix",
  IMp = "editor.action.autoFix",
  fqo = "editor.action.refactor",
  vqo = "editor.action.sourceAction",
  _qo = "editor.action.organizeImports",
  bqo = "editor.action.fixAll",
  G1b = class FPr extends Ee {
    constructor(t, n, i) {
      super(), this.documentation = n, this._register(i), this.allActions = [...t].sort(FPr.codeActionsComparator), this.validActions = this.allActions.filter(({
        action: r
      }) => !r.disabled);
    }
    static codeActionsPreferredComparator(t, n) {
      return t.isPreferred && !n.isPreferred ? -1 : !t.isPreferred && n.isPreferred ? 1 : 0;
    }
    static codeActionsComparator({
      action: t
    }, {
      action: n
    }) {
      return t.isAI && !n.isAI ? 1 : !t.isAI && n.isAI ? -1 : iy(t.diagnostics) ? iy(n.diagnostics) ? FPr.codeActionsPreferredComparator(t, n) : -1 : iy(n.diagnostics) ? 1 : FPr.codeActionsPreferredComparator(t, n);
    }
    get hasAutoFix() {
      return this.validActions.some(({
        action: t
      }) => !!t.kind && lv.QuickFix.contains(new Ck(t.kind)) && !!t.isPreferred);
    }
    get hasAIFix() {
      return this.validActions.some(({
        action: t
      }) => !!t.isAI);
    }
    get allAIFixes() {
      return this.validActions.every(({
        action: t
      }) => !!t.isAI);
    }
  },
  yqo = {
    actions: [],
    documentation: void 0
  };
async function Yye(e, t, n, i, r, s = {}) {
  const o = i.filter || {},
    a = {
      ...o,
      excludes: [...(o.excludes || []), lv.Notebook]
    },
    c = {
      only: o.include?.value,
      trigger: i.type
    },
    l = i.type === MBt.Auto,
    u = V1b(e, t, l ? a : o),
    h = new So(r),
    p = s.wrapper ?? ((b, y, w) => w(Iue.None)),
    g = new We(),
    f = u.map(async b => {
      const y = new rkn(t, h.token);
      return g.add(y), p(b, y, E => j1b({
        provider: b,
        model: t,
        rangeOrSelection: n,
        codeActionContext: c,
        filter: o,
        cts: y,
        disposables: g,
        progress: E
      }));
    }),
    v = e.onDidChange(() => {
      const b = e.all(t);
      nh(b, u) || h.cancel();
    });
  try {
    const b = (await Promise.all(f)).filter(x => !!x),
      y = b.map(x => x.actions).flat(),
      w = [...id(b.map(x => x.documentation).filter(x => !!x)), ...q1b(e, t, i, y)],
      E = new G1b(y, w, g);
    return g.add(E), E;
  } catch (b) {
    throw g.dispose(), b;
  } finally {
    v.dispose(), h.dispose();
  }
}
async function j1b(e) {
  const {
      provider: t,
      model: n,
      rangeOrSelection: i,
      codeActionContext: r,
      filter: s,
      cts: o,
      progress: a,
      disposables: c
    } = e,
    l = setTimeout(() => {
      t.displayName && a.report({
        message: k(965, null, t.displayName, "command:workbench.action.openSettings?%5B%22editor.codeActionsOnSave%22%5D")
      });
    }, 1250);
  try {
    const u = await t.provideCodeActions(n, i, r, o.token);
    if (c.isDisposed) return u?.dispose(), yqo;
    if (u && c.add(u), o.token.isCancellationRequested) return yqo;
    const h = (u?.actions || []).filter(g => g && H1b(s, g)),
      p = z1b(t, h, s.include);
    return {
      actions: h.map(g => new W1b(g, t)),
      documentation: p
    };
  } catch (u) {
    if (Ia(u)) throw u;
    return s1(u), yqo;
  } finally {
    clearTimeout(l);
  }
}
function V1b(e, t, n) {
  return e.all(t).filter(i => i.providedCodeActionKinds ? i.providedCodeActionKinds.some(r => $1b(n, new Ck(r))) : !0);
}
function* q1b(e, t, n, i) {
  if (t && i.length) for (const r of e.all(t)) r._getAdditionalMenuItems && (yield* r._getAdditionalMenuItems?.({
    trigger: n.type,
    only: n.filter?.include?.value
  }, i.map(s => s.action)));
}
function z1b(e, t, n) {
  if (!e.documentation) return;
  const i = e.documentation.map(r => ({
    kind: new Ck(r.kind),
    command: r.command
  }));
  if (n) {
    let r;
    for (const s of i) s.kind.contains(n) && (r ? r.kind.contains(s.kind) && (r = s) : r = s);
    if (r) return r?.command;
  }
  for (const r of t) if (r.kind) {
    for (const s of i) if (s.kind.contains(new Ck(r.kind))) return s.command;
  }
}
var Xye = (e => (e.OnSave = "onSave", e.FromProblemsView = "fromProblemsView", e.FromCodeActions = "fromCodeActions", e.FromAILightbulb = "fromAILightbulb", e.FromProblemsHover = "fromProblemsHover", e))(Xye || {});
async function RIt(e, t, n, i, r = ur.None) {
  const s = e.get(wL),
    o = e.get(Wn),
    a = e.get(pi),
    c = e.get(P0);
  if (c.playSignal(Of.codeActionTriggered), await t.resolve(r), !r.isCancellationRequested && !(t.action.edit?.edits.length && !(await s.apply(t.action.edit, {
    editor: i?.editor,
    label: t.action.title,
    quotableLabel: t.action.title,
    code: "undoredo.codeAction",
    respectAutoSaveConfig: n !== "onSave",
    showPreview: i?.preview
  })).isApplied)) {
    if (t.action.command) try {
      await o.executeCommand(t.action.command.id, ...(t.action.command.arguments || []));
    } catch (l) {
      const u = K1b(l);
      a.error(typeof u == "string" ? u : k(966, null));
    }
    setTimeout(() => c.playSignal(Of.codeActionApplied), 100);
  }
}
function K1b(e) {
  return typeof e == "string" ? e : e instanceof Error && typeof e.message == "string" ? e.message : void 0;
}
xi.registerCommand("_executeCodeActionProvider", async function (e, t, n, i, r) {
  if (!(t instanceof Ae)) throw C_();
  const {
      codeActionProvider: s
    } = e.get(sl),
    o = e.get(yc).getModel(t);
  if (!o) throw C_();
  const a = Ja.isISelection(n) ? Ja.liftSelection(n) : _t.isIRange(n) ? o.validateRange(n) : void 0;
  if (!a) throw C_();
  const c = typeof i == "string" ? new Ck(i) : void 0,
    l = await Yye(s, o, a, {
      type: MBt.Invoke,
      triggerAction: D4.Default,
      filter: {
        includeSourceActions: !0,
        include: c
      }
    }, ur.None, void 0),
    u = [],
    h = Math.min(l.validActions.length, typeof r == "number" ? r : 0);
  for (let p = 0; p < h; p++) u.push(l.validActions[p].resolve(ur.None));
  try {
    return await Promise.all(u), l.validActions.map(p => p.action);
  } finally {
    setTimeout(() => l.dispose(), 100);
  }
}), ut(), dn(), I(), Jt(), gS(), ii(), zC(), we(), ut(), wi(), Sn(), dn(), nt(), W_(), bp(), oc(), yC(), us(), Ct(), ya(), Av(), Ih(), IXe(), I(), zC(), ao();
var rHn = class {
  constructor(e) {
    this.keybindingService = e;
  }
  getResolver() {
    const e = new zf(() => this.keybindingService.getKeybindings().filter(t => rHn.codeActionCommands.indexOf(t.command) >= 0).filter(t => t.resolvedKeybinding).map(t => {
      let n = t.commandArgs;
      return t.command === _qo ? n = {
        kind: lv.SourceOrganizeImports.value
      } : t.command === bqo && (n = {
        kind: lv.SourceFixAll.value
      }), {
        resolvedKeybinding: t.resolvedKeybinding,
        ...Cgr.fromUser(n, {
          kind: Ck.None,
          apply: "never"
        })
      };
    }));
    return t => {
      if (t.kind) return this.bestKeybindingForCodeAction(t, e.value)?.resolvedKeybinding;
    };
  }
  bestKeybindingForCodeAction(e, t) {
    if (!e.kind) return;
    const n = new Ck(e.kind);
    return t.filter(i => i.kind.contains(n)).filter(i => i.preferred ? e.isPreferred : !0).reduceRight((i, r) => i ? i.kind.contains(r.kind) ? r : i : r, void 0);
  }
};
rHn.codeActionCommands = [fqo, mqo, vqo, _qo, bqo], rHn = re([C(0, Yr)], rHn), I(), I(), Si(), I(), ut(), oc();
var NfC = Nt("symbolIcon.arrayForeground", pd, k(1629, null)),
  OfC = Nt("symbolIcon.booleanForeground", pd, k(1630, null)),
  FfC = Nt("symbolIcon.classForeground", {
    dark: "#EE9D28",
    light: "#D67E00",
    hcDark: "#EE9D28",
    hcLight: "#D67E00"
  }, k(1631, null)),
  BfC = Nt("symbolIcon.colorForeground", pd, k(1632, null)),
  UfC = Nt("symbolIcon.constantForeground", pd, k(1633, null)),
  $fC = Nt("symbolIcon.constructorForeground", {
    dark: "#B180D7",
    light: "#652D90",
    hcDark: "#B180D7",
    hcLight: "#652D90"
  }, k(1634, null)),
  xMp = Nt("symbolIcon.enumeratorForeground", {
    dark: "#EE9D28",
    light: "#D67E00",
    hcDark: "#EE9D28",
    hcLight: "#D67E00"
  }, k(1635, null)),
  Y1b = Nt("symbolIcon.enumeratorMemberForeground", {
    dark: "#75BEFF",
    light: "#007ACC",
    hcDark: "#75BEFF",
    hcLight: "#007ACC"
  }, k(1636, null)),
  HfC = Nt("symbolIcon.eventForeground", {
    dark: "#EE9D28",
    light: "#D67E00",
    hcDark: "#EE9D28",
    hcLight: "#D67E00"
  }, k(1637, null)),
  WfC = Nt("symbolIcon.fieldForeground", {
    dark: "#75BEFF",
    light: "#007ACC",
    hcDark: "#75BEFF",
    hcLight: "#007ACC"
  }, k(1638, null)),
  X1b = Nt("symbolIcon.fileForeground", pd, k(1639, null)),
  Z1b = Nt("symbolIcon.folderForeground", pd, k(1640, null)),
  GfC = Nt("symbolIcon.functionForeground", {
    dark: "#B180D7",
    light: "#652D90",
    hcDark: "#B180D7",
    hcLight: "#652D90"
  }, k(1641, null)),
  jfC = Nt("symbolIcon.interfaceForeground", {
    dark: "#75BEFF",
    light: "#007ACC",
    hcDark: "#75BEFF",
    hcLight: "#007ACC"
  }, k(1642, null)),
  VfC = Nt("symbolIcon.keyForeground", pd, k(1643, null)),
  qfC = Nt("symbolIcon.keywordForeground", pd, k(1644, null)),
  AMp = Nt("symbolIcon.methodForeground", {
    dark: "#B180D7",
    light: "#652D90",
    hcDark: "#B180D7",
    hcLight: "#652D90"
  }, k(1645, null)),
  zfC = Nt("symbolIcon.moduleForeground", pd, k(1646, null)),
  KfC = Nt("symbolIcon.namespaceForeground", pd, k(1647, null)),
  YfC = Nt("symbolIcon.nullForeground", pd, k(1648, null)),
  XfC = Nt("symbolIcon.numberForeground", pd, k(1649, null)),
  ZfC = Nt("symbolIcon.objectForeground", pd, k(1650, null)),
  QfC = Nt("symbolIcon.operatorForeground", pd, k(1651, null)),
  JfC = Nt("symbolIcon.packageForeground", pd, k(1652, null)),
  evC = Nt("symbolIcon.propertyForeground", pd, k(1653, null)),
  tvC = Nt("symbolIcon.referenceForeground", pd, k(1654, null)),
  nvC = Nt("symbolIcon.snippetForeground", pd, k(1655, null)),
  ivC = Nt("symbolIcon.stringForeground", pd, k(1656, null)),
  rvC = Nt("symbolIcon.structForeground", pd, k(1657, null)),
  svC = Nt("symbolIcon.textForeground", pd, k(1658, null)),
  ovC = Nt("symbolIcon.typeParameterForeground", pd, k(1659, null)),
  avC = Nt("symbolIcon.unitForeground", pd, k(1660, null)),
  Q1b = Nt("symbolIcon.variableForeground", {
    dark: "#75BEFF",
    light: "#007ACC",
    hcDark: "#75BEFF",
    hcLight: "#007ACC"
  }, k(1661, null));
ut();
var Tgr = "Fix in Agent",
  RMp = Object.freeze({
    kind: Ck.Empty,
    title: k(1002, null)
  }),
  J1b = Object.freeze([{
    kind: lv.QuickFix,
    title: k(1003, null)
  }, {
    kind: lv.RefactorExtract,
    title: k(1004, null),
    icon: Oe.wrench
  }, {
    kind: lv.RefactorInline,
    title: k(1005, null),
    icon: Oe.wrench
  }, {
    kind: lv.RefactorRewrite,
    title: k(1006, null),
    icon: Oe.wrench
  }, {
    kind: lv.RefactorMove,
    title: k(1007, null),
    icon: Oe.wrench
  }, {
    kind: lv.SurroundWith,
    title: k(1008, null),
    icon: Oe.surroundWith
  }, {
    kind: lv.Source,
    title: k(1009, null),
    icon: Oe.symbolFile
  }, RMp]);
function eTb(e, t, n) {
  if (!t) return e.map(o => ({
    kind: "action",
    item: o,
    group: RMp,
    disabled: !!o.action.disabled,
    label: o.action.disabled || o.action.title,
    canPreview: !!o.action.edit?.edits.length
  }));
  const i = J1b.map(o => ({
    group: o,
    actions: []
  }));
  for (const o of e) {
    const a = o.action.kind ? new Ck(o.action.kind) : Ck.None;
    for (const c of i) if (c.group.kind.contains(a)) {
      c.actions.push(o);
      break;
    }
  }
  const r = i.find(o => o.group.kind === lv.QuickFix);
  if (r !== void 0) {
    r.actions.sort((a, c) => {
      const l = [Tgr],
        u = l.findIndex(p => a.action.title.includes(p)),
        h = l.findIndex(p => c.action.title.includes(p));
      return u === -1 && h === -1 ? 0 : u !== -1 && h === -1 ? 1 : u === -1 && h !== -1 ? -1 : u - h;
    });
    const o = r.actions.findIndex(a => a.action.title.trim() === Tgr);
    r.actions = r.actions.filter((a, c, l) => a.action.title.trim() !== Tgr || c === o).filter(a => !a.action.title.includes("using Copilot"));
  }
  const s = [];
  for (const o of i) if (o.actions.length) {
    s.push({
      kind: "header",
      group: o.group
    });
    for (const a of o.actions) {
      const c = o.group;
      s.push({
        kind: "action",
        item: a,
        group: a.action.title.trim() === Tgr ? {
          ...o.group,
          icon: Oe.sparkle
        } : o.group,
        label: a.action.title,
        disabled: !!a.action.disabled,
        keybinding: n(a.action)
      });
    }
  }
  return s;
}
I(), gn(), ii(), Ct(), we(), Ui(), dn(), d1(), ya(), vf();
var MMp = new Mt("supportedCodeAction", ""),
  DMp = "_typescript.applyFixAllCodeAction",
  tTb = class extends Ee {
    constructor(e, t, n, i = 250) {
      super(), this._editor = e, this._markerService = t, this._signalChange = n, this._delay = i, this._autoTriggerTimer = this._register(new IE()), this._register(this._markerService.onMarkerChanged(r => this._onMarkerChanges(r))), this._register(this._editor.onDidChangeCursorPosition(() => this._tryAutoTrigger()));
    }
    trigger(e) {
      const t = this._getRangeOfSelectionUnlessWhitespaceEnclosed(e);
      this._signalChange(t ? {
        trigger: e,
        selection: t
      } : void 0);
    }
    _onMarkerChanges(e) {
      const t = this._editor.getModel();
      t && e.some(n => xc(n, t.uri)) && this._tryAutoTrigger();
    }
    _tryAutoTrigger() {
      this._autoTriggerTimer.cancelAndSet(() => {
        this.trigger({
          type: 2,
          triggerAction: D4.Default
        });
      }, this._delay);
    }
    _getRangeOfSelectionUnlessWhitespaceEnclosed(e) {
      if (!this._editor.hasModel()) return;
      const t = this._editor.getSelection();
      if (e.type === 1) return t;
      const n = this._editor.getOption(66).enabled;
      if (n !== yBt.Off) {
        {
          if (n === yBt.On) return t;
          if (n === yBt.OnCode) {
            if (!t.isEmpty()) return t;
            const r = this._editor.getModel(),
              {
                lineNumber: s,
                column: o
              } = t.getPosition(),
              a = r.getLineContent(s);
            if (a.length === 0) return;
            if (o === 1) {
              if (/\s/.test(a[0])) return;
            } else if (o === r.getLineMaxColumn(s)) {
              if (/\s/.test(a[a.length - 1])) return;
            } else if (/\s/.test(a[o - 2]) && /\s/.test(a[o - 1])) return;
          }
        }
        return t;
      }
    }
  },
  qst;
(e => {
  let t;
  (i => {
    i[i.Empty = 0] = "Empty", i[i.Triggered = 1] = "Triggered";
  })(t = e.Type || (e.Type = {})), e.Empty = {
    type: 0
  };
  class n {
    constructor(r, s, o) {
      this.trigger = r, this.position = s, this._cancellablePromise = o, this.type = 1, this.actions = o.then(a => (this._resolvedActions = a, a)).catch(a => {
        if (Ia(a)) return sHn;
        throw a;
      });
    }
    cancel() {
      this._cancellablePromise.cancel();
    }
    disposeResolvedActions() {
      this._resolvedActions?.dispose(), this._resolvedActions = void 0;
    }
  }
  e.Triggered = n;
})(qst || (qst = {}));
var sHn = Object.freeze({
    allActions: [],
    validActions: [],
    dispose: () => {},
    documentation: [],
    hasAutoFix: !1,
    hasAIFix: !1,
    allAIFixes: !1
  }),
  nTb = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._editor = e, this._registry = t, this._markerService = n, this._progressService = r, this._configurationService = s, this._codeActionOracle = this._register(new on()), this._state = qst.Empty, this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event, this._automaticCodeActionsDisposable = this._register(new on()), this._deferredStateTransition = this._register(new IE()), this._disposed = !1, this._supportedCodeActions = MMp.bindTo(i), this._register(this._editor.onDidChangeModel(() => this._update())), this._register(this._editor.onDidChangeModelLanguage(() => this._update())), this._register(this._registry.onDidChange(() => this._update())), this._register(this._editor.onDidChangeConfiguration(o => {
        o.hasChanged(66) && this._update();
      })), this._update();
    }
    dispose() {
      this._disposed || (this._disposed = !0, super.dispose(), this.setState(qst.Empty, !0));
    }
    _settingEnabledNearbyQuickfixes() {
      const e = this._editor?.getModel();
      return this._configurationService ? this._configurationService.getValue("editor.codeActionWidget.includeNearbyQuickFixes", {
        resource: e?.uri
      }) : !1;
    }
    _retainCodeActionsIfCurrent(e, t, n) {
      return this._disposed || n.isCancellationRequested ? (t.dispose(), !1) : (e.type === 2 && (this._automaticCodeActionsDisposable.value = t), !0);
    }
    _update() {
      if (this._disposed) return;
      this._codeActionOracle.value = void 0, this._deferredStateTransition.cancel(), this.setState(qst.Empty), this._automaticCodeActionsDisposable.clear();
      const e = this._editor.getModel();
      if (e && this._registry.has(e) && !this._editor.getOption(96)) {
        const t = this._registry.all(e).flatMap(n => n.providedCodeActionKinds ?? []);
        this._supportedCodeActions.set(t.join(" ")), this._codeActionOracle.value = new tTb(this._editor, this._markerService, n => {
          if (this._deferredStateTransition.cancel(), !n) {
            this._state.type === 1 && this._state.trigger.type === 1 || this.setState(qst.Empty);
            return;
          }
          const i = n.selection.getStartPosition(),
            r = Vb(async a => {
              if (this._settingEnabledNearbyQuickfixes() && n.trigger.type === 1 && (n.trigger.triggerAction === D4.QuickFix || n.trigger.filter?.include?.contains(lv.QuickFix))) {
                const l = await Yye(this._registry, e, n.selection, n.trigger, a);
                if (!this._retainCodeActionsIfCurrent(n.trigger, l, a)) return sHn;
                const u = [...l.allActions],
                  h = l.validActions?.some(g => g.action.kind ? lv.QuickFix.contains(new Ck(g.action.kind)) : !1),
                  p = this._markerService.read({
                    resource: e.uri
                  });
                if (h) {
                  for (const g of l.validActions) g.action.command?.arguments?.some(f => typeof f == "string" && f.includes(DMp)) && (g.action.diagnostics = [...p.filter(f => f.relatedInformation)]);
                  return {
                    validActions: l.validActions,
                    allActions: u,
                    documentation: l.documentation,
                    hasAutoFix: l.hasAutoFix,
                    hasAIFix: l.hasAIFix,
                    allAIFixes: l.allAIFixes,
                    dispose: () => {
                      l.dispose();
                    }
                  };
                } else if (!h && p.length > 0) {
                  const g = n.selection.getPosition();
                  let f = g,
                    v = Number.MAX_VALUE;
                  const b = [...l.validActions];
                  for (const w of p) {
                    const E = w.endColumn,
                      x = w.endLineNumber,
                      A = w.startLineNumber;
                    if (x === g.lineNumber || A === g.lineNumber) {
                      f = new Yn(x, E);
                      const M = {
                          type: n.trigger.type,
                          triggerAction: n.trigger.triggerAction,
                          filter: {
                            include: n.trigger.filter?.include ? n.trigger.filter?.include : lv.QuickFix
                          },
                          autoApply: n.trigger.autoApply,
                          context: {
                            notAvailableMessage: n.trigger.context?.notAvailableMessage || "",
                            position: f
                          }
                        },
                        D = new Ja(f.lineNumber, f.column, f.lineNumber, f.column),
                        L = await Yye(this._registry, e, D, M, a);
                      if (a.isCancellationRequested) return L.dispose(), sHn;
                      if (L.validActions.length !== 0) {
                        for (const O of L.validActions) O.action.command?.arguments?.some(F => typeof F == "string" && F.includes(DMp)) && (O.action.diagnostics = [...p.filter(F => F.relatedInformation)]);
                        l.allActions.length === 0 && u.push(...L.allActions), Math.abs(g.column - E) < v ? b.unshift(...L.validActions) : b.push(...L.validActions);
                      }
                      v = Math.abs(g.column - E);
                    }
                  }
                  const y = b.filter((w, E, x) => x.findIndex(A => A.action.title === w.action.title) === E);
                  return y.sort((w, E) => w.action.isPreferred && !E.action.isPreferred ? -1 : !w.action.isPreferred && E.action.isPreferred || w.action.isAI && !E.action.isAI ? 1 : !w.action.isAI && E.action.isAI ? -1 : 0), {
                    validActions: y,
                    allActions: u,
                    documentation: l.documentation,
                    hasAutoFix: l.hasAutoFix,
                    hasAIFix: l.hasAIFix,
                    allAIFixes: l.allAIFixes,
                    dispose: () => {
                      l.dispose();
                    }
                  };
                }
                l.dispose();
              }
              if (n.trigger.type === 1) {
                const l = await Yye(this._registry, e, n.selection, n.trigger, a);
                return this._retainCodeActionsIfCurrent(n.trigger, l, a) ? l : sHn;
              }
              const c = await Yye(this._registry, e, n.selection, n.trigger, a);
              return this._retainCodeActionsIfCurrent(n.trigger, c, a) ? c : sHn;
            });
          n.trigger.type === 1 && this._progressService?.showWhile(r, 250);
          const s = new qst.Triggered(n.trigger, i, r);
          let o = !1;
          this._state.type === 1 && (o = this._state.trigger.type === 1 && s.type === 1 && s.trigger.type === 2 && this._state.position !== s.position), o ? this._deferredStateTransition.cancelAndSet(() => {
            this.setState(s);
          }, 500) : this.setState(s);
        }, void 0), this._codeActionOracle.value.trigger({
          type: 2,
          triggerAction: D4.Default
        });
      } else this._supportedCodeActions.reset();
    }
    trigger(e) {
      this._codeActionOracle.value?.trigger(e);
    }
    setState(e, t) {
      e !== this._state && (this._state.type === 1 && (e.type === 1 && this._state.trigger.type === 1 && e.trigger.type === 2 || this._state.cancel(), e.type === 0 && this._state.trigger.type === 1 && this._state.disposeResolvedActions()), this._state = e, !t && !this._disposed && this._onDidChangeState.fire(e));
    }
  };
d1(), I(), Jt(), xI(), Si(), Ct(), we(), Ar(), Ab(), Av(), Tas(), ut(), ao(), hh(), rr();
var PMp = Fi("gutter-lightbulb", Oe.lightBulb, k(1010, null)),
  LMp = Fi("gutter-lightbulb-auto-fix", Oe.lightbulbAutofix, k(1011, null)),
  NMp = Fi("gutter-lightbulb-sparkle", Oe.lightbulbSparkle, k(1012, null)),
  OMp = Fi("gutter-lightbulb-aifix-auto-fix", Oe.lightbulbSparkleAutofix, k(1013, null)),
  FMp = Fi("gutter-lightbulb-sparkle-filled", Oe.sparkleFilled, k(1014, null)),
  uIe;
(e => {
  let t;
  (i => {
    i[i.Hidden = 0] = "Hidden", i[i.Showing = 1] = "Showing";
  })(t = e.Type || (e.Type = {})), e.Hidden = {
    type: 0
  };
  class n {
    constructor(r, s, o, a) {
      this.actions = r, this.trigger = s, this.editorPosition = o, this.widgetPosition = a, this.type = 1;
    }
  }
  e.Showing = n;
})(uIe || (uIe = {}));