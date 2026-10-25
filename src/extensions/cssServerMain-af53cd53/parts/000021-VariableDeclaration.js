var P,
  An,
  Ht,
  f1 = Z(() => {
    "use strict";

    el();
    Je();
    Et();
    P = Ge(gt()), An = P.t("Sass documentation"), Ht = class t extends ei {
      constructor(e, n) {
        super("$", e, n), m1(t.scssModuleLoaders), m1(t.scssModuleBuiltIns);
      }
      isImportPathParent(e) {
        return e === u.Forward || e === u.Use || super.isImportPathParent(e);
      }
      getCompletionForImportPath(e, n) {
        let i = e.getParent().type;
        if (i === u.Forward || i === u.Use) for (let r of t.scssModuleBuiltIns) {
          let s = {
            label: r.label,
            documentation: r.documentation,
            textEdit: V.replace(this.getCompletionRange(e), `'${r.label}'`),
            kind: J.Module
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
            l = {
              label: s.func.substr(0, s.func.indexOf("(")),
              detail: s.func,
              documentation: s.desc,
              textEdit: V.replace(this.getCompletionRange(n), a),
              insertTextFormat: qe.Snippet,
              kind: J.Function
            };
          i && (l.sortText = "z"), r.items.push(l);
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
        let r = this.getSymbolContext().findSymbolsAtOffset(this.offset, re.Rule);
        for (let s of r) {
          let a = {
            label: s.name,
            textEdit: V.replace(this.getCompletionRange(n), s.name),
            kind: J.Function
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
    Ht.variableDefaults = {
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
    Ht.colorProposals = [{
      func: "red($color)",
      desc: P.t("Gets the red component of a color.")
    }, {
      func: "green($color)",
      desc: P.t("Gets the green component of a color.")
    }, {
      func: "blue($color)",
      desc: P.t("Gets the blue component of a color.")
    }, {
      func: "mix($color, $color, [$weight])",
      desc: P.t("Mixes two colors together.")
    }, {
      func: "hue($color)",
      desc: P.t("Gets the hue component of a color.")
    }, {
      func: "saturation($color)",
      desc: P.t("Gets the saturation component of a color.")
    }, {
      func: "lightness($color)",
      desc: P.t("Gets the lightness component of a color.")
    }, {
      func: "adjust-hue($color, $degrees)",
      desc: P.t("Changes the hue of a color.")
    }, {
      func: "lighten($color, $amount)",
      desc: P.t("Makes a color lighter.")
    }, {
      func: "darken($color, $amount)",
      desc: P.t("Makes a color darker.")
    }, {
      func: "saturate($color, $amount)",
      desc: P.t("Makes a color more saturated.")
    }, {
      func: "desaturate($color, $amount)",
      desc: P.t("Makes a color less saturated.")
    }, {
      func: "grayscale($color)",
      desc: P.t("Converts a color to grayscale.")
    }, {
      func: "complement($color)",
      desc: P.t("Returns the complement of a color.")
    }, {
      func: "invert($color)",
      desc: P.t("Returns the inverse of a color.")
    }, {
      func: "alpha($color)",
      desc: P.t("Gets the opacity component of a color.")
    }, {
      func: "opacity($color)",
      desc: "Gets the alpha component (opacity) of a color."
    }, {
      func: "rgba($color, $alpha)",
      desc: P.t("Changes the alpha component for a color.")
    }, {
      func: "opacify($color, $amount)",
      desc: P.t("Makes a color more opaque.")
    }, {
      func: "fade-in($color, $amount)",
      desc: P.t("Makes a color more opaque.")
    }, {
      func: "transparentize($color, $amount)",
      desc: P.t("Makes a color more transparent.")
    }, {
      func: "fade-out($color, $amount)",
      desc: P.t("Makes a color more transparent.")
    }, {
      func: "adjust-color($color, [$red], [$green], [$blue], [$hue], [$saturation], [$lightness], [$alpha])",
      desc: P.t("Increases or decreases one or more components of a color.")
    }, {
      func: "scale-color($color, [$red], [$green], [$blue], [$saturation], [$lightness], [$alpha])",
      desc: P.t("Fluidly scales one or more properties of a color.")
    }, {
      func: "change-color($color, [$red], [$green], [$blue], [$hue], [$saturation], [$lightness], [$alpha])",
      desc: P.t("Changes one or more properties of a color.")
    }, {
      func: "ie-hex-str($color)",
      desc: P.t("Converts a color into the format understood by IE filters.")
    }];
    Ht.selectorFuncs = [{
      func: "selector-nest($selectors\u2026)",
      desc: P.t("Nests selector beneath one another like they would be nested in the stylesheet.")
    }, {
      func: "selector-append($selectors\u2026)",
      desc: P.t("Appends selectors to one another without spaces in between.")
    }, {
      func: "selector-extend($selector, $extendee, $extender)",
      desc: P.t("Extends $extendee with $extender within $selector.")
    }, {
      func: "selector-replace($selector, $original, $replacement)",
      desc: P.t("Replaces $original with $replacement within $selector.")
    }, {
      func: "selector-unify($selector1, $selector2)",
      desc: P.t("Unifies two selectors to produce a selector that matches elements matched by both.")
    }, {
      func: "is-superselector($super, $sub)",
      desc: P.t("Returns whether $super matches all the elements $sub does, and possibly more.")
    }, {
      func: "simple-selectors($selector)",
      desc: P.t("Returns the simple selectors that comprise a compound selector.")
    }, {
      func: "selector-parse($selector)",
      desc: P.t("Parses a selector into the format returned by &.")
    }];
    Ht.builtInFuncs = [{
      func: "unquote($string)",
      desc: P.t("Removes quotes from a string.")
    }, {
      func: "quote($string)",
      desc: P.t("Adds quotes to a string.")
    }, {
      func: "str-length($string)",
      desc: P.t("Returns the number of characters in a string.")
    }, {
      func: "str-insert($string, $insert, $index)",
      desc: P.t("Inserts $insert into $string at $index.")
    }, {
      func: "str-index($string, $substring)",
      desc: P.t("Returns the index of the first occurance of $substring in $string.")
    }, {
      func: "str-slice($string, $start-at, [$end-at])",
      desc: P.t("Extracts a substring from $string.")
    }, {
      func: "to-upper-case($string)",
      desc: P.t("Converts a string to upper case.")
    }, {
      func: "to-lower-case($string)",
      desc: P.t("Converts a string to lower case.")
    }, {
      func: "percentage($number)",
      desc: P.t("Converts a unitless number to a percentage."),
      type: "percentage"
    }, {
      func: "round($number)",
      desc: P.t("Rounds a number to the nearest whole number.")
    }, {
      func: "ceil($number)",
      desc: P.t("Rounds a number up to the next whole number.")
    }, {
      func: "floor($number)",
      desc: P.t("Rounds a number down to the previous whole number.")
    }, {
      func: "abs($number)",
      desc: P.t("Returns the absolute value of a number.")
    }, {
      func: "min($numbers)",
      desc: P.t("Finds the minimum of several numbers.")
    }, {
      func: "max($numbers)",
      desc: P.t("Finds the maximum of several numbers.")
    }, {
      func: "random([$limit])",
      desc: P.t("Returns a random number.")
    }, {
      func: "length($list)",
      desc: P.t("Returns the length of a list.")
    }, {
      func: "nth($list, $n)",
      desc: P.t("Returns a specific item in a list.")
    }, {
      func: "set-nth($list, $n, $value)",
      desc: P.t("Replaces the nth item in a list.")
    }, {
      func: "join($list1, $list2, [$separator])",
      desc: P.t("Joins together two lists into one.")
    }, {
      func: "append($list1, $val, [$separator])",
      desc: P.t("Appends a single value onto the end of a list.")
    }, {
      func: "zip($lists)",
      desc: P.t("Combines several lists into a single multidimensional list.")
    }, {
      func: "index($list, $value)",
      desc: P.t("Returns the position of a value within a list.")
    }, {
      func: "list-separator(#list)",
      desc: P.t("Returns the separator of a list.")
    }, {
      func: "map-get($map, $key)",
      desc: P.t("Returns the value in a map associated with a given key.")
    }, {
      func: "map-merge($map1, $map2)",
      desc: P.t("Merges two maps together into a new map.")
    }, {
      func: "map-remove($map, $keys)",
      desc: P.t("Returns a new map with keys removed.")
    }, {
      func: "map-keys($map)",
      desc: P.t("Returns a list of all keys in a map.")
    }, {
      func: "map-values($map)",
      desc: P.t("Returns a list of all values in a map.")
    }, {
      func: "map-has-key($map, $key)",
      desc: P.t("Returns whether a map has a value associated with a given key.")
    }, {
      func: "keywords($args)",
      desc: P.t("Returns the keywords passed to a function that takes variable arguments.")
    }, {
      func: "feature-exists($feature)",
      desc: P.t("Returns whether a feature exists in the current Sass runtime.")
    }, {
      func: "variable-exists($name)",
      desc: P.t("Returns whether a variable with the given name exists in the current scope.")
    }, {
      func: "global-variable-exists($name)",
      desc: P.t("Returns whether a variable with the given name exists in the global scope.")
    }, {
      func: "function-exists($name)",
      desc: P.t("Returns whether a function with the given name exists.")
    }, {
      func: "mixin-exists($name)",
      desc: P.t("Returns whether a mixin with the given name exists.")
    }, {
      func: "inspect($value)",
      desc: P.t("Returns the string representation of a value as it would be represented in Sass.")
    }, {
      func: "type-of($value)",
      desc: P.t("Returns the type of a value.")
    }, {
      func: "unit($number)",
      desc: P.t("Returns the unit(s) associated with a number.")
    }, {
      func: "unitless($number)",
      desc: P.t("Returns whether a number has units.")
    }, {
      func: "comparable($number1, $number2)",
      desc: P.t("Returns whether two numbers can be added, subtracted, or compared.")
    }, {
      func: "call($name, $args\u2026)",
      desc: P.t("Dynamically calls a Sass function.")
    }];
    Ht.scssAtDirectives = [{
      label: "@extend",
      documentation: P.t("Inherits the styles of another selector."),
      kind: J.Keyword
    }, {
      label: "@at-root",
      documentation: P.t("Causes one or more rules to be emitted at the root of the document."),
      kind: J.Keyword
    }, {
      label: "@debug",
      documentation: P.t("Prints the value of an expression to the standard error output stream. Useful for debugging complicated Sass files."),
      kind: J.Keyword
    }, {
      label: "@warn",
      documentation: P.t("Prints the value of an expression to the standard error output stream. Useful for libraries that need to warn users of deprecations or recovering from minor mixin usage mistakes. Warnings can be turned off with the `--quiet` command-line option or the `:quiet` Sass option."),
      kind: J.Keyword
    }, {
      label: "@error",
      documentation: P.t("Throws the value of an expression as a fatal error with stack trace. Useful for validating arguments to mixins and functions."),
      kind: J.Keyword
    }, {
      label: "@if",
      documentation: P.t("Includes the body if the expression does not evaluate to `false` or `null`."),
      insertText: `@if \${1:expr} {
	$0
}`,
      insertTextFormat: qe.Snippet,
      kind: J.Keyword
    }, {
      label: "@for",
      documentation: P.t("For loop that repeatedly outputs a set of styles for each `$var` in the `from/through` or `from/to` clause."),
      insertText: "@for \\$${1:var} from ${2:start} ${3|to,through|} ${4:end} {\n	$0\n}",
      insertTextFormat: qe.Snippet,
      kind: J.Keyword
    }, {
      label: "@each",
      documentation: P.t("Each loop that sets `$var` to each item in the list or map, then outputs the styles it contains using that value of `$var`."),
      insertText: "@each \\$${1:var} in ${2:list} {\n	$0\n}",
      insertTextFormat: qe.Snippet,
      kind: J.Keyword
    }, {
      label: "@while",
      documentation: P.t("While loop that takes an expression and repeatedly outputs the nested styles until the statement evaluates to `false`."),
      insertText: `@while \${1:condition} {
	$0
}`,
      insertTextFormat: qe.Snippet,
      kind: J.Keyword
    }, {
      label: "@mixin",
      documentation: P.t("Defines styles that can be re-used throughout the stylesheet with `@include`."),
      insertText: `@mixin \${1:name} {
	$0
}`,
      insertTextFormat: qe.Snippet,
      kind: J.Keyword
    }, {
      label: "@include",
      documentation: P.t("Includes the styles defined by another mixin into the current rule."),
      kind: J.Keyword
    }, {
      label: "@function",
      documentation: P.t("Defines complex operations that can be re-used throughout stylesheets."),
      kind: J.Keyword
    }];
    Ht.scssModuleLoaders = [{
      label: "@use",
      documentation: P.t("Loads mixins, functions, and variables from other Sass stylesheets as 'modules', and combines CSS from multiple stylesheets together."),
      references: [{
        name: An,
        url: "https://sass-lang.com/documentation/at-rules/use"
      }],
      insertText: "@use $0;",
      insertTextFormat: qe.Snippet,
      kind: J.Keyword
    }, {
      label: "@forward",
      documentation: P.t("Loads a Sass stylesheet and makes its mixins, functions, and variables available when this stylesheet is loaded with the @use rule."),
      references: [{
        name: An,
        url: "https://sass-lang.com/documentation/at-rules/forward"
      }],
      insertText: "@forward $0;",
      insertTextFormat: qe.Snippet,
      kind: J.Keyword
    }];
    Ht.scssModuleBuiltIns = [{
      label: "sass:math",
      documentation: P.t("Provides functions that operate on numbers."),
      references: [{
        name: An,
        url: "https://sass-lang.com/documentation/modules/math"
      }]
    }, {
      label: "sass:string",
      documentation: P.t("Makes it easy to combine, search, or split apart strings."),
      references: [{
        name: An,
        url: "https://sass-lang.com/documentation/modules/string"
      }]
    }, {
      label: "sass:color",
      documentation: P.t("Generates new colors based on existing ones, making it easy to build color themes."),
      references: [{
        name: An,
        url: "https://sass-lang.com/documentation/modules/color"
      }]
    }, {
      label: "sass:list",
      documentation: P.t("Lets you access and modify values in lists."),
      references: [{
        name: An,
        url: "https://sass-lang.com/documentation/modules/list"
      }]
    }, {
      label: "sass:map",
      documentation: P.t("Makes it possible to look up the value associated with a key in a map, and much more."),
      references: [{
        name: An,
        url: "https://sass-lang.com/documentation/modules/map"
      }]
    }, {
      label: "sass:selector",
      documentation: P.t("Provides access to Sass\u2019s powerful selector engine."),
      references: [{
        name: An,
        url: "https://sass-lang.com/documentation/modules/selector"
      }]
    }, {
      label: "sass:meta",
      documentation: P.t("Exposes the details of Sass\u2019s inner workings."),
      references: [{
        name: An,
        url: "https://sass-lang.com/documentation/modules/meta"
      }]
    }];
  });
var b1,
  sy,
  ay,
  oy,
  pp,
  up,
  ly,
  ml,
  Er,
  mp = Z(() => {
    "use strict";

    Vn();
    b1 = 47, sy = 10, ay = 13, oy = 12, pp = 96, up = 46, ly = d.CustomToken, ml = ly++, Er = class extends Dt {
      scanNext(e) {
        let n = this.escapedJavaScript();
        return n !== null ? this.finishToken(e, n) : this.stream.advanceIfChars([up, up, up]) ? this.finishToken(e, ml) : super.scanNext(e);
      }
      comment() {
        return super.comment() ? !0 : !this.inURL && this.stream.advanceIfChars([b1, b1]) ? (this.stream.advanceWhileChar(e => {
          switch (e) {
            case sy:
            case ay:
            case oy:
              return !1;
            default:
              return !0;
          }
        }), !0) : !1;
      }
      escapedJavaScript() {
        return this.stream.peekChar() === pp ? (this.stream.advance(1), this.stream.advanceWhileChar(n => n !== pp), this.stream.advanceIfChar(pp) ? d.EscapedJavaScript : d.BadEscapedJavaScript) : null;
      }
    };
  });
var fl,
  g1 = Z(() => {
    "use strict";

    mp();
    Vn();
    gs();
    Je();
    jo();
    fl = class extends nn {
      constructor() {
        super(new Er());
      }
      _parseStylesheetStatement(e = !1) {
        return this.peek(d.AtKeyword) ? this._parseVariableDeclaration() || this._parsePlugin() || super._parseStylesheetAtStatement(e) : this._tryParseMixinDeclaration() || this._tryParseMixinReference() || this._parseFunction() || this._parseRuleset(!0);
      }
      _parseImport() {
        if (!this.peekKeyword("@import") && !this.peekKeyword("@import-once")) return null;
        let e = this.create(Gn);
        if (this.consumeToken(), this.accept(d.ParenthesisL)) {
          if (!this.accept(d.Ident)) return this.finish(e, g.IdentifierExpected, [d.SemiColon]);
          do if (!this.accept(d.Comma)) break; while (this.accept(d.Ident));
          if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected, [d.SemiColon]);
        }
        return !e.addChild(this._parseURILiteral()) && !e.addChild(this._parseStringLiteral()) ? this.finish(e, g.URIOrStringExpected, [d.SemiColon]) : (!this.peek(d.SemiColon) && !this.peek(d.EOF) && e.setMedialist(this._parseMediaQueryList()), this._completeParseImport(e));
      }
      _parsePlugin() {
        if (!this.peekKeyword("@plugin")) return null;
        let e = this.createNode(u.Plugin);
        return this.consumeToken(), e.addChild(this._parseStringLiteral()) ? this.accept(d.SemiColon) ? this.finish(e) : this.finish(e, g.SemiColonExpected) : this.finish(e, g.StringLiteralExpected);
      }
      _parseMediaQuery() {
        let e = super._parseMediaQuery();
        if (!e) {
          let n = this.create(cr);
          return n.addChild(this._parseVariable()) ? this.finish(n) : null;
        }
        return e;
      }
      _parseMediaDeclaration(e = !1) {
        return this._tryParseRuleset(e) || this._tryToParseDeclaration() || this._tryParseMixinDeclaration() || this._tryParseMixinReference() || this._parseDetachedRuleSetMixin() || this._parseStylesheetStatement(e);
      }
      _parseMediaFeatureName() {
        return this._parseIdent() || this._parseVariable();
      }
      _parseVariableDeclaration(e = []) {
        let n = this.create(en),
          i = this.mark();
        if (!n.setVariable(this._parseVariable(!0))) return null;
        if (this.accept(d.Colon)) {
          if (this.prevToken && (n.colonPosition = this.prevToken.offset), n.setValue(this._parseDetachedRuleSet())) n.needsSemicolon = !1;else if (!n.setValue(this._parseExpr())) return this.finish(n, g.VariableValueExpected, [], e);
          n.addChild(this._parsePrio());
        } else return this.restoreAtMark(i), null;
        return this.peek(d.SemiColon) && (n.semicolonPosition = this.token.offset), this.finish(n);
      }
      _parseDetachedRuleSet() {
        let e = this.mark();
        if (this.peekDelim("#") || this.peekDelim(".")) if (this.consumeToken(), !this.hasWhitespace() && this.accept(d.ParenthesisL)) {
          let i = this.create(Ut);
          if (i.getParameters().addChild(this._parseMixinParameter())) for (; (this.accept(d.Comma) || this.accept(d.SemiColon)) && !this.peek(d.ParenthesisR);) i.getParameters().addChild(this._parseMixinParameter()) || this.markError(i, g.IdentifierExpected, [], [d.ParenthesisR]);
          if (!this.accept(d.ParenthesisR)) return this.restoreAtMark(e), null;
        } else return this.restoreAtMark(e), null;
        if (!this.peek(d.CurlyL)) return null;
        let n = this.create(he);
        return this._parseBody(n, this._parseDetachedRuleSetBody.bind(this)), this.finish(n);
      }
      _parseDetachedRuleSetBody() {
        return this._tryParseKeyframeSelector() || this._parseRuleSetDeclaration();
      }
      _addLookupChildren(e) {
        if (!e.addChild(this._parseLookupValue())) return !1;
        let n = !1;
        for (; this.peek(d.BracketL) && (n = !0), !!e.addChild(this._parseLookupValue());) n = !1;
        return !n;
      }
      _parseLookupValue() {
        let e = this.create(z),
          n = this.mark();
        return this.accept(d.BracketL) ? (e.addChild(this._parseVariable(!1, !0)) || e.addChild(this._parsePropertyIdentifier())) && this.accept(d.BracketR) || this.accept(d.BracketR) ? e : (this.restoreAtMark(n), null) : (this.restoreAtMark(n), null);
      }
      _parseVariable(e = !1, n = !1) {
        let i = !e && this.peekDelim("$");
        if (!this.peekDelim("@") && !i && !this.peek(d.AtKeyword)) return null;
        let r = this.create(Qn),
          s = this.mark();
        for (; this.acceptDelim("@") || !e && this.acceptDelim("$");) if (this.hasWhitespace()) return this.restoreAtMark(s), null;
        return !this.accept(d.AtKeyword) && !this.accept(d.Ident) ? (this.restoreAtMark(s), null) : !n && this.peek(d.BracketL) && !this._addLookupChildren(r) ? (this.restoreAtMark(s), null) : r;
      }
      _parseTermExpression() {
        return this._parseVariable() || this._parseEscaped() || super._parseTermExpression() || this._tryParseMixinReference(!1);
      }
      _parseEscaped() {
        if (this.peek(d.EscapedJavaScript) || this.peek(d.BadEscapedJavaScript)) {
          let e = this.createNode(u.EscapedValue);
          return this.consumeToken(), this.finish(e);
        }
        if (this.peekDelim("~")) {
          let e = this.createNode(u.EscapedValue);
          return this.consumeToken(), this.accept(d.String) || this.accept(d.EscapedJavaScript) ? this.finish(e) : this.finish(e, g.TermExpected);
        }
        return null;
      }
      _parseOperator() {
        let e = this._parseGuardOperator();
        return e || super._parseOperator();
      }
      _parseGuardOperator() {
        if (this.peekDelim(">")) {
          let e = this.createNode(u.Operator);
          return this.consumeToken(), this.acceptDelim("="), e;
        } else if (this.peekDelim("=")) {
          let e = this.createNode(u.Operator);
          return this.consumeToken(), this.acceptDelim("<"), e;
        } else if (this.peekDelim("<")) {
          let e = this.createNode(u.Operator);
          return this.consumeToken(), this.acceptDelim("="), e;
        }
        return null;
      }
      _parseRuleSetDeclaration() {
        return this.peek(d.AtKeyword) ? this._parseKeyframe() || this._parseMedia(!0) || this._parseImport() || this._parseSupports(!0) || this._parseLayer() || this._parsePropertyAtRule() || this._parseContainer(!0) || this._parseDetachedRuleSetMixin() || this._parseVariableDeclaration() || this._parseRuleSetDeclarationAtStatement() : this._tryParseMixinDeclaration() || this._tryParseRuleset(!0) || this._tryParseMixinReference() || this._parseFunction() || this._parseExtend() || this._parseDeclaration();
      }
      _parseKeyframeIdent() {
        return this._parseIdent([re.Keyframe]) || this._parseVariable();
      }
      _parseKeyframeSelector() {
        return this._parseDetachedRuleSetMixin() || super._parseKeyframeSelector();
      }
      _parseSelector(e) {
        let n = this.create(Pt),
          i = !1;
        for (e && (i = n.addChild(this._parseCombinator())); n.addChild(this._parseSimpleSelector());) {
          i = !0;
          let r = this.mark();
          if (n.addChild(this._parseGuard()) && this.peek(d.CurlyL)) break;
          this.restoreAtMark(r), n.addChild(this._parseCombinator());
        }
        return i ? this.finish(n) : null;
      }
      _parseNestingSelector() {
        if (this.peekDelim("&")) {
          let e = this.createNode(u.SelectorCombinator);
          for (this.consumeToken(); !this.hasWhitespace() && (this.acceptDelim("-") || this.accept(d.Num) || this.accept(d.Dimension) || e.addChild(this._parseIdent()) || this.acceptDelim("&")););
          return this.finish(e);
        }
        return null;
      }
      _parseSelectorIdent() {
        if (!this.peekInterpolatedIdent()) return null;
        let e = this.createNode(u.SelectorInterpolation);
        return this._acceptInterpolatedIdent(e) ? this.finish(e) : null;
      }
      _parsePropertyIdentifier(e = !1) {
        let n = /^[\w-]+/;
        if (!this.peekInterpolatedIdent() && !this.peekRegExp(this.token.type, n)) return null;
        let i = this.mark(),
          r = this.create(ze);
        r.isCustomProperty = this.acceptDelim("-") && this.acceptDelim("-");
        let s = !1;
        return e ? r.isCustomProperty ? s = r.addChild(this._parseIdent()) : s = r.addChild(this._parseRegexp(n)) : r.isCustomProperty ? s = this._acceptInterpolatedIdent(r) : s = this._acceptInterpolatedIdent(r, n), s ? (!e && !this.hasWhitespace() && (this.acceptDelim("+"), this.hasWhitespace() || this.acceptIdent("_")), this.finish(r)) : (this.restoreAtMark(i), null);
      }
      peekInterpolatedIdent() {
        return this.peek(d.Ident) || this.peekDelim("@") || this.peekDelim("$") || this.peekDelim("-");
      }
      _acceptInterpolatedIdent(e, n) {
        let i = !1,
          r = () => {
            let a = this.mark();
            return this.acceptDelim("-") && (this.hasWhitespace() || this.acceptDelim("-"), this.hasWhitespace()) ? (this.restoreAtMark(a), null) : this._parseInterpolation();
          },
          s = n ? () => this.acceptRegexp(n) : () => this.accept(d.Ident);
        for (; (s() || e.addChild(this._parseInterpolation() || this.try(r))) && (i = !0, !this.hasWhitespace()););
        return i;
      }
      _parseInterpolation() {
        let e = this.mark();
        if (this.peekDelim("@") || this.peekDelim("$")) {
          let n = this.createNode(u.Interpolation);
          return this.consumeToken(), this.hasWhitespace() || !this.accept(d.CurlyL) ? (this.restoreAtMark(e), null) : n.addChild(this._parseIdent()) ? this.accept(d.CurlyR) ? this.finish(n) : this.finish(n, g.RightCurlyExpected) : this.finish(n, g.IdentifierExpected);
        }
        return null;
      }
      _tryParseMixinDeclaration() {
        let e = this.mark(),
          n = this.create(Ut);
        if (!n.setIdentifier(this._parseMixinDeclarationIdentifier()) || !this.accept(d.ParenthesisL)) return this.restoreAtMark(e), null;
        if (n.getParameters().addChild(this._parseMixinParameter())) for (; (this.accept(d.Comma) || this.accept(d.SemiColon)) && !this.peek(d.ParenthesisR);) n.getParameters().addChild(this._parseMixinParameter()) || this.markError(n, g.IdentifierExpected, [], [d.ParenthesisR]);
        return this.accept(d.ParenthesisR) ? (n.setGuard(this._parseGuard()), this.peek(d.CurlyL) ? this._parseBody(n, this._parseMixInBodyDeclaration.bind(this)) : (this.restoreAtMark(e), null)) : (this.restoreAtMark(e), null);
      }
      _parseMixInBodyDeclaration() {
        return this._parseFontFace() || this._parseRuleSetDeclaration();
      }
      _parseMixinDeclarationIdentifier() {
        let e;
        if (this.peekDelim("#") || this.peekDelim(".")) {
          if (e = this.create(ze), this.consumeToken(), this.hasWhitespace() || !e.addChild(this._parseIdent())) return null;
        } else if (this.peek(d.Hash)) e = this.create(ze), this.consumeToken();else return null;
        return e.referenceTypes = [re.Mixin], this.finish(e);
      }
      _parsePseudo() {
        if (!this.peek(d.Colon)) return null;
        let e = this.mark(),
          n = this.create(tn);
        return this.consumeToken(), this.acceptIdent("extend") ? this._completeExtends(n) : (this.restoreAtMark(e), super._parsePseudo());
      }
      _parseExtend() {
        if (!this.peekDelim("&")) return null;
        let e = this.mark(),
          n = this.create(tn);
        return this.consumeToken(), this.hasWhitespace() || !this.accept(d.Colon) || !this.acceptIdent("extend") ? (this.restoreAtMark(e), null) : this._completeExtends(n);
      }
      _completeExtends(e) {
        if (!this.accept(d.ParenthesisL)) return this.finish(e, g.LeftParenthesisExpected);
        let n = e.getSelectors();
        if (!n.addChild(this._parseSelector(!0))) return this.finish(e, g.SelectorExpected);
        for (; this.accept(d.Comma);) if (!n.addChild(this._parseSelector(!0))) return this.finish(e, g.SelectorExpected);
        return this.accept(d.ParenthesisR) ? this.finish(e) : this.finish(e, g.RightParenthesisExpected);
      }
      _parseDetachedRuleSetMixin() {
        if (!this.peek(d.AtKeyword)) return null;
        let e = this.mark(),
          n = this.create(yn);
        return n.addChild(this._parseVariable(!0)) && (this.hasWhitespace() || !this.accept(d.ParenthesisL)) ? (this.restoreAtMark(e), null) : this.accept(d.ParenthesisR) ? this.finish(n) : this.finish(n, g.RightParenthesisExpected);
      }
      _tryParseMixinReference(e = !0) {
        let n = this.mark(),
          i = this.create(yn),
          r = this._parseMixinDeclarationIdentifier();
        for (; r;) {
          this.acceptDelim(">");
          let a = this._parseMixinDeclarationIdentifier();
          if (a) i.getNamespaces().addChild(r), r = a;else break;
        }
        if (!i.setIdentifier(r)) return this.restoreAtMark(n), null;
        let s = !1;
        if (this.accept(d.ParenthesisL)) {
          if (s = !0, i.getArguments().addChild(this._parseMixinArgument())) {
            for (; (this.accept(d.Comma) || this.accept(d.SemiColon)) && !this.peek(d.ParenthesisR);) if (!i.getArguments().addChild(this._parseMixinArgument())) return this.finish(i, g.ExpressionExpected);
          }
          if (!this.accept(d.ParenthesisR)) return this.finish(i, g.RightParenthesisExpected);
          r.referenceTypes = [re.Mixin];
        } else r.referenceTypes = [re.Mixin, re.Rule];
        return this.peek(d.BracketL) ? e || this._addLookupChildren(i) : i.addChild(this._parsePrio()), !s && !this.peek(d.SemiColon) && !this.peek(d.CurlyR) && !this.peek(d.EOF) ? (this.restoreAtMark(n), null) : this.finish(i);
      }
      _parseMixinArgument() {
        let e = this.create(At),
          n = this.mark(),
          i = this._parseVariable();
        return i && (this.accept(d.Colon) ? e.setIdentifier(i) : this.restoreAtMark(n)), e.setValue(this._parseDetachedRuleSet() || this._parseExpr(!0)) ? this.finish(e) : (this.restoreAtMark(n), null);
      }
      _parseMixinParameter() {
        let e = this.create(Qt);
        if (this.peekKeyword("@rest")) {
          let i = this.create(z);
          return this.consumeToken(), this.accept(ml) ? (e.setIdentifier(this.finish(i)), this.finish(e)) : this.finish(e, g.DotExpected, [], [d.Comma, d.ParenthesisR]);
        }
        if (this.peek(ml)) {
          let i = this.create(z);
          return this.consumeToken(), e.setIdentifier(this.finish(i)), this.finish(e);
        }
        let n = !1;
        return e.setIdentifier(this._parseVariable()) && (this.accept(d.Colon), n = !0), !e.setDefaultValue(this._parseDetachedRuleSet() || this._parseExpr(!0)) && !n ? null : this.finish(e);
      }
      _parseGuard() {
        if (!this.peekIdent("when")) return null;
        let e = this.create(No);
        if (this.consumeToken(), !e.getConditions().addChild(this._parseGuardCondition())) return this.finish(e, g.ConditionExpected);
        for (; this.acceptIdent("and") || this.accept(d.Comma);) if (!e.getConditions().addChild(this._parseGuardCondition())) return this.finish(e, g.ConditionExpected);
        return this.finish(e);
      }
      _parseGuardCondition() {
        let e = this.create(Wo);
        return e.isNegated = this.acceptIdent("not"), this.accept(d.ParenthesisL) ? (e.addChild(this._parseExpr()), this.accept(d.ParenthesisR) ? this.finish(e) : this.finish(e, g.RightParenthesisExpected)) : e.isNegated ? this.finish(e, g.LeftParenthesisExpected) : null;
      }
      _parseFunction() {
        let e = this.mark(),
          n = this.create(xt);
        if (!n.setIdentifier(this._parseFunctionIdentifier())) return null;
        if (this.hasWhitespace() || !this.accept(d.ParenthesisL)) return this.restoreAtMark(e), null;
        if (n.getArguments().addChild(this._parseMixinArgument())) {
          for (; (this.accept(d.Comma) || this.accept(d.SemiColon)) && !this.peek(d.ParenthesisR);) if (!n.getArguments().addChild(this._parseMixinArgument())) return this.finish(n, g.ExpressionExpected);
        }
        return this.accept(d.ParenthesisR) ? this.finish(n) : this.finish(n, g.RightParenthesisExpected);
      }
      _parseFunctionIdentifier() {
        if (this.peekDelim("%")) {
          let e = this.create(ze);
          return e.referenceTypes = [re.Function], this.consumeToken(), this.finish(e);
        }
        return super._parseFunctionIdentifier();
      }
      _parseURLArgument() {
        let e = this.mark(),
          n = super._parseURLArgument();
        if (!n || !this.peek(d.ParenthesisR)) {
          this.restoreAtMark(e);
          let i = this.create(z);
          return i.addChild(this._parseBinaryExpr()), this.finish(i);
        }
        return n;
      }
    };
  });