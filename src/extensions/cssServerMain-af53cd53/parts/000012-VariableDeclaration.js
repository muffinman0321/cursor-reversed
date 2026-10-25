var u,
  re,
  z,
  st,
  lo,
  ze,
  co,
  ui,
  he,
  Ct,
  Pt,
  Ot,
  ar,
  ho,
  Ve,
  po,
  Hn,
  Mh,
  xt,
  Qt,
  At,
  uo,
  mo,
  fo,
  bo,
  go,
  _n,
  wo,
  or,
  hs,
  lr,
  ps,
  Gn,
  _o,
  So,
  yo,
  vo,
  Fo,
  Kn,
  Jn,
  Yn,
  mi,
  Co,
  xo,
  Ao,
  Eo,
  ko,
  Xn,
  cr,
  fi,
  dr,
  Sn,
  Mo,
  Ro,
  hr,
  Zn,
  Do,
  Po,
  bi,
  Oo,
  lS,
  cS,
  dS,
  gi,
  en,
  wi,
  Qn,
  tn,
  Io,
  To,
  yn,
  Ut,
  pr,
  zo,
  No,
  Wo,
  us,
  Ke,
  ur,
  Lo,
  Je = Z(() => {
    "use strict";

    wn();
    (function (t) {
      t[t.Undefined = 0] = "Undefined", t[t.Identifier = 1] = "Identifier", t[t.Stylesheet = 2] = "Stylesheet", t[t.Ruleset = 3] = "Ruleset", t[t.Selector = 4] = "Selector", t[t.SimpleSelector = 5] = "SimpleSelector", t[t.SelectorInterpolation = 6] = "SelectorInterpolation", t[t.SelectorCombinator = 7] = "SelectorCombinator", t[t.SelectorCombinatorParent = 8] = "SelectorCombinatorParent", t[t.SelectorCombinatorSibling = 9] = "SelectorCombinatorSibling", t[t.SelectorCombinatorAllSiblings = 10] = "SelectorCombinatorAllSiblings", t[t.SelectorCombinatorShadowPiercingDescendant = 11] = "SelectorCombinatorShadowPiercingDescendant", t[t.Page = 12] = "Page", t[t.PageBoxMarginBox = 13] = "PageBoxMarginBox", t[t.ClassSelector = 14] = "ClassSelector", t[t.IdentifierSelector = 15] = "IdentifierSelector", t[t.ElementNameSelector = 16] = "ElementNameSelector", t[t.PseudoSelector = 17] = "PseudoSelector", t[t.AttributeSelector = 18] = "AttributeSelector", t[t.Declaration = 19] = "Declaration", t[t.Declarations = 20] = "Declarations", t[t.Property = 21] = "Property", t[t.Expression = 22] = "Expression", t[t.BinaryExpression = 23] = "BinaryExpression", t[t.Term = 24] = "Term", t[t.Operator = 25] = "Operator", t[t.Value = 26] = "Value", t[t.StringLiteral = 27] = "StringLiteral", t[t.URILiteral = 28] = "URILiteral", t[t.EscapedValue = 29] = "EscapedValue", t[t.Function = 30] = "Function", t[t.NumericValue = 31] = "NumericValue", t[t.HexColorValue = 32] = "HexColorValue", t[t.RatioValue = 33] = "RatioValue", t[t.MixinDeclaration = 34] = "MixinDeclaration", t[t.MixinReference = 35] = "MixinReference", t[t.VariableName = 36] = "VariableName", t[t.VariableDeclaration = 37] = "VariableDeclaration", t[t.Prio = 38] = "Prio", t[t.Interpolation = 39] = "Interpolation", t[t.NestedProperties = 40] = "NestedProperties", t[t.ExtendsReference = 41] = "ExtendsReference", t[t.SelectorPlaceholder = 42] = "SelectorPlaceholder", t[t.Debug = 43] = "Debug", t[t.If = 44] = "If", t[t.Else = 45] = "Else", t[t.For = 46] = "For", t[t.Each = 47] = "Each", t[t.While = 48] = "While", t[t.MixinContentReference = 49] = "MixinContentReference", t[t.MixinContentDeclaration = 50] = "MixinContentDeclaration", t[t.Media = 51] = "Media", t[t.Scope = 52] = "Scope", t[t.Keyframe = 53] = "Keyframe", t[t.FontFace = 54] = "FontFace", t[t.Import = 55] = "Import", t[t.Namespace = 56] = "Namespace", t[t.Invocation = 57] = "Invocation", t[t.FunctionDeclaration = 58] = "FunctionDeclaration", t[t.ReturnStatement = 59] = "ReturnStatement", t[t.MediaQuery = 60] = "MediaQuery", t[t.MediaCondition = 61] = "MediaCondition", t[t.MediaFeature = 62] = "MediaFeature", t[t.FunctionParameter = 63] = "FunctionParameter", t[t.FunctionArgument = 64] = "FunctionArgument", t[t.KeyframeSelector = 65] = "KeyframeSelector", t[t.ViewPort = 66] = "ViewPort", t[t.Document = 67] = "Document", t[t.AtApplyRule = 68] = "AtApplyRule", t[t.CustomPropertyDeclaration = 69] = "CustomPropertyDeclaration", t[t.CustomPropertySet = 70] = "CustomPropertySet", t[t.ListEntry = 71] = "ListEntry", t[t.Supports = 72] = "Supports", t[t.SupportsCondition = 73] = "SupportsCondition", t[t.NamespacePrefix = 74] = "NamespacePrefix", t[t.GridLine = 75] = "GridLine", t[t.Plugin = 76] = "Plugin", t[t.UnknownAtRule = 77] = "UnknownAtRule", t[t.Use = 78] = "Use", t[t.ModuleConfiguration = 79] = "ModuleConfiguration", t[t.Forward = 80] = "Forward", t[t.ForwardVisibility = 81] = "ForwardVisibility", t[t.Module = 82] = "Module", t[t.UnicodeRange = 83] = "UnicodeRange", t[t.Layer = 84] = "Layer", t[t.LayerNameList = 85] = "LayerNameList", t[t.LayerName = 86] = "LayerName", t[t.PropertyAtRule = 87] = "PropertyAtRule", t[t.Container = 88] = "Container", t[t.ModuleConfig = 89] = "ModuleConfig", t[t.SelectorList = 90] = "SelectorList", t[t.StartingStyleAtRule = 91] = "StartingStyleAtRule";
    })(u || (u = {}));
    (function (t) {
      t[t.Mixin = 0] = "Mixin", t[t.Rule = 1] = "Rule", t[t.Variable = 2] = "Variable", t[t.Function = 3] = "Function", t[t.Keyframe = 4] = "Keyframe", t[t.Unknown = 5] = "Unknown", t[t.Module = 6] = "Module", t[t.Forward = 7] = "Forward", t[t.ForwardVisibility = 8] = "ForwardVisibility", t[t.Property = 9] = "Property";
    })(re || (re = {}));
    z = class {
      get end() {
        return this.offset + this.length;
      }
      constructor(e = -1, n = -1, i) {
        this.parent = null, this.offset = e, this.length = n, i && (this.nodeType = i);
      }
      set type(e) {
        this.nodeType = e;
      }
      get type() {
        return this.nodeType || u.Undefined;
      }
      getTextProvider() {
        let e = this;
        for (; e && !e.textProvider;) e = e.parent;
        return e ? e.textProvider : () => "unknown";
      }
      getText() {
        return this.getTextProvider()(this.offset, this.length);
      }
      matches(e) {
        return this.length === e.length && this.getTextProvider()(this.offset, this.length) === e;
      }
      startsWith(e) {
        return this.length >= e.length && this.getTextProvider()(this.offset, e.length) === e;
      }
      endsWith(e) {
        return this.length >= e.length && this.getTextProvider()(this.end - e.length, e.length) === e;
      }
      accept(e) {
        if (e(this) && this.children) for (let n of this.children) n.accept(e);
      }
      acceptVisitor(e) {
        this.accept(e.visitNode.bind(e));
      }
      adoptChild(e, n = -1) {
        if (e.parent && e.parent.children) {
          let r = e.parent.children.indexOf(e);
          r >= 0 && e.parent.children.splice(r, 1);
        }
        e.parent = this;
        let i = this.children;
        return i || (i = this.children = []), n !== -1 ? i.splice(n, 0, e) : i.push(e), e;
      }
      attachTo(e, n = -1) {
        return e && e.adoptChild(this, n), this;
      }
      collectIssues(e) {
        this.issues && e.push.apply(e, this.issues);
      }
      addIssue(e) {
        this.issues || (this.issues = []), this.issues.push(e);
      }
      hasIssue(e) {
        return Array.isArray(this.issues) && this.issues.some(n => n.getRule() === e);
      }
      isErroneous(e = !1) {
        return this.issues && this.issues.length > 0 ? !0 : e && Array.isArray(this.children) && this.children.some(n => n.isErroneous(!0));
      }
      setNode(e, n, i = -1) {
        return n ? (n.attachTo(this, i), this[e] = n, !0) : !1;
      }
      addChild(e) {
        return e ? (this.children || (this.children = []), e.attachTo(this), this.updateOffsetAndLength(e), !0) : !1;
      }
      updateOffsetAndLength(e) {
        (e.offset < this.offset || this.offset === -1) && (this.offset = e.offset);
        let n = e.end;
        (n > this.end || this.length === -1) && (this.length = n - this.offset);
      }
      hasChildren() {
        return !!this.children && this.children.length > 0;
      }
      getChildren() {
        return this.children ? this.children.slice(0) : [];
      }
      getChild(e) {
        return this.children && e < this.children.length ? this.children[e] : null;
      }
      addChildren(e) {
        for (let n of e) this.addChild(n);
      }
      findFirstChildBeforeOffset(e) {
        if (this.children) {
          let n = null;
          for (let i = this.children.length - 1; i >= 0; i--) if (n = this.children[i], n.offset <= e) return n;
        }
        return null;
      }
      findChildAtOffset(e, n) {
        let i = this.findFirstChildBeforeOffset(e);
        return i && i.end >= e ? n && i.findChildAtOffset(e, !0) || i : null;
      }
      encloses(e) {
        return this.offset <= e.offset && this.offset + this.length >= e.offset + e.length;
      }
      getParent() {
        let e = this.parent;
        for (; e instanceof st;) e = e.parent;
        return e;
      }
      findParent(e) {
        let n = this;
        for (; n && n.type !== e;) n = n.parent;
        return n;
      }
      findAParent(...e) {
        let n = this;
        for (; n && !e.some(i => n.type === i);) n = n.parent;
        return n;
      }
      setData(e, n) {
        this.options || (this.options = {}), this.options[e] = n;
      }
      getData(e) {
        return !this.options || !this.options.hasOwnProperty(e) ? null : this.options[e];
      }
    }, st = class extends z {
      constructor(e, n = -1) {
        super(-1, -1), this.attachTo(e, n), this.offset = -1, this.length = -1;
      }
    }, lo = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.UnicodeRange;
      }
      setRangeStart(e) {
        return this.setNode("rangeStart", e);
      }
      getRangeStart() {
        return this.rangeStart;
      }
      setRangeEnd(e) {
        return this.setNode("rangeEnd", e);
      }
      getRangeEnd() {
        return this.rangeEnd;
      }
    }, ze = class extends z {
      constructor(e, n) {
        super(e, n), this.isCustomProperty = !1;
      }
      get type() {
        return u.Identifier;
      }
      containsInterpolation() {
        return this.hasChildren();
      }
    }, co = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Stylesheet;
      }
    }, ui = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Declarations;
      }
    }, he = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      getDeclarations() {
        return this.declarations;
      }
      setDeclarations(e) {
        return this.setNode("declarations", e);
      }
    }, Ct = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Ruleset;
      }
      getSelectors() {
        return this.selectors || (this.selectors = new st(this)), this.selectors;
      }
      isNested() {
        return !!this.parent && this.parent.findParent(u.Declarations) !== null;
      }
    }, Pt = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Selector;
      }
    }, Ot = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.SimpleSelector;
      }
    }, ar = class extends z {
      constructor(e, n) {
        super(e, n);
      }
    }, ho = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.CustomPropertySet;
      }
    }, Ve = class t extends ar {
      constructor(e, n) {
        super(e, n), this.property = null;
      }
      get type() {
        return u.Declaration;
      }
      setProperty(e) {
        return this.setNode("property", e);
      }
      getProperty() {
        return this.property;
      }
      getFullPropertyName() {
        let e = this.property ? this.property.getName() : "unknown";
        if (this.parent instanceof ui && this.parent.getParent() instanceof hs) {
          let n = this.parent.getParent().getParent();
          if (n instanceof t) return n.getFullPropertyName() + e;
        }
        return e;
      }
      getNonPrefixedPropertyName() {
        let e = this.getFullPropertyName();
        if (e && e.charAt(0) === "-") {
          let n = e.indexOf("-", 1);
          if (n !== -1) return e.substring(n + 1);
        }
        return e;
      }
      setValue(e) {
        return this.setNode("value", e);
      }
      getValue() {
        return this.value;
      }
      setNestedProperties(e) {
        return this.setNode("nestedProperties", e);
      }
      getNestedProperties() {
        return this.nestedProperties;
      }
    }, po = class extends Ve {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.CustomPropertyDeclaration;
      }
      setPropertySet(e) {
        return this.setNode("propertySet", e);
      }
      getPropertySet() {
        return this.propertySet;
      }
    }, Hn = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Property;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return hg(this.getText(), /[_\+]+$/);
      }
      isCustomProperty() {
        return !!this.identifier && this.identifier.isCustomProperty;
      }
    }, Mh = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Invocation;
      }
      getArguments() {
        return this.arguments || (this.arguments = new st(this)), this.arguments;
      }
    }, xt = class extends Mh {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Function;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return this.identifier ? this.identifier.getText() : "";
      }
    }, Qt = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.FunctionParameter;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return this.identifier ? this.identifier.getText() : "";
      }
      setDefaultValue(e) {
        return this.setNode("defaultValue", e, 0);
      }
      getDefaultValue() {
        return this.defaultValue;
      }
    }, At = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.FunctionArgument;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return this.identifier ? this.identifier.getText() : "";
      }
      setValue(e) {
        return this.setNode("value", e, 0);
      }
      getValue() {
        return this.value;
      }
    }, uo = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.If;
      }
      setExpression(e) {
        return this.setNode("expression", e, 0);
      }
      setElseClause(e) {
        return this.setNode("elseClause", e);
      }
    }, mo = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.For;
      }
      setVariable(e) {
        return this.setNode("variable", e, 0);
      }
    }, fo = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Each;
      }
      getVariables() {
        return this.variables || (this.variables = new st(this)), this.variables;
      }
    }, bo = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.While;
      }
    }, go = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Else;
      }
    }, _n = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.FunctionDeclaration;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return this.identifier ? this.identifier.getText() : "";
      }
      getParameters() {
        return this.parameters || (this.parameters = new st(this)), this.parameters;
      }
    }, wo = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.ViewPort;
      }
    }, or = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.FontFace;
      }
    }, hs = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.NestedProperties;
      }
    }, lr = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Keyframe;
      }
      setKeyword(e) {
        return this.setNode("keyword", e, 0);
      }
      getKeyword() {
        return this.keyword;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return this.identifier ? this.identifier.getText() : "";
      }
    }, ps = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.KeyframeSelector;
      }
    }, Gn = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Import;
      }
      setMedialist(e) {
        return e ? (e.attachTo(this), !0) : !1;
      }
    }, _o = class extends z {
      get type() {
        return u.Use;
      }
      setParameters(e) {
        return this.setNode("parameters", e);
      }
      getParameters() {
        return this.parameters;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
    }, So = class extends z {
      get type() {
        return u.ModuleConfiguration;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return this.identifier ? this.identifier.getText() : "";
      }
      setValue(e) {
        return this.setNode("value", e, 0);
      }
      getValue() {
        return this.value;
      }
    }, yo = class extends z {
      get type() {
        return u.Forward;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
      setParameters(e) {
        return this.setNode("parameters", e);
      }
      getParameters() {
        return this.parameters;
      }
    }, vo = class extends z {
      get type() {
        return u.ForwardVisibility;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
    }, Fo = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Namespace;
      }
    }, Kn = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Media;
      }
    }, Jn = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Scope;
      }
    }, Yn = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Scope;
      }
      getScopeStart() {
        return this.scopeStart;
      }
      setScopeStart(e) {
        return this.setNode("scopeStart", e);
      }
      getScopeEnd() {
        return this.scopeEnd;
      }
      setScopeEnd(e) {
        return this.setNode("scopeEnd", e);
      }
      getName() {
        let e = "";
        return this.scopeStart && (e += this.scopeStart.getText()), this.scopeEnd && (e += `${this.scopeStart ? " " : ""}\u2192 ${this.scopeEnd.getText()}`), e;
      }
    }, mi = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Supports;
      }
    }, Co = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Layer;
      }
      setNames(e) {
        return this.setNode("names", e);
      }
      getNames() {
        return this.names;
      }
    }, xo = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.PropertyAtRule;
      }
      setName(e) {
        return e ? (e.attachTo(this), this.name = e, !0) : !1;
      }
      getName() {
        return this.name;
      }
    }, Ao = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.StartingStyleAtRule;
      }
    }, Eo = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Document;
      }
    }, ko = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Container;
      }
    }, Xn = class extends z {
      constructor(e, n) {
        super(e, n);
      }
    }, cr = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.MediaQuery;
      }
    }, fi = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.MediaCondition;
      }
    }, dr = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.MediaFeature;
      }
    }, Sn = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.SupportsCondition;
      }
    }, Mo = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Page;
      }
    }, Ro = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.PageBoxMarginBox;
      }
    }, hr = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Expression;
      }
    }, Zn = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.BinaryExpression;
      }
      setLeft(e) {
        return this.setNode("left", e);
      }
      getLeft() {
        return this.left;
      }
      setRight(e) {
        return this.setNode("right", e);
      }
      getRight() {
        return this.right;
      }
      setOperator(e) {
        return this.setNode("operator", e);
      }
      getOperator() {
        return this.operator;
      }
    }, Do = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Term;
      }
      setOperator(e) {
        return this.setNode("operator", e);
      }
      getOperator() {
        return this.operator;
      }
      setExpression(e) {
        return this.setNode("expression", e);
      }
      getExpression() {
        return this.expression;
      }
    }, Po = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.AttributeSelector;
      }
      setNamespacePrefix(e) {
        return this.setNode("namespacePrefix", e);
      }
      getNamespacePrefix() {
        return this.namespacePrefix;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e);
      }
      getIdentifier() {
        return this.identifier;
      }
      setOperator(e) {
        return this.setNode("operator", e);
      }
      getOperator() {
        return this.operator;
      }
      setValue(e) {
        return this.setNode("value", e);
      }
      getValue() {
        return this.value;
      }
    }, bi = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.HexColorValue;
      }
    }, Oo = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.RatioValue;
      }
    }, lS = 46, cS = 48, dS = 57, gi = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.NumericValue;
      }
      getValue() {
        let e = this.getText(),
          n = 0,
          i;
        for (let r = 0, s = e.length; r < s && (i = e.charCodeAt(r), cS <= i && i <= dS || i === lS); r++) n += 1;
        return {
          value: e.substring(0, n),
          unit: n < e.length ? e.substring(n) : void 0
        };
      }
    }, en = class extends ar {
      constructor(e, n) {
        super(e, n), this.needsSemicolon = !0;
      }
      get type() {
        return u.VariableDeclaration;
      }
      setVariable(e) {
        return e ? (e.attachTo(this), this.variable = e, !0) : !1;
      }
      getVariable() {
        return this.variable;
      }
      getName() {
        return this.variable ? this.variable.getName() : "";
      }
      setValue(e) {
        return e ? (e.attachTo(this), this.value = e, !0) : !1;
      }
      getValue() {
        return this.value;
      }
    }, wi = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.Interpolation;
      }
    }, Qn = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.VariableName;
      }
      getName() {
        return this.getText();
      }
    }, tn = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.ExtendsReference;
      }
      getSelectors() {
        return this.selectors || (this.selectors = new st(this)), this.selectors;
      }
    }, Io = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.MixinContentReference;
      }
      getArguments() {
        return this.arguments || (this.arguments = new st(this)), this.arguments;
      }
    }, To = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.MixinContentDeclaration;
      }
      getParameters() {
        return this.parameters || (this.parameters = new st(this)), this.parameters;
      }
    }, yn = class extends z {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.MixinReference;
      }
      getNamespaces() {
        return this.namespaces || (this.namespaces = new st(this)), this.namespaces;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return this.identifier ? this.identifier.getText() : "";
      }
      getArguments() {
        return this.arguments || (this.arguments = new st(this)), this.arguments;
      }
      setContent(e) {
        return this.setNode("content", e);
      }
      getContent() {
        return this.content;
      }
    }, Ut = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.MixinDeclaration;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return this.identifier ? this.identifier.getText() : "";
      }
      getParameters() {
        return this.parameters || (this.parameters = new st(this)), this.parameters;
      }
      setGuard(e) {
        return e && (e.attachTo(this), this.guard = e), !1;
      }
    }, pr = class extends he {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return u.UnknownAtRule;
      }
      setAtRuleName(e) {
        this.atRuleName = e;
      }
      getAtRuleName() {
        return this.atRuleName;
      }
    }, zo = class extends z {
      get type() {
        return u.ListEntry;
      }
      setKey(e) {
        return this.setNode("key", e, 0);
      }
      setValue(e) {
        return this.setNode("value", e, 1);
      }
    }, No = class extends z {
      getConditions() {
        return this.conditions || (this.conditions = new st(this)), this.conditions;
      }
    }, Wo = class extends z {
      setVariable(e) {
        return this.setNode("variable", e);
      }
    }, us = class extends z {
      get type() {
        return u.Module;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e, 0);
      }
      getIdentifier() {
        return this.identifier;
      }
    };
    (function (t) {
      t[t.Ignore = 1] = "Ignore", t[t.Warning = 2] = "Warning", t[t.Error = 4] = "Error";
    })(Ke || (Ke = {}));
    ur = class {
      constructor(e, n, i, r, s = e.offset, a = e.length) {
        this.node = e, this.rule = n, this.level = i, this.message = r || n.message, this.offset = s, this.length = a;
      }
      getRule() {
        return this.rule;
      }
      getLevel() {
        return this.level;
      }
      getOffset() {
        return this.offset;
      }
      getLength() {
        return this.length;
      }
      getNode() {
        return this.node;
      }
      getMessage() {
        return this.message;
      }
    }, Lo = class t {
      static entries(e) {
        let n = new t();
        return e.acceptVisitor(n), n.entries;
      }
      constructor() {
        this.entries = [];
      }
      visitNode(e) {
        return e.isErroneous() && e.collectIssues(this.entries), !0;
      }
    };
  });
var de,
  le,
  g,
  jo = Z(() => {
    "use strict";

    de = Ge(gt()), le = class {
      constructor(e, n) {
        this.id = e, this.message = n;
      }
    }, g = {
      NumberExpected: new le("css-numberexpected", de.t("number expected")),
      ConditionExpected: new le("css-conditionexpected", de.t("condition expected")),
      RuleOrSelectorExpected: new le("css-ruleorselectorexpected", de.t("at-rule or selector expected")),
      DotExpected: new le("css-dotexpected", de.t("dot expected")),
      ColonExpected: new le("css-colonexpected", de.t("colon expected")),
      SemiColonExpected: new le("css-semicolonexpected", de.t("semi-colon expected")),
      TermExpected: new le("css-termexpected", de.t("term expected")),
      ExpressionExpected: new le("css-expressionexpected", de.t("expression expected")),
      OperatorExpected: new le("css-operatorexpected", de.t("operator expected")),
      IdentifierExpected: new le("css-identifierexpected", de.t("identifier expected")),
      PercentageExpected: new le("css-percentageexpected", de.t("percentage expected")),
      URIOrStringExpected: new le("css-uriorstringexpected", de.t("uri or string expected")),
      URIExpected: new le("css-uriexpected", de.t("URI expected")),
      VariableNameExpected: new le("css-varnameexpected", de.t("variable name expected")),
      VariableValueExpected: new le("css-varvalueexpected", de.t("variable value expected")),
      PropertyValueExpected: new le("css-propertyvalueexpected", de.t("property value expected")),
      LeftCurlyExpected: new le("css-lcurlyexpected", de.t("{ expected")),
      RightCurlyExpected: new le("css-rcurlyexpected", de.t("} expected")),
      LeftSquareBracketExpected: new le("css-rbracketexpected", de.t("[ expected")),
      RightSquareBracketExpected: new le("css-lbracketexpected", de.t("] expected")),
      LeftParenthesisExpected: new le("css-lparentexpected", de.t("( expected")),
      RightParenthesisExpected: new le("css-rparentexpected", de.t(") expected")),
      CommaExpected: new le("css-commaexpected", de.t("comma expected")),
      PageDirectiveOrDeclarationExpected: new le("css-pagedirordeclexpected", de.t("page directive or declaraton expected")),
      UnknownAtRule: new le("css-unknownatrule", de.t("at-rule unknown")),
      UnknownKeyword: new le("css-unknownkeyword", de.t("unknown keyword")),
      SelectorExpected: new le("css-selectorexpected", de.t("selector expected")),
      StringLiteralExpected: new le("css-stringliteralexpected", de.t("string literal expected")),
      WhitespaceExpected: new le("css-whitespaceexpected", de.t("whitespace expected")),
      MediaQueryExpected: new le("css-mediaqueryexpected", de.t("media query expected")),
      IdentifierOrWildcardExpected: new le("css-idorwildcardexpected", de.t("identifier or wildcard expected")),
      WildcardExpected: new le("css-wildcardexpected", de.t("wildcard expected")),
      IdentifierOrVariableExpected: new le("css-idorvarexpected", de.t("identifier or variable expected")),
      IfConditionExpected: new le("css-ifconditionexpected", de.t("if condition expected"))
    };
  });
function Rh(t, e) {
  if (t.length <= 1) return t;
  let n = t.length / 2 | 0,
    i = t.slice(0, n),
    r = t.slice(n);
  Rh(i, e), Rh(r, e);
  let s = 0,
    a = 0,
    o = 0;
  for (; s < i.length && a < r.length;) e(i[s], r[a]) <= 0 ? t[o++] = i[s++] : t[o++] = r[a++];
  for (; s < i.length;) t[o++] = i[s++];
  for (; a < r.length;) t[o++] = r[a++];
  return t;
}
function mg(t, e, n = 0) {
  let i = e ? [n] : [];
  for (let r = 0; r < t.length; r++) {
    let s = t.charCodeAt(r);
    fg(s) && (s === 13 && r + 1 < t.length && t.charCodeAt(r + 1) === 10 && r++, i.push(n + r + 1));
  }
  return i;
}
function fg(t) {
  return t === 13 || t === 10;
}
function bg(t) {
  let e = t.start,
    n = t.end;
  return e.line > n.line || e.line === n.line && e.character > n.character ? {
    start: n,
    end: e
  } : t;
}
function hS(t) {
  let e = bg(t.range);
  return e !== t.range ? {
    newText: t.newText,
    range: e
  } : t;
}