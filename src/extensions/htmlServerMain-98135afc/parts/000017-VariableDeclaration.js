var I1,
  $s,
  fi,
  Vs,
  ul,
  Mn,
  js,
  pl,
  Su,
  O1 = J(() => {
    "use strict";

    it();
    ni();
    I1 = He(ot());
    Us();
    $s = class t {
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
        for (; e.parent && !(e.parent instanceof fi);) e = e.parent;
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
        return this.parent && !(this.parent instanceof fi) && this.parent.cloneWithParent().addChild(e), e;
      }
    }, fi = class extends $s {}, Vs = class extends $s {
      constructor(e) {
        super(), this.addAttr("name", e);
      }
    }, ul = class {
      constructor(e) {
        this.quote = e, this.result = [];
      }
      print(e, n) {
        this.result = [], e instanceof fi ? e.children && this.doPrint(e.children, 0) : this.doPrint([e], 0);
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
        if (e instanceof Vs || i === "\u2026") {
          this.writeLine(n, i);
          return;
        }
        let r = ["<"];
        if (i ? r.push(i) : r.push("element"), e.attributes) {
          for (let s of e.attributes) if (s.name !== "name") {
            r.push(" "), r.push(s.name);
            let a = s.value;
            a && (r.push("="), r.push(Mn.ensure(a, this.quote)));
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
    })(Mn || (Mn = {}));
    js = class {
      constructor() {
        this.id = 0, this.attr = 0, this.tag = 0;
      }
    };
    pl = class {
      constructor(e) {
        this.cssDataManager = e;
      }
      selectorToMarkedString(e, n) {
        let i = Gy(e);
        if (i) {
          let r = new ul('"').print(i, n);
          return r.push(this.selectorToSpecificityMarkedString(e)), r;
        } else return [];
      }
      simpleSelectorToMarkedString(e) {
        let n = P1(e),
          i = new ul('"').print(n);
        return i.push(this.selectorToSpecificityMarkedString(e)), i;
      }
      isPseudoElementIdentifier(e) {
        let n = e.match(/^::?([\w-]+)/);
        return n ? !!this.cssDataManager.getPseudoElement("::" + n[1]) : !1;
      }
      selectorToSpecificityMarkedString(e) {
        let n = s => {
            let a = new js(),
              l = new js();
            for (let o of s) for (let c of o.getChildren()) {
              let h = i(c);
              if (h.id > l.id) {
                l = h;
                continue;
              } else if (h.id < l.id) continue;
              if (h.attr > l.attr) {
                l = h;
                continue;
              } else if (h.attr < l.attr) continue;
              if (h.tag > l.tag) {
                l = h;
                continue;
              }
            }
            return a.id += l.id, a.attr += l.attr, a.tag += l.tag, a;
          },
          i = s => {
            let a = new js();
            e: for (let l of s.getChildren()) {
              switch (l.type) {
                case C.IdentifierSelector:
                  a.id++;
                  break;
                case C.ClassSelector:
                case C.AttributeSelector:
                  a.attr++;
                  break;
                case C.ElementNameSelector:
                  if (l.matches("*")) break;
                  a.tag++;
                  break;
                case C.PseudoSelector:
                  let o = l.getText(),
                    c = l.getChildren();
                  if (this.isPseudoElementIdentifier(o)) {
                    if (o.match(/^::slotted/i) && c.length > 0) {
                      a.tag++;
                      let h = n(c);
                      a.id += h.id, a.attr += h.attr, a.tag += h.tag;
                      continue e;
                    }
                    a.tag++;
                    continue e;
                  }
                  if (o.match(/^:where/i)) continue e;
                  if (o.match(/^:(?:not|has|is)/i) && c.length > 0) {
                    let h = n(c);
                    a.id += h.id, a.attr += h.attr, a.tag += h.tag;
                    continue e;
                  }
                  if (o.match(/^:(?:host|host-context)/i) && c.length > 0) {
                    a.attr++;
                    let h = n(c);
                    a.id += h.id, a.attr += h.attr, a.tag += h.tag;
                    continue e;
                  }
                  if (o.match(/^:(?:nth-child|nth-last-child)/i) && c.length > 0) {
                    a.attr++;
                    let h = c[c.length - 1];
                    if (c.length > 2 && h.type === C.SelectorList) {
                      let y = n(h.getChildren());
                      a.id += y.id, a.attr += y.attr, a.tag += y.tag;
                      continue e;
                    }
                    let d = new pi(),
                      u = c[1].getText();
                    d.scanner.setSource(u);
                    let b = d.scanner.scan(),
                      M = d.scanner.scan();
                    if (b.text === "n" || b.text === "-n" && M.text === "of") {
                      let y = [],
                        T = u.slice(M.offset + 2).split(",");
                      for (let v of T) {
                        let I = d.internalParse(v, d._parseSelector);
                        I && y.push(I);
                      }
                      let m = n(y);
                      a.id += m.id, a.attr += m.attr, a.tag += m.tag;
                      continue e;
                    }
                    continue e;
                  }
                  a.attr++;
                  continue e;
              }
              if (l.getChildren().length > 0) {
                let o = i(l);
                a.id += o.id, a.attr += o.attr, a.tag += o.tag;
              }
            }
            return a;
          },
          r = i(e);
        return `[${I1.t("Selector Specificity")}](https://developer.mozilla.org/docs/Web/CSS/Specificity): (${r.id}, ${r.attr}, ${r.tag})`;
      }
    }, Su = class {
      constructor(e) {
        this.prev = null, this.element = e;
      }
      processSelector(e) {
        let n = null;
        if (!(this.element instanceof fi) && e.getChildren().some(i => i.hasChildren() && i.getChild(0).type === C.SelectorCombinator)) {
          let i = this.element.findRoot();
          i.parent instanceof fi && (n = this.element, this.element = i.parent, this.element.removeChild(i), this.prev = null);
        }
        for (let i of e.getChildren()) {
          if (i instanceof Wt) {
            if (this.prev instanceof Wt) {
              let a = new Vs("\u2026");
              this.element.addChild(a), this.element = a;
            } else this.prev && (this.prev.matches("+") || this.prev.matches("~")) && this.element.parent && (this.element = this.element.parent);
            this.prev && this.prev.matches("~") && this.element.addChild(new Vs("\u22EE"));
            let r = P1(i, n),
              s = r.findRoot();
            this.element.addChild(s), this.element = r;
          }
          (i instanceof Wt || i.type === C.SelectorCombinatorParent || i.type === C.SelectorCombinatorShadowPiercingDescendant || i.type === C.SelectorCombinatorSibling || i.type === C.SelectorCombinatorAllSiblings) && (this.prev = i);
        }
      }
    };
  });
var ml,
  z1 = J(() => {
    "use strict";

    it();
    Wr();
    O1();
    An();
    Rt();
    Ws();
    ml = class {
      constructor(e, n) {
        this.clientCapabilities = e, this.cssDataManager = n, this.selectorPrinting = new pl(n);
      }
      configure(e) {
        this.defaultSettings = e;
      }
      doHover(e, n, i, r = this.defaultSettings) {
        function s(h) {
          return te.create(e.positionAt(h.offset), e.positionAt(h.end));
        }
        let a = e.offsetAt(n),
          l = Lr(i, a),
          o = null,
          c = [];
        for (let h = 0; h < l.length; h++) {
          let d = l[h];
          if (d instanceof oi) {
            let u = d.getChild(0);
            if (u instanceof li) {
              let b = `${u.getName()}`;
              c.push(`@scope${b ? ` ${b}` : ""}`);
            }
          }
          if (d instanceof ai) {
            let u = d.getChild(0);
            if (u instanceof ci) {
              let b = "@media " + u.getText();
              c.push(b);
            }
          }
          if (d instanceof Yt) {
            o = {
              contents: this.selectorPrinting.selectorToMarkedString(d, c),
              range: s(d)
            };
            break;
          }
          if (d instanceof Wt) {
            Pe(d.getText(), "@") || (o = {
              contents: this.selectorPrinting.simpleSelectorToMarkedString(d),
              range: s(d)
            });
            break;
          }
          if (d instanceof tt) {
            let u = d.getFullPropertyName(),
              b = this.cssDataManager.getProperty(u);
            if (b) {
              let M = Qt(b, this.doesSupportMarkdown(), r);
              M ? o = {
                contents: M,
                range: s(d)
              } : o = null;
            }
            continue;
          }
          if (d instanceof zr) {
            let u = d.getText(),
              b = this.cssDataManager.getAtDirective(u);
            if (b) {
              let M = Qt(b, this.doesSupportMarkdown(), r);
              M ? o = {
                contents: M,
                range: s(d)
              } : o = null;
            }
            continue;
          }
          if (d instanceof re && d.type === C.PseudoSelector) {
            let u = d.getText(),
              b = u.slice(0, 2) === "::" ? this.cssDataManager.getPseudoElement(u) : this.cssDataManager.getPseudoClass(u);
            if (b) {
              let M = Qt(b, this.doesSupportMarkdown(), r);
              M ? o = {
                contents: M,
                range: s(d)
              } : o = null;
            }
            continue;
          }
        }
        return o && (o.contents = this.convertContents(o.contents)), o;
      }
      convertContents(e) {
        return this.doesSupportMarkdown() || typeof e == "string" ? e : "kind" in e ? {
          kind: "plaintext",
          value: e.value
        } : Array.isArray(e) ? e.map(n => typeof n == "string" ? n : n.value) : e.value;
      }
      doesSupportMarkdown() {
        if (!vt(this.supportsMarkdown)) {
          if (!vt(this.clientCapabilities)) return this.supportsMarkdown = !0, this.supportsMarkdown;
          let e = this.clientCapabilities.textDocument && this.clientCapabilities.textDocument.hover;
          this.supportsMarkdown = e && e.contentFormat && Array.isArray(e.contentFormat) && e.contentFormat.indexOf(Ie.Markdown) !== -1;
        }
        return this.supportsMarkdown;
      }
    };
  });
function Ky(t, e) {
  let n = S1(t);
  if (n) {
    let i = Tn(t, e);
    return {
      color: n,
      range: i
    };
  }
  return null;
}
function Tn(t, e) {
  return te.create(e.positionAt(t.offset), e.positionAt(t.end));
}
function W1(t, e) {
  let n = e.start.line,
    i = e.end.line,
    r = t.start.line,
    s = t.end.line;
  return !(n < r || i < r || n > s || i > s || n === r && e.start.character < t.start.character || i === s && e.end.character > t.end.character);
}
function U1(t) {
  if (t.type === C.Selector) return Et.Write;
  if (t instanceof wt && t.parent && t.parent instanceof ii && t.isCustomProperty) return Et.Write;
  if (t.parent) switch (t.parent.type) {
    case C.FunctionDeclaration:
    case C.MixinDeclaration:
    case C.Keyframe:
    case C.VariableDeclaration:
    case C.FunctionParameter:
      return Et.Write;
  }
  return Et.Read;
}
function Hi(t) {
  let e = t.toString(16);
  return e.length !== 2 ? "0" + e : e;
}
function q1(t) {
  let e = t.indexOf("/");
  if (e === -1) return "";
  if (t[0] === "@") {
    let n = t.indexOf("/", e + 1);
    return n === -1 ? t : t.substring(0, n);
  }
  return t.substring(0, e);
}
var Gs,
  N1,
  L1,
  Ks,
  yu = J(() => {
    "use strict";

    Rt();
    Gs = He(ot());
    it();
    gu();
    Wr();
    An();
    ol();
    N1 = /^\w+:\/\//, L1 = /^data:/, Ks = class {
      constructor(e, n) {
        this.fileSystemProvider = e, this.resolveModuleReferences = n;
      }
      configure(e) {
        this.defaultSettings = e;
      }
      findDefinition(e, n, i) {
        let r = new qi(i),
          s = e.offsetAt(n),
          a = Yo(i, s);
        if (!a) return null;
        let l = r.findSymbolFromNode(a);
        return l ? {
          uri: e.uri,
          range: Tn(l.node, e)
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
          s = Yo(i, r);
        if (!(!s || s.type === C.Stylesheet || s.type === C.Declarations || s.type === C.ModuleConfig)) return s.type === C.Identifier && s.parent && s.parent.type === C.ClassSelector && (s = s.parent), s;
      }
      findDocumentHighlights(e, n, i) {
        let r = [],
          s = this.getHighlightNode(e, n, i);
        if (!s) return r;
        let a = new qi(i),
          l = a.findSymbolFromNode(s),
          o = s.getText();
        return i.accept(c => {
          if (l) {
            if (a.matchesSymbol(c, l)) return r.push({
              kind: U1(c),
              range: Tn(c, e)
            }), !1;
          } else s && s.type === c.type && c.matches(o) && r.push({
            kind: U1(c),
            range: Tn(c, e)
          });
          return !0;
        }), r;
      }
      isRawStringDocumentLinkNode(e) {
        return e.type === C.Import;
      }
      findDocumentLinks(e, n, i) {
        let r = this.findUnresolvedLinks(e, n),
          s = [];
        for (let a of r) {
          let l = a.link,
            o = l.target;
          if (!(!o || L1.test(o))) if (N1.test(o)) s.push(l);else {
            let c = i.resolveReference(o, e.uri);
            c && (l.target = c), s.push(l);
          }
        }
        return s;
      }
      async findDocumentLinks2(e, n, i) {
        let r = this.findUnresolvedLinks(e, n),
          s = [];
        for (let a of r) {
          let l = a.link,
            o = l.target;
          if (!(!o || L1.test(o))) if (N1.test(o)) s.push(l);else {
            let c = await this.resolveReference(o, e.uri, i, a.isRawLink);
            c !== void 0 && (l.target = c, s.push(l));
          }
        }
        return s;
      }
      findUnresolvedLinks(e, n) {
        let i = [],
          r = s => {
            let a = s.getText(),
              l = Tn(s, e);
            if (l.start.line === l.end.line && l.start.character === l.end.character) return;
            (Pe(a, "'") || Pe(a, '"')) && (a = a.slice(1, -1));
            let o = s.parent ? this.isRawStringDocumentLinkNode(s.parent) : !1;
            i.push({
              link: {
                target: a,
                range: l
              },
              isRawLink: o
            });
          };
        return n.accept(s => {
          if (s.type === C.URILiteral) {
            let a = s.getChild(0);
            return a && r(a), !1;
          }
          if (s.parent && this.isRawStringDocumentLinkNode(s.parent)) {
            let a = s.getText();
            return (Pe(a, "'") || Pe(a, '"')) && r(s), !1;
          }
          return !0;
        }), i;
      }
      findSymbolInformations(e, n) {
        let i = [],
          r = (s, a, l) => {
            let o = l instanceof re ? Tn(l, e) : l,
              c = {
                name: s || Gs.t("<undefined>"),
                kind: a,
                location: _n.create(e.uri, o)
              };
            i.push(c);
          };
        return this.collectDocumentSymbols(e, n, r), i;
      }
      findDocumentSymbols(e, n) {
        let i = [],
          r = [],
          s = (a, l, o, c, h) => {
            let d = o instanceof re ? Tn(o, e) : o,
              u = c instanceof re ? Tn(c, e) : c;
            (!u || !W1(d, u)) && (u = te.create(d.start, d.start));
            let b = {
                name: a || Gs.t("<undefined>"),
                kind: l,
                range: d,
                selectionRange: u
              },
              M = r.pop();
            for (; M && !W1(M[1], d);) M = r.pop();
            if (M) {
              let y = M[0];
              y.children || (y.children = []), y.children.push(b), r.push(M);
            } else i.push(b);
            h && r.push([b, Tn(h, e)]);
          };
        return this.collectDocumentSymbols(e, n, s), i;
      }
      collectDocumentSymbols(e, n, i) {
        n.accept(r => {
          if (r instanceof Dt) {
            for (let s of r.getSelectors().getChildren()) if (s instanceof Yt) {
              let a = te.create(e.positionAt(s.offset), e.positionAt(r.end));
              i(s.getText(), dt.Class, a, s, r.getDeclarations());
            }
          } else if (r instanceof di) i(r.getName(), dt.Variable, r, r.getVariable(), void 0);else if (r instanceof ui) i(r.getName(), dt.Method, r, r.getIdentifier(), r.getDeclarations());else if (r instanceof si) i(r.getName(), dt.Function, r, r.getIdentifier(), r.getDeclarations());else if (r instanceof Mr) {
            let s = Gs.t("@keyframes {0}", r.getName());
            i(s, dt.Class, r, r.getIdentifier(), r.getDeclarations());
          } else if (r instanceof Er) {
            let s = Gs.t("@font-face");
            i(s, dt.Class, r, void 0, r.getDeclarations());
          } else if (r instanceof ai) {
            let s = r.getChild(0);
            if (s instanceof ci) {
              let a = "@media " + s.getText();
              i(a, dt.Module, r, s, r.getDeclarations());
            }
          } else if (r instanceof oi) {
            let s = "",
              a = r.getChild(0);
            a instanceof li && (s = `${a.getName()}`), i(`@scope${s ? ` ${s}` : ""}`, dt.Module, r, a ?? void 0, r.getDeclarations());
          }
          return !0;
        });
      }
      findDocumentColors(e, n) {
        let i = [];
        return n.accept(r => {
          let s = Ky(r, e);
          return s && i.push(s), !0;
        }), i;
      }
      getColorPresentations(e, n, i, r) {
        let s = [],
          a = Math.round(i.red * 255),
          l = Math.round(i.green * 255),
          o = Math.round(i.blue * 255),
          c;
        i.alpha === 1 ? c = `rgb(${a}, ${l}, ${o})` : c = `rgba(${a}, ${l}, ${o}, ${i.alpha})`, s.push({
          label: c,
          textEdit: Z.replace(r, c)
        }), i.alpha === 1 ? c = `#${Hi(a)}${Hi(l)}${Hi(o)}` : c = `#${Hi(a)}${Hi(l)}${Hi(o)}${Hi(Math.round(i.alpha * 255))}`, s.push({
          label: c,
          textEdit: Z.replace(r, c)
        });
        let h = eu(i);
        h.a === 1 ? c = `hsl(${h.h}, ${Math.round(h.s * 100)}%, ${Math.round(h.l * 100)}%)` : c = `hsla(${h.h}, ${Math.round(h.s * 100)}%, ${Math.round(h.l * 100)}%, ${h.a})`, s.push({
          label: c,
          textEdit: Z.replace(r, c)
        });
        let d = u1(i);
        d.a === 1 ? c = `hwb(${d.h} ${Math.round(d.w * 100)}% ${Math.round(d.b * 100)}%)` : c = `hwb(${d.h} ${Math.round(d.w * 100)}% ${Math.round(d.b * 100)}% / ${d.a})`, s.push({
          label: c,
          textEdit: Z.replace(r, c)
        });
        let u = tu(i);
        u.alpha === 1 ? c = `lab(${u.l}% ${u.a} ${u.b})` : c = `lab(${u.l}% ${u.a} ${u.b} / ${u.alpha})`, s.push({
          label: c,
          textEdit: Z.replace(r, c)
        });
        let b = f1(i);
        b.alpha === 1 ? c = `lch(${b.l}% ${b.c} ${b.h})` : c = `lch(${b.l}% ${b.c} ${b.h} / ${b.alpha})`, s.push({
          label: c,
          textEdit: Z.replace(r, c)
        });
        let M = nu(i);
        c = M.alpha === 1 ? `oklab(${M.l}% ${M.a} ${M.b})` : `oklab(${M.l}% ${M.a} ${M.b} / ${M.alpha})`, s.push({
          label: c,
          textEdit: Z.replace(r, c)
        });
        let y = g1(i);
        return c = y.alpha === 1 ? `oklch(${y.l}% ${y.c} ${y.h})` : `oklch(${y.l}% ${y.c} ${y.h} / ${y.alpha})`, s.push({
          label: c,
          textEdit: Z.replace(r, c)
        }), s;
      }
      prepareRename(e, n, i) {
        let r = this.getHighlightNode(e, n, i);
        if (r) return te.create(e.positionAt(r.offset), e.positionAt(r.end));
      }
      doRename(e, n, i, r) {
        let a = this.findDocumentHighlights(e, n, r).map(l => Z.replace(l.range, i));
        return {
          changes: {
            [e.uri]: a
          }
        };
      }
      async resolveModuleReference(e, n, i) {
        if (Pe(n, "file://")) {
          let r = q1(e);
          if (r && r !== "." && r !== "..") {
            let s = i.resolveReference("/", n),
              a = Hs(n),
              l = await this.resolvePathToModule(r, a, s);
            if (l) {
              let o = e.substring(r.length + 1);
              return kn(l, o);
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
          let l = await this.mapReference(await this.resolveModuleReference(e, n, i), r);
          if (l) return l;
        }
        if (a && !(await this.fileExists(a))) {
          let l = i.resolveReference("/", n);
          if (s && l) {
            if (e in s) return this.mapReference(kn(l, s[e]), r);
            let o = e.indexOf("/"),
              c = `${e.substring(0, o)}/`;
            if (c in s) {
              let h = s[c].slice(0, -1),
                d = kn(l, h);
              return this.mapReference(d = kn(d, e.substring(c.length - 1)), r);
            }
          }
        }
        return a;
      }
      async resolvePathToModule(e, n, i) {
        let r = kn(n, "node_modules", e, "package.json");
        if (await this.fileExists(r)) return Hs(r);
        if (i && n.startsWith(i) && n.length !== i.length) return this.resolvePathToModule(e, Hs(n), i);
      }
      async fileExists(e) {
        if (!this.fileSystemProvider) return !1;
        try {
          let n = await this.fileSystemProvider.stat(e);
          return !(n.type === rt.Unknown && n.size === -1);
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
function Jy(t) {
  switch (t) {
    case "ignore":
      return nt.Ignore;
    case "warning":
      return nt.Warning;
    case "error":
      return nt.Error;
  }
  return null;
}
var je,
  $r,
  H1,
  en,
  $e,
  Fu,
  ve,
  B1,
  fl,
  gl = J(() => {
    "use strict";

    it();
    je = He(ot()), $r = nt.Warning, H1 = nt.Error, en = nt.Ignore, $e = class {
      constructor(e, n, i) {
        this.id = e, this.message = n, this.defaultValue = i;
      }
    }, Fu = class {
      constructor(e, n, i) {
        this.id = e, this.message = n, this.defaultValue = i;
      }
    }, ve = {
      AllVendorPrefixes: new $e("compatibleVendorPrefixes", je.t("When using a vendor-specific prefix make sure to also include all other vendor-specific properties"), en),
      IncludeStandardPropertyWhenUsingVendorPrefix: new $e("vendorPrefix", je.t("When using a vendor-specific prefix also include the standard property"), $r),
      DuplicateDeclarations: new $e("duplicateProperties", je.t("Do not use duplicate style definitions"), en),
      EmptyRuleSet: new $e("emptyRules", je.t("Do not use empty rulesets"), $r),
      ImportStatemement: new $e("importStatement", je.t("Import statements do not load in parallel"), en),
      BewareOfBoxModelSize: new $e("boxModel", je.t("Do not use width or height when using padding or border"), en),
      UniversalSelector: new $e("universalSelector", je.t("The universal selector (*) is known to be slow"), en),
      ZeroWithUnit: new $e("zeroUnits", je.t("No unit for zero needed"), en),
      RequiredPropertiesForFontFace: new $e("fontFaceProperties", je.t("@font-face rule must define 'src' and 'font-family' properties"), $r),
      HexColorLength: new $e("hexColorLength", je.t("Hex colors must consist of three, four, six or eight hex numbers"), H1),
      ArgsInColorFunction: new $e("argumentsInColorFunction", je.t("Invalid number of parameters"), H1),
      UnknownProperty: new $e("unknownProperties", je.t("Unknown property."), $r),
      UnknownAtRules: new $e("unknownAtRules", je.t("Unknown at-rule."), $r),
      IEStarHack: new $e("ieHack", je.t("IE hacks are only necessary when supporting IE7 and older"), en),
      UnknownVendorSpecificProperty: new $e("unknownVendorSpecificProperties", je.t("Unknown vendor specific property."), en),
      PropertyIgnoredDueToDisplay: new $e("propertyIgnoredDueToDisplay", je.t("Property is ignored due to the display."), $r),
      AvoidImportant: new $e("important", je.t("Avoid using !important. It is an indication that the specificity of the entire CSS has gotten out of control and needs to be refactored."), en),
      AvoidFloat: new $e("float", je.t("Avoid using 'float'. Floats lead to fragile CSS that is easy to break if one aspect of the layout changes."), en),
      AvoidIdSelector: new $e("idSelector", je.t("Selectors should not contain IDs because these rules are too tightly coupled with the HTML."), en)
    }, B1 = {
      ValidProperties: new Fu("validProperties", je.t("A list of properties that are not validated against the `unknownProperties` rule."), [])
    }, fl = class {
      constructor(e = {}) {
        this.conf = e;
      }
      getRule(e) {
        if (this.conf.hasOwnProperty(e.id)) {
          let n = Jy(this.conf[e.id]);
          if (n) return n;
        }
        return e.defaultValue;
      }
      getSetting(e) {
        return this.conf[e.id];
      }
    };
  });
var j1,
  bl,
  $1 = J(() => {
    "use strict";

    it();
    An();
    gl();
    Rt();
    j1 = He(ot()), bl = class {
      constructor(e) {
        this.cssDataManager = e;
      }
      doCodeActions(e, n, i, r) {
        return this.doCodeActions2(e, n, i, r).map(s => {
          let a = s.edit && s.edit.documentChanges && s.edit.documentChanges[0];
          return $t.create(s.title, "_css.applyCodeAction", e.uri, e.version, a && a.edits);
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
        this.cssDataManager.getProperties().forEach(o => {
          let c = Jb(s, o.name);
          c >= s.length / 2 && a.push({
            property: o.name,
            score: c
          });
        }), a.sort((o, c) => c.score - o.score || o.property.localeCompare(c.property));
        let l = 3;
        for (let o of a) {
          let c = o.property,
            h = j1.t("Rename to '{0}'", c),
            d = Z.replace(i.range, c),
            u = rr.create(e.uri, e.version),
            b = {
              documentChanges: [Vn.create(u, [d])]
            },
            M = ar.create(h, b, sr.QuickFix);
          if (M.diagnostics = [i], r.push(M), --l <= 0) return;
        }
      }
      appendFixesForMarker(e, n, i, r) {
        if (i.code !== ve.UnknownProperty.id) return;
        let s = e.offsetAt(i.range.start),
          a = e.offsetAt(i.range.end),
          l = Lr(n, s);
        for (let o = l.length - 1; o >= 0; o--) {
          let c = l[o];
          if (c instanceof tt) {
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
function Js(t, e, n, i) {
  let r = t[e];
  r.value = n, n && (pu(r.properties, i) || r.properties.push(i));
}
function Yy(t, e, n) {
  Js(t, "top", e, n), Js(t, "right", e, n), Js(t, "bottom", e, n), Js(t, "left", e, n);
}
function st(t, e, n, i) {
  e === "top" || e === "right" || e === "bottom" || e === "left" ? Js(t, e, n, i) : Yy(t, n, i);
}
function Cu(t, e, n) {
  switch (e.length) {
    case 1:
      st(t, void 0, e[0], n);
      break;
    case 2:
      st(t, "top", e[0], n), st(t, "bottom", e[0], n), st(t, "right", e[1], n), st(t, "left", e[1], n);
      break;
    case 3:
      st(t, "top", e[0], n), st(t, "right", e[1], n), st(t, "left", e[1], n), st(t, "bottom", e[2], n);
      break;
    case 4:
      st(t, "top", e[0], n), st(t, "right", e[1], n), st(t, "bottom", e[2], n), st(t, "left", e[3], n);
      break;
  }
}
function Au(t, e) {
  for (let n of e) if (t.matches(n)) return !0;
  return !1;
}
function Ys(t, e = !0) {
  return e && Au(t, ["initial", "unset"]) ? !1 : parseFloat(t.getText()) !== 0;
}
function V1(t, e = !0) {
  return t.map(n => Ys(n, e));
}
function _l(t, e = !0) {
  return !(Au(t, ["none", "hidden"]) || e && Au(t, ["initial", "unset"]));
}
function Xy(t, e = !0) {
  return t.map(n => _l(n, e));
}
function Zy(t) {
  let e = t.getChildren();
  if (e.length === 1) {
    let n = e[0];
    return Ys(n) && _l(n);
  }
  for (let n of e) {
    let i = n;
    if (!Ys(i, !1) || !_l(i, !1)) return !1;
  }
  return !0;
}
function xu(t) {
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
                    st(e, r[1], Zy(i), n);
                    break;
                  case "width":
                    st(e, r[1], Ys(i, !1), n);
                    break;
                  case "style":
                    st(e, r[1], _l(i, !0), n);
                    break;
                }
                break;
              case "width":
                Cu(e, V1(i.getChildren(), !1), n);
                break;
              case "style":
                Cu(e, Xy(i.getChildren(), !0), n);
                break;
            }
            break;
          case "padding":
            r.length === 1 ? Cu(e, V1(i.getChildren(), !0), n) : st(e, r[1], Ys(i, !0), n);
            break;
        }
        break;
    }
  }
  return e;
}
var wl,
  G1 = J(() => {
    "use strict";

    sl();
    wl = class {
      constructor(e) {
        this.fullPropertyName = e.getFullPropertyName().toLowerCase(), this.node = e;
      }
    };
  });