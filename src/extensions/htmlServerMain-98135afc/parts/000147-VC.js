function VC(t, e) {
  t = t.sort((h, d) => {
    let u = h.startLine - d.startLine;
    return u === 0 && (u = h.endLine - d.endLine), u;
  });
  let n,
    i = [],
    r = [],
    s = [],
    a = (h, d) => {
      r[h] = d, d < 30 && (s[d] = (s[d] || 0) + 1);
    };
  for (let h = 0; h < t.length; h++) {
    let d = t[h];
    if (!n) n = d, a(h, 0);else if (d.startLine > n.startLine) {
      if (d.endLine <= n.endLine) i.push(n), n = d, a(h, i.length);else if (d.startLine > n.endLine) {
        do n = i.pop(); while (n && d.startLine > n.endLine);
        n && i.push(n), n = d, a(h, i.length);
      }
    }
  }
  let l = 0,
    o = 0;
  for (let h = 0; h < s.length; h++) {
    let d = s[h];
    if (d) {
      if (d + l > e) {
        o = h;
        break;
      }
      l += d;
    }
  }
  let c = [];
  for (let h = 0; h < t.length; h++) {
    let d = r[h];
    typeof d == "number" && (d < o || d === o && l++ < e) && c.push(t[h]);
  }
  return c;
}
var B_ = J(() => {
  "use strict";

  Ln();
});
function rp(t, e) {
  let n = t.map(async i => {
    try {
      let r = await e.getContent(i);
      return GC(i, r);
    } catch {
      return zl(i, {
        version: 1
      });
    }
  });
  return Promise.all(n);
}
function GC(t, e) {
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return zl(t, {
      version: 1
    });
  }
  return zl(t, {
    version: n.version || 1,
    tags: n.tags || [],
    globalAttributes: n.globalAttributes || [],
    valueSets: n.valueSets || []
  });
}
var j_ = J(() => {
  "use strict";

  Nl();
});
function Yr(t, e) {
  return t.line < e.line || t.line === e.line && t.character <= e.character;
}
function $_(t, e) {
  return Yr(t.start, e.start) && Yr(e.end, t.end) && !KC(t, e);
}
function KC(t, e) {
  return t.start.line === e.start.line && t.start.character === e.start.character && t.end.line === e.end.line && t.end.character === e.end.character;
}
var sp = J(() => {
  "use strict";
});
async function V_(t, e, n) {
  let i = t.getMode("html");
  return Promise.all(n.map(async r => {
    let s = await i.getSelectionRange(e, r),
      a = t.getModeAtPosition(e, r);
    if (a && a.getSelectionRange) {
      let l = await a.getSelectionRange(e, r),
        o = l;
      for (; o.parent && $_(s.range, o.parent.range);) o = o.parent;
      return o.parent = s, l;
    }
    return s || L.SelectionRange.create(L.Range.create(r, r));
  }));
}
var G_ = J(() => {
  "use strict";

  Ln();
  sp();
});
function J_(t) {
  let e = {
      types: [],
      modifiers: []
    },
    n = {};
  for (let i of t.getAllModes()) if (i.getSemanticTokenLegend && i.getSemanticTokens) {
    let r = i.getSemanticTokenLegend();
    n[i.getId()] = {
      types: K_(r.types, e.types),
      modifiers: K_(r.modifiers, e.modifiers)
    };
  }
  return {
    legend: e,
    async getSemanticTokens(i, r) {
      let s = [];
      for (let a of t.getAllModesInDocument(i)) if (a.getSemanticTokens) {
        let l = n[a.getId()],
          o = await a.getSemanticTokens(i);
        JC(o, l.types), YC(o, l.modifiers);
        for (let c of o) s.push(c);
      }
      return XC(s, r, i);
    }
  };
}
function K_(t, e) {
  let n = [],
    i = !1;
  for (let r = 0; r < t.length; r++) {
    let s = t[r],
      a = e.indexOf(s);
    a === -1 && (a = e.length, e.push(s)), n.push(a), i = i || a !== r;
  }
  return i ? n : void 0;
}
function JC(t, e) {
  if (e) for (let n of t) n.typeIdx = e[n.typeIdx];
}
function YC(t, e) {
  if (e) for (let n of t) {
    let i = n.modifierSet;
    if (i) {
      let r = 0,
        s = 0;
      for (; i > 0;) (i & 1) !== 0 && (s = s + (1 << e[r])), r++, i = i >> 1;
      n.modifierSet = s;
    }
  }
}
function XC(t, e, n) {
  let i = t.sort((c, h) => c.start.line - h.start.line || c.start.character - h.start.character);
  e ? e = e.sort((c, h) => c.start.line - h.start.line || c.start.character - h.start.character) : e = [L.Range.create(L.Position.create(0, 0), L.Position.create(n.lineCount, 0))];
  let r = 0,
    s = e[r++],
    a = 0,
    l = 0,
    o = [];
  for (let c = 0; c < i.length && s; c++) {
    let h = i[c],
      d = h.start;
    for (; s && Yr(s.end, d);) s = e[r++];
    s && Yr(s.start, d) && Yr({
      line: d.line,
      character: d.character + h.length
    }, s.end) && (a !== d.line && (l = 0), o.push(d.line - a), o.push(d.character - l), o.push(h.length), o.push(h.typeIdx), o.push(h.modifierSet), a = d.line, l = d.character);
  }
  return o;
}
var Y_ = J(() => {
  "use strict";

  Ln();
  sp();
});
function Q_(t, e, n) {
  let i = n.fileFs && t.indexOf("file") !== -1 ? n.fileFs : void 0;
  return {
    async stat(r) {
      return i && r.startsWith("file:") ? i.stat(r) : await e.sendRequest(X_.type, r.toString());
    },
    readDirectory(r) {
      return i && r.startsWith("file:") ? i.readDirectory(r) : e.sendRequest(Z_.type, r.toString());
    }
  };
}
var ap,
  X_,
  Z_,
  e0 = J(() => {
    "use strict";

    ap = He(Di());
    (e => e.type = new ap.RequestType("fs/stat"))(X_ ||= {});
    (e => e.type = new ap.RequestType("fs/readDir"))(Z_ ||= {});
  });
function o0(t, e) {
  let n = new xe.TextDocuments(ft);
  n.listen(t);
  let i = [],
    r,
    s,
    a = !1,
    l = !1,
    o = !1,
    c = !1,
    h = Number.MAX_VALUE,
    d = Number.MAX_VALUE,
    u = {
      getContent(k) {
        return t.sendRequest(i0.type, k);
      }
    },
    b = {},
    M = {};
  n.onDidClose(k => {
    delete M[k.document.uri];
  });
  function y(k, f) {
    if (o && f()) {
      let p = M[k.uri];
      if (!p) {
        let w = k.uri,
          x = {
            items: ["css", "html", "javascript", "js/ts"].map(A => ({
              scopeUri: w,
              section: A
            }))
          };
        p = t.sendRequest(xe.ConfigurationRequest.type, x).then(A => ({
          css: A[0],
          html: A[1],
          javascript: A[2],
          "js/ts": A[3]
        })), M[k.uri] = p;
      }
      return p;
    }
    return Promise.resolve(void 0);
  }
  t.onInitialize(k => {
    let f = k.initializationOptions || {};
    i = k.workspaceFolders, Array.isArray(i) || (i = [], k.rootPath && i.push({
      name: "",
      uri: Ut.file(k.rootPath).toString()
    }));
    let p = f?.handledSchemas ?? ["file"],
      w = Q_(p, t, e),
      z = {
        get settings() {
          return b;
        },
        get folders() {
          return i;
        }
      };
    r = P_(f?.embeddedLanguages || {
      css: !0,
      javascript: !0
    }, z, k.capabilities, w);
    let x = f?.dataPaths || [];
    rp(x, u).then(S => {
      r.updateDataProviders(S);
    }), n.onDidClose(S => {
      r.onDocumentRemoved(S.document);
    }), t.onShutdown(() => {
      r.dispose();
    });
    function A(S, E) {
      let R = S.split("."),
        j = k.capabilities;
      for (let V = 0; j && V < R.length; V++) {
        if (!j.hasOwnProperty(R[V])) return E;
        j = j[R[V]];
      }
      return j;
    }
    return a = A("textDocument.completion.completionItem.snippetSupport", !1), l = A("textDocument.rangeFormatting.dynamicRegistration", !1) && typeof f?.provideFormatter != "boolean", o = A("workspace.configuration", !1), c = A("workspace.workspaceFolders", !1), h = A("textDocument.foldingRange.rangeLimit", Number.MAX_VALUE), d = f?.customCapabilities?.rangeFormatting?.editLimit || Number.MAX_VALUE, A("textDocument.diagnostic", void 0) === void 0 ? s = W_(n, t, e, m) : s = U_(n, t, e, m), {
      capabilities: {
        textDocumentSync: xe.TextDocumentSyncKind.Incremental,
        completionProvider: a ? {
          resolveProvider: !0,
          triggerCharacters: [".", ":", "<", '"', "=", "/"]
        } : void 0,
        hoverProvider: !0,
        documentHighlightProvider: !0,
        documentRangeFormattingProvider: f?.provideFormatter === !0,
        documentFormattingProvider: f?.provideFormatter === !0,
        documentLinkProvider: {
          resolveProvider: !1
        },
        documentSymbolProvider: !0,
        definitionProvider: !0,
        signatureHelpProvider: {
          triggerCharacters: ["("]
        },
        referencesProvider: !0,
        colorProvider: {},
        foldingRangeProvider: !0,
        selectionRangeProvider: !0,
        renameProvider: !0,
        linkedEditingRangeProvider: !0,
        diagnosticProvider: {
          documentSelector: null,
          interFileDependencies: !1,
          workspaceDiagnostics: !1
        }
      }
    };
  }), t.onInitialized(() => {
    c && (t.client.register(xe.DidChangeWorkspaceFoldersNotification.type), t.onNotification(xe.DidChangeWorkspaceFoldersNotification.type, k => {
      let f = k.event.added,
        p = k.event.removed,
        w = [];
      if (i) for (let z of i) !p.some(x => x.uri === z.uri) && !f.some(x => x.uri === z.uri) && w.push(z);
      i = w.concat(f), s?.requestRefresh();
    }));
  });
  let P = null;
  t.onDidChangeConfiguration(k => {
    if (b = k.settings, M = {}, s?.requestRefresh(), l) if (b && b.html && b.html.format && b.html.format.enable) {
      if (!P) {
        let p = [{
          language: "html"
        }, {
          language: "handlebars"
        }];
        P = [t.client.register(xe.DocumentRangeFormattingRequest.type, {
          documentSelector: p
        }), t.client.register(xe.DocumentFormattingRequest.type, {
          documentSelector: p
        })];
      }
    } else P && (P.forEach(p => p.then(w => w.dispose())), P = null);
  });
  function T(k, f = b) {
    let p = f && f.html && f.html.validate;
    return p ? k === "css" && p.styles !== !1 || k === "javascript" && p.scripts !== !1 : !0;
  }
  async function m(k) {
    try {
      let f = k.version,
        p = [];
      if (k.languageId === "html") {
        let w = r.getAllModesInDocument(k),
          z = await y(k, () => w.some(A => !!A.doValidation)),
          x = n.get(k.uri);
        if (x && x.version === f) {
          for (let A of w) A.doValidation && T(A.getId(), z) && bi(p, await A.doValidation(x, z));
          return p;
        }
      }
    } catch (f) {
      t.console.error(Ii(`Error while validating ${k.uri}`, f));
    }
    return [];
  }
  t.onCompletion(async (k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    if (!p) return null;
    let w = r.getModeAtPosition(p, k.position);
    if (!w || !w.doComplete) return {
      isIncomplete: !0,
      items: []
    };
    let z = w.doComplete,
      x = await y(p, () => z.length > 2),
      A = ip(p.uri, i);
    return z(p, k.position, A, x);
  }, null, `Error while computing completions for ${k.textDocument.uri}`, f)), t.onCompletionResolve((k, f) => Le(e, async () => {
    let p = k.data;
    if (ql(p)) {
      let w = r.getMode(p.languageId),
        z = n.get(p.uri);
      if (w && w.doResolve && z) return w.doResolve(z, k);
    }
    return k;
  }, k, "Error while resolving completion proposal", f)), t.onHover((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    if (p) {
      let z = r.getModeAtPosition(p, k.position)?.doHover;
      if (z) {
        let x = await y(p, () => z.length > 2);
        return z(p, k.position, x);
      }
    }
    return null;
  }, null, `Error while computing hover for ${k.textDocument.uri}`, f)), t.onDocumentHighlight((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    if (p) {
      let w = r.getModeAtPosition(p, k.position);
      if (w && w.findDocumentHighlight) return w.findDocumentHighlight(p, k.position);
    }
    return [];
  }, [], `Error while computing document highlights for ${k.textDocument.uri}`, f)), t.onDefinition((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    if (p) {
      let w = r.getModeAtPosition(p, k.position);
      if (w && w.findDefinition) return w.findDefinition(p, k.position);
    }
    return [];
  }, null, `Error while computing definitions for ${k.textDocument.uri}`, f)), t.onReferences((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    if (p) {
      let w = r.getModeAtPosition(p, k.position);
      if (w && w.findReferences) return w.findReferences(p, k.position);
    }
    return [];
  }, [], `Error while computing references for ${k.textDocument.uri}`, f)), t.onSignatureHelp((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    if (p) {
      let w = r.getModeAtPosition(p, k.position);
      if (w && w.doSignatureHelp) return w.doSignatureHelp(p, k.position);
    }
    return null;
  }, null, `Error while computing signature help for ${k.textDocument.uri}`, f));
  async function v(k, f, p) {
    let w = n.get(k.uri);
    if (w) {
      let z = await y(w, () => !0);
      z || (z = b);
      let x = z && z.html && z.html.format && z.html.format.unformatted || "",
        A = {
          css: !x.match(/\bstyle\b/),
          javascript: !x.match(/\bscript\b/)
        },
        H = await O_(r, w, f ?? t0(w), p, z, A);
      if (H.length > d) {
        let B = ft.applyEdits(w, H);
        return [xe.TextEdit.replace(t0(w), B)];
      }
      return H;
    }
    return [];
  }
  t.onDocumentRangeFormatting((k, f) => Le(e, () => v(k.textDocument, k.range, k.options), [], `Error while formatting range for ${k.textDocument.uri}`, f)), t.onDocumentFormatting((k, f) => Le(e, () => v(k.textDocument, void 0, k.options), [], `Error while formatting ${k.textDocument.uri}`, f)), t.onDocumentLinks((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri),
      w = [];
    if (p) {
      let z = ip(p.uri, i);
      for (let x of r.getAllModesInDocument(p)) x.findDocumentLinks && bi(w, await x.findDocumentLinks(p, z));
    }
    return w;
  }, [], `Error while document links for ${k.textDocument.uri}`, f)), t.onDocumentSymbol((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri),
      w = [];
    if (p) for (let z of r.getAllModesInDocument(p)) z.findDocumentSymbols && bi(w, await z.findDocumentSymbols(p));
    return w;
  }, [], `Error while computing document symbols for ${k.textDocument.uri}`, f)), t.onRequest(xe.DocumentColorRequest.type, (k, f) => Le(e, async () => {
    let p = [],
      w = n.get(k.textDocument.uri);
    if (w) for (let z of r.getAllModesInDocument(w)) z.findDocumentColors && bi(p, await z.findDocumentColors(w));
    return p;
  }, [], `Error while computing document colors for ${k.textDocument.uri}`, f)), t.onRequest(xe.ColorPresentationRequest.type, (k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    if (p) {
      let w = r.getModeAtPosition(p, k.range.start);
      if (w && w.getColorPresentations) return w.getColorPresentations(p, k.color, k.range);
    }
    return [];
  }, [], `Error while computing color presentations for ${k.textDocument.uri}`, f)), t.onRequest(r0.type, (k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    if (p) {
      let w = k.position;
      if (w.character > 0) {
        let z = r.getModeAtPosition(p, L.Position.create(w.line, w.character - 1));
        if (z && z.doAutoInsert) return (await z.doAutoInsert(p, w, k.kind)) ?? "";
      }
    }
    return "";
  }, "", `Error while computing auto insert actions for ${k.textDocument.uri}`, f)), t.onFoldingRanges((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    return p ? H_(r, p, h, f) : null;
  }, null, `Error while computing folding regions for ${k.textDocument.uri}`, f)), t.onSelectionRanges((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    return p ? V_(r, p, k.positions) : [];
  }, [], `Error while computing selection ranges for ${k.textDocument.uri}`, f)), t.onRenameRequest((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri),
      w = k.position;
    if (p) {
      let z = r.getModeAtPosition(p, k.position);
      if (z && z.doRename) return z.doRename(p, w, k.newName);
    }
    return null;
  }, null, `Error while computing rename for ${k.textDocument.uri}`, f)), t.languages.onLinkedEditingRange((k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    if (p) {
      let w = k.position;
      if (w.character > 0) {
        let z = r.getModeAtPosition(p, L.Position.create(w.line, w.character - 1));
        if (z && z.doLinkedEditing) {
          let x = await z.doLinkedEditing(p, w);
          if (x) return {
            ranges: x
          };
        }
      }
    }
    return null;
  }, null, `Error while computing synced regions for ${k.textDocument.uri}`, f));
  let I;
  function $() {
    return I || (I = J_(r)), I;
  }
  t.onRequest(s0.type, (k, f) => Le(e, async () => {
    let p = n.get(k.textDocument.uri);
    return p ? $().getSemanticTokens(p, k.ranges) : null;
  }, null, `Error while computing semantic tokens for ${k.textDocument.uri}`, f)), t.onRequest(a0.type, k => Le(e, async () => $().legend, null, "Error while computing semantic tokens legend", k)), t.onNotification(n0.type, k => {
    rp(k, u).then(f => {
      r.updateDataProviders(f);
    });
  }), t.listen();
}
function t0(t) {
  return L.Range.create(L.Position.create(0, 0), t.positionAt(t.getText().length));
}
var xe,
  n0,
  i0,
  r0,
  s0,
  a0,
  l0 = J(() => {
    "use strict";

    xe = He(Di());
    Ln();
    z_();
    np();
    N_();
    Hr();
    ko();
    q_();
    B_();
    j_();
    G_();
    Y_();
    e0();
    (e => e.type = new xe.NotificationType("html/customDataChanged"))(n0 ||= {});
    (e => e.type = new xe.RequestType("html/customDataContent"))(i0 ||= {});
    (e => e.type = new xe.RequestType("html/autoInsert"))(r0 ||= {});
    (e => e.type = new xe.RequestType("html/semanticTokens"))(s0 ||= {});
    (e => e.type = new xe.RequestType0("html/semanticTokenLegend"))(a0 ||= {});
  });
import * as Hl from "fs";
function c0() {
  function t(e) {
    if (!e.startsWith("file:")) throw new Error("fileSystemProvider can only handle file URLs");
  }
  return {
    stat(e) {
      return t(e), new Promise((n, i) => {
        let r = Ut.parse(e);
        Hl.stat(r.fsPath, (s, a) => {
          if (s) return s.code === "ENOENT" ? n({
            type: rt.Unknown,
            ctime: -1,
            mtime: -1,
            size: -1
          }) : i(s);
          let l = rt.Unknown;
          a.isFile() ? l = rt.File : a.isDirectory() ? l = rt.Directory : a.isSymbolicLink() && (l = rt.SymbolicLink), n({
            type: l,
            ctime: a.ctime.getTime(),
            mtime: a.mtime.getTime(),
            size: a.size
          });
        });
      });
    },
    readDirectory(e) {
      return t(e), new Promise((n, i) => {
        let r = Ut.parse(e).fsPath;
        Hl.readdir(r, {
          withFileTypes: !0
        }, (s, a) => {
          if (s) return i(s);
          n(a.map(l => l.isSymbolicLink() ? [l.name, rt.SymbolicLink] : l.isDirectory() ? [l.name, rt.Directory] : l.isFile() ? [l.name, rt.File] : [l.name, rt.Unknown]));
        });
      });
    }
  };
}
var h0 = J(() => {
  "use strict";

  Hr();
  Ou();
});
var QC = {};
var d0,
  Xr,
  ZC,
  u0 = J(() => {
    "use strict";

    d0 = He(Pb());
    ko();
    l0();
    h0();
    Xr = (0, d0.createConnection)();
    console.log = Xr.console.log.bind(Xr.console);
    console.error = Xr.console.error.bind(Xr.console);
    process.on("unhandledRejection", t => {
      Xr.console.error(Ii("Unhandled exception", t));
    });
    ZC = {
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
      fileFs: c0()
    };
    o0(Xr, ZC);
  });
var p0 = He(ot());
async function eA() {
  let t = [],
    e = process.env.VSCODE_L10N_BUNDLE_LOCATION;
  if (e) try {
    await p0.config({
      uri: e
    }), t.push(`l10n: Configured to ${e.toString()}`);
  } catch (n) {
    t.push(`l10n: Problems loading ${e.toString()} : ${n}`);
  }
  await Promise.resolve().then(() => (u0(), QC)), t.forEach(console.log);
}
eA();