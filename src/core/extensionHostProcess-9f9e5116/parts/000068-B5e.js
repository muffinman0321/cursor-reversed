function B5e(e) {
  const n = e.buffer;
  if (K3() || C$(n), n.byteOffset % 4 === 0) return new Uint32Array(n.buffer, n.byteOffset, n.length / 4);
  {
    const a = new Uint8Array(n.byteLength);
    return a.set(n), new Uint32Array(a.buffer, a.byteOffset, a.length / 4);
  }
}
function $9(e) {
  const n = new Uint32Array(F5e(e));
  let a = 0;
  if (n[a++] = e.id, e.type === "full") n[a++] = 1, n[a++] = e.data.length, n.set(e.data, a), a += e.data.length;else {
    n[a++] = 2, n[a++] = e.deltas.length;
    for (const r of e.deltas) n[a++] = r.start, n[a++] = r.deleteCount, r.data ? (n[a++] = r.data.length, n.set(r.data, a), a += r.data.length) : n[a++] = 0;
  }
  return x5e(n);
}
function F5e(e) {
  let n = 0;
  if (n += 2, e.type === "full") n += 1 + e.data.length;else {
    n += 1, n += 3 * e.deltas.length;
    for (const a of e.deltas) a.data && (n += a.data.length);
  }
  return n;
}
function I$(e) {
  const n = B5e(e);
  let a = 0;
  const r = n[a++];
  if (n[a++] === 1) {
    const l = n[a++],
      m = n.subarray(a, a + l);
    return a += l, {
      id: r,
      type: "full",
      data: m
    };
  }
  const o = n[a++],
    i = [];
  for (let l = 0; l < o; l++) {
    const m = n[a++],
      d = n[a++],
      u = n[a++];
    let p;
    u > 0 && (p = n.subarray(a, a + u), a += u), i[l] = {
      start: m,
      deleteCount: d,
      data: p
    };
  }
  return {
    id: r,
    type: "delta",
    deltas: i
  };
}
var q5e = [new Fe("vscode.executeDocumentHighlights", "_executeDocumentHighlights", "Execute document highlight provider.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of DocumentHighlight-instances.", _s(Md.to))), new Fe("vscode.executeDocumentSymbolProvider", "_executeDocumentSymbolProvider", "Execute document symbol provider.", [le.Uri], new Ge("A promise that resolves to an array of SymbolInformation and DocumentSymbol instances.", (e, n) => {
    if (wA(e)) return;
    class a extends cd {
      static to(s) {
        const o = new a(s.name, Nr.to(s.kind), s.containerName || "", new jt(n[0], se.to(s.range)));
        return o.detail = s.detail, o.range = o.location.range, o.selectionRange = se.to(s.selectionRange), o.children = s.children ? s.children.map(a.to) : [], o;
      }
    }
    return e.map(a.to);
  })), new Fe("vscode.executeFormatDocumentProvider", "_executeFormatDocumentProvider", "Execute document format provider.", [le.Uri, new le("options", "Formatting options", e => !0, e => e)], new Ge("A promise that resolves to an array of TextEdits.", _s(ja.to))), new Fe("vscode.executeFormatRangeProvider", "_executeFormatRangeProvider", "Execute range format provider.", [le.Uri, le.Range, new le("options", "Formatting options", e => !0, e => e)], new Ge("A promise that resolves to an array of TextEdits.", _s(ja.to))), new Fe("vscode.executeFormatOnTypeProvider", "_executeFormatOnTypeProvider", "Execute format on type provider.", [le.Uri, le.Position, new le("ch", "Trigger character", e => typeof e == "string", e => e), new le("options", "Formatting options", e => !0, e => e)], new Ge("A promise that resolves to an array of TextEdits.", _s(ja.to))), new Fe("vscode.executeDefinitionProvider", "_executeDefinitionProvider", "Execute all definition providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location or LocationLink instances.", Qi)), new Fe("vscode.experimental.executeDefinitionProvider_recursive", "_executeDefinitionProvider_recursive", "Execute all definition providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location or LocationLink instances.", Qi)), new Fe("vscode.executeTypeDefinitionProvider", "_executeTypeDefinitionProvider", "Execute all type definition providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location or LocationLink instances.", Qi)), new Fe("vscode.experimental.executeTypeDefinitionProvider_recursive", "_executeTypeDefinitionProvider_recursive", "Execute all type definition providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location or LocationLink instances.", Qi)), new Fe("vscode.executeDeclarationProvider", "_executeDeclarationProvider", "Execute all declaration providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location or LocationLink instances.", Qi)), new Fe("vscode.experimental.executeDeclarationProvider_recursive", "_executeDeclarationProvider_recursive", "Execute all declaration providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location or LocationLink instances.", Qi)), new Fe("vscode.executeImplementationProvider", "_executeImplementationProvider", "Execute all implementation providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location or LocationLink instances.", Qi)), new Fe("vscode.experimental.executeImplementationProvider_recursive", "_executeImplementationProvider_recursive", "Execute all implementation providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location or LocationLink instances.", Qi)), new Fe("vscode.executeReferenceProvider", "_executeReferenceProvider", "Execute all reference providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location-instances.", _s(Nt.to))), new Fe("vscode.experimental.executeReferenceProvider", "_executeReferenceProvider_recursive", "Execute all reference providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Location-instances.", _s(Nt.to))), new Fe("vscode.executeHoverProvider", "_executeHoverProvider", "Execute all hover providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Hover-instances.", _s(x_.to))), new Fe("vscode.experimental.executeHoverProvider_recursive", "_executeHoverProvider_recursive", "Execute all hover providers.", [le.Uri, le.Position], new Ge("A promise that resolves to an array of Hover-instances.", _s(x_.to))), new Fe("vscode.executeSelectionRangeProvider", "_executeSelectionRangeProvider", "Execute selection range provider.", [le.Uri, new le("position", "A position in a text document", e => Array.isArray(e) && e.every(n => Ye.isPosition(n)), e => e.map(hn.from))], new Ge("A promise that resolves to an array of ranges.", e => e.map(n => {
    let a;
    for (const r of n.reverse()) a = new g_(se.to(r), a);
    return a;
  }))), new Fe("vscode.executeWorkspaceSymbolProvider", "_executeWorkspaceSymbolProvider", "Execute all workspace symbol providers.", [le.String.with("query", "Search string")], new Ge("A promise that resolves to an array of SymbolInformation-instances.", e => e.map(L_.to))), new Fe("vscode.prepareCallHierarchy", "_executePrepareCallHierarchy", "Prepare call hierarchy at a position inside a document", [le.Uri, le.Position], new Ge("A promise that resolves to an array of CallHierarchyItem-instances", e => e.map(_m.to))), new Fe("vscode.provideIncomingCalls", "_executeProvideIncomingCalls", "Compute incoming calls for an item", [le.CallHierarchyItem], new Ge("A promise that resolves to an array of CallHierarchyIncomingCall-instances", e => e.map(XO.to))), new Fe("vscode.provideOutgoingCalls", "_executeProvideOutgoingCalls", "Compute outgoing calls for an item", [le.CallHierarchyItem], new Ge("A promise that resolves to an array of CallHierarchyOutgoingCall-instances", e => e.map(JO.to))), new Fe("vscode.prepareRename", "_executePrepareRename", "Execute the prepareRename of rename provider.", [le.Uri, le.Position], new Ge("A promise that resolves to a range and placeholder text.", e => {
    if (e) return {
      range: se.to(e.range),
      placeholder: e.text
    };
  })), new Fe("vscode.executeDocumentRenameProvider", "_executeDocumentRenameProvider", "Execute rename provider.", [le.Uri, le.Position, le.String.with("newName", "The new symbol name")], new Ge("A promise that resolves to a WorkspaceEdit.", e => {
    if (e) {
      if (e.rejectReason) throw new Error(e.rejectReason);
      return Xt.to(e);
    }
  })), new Fe("vscode.executeLinkProvider", "_executeLinkProvider", "Execute document link provider.", [le.Uri, le.Number.with("linkResolveCount", "Number of links that should be resolved, only when links are unresolved.").optional()], new Ge("A promise that resolves to an array of DocumentLink-instances.", e => e.map(Tm.to))), new Fe("vscode.provideDocumentSemanticTokensLegend", "_provideDocumentSemanticTokensLegend", "Provide semantic tokens legend for a document", [le.Uri], new Ge("A promise that resolves to SemanticTokensLegend.", e => {
    if (e) return new PO(e.tokenTypes, e.tokenModifiers);
  })), new Fe("vscode.provideDocumentSemanticTokens", "_provideDocumentSemanticTokens", "Provide semantic tokens for a document", [le.Uri], new Ge("A promise that resolves to SemanticTokens.", e => {
    if (!e) return;
    const n = I$(e);
    if (n.type === "full") return new Rd(n.data, void 0);
  })), new Fe("vscode.provideDocumentRangeSemanticTokensLegend", "_provideDocumentRangeSemanticTokensLegend", "Provide semantic tokens legend for a document range", [le.Uri, le.Range.optional()], new Ge("A promise that resolves to SemanticTokensLegend.", e => {
    if (e) return new PO(e.tokenTypes, e.tokenModifiers);
  })), new Fe("vscode.provideDocumentRangeSemanticTokens", "_provideDocumentRangeSemanticTokens", "Provide semantic tokens for a document range", [le.Uri, le.Range], new Ge("A promise that resolves to SemanticTokens.", e => {
    if (!e) return;
    const n = I$(e);
    if (n.type === "full") return new Rd(n.data, void 0);
  })), new Fe("vscode.executeCompletionItemProvider", "_executeCompletionItemProvider", "Execute completion item provider.", [le.Uri, le.Position, le.String.with("triggerCharacter", "Trigger completion when the user types the character, like `,` or `(`").optional(), le.Number.with("itemResolveCount", "Number of completions to resolve (too large numbers slow down completions)").optional()], new Ge("A promise that resolves to a CompletionList-instance.", (e, n, a) => {
    if (!e) return new dd([]);
    const r = e.suggestions.map(s => aP.to(s, a));
    return new dd(r, e.incomplete);
  })), new Fe("vscode.executeSignatureHelpProvider", "_executeSignatureHelpProvider", "Execute signature help provider.", [le.Uri, le.Position, le.String.with("triggerCharacter", "Trigger signature help when the user types the character, like `,` or `(`").optional()], new Ge("A promise that resolves to SignatureHelp.", e => {
    if (e) return B_.to(e);
  })), new Fe("vscode.executeCodeLensProvider", "_executeCodeLensProvider", "Execute code lens provider.", [le.Uri, le.Number.with("itemResolveCount", "Number of lenses that should be resolved and returned. Will only return resolved lenses, will impact performance)").optional()], new Ge("A promise that resolves to an array of CodeLens-instances.", (e, n, a) => _s(r => new cE(se.to(r.range), r.command && a.fromInternal(r.command)))(e))), new Fe("vscode.executeCodeActionProvider", "_executeCodeActionProvider", "Execute code action provider.", [le.Uri, new le("rangeOrSelection", "Range in a text document. Some refactoring provider requires Selection object.", e => Be.isRange(e), e => Ls.isSelection(e) ? qs.from(e) : se.from(e)), le.String.with("kind", "Code action kind to return code actions for").optional(), le.Number.with("itemResolveCount", "Number of code actions to resolve (too large numbers slow down code actions)").optional()], new Ge("A promise that resolves to an array of Command-instances.", (e, n, a) => _s(r => {
    if (r._isSynthetic) {
      if (!r.command) throw new Error("Synthetic code actions must have a command");
      return a.fromInternal(r.command);
    } else {
      const s = new T_(r.title, r.kind ? new Un(r.kind) : void 0);
      return r.edit && (s.edit = Xt.to(r.edit)), r.command && (s.command = a.fromInternal(r.command)), s.isPreferred = r.isPreferred, s;
    }
  })(e))), new Fe("vscode.executeDocumentColorProvider", "_executeDocumentColorProvider", "Execute document color provider.", [le.Uri], new Ge("A promise that resolves to an array of ColorInformation objects.", e => e ? e.map(n => new vE(se.to(n.range), Od.to(n.color))) : [])), new Fe("vscode.executeColorPresentationProvider", "_executeColorPresentationProvider", "Execute color presentation provider.", [new le("color", "The color to show and insert", e => e instanceof _d, Od.from), new le("context", "Context object with uri and range", e => !0, e => ({
    uri: e.uri,
    range: se.from(e.range)
  }))], new Ge("A promise that resolves to an array of ColorPresentation objects.", e => e ? e.map(sR.to) : [])), new Fe("vscode.executeInlayHintProvider", "_executeInlayHintProvider", "Execute inlay hints provider", [le.Uri, le.Range], new Ge("A promise that resolves to an array of Inlay objects", (e, n, a) => e.map(tP.to.bind(void 0, a)))), new Fe("vscode.executeFoldingRangeProvider", "_executeFoldingRangeProvider", "Execute folding range provider", [le.Uri], new Ge("A promise that resolves to an array of FoldingRange objects", (e, n) => {
    if (e) return e.map(iR.to);
  })), new Fe("vscode.resolveNotebookContentProviders", "_resolveNotebookContentProvider", "Resolve Notebook Content Providers", [], new Ge("A promise that resolves to an array of NotebookContentProvider static info objects.", _s(e => ({
    viewType: e.viewType,
    displayName: e.displayName,
    options: {
      transientOutputs: e.options.transientOutputs,
      transientCellMetadata: e.options.transientCellMetadata,
      transientDocumentMetadata: e.options.transientDocumentMetadata
    },
    filenamePattern: e.filenamePattern.map(n => mR.to(n))
  })))), new Fe("vscode.executeInlineValueProvider", "_executeInlineValueProvider", "Execute inline value provider", [le.Uri, le.Range, new le("context", "An InlineValueContext", e => e && typeof e.frameId == "number" && e.stoppedLocation instanceof Be, e => ZE.from(e))], new Ge("A promise that resolves to an array of InlineValue objects", e => e.map(QE.to))), new Fe("vscode.open", "_workbench.open", "Opens the provided resource in the editor. Can be a text or binary file, or an http(s) URL. If you need more control over the options for opening a text file, use vscode.window.showTextDocument instead.", [new le("uriOrString", "Uri-instance or string (only http/https)", e => A.isUri(e) || typeof e == "string" && nfe(e, ue.http, ue.https), e => e), new le("columnOrOptions", "Either the column in which to open or editor options, see vscode.TextDocumentShowOptions", e => e === void 0 || typeof e == "number" || typeof e == "object", e => e && (typeof e == "number" ? [Ma.from(e), void 0] : [Ma.from(e.viewColumn), F_.from(e)])).optional(), le.String.with("label", "").optional()], Ge.Void), new Fe("vscode.openWith", "_workbench.openWith", "Opens the provided resource with a specific editor.", [le.Uri.with("resource", "Resource to open"), le.String.with("viewId", "Custom editor view id. This should be the viewType string for custom editors or the notebookType string for notebooks. Use 'default' to use VS Code's default text editor"), new le("columnOrOptions", "Either the column in which to open or editor options, see vscode.TextDocumentShowOptions", e => e === void 0 || typeof e == "number" || typeof e == "object", e => e && (typeof e == "number" ? [Ma.from(e), void 0] : [Ma.from(e.viewColumn), F_.from(e)])).optional()], Ge.Void), new Fe("vscode.diff", "_workbench.diff", "Opens the provided resources in the diff editor to compare their contents.", [le.Uri.with("left", "Left-hand side resource of the diff editor"), le.Uri.with("right", "Right-hand side resource of the diff editor"), le.String.with("title", "Human readable title for the diff editor").optional(), new le("columnOrOptions", "Either the column in which to open or editor options, see vscode.TextDocumentShowOptions", e => e === void 0 || typeof e == "object", e => e && [Ma.from(e.viewColumn), F_.from(e)]).optional()], Ge.Void), new Fe("vscode.changes", "_workbench.changes", "Opens a list of resources in the changes editor to compare their contents.", [le.String.with("title", "Human readable title for the changes editor"), new le("resourceList", "List of resources to compare", e => {
    for (const n of e) {
      if (n.length !== 3) return !1;
      const [a, r, s] = n;
      if (!A.isUri(a) || !A.isUri(r) && r !== void 0 && r !== null || !A.isUri(s) && s !== void 0 && s !== null) return !1;
    }
    return !0;
  }, e => e)], Ge.Void), new Fe("vscode.prepareTypeHierarchy", "_executePrepareTypeHierarchy", "Prepare type hierarchy at a position inside a document", [le.Uri, le.Position], new Ge("A promise that resolves to an array of TypeHierarchyItem-instances", e => e.map(gm.to))), new Fe("vscode.provideSupertypes", "_executeProvideSupertypes", "Compute supertypes for an item", [le.TypeHierarchyItem], new Ge("A promise that resolves to an array of TypeHierarchyItem-instances", e => e.map(gm.to))), new Fe("vscode.provideSubtypes", "_executeProvideSubtypes", "Compute subtypes for an item", [le.TypeHierarchyItem], new Ge("A promise that resolves to an array of TypeHierarchyItem-instances", e => e.map(gm.to))), new Fe("vscode.revealTestInExplorer", "_revealTestInExplorer", "Reveals a test instance in the explorer", [le.TestItem], Ge.Void), new Fe("vscode.startContinuousTestRun", "testing.startContinuousRunFromExtension", "Starts running the given tests with continuous run mode.", [le.TestProfile, le.Arr(le.TestItem)], Ge.Void), new Fe("vscode.stopContinuousTestRun", "testing.stopContinuousRunFromExtension", "Stops running the given tests with continuous run mode.", [le.Arr(le.TestItem)], Ge.Void), new Fe("setContext", "_setContext", "Set a custom context key value that can be used in when clauses.", [le.String.with("name", "The context key name"), new le("value", "The context key value", () => !0, e => e)], Ge.Void), new Fe("vscode.editorChat.start", "inlineChat.start", "Invoke a new editor chat session", [new le("Run arguments", "", e => !0, e => {
    if (e) return {
      initialRange: e.initialRange ? se.from(e.initialRange) : void 0,
      initialSelection: Ls.isSelection(e.initialSelection) ? qs.from(e.initialSelection) : void 0,
      message: e.message,
      autoSend: e.autoSend,
      position: e.position ? hn.from(e.position) : void 0
    };
  })], Ge.Void)],
  H5e = class {
    static register(e) {
      q5e.forEach(e.registerApiCommand, e), e.registerCommand(!1, "vscode.experimental.editSession.continue", function () {}), this._registerValidateWhenClausesCommand(e);
    }
    static _registerValidateWhenClausesCommand(e) {
      e.registerCommand(!1, "_validateWhenClauses", SCe);
    }
  };
function _s(e) {
  return n => {
    if (Array.isArray(n)) return n.map(e);
  };
}
function Qi(e) {
  if (!Array.isArray(e)) return;
  const n = [];
  for (const a of e) wIe(a) ? n.push(G_.to(a)) : n.push(Nt.to(a));
  return n;
}
T();
var z9 = class {
  constructor(e, n) {
    this._proxy = e.getProxy(Te.MainThreadBulkEdits), this._versionInformationProvider = {
      getTextDocumentVersion: a => n.getDocument(a)?.version,
      getNotebookDocumentVersion: () => {}
    };
  }
  applyWorkspaceEdit(e, n, a) {
    const r = new Aa(Xt.from(e, this._versionInformationProvider));
    return this._proxy.$tryApplyWorkspaceEdit(r, void 0, a?.isRefactoring ?? !1);
  }
};
z9 = J([L(0, ze)], z9), T();
var V5e = () => {},
  W5e = {
    dispose() {}
  },
  K5e = {
    size: 0,
    replace() {},
    forEach() {},
    add() {},
    delete() {},
    get() {},
    [Symbol.iterator]() {
      return [][Symbol.iterator]();
    }
  };
function A$(e, n = V5e) {
  let a,
    r = n,
    s,
    o,
    i,
    l,
    m,
    d,
    u,
    p,
    _,
    g;
  return {
    get id() {
      return e;
    },
    get iconPath() {
      return a;
    },
    set iconPath(v) {
      a = v;
    },
    get requestHandler() {
      return r;
    },
    set requestHandler(v) {
      r = v;
    },
    get followupProvider() {
      return s;
    },
    set followupProvider(v) {
      s = v;
    },
    get helpTextPrefix() {
      return o;
    },
    set helpTextPrefix(v) {
      o = v;
    },
    get helpTextVariablesPrefix() {
      return i;
    },
    set helpTextVariablesPrefix(v) {
      i = v;
    },
    get helpTextPostfix() {
      return l;
    },
    set helpTextPostfix(v) {
      l = v;
    },
    get welcomeMessageProvider() {
      return m;
    },
    set welcomeMessageProvider(v) {
      m = v;
    },
    get welcomeMessageContent() {
      return d;
    },
    set welcomeMessageContent(v) {
      d = v;
    },
    get titleProvider() {
      return u;
    },
    set titleProvider(v) {
      u = v;
    },
    get requester() {
      return p;
    },
    set requester(v) {
      p = v;
    },
    get supportIssueReporting() {
      return _;
    },
    set supportIssueReporting(v) {
      _ = v;
    },
    get participantVariableProvider() {
      return g;
    },
    set participantVariableProvider(v) {
      g = v;
    },
    get onDidReceiveFeedback() {
      return De.None;
    },
    get onDidPerformAction() {
      return De.None;
    },
    get onDidChangePauseState() {
      return De.None;
    },
    dispose() {}
  };
}
function $5e(e) {
  let n = "",
    a = "",
    r;
  return {
    get id() {
      return e;
    },
    get title() {
      return n;
    },
    set title(s) {
      n = s;
    },
    get description() {
      return a;
    },
    set description(s) {
      a = s;
    },
    get detail() {
      return r;
    },
    set detail(s) {
      r = s;
    },
    show() {},
    hide() {},
    dispose() {}
  };
}
function z5e(e, n) {
  return {
    id: e,
    items: K5e,
    refreshHandler: n,
    onDidChangeChatSessionItemState: De.None,
    dispose() {},
    createChatSessionItem(a, r) {
      return {
        resource: a,
        label: r
      };
    },
    createChatSessionInputState(a) {
      return {
        sessionResource: void 0,
        groups: a,
        onDidDispose: De.None,
        onDidChange: De.None
      };
    }
  };
}
T();
var N$ = "not available in Cursor Glass",
  M$ = {
    dispose() {}
  };
function j1() {
  return new Error(`Notebooks are ${N$}`);
}
function qT(e) {
  return `${e} is ${N$}`;
}
function Y5e(e, n, a, r, s, o) {
  const i = () => {};
  let l = r || e.identifier.value,
    m,
    d,
    u,
    p,
    _ = s ?? i,
    g,
    v;
  const R = o ? [...o] : [];
  return {
    get id() {
      return n;
    },
    get notebookType() {
      return a;
    },
    onDidChangeSelectedNotebooks: De.None,
    get label() {
      return l;
    },
    set label(E) {
      l = E ?? e.displayName ?? e.name;
    },
    get detail() {
      return d ?? "";
    },
    set detail(E) {
      d = E;
    },
    get description() {
      return m ?? "";
    },
    set description(E) {
      m = E;
    },
    get supportedLanguages() {
      return u;
    },
    set supportedLanguages(E) {
      u = E;
    },
    get supportsExecutionOrder() {
      return p ?? !1;
    },
    set supportsExecutionOrder(E) {
      p = E;
    },
    get rendererScripts() {
      return R;
    },
    get executeHandler() {
      return _;
    },
    set executeHandler(E) {
      _ = E ?? i;
    },
    get interruptHandler() {
      return g;
    },
    set interruptHandler(E) {
      g = E;
    },
    set variableProvider(E) {
      Q(e, "notebookVariableProvider"), v = E;
    },
    get variableProvider() {
      return v;
    },
    createNotebookCellExecution() {
      throw j1();
    },
    createNotebookExecution() {
      throw Q(e, "notebookExecution"), j1();
    },
    dispose() {},
    updateNotebookAffinity(E, S) {
      S === BE.Hidden && Q(e, "notebookControllerAffinityHidden");
    },
    onDidReceiveMessage: De.None,
    postMessage() {
      return Q(e, "notebookMessaging"), Promise.resolve(!1);
    },
    asWebviewUri(E) {
      return Q(e, "notebookMessaging"), E;
    }
  };
}
function j5e() {
  return {
    onDidReceiveMessage: De.None,
    postMessage() {
      return Promise.resolve(!1);
    }
  };
}
function X5e() {
  return {
    dispose() {}
  };
}
T();
var J5e = class {
  constructor(e) {
    const n = e.getProxy(Te.MainThreadClipboard);
    this.value = Object.freeze({
      readText() {
        return n.$readText();
      },
      writeText(a) {
        return n.$writeText(a);
      }
    });
  }
};
T(), T();
var O$ = "vscode-cdn.net",
  Q5e = `vscode-resource.${O$}`,
  Y9 = `'self' https://*.${O$}`;
function HT(e, n) {
  return e.scheme === ue.http || e.scheme === ue.https ? e : (n && n.authority && n.isRemote && e.scheme === ue.file && (e = A.from({
    scheme: ue.vscodeRemote,
    authority: n.authority,
    path: e.path
  })), A.from({
    scheme: ue.https,
    authority: `${e.scheme}+${Z5e(e.authority)}.${Q5e}`,
    path: e.path,
    fragment: e.fragment,
    query: e.query
  }));
}
function Z5e(e) {
  return e.replace(/./g, n => {
    const a = n.charCodeAt(0);
    return a >= te.a && a <= te.z || a >= te.A && a <= te.Z || a >= te.Digit0 && a <= te.Digit9 ? n : "-" + a.toString(16).padStart(4, "0");
  });
}
var e4e = class {
  constructor(e, n, a) {
    this._proxy = e, this._editors = n, this._remoteInfo = a, this._handlePool = 0, this._disposables = new ke(), this._insets = new Map(), this._disposables.add(n.onDidChangeVisibleTextEditors(() => {
      const r = n.getVisibleTextEditors();
      for (const s of this._insets.values()) r.indexOf(s.editor) < 0 && s.inset.dispose();
    }));
  }
  dispose() {
    this._insets.forEach(e => e.inset.dispose()), this._disposables.dispose();
  }
  createWebviewEditorInset(e, n, a, r, s) {
    let o;
    for (const _ of this._editors.getVisibleTextEditors(!0)) if (_.value === e) {
      o = _;
      break;
    }
    if (!o) throw new Error("not a visible editor");
    const i = this,
      l = this._handlePool++,
      m = new w(),
      d = new w(),
      u = new class {
        constructor() {
          this._html = "", this._options = Object.create(null);
        }
        asWebviewUri(_) {
          return HT(_, i._remoteInfo);
        }
        get cspSource() {
          return Y9;
        }
        set options(_) {
          this._options = _, i._proxy.$setOptions(l, _);
        }
        get options() {
          return this._options;
        }
        set html(_) {
          this._html = _, i._proxy.$setHtml(l, _);
        }
        get html() {
          return this._html;
        }
        get onDidReceiveMessage() {
          return m.event;
        }
        postMessage(_) {
          return i._proxy.$postMessage(l, _);
        }
      }(),
      p = new class {
        constructor() {
          this.editor = e, this.line = n, this.height = a, this.webview = u, this.onDidDispose = d.event;
        }
        dispose() {
          i._insets.has(l) && (i._insets.delete(l), i._proxy.$disposeEditorInset(l), d.fire(), d.dispose(), m.dispose());
        }
      }();
    return this._proxy.$createEditorInset(l, o.id, o.value.document.uri, n + 1, a, r || {}, s.identifier, s.extensionLocation), this._insets.set(l, {
      editor: e,
      inset: p,
      onDidReceiveMessage: m
    }), p;
  }
  $onDidDispose(e) {
    const n = this._insets.get(e);
    n && n.inset.dispose();
  }
  $onDidReceiveMessage(e, n) {
    this._insets.get(e)?.onDidReceiveMessage.fire(n);
  }
};
T();