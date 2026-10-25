var j,
  bo,
  Co,
  To,
  Po,
  Lp,
  xo,
  Op = x(() => {
    "use strict";

    j = v(require("vscode"));
    xe();
    Ki();
    Je();
    te();
    ae();
    Ut();
    ve();
    Ea();
    ye();
    _p();
    So();
    bo = class i extends j.CompletionItem {
      constructor(e, r, n, o, s, a, c) {
        let l = n.name || (n.insertText ?? "");
        super(l, i.convertKind(n.kind));
        this.position = e;
        this.document = r;
        this.tsEntry = n;
        this.completionContext = o;
        this.metadata = s;
        if (n.source && n.hasAction && a.apiVersion.lt(_.v490) ? this.sortText = "\uFFFF" + n.sortText : this.sortText = n.sortText, n.source && n.hasAction) {
          let u = j.workspace.asRelativePath(n.source);
          u !== n.source && (this.label = {
            label: l,
            description: u
          });
        }
        let {
          sourceDisplay: d,
          isSnippet: p
        } = n;
        if (d && (this.label = {
          label: l,
          description: Xt(d, a)
        }), n.labelDetails && (this.label = {
          label: l,
          ...n.labelDetails
        }), this.preselect = n.isRecommended, this.position = e, this.useCodeSnippet = o.completeFunctionCalls && (this.kind === j.CompletionItemKind.Function || this.kind === j.CompletionItemKind.Method), this.range = this.getRangeFromReplacementSpan(n, o), this.commitCharacters = i.getCommitCharacters(o, n, c), this.insertText = p && n.insertText ? new j.SnippetString(n.insertText) : n.insertText, this.filterText = n.filterText || this.getFilterText(o.line, n.insertText), o.isMemberCompletion && o.dotAccessorContext && !(this.insertText instanceof j.SnippetString) && (this.filterText = o.dotAccessorContext.text + (this.insertText || this.textLabel), !this.range)) {
          let u = this.completionContext.wordRange;
          u ? this.range = {
            inserting: o.dotAccessorContext.range,
            replacing: o.dotAccessorContext.range.union(u)
          } : this.range = o.dotAccessorContext.range, this.insertText = this.filterText;
        }
        if (n.kindModifiers) {
          let u = Ht(n.kindModifiers);
          u.has(et.optional) && (this.insertText ??= this.textLabel, this.filterText ??= this.textLabel, typeof this.label == "string" ? this.label += "?" : this.label.label += "?"), u.has(et.deprecated) && (this.tags = [j.CompletionItemTag.Deprecated]), u.has(et.color) && (this.kind = j.CompletionItemKind.Color), this.detail = Hy(n);
        }
        this.resolveRange();
      }
      get textLabel() {
        return typeof this.label == "string" ? this.label : this.label.label;
      }
      async resolveCompletionItem(e, r) {
        if (r.onCancellationRequested(() => {
          this._resolvedPromise && --this._resolvedPromise.waiting <= 0 && setTimeout(() => {
            this._resolvedPromise && this._resolvedPromise.waiting <= 0 && this._resolvedPromise.requestToken.cancel();
          }, 300);
        }), this._resolvedPromise) return ++this._resolvedPromise.waiting, this._resolvedPromise.promise;
        let n = new j.CancellationTokenSource(),
          o = (async () => {
            let s = e.toOpenTsFilePath(this.document);
            if (!s) return;
            let a = {
                ...N.toFileLocationRequestArgs(s, this.position),
                entryNames: [this.tsEntry.source || this.tsEntry.data ? {
                  name: this.tsEntry.name,
                  source: this.tsEntry.source,
                  data: this.tsEntry.data
                } : this.tsEntry.name]
              },
              c = await e.interruptGetErr(() => e.execute("completionEntryDetails", a, n.token));
            if (c.type !== "response" || !c.body?.length) return;
            let l = c.body[0],
              d = this.getDetails(e, l);
            d && (this.detail = d), this.documentation = this.getDocumentation(e, l, this.document.uri);
            let p = this.getCodeActions(l, s),
              u = [{
                command: Co.ID,
                title: "",
                arguments: [this]
              }];
            p.command && u.push(p.command);
            let h = p.additionalTextEdits;
            if (this.useCodeSnippet && (await this.isValidFunctionCompletionContext(e, s, this.position, this.document, r))) {
              let {
                snippet: z,
                parameterCount: U
              } = Ap({
                ...this,
                label: this.textLabel
              }, l.displayParts);
              this.insertText = z, U > 0 && j.workspace.getConfiguration("editor.parameterHints").get("enabled") && u.push({
                title: "triggerParameterHints",
                command: "editor.action.triggerParameterHints"
              });
            }
            return {
              commands: u,
              edits: h
            };
          })();
        return this._resolvedPromise = {
          promise: o,
          requestToken: n,
          waiting: 1
        }, this._resolvedPromise.promise;
      }
      getDetails(e, r) {
        let n = [];
        if (r.kind !== g.script) {
          for (let o of r.codeActions ?? []) n.push(o.description);
          return n.push(Xt(r.displayParts, e)), n.join(`

`);
        }
      }
      getDocumentation(e, r, n) {
        let o = new j.MarkdownString();
        return Aa(o, r.documentation, r.tags, e), o.baseUri = n, o.value.length ? o : void 0;
      }
      async isValidFunctionCompletionContext(e, r, n, o, s) {
        try {
          let d = N.toFileLocationRequestArgs(r, n),
            p = await e.execute("quickinfo", d, s);
          if (p.type === "response" && p.body) switch (p.body.kind) {
            case "var":
            case "let":
            case "const":
            case "alias":
              return !1;
          }
        } catch {}
        let a = o.lineAt(n.line);
        return !(a.text.slice(n.character).match(/^[a-z_$0-9]*\s*\(/gi) || a.text.slice(0, n.character).match(/<\s*[\w]*$/gi));
      }
      getCodeActions(e, r) {
        if (!e.codeActions?.length) return {};
        let n = [],
          o = !1;
        for (let a of e.codeActions) if (a.commands && (o = !0), a.changes) for (let c of a.changes) c.fileName === r ? n.push(...c.textChanges.map(dr.fromCodeEdit)) : o = !0;
        let s;
        return o && (s = {
          title: "",
          command: Po.ID,
          arguments: [r, e.codeActions.map(a => ({
            commands: a.commands,
            description: a.description,
            changes: a.changes.filter(c => c.fileName !== r)
          }))]
        }), {
          command: s,
          additionalTextEdits: n.length ? n : void 0
        };
      }
      getRangeFromReplacementSpan(e, r) {
        if (!e.replacementSpan) return r.optionalReplacementRange ? {
          inserting: new j.Range(r.optionalReplacementRange.start, this.position),
          replacing: r.optionalReplacementRange
        } : void 0;
        let n = M.fromTextSpan(e.replacementSpan);
        return n.isSingleLine || (n = new j.Range(n.start.line, n.start.character, n.start.line, r.line.length)), {
          inserting: n,
          replacing: n
        };
      }
      getFilterText(e, r) {
        if (this.tsEntry.name.startsWith("#")) {
          let n = this.completionContext.wordRange,
            o = n ? e.charAt(n.start.character) : void 0;
          return r ? r.startsWith("this.#") ? o === "#" ? r : r.replace(/^this\.#/, "") : r : o === "#" ? void 0 : this.tsEntry.name.replace(/^#/, "");
        }
        if (!r?.startsWith("this.")) return r?.startsWith("[") ? r.replace(/^\[['"](.+)[['"]\]$/, ".$1") : r;
      }
      resolveRange() {
        if (this.range) return;
        let e = this.completionContext.wordRange;
        e && (this.range = {
          inserting: new j.Range(e.start, this.position),
          replacing: e
        });
      }
      static convertKind(e) {
        switch (e) {
          case g.primitiveType:
          case g.keyword:
            return j.CompletionItemKind.Keyword;
          case g.const:
          case g.let:
          case g.variable:
          case g.localVariable:
          case g.alias:
          case g.parameter:
            return j.CompletionItemKind.Variable;
          case g.memberVariable:
          case g.memberGetAccessor:
          case g.memberSetAccessor:
            return j.CompletionItemKind.Field;
          case g.function:
          case g.localFunction:
            return j.CompletionItemKind.Function;
          case g.method:
          case g.constructSignature:
          case g.callSignature:
          case g.indexSignature:
            return j.CompletionItemKind.Method;
          case g.enum:
            return j.CompletionItemKind.Enum;
          case g.enumMember:
            return j.CompletionItemKind.EnumMember;
          case g.module:
          case g.externalModuleName:
            return j.CompletionItemKind.Module;
          case g.class:
          case g.type:
            return j.CompletionItemKind.Class;
          case g.interface:
            return j.CompletionItemKind.Interface;
          case g.warning:
            return j.CompletionItemKind.Text;
          case g.script:
            return j.CompletionItemKind.File;
          case g.directory:
            return j.CompletionItemKind.Folder;
          case g.string:
            return j.CompletionItemKind.Constant;
          default:
            return j.CompletionItemKind.Property;
        }
      }
      static getCommitCharacters(e, r, n) {
        let o = r.commitCharacters ?? (n ? Array.from(n) : void 0);
        if (o) return e.enableCallCompletions && !e.isNewIdentifierLocation && r.kind !== g.warning && r.kind !== g.string && o.push("("), o;
        if (!(r.kind === g.warning || r.kind === g.string) && !e.isNewIdentifierLocation) return o = [".", ",", ";"], e.enableCallCompletions && o.push("("), o;
      }
    };
    Co = class i {
      constructor(t, e) {
        this.onCompletionAccepted = t;
        this.telemetryReporter = e;
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.onCompletionAccepted";
      }
      execute(t) {
        this.onCompletionAccepted(t), t instanceof bo && this.telemetryReporter.logTelemetry("completions.accept", {
          isPackageJsonImport: t.tsEntry.isPackageJsonImport ? "true" : void 0,
          isImportStatementCompletion: t.tsEntry.isImportStatementCompletion ? "true" : void 0
        });
      }
    }, To = class i {
      constructor(t) {
        this.client = t;
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.applyCompletionCommand";
      }
      async execute(t) {
        let e = await t.resolveCompletionItem(this.client, Te);
        if (!e) return;
        let {
          edits: r,
          commands: n
        } = e;
        if (r) {
          let o = new j.WorkspaceEdit();
          for (let s of r) o.replace(t.document.uri, s.range, s.newText);
          await j.workspace.applyEdit(o);
        }
        for (let o of n) await j.commands.executeCommand(o.command, ...(o.arguments ?? []));
      }
    }, Po = class i {
      constructor(t) {
        this.client = t;
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.applyCompletionCodeAction";
      }
      async execute(t, e) {
        if (e.length === 0) return !0;
        if (e.length === 1) return Ia(this.client, e[0], Te);
        let r = await j.window.showQuickPick(e.map(n => ({
          label: n.description,
          description: "",
          action: n
        })), {
          placeHolder: j.l10n.t("Select code action to apply")
        });
        return r ? Ia(this.client, r.action, Te) : !1;
      }
    };
    (s => {
      s.completeFunctionCalls = "suggest.completeFunctionCalls", s.nameSuggestions = "suggest.names", s.pathSuggestions = "suggest.paths", s.autoImportSuggestions = "suggest.autoImports", s.importStatementSuggestions = "suggest.importStatements";
      function o(a, c) {
        return {
          completeFunctionCalls: y(s.completeFunctionCalls, !1, {
            scope: c,
            fallbackSection: a
          }),
          pathSuggestions: y(s.pathSuggestions, !0, {
            scope: c,
            fallbackSection: a
          }),
          autoImportSuggestions: y(s.autoImportSuggestions, !0, {
            scope: c,
            fallbackSection: a
          }),
          nameSuggestions: y(s.nameSuggestions, !0, {
            scope: c,
            fallbackSection: a
          }),
          importStatementSuggestions: y(s.importStatementSuggestions, !0, {
            scope: c,
            fallbackSection: a
          })
        };
      }
      s.getConfigurationForResource = o;
    })(Lp ||= {});
    xo = class {
      constructor(t, e, r, n, o, s, a) {
        this.client = t;
        this.language = e;
        this.typingsStatus = r;
        this.fileConfigurationManager = n;
        this.telemetryReporter = s;
        o.register(new Po(this.client)), o.register(new Co(a, this.telemetryReporter)), o.register(new To(this.client));
      }
      static {
        this.triggerCharacters = [".", '"', "'", "`", "/", "@", "<", "#", " "];
      }
      async provideCompletionItems(t, e, r, n) {
        if (!y("suggest.enabled", !0, {
          scope: t,
          fallbackSection: this.language.id
        })) return;
        if (this.typingsStatus.isAcquiringTypings) return Promise.reject({
          label: j.l10n.t({
            message: "Acquiring typings...",
            comment: ["Typings refers to the *.d.ts typings files that power our IntelliSense. It should not be localized"]
          }),
          detail: j.l10n.t({
            message: "Acquiring typings definitions for IntelliSense.",
            comment: ["Typings refers to the *.d.ts typings files that power our IntelliSense. It should not be localized"]
          })
        });
        let o = this.client.toOpenTsFilePath(t);
        if (!o) return;
        let s = t.lineAt(e.line),
          a = Lp.getConfigurationForResource(this.language.id, t);
        if (!this.shouldTrigger(n, s, e, a)) return;
        let c = t.getWordRangeAtPosition(e);
        if (c && !c.isEmpty) {
          let Ae = c.start.translate(0, 1);
          t.getText(new j.Range(c.start, Ae)) === "@" && (c = c.with(Ae));
        }
        await this.client.interruptGetErr(() => this.fileConfigurationManager.ensureConfigurationForDocument(t, r));
        let l = {
            ...N.toFileLocationRequestArgs(o, e),
            includeExternalModuleExports: a.autoImportSuggestions,
            includeInsertTextCompletions: !0,
            triggerCharacter: this.getTsTriggerCharacter(n),
            triggerKind: ba.toProtocolCompletionTriggerKind(n.triggerKind)
          },
          d,
          p,
          u,
          h,
          w = Date.now();
        try {
          p = await this.client.interruptGetErr(() => this.client.execute("completionInfo", l, r));
        } finally {
          u = Date.now() - w;
        }
        if (p.type !== "response" || !p.body) {
          this.logCompletionsTelemetry(u, p);
          return;
        }
        let z = p.body.isNewIdentifierLocation,
          U = p.body.isMemberCompletion;
        if (U) {
          let Ae = s.text.slice(0, e.character).match(/\??\.\s*$/) || void 0;
          if (Ae) {
            let Ze = new j.Range(e.translate({
                characterDelta: -Ae[0].length
              }), e),
              P = t.getText(Ze);
            d = {
              range: Ze,
              text: P
            };
          }
        }
        let X = !!p.body.isIncomplete || !!p.metadata?.isIncomplete,
          Z = p.body.entries,
          I = p.metadata,
          $ = Object.freeze(p.body.defaultCommitCharacters);
        p.body.optionalReplacementSpan && (h = M.fromTextSpan(p.body.optionalReplacementSpan));
        let he = {
            isNewIdentifierLocation: z,
            isMemberCompletion: U,
            dotAccessorContext: d,
            enableCallCompletions: !a.completeFunctionCalls,
            wordRange: c,
            line: s.text,
            completeFunctionCalls: a.completeFunctionCalls,
            optionalReplacementRange: h
          },
          K = !1,
          V = !1,
          He = [];
        for (let Ae of Z) if (!zy(Ae, a)) {
          let Ze = new bo(e, t, Ae, he, I, this.client, $);
          Ze.command = {
            command: To.ID,
            title: "",
            arguments: [Ze]
          }, He.push(Ze), K = K || !!Ae.isPackageJsonImport, V = V || !!Ae.isImportStatementCompletion;
        }
        return u !== void 0 && this.logCompletionsTelemetry(u, p, K, V), new j.CompletionList(He, X);
      }
      logCompletionsTelemetry(t, e, r, n) {
        this.telemetryReporter.logTelemetry("completions.execute", {
          duration: String(t),
          type: e?.type ?? "unknown",
          flags: e?.type === "response" && typeof e.body?.flags == "number" ? String(e.body.flags) : void 0,
          count: String(e?.type === "response" && e.body ? e.body.entries.length : 0),
          updateGraphDurationMs: e?.type === "response" && typeof e.performanceData?.updateGraphDurationMs == "number" ? String(e.performanceData.updateGraphDurationMs) : void 0,
          createAutoImportProviderProgramDurationMs: e?.type === "response" && typeof e.performanceData?.createAutoImportProviderProgramDurationMs == "number" ? String(e.performanceData.createAutoImportProviderProgramDurationMs) : void 0,
          includesPackageJsonImport: r ? "true" : void 0,
          includesImportStatementCompletion: n ? "true" : void 0
        });
      }
      getTsTriggerCharacter(t) {
        switch (t.triggerCharacter) {
          case "@":
            return "@";
          case "#":
            return "#";
          case " ":
            return this.client.apiVersion.gte(_.v430) ? " " : void 0;
          case ".":
          case '"':
          case "'":
          case "`":
          case "/":
          case "<":
            return t.triggerCharacter;
          default:
            return;
        }
      }
      async resolveCompletionItem(t, e) {
        return await t.resolveCompletionItem(this.client, e), t;
      }
      shouldTrigger(t, e, r, n) {
        return t.triggerCharacter === " " ? !n.importStatementSuggestions || this.client.apiVersion.lt(_.v430) ? !1 : e.text.slice(0, r.character) === "import" : !0;
      }
    };
  });
function ur(i, ...t) {
  if (global.setImmediate) {
    let e = global.setImmediate(i, ...t);
    return {
      dispose: () => global.clearImmediate(e)
    };
  } else {
    let e = setTimeout(i, 0, ...t);
    return {
      dispose: () => clearTimeout(e)
    };
  }
}
function _a(i, t, e) {
  let r,
    n = setTimeout(() => {
      r?.(void 0), e?.();
    }, t);
  return Promise.race([i.finally(() => clearTimeout(n)), new Promise(o => r = o)]);
}
var ai,
  ci = x(() => {
    "use strict";

    ai = class {
      constructor(t) {
        this.defaultDelay = t, this.timeout = null, this.completionPromise = null, this.onSuccess = null, this.task = null;
      }
      trigger(t, e = this.defaultDelay) {
        return this.task = t, e >= 0 && this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise(r => {
          this.onSuccess = r;
        }).then(() => {
          this.completionPromise = null, this.onSuccess = null;
          let r = this.task?.();
          return this.task = null, r;
        })), (e >= 0 || this.timeout === null) && (this.timeout = setTimeout(() => {
          this.timeout = null, this.onSuccess?.(void 0);
        }, e >= 0 ? e : this.defaultDelay)), this.completionPromise;
      }
      cancelTimeout() {
        this.timeout !== null && (clearTimeout(this.timeout), this.timeout = null);
      }
    };
  });
var qp = {};
ee(qp, {
  register: () => Jy
});
function Jy(i, t, e, r) {
  return W([H(e, 2), Dt(e, _.v570), si(Np, {
    fallbackSection: t.id
  })], () => Ie.languages.registerDocumentPasteEditProvider(i.semantic, new Or(t.id, e, r), {
    providedPasteEditKinds: [Or.kind],
    copyMimeTypes: [Or.metadataMimeType],
    pasteMimeTypes: [Or.metadataMimeType]
  }));
}
var Ie,
  li,
  wo,
  Ji,
  Np,
  Or,
  Vp = x(() => {
    "use strict";

    Ie = v(require("vscode"));
    xe();
    te();
    ae();
    ci();
    ve();
    ye();
    li = class i {
      constructor(t, e, r) {
        this.resource = t;
        this.ranges = e;
        this.copyOperation = r;
      }
      static parse(t) {
        try {
          let e = JSON.parse(t),
            r = Ie.Uri.parse(e.resource),
            n = e.ranges.map(s => new Ie.Range(s.start, s.end)),
            o = e.copyOperation ? Promise.resolve(e.copyOperation) : void 0;
          return new i(r, n, o);
        } catch {
          return;
        }
      }
    }, wo = class i extends Ie.DocumentPasteEdit {
      static tryCreateFromResponse(t, e) {
        if (e.type !== "response" || !e.body?.edits.length) return;
        let r = new i(),
          n = new Ie.WorkspaceEdit();
        for (let o of e.body.edits) n.set(t.toResource(o.fileName), o.textChanges.map(dr.fromCodeEdit));
        return r.additionalEdit = n, r;
      }
      constructor() {
        super("", Ie.l10n.t("Paste with imports"), Or.kind), this.yieldTo = [Ie.DocumentDropOrPasteEditKind.Text.append("plain")];
      }
    }, Ji = class extends wo {
      constructor(e, r) {
        super();
        this.operation = r;
        this.insertText = e;
      }
    }, Np = "updateImportsOnPaste.enabled", Or = class i {
      constructor(t, e, r) {
        this._modeId = t;
        this._client = e;
        this.fileConfigurationManager = r;
      }
      static {
        this.kind = Ie.DocumentDropOrPasteEditKind.TextUpdateImports.append("jsts");
      }
      static {
        this.metadataMimeType = "application/vnd.code.jsts.metadata";
      }
      async prepareDocumentPaste(t, e, r, n) {
        if (!this.isEnabled(t)) return;
        let o = this._client.toOpenTsFilePath(t);
        if (!o) return;
        let s = this._client.interruptGetErr(() => this._client.execute("preparePasteEdits", {
            file: o,
            copiedTextSpan: e.map(M.toTextSpan)
          }, n)),
          c = await _a(s, 200);
        if (!n.isCancellationRequested) if (c) {
          if (c.type !== "response" || !c.body) return;
          r.set(i.metadataMimeType, new Ie.DataTransferItem(new li(t.uri, e, void 0)));
        } else r.set(i.metadataMimeType, new Ie.DataTransferItem(new li(t.uri, e, s)));
      }
      async provideDocumentPasteEdits(t, e, r, n, o) {
        if (!this.isEnabled(t)) return;
        let s = this._client.toOpenTsFilePath(t);
        if (!s) return;
        let a = await r.get("text/plain")?.asString();
        if (!a || o.isCancellationRequested) return;
        let c = await this.extractMetadata(r, o);
        if (o.isCancellationRequested) return;
        let l;
        if (c) {
          let p = c.ranges.map(M.toTextSpan),
            u = this._client.toTsFilePath(c.resource);
          u && (l = {
            file: u,
            spans: p
          });
        }
        if (l?.file === s) return;
        let d = new Ie.CancellationTokenSource();
        o.onCancellationRequested(() => d.cancel()), c?.copyOperation?.then(p => {
          (p.type !== "response" || !p.body) && d.cancel();
        }, p => {});
        try {
          let p = this._client.interruptGetErr(() => (this.fileConfigurationManager.ensureConfigurationForDocument(t, o), this._client.execute("getPasteEdits", {
              file: s,
              pastedText: [a],
              pasteLocations: e.map(M.toTextSpan),
              copiedFrom: l
            }, d.token))),
            h = await _a(p, 200);
          if (h) {
            let w = wo.tryCreateFromResponse(this._client, h);
            return w ? [w] : void 0;
          } else return [new Ji(a, p)];
        } finally {
          d.dispose();
        }
      }
      async resolveDocumentPasteEdit(t, e) {
        if (!(t instanceof Ji)) return;
        let r = await t.operation;
        return Ji.tryCreateFromResponse(this._client, r) ?? t;
      }
      async extractMetadata(t, e) {
        let r = await t.get(i.metadataMimeType)?.value;
        if (!e.isCancellationRequested) {
          if (r instanceof li) return r;
          if (typeof r == "string") return li.parse(r);
        }
      }
      isEnabled(t) {
        return y(Np, !0, {
          scope: t,
          fallbackSection: this._modeId
        });
      }
    };
  });
var Qt,
  Ro = x(() => {
    "use strict";

    te();
    Qt = class {
      constructor(t) {
        this.client = t;
      }
      async getSymbolLocations(t, e, r, n) {
        let o = this.client.toOpenTsFilePath(e);
        if (!o) return;
        let s = N.toFileLocationRequestArgs(o, r),
          a = await this.client.execute(t, s, n);
        if (!(a.type !== "response" || !a.body)) return a.body.map(c => _e.fromTextSpan(this.client.toResource(c.file), c));
      }
    };
  });
var Up = {};
ee(Up, {
  default: () => Xi,
  register: () => Xy
});
function Xy(i, t) {
  return W([H(t, 1, 2)], () => jp.languages.registerDefinitionProvider(i.syntax, new Xi(t)));
}
var jp,
  Xi,
  Wp = x(() => {
    "use strict";

    jp = v(require("vscode"));
    xe();
    te();
    ae();
    Ro();
    ve();
    ye();
    Xi = class extends Qt {
      async provideDefinition(t, e, r) {
        let n = this.client.toOpenTsFilePath(t);
        if (!n) return;
        let o = N.toFileLocationRequestArgs(n, e),
          s = await this.client.execute("definitionAndBoundSpan", o, r);
        if (s.type !== "response" || !s.body) return;
        let a = s.body.textSpan ? M.fromTextSpan(s.body.textSpan) : void 0,
          c = s.body.definitions;
        if (y("preferGoToSourceDefinition", !1, {
          scope: t,
          fallbackSection: t.languageId
        }) && this.client.apiVersion.gte(_.v470)) {
          let l = await this.client.execute("findSourceDefinition", o, r);
          l.type === "response" && l.body?.length && (c = l.body);
        }
        return c.map(l => {
          let d = _e.fromTextSpan(this.client.toResource(l.file), l);
          return l.contextStart && l.contextEnd ? {
            originSelectionRange: a,
            targetRange: M.fromLocations(l.contextStart, l.contextEnd),
            targetUri: d.uri,
            targetSelectionRange: d.range
          } : {
            originSelectionRange: a,
            targetRange: d.range,
            targetUri: d.uri
          };
        });
      }
    };
  });
var $p = {};
ee($p, {
  register: () => Yy
});
function Yy(i, t) {
  return tt.languages.registerCompletionItemProvider(i.syntax, new Fa(t), "@");
}
var tt,
  Kp,
  Qy,
  Fa,
  Bp = x(() => {
    "use strict";

    tt = v(require("vscode"));
    xe();
    Kp = [{
      value: "@ts-check",
      description: tt.l10n.t("Enables semantic checking in a JavaScript file. Must be at the top of a file.")
    }, {
      value: "@ts-nocheck",
      description: tt.l10n.t("Disables semantic checking in a JavaScript file. Must be at the top of a file.")
    }, {
      value: "@ts-ignore",
      description: tt.l10n.t("Suppresses @ts-check errors on the next line of a file.")
    }], Qy = [...Kp, {
      value: "@ts-expect-error",
      description: tt.l10n.t("Suppresses @ts-check errors on the next line of a file, expecting at least one to exist.")
    }], Fa = class {
      constructor(t) {
        this.client = t;
      }
      provideCompletionItems(t, e, r) {
        if (!this.client.toOpenTsFilePath(t)) return [];
        let a = t.lineAt(e.line).text.slice(0, e.character).match(/^\s*\/\/+\s?(@[a-zA-Z\-]*)?$/);
        return a ? (this.client.apiVersion.gte(_.v390) ? Qy : Kp).map(l => {
          let d = new tt.CompletionItem(l.value, tt.CompletionItemKind.Snippet);
          return d.detail = l.description, d.range = new tt.Range(e.line, Math.max(0, e.character - (a[1] ? a[1].length : 0)), e.line, e.character), d;
        }) : [];
      }
    };
  });
var zp = {};
ee(zp, {
  register: () => Zy
});
function Hp(i) {
  return i.highlightSpans.map(t => new Qe.DocumentHighlight(M.fromTextSpan(t), t.kind === "writtenReference" ? Qe.DocumentHighlightKind.Write : Qe.DocumentHighlightKind.Read));
}
function Zy(i, t) {
  let e = new La(t);
  return Qe.Disposable.from(Qe.languages.registerDocumentHighlightProvider(i.syntax, e), Qe.languages.registerMultiDocumentHighlightProvider(i.syntax, e));
}
var Qe,
  La,
  Gp = x(() => {
    "use strict";

    Qe = v(require("vscode"));
    te();
    La = class {
      constructor(t) {
        this.client = t;
      }
      async provideMultiDocumentHighlights(t, e, r, n) {
        let o = [t, ...r].map(d => this.client.toOpenTsFilePath(d)).filter(d => !!d),
          s = this.client.toOpenTsFilePath(t);
        if (!s || o.length === 0) return [];
        let a = {
            ...N.toFileLocationRequestArgs(s, e),
            filesToSearch: o
          },
          c = await this.client.execute("documentHighlights", a, n);
        return c.type !== "response" || !c.body ? [] : c.body.map(d => new Qe.MultiDocumentHighlight(Qe.Uri.file(d.file), [...Hp(d)]));
      }
      async provideDocumentHighlights(t, e, r) {
        let n = this.client.toOpenTsFilePath(t);
        if (!n) return [];
        let o = {
            ...N.toFileLocationRequestArgs(n, e),
            filesToSearch: [n]
          },
          s = await this.client.execute("documentHighlights", o, r);
        return s.type !== "response" || !s.body ? [] : s.body.flatMap(Hp);
      }
    };
  });
var Jp = {};
ee(Jp, {
  register: () => tS
});
function tS(i, t, e) {
  return Pe.languages.registerDocumentSymbolProvider(i.syntax, new Ma(t, e), {
    label: "TypeScript"
  });
}
var Pe,
  eS,
  Ma,
  Xp = x(() => {
    "use strict";

    Pe = v(require("vscode"));
    Ki();
    Je();
    te();
    eS = i => {
      switch (i) {
        case g.module:
          return Pe.SymbolKind.Module;
        case g.class:
          return Pe.SymbolKind.Class;
        case g.enum:
          return Pe.SymbolKind.Enum;
        case g.interface:
          return Pe.SymbolKind.Interface;
        case g.method:
          return Pe.SymbolKind.Method;
        case g.memberVariable:
          return Pe.SymbolKind.Property;
        case g.memberGetAccessor:
          return Pe.SymbolKind.Property;
        case g.memberSetAccessor:
          return Pe.SymbolKind.Property;
        case g.variable:
          return Pe.SymbolKind.Variable;
        case g.const:
          return Pe.SymbolKind.Variable;
        case g.localVariable:
          return Pe.SymbolKind.Variable;
        case g.function:
          return Pe.SymbolKind.Function;
        case g.localFunction:
          return Pe.SymbolKind.Function;
        case g.constructSignature:
          return Pe.SymbolKind.Constructor;
        case g.constructorImplementation:
          return Pe.SymbolKind.Constructor;
      }
      return Pe.SymbolKind.Variable;
    }, Ma = class i {
      constructor(t, e) {
        this.client = t;
        this.cachedResponse = e;
      }
      async provideDocumentSymbols(t, e) {
        let r = this.client.toOpenTsFilePath(t);
        if (!r) return;
        let n = {
            file: r
          },
          o = await this.cachedResponse.execute(t, () => this.client.execute("navtree", n, e));
        if (o.type !== "response" || !o.body?.childItems) return;
        let s = [];
        for (let a of o.body.childItems) i.convertNavTree(t.uri, s, a);
        return s;
      }
      static convertNavTree(t, e, r) {
        let n = i.shouldInclueEntry(r);
        if (!n && !r.childItems?.length) return !1;
        let o = new Set(r.childItems || []);
        for (let s of r.spans) {
          let a = M.fromTextSpan(s),
            c = i.convertSymbol(r, a);
          for (let l of o) if (l.spans.some(d => !!a.intersection(M.fromTextSpan(d)))) {
            let d = i.convertNavTree(t, c.children, l);
            n = n || d, o.delete(l);
          }
          n && e.push(c);
        }
        return n;
      }
      static convertSymbol(t, e) {
        let r = t.nameSpan ? M.fromTextSpan(t.nameSpan) : e,
          n = t.text;
        switch (t.kind) {
          case g.memberGetAccessor:
            n = `(get) ${n}`;
            break;
          case g.memberSetAccessor:
            n = `(set) ${n}`;
            break;
        }
        let o = new Pe.DocumentSymbol(n, "", eS(t.kind), e, e.contains(r) ? r : e);
        return Ht(t.kindModifiers).has(et.deprecated) && (o.tags = [Pe.SymbolTag.Deprecated]), o;
      }
      static shouldInclueEntry(t) {
        return t.kind === g.alias ? !1 : !!(t.text && t.text !== "<function>" && t.text !== "<class>");
      }
    };
  });
var Qp = {};
ee(Qp, {
  register: () => rS
});
function rS(i, t) {
  function e(r) {
    pe.commands.executeCommand("setContext", Qi.context, r ?? i.apiVersion.gte(Qi.minVersion));
  }
  return e(), t.register(new Qi(i)), pe.Disposable.from(i.onTsServerStarted(() => e()), new pe.Disposable(() => e(!1)));
}
var pe,
  Qi,
  Yp = x(() => {
    "use strict";

    pe = v(require("vscode"));
    lt();
    xe();
    te();
    Qi = class i {
      constructor(t) {
        this.client = t;
        this.id = "typescript.findAllFileReferences";
      }
      static {
        this.context = "tsSupportsFileReferences";
      }
      static {
        this.minVersion = _.v420;
      }
      async execute(t) {
        if (this.client.apiVersion.lt(i.minVersion)) {
          pe.window.showErrorMessage(pe.l10n.t("Find file references failed. Requires TypeScript 4.2+."));
          return;
        }
        if (t ??= pe.window.activeTextEditor?.document.uri, !t) {
          pe.window.showErrorMessage(pe.l10n.t("Find file references failed. No resource provided."));
          return;
        }
        let e = await pe.workspace.openTextDocument(t);
        if (!wt(e)) {
          pe.window.showErrorMessage(pe.l10n.t("Find file references failed. Unsupported file type."));
          return;
        }
        let r = this.client.toOpenTsFilePath(e);
        if (!r) {
          pe.window.showErrorMessage(pe.l10n.t("Find file references failed. Unknown file type."));
          return;
        }
        await pe.window.withProgress({
          location: pe.ProgressLocation.Window,
          title: pe.l10n.t("Finding file references")
        }, async (n, o) => {
          let s = await this.client.execute("fileReferences", {
            file: r
          }, o);
          if (s.type !== "response" || !s.body) return;
          let a = s.body.refs.map(d => _e.fromTextSpan(this.client.toResource(d.file), d)),
            c = pe.workspace.getConfiguration("references"),
            l = c.inspect("preferredLocation");
          await c.update("preferredLocation", "view");
          try {
            await pe.commands.executeCommand("editor.action.showReferences", t, new pe.Position(0, 0), a);
          } finally {
            await c.update("preferredLocation", l?.workspaceFolderValue ?? l?.workspaceValue);
          }
        });
      }
    };
  });
var ko,
  Zp,
  eu,
  Io,
  tu,
  ru,
  iu,
  nu,
  ou,
  su,
  Oa = x(() => {
    "use strict";

    ko = new Set([6196, 6133]), Zp = new Set([6138]), eu = new Set([6192]), Io = new Set([7027]), tu = new Set([7028]), ru = new Set([7029]), iu = new Set([7030]), nu = new Set([2420]), ou = new Set([2552, 2304]), su = new Set([1308]);
  });
var cu,
  lu,
  du,
  pu,
  Eo,
  uu,
  Do,
  fu,
  gu,
  Ao,
  mu,
  hu,
  vu,
  _o,
  Fo,
  Na = x(() => {
    "use strict";

    cu = "addMissingAwait", lu = "addMissingNewOperator", du = "fixOverrideModifier", pu = "annotateWithTypeFromJSDoc", Eo = "fixAwaitInSyncFunction", uu = "fixClassDoesntImplementInheritedAbstractMember", Do = "fixClassIncorrectlyImplementsInterface", fu = "constructorForDerivedNeedSuperCall", gu = "extendsInterfaceBecomesImplements", Ao = "import", mu = "forgottenThisPropertyAccess", hu = "removeUnnecessaryAwait", vu = "spelling", _o = "fixUnreachableCode", Fo = "unusedIdentifier";
  });
var Su = {};
ee(Su, {
  register: () => nS
});