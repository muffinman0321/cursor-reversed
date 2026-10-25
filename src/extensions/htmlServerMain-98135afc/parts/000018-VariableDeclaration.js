var dn,
  vl,
  Xs,
  K1 = J(() => {
    "use strict";

    dn = He(ot());
    Wr();
    it();
    sl();
    gl();
    G1();
    vl = class {
      constructor() {
        this.data = {};
      }
      add(e, n, i) {
        let r = this.data[e];
        r || (r = {
          nodes: [],
          names: []
        }, this.data[e] = r), r.names.push(n), i && r.nodes.push(i);
      }
    }, Xs = class t {
      static entries(e, n, i, r, s) {
        let a = new t(n, i, r);
        return e.acceptVisitor(a), a.completeValidations(), a.getEntries(s);
      }
      constructor(e, n, i) {
        this.cssDataManager = i, this.warnings = [], this.settings = n, this.documentText = e.getText(), this.keyframes = new vl(), this.validProperties = {};
        let r = n.getSetting(B1.ValidProperties);
        Array.isArray(r) && r.forEach(s => {
          if (typeof s == "string") {
            let a = s.trim().toLowerCase();
            a.length && (this.validProperties[a] = !0);
          }
        });
      }
      isValidPropertyDeclaration(e) {
        let n = e.fullPropertyName;
        return this.validProperties[n];
      }
      fetch(e, n) {
        let i = [];
        for (let r of e) r.fullPropertyName === n && i.push(r);
        return i;
      }
      fetchWithValue(e, n, i) {
        let r = [];
        for (let s of e) if (s.fullPropertyName === n) {
          let a = s.node.getValue();
          a && this.findValueInExpression(a, i) && r.push(s);
        }
        return r;
      }
      findValueInExpression(e, n) {
        let i = !1;
        return e.accept(r => (r.type === C.Identifier && r.matches(n) && (i = !0), !i)), i;
      }
      getEntries(e = nt.Warning | nt.Error) {
        return this.warnings.filter(n => (n.getLevel() & e) !== 0);
      }
      addEntry(e, n, i) {
        let r = new Nr(e, n, this.settings.getRule(n), i);
        this.warnings.push(r);
      }
      getMissingNames(e, n) {
        let i = e.slice(0);
        for (let s = 0; s < n.length; s++) {
          let a = i.indexOf(n[s]);
          a !== -1 && (i[a] = null);
        }
        let r = null;
        for (let s = 0; s < i.length; s++) {
          let a = i[s];
          a && (r === null ? r = dn.t("'{0}'", a) : r = dn.t("{0}, '{1}'", r, a));
        }
        return r;
      }
      visitNode(e) {
        switch (e.type) {
          case C.UnknownAtRule:
            return this.visitUnknownAtRule(e);
          case C.Keyframe:
            return this.visitKeyframe(e);
          case C.FontFace:
            return this.visitFontFace(e);
          case C.Ruleset:
            return this.visitRuleSet(e);
          case C.SimpleSelector:
            return this.visitSimpleSelector(e);
          case C.Function:
            return this.visitFunction(e);
          case C.NumericValue:
            return this.visitNumericValue(e);
          case C.Import:
            return this.visitImport(e);
          case C.HexColorValue:
            return this.visitHexColorValue(e);
          case C.Prio:
            return this.visitPrio(e);
          case C.IdentifierSelector:
            return this.visitIdentifierSelector(e);
        }
        return !0;
      }
      completeValidations() {
        this.validateKeyframes();
      }
      visitUnknownAtRule(e) {
        let n = e.getChild(0);
        return !n || this.cssDataManager.getAtDirective(n.getText()) ? !1 : (this.addEntry(n, ve.UnknownAtRules, `Unknown at rule ${n.getText()}`), !0);
      }
      visitKeyframe(e) {
        let n = e.getKeyword();
        if (!n) return !1;
        let i = n.getText();
        return this.keyframes.add(e.getName(), i, i !== "@keyframes" ? n : null), !0;
      }
      validateKeyframes() {
        let e = ["@-webkit-keyframes", "@-moz-keyframes", "@-o-keyframes"];
        for (let n in this.keyframes.data) {
          let i = this.keyframes.data[n].names,
            r = i.indexOf("@keyframes") === -1;
          if (!r && i.length === 1) continue;
          let s = this.getMissingNames(e, i);
          if (s || r) for (let a of this.keyframes.data[n].nodes) {
            if (r) {
              let l = dn.t("Always define standard rule '@keyframes' when defining keyframes.");
              this.addEntry(a, ve.IncludeStandardPropertyWhenUsingVendorPrefix, l);
            }
            if (s) {
              let l = dn.t("Always include all vendor specific rules: Missing: {0}", s);
              this.addEntry(a, ve.AllVendorPrefixes, l);
            }
          }
        }
        return !0;
      }
      visitSimpleSelector(e) {
        let n = this.documentText.charAt(e.offset);
        return e.length === 1 && n === "*" && this.addEntry(e, ve.UniversalSelector), !0;
      }
      visitIdentifierSelector(e) {
        return this.addEntry(e, ve.AvoidIdSelector), !0;
      }
      visitImport(e) {
        return this.addEntry(e, ve.ImportStatemement), !0;
      }
      visitRuleSet(e) {
        let n = e.getDeclarations();
        if (!n) return !1;
        n.hasChildren() || this.addEntry(e.getSelectors(), ve.EmptyRuleSet);
        let i = [];
        for (let o of n.getChildren()) o instanceof tt && i.push(new wl(o));
        let r = xu(i);
        if (r.width) {
          let o = [];
          if (r.right.value && (o = qs(o, r.right.properties)), r.left.value && (o = qs(o, r.left.properties)), o.length !== 0) {
            for (let c of o) this.addEntry(c.node, ve.BewareOfBoxModelSize);
            this.addEntry(r.width.node, ve.BewareOfBoxModelSize);
          }
        }
        if (r.height) {
          let o = [];
          if (r.top.value && (o = qs(o, r.top.properties)), r.bottom.value && (o = qs(o, r.bottom.properties)), o.length !== 0) {
            for (let c of o) this.addEntry(c.node, ve.BewareOfBoxModelSize);
            this.addEntry(r.height.node, ve.BewareOfBoxModelSize);
          }
        }
        let s = this.fetchWithValue(i, "display", "inline-block");
        if (s.length > 0) {
          let o = this.fetch(i, "float");
          for (let c = 0; c < o.length; c++) {
            let h = o[c].node,
              d = h.getValue();
            d && !d.matches("none") && this.addEntry(h, ve.PropertyIgnoredDueToDisplay, dn.t("inline-block is ignored due to the float. If 'float' has a value other than 'none', the box is floated and 'display' is treated as 'block'"));
          }
        }
        if (s = this.fetchWithValue(i, "display", "block"), s.length > 0) {
          let o = this.fetch(i, "vertical-align");
          for (let c = 0; c < o.length; c++) this.addEntry(o[c].node, ve.PropertyIgnoredDueToDisplay, dn.t("Property is ignored due to the display. With 'display: block', vertical-align should not be used."));
        }
        let a = this.fetch(i, "float");
        for (let o = 0; o < a.length; o++) {
          let c = a[o];
          this.isValidPropertyDeclaration(c) || this.addEntry(c.node, ve.AvoidFloat);
        }
        for (let o = 0; o < i.length; o++) {
          let c = i[o];
          if (c.fullPropertyName !== "background" && !this.validProperties[c.fullPropertyName]) {
            let h = c.node.getValue();
            if (h && this.documentText.charAt(h.offset) !== "-") {
              let d = this.fetch(i, c.fullPropertyName);
              if (d.length > 1) for (let u = 0; u < d.length; u++) {
                let b = d[u].node.getValue();
                b && this.documentText.charAt(b.offset) !== "-" && d[u] !== c && this.addEntry(c.node, ve.DuplicateDeclarations);
              }
            }
          }
        }
        if (!e.getSelectors().matches(":export")) {
          let o = new vl(),
            c = !1;
          for (let h of i) {
            let d = h.node;
            if (this.isCSSDeclaration(d)) {
              let u = h.fullPropertyName,
                b = u.charAt(0);
              if (b === "-") {
                if (u.charAt(1) !== "-") {
                  !this.cssDataManager.isKnownProperty(u) && !this.validProperties[u] && this.addEntry(d.getProperty(), ve.UnknownVendorSpecificProperty);
                  let M = d.getNonPrefixedPropertyName();
                  o.add(M, u, d.getProperty());
                }
              } else {
                let M = u;
                (b === "*" || b === "_") && (this.addEntry(d.getProperty(), ve.IEStarHack), u = u.substr(1)), !this.cssDataManager.isKnownProperty(M) && !this.cssDataManager.isKnownProperty(u) && (this.validProperties[u] || this.addEntry(d.getProperty(), ve.UnknownProperty, dn.t("Unknown property: '{0}'", d.getFullPropertyName()))), o.add(u, u, null);
              }
            } else c = !0;
          }
          if (!c) for (let h in o.data) {
            let d = o.data[h],
              u = d.names,
              b = this.cssDataManager.isStandardProperty(h) && u.indexOf(h) === -1;
            if (!b && u.length === 1) continue;
            let M = new Set(b ? d.nodes : []);
            if (b) {
              let T = this.getContextualVendorSpecificPseudoElements(e);
              for (let m of d.nodes) {
                let v = m.getName(),
                  I = v.substring(0, v.length - h.length);
                T.some($ => $.startsWith(I)) && M.delete(m);
              }
            }
            let y = [];
            for (let T = 0, m = t.prefixes.length; T < m; T++) {
              let v = t.prefixes[T];
              this.cssDataManager.isStandardProperty(v + h) && y.push(v + h);
            }
            let P = this.getMissingNames(y, u);
            if (P || b) for (let T of d.nodes) {
              if (b && M.has(T)) {
                let m = dn.t("Also define the standard property '{0}' for compatibility", h);
                this.addEntry(T, ve.IncludeStandardPropertyWhenUsingVendorPrefix, m);
              }
              if (P) {
                let m = dn.t("Always include all vendor specific properties: Missing: {0}", P);
                this.addEntry(T, ve.AllVendorPrefixes, m);
              }
            }
          }
        }
        return !0;
      }
      getContextualVendorSpecificPseudoElements(e) {
        function n(s, a) {
          for (let l of a.getChildren()) {
            if (l.type === C.PseudoSelector) {
              let o = l.getChildren()[0]?.getText();
              o && s.add(o);
            }
            n(s, l);
          }
        }
        function i(s, a) {
          if (a.type === C.Ruleset) for (let l of a.getSelectors().getChildren()) n(s, l);
          return a.parent ? i(s, a.parent) : void 0;
        }
        let r = new Set();
        return i(r, e), Array.from(r);
      }
      visitPrio(e) {
        return this.addEntry(e, ve.AvoidImportant), !0;
      }
      visitNumericValue(e) {
        let n = e.findParent(C.Function);
        if (n && n.getName() === "calc") return !0;
        let i = e.findParent(C.Declaration);
        if (i && i.getValue()) {
          let s = e.getValue();
          if (!s.unit || il.length.indexOf(s.unit.toLowerCase()) === -1) return !0;
          parseFloat(s.value) === 0 && s.unit && !this.validProperties[i.getFullPropertyName()] && this.addEntry(e, ve.ZeroWithUnit);
        }
        return !0;
      }
      visitFontFace(e) {
        let n = e.getDeclarations();
        if (!n) return !1;
        let i = !1,
          r = !1,
          s = !1;
        for (let a of n.getChildren()) if (this.isCSSDeclaration(a)) {
          let l = a.getProperty().getName().toLowerCase();
          l === "src" && (i = !0), l === "font-family" && (r = !0);
        } else s = !0;
        return !s && (!i || !r) && this.addEntry(e, ve.RequiredPropertiesForFontFace), !0;
      }
      isCSSDeclaration(e) {
        if (e instanceof tt) {
          if (!e.getValue()) return !1;
          let n = e.getProperty();
          if (!n) return !1;
          let i = n.getIdentifier();
          return !(!i || i.containsInterpolation());
        }
        return !1;
      }
      visitHexColorValue(e) {
        let n = e.length;
        return n !== 9 && n !== 7 && n !== 5 && n !== 4 && this.addEntry(e, ve.HexColorLength), !1;
      }
      visitFunction(e) {
        let n = e.getName().toLowerCase(),
          i = -1,
          r = 0;
        switch (n) {
          case "rgb(":
          case "hsl(":
            i = 3;
            break;
          case "rgba(":
          case "hsla(":
            i = 4;
            break;
        }
        return i !== -1 && (e.getArguments().accept(s => s instanceof hi ? (r += 1, !1) : !0), r !== i && this.addEntry(e, ve.ArgsInColorFunction)), !0;
      }
    };
    Xs.prefixes = ["-ms-", "-moz-", "-o-", "-webkit-"];
  });
var Sl,
  J1 = J(() => {
    "use strict";

    it();
    gl();
    K1();
    Rt();
    Sl = class {
      constructor(e) {
        this.cssDataManager = e;
      }
      configure(e) {
        this.settings = e;
      }
      doValidation(e, n, i = this.settings) {
        if (i && i.validate === !1) return [];
        let r = [];
        r.push.apply(r, Jo.entries(n)), r.push.apply(r, Xs.entries(n, e, new fl(i && i.lint), this.cssDataManager));
        let s = [];
        for (let l in ve) s.push(ve[l].id);
        function a(l) {
          let o = te.create(e.positionAt(l.getOffset()), e.positionAt(l.getOffset() + l.getLength())),
            c = e.languageId;
          return {
            code: l.getRule().id,
            source: c,
            message: l.getMessage(),
            severity: l.getLevel() === nt.Warning ? Si.Warning : Si.Error,
            range: o
          };
        }
        return r.filter(l => l.getLevel() !== nt.Ignore).map(a);
      }
    };
  });
var Y1,
  Qy,
  eF,
  tF,
  nF,
  iF,
  rF,
  Zs,
  sF,
  aF,
  oF,
  ku,
  Dn,
  X1,
  yl,
  H5,
  Z1,
  Q1,
  ew,
  tw,
  nw,
  B5,
  Qs,
  Eu = J(() => {
    "use strict";

    ni();
    Y1 = 47, Qy = 10, eF = 13, tF = 12, nF = 36, iF = 35, rF = 123, Zs = 61, sF = 33, aF = 60, oF = 62, ku = 46, Dn = g.CustomToken, X1 = Dn++, yl = Dn++, H5 = Dn++, Z1 = Dn++, Q1 = Dn++, ew = Dn++, tw = Dn++, nw = Dn++, B5 = Dn++, Qs = class extends Nt {
      scanNext(e) {
        if (this.stream.advanceIfChar(nF)) {
          let n = ["$"];
          if (this.ident(n)) return this.finishToken(e, X1, n.join(""));
          this.stream.goBackTo(e);
        }
        return this.stream.advanceIfChars([iF, rF]) ? this.finishToken(e, yl) : this.stream.advanceIfChars([Zs, Zs]) ? this.finishToken(e, Z1) : this.stream.advanceIfChars([sF, Zs]) ? this.finishToken(e, Q1) : this.stream.advanceIfChar(aF) ? this.stream.advanceIfChar(Zs) ? this.finishToken(e, tw) : this.finishToken(e, g.Delim) : this.stream.advanceIfChar(oF) ? this.stream.advanceIfChar(Zs) ? this.finishToken(e, ew) : this.finishToken(e, g.Delim) : this.stream.advanceIfChars([ku, ku, ku]) ? this.finishToken(e, nw) : super.scanNext(e);
      }
      comment() {
        return super.comment() ? !0 : !this.inURL && this.stream.advanceIfChars([Y1, Y1]) ? (this.stream.advanceWhileChar(e => {
          switch (e) {
            case Qy:
            case eF:
            case tF:
              return !1;
            default:
              return !0;
          }
        }), !0) : !1;
      }
    };
  });
var Fl,
  ea,
  cF,
  iw = J(() => {
    "use strict";

    Fl = He(ot()), ea = class {
      constructor(e, n) {
        this.id = e, this.message = n;
      }
    }, cF = {
      FromExpected: new ea("scss-fromexpected", Fl.t("'from' expected")),
      ThroughOrToExpected: new ea("scss-throughexpected", Fl.t("'through' or 'to' expected")),
      InExpected: new ea("scss-fromexpected", Fl.t("'in' expected"))
    };
  });
var rw = J(() => {
  "use strict";

  Eu();
  ni();
  Us();
  it();
  iw();
  Xo();
});
function sw(t) {
  t.forEach(e => {
    if (e.documentation && e.references && e.references.length > 0) {
      let n = typeof e.documentation == "string" ? {
        kind: "markdown",
        value: e.documentation
      } : {
        kind: "markdown",
        value: e.documentation.value
      };
      n.value += `

`, n.value += e.references.map(i => `[${i.name}](${i.url})`).join(" | "), e.documentation = n;
    }
  });
}
var G,
  Rn,
  un,
  aw = J(() => {
    "use strict";

    dl();
    it();
    Rt();
    G = He(ot()), Rn = G.t("Sass documentation"), un = class t extends mi {
      constructor(e, n) {
        super("$", e, n), sw(t.scssModuleLoaders), sw(t.scssModuleBuiltIns);
      }
      isImportPathParent(e) {
        return e === C.Forward || e === C.Use || super.isImportPathParent(e);
      }
      getCompletionForImportPath(e, n) {
        let i = e.getParent().type;
        if (i === C.Forward || i === C.Use) for (let r of t.scssModuleBuiltIns) {
          let s = {
            label: r.label,
            documentation: r.documentation,
            textEdit: Z.replace(this.getCompletionRange(e), `'${r.label}'`),
            kind: ee.Module
          };
          n.items.push(s);
        }
        return super.getCompletionForImportPath(e, n);
      }
      createReplaceFunction() {
        let e = 1;
        return (n, i) => "\\" + i + ": ${" + e++ + ":" + (t.variableDefaults[i] || "") + "}";
      }
      createFunctionProposals(e, n, i, r) {
        for (let s of e) {
          let a = s.func.replace(/\[?(\$\w+)\]?/g, this.createReplaceFunction()),
            o = {
              label: s.func.substr(0, s.func.indexOf("(")),
              detail: s.func,
              documentation: s.desc,
              textEdit: Z.replace(this.getCompletionRange(n), a),
              insertTextFormat: ye.Snippet,
              kind: ee.Function
            };
          i && (o.sortText = "z"), r.items.push(o);
        }
        return r;
      }
      getCompletionsForSelector(e, n, i) {
        return this.createFunctionProposals(t.selectorFuncs, null, !0, i), super.getCompletionsForSelector(e, n, i);
      }
      getTermProposals(e, n, i) {
        let r = t.builtInFuncs;
        return e && (r = r.filter(s => !s.type || !e.restrictions || e.restrictions.indexOf(s.type) !== -1)), this.createFunctionProposals(r, n, !0, i), super.getTermProposals(e, n, i);
      }
      getColorProposals(e, n, i) {
        return this.createFunctionProposals(t.colorProposals, n, !1, i), super.getColorProposals(e, n, i);
      }
      getCompletionsForDeclarationProperty(e, n) {
        return this.getCompletionForAtDirectives(n), this.getCompletionsForSelector(null, !0, n), super.getCompletionsForDeclarationProperty(e, n);
      }
      getCompletionsForExtendsReference(e, n, i) {
        let r = this.getSymbolContext().findSymbolsAtOffset(this.offset, Se.Rule);
        for (let s of r) {
          let a = {
            label: s.name,
            textEdit: Z.replace(this.getCompletionRange(n), s.name),
            kind: ee.Function
          };
          i.items.push(a);
        }
        return i;
      }
      getCompletionForAtDirectives(e) {
        return e.items.push(...t.scssAtDirectives), e;
      }
      getCompletionForTopLevel(e) {
        return this.getCompletionForAtDirectives(e), this.getCompletionForModuleLoaders(e), super.getCompletionForTopLevel(e), e;
      }
      getCompletionForModuleLoaders(e) {
        return e.items.push(...t.scssModuleLoaders), e;
      }
    };
    un.variableDefaults = {
      $red: "1",
      $green: "2",
      $blue: "3",
      $alpha: "1.0",
      $color: "#000000",
      $weight: "0.5",
      $hue: "0",
      $saturation: "0%",
      $lightness: "0%",
      $degrees: "0",
      $amount: "0",
      $string: '""',
      $substring: '"s"',
      $number: "0",
      $limit: "1"
    };
    un.colorProposals = [{
      func: "red($color)",
      desc: G.t("Gets the red component of a color.")
    }, {
      func: "green($color)",
      desc: G.t("Gets the green component of a color.")
    }, {
      func: "blue($color)",
      desc: G.t("Gets the blue component of a color.")
    }, {
      func: "mix($color, $color, [$weight])",
      desc: G.t("Mixes two colors together.")
    }, {
      func: "hue($color)",
      desc: G.t("Gets the hue component of a color.")
    }, {
      func: "saturation($color)",
      desc: G.t("Gets the saturation component of a color.")
    }, {
      func: "lightness($color)",
      desc: G.t("Gets the lightness component of a color.")
    }, {
      func: "adjust-hue($color, $degrees)",
      desc: G.t("Changes the hue of a color.")
    }, {
      func: "lighten($color, $amount)",
      desc: G.t("Makes a color lighter.")
    }, {
      func: "darken($color, $amount)",
      desc: G.t("Makes a color darker.")
    }, {
      func: "saturate($color, $amount)",
      desc: G.t("Makes a color more saturated.")
    }, {
      func: "desaturate($color, $amount)",
      desc: G.t("Makes a color less saturated.")
    }, {
      func: "grayscale($color)",
      desc: G.t("Converts a color to grayscale.")
    }, {
      func: "complement($color)",
      desc: G.t("Returns the complement of a color.")
    }, {
      func: "invert($color)",
      desc: G.t("Returns the inverse of a color.")
    }, {
      func: "alpha($color)",
      desc: G.t("Gets the opacity component of a color.")
    }, {
      func: "opacity($color)",
      desc: "Gets the alpha component (opacity) of a color."
    }, {
      func: "rgba($color, $alpha)",
      desc: G.t("Changes the alpha component for a color.")
    }, {
      func: "opacify($color, $amount)",
      desc: G.t("Makes a color more opaque.")
    }, {
      func: "fade-in($color, $amount)",
      desc: G.t("Makes a color more opaque.")
    }, {
      func: "transparentize($color, $amount)",
      desc: G.t("Makes a color more transparent.")
    }, {
      func: "fade-out($color, $amount)",
      desc: G.t("Makes a color more transparent.")
    }, {
      func: "adjust-color($color, [$red], [$green], [$blue], [$hue], [$saturation], [$lightness], [$alpha])",
      desc: G.t("Increases or decreases one or more components of a color.")
    }, {
      func: "scale-color($color, [$red], [$green], [$blue], [$saturation], [$lightness], [$alpha])",
      desc: G.t("Fluidly scales one or more properties of a color.")
    }, {
      func: "change-color($color, [$red], [$green], [$blue], [$hue], [$saturation], [$lightness], [$alpha])",
      desc: G.t("Changes one or more properties of a color.")
    }, {
      func: "ie-hex-str($color)",
      desc: G.t("Converts a color into the format understood by IE filters.")
    }];
    un.selectorFuncs = [{
      func: "selector-nest($selectors\u2026)",
      desc: G.t("Nests selector beneath one another like they would be nested in the stylesheet.")
    }, {
      func: "selector-append($selectors\u2026)",
      desc: G.t("Appends selectors to one another without spaces in between.")
    }, {
      func: "selector-extend($selector, $extendee, $extender)",
      desc: G.t("Extends $extendee with $extender within $selector.")
    }, {
      func: "selector-replace($selector, $original, $replacement)",
      desc: G.t("Replaces $original with $replacement within $selector.")
    }, {
      func: "selector-unify($selector1, $selector2)",
      desc: G.t("Unifies two selectors to produce a selector that matches elements matched by both.")
    }, {
      func: "is-superselector($super, $sub)",
      desc: G.t("Returns whether $super matches all the elements $sub does, and possibly more.")
    }, {
      func: "simple-selectors($selector)",
      desc: G.t("Returns the simple selectors that comprise a compound selector.")
    }, {
      func: "selector-parse($selector)",
      desc: G.t("Parses a selector into the format returned by &.")
    }];
    un.builtInFuncs = [{
      func: "unquote($string)",
      desc: G.t("Removes quotes from a string.")
    }, {
      func: "quote($string)",
      desc: G.t("Adds quotes to a string.")
    }, {
      func: "str-length($string)",
      desc: G.t("Returns the number of characters in a string.")
    }, {
      func: "str-insert($string, $insert, $index)",
      desc: G.t("Inserts $insert into $string at $index.")
    }, {
      func: "str-index($string, $substring)",
      desc: G.t("Returns the index of the first occurance of $substring in $string.")
    }, {
      func: "str-slice($string, $start-at, [$end-at])",
      desc: G.t("Extracts a substring from $string.")
    }, {
      func: "to-upper-case($string)",
      desc: G.t("Converts a string to upper case.")
    }, {
      func: "to-lower-case($string)",
      desc: G.t("Converts a string to lower case.")
    }, {
      func: "percentage($number)",
      desc: G.t("Converts a unitless number to a percentage."),
      type: "percentage"
    }, {
      func: "round($number)",
      desc: G.t("Rounds a number to the nearest whole number.")
    }, {
      func: "ceil($number)",
      desc: G.t("Rounds a number up to the next whole number.")
    }, {
      func: "floor($number)",
      desc: G.t("Rounds a number down to the previous whole number.")
    }, {
      func: "abs($number)",
      desc: G.t("Returns the absolute value of a number.")
    }, {
      func: "min($numbers)",
      desc: G.t("Finds the minimum of several numbers.")
    }, {
      func: "max($numbers)",
      desc: G.t("Finds the maximum of several numbers.")
    }, {
      func: "random([$limit])",
      desc: G.t("Returns a random number.")
    }, {
      func: "length($list)",
      desc: G.t("Returns the length of a list.")
    }, {
      func: "nth($list, $n)",
      desc: G.t("Returns a specific item in a list.")
    }, {
      func: "set-nth($list, $n, $value)",
      desc: G.t("Replaces the nth item in a list.")
    }, {
      func: "join($list1, $list2, [$separator])",
      desc: G.t("Joins together two lists into one.")
    }, {
      func: "append($list1, $val, [$separator])",
      desc: G.t("Appends a single value onto the end of a list.")
    }, {
      func: "zip($lists)",
      desc: G.t("Combines several lists into a single multidimensional list.")
    }, {
      func: "index($list, $value)",
      desc: G.t("Returns the position of a value within a list.")
    }, {
      func: "list-separator(#list)",
      desc: G.t("Returns the separator of a list.")
    }, {
      func: "map-get($map, $key)",
      desc: G.t("Returns the value in a map associated with a given key.")
    }, {
      func: "map-merge($map1, $map2)",
      desc: G.t("Merges two maps together into a new map.")
    }, {
      func: "map-remove($map, $keys)",
      desc: G.t("Returns a new map with keys removed.")
    }, {
      func: "map-keys($map)",
      desc: G.t("Returns a list of all keys in a map.")
    }, {
      func: "map-values($map)",
      desc: G.t("Returns a list of all values in a map.")
    }, {
      func: "map-has-key($map, $key)",
      desc: G.t("Returns whether a map has a value associated with a given key.")
    }, {
      func: "keywords($args)",
      desc: G.t("Returns the keywords passed to a function that takes variable arguments.")
    }, {
      func: "feature-exists($feature)",
      desc: G.t("Returns whether a feature exists in the current Sass runtime.")
    }, {
      func: "variable-exists($name)",
      desc: G.t("Returns whether a variable with the given name exists in the current scope.")
    }, {
      func: "global-variable-exists($name)",
      desc: G.t("Returns whether a variable with the given name exists in the global scope.")
    }, {
      func: "function-exists($name)",
      desc: G.t("Returns whether a function with the given name exists.")
    }, {
      func: "mixin-exists($name)",
      desc: G.t("Returns whether a mixin with the given name exists.")
    }, {
      func: "inspect($value)",
      desc: G.t("Returns the string representation of a value as it would be represented in Sass.")
    }, {
      func: "type-of($value)",
      desc: G.t("Returns the type of a value.")
    }, {
      func: "unit($number)",
      desc: G.t("Returns the unit(s) associated with a number.")
    }, {
      func: "unitless($number)",
      desc: G.t("Returns whether a number has units.")
    }, {
      func: "comparable($number1, $number2)",
      desc: G.t("Returns whether two numbers can be added, subtracted, or compared.")
    }, {
      func: "call($name, $args\u2026)",
      desc: G.t("Dynamically calls a Sass function.")
    }];
    un.scssAtDirectives = [{
      label: "@extend",
      documentation: G.t("Inherits the styles of another selector."),
      kind: ee.Keyword
    }, {
      label: "@at-root",
      documentation: G.t("Causes one or more rules to be emitted at the root of the document."),
      kind: ee.Keyword
    }, {
      label: "@debug",
      documentation: G.t("Prints the value of an expression to the standard error output stream. Useful for debugging complicated Sass files."),
      kind: ee.Keyword
    }, {
      label: "@warn",
      documentation: G.t("Prints the value of an expression to the standard error output stream. Useful for libraries that need to warn users of deprecations or recovering from minor mixin usage mistakes. Warnings can be turned off with the `--quiet` command-line option or the `:quiet` Sass option."),
      kind: ee.Keyword
    }, {
      label: "@error",
      documentation: G.t("Throws the value of an expression as a fatal error with stack trace. Useful for validating arguments to mixins and functions."),
      kind: ee.Keyword
    }, {
      label: "@if",
      documentation: G.t("Includes the body if the expression does not evaluate to `false` or `null`."),
      insertText: `@if \${1:expr} {
	$0
}`,
      insertTextFormat: ye.Snippet,
      kind: ee.Keyword
    }, {
      label: "@for",
      documentation: G.t("For loop that repeatedly outputs a set of styles for each `$var` in the `from/through` or `from/to` clause."),
      insertText: "@for \\$${1:var} from ${2:start} ${3|to,through|} ${4:end} {\n	$0\n}",
      insertTextFormat: ye.Snippet,
      kind: ee.Keyword
    }, {
      label: "@each",
      documentation: G.t("Each loop that sets `$var` to each item in the list or map, then outputs the styles it contains using that value of `$var`."),
      insertText: "@each \\$${1:var} in ${2:list} {\n	$0\n}",
      insertTextFormat: ye.Snippet,
      kind: ee.Keyword
    }, {
      label: "@while",
      documentation: G.t("While loop that takes an expression and repeatedly outputs the nested styles until the statement evaluates to `false`."),
      insertText: `@while \${1:condition} {
	$0
}`,
      insertTextFormat: ye.Snippet,
      kind: ee.Keyword
    }, {
      label: "@mixin",
      documentation: G.t("Defines styles that can be re-used throughout the stylesheet with `@include`."),
      insertText: `@mixin \${1:name} {
	$0
}`,
      insertTextFormat: ye.Snippet,
      kind: ee.Keyword
    }, {
      label: "@include",
      documentation: G.t("Includes the styles defined by another mixin into the current rule."),
      kind: ee.Keyword
    }, {
      label: "@function",
      documentation: G.t("Defines complex operations that can be re-used throughout stylesheets."),
      kind: ee.Keyword
    }];
    un.scssModuleLoaders = [{
      label: "@use",
      documentation: G.t("Loads mixins, functions, and variables from other Sass stylesheets as 'modules', and combines CSS from multiple stylesheets together."),
      references: [{
        name: Rn,
        url: "https://sass-lang.com/documentation/at-rules/use"
      }],
      insertText: "@use $0;",
      insertTextFormat: ye.Snippet,
      kind: ee.Keyword
    }, {
      label: "@forward",
      documentation: G.t("Loads a Sass stylesheet and makes its mixins, functions, and variables available when this stylesheet is loaded with the @use rule."),
      references: [{
        name: Rn,
        url: "https://sass-lang.com/documentation/at-rules/forward"
      }],
      insertText: "@forward $0;",
      insertTextFormat: ye.Snippet,
      kind: ee.Keyword
    }];
    un.scssModuleBuiltIns = [{
      label: "sass:math",
      documentation: G.t("Provides functions that operate on numbers."),
      references: [{
        name: Rn,
        url: "https://sass-lang.com/documentation/modules/math"
      }]
    }, {
      label: "sass:string",
      documentation: G.t("Makes it easy to combine, search, or split apart strings."),
      references: [{
        name: Rn,
        url: "https://sass-lang.com/documentation/modules/string"
      }]
    }, {
      label: "sass:color",
      documentation: G.t("Generates new colors based on existing ones, making it easy to build color themes."),
      references: [{
        name: Rn,
        url: "https://sass-lang.com/documentation/modules/color"
      }]
    }, {
      label: "sass:list",
      documentation: G.t("Lets you access and modify values in lists."),
      references: [{
        name: Rn,
        url: "https://sass-lang.com/documentation/modules/list"
      }]
    }, {
      label: "sass:map",
      documentation: G.t("Makes it possible to look up the value associated with a key in a map, and much more."),
      references: [{
        name: Rn,
        url: "https://sass-lang.com/documentation/modules/map"
      }]
    }, {
      label: "sass:selector",
      documentation: G.t("Provides access to Sass\u2019s powerful selector engine."),
      references: [{
        name: Rn,
        url: "https://sass-lang.com/documentation/modules/selector"
      }]
    }, {
      label: "sass:meta",
      documentation: G.t("Exposes the details of Sass\u2019s inner workings."),
      references: [{
        name: Rn,
        url: "https://sass-lang.com/documentation/modules/meta"
      }]
    }];
  });
var ow,
  hF,
  dF,
  uF,
  Mu,
  Tu,
  pF,
  lw,
  ta,
  Du = J(() => {
    "use strict";

    ni();
    ow = 47, hF = 10, dF = 13, uF = 12, Mu = 96, Tu = 46, pF = g.CustomToken, lw = pF++, ta = class extends Nt {
      scanNext(e) {
        let n = this.escapedJavaScript();
        return n !== null ? this.finishToken(e, n) : this.stream.advanceIfChars([Tu, Tu, Tu]) ? this.finishToken(e, lw) : super.scanNext(e);
      }
      comment() {
        return super.comment() ? !0 : !this.inURL && this.stream.advanceIfChars([ow, ow]) ? (this.stream.advanceWhileChar(e => {
          switch (e) {
            case hF:
            case dF:
            case uF:
              return !1;
            default:
              return !0;
          }
        }), !0) : !1;
      }
      escapedJavaScript() {
        return this.stream.peekChar() === Mu ? (this.stream.advance(1), this.stream.advanceWhileChar(n => n !== Mu), this.stream.advanceIfChar(Mu) ? g.EscapedJavaScript : g.BadEscapedJavaScript) : null;
      }
    };
  });
var cw = J(() => {
  "use strict";

  Du();
  ni();
  Us();
  it();
  Xo();
});