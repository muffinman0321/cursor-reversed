var Jg,
  ys,
  ti,
  vs,
  tl,
  Fn,
  Ss,
  nl,
  tp,
  Xg = Z(() => {
    "use strict";

    Je();
    Vn();
    Jg = Ge(gt());
    gs();
    ys = class t {
      constructor() {
        this.parent = null, this.children = null, this.attributes = null;
      }
      findAttribute(e) {
        if (this.attributes) {
          for (let n of this.attributes) if (n.name === e) return n.value;
        }
        return null;
      }
      addChild(e) {
        e instanceof t && (e.parent = this), this.children || (this.children = []), this.children.push(e);
      }
      append(e) {
        if (this.attributes) {
          let n = this.attributes[this.attributes.length - 1];
          n.value = n.value + e;
        }
      }
      prepend(e) {
        if (this.attributes) {
          let n = this.attributes[0];
          n.value = e + n.value;
        }
      }
      findRoot() {
        let e = this;
        for (; e.parent && !(e.parent instanceof ti);) e = e.parent;
        return e;
      }
      removeChild(e) {
        if (this.children) {
          let n = this.children.indexOf(e);
          if (n !== -1) return this.children.splice(n, 1), !0;
        }
        return !1;
      }
      addAttr(e, n) {
        this.attributes || (this.attributes = []);
        for (let i of this.attributes) if (i.name === e) {
          i.value += " " + n;
          return;
        }
        this.attributes.push({
          name: e,
          value: n
        });
      }
      clone(e = !0) {
        let n = new t();
        if (this.attributes) {
          n.attributes = [];
          for (let i of this.attributes) n.addAttr(i.name, i.value);
        }
        if (e && this.children) {
          n.children = [];
          for (let i = 0; i < this.children.length; i++) n.addChild(this.children[i].clone());
        }
        return n;
      }
      cloneWithParent() {
        let e = this.clone(!1);
        return this.parent && !(this.parent instanceof ti) && this.parent.cloneWithParent().addChild(e), e;
      }
    }, ti = class extends ys {}, vs = class extends ys {
      constructor(e) {
        super(), this.addAttr("name", e);
      }
    }, tl = class {
      constructor(e) {
        this.quote = e, this.result = [];
      }
      print(e, n) {
        this.result = [], e instanceof ti ? e.children && this.doPrint(e.children, 0) : this.doPrint([e], 0);
        let i;
        return n ? i = [...n, ...this.result].join(`
`) : i = this.result.join(`
`), [{
          language: "html",
          value: i
        }];
      }
      doPrint(e, n) {
        for (let i of e) this.doPrintElement(i, n), i.children && this.doPrint(i.children, n + 1);
      }
      writeLine(e, n) {
        let i = new Array(e + 1).join("  ");
        this.result.push(i + n);
      }
      doPrintElement(e, n) {
        let i = e.findAttribute("name");
        if (e instanceof vs || i === "\u2026") {
          this.writeLine(n, i);
          return;
        }
        let r = ["<"];
        if (i ? r.push(i) : r.push("element"), e.attributes) {
          for (let s of e.attributes) if (s.name !== "name") {
            r.push(" "), r.push(s.name);
            let a = s.value;
            a && (r.push("="), r.push(Fn.ensure(a, this.quote)));
          }
        }
        r.push(">"), this.writeLine(n, r.join(""));
      }
    };
    (function (t) {
      function e(i, r) {
        return r + n(i) + r;
      }
      t.ensure = e;
      function n(i) {
        let r = i.match(/^['"](.*)["']$/);
        return r ? r[1] : i;
      }
      t.remove = n;
    })(Fn || (Fn = {}));
    Ss = class {
      constructor() {
        this.id = 0, this.attr = 0, this.tag = 0;
      }
    };
    nl = class {
      constructor(e) {
        this.cssDataManager = e;
      }
      selectorToMarkedString(e, n) {
        let i = US(e);
        if (i) {
          let r = new tl('"').print(i, n);
          return r.push(this.selectorToSpecificityMarkedString(e)), r;
        } else return [];
      }
      simpleSelectorToMarkedString(e) {
        let n = Yg(e),
          i = new tl('"').print(n);
        return i.push(this.selectorToSpecificityMarkedString(e)), i;
      }
      isPseudoElementIdentifier(e) {
        let n = e.match(/^::?([\w-]+)/);
        return n ? !!this.cssDataManager.getPseudoElement("::" + n[1]) : !1;
      }
      selectorToSpecificityMarkedString(e) {
        let n = s => {
            let a = new Ss(),
              o = new Ss();
            for (let l of s) for (let c of l.getChildren()) {
              let h = i(c);
              if (h.id > o.id) {
                o = h;
                continue;
              } else if (h.id < o.id) continue;
              if (h.attr > o.attr) {
                o = h;
                continue;
              } else if (h.attr < o.attr) continue;
              if (h.tag > o.tag) {
                o = h;
                continue;
              }
            }
            return a.id += o.id, a.attr += o.attr, a.tag += o.tag, a;
          },
          i = s => {
            let a = new Ss();
            e: for (let o of s.getChildren()) {
              switch (o.type) {
                case u.IdentifierSelector:
                  a.id++;
                  break;
                case u.ClassSelector:
                case u.AttributeSelector:
                  a.attr++;
                  break;
                case u.ElementNameSelector:
                  if (o.matches("*")) break;
                  a.tag++;
                  break;
                case u.PseudoSelector:
                  let l = o.getText(),
                    c = o.getChildren();
                  if (this.isPseudoElementIdentifier(l)) {
                    if (l.match(/^::slotted/i) && c.length > 0) {
                      a.tag++;
                      let h = n(c);
                      a.id += h.id, a.attr += h.attr, a.tag += h.tag;
                      continue e;
                    }
                    a.tag++;
                    continue e;
                  }
                  if (l.match(/^:where/i)) continue e;
                  if (l.match(/^:(?:not|has|is)/i) && c.length > 0) {
                    let h = n(c);
                    a.id += h.id, a.attr += h.attr, a.tag += h.tag;
                    continue e;
                  }
                  if (l.match(/^:(?:host|host-context)/i) && c.length > 0) {
                    a.attr++;
                    let h = n(c);
                    a.id += h.id, a.attr += h.attr, a.tag += h.tag;
                    continue e;
                  }
                  if (l.match(/^:(?:nth-child|nth-last-child)/i) && c.length > 0) {
                    a.attr++;
                    let h = c[c.length - 1];
                    if (c.length > 2 && h.type === u.SelectorList) {
                      let H = n(h.getChildren());
                      a.id += H.id, a.attr += H.attr, a.tag += H.tag;
                      continue e;
                    }
                    let m = new nn(),
                      w = c[1].getText();
                    m.scanner.setSource(w);
                    let y = m.scanner.scan(),
                      O = m.scanner.scan();
                    if (y.text === "n" || y.text === "-n" && O.text === "of") {
                      let H = [],
                        X = w.slice(O.offset + 2).split(",");
                      for (let _ of X) {
                        let b = m.internalParse(_, m._parseSelector);
                        b && H.push(b);
                      }
                      let S = n(H);
                      a.id += S.id, a.attr += S.attr, a.tag += S.tag;
                      continue e;
                    }
                    continue e;
                  }
                  a.attr++;
                  continue e;
              }
              if (o.getChildren().length > 0) {
                let l = i(o);
                a.id += l.id, a.attr += l.attr, a.tag += l.tag;
              }
            }
            return a;
          },
          r = i(e);
        return `[${Jg.t("Selector Specificity")}](https://developer.mozilla.org/docs/Web/CSS/Specificity): (${r.id}, ${r.attr}, ${r.tag})`;
      }
    }, tp = class {
      constructor(e) {
        this.prev = null, this.element = e;
      }
      processSelector(e) {
        let n = null;
        if (!(this.element instanceof ti) && e.getChildren().some(i => i.hasChildren() && i.getChild(0).type === u.SelectorCombinator)) {
          let i = this.element.findRoot();
          i.parent instanceof ti && (n = this.element, this.element = i.parent, this.element.removeChild(i), this.prev = null);
        }
        for (let i of e.getChildren()) {
          if (i instanceof Ot) {
            if (this.prev instanceof Ot) {
              let a = new vs("\u2026");
              this.element.addChild(a), this.element = a;
            } else this.prev && (this.prev.matches("+") || this.prev.matches("~")) && this.element.parent && (this.element = this.element.parent);
            this.prev && this.prev.matches("~") && this.element.addChild(new vs("\u22EE"));
            let r = Yg(i, n),
              s = r.findRoot();
            this.element.addChild(s), this.element = r;
          }
          (i instanceof Ot || i.type === u.SelectorCombinatorParent || i.type === u.SelectorCombinatorShadowPiercingDescendant || i.type === u.SelectorCombinatorSibling || i.type === u.SelectorCombinatorAllSiblings) && (this.prev = i);
        }
      }
    };
  });
var yr,
  Zg = Z(() => {
    "use strict";

    Je();
    br();
    Xg();
    wn();
    Et();
    bs();
    yr = class {
      constructor(e, n) {
        this.clientCapabilities = e, this.cssDataManager = n, this.selectorPrinting = new nl(n);
      }
      configure(e) {
        this.defaultSettings = e;
      }
      doHover(e, n, i, r = this.defaultSettings) {
        function s(h) {
          return ee.create(e.positionAt(h.offset), e.positionAt(h.end));
        }
        let a = e.offsetAt(n),
          o = mr(i, a),
          l = null,
          c = [];
        for (let h = 0; h < o.length; h++) {
          let m = o[h];
          if (m instanceof Jn) {
            let w = m.getChild(0);
            if (w instanceof Yn) {
              let y = `${w.getName()}`;
              c.push(`@scope${y ? ` ${y}` : ""}`);
            }
          }
          if (m instanceof Kn) {
            let w = m.getChild(0);
            if (w instanceof Xn) {
              let y = "@media " + w.getText();
              c.push(y);
            }
          }
          if (m instanceof Pt) {
            l = {
              contents: this.selectorPrinting.selectorToMarkedString(m, c),
              range: s(m)
            };
            break;
          }
          if (m instanceof Ot) {
            Fe(m.getText(), "@") || (l = {
              contents: this.selectorPrinting.simpleSelectorToMarkedString(m),
              range: s(m)
            });
            break;
          }
          if (m instanceof Ve) {
            let w = m.getFullPropertyName(),
              y = this.cssDataManager.getProperty(w);
            if (y) {
              let O = Bt(y, this.doesSupportMarkdown(), r);
              O ? l = {
                contents: O,
                range: s(m)
              } : l = null;
            }
            continue;
          }
          if (m instanceof pr) {
            let w = m.getText(),
              y = this.cssDataManager.getAtDirective(w);
            if (y) {
              let O = Bt(y, this.doesSupportMarkdown(), r);
              O ? l = {
                contents: O,
                range: s(m)
              } : l = null;
            }
            continue;
          }
          if (m instanceof z && m.type === u.PseudoSelector) {
            let w = m.getText(),
              y = w.slice(0, 2) === "::" ? this.cssDataManager.getPseudoElement(w) : this.cssDataManager.getPseudoClass(w);
            if (y) {
              let O = Bt(y, this.doesSupportMarkdown(), r);
              O ? l = {
                contents: O,
                range: s(m)
              } : l = null;
            }
            continue;
          }
        }
        return l && (l.contents = this.convertContents(l.contents)), l;
      }
      convertContents(e) {
        return this.doesSupportMarkdown() || typeof e == "string" ? e : "kind" in e ? {
          kind: "plaintext",
          value: e.value
        } : Array.isArray(e) ? e.map(n => typeof n == "string" ? n : n.value) : e.value;
      }
      doesSupportMarkdown() {
        if (!dt(this.supportsMarkdown)) {
          if (!dt(this.clientCapabilities)) return this.supportsMarkdown = !0, this.supportsMarkdown;
          let e = this.clientCapabilities.textDocument && this.clientCapabilities.textDocument.hover;
          this.supportsMarkdown = e && e.contentFormat && Array.isArray(e.contentFormat) && e.contentFormat.indexOf(at.Markdown) !== -1;
        }
        return this.supportsMarkdown;
      }
    };
  });
function BS(t, e) {
  let n = Wg(t);
  if (n) {
    let i = Cn(t, e);
    return {
      color: n,
      range: i
    };
  }
  return null;
}
function Cn(t, e) {
  return ee.create(e.positionAt(t.offset), e.positionAt(t.end));
}
function t1(t, e) {
  let n = e.start.line,
    i = e.end.line,
    r = t.start.line,
    s = t.end.line;
  return !(n < r || i < r || n > s || i > s || n === r && e.start.character < t.start.character || i === s && e.end.character > t.end.character);
}
function n1(t) {
  if (t.type === u.Selector) return pn.Write;
  if (t instanceof ze && t.parent && t.parent instanceof Hn && t.isCustomProperty) return pn.Write;
  if (t.parent) switch (t.parent.type) {
    case u.FunctionDeclaration:
    case u.MixinDeclaration:
    case u.Keyframe:
    case u.VariableDeclaration:
    case u.FunctionParameter:
      return pn.Write;
  }
  return pn.Read;
}
function yi(t) {
  let e = t.toString(16);
  return e.length !== 2 ? "0" + e : e;
}
function np(t) {
  let e = t.indexOf("/");
  if (e === -1) return "";
  if (t[0] === "@") {
    let n = t.indexOf("/", e + 1);
    return n === -1 ? t : t.substring(0, n);
  }
  return t.substring(0, e);
}
var Fs,
  Qg,
  e1,
  vi,
  ip = Z(() => {
    "use strict";

    Et();
    Fs = Ge(gt());
    Je();
    Yh();
    br();
    wn();
    Yo();
    Qg = /^\w+:\/\//, e1 = /^data:/, vi = class {
      constructor(e, n) {
        this.fileSystemProvider = e, this.resolveModuleReferences = n;
      }
      configure(e) {
        this.defaultSettings = e;
      }
      findDefinition(e, n, i) {
        let r = new Si(i),
          s = e.offsetAt(n),
          a = qo(i, s);
        if (!a) return null;
        let o = r.findSymbolFromNode(a);
        return o ? {
          uri: e.uri,
          range: Cn(o.node, e)
        } : null;
      }
      findReferences(e, n, i) {
        return this.findDocumentHighlights(e, n, i).map(s => ({
          uri: e.uri,
          range: s.range
        }));
      }
      getHighlightNode(e, n, i) {
        let r = e.offsetAt(n),
          s = qo(i, r);
        if (!(!s || s.type === u.Stylesheet || s.type === u.Declarations || s.type === u.ModuleConfig)) return s.type === u.Identifier && s.parent && s.parent.type === u.ClassSelector && (s = s.parent), s;
      }
      findDocumentHighlights(e, n, i) {
        let r = [],
          s = this.getHighlightNode(e, n, i);
        if (!s) return r;
        let a = new Si(i),
          o = a.findSymbolFromNode(s),
          l = s.getText();
        return i.accept(c => {
          if (o) {
            if (a.matchesSymbol(c, o)) return r.push({
              kind: n1(c),
              range: Cn(c, e)
            }), !1;
          } else s && s.type === c.type && c.matches(l) && r.push({
            kind: n1(c),
            range: Cn(c, e)
          });
          return !0;
        }), r;
      }
      isRawStringDocumentLinkNode(e) {
        return e.type === u.Import;
      }
      findDocumentLinks(e, n, i) {
        let r = this.findUnresolvedLinks(e, n),
          s = [];
        for (let a of r) {
          let o = a.link,
            l = o.target;
          if (!(!l || e1.test(l))) if (Qg.test(l)) s.push(o);else {
            let c = i.resolveReference(l, e.uri);
            c && (o.target = c), s.push(o);
          }
        }
        return s;
      }
      async findDocumentLinks2(e, n, i) {
        let r = this.findUnresolvedLinks(e, n),
          s = [];
        for (let a of r) {
          let o = a.link,
            l = o.target;
          if (!(!l || e1.test(l))) if (Qg.test(l)) s.push(o);else {
            let c = await this.resolveReference(l, e.uri, i, a.isRawLink);
            c !== void 0 && (o.target = c, s.push(o));
          }
        }
        return s;
      }
      findUnresolvedLinks(e, n) {
        let i = [],
          r = s => {
            let a = s.getText(),
              o = Cn(s, e);
            if (o.start.line === o.end.line && o.start.character === o.end.character) return;
            (Fe(a, "'") || Fe(a, '"')) && (a = a.slice(1, -1));
            let l = s.parent ? this.isRawStringDocumentLinkNode(s.parent) : !1;
            i.push({
              link: {
                target: a,
                range: o
              },
              isRawLink: l
            });
          };
        return n.accept(s => {
          if (s.type === u.URILiteral) {
            let a = s.getChild(0);
            return a && r(a), !1;
          }
          if (s.parent && this.isRawStringDocumentLinkNode(s.parent)) {
            let a = s.getText();
            return (Fe(a, "'") || Fe(a, '"')) && r(s), !1;
          }
          return !0;
        }), i;
      }
      findSymbolInformations(e, n) {
        let i = [],
          r = (s, a, o) => {
            let l = o instanceof z ? Cn(o, e) : o,
              c = {
                name: s || Fs.t("<undefined>"),
                kind: a,
                location: In.create(e.uri, l)
              };
            i.push(c);
          };
        return this.collectDocumentSymbols(e, n, r), i;
      }
      findDocumentSymbols(e, n) {
        let i = [],
          r = [],
          s = (a, o, l, c, h) => {
            let m = l instanceof z ? Cn(l, e) : l,
              w = c instanceof z ? Cn(c, e) : c;
            (!w || !t1(m, w)) && (w = ee.create(m.start, m.start));
            let y = {
                name: a || Fs.t("<undefined>"),
                kind: o,
                range: m,
                selectionRange: w
              },
              O = r.pop();
            for (; O && !t1(O[1], m);) O = r.pop();
            if (O) {
              let H = O[0];
              H.children || (H.children = []), H.children.push(y), r.push(O);
            } else i.push(y);
            h && r.push([y, Cn(h, e)]);
          };
        return this.collectDocumentSymbols(e, n, s), i;
      }
      collectDocumentSymbols(e, n, i) {
        n.accept(r => {
          if (r instanceof Ct) {
            for (let s of r.getSelectors().getChildren()) if (s instanceof Pt) {
              let a = ee.create(e.positionAt(s.offset), e.positionAt(r.end));
              i(s.getText(), _t.Class, a, s, r.getDeclarations());
            }
          } else if (r instanceof en) i(r.getName(), _t.Variable, r, r.getVariable(), void 0);else if (r instanceof Ut) i(r.getName(), _t.Method, r, r.getIdentifier(), r.getDeclarations());else if (r instanceof _n) i(r.getName(), _t.Function, r, r.getIdentifier(), r.getDeclarations());else if (r instanceof lr) {
            let s = Fs.t("@keyframes {0}", r.getName());
            i(s, _t.Class, r, r.getIdentifier(), r.getDeclarations());
          } else if (r instanceof or) {
            let s = Fs.t("@font-face");
            i(s, _t.Class, r, void 0, r.getDeclarations());
          } else if (r instanceof Kn) {
            let s = r.getChild(0);
            if (s instanceof Xn) {
              let a = "@media " + s.getText();
              i(a, _t.Module, r, s, r.getDeclarations());
            }
          } else if (r instanceof Jn) {
            let s = "",
              a = r.getChild(0);
            a instanceof Yn && (s = `${a.getName()}`), i(`@scope${s ? ` ${s}` : ""}`, _t.Module, r, a ?? void 0, r.getDeclarations());
          }
          return !0;
        });
      }
      findDocumentColors(e, n) {
        let i = [];
        return n.accept(r => {
          let s = BS(r, e);
          return s && i.push(s), !0;
        }), i;
      }
      getColorPresentations(e, n, i, r) {
        let s = [],
          a = Math.round(i.red * 255),
          o = Math.round(i.green * 255),
          l = Math.round(i.blue * 255),
          c;
        i.alpha === 1 ? c = `rgb(${a}, ${o}, ${l})` : c = `rgba(${a}, ${o}, ${l}, ${i.alpha})`, s.push({
          label: c,
          textEdit: V.replace(r, c)
        }), i.alpha === 1 ? c = `#${yi(a)}${yi(o)}${yi(l)}` : c = `#${yi(a)}${yi(o)}${yi(l)}${yi(Math.round(i.alpha * 255))}`, s.push({
          label: c,
          textEdit: V.replace(r, c)
        });
        let h = Ih(i);
        h.a === 1 ? c = `hsl(${h.h}, ${Math.round(h.s * 100)}%, ${Math.round(h.l * 100)}%)` : c = `hsla(${h.h}, ${Math.round(h.s * 100)}%, ${Math.round(h.l * 100)}%, ${h.a})`, s.push({
          label: c,
          textEdit: V.replace(r, c)
        });
        let m = Mg(i);
        m.a === 1 ? c = `hwb(${m.h} ${Math.round(m.w * 100)}% ${Math.round(m.b * 100)}%)` : c = `hwb(${m.h} ${Math.round(m.w * 100)}% ${Math.round(m.b * 100)}% / ${m.a})`, s.push({
          label: c,
          textEdit: V.replace(r, c)
        });
        let w = Th(i);
        w.alpha === 1 ? c = `lab(${w.l}% ${w.a} ${w.b})` : c = `lab(${w.l}% ${w.a} ${w.b} / ${w.alpha})`, s.push({
          label: c,
          textEdit: V.replace(r, c)
        });
        let y = Pg(i);
        y.alpha === 1 ? c = `lch(${y.l}% ${y.c} ${y.h})` : c = `lch(${y.l}% ${y.c} ${y.h} / ${y.alpha})`, s.push({
          label: c,
          textEdit: V.replace(r, c)
        });
        let O = zh(i);
        c = O.alpha === 1 ? `oklab(${O.l}% ${O.a} ${O.b})` : `oklab(${O.l}% ${O.a} ${O.b} / ${O.alpha})`, s.push({
          label: c,
          textEdit: V.replace(r, c)
        });
        let H = Og(i);
        return c = H.alpha === 1 ? `oklch(${H.l}% ${H.c} ${H.h})` : `oklch(${H.l}% ${H.c} ${H.h} / ${H.alpha})`, s.push({
          label: c,
          textEdit: V.replace(r, c)
        }), s;
      }
      prepareRename(e, n, i) {
        let r = this.getHighlightNode(e, n, i);
        if (r) return ee.create(e.positionAt(r.offset), e.positionAt(r.end));
      }
      doRename(e, n, i, r) {
        let a = this.findDocumentHighlights(e, n, r).map(o => V.replace(o.range, i));
        return {
          changes: {
            [e.uri]: a
          }
        };
      }
      async resolveModuleReference(e, n, i) {
        if (Fe(n, "file://")) {
          let r = np(e);
          if (r && r !== "." && r !== "..") {
            let s = i.resolveReference("/", n),
              a = wr(n),
              o = await this.resolvePathToModule(r, a, s);
            if (o) {
              let l = e.substring(r.length + 1);
              return ft(o, l);
            }
          }
        }
      }
      async mapReference(e, n) {
        return e;
      }
      async resolveReference(e, n, i, r = !1, s = this.defaultSettings) {
        if (e[0] === "~" && e[1] !== "/" && this.fileSystemProvider) return e = e.substring(1), this.mapReference(await this.resolveModuleReference(e, n, i), r);
        let a = await this.mapReference(i.resolveReference(e, n), r);
        if (this.resolveModuleReferences) {
          if (a && (await this.fileExists(a))) return a;
          let o = await this.mapReference(await this.resolveModuleReference(e, n, i), r);
          if (o) return o;
        }
        if (a && !(await this.fileExists(a))) {
          let o = i.resolveReference("/", n);
          if (s && o) {
            if (e in s) return this.mapReference(ft(o, s[e]), r);
            let l = e.indexOf("/"),
              c = `${e.substring(0, l)}/`;
            if (c in s) {
              let h = s[c].slice(0, -1),
                m = ft(o, h);
              return this.mapReference(m = ft(m, e.substring(c.length - 1)), r);
            }
          }
        }
        return a;
      }
      async resolvePathToModule(e, n, i) {
        let r = ft(n, "node_modules", e, "package.json");
        if (await this.fileExists(r)) return wr(r);
        if (i && n.startsWith(i) && n.length !== i.length) return this.resolvePathToModule(e, wr(n), i);
      }
      async fileExists(e) {
        if (!this.fileSystemProvider) return !1;
        try {
          let n = await this.fileSystemProvider.stat(e);
          return !(n.type === Ye.Unknown && n.size === -1);
        } catch {
          return !1;
        }
      }
      async getContent(e) {
        if (!this.fileSystemProvider || !this.fileSystemProvider.getContent) return null;
        try {
          return await this.fileSystemProvider.getContent(e);
        } catch {
          return null;
        }
      }
    };
  });
function VS(t) {
  switch (t) {
    case "ignore":
      return Ke.Ignore;
    case "warning":
      return Ke.Warning;
    case "error":
      return Ke.Error;
  }
  return null;
}
var Oe,
  vr,
  i1,
  Vt,
  Ie,
  rp,
  me,
  r1,
  il,
  rl = Z(() => {
    "use strict";

    Je();
    Oe = Ge(gt()), vr = Ke.Warning, i1 = Ke.Error, Vt = Ke.Ignore, Ie = class {
      constructor(e, n, i) {
        this.id = e, this.message = n, this.defaultValue = i;
      }
    }, rp = class {
      constructor(e, n, i) {
        this.id = e, this.message = n, this.defaultValue = i;
      }
    }, me = {
      AllVendorPrefixes: new Ie("compatibleVendorPrefixes", Oe.t("When using a vendor-specific prefix make sure to also include all other vendor-specific properties"), Vt),
      IncludeStandardPropertyWhenUsingVendorPrefix: new Ie("vendorPrefix", Oe.t("When using a vendor-specific prefix also include the standard property"), vr),
      DuplicateDeclarations: new Ie("duplicateProperties", Oe.t("Do not use duplicate style definitions"), Vt),
      EmptyRuleSet: new Ie("emptyRules", Oe.t("Do not use empty rulesets"), vr),
      ImportStatemement: new Ie("importStatement", Oe.t("Import statements do not load in parallel"), Vt),
      BewareOfBoxModelSize: new Ie("boxModel", Oe.t("Do not use width or height when using padding or border"), Vt),
      UniversalSelector: new Ie("universalSelector", Oe.t("The universal selector (*) is known to be slow"), Vt),
      ZeroWithUnit: new Ie("zeroUnits", Oe.t("No unit for zero needed"), Vt),
      RequiredPropertiesForFontFace: new Ie("fontFaceProperties", Oe.t("@font-face rule must define 'src' and 'font-family' properties"), vr),
      HexColorLength: new Ie("hexColorLength", Oe.t("Hex colors must consist of three, four, six or eight hex numbers"), i1),
      ArgsInColorFunction: new Ie("argumentsInColorFunction", Oe.t("Invalid number of parameters"), i1),
      UnknownProperty: new Ie("unknownProperties", Oe.t("Unknown property."), vr),
      UnknownAtRules: new Ie("unknownAtRules", Oe.t("Unknown at-rule."), vr),
      IEStarHack: new Ie("ieHack", Oe.t("IE hacks are only necessary when supporting IE7 and older"), Vt),
      UnknownVendorSpecificProperty: new Ie("unknownVendorSpecificProperties", Oe.t("Unknown vendor specific property."), Vt),
      PropertyIgnoredDueToDisplay: new Ie("propertyIgnoredDueToDisplay", Oe.t("Property is ignored due to the display."), vr),
      AvoidImportant: new Ie("important", Oe.t("Avoid using !important. It is an indication that the specificity of the entire CSS has gotten out of control and needs to be refactored."), Vt),
      AvoidFloat: new Ie("float", Oe.t("Avoid using 'float'. Floats lead to fragile CSS that is easy to break if one aspect of the layout changes."), Vt),
      AvoidIdSelector: new Ie("idSelector", Oe.t("Selectors should not contain IDs because these rules are too tightly coupled with the HTML."), Vt)
    }, r1 = {
      ValidProperties: new rp("validProperties", Oe.t("A list of properties that are not validated against the `unknownProperties` rule."), [])
    }, il = class {
      constructor(e = {}) {
        this.conf = e;
      }
      getRule(e) {
        if (this.conf.hasOwnProperty(e.id)) {
          let n = VS(this.conf[e.id]);
          if (n) return n;
        }
        return e.defaultValue;
      }
      getSetting(e) {
        return this.conf[e.id];
      }
    };
  });
var s1,
  Fr,
  a1 = Z(() => {
    "use strict";

    Je();
    wn();
    rl();
    Et();
    s1 = Ge(gt()), Fr = class {
      constructor(e) {
        this.cssDataManager = e;
      }
      doCodeActions(e, n, i, r) {
        return this.doCodeActions2(e, n, i, r).map(s => {
          let a = s.edit && s.edit.documentChanges && s.edit.documentChanges[0];
          return Kt.create(s.title, "_css.applyCodeAction", e.uri, e.version, a && a.edits);
        });
      }
      doCodeActions2(e, n, i, r) {
        let s = [];
        if (i.diagnostics) for (let a of i.diagnostics) this.appendFixesForMarker(e, r, a, s);
        return s;
      }
      getFixesForUnknownProperty(e, n, i, r) {
        let s = n.getName(),
          a = [];
        this.cssDataManager.getProperties().forEach(l => {
          let c = dg(s, l.name);
          c >= s.length / 2 && a.push({
            property: l.name,
            score: c
          });
        }), a.sort((l, c) => c.score - l.score || l.property.localeCompare(c.property));
        let o = 3;
        for (let l of a) {
          let c = l.property,
            h = s1.t("Rename to '{0}'", c),
            m = V.replace(i.range, c),
            w = Ti.create(e.uri, e.version),
            y = {
              documentChanges: [Tn.create(w, [m])]
            },
            O = Wi.create(h, y, Ni.QuickFix);
          if (O.diagnostics = [i], r.push(O), --o <= 0) return;
        }
      }
      appendFixesForMarker(e, n, i, r) {
        if (i.code !== me.UnknownProperty.id) return;
        let s = e.offsetAt(i.range.start),
          a = e.offsetAt(i.range.end),
          o = mr(n, s);
        for (let l = o.length - 1; l >= 0; l--) {
          let c = o[l];
          if (c instanceof Ve) {
            let h = c.getProperty();
            if (h && h.offset === s && h.end === a) {
              this.getFixesForUnknownProperty(e, h, i, r);
              return;
            }
          }
        }
      }
    };
  });
function Cs(t, e, n, i) {
  let r = t[e];
  r.value = n, n && (Gh(r.properties, i) || r.properties.push(i));
}
function HS(t, e, n) {
  Cs(t, "top", e, n), Cs(t, "right", e, n), Cs(t, "bottom", e, n), Cs(t, "left", e, n);
}
function Xe(t, e, n, i) {
  e === "top" || e === "right" || e === "bottom" || e === "left" ? Cs(t, e, n, i) : HS(t, n, i);
}
function sp(t, e, n) {
  switch (e.length) {
    case 1:
      Xe(t, void 0, e[0], n);
      break;
    case 2:
      Xe(t, "top", e[0], n), Xe(t, "bottom", e[0], n), Xe(t, "right", e[1], n), Xe(t, "left", e[1], n);
      break;
    case 3:
      Xe(t, "top", e[0], n), Xe(t, "right", e[1], n), Xe(t, "left", e[1], n), Xe(t, "bottom", e[2], n);
      break;
    case 4:
      Xe(t, "top", e[0], n), Xe(t, "right", e[1], n), Xe(t, "bottom", e[2], n), Xe(t, "left", e[3], n);
      break;
  }
}
function ap(t, e) {
  for (let n of e) if (t.matches(n)) return !0;
  return !1;
}
function xs(t, e = !0) {
  return e && ap(t, ["initial", "unset"]) ? !1 : parseFloat(t.getText()) !== 0;
}
function o1(t, e = !0) {
  return t.map(n => xs(n, e));
}
function al(t, e = !0) {
  return !(ap(t, ["none", "hidden"]) || e && ap(t, ["initial", "unset"]));
}
function GS(t, e = !0) {
  return t.map(n => al(n, e));
}
function KS(t) {
  let e = t.getChildren();
  if (e.length === 1) {
    let n = e[0];
    return xs(n) && al(n);
  }
  for (let n of e) {
    let i = n;
    if (!xs(i, !1) || !al(i, !1)) return !1;
  }
  return !0;
}
function op(t) {
  let e = {
    top: {
      value: !1,
      properties: []
    },
    right: {
      value: !1,
      properties: []
    },
    bottom: {
      value: !1,
      properties: []
    },
    left: {
      value: !1,
      properties: []
    }
  };
  for (let n of t) {
    let i = n.node.value;
    if (!(typeof i > "u")) switch (n.fullPropertyName) {
      case "box-sizing":
        return {
          top: {
            value: !1,
            properties: []
          },
          right: {
            value: !1,
            properties: []
          },
          bottom: {
            value: !1,
            properties: []
          },
          left: {
            value: !1,
            properties: []
          }
        };
      case "width":
        e.width = n;
        break;
      case "height":
        e.height = n;
        break;
      default:
        let r = n.fullPropertyName.split("-");
        switch (r[0]) {
          case "border":
            switch (r[1]) {
              case void 0:
              case "top":
              case "right":
              case "bottom":
              case "left":
                switch (r[2]) {
                  case void 0:
                    Xe(e, r[1], KS(i), n);
                    break;
                  case "width":
                    Xe(e, r[1], xs(i, !1), n);
                    break;
                  case "style":
                    Xe(e, r[1], al(i, !0), n);
                    break;
                }
                break;
              case "width":
                sp(e, o1(i.getChildren(), !1), n);
                break;
              case "style":
                sp(e, GS(i.getChildren(), !0), n);
                break;
            }
            break;
          case "padding":
            r.length === 1 ? sp(e, o1(i.getChildren(), !0), n) : Xe(e, r[1], xs(i, !0), n);
            break;
        }
        break;
    }
  }
  return e;
}
var sl,
  l1 = Z(() => {
    "use strict";

    Ko();
    sl = class {
      constructor(e) {
        this.fullPropertyName = e.getFullPropertyName().toLowerCase(), this.node = e;
      }
    };
  });