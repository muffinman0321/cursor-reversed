var Ac,
  re,
  yi,
  _c,
  hg = x(() => {
    "use strict";

    Ac = v(require("path")), re = v(require("vscode"));
    yt();
    ar();
    te();
    ae();
    ci();
    Ut();
    ve();
    le();
    ye();
    yi = "updateImportsOnFileMove.enabled";
    _c = class extends A {
      constructor(e, r, n) {
        super();
        this.client = e;
        this.fileConfigurationManager = r;
        this._handles = n;
        this._delayer = new ai(50);
        this._pendingRenames = new Set();
        this._register(re.workspace.onDidRenameFiles(async o => {
          for (let {
            newUri: s,
            oldUri: a
          } of o.files) {
            let c = this.client.toTsFilePath(s);
            if (!c) continue;
            let l = this.client.toTsFilePath(a);
            if (!l) continue;
            let d = ti(s) ? "typescript" : "javascript";
            if (y(yi, "prompt", {
              scope: null,
              fallbackSection: d
            }) === "never") continue;
            let u = await this.getJsTsFileBeingMoved(s);
            !u || !this.client.toTsFilePath(u) || (this._pendingRenames.add({
              oldUri: a,
              newUri: s,
              newFilePath: c,
              oldFilePath: l,
              jsTsFileThatIsBeingMoved: u
            }), this._delayer.trigger(() => {
              re.window.withProgress({
                location: re.ProgressLocation.Window,
                title: re.l10n.t("Checking for update of JS/TS imports")
              }, () => this.flushRenames());
            }));
          }
        }));
      }
      async flushRenames() {
        let e = Array.from(this._pendingRenames);
        this._pendingRenames.clear();
        for (let r of this.groupRenames(e)) {
          let n = new re.WorkspaceEdit(),
            o = [];
          for (let {
            oldUri: s,
            newUri: a,
            newFilePath: c,
            oldFilePath: l,
            jsTsFileThatIsBeingMoved: d
          } of r) {
            let p = await re.workspace.openTextDocument(d);
            this.client.bufferSyncSupport.closeResource(s), this.client.bufferSyncSupport.openTextDocument(p), (await this.withEditsForFileRename(n, p, l, c)) && o.push(a);
          }
          n.size && (await this.confirmActionWithUser(o)) && (await re.workspace.applyEdit(n, {
            isRefactoring: !0
          }));
        }
      }
      async confirmActionWithUser(e) {
        if (!e.length) return !1;
        let r = ti(e[0]) ? "typescript" : "javascript";
        switch (y(yi, "prompt", {
          scope: null,
          fallbackSection: r
        })) {
          case "always":
            return !0;
          case "never":
            return !1;
          case "prompt":
          default:
            return this.promptUser(e);
        }
      }
      async promptUser(e) {
        if (!e.length) return !1;
        let r = {
            title: re.l10n.t("No"),
            isCloseAffordance: !0
          },
          n = {
            title: re.l10n.t("Yes")
          },
          o = {
            title: re.l10n.t("Always")
          },
          s = {
            title: re.l10n.t("Never")
          };
        switch (await re.window.showInformationMessage(e.length === 1 ? re.l10n.t("Update imports for '{0}'?", Ac.basename(e[0].fsPath)) : this.getConfirmMessage(re.l10n.t("Update imports for the following {0} files?", e.length), e), {
          modal: !0
        }, r, n, o, s)) {
          case n:
            return !0;
          case r:
            return !1;
          case o:
            {
              let c = re.workspace.getConfiguration(Ke);
              return c.update(yi, "always", this.getConfigTargetScope(c, yi)), !0;
            }
          case s:
            {
              let c = re.workspace.getConfiguration(Ke);
              return c.update(yi, "never", this.getConfigTargetScope(c, yi)), !1;
            }
          default:
            return !1;
        }
      }
      async getJsTsFileBeingMoved(e) {
        if (e.scheme === vt) return (await Eb(e)) ? (await re.workspace.findFiles(new re.RelativePattern(e, "**/*.{ts,tsx,js,jsx}"), "**/node_modules/**", 1))[0] : (await this._handles(e)) ? e : void 0;
      }
      async withEditsForFileRename(e, r, n, o) {
        let s = await this.client.interruptGetErr(() => {
          this.fileConfigurationManager.setGlobalConfigurationFromDocument(r, Te);
          let a = {
            oldFilePath: n,
            newFilePath: o
          };
          return this.client.execute("getEditsForFileRename", a, Te);
        });
        return s.type !== "response" || !s.body.length ? !1 : (Le.withFileCodeEdits(e, this.client, s.body), !0);
      }
      groupRenames(e) {
        let r = new Map();
        for (let n of e) {
          let o = `${this.client.getWorkspaceRootForResource(n.jsTsFileThatIsBeingMoved)?.fsPath}@@@${ti(n.jsTsFileThatIsBeingMoved)}`;
          r.has(o) || r.set(o, new Set()), r.get(o).add(n);
        }
        return r.values();
      }
      getConfirmMessage(e, r) {
        let o = [e];
        return o.push(""), o.push(...r.slice(0, 10).map(s => Ac.basename(s.fsPath))), r.length > 10 && (r.length - 10 === 1 ? o.push(re.l10n.t("...1 additional file not shown")) : o.push(re.l10n.t("...{0} additional files not shown", r.length - 10))), o.push(""), o.join(`
`);
      }
      getConfigTargetScope(e, r) {
        let n = e.inspect(r);
        return n?.workspaceFolderValue ? re.ConfigurationTarget.WorkspaceFolder : n?.workspaceValue ? re.ConfigurationTarget.Workspace : re.ConfigurationTarget.Global;
      }
    };
  });
var vg = {};
ee(vg, {
  register: () => _b
});
function Ab(i) {
  switch (i.kind) {
    case g.method:
      return ge.SymbolKind.Method;
    case g.enum:
      return ge.SymbolKind.Enum;
    case g.enumMember:
      return ge.SymbolKind.EnumMember;
    case g.function:
      return ge.SymbolKind.Function;
    case g.class:
      return ge.SymbolKind.Class;
    case g.interface:
      return ge.SymbolKind.Interface;
    case g.type:
      return ge.SymbolKind.Class;
    case g.memberVariable:
      return ge.SymbolKind.Field;
    case g.memberGetAccessor:
      return ge.SymbolKind.Field;
    case g.memberSetAccessor:
      return ge.SymbolKind.Field;
    case g.variable:
      return ge.SymbolKind.Variable;
    default:
      return ge.SymbolKind.Variable;
  }
}
function _b(i, t) {
  return ge.languages.registerWorkspaceSymbolProvider(new Fc(i, t));
}
var ge,
  Fc,
  yg = x(() => {
    "use strict";

    ge = v(require("vscode"));
    yt();
    ar();
    xe();
    Ki();
    Je();
    te();
    dt();
    ve();
    Fc = class i {
      constructor(t, e) {
        this.client = t;
        this.modeIds = e;
      }
      async provideWorkspaceSymbols(t, e) {
        let r;
        if (this.searchAllOpenProjects) r = void 0;else {
          let s = this.getDocument();
          if (r = s ? await this.toOpenedFiledPath(s) : void 0, !r && this.client.apiVersion.lt(_.v390)) return [];
        }
        let n = {
            file: r,
            searchValue: t,
            maxResultCount: 256
          },
          o = await this.client.execute("navto", n, e);
        return o.type !== "response" || !o.body ? [] : ke(o.body.map(s => this.toSymbolInformation(s)));
      }
      get searchAllOpenProjects() {
        return this.client.apiVersion.gte(_.v390) && y("workspaceSymbols.scope", "allOpenProjects", {
          scope: null,
          fallbackSection: "typescript"
        }) === "allOpenProjects";
      }
      async toOpenedFiledPath(t) {
        if (t.uri.scheme === pa) try {
          let e = ge.Uri.file(JSON.parse(t.uri.query)?.path);
          if (ti(e) || pp(e)) {
            let r = await ge.workspace.openTextDocument(e);
            return this.client.toOpenTsFilePath(r);
          }
        } catch {}
        return this.client.toOpenTsFilePath(t);
      }
      toSymbolInformation(t) {
        if (t.kind === "alias" && !t.containerName) return;
        let e = this.client.toResource(t.file);
        if (Ui(e, ii)) return;
        let r = i.getLabel(t),
          n = new ge.SymbolInformation(r, Ab(t), t.containerName || "", _e.fromTextSpan(e, t));
        return (t.kindModifiers ? Ht(t.kindModifiers) : void 0)?.has(et.deprecated) && (n.tags = [ge.SymbolTag.Deprecated]), n;
      }
      static getLabel(t) {
        let e = t.name;
        return t.kind === "method" || t.kind === "function" ? e + "()" : e;
      }
      getDocument() {
        let t = ge.window.activeTextEditor?.document;
        if (t && this.modeIds.includes(t.languageId)) return t;
        let e = ge.workspace.textDocuments;
        for (let r of e) if (this.modeIds.includes(r.languageId)) return r;
      }
    };
  });
function Ps(i, t = !1) {
  let e = i.length,
    r = 0,
    n = "",
    o = 0,
    s = 16,
    a = 0,
    c = 0,
    l = 0,
    d = 0,
    p = 0;
  function u(I, $) {
    let he = 0,
      K = 0;
    for (; he < I || !$;) {
      let V = i.charCodeAt(r);
      if (V >= 48 && V <= 57) K = K * 16 + V - 48;else if (V >= 65 && V <= 70) K = K * 16 + V - 65 + 10;else if (V >= 97 && V <= 102) K = K * 16 + V - 97 + 10;else break;
      r++, he++;
    }
    return he < I && (K = -1), K;
  }
  function h(I) {
    r = I, n = "", o = 0, s = 16, p = 0;
  }
  function w() {
    let I = r;
    if (i.charCodeAt(r) === 48) r++;else for (r++; r < i.length && Pi(i.charCodeAt(r));) r++;
    if (r < i.length && i.charCodeAt(r) === 46) if (r++, r < i.length && Pi(i.charCodeAt(r))) for (r++; r < i.length && Pi(i.charCodeAt(r));) r++;else return p = 3, i.substring(I, r);
    let $ = r;
    if (r < i.length && (i.charCodeAt(r) === 69 || i.charCodeAt(r) === 101)) if (r++, (r < i.length && i.charCodeAt(r) === 43 || i.charCodeAt(r) === 45) && r++, r < i.length && Pi(i.charCodeAt(r))) {
      for (r++; r < i.length && Pi(i.charCodeAt(r));) r++;
      $ = r;
    } else p = 3;
    return i.substring(I, $);
  }
  function z() {
    let I = "",
      $ = r;
    for (;;) {
      if (r >= e) {
        I += i.substring($, r), p = 2;
        break;
      }
      let he = i.charCodeAt(r);
      if (he === 34) {
        I += i.substring($, r), r++;
        break;
      }
      if (he === 92) {
        if (I += i.substring($, r), r++, r >= e) {
          p = 2;
          break;
        }
        switch (i.charCodeAt(r++)) {
          case 34:
            I += '"';
            break;
          case 92:
            I += "\\";
            break;
          case 47:
            I += "/";
            break;
          case 98:
            I += "\b";
            break;
          case 102:
            I += "\f";
            break;
          case 110:
            I += `
`;
            break;
          case 114:
            I += "\r";
            break;
          case 116:
            I += "	";
            break;
          case 117:
            let V = u(4, !0);
            V >= 0 ? I += String.fromCharCode(V) : p = 4;
            break;
          default:
            p = 5;
        }
        $ = r;
        continue;
      }
      if (he >= 0 && he <= 31) if (mn(he)) {
        I += i.substring($, r), p = 2;
        break;
      } else p = 6;
      r++;
    }
    return I;
  }
  function U() {
    if (n = "", p = 0, o = r, c = a, d = l, r >= e) return o = e, s = 17;
    let I = i.charCodeAt(r);
    if (Kc(I)) {
      do r++, n += String.fromCharCode(I), I = i.charCodeAt(r); while (Kc(I));
      return s = 15;
    }
    if (mn(I)) return r++, n += String.fromCharCode(I), I === 13 && i.charCodeAt(r) === 10 && (r++, n += `
`), a++, l = r, s = 14;
    switch (I) {
      case 123:
        return r++, s = 1;
      case 125:
        return r++, s = 2;
      case 91:
        return r++, s = 3;
      case 93:
        return r++, s = 4;
      case 58:
        return r++, s = 6;
      case 44:
        return r++, s = 5;
      case 34:
        return r++, n = z(), s = 10;
      case 47:
        let $ = r - 1;
        if (i.charCodeAt(r + 1) === 47) {
          for (r += 2; r < e && !mn(i.charCodeAt(r));) r++;
          return n = i.substring($, r), s = 12;
        }
        if (i.charCodeAt(r + 1) === 42) {
          r += 2;
          let he = e - 1,
            K = !1;
          for (; r < he;) {
            let V = i.charCodeAt(r);
            if (V === 42 && i.charCodeAt(r + 1) === 47) {
              r += 2, K = !0;
              break;
            }
            r++, mn(V) && (V === 13 && i.charCodeAt(r) === 10 && r++, a++, l = r);
          }
          return K || (r++, p = 1), n = i.substring($, r), s = 13;
        }
        return n += String.fromCharCode(I), r++, s = 16;
      case 45:
        if (n += String.fromCharCode(I), r++, r === e || !Pi(i.charCodeAt(r))) return s = 16;
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        return n += w(), s = 11;
      default:
        for (; r < e && X(I);) r++, I = i.charCodeAt(r);
        if (o !== r) {
          switch (n = i.substring(o, r), n) {
            case "true":
              return s = 8;
            case "false":
              return s = 9;
            case "null":
              return s = 7;
          }
          return s = 16;
        }
        return n += String.fromCharCode(I), r++, s = 16;
    }
  }
  function X(I) {
    if (Kc(I) || mn(I)) return !1;
    switch (I) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return !1;
    }
    return !0;
  }
  function Z() {
    let I;
    do I = U(); while (I >= 12 && I <= 15);
    return I;
  }
  return {
    setPosition: h,
    getPosition: () => r,
    scan: t ? Z : U,
    getToken: () => s,
    getTokenValue: () => n,
    getTokenOffset: () => o,
    getTokenLength: () => r - o,
    getTokenStartLine: () => c,
    getTokenStartCharacter: () => o - d,
    getTokenError: () => p
  };
}
function Kc(i) {
  return i === 32 || i === 9;
}
function mn(i) {
  return i === 10 || i === 13;
}
function Pi(i) {
  return i >= 48 && i <= 57;
}
var Wg,
  xs = x(() => {
    "use strict";

    (function (i) {
      i[i.lineFeed = 10] = "lineFeed", i[i.carriageReturn = 13] = "carriageReturn", i[i.space = 32] = "space", i[i._0 = 48] = "_0", i[i._1 = 49] = "_1", i[i._2 = 50] = "_2", i[i._3 = 51] = "_3", i[i._4 = 52] = "_4", i[i._5 = 53] = "_5", i[i._6 = 54] = "_6", i[i._7 = 55] = "_7", i[i._8 = 56] = "_8", i[i._9 = 57] = "_9", i[i.a = 97] = "a", i[i.b = 98] = "b", i[i.c = 99] = "c", i[i.d = 100] = "d", i[i.e = 101] = "e", i[i.f = 102] = "f", i[i.g = 103] = "g", i[i.h = 104] = "h", i[i.i = 105] = "i", i[i.j = 106] = "j", i[i.k = 107] = "k", i[i.l = 108] = "l", i[i.m = 109] = "m", i[i.n = 110] = "n", i[i.o = 111] = "o", i[i.p = 112] = "p", i[i.q = 113] = "q", i[i.r = 114] = "r", i[i.s = 115] = "s", i[i.t = 116] = "t", i[i.u = 117] = "u", i[i.v = 118] = "v", i[i.w = 119] = "w", i[i.x = 120] = "x", i[i.y = 121] = "y", i[i.z = 122] = "z", i[i.A = 65] = "A", i[i.B = 66] = "B", i[i.C = 67] = "C", i[i.D = 68] = "D", i[i.E = 69] = "E", i[i.F = 70] = "F", i[i.G = 71] = "G", i[i.H = 72] = "H", i[i.I = 73] = "I", i[i.J = 74] = "J", i[i.K = 75] = "K", i[i.L = 76] = "L", i[i.M = 77] = "M", i[i.N = 78] = "N", i[i.O = 79] = "O", i[i.P = 80] = "P", i[i.Q = 81] = "Q", i[i.R = 82] = "R", i[i.S = 83] = "S", i[i.T = 84] = "T", i[i.U = 85] = "U", i[i.V = 86] = "V", i[i.W = 87] = "W", i[i.X = 88] = "X", i[i.Y = 89] = "Y", i[i.Z = 90] = "Z", i[i.asterisk = 42] = "asterisk", i[i.backslash = 92] = "backslash", i[i.closeBrace = 125] = "closeBrace", i[i.closeBracket = 93] = "closeBracket", i[i.colon = 58] = "colon", i[i.comma = 44] = "comma", i[i.dot = 46] = "dot", i[i.doubleQuote = 34] = "doubleQuote", i[i.minus = 45] = "minus", i[i.openBrace = 123] = "openBrace", i[i.openBracket = 91] = "openBracket", i[i.plus = 43] = "plus", i[i.slash = 47] = "slash", i[i.formFeed = 12] = "formFeed", i[i.tab = 9] = "tab";
    })(Wg || (Wg = {}));
  });
var Xb,
  xi,
  Qb,
  Kg = x(() => {
    Xb = new Array(20).fill(0).map((i, t) => " ".repeat(t)), xi = 200, Qb = {
      " ": {
        "\n": new Array(xi).fill(0).map((i, t) => `
` + " ".repeat(t)),
        "\r": new Array(xi).fill(0).map((i, t) => "\r" + " ".repeat(t)),
        "\r\n": new Array(xi).fill(0).map((i, t) => `\r
` + " ".repeat(t))
      },
      "	": {
        "\n": new Array(xi).fill(0).map((i, t) => `
` + "	".repeat(t)),
        "\r": new Array(xi).fill(0).map((i, t) => "\r" + "	".repeat(t)),
        "\r\n": new Array(xi).fill(0).map((i, t) => `\r
` + "	".repeat(t))
      }
    };
  });
var $c = x(() => {
  "use strict";

  xs();
  Kg();
});
function $g(i, t = [], e = hn.DEFAULT) {
  let r = null,
    n = [],
    o = [];
  function s(c) {
    Array.isArray(n) ? n.push(c) : r !== null && (n[r] = c);
  }
  return zc(i, {
    onObjectBegin: () => {
      let c = {};
      s(c), o.push(n), n = c, r = null;
    },
    onObjectProperty: c => {
      r = c;
    },
    onObjectEnd: () => {
      n = o.pop();
    },
    onArrayBegin: () => {
      let c = [];
      s(c), o.push(n), n = c, r = null;
    },
    onArrayEnd: () => {
      n = o.pop();
    },
    onLiteralValue: s,
    onError: (c, l, d) => {
      t.push({
        error: c,
        offset: l,
        length: d
      });
    }
  }, e), n[0];
}
function Bc(i, t = [], e = hn.DEFAULT) {
  let r = {
    type: "array",
    offset: -1,
    length: -1,
    children: [],
    parent: void 0
  };
  function n(c) {
    r.type === "property" && (r.length = c - r.offset, r = r.parent);
  }
  function o(c) {
    return r.children.push(c), c;
  }
  zc(i, {
    onObjectBegin: c => {
      r = o({
        type: "object",
        offset: c,
        length: -1,
        parent: r,
        children: []
      });
    },
    onObjectProperty: (c, l, d) => {
      r = o({
        type: "property",
        offset: l,
        length: -1,
        parent: r,
        children: []
      }), r.children.push({
        type: "string",
        value: c,
        offset: l,
        length: d,
        parent: r
      });
    },
    onObjectEnd: (c, l) => {
      n(c + l), r.length = c + l - r.offset, r = r.parent, n(c + l);
    },
    onArrayBegin: (c, l) => {
      r = o({
        type: "array",
        offset: c,
        length: -1,
        parent: r,
        children: []
      });
    },
    onArrayEnd: (c, l) => {
      r.length = c + l - r.offset, r = r.parent, n(c + l);
    },
    onLiteralValue: (c, l, d) => {
      o({
        type: Zb(c),
        offset: l,
        length: d,
        parent: r,
        value: c
      }), n(l + d);
    },
    onSeparator: (c, l, d) => {
      r.type === "property" && (c === ":" ? r.colonOffset = l : c === "," && n(l));
    },
    onError: (c, l, d) => {
      t.push({
        error: c,
        offset: l,
        length: d
      });
    }
  }, e);
  let a = r.children[0];
  return a && delete a.parent, a;
}
function Hc(i, t) {
  if (!i) return;
  let e = i;
  for (let r of t) if (typeof r == "string") {
    if (e.type !== "object" || !Array.isArray(e.children)) return;
    let n = !1;
    for (let o of e.children) if (Array.isArray(o.children) && o.children[0].value === r && o.children.length === 2) {
      e = o.children[1], n = !0;
      break;
    }
    if (!n) return;
  } else {
    let n = r;
    if (e.type !== "array" || n < 0 || !Array.isArray(e.children) || n >= e.children.length) return;
    e = e.children[n];
  }
  return e;
}
function zc(i, t, e = hn.DEFAULT) {
  let r = Ps(i, !1),
    n = [],
    o = 0;
  function s(C) {
    return C ? () => o === 0 && C(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter()) : () => !0;
  }
  function a(C) {
    return C ? f => o === 0 && C(f, r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter()) : () => !0;
  }
  function c(C) {
    return C ? f => o === 0 && C(f, r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter(), () => n.slice()) : () => !0;
  }
  function l(C) {
    return C ? () => {
      o > 0 ? o++ : C(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter(), () => n.slice()) === !1 && (o = 1);
    } : () => !0;
  }
  function d(C) {
    return C ? () => {
      o > 0 && o--, o === 0 && C(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter());
    } : () => !0;
  }
  let p = l(t.onObjectBegin),
    u = c(t.onObjectProperty),
    h = d(t.onObjectEnd),
    w = l(t.onArrayBegin),
    z = d(t.onArrayEnd),
    U = c(t.onLiteralValue),
    X = a(t.onSeparator),
    Z = s(t.onComment),
    I = a(t.onError),
    $ = e && e.disallowComments,
    he = e && e.allowTrailingComma;
  function K() {
    for (;;) {
      let C = r.scan();
      switch (r.getTokenError()) {
        case 4:
          V(14);
          break;
        case 5:
          V(15);
          break;
        case 3:
          V(13);
          break;
        case 1:
          $ || V(11);
          break;
        case 2:
          V(12);
          break;
        case 6:
          V(16);
          break;
      }
      switch (C) {
        case 12:
        case 13:
          $ ? V(10) : Z();
          break;
        case 16:
          V(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return C;
      }
    }
  }
  function V(C, f = [], S = []) {
    if (I(C), f.length + S.length > 0) {
      let b = r.getToken();
      for (; b !== 17;) {
        if (f.indexOf(b) !== -1) {
          K();
          break;
        } else if (S.indexOf(b) !== -1) break;
        b = K();
      }
    }
  }
  function He(C) {
    let f = r.getTokenValue();
    return C ? U(f) : (u(f), n.push(f)), K(), !0;
  }
  function Ae() {
    switch (r.getToken()) {
      case 11:
        let C = r.getTokenValue(),
          f = Number(C);
        isNaN(f) && (V(2), f = 0), U(f);
        break;
      case 7:
        U(null);
        break;
      case 8:
        U(!0);
        break;
      case 9:
        U(!1);
        break;
      default:
        return !1;
    }
    return K(), !0;
  }
  function Ze() {
    return r.getToken() !== 10 ? (V(3, [], [2, 5]), !1) : (He(!1), r.getToken() === 6 ? (X(":"), K(), k() || V(4, [], [2, 5])) : V(5, [], [2, 5]), n.pop(), !0);
  }
  function P() {
    p(), K();
    let C = !1;
    for (; r.getToken() !== 2 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (C || V(4, [], []), X(","), K(), r.getToken() === 2 && he) break;
      } else C && V(6, [], []);
      Ze() || V(4, [], [2, 5]), C = !0;
    }
    return h(), r.getToken() !== 2 ? V(7, [2], []) : K(), !0;
  }
  function m() {
    w(), K();
    let C = !0,
      f = !1;
    for (; r.getToken() !== 4 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (f || V(4, [], []), X(","), K(), r.getToken() === 4 && he) break;
      } else f && V(6, [], []);
      C ? (n.push(0), C = !1) : n[n.length - 1]++, k() || V(4, [], [4, 5]), f = !0;
    }
    return z(), C || n.pop(), r.getToken() !== 4 ? V(8, [4], []) : K(), !0;
  }
  function k() {
    switch (r.getToken()) {
      case 3:
        return m();
      case 1:
        return P();
      case 10:
        return He(!0);
      default:
        return Ae();
    }
  }
  return K(), r.getToken() === 17 ? e.allowEmptyContent ? !0 : (V(4, [], []), !1) : k() ? (r.getToken() !== 17 && V(9, [], []), !0) : (V(4, [], []), !1);
}
function Zb(i) {
  switch (typeof i) {
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    case "object":
      {
        if (i) {
          if (Array.isArray(i)) return "array";
        } else return "null";
        return "object";
      }
    default:
      return "null";
  }
}
var hn,
  Gc = x(() => {
    "use strict";

    xs();
    (function (i) {
      i.DEFAULT = {
        allowTrailingComma: !1
      };
    })(hn || (hn = {}));
  });
var Bg = x(() => {
  "use strict";

  $c();
  Gc();
});
var Hg,
  zg,
  Jg,
  Xg,
  vn,
  Gg,
  Jc = x(() => {
    "use strict";

    $c();
    Bg();
    xs();
    Gc();
    (function (i) {
      i[i.None = 0] = "None", i[i.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", i[i.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", i[i.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", i[i.InvalidUnicode = 4] = "InvalidUnicode", i[i.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", i[i.InvalidCharacter = 6] = "InvalidCharacter";
    })(Hg || (Hg = {}));
    (function (i) {
      i[i.OpenBraceToken = 1] = "OpenBraceToken", i[i.CloseBraceToken = 2] = "CloseBraceToken", i[i.OpenBracketToken = 3] = "OpenBracketToken", i[i.CloseBracketToken = 4] = "CloseBracketToken", i[i.CommaToken = 5] = "CommaToken", i[i.ColonToken = 6] = "ColonToken", i[i.NullKeyword = 7] = "NullKeyword", i[i.TrueKeyword = 8] = "TrueKeyword", i[i.FalseKeyword = 9] = "FalseKeyword", i[i.StringLiteral = 10] = "StringLiteral", i[i.NumericLiteral = 11] = "NumericLiteral", i[i.LineCommentTrivia = 12] = "LineCommentTrivia", i[i.BlockCommentTrivia = 13] = "BlockCommentTrivia", i[i.LineBreakTrivia = 14] = "LineBreakTrivia", i[i.Trivia = 15] = "Trivia", i[i.Unknown = 16] = "Unknown", i[i.EOF = 17] = "EOF";
    })(zg || (zg = {}));
    Jg = $g, Xg = Bc, vn = Hc;
    (function (i) {
      i[i.InvalidSymbol = 1] = "InvalidSymbol", i[i.InvalidNumberFormat = 2] = "InvalidNumberFormat", i[i.PropertyNameExpected = 3] = "PropertyNameExpected", i[i.ValueExpected = 4] = "ValueExpected", i[i.ColonExpected = 5] = "ColonExpected", i[i.CommaExpected = 6] = "CommaExpected", i[i.CloseBraceExpected = 7] = "CloseBraceExpected", i[i.CloseBracketExpected = 8] = "CloseBracketExpected", i[i.EndOfFileExpected = 9] = "EndOfFileExpected", i[i.InvalidCommentToken = 10] = "InvalidCommentToken", i[i.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", i[i.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", i[i.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", i[i.InvalidUnicode = 14] = "InvalidUnicode", i[i.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", i[i.InvalidCharacter = 16] = "InvalidCharacter";
    })(Gg || (Gg = {}));
  });
var em = {};
ee(em, {
  register: () => oC
});
function Yg(i, t) {
  return i?.type === "array" && i.children ? i.children.map(t) : [];
}
async function iC(i, t) {
  let e = i,
    r = t[0],
    n = r.startsWith("@") ? 2 : 1,
    o = r.split(Kr.posix.sep).slice(0, n).join(Kr.posix.sep);
  for (;;) {
    let s = oe.Uri.joinPath(e, "node_modules", o),
      a;
    try {
      a = await oe.workspace.fs.stat(s);
    } catch {}
    if (a && a.type & oe.FileType.Directory) {
      for (let l of t.map(d => d.split(Kr.posix.sep).slice(n).join(Kr.posix.sep)).filter(Boolean).map(d => oe.Uri.joinPath(s, d))) if (await _r(l)) return l;
    }
    let c = e;
    if (e = oe.Uri.joinPath(e, ".."), c.path === e.path) return;
  }
}
async function nC(i, t, e) {
  async function r(o) {
    return o.path.endsWith(".json") || (await _r(o)) ? o : o.with({
      path: `${o.path}${e === 1 ? "/tsconfig.json" : ".json"}`
    });
  }
  return ["./", "../"].some(o => t.startsWith(o)) ? r(oe.Uri.joinPath(i, t)) : t.startsWith("/") || Qn(t) ? r(oe.Uri.file(t)) : iC(i, [t, ...(t.endsWith(".json") ? [] : [`${t}.json`, `${t}/tsconfig.json`])]);
}
function oC() {
  let i = ["**/[jt]sconfig.json", "**/[jt]sconfig.*.json"],
    e = ["json", "jsonc"].map(r => i.map(n => ({
      language: r,
      pattern: n
    }))).flat();
  return oe.Disposable.from(oe.commands.registerCommand(Zg, async ({
    resourceUri: r,
    extendsValue: n,
    linkType: o
  }) => {
    let s = await nC(gr.dirname(oe.Uri.from(r)), n, o);
    if (s === void 0) {
      oe.window.showErrorMessage(oe.l10n.t("Failed to resolve {0} as module", n));
      return;
    }
    await oe.commands.executeCommand("vscode.open", s);
  }), oe.languages.registerDocumentLinkProvider(e, new Xc()));
}
var Kr,
  oe,
  Zg,
  Xc,
  tm = x(() => {
    "use strict";

    Jc();
    Kr = require("path"), oe = v(require("vscode"));
    tc();
    dt();
    Yn();
    Zg = "_typescript.openExtendsLink", Xc = class {
      provideDocumentLinks(t, e) {
        let r = Xg(t.getText());
        return r ? ke([this.getExtendsLink(t, r), ...this.getFilesLinks(t, r), ...this.getReferencesLinks(t, r)]) : [];
      }
      getExtendsLink(t, e) {
        let r = vn(e, ["extends"]);
        return r && this.tryCreateTsConfigLink(t, r, 0);
      }
      getReferencesLinks(t, e) {
        return Yg(vn(e, ["references"]), r => {
          let n = vn(r, ["path"]);
          return n && this.tryCreateTsConfigLink(t, n, 1);
        });
      }
      tryCreateTsConfigLink(t, e, r) {
        if (!this.isPathValue(e)) return;
        let n = {
            resourceUri: {
              ...t.uri.toJSON(),
              $mid: void 0
            },
            extendsValue: e.value,
            linkType: r
          },
          o = new oe.DocumentLink(this.getRange(t, e), oe.Uri.parse(`command:${Zg}?${JSON.stringify(n)}`));
        return o.tooltip = oe.l10n.t("Follow link"), o;
      }
      getFilesLinks(t, e) {
        return Yg(vn(e, ["files"]), r => this.pathNodeToLink(t, r));
      }
      pathNodeToLink(t, e) {
        return this.isPathValue(e) ? new oe.DocumentLink(this.getRange(t, e), this.getFileTarget(t, e)) : void 0;
      }
      isPathValue(t) {
        return t?.type === "string" && t.value && !t.value.includes("*");
      }
      getFileTarget(t, e) {
        return (0, Kr.isAbsolute)(e.value) ? oe.Uri.file(e.value) : oe.Uri.joinPath(gr.dirname(t.uri), e.value);
      }
      getRange(t, e) {
        let r = e.offset,
          n = t.positionAt(r + 1),
          o = t.positionAt(r + (e.length - 1));
        return new oe.Range(n, o);
      }
    };
  });
var $r,
  rm,
  GI,
  JI,
  im = x(() => {
    "use strict";

    $r = v(require("vscode")), rm = i => new Promise(t => setTimeout(() => t(), i)), GI = Object.freeze({
      autoClosingBrackets: "editor.autoClosingBrackets",
      completeFunctionCalls: "js/ts.suggest.completeFunctionCalls",
      insertMode: "editor.suggest.insertMode",
      snippetSuggestions: "editor.snippetSuggestions",
      suggestSelection: "editor.suggestSelection",
      quoteStyle: "js/ts.preferences.quoteStyle"
    }), JI = Object.freeze(["insert", "replace"]);
  });
var ws,
  Rs,
  nm = x(() => {
    "use strict";

    ws = v(require("vscode")), Rs = class {
      async getConfigsForWorkspace(t) {
        if (!ws.workspace.workspaceFolders) return [];
        let e = new Map();
        for (let r of await this.findConfigFiles(t)) {
          let n = ws.workspace.getWorkspaceFolder(r);
          n && e.set(r.fsPath, {
            uri: r,
            fsPath: r.fsPath,
            posixPath: r.path,
            workspaceFolder: n
          });
        }
        return e.values();
      }
      async findConfigFiles(t) {
        return await ws.workspace.findFiles("**/tsconfig*.json", "**/{node_modules,.*}/**", void 0, t);
      }
    };
  });
var om = {};
ee(om, {
  register: () => sC
});
function sC(i) {
  return Q.tasks.registerTaskProvider("typescript", new Qc(i));
}