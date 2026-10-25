var bt,
  Ct,
  sc,
  rf = x(() => {
    "use strict";

    bt = v(require("path")), Ct = v(require("vscode"));
    lt();
    xe();
    te();
    ae();
    ve();
    ye();
    sc = class {
      constructor(t, e, r) {
        this.language = t;
        this.client = e;
        this.fileConfigurationManager = r;
      }
      async prepareRename(t, e, r) {
        let n = await this.execRename(t, e, r);
        if (n) switch (n.type) {
          case "rename":
            {
              let o = n.body.info;
              return o.canRename ? M.fromTextSpan(o.triggerSpan) : Promise.reject(o.localizedErrorMessage);
            }
          case "jsxLinkedEditing":
            return n.spans.map(M.fromTextSpan).find(o => o.contains(e));
        }
      }
      async provideRenameEdits(t, e, r, n) {
        let o = this.client.toOpenTsFilePath(t);
        if (!o) return;
        let s = await this.execRename(t, e, n);
        if (!(!s || n.isCancellationRequested)) switch (s.type) {
          case "rename":
            {
              let a = s.body.info;
              if (!a.canRename) return Promise.reject(a.localizedErrorMessage);
              if (a.fileToRename) {
                let c = await this.renameFile(a.fileToRename, a.fullDisplayName, r, n);
                return c || Promise.reject(Ct.l10n.t("An error occurred while renaming file"));
              }
              return this.updateLocs(s.body.locs, r);
            }
          case "jsxLinkedEditing":
            return this.updateLocs([{
              file: o,
              locs: s.spans.map(a => ({
                ...a
              }))
            }], r);
        }
      }
      async execRename(t, e, r) {
        let n = this.client.toOpenTsFilePath(t);
        if (!n) return;
        if (this.client.apiVersion.gte(_.v510) && y("preferences.renameMatchingJsxTags", !0, {
          scope: t,
          fallbackSection: this.language.id
        }) && this.looksLikePotentialJsxTagContext(t, e)) {
          let s = N.toFileLocationRequestArgs(n, e),
            a = await this.client.execute("linkedEditingRange", s, r);
          return a.type !== "response" || !a.body ? void 0 : {
            type: "jsxLinkedEditing",
            spans: a.body.ranges
          };
        }
        let o = {
          ...N.toFileLocationRequestArgs(n, e),
          findInStrings: !1,
          findInComments: !1
        };
        return this.client.interruptGetErr(async () => {
          this.fileConfigurationManager.ensureConfigurationForDocument(t, r);
          let s = await this.client.execute("rename", o, r);
          if (!(s.type !== "response" || !s.body)) return {
            type: "rename",
            body: s.body
          };
        });
      }
      looksLikePotentialJsxTagContext(t, e) {
        if (![Wt, tr, rr].includes(t.languageId)) return !1;
        let r = t.getText(new Ct.Range(e.line, 0, e.line, e.character));
        return /\<\/?\s*[\w\d_$.]*$/.test(r);
      }
      updateLocs(t, e) {
        let r = new Ct.WorkspaceEdit();
        for (let n of t) {
          let o = this.client.toResource(n.file);
          for (let s of n.locs) r.replace(o, M.fromTextSpan(s), (s.prefixText || "") + e + (s.suffixText || ""));
        }
        return r;
      }
      async renameFile(t, e, r, n) {
        bt.extname(r) ? bt.extname(r) === bt.extname(e) && (r = r.slice(0, r.length - bt.extname(r).length) + bt.extname(t)) : r += bt.extname(t);
        let o = bt.dirname(t),
          s = bt.join(o, r),
          a = {
            file: t,
            oldFilePath: t,
            newFilePath: s
          },
          c = await this.client.execute("getEditsForFileRename", a, n);
        if (c.type !== "response" || !c.body) return;
        let l = Le.fromFileCodeEdits(this.client, c.body);
        return l.renameFile(Ct.Uri.file(t), Ct.Uri.file(s)), l;
      }
    };
  });
var of = {};
ee(of, {
  register: () => AS
});
function AS(i, t) {
  return W([H(t, 2)], () => {
    let e = new ac(t);
    return mr.languages.registerDocumentRangeSemanticTokensProvider(i.semantic, e, e.getLegend());
  });
}
function _S(i) {
  let t = i.version;
  return new Promise(e => {
    let r = setInterval(n => {
      i.version === t && (clearInterval(r), e()), t = i.version;
    }, 400);
  });
}
function FS(i) {
  if (i > 255) return (i >> 8) - 1;
}
function LS(i) {
  return i & 255;
}
var mr,
  nf,
  ac,
  it,
  Nr,
  sf = x(() => {
    "use strict";

    mr = v(require("vscode"));
    ae();
    ye();
    nf = 1e5;
    ac = class {
      constructor(t) {
        this.client = t;
      }
      getLegend() {
        return new mr.SemanticTokensLegend(it, Nr);
      }
      async provideDocumentSemanticTokens(t, e) {
        let r = this.client.toOpenTsFilePath(t);
        return !r || t.getText().length > nf ? null : this.provideSemanticTokens(t, {
          file: r,
          start: 0,
          length: t.getText().length
        }, e);
      }
      async provideDocumentRangeSemanticTokens(t, e, r) {
        let n = this.client.toOpenTsFilePath(t);
        if (!n || t.offsetAt(e.end) - t.offsetAt(e.start) > nf) return null;
        let o = t.offsetAt(e.start),
          s = t.offsetAt(e.end) - o;
        return this.provideSemanticTokens(t, {
          file: n,
          start: o,
          length: s
        }, r);
      }
      async provideSemanticTokens(t, e, r) {
        if (!this.client.toOpenTsFilePath(t)) return null;
        let o = t.version,
          s = await this.client.execute("encodedSemanticClassifications-full", {
            ...e,
            format: "2020"
          }, r, {
            cancelOnResourceChange: t.uri
          });
        if (s.type !== "response" || !s.body) return null;
        let a = t.version;
        if (o !== a) throw await _S(t), new mr.CancellationError();
        let c = s.body.spans,
          l = new mr.SemanticTokensBuilder();
        for (let d = 0; d < c.length;) {
          let p = c[d++],
            u = c[d++],
            h = c[d++],
            w = FS(h);
          if (w === void 0) continue;
          let z = LS(h),
            U = t.positionAt(p),
            X = t.positionAt(p + u);
          for (let Z = U.line; Z <= X.line; Z++) {
            let I = Z === U.line ? U.character : 0,
              $ = Z === X.line ? X.character : t.lineAt(Z).text.length;
            l.push(Z, I, $ - I, w, z);
          }
        }
        return l.build();
      }
    };
    it = [];
    it[0] = "class";
    it[1] = "enum";
    it[2] = "interface";
    it[3] = "namespace";
    it[4] = "typeParameter";
    it[5] = "type";
    it[6] = "parameter";
    it[7] = "variable";
    it[8] = "enumMember";
    it[9] = "property";
    it[10] = "function";
    it[11] = "method";
    Nr = [];
    Nr[2] = "async";
    Nr[0] = "declaration";
    Nr[3] = "readonly";
    Nr[1] = "static";
    Nr[5] = "local";
    Nr[4] = "defaultLibrary";
  });
var zo,
  af = x(() => {
    "use strict";

    zo = class {
      constructor() {
        this.requestIds = new WeakMap();
        this.previousSignatureHelpState = new WeakMap();
      }
      startRequest(t) {
        let e = (this.requestIds.get(t) ?? 0) + 1;
        return this.requestIds.set(t, e), e;
      }
      getActiveSignature(t, e, r, n, o) {
        if (e !== this.requestIds.get(t)) return n;
        let s = this.previousSignatureHelpState.get(t),
          a = r.activeSignatureHelp,
          c;
        r.isRetrigger && s && a && this.hasMatchingSignatures(a.signatures, s.signatureLabels) && (c = s.userSelectedSignatureLabel, a.activeSignature !== s.activeSignatureIndex && (c = a.signatures[a.activeSignature]?.label));
        let l = n;
        if (c !== void 0) {
          let d = o.findIndex(p => p.label === c);
          d >= 0 ? l = d : c = void 0;
        }
        return this.previousSignatureHelpState.set(t, {
          activeSignatureIndex: l,
          signatureLabels: o.map(d => d.label),
          userSelectedSignatureLabel: c
        }), l;
      }
      hasMatchingSignatures(t, e) {
        return t.length === e.length && t.every((r, n) => r.label === e[n]);
      }
    };
  });
var cf = {};
ee(cf, {
  register: () => OS
});
function MS(i) {
  switch (i.triggerKind) {
    case ft.SignatureHelpTriggerKind.TriggerCharacter:
      return i.triggerCharacter ? i.isRetrigger ? {
        kind: "retrigger",
        triggerCharacter: i.triggerCharacter
      } : {
        kind: "characterTyped",
        triggerCharacter: i.triggerCharacter
      } : {
        kind: "invoked"
      };
    case ft.SignatureHelpTriggerKind.ContentChange:
      return i.isRetrigger ? {
        kind: "retrigger"
      } : {
        kind: "invoked"
      };
    case ft.SignatureHelpTriggerKind.Invoke:
    default:
      return {
        kind: "invoked"
      };
  }
}
function OS(i, t) {
  return W([H(t, 1, 2)], () => ft.languages.registerSignatureHelpProvider(i.syntax, new rn(t), {
    triggerCharacters: rn.triggerCharacters,
    retriggerCharacters: rn.retriggerCharacters
  }));
}
var ft,
  rn,
  lf = x(() => {
    "use strict";

    ft = v(require("vscode"));
    te();
    ae();
    af();
    ye();
    So();
    rn = class {
      constructor(t) {
        this.client = t;
        this.state = new zo();
      }
      static {
        this.triggerCharacters = ["(", ",", "<"];
      }
      static {
        this.retriggerCharacters = [")"];
      }
      async provideSignatureHelp(t, e, r, n) {
        let o = this.client.toOpenTsFilePath(t);
        if (!o) return;
        let s = this.state.startRequest(t),
          a = {
            ...N.toFileLocationRequestArgs(o, e),
            triggerReason: MS(n)
          },
          c = await this.client.interruptGetErr(() => this.client.execute("signatureHelp", a, r));
        if (c.type !== "response" || !c.body) return;
        let l = c.body,
          d = new ft.SignatureHelp();
        return d.signatures = l.items.map(p => this.convertSignature(p, t.uri)), d.activeSignature = this.state.getActiveSignature(t, s, n, l.selectedItemIndex, d.signatures), d.activeParameter = this.getActiveParameter(l, d.activeSignature), d;
      }
      getActiveParameter(t, e) {
        let r = t.items[e];
        return r?.isVariadic ? Math.min(t.argumentIndex, r.parameters.length - 1) : t.argumentIndex;
      }
      convertSignature(t, e) {
        let r = new ft.SignatureInformation(Xt(t.prefixDisplayParts, this.client), Gi(t.documentation, t.tags.filter(s => s.name !== "param"), this.client, e)),
          n = r.label.length,
          o = Xt(t.separatorDisplayParts, this.client);
        for (let s = 0; s < t.parameters.length; ++s) {
          let a = t.parameters[s],
            c = Xt(a.displayParts, this.client);
          r.parameters.push(new ft.ParameterInformation([n, n + c.length], Gi(a.documentation, [], this.client, e))), n += c.length, r.label += c, s !== t.parameters.length - 1 && (r.label += o, n += o.length);
        }
        return r.label += Xt(t.suffixDisplayParts, this.client), r;
      }
    };
  });
var df = {};
ee(df, {
  register: () => NS
});
function NS(i, t) {
  return Go.languages.registerSelectionRangeProvider(i.syntax, new cc(t));
}
var Go,
  cc,
  pf = x(() => {
    "use strict";

    Go = v(require("vscode"));
    te();
    cc = class i {
      constructor(t) {
        this.client = t;
      }
      async provideSelectionRanges(t, e, r) {
        let n = this.client.toOpenTsFilePath(t);
        if (!n) return;
        let o = {
            file: n,
            locations: e.map(N.toLocation)
          },
          s = await this.client.execute("selectionRange", o, r);
        if (!(s.type !== "response" || !s.body)) return s.body.map(i.convertSelectionRange);
      }
      static convertSelectionRange(t) {
        return new Go.SelectionRange(M.fromTextSpan(t.textSpan), t.parent ? i.convertSelectionRange(t.parent) : void 0);
      }
    };
  });
var uf = {};
ee(uf, {
  register: () => qS
});
function qS(i, t) {
  function e(r) {
    ue.commands.executeCommand("setContext", nn.context, r ?? i.apiVersion.gte(nn.minVersion));
  }
  return e(), t.register(new nn(i)), ue.Disposable.from(i.onTsServerStarted(() => e()), new ue.Disposable(() => e(!1)));
}
var ue,
  nn,
  ff = x(() => {
    "use strict";

    ue = v(require("vscode"));
    lt();
    xe();
    te();
    nn = class i {
      constructor(t) {
        this.client = t;
        this.id = "typescript.goToSourceDefinition";
      }
      static {
        this.context = "tsSupportsSourceDefinition";
      }
      static {
        this.minVersion = _.v470;
      }
      async execute() {
        if (this.client.apiVersion.lt(i.minVersion)) {
          ue.window.showErrorMessage(ue.l10n.t("Go to Source Definition failed. Requires TypeScript 4.7+."));
          return;
        }
        let t = ue.window.activeTextEditor;
        if (!t) {
          ue.window.showErrorMessage(ue.l10n.t("Go to Source Definition failed. No resource provided."));
          return;
        }
        let e = t.document.uri,
          r = await ue.workspace.openTextDocument(e);
        if (!wt(r)) {
          ue.window.showErrorMessage(ue.l10n.t("Go to Source Definition failed. Unsupported file type."));
          return;
        }
        let n = this.client.toOpenTsFilePath(r);
        if (!n) {
          ue.window.showErrorMessage(ue.l10n.t("Go to Source Definition failed. Unknown file type."));
          return;
        }
        await ue.window.withProgress({
          location: ue.ProgressLocation.Window,
          title: ue.l10n.t("Finding source definitions")
        }, async (o, s) => {
          let a = t.selection.anchor,
            c = N.toFileLocationRequestArgs(n, a),
            l = await this.client.execute("findSourceDefinition", c, s);
          if (l.type === "response" && l.body) {
            let d = l.body.map(p => _e.fromTextSpan(this.client.toResource(p.file), p));
            if (d.length) {
              d.length === 1 ? ue.commands.executeCommand("vscode.open", d[0].uri.with({
                fragment: `L${d[0].range.start.line + 1},${d[0].range.start.character + 1}`
              })) : ue.commands.executeCommand("editor.action.showReferences", e, a, d);
              return;
            }
          }
          ue.window.showErrorMessage(ue.l10n.t("No source definitions found."));
        });
      }
    };
  });
var gf = {};
ee(gf, {
  register: () => jS
});
function VS(i, t) {
  return new Gt(() => {
    let e = be.window.activeTextEditor;
    return !e || !be.languages.match(i, e.document) ? !1 : !!y("autoClosingTags.enabled", !0, {
      scope: e.document,
      fallbackSection: t.id,
      fallbackSubSectionNameOverride: "autoClosingTags"
    });
  }, e => be.Disposable.from(be.window.onDidChangeActiveTextEditor(e), be.workspace.onDidOpenTextDocument(e), be.workspace.onDidChangeConfiguration(e)));
}
function jS(i, t, e) {
  return W([VS(i.syntax, t)], () => new lc(e));
}
var be,
  lc,
  mf = x(() => {
    "use strict";

    be = v(require("vscode"));
    te();
    le();
    ve();
    ye();
    lc = class extends A {
      constructor(e) {
        super();
        this.client = e;
        this._disposed = !1;
        this._timeout = void 0;
        this._cancel = void 0;
        be.workspace.onDidChangeTextDocument(r => this.onDidChangeTextDocument(r), null, this._disposables);
      }
      dispose() {
        super.dispose(), this._disposed = !0, this._timeout && (clearTimeout(this._timeout), this._timeout = void 0), this._cancel && (this._cancel.cancel(), this._cancel.dispose(), this._cancel = void 0);
      }
      onDidChangeTextDocument({
        document: e,
        contentChanges: r,
        reason: n
      }) {
        if (r.length === 0 || n === be.TextDocumentChangeReason.Undo || n === be.TextDocumentChangeReason.Redo) return;
        let o = be.window.activeTextEditor?.document;
        if (e !== o) return;
        let s = this.client.toOpenTsFilePath(e);
        if (!s) return;
        typeof this._timeout < "u" && clearTimeout(this._timeout), this._cancel && (this._cancel.cancel(), this._cancel.dispose(), this._cancel = void 0);
        let a = r[r.length - 1],
          c = a.text[a.text.length - 1];
        if (a.rangeLength > 0 || c !== ">" && c !== "/" || (a.range.start.character > 0 ? e.getText(new be.Range(a.range.start.translate({
          characterDelta: -1
        }), a.range.start)) : "") === ">") return;
        let d = e.version;
        this._timeout = setTimeout(async () => {
          if (this._timeout = void 0, this._disposed) return;
          let p = a.text.split(/\r\n|\n/g),
            u = p.length <= 1 ? a.range.start.translate({
              characterDelta: a.text.length
            }) : new be.Position(a.range.start.line + p.length - 1, p[p.length - 1].length),
            h = N.toFileLocationRequestArgs(s, u);
          this._cancel = new be.CancellationTokenSource();
          let w = await this.client.execute("jsxClosingTag", h, this._cancel.token);
          if (w.type !== "response" || !w.body || this._disposed) return;
          let z = be.window.activeTextEditor;
          if (!z) return;
          let U = w.body,
            X = z.document;
          e === X && X.version === d && z.insertSnippet(this.getTagSnippet(U), this.getInsertionPositions(z, u));
        }, 100);
      }
      getTagSnippet(e) {
        let r = new be.SnippetString();
        return r.appendPlaceholder("", 0), r.appendText(e.newText), r;
      }
      getInsertionPositions(e, r) {
        let n = e.selections.map(o => o.active);
        return n.some(o => o.isEqual(r)) ? n : r;
      }
    };
  });
var vf = {};
ee(vf, {
  default: () => on,
  register: () => US
});
function US(i, t) {
  return W([H(t, 1, 2)], () => hf.languages.registerTypeDefinitionProvider(i.syntax, new on(t)));
}
var hf,
  on,
  yf = x(() => {
    "use strict";

    hf = v(require("vscode"));
    ae();
    Ro();
    ye();
    on = class extends Qt {
      provideTypeDefinition(t, e, r) {
        return this.getSymbolLocations("typeDefinition", t, e, r);
      }
    };
  });
var Qo = O((Gw, Sf) => {
  "use strict";

  var KS = require("child_process").spawn;
  function $S(i, t, e, r) {
    typeof e == "function" && (r = e, e = void 0);
    let n = !1,
      o = KS(i, t, e),
      s = "",
      a = "";
    o.stdout.on("data", function (c) {
      s += c.toString();
    }), o.stderr.on("data", function (c) {
      a += c.toString();
    }), o.on("error", function (c) {
      n || (n = !0, r(new Error(c)));
    }), o.on("close", function (c, l) {
      if (!n) {
        if (n = !0, a) return r(new Error(a));
        r(null, s, c);
      }
    });
  }
  Sf.exports = $S;
});
var gi = O((Jw, Cf) => {
  "use strict";

  var fi = {},
    qr = {},
    sn = {},
    pc = 0,
    Ot = null;
  function BS(i, t) {
    if (!(t <= 0)) return qr[i] !== void 0 && (fi[i] = Date.now() + (t || 6e4)), qr[i];
  }
  function HS(i, t, e, r) {
    t === void 0 || e <= 0 || (fi[i] = Date.now() + (e || 6e4), qr[i] === void 0 && (pc++, bf(e)), qr[i] = t, r && (sn[i] = r));
  }
  function bf(i) {
    if (pc > 0) {
      Ot === null && (Ot = setInterval(zS, (i || 6e4) / 2), typeof Ot.unref == "function" && Ot.unref());
      return;
    }
    Ot !== null && (clearInterval(Ot), Ot = null);
  }
  function zS() {
    let i = Date.now(),
      t = Object.keys(fi);
    for (let e = 0; e < t.length; e++) {
      let r = t[e];
      fi[r] < i && (pc--, sn[r] && sn[r](qr[r]), delete qr[r], delete fi[r], delete sn[r]);
    }
    bf();
  }
  function dc(i) {
    for (let t in i) delete i[t];
  }
  function GS() {
    Ot !== null && (clearInterval(Ot), Ot = null), dc(qr), dc(fi), dc(sn);
  }
  Cf.exports = {
    get: BS,
    set: HS,
    clear: GS
  };
});
var Rf = O((Xw, wf) => {
  "use strict";

  var xf = require("os"),
    JS = Qo(),
    Tf = gi(),
    Yo = xf.platform();
  function Pf(i, t) {
    let e = 0,
      r = i.split(/-|:|\./),
      n = r.length - 1;
    return n >= 0 && t && Yo === "darwin" && (e += parseInt(r[n--], 10) * 10), n >= 0 && (e += parseInt(r[n--], 10) * 1e3), n >= 0 && (e += parseInt(r[n--], 10) * 6e4), n >= 0 && (e += parseInt(r[n--], 10) * 36e5), n >= 0 && (e += parseInt(r[n--], 10) * 864e5), e;
  }
  function XS(i, t, e) {
    let r = i.join(","),
      n = ["-o", "etime,pid,ppid,pcpu,rss,time", "-p", r];
    (Yo === "aix" || Yo === "os400") && (n = ["-o", "etime,pid,ppid,pcpu,rssize,time", "-p", r]), JS("ps", n, function (o, s, a) {
      if (o) return Yo === "os390" && /no matching processes found/.test(o) && (o = new Error("No matching pid found"), o.code = "ENOENT"), e(o);
      if (a === 1) {
        let d = new Error("No matching pid found");
        return d.code = "ENOENT", e(d);
      }
      if (a !== 0) return e(new Error("pidusage ps command exited with code " + a));
      let c = Date.now();
      s = s.split(xf.EOL);
      let l = {};
      for (let d = 1; d < s.length; d++) {
        let p = s[d].trim().split(/\s+/);
        if (!p || p.length !== 6) continue;
        let u = parseInt(p[1], 10),
          h = Tf.get(u, t.maxage);
        h === void 0 && (h = {});
        let w = parseInt(p[2], 10),
          z = parseInt(p[4], 10) * 1024,
          U = Pf(p[0]),
          X = Pf(p[5], !0),
          Z = X - (h.ctime || 0),
          I = Math.abs(h.elapsed !== void 0 ? U - h.elapsed : U),
          $ = I > 0 ? Z / I * 100 : 0;
        l[u] = {
          cpu: $,
          memory: z,
          ppid: w,
          pid: u,
          ctime: X,
          elapsed: U,
          timestamp: c
        }, Tf.set(u, l[u], t.maxage);
      }
      e(null, l);
    });
  }
  wf.exports = XS;
});
var uc = O((Qw, kf) => {
  function QS(i, t, e) {
    typeof t == "function" && (e = t, t = {});
    let r;
    Array.isArray(i) || (r = Object.keys(i));
    let n = r ? r.length : i.length,
      o = n,
      s = r ? {} : [];
    function a(c, l, d) {
      s[c] = d, (--o === 0 || l && !t.graceful) && (t.graceful && l && n > 1 && (l = null), e && e(l, s), e = null);
    }
    r ? r.forEach(function (c) {
      i[c](function (l, d) {
        a(c, l, d);
      });
    }) : i.forEach(function (c, l) {
      c(function (d, p) {
        a(l, d, p);
      });
    });
  }
  kf.exports = QS;
});
var _f = O((Yw, Af) => {
  var YS = require("os"),
    ZS = require("fs"),
    eb = require("child_process").exec,
    Df = uc();
  function tb(i, t) {
    if (i !== null) {
      If(function (e, r) {
        if (e) return t(e);
        i.uptime = r, t(null, i);
      });
      return;
    }
    Df([rb, If], function (e, r) {
      if (e) return t(e);
      i = {
        clockTick: r[0].clockTick,
        pageSize: r[0].pageSize,
        uptime: r[1]
      }, t(null, i);
    });
  }
  Af.exports = tb;
  function If(i) {
    ZS.readFile("/proc/uptime", "utf8", function (t, e) {
      return t || e === void 0 ? (process.env.PIDUSAGE_SILENT || console.warn("[pidusage] We couldn't find uptime from /proc/uptime, using os.uptime() value"), i(null, YS.uptime() || new Date() / 1e3)) : i(null, parseFloat(e.split(" ")[0]));
    });
  }
  function rb(i) {
    Df([function (e) {
      Ef("CLK_TCK", {
        default: 100
      }, e);
    }, function (e) {
      Ef("PAGESIZE", {
        default: 4096
      }, e);
    }], function (t, e) {
      if (t) return i(t);
      i(null, {
        clockTick: e[0],
        pageSize: e[1]
      });
    });
  }
  function Ef(i, t, e) {
    typeof t == "function" && (e = t, t = {
      default: ""
    }), eb("getconf " + i, function (r, n, o) {
      return r !== null ? (process.env.PIDUSAGE_SILENT || console.error('Error while calling "getconf ' + i + '"', r), e(null, t.default)) : (n = parseInt(n), isNaN(n) ? e(null, t.default) : e(null, n));
    });
  }
});
var Mf = O((fc, Lf) => {
  var Zo = require("buffer"),
    Nt = Zo.Buffer;
  function Ff(i, t) {
    for (var e in i) t[e] = i[e];
  }
  Nt.from && Nt.alloc && Nt.allocUnsafe && Nt.allocUnsafeSlow ? Lf.exports = Zo : (Ff(Zo, fc), fc.Buffer = Vr);
  function Vr(i, t, e) {
    return Nt(i, t, e);
  }
  Vr.prototype = Object.create(Nt.prototype);
  Ff(Nt, Vr);
  Vr.from = function (i, t, e) {
    if (typeof i == "number") throw new TypeError("Argument must not be a number");
    return Nt(i, t, e);
  };
  Vr.alloc = function (i, t, e) {
    if (typeof i != "number") throw new TypeError("Argument must be a number");
    var r = Nt(i);
    return t !== void 0 ? typeof e == "string" ? r.fill(t, e) : r.fill(t) : r.fill(0), r;
  };
  Vr.allocUnsafe = function (i) {
    if (typeof i != "number") throw new TypeError("Argument must be a number");
    return Nt(i);
  };
  Vr.allocUnsafeSlow = function (i) {
    if (typeof i != "number") throw new TypeError("Argument must be a number");
    return Zo.SlowBuffer(i);
  };
});
var Uf = O((Zw, jf) => {
  var mc = require("fs"),
    ib = require("path"),
    nb = _f(),
    ob = uc(),
    Of = gi(),
    Zt = null,
    Nf = Mf().Buffer,
    gc = 1024;
  function sb() {}
  function ab(i, t, e) {
    if (t.fd) return e(null, t.fd);
    mc.open(i, "r", e);
  }
  function cb(i) {
    i.fd && mc.close(i.fd, sb);
  }
  function qf(i, t, e) {
    let r = !1;
    typeof t == "function" && (e = t, t = Nf.alloc(gc), r = !0), mc.read(i, t, 0, gc, 0, function (n, o, s) {
      if (n) {
        e(n);
        return;
      }
      let a = Nf.concat([t, s], r ? o : t.length + o);
      if (o === gc) {
        qf(i, a, e);
        return;
      }
      e(null, t);
    });
  }
  function Vf(i, t, e) {
    let r = Of.get(i, t.maxage),
      n = !1;
    r === void 0 && (n = !0, r = {}), ab(ib.join("/proc", "" + i, "stat"), r, function (o, s) {
      if (o) return o.code === "ENOENT" && (o.message = "No matching pid found"), e(o, null);
      if (o) return e(o);
      qf(s, function (a, c) {
        if (a) return e(a);
        let l = c.toString("utf8"),
          d = Date.now(),
          p = l.lastIndexOf(")");
        l = l.substr(p + 2).split(" ");
        let u = {
            ppid: parseInt(l[1]),
            utime: parseFloat(l[11]) * 1e3 / Zt.clockTick,
            stime: parseFloat(l[12]) * 1e3 / Zt.clockTick,
            cutime: parseFloat(l[13]) * 1e3 / Zt.clockTick,
            cstime: parseFloat(l[14]) * 1e3 / Zt.clockTick,
            start: parseFloat(l[19]) * 1e3 / Zt.clockTick,
            rss: parseFloat(l[21]),
            uptime: Zt.uptime * 1e3,
            fd: s
          },
          h = u.rss * Zt.pageSize,
          w = t.childrens ? u.cutime + u.cstime : 0,
          z = u.stime - (r.stime || 0) + u.utime - (r.utime || 0) + w,
          U = Math.abs(r.uptime !== void 0 ? u.uptime - r.uptime : u.start - u.uptime),
          X = U > 0 ? z / U * 100 : 0;
        return Of.set(i, u, t.maxage, cb), n ? Vf(i, t, e) : e(null, {
          cpu: X,
          memory: h,
          ctime: u.utime + u.stime,
          elapsed: u.uptime - u.start,
          timestamp: d,
          pid: i,
          ppid: u.ppid
        });
      });
    });
  }
  function lb(i, t, e) {
    nb(Zt, function (r, n) {
      if (r) return e(r);
      Zt = n;
      let o = {};
      i.forEach(function (s, a) {
        o[s] = function (c) {
          Vf(s, t, c);
        };
      }), ob(o, {
        graceful: !0
      }, e);
    });
  }
  jf.exports = lb;
});
var Hf = O((eR, Bf) => {
  "use strict";

  var Wf = require("os"),
    db = Qo(),
    Kf = gi();
  function pb(i) {
    let t = i.substring(0, 4),
      e = i.substring(4, 6),
      r = i.substring(6, 8),
      n = i.substring(8, 10),
      o = i.substring(10, 12),
      s = i.substring(12, 14),
      a = i.substring(15, 21),
      c = i.substring(21, 22),
      l = parseInt(i.substring(22, 25), 10),
      d = Math.floor(l / 60),
      p = l % 60;
    return new Date(t + "-" + e + "-" + r + "T" + n + ":" + o + ":" + s + "." + a + c + (d > 9 ? d : "0" + d) + (p > 9 ? p : "0" + p));
  }
  function $f(i, t, e) {
    let r = "ProcessId=" + i[0];
    for (let o = 1; o < i.length; o++) r += " or ProcessId=" + i[o];
    let n = ["PROCESS", "where", '"' + r + '"', "get", "CreationDate,KernelModeTime,ParentProcessId,ProcessId,UserModeTime,WorkingSetSize"];
    db("wmic", n, {
      windowsHide: !0,
      windowsVerbatimArguments: !0
    }, function (o, s, a) {
      if (o) {
        if (o.message.indexOf("No Instance(s) Available.") !== -1) {
          let u = new Error("No matching pid found");
          return u.code = "ENOENT", e(u);
        }
        return e(o);
      }
      if (a !== 0) return e(new Error("pidusage wmic command exited with code " + a));
      let c = Date.now(),
        l = Math.floor(Wf.uptime() || c / 1e3);
      s = s.split(Wf.EOL);
      let d = !1,
        p = {};
      for (let u = 1; u < s.length; u++) {
        let h = s[u].trim().split(/\s+/);
        if (!h || h.length !== 6) continue;
        let w = pb(h[0]),
          z = parseInt(h[2], 10),
          U = parseInt(h[3], 10),
          X = Math.round(parseInt(h[1], 10) / 1e4),
          Z = Math.round(parseInt(h[4], 10) / 1e4),
          I = parseInt(h[5], 10),
          $ = Kf.get(U, t.maxage);
        $ === void 0 && (d = !0, $ = {
          ctime: X + Z,
          uptime: l
        });
        let he = (X + Z - $.ctime) / 1e3,
          K = l - $.uptime,
          V = K > 0 ? he / K * 100 : 0;
        Kf.set(U, {
          ctime: Z + X,
          uptime: l
        }, t.maxage), p[U] = {
          cpu: V,
          memory: I,
          ppid: z,
          pid: U,
          ctime: Z + X,
          elapsed: c - w.getTime(),
          timestamp: c
        };
      }
      if (d) return $f(i, t, function (u, h) {
        if (u) return e(u);
        e(null, Object.assign(p, h));
      });
      e(null, p);
    });
  }
  Bf.exports = $f;
});
var Qf = O((tR, Xf) => {
  "use strict";

  var zf = require("os"),
    ub = Qo(),
    Gf = gi();
  function fb(i) {
    let t = i.substring(0, 4),
      e = i.substring(4, 6),
      r = i.substring(6, 8),
      n = i.substring(8, 10),
      o = i.substring(10, 12),
      s = i.substring(12, 14),
      a = i.substring(15, 21),
      c = i.substring(21, 22),
      l = parseInt(i.substring(22, 25), 10),
      d = Math.floor(l / 60),
      p = l % 60;
    return new Date(t + "-" + e + "-" + r + "T" + n + ":" + o + ":" + s + "." + a + c + (d > 9 ? d : "0" + d) + (p > 9 ? p : "0" + p));
  }
  function Jf(i, t, e) {
    let r = "ProcessId=" + i[0];
    for (let s = 1; s < i.length; s++) r += " or ProcessId=" + i[s];
    let o = ["win32_process", "-Filter", "'" + r + "'", "| select " + "CreationDate,KernelModeTime,ParentProcessId,ProcessId,UserModeTime,WorkingSetSize", "| format-table"];
    ub("gwmi", o, {
      windowsHide: !0,
      windowsVerbatimArguments: !0,
      shell: "powershell.exe"
    }, function (s, a, c) {
      if (s) {
        if (s.message.indexOf("No Instance(s) Available.") !== -1) {
          let w = new Error("No matching pid found");
          return w.code = "ENOENT", e(w);
        }
        return e(s);
      }
      if (c !== 0) return e(new Error("pidusage gwmi command exited with code " + c));
      let l = Date.now(),
        d = Math.floor(zf.uptime() || l / 1e3);
      a = a.split(zf.EOL).slice(1);
      let p = a.findIndex(w => !!w);
      if (a = a.slice(p + 2), !a.length) {
        let w = new Error("No matching pid found");
        return w.code = "ENOENT", e(w);
      }
      let u = !1,
        h = {};
      for (let w = 0; w < a.length; w++) {
        let z = a[w].trim().split(/\s+/);
        if (!z || z.length === 1) continue;
        let U = fb(z[0]),
          X = parseInt(z[2], 10),
          Z = parseInt(z[3], 10),
          I = Math.round(parseInt(z[1], 10) / 1e4),
          $ = Math.round(parseInt(z[4], 10) / 1e4),
          he = parseInt(z[5], 10),
          K = Gf.get(Z, t.maxage);
        K === void 0 && (u = !0, K = {
          ctime: I + $,
          uptime: d
        });
        let V = (I + $ - K.ctime) / 1e3,
          He = d - K.uptime,
          Ae = He > 0 ? V / He * 100 : 0;
        Gf.set(Z, {
          ctime: $ + I,
          uptime: d
        }, t.maxage), h[Z] = {
          cpu: Ae,
          memory: he,
          ppid: X,
          pid: Z,
          ctime: $ + I,
          elapsed: l - U.getTime(),
          timestamp: l
        };
      }
      if (u) return Jf(i, t, function (w, z) {
        if (w) return e(w);
        e(null, Object.assign(h, z));
      });
      e(null, h);
    });
  }
  Xf.exports = Jf;
});
var tg = O((rR, eg) => {
  "use strict";

  var gb = require("fs"),
    Yf = require("os"),
    mb = require("child_process").spawn,
    hc = {
      ps: () => Rf(),
      procfile: () => Uf(),
      wmic: () => Hf(),
      gwmi: () => Qf()
    },
    hb = {
      aix: "ps",
      os400: "ps",
      android: "procfile",
      alpine: "procfile",
      darwin: "ps",
      freebsd: "ps",
      os390: "ps",
      linux: "procfile",
      netbsd: "procfile",
      openbsd: "ps",
      sunos: "ps",
      win: "wmic"
    },
    mi = Yf.platform();
  gb.existsSync("/etc/alpine-release") && (mi = "alpine");
  mi.match(/^win/) && (mi = "win");
  var Zf;
  try {
    Zf = hc[hb[mi]]();
  } catch {}
  function vb(i, t, e) {
    let r = Zf;
    if (mi !== "win" && t.usePs === !0 && (r = hc.ps()), mi === "win") {
      let o;
      try {
        o = mb("wmic", function (s) {
          if (s) throw new Error(s);
        });
      } catch {
        r = hc.gwmi();
      } finally {
        o && o.kill();
      }
    }
    if (r === void 0) return e(new Error(Yf.platform() + " is not supported yet, please open an issue (https://github.com/soyuka/pidusage)"));
    let n = !1;
    if (Array.isArray(i) || (n = !0, i = [i]), i.length === 0) return e(new TypeError("You must provide at least one pid"));
    for (let o = 0; o < i.length; o++) if (i[o] = parseInt(i[o], 10), isNaN(i[o]) || i[o] < 0) return e(new TypeError("One of the pids provided is invalid"));
    r(i, t, function (o, s) {
      if (o) return e(o);
      n ? e(null, s[i[0]]) : e(null, s);
    });
  }
  eg.exports = vb;
});
var ig = O((iR, vc) => {
  "use strict";

  var rg = tg();
  function yb(i, t, e) {
    if (typeof t == "function" && (e = t, t = {}), t === void 0 && (t = {}), t = Object.assign({
      usePs: /^true$/i.test(process.env.PIDUSAGE_USE_PS),
      maxage: process.env.PIDUSAGE_MAXAGE
    }, t), typeof e == "function") {
      rg(i, t, e);
      return;
    }
    return new Promise(function (r, n) {
      rg(i, t, function (o, s) {
        if (o) return n(o);
        r(s);
      });
    });
  }
  vc.exports = yb;
  vc.exports.clear = gi().clear;
});
var mg = {};
ee(mg, {
  register: () => Db
});
async function Eb(i) {
  try {
    return (await re.workspace.fs.stat(i)).type === re.FileType.Directory;
  } catch {
    return !1;
  }
}
function Db(i, t, e) {
  return W([H(i, 2)], () => new _c(i, t, e));
}