function by(t) {
  return typeof t.name == "string";
}
function gy(t) {
  return typeof t.name == "string";
}
function wy(t) {
  return typeof t.name == "string";
}
function _y(t) {
  return typeof t.name == "string";
}
var Mr,
  gp = Z(() => {
    "use strict";

    Mr = class {
      constructor(e) {
        this._properties = [], this._atDirectives = [], this._pseudoClasses = [], this._pseudoElements = [], this.addData(e);
      }
      provideProperties() {
        return this._properties;
      }
      provideAtDirectives() {
        return this._atDirectives;
      }
      providePseudoClasses() {
        return this._pseudoClasses;
      }
      providePseudoElements() {
        return this._pseudoElements;
      }
      addData(e) {
        if (Array.isArray(e.properties)) for (let n of e.properties) by(n) && this._properties.push(n);
        if (Array.isArray(e.atDirectives)) for (let n of e.atDirectives) gy(n) && this._atDirectives.push(n);
        if (Array.isArray(e.pseudoClasses)) for (let n of e.pseudoClasses) wy(n) && this._pseudoClasses.push(n);
        if (Array.isArray(e.pseudoElements)) for (let n of e.pseudoElements) _y(n) && this._pseudoElements.push(n);
      }
    };
  });
var Rr,
  R1 = Z(() => {
    "use strict";

    bs();
    bp();
    gp();
    Rr = class {
      constructor(e) {
        this.dataProviders = [], this._propertySet = {}, this._atDirectiveSet = {}, this._pseudoClassSet = {}, this._pseudoElementSet = {}, this._properties = [], this._atDirectives = [], this._pseudoClasses = [], this._pseudoElements = [], this.setDataProviders(e?.useDefaultDataProvider !== !1, e?.customDataProviders || []);
      }
      setDataProviders(e, n) {
        this.dataProviders = [], e && this.dataProviders.push(new Mr(fp)), this.dataProviders.push(...n), this.collectData();
      }
      collectData() {
        this._propertySet = {}, this._atDirectiveSet = {}, this._pseudoClassSet = {}, this._pseudoElementSet = {}, this.dataProviders.forEach(e => {
          e.provideProperties().forEach(n => {
            this._propertySet[n.name] || (this._propertySet[n.name] = n);
          }), e.provideAtDirectives().forEach(n => {
            this._atDirectiveSet[n.name] || (this._atDirectiveSet[n.name] = n);
          }), e.providePseudoClasses().forEach(n => {
            this._pseudoClassSet[n.name] || (this._pseudoClassSet[n.name] = n);
          }), e.providePseudoElements().forEach(n => {
            this._pseudoElementSet[n.name] || (this._pseudoElementSet[n.name] = n);
          });
        }), this._properties = fs(this._propertySet), this._atDirectives = fs(this._atDirectiveSet), this._pseudoClasses = fs(this._pseudoClassSet), this._pseudoElements = fs(this._pseudoElementSet);
      }
      getProperty(e) {
        return this._propertySet[e];
      }
      getAtDirective(e) {
        return this._atDirectiveSet[e];
      }
      getPseudoClass(e) {
        return this._pseudoClassSet[e];
      }
      getPseudoElement(e) {
        return this._pseudoElementSet[e];
      }
      getProperties() {
        return this._properties;
      }
      getAtDirectives() {
        return this._atDirectives;
      }
      getPseudoClasses() {
        return this._pseudoClasses;
      }
      getPseudoElements() {
        return this._pseudoElements;
      }
      isKnownProperty(e) {
        return e.toLowerCase() in this._propertySet;
      }
      isStandardProperty(e) {
        return this.isKnownProperty(e) && (!this._propertySet[e.toLowerCase()].status || this._propertySet[e.toLowerCase()].status === "standard");
      }
    };
  });
function D1(t, e, n) {
  function i(s) {
    let a = r(s),
      o;
    for (let l = a.length - 1; l >= 0; l--) o = ai.create(ee.create(t.positionAt(a[l][0]), t.positionAt(a[l][1])), o);
    return o || (o = ai.create(ee.create(s, s))), o;
  }
  return e.map(i);
  function r(s) {
    let a = t.offsetAt(s),
      o = n.findChildAtOffset(a, !0);
    if (!o) return [];
    let l = [];
    for (; o;) {
      if (o.parent && o.offset === o.parent.offset && o.end === o.parent.end) {
        o = o.parent;
        continue;
      }
      o.type === u.Declarations && a > o.offset && a < o.end && l.push([o.offset + 1, o.end - 1]), l.push([o.offset, o.end]), o = o.parent;
    }
    return l;
  }
}
var P1 = Z(() => {
  "use strict";

  Et();
  Je();
});
function Sy(t) {
  if (t.endsWith(".css")) return [t];
  if (t.endsWith("/")) return [t + "index.scss", t + "_index.scss"];
  let e = vt.parse(t.replace(/\.scss$/, "")),
    n = Ft.basename(e),
    i = Ft.dirname(e);
  return n.startsWith("_") ? [Ft.joinPath(i, n + ".scss").toString(!0)] : [Ft.joinPath(i, n + ".scss").toString(!0), Ft.joinPath(i, "_" + n + ".scss").toString(!0), t + "/index.scss", t + "/_index.scss", Ft.joinPath(i, n + ".css").toString(!0)];
}
var bl,
  O1 = Z(() => {
    "use strict";

    ip();
    Je();
    ir();
    wn();
    Yo();
    bl = class extends vi {
      constructor(e) {
        super(e, !0);
      }
      isRawStringDocumentLinkNode(e) {
        return super.isRawStringDocumentLinkNode(e) || e.type === u.Use || e.type === u.Forward;
      }
      async mapReference(e, n) {
        if (this.fileSystemProvider && e && n) {
          let i = Sy(e);
          for (let r of i) if (await this.fileExists(r)) return r;
        }
        return e;
      }
      async resolveReference(e, n, i, r = !1) {
        if (!Fe(e, "sass:")) return e.startsWith("pkg:") ? this.resolvePkgModulePath(e, n, i) : super.resolveReference(e, n, i, r);
      }
      async resolvePkgModulePath(e, n, i) {
        let r = e.replace("pkg:", ""),
          s = r.includes("/") ? np(r) : r,
          a = i.resolveReference("/", n),
          o = wr(n),
          l = await this.resolvePathToModule(s, o, a);
        if (!l) return;
        let c = await this.getContent(ft(l, "package.json"));
        if (!c) return;
        let h;
        try {
          h = JSON.parse(c);
        } catch {
          return;
        }
        let m = r.substring(s.length + 1);
        if (h.exports) {
          if (m) {
            let w = m.endsWith(".scss") ? `./${m.replace(".scss", "")}` : `./${m}`,
              y = m.endsWith(".scss") ? `./${m}` : `./${m}.scss`,
              O = h.exports[y] || h.exports[w];
            if (O) {
              let H = O.sass || O.styles || O.default;
              if (H && H.endsWith(".scss")) return ft(l, H);
            } else for (let [H, oe] of Object.entries(h.exports)) {
              if (!H.includes("*")) continue;
              let S = new RegExp(pg(H.replace(".scss", "")).replace(/\.\*/g, "(.*)")).exec(w);
              if (S) {
                let _ = oe.sass || oe.styles || oe.default;
                if (_ && _.endsWith(".scss")) {
                  let b = _.replace("*", S[1]);
                  return ft(l, b);
                }
              }
            }
          } else {
            let w = h.exports["."] || h.exports,
              y = w && (w.sass || w.style || w.default);
            if (y && y.endsWith(".scss")) return ft(l, y);
          }
        } else if (!m && (h.sass || h.style)) {
          let w = h.sass || h.style;
          if (w) return ft(l, w);
        }
      }
    };
  });
function gl(t) {
  return new Mr(t);
}
function wp(t, e, n, i, r, s, a) {
  return {
    configure: o => {
      s.configure(o), e.configure(o?.completion), n.configure(o?.hover), i.configure(o?.importAliases);
    },
    setDataProviders: a.setDataProviders.bind(a),
    doValidation: s.doValidation.bind(s),
    parseStylesheet: t.parseStylesheet.bind(t),
    doComplete: e.doComplete.bind(e),
    doComplete2: e.doComplete2.bind(e),
    setCompletionParticipants: e.setCompletionParticipants.bind(e),
    doHover: n.doHover.bind(n),
    format: k1,
    findDefinition: i.findDefinition.bind(i),
    findReferences: i.findReferences.bind(i),
    findDocumentHighlights: i.findDocumentHighlights.bind(i),
    findDocumentLinks: i.findDocumentLinks.bind(i),
    findDocumentLinks2: i.findDocumentLinks2.bind(i),
    findDocumentSymbols: i.findSymbolInformations.bind(i),
    findDocumentSymbols2: i.findDocumentSymbols.bind(i),
    doCodeActions: r.doCodeActions.bind(r),
    doCodeActions2: r.doCodeActions2.bind(r),
    findDocumentColors: i.findDocumentColors.bind(i),
    getColorPresentations: i.getColorPresentations.bind(i),
    prepareRename: i.prepareRename.bind(i),
    doRename: i.doRename.bind(i),
    getFoldingRanges: S1,
    getSelectionRanges: D1
  };
}
function I1(t = _p) {
  let e = new Rr(t);
  return wp(new nn(), new ei(null, t, e), new yr(t && t.clientCapabilities, e), new vi(t && t.fileSystemProvider, !1), new Fr(e), new Cr(e), e);
}
function T1(t = _p) {
  let e = new Rr(t);
  return wp(new ul(), new Ht(t, e), new yr(t && t.clientCapabilities, e), new bl(t && t.fileSystemProvider), new Fr(e), new Cr(e), e);
}
function z1(t = _p) {
  let e = new Rr(t);
  return wp(new fl(), new kr(t, e), new yr(t && t.clientCapabilities, e), new vi(t && t.fileSystemProvider, !0), new Fr(e), new Cr(e), e);
}
var _p,
  wl = Z(() => {
    "use strict";

    gs();
    el();
    Zg();
    ip();
    a1();
    d1();
    u1();
    f1();
    g1();
    w1();
    y1();
    M1();
    R1();
    gp();
    P1();
    O1();
    bp();
    Et();
    _p = {};
  });
function N1(t, e, n) {
  let i = {},
    r = 0,
    s;
  return e > 0 && (s = setInterval(() => {
    let a = Date.now() - e * 1e3,
      o = Object.keys(i);
    for (let l of o) i[l].cTime < a && (delete i[l], r--);
  }, e * 1e3)), {
    get(a) {
      let o = a.version,
        l = a.languageId,
        c = i[a.uri];
      if (c && c.version === o && c.languageId === l) return c.cTime = Date.now(), c.languageModel;
      let h = n(a);
      if (i[a.uri] = {
        languageModel: h,
        version: o,
        languageId: l,
        cTime: Date.now()
      }, c || r++, r === t) {
        let m = Number.MAX_VALUE,
          w = null;
        for (let y in i) {
          let O = i[y];
          O.cTime < m && (w = y, m = O.cTime);
        }
        w && (delete i[w], r--);
      }
      return h;
    },
    onDocumentRemoved(a) {
      let o = a.uri;
      i[o] && (delete i[o], r--);
    },
    dispose() {
      typeof s < "u" && (clearInterval(s), s = void 0, i = {}, r = 0);
    }
  };
}
var W1 = Z(() => {
  "use strict";
});
function q1(t, e, n, i) {
  let r = {},
    a = [];
  t.onDidChangeContent(c => {
    l(c.document);
  }, void 0, a), t.onDidClose(c => {
    o(c.document), e.sendDiagnostics({
      uri: c.document.uri,
      diagnostics: []
    });
  }, void 0, a);
  function o(c) {
    let h = r[c.uri];
    h && (h.dispose(), delete r[c.uri]);
  }
  function l(c) {
    o(c);
    let h = r[c.uri] = n.timer.setTimeout(async () => {
      if (h === r[c.uri]) try {
        let m = await i(c);
        h === r[c.uri] && e.sendDiagnostics({
          uri: c.uri,
          diagnostics: m
        }), delete r[c.uri];
      } catch (m) {
        e.console.error(as(`Error while validating ${c.uri}`, m));
      }
    }, 500);
  }
  return {
    requestRefresh: () => {
      t.all().forEach(l);
    },
    dispose: () => {
      a.forEach(h => h.dispose()), a.length = 0;
      let c = Object.keys(r);
      for (let h of c) r[h].dispose(), delete r[h];
    }
  };
}
function j1(t, e, n, i) {
  function r(o) {
    return {
      kind: L1.DocumentDiagnosticReportKind.Full,
      items: o
    };
  }
  let s = e.languages.diagnostics.on(async (o, l) => Be(n, async () => {
    let c = t.get(o.textDocument.uri);
    return r(c ? await i(c) : []);
  }, r([]), `Error while computing diagnostics for ${o.textDocument.uri}`, l));
  function a() {
    e.languages.diagnostics.refresh();
  }
  return {
    requestRefresh: a,
    dispose: () => {
      s.dispose();
    }
  };
}
var L1,
  $1 = Z(() => {
    "use strict";

    L1 = Ge(tr());
    io();
  });
function U1(t, e) {
  if (t.length < e.length) return !1;
  for (let n = 0; n < e.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function B1(t, e) {
  let n = t.length - e.length;
  return n > 0 ? t.lastIndexOf(e) === n : n === 0 ? t === e : !1;
}
var V1 = Z(() => {
  "use strict";
});
function Sp(t, e) {
  function n() {
    for (let i of e) {
      let r = i.uri;
      if (B1(r, "/") || (r = r + "/"), U1(t, r)) return r;
    }
  }
  return {
    resolveReference: (i, r = t) => {
      if (i[0] === "/") {
        let o = n();
        if (o) return o + i.substring(1);
      }
      let s = vt.parse(r),
        a = s.path.endsWith("/") ? s : Ft.dirname(s);
      return Ft.resolvePath(a, i).toString(!0);
    }
  };
}
var H1 = Z(() => {
  "use strict";

  V1();
  ir();
});
function G1(t, e) {
  let n = t.map(async i => {
    try {
      let r = await e.getContent(i);
      return yy(r);
    } catch {
      return gl({
        version: 1
      });
    }
  });
  return Promise.all(n);
}
function yy(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return gl({
      version: 1
    });
  }
  return gl({
    version: e.version || 1,
    properties: e.properties || [],
    atDirectives: e.atDirectives || [],
    pseudoClasses: e.pseudoClasses || [],
    pseudoElements: e.pseudoElements || []
  });
}
var K1 = Z(() => {
  "use strict";

  wl();
});
function Z1(t, e, n) {
  let i = {};
  for (let r of t) r === "file" ? i[r] = n.file : (r === "http" || r === "https") && (i[r] = n.http);
  return {
    async stat(r) {
      let s = i[yp(r)];
      return s ? s.stat(r) : await e.sendRequest(Y1.type, r.toString());
    },
    readDirectory(r) {
      let s = i[yp(r)];
      return s ? s.readDirectory(r) : e.sendRequest(X1.type, r.toString());
    },
    getContent(r, s) {
      let a = i[yp(r)];
      return a ? a.getContent(r, s) : e.sendRequest(J1.type, {
        uri: r.toString(),
        encoding: s
      });
    }
  };
}
function yp(t) {
  return t.substr(0, t.indexOf(":"));
}
var _l,
  J1,
  Y1,
  X1,
  Q1 = Z(() => {
    "use strict";

    _l = Ge(tr());
    (e => e.type = new _l.RequestType("fs/content"))(J1 ||= {});
    (e => e.type = new _l.RequestType("fs/stat"))(Y1 ||= {});
    (e => e.type = new _l.RequestType("fs/readDir"))(X1 ||= {});
  });
function n0(t, e) {
  let n = new Tt.TextDocuments(fr);
  n.listen(t);
  let i = N1(10, 60, b => y(b).parseStylesheet(b));
  n.onDidClose(b => {
    i.onDocumentRemoved(b.document);
  }), t.onShutdown(() => {
    i.dispose();
  });
  let r = !1,
    s = Number.MAX_VALUE,
    a,
    o = Number.MAX_VALUE,
    l = Promise.resolve(),
    c,
    h = {},
    m = () => Promise.reject("Not Ready"),
    w = {
      getContent: m,
      stat: m,
      readDirectory: m
    };
  t.onInitialize(b => {
    let R = b.initializationOptions || {};
    a = b.workspaceFolders, Array.isArray(a) || (a = [], b.rootPath && a.push({
      name: "",
      uri: vt.file(b.rootPath).toString(!0)
    })), w = Z1(R?.handledSchemas || ["file"], t, e);
    function E(ht, I) {
      let C = ht.split("."),
        W = b.capabilities;
      for (let N = 0; W && N < C.length; N++) {
        if (!W.hasOwnProperty(C[N])) return I;
        W = W[C[N]];
      }
      return W;
    }
    let U = !!E("textDocument.completion.completionItem.snippetSupport", !1);
    return r = !!E("workspace.configuration", !1), s = E("textDocument.foldingRange.rangeLimit", Number.MAX_VALUE), o = R?.customCapabilities?.rangeFormatting?.editLimit || Number.MAX_VALUE, h.css = I1({
      fileSystemProvider: w,
      clientCapabilities: b.capabilities
    }), h.scss = T1({
      fileSystemProvider: w,
      clientCapabilities: b.capabilities
    }), h.less = z1({
      fileSystemProvider: w,
      clientCapabilities: b.capabilities
    }), E("textDocument.diagnostic", void 0) === void 0 ? c = q1(n, t, e, X) : c = j1(n, t, e, X), {
      capabilities: {
        textDocumentSync: Tt.TextDocumentSyncKind.Incremental,
        completionProvider: U ? {
          resolveProvider: !1,
          triggerCharacters: ["/", "-", ":"]
        } : void 0,
        hoverProvider: !0,
        documentSymbolProvider: !0,
        referencesProvider: !0,
        definitionProvider: !0,
        documentHighlightProvider: !0,
        documentLinkProvider: {
          resolveProvider: !1
        },
        codeActionProvider: !0,
        renameProvider: !0,
        colorProvider: {},
        foldingRangeProvider: !0,
        selectionRangeProvider: !0,
        diagnosticProvider: {
          documentSelector: null,
          interFileDependencies: !1,
          workspaceDiagnostics: !1
        },
        documentRangeFormattingProvider: R?.provideFormatter === !0,
        documentFormattingProvider: R?.provideFormatter === !0
      }
    };
  });
  function y(b) {
    let R = h[b.languageId];
    return R || (t.console.log("Document type is " + b.languageId + ", using css instead."), R = h.css), R;
  }
  let O = {};
  n.onDidClose(b => {
    delete O[b.document.uri];
  });
  function H(b) {
    if (r) {
      let R = O[b.uri];
      if (!R) {
        let E = {
          items: [{
            scopeUri: b.uri,
            section: b.languageId
          }]
        };
        R = t.sendRequest(Tt.ConfigurationRequest.type, E).then(U => U[0]), O[b.uri] = R;
      }
      return R;
    }
    return Promise.resolve(void 0);
  }
  t.onDidChangeConfiguration(b => {
    oe(b.settings);
  });
  function oe(b) {
    for (let R in h) h[R].configure(b[R]);
    O = {}, c?.requestRefresh();
  }
  async function X(b) {
    let R = H(b),
      [E] = await Promise.all([R, l]),
      U = i.get(b);
    return y(b).doValidation(b, U, E);
  }
  function S(b) {
    l = G1(b, w).then(R => {
      for (let E in h) h[E].setDataProviders(!0, R);
    });
  }
  t.onCompletion((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      let [U] = await Promise.all([H(E), l]),
        se = i.get(E),
        Ne = Sp(E.uri, a);
      return y(E).doComplete2(E, b.position, se, Ne, U?.completion);
    }
    return null;
  }, null, `Error while computing completions for ${b.textDocument.uri}`, R)), t.onHover((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      let [U] = await Promise.all([H(E), l]),
        se = i.get(E);
      return y(E).doHover(E, b.position, se, U?.hover);
    }
    return null;
  }, null, `Error while computing hover for ${b.textDocument.uri}`, R)), t.onDocumentSymbol((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      await l;
      let U = i.get(E);
      return y(E).findDocumentSymbols2(E, U);
    }
    return [];
  }, [], `Error while computing document symbols for ${b.textDocument.uri}`, R)), t.onDefinition((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      await l;
      let U = i.get(E);
      return y(E).findDefinition(E, b.position, U);
    }
    return null;
  }, null, `Error while computing definitions for ${b.textDocument.uri}`, R)), t.onDocumentHighlight((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      await l;
      let U = i.get(E);
      return y(E).findDocumentHighlights(E, b.position, U);
    }
    return [];
  }, [], `Error while computing document highlights for ${b.textDocument.uri}`, R)), t.onDocumentLinks(async (b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      await l;
      let U = Sp(E.uri, a),
        se = i.get(E);
      return y(E).findDocumentLinks2(E, se, U);
    }
    return [];
  }, [], `Error while computing document links for ${b.textDocument.uri}`, R)), t.onReferences((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      await l;
      let U = i.get(E);
      return y(E).findReferences(E, b.position, U);
    }
    return [];
  }, [], `Error while computing references for ${b.textDocument.uri}`, R)), t.onCodeAction((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      await l;
      let U = i.get(E);
      return y(E).doCodeActions(E, b.range, b.context, U);
    }
    return [];
  }, [], `Error while computing code actions for ${b.textDocument.uri}`, R)), t.onDocumentColor((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      await l;
      let U = i.get(E);
      return y(E).findDocumentColors(E, U);
    }
    return [];
  }, [], `Error while computing document colors for ${b.textDocument.uri}`, R)), t.onColorPresentation((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      await l;
      let U = i.get(E);
      return y(E).getColorPresentations(E, U, b.color, b.range);
    }
    return [];
  }, [], `Error while computing color presentations for ${b.textDocument.uri}`, R)), t.onRenameRequest((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    if (E) {
      await l;
      let U = i.get(E);
      return y(E).doRename(E, b.position, b.newName, U);
    }
    return null;
  }, null, `Error while computing renames for ${b.textDocument.uri}`, R)), t.onFoldingRanges((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri);
    return E ? (await l, y(E).getFoldingRanges(E, {
      rangeLimit: s
    })) : null;
  }, null, `Error while computing folding ranges for ${b.textDocument.uri}`, R)), t.onSelectionRanges((b, R) => Be(e, async () => {
    let E = n.get(b.textDocument.uri),
      U = b.positions;
    if (E) {
      await l;
      let se = i.get(E);
      return y(E).getSelectionRanges(E, U, se);
    }
    return [];
  }, [], `Error while computing selection ranges for ${b.textDocument.uri}`, R));
  async function _(b, R, E) {
    let U = n.get(b.uri);
    if (U) {
      let se = y(U).format(U, R ?? e0(U), E);
      if (se.length > o) {
        let Ne = fr.applyEdits(U, se);
        return [Tt.TextEdit.replace(e0(U), Ne)];
      }
      return se;
    }
    return [];
  }
  t.onDocumentRangeFormatting((b, R) => Be(e, () => _(b.textDocument, b.range, b.options), [], `Error while formatting range for ${b.textDocument.uri}`, R)), t.onDocumentFormatting((b, R) => Be(e, () => _(b.textDocument, void 0, b.options), [], `Error while formatting ${b.textDocument.uri}`, R)), t.onNotification(t0.type, S), t.listen();
}
function e0(t) {
  return Tt.Range.create(Ee.create(0, 0), t.positionAt(t.getText().length));
}
var Tt,
  t0,
  i0 = Z(() => {
    "use strict";

    Tt = Ge(tr());
    ir();
    wl();
    W1();
    io();
    $1();
    H1();
    K1();
    Q1();
    (e => e.type = new Tt.NotificationType("css/customDataChanged"))(t0 ||= {});
  });
import * as Dr from "fs";
function r0() {
  function t(e) {
    if (!e.startsWith("file://")) throw new Error("fileRequestService can only handle file URLs");
  }
  return {
    getContent(e, n) {
      return t(e), new Promise((i, r) => {
        let s = vt.parse(e);
        Dr.readFile(s.fsPath, n, (a, o) => {
          if (a) return r(a);
          i(o.toString());
        });
      });
    },
    stat(e) {
      return t(e), new Promise((n, i) => {
        let r = vt.parse(e);
        Dr.stat(r.fsPath, (s, a) => {
          if (s) return s.code === "ENOENT" ? n({
            type: Ye.Unknown,
            ctime: -1,
            mtime: -1,
            size: -1
          }) : i(s);
          let o = Ye.Unknown;
          a.isFile() ? o = Ye.File : a.isDirectory() ? o = Ye.Directory : a.isSymbolicLink() && (o = Ye.SymbolicLink), n({
            type: o,
            ctime: a.ctime.getTime(),
            mtime: a.mtime.getTime(),
            size: a.size
          });
        });
      });
    },
    readDirectory(e) {
      return t(e), new Promise((n, i) => {
        let r = vt.parse(e).fsPath;
        Dr.readdir(r, {
          withFileTypes: !0
        }, (s, a) => {
          if (s) return i(s);
          n(a.map(o => o.isSymbolicLink() ? [o.name, Ye.SymbolicLink] : o.isDirectory() ? [o.name, Ye.Directory] : o.isFile() ? [o.name, Ye.File] : [o.name, Ye.Unknown]));
        });
      });
    }
  };
}
var s0 = Z(() => {
  "use strict";

  ir();
  wl();
});
var Fy = {};
var a0,
  Pr,
  vy,
  o0 = Z(() => {
    "use strict";

    a0 = Ge(Kb());
    io();
    i0();
    s0();
    Pr = (0, a0.createConnection)();
    console.log = Pr.console.log.bind(Pr.console);
    console.error = Pr.console.error.bind(Pr.console);
    process.on("unhandledRejection", t => {
      Pr.console.error(as("Unhandled exception", t));
    });
    vy = {
      timer: {
        setImmediate(t, ...e) {
          let n = setImmediate(t, ...e);
          return {
            dispose: () => clearImmediate(n)
          };
        },
        setTimeout(t, e, ...n) {
          let i = setTimeout(t, e, ...n);
          return {
            dispose: () => clearTimeout(i)
          };
        }
      },
      file: r0()
    };
    n0(Pr, vy);
  });
var l0 = Ge(gt());
async function Cy() {
  let t = [],
    e = process.env.VSCODE_L10N_BUNDLE_LOCATION;
  if (e) try {
    await l0.config({
      uri: e
    }), t.push(`l10n: Configured to ${e.toString()}`);
  } catch (n) {
    t.push(`l10n: Problems loading ${e.toString()} : ${n}`);
  }
  await Promise.resolve().then(() => (o0(), Fy)), t.forEach(console.log);
}
Cy();