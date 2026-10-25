var sn,
  ol,
  As,
  c1 = Z(() => {
    "use strict";

    sn = Ge(gt());
    br();
    Je();
    Ko();
    rl();
    l1();
    ol = class {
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
    }, As = class t {
      static entries(e, n, i, r, s) {
        let a = new t(n, i, r);
        return e.acceptVisitor(a), a.completeValidations(), a.getEntries(s);
      }
      constructor(e, n, i) {
        this.cssDataManager = i, this.warnings = [], this.settings = n, this.documentText = e.getText(), this.keyframes = new ol(), this.validProperties = {};
        let r = n.getSetting(r1.ValidProperties);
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
        return e.accept(r => (r.type === u.Identifier && r.matches(n) && (i = !0), !i)), i;
      }
      getEntries(e = Ke.Warning | Ke.Error) {
        return this.warnings.filter(n => (n.getLevel() & e) !== 0);
      }
      addEntry(e, n, i) {
        let r = new ur(e, n, this.settings.getRule(n), i);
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
          a && (r === null ? r = sn.t("'{0}'", a) : r = sn.t("{0}, '{1}'", r, a));
        }
        return r;
      }
      visitNode(e) {
        switch (e.type) {
          case u.UnknownAtRule:
            return this.visitUnknownAtRule(e);
          case u.Keyframe:
            return this.visitKeyframe(e);
          case u.FontFace:
            return this.visitFontFace(e);
          case u.Ruleset:
            return this.visitRuleSet(e);
          case u.SimpleSelector:
            return this.visitSimpleSelector(e);
          case u.Function:
            return this.visitFunction(e);
          case u.NumericValue:
            return this.visitNumericValue(e);
          case u.Import:
            return this.visitImport(e);
          case u.HexColorValue:
            return this.visitHexColorValue(e);
          case u.Prio:
            return this.visitPrio(e);
          case u.IdentifierSelector:
            return this.visitIdentifierSelector(e);
        }
        return !0;
      }
      completeValidations() {
        this.validateKeyframes();
      }
      visitUnknownAtRule(e) {
        let n = e.getChild(0);
        return !n || this.cssDataManager.getAtDirective(n.getText()) ? !1 : (this.addEntry(n, me.UnknownAtRules, `Unknown at rule ${n.getText()}`), !0);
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
              let o = sn.t("Always define standard rule '@keyframes' when defining keyframes.");
              this.addEntry(a, me.IncludeStandardPropertyWhenUsingVendorPrefix, o);
            }
            if (s) {
              let o = sn.t("Always include all vendor specific rules: Missing: {0}", s);
              this.addEntry(a, me.AllVendorPrefixes, o);
            }
          }
        }
        return !0;
      }
      visitSimpleSelector(e) {
        let n = this.documentText.charAt(e.offset);
        return e.length === 1 && n === "*" && this.addEntry(e, me.UniversalSelector), !0;
      }
      visitIdentifierSelector(e) {
        return this.addEntry(e, me.AvoidIdSelector), !0;
      }
      visitImport(e) {
        return this.addEntry(e, me.ImportStatemement), !0;
      }
      visitRuleSet(e) {
        let n = e.getDeclarations();
        if (!n) return !1;
        n.hasChildren() || this.addEntry(e.getSelectors(), me.EmptyRuleSet);
        let i = [];
        for (let l of n.getChildren()) l instanceof Ve && i.push(new sl(l));
        let r = op(i);
        if (r.width) {
          let l = [];
          if (r.right.value && (l = ws(l, r.right.properties)), r.left.value && (l = ws(l, r.left.properties)), l.length !== 0) {
            for (let c of l) this.addEntry(c.node, me.BewareOfBoxModelSize);
            this.addEntry(r.width.node, me.BewareOfBoxModelSize);
          }
        }
        if (r.height) {
          let l = [];
          if (r.top.value && (l = ws(l, r.top.properties)), r.bottom.value && (l = ws(l, r.bottom.properties)), l.length !== 0) {
            for (let c of l) this.addEntry(c.node, me.BewareOfBoxModelSize);
            this.addEntry(r.height.node, me.BewareOfBoxModelSize);
          }
        }
        let s = this.fetchWithValue(i, "display", "inline-block");
        if (s.length > 0) {
          let l = this.fetch(i, "float");
          for (let c = 0; c < l.length; c++) {
            let h = l[c].node,
              m = h.getValue();
            m && !m.matches("none") && this.addEntry(h, me.PropertyIgnoredDueToDisplay, sn.t("inline-block is ignored due to the float. If 'float' has a value other than 'none', the box is floated and 'display' is treated as 'block'"));
          }
        }
        if (s = this.fetchWithValue(i, "display", "block"), s.length > 0) {
          let l = this.fetch(i, "vertical-align");
          for (let c = 0; c < l.length; c++) this.addEntry(l[c].node, me.PropertyIgnoredDueToDisplay, sn.t("Property is ignored due to the display. With 'display: block', vertical-align should not be used."));
        }
        let a = this.fetch(i, "float");
        for (let l = 0; l < a.length; l++) {
          let c = a[l];
          this.isValidPropertyDeclaration(c) || this.addEntry(c.node, me.AvoidFloat);
        }
        for (let l = 0; l < i.length; l++) {
          let c = i[l];
          if (c.fullPropertyName !== "background" && !this.validProperties[c.fullPropertyName]) {
            let h = c.node.getValue();
            if (h && this.documentText.charAt(h.offset) !== "-") {
              let m = this.fetch(i, c.fullPropertyName);
              if (m.length > 1) for (let w = 0; w < m.length; w++) {
                let y = m[w].node.getValue();
                y && this.documentText.charAt(y.offset) !== "-" && m[w] !== c && this.addEntry(c.node, me.DuplicateDeclarations);
              }
            }
          }
        }
        if (!e.getSelectors().matches(":export")) {
          let l = new ol(),
            c = !1;
          for (let h of i) {
            let m = h.node;
            if (this.isCSSDeclaration(m)) {
              let w = h.fullPropertyName,
                y = w.charAt(0);
              if (y === "-") {
                if (w.charAt(1) !== "-") {
                  !this.cssDataManager.isKnownProperty(w) && !this.validProperties[w] && this.addEntry(m.getProperty(), me.UnknownVendorSpecificProperty);
                  let O = m.getNonPrefixedPropertyName();
                  l.add(O, w, m.getProperty());
                }
              } else {
                let O = w;
                (y === "*" || y === "_") && (this.addEntry(m.getProperty(), me.IEStarHack), w = w.substr(1)), !this.cssDataManager.isKnownProperty(O) && !this.cssDataManager.isKnownProperty(w) && (this.validProperties[w] || this.addEntry(m.getProperty(), me.UnknownProperty, sn.t("Unknown property: '{0}'", m.getFullPropertyName()))), l.add(w, w, null);
              }
            } else c = !0;
          }
          if (!c) for (let h in l.data) {
            let m = l.data[h],
              w = m.names,
              y = this.cssDataManager.isStandardProperty(h) && w.indexOf(h) === -1;
            if (!y && w.length === 1) continue;
            let O = new Set(y ? m.nodes : []);
            if (y) {
              let X = this.getContextualVendorSpecificPseudoElements(e);
              for (let S of m.nodes) {
                let _ = S.getName(),
                  b = _.substring(0, _.length - h.length);
                X.some(R => R.startsWith(b)) && O.delete(S);
              }
            }
            let H = [];
            for (let X = 0, S = t.prefixes.length; X < S; X++) {
              let _ = t.prefixes[X];
              this.cssDataManager.isStandardProperty(_ + h) && H.push(_ + h);
            }
            let oe = this.getMissingNames(H, w);
            if (oe || y) for (let X of m.nodes) {
              if (y && O.has(X)) {
                let S = sn.t("Also define the standard property '{0}' for compatibility", h);
                this.addEntry(X, me.IncludeStandardPropertyWhenUsingVendorPrefix, S);
              }
              if (oe) {
                let S = sn.t("Always include all vendor specific properties: Missing: {0}", oe);
                this.addEntry(X, me.AllVendorPrefixes, S);
              }
            }
          }
        }
        return !0;
      }
      getContextualVendorSpecificPseudoElements(e) {
        function n(s, a) {
          for (let o of a.getChildren()) {
            if (o.type === u.PseudoSelector) {
              let l = o.getChildren()[0]?.getText();
              l && s.add(l);
            }
            n(s, o);
          }
        }
        function i(s, a) {
          if (a.type === u.Ruleset) for (let o of a.getSelectors().getChildren()) n(s, o);
          return a.parent ? i(s, a.parent) : void 0;
        }
        let r = new Set();
        return i(r, e), Array.from(r);
      }
      visitPrio(e) {
        return this.addEntry(e, me.AvoidImportant), !0;
      }
      visitNumericValue(e) {
        let n = e.findParent(u.Function);
        if (n && n.getName() === "calc") return !0;
        let i = e.findParent(u.Declaration);
        if (i && i.getValue()) {
          let s = e.getValue();
          if (!s.unit || Ho.length.indexOf(s.unit.toLowerCase()) === -1) return !0;
          parseFloat(s.value) === 0 && s.unit && !this.validProperties[i.getFullPropertyName()] && this.addEntry(e, me.ZeroWithUnit);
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
          let o = a.getProperty().getName().toLowerCase();
          o === "src" && (i = !0), o === "font-family" && (r = !0);
        } else s = !0;
        return !s && (!i || !r) && this.addEntry(e, me.RequiredPropertiesForFontFace), !0;
      }
      isCSSDeclaration(e) {
        if (e instanceof Ve) {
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
        return n !== 9 && n !== 7 && n !== 5 && n !== 4 && this.addEntry(e, me.HexColorLength), !1;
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
        return i !== -1 && (e.getArguments().accept(s => s instanceof Zn ? (r += 1, !1) : !0), r !== i && this.addEntry(e, me.ArgsInColorFunction)), !0;
      }
    };
    As.prefixes = ["-ms-", "-moz-", "-o-", "-webkit-"];
  });
var Cr,
  d1 = Z(() => {
    "use strict";

    Je();
    rl();
    c1();
    Et();
    Cr = class {
      constructor(e) {
        this.cssDataManager = e;
      }
      configure(e) {
        this.settings = e;
      }
      doValidation(e, n, i = this.settings) {
        if (i && i.validate === !1) return [];
        let r = [];
        r.push.apply(r, Lo.entries(n)), r.push.apply(r, As.entries(n, e, new il(i && i.lint), this.cssDataManager));
        let s = [];
        for (let o in me) s.push(me[o].id);
        function a(o) {
          let l = ee.create(e.positionAt(o.getOffset()), e.positionAt(o.getOffset() + o.getLength())),
            c = e.languageId;
          return {
            code: o.getRule().id,
            source: c,
            message: o.getMessage(),
            severity: o.getLevel() === Ke.Warning ? si.Warning : si.Error,
            range: l
          };
        }
        return r.filter(o => o.getLevel() !== Ke.Ignore).map(a);
      }
    };
  });
var h1,
  JS,
  YS,
  XS,
  ZS,
  QS,
  ey,
  Es,
  ty,
  ny,
  iy,
  lp,
  xn,
  ll,
  Ar,
  pC,
  cp,
  dp,
  cl,
  dl,
  ks,
  uC,
  xr,
  hp = Z(() => {
    "use strict";

    Vn();
    h1 = 47, JS = 10, YS = 13, XS = 12, ZS = 36, QS = 35, ey = 123, Es = 61, ty = 33, ny = 60, iy = 62, lp = 46, xn = d.CustomToken, ll = xn++, Ar = xn++, pC = xn++, cp = xn++, dp = xn++, cl = xn++, dl = xn++, ks = xn++, uC = xn++, xr = class extends Dt {
      scanNext(e) {
        if (this.stream.advanceIfChar(ZS)) {
          let n = ["$"];
          if (this.ident(n)) return this.finishToken(e, ll, n.join(""));
          this.stream.goBackTo(e);
        }
        return this.stream.advanceIfChars([QS, ey]) ? this.finishToken(e, Ar) : this.stream.advanceIfChars([Es, Es]) ? this.finishToken(e, cp) : this.stream.advanceIfChars([ty, Es]) ? this.finishToken(e, dp) : this.stream.advanceIfChar(ny) ? this.stream.advanceIfChar(Es) ? this.finishToken(e, dl) : this.finishToken(e, d.Delim) : this.stream.advanceIfChar(iy) ? this.stream.advanceIfChar(Es) ? this.finishToken(e, cl) : this.finishToken(e, d.Delim) : this.stream.advanceIfChars([lp, lp, lp]) ? this.finishToken(e, ks) : super.scanNext(e);
      }
      comment() {
        return super.comment() ? !0 : !this.inURL && this.stream.advanceIfChars([h1, h1]) ? (this.stream.advanceWhileChar(e => {
          switch (e) {
            case JS:
            case YS:
            case XS:
              return !1;
            default:
              return !0;
          }
        }), !0) : !1;
      }
    };
  });
var hl,
  Ms,
  pl,
  p1 = Z(() => {
    "use strict";

    hl = Ge(gt()), Ms = class {
      constructor(e, n) {
        this.id = e, this.message = n;
      }
    }, pl = {
      FromExpected: new Ms("scss-fromexpected", hl.t("'from' expected")),
      ThroughOrToExpected: new Ms("scss-throughexpected", hl.t("'through' or 'to' expected")),
      InExpected: new Ms("scss-fromexpected", hl.t("'in' expected"))
    };
  });