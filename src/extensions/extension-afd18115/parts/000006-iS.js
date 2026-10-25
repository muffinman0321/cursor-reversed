async function iS(i, t, e, r, n, o) {
  for (let s of n) for (let {
    codes: a,
    fixName: c
  } of i) {
    if (o.isCancellationRequested) return;
    if (!a.has(s.code)) continue;
    let l = {
        ...M.toFileRangeRequestArgs(r, s.range),
        errorCodes: [+s.code]
      },
      d = await e.execute("getCodeFixes", l, o);
    if (d.type !== "response") continue;
    let p = d.body?.find(u => u.fixName === c);
    if (p) {
      Le.withFileCodeEdits(t, e, p.changes);
      break;
    }
  }
}
async function Wa(i, t, e, r, n, o) {
  for (let s of n) for (let {
    codes: a,
    fixName: c
  } of i) {
    if (o.isCancellationRequested) return;
    if (!a.has(s.code)) continue;
    let l = {
        ...M.toFileRangeRequestArgs(r, s.range),
        errorCodes: [+s.code]
      },
      d = await e.execute("getCodeFixes", l, o);
    if (d.type !== "response" || !d.body?.length) continue;
    let p = d.body?.find(w => w.fixName === c);
    if (!p) continue;
    if (!p.fixId) {
      Le.withFileCodeEdits(t, e, p.changes);
      return;
    }
    let u = {
        scope: {
          type: "file",
          args: {
            file: r
          }
        },
        fixId: p.fixId
      },
      h = await e.execute("getCombinedCodeFix", u, o);
    if (h.type !== "response" || !h.body) return;
    Le.withFileCodeEdits(t, e, h.body.changes);
    return;
  }
}
function nS(i, t, e, r) {
  return W([H(t, 2)], () => {
    let n = new Ua(t, e, r);
    return Me.languages.registerCodeActionsProvider(i.semantic, n, n.metadata);
  });
}
var Me,
  Yi,
  qa,
  Va,
  ja,
  Ua,
  bu = x(() => {
    "use strict";

    Me = v(require("vscode"));
    Oa();
    Na();
    te();
    ae();
    ye();
    Yi = class extends Me.CodeAction {}, qa = class i extends Yi {
      static {
        this.kind = Me.CodeActionKind.SourceFixAll.append("ts");
      }
      constructor() {
        super(Me.l10n.t("Fix all fixable JS/TS issues"), i.kind);
      }
      async build(t, e, r, n) {
        this.edit = new Me.WorkspaceEdit(), await iS([{
          codes: nu,
          fixName: Do
        }, {
          codes: su,
          fixName: Eo
        }], this.edit, t, e, r, n), await Wa([{
          codes: Io,
          fixName: _o
        }], this.edit, t, e, r, n);
      }
    }, Va = class i extends Yi {
      static {
        this.kind = Me.CodeActionKind.Source.append("removeUnused").append("ts");
      }
      constructor() {
        super(Me.l10n.t("Remove all unused code"), i.kind);
      }
      async build(t, e, r, n) {
        this.edit = new Me.WorkspaceEdit(), await Wa([{
          codes: ko,
          fixName: Fo
        }], this.edit, t, e, r, n);
      }
    }, ja = class i extends Yi {
      static {
        this.kind = Me.CodeActionKind.Source.append("addMissingImports").append("ts");
      }
      constructor() {
        super(Me.l10n.t("Add all missing imports"), i.kind);
      }
      async build(t, e, r, n) {
        this.edit = new Me.WorkspaceEdit(), await Wa([{
          codes: ou,
          fixName: Ao
        }], this.edit, t, e, r, n);
      }
    }, Ua = class i {
      constructor(t, e, r) {
        this.client = t;
        this.fileConfigurationManager = e;
        this.diagnosticsManager = r;
      }
      static {
        this.kindProviders = [qa, Va, ja];
      }
      get metadata() {
        return {
          providedCodeActionKinds: i.kindProviders.map(t => t.kind)
        };
      }
      async provideCodeActions(t, e, r, n) {
        if (!r.only || !Me.CodeActionKind.Source.intersects(r.only)) return;
        let o = this.client.toOpenTsFilePath(t);
        if (!o) return;
        let s = this.getFixAllActions(r.only),
          a = this.diagnosticsManager.getDiagnostics(t.uri);
        if (!a.length) return s;
        if (await this.fileConfigurationManager.ensureConfigurationForDocument(t, n), !n.isCancellationRequested) return await Promise.all(s.map(c => c.build(this.client, o, a, n))), s;
      }
      getFixAllActions(t) {
        return i.kindProviders.filter(e => t.intersects(e.kind)).map(e => new e());
      }
    };
  });
var Cu = {};
ee(Cu, {
  register: () => oS
});
function oS(i, t) {
  return Ft.languages.registerFoldingRangeProvider(i.syntax, new Ka(t));
}
var Ft,
  Ka,
  Tu = x(() => {
    "use strict";

    Ft = v(require("vscode"));
    te();
    dt();
    Ka = class i {
      constructor(t) {
        this.client = t;
      }
      async provideFoldingRanges(t, e, r) {
        let n = this.client.toOpenTsFilePath(t);
        if (!n) return;
        let o = {
            file: n
          },
          s = await this.client.execute("getOutliningSpans", o, r);
        if (!(s.type !== "response" || !s.body)) return ke(s.body.map(a => this.convertOutliningSpan(a, t)));
      }
      convertOutliningSpan(t, e) {
        let r = M.fromTextSpan(t.textSpan),
          n = i.getFoldingRangeKind(t);
        if (t.kind === "comment") {
          let a = e.lineAt(r.start.line).text;
          if (/\/\/\s*#endregion/gi.test(a)) return;
        }
        let o = r.start.line,
          s = this.adjustFoldingEnd(r, e);
        return new Ft.FoldingRange(o, s, n);
      }
      static {
        this.foldEndPairCharacters = ["}", "]", ")", "`", ">"];
      }
      adjustFoldingEnd(t, e) {
        if (t.end.character > 0) {
          let r = e.getText(new Ft.Range(t.end.translate(0, -1), t.end));
          if (i.foldEndPairCharacters.includes(r)) return Math.max(t.end.line - 1, t.start.line);
        }
        return t.end.line;
      }
      static getFoldingRangeKind(t) {
        switch (t.kind) {
          case "comment":
            return Ft.FoldingRangeKind.Comment;
          case "region":
            return Ft.FoldingRangeKind.Region;
          case "imports":
            return Ft.FoldingRangeKind.Imports;
          case "code":
          default:
            return;
        }
      }
    };
  });
var Pu = {};
ee(Pu, {
  register: () => sS
});
function sS(i, t, e, r) {
  return W([si("format.enabled", {
    fallbackSection: t.id,
    fallbackSubSectionNameOverride: "format.enable"
  })], () => {
    let n = new $a(e, r);
    return Zi.Disposable.from(Zi.languages.registerOnTypeFormattingEditProvider(i.syntax, n, ";", "}", `
`), Zi.languages.registerDocumentRangeFormattingEditProvider(i.syntax, n));
  });
}
var Zi,
  $a,
  xu = x(() => {
    "use strict";

    Zi = v(require("vscode"));
    te();
    ye();
    $a = class {
      constructor(t, e) {
        this.client = t;
        this.fileConfigurationManager = e;
      }
      async provideDocumentRangeFormattingEdits(t, e, r, n) {
        let o = this.client.toOpenTsFilePath(t);
        if (!o) return;
        await this.fileConfigurationManager.ensureConfigurationOptions(t, r, n);
        let s = M.toFormattingRequestArgs(o, e),
          a = await this.client.execute("format", s, n);
        if (!(a.type !== "response" || !a.body)) return a.body.map(dr.fromCodeEdit);
      }
      async provideOnTypeFormattingEdits(t, e, r, n, o) {
        let s = this.client.toOpenTsFilePath(t);
        if (!s) return;
        await this.fileConfigurationManager.ensureConfigurationOptions(t, n, o);
        let a = {
            ...N.toFileLocationRequestArgs(s, e),
            key: r
          },
          c = await this.client.execute("formatonkey", a, o);
        if (c.type !== "response" || !c.body) return [];
        let l = [];
        for (let d of c.body) {
          let p = dr.fromCodeEdit(d),
            u = p.range;
          if (u.start.character === 0 && u.start.line === u.end.line && p.newText === "") {
            let h = t.lineAt(u.start.line).text;
            (h.trim().length > 0 || h.length > u.end.character) && l.push(p);
          } else l.push(p);
        }
        return l;
      }
    };
  });
var wu = {};
ee(wu, {
  register: () => cS
});
function cS(i, t, e) {
  return W([H(t, 1, 2)], () => Lt.languages.registerHoverProvider(i.syntax, new Ba(t, e)));
}
var Lt,
  Ba,
  Ru = x(() => {
    "use strict";

    Lt = v(require("vscode"));
    ae();
    ye();
    So();
    te();
    xe();
    Ba = class {
      constructor(t, e) {
        this.client = t;
        this.fileConfigurationManager = e;
      }
      async provideHover(t, e, r, n) {
        let o = this.client.toOpenTsFilePath(t);
        if (!o) return;
        let s;
        this.client.apiVersion.gte(_.v590) && (s = Math.max(0, this.getPreviousLevel(n?.previousHover) + (n?.verbosityDelta ?? 0)));
        let a = {
            ...N.toFileLocationRequestArgs(o, e),
            verbosityLevel: s
          },
          c = await this.client.interruptGetErr(async () => (await this.fileConfigurationManager.ensureConfigurationForDocument(t, r), this.client.execute("quickinfo", a, r)));
        if (c.type !== "response" || !c.body) return;
        let l = this.getContents(t.uri, c.body, c._serverType),
          d = M.fromTextSpan(c.body),
          p = s !== void 0 ? new Lt.VerboseHover(l, d, c.body.canIncreaseVerbosityLevel, s !== 0) : new Lt.Hover(l, d);
        return s !== void 0 && (this.lastHoverAndLevel = [p, s]), p;
      }
      getContents(t, e, r) {
        let n = [];
        if (e.displayString) {
          let s = [];
          r === "syntax" && this.client.hasCapabilityForResource(t, 2) && s.push(Lt.l10n.t({
            message: "(loading...)",
            comment: ["Prefix displayed for hover entries while the server is still loading"]
          })), s.push(e.displayString), n.push(new Lt.MarkdownString().appendCodeblock(s.join(" "), "typescript"));
        }
        let o = Gi(e.documentation, e.tags, this.client, t);
        return n.push(o), n;
      }
      getPreviousLevel(t) {
        return t && this.lastHoverAndLevel?.[0] === t ? this.lastHoverAndLevel[1] : 0;
      }
    };
  });
var Iu = {};
ee(Iu, {
  register: () => lS
});
function lS(i, t) {
  return W([H(t, 2)], () => ku.languages.registerImplementationProvider(i.semantic, new Ha(t)));
}
var ku,
  Ha,
  Eu = x(() => {
    "use strict";

    ku = v(require("vscode"));
    ae();
    Ro();
    ye();
    Ha = class extends Qt {
      provideImplementation(t, e, r) {
        return this.getSymbolLocations("implementation", t, e, r);
      }
    };
  });
var Du = {};
ee(Du, {
  register: () => fS
});
function pS(i) {
  switch (i) {
    case "Parameter":
      return Ye.InlayHintKind.Parameter;
    case "Type":
      return Ye.InlayHintKind.Type;
    case "Enum":
      return;
    default:
      return;
  }
}
function uS(i, t) {
  let e = ga(t, i.id);
  return e.includeInlayParameterNameHints === "literals" || e.includeInlayParameterNameHints === "all" || e.includeInlayEnumMemberValueHints || e.includeInlayFunctionLikeReturnTypeHints || e.includeInlayFunctionParameterTypeHints || e.includeInlayPropertyDeclarationTypeHints || e.includeInlayVariableTypeHints;
}
function fS(i, t, e, r, n) {
  return W([Dt(e, Lo.minVersion), H(e, 2)], () => {
    let o = new Lo(t, e, r, n);
    return Ye.languages.registerInlayHintsProvider(i.semantic, o);
  });
}
var Ye,
  dS,
  Lo,
  Au = x(() => {
    "use strict";

    Ye = v(require("vscode"));
    xe();
    te();
    ae();
    ve();
    le();
    ma();
    ye();
    dS = Object.values(kt), Lo = class extends A {
      constructor(e, r, n, o) {
        super();
        this.language = e;
        this.client = r;
        this.fileConfigurationManager = n;
        this.telemetryReporter = o;
        this._onDidChangeInlayHints = this._register(new Ye.EventEmitter());
        this.onDidChangeInlayHints = this._onDidChangeInlayHints.event;
        this.hasReportedTelemetry = !1;
        this._register(Ye.workspace.onDidChangeConfiguration(s => {
          dS.some(a => s.affectsConfiguration(Ke + "." + a) || s.affectsConfiguration(e.id + "." + a)) && this._onDidChangeInlayHints.fire();
        })), this._register(Ye.workspace.onDidChangeTextDocument(s => {
          e.languageIds.includes(s.document.languageId) && this._onDidChangeInlayHints.fire();
        }));
      }
      static {
        this.minVersion = _.v440;
      }
      async provideInlayHints(e, r, n) {
        let o = this.client.toOpenTsFilePath(e);
        if (!o || !uS(this.language, e)) return;
        let s = e.offsetAt(r.start),
          a = e.offsetAt(r.end) - s;
        if (await this.fileConfigurationManager.ensureConfigurationForDocument(e, n), n.isCancellationRequested) return;
        this.hasReportedTelemetry || (this.hasReportedTelemetry = !0, this.telemetryReporter.logTelemetry("inlayHints.provide", {}));
        let c = await this.client.execute("provideInlayHints", {
          file: o,
          start: s,
          length: a
        }, n);
        if (!(c.type !== "response" || !c.success || !c.body)) return c.body.map(l => {
          let d = new Ye.InlayHint(N.fromLocation(l.position), this.convertInlayHintText(l), pS(l.kind));
          return d.paddingLeft = l.whitespaceBefore, d.paddingRight = l.whitespaceAfter, d;
        });
      }
      convertInlayHintText(e) {
        return e.displayParts ? e.displayParts.map(r => {
          let n = new Ye.InlayHintLabelPart(r.text);
          return r.span && (n.location = _e.fromTextSpan(this.client.toResource(r.span.file), r.span)), n;
        }) : e.text;
      }
    };
  });
var Fu = {};
ee(Fu, {
  register: () => mS,
  templateToSnippet: () => _u
});
function _u(i) {
  let t = 1;
  return i = i.replace(/\$/g, "\\$"), i = i.replace(/^[ \t]*(?=(\/|[ ]\*))/gm, ""), i = i.replace(/^(\/\*\*\s*\*[ ]*)$/m, e => e + "$0"), i = i.replace(/\* @param([ ]\{\S+\})?\s+(\S+)[ \t]*$/gm, (e, r, n) => {
    let o = "* @param ";
    return r === " {any}" || r === " {*}" ? o += `{\${${t++}:*}} ` : r && (o += r + " "), o += n + ` \${${t++}}`, o;
  }), i = i.replace(/\* @returns[ \t]*$/gm, `* @returns \${${t++}}`), new rt.SnippetString(i);
}
function mS(i, t, e, r) {
  return rt.languages.registerCompletionItemProvider(i.syntax, new Ga(e, t, r), "*");
}
var rt,
  gS,
  za,
  Ga,
  Lu = x(() => {
    "use strict";

    rt = v(require("vscode"));
    te();
    ve();
    gS = new rt.SnippetString(`/**
 * $0
 */`), za = class extends rt.CompletionItem {
      constructor(e, r) {
        super("/** */", rt.CompletionItemKind.Text);
        this.document = e;
        this.position = r;
        this.detail = rt.l10n.t("JSDoc comment"), this.sortText = "\0";
        let n = e.lineAt(r.line).text,
          o = n.slice(0, r.character).match(/\/\**\s*$/),
          s = n.slice(r.character).match(/^\s*\**\//),
          a = r.translate(0, o ? -o[0].length : 0),
          c = new rt.Range(a, r.translate(0, s ? s[0].length : 0));
        this.range = {
          inserting: c,
          replacing: c
        };
      }
    }, Ga = class {
      constructor(t, e, r) {
        this.client = t;
        this.language = e;
        this.fileConfigurationManager = r;
      }
      async provideCompletionItems(t, e, r) {
        if (!y("suggest.jsdoc.enabled", !0, {
          scope: t,
          fallbackSection: this.language.id,
          fallbackSubSectionNameOverride: "suggest.completeJSDocs"
        })) return;
        let n = this.client.toOpenTsFilePath(t);
        if (!n || !this.isPotentiallyValidDocCompletionPosition(t, e)) return;
        let o = await this.client.interruptGetErr(async () => {
          await this.fileConfigurationManager.ensureConfigurationForDocument(t, r);
          let a = N.toFileLocationRequestArgs(n, e);
          return this.client.execute("docCommentTemplate", a, r);
        });
        if (o.type !== "response" || !o.body) return;
        let s = new za(t, e);
        return o.body.newText === "/** */" ? s.insertText = gS : s.insertText = _u(o.body.newText), [s];
      }
      isPotentiallyValidDocCompletionPosition(t, e) {
        let r = t.lineAt(e.line).text,
          n = r.slice(0, e.character);
        if (!/^\s*$|\/\*\*\s*$|^\s*\/\*\*+\s*$/.test(n)) return !1;
        let o = r.slice(e.character);
        return /^\s*(\*+\/)?\s*$/.test(o);
      }
    };
  });
var Mu = {};
ee(Mu, {
  register: () => hS
});
function hS(i, t) {
  return W([Dt(t, Mo.minVersion), H(t, 0)], () => Oo.languages.registerLinkedEditingRangeProvider(i.syntax, new Mo(t)));
}
var Oo,
  Mo,
  Ou = x(() => {
    "use strict";

    Oo = v(require("vscode"));
    xe();
    te();
    ae();
    ye();
    Mo = class {
      constructor(t) {
        this.client = t;
      }
      static {
        this.minVersion = _.v510;
      }
      async provideLinkedEditingRanges(t, e, r) {
        let n = this.client.toOpenTsFilePath(t);
        if (!n) return;
        let o = N.toFileLocationRequestArgs(n, e),
          s = await this.client.execute("linkedEditingRange", o, r);
        if (s.type !== "response" || !s.body) return;
        let a = s.body.wordPattern ? new RegExp(s.body.wordPattern) : void 0;
        return new Oo.LinkedEditingRanges(s.body.ranges.map(c => M.fromTextSpan(c)), a);
      }
    };
  });
var Nu = {};
ee(Nu, {
  register: () => bS
});
function bS(i, t, e, r, n) {
  let o = [];
  for (let s of [vS, yS, SS]) o.push(W([Dt(t, s.minVersion ?? _.defaultVersion), H(t, 2)], () => {
    let a = new Xa(t, s, e, r, n);
    return Oe.Disposable.from(Oe.languages.registerCodeActionsProvider(i.semantic, a, {
      providedCodeActionKinds: [s.kind]
    }));
  }), ...s.commandIds.map(a => e.register({
    id: a,
    execute() {
      return Oe.commands.executeCommand("editor.action.sourceAction", {
        kind: s.kind.value,
        apply: "first"
      });
    }
  })));
  return Oe.Disposable.from(...o);
}
var Oe,
  vS,
  yS,
  SS,
  No,
  Ja,
  Xa,
  qu = x(() => {
    "use strict";

    Oe = v(require("vscode"));
    xe();
    Je();
    te();
    ae();
    Ut();
    ye();
    vS = {
      commandIds: [],
      title: Oe.l10n.t("Organize Imports"),
      kind: Oe.CodeActionKind.SourceOrganizeImports,
      mode: "All"
    }, yS = {
      commandIds: ["typescript.sortImports", "javascript.sortImports"],
      minVersion: _.v430,
      title: Oe.l10n.t("Sort Imports"),
      kind: Oe.CodeActionKind.Source.append("sortImports"),
      mode: "SortAndCombine"
    }, SS = {
      commandIds: ["typescript.removeUnusedImports", "javascript.removeUnusedImports"],
      minVersion: _.v490,
      title: Oe.l10n.t("Remove Unused Imports"),
      kind: Oe.CodeActionKind.Source.append("removeUnusedImports"),
      mode: "RemoveUnused"
    }, No = class i {
      constructor(t) {
        this.telemetryReporter = t;
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.didOrganizeImports";
      }
      async execute() {
        this.telemetryReporter.logTelemetry("organizeImports.execute", {});
      }
    }, Ja = class extends Oe.CodeAction {
      constructor(e, r, n) {
        super(e, r);
        this.document = n;
      }
    }, Xa = class {
      constructor(t, e, r, n, o) {
        this.client = t;
        this.commandMetadata = e;
        this.fileConfigManager = n;
        r.register(new No(o));
      }
      provideCodeActions(t, e, r, n) {
        return r.only?.contains(this.commandMetadata.kind) ? this.client.toOpenTsFilePath(t) ? [new Ja(this.commandMetadata.title, this.commandMetadata.kind, t)] : [] : [];
      }
      async resolveCodeAction(t, e) {
        let r = await this.client.interruptGetErr(async () => {
          if (await this.fileConfigManager.ensureConfigurationForDocument(t.document, e), e.isCancellationRequested) return;
          let n = this.client.toOpenTsFilePath(t.document);
          if (!n) return;
          let o = {
            scope: {
              type: "file",
              args: {
                file: n
              }
            },
            skipDestructiveCodeActions: this.commandMetadata.mode === "SortAndCombine",
            mode: Ca.toProtocolOrganizeImportsMode(this.commandMetadata.mode)
          };
          return this.client.execute("organizeImports", o, Te);
        });
        if (!(r?.type !== "response" || !r.body || e.isCancellationRequested)) return r.body.length && (t.edit = Le.fromFileCodeEdits(this.client, r.body)), t.command = {
          command: No.ID,
          title: "",
          arguments: []
        }, t;
      }
    };
  });
var Ne,
  fr = x(() => {
    "use strict";

    Ne = class i {
      constructor(t) {
        this.executor = t;
        this._didRun = !1;
      }
      get hasValue() {
        return this._didRun;
      }
      get value() {
        if (!this._didRun) try {
          this._value = this.executor();
        } catch (t) {
          this._error = t;
        } finally {
          this._didRun = !0;
        }
        if (this._error) throw this._error;
        return this._value;
      }
      get rawValue() {
        return this._value;
      }
      map(t) {
        return new i(() => t(this.value));
      }
    };
  });
var ju = {};
ee(ju, {
  register: () => TS
});
function CS(i, t) {
  if (i instanceof di) return !1;
  let e = Vu.get(i.tsAction.fixName);
  return e ? t.every(r => {
    if (r === i || r instanceof di) return !0;
    let n = Vu.get(r.tsAction.fixName);
    return !n || n.priority < e.priority ? !0 : !(n.priority > e.priority || e.thereCanOnlyBeOne && i.tsAction.fixName === r.tsAction.fixName);
  }) : !1;
}
function TS(i, t, e, r, n, o) {
  return W([H(t, 2)], () => Mt.languages.registerCodeActionsProvider(i.semantic, new Uo(t, e, r, n, o), Uo.metadata));
}
var Mt,
  qo,
  Vo,
  Ya,
  jo,
  di,
  Za,
  ec,
  Uo,
  Qa,
  Vu,
  Uu = x(() => {
    "use strict";

    Mt = v(require("vscode"));
    Na();
    te();
    ae();
    Ut();
    fr();
    ji();
    Ea();
    ye();
    qo = class i {
      constructor(t, e, r) {
        this.client = t;
        this.diagnosticManager = e;
        this.telemetryReporter = r;
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.applyCodeActionCommand";
      }
      async execute({
        document: t,
        action: e,
        diagnostic: r,
        followupAction: n
      }) {
        this.telemetryReporter.logTelemetry("quickFix.execute", {
          fixName: e.fixName
        }), this.diagnosticManager.deleteDiagnostic(t.uri, r);
        let o = await ho(this.client, e.commands, Te);
        return await n?.execute(), o;
      }
    }, Vo = class i {
      constructor(t, e) {
        this.client = t;
        this.telemetryReporter = e;
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.applyFixAllCodeAction";
      }
      async execute(t) {
        this.telemetryReporter.logTelemetry("quickFixAll.execute", {
          fixName: t.action.tsAction.fixName
        }), t.action.combinedResponse && (await ho(this.client, t.action.combinedResponse.body.commands, Te));
      }
    }, Ya = class i {
      constructor(t) {
        this._values = t;
      }
      static from(t) {
        let e = new Map();
        for (let r of t) e.set(i.key(r), r);
        return new i(e);
      }
      static key(t) {
        let {
          start: e,
          end: r
        } = t.range;
        return `${t.code}-${e.line},${e.character}-${r.line},${r.character}`;
      }
      get values() {
        return this._values.values();
      }
      get size() {
        return this._values.size;
      }
    }, jo = class extends Mt.CodeAction {
      constructor(e, r, n) {
        super(r, n);
        this.tsAction = e;
      }
    }, di = class extends jo {
      constructor(e, r, n, o) {
        super(e, n, o);
        this.file = r;
      }
    }, Za = class {
      constructor() {
        this._actions = new Set();
        this._fixAllActions = new Map();
        this._aiActions = new Set();
      }
      *values() {
        yield* this._actions, yield* this._aiActions;
      }
      addAction(t) {
        if (t.isAI) {
          this._aiActions.add(t);
          return;
        }
        for (let e of this._actions) t.tsAction.fixName === e.tsAction.fixName && ht(t.edit, e.edit) && this._actions.delete(e);
        if (this._actions.add(t), t.tsAction.fixId) {
          let e = this._fixAllActions.get(t.tsAction.fixId);
          e && (this._actions.delete(e), this._actions.add(e));
        }
      }
      addFixAllAction(t, e) {
        let r = this._fixAllActions.get(t);
        r && this._actions.delete(r), this.addAction(e), this._fixAllActions.set(t, e);
      }
      hasFixAllAction(t) {
        return this._fixAllActions.has(t);
      }
    }, ec = class {
      constructor(t) {
        this.client = t;
        this.fixableDiagnosticCodes = new Ne(() => this.client.execute("getSupportedCodeFixes", null, Te).then(t => t.type === "response" ? t.body || [] : []).then(t => new Set(t)));
      }
      async getFixableDiagnosticsForContext(t) {
        let e = await this.fixableDiagnosticCodes.value;
        return Ya.from(t.filter(r => typeof r.code < "u" && e.has(r.code + "")));
      }
    }, Uo = class i {
      constructor(t, e, r, n, o) {
        this.client = t;
        this.formattingConfigurationManager = e;
        this.diagnosticsManager = n;
        r.register(new qo(t, n, o)), r.register(new Vo(t, o)), this.supportedCodeActionProvider = new ec(t);
      }
      static {
        this._maxCodeActionsPerFile = 1e3;
      }
      static {
        this.metadata = {
          providedCodeActionKinds: [Mt.CodeActionKind.QuickFix]
        };
      }
      async provideCodeActions(t, e, r, n) {
        let o = this.client.toOpenTsFilePath(t);
        if (!o) return;
        let s = r.diagnostics;
        if (this.client.bufferSyncSupport.hasPendingDiagnostics(t.uri)) {
          if (await new Promise(p => {
            setTimeout(p, 500);
          }), n.isCancellationRequested) return;
          let d = [];
          for (let p of this.diagnosticsManager.getDiagnostics(t.uri)) if (e.intersection(p.range) && d.push(p) > i._maxCodeActionsPerFile) break;
          s = d;
        }
        let a = await this.supportedCodeActionProvider.getFixableDiagnosticsForContext(s);
        if (!a.size || n.isCancellationRequested || (await this.formattingConfigurationManager.ensureConfigurationForDocument(t, n), n.isCancellationRequested)) return;
        let c = new Za();
        for (let d of a.values) if (await this.getFixesForDiagnostic(t, o, d, c, n), n.isCancellationRequested) return;
        let l = Array.from(c.values());
        for (let d of l) d.isPreferred = CS(d, l);
        return l;
      }
      async resolveCodeAction(t, e) {
        if (!(t instanceof di) || !t.tsAction.fixId) return t;
        let r = {
            scope: {
              type: "file",
              args: {
                file: t.file
              }
            },
            fixId: t.tsAction.fixId
          },
          n = await this.client.execute("getCombinedCodeFix", r, e);
        return n.type === "response" && (t.combinedResponse = n, t.edit = Le.fromFileCodeEdits(this.client, n.body.changes)), t;
      }
      async getFixesForDiagnostic(t, e, r, n, o) {
        let s = {
            ...M.toFileRangeRequestArgs(e, r.range),
            errorCodes: [+r.code]
          },
          a = await this.client.execute("getCodeFixes", s, o);
        if (a.type !== "response" || !a.body) return n;
        for (let c of a.body) {
          for (let l of this.getFixesForTsCodeAction(t, r, c)) n.addAction(l);
          this.addFixAllForTsCodeAction(n, t.uri, e, r, c);
        }
        return n;
      }
      getFixesForTsCodeAction(t, e, r) {
        let n = [],
          o = new jo(r, r.description, Mt.CodeActionKind.QuickFix);
        return o.edit = ka(this.client, r), o.diagnostics = [e], o.ranges = [e.range], o.command = {
          command: qo.ID,
          arguments: [{
            action: r,
            diagnostic: e,
            document: t
          }],
          title: ""
        }, n.push(o), n;
      }
      addFixAllForTsCodeAction(t, e, r, n, o) {
        if (!o.fixId || t.hasFixAllAction(o.fixId) || !this.diagnosticsManager.getDiagnostics(e).some(a => a === n ? !1 : a.code === n.code || Qa.has(a.code) && Qa.get(a.code) === Qa.get(n.code))) return t;
        let s = new di(o, r, o.fixAllDescription || Mt.l10n.t("{0} (Fix all in file)", o.description), Mt.CodeActionKind.QuickFix);
        return s.diagnostics = [n], s.ranges = [n.range], s.command = {
          command: Vo.ID,
          arguments: [{
            action: s
          }],
          title: ""
        }, t.addFixAllAction(o.fixId, s), t;
      }
    }, Qa = new Map([[2339, 2339], [2345, 2339]]), Vu = new Map([[pu, {
      priority: 2
    }], [fu, {
      priority: 2
    }], [gu, {
      priority: 2
    }], [Eo, {
      priority: 2
    }], [hu, {
      priority: 2
    }], [Do, {
      priority: 3
    }], [uu, {
      priority: 3
    }], [_o, {
      priority: 2
    }], [Fo, {
      priority: 2
    }], [mu, {
      priority: 2
    }], [vu, {
      priority: 0
    }], [cu, {
      priority: 2
    }], [du, {
      priority: 2
    }], [lu, {
      priority: 2
    }], [Ao, {
      priority: 1,
      thereCanOnlyBeOne: !0
    }]]);
  });