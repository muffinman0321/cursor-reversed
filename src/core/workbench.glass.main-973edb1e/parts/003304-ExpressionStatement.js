(t => {
  function e(i) {
    const {
        selectionStartLineNumber: r,
        selectionStartColumn: s,
        positionLineNumber: o,
        positionColumn: a
      } = i,
      l = new zA(r - 1, s - 1),
      c = new zA(o - 1, a - 1);
    return new yzs(l, c);
  }
  t.to = e;
  function n(i) {
    const {
      anchor: r,
      active: s
    } = i;
    return {
      selectionStartLineNumber: r.line + 1,
      selectionStartColumn: r.character + 1,
      positionLineNumber: s.line + 1,
      positionColumn: s.character + 1
    };
  }
  t.from = n;
})(pgb || (pgb = {}));
var jb;
(t => {
  function e(i) {
    if (!i) return;
    const {
      start: r,
      end: s
    } = i;
    return {
      startLineNumber: r.line + 1,
      startColumn: r.character + 1,
      endLineNumber: s.line + 1,
      endColumn: s.character + 1
    };
  }
  t.from = e;
  function n(i) {
    if (!i) return;
    const {
      startLineNumber: r,
      startColumn: s,
      endLineNumber: o,
      endColumn: a
    } = i;
    return new PL(r - 1, s - 1, o - 1, a - 1);
  }
  t.to = n;
})(jb || (jb = {}));
var T7c;
(t => {
  function e(i) {
    return {
      uri: i.uri,
      range: jb.from(i.range)
    };
  }
  t.from = e;
  function n(i) {
    return new o3t(st.revive(i.uri), jb.to(i.range));
  }
  t.to = n;
})(T7c || (T7c = {}));
var mgb;
(t => {
  function e(n) {
    switch (n) {
      case Vvn.Comment:
        return Yqi.Comment;
      case Vvn.Other:
        return Yqi.Other;
      case Vvn.RegEx:
        return Yqi.RegEx;
      case Vvn.String:
        return Yqi.String;
    }
  }
  t.to = e;
})(mgb || (mgb = {}));
var lUn;
(t => {
  function e(i) {
    return new zA(i.lineNumber - 1, i.column - 1);
  }
  t.to = e;
  function n(i) {
    return {
      lineNumber: i.line + 1,
      column: i.character + 1
    };
  }
  t.from = n;
})(lUn || (lUn = {}));
var fgb;
(t => {
  function e(r, s, o) {
    return xm(Tte(r).map(a => n(a, s, o)));
  }
  t.from = e;
  function n(r, s, o) {
    if (typeof r == "string") return {
      $serialized: !0,
      language: r,
      isBuiltin: o?.isBuiltin
    };
    if (r) return {
      $serialized: !0,
      language: r.language,
      scheme: i(r.scheme, s),
      pattern: sQe.from(r.pattern) ?? void 0,
      exclusive: r.exclusive,
      notebookType: r.notebookType,
      isBuiltin: o?.isBuiltin
    };
  }
  function i(r, s) {
    return s && typeof r == "string" ? s.transformOutgoingScheme(r) : r;
  }
})(fgb || (fgb = {}));
var vVs;
(t => {
  function e(i) {
    switch (i) {
      case $qi.Unnecessary:
        return 1;
      case $qi.Deprecated:
        return 2;
    }
  }
  t.from = e;
  function n(i) {
    switch (i) {
      case 1:
        return $qi.Unnecessary;
      case 2:
        return $qi.Deprecated;
      default:
        return;
    }
  }
  t.to = n;
})(vVs || (vVs = {}));
var ggb;
(t => {
  function e(i) {
    let r;
    return i.code && (Zo(i.code) || ZR(i.code) ? r = String(i.code) : r = {
      value: String(i.code.value),
      target: i.code.target
    }), {
      ...jb.from(i.range),
      message: i.message,
      source: i.source,
      code: r,
      severity: bVs.from(i.severity),
      relatedInformation: i.relatedInformation && i.relatedInformation.map(_Vs.from),
      tags: Array.isArray(i.tags) ? xm(i.tags.map(vVs.from)) : void 0
    };
  }
  t.from = e;
  function n(i) {
    const r = new K9c(jb.to(i), i.message, bVs.to(i.severity));
    return r.source = i.source, r.code = Zo(i.code) ? i.code : i.code?.value, r.relatedInformation = i.relatedInformation && i.relatedInformation.map(_Vs.to), r.tags = i.tags && xm(i.tags.map(vVs.to)), r;
  }
  t.to = n;
})(ggb || (ggb = {}));
var _Vs;
(t => {
  function e(i) {
    return {
      ...jb.from(i.location.range),
      message: i.message,
      resource: i.location.uri
    };
  }
  t.from = e;
  function n(i) {
    return new kzs(new o3t(i.resource, jb.to(i)), i.message);
  }
  t.to = n;
})(_Vs || (_Vs = {}));
var bVs;
(t => {
  function e(i) {
    switch (i) {
      case _8e.Error:
        return Qu.Error;
      case _8e.Warning:
        return Qu.Warning;
      case _8e.Information:
        return Qu.Info;
      case _8e.Hint:
        return Qu.Hint;
    }
    return Qu.Error;
  }
  t.from = e;
  function n(i) {
    switch (i) {
      case Qu.Info:
        return _8e.Information;
      case Qu.Warning:
        return _8e.Warning;
      case Qu.Error:
        return _8e.Error;
      case Qu.Hint:
        return _8e.Hint;
      default:
        return _8e.Error;
    }
  }
  t.to = n;
})(bVs || (bVs = {}));
var vgb;
(t => {
  function e(i) {
    return typeof i == "number" && i >= oBc.One ? i - 1 : i === oBc.Beside ? _2 : hB;
  }
  t.from = e;
  function n(i) {
    if (typeof i == "number" && i >= 0) return i + 1;
    throw new Error("invalid 'EditorGroupColumn'");
  }
  t.to = n;
})(vgb || (vgb = {}));
var tue;
(t => {
  function e(a) {
    return a.map(t.from);
  }
  t.fromMany = e;
  function n(a) {
    return a && typeof a == "object" && typeof a.language == "string" && typeof a.value == "string";
  }
  function i(a) {
    let l;
    if (n(a)) {
      const {
        language: d,
        value: h
      } = a;
      l = {
        value: "```" + d + `
` + h + "\n```\n"
      };
    } else J8n.isMarkdownString(a) ? l = {
      value: a.value,
      isTrusted: a.isTrusted,
      supportThemeIcons: a.supportThemeIcons,
      supportHtml: a.supportHtml,
      baseUri: a.baseUri
    } : typeof a == "string" ? l = {
      value: a
    } : l = {
      value: ""
    };
    const c = Object.create(null);
    l.uris = c;
    const u = ({
      href: d
    }) => {
      try {
        let h = st.parse(d, !0);
        h = h.with({
          query: r(h.query, c)
        }), c[d] = h;
      } catch {}
      return "";
    };
    return wD.walkTokens(wD.lexer(l.value), d => {
      d.type === "link" ? u({
        href: d.href
      }) : d.type === "image" && typeof d.href == "string" && u(vlh(d.href));
    }), l;
  }
  t.from = i;
  function r(a, l) {
    if (!a) return a;
    let c;
    try {
      c = _bt(a);
    } catch {}
    if (!c) return a;
    let u = !1;
    return c = Wxr(c, d => {
      if (st.isUri(d)) {
        const h = `__uri_${Math.random().toString(16).slice(2, 8)}`;
        return l[h] = d, u = !0, h;
      } else return;
    }), u ? JSON.stringify(c) : a;
  }
  function s(a) {
    const l = new J8n(a.value, a.supportThemeIcons);
    return l.isTrusted = a.isTrusted, l.supportHtml = a.supportHtml, l.baseUri = a.baseUri ? st.from(a.baseUri) : void 0, l;
  }
  t.to = s;
  function o(a) {
    if (a) return typeof a == "string" ? a : t.from(a);
  }
  t.fromStrict = o;
})(tue || (tue = {}));
function E7c(t) {
  return typeof t > "u" ? t : typeof t == "string" ? st.file(t) : t;
}
var cUn;
(t => {
  function e(n) {
    return typeof n > "u" ? n : {
      contentText: n.contentText,
      contentIconPath: n.contentIconPath ? E7c(n.contentIconPath) : void 0,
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
  t.from = e;
})(cUn || (cUn = {}));
var yVs;
(t => {
  function e(n) {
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
      gutterIconPath: n.gutterIconPath ? E7c(n.gutterIconPath) : void 0,
      gutterIconSize: n.gutterIconSize,
      overviewRulerColor: n.overviewRulerColor,
      before: n.before ? cUn.from(n.before) : void 0,
      after: n.after ? cUn.from(n.after) : void 0
    };
  }
  t.from = e;
})(yVs || (yVs = {}));
var I7c;
(t => {
  function e(n) {
    if (typeof n > "u") return n;
    switch (n) {
      case Gqi.OpenOpen:
        return 0;
      case Gqi.ClosedClosed:
        return 1;
      case Gqi.OpenClosed:
        return 2;
      case Gqi.ClosedOpen:
        return 3;
    }
  }
  t.from = e;
})(I7c || (I7c = {}));
var _gb;
(t => {
  function e(n) {
    return {
      isWholeLine: n.isWholeLine,
      rangeBehavior: n.rangeBehavior ? I7c.from(n.rangeBehavior) : void 0,
      overviewRulerLane: n.overviewRulerLane,
      light: n.light ? yVs.from(n.light) : void 0,
      dark: n.dark ? yVs.from(n.dark) : void 0,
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
      gutterIconPath: n.gutterIconPath ? E7c(n.gutterIconPath) : void 0,
      gutterIconSize: n.gutterIconSize,
      overviewRulerColor: n.overviewRulerColor,
      before: n.before ? cUn.from(n.before) : void 0,
      after: n.after ? cUn.from(n.after) : void 0
    };
  }
  t.from = e;
})(_gb || (_gb = {}));
var Apt;
(t => {
  function e(i) {
    return {
      text: i.newText,
      eol: i.newEol && TVs.from(i.newEol),
      range: jb.from(i.range)
    };
  }
  t.from = e;
  function n(i) {
    const r = new v8e(jb.to(i.range), i.text);
    return r.newEol = typeof i.eol > "u" ? void 0 : TVs.to(i.eol), r;
  }
  t.to = n;
})(Apt || (Apt = {}));
var bgb;
(t => {
  function e(i, r) {
    const s = {
      edits: []
    };
    if (i instanceof Szs) {
      const o = new lZ();
      for (const a of i._allEntries()) a._type === $rn.File && st.isUri(a.to) && a.from === void 0 && o.add(a.to);
      for (const a of i._allEntries()) if (a._type === $rn.File) {
        let l;
        a.options?.contents && (ArrayBuffer.isView(a.options.contents) ? l = {
          type: "base64",
          value: e2(Ar.wrap(a.options.contents))
        } : l = {
          type: "dataTransferItem",
          id: a.options.contents._itemId
        }), s.edits.push({
          oldResource: a.from,
          newResource: a.to,
          options: {
            ...a.options,
            contents: l
          },
          metadata: a.metadata
        });
      } else a._type === $rn.Text ? s.edits.push({
        resource: a.uri,
        textEdit: Apt.from(a.edit),
        versionId: o.has(a.uri) ? void 0 : r?.getTextDocumentVersion(a.uri),
        metadata: a.metadata
      }) : a._type === $rn.Snippet ? s.edits.push({
        resource: a.uri,
        textEdit: {
          range: jb.from(a.range),
          text: a.edit.value,
          insertAsSnippet: !0,
          keepWhitespace: a.keepWhitespace
        },
        versionId: o.has(a.uri) ? void 0 : r?.getTextDocumentVersion(a.uri),
        metadata: a.metadata
      }) : a._type === $rn.Cell ? s.edits.push({
        metadata: a.metadata,
        resource: a.uri,
        cellEdit: a.edit,
        notebookVersionId: r?.getNotebookDocumentVersion(a.uri)
      }) : a._type === $rn.CellReplace && s.edits.push({
        metadata: a.metadata,
        resource: a.uri,
        notebookVersionId: r?.getNotebookDocumentVersion(a.uri),
        cellEdit: {
          editType: Ors.Replace,
          index: a.index,
          count: a.count,
          cells: a.cells.map(dUn.from)
        }
      });
    }
    return s;
  }
  t.from = e;
  function n(i) {
    const r = new Szs(),
      s = new od();
    for (const o of i.edits) if (o.textEdit) {
      const a = o,
        l = st.revive(a.resource),
        c = jb.to(a.textEdit.range),
        u = a.textEdit.text,
        d = a.textEdit.insertAsSnippet;
      let h;
      d ? h = Smb.replace(c, new eQe(u)) : h = v8e.replace(c, u);
      const p = s.get(l);
      p ? p.push(h) : s.set(l, [h]);
    } else r.renameFile(st.revive(o.oldResource), st.revive(o.newResource), o.options);
    for (const [o, a] of s) r.set(o, a);
    return r;
  }
  t.to = n;
})(bgb || (bgb = {}));
var rQe;
(t => {
  const e = Object.create(null);
  e[ML.File] = YN.File, e[ML.Module] = YN.Module, e[ML.Namespace] = YN.Namespace, e[ML.Package] = YN.Package, e[ML.Class] = YN.Class, e[ML.Method] = YN.Method, e[ML.Property] = YN.Property, e[ML.Field] = YN.Field, e[ML.Constructor] = YN.Constructor, e[ML.Enum] = YN.Enum, e[ML.Interface] = YN.Interface, e[ML.Function] = YN.Function, e[ML.Variable] = YN.Variable, e[ML.Constant] = YN.Constant, e[ML.String] = YN.String, e[ML.Number] = YN.Number, e[ML.Boolean] = YN.Boolean, e[ML.Array] = YN.Array, e[ML.Object] = YN.Object, e[ML.Key] = YN.Key, e[ML.Null] = YN.Null, e[ML.EnumMember] = YN.EnumMember, e[ML.Struct] = YN.Struct, e[ML.Event] = YN.Event, e[ML.Operator] = YN.Operator, e[ML.TypeParameter] = YN.TypeParameter;
  function n(r) {
    return typeof e[r] == "number" ? e[r] : YN.Property;
  }
  t.from = n;
  function i(r) {
    for (const s in e) if (e[s] === r) return Number(s);
    return ML.Property;
  }
  t.to = i;
})(rQe || (rQe = {}));
var h3t;
(t => {
  function e(i) {
    switch (i) {
      case J9c.Deprecated:
        return yAr.Deprecated;
    }
  }
  t.from = e;
  function n(i) {
    switch (i) {
      case yAr.Deprecated:
        return J9c.Deprecated;
    }
  }
  t.to = n;
})(h3t || (h3t = {}));
var ygb;
(t => {
  function e(i) {
    return {
      name: i.name,
      kind: rQe.from(i.kind),
      tags: i.tags && i.tags.map(h3t.from),
      containerName: i.containerName,
      location: uUn.from(i.location)
    };
  }
  t.from = e;
  function n(i) {
    const r = new wzs(i.name, rQe.to(i.kind), i.containerName, uUn.to(i.location));
    return r.tags = i.tags && i.tags.map(h3t.to), r;
  }
  t.to = n;
})(ygb || (ygb = {}));
var Sgb;
(t => {
  function e(i) {
    const r = {
      name: i.name || "!!MISSING: name!!",
      detail: i.detail,
      range: jb.from(i.range),
      selectionRange: jb.from(i.selectionRange),
      kind: rQe.from(i.kind),
      tags: i.tags?.map(h3t.from) ?? []
    };
    return i.children && (r.children = i.children.map(e)), r;
  }
  t.from = e;
  function n(i) {
    const r = new Hqi(i.name, i.detail, rQe.to(i.kind), jb.to(i.range), jb.to(i.selectionRange));
    return TC(i.tags) && (r.tags = i.tags.map(h3t.to)), i.children && (r.children = i.children.map(n)), r;
  }
  t.to = n;
})(Sgb || (Sgb = {}));
var SVs;
(t => {
  function e(i) {
    const r = new mSE(rQe.to(i.kind), i.name, i.detail || "", st.revive(i.uri), jb.to(i.range), jb.to(i.selectionRange));
    return r._sessionId = i._sessionId, r._itemId = i._itemId, r;
  }
  t.to = e;
  function n(i, r, s) {
    if (r = r ?? i._sessionId, s = s ?? i._itemId, r === void 0 || s === void 0) throw new Error("invalid item");
    return {
      _sessionId: r,
      _itemId: s,
      name: i.name,
      detail: i.detail,
      kind: rQe.from(i.kind),
      uri: i.uri,
      range: jb.from(i.range),
      selectionRange: jb.from(i.selectionRange),
      tags: i.tags?.map(h3t.from)
    };
  }
  t.from = n;
})(SVs || (SVs = {}));
var kgb;
(t => {
  function e(n) {
    return new fSE(SVs.to(n.from), n.fromRanges.map(i => jb.to(i)));
  }
  t.to = e;
})(kgb || (kgb = {}));
var wgb;
(t => {
  function e(n) {
    return new gSE(SVs.to(n.to), n.fromRanges.map(i => jb.to(i)));
  }
  t.to = e;
})(wgb || (wgb = {}));
var uUn;
(t => {
  function e(i) {
    return {
      range: i.range && jb.from(i.range),
      uri: i.uri
    };
  }
  t.from = e;
  function n(i) {
    return new o3t(st.revive(i.uri), jb.to(i.range));
  }
  t.to = n;
})(uUn || (uUn = {}));
var Cgb;
(t => {
  function e(i) {
    const r = i,
      s = i;
    return {
      originSelectionRange: r.originSelectionRange ? jb.from(r.originSelectionRange) : void 0,
      uri: r.targetUri ? r.targetUri : s.uri,
      range: jb.from(r.targetRange ? r.targetRange : s.range),
      targetSelectionRange: r.targetSelectionRange ? jb.from(r.targetSelectionRange) : void 0
    };
  }
  t.from = e;
  function n(i) {
    return {
      targetUri: st.revive(i.uri),
      targetRange: jb.to(i.range),
      targetSelectionRange: i.targetSelectionRange ? jb.to(i.targetSelectionRange) : void 0,
      originSelectionRange: i.originSelectionRange ? jb.to(i.originSelectionRange) : void 0
    };
  }
  t.to = n;
})(Cgb || (Cgb = {}));
var Tgb;
(t => {
  function e(i) {
    return {
      range: jb.from(i.range),
      contents: tue.fromMany(i.contents),
      canIncreaseVerbosity: i.canIncreaseVerbosity,
      canDecreaseVerbosity: i.canDecreaseVerbosity
    };
  }
  t.from = e;
  function n(i) {
    const r = i.contents.map(tue.to),
      s = jb.to(i.range),
      o = i.canIncreaseVerbosity,
      a = i.canDecreaseVerbosity;
    return new X9c(r, s, o, a);
  }
  t.to = n;
})(Tgb || (Tgb = {}));
var Egb;
(t => {
  function e(i) {
    return {
      range: jb.from(i.range),
      expression: i.expression
    };
  }
  t.from = e;
  function n(i) {
    return new vBc(jb.to(i.range), i.expression);
  }
  t.to = n;
})(Egb || (Egb = {}));
var Igb;
(t => {
  function e(i) {
    if (i instanceof _Bc) return {
      type: "text",
      range: jb.from(i.range),
      text: i.text
    };
    if (i instanceof bBc) return {
      type: "variable",
      range: jb.from(i.range),
      variableName: i.variableName,
      caseSensitiveLookup: i.caseSensitiveLookup
    };
    if (i instanceof yBc) return {
      type: "expression",
      range: jb.from(i.range),
      expression: i.expression
    };
    throw new Error("Unknown 'InlineValue' type");
  }
  t.from = e;
  function n(i) {
    switch (i.type) {
      case "text":
        return {
          range: jb.to(i.range),
          text: i.text
        };
      case "variable":
        return {
          range: jb.to(i.range),
          variableName: i.variableName,
          caseSensitiveLookup: i.caseSensitiveLookup
        };
      case "expression":
        return {
          range: jb.to(i.range),
          expression: i.expression
        };
    }
  }
  t.to = n;
})(Igb || (Igb = {}));
var xgb;
(t => {
  function e(i) {
    return {
      frameId: i.frameId,
      stoppedLocation: jb.from(i.stoppedLocation)
    };
  }
  t.from = e;
  function n(i) {
    return new SBc(i.frameId, jb.to(i.stoppedLocation));
  }
  t.to = n;
})(xgb || (xgb = {}));
var kVs;
(t => {
  function e(i) {
    return {
      range: jb.from(i.range),
      kind: i.kind
    };
  }
  t.from = e;
  function n(i) {
    return new Q9c(jb.to(i.range), i.kind);
  }
  t.to = n;
})(kVs || (kVs = {}));
var Agb;
(t => {
  function e(i) {
    return {
      uri: i.uri,
      highlights: i.highlights.map(kVs.from)
    };
  }
  t.from = e;
  function n(i) {
    return new Z9c(st.revive(i.uri), i.highlights.map(kVs.to));
  }
  t.to = n;
})(Agb || (Agb = {}));
var x7c;
(t => {
  function e(n) {
    switch (n) {
      case g1t.TriggerCharacter:
        return Czs.TriggerCharacter;
      case g1t.TriggerForIncompleteCompletions:
        return Czs.TriggerForIncompleteCompletions;
      case g1t.Invoke:
      default:
        return Czs.Invoke;
    }
  }
  t.to = e;
})(x7c || (x7c = {}));
var Rgb;
(t => {
  function e(n) {
    return {
      triggerKind: x7c.to(n.triggerKind),
      triggerCharacter: n.triggerCharacter
    };
  }
  t.to = e;
})(Rgb || (Rgb = {}));
var A7c;
(t => {
  function e(i) {
    switch (i) {
      case rBc.Deprecated:
        return mli.Deprecated;
    }
  }
  t.from = e;
  function n(i) {
    switch (i) {
      case mli.Deprecated:
        return rBc.Deprecated;
    }
  }
  t.to = n;
})(A7c || (A7c = {}));
var R7c;
(t => {
  const e = new Map([[Gy.Method, K_.Method], [Gy.Function, K_.Function], [Gy.Constructor, K_.Constructor], [Gy.Field, K_.Field], [Gy.Variable, K_.Variable], [Gy.Class, K_.Class], [Gy.Interface, K_.Interface], [Gy.Struct, K_.Struct], [Gy.Module, K_.Module], [Gy.Property, K_.Property], [Gy.Unit, K_.Unit], [Gy.Value, K_.Value], [Gy.Constant, K_.Constant], [Gy.Enum, K_.Enum], [Gy.EnumMember, K_.EnumMember], [Gy.Keyword, K_.Keyword], [Gy.Snippet, K_.Snippet], [Gy.Text, K_.Text], [Gy.Color, K_.Color], [Gy.File, K_.File], [Gy.Reference, K_.Reference], [Gy.Folder, K_.Folder], [Gy.Event, K_.Event], [Gy.Operator, K_.Operator], [Gy.TypeParameter, K_.TypeParameter], [Gy.Issue, K_.Issue], [Gy.User, K_.User]]);
  function n(s) {
    return e.get(s) ?? K_.Property;
  }
  t.from = n;
  const i = new Map([[K_.Method, Gy.Method], [K_.Function, Gy.Function], [K_.Constructor, Gy.Constructor], [K_.Field, Gy.Field], [K_.Variable, Gy.Variable], [K_.Class, Gy.Class], [K_.Interface, Gy.Interface], [K_.Struct, Gy.Struct], [K_.Module, Gy.Module], [K_.Property, Gy.Property], [K_.Unit, Gy.Unit], [K_.Value, Gy.Value], [K_.Constant, Gy.Constant], [K_.Enum, Gy.Enum], [K_.EnumMember, Gy.EnumMember], [K_.Keyword, Gy.Keyword], [K_.Snippet, Gy.Snippet], [K_.Text, Gy.Text], [K_.Color, Gy.Color], [K_.File, Gy.File], [K_.Reference, Gy.Reference], [K_.Folder, Gy.Folder], [K_.Event, Gy.Event], [K_.Operator, Gy.Operator], [K_.TypeParameter, Gy.TypeParameter], [K_.User, Gy.User], [K_.Issue, Gy.Issue]]);
  function r(s) {
    return i.get(s) ?? Gy.Property;
  }
  t.to = r;
})(R7c || (R7c = {}));
var Pgb;
(t => {
  function e(n, i) {
    const r = new sBc(n.label);
    return r.insertText = n.insertText, r.kind = R7c.to(n.kind), r.tags = n.tags?.map(A7c.to), r.detail = n.detail, r.documentation = cO(n.documentation) ? tue.to(n.documentation) : n.documentation, r.sortText = n.sortText, r.filterText = n.filterText, r.preselect = n.preselect, r.commitCharacters = n.commitCharacters, zt.isIRange(n.range) ? r.range = jb.to(n.range) : typeof n.range == "object" && (r.range = {
      inserting: jb.to(n.range.insert),
      replacing: jb.to(n.range.replace)
    }), r.keepWhitespace = typeof n.insertTextRules > "u" ? !1 : !!(n.insertTextRules & fli.KeepWhitespace), typeof n.insertTextRules < "u" && n.insertTextRules & fli.InsertAsSnippet ? r.insertText = new eQe(n.insertText) : (r.insertText = n.insertText, r.textEdit = r.range instanceof PL ? new v8e(r.range, r.insertText) : void 0), n.additionalTextEdits && n.additionalTextEdits.length > 0 && (r.additionalTextEdits = n.additionalTextEdits.map(s => Apt.to(s))), r.command = i && n.command ? i.fromInternal(n.command) : void 0, r;
  }
  t.to = e;
})(Pgb || (Pgb = {}));
var wVs;
(t => {
  function e(i) {
    if (typeof i.label != "string" && !Array.isArray(i.label)) throw new TypeError("Invalid label");
    return {
      label: i.label,
      documentation: tue.fromStrict(i.documentation)
    };
  }
  t.from = e;
  function n(i) {
    return {
      label: i.label,
      documentation: cO(i.documentation) ? tue.to(i.documentation) : i.documentation
    };
  }
  t.to = n;
})(wVs || (wVs = {}));
var CVs;
(t => {
  function e(i) {
    return {
      label: i.label,
      documentation: tue.fromStrict(i.documentation),
      parameters: Array.isArray(i.parameters) ? i.parameters.map(wVs.from) : [],
      activeParameter: i.activeParameter
    };
  }
  t.from = e;
  function n(i) {
    return {
      label: i.label,
      documentation: cO(i.documentation) ? tue.to(i.documentation) : i.documentation,
      parameters: Array.isArray(i.parameters) ? i.parameters.map(wVs.to) : [],
      activeParameter: i.activeParameter
    };
  }
  t.to = n;
})(CVs || (CVs = {}));
var Mgb;
(t => {
  function e(i) {
    return {
      activeSignature: i.activeSignature,
      activeParameter: i.activeParameter,
      signatures: Array.isArray(i.signatures) ? i.signatures.map(CVs.from) : []
    };
  }
  t.from = e;
  function n(i) {
    return {
      activeSignature: i.activeSignature,
      activeParameter: i.activeParameter,
      signatures: Array.isArray(i.signatures) ? i.signatures.map(CVs.to) : []
    };
  }
  t.to = n;
})(Mgb || (Mgb = {}));
var Dgb;
(t => {
  function e(n, i) {
    const r = new iBc(lUn.to(i.position), typeof i.label == "string" ? i.label : i.label.map(P7c.to.bind(void 0, n)), i.kind && M7c.to(i.kind));
    return r.textEdits = i.textEdits && i.textEdits.map(Apt.to), r.tooltip = cO(i.tooltip) ? tue.to(i.tooltip) : i.tooltip, r.paddingLeft = i.paddingLeft, r.paddingRight = i.paddingRight, r;
  }
  t.to = e;
})(Dgb || (Dgb = {}));
var P7c;
(t => {
  function e(n, i) {
    const r = new nBc(i.label);
    return r.tooltip = cO(i.tooltip) ? tue.to(i.tooltip) : i.tooltip, SAr.is(i.command) && (r.command = n.fromInternal(i.command)), i.location && (r.location = uUn.to(i.location)), r;
  }
  t.to = e;
})(P7c || (P7c = {}));
var M7c;
(t => {
  function e(i) {
    return i;
  }
  t.from = e;
  function n(i) {
    return i;
  }
  t.to = n;
})(M7c || (M7c = {}));
var Ngb;
(t => {
  function e(i) {
    return {
      range: jb.from(i.range),
      url: i.target,
      tooltip: i.tooltip
    };
  }
  t.from = e;
  function n(i) {
    let r;
    if (i.url) try {
      r = typeof i.url == "string" ? st.parse(i.url, !0) : st.revive(i.url);
    } catch {}
    const s = new cBc(jb.to(i.range), r);
    return s.tooltip = i.tooltip, s;
  }
  t.to = n;
})(Ngb || (Ngb = {}));
var Lgb;
(t => {
  function e(i) {
    const r = new uBc(i.label);
    return i.textEdit && (r.textEdit = Apt.to(i.textEdit)), i.additionalTextEdits && (r.additionalTextEdits = i.additionalTextEdits.map(s => Apt.to(s))), r;
  }
  t.to = e;
  function n(i) {
    return {
      label: i.label,
      textEdit: i.textEdit ? Apt.from(i.textEdit) : void 0,
      additionalTextEdits: i.additionalTextEdits ? i.additionalTextEdits.map(r => Apt.from(r)) : void 0
    };
  }
  t.from = n;
})(Lgb || (Lgb = {}));
var Ogb;
(t => {
  function e(i) {
    return new Ezs(i[0], i[1], i[2], i[3]);
  }
  t.to = e;
  function n(i) {
    return [i.red, i.green, i.blue, i.alpha];
  }
  t.from = n;
})(Ogb || (Ogb = {}));
var Fgb;
(t => {
  function e(i) {
    return {
      range: jb.from(i.range)
    };
  }
  t.from = e;
  function n(i) {
    return new tBc(jb.to(i.range));
  }
  t.to = n;
})(Fgb || (Fgb = {}));
var Bgb;
(t => {
  function e(n) {
    switch (n) {
      case 2:
        return Tzs.AfterDelay;
      case 1:
        return Tzs.Manual;
      case 3:
      case 4:
        return Tzs.FocusOut;
    }
  }
  t.to = e;
})(Bgb || (Bgb = {}));
var Ugb;
(t => {
  function e(i) {
    switch (i) {
      case Cpt.Off:
        return 0;
      case Cpt.Relative:
        return 2;
      case Cpt.Interval:
        return 3;
      case Cpt.On:
      default:
        return 1;
    }
  }
  t.from = e;
  function n(i) {
    switch (i) {
      case 0:
        return Cpt.Off;
      case 2:
        return Cpt.Relative;
      case 3:
        return Cpt.Interval;
      case 1:
      default:
        return Cpt.On;
    }
  }
  t.to = n;
})(Ugb || (Ugb = {}));
var TVs;
(t => {
  function e(i) {
    if (i === jqi.CRLF) return 1;
    if (i === jqi.LF) return 0;
  }
  t.from = e;
  function n(i) {
    if (i === 1) return jqi.CRLF;
    if (i === 0) return jqi.LF;
  }
  t.to = n;
})(TVs || (TVs = {}));
var jgb;
(t => {
  function e(n) {
    if (typeof n == "object") return n.viewId;
    switch (n) {
      case xzs.SourceControl:
        return 3;
      case xzs.Window:
        return 10;
      case xzs.Notification:
        return 15;
    }
    throw new Error("Unknown 'ProgressLocation'");
  }
  t.from = e;
})(jgb || (jgb = {}));
var $gb;
(t => {
  function e(i) {
    const r = {
      start: i.start + 1,
      end: i.end + 1
    };
    return i.kind && (r.kind = EVs.from(i.kind)), r;
  }
  t.from = e;
  function n(i) {
    const r = {
      start: i.start - 1,
      end: i.end - 1
    };
    return i.kind && (r.kind = EVs.to(i.kind)), r;
  }
  t.to = n;
})($gb || ($gb = {}));
var EVs;
(t => {
  function e(i) {
    if (i) switch (i) {
      case Wrn.Comment:
        return foe.Comment;
      case Wrn.Imports:
        return foe.Imports;
      case Wrn.Region:
        return foe.Region;
    }
  }
  t.from = e;
  function n(i) {
    if (i) switch (i.value) {
      case foe.Comment.value:
        return Wrn.Comment;
      case foe.Imports.value:
        return Wrn.Imports;
      case foe.Region.value:
        return Wrn.Region;
    }
  }
  t.to = n;
})(EVs || (EVs = {}));
var Hgb;
(t => {
  function e(n) {
    if (n) return {
      pinned: typeof n.preview == "boolean" ? !n.preview : void 0,
      inactive: n.background,
      preserveFocus: n.preserveFocus,
      selection: typeof n.selection == "object" ? jb.from(n.selection) : void 0,
      override: typeof n.override == "boolean" ? lT.id : void 0
    };
  }
  t.from = e;
})(Hgb || (Hgb = {}));
var sQe;
(t => {
  function e(s) {
    return s instanceof qqi ? s.toJSON() : typeof s == "string" ? s : n(s) || i(s) ? new qqi(s.baseUri ?? s.base, s.pattern).toJSON() : s;
  }
  t.from = e;
  function n(s) {
    const o = s;
    return o ? st.isUri(o.baseUri) && typeof o.pattern == "string" : !1;
  }
  function i(s) {
    const o = s;
    return o ? typeof o.base == "string" && typeof o.pattern == "string" : !1;
  }
  function r(s) {
    return typeof s == "string" ? s : new qqi(st.revive(s.baseUri), s.pattern);
  }
  t.to = r;
})(sQe || (sQe = {}));
var Wgb;
(t => {
  function e(n) {
    if (n) {
      if (Array.isArray(n)) return n.map(e);
      if (typeof n == "string") return n;
      {
        const i = n;
        return {
          language: i.language,
          scheme: i.scheme,
          pattern: sQe.from(i.pattern) ?? void 0,
          exclusive: i.exclusive,
          notebookType: i.notebookType
        };
      }
    } else return;
  }
  t.from = e;
})(Wgb || (Wgb = {}));
var Ggb;
(t => {
  function e(i) {
    return {
      start: i.start,
      end: i.end
    };
  }
  t.from = e;
  function n(i) {
    return new Vqi(i.start, i.end);
  }
  t.to = n;
})(Ggb || (Ggb = {}));
var IVs;
(t => {
  function e(i) {
    return {
      timing: typeof i.runStartTime == "number" && typeof i.runEndTime == "number" ? {
        startTime: i.runStartTime,
        endTime: i.runEndTime
      } : void 0,
      executionOrder: i.executionOrder,
      success: i.lastRunSuccess
    };
  }
  t.to = e;
  function n(i) {
    return {
      lastRunSuccess: i.success,
      runStartTime: i.timing?.startTime,
      runEndTime: i.timing?.endTime,
      executionOrder: i.executionOrder
    };
  }
  t.from = n;
})(IVs || (IVs = {}));
var qgb;
(t => {
  function e(n) {
    if (n === Wqe.Unconfirmed) return wBc.Pending;
    if (n === Wqe.Pending) return;
    if (n === Wqe.Executing) return wBc.Executing;
    throw new Error(`Unknown state: ${n}`);
  }
  t.to = e;
})(qgb || (qgb = {}));
var xVs;
(t => {
  function e(i) {
    switch (i) {
      case Kqi.Markup:
        return Ipe.Markup;
      case Kqi.Code:
      default:
        return Ipe.Code;
    }
  }
  t.from = e;
  function n(i) {
    switch (i) {
      case Ipe.Markup:
        return Kqi.Markup;
      case Ipe.Code:
      default:
        return Kqi.Code;
    }
  }
  t.to = n;
})(xVs || (xVs = {}));
var zgb;
(t => {
  function e(i) {
    const r = {
      metadata: i.metadata ?? Object.create(null),
      cells: []
    };
    for (const s of i.cells) zmb.validate(s), r.cells.push(dUn.from(s));
    return r;
  }
  t.from = e;
  function n(i) {
    const r = new kSE(i.cells.map(dUn.to));
    return NOe(i.metadata) || (r.metadata = i.metadata), r;
  }
  t.to = n;
})(zgb || (zgb = {}));
var dUn;
(t => {
  function e(i) {
    return {
      cellKind: xVs.from(i.kind),
      language: i.languageId,
      mime: i.mime,
      source: i.value,
      metadata: i.metadata,
      internalMetadata: IVs.from(i.executionSummary ?? {}),
      outputs: i.outputs ? i.outputs.map(RVs.from) : []
    };
  }
  t.from = e;
  function n(i) {
    return new zmb(xVs.to(i.cellKind), i.source, i.language, i.mime, i.outputs ? i.outputs.map(RVs.to) : void 0, i.metadata, i.internalMetadata ? IVs.to(i.internalMetadata) : void 0);
  }
  t.to = n;
})(dUn || (dUn = {}));
var AVs;
(t => {
  function e(i) {
    return {
      mime: i.mime,
      valueBytes: Ar.wrap(i.data)
    };
  }
  t.from = e;
  function n(i) {
    return new wSE(i.valueBytes.buffer, i.mime);
  }
  t.to = n;
})(AVs || (AVs = {}));
var RVs;
(t => {
  function e(i) {
    return {
      outputId: i.id,
      items: i.items.map(AVs.from),
      metadata: i.metadata
    };
  }
  t.from = e;
  function n(i) {
    const r = i.items.map(AVs.to);
    return new CSE(r, i.outputId, i.metadata);
  }
  t.to = n;
})(RVs || (RVs = {}));
var Vgb;
(t => {
  function e(r) {
    return i(r) ? {
      include: sQe.from(r.include) ?? void 0,
      exclude: sQe.from(r.exclude) ?? void 0
    } : sQe.from(r) ?? void 0;
  }
  t.from = e;
  function n(r) {
    return i(r) ? {
      include: sQe.to(r.include),
      exclude: sQe.to(r.exclude)
    } : sQe.to(r);
  }
  t.to = n;
  function i(r) {
    const s = r;
    return s ? !G0(s.include) && !G0(s.exclude) : !1;
  }
})(Vgb || (Vgb = {}));
var Kgb;
(t => {
  function e(n, i, r) {
    const s = typeof n.command == "string" ? {
      title: "",
      command: n.command
    } : n.command;
    return {
      alignment: n.alignment === Vmb.Left ? Frs.Left : Frs.Right,
      command: i.toInternal(s, r),
      text: n.text,
      tooltip: n.tooltip,
      accessibilityInformation: n.accessibilityInformation,
      priority: n.priority
    };
  }
  t.from = e;
})(Kgb || (Kgb = {}));
var Ygb;
(t => {
  function e(n, i, r) {
    const s = typeof n.command == "string" ? {
      title: "",
      command: n.command
    } : n.command;
    return {
      command: i.toInternal(s, r),
      label: n.label,
      description: n.description,
      detail: n.detail,
      documentation: n.documentation
    };
  }
  t.from = e;
})(Ygb || (Ygb = {}));
var Xgb;
(t => {
  function e(n) {
    return {
      transientOutputs: n?.transientOutputs ?? !1,
      transientCellMetadata: n?.transientCellMetadata ?? {},
      transientDocumentMetadata: n?.transientDocumentMetadata ?? {},
      cellContentMetadata: n?.cellContentMetadata ?? {}
    };
  }
  t.from = e;
})(Xgb || (Xgb = {}));
var Qgb;
(t => {
  function e(i) {
    return {
      uri: i.uri,
      provides: i.provides
    };
  }
  t.from = e;
  function n(i) {
    return new TSE(st.revive(i.uri), i.provides);
  }
  t.to = n;
})(Qgb || (Qgb = {}));
var D7c;
(t => {
  function e(i) {
    return {
      message: tue.fromStrict(i.message) || "",
      type: 0,
      expected: i.expectedOutput,
      actual: i.actualOutput,
      contextValue: i.contextValue,
      location: i.location && {
        range: jb.from(i.location.range),
        uri: i.location.uri
      },
      stackTrace: i.stackTrace?.map(r => ({
        label: r.label,
        position: r.position && lUn.from(r.position),
        uri: r.uri && st.revive(r.uri).toJSON()
      }))
    };
  }
  t.from = e;
  function n(i) {
    const r = new Rzs(typeof i.message == "string" ? i.message : tue.to(i.message));
    return r.actualOutput = i.actual, r.expectedOutput = i.expected, r.contextValue = i.contextValue, r.location = i.location ? uUn.to(i.location) : void 0, r;
  }
  t.to = n;
})(D7c || (D7c = {}));
var hUn;
(t => {
  t.namespace = W0E, t.denamespace = G0E;
})(hUn || (hUn = {}));
var Zgb;
(t => {
  function e(n) {
    return {
      controllerId: n.controllerId,
      profileId: n.profileId,
      group: N7c.from(n.kind)
    };
  }
  t.from = e;
})(Zgb || (Zgb = {}));
var N7c;
(t => {
  const e = {
    [Azs.Coverage]: 8,
    [Azs.Debug]: 4,
    [Azs.Run]: 2
  };
  function n(i) {
    return e.hasOwnProperty(i) ? e[i] : 2;
  }
  t.from = n;
})(N7c || (N7c = {}));
var L7c;