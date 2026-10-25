function SF(t) {
  return typeof t.name == "string";
}
function yF(t) {
  return typeof t.name == "string";
}
function FF(t) {
  return typeof t.name == "string";
}
function CF(t) {
  return typeof t.name == "string";
}
var ia,
  Pu = J(() => {
    "use strict";

    ia = class {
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
        if (Array.isArray(e.properties)) for (let n of e.properties) SF(n) && this._properties.push(n);
        if (Array.isArray(e.atDirectives)) for (let n of e.atDirectives) yF(n) && this._atDirectives.push(n);
        if (Array.isArray(e.pseudoClasses)) for (let n of e.pseudoClasses) FF(n) && this._pseudoClasses.push(n);
        if (Array.isArray(e.pseudoElements)) for (let n of e.pseudoElements) CF(n) && this._pseudoElements.push(n);
      }
    };
  });
var Cl,
  yw = J(() => {
    "use strict";

    Ws();
    Iu();
    Pu();
    Cl = class {
      constructor(e) {
        this.dataProviders = [], this._propertySet = {}, this._atDirectiveSet = {}, this._pseudoClassSet = {}, this._pseudoElementSet = {}, this._properties = [], this._atDirectives = [], this._pseudoClasses = [], this._pseudoElements = [], this.setDataProviders(e?.useDefaultDataProvider !== !1, e?.customDataProviders || []);
      }
      setDataProviders(e, n) {
        this.dataProviders = [], e && this.dataProviders.push(new ia(Ru)), this.dataProviders.push(...n), this.collectData();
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
        }), this._properties = Ls(this._propertySet), this._atDirectives = Ls(this._atDirectiveSet), this._pseudoClasses = Ls(this._pseudoClassSet), this._pseudoElements = Ls(this._pseudoElementSet);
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
function Fw(t, e, n) {
  function i(s) {
    let a = r(s),
      l;
    for (let o = a.length - 1; o >= 0; o--) l = Vt.create(te.create(t.positionAt(a[o][0]), t.positionAt(a[o][1])), l);
    return l || (l = Vt.create(te.create(s, s))), l;
  }
  return e.map(i);
  function r(s) {
    let a = t.offsetAt(s),
      l = n.findChildAtOffset(a, !0);
    if (!l) return [];
    let o = [];
    for (; l;) {
      if (l.parent && l.offset === l.parent.offset && l.end === l.parent.end) {
        l = l.parent;
        continue;
      }
      l.type === C.Declarations && a > l.offset && a < l.end && o.push([l.offset + 1, l.end - 1]), o.push([l.offset, l.end]), l = l.parent;
    }
    return o;
  }
}
var Cw = J(() => {
  "use strict";

  Rt();
  it();
});
var Aw = J(() => {
  "use strict";

  yu();
  it();
  An();
  ol();
});
function AF(t, e, n, i, r, s, a) {
  return {
    configure: l => {
      s.configure(l), e.configure(l?.completion), n.configure(l?.hover), i.configure(l?.importAliases);
    },
    setDataProviders: a.setDataProviders.bind(a),
    doValidation: s.doValidation.bind(s),
    parseStylesheet: t.parseStylesheet.bind(t),
    doComplete: e.doComplete.bind(e),
    doComplete2: e.doComplete2.bind(e),
    setCompletionParticipants: e.setCompletionParticipants.bind(e),
    doHover: n.doHover.bind(n),
    format: vw,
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
    getFoldingRanges: uw,
    getSelectionRanges: Fw
  };
}
function xw(t = xF) {
  let e = new Cl(t);
  return AF(new pi(), new mi(null, t, e), new ml(t && t.clientCapabilities, e), new Ks(t && t.fileSystemProvider, !1), new bl(e), new Sl(e), e);
}
var xF,
  Ou = J(() => {
    "use strict";

    Us();
    dl();
    z1();
    yu();
    $1();
    J1();
    rw();
    aw();
    cw();
    hw();
    pw();
    Sw();
    yw();
    Pu();
    Cw();
    Aw();
    Iu();
    Rt();
    xF = {};
  });
var U,
  ce,
  zu,
  ra,
  Ct = J(() => {
    "use strict";

    or();
    Qo();
    (function (t) {
      t[t.StartCommentTag = 0] = "StartCommentTag", t[t.Comment = 1] = "Comment", t[t.EndCommentTag = 2] = "EndCommentTag", t[t.StartTagOpen = 3] = "StartTagOpen", t[t.StartTagClose = 4] = "StartTagClose", t[t.StartTagSelfClose = 5] = "StartTagSelfClose", t[t.StartTag = 6] = "StartTag", t[t.EndTagOpen = 7] = "EndTagOpen", t[t.EndTagClose = 8] = "EndTagClose", t[t.EndTag = 9] = "EndTag", t[t.DelimiterAssign = 10] = "DelimiterAssign", t[t.AttributeName = 11] = "AttributeName", t[t.AttributeValue = 12] = "AttributeValue", t[t.StartDoctypeTag = 13] = "StartDoctypeTag", t[t.Doctype = 14] = "Doctype", t[t.EndDoctypeTag = 15] = "EndDoctypeTag", t[t.Content = 16] = "Content", t[t.Whitespace = 17] = "Whitespace", t[t.Unknown = 18] = "Unknown", t[t.Script = 19] = "Script", t[t.Styles = 20] = "Styles", t[t.EOS = 21] = "EOS";
    })(U || (U = {}));
    (function (t) {
      t[t.WithinContent = 0] = "WithinContent", t[t.AfterOpeningStartTag = 1] = "AfterOpeningStartTag", t[t.AfterOpeningEndTag = 2] = "AfterOpeningEndTag", t[t.WithinDoctype = 3] = "WithinDoctype", t[t.WithinTag = 4] = "WithinTag", t[t.WithinEndTag = 5] = "WithinEndTag", t[t.WithinComment = 6] = "WithinComment", t[t.WithinScriptContent = 7] = "WithinScriptContent", t[t.WithinStyleContent = 8] = "WithinStyleContent", t[t.AfterAttributeName = 9] = "AfterAttributeName", t[t.BeforeAttributeValue = 10] = "BeforeAttributeValue";
    })(ce || (ce = {}));
    (function (t) {
      t.LATEST = {
        textDocument: {
          completion: {
            completionItem: {
              documentationFormat: [Ie.Markdown, Ie.PlainText]
            }
          },
          hover: {
            contentFormat: [Ie.Markdown, Ie.PlainText]
          }
        }
      };
    })(zu || (zu = {}));
    (function (t) {
      t[t.Unknown = 0] = "Unknown", t[t.File = 1] = "File", t[t.Directory = 2] = "Directory", t[t.SymbolicLink = 64] = "SymbolicLink";
    })(ra || (ra = {}));
  });
function Ve(t, e = 0, n = ce.WithinContent, i = !1) {
  let r = new Lu(t, e),
    s = n,
    a = 0,
    l = U.Unknown,
    o,
    c,
    h,
    d,
    u;
  function b() {
    return r.advanceIfRegExp(/^[_:\w][_:\w-.\d]*/).toLowerCase();
  }
  function M() {
    return r.advanceIfRegExp(/^[^\s"'></=\x00-\x0F\x7F\x80-\x9F]*/).toLowerCase();
  }
  function y(m, v, I) {
    return l = v, a = m, o = I, v;
  }
  function P() {
    let m = r.pos(),
      v = s,
      I = T();
    return I !== U.EOS && m === r.pos() && !(i && (I === U.StartTagClose || I === U.EndTagClose)) ? (console.warn("Scanner.scan has not advanced at offset " + m + ", state before: " + v + " after: " + s), r.advance(1), y(m, U.Unknown)) : I;
  }
  function T() {
    let m = r.pos();
    if (r.eos()) return y(m, U.EOS);
    let v;
    switch (s) {
      case ce.WithinComment:
        return r.advanceIfChars([Vr, Vr, pn]) ? (s = ce.WithinContent, y(m, U.EndCommentTag)) : (r.advanceUntilChars([Vr, Vr, pn]), y(m, U.Comment));
      case ce.WithinDoctype:
        return r.advanceIfChar(pn) ? (s = ce.WithinContent, y(m, U.EndDoctypeTag)) : (r.advanceUntilChar(pn), y(m, U.Doctype));
      case ce.WithinContent:
        if (r.advanceIfChar(Al)) {
          if (!r.eos() && r.peekChar() === kw) {
            if (r.advanceIfChars([kw, Vr, Vr])) return s = ce.WithinComment, y(m, U.StartCommentTag);
            if (r.advanceIfRegExp(/^!doctype/i)) return s = ce.WithinDoctype, y(m, U.StartDoctypeTag);
          }
          return r.advanceIfChar(Nu) ? (s = ce.AfterOpeningEndTag, y(m, U.EndTagOpen)) : (s = ce.AfterOpeningStartTag, y(m, U.StartTagOpen));
        }
        return r.advanceUntilChar(Al), y(m, U.Content);
      case ce.AfterOpeningEndTag:
        return b().length > 0 ? (s = ce.WithinEndTag, y(m, U.EndTag)) : r.skipWhitespace() ? y(m, U.Whitespace, Pn.t("Tag name must directly follow the open bracket.")) : (s = ce.WithinEndTag, r.advanceUntilChar(pn), m < r.pos() ? y(m, U.Unknown, Pn.t("End tag name expected.")) : T());
      case ce.WithinEndTag:
        if (r.skipWhitespace()) return y(m, U.Whitespace);
        if (r.advanceIfChar(pn)) return s = ce.WithinContent, y(m, U.EndTagClose);
        if (i && r.peekChar() === Al) return s = ce.WithinContent, y(m, U.EndTagClose, Pn.t("Closing bracket missing."));
        v = Pn.t("Closing bracket expected.");
        break;
      case ce.AfterOpeningStartTag:
        return h = b(), u = void 0, d = void 0, h.length > 0 ? (c = !1, s = ce.WithinTag, y(m, U.StartTag)) : r.skipWhitespace() ? y(m, U.Whitespace, Pn.t("Tag name must directly follow the open bracket.")) : (s = ce.WithinTag, r.advanceUntilChar(pn), m < r.pos() ? y(m, U.Unknown, Pn.t("Start tag name expected.")) : T());
      case ce.WithinTag:
        return r.skipWhitespace() ? (c = !0, y(m, U.Whitespace)) : c && (d = M(), d.length > 0) ? (s = ce.AfterAttributeName, c = !1, y(m, U.AttributeName)) : r.advanceIfChars([Nu, pn]) ? (s = ce.WithinContent, y(m, U.StartTagSelfClose)) : r.advanceIfChar(pn) ? (h === "script" ? u && OF[u] ? s = ce.WithinContent : s = ce.WithinScriptContent : h === "style" ? s = ce.WithinStyleContent : s = ce.WithinContent, y(m, U.StartTagClose)) : i && r.peekChar() === Al ? (s = ce.WithinContent, y(m, U.StartTagClose, Pn.t("Closing bracket missing."))) : (r.advance(1), y(m, U.Unknown, Pn.t("Unexpected character in tag.")));
      case ce.AfterAttributeName:
        return r.skipWhitespace() ? (c = !0, y(m, U.Whitespace)) : r.advanceIfChar(kF) ? (s = ce.BeforeAttributeValue, y(m, U.DelimiterAssign)) : (s = ce.WithinTag, T());
      case ce.BeforeAttributeValue:
        if (r.skipWhitespace()) return y(m, U.Whitespace);
        let $ = r.advanceIfRegExp(/^[^\s"'`=<>]+/);
        if ($.length > 0 && (r.peekChar() === pn && r.peekChar(-1) === Nu && (r.goBack(1), $ = $.substring(0, $.length - 1)), d === "type" && (u = $), $.length > 0)) return s = ce.WithinTag, c = !1, y(m, U.AttributeValue);
        let k = r.peekChar();
        return k === MF || k === EF ? (r.advance(1), r.advanceUntilChar(k) && r.advance(1), d === "type" && (u = r.getSource().substring(m + 1, r.pos() - 1)), s = ce.WithinTag, c = !1, y(m, U.AttributeValue)) : (s = ce.WithinTag, c = !1, T());
      case ce.WithinScriptContent:
        let f = 1;
        for (; !r.eos();) {
          let p = r.advanceIfRegExp(/<!--|-->|<\/?script\s*\/?>?/i);
          if (p.length === 0) return r.goToEnd(), y(m, U.Script);
          if (p === "<!--") f === 1 && (f = 2);else if (p === "-->") f = 1;else if (p[1] !== "/") f === 2 && (f = 3);else if (f === 3) f = 2;else {
            r.goBack(p.length);
            break;
          }
        }
        return s = ce.WithinContent, m < r.pos() ? y(m, U.Script) : T();
      case ce.WithinStyleContent:
        return r.advanceUntilRegExp(/<\/style/i), s = ce.WithinContent, m < r.pos() ? y(m, U.Styles) : T();
    }
    return r.advance(1), s = ce.WithinContent, y(m, U.Unknown, v);
  }
  return {
    scan: P,
    getTokenType: () => l,
    getTokenOffset: () => a,
    getTokenLength: () => r.pos() - a,
    getTokenEnd: () => r.pos(),
    getTokenText: () => r.getSource().substring(a, r.pos()),
    getScannerState: () => s,
    getTokenError: () => o
  };
}
var Pn,
  Lu,
  kw,
  Vr,
  Al,
  pn,
  Nu,
  kF,
  EF,
  MF,
  TF,
  DF,
  RF,
  IF,
  PF,
  OF,
  On = J(() => {
    "use strict";

    Pn = He(ot());
    Ct();
    Lu = class {
      constructor(e, n) {
        this.source = e, this.len = e.length, this.position = n;
      }
      eos() {
        return this.len <= this.position;
      }
      getSource() {
        return this.source;
      }
      pos() {
        return this.position;
      }
      goBackTo(e) {
        this.position = e;
      }
      goBack(e) {
        this.position -= e;
      }
      advance(e) {
        this.position += e;
      }
      goToEnd() {
        this.position = this.source.length;
      }
      nextChar() {
        return this.source.charCodeAt(this.position++) || 0;
      }
      peekChar(e = 0) {
        return this.source.charCodeAt(this.position + e) || 0;
      }
      advanceIfChar(e) {
        return e === this.source.charCodeAt(this.position) ? (this.position++, !0) : !1;
      }
      advanceIfChars(e) {
        let n;
        if (this.position + e.length > this.source.length) return !1;
        for (n = 0; n < e.length; n++) if (this.source.charCodeAt(this.position + n) !== e[n]) return !1;
        return this.advance(n), !0;
      }
      advanceIfRegExp(e) {
        let i = this.source.substr(this.position).match(e);
        return i ? (this.position = this.position + i.index + i[0].length, i[0]) : "";
      }
      advanceUntilRegExp(e) {
        let i = this.source.substr(this.position).match(e);
        return i ? (this.position = this.position + i.index, i[0]) : (this.goToEnd(), "");
      }
      advanceUntilChar(e) {
        for (; this.position < this.source.length;) {
          if (this.source.charCodeAt(this.position) === e) return !0;
          this.advance(1);
        }
        return !1;
      }
      advanceUntilChars(e) {
        for (; this.position + e.length <= this.source.length;) {
          let n = 0;
          for (; n < e.length && this.source.charCodeAt(this.position + n) === e[n]; n++);
          if (n === e.length) return !0;
          this.advance(1);
        }
        return this.goToEnd(), !1;
      }
      skipWhitespace() {
        return this.advanceWhileChar(n => n === IF || n === PF || n === TF || n === RF || n === DF) > 0;
      }
      advanceWhileChar(e) {
        let n = this.position;
        for (; this.position < this.len && e(this.source.charCodeAt(this.position));) this.position++;
        return this.position - n;
      }
    }, kw = 33, Vr = 45, Al = 60, pn = 62, Nu = 47, kF = 61, EF = 34, MF = 39, TF = 10, DF = 13, RF = 12, IF = 32, PF = 9, OF = {
      "text/x-handlebars-template": !0,
      "text/html": !0
    };
  });
function Wu(t, e) {
  let n = 0,
    i = t.length;
  if (i === 0) return 0;
  for (; n < i;) {
    let r = Math.floor((n + i) / 2);
    e(t[r]) ? i = r : n = r + 1;
  }
  return n;
}
function Ew(t, e, n) {
  let i = 0,
    r = t.length - 1;
  for (; i <= r;) {
    let s = (i + r) / 2 | 0,
      a = n(t[s], e);
    if (a < 0) i = s + 1;else if (a > 0) r = s - 1;else return s;
  }
  return -(i + 1);
}
var Uu = J(() => {
  "use strict";
});
var xl,
  kl,
  Mw = J(() => {
    "use strict";

    On();
    Uu();
    Ct();
    xl = class {
      get attributeNames() {
        return this.attributes ? Object.keys(this.attributes) : [];
      }
      constructor(e, n, i, r) {
        this.start = e, this.end = n, this.children = i, this.parent = r, this.closed = !1;
      }
      isSameTag(e) {
        return this.tag === void 0 ? e === void 0 : e !== void 0 && this.tag.length === e.length && this.tag.toLowerCase() === e;
      }
      get firstChild() {
        return this.children[0];
      }
      get lastChild() {
        return this.children.length ? this.children[this.children.length - 1] : void 0;
      }
      findNodeBefore(e) {
        let n = Wu(this.children, i => e <= i.start) - 1;
        if (n >= 0) {
          let i = this.children[n];
          if (e > i.start) {
            if (e < i.end) return i.findNodeBefore(e);
            let r = i.lastChild;
            return r && r.end === i.end ? i.findNodeBefore(e) : i;
          }
        }
        return this;
      }
      findNodeAt(e) {
        let n = Wu(this.children, i => e <= i.start) - 1;
        if (n >= 0) {
          let i = this.children[n];
          if (e > i.start && e <= i.end) return i.findNodeAt(e);
        }
        return this;
      }
    }, kl = class {
      constructor(e) {
        this.dataManager = e;
      }
      parseDocument(e) {
        return this.parse(e.getText(), this.dataManager.getVoidElements(e.languageId));
      }
      parse(e, n) {
        let i = Ve(e, void 0, void 0, !0),
          r = new xl(0, e.length, [], void 0),
          s = r,
          a = -1,
          l,
          o = null,
          c = i.scan();
        for (; c !== U.EOS;) {
          switch (c) {
            case U.StartTagOpen:
              let h = new xl(i.getTokenOffset(), e.length, [], s);
              s.children.push(h), s = h;
              break;
            case U.StartTag:
              s.tag = i.getTokenText();
              break;
            case U.StartTagClose:
              s.parent && (s.end = i.getTokenEnd(), i.getTokenLength() ? (s.startTagEnd = i.getTokenEnd(), s.tag && this.dataManager.isVoidElement(s.tag, n) && (s.closed = !0, s = s.parent)) : s = s.parent);
              break;
            case U.StartTagSelfClose:
              s.parent && (s.closed = !0, s.end = i.getTokenEnd(), s.startTagEnd = i.getTokenEnd(), s = s.parent);
              break;
            case U.EndTagOpen:
              a = i.getTokenOffset(), l = void 0;
              break;
            case U.EndTag:
              l = i.getTokenText().toLowerCase();
              break;
            case U.EndTagClose:
              let d = s;
              for (; !d.isSameTag(l) && d.parent;) d = d.parent;
              if (d.parent) {
                for (; s !== d;) s.end = a, s.closed = !1, s = s.parent;
                s.closed = !0, s.endTagStart = a, s.end = i.getTokenEnd(), s = s.parent;
              }
              break;
            case U.AttributeName:
              {
                o = i.getTokenText();
                let u = s.attributes;
                u || (s.attributes = u = {}), u[o] = null;
                break;
              }
            case U.AttributeValue:
              {
                let u = i.getTokenText(),
                  b = s.attributes;
                b && o && (b[o] = u, o = null);
                break;
              }
          }
          c = i.scan();
        }
        for (; s.parent;) s.end = e.length, s.closed = !1, s = s.parent;
        return {
          roots: r.children,
          findNodeBefore: r.findNodeBefore.bind(r),
          findNodeAt: r.findNodeAt.bind(r)
        };
      }
    };
  });