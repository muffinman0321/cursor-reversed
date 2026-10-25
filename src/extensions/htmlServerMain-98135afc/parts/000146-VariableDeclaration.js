var Ol,
  gC,
  p_ = J(() => {
    "use strict";

    sa();
    Yu();
    Uu();
    Ol = class {
      constructor(e) {
        this.dataProviders = [], this.setDataProviders(e.useDefaultDataProvider !== !1, e.customDataProviders || []);
      }
      setDataProviders(e, n) {
        this.dataProviders = [], e && this.dataProviders.push(new Jr("html5", Ju)), this.dataProviders.push(...n);
      }
      getDataProviders() {
        return this.dataProviders;
      }
      isVoidElement(e, n) {
        return !!e && Ew(n, e.toLowerCase(), (i, r) => i.localeCompare(r)) >= 0;
      }
      getVoidElements(e) {
        let n = Array.isArray(e) ? e : this.getDataProviders().filter(r => r.isApplicable(e)),
          i = [];
        return n.forEach(r => {
          r.provideTags().filter(s => s.void).forEach(s => i.push(s.name));
        }), i.sort();
      }
      isPathAttribute(e, n) {
        if (n === "src" || n === "href") return !0;
        let i = gC[e];
        return i ? typeof i == "string" ? i === n : i.indexOf(n) !== -1 : !1;
      }
    }, gC = {
      a: "href",
      area: "href",
      body: "background",
      blockquote: "cite",
      del: "cite",
      form: "action",
      frame: ["src", "longdesc"],
      img: ["src", "longdesc"],
      ins: "cite",
      link: "href",
      object: "data",
      q: "cite",
      script: "src",
      audio: "src",
      button: "formaction",
      command: "icon",
      embed: "src",
      html: "manifest",
      input: ["src", "formaction"],
      source: "src",
      track: "src",
      video: ["src", "poster"]
    };
  });
function m_(t = bC) {
  let e = new Ol(t),
    n = new Dl(t, e),
    i = new Ml(t, e),
    r = new kl(e),
    s = new Pl(r),
    a = new Il(e),
    l = new Rl(e);
  return {
    setDataProviders: e.setDataProviders.bind(e),
    createScanner: Ve,
    parseHTMLDocument: r.parseDocument.bind(r),
    doComplete: i.doComplete.bind(i),
    doComplete2: i.doComplete2.bind(i),
    setCompletionParticipants: i.setCompletionParticipants.bind(i),
    doHover: n.doHover.bind(n),
    format: Jw,
    findDocumentHighlights: t_,
    findDocumentLinks: l.findDocumentLinks.bind(l),
    findDocumentSymbols: i_,
    findDocumentSymbols2: Gu,
    getFoldingRanges: a.getFoldingRanges.bind(a),
    getSelectionRanges: s.getSelectionRanges.bind(s),
    doQuoteComplete: i.doQuoteComplete.bind(i),
    doTagComplete: i.doTagComplete.bind(i),
    doRename: a_,
    findMatchingTagPosition: l_,
    findOnTypeRenameRanges: Ku,
    findLinkedEditingRanges: Ku
  };
}
function zl(t, e) {
  return new Jr(t, e);
}
var bC,
  Nl = J(() => {
    "use strict";

    On();
    Mw();
    zw();
    Lw();
    Yw();
    Xw();
    n_();
    s_();
    o_();
    c_();
    h_();
    d_();
    u_();
    sa();
    p_();
    Yu();
    Ct();
    bC = {};
  });
function Nn(t, e, n) {
  let i = {},
    r = 0,
    s;
  return e > 0 && (s = setInterval(() => {
    let a = Date.now() - e * 1e3,
      l = Object.keys(i);
    for (let o of l) i[o].cTime < a && (delete i[o], r--);
  }, e * 1e3)), {
    get(a) {
      let l = a.version,
        o = a.languageId,
        c = i[a.uri];
      if (c && c.version === l && c.languageId === o) return c.cTime = Date.now(), c.languageModel;
      let h = n(a);
      if (i[a.uri] = {
        languageModel: h,
        version: l,
        languageId: o,
        cTime: Date.now()
      }, c || r++, r === t) {
        let d = Number.MAX_VALUE,
          u = null;
        for (let b in i) {
          let M = i[b];
          M.cTime < d && (u = b, d = M.cTime);
        }
        u && (delete i[u], r--);
      }
      return h;
    },
    onDocumentRemoved(a) {
      let l = a.uri;
      i[l] && (delete i[l], r--);
    },
    dispose() {
      typeof s < "u" && (clearInterval(s), s = void 0, i = {}, r = 0);
    }
  };
}
var oa = J(() => {
  "use strict";
});
function g_(t, e) {
  let n = [],
    i = t.createScanner(e.getText()),
    r = "",
    s = null,
    a,
    l = [],
    o = i.scan();
  for (; o !== U.EOS;) {
    switch (o) {
      case U.StartTag:
        r = i.getTokenText(), s = null, a = "javascript";
        break;
      case U.Styles:
        n.push({
          languageId: "css",
          start: i.getTokenOffset(),
          end: i.getTokenEnd()
        });
        break;
      case U.Script:
        n.push({
          languageId: a,
          start: i.getTokenOffset(),
          end: i.getTokenEnd()
        });
        break;
      case U.AttributeName:
        s = i.getTokenText();
        break;
      case U.AttributeValue:
        if (s === "src" && r.toLowerCase() === "script") {
          let c = i.getTokenText();
          (c[0] === "'" || c[0] === '"') && (c = c.substr(1, c.length - 1)), l.push(c);
        } else if (s === "type" && r.toLowerCase() === "script") /["'](module|(text|application)\/(java|ecma)script|text\/babel)["']/.test(i.getTokenText()) ? a = "javascript" : /["']text\/typescript["']/.test(i.getTokenText()) ? a = "typescript" : a = void 0;else {
          let c = xC(s);
          if (c) {
            let h = i.getTokenOffset(),
              d = i.getTokenEnd(),
              u = e.getText()[h];
            (u === "'" || u === '"') && (h++, d--), n.push({
              languageId: c,
              start: h,
              end: d,
              attributeValue: !0
            });
          }
        }
        s = null;
        break;
    }
    o = i.scan();
  }
  return {
    getLanguageRanges: c => wC(e, n, c),
    getEmbeddedDocument: (c, h) => SC(e, n, c, h),
    getLanguageAtPosition: c => vC(e, n, c),
    getLanguagesInDocument: () => _C(e, n),
    getImportedScripts: () => l
  };
}
function wC(t, e, n) {
  let i = [],
    r = n ? n.start : L.Position.create(0, 0),
    s = n ? t.offsetAt(n.start) : 0,
    a = n ? t.offsetAt(n.end) : t.getText().length;
  for (let l of e) if (l.end > s && l.start < a) {
    let o = Math.max(l.start, s),
      c = t.positionAt(o);
    s < l.start && i.push({
      start: r,
      end: c,
      languageId: "html"
    });
    let h = Math.min(l.end, a),
      d = t.positionAt(h);
    h > l.start && i.push({
      start: c,
      end: d,
      languageId: l.languageId,
      attributeValue: l.attributeValue
    }), s = h, r = d;
  }
  if (s < a) {
    let l = n ? n.end : t.positionAt(a);
    i.push({
      start: r,
      end: l,
      languageId: "html"
    });
  }
  return i;
}
function _C(t, e) {
  let n = [];
  for (let i of e) if (i.languageId && n.indexOf(i.languageId) === -1 && (n.push(i.languageId), n.length === 3)) return n;
  return n.push("html"), n;
}
function vC(t, e, n) {
  let i = t.offsetAt(n);
  for (let r of e) if (r.start <= i) {
    if (i <= r.end) return r.languageId;
  } else break;
  return "html";
}
function SC(t, e, n, i) {
  let r = 0,
    s = t.getText(),
    a = "",
    l = "";
  for (let o of e) o.languageId === n && (!i || !o.attributeValue) && (a = f_(a, r, o.start, s, l, yC(o)), a += CC(o, s.substring(o.start, o.end)), r = o.end, l = FC(o));
  return a = f_(a, r, s.length, s, l, ""), ft.create(t.uri, n, t.version, a);
}
function yC(t) {
  if (t.attributeValue) switch (t.languageId) {
    case "css":
      return Xu + "{";
  }
  return "";
}
function FC(t) {
  if (t.attributeValue) switch (t.languageId) {
    case "css":
      return "}";
    case "javascript":
      return ";";
  }
  return "";
}
function CC(t, e) {
  if (!t.attributeValue && t.languageId === "javascript") return e.replace("<!--", "/* ").replace("-->", " */");
  if (t.languageId === "css") {
    let n = /(&quot;|&#34;)/g;
    return e.replace(n, (i, r, s) => {
      let a = " ".repeat(i.length - 1),
        l = e[s + i.length];
      return !l || l.includes(" ") ? `${a}"` : `"${a}`;
    });
  }
  return e;
}
function f_(t, e, n, i, r, s) {
  t += r;
  let a = -r.length;
  for (let l = e; l < n; l++) {
    let o = i[l];
    o === `
` || o === "\r" ? (a = 0, t += o) : a++;
  }
  return t = AC(t, " ", a - s.length), t += s, t;
}
function AC(t, e, n) {
  for (; n > 0;) n & 1 && (t += e), n >>= 1, e += e;
  return t;
}
function xC(t) {
  let e = t.match(/^(style)$|^(on\w+)$/i);
  return e ? e[1] ? "css" : "javascript" : null;
}
var Xu,
  Zu = J(() => {
    "use strict";

    Ln();
    Xu = "__";
  });
function b_(t, e, n) {
  let i = Nn(10, 60, s => e.get(s).getEmbeddedDocument("css")),
    r = Nn(10, 60, s => t.parseStylesheet(s));
  return {
    getId() {
      return "css";
    },
    async doValidation(s, a = n.settings) {
      let l = i.get(s);
      return t.doValidation(l, r.get(l), a && a.css);
    },
    async doComplete(s, a, l, o = n.settings) {
      let c = i.get(s),
        h = r.get(c);
      return t.doComplete2(c, a, h, l, o?.css?.completion) || L.CompletionList.create();
    },
    async doHover(s, a, l = n.settings) {
      let o = i.get(s);
      return t.doHover(o, a, r.get(o), l?.css?.hover);
    },
    async findDocumentHighlight(s, a) {
      let l = i.get(s);
      return t.findDocumentHighlights(l, a, r.get(l));
    },
    async findDocumentSymbols(s) {
      let a = i.get(s);
      return t.findDocumentSymbols(a, r.get(a)).filter(l => l.name !== Xu);
    },
    async findDefinition(s, a) {
      let l = i.get(s);
      return t.findDefinition(l, a, r.get(l));
    },
    async findReferences(s, a) {
      let l = i.get(s);
      return t.findReferences(l, a, r.get(l));
    },
    async findDocumentColors(s) {
      let a = i.get(s);
      return t.findDocumentColors(a, r.get(a));
    },
    async getColorPresentations(s, a, l) {
      let o = i.get(s);
      return t.getColorPresentations(o, r.get(o), a, l);
    },
    async getFoldingRanges(s) {
      let a = i.get(s);
      return t.getFoldingRanges(a, {});
    },
    async getSelectionRange(s, a) {
      let l = i.get(s);
      return t.getSelectionRanges(l, [a], r.get(l))[0];
    },
    onDocumentRemoved(s) {
      i.onDocumentRemoved(s), r.onDocumentRemoved(s);
    },
    dispose() {
      i.dispose(), r.dispose();
    }
  };
}
var w_ = J(() => {
  "use strict";

  oa();
  Ln();
  Zu();
});
function __(t, e) {
  let n = Nn(10, 60, i => t.parseHTMLDocument(i));
  return {
    getId() {
      return "html";
    },
    async getSelectionRange(i, r) {
      return t.getSelectionRanges(i, [r])[0];
    },
    doComplete(i, r, s, a = e.settings) {
      let l = a?.html,
        o = Ll(l?.suggest, {});
      o.hideAutoCompleteProposals = l?.autoClosingTags === !0, o.attributeDefaultValue = l?.completion?.attributeDefaultValue ?? "doublequotes";
      let c = n.get(i);
      return t.doComplete2(i, r, c, s, o);
    },
    async doHover(i, r, s) {
      return t.doHover(i, r, n.get(i), s?.html?.hover);
    },
    async findDocumentHighlight(i, r) {
      return t.findDocumentHighlights(i, r, n.get(i));
    },
    async findDocumentLinks(i, r) {
      return t.findDocumentLinks(i, r);
    },
    async findDocumentSymbols(i) {
      return t.findDocumentSymbols(i, n.get(i));
    },
    async format(i, r, s, a = e.settings) {
      let l = Ll(a?.html?.format, {});
      return l.contentUnformatted ? l.contentUnformatted = l.contentUnformatted + ",script" : l.contentUnformatted = "script", Ll(s, l), t.format(i, r, l);
    },
    async getFoldingRanges(i) {
      return t.getFoldingRanges(i);
    },
    async doAutoInsert(i, r, s, a = e.settings) {
      let l = i.offsetAt(r),
        o = i.getText();
      if (s === "autoQuote") {
        if (l > 0 && o.charAt(l - 1) === "=") {
          let c = a?.html,
            h = Ll(c?.suggest, {});
          return h.attributeDefaultValue = c?.completion?.attributeDefaultValue ?? "doublequotes", t.doQuoteComplete(i, r, n.get(i), h);
        }
      } else if (s === "autoClose" && l > 0 && o.charAt(l - 1).match(/[>\/]/g)) return t.doTagComplete(i, r, n.get(i));
      return null;
    },
    async doRename(i, r, s) {
      let a = n.get(i);
      return t.doRename(i, r, s, a);
    },
    async onDocumentRemoved(i) {
      n.onDocumentRemoved(i);
    },
    async findMatchingTagPosition(i, r) {
      let s = n.get(i);
      return t.findMatchingTagPosition(i, r, s);
    },
    async doLinkedEditing(i, r) {
      let s = n.get(i);
      return t.findLinkedEditingRanges(i, r, s);
    },
    dispose() {
      n.dispose();
    }
  };
}
function Ll(t, e) {
  if (t) for (let n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
  return e;
}
var v_ = J(() => {
  "use strict";

  oa();
});
function S_(t, e, n) {
  let i = e;
  for (; i > 0 && !x_(t.charCodeAt(i - 1));) i--;
  let r = e - i,
    s = t.substr(i),
    a = n.ignoreCase ? "gi" : "g";
  n = new RegExp(n.source, a);
  let l = n.exec(s);
  for (; l && l.index + l[0].length < r;) l = n.exec(s);
  return l && l.index <= r ? {
    start: l.index + i,
    length: l[0].length
  } : {
    start: e,
    length: 0
  };
}
function y_(t, e) {
  if (t.length < e.length) return !1;
  for (let n = 0; n < e.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function F_(t, e) {
  let n = t.length - e.length;
  return n > 0 ? t.indexOf(e, n) === n : n === 0 ? t === e : !1;
}
function Qu(t, e) {
  let n = "";
  for (; e > 0;) (e & 1) === 1 && (n += t), t += t, e = e >>> 1;
  return n;
}
function C_(t) {
  return /^\s*$/.test(t);
}
function A_(t, e) {
  return x_(t.charCodeAt(e));
}
function x_(t) {
  return t === kC || t === EC;
}
var kC,
  EC,
  Wl = J(() => {
    "use strict";

    kC = 13, EC = 10;
  });
function k_() {
  return At.length !== 12 && console.warn("TokenType has added new entries."), gi.length !== 6 && console.warn("TokenModifier has added new entries."), {
    types: At,
    modifiers: gi
  };
}
function* E_(t, e, n) {
  let {
    spans: i
  } = t.getEncodedSemanticClassifications(n, {
    start: 0,
    length: e.getText().length
  }, "2020");
  for (let r = 0; r < i.length;) {
    let s = i[r++],
      a = i[r++],
      l = i[r++],
      o = MC(l);
    if (o === void 0) continue;
    let c = TC(l);
    yield {
      start: e.positionAt(s),
      length: a,
      typeIdx: o,
      modifierSet: c
    };
  }
}
function MC(t) {
  if (t > 255) return (t >> 8) - 1;
}
function TC(t) {
  return t & 255;
}
var At,
  gi,
  M_ = J(() => {
    "use strict";

    At = [];
    At[0] = "class";
    At[1] = "enum";
    At[2] = "interface";
    At[3] = "namespace";
    At[4] = "typeParameter";
    At[5] = "type";
    At[6] = "parameter";
    At[7] = "variable";
    At[8] = "enumMember";
    At[9] = "property";
    At[10] = "function";
    At[11] = "method";
    gi = [];
    gi[2] = "async";
    gi[0] = "declaration";
    gi[3] = "readonly";
    gi[1] = "static";
    gi[5] = "local";
    gi[4] = "defaultLibrary";
  });
var D_ = {};
up(D_, {
  loadLibrary: () => NC
});
import { createRequire as DC } from "module";
import { join as ep, basename as RC, dirname as Ul } from "path";
import { readFileSync as IC } from "fs";
function NC(t) {
  let e = T_[t];
  if (typeof e != "string") {
    let n;
    t === "jquery" ? n = zC : n = ep(OC, t);
    try {
      e = IC(n).toString();
    } catch {
      console.log(`Unable to load library ${t} at ${n}`), e = "";
    }
    T_[t] = e;
  }
  return e;
}
var T_,
  PC,
  OC,
  zC,
  R_ = J(() => {
    "use strict";

    T_ = {}, PC = RC(__dirname) === "dist" ? Ul(__dirname) : Ul(Ul(__dirname)), OC = ep(Ul(DC(__filename).resolve("typescript/package.json")), "lib"), zC = ep(PC, "lib/jquery.d.ts");
  });
import * as Oe from "typescript";
function WC(t) {
  let e = {
      allowNonTsExtensions: !0,
      allowJs: !0,
      lib: ["lib.es2020.full.d.ts"],
      target: Oe.ScriptTarget.Latest,
      moduleResolution: Oe.ModuleResolutionKind.Classic,
      experimentalDecorators: !1
    },
    n = ft.create("init", "javascript", 1, ""),
    i = Promise.resolve().then(() => (R_(), D_)).then(r => Oe.createLanguageService({
      getCompilationSettings: () => e,
      getScriptFileNames: () => [n.uri, "jquery"],
      getScriptKind: a => a === n.uri ? t : a.substr(a.length - 2) === "ts" ? Oe.ScriptKind.TS : Oe.ScriptKind.JS,
      getScriptVersion: a => a === n.uri ? String(n.version) : "1",
      getScriptSnapshot: a => {
        let l = "";
        return a === n.uri ? l = n.getText() : l = r.loadLibrary(a), {
          getText: (o, c) => l.substring(o, c),
          getLength: () => l.length,
          getChangeRange: () => {}
        };
      },
      getCurrentDirectory: () => "",
      getDefaultLibFileName: a => "es2020.full",
      readFile: (a, l) => a === n.uri ? n.getText() : r.loadLibrary(a),
      fileExists: a => a === n.uri ? !0 : !!r.loadLibrary(a),
      directoryExists: a => !a.startsWith("node_modules")
    }));
  return {
    async getLanguageService(r) {
      return n = r, i;
    },
    getCompilationSettings() {
      return e;
    },
    dispose() {
      i.then(r => r.dispose());
    }
  };
}
function tp(t, e, n) {
  let i = Nn(10, 60, l => t.get(l).getEmbeddedDocument(e)),
    r = WC(e === "javascript" ? Oe.ScriptKind.JS : Oe.ScriptKind.TS),
    s = {};
  function a(l) {
    let o = r.getCompilationSettings();
    o.experimentalDecorators = l?.["js/ts"]?.implicitProjectConfig?.experimentalDecorators, o.strictNullChecks = l?.["js/ts"]?.implicitProjectConfig.strictNullChecks;
  }
  return {
    getId() {
      return e;
    },
    async doValidation(l, o = n.settings) {
      a(o);
      let c = i.get(l),
        h = await r.getLanguageService(c),
        d = h.getSyntacticDiagnostics(c.uri),
        u = h.getSemanticDiagnostics(c.uri);
      return d.concat(u).filter(b => !UC.includes(b.code)).map(b => ({
        range: nn(c, b),
        severity: L.DiagnosticSeverity.Error,
        source: e,
        message: Oe.flattenDiagnosticMessageText(b.messageText, `
`)
      }));
    },
    async doComplete(l, o, c) {
      let h = i.get(l),
        d = await r.getLanguageService(h),
        u = h.offsetAt(o),
        b = d.getCompletionsAtPosition(h.uri, u, {
          includeExternalModuleExports: !1,
          includeInsertTextCompletions: !1
        });
      if (!b) return {
        isIncomplete: !1,
        items: []
      };
      let M = nn(h, S_(h.getText(), u, LC));
      return {
        isIncomplete: !1,
        items: b.entries.map(y => {
          let P = {
            languageId: e,
            uri: l.uri,
            offset: u
          };
          return {
            uri: l.uri,
            position: o,
            label: y.name,
            sortText: y.sortText,
            kind: qC(y.kind),
            textEdit: L.TextEdit.replace(M, y.name),
            data: P
          };
        })
      };
    },
    async doResolve(l, o) {
      if (ql(o.data)) {
        let c = i.get(l),
          d = (await r.getLanguageService(c)).getCompletionEntryDetails(c.uri, o.data.offset, o.label, void 0, void 0, void 0, void 0);
        d && (o.detail = Oe.displayPartsToString(d.displayParts), o.documentation = Oe.displayPartsToString(d.documentation), delete o.data);
      }
      return o;
    },
    async doHover(l, o) {
      let c = i.get(l),
        d = (await r.getLanguageService(c)).getQuickInfoAtPosition(c.uri, c.offsetAt(o));
      if (d) {
        let u = Oe.displayPartsToString(d.displayParts);
        return {
          range: nn(c, d.textSpan),
          contents: ["```typescript", u, "```"].join(`
`)
        };
      }
      return null;
    },
    async doSignatureHelp(l, o) {
      let c = i.get(l),
        d = (await r.getLanguageService(c)).getSignatureHelpItems(c.uri, c.offsetAt(o), void 0);
      if (d) {
        let u = {
          activeSignature: d.selectedItemIndex,
          activeParameter: d.argumentIndex,
          signatures: []
        };
        return d.items.forEach(b => {
          let M = {
            label: "",
            documentation: void 0,
            parameters: []
          };
          M.label += Oe.displayPartsToString(b.prefixDisplayParts), b.parameters.forEach((y, P, T) => {
            let m = Oe.displayPartsToString(y.displayParts),
              v = {
                label: m,
                documentation: Oe.displayPartsToString(y.documentation)
              };
            M.label += m, M.parameters.push(v), P < T.length - 1 && (M.label += Oe.displayPartsToString(b.separatorDisplayParts));
          }), M.label += Oe.displayPartsToString(b.suffixDisplayParts), u.signatures.push(M);
        }), u;
      }
      return null;
    },
    async doRename(l, o, c) {
      let h = i.get(l),
        d = await r.getLanguageService(h),
        u = h.offsetAt(o),
        {
          canRename: b
        } = d.getRenameInfo(h.uri, u);
      if (!b) return null;
      let M = d.findRenameLocations(h.uri, u, !1, !1),
        y = [];
      return M?.map(P => {
        y.push({
          range: nn(h, P.textSpan),
          newText: c
        });
      }), {
        changes: {
          [l.uri]: y
        }
      };
    },
    async findDocumentHighlight(l, o) {
      let c = i.get(l),
        d = (await r.getLanguageService(c)).getDocumentHighlights(c.uri, c.offsetAt(o), [c.uri]),
        u = [];
      for (let b of d || []) for (let M of b.highlightSpans) u.push({
        range: nn(c, M.textSpan),
        kind: M.kind === "writtenReference" ? L.DocumentHighlightKind.Write : L.DocumentHighlightKind.Text
      });
      return u;
    },
    async findDocumentSymbols(l) {
      let o = i.get(l),
        h = (await r.getLanguageService(o)).getNavigationBarItems(o.uri);
      if (h) {
        let d = [],
          u = Object.create(null),
          b = (M, y) => {
            let P = M.text + M.kind + M.spans[0].start;
            if (M.kind !== "script" && !u[P]) {
              let T = {
                name: M.text,
                kind: HC(M.kind),
                location: {
                  uri: l.uri,
                  range: nn(o, M.spans[0])
                },
                containerName: y
              };
              u[P] = !0, d.push(T), y = M.text;
            }
            if (M.childItems && M.childItems.length > 0) for (let T of M.childItems) b(T, y);
          };
        return h.forEach(M => b(M)), d;
      }
      return [];
    },
    async findDefinition(l, o) {
      let c = i.get(l),
        d = (await r.getLanguageService(c)).getDefinitionAtPosition(c.uri, c.offsetAt(o));
      return d ? d.filter(u => u.fileName === c.uri).map(u => ({
        uri: l.uri,
        range: nn(c, u.textSpan)
      })) : null;
    },
    async findReferences(l, o) {
      let c = i.get(l),
        d = (await r.getLanguageService(c)).getReferencesAtPosition(c.uri, c.offsetAt(o));
      return d ? d.filter(u => u.fileName === c.uri).map(u => ({
        uri: l.uri,
        range: nn(c, u.textSpan)
      })) : [];
    },
    async getSelectionRange(l, o) {
      let c = i.get(l),
        h = await r.getLanguageService(c);
      function d(b) {
        let M = b.parent ? d(b.parent) : void 0;
        return L.SelectionRange.create(nn(c, b.textSpan), M);
      }
      let u = h.getSmartSelectionRange(c.uri, c.offsetAt(o));
      return d(u);
    },
    async format(l, o, c, h = s) {
      let d = t.get(l).getEmbeddedDocument("javascript", !0),
        u = await r.getLanguageService(d),
        b = h && h.javascript && h.javascript.format,
        M = jC(l, o, c),
        y = BC(c, b, M + 1),
        P = d.offsetAt(o.start),
        T = d.offsetAt(o.end),
        m = null;
      o.end.line > o.start.line && (o.end.character === 0 || C_(d.getText().substr(T - o.end.character, o.end.character))) && (T -= o.end.character, m = L.Range.create(L.Position.create(o.end.line, 0), o.end));
      let v = u.getFormattingEditsForRange(d.uri, P, T, y);
      if (v) {
        let I = [];
        for (let $ of v) $.span.start >= P && $.span.start + $.span.length <= T && I.push({
          range: nn(d, $.span),
          newText: $.newText
        });
        return m && I.push({
          range: m,
          newText: $C(M, c)
        }), I;
      }
      return [];
    },
    async getFoldingRanges(l) {
      let o = i.get(l),
        h = (await r.getLanguageService(o)).getOutliningSpans(o.uri),
        d = [];
      for (let u of h) {
        let b = nn(o, u.textSpan),
          M = b.start.line,
          y = b.end.line;
        if (M < y) {
          let P = {
              startLine: M,
              endLine: y
            },
            T = l.getText(b).match(/^\s*\/(?:(\/\s*#(?:end)?region\b)|(\*|\/))/);
          T && (P.kind = T[1] ? L.FoldingRangeKind.Region : L.FoldingRangeKind.Comment), d.push(P);
        }
      }
      return d;
    },
    onDocumentRemoved(l) {
      i.onDocumentRemoved(l);
    },
    async getSemanticTokens(l) {
      let o = i.get(l),
        c = await r.getLanguageService(o);
      return [...E_(c, o, o.uri)];
    },
    getSemanticTokenLegend() {
      return k_();
    },
    dispose() {
      r.dispose(), i.dispose();
    }
  };
}
function nn(t, e) {
  if (typeof e.start > "u") {
    let r = t.positionAt(0);
    return L.Range.create(r, r);
  }
  let n = t.positionAt(e.start),
    i = t.positionAt(e.start + (e.length || 0));
  return L.Range.create(n, i);
}
function qC(t) {
  switch (t) {
    case "primitive type":
    case "keyword":
      return L.CompletionItemKind.Keyword;
    case "const":
    case "let":
    case "var":
    case "local var":
    case "alias":
    case "parameter":
      return L.CompletionItemKind.Variable;
    case "property":
    case "getter":
    case "setter":
      return L.CompletionItemKind.Field;
    case "function":
    case "local function":
      return L.CompletionItemKind.Function;
    case "method":
    case "construct":
    case "call":
    case "index":
      return L.CompletionItemKind.Method;
    case "enum":
      return L.CompletionItemKind.Enum;
    case "enum member":
      return L.CompletionItemKind.EnumMember;
    case "module":
    case "external module name":
      return L.CompletionItemKind.Module;
    case "class":
    case "type":
      return L.CompletionItemKind.Class;
    case "interface":
      return L.CompletionItemKind.Interface;
    case "warning":
      return L.CompletionItemKind.Text;
    case "script":
      return L.CompletionItemKind.File;
    case "directory":
      return L.CompletionItemKind.Folder;
    case "string":
      return L.CompletionItemKind.Constant;
    default:
      return L.CompletionItemKind.Property;
  }
}
function HC(t) {
  switch (t) {
    case "module":
      return L.SymbolKind.Module;
    case "class":
      return L.SymbolKind.Class;
    case "enum":
      return L.SymbolKind.Enum;
    case "enum member":
      return L.SymbolKind.EnumMember;
    case "interface":
      return L.SymbolKind.Interface;
    case "index":
      return L.SymbolKind.Method;
    case "call":
      return L.SymbolKind.Method;
    case "method":
      return L.SymbolKind.Method;
    case "property":
      return L.SymbolKind.Property;
    case "getter":
      return L.SymbolKind.Property;
    case "setter":
      return L.SymbolKind.Property;
    case "var":
      return L.SymbolKind.Variable;
    case "let":
      return L.SymbolKind.Variable;
    case "const":
      return L.SymbolKind.Variable;
    case "local var":
      return L.SymbolKind.Variable;
    case "alias":
      return L.SymbolKind.Variable;
    case "function":
      return L.SymbolKind.Function;
    case "local function":
      return L.SymbolKind.Function;
    case "construct":
      return L.SymbolKind.Constructor;
    case "constructor":
      return L.SymbolKind.Constructor;
    case "type parameter":
      return L.SymbolKind.TypeParameter;
    case "string":
      return L.SymbolKind.String;
    default:
      return L.SymbolKind.Variable;
  }
}
function BC(t, e, n) {
  return {
    convertTabsToSpaces: t.insertSpaces,
    tabSize: t.tabSize,
    indentSize: t.tabSize,
    indentStyle: Oe.IndentStyle.Smart,
    newLineCharacter: `
`,
    baseIndentSize: t.tabSize * n,
    insertSpaceAfterCommaDelimiter: !!(!e || e.insertSpaceAfterCommaDelimiter),
    insertSpaceAfterConstructor: !!(e && e.insertSpaceAfterConstructor),
    insertSpaceAfterSemicolonInForStatements: !!(!e || e.insertSpaceAfterSemicolonInForStatements),
    insertSpaceBeforeAndAfterBinaryOperators: !!(!e || e.insertSpaceBeforeAndAfterBinaryOperators),
    insertSpaceAfterKeywordsInControlFlowStatements: !!(!e || e.insertSpaceAfterKeywordsInControlFlowStatements),
    insertSpaceAfterFunctionKeywordForAnonymousFunctions: !!(!e || e.insertSpaceAfterFunctionKeywordForAnonymousFunctions),
    insertSpaceBeforeFunctionParenthesis: !!(e && e.insertSpaceBeforeFunctionParenthesis),
    insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !!(e && e.insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis),
    insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !!(e && e.insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets),
    insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !!(e && e.insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces),
    insertSpaceAfterOpeningAndBeforeClosingEmptyBraces: !!(!e || e.insertSpaceAfterOpeningAndBeforeClosingEmptyBraces),
    insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !!(e && e.insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces),
    insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !!(e && e.insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces),
    insertSpaceAfterTypeAssertion: !!(e && e.insertSpaceAfterTypeAssertion),
    placeOpenBraceOnNewLineForControlBlocks: !!(e && e.placeOpenBraceOnNewLineForFunctions),
    placeOpenBraceOnNewLineForFunctions: !!(e && e.placeOpenBraceOnNewLineForControlBlocks),
    semicolons: e?.semicolons
  };
}
function jC(t, e, n) {
  let i = t.offsetAt(L.Position.create(e.start.line, 0)),
    r = t.getText(),
    s = i,
    a = 0,
    l = n.tabSize || 4;
  for (; s < r.length;) {
    let o = r.charAt(s);
    if (o === " ") a++;else if (o === "	") a += l;else break;
    s++;
  }
  return Math.floor(a / l);
}
function $C(t, e) {
  return e.insertSpaces ? Qu(" ", t * e.tabSize) : Qu("	", t);
}
var LC,
  UC,
  I_ = J(() => {
    "use strict";

    oa();
    Ln();
    Wl();
    M_();
    LC = /(-?\d*\.\d\w*)|([^\`\~\!\@\#\%\^\&\*\(\)\-\=\+\[\{\]\}\\\|\;\:\'\"\,\.\<\>\/\?\s]+)/g;
    UC = [1108, 2792];
  });
function ql(t) {
  return t && typeof t.languageId == "string" && typeof t.uri == "string" && typeof t.offset == "number";
}
function P_(t, e, n, i) {
  let r = m_({
      clientCapabilities: n,
      fileSystemProvider: i
    }),
    s = xw({
      clientCapabilities: n,
      fileSystemProvider: i
    }),
    a = Nn(10, 60, c => g_(r, c)),
    l = [];
  l.push(a);
  let o = Object.create(null);
  return o.html = __(r, e), t.css && (o.css = b_(s, a, e)), t.javascript && (o.javascript = tp(a, "javascript", e), o.typescript = tp(a, "typescript", e)), {
    async updateDataProviders(c) {
      r.setDataProviders(!0, c);
    },
    getModeAtPosition(c, h) {
      let d = a.get(c).getLanguageAtPosition(h);
      if (d) return o[d];
    },
    getModesInRange(c, h) {
      return a.get(c).getLanguageRanges(h).map(d => ({
        start: d.start,
        end: d.end,
        mode: d.languageId && o[d.languageId],
        attributeValue: d.attributeValue
      }));
    },
    getAllModesInDocument(c) {
      let h = [];
      for (let d of a.get(c).getLanguagesInDocument()) {
        let u = o[d];
        u && h.push(u);
      }
      return h;
    },
    getAllModes() {
      let c = [];
      for (let h in o) {
        let d = o[h];
        d && c.push(d);
      }
      return c;
    },
    getMode(c) {
      return o[c];
    },
    onDocumentRemoved(c) {
      l.forEach(h => h.onDocumentRemoved(c));
      for (let h in o) o[h].onDocumentRemoved(c);
    },
    dispose() {
      l.forEach(c => c.dispose()), l = [];
      for (let c in o) o[c].dispose();
      o = {};
    }
  };
}
var L,
  Ln = J(() => {
    "use strict";

    Ou();
    Nl();
    oa();
    w_();
    Zu();
    v_();
    I_();
    L = He(Di());
    Nl();
    Qo();
  });
function bi(t, e) {
  if (e) for (let n of e) t.push(n);
}
var np = J(() => {
  "use strict";
});
async function O_(t, e, n, i, r, s) {
  let a = [],
    l = n.end,
    o = e.offsetAt(l),
    c = e.getText();
  if (l.character === 0 && l.line > 0 && o !== c.length) {
    let m = e.offsetAt(L.Position.create(l.line - 1, 0));
    for (; A_(c, o - 1) && o > m;) o--;
    n = L.Range.create(n.start, e.positionAt(o));
  }
  let h = t.getModesInRange(e, n),
    d = 0,
    u = n.start,
    b = m => m.mode && m.mode.getId() === "html";
  for (; d < h.length && !b(h[d]);) {
    let m = h[d];
    if (!m.attributeValue && m.mode && m.mode.format) {
      let v = await m.mode.format(e, L.Range.create(u, m.end), i, r);
      bi(a, v);
    }
    u = m.end, d++;
  }
  if (d === h.length) return a;
  n = L.Range.create(u, n.end);
  let y = await t.getMode("html").format(e, n, i, r),
    P = ft.applyEdits(e, y);
  i.insertFinalNewline && o === c.length && !P.endsWith(`
`) && (P = P + `
`, y.push(L.TextEdit.insert(l, `
`)));
  let T = ft.create(e.uri + ".tmp", e.languageId, e.version, P);
  try {
    let m = e.getText().length - e.offsetAt(n.end),
      v = L.Range.create(n.start, T.positionAt(P.length - m)),
      I = t.getModesInRange(T, v),
      $ = [];
    for (let p of I) {
      let w = p.mode;
      if (w && w.format && s[w.getId()] && !p.attributeValue) {
        let z = await w.format(T, p, i, r);
        for (let x of z) $.push(x);
      }
    }
    if ($.length === 0) return bi(a, y), a;
    let k = ft.applyEdits(T, $),
      f = k.substring(e.offsetAt(n.start), k.length - m);
    return a.push(L.TextEdit.replace(n, f)), a;
  } finally {
    t.onDocumentRemoved(T);
  }
}
var z_ = J(() => {
  "use strict";

  Ln();
  np();
  Wl();
});
function ip(t, e) {
  function n() {
    for (let i of e) {
      let r = i.uri;
      if (F_(r, "/") || (r = r + "/"), y_(t, r)) return r;
    }
  }
  return {
    resolveReference: (i, r = t) => {
      if (i.match(/^\w[\w\d+.-]*:/)) return i;
      if (i[0] === "/") {
        let l = n();
        if (l) return l + i.substr(1);
      }
      let s = Ut.parse(r),
        a = s.path.endsWith("/") ? s : qr.dirname(s);
      return qr.resolvePath(a, i).toString(!0);
    }
  };
}
var N_ = J(() => {
  "use strict";

  Wl();
  Hr();
});
function W_(t, e, n, i) {
  let r = {},
    a = [];
  t.onDidChangeContent(c => {
    o(c.document);
  }, void 0, a), t.onDidClose(c => {
    l(c.document), e.sendDiagnostics({
      uri: c.document.uri,
      diagnostics: []
    });
  }, void 0, a);
  function l(c) {
    let h = r[c.uri];
    h && (h.dispose(), delete r[c.uri]);
  }
  function o(c) {
    l(c);
    let h = r[c.uri] = n.timer.setTimeout(async () => {
      if (h === r[c.uri]) try {
        let d = await i(c);
        h === r[c.uri] && e.sendDiagnostics({
          uri: c.uri,
          diagnostics: d
        }), delete r[c.uri];
      } catch (d) {
        e.console.error(Ii(`Error while validating ${c.uri}`, d));
      }
    }, 500);
  }
  return {
    requestRefresh: () => {
      t.all().forEach(o);
    },
    dispose: () => {
      a.forEach(h => h.dispose()), a.length = 0;
      let c = Object.keys(r);
      for (let h of c) r[h].dispose(), delete r[h];
    }
  };
}
function U_(t, e, n, i) {
  function r(l) {
    return {
      kind: L_.DocumentDiagnosticReportKind.Full,
      items: l
    };
  }
  let s = e.languages.diagnostics.on(async (l, o) => Le(n, async () => {
    let c = t.get(l.textDocument.uri);
    return r(c ? await i(c) : []);
  }, r([]), `Error while computing diagnostics for ${l.textDocument.uri}`, o));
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
var L_,
  q_ = J(() => {
    "use strict";

    L_ = He(Di());
    ko();
  });
async function H_(t, e, n, i) {
  let r = t.getMode("html"),
    s = L.Range.create(L.Position.create(0, 0), L.Position.create(e.lineCount, 0)),
    a = [];
  r && r.getFoldingRanges && a.push(...(await r.getFoldingRanges(e)));
  let l = Object.create(null),
    o = async h => {
      if (h.getFoldingRanges) {
        let d = l[h.getId()];
        return Array.isArray(d) || (d = (await h.getFoldingRanges(e)) || [], l[h.getId()] = d), d;
      }
      return [];
    },
    c = t.getModesInRange(e, s);
  for (let h of c) {
    let d = h.mode;
    if (d && d !== r && !h.attributeValue) {
      let u = await o(d);
      a.push(...u.filter(b => b.startLine >= h.start.line && b.endLine < h.end.line));
    }
  }
  return n && a.length > n && (a = VC(a, n)), a;
}