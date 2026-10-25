(e => {
  function a(i) {
    return i.map(e.from);
  }
  e.fromMany = a;
  function n(i) {
    return i && typeof i == "object" && typeof i.language == "string" && typeof i.value == "string";
  }
  function t(i) {
    let l;
    if (n(i)) {
      const {
        language: c,
        value: u
      } = i;
      l = {
        value: "```" + c + `
` + u + "\n```\n"
      };
    } else MarkdownString2.isMarkdownString(i) ? l = {
      value: i.value,
      isTrusted: i.isTrusted,
      supportThemeIcons: i.supportThemeIcons,
      supportHtml: i.supportHtml,
      baseUri: i.baseUri
    } : typeof i == "string" ? l = {
      value: i
    } : l = {
      value: ""
    };
    const m = Object.create(null);
    l.uris = m;
    const d = ({
      href: c
    }) => {
      try {
        let u = URI.parse(c, !0);
        u = u.with({
          query: s(u.query, m)
        }), m[c] = u;
      } catch {}
      return "";
    };
    return marked.walkTokens(marked.lexer(l.value), c => {
      c.type === "link" ? d({
        href: c.href
      }) : c.type === "image" && typeof c.href == "string" && d(parseHrefAndDimensions(c.href));
    }), l;
  }
  e.from = t;
  function s(i, l) {
    if (!i) return i;
    let m;
    try {
      m = parse3(i);
    } catch {}
    if (!m) return i;
    let d = !1;
    return m = cloneAndChange(m, c => {
      if (URI.isUri(c)) {
        const u = `__uri_${Math.random().toString(16).slice(2, 8)}`;
        return l[u] = c, d = !0, u;
      } else return;
    }), d ? JSON.stringify(m) : i;
  }
  function r(i) {
    const l = new MarkdownString2(i.value, i.supportThemeIcons);
    return l.isTrusted = i.isTrusted, l.supportHtml = i.supportHtml, l.baseUri = i.baseUri ? URI.from(i.baseUri) : void 0, l;
  }
  e.to = r;
  function o(i) {
    if (i) return typeof i == "string" ? i : e.from(i);
  }
  e.fromStrict = o;
})(MarkdownString3 || (MarkdownString3 = {}));
function fromRangeOrRangeWithMessage(e) {
  return isDecorationOptionsArr(e) ? e.map(a => ({
    range: Range3.from(a.range),
    hoverMessage: Array.isArray(a.hoverMessage) ? MarkdownString3.fromMany(a.hoverMessage) : a.hoverMessage ? MarkdownString3.from(a.hoverMessage) : void 0,
    renderOptions: a.renderOptions
  })) : e.map(a => ({
    range: Range3.from(a)
  }));
}
function pathOrURIToURI(e) {
  return typeof e > "u" ? e : typeof e == "string" ? URI.file(e) : e;
}
var ThemableDecorationAttachmentRenderOptions;
(e => {
  function a(n) {
    return typeof n > "u" ? n : {
      contentText: n.contentText,
      contentIconPath: n.contentIconPath ? pathOrURIToURI(n.contentIconPath) : void 0,
      border: n.border,
      borderColor: n.borderColor,
      fontStyle: n.fontStyle,
      fontWeight: n.fontWeight,
      textDecoration: n.textDecoration,
      color: n.color,
      backgroundColor: n.backgroundColor,
      margin: n.margin,
      width: n.width,
      height: n.height
    };
  }
  e.from = a;
})(ThemableDecorationAttachmentRenderOptions || (ThemableDecorationAttachmentRenderOptions = {}));
var ThemableDecorationRenderOptions;
(e => {
  function a(n) {
    return typeof n > "u" ? n : {
      backgroundColor: n.backgroundColor,
      outline: n.outline,
      outlineColor: n.outlineColor,
      outlineStyle: n.outlineStyle,
      outlineWidth: n.outlineWidth,
      border: n.border,
      borderColor: n.borderColor,
      borderRadius: n.borderRadius,
      borderSpacing: n.borderSpacing,
      borderStyle: n.borderStyle,
      borderWidth: n.borderWidth,
      fontStyle: n.fontStyle,
      fontWeight: n.fontWeight,
      textDecoration: n.textDecoration,
      cursor: n.cursor,
      color: n.color,
      opacity: n.opacity,
      letterSpacing: n.letterSpacing,
      gutterIconPath: n.gutterIconPath ? pathOrURIToURI(n.gutterIconPath) : void 0,
      gutterIconSize: n.gutterIconSize,
      overviewRulerColor: n.overviewRulerColor,
      before: n.before ? ThemableDecorationAttachmentRenderOptions.from(n.before) : void 0,
      after: n.after ? ThemableDecorationAttachmentRenderOptions.from(n.after) : void 0
    };
  }
  e.from = a;
})(ThemableDecorationRenderOptions || (ThemableDecorationRenderOptions = {}));
var DecorationRangeBehavior2;
(e => {
  function a(n) {
    if (typeof n > "u") return n;
    switch (n) {
      case DecorationRangeBehavior.OpenOpen:
        return 0;
      case DecorationRangeBehavior.ClosedClosed:
        return 1;
      case DecorationRangeBehavior.OpenClosed:
        return 2;
      case DecorationRangeBehavior.ClosedOpen:
        return 3;
    }
  }
  e.from = a;
})(DecorationRangeBehavior2 || (DecorationRangeBehavior2 = {}));
var DecorationRenderOptions;
(e => {
  function a(n) {
    return {
      isWholeLine: n.isWholeLine,
      rangeBehavior: n.rangeBehavior ? DecorationRangeBehavior2.from(n.rangeBehavior) : void 0,
      overviewRulerLane: n.overviewRulerLane,
      light: n.light ? ThemableDecorationRenderOptions.from(n.light) : void 0,
      dark: n.dark ? ThemableDecorationRenderOptions.from(n.dark) : void 0,
      backgroundColor: n.backgroundColor,
      outline: n.outline,
      outlineColor: n.outlineColor,
      outlineStyle: n.outlineStyle,
      outlineWidth: n.outlineWidth,
      border: n.border,
      borderColor: n.borderColor,
      borderRadius: n.borderRadius,
      borderSpacing: n.borderSpacing,
      borderStyle: n.borderStyle,
      borderWidth: n.borderWidth,
      fontStyle: n.fontStyle,
      fontWeight: n.fontWeight,
      textDecoration: n.textDecoration,
      cursor: n.cursor,
      color: n.color,
      opacity: n.opacity,
      letterSpacing: n.letterSpacing,
      gutterIconPath: n.gutterIconPath ? pathOrURIToURI(n.gutterIconPath) : void 0,
      gutterIconSize: n.gutterIconSize,
      overviewRulerColor: n.overviewRulerColor,
      before: n.before ? ThemableDecorationAttachmentRenderOptions.from(n.before) : void 0,
      after: n.after ? ThemableDecorationAttachmentRenderOptions.from(n.after) : void 0
    };
  }
  e.from = a;
})(DecorationRenderOptions || (DecorationRenderOptions = {}));
var TextEdit2;
(e => {
  function a(t) {
    return {
      text: t.newText,
      eol: t.newEol && EndOfLine2.from(t.newEol),
      range: Range3.from(t.range)
    };
  }
  e.from = a;
  function n(t) {
    const s = new TextEdit(Range3.to(t.range), t.text);
    return s.newEol = typeof t.eol > "u" ? void 0 : EndOfLine2.to(t.eol), s;
  }
  e.to = n;
})(TextEdit2 || (TextEdit2 = {}));
var WorkspaceEdit2;
(e => {
  function a(t, s) {
    const r = {
      edits: []
    };
    if (t instanceof WorkspaceEdit) {
      const o = new ResourceSet();
      for (const i of t._allEntries()) i._type === FileEditType.File && URI.isUri(i.to) && i.from === void 0 && o.add(i.to);
      for (const i of t._allEntries()) if (i._type === FileEditType.File) {
        let l;
        i.options?.contents && (ArrayBuffer.isView(i.options.contents) ? l = {
          type: "base64",
          value: encodeBase64(VSBuffer.wrap(i.options.contents))
        } : l = {
          type: "dataTransferItem",
          id: i.options.contents._itemId
        }), r.edits.push({
          oldResource: i.from,
          newResource: i.to,
          options: {
            ...i.options,
            contents: l
          },
          metadata: i.metadata
        });
      } else i._type === FileEditType.Text ? r.edits.push({
        resource: i.uri,
        textEdit: TextEdit2.from(i.edit),
        versionId: o.has(i.uri) ? void 0 : s?.getTextDocumentVersion(i.uri),
        metadata: i.metadata
      }) : i._type === FileEditType.Snippet ? r.edits.push({
        resource: i.uri,
        textEdit: {
          range: Range3.from(i.range),
          text: i.edit.value,
          insertAsSnippet: !0,
          keepWhitespace: i.keepWhitespace
        },
        versionId: o.has(i.uri) ? void 0 : s?.getTextDocumentVersion(i.uri),
        metadata: i.metadata
      }) : i._type === FileEditType.Cell ? r.edits.push({
        metadata: i.metadata,
        resource: i.uri,
        cellEdit: i.edit,
        notebookVersionId: s?.getNotebookDocumentVersion(i.uri)
      }) : i._type === FileEditType.CellReplace && r.edits.push({
        metadata: i.metadata,
        resource: i.uri,
        notebookVersionId: s?.getNotebookDocumentVersion(i.uri),
        cellEdit: {
          editType: CellEditType.Replace,
          index: i.index,
          count: i.count,
          cells: i.cells.map(NotebookCellData2.from)
        }
      });
    }
    return r;
  }
  e.from = a;
  function n(t) {
    const s = new WorkspaceEdit(),
      r = new ResourceMap();
    for (const o of t.edits) if (o.textEdit) {
      const i = o,
        l = URI.revive(i.resource),
        m = Range3.to(i.textEdit.range),
        d = i.textEdit.text,
        c = i.textEdit.insertAsSnippet;
      let u;
      c ? u = SnippetTextEdit.replace(m, new SnippetString(d)) : u = TextEdit.replace(m, d);
      const _ = r.get(l);
      _ ? _.push(u) : r.set(l, [u]);
    } else s.renameFile(URI.revive(o.oldResource), URI.revive(o.newResource), o.options);
    for (const [o, i] of r) s.set(o, i);
    return s;
  }
  e.to = n;
})(WorkspaceEdit2 || (WorkspaceEdit2 = {}));
var SymbolKind3;
(e => {
  const a = Object.create(null);
  a[SymbolKind2.File] = SymbolKind.File, a[SymbolKind2.Module] = SymbolKind.Module, a[SymbolKind2.Namespace] = SymbolKind.Namespace, a[SymbolKind2.Package] = SymbolKind.Package, a[SymbolKind2.Class] = SymbolKind.Class, a[SymbolKind2.Method] = SymbolKind.Method, a[SymbolKind2.Property] = SymbolKind.Property, a[SymbolKind2.Field] = SymbolKind.Field, a[SymbolKind2.Constructor] = SymbolKind.Constructor, a[SymbolKind2.Enum] = SymbolKind.Enum, a[SymbolKind2.Interface] = SymbolKind.Interface, a[SymbolKind2.Function] = SymbolKind.Function, a[SymbolKind2.Variable] = SymbolKind.Variable, a[SymbolKind2.Constant] = SymbolKind.Constant, a[SymbolKind2.String] = SymbolKind.String, a[SymbolKind2.Number] = SymbolKind.Number, a[SymbolKind2.Boolean] = SymbolKind.Boolean, a[SymbolKind2.Array] = SymbolKind.Array, a[SymbolKind2.Object] = SymbolKind.Object, a[SymbolKind2.Key] = SymbolKind.Key, a[SymbolKind2.Null] = SymbolKind.Null, a[SymbolKind2.EnumMember] = SymbolKind.EnumMember, a[SymbolKind2.Struct] = SymbolKind.Struct, a[SymbolKind2.Event] = SymbolKind.Event, a[SymbolKind2.Operator] = SymbolKind.Operator, a[SymbolKind2.TypeParameter] = SymbolKind.TypeParameter;
  function n(s) {
    return typeof a[s] == "number" ? a[s] : SymbolKind.Property;
  }
  e.from = n;
  function t(s) {
    for (const r in a) if (a[r] === s) return Number(r);
    return SymbolKind2.Property;
  }
  e.to = t;
})(SymbolKind3 || (SymbolKind3 = {}));
var SymbolTag3;
(e => {
  function a(t) {
    switch (t) {
      case SymbolTag2.Deprecated:
        return SymbolTag.Deprecated;
    }
  }
  e.from = a;
  function n(t) {
    switch (t) {
      case SymbolTag.Deprecated:
        return SymbolTag2.Deprecated;
    }
  }
  e.to = n;
})(SymbolTag3 || (SymbolTag3 = {}));
var WorkspaceSymbol;
(e => {
  function a(t) {
    return {
      name: t.name,
      kind: SymbolKind3.from(t.kind),
      tags: t.tags && t.tags.map(SymbolTag3.from),
      containerName: t.containerName,
      location: location.from(t.location)
    };
  }
  e.from = a;
  function n(t) {
    const s = new SymbolInformation(t.name, SymbolKind3.to(t.kind), t.containerName, location.to(t.location));
    return s.tags = t.tags && t.tags.map(SymbolTag3.to), s;
  }
  e.to = n;
})(WorkspaceSymbol || (WorkspaceSymbol = {}));
var DocumentSymbol2;
(e => {
  function a(t) {
    const s = {
      name: t.name || "!!MISSING: name!!",
      detail: t.detail,
      range: Range3.from(t.range),
      selectionRange: Range3.from(t.selectionRange),
      kind: SymbolKind3.from(t.kind),
      tags: t.tags?.map(SymbolTag3.from) ?? []
    };
    return t.children && (s.children = t.children.map(a)), s;
  }
  e.from = a;
  function n(t) {
    const s = new DocumentSymbol(t.name, t.detail, SymbolKind3.to(t.kind), Range3.to(t.range), Range3.to(t.selectionRange));
    return isNonEmptyArray(t.tags) && (s.tags = t.tags.map(SymbolTag3.to)), t.children && (s.children = t.children.map(n)), s;
  }
  e.to = n;
})(DocumentSymbol2 || (DocumentSymbol2 = {}));
var CallHierarchyItem2;
(e => {
  function a(t) {
    const s = new CallHierarchyItem(SymbolKind3.to(t.kind), t.name, t.detail || "", URI.revive(t.uri), Range3.to(t.range), Range3.to(t.selectionRange));
    return s._sessionId = t._sessionId, s._itemId = t._itemId, s;
  }
  e.to = a;
  function n(t, s, r) {
    if (s = s ?? t._sessionId, r = r ?? t._itemId, s === void 0 || r === void 0) throw new Error("invalid item");
    return {
      _sessionId: s,
      _itemId: r,
      name: t.name,
      detail: t.detail,
      kind: SymbolKind3.from(t.kind),
      uri: t.uri,
      range: Range3.from(t.range),
      selectionRange: Range3.from(t.selectionRange),
      tags: t.tags?.map(SymbolTag3.from)
    };
  }
  e.from = n;
})(CallHierarchyItem2 || (CallHierarchyItem2 = {}));
var CallHierarchyIncomingCall2;
(e => {
  function a(n) {
    return new CallHierarchyIncomingCall(CallHierarchyItem2.to(n.from), n.fromRanges.map(t => Range3.to(t)));
  }
  e.to = a;
})(CallHierarchyIncomingCall2 || (CallHierarchyIncomingCall2 = {}));
var CallHierarchyOutgoingCall2;
(e => {
  function a(n) {
    return new CallHierarchyOutgoingCall(CallHierarchyItem2.to(n.to), n.fromRanges.map(t => Range3.to(t)));
  }
  e.to = a;
})(CallHierarchyOutgoingCall2 || (CallHierarchyOutgoingCall2 = {}));
var location;
(e => {
  function a(t) {
    return {
      range: t.range && Range3.from(t.range),
      uri: t.uri
    };
  }
  e.from = a;
  function n(t) {
    return new Location(URI.revive(t.uri), Range3.to(t.range));
  }
  e.to = n;
})(location || (location = {}));
var DefinitionLink;
(e => {
  function a(t) {
    const s = t,
      r = t;
    return {
      originSelectionRange: s.originSelectionRange ? Range3.from(s.originSelectionRange) : void 0,
      uri: s.targetUri ? s.targetUri : r.uri,
      range: Range3.from(s.targetRange ? s.targetRange : r.range),
      targetSelectionRange: s.targetSelectionRange ? Range3.from(s.targetSelectionRange) : void 0
    };
  }
  e.from = a;
  function n(t) {
    return {
      targetUri: URI.revive(t.uri),
      targetRange: Range3.to(t.range),
      targetSelectionRange: t.targetSelectionRange ? Range3.to(t.targetSelectionRange) : void 0,
      originSelectionRange: t.originSelectionRange ? Range3.to(t.originSelectionRange) : void 0
    };
  }
  e.to = n;
})(DefinitionLink || (DefinitionLink = {}));
var Hover2;
(e => {
  function a(t) {
    return {
      range: Range3.from(t.range),
      contents: MarkdownString3.fromMany(t.contents),
      canIncreaseVerbosity: t.canIncreaseVerbosity,
      canDecreaseVerbosity: t.canDecreaseVerbosity
    };
  }
  e.from = a;
  function n(t) {
    const s = t.contents.map(MarkdownString3.to),
      r = Range3.to(t.range),
      o = t.canIncreaseVerbosity,
      i = t.canDecreaseVerbosity;
    return new VerboseHover(s, r, o, i);
  }
  e.to = n;
})(Hover2 || (Hover2 = {}));
var EvaluatableExpression2;
(e => {
  function a(t) {
    return {
      range: Range3.from(t.range),
      expression: t.expression
    };
  }
  e.from = a;
  function n(t) {
    return new EvaluatableExpression(Range3.to(t.range), t.expression);
  }
  e.to = n;
})(EvaluatableExpression2 || (EvaluatableExpression2 = {}));
var InlineValue;
(e => {
  function a(t) {
    if (t instanceof InlineValueText) return {
      type: "text",
      range: Range3.from(t.range),
      text: t.text
    };
    if (t instanceof InlineValueVariableLookup) return {
      type: "variable",
      range: Range3.from(t.range),
      variableName: t.variableName,
      caseSensitiveLookup: t.caseSensitiveLookup
    };
    if (t instanceof InlineValueEvaluatableExpression) return {
      type: "expression",
      range: Range3.from(t.range),
      expression: t.expression
    };
    throw new Error("Unknown 'InlineValue' type");
  }
  e.from = a;
  function n(t) {
    switch (t.type) {
      case "text":
        return {
          range: Range3.to(t.range),
          text: t.text
        };
      case "variable":
        return {
          range: Range3.to(t.range),
          variableName: t.variableName,
          caseSensitiveLookup: t.caseSensitiveLookup
        };
      case "expression":
        return {
          range: Range3.to(t.range),
          expression: t.expression
        };
    }
  }
  e.to = n;
})(InlineValue || (InlineValue = {}));
var InlineValueContext2;
(e => {
  function a(t) {
    return {
      frameId: t.frameId,
      stoppedLocation: Range3.from(t.stoppedLocation)
    };
  }
  e.from = a;
  function n(t) {
    return new InlineValueContext(t.frameId, Range3.to(t.stoppedLocation));
  }
  e.to = n;
})(InlineValueContext2 || (InlineValueContext2 = {}));
var DocumentHighlight2;
(e => {
  function a(t) {
    return {
      range: Range3.from(t.range),
      kind: t.kind
    };
  }
  e.from = a;
  function n(t) {
    return new DocumentHighlight(Range3.to(t.range), t.kind);
  }
  e.to = n;
})(DocumentHighlight2 || (DocumentHighlight2 = {}));
var MultiDocumentHighlight2;
(e => {
  function a(t) {
    return {
      uri: t.uri,
      highlights: t.highlights.map(DocumentHighlight2.from)
    };
  }
  e.from = a;
  function n(t) {
    return new MultiDocumentHighlight(URI.revive(t.uri), t.highlights.map(DocumentHighlight2.to));
  }
  e.to = n;
})(MultiDocumentHighlight2 || (MultiDocumentHighlight2 = {}));
var CompletionTriggerKind3;
(e => {
  function a(n) {
    switch (n) {
      case CompletionTriggerKind.TriggerCharacter:
        return CompletionTriggerKind2.TriggerCharacter;
      case CompletionTriggerKind.TriggerForIncompleteCompletions:
        return CompletionTriggerKind2.TriggerForIncompleteCompletions;
      case CompletionTriggerKind.Invoke:
      default:
        return CompletionTriggerKind2.Invoke;
    }
  }
  e.to = a;
})(CompletionTriggerKind3 || (CompletionTriggerKind3 = {}));
var CompletionContext;
(e => {
  function a(n) {
    return {
      triggerKind: CompletionTriggerKind3.to(n.triggerKind),
      triggerCharacter: n.triggerCharacter
    };
  }
  e.to = a;
})(CompletionContext || (CompletionContext = {}));
var CompletionItemTag3;
(e => {
  function a(t) {
    switch (t) {
      case CompletionItemTag2.Deprecated:
        return CompletionItemTag.Deprecated;
    }
  }
  e.from = a;
  function n(t) {
    switch (t) {
      case CompletionItemTag.Deprecated:
        return CompletionItemTag2.Deprecated;
    }
  }
  e.to = n;
})(CompletionItemTag3 || (CompletionItemTag3 = {}));
var CompletionItemKind3;
(e => {
  const a = new Map([[CompletionItemKind2.Method, CompletionItemKind.Method], [CompletionItemKind2.Function, CompletionItemKind.Function], [CompletionItemKind2.Constructor, CompletionItemKind.Constructor], [CompletionItemKind2.Field, CompletionItemKind.Field], [CompletionItemKind2.Variable, CompletionItemKind.Variable], [CompletionItemKind2.Class, CompletionItemKind.Class], [CompletionItemKind2.Interface, CompletionItemKind.Interface], [CompletionItemKind2.Struct, CompletionItemKind.Struct], [CompletionItemKind2.Module, CompletionItemKind.Module], [CompletionItemKind2.Property, CompletionItemKind.Property], [CompletionItemKind2.Unit, CompletionItemKind.Unit], [CompletionItemKind2.Value, CompletionItemKind.Value], [CompletionItemKind2.Constant, CompletionItemKind.Constant], [CompletionItemKind2.Enum, CompletionItemKind.Enum], [CompletionItemKind2.EnumMember, CompletionItemKind.EnumMember], [CompletionItemKind2.Keyword, CompletionItemKind.Keyword], [CompletionItemKind2.Snippet, CompletionItemKind.Snippet], [CompletionItemKind2.Text, CompletionItemKind.Text], [CompletionItemKind2.Color, CompletionItemKind.Color], [CompletionItemKind2.File, CompletionItemKind.File], [CompletionItemKind2.Reference, CompletionItemKind.Reference], [CompletionItemKind2.Folder, CompletionItemKind.Folder], [CompletionItemKind2.Event, CompletionItemKind.Event], [CompletionItemKind2.Operator, CompletionItemKind.Operator], [CompletionItemKind2.TypeParameter, CompletionItemKind.TypeParameter], [CompletionItemKind2.Issue, CompletionItemKind.Issue], [CompletionItemKind2.User, CompletionItemKind.User]]);
  function n(r) {
    return a.get(r) ?? CompletionItemKind.Property;
  }
  e.from = n;
  const t = new Map([[CompletionItemKind.Method, CompletionItemKind2.Method], [CompletionItemKind.Function, CompletionItemKind2.Function], [CompletionItemKind.Constructor, CompletionItemKind2.Constructor], [CompletionItemKind.Field, CompletionItemKind2.Field], [CompletionItemKind.Variable, CompletionItemKind2.Variable], [CompletionItemKind.Class, CompletionItemKind2.Class], [CompletionItemKind.Interface, CompletionItemKind2.Interface], [CompletionItemKind.Struct, CompletionItemKind2.Struct], [CompletionItemKind.Module, CompletionItemKind2.Module], [CompletionItemKind.Property, CompletionItemKind2.Property], [CompletionItemKind.Unit, CompletionItemKind2.Unit], [CompletionItemKind.Value, CompletionItemKind2.Value], [CompletionItemKind.Constant, CompletionItemKind2.Constant], [CompletionItemKind.Enum, CompletionItemKind2.Enum], [CompletionItemKind.EnumMember, CompletionItemKind2.EnumMember], [CompletionItemKind.Keyword, CompletionItemKind2.Keyword], [CompletionItemKind.Snippet, CompletionItemKind2.Snippet], [CompletionItemKind.Text, CompletionItemKind2.Text], [CompletionItemKind.Color, CompletionItemKind2.Color], [CompletionItemKind.File, CompletionItemKind2.File], [CompletionItemKind.Reference, CompletionItemKind2.Reference], [CompletionItemKind.Folder, CompletionItemKind2.Folder], [CompletionItemKind.Event, CompletionItemKind2.Event], [CompletionItemKind.Operator, CompletionItemKind2.Operator], [CompletionItemKind.TypeParameter, CompletionItemKind2.TypeParameter], [CompletionItemKind.User, CompletionItemKind2.User], [CompletionItemKind.Issue, CompletionItemKind2.Issue]]);
  function s(r) {
    return t.get(r) ?? CompletionItemKind2.Property;
  }
  e.to = s;
})(CompletionItemKind3 || (CompletionItemKind3 = {}));
var CompletionItem2;
(e => {
  function a(n, t) {
    const s = new CompletionItem(n.label);
    return s.insertText = n.insertText, s.kind = CompletionItemKind3.to(n.kind), s.tags = n.tags?.map(CompletionItemTag3.to), s.detail = n.detail, s.documentation = isMarkdownString(n.documentation) ? MarkdownString3.to(n.documentation) : n.documentation, s.sortText = n.sortText, s.filterText = n.filterText, s.preselect = n.preselect, s.commitCharacters = n.commitCharacters, Range.isIRange(n.range) ? s.range = Range3.to(n.range) : typeof n.range == "object" && (s.range = {
      inserting: Range3.to(n.range.insert),
      replacing: Range3.to(n.range.replace)
    }), s.keepWhitespace = typeof n.insertTextRules > "u" ? !1 : !!(n.insertTextRules & CompletionItemInsertTextRule.KeepWhitespace), typeof n.insertTextRules < "u" && n.insertTextRules & CompletionItemInsertTextRule.InsertAsSnippet ? s.insertText = new SnippetString(n.insertText) : (s.insertText = n.insertText, s.textEdit = s.range instanceof Range2 ? new TextEdit(s.range, s.insertText) : void 0), n.additionalTextEdits && n.additionalTextEdits.length > 0 && (s.additionalTextEdits = n.additionalTextEdits.map(r => TextEdit2.to(r))), s.command = t && n.command ? t.fromInternal(n.command) : void 0, s;
  }
  e.to = a;
})(CompletionItem2 || (CompletionItem2 = {}));
var ParameterInformation2;
(e => {
  function a(t) {
    if (typeof t.label != "string" && !Array.isArray(t.label)) throw new TypeError("Invalid label");
    return {
      label: t.label,
      documentation: MarkdownString3.fromStrict(t.documentation)
    };
  }
  e.from = a;
  function n(t) {
    return {
      label: t.label,
      documentation: isMarkdownString(t.documentation) ? MarkdownString3.to(t.documentation) : t.documentation
    };
  }
  e.to = n;
})(ParameterInformation2 || (ParameterInformation2 = {}));
var SignatureInformation2;
(e => {
  function a(t) {
    return {
      label: t.label,
      documentation: MarkdownString3.fromStrict(t.documentation),
      parameters: Array.isArray(t.parameters) ? t.parameters.map(ParameterInformation2.from) : [],
      activeParameter: t.activeParameter
    };
  }
  e.from = a;
  function n(t) {
    return {
      label: t.label,
      documentation: isMarkdownString(t.documentation) ? MarkdownString3.to(t.documentation) : t.documentation,
      parameters: Array.isArray(t.parameters) ? t.parameters.map(ParameterInformation2.to) : [],
      activeParameter: t.activeParameter
    };
  }
  e.to = n;
})(SignatureInformation2 || (SignatureInformation2 = {}));
var SignatureHelp2;
(e => {
  function a(t) {
    return {
      activeSignature: t.activeSignature,
      activeParameter: t.activeParameter,
      signatures: Array.isArray(t.signatures) ? t.signatures.map(SignatureInformation2.from) : []
    };
  }
  e.from = a;
  function n(t) {
    return {
      activeSignature: t.activeSignature,
      activeParameter: t.activeParameter,
      signatures: Array.isArray(t.signatures) ? t.signatures.map(SignatureInformation2.to) : []
    };
  }
  e.to = n;
})(SignatureHelp2 || (SignatureHelp2 = {}));
var InlayHint2;
(e => {
  function a(n, t) {
    const s = new InlayHint(Position3.to(t.position), typeof t.label == "string" ? t.label : t.label.map(InlayHintLabelPart2.to.bind(void 0, n)), t.kind && InlayHintKind2.to(t.kind));
    return s.textEdits = t.textEdits && t.textEdits.map(TextEdit2.to), s.tooltip = isMarkdownString(t.tooltip) ? MarkdownString3.to(t.tooltip) : t.tooltip, s.paddingLeft = t.paddingLeft, s.paddingRight = t.paddingRight, s;
  }
  e.to = a;
})(InlayHint2 || (InlayHint2 = {}));
var InlayHintLabelPart2;
(e => {
  function a(n, t) {
    const s = new InlayHintLabelPart(t.label);
    return s.tooltip = isMarkdownString(t.tooltip) ? MarkdownString3.to(t.tooltip) : t.tooltip, Command.is(t.command) && (s.command = n.fromInternal(t.command)), t.location && (s.location = location.to(t.location)), s;
  }
  e.to = a;
})(InlayHintLabelPart2 || (InlayHintLabelPart2 = {}));
var InlayHintKind2;
(e => {
  function a(t) {
    return t;
  }
  e.from = a;
  function n(t) {
    return t;
  }
  e.to = n;
})(InlayHintKind2 || (InlayHintKind2 = {}));
var DocumentLink2;
(e => {
  function a(t) {
    return {
      range: Range3.from(t.range),
      url: t.target,
      tooltip: t.tooltip
    };
  }
  e.from = a;
  function n(t) {
    let s;
    if (t.url) try {
      s = typeof t.url == "string" ? URI.parse(t.url, !0) : URI.revive(t.url);
    } catch {}
    const r = new DocumentLink(Range3.to(t.range), s);
    return r.tooltip = t.tooltip, r;
  }
  e.to = n;
})(DocumentLink2 || (DocumentLink2 = {}));
var ColorPresentation2;
(e => {
  function a(t) {
    const s = new ColorPresentation(t.label);
    return t.textEdit && (s.textEdit = TextEdit2.to(t.textEdit)), t.additionalTextEdits && (s.additionalTextEdits = t.additionalTextEdits.map(r => TextEdit2.to(r))), s;
  }
  e.to = a;
  function n(t) {
    return {
      label: t.label,
      textEdit: t.textEdit ? TextEdit2.from(t.textEdit) : void 0,
      additionalTextEdits: t.additionalTextEdits ? t.additionalTextEdits.map(s => TextEdit2.from(s)) : void 0
    };
  }
  e.from = n;
})(ColorPresentation2 || (ColorPresentation2 = {}));
var Color2;
(e => {
  function a(t) {
    return new Color(t[0], t[1], t[2], t[3]);
  }
  e.to = a;
  function n(t) {
    return [t.red, t.green, t.blue, t.alpha];
  }
  e.from = n;
})(Color2 || (Color2 = {}));
var SelectionRange2;
(e => {
  function a(t) {
    return {
      range: Range3.from(t.range)
    };
  }
  e.from = a;
  function n(t) {
    return new SelectionRange(Range3.to(t.range));
  }
  e.to = n;
})(SelectionRange2 || (SelectionRange2 = {}));
var TextDocumentSaveReason2;
(e => {
  function a(n) {
    switch (n) {
      case 2:
        return TextDocumentSaveReason.AfterDelay;
      case 1:
        return TextDocumentSaveReason.Manual;
      case 3:
      case 4:
        return TextDocumentSaveReason.FocusOut;
    }
  }
  e.to = a;
})(TextDocumentSaveReason2 || (TextDocumentSaveReason2 = {}));
var TextEditorLineNumbersStyle2;
(e => {
  function a(t) {
    switch (t) {
      case TextEditorLineNumbersStyle.Off:
        return 0;
      case TextEditorLineNumbersStyle.Relative:
        return 2;
      case TextEditorLineNumbersStyle.Interval:
        return 3;
      case TextEditorLineNumbersStyle.On:
      default:
        return 1;
    }
  }
  e.from = a;
  function n(t) {
    switch (t) {
      case 0:
        return TextEditorLineNumbersStyle.Off;
      case 2:
        return TextEditorLineNumbersStyle.Relative;
      case 3:
        return TextEditorLineNumbersStyle.Interval;
      case 1:
      default:
        return TextEditorLineNumbersStyle.On;
    }
  }
  e.to = n;
})(TextEditorLineNumbersStyle2 || (TextEditorLineNumbersStyle2 = {}));
var EndOfLine2;
(e => {
  function a(t) {
    if (t === EndOfLine.CRLF) return 1;
    if (t === EndOfLine.LF) return 0;
  }
  e.from = a;
  function n(t) {
    if (t === 1) return EndOfLine.CRLF;
    if (t === 0) return EndOfLine.LF;
  }
  e.to = n;
})(EndOfLine2 || (EndOfLine2 = {}));
var ProgressLocation2;
(e => {
  function a(n) {
    if (typeof n == "object") return n.viewId;
    switch (n) {
      case ProgressLocation.SourceControl:
        return 3;
      case ProgressLocation.Window:
        return 10;
      case ProgressLocation.Notification:
        return 15;
    }
    throw new Error("Unknown 'ProgressLocation'");
  }
  e.from = a;
})(ProgressLocation2 || (ProgressLocation2 = {}));
var FoldingRange2;
(e => {
  function a(t) {
    const s = {
      start: t.start + 1,
      end: t.end + 1
    };
    return t.kind && (s.kind = FoldingRangeKind3.from(t.kind)), s;
  }
  e.from = a;
  function n(t) {
    const s = {
      start: t.start - 1,
      end: t.end - 1
    };
    return t.kind && (s.kind = FoldingRangeKind3.to(t.kind)), s;
  }
  e.to = n;
})(FoldingRange2 || (FoldingRange2 = {}));
var FoldingRangeKind3;
(e => {
  function a(t) {
    if (t) switch (t) {
      case FoldingRangeKind2.Comment:
        return FoldingRangeKind.Comment;
      case FoldingRangeKind2.Imports:
        return FoldingRangeKind.Imports;
      case FoldingRangeKind2.Region:
        return FoldingRangeKind.Region;
    }
  }
  e.from = a;
  function n(t) {
    if (t) switch (t.value) {
      case FoldingRangeKind.Comment.value:
        return FoldingRangeKind2.Comment;
      case FoldingRangeKind.Imports.value:
        return FoldingRangeKind2.Imports;
      case FoldingRangeKind.Region.value:
        return FoldingRangeKind2.Region;
    }
  }
  e.to = n;
})(FoldingRangeKind3 || (FoldingRangeKind3 = {}));
var TextEditorOpenOptions;
(e => {
  function a(n) {
    if (n) return {
      pinned: typeof n.preview == "boolean" ? !n.preview : void 0,
      inactive: n.background,
      preserveFocus: n.preserveFocus,
      selection: typeof n.selection == "object" ? Range3.from(n.selection) : void 0,
      override: typeof n.override == "boolean" ? DEFAULT_EDITOR_ASSOCIATION.id : void 0
    };
  }
  e.from = a;
})(TextEditorOpenOptions || (TextEditorOpenOptions = {}));
var GlobPattern;
(e => {
  function a(r) {
    return r instanceof RelativePattern ? r.toJSON() : typeof r == "string" ? r : n(r) || t(r) ? new RelativePattern(r.baseUri ?? r.base, r.pattern).toJSON() : r;
  }
  e.from = a;
  function n(r) {
    const o = r;
    return o ? URI.isUri(o.baseUri) && typeof o.pattern == "string" : !1;
  }
  function t(r) {
    const o = r;
    return o ? typeof o.base == "string" && typeof o.pattern == "string" : !1;
  }
  function s(r) {
    return typeof r == "string" ? r : new RelativePattern(URI.revive(r.baseUri), r.pattern);
  }
  e.to = s;
})(GlobPattern || (GlobPattern = {}));
var LanguageSelector;
(e => {
  function a(n) {
    if (n) {
      if (Array.isArray(n)) return n.map(a);
      if (typeof n == "string") return n;
      {
        const t = n;
        return {
          language: t.language,
          scheme: t.scheme,
          pattern: GlobPattern.from(t.pattern) ?? void 0,
          exclusive: t.exclusive,
          notebookType: t.notebookType
        };
      }
    } else return;
  }
  e.from = a;
})(LanguageSelector || (LanguageSelector = {}));
var NotebookRange2;
(e => {
  function a(t) {
    return {
      start: t.start,
      end: t.end
    };
  }
  e.from = a;
  function n(t) {
    return new NotebookRange(t.start, t.end);
  }
  e.to = n;
})(NotebookRange2 || (NotebookRange2 = {}));
var NotebookCellExecutionSummary;
(e => {
  function a(t) {
    return {
      timing: typeof t.runStartTime == "number" && typeof t.runEndTime == "number" ? {
        startTime: t.runStartTime,
        endTime: t.runEndTime
      } : void 0,
      executionOrder: t.executionOrder,
      success: t.lastRunSuccess
    };
  }
  e.to = a;
  function n(t) {
    return {
      lastRunSuccess: t.success,
      runStartTime: t.timing?.startTime,
      runEndTime: t.timing?.endTime,
      executionOrder: t.executionOrder
    };
  }
  e.from = n;
})(NotebookCellExecutionSummary || (NotebookCellExecutionSummary = {}));
var NotebookCellExecutionState3;
(e => {
  function a(n) {
    if (n === NotebookCellExecutionState.Unconfirmed) return NotebookCellExecutionState2.Pending;
    if (n === NotebookCellExecutionState.Pending) return;
    if (n === NotebookCellExecutionState.Executing) return NotebookCellExecutionState2.Executing;
    throw new Error(`Unknown state: ${n}`);
  }
  e.to = a;
})(NotebookCellExecutionState3 || (NotebookCellExecutionState3 = {}));
var NotebookCellKind2;
(e => {
  function a(t) {
    switch (t) {
      case NotebookCellKind.Markup:
        return CellKind.Markup;
      case NotebookCellKind.Code:
      default:
        return CellKind.Code;
    }
  }
  e.from = a;
  function n(t) {
    switch (t) {
      case CellKind.Markup:
        return NotebookCellKind.Markup;
      case CellKind.Code:
      default:
        return NotebookCellKind.Code;
    }
  }
  e.to = n;
})(NotebookCellKind2 || (NotebookCellKind2 = {}));
var NotebookData2;
(e => {
  function a(t) {
    const s = {
      metadata: t.metadata ?? Object.create(null),
      cells: []
    };
    for (const r of t.cells) NotebookCellData.validate(r), s.cells.push(NotebookCellData2.from(r));
    return s;
  }
  e.from = a;
  function n(t) {
    const s = new NotebookData(t.cells.map(NotebookCellData2.to));
    return isEmptyObject(t.metadata) || (s.metadata = t.metadata), s;
  }
  e.to = n;
})(NotebookData2 || (NotebookData2 = {}));
var NotebookCellData2;
(e => {
  function a(t) {
    return {
      cellKind: NotebookCellKind2.from(t.kind),
      language: t.languageId,
      mime: t.mime,
      source: t.value,
      metadata: t.metadata,
      internalMetadata: NotebookCellExecutionSummary.from(t.executionSummary ?? {}),
      outputs: t.outputs ? t.outputs.map(NotebookCellOutput2.from) : []
    };
  }
  e.from = a;
  function n(t) {
    return new NotebookCellData(NotebookCellKind2.to(t.cellKind), t.source, t.language, t.mime, t.outputs ? t.outputs.map(NotebookCellOutput2.to) : void 0, t.metadata, t.internalMetadata ? NotebookCellExecutionSummary.to(t.internalMetadata) : void 0);
  }
  e.to = n;
})(NotebookCellData2 || (NotebookCellData2 = {}));
var NotebookCellOutputItem2;
(e => {
  function a(t) {
    return {
      mime: t.mime,
      valueBytes: VSBuffer.wrap(t.data)
    };
  }
  e.from = a;
  function n(t) {
    return new NotebookCellOutputItem(t.valueBytes.buffer, t.mime);
  }
  e.to = n;
})(NotebookCellOutputItem2 || (NotebookCellOutputItem2 = {}));
var NotebookCellOutput2;
(e => {
  function a(t) {
    return {
      outputId: t.id,
      items: t.items.map(NotebookCellOutputItem2.from),
      metadata: t.metadata
    };
  }
  e.from = a;
  function n(t) {
    const s = t.items.map(NotebookCellOutputItem2.to);
    return new NotebookCellOutput(s, t.outputId, t.metadata);
  }
  e.to = n;
})(NotebookCellOutput2 || (NotebookCellOutput2 = {}));
var NotebookExclusiveDocumentPattern;
(e => {
  function a(s) {
    return t(s) ? {
      include: GlobPattern.from(s.include) ?? void 0,
      exclude: GlobPattern.from(s.exclude) ?? void 0
    } : GlobPattern.from(s) ?? void 0;
  }
  e.from = a;
  function n(s) {
    return t(s) ? {
      include: GlobPattern.to(s.include),
      exclude: GlobPattern.to(s.exclude)
    } : GlobPattern.to(s);
  }
  e.to = n;
  function t(s) {
    const r = s;
    return r ? !isUndefinedOrNull(r.include) && !isUndefinedOrNull(r.exclude) : !1;
  }
})(NotebookExclusiveDocumentPattern || (NotebookExclusiveDocumentPattern = {}));
var NotebookStatusBarItem;