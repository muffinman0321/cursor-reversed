var C,
  Se,
  re,
  Lt,
  Ro,
  wt,
  Io,
  Pi,
  De,
  Dt,
  Yt,
  Wt,
  kr,
  Po,
  tt,
  Oo,
  ii,
  Jd,
  Xt,
  ri,
  Zt,
  si,
  zo,
  Er,
  No,
  Mr,
  Os,
  Tr,
  Lo,
  ai,
  oi,
  li,
  Oi,
  Wo,
  Uo,
  qo,
  Ho,
  Bo,
  ci,
  zs,
  zi,
  Dr,
  xn,
  jo,
  $o,
  Rr,
  hi,
  Vo,
  Go,
  Ni,
  Ko,
  uy,
  py,
  my,
  Li,
  di,
  Ir,
  Pr,
  Wi,
  Or,
  ui,
  zr,
  nt,
  Nr,
  Jo,
  it = J(() => {
    "use strict";

    An();
    (function (t) {
      t[t.Undefined = 0] = "Undefined", t[t.Identifier = 1] = "Identifier", t[t.Stylesheet = 2] = "Stylesheet", t[t.Ruleset = 3] = "Ruleset", t[t.Selector = 4] = "Selector", t[t.SimpleSelector = 5] = "SimpleSelector", t[t.SelectorInterpolation = 6] = "SelectorInterpolation", t[t.SelectorCombinator = 7] = "SelectorCombinator", t[t.SelectorCombinatorParent = 8] = "SelectorCombinatorParent", t[t.SelectorCombinatorSibling = 9] = "SelectorCombinatorSibling", t[t.SelectorCombinatorAllSiblings = 10] = "SelectorCombinatorAllSiblings", t[t.SelectorCombinatorShadowPiercingDescendant = 11] = "SelectorCombinatorShadowPiercingDescendant", t[t.Page = 12] = "Page", t[t.PageBoxMarginBox = 13] = "PageBoxMarginBox", t[t.ClassSelector = 14] = "ClassSelector", t[t.IdentifierSelector = 15] = "IdentifierSelector", t[t.ElementNameSelector = 16] = "ElementNameSelector", t[t.PseudoSelector = 17] = "PseudoSelector", t[t.AttributeSelector = 18] = "AttributeSelector", t[t.Declaration = 19] = "Declaration", t[t.Declarations = 20] = "Declarations", t[t.Property = 21] = "Property", t[t.Expression = 22] = "Expression", t[t.BinaryExpression = 23] = "BinaryExpression", t[t.Term = 24] = "Term", t[t.Operator = 25] = "Operator", t[t.Value = 26] = "Value", t[t.StringLiteral = 27] = "StringLiteral", t[t.URILiteral = 28] = "URILiteral", t[t.EscapedValue = 29] = "EscapedValue", t[t.Function = 30] = "Function", t[t.NumericValue = 31] = "NumericValue", t[t.HexColorValue = 32] = "HexColorValue", t[t.RatioValue = 33] = "RatioValue", t[t.MixinDeclaration = 34] = "MixinDeclaration", t[t.MixinReference = 35] = "MixinReference", t[t.VariableName = 36] = "VariableName", t[t.VariableDeclaration = 37] = "VariableDeclaration", t[t.Prio = 38] = "Prio", t[t.Interpolation = 39] = "Interpolation", t[t.NestedProperties = 40] = "NestedProperties", t[t.ExtendsReference = 41] = "ExtendsReference", t[t.SelectorPlaceholder = 42] = "SelectorPlaceholder", t[t.Debug = 43] = "Debug", t[t.If = 44] = "If", t[t.Else = 45] = "Else", t[t.For = 46] = "For", t[t.Each = 47] = "Each", t[t.While = 48] = "While", t[t.MixinContentReference = 49] = "MixinContentReference", t[t.MixinContentDeclaration = 50] = "MixinContentDeclaration", t[t.Media = 51] = "Media", t[t.Scope = 52] = "Scope", t[t.Keyframe = 53] = "Keyframe", t[t.FontFace = 54] = "FontFace", t[t.Import = 55] = "Import", t[t.Namespace = 56] = "Namespace", t[t.Invocation = 57] = "Invocation", t[t.FunctionDeclaration = 58] = "FunctionDeclaration", t[t.ReturnStatement = 59] = "ReturnStatement", t[t.MediaQuery = 60] = "MediaQuery", t[t.MediaCondition = 61] = "MediaCondition", t[t.MediaFeature = 62] = "MediaFeature", t[t.FunctionParameter = 63] = "FunctionParameter", t[t.FunctionArgument = 64] = "FunctionArgument", t[t.KeyframeSelector = 65] = "KeyframeSelector", t[t.ViewPort = 66] = "ViewPort", t[t.Document = 67] = "Document", t[t.AtApplyRule = 68] = "AtApplyRule", t[t.CustomPropertyDeclaration = 69] = "CustomPropertyDeclaration", t[t.CustomPropertySet = 70] = "CustomPropertySet", t[t.ListEntry = 71] = "ListEntry", t[t.Supports = 72] = "Supports", t[t.SupportsCondition = 73] = "SupportsCondition", t[t.NamespacePrefix = 74] = "NamespacePrefix", t[t.GridLine = 75] = "GridLine", t[t.Plugin = 76] = "Plugin", t[t.UnknownAtRule = 77] = "UnknownAtRule", t[t.Use = 78] = "Use", t[t.ModuleConfiguration = 79] = "ModuleConfiguration", t[t.Forward = 80] = "Forward", t[t.ForwardVisibility = 81] = "ForwardVisibility", t[t.Module = 82] = "Module", t[t.UnicodeRange = 83] = "UnicodeRange", t[t.Layer = 84] = "Layer", t[t.LayerNameList = 85] = "LayerNameList", t[t.LayerName = 86] = "LayerName", t[t.PropertyAtRule = 87] = "PropertyAtRule", t[t.Container = 88] = "Container", t[t.ModuleConfig = 89] = "ModuleConfig", t[t.SelectorList = 90] = "SelectorList", t[t.StartingStyleAtRule = 91] = "StartingStyleAtRule";
    })(C || (C = {}));
    (function (t) {
      t[t.Mixin = 0] = "Mixin", t[t.Rule = 1] = "Rule", t[t.Variable = 2] = "Variable", t[t.Function = 3] = "Function", t[t.Keyframe = 4] = "Keyframe", t[t.Unknown = 5] = "Unknown", t[t.Module = 6] = "Module", t[t.Forward = 7] = "Forward", t[t.ForwardVisibility = 8] = "ForwardVisibility", t[t.Property = 9] = "Property";
    })(Se || (Se = {}));
    re = class {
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
        return this.nodeType || C.Undefined;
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
        for (; e instanceof Lt;) e = e.parent;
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
    }, Lt = class extends re {
      constructor(e, n = -1) {
        super(-1, -1), this.attachTo(e, n), this.offset = -1, this.length = -1;
      }
    }, Ro = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.UnicodeRange;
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
    }, wt = class extends re {
      constructor(e, n) {
        super(e, n), this.isCustomProperty = !1;
      }
      get type() {
        return C.Identifier;
      }
      containsInterpolation() {
        return this.hasChildren();
      }
    }, Io = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Stylesheet;
      }
    }, Pi = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Declarations;
      }
    }, De = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      getDeclarations() {
        return this.declarations;
      }
      setDeclarations(e) {
        return this.setNode("declarations", e);
      }
    }, Dt = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Ruleset;
      }
      getSelectors() {
        return this.selectors || (this.selectors = new Lt(this)), this.selectors;
      }
      isNested() {
        return !!this.parent && this.parent.findParent(C.Declarations) !== null;
      }
    }, Yt = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Selector;
      }
    }, Wt = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.SimpleSelector;
      }
    }, kr = class extends re {
      constructor(e, n) {
        super(e, n);
      }
    }, Po = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.CustomPropertySet;
      }
    }, tt = class t extends kr {
      constructor(e, n) {
        super(e, n), this.property = null;
      }
      get type() {
        return C.Declaration;
      }
      setProperty(e) {
        return this.setNode("property", e);
      }
      getProperty() {
        return this.property;
      }
      getFullPropertyName() {
        let e = this.property ? this.property.getName() : "unknown";
        if (this.parent instanceof Pi && this.parent.getParent() instanceof No) {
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
    }, Oo = class extends tt {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.CustomPropertyDeclaration;
      }
      setPropertySet(e) {
        return this.setNode("propertySet", e);
      }
      getPropertySet() {
        return this.propertySet;
      }
    }, ii = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Property;
      }
      setIdentifier(e) {
        return this.setNode("identifier", e);
      }
      getIdentifier() {
        return this.identifier;
      }
      getName() {
        return Yb(this.getText(), /[_\+]+$/);
      }
      isCustomProperty() {
        return !!this.identifier && this.identifier.isCustomProperty;
      }
    }, Jd = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Invocation;
      }
      getArguments() {
        return this.arguments || (this.arguments = new Lt(this)), this.arguments;
      }
    }, Xt = class extends Jd {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Function;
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
    }, ri = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.FunctionParameter;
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
    }, Zt = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.FunctionArgument;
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
    }, si = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.FunctionDeclaration;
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
        return this.parameters || (this.parameters = new Lt(this)), this.parameters;
      }
    }, zo = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.ViewPort;
      }
    }, Er = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.FontFace;
      }
    }, No = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.NestedProperties;
      }
    }, Mr = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Keyframe;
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
    }, Os = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.KeyframeSelector;
      }
    }, Tr = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Import;
      }
      setMedialist(e) {
        return e ? (e.attachTo(this), !0) : !1;
      }
    }, Lo = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Namespace;
      }
    }, ai = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Media;
      }
    }, oi = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Scope;
      }
    }, li = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Scope;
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
    }, Oi = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Supports;
      }
    }, Wo = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Layer;
      }
      setNames(e) {
        return this.setNode("names", e);
      }
      getNames() {
        return this.names;
      }
    }, Uo = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.PropertyAtRule;
      }
      setName(e) {
        return e ? (e.attachTo(this), this.name = e, !0) : !1;
      }
      getName() {
        return this.name;
      }
    }, qo = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.StartingStyleAtRule;
      }
    }, Ho = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Document;
      }
    }, Bo = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Container;
      }
    }, ci = class extends re {
      constructor(e, n) {
        super(e, n);
      }
    }, zs = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.MediaQuery;
      }
    }, zi = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.MediaCondition;
      }
    }, Dr = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.MediaFeature;
      }
    }, xn = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.SupportsCondition;
      }
    }, jo = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Page;
      }
    }, $o = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.PageBoxMarginBox;
      }
    }, Rr = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Expression;
      }
    }, hi = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.BinaryExpression;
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
    }, Vo = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Term;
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
    }, Go = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.AttributeSelector;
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
    }, Ni = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.HexColorValue;
      }
    }, Ko = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.RatioValue;
      }
    }, uy = 46, py = 48, my = 57, Li = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.NumericValue;
      }
      getValue() {
        let e = this.getText(),
          n = 0,
          i;
        for (let r = 0, s = e.length; r < s && (i = e.charCodeAt(r), py <= i && i <= my || i === uy); r++) n += 1;
        return {
          value: e.substring(0, n),
          unit: n < e.length ? e.substring(n) : void 0
        };
      }
    }, di = class extends kr {
      constructor(e, n) {
        super(e, n), this.needsSemicolon = !0;
      }
      get type() {
        return C.VariableDeclaration;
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
    }, Ir = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.Interpolation;
      }
    }, Pr = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.VariableName;
      }
      getName() {
        return this.getText();
      }
    }, Wi = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.ExtendsReference;
      }
      getSelectors() {
        return this.selectors || (this.selectors = new Lt(this)), this.selectors;
      }
    }, Or = class extends re {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.MixinReference;
      }
      getNamespaces() {
        return this.namespaces || (this.namespaces = new Lt(this)), this.namespaces;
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
        return this.arguments || (this.arguments = new Lt(this)), this.arguments;
      }
      setContent(e) {
        return this.setNode("content", e);
      }
      getContent() {
        return this.content;
      }
    }, ui = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.MixinDeclaration;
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
        return this.parameters || (this.parameters = new Lt(this)), this.parameters;
      }
      setGuard(e) {
        return e && (e.attachTo(this), this.guard = e), !1;
      }
    }, zr = class extends De {
      constructor(e, n) {
        super(e, n);
      }
      get type() {
        return C.UnknownAtRule;
      }
      setAtRuleName(e) {
        this.atRuleName = e;
      }
      getAtRuleName() {
        return this.atRuleName;
      }
    };
    (function (t) {
      t[t.Ignore = 1] = "Ignore", t[t.Warning = 2] = "Warning", t[t.Error = 4] = "Error";
    })(nt || (nt = {}));
    Nr = class {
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
    }, Jo = class t {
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
var ge,
  me,
  K,
  Xo = J(() => {
    "use strict";

    ge = He(ot()), me = class {
      constructor(e, n) {
        this.id = e, this.message = n;
      }
    }, K = {
      NumberExpected: new me("css-numberexpected", ge.t("number expected")),
      ConditionExpected: new me("css-conditionexpected", ge.t("condition expected")),
      RuleOrSelectorExpected: new me("css-ruleorselectorexpected", ge.t("at-rule or selector expected")),
      DotExpected: new me("css-dotexpected", ge.t("dot expected")),
      ColonExpected: new me("css-colonexpected", ge.t("colon expected")),
      SemiColonExpected: new me("css-semicolonexpected", ge.t("semi-colon expected")),
      TermExpected: new me("css-termexpected", ge.t("term expected")),
      ExpressionExpected: new me("css-expressionexpected", ge.t("expression expected")),
      OperatorExpected: new me("css-operatorexpected", ge.t("operator expected")),
      IdentifierExpected: new me("css-identifierexpected", ge.t("identifier expected")),
      PercentageExpected: new me("css-percentageexpected", ge.t("percentage expected")),
      URIOrStringExpected: new me("css-uriorstringexpected", ge.t("uri or string expected")),
      URIExpected: new me("css-uriexpected", ge.t("URI expected")),
      VariableNameExpected: new me("css-varnameexpected", ge.t("variable name expected")),
      VariableValueExpected: new me("css-varvalueexpected", ge.t("variable value expected")),
      PropertyValueExpected: new me("css-propertyvalueexpected", ge.t("property value expected")),
      LeftCurlyExpected: new me("css-lcurlyexpected", ge.t("{ expected")),
      RightCurlyExpected: new me("css-rcurlyexpected", ge.t("} expected")),
      LeftSquareBracketExpected: new me("css-rbracketexpected", ge.t("[ expected")),
      RightSquareBracketExpected: new me("css-lbracketexpected", ge.t("] expected")),
      LeftParenthesisExpected: new me("css-lparentexpected", ge.t("( expected")),
      RightParenthesisExpected: new me("css-rparentexpected", ge.t(") expected")),
      CommaExpected: new me("css-commaexpected", ge.t("comma expected")),
      PageDirectiveOrDeclarationExpected: new me("css-pagedirordeclexpected", ge.t("page directive or declaraton expected")),
      UnknownAtRule: new me("css-unknownatrule", ge.t("at-rule unknown")),
      UnknownKeyword: new me("css-unknownkeyword", ge.t("unknown keyword")),
      SelectorExpected: new me("css-selectorexpected", ge.t("selector expected")),
      StringLiteralExpected: new me("css-stringliteralexpected", ge.t("string literal expected")),
      WhitespaceExpected: new me("css-whitespaceexpected", ge.t("whitespace expected")),
      MediaQueryExpected: new me("css-mediaqueryexpected", ge.t("media query expected")),
      IdentifierOrWildcardExpected: new me("css-idorwildcardexpected", ge.t("identifier or wildcard expected")),
      WildcardExpected: new me("css-wildcardexpected", ge.t("wildcard expected")),
      IdentifierOrVariableExpected: new me("css-idorvarexpected", ge.t("identifier or variable expected")),
      IfConditionExpected: new me("css-ifconditionexpected", ge.t("if condition expected"))
    };
  });
function Yd(t, e) {
  if (t.length <= 1) return t;
  let n = t.length / 2 | 0,
    i = t.slice(0, n),
    r = t.slice(n);
  Yd(i, e), Yd(r, e);
  let s = 0,
    a = 0,
    l = 0;
  for (; s < i.length && a < r.length;) e(i[s], r[a]) <= 0 ? t[l++] = i[s++] : t[l++] = r[a++];
  for (; s < i.length;) t[l++] = i[s++];
  for (; a < r.length;) t[l++] = r[a++];
  return t;
}
function Zb(t, e, n = 0) {
  let i = e ? [n] : [];
  for (let r = 0; r < t.length; r++) {
    let s = t.charCodeAt(r);
    Qb(s) && (s === 13 && r + 1 < t.length && t.charCodeAt(r + 1) === 10 && r++, i.push(n + r + 1));
  }
  return i;
}
function Qb(t) {
  return t === 13 || t === 10;
}
function e1(t) {
  let e = t.start,
    n = t.end;
  return e.line > n.line || e.line === n.line && e.character > n.character ? {
    start: n,
    end: e
  } : t;
}
function fy(t) {
  let e = e1(t.range);
  return e !== t.range ? {
    newText: t.newText,
    range: e
  } : t;
}
var Zo,
  ft,
  Qo = J(() => {
    "use strict";

    Zo = class t {
      constructor(e, n, i, r) {
        this._uri = e, this._languageId = n, this._version = i, this._content = r, this._lineOffsets = void 0;
      }
      get uri() {
        return this._uri;
      }
      get languageId() {
        return this._languageId;
      }
      get version() {
        return this._version;
      }
      getText(e) {
        if (e) {
          let n = this.offsetAt(e.start),
            i = this.offsetAt(e.end);
          return this._content.substring(n, i);
        }
        return this._content;
      }
      update(e, n) {
        for (let i of e) if (t.isIncremental(i)) {
          let r = e1(i.range),
            s = this.offsetAt(r.start),
            a = this.offsetAt(r.end);
          this._content = this._content.substring(0, s) + i.text + this._content.substring(a, this._content.length);
          let l = Math.max(r.start.line, 0),
            o = Math.max(r.end.line, 0),
            c = this._lineOffsets,
            h = Zb(i.text, !1, s);
          if (o - l === h.length) for (let u = 0, b = h.length; u < b; u++) c[u + l + 1] = h[u];else h.length < 1e4 ? c.splice(l + 1, o - l, ...h) : this._lineOffsets = c = c.slice(0, l + 1).concat(h, c.slice(o + 1));
          let d = i.text.length - (a - s);
          if (d !== 0) for (let u = l + 1 + h.length, b = c.length; u < b; u++) c[u] = c[u] + d;
        } else if (t.isFull(i)) this._content = i.text, this._lineOffsets = void 0;else throw new Error("Unknown change event received");
        this._version = n;
      }
      getLineOffsets() {
        return this._lineOffsets === void 0 && (this._lineOffsets = Zb(this._content, !0)), this._lineOffsets;
      }
      positionAt(e) {
        e = Math.max(Math.min(e, this._content.length), 0);
        let n = this.getLineOffsets(),
          i = 0,
          r = n.length;
        if (r === 0) return {
          line: 0,
          character: e
        };
        for (; i < r;) {
          let a = Math.floor((i + r) / 2);
          n[a] > e ? r = a : i = a + 1;
        }
        let s = i - 1;
        return e = this.ensureBeforeEOL(e, n[s]), {
          line: s,
          character: e - n[s]
        };
      }
      offsetAt(e) {
        let n = this.getLineOffsets();
        if (e.line >= n.length) return this._content.length;
        if (e.line < 0) return 0;
        let i = n[e.line];
        if (e.character <= 0) return i;
        let r = e.line + 1 < n.length ? n[e.line + 1] : this._content.length,
          s = Math.min(i + e.character, r);
        return this.ensureBeforeEOL(s, i);
      }
      ensureBeforeEOL(e, n) {
        for (; e > n && Qb(this._content.charCodeAt(e - 1));) e--;
        return e;
      }
      get lineCount() {
        return this.getLineOffsets().length;
      }
      static isIncremental(e) {
        let n = e;
        return n != null && typeof n.text == "string" && n.range !== void 0 && (n.rangeLength === void 0 || typeof n.rangeLength == "number");
      }
      static isFull(e) {
        let n = e;
        return n != null && typeof n.text == "string" && n.range === void 0 && n.rangeLength === void 0;
      }
    };
    (function (t) {
      function e(r, s, a, l) {
        return new Zo(r, s, a, l);
      }
      t.create = e;
      function n(r, s, a) {
        if (r instanceof Zo) return r.update(s, a), r;
        throw new Error("TextDocument.update: document must be created by TextDocument.create");
      }
      t.update = n;
      function i(r, s) {
        let a = r.getText(),
          l = Yd(s.map(fy), (h, d) => {
            let u = h.range.start.line - d.range.start.line;
            return u === 0 ? h.range.start.character - d.range.start.character : u;
          }),
          o = 0,
          c = [];
        for (let h of l) {
          let d = r.offsetAt(h.range.start);
          if (d < o) throw new Error("Overlapping edit");
          d > o && c.push(a.substring(o, d)), h.newText.length && c.push(h.newText), o = r.offsetAt(h.range.end);
        }
        return c.push(a.substr(o)), c.join("");
      }
      t.applyEdits = i;
    })(ft || (ft = {}));
  });
var t1,
  rt,
  Rt = J(() => {
    "use strict";

    or();
    Qo();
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
    })(t1 || (t1 = {}));
    (function (t) {
      t[t.Unknown = 0] = "Unknown", t[t.File = 1] = "File", t[t.Directory = 2] = "Directory", t[t.SymbolicLink = 64] = "SymbolicLink";
    })(rt || (rt = {}));
  });
function n1(t) {
  switch (t) {
    case "nonstandard":
      return `\u{1F6A8}\uFE0F Property is nonstandard. Avoid using it.

`;
    case "obsolete":
      return `\u{1F6A8}\uFE0F\uFE0F\uFE0F Property is obsolete. Avoid using it.

`;
    default:
      return "";
  }
}
function i1(t, e) {
  if (t.status === "false") {
    let i = yy(e),
      r = "Limited availability across major browsers";
    return i && (r += ` (Not fully implemented in ${i})`), r;
  }
  let n = t.baseline_low_date?.split("-")[0];
  return `${t.status === "low" ? "Newly" : "Widely"} available across major browsers (Baseline since ${n})`;
}
function wy(t) {
  if (!t) return "";
  let e;
  switch (t?.status) {
    case "low":
      e = Xd.BASELINE_LOW;
      break;
    case "high":
      e = Xd.BASELINE_HIGH;
      break;
    default:
      e = Xd.BASELINE_LIMITED;
  }
  return `![Baseline icon](${e})`;
}
function Qt(t, e, n) {
  let i;
  if (e ? i = {
    kind: "markdown",
    value: vy(t, n)
  } : i = {
    kind: "plaintext",
    value: _y(t, n)
  }, i.value !== "") return i;
}
function Zd(t) {
  return t = t.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&"), t.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function _y(t, e) {
  if (!t.description || t.description === "") return "";
  if (typeof t.description != "string") return t.description.value;
  let n = "";
  if (e?.documentation !== !1) {
    let i = "";
    t.status && (i = n1(t.status), n += i), n += t.description, t.baseline && !i && (n += `

${i1(t.baseline, t.browsers)}`), "syntax" in t && (n += `

Syntax: ${t.syntax}`);
  }
  return t.references && t.references.length > 0 && e?.references !== !1 && (n.length > 0 && (n += `

`), n += t.references.map(i => `${i.name}: ${i.url}`).join(" | ")), n;
}