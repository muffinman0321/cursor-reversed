var ul,
  u1 = Z(() => {
    "use strict";

    hp();
    Vn();
    gs();
    Je();
    p1();
    jo();
    ul = class extends nn {
      constructor() {
        super(new xr());
      }
      _parseStylesheetStatement(e = !1) {
        return this.peek(d.AtKeyword) ? this._parseWarnAndDebug() || this._parseControlStatement() || this._parseMixinDeclaration() || this._parseMixinContent() || this._parseMixinReference() || this._parseFunctionDeclaration() || this._parseForward() || this._parseUse() || this._parseRuleset(e) || super._parseStylesheetAtStatement(e) : this._parseRuleset(!0) || this._parseVariableDeclaration();
      }
      _parseImport() {
        if (!this.peekKeyword("@import")) return null;
        let e = this.create(Gn);
        if (this.consumeToken(), !e.addChild(this._parseURILiteral()) && !e.addChild(this._parseStringLiteral())) return this.finish(e, g.URIOrStringExpected);
        for (; this.accept(d.Comma);) if (!e.addChild(this._parseURILiteral()) && !e.addChild(this._parseStringLiteral())) return this.finish(e, g.URIOrStringExpected);
        return this._completeParseImport(e);
      }
      _parseVariableDeclaration(e = []) {
        if (!this.peek(ll)) return null;
        let n = this.create(en);
        if (!n.setVariable(this._parseVariable())) return null;
        if (!this.accept(d.Colon)) return this.finish(n, g.ColonExpected);
        if (this.prevToken && (n.colonPosition = this.prevToken.offset), !n.setValue(this._parseExpr())) return this.finish(n, g.VariableValueExpected, [], e);
        for (; this.peek(d.Exclamation);) if (!n.addChild(this._tryParsePrio())) {
          if (this.consumeToken(), !this.peekRegExp(d.Ident, /^(default|global)$/)) return this.finish(n, g.UnknownKeyword);
          this.consumeToken();
        }
        return this.peek(d.SemiColon) && (n.semicolonPosition = this.token.offset), this.finish(n);
      }
      _parseMediaCondition() {
        return this._parseInterpolation() || super._parseMediaCondition();
      }
      _parseMediaFeatureRangeOperator() {
        return this.accept(dl) || this.accept(cl) || super._parseMediaFeatureRangeOperator();
      }
      _parseMediaFeatureName() {
        return this._parseModuleMember() || this._parseFunction() || this._parseIdent() || this._parseVariable();
      }
      _parseKeyframeSelector() {
        return this._tryParseKeyframeSelector() || this._parseControlStatement(this._parseKeyframeSelector.bind(this)) || this._parseWarnAndDebug() || this._parseMixinReference() || this._parseFunctionDeclaration() || this._parseVariableDeclaration() || this._parseMixinContent();
      }
      _parseVariable() {
        if (!this.peek(ll)) return null;
        let e = this.create(Qn);
        return this.consumeToken(), e;
      }
      _parseModuleMember() {
        let e = this.mark(),
          n = this.create(us);
        return n.setIdentifier(this._parseIdent([re.Module])) ? this.hasWhitespace() || !this.acceptDelim(".") || this.hasWhitespace() ? (this.restoreAtMark(e), null) : n.addChild(this._parseVariable() || this._parseFunction()) ? n : this.finish(n, g.IdentifierOrVariableExpected) : null;
      }
      _parseIdent(e) {
        if (!this.peek(d.Ident) && !this.peek(Ar) && !this.peekDelim("-")) return null;
        let n = this.create(ze);
        n.referenceTypes = e, n.isCustomProperty = this.peekRegExp(d.Ident, /^--/);
        let i = !1,
          r = () => {
            let s = this.mark();
            return this.acceptDelim("-") && (this.hasWhitespace() || this.acceptDelim("-"), this.hasWhitespace()) ? (this.restoreAtMark(s), null) : this._parseInterpolation();
          };
        for (; (this.accept(d.Ident) || n.addChild(r()) || i && this.acceptRegexp(/^[\w-]/)) && (i = !0, !this.hasWhitespace()););
        return i ? this.finish(n) : null;
      }
      _parseTermExpression() {
        return this._parseModuleMember() || this._parseVariable() || this._parseNestingSelector() || super._parseTermExpression();
      }
      _parseInterpolation() {
        if (this.peek(Ar)) {
          let e = this.create(wi);
          return this.consumeToken(), !e.addChild(this._parseExpr()) && !this._parseNestingSelector() ? this.accept(d.CurlyR) ? this.finish(e) : this.finish(e, g.ExpressionExpected) : this.accept(d.CurlyR) ? this.finish(e) : this.finish(e, g.RightCurlyExpected);
        }
        return null;
      }
      _parseOperator() {
        if (this.peek(cp) || this.peek(dp) || this.peek(cl) || this.peek(dl) || this.peekDelim(">") || this.peekDelim("<") || this.peekIdent("and") || this.peekIdent("or") || this.peekDelim("%")) {
          let e = this.createNode(u.Operator);
          return this.consumeToken(), this.finish(e);
        }
        return super._parseOperator();
      }
      _parseUnaryOperator() {
        if (this.peekIdent("not")) {
          let e = this.create(z);
          return this.consumeToken(), this.finish(e);
        }
        return super._parseUnaryOperator();
      }
      _parseRuleSetDeclaration() {
        return this.peek(d.AtKeyword) ? this._parseKeyframe() || this._parseImport() || this._parseMedia(!0) || this._parseFontFace() || this._parseWarnAndDebug() || this._parseControlStatement() || this._parseFunctionDeclaration() || this._parseExtends() || this._parseMixinReference() || this._parseMixinContent() || this._parseMixinDeclaration() || this._parseRuleset(!0) || this._parseSupports(!0) || this._parseLayer() || this._parsePropertyAtRule() || this._parseContainer(!0) || this._parseRuleSetDeclarationAtStatement() : this._parseVariableDeclaration() || this._tryParseRuleset(!0) || this._parseDeclaration();
      }
      _parseDeclaration(e) {
        let n = this._tryParseCustomPropertyDeclaration(e);
        if (n) return n;
        let i = this.create(Ve);
        if (!i.setProperty(this._parseProperty())) return null;
        if (!this.accept(d.Colon)) return this.finish(i, g.ColonExpected, [d.Colon], e || [d.SemiColon]);
        this.prevToken && (i.colonPosition = this.prevToken.offset);
        let r = !1;
        if (i.setValue(this._parseExpr()) && (r = !0, i.addChild(this._parsePrio())), this.peek(d.CurlyL)) i.setNestedProperties(this._parseNestedProperties());else if (!r) return this.finish(i, g.PropertyValueExpected);
        return this.peek(d.SemiColon) && (i.semicolonPosition = this.token.offset), this.finish(i);
      }
      _parseNestedProperties() {
        let e = this.create(hs);
        return this._parseBody(e, this._parseDeclaration.bind(this));
      }
      _parseExtends() {
        if (this.peekKeyword("@extend")) {
          let e = this.create(tn);
          if (this.consumeToken(), !e.getSelectors().addChild(this._parseSimpleSelector())) return this.finish(e, g.SelectorExpected);
          for (; this.accept(d.Comma);) e.getSelectors().addChild(this._parseSimpleSelector());
          return this.accept(d.Exclamation) && !this.acceptIdent("optional") ? this.finish(e, g.UnknownKeyword) : this.finish(e);
        }
        return null;
      }
      _parseSimpleSelectorBody() {
        return this._parseSelectorPlaceholder() || super._parseSimpleSelectorBody();
      }
      _parseNestingSelector() {
        if (this.peekDelim("&")) {
          let e = this.createNode(u.SelectorCombinator);
          for (this.consumeToken(); !this.hasWhitespace() && (this.acceptDelim("-") || this.accept(d.Num) || this.accept(d.Dimension) || e.addChild(this._parseIdent()) || this.acceptDelim("&")););
          return this.finish(e);
        }
        return null;
      }
      _parseSelectorPlaceholder() {
        if (this.peekDelim("%")) {
          let e = this.createNode(u.SelectorPlaceholder);
          return this.consumeToken(), this._parseIdent(), this.finish(e);
        } else if (this.peekKeyword("@at-root")) {
          let e = this.createNode(u.SelectorPlaceholder);
          if (this.consumeToken(), this.accept(d.ParenthesisL)) {
            if (!this.acceptIdent("with") && !this.acceptIdent("without")) return this.finish(e, g.IdentifierExpected);
            if (!this.accept(d.Colon)) return this.finish(e, g.ColonExpected);
            if (!e.addChild(this._parseIdent())) return this.finish(e, g.IdentifierExpected);
            if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected, [d.CurlyR]);
          }
          return this.finish(e);
        }
        return null;
      }
      _parseElementName() {
        let e = this.mark(),
          n = super._parseElementName();
        return n && !this.hasWhitespace() && this.peek(d.ParenthesisL) ? (this.restoreAtMark(e), null) : n;
      }
      _tryParsePseudoIdentifier() {
        return this._parseInterpolation() || super._tryParsePseudoIdentifier();
      }
      _parseWarnAndDebug() {
        if (!this.peekKeyword("@debug") && !this.peekKeyword("@warn") && !this.peekKeyword("@error")) return null;
        let e = this.createNode(u.Debug);
        return this.consumeToken(), e.addChild(this._parseExpr()), this.finish(e);
      }
      _parseControlStatement(e = this._parseRuleSetDeclaration.bind(this)) {
        return this.peek(d.AtKeyword) ? this._parseIfStatement(e) || this._parseForStatement(e) || this._parseEachStatement(e) || this._parseWhileStatement(e) : null;
      }
      _parseIfStatement(e) {
        return this.peekKeyword("@if") ? this._internalParseIfStatement(e) : null;
      }
      _internalParseIfStatement(e) {
        let n = this.create(uo);
        if (this.consumeToken(), !n.setExpression(this._parseExpr(!0))) return this.finish(n, g.ExpressionExpected);
        if (this._parseBody(n, e), this.acceptKeyword("@else")) {
          if (this.peekIdent("if")) n.setElseClause(this._internalParseIfStatement(e));else if (this.peek(d.CurlyL)) {
            let i = this.create(go);
            this._parseBody(i, e), n.setElseClause(i);
          }
        }
        return this.finish(n);
      }
      _parseForStatement(e) {
        if (!this.peekKeyword("@for")) return null;
        let n = this.create(mo);
        return this.consumeToken(), n.setVariable(this._parseVariable()) ? this.acceptIdent("from") ? n.addChild(this._parseBinaryExpr()) ? !this.acceptIdent("to") && !this.acceptIdent("through") ? this.finish(n, pl.ThroughOrToExpected, [d.CurlyR]) : n.addChild(this._parseBinaryExpr()) ? this._parseBody(n, e) : this.finish(n, g.ExpressionExpected, [d.CurlyR]) : this.finish(n, g.ExpressionExpected, [d.CurlyR]) : this.finish(n, pl.FromExpected, [d.CurlyR]) : this.finish(n, g.VariableNameExpected, [d.CurlyR]);
      }
      _parseEachStatement(e) {
        if (!this.peekKeyword("@each")) return null;
        let n = this.create(fo);
        this.consumeToken();
        let i = n.getVariables();
        if (!i.addChild(this._parseVariable())) return this.finish(n, g.VariableNameExpected, [d.CurlyR]);
        for (; this.accept(d.Comma);) if (!i.addChild(this._parseVariable())) return this.finish(n, g.VariableNameExpected, [d.CurlyR]);
        return this.finish(i), this.acceptIdent("in") ? n.addChild(this._parseExpr()) ? this._parseBody(n, e) : this.finish(n, g.ExpressionExpected, [d.CurlyR]) : this.finish(n, pl.InExpected, [d.CurlyR]);
      }
      _parseWhileStatement(e) {
        if (!this.peekKeyword("@while")) return null;
        let n = this.create(bo);
        return this.consumeToken(), n.addChild(this._parseBinaryExpr()) ? this._parseBody(n, e) : this.finish(n, g.ExpressionExpected, [d.CurlyR]);
      }
      _parseFunctionBodyDeclaration() {
        return this._parseVariableDeclaration() || this._parseReturnStatement() || this._parseWarnAndDebug() || this._parseControlStatement(this._parseFunctionBodyDeclaration.bind(this));
      }
      _parseFunctionDeclaration() {
        if (!this.peekKeyword("@function")) return null;
        let e = this.create(_n);
        if (this.consumeToken(), !e.setIdentifier(this._parseIdent([re.Function]))) return this.finish(e, g.IdentifierExpected, [d.CurlyR]);
        if (!this.accept(d.ParenthesisL)) return this.finish(e, g.LeftParenthesisExpected, [d.CurlyR]);
        if (e.getParameters().addChild(this._parseParameterDeclaration())) {
          for (; this.accept(d.Comma) && !this.peek(d.ParenthesisR);) if (!e.getParameters().addChild(this._parseParameterDeclaration())) return this.finish(e, g.VariableNameExpected);
        }
        return this.accept(d.ParenthesisR) ? this._parseBody(e, this._parseFunctionBodyDeclaration.bind(this)) : this.finish(e, g.RightParenthesisExpected, [d.CurlyR]);
      }
      _parseReturnStatement() {
        if (!this.peekKeyword("@return")) return null;
        let e = this.createNode(u.ReturnStatement);
        return this.consumeToken(), e.addChild(this._parseExpr()) ? this.finish(e) : this.finish(e, g.ExpressionExpected);
      }
      _parseMixinDeclaration() {
        if (!this.peekKeyword("@mixin")) return null;
        let e = this.create(Ut);
        if (this.consumeToken(), !e.setIdentifier(this._parseIdent([re.Mixin]))) return this.finish(e, g.IdentifierExpected, [d.CurlyR]);
        if (this.accept(d.ParenthesisL)) {
          if (e.getParameters().addChild(this._parseParameterDeclaration())) {
            for (; this.accept(d.Comma) && !this.peek(d.ParenthesisR);) if (!e.getParameters().addChild(this._parseParameterDeclaration())) return this.finish(e, g.VariableNameExpected);
          }
          if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected, [d.CurlyR]);
        }
        return this._parseBody(e, this._parseRuleSetDeclaration.bind(this));
      }
      _parseParameterDeclaration() {
        let e = this.create(Qt);
        return e.setIdentifier(this._parseVariable()) ? (this.accept(ks), this.accept(d.Colon) && !e.setDefaultValue(this._parseExpr(!0)) ? this.finish(e, g.VariableValueExpected, [], [d.Comma, d.ParenthesisR]) : this.finish(e)) : null;
      }
      _parseMixinContent() {
        if (!this.peekKeyword("@content")) return null;
        let e = this.create(Io);
        if (this.consumeToken(), this.accept(d.ParenthesisL)) {
          if (e.getArguments().addChild(this._parseFunctionArgument())) {
            for (; this.accept(d.Comma) && !this.peek(d.ParenthesisR);) if (!e.getArguments().addChild(this._parseFunctionArgument())) return this.finish(e, g.ExpressionExpected);
          }
          if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected);
        }
        return this.finish(e);
      }
      _parseMixinReference() {
        if (!this.peekKeyword("@include")) return null;
        let e = this.create(yn);
        this.consumeToken();
        let n = this._parseIdent([re.Mixin]);
        if (!e.setIdentifier(n)) return this.finish(e, g.IdentifierExpected, [d.CurlyR]);
        if (!this.hasWhitespace() && this.acceptDelim(".") && !this.hasWhitespace()) {
          let i = this._parseIdent([re.Mixin]);
          if (!i) return this.finish(e, g.IdentifierExpected, [d.CurlyR]);
          let r = this.create(us);
          n.referenceTypes = [re.Module], r.setIdentifier(n), e.setIdentifier(i), e.addChild(r);
        }
        if (this.accept(d.ParenthesisL)) {
          if (e.getArguments().addChild(this._parseFunctionArgument())) {
            for (; this.accept(d.Comma) && !this.peek(d.ParenthesisR);) if (!e.getArguments().addChild(this._parseFunctionArgument())) return this.finish(e, g.ExpressionExpected);
          }
          if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected);
        }
        return (this.peekIdent("using") || this.peek(d.CurlyL)) && e.setContent(this._parseMixinContentDeclaration()), this.finish(e);
      }
      _parseMixinContentDeclaration() {
        let e = this.create(To);
        if (this.acceptIdent("using")) {
          if (!this.accept(d.ParenthesisL)) return this.finish(e, g.LeftParenthesisExpected, [d.CurlyL]);
          if (e.getParameters().addChild(this._parseParameterDeclaration())) {
            for (; this.accept(d.Comma) && !this.peek(d.ParenthesisR);) if (!e.getParameters().addChild(this._parseParameterDeclaration())) return this.finish(e, g.VariableNameExpected);
          }
          if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected, [d.CurlyL]);
        }
        return this.peek(d.CurlyL) && this._parseBody(e, this._parseMixinReferenceBodyStatement.bind(this)), this.finish(e);
      }
      _parseMixinReferenceBodyStatement() {
        return this._tryParseKeyframeSelector() || this._parseRuleSetDeclaration();
      }
      _parseIfTest() {
        let e = this.create(z);
        return this.acceptIdent("sass") ? this.hasWhitespace() || !this.accept(d.ParenthesisL) ? this.finish(e, g.LeftParenthesisExpected, [], [d.CurlyL]) : (e.addChild(this._parseExpr()), this.accept(d.ParenthesisR) ? this.finish(e) : this.finish(e, g.RightParenthesisExpected, [], [d.CurlyL])) : super._parseIfTest();
      }
      _parseFunction() {
        let e = this.mark(),
          n = this.create(xt),
          i = this.peekIdent("if");
        if (!n.setIdentifier(this._parseFunctionIdentifier())) return null;
        if (this.hasWhitespace() || !this.accept(d.ParenthesisL)) return this.restoreAtMark(e), null;
        let r,
          s = this._parseFunctionArgument.bind(this),
          a = d.Comma;
        if (!i) r = this._parseFunctionArgument();else {
          let o = this.mark();
          r = this._parseIfBranch(), r && !r.isErroneous() ? (s = this._parseIfBranch.bind(this), a = d.SemiColon) : (this.restoreAtMark(o), r = this._parseFunctionArgument());
        }
        if (n.getArguments().addChild(r)) for (; this.accept(a) && !this.peek(d.ParenthesisR);) n.getArguments().addChild(s()) || this.markError(n, g.ExpressionExpected);
        return this.accept(d.ParenthesisR) ? this.finish(n) : this.finish(n, g.RightParenthesisExpected);
      }
      _parseFunctionArgument() {
        let e = this.create(At),
          n = this.mark(),
          i = this._parseVariable();
        if (i) if (this.accept(d.Colon)) e.setIdentifier(i);else {
          if (this.accept(ks)) return e.setValue(i), this.finish(e);
          this.restoreAtMark(n);
        }
        return e.setValue(this._parseExpr(!0)) ? (this.accept(ks), e.addChild(this._parsePrio()), this.finish(e)) : e.setValue(this._tryParsePrio()) ? this.finish(e) : null;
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
      _parseOperation() {
        if (!this.peek(d.ParenthesisL)) return null;
        let e = this.create(z);
        for (this.consumeToken(); e.addChild(this._parseListElement());) this.accept(d.Comma);
        return this.accept(d.ParenthesisR) ? this.finish(e) : this.finish(e, g.RightParenthesisExpected);
      }
      _parseListElement() {
        let e = this.create(zo),
          n = this._parseBinaryExpr();
        if (!n) return null;
        if (this.accept(d.Colon)) {
          if (e.setKey(n), !e.setValue(this._parseBinaryExpr())) return this.finish(e, g.ExpressionExpected);
        } else e.setValue(n);
        return this.finish(e);
      }
      _parseUse() {
        if (!this.peekKeyword("@use")) return null;
        let e = this.create(_o);
        if (this.consumeToken(), !e.addChild(this._parseStringLiteral())) return this.finish(e, g.StringLiteralExpected);
        if (!this.peek(d.SemiColon) && !this.peek(d.EOF)) {
          if (!this.peekRegExp(d.Ident, /as|with/)) return this.finish(e, g.UnknownKeyword);
          if (this.acceptIdent("as") && !e.setIdentifier(this._parseIdent([re.Module])) && !this.acceptDelim("*")) return this.finish(e, g.IdentifierOrWildcardExpected);
          if (this.acceptIdent("with") && !e.setParameters(this._parseModuleConfig())) return this.finish(e, g.LeftParenthesisExpected, [d.ParenthesisR]);
        }
        return !this.accept(d.SemiColon) && !this.accept(d.EOF) ? this.finish(e, g.SemiColonExpected) : this.finish(e);
      }
      _parseModuleConfig() {
        let e = this.createNode(u.ModuleConfig);
        if (!this.accept(d.ParenthesisL)) return null;
        if (!e.addChild(this._parseModuleConfigDeclaration())) return this.finish(e, g.VariableNameExpected);
        for (; this.accept(d.Comma) && !this.peek(d.ParenthesisR);) if (!e.addChild(this._parseModuleConfigDeclaration())) return this.finish(e, g.VariableNameExpected);
        return this.accept(d.ParenthesisR) ? this.finish(e) : this.finish(e, g.RightParenthesisExpected);
      }
      _parseModuleConfigDeclaration() {
        let e = this.create(So);
        return e.setIdentifier(this._parseVariable()) ? !this.accept(d.Colon) || !e.setValue(this._parseExpr(!0)) ? this.finish(e, g.VariableValueExpected, [], [d.Comma, d.ParenthesisR]) : this.accept(d.Exclamation) && (this.hasWhitespace() || !this.acceptIdent("default")) ? this.finish(e, g.UnknownKeyword) : this.finish(e) : null;
      }
      _parseForward() {
        if (!this.peekKeyword("@forward")) return null;
        let e = this.create(yo);
        if (this.consumeToken(), !e.addChild(this._parseStringLiteral())) return this.finish(e, g.StringLiteralExpected);
        if (this.acceptIdent("as")) {
          let n = this._parseIdent([re.Forward]);
          if (!e.setIdentifier(n)) return this.finish(e, g.IdentifierExpected);
          if (this.hasWhitespace() || !this.acceptDelim("*")) return this.finish(e, g.WildcardExpected);
        }
        if (this.acceptIdent("with")) {
          if (!e.setParameters(this._parseModuleConfig())) return this.finish(e, g.LeftParenthesisExpected, [d.ParenthesisR]);
        } else if ((this.peekIdent("hide") || this.peekIdent("show")) && !e.addChild(this._parseForwardVisibility())) return this.finish(e, g.IdentifierOrVariableExpected);
        return !this.accept(d.SemiColon) && !this.accept(d.EOF) ? this.finish(e, g.SemiColonExpected) : this.finish(e);
      }
      _parseForwardVisibility() {
        let e = this.create(vo);
        for (e.setIdentifier(this._parseIdent()); e.addChild(this._parseVariable() || this._parseIdent());) this.accept(d.Comma);
        return e.getChildren().length > 1 ? e : null;
      }
      _parseSupportsCondition() {
        return this._parseInterpolation() || super._parseSupportsCondition();
      }
    };
  });
function m1(t) {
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