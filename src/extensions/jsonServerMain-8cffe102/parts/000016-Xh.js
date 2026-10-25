function Xh(e, t, n) {
  function r(a) {
    let p = e.offsetAt(a),
      c = n.getNodeFromOffset(p, !0),
      l = [];
    for (; c;) {
      switch (c.type) {
        case "string":
        case "object":
        case "array":
          let f = c.offset + 1,
            _ = c.offset + c.length - 1;
          f < _ && p >= f && p <= _ && l.push(i(f, _)), l.push(i(c.offset, c.offset + c.length));
          break;
        case "number":
        case "boolean":
        case "null":
        case "property":
          l.push(i(c.offset, c.offset + c.length));
          break;
      }
      if (c.type === "property" || c.parent && c.parent.type === "array") {
        let f = s(c.offset + c.length, 5);
        f !== -1 && l.push(i(c.offset, f));
      }
      c = c.parent;
    }
    let x;
    for (let f = l.length - 1; f >= 0; f--) x = hn.create(l[f], x);
    return x || (x = hn.create(X.create(a, a))), x;
  }
  function i(a, p) {
    return X.create(e.positionAt(a), e.positionAt(p));
  }
  let o = lt(e.getText(), !0);
  function s(a, p) {
    return o.setPosition(a), o.scan() === p ? o.getTokenOffset() + o.getTokenLength() : -1;
  }
  return t.map(r);
}
var Zh = re(() => {
  "use strict";

  at();
  cn();
});
function Gr(e, t, n) {
  let r;
  if (n) {
    let o = e.offsetAt(n.start),
      s = e.offsetAt(n.end) - o;
    r = {
      offset: o,
      length: s
    };
  }
  let i = {
    tabSize: t ? t.tabSize : 4,
    insertSpaces: t?.insertSpaces === !0,
    insertFinalNewline: t?.insertFinalNewline === !0,
    eol: `
`,
    keepLines: t?.keepLines === !0
  };
  return ph(e.getText(), r, i).map(o => ke.replace(X.create(e.positionAt(o.offset), e.positionAt(o.offset + o.length)), o.content));
}
var vu = re(() => {
  "use strict";

  cn();
  at();
});
function Tv(e, t) {
  let n = e.propertyName.toLowerCase(),
    r = t.propertyName.toLowerCase();
  return n < r ? -1 : n > r ? 1 : 0;
}
function kv(e, t, n) {
  let r = t.propertyName.toLowerCase(),
    i = e[0].propertyName.toLowerCase(),
    o = e[e.length - 1].propertyName.toLowerCase();
  if (r < i) return 0;
  if (r > o) return e.length;
  let s = 0,
    a = e.length - 1;
  for (; s <= a;) {
    let p = a + s >> 1,
      c = n(t, e[p]);
    if (c > 0) s = p + 1;else if (c < 0) a = p - 1;else return p;
  }
  return -s - 1;
}
var xe,
  xn,
  Qh = re(() => {
    "use strict";

    (function (e) {
      e[e.Object = 0] = "Object", e[e.Array = 1] = "Array";
    })(xe || (xe = {}));
    xn = class {
      constructor(t, n) {
        this.propertyName = t ?? "", this.beginningLineNumber = n, this.childrenProperties = [], this.lastProperty = !1, this.noKeyName = !1;
      }
      addChildProperty(t) {
        if (t.parent = this, this.childrenProperties.length > 0) {
          let n = 0;
          t.noKeyName ? n = this.childrenProperties.length : n = kv(this.childrenProperties, t, Tv), n < 0 && (n = n * -1 - 1), this.childrenProperties.splice(n, 0, t);
        } else this.childrenProperties.push(t);
        return t;
      }
    };
  });
function Kh(e, t) {
  let n = {
      ...t,
      keepLines: !1
    },
    r = ze.applyEdits(e, Gr(e, n, void 0)),
    i = ze.create("test://test.json", "json", 0, r),
    o = Ov(i),
    s = Rv(i, o),
    a = Gr(s, n, void 0),
    p = ze.applyEdits(s, a);
  return [ke.replace(X.create(ce.create(0, 0), e.positionAt(e.getText().length)), p)];
}
function Ov(e) {
  let t = e.getText(),
    n = lt(t, !1),
    r = new xn(),
    i = r,
    o = r,
    s = r,
    a,
    p = 0,
    c = 0,
    l,
    x,
    f = -1,
    _ = -1,
    y = 0,
    w = 0,
    S = [],
    T = !1,
    m = !1;
  for (; (a = n.scan()) !== 17;) {
    if (T === !0 && a !== 14 && a !== 15 && a !== 12 && a !== 13 && o.endLineNumber === void 0) {
      let u = n.getTokenStartLine();
      x === 2 || x === 4 ? s.endLineNumber = u - 1 : o.endLineNumber = u - 1, y = u, T = !1;
    }
    if (m === !0 && a !== 14 && a !== 15 && a !== 12 && a !== 13 && (y = n.getTokenStartLine(), m = !1), n.getTokenStartLine() !== p) {
      for (let u = p; u < n.getTokenStartLine(); u++) {
        let v = e.getText(X.create(ce.create(u, 0), ce.create(u + 1, 0))).length;
        c = c + v;
      }
      p = n.getTokenStartLine();
    }
    switch (a) {
      case 10:
        {
          if (l === void 0 || l === 1 || l === 5 && S[S.length - 1] === xe.Object) {
            let u = new xn(n.getTokenValue(), y);
            s = o, o = i.addChildProperty(u);
          }
          break;
        }
      case 3:
        {
          if (r.beginningLineNumber === void 0 && (r.beginningLineNumber = n.getTokenStartLine()), S[S.length - 1] === xe.Object) i = o;else if (S[S.length - 1] === xe.Array) {
            let u = new xn(n.getTokenValue(), y);
            u.noKeyName = !0, s = o, o = i.addChildProperty(u), i = o;
          }
          S.push(xe.Array), o.type = xe.Array, y = n.getTokenStartLine(), y++;
          break;
        }
      case 1:
        {
          if (r.beginningLineNumber === void 0) r.beginningLineNumber = n.getTokenStartLine();else if (S[S.length - 1] === xe.Array) {
            let u = new xn(n.getTokenValue(), y);
            u.noKeyName = !0, s = o, o = i.addChildProperty(u);
          }
          o.type = xe.Object, S.push(xe.Object), i = o, y = n.getTokenStartLine(), y++;
          break;
        }
      case 4:
        {
          w = n.getTokenStartLine(), S.pop(), o.endLineNumber === void 0 && (l === 2 || l === 4) && (o.endLineNumber = w - 1, o.lastProperty = !0, o.lineWhereToAddComma = f, o.indexWhereToAddComa = _, s = o, o = o ? o.parent : void 0, i = o), r.endLineNumber = w, y = w + 1;
          break;
        }
      case 2:
        {
          w = n.getTokenStartLine(), S.pop(), l !== 1 && (o.endLineNumber === void 0 && (o.endLineNumber = w - 1, o.lastProperty = !0, o.lineWhereToAddComma = f, o.indexWhereToAddComa = _), s = o, o = o ? o.parent : void 0, i = o), r.endLineNumber = n.getTokenStartLine(), y = w + 1;
          break;
        }
      case 5:
        {
          w = n.getTokenStartLine(), o.endLineNumber === void 0 && (S[S.length - 1] === xe.Object || S[S.length - 1] === xe.Array && (l === 2 || l === 4)) && (o.endLineNumber = w, o.commaIndex = n.getTokenOffset() - c, o.commaLine = w), (l === 2 || l === 4) && (s = o, o = o ? o.parent : void 0, i = o), y = w + 1;
          break;
        }
      case 13:
        {
          l === 5 && f === n.getTokenStartLine() && (S[S.length - 1] === xe.Array && (x === 2 || x === 4) || S[S.length - 1] === xe.Object) && (S[S.length - 1] === xe.Array && (x === 2 || x === 4) || S[S.length - 1] === xe.Object) && (o.endLineNumber = void 0, T = !0), (l === 1 || l === 3) && f === n.getTokenStartLine() && (m = !0);
          break;
        }
    }
    a !== 14 && a !== 13 && a !== 12 && a !== 15 && (x = l, l = a, f = n.getTokenStartLine(), _ = n.getTokenOffset() + n.getTokenLength() - c);
  }
  return r;
}
function Rv(e, t) {
  if (t.childrenProperties.length === 0) return e;
  let n = ze.create("test://test.json", "json", 0, e.getText()),
    r = [];
  for (Yh(r, t, t.beginningLineNumber); r.length > 0;) {
    let i = r.shift(),
      o = i.propertyTreeArray,
      s = i.beginningLineNumber;
    for (let a = 0; a < o.length; a++) {
      let p = o[a],
        c = X.create(ce.create(p.beginningLineNumber, 0), ce.create(p.endLineNumber + 1, 0)),
        l = e.getText(c),
        x = ze.create("test://test.json", "json", 0, l);
      if (p.lastProperty === !0 && a !== o.length - 1) {
        let y = p.lineWhereToAddComma - p.beginningLineNumber,
          w = p.indexWhereToAddComa,
          S = {
            range: X.create(ce.create(y, w), ce.create(y, w)),
            text: ","
          };
        ze.update(x, [S], 1);
      } else if (p.lastProperty === !1 && a === o.length - 1) {
        let y = p.commaIndex,
          S = p.commaLine - p.beginningLineNumber,
          T = {
            range: X.create(ce.create(S, y), ce.create(S, y + 1)),
            text: ""
          };
        ze.update(x, [T], 1);
      }
      let f = p.endLineNumber - p.beginningLineNumber + 1,
        _ = {
          range: X.create(ce.create(s, 0), ce.create(s + f, 0)),
          text: x.getText()
        };
      ze.update(n, [_], 1), Yh(r, p, s), s = s + f;
    }
  }
  return n;
}
function Mv(e) {
  e.sort((t, n) => t.propertyName.localeCompare(n.propertyName));
}
function Yh(e, t, n) {
  if (t.childrenProperties.length !== 0) if (t.type === xe.Object) {
    let r = 1 / 0;
    for (let o of t.childrenProperties) o.beginningLineNumber < r && (r = o.beginningLineNumber);
    let i = r - t.beginningLineNumber;
    n = n + i, Mv(t.childrenProperties), e.push(new zo(n, t.childrenProperties));
  } else t.type === xe.Array && em(e, t, n);
}
function em(e, t, n) {
  for (let r of t.childrenProperties) {
    if (r.type === xe.Object) {
      let i = 1 / 0;
      for (let s of r.childrenProperties) s.beginningLineNumber < i && (i = s.beginningLineNumber);
      let o = i - r.beginningLineNumber;
      e.push(new zo(n + r.beginningLineNumber - t.beginningLineNumber + o, r.childrenProperties));
    }
    r.type === xe.Array && em(e, r, n + r.beginningLineNumber - t.beginningLineNumber);
  }
}
var zo,
  tm = re(() => {
    "use strict";

    cn();
    at();
    vu();
    Qh();
    zo = class {
      constructor(t, n) {
        this.beginningLineNumber = t, this.propertyTreeArray = n;
      }
    };
  });
function nm(e, t) {
  let n = [];
  return t.visit(r => {
    if (r.type === "property" && r.keyNode.value === "$ref" && r.valueNode?.type === "string") {
      let i = r.valueNode.value,
        o = Cv(t, i);
      if (o) {
        let s = e.positionAt(o.offset);
        n.push({
          target: `${e.uri}#${s.line + 1},${s.character + 1}`,
          range: Nv(e, r.valueNode)
        });
      }
    }
    return !0;
  }), Promise.resolve(n);
}
function Nv(e, t) {
  return X.create(e.positionAt(t.offset + 1), e.positionAt(t.offset + t.length - 1));
}
function Cv(e, t) {
  let n = jv(t);
  return n ? _u(n, e.root) : null;
}
function _u(e, t) {
  if (!t) return null;
  if (e.length === 0) return t;
  let n = e.shift();
  if (t && t.type === "object") {
    let r = t.properties.find(i => i.keyNode.value === n);
    return r ? _u(e, r.valueNode) : null;
  } else if (t && t.type === "array" && n.match(/^(0|[1-9][0-9]*)$/)) {
    let r = Number.parseInt(n),
      i = t.items[r];
    return i ? _u(e, i) : null;
  }
  return null;
}
function jv(e) {
  return e === "#" ? [] : e[0] !== "#" || e[1] !== "/" ? null : e.substring(2).split(/\//).map(Ev);
}
function Ev(e) {
  return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
var rm = re(() => {
  "use strict";

  at();
});
function wu(e) {
  let t = e.promiseConstructor || Promise,
    n = new Bo(e.schemaRequestService, e.workspaceContext, t);
  n.setSchemaContributions(Uo);
  let r = new Lo(n, e.contributions, t, e.clientCapabilities),
    i = new Fo(n, e.contributions, t),
    o = new Wo(n),
    s = new Vo(n, t);
  return {
    configure: a => {
      n.clearExternalSchemas(), a.schemas?.forEach(n.registerExternalSchema.bind(n)), s.configure(a);
    },
    resetSchema: a => n.onResourceChange(a),
    doValidation: s.doValidation.bind(s),
    getLanguageStatus: s.getLanguageStatus.bind(s),
    parseJSONDocument: a => xh(a, {
      collectComments: !0
    }),
    newJSONDocument: (a, p, c) => Ph(a, p, c),
    getMatchingSchemas: n.getMatchingSchemas.bind(n),
    doResolve: r.doResolve.bind(r),
    doComplete: r.doComplete.bind(r),
    findDocumentSymbols: o.findDocumentSymbols.bind(o),
    findDocumentSymbols2: o.findDocumentSymbols2.bind(o),
    findDocumentColors: o.findDocumentColors.bind(o),
    getColorPresentations: o.getColorPresentations.bind(o),
    doHover: i.doHover.bind(i),
    getFoldingRanges: Jh,
    getSelectionRanges: Xh,
    findDefinition: () => Promise.resolve([]),
    findLinks: nm,
    format: (a, p, c) => Gr(a, c, p),
    sort: (a, p) => Kh(a, p)
  };
}
var im = re(() => {
  "use strict";

  kh();
  Oh();
  Ch();
  Ih();
  lr();
  Wh();
  zh();
  Gh();
  Zh();
  tm();
  vu();
  rm();
  at();
});
function om(e, t, n) {
  let r = {},
    i = 0,
    o;
  return t > 0 && (o = setInterval(() => {
    let s = Date.now() - t * 1e3,
      a = Object.keys(r);
    for (let p of a) r[p].cTime < s && (delete r[p], i--);
  }, t * 1e3)), {
    get(s) {
      let a = s.version,
        p = s.languageId,
        c = r[s.uri];
      if (c && c.version === a && c.languageId === p) return c.cTime = Date.now(), c.languageModel;
      let l = n(s);
      if (r[s.uri] = {
        languageModel: l,
        version: a,
        languageId: p,
        cTime: Date.now()
      }, c || i++, i === e) {
        let x = Number.MAX_VALUE,
          f = null;
        for (let _ in r) {
          let y = r[_];
          y.cTime < x && (f = _, x = y.cTime);
        }
        f && (delete r[f], i--);
      }
      return l;
    },
    onDocumentRemoved(s) {
      let a = s.uri;
      r[a] && (delete r[a], i--);
    },
    dispose() {
      typeof o < "u" && (clearInterval(o), o = void 0, r = {}, i = 0);
    }
  };
}
var sm = re(() => {
  "use strict";
});
function ym(e, t) {
  function n(O = ["https", "http", "file"]) {
    let P = {};
    for (let g of O) g === "file" ? P[g] = t.file : (g === "http" || g === "https") && (P[g] = t.http);
    return g => {
      let C = g.substr(0, g.indexOf(":")),
        j = P[C];
      return j ? j.getContent(g) : e.sendRequest(fm.type, g).then(N => N, N => Promise.reject(N.message));
    };
  }
  let r = wu({
      workspaceContext: am,
      contributions: [],
      clientCapabilities: jo.LATEST
    }),
    i = new ve.TextDocuments(ze);
  i.listen(e);
  let o = !1,
    s = !1,
    a = !1,
    p = Number.MAX_VALUE,
    c = Number.MAX_VALUE,
    l = Number.MAX_VALUE,
    x = Number.MAX_VALUE,
    f = Number.MAX_VALUE,
    _ = Number.MAX_VALUE,
    y = Number.MAX_VALUE,
    w;
  e.onInitialize(O => {
    let P = O.initializationOptions || {},
      g = P?.handledSchemaProtocols;
    r = wu({
      schemaRequestService: n(g),
      workspaceContext: am,
      contributions: [],
      clientCapabilities: O.capabilities
    });
    function C(q, L) {
      let $ = q.split("."),
        W = O.capabilities;
      for (let V = 0; W && V < $.length; V++) {
        if (!W.hasOwnProperty($[V])) return L;
        W = W[$[V]];
      }
      return W;
    }
    return o = C("textDocument.completion.completionItem.snippetSupport", !1), s = C("textDocument.rangeFormatting.dynamicRegistration", !1) && typeof P.provideFormatter != "boolean", p = C("textDocument.foldingRange.rangeLimit", Number.MAX_VALUE), a = C("textDocument.documentSymbol.hierarchicalDocumentSymbolSupport", !1), y = P.customCapabilities?.rangeFormatting?.editLimit || Number.MAX_VALUE, C("textDocument.diagnostic", void 0) === void 0 ? w = Qp(i, e, t, h) : w = Yp(i, e, t, h), {
      capabilities: {
        textDocumentSync: ve.TextDocumentSyncKind.Incremental,
        completionProvider: o ? {
          resolveProvider: !1,
          triggerCharacters: ['"', ":"]
        } : void 0,
        hoverProvider: !0,
        documentSymbolProvider: !0,
        documentRangeFormattingProvider: P.provideFormatter === !0,
        documentFormattingProvider: P.provideFormatter === !0,
        colorProvider: {},
        foldingRangeProvider: !0,
        selectionRangeProvider: !0,
        documentLinkProvider: {},
        diagnosticProvider: {
          documentSelector: null,
          interFileDependencies: !1,
          workspaceDiagnostics: !1
        },
        codeActionProvider: !0
      }
    };
  });
  let S,
    T,
    m = null,
    u = !0,
    v = !1;
  e.onDidChangeConfiguration(O => {
    let P = O.settings;
    t.configureHttpRequests?.(P?.http?.proxy, !!P.http?.proxyStrictSSL), S = P.json?.schemas, u = !!P.json?.validate?.enable, v = P.json?.keepLines?.enable || !1, D();
    let g = C => Math.trunc(Math.max(C, 0));
    if (c = g(P.json?.resultLimit || Number.MAX_VALUE), l = g(P.json?.jsonFoldingLimit || p), x = g(P.json?.jsoncFoldingLimit || p), f = g(P.json?.jsonColorDecoratorLimit || Number.MAX_VALUE), _ = g(P.json?.jsoncColorDecoratorLimit || Number.MAX_VALUE), s) if (P.json?.format?.enable) {
      if (!m) {
        let j = [{
          language: "json"
        }, {
          language: "jsonc"
        }];
        m = [e.client.register(ve.DocumentRangeFormattingRequest.type, {
          documentSelector: j
        }), e.client.register(ve.DocumentFormattingRequest.type, {
          documentSelector: j
        })];
      }
    } else m && (m.forEach(j => j.then(N => N.dispose())), m = null);
  }), e.onNotification(lm.type, O => {
    T = O, D();
  }), e.onNotification(dm.type, O => {
    let P = !1;
    if (Array.isArray(O)) for (let g of O) r.resetSchema(g) && (P = !0);else P = r.resetSchema(O);
    P && w?.requestRefresh();
  }), e.onRequest(pm.type, async O => {
    let P = i.get(O);
    return P ? (D(), await h(P)) : [];
  }), e.onRequest(mm.type, async ({
    schemaUri: O,
    content: P
  }) => {
    let g = "vscode://schemas/temp/" + new Date().getTime(),
      C = ze.create(g, "json", 1, P);
    return D([{
      uri: O,
      fileMatch: [g]
    }]), await h(C);
  }), e.onRequest(hm.type, async O => {
    let P = i.get(O);
    if (P) {
      let g = R(P);
      return r.getLanguageStatus(P, g);
    } else return {
      schemas: []
    };
  }), e.onRequest(gm.type, async O => {
    let P = O.uri,
      g = O.options,
      C = i.get(P);
    return C ? r.sort(C, g) : [];
  });
  function D(O) {
    let P = {
      validate: u,
      allowComments: !0,
      schemas: new Array()
    };
    if (T) if (Array.isArray(T)) Array.prototype.push.apply(P.schemas, T);else for (let g in T) {
      let C = T[g];
      Array.isArray(C) && C.forEach(j => {
        P.schemas.push({
          uri: j,
          fileMatch: [g]
        });
      });
    }
    S && S.forEach((g, C) => {
      let j = g.url;
      !j && g.schema && (j = g.schema.id || `vscode://schemas/custom/${C}`), j && P.schemas.push({
        uri: j,
        fileMatch: g.fileMatch,
        schema: g.schema,
        folderUri: g.folderUri
      });
    }), O && P.schemas.push(...O), r.configure(P), w?.requestRefresh();
  }
  async function h(O) {
    if (O.getText().length === 0) return [];
    let P = R(O),
      g = O.languageId === "jsonc" ? {
        comments: "ignore",
        trailingCommas: "warning"
      } : {
        comments: "error",
        trailingCommas: "error"
      };
    return await r.doValidation(O, P, g);
  }
  e.onDidChangeWatchedFiles(O => {
    let P = !1;
    O.changes.forEach(g => {
      r.resetSchema(g.uri) && (P = !0);
    }), P && w?.requestRefresh();
  });
  let d = om(10, 60, O => r.parseJSONDocument(O));
  i.onDidClose(O => {
    d.onDocumentRemoved(O.document);
  }), e.onShutdown(() => {
    d.dispose();
  });
  function R(O) {
    return d.get(O);
  }
  e.onCompletion((O, P) => an(t, async () => {
    let g = i.get(O.textDocument.uri);
    if (g) {
      let C = R(g);
      return r.doComplete(g, O.position, C);
    }
    return null;
  }, null, `Error while computing completions for ${O.textDocument.uri}`, P)), e.onHover((O, P) => an(t, async () => {
    let g = i.get(O.textDocument.uri);
    if (g) {
      let C = R(g);
      return r.doHover(g, O.position, C);
    }
    return null;
  }, null, `Error while computing hover for ${O.textDocument.uri}`, P)), e.onDocumentSymbol((O, P) => wn(t, () => {
    let g = i.get(O.textDocument.uri);
    if (g) {
      let C = R(g);
      return a ? r.findDocumentSymbols2(g, C, {
        resultLimit: c
      }) : r.findDocumentSymbols(g, C, {
        resultLimit: c
      });
    }
    return [];
  }, [], `Error while computing document symbols for ${O.textDocument.uri}`, P)), e.onCodeAction((O, P) => an(t, async () => {
    if (i.get(O.textDocument.uri)) {
      let C = ve.CodeAction.create("Sort JSON", ve.CodeActionKind.Source.concat(".sort", ".json"));
      return C.command = {
        command: "json.sort",
        title: um.t("Sort JSON")
      }, [C];
    }
    return [];
  }, [], `Error while computing code actions for ${O.textDocument.uri}`, P));
  function E(O, P, g) {
    g.keepLines = v;
    let C = i.get(O.uri);
    if (C) {
      let j = r.format(C, P ?? cm(C), g);
      if (j.length > y) {
        let N = ze.applyEdits(C, j);
        return [ve.TextEdit.replace(cm(C), N)];
      }
      return j;
    }
    return [];
  }
  e.onDocumentRangeFormatting((O, P) => wn(t, () => E(O.textDocument, O.range, O.options), [], `Error while formatting range for ${O.textDocument.uri}`, P)), e.onDocumentFormatting((O, P) => wn(t, () => E(O.textDocument, void 0, O.options), [], `Error while formatting ${O.textDocument.uri}`, P)), e.onDocumentColor((O, P) => an(t, async () => {
    let g = i.get(O.textDocument.uri);
    if (g) {
      let C = R(g),
        j = g.languageId === "jsonc" ? _ : f;
      return r.findDocumentColors(g, C, {
        resultLimit: j
      });
    }
    return [];
  }, [], `Error while computing document colors for ${O.textDocument.uri}`, P)), e.onColorPresentation((O, P) => wn(t, () => {
    let g = i.get(O.textDocument.uri);
    if (g) {
      let C = R(g);
      return r.getColorPresentations(g, C, O.color, O.range);
    }
    return [];
  }, [], `Error while computing color presentations for ${O.textDocument.uri}`, P)), e.onFoldingRanges((O, P) => wn(t, () => {
    let g = i.get(O.textDocument.uri);
    if (g) {
      let C = g.languageId === "jsonc" ? x : l;
      return r.getFoldingRanges(g, {
        rangeLimit: C
      });
    }
    return null;
  }, null, `Error while computing folding ranges for ${O.textDocument.uri}`, P)), e.onSelectionRanges((O, P) => wn(t, () => {
    let g = i.get(O.textDocument.uri);
    if (g) {
      let C = R(g);
      return r.getSelectionRanges(g, O.positions, C);
    }
    return [];
  }, [], `Error while computing selection ranges for ${O.textDocument.uri}`, P)), e.onDocumentLinks((O, P) => an(t, async () => {
    let g = i.get(O.textDocument.uri);
    if (g) {
      let C = R(g);
      return r.findLinks(g, C);
    }
    return [];
  }, [], `Error while computing links for ${O.textDocument.uri}`, P)), e.listen();
}
function cm(e) {
  return X.create(ce.create(0, 0), e.positionAt(e.getText().length));
}
var ve,
  um,
  lm,
  fm,
  dm,
  pm,
  hm,
  mm,
  gm,
  am,
  bm = re(() => {
    "use strict";

    ve = Xe(Lr());
    ko();
    Kp();
    im();
    sm();
    Ur();
    um = Xe(wt());
    (t => t.type = new ve.NotificationType("json/schemaAssociations"))(lm ||= {});
    (t => t.type = new ve.RequestType("vscode/content"))(fm ||= {});
    (t => t.type = new ve.NotificationType("json/schemaContent"))(dm ||= {});
    (t => t.type = new ve.RequestType("json/validate"))(pm ||= {});
    (t => t.type = new ve.RequestType("json/languageStatus"))(hm ||= {});
    (t => t.type = new ve.RequestType("json/validateContent"))(mm ||= {});
    (t => t.type = new ve.RequestType("json/sort"))(gm ||= {});
    am = {
      resolveRelativePath: (e, t) => {
        let n = t.substring(0, t.lastIndexOf("/") + 1);
        return _h.resolvePath(kt.parse(n), e).toString();
      }
    };
  });