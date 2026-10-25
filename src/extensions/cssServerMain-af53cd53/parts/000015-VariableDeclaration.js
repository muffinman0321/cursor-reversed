var nn,
  gs = Z(() => {
    "use strict";

    Vn();
    Je();
    jo();
    br();
    bs();
    nn = class {
      constructor(e = new Dt()) {
        this.keyframeRegex = /^@(\-(webkit|ms|moz|o)\-)?keyframes$/i, this.scanner = e, this.token = {
          type: d.EOF,
          offset: -1,
          len: 0,
          text: ""
        }, this.prevToken = void 0;
      }
      peekIdent(e) {
        return d.Ident === this.token.type && e.length === this.token.text.length && e === this.token.text.toLowerCase();
      }
      peekKeyword(e) {
        return d.AtKeyword === this.token.type && e.length === this.token.text.length && e === this.token.text.toLowerCase();
      }
      peekDelim(e) {
        return d.Delim === this.token.type && e === this.token.text;
      }
      peek(e) {
        return e === this.token.type;
      }
      peekOne(...e) {
        return e.indexOf(this.token.type) !== -1;
      }
      peekRegExp(e, n) {
        return e !== this.token.type ? !1 : n.test(this.token.text);
      }
      hasWhitespace() {
        return !!this.prevToken && this.prevToken.offset + this.prevToken.len !== this.token.offset;
      }
      consumeToken() {
        this.prevToken = this.token, this.token = this.scanner.scan();
      }
      acceptUnicodeRange() {
        let e = this.scanner.tryScanUnicode();
        return e ? (this.prevToken = e, this.token = this.scanner.scan(), !0) : !1;
      }
      mark() {
        return {
          prev: this.prevToken,
          curr: this.token,
          pos: this.scanner.pos()
        };
      }
      restoreAtMark(e) {
        this.prevToken = e.prev, this.token = e.curr, this.scanner.goBackTo(e.pos);
      }
      try(e) {
        let n = this.mark(),
          i = e();
        return i || (this.restoreAtMark(n), null);
      }
      acceptOneKeyword(e) {
        if (d.AtKeyword === this.token.type) {
          for (let n of e) if (n.length === this.token.text.length && n === this.token.text.toLowerCase()) return this.consumeToken(), !0;
        }
        return !1;
      }
      accept(e) {
        return e === this.token.type ? (this.consumeToken(), !0) : !1;
      }
      acceptIdent(e) {
        return this.peekIdent(e) ? (this.consumeToken(), !0) : !1;
      }
      acceptKeyword(e) {
        return this.peekKeyword(e) ? (this.consumeToken(), !0) : !1;
      }
      acceptDelim(e) {
        return this.peekDelim(e) ? (this.consumeToken(), !0) : !1;
      }
      acceptRegexp(e) {
        return e.test(this.token.text) ? (this.consumeToken(), !0) : !1;
      }
      _parseRegexp(e) {
        let n = this.createNode(u.Identifier);
        do ; while (this.acceptRegexp(e));
        return this.finish(n);
      }
      acceptUnquotedString() {
        let e = this.scanner.pos();
        this.scanner.goBackTo(this.token.offset);
        let n = this.scanner.scanUnquotedString();
        return n ? (this.token = n, this.consumeToken(), !0) : (this.scanner.goBackTo(e), !1);
      }
      resync(e, n) {
        for (;;) {
          if (e && e.indexOf(this.token.type) !== -1) return this.consumeToken(), !0;
          if (n && n.indexOf(this.token.type) !== -1) return !0;
          if (this.token.type === d.EOF) return !1;
          this.token = this.scanner.scan();
        }
      }
      createNode(e) {
        return new z(this.token.offset, this.token.len, e);
      }
      create(e) {
        return new e(this.token.offset, this.token.len);
      }
      finish(e, n, i, r) {
        if (!(e instanceof st) && (n && this.markError(e, n, i, r), this.prevToken)) {
          let s = this.prevToken.offset + this.prevToken.len;
          e.length = s > e.offset ? s - e.offset : 0;
        }
        return e;
      }
      markError(e, n, i, r) {
        this.token !== this.lastErrorToken && (e.addIssue(new ur(e, n, Ke.Error, void 0, this.token.offset, this.token.len)), this.lastErrorToken = this.token), (i || r) && this.resync(i, r);
      }
      parseStylesheet(e) {
        let n = e.version,
          i = e.getText(),
          r = (s, a) => {
            if (e.version !== n) throw new Error("Underlying model has changed, AST is no longer valid");
            return i.substr(s, a);
          };
        return this.internalParse(i, this._parseStylesheet, r);
      }
      internalParse(e, n, i) {
        this.scanner.setSource(e), this.token = this.scanner.scan();
        let r = n.bind(this)();
        return r && (i ? r.textProvider = i : r.textProvider = (s, a) => e.substr(s, a)), r;
      }
      _parseStylesheet() {
        let e = this.create(co);
        for (; e.addChild(this._parseStylesheetStart()););
        let n = !1;
        do {
          let i = !1;
          do {
            i = !1;
            let r = this._parseStylesheetStatement();
            for (r && (e.addChild(r), i = !0, n = !1, !this.peek(d.EOF) && this._needsSemicolonAfter(r) && !this.accept(d.SemiColon) && this.markError(e, g.SemiColonExpected)); this.accept(d.SemiColon) || this.accept(d.CDO) || this.accept(d.CDC);) i = !0, n = !1;
          } while (i);
          if (this.peek(d.EOF)) break;
          n || (this.peek(d.AtKeyword) ? this.markError(e, g.UnknownAtRule) : this.markError(e, g.RuleOrSelectorExpected), n = !0), this.consumeToken();
        } while (!this.peek(d.EOF));
        return this.finish(e);
      }
      _parseStylesheetStart() {
        return this._parseCharset();
      }
      _parseStylesheetStatement(e = !1) {
        return this.peek(d.AtKeyword) ? this._parseStylesheetAtStatement(e) : this._parseRuleset(e);
      }
      _parseStylesheetAtStatement(e = !1) {
        return this._parseImport() || this._parseMedia(e) || this._parseScope() || this._parsePage() || this._parseFontFace() || this._parseKeyframe() || this._parseSupports(e) || this._parseLayer(e) || this._parsePropertyAtRule() || this._parseViewPort() || this._parseNamespace() || this._parseDocument() || this._parseContainer(e) || this._parseStartingStyleAtRule(e) || this._parseUnknownAtRule();
      }
      _tryParseRuleset(e) {
        let n = this.mark();
        if (this._parseSelector(e)) {
          for (; this.accept(d.Comma) && this._parseSelector(e););
          if (this.accept(d.CurlyL)) return this.restoreAtMark(n), this._parseRuleset(e);
        }
        return this.restoreAtMark(n), null;
      }
      _parseRuleset(e = !1) {
        let n = this.create(Ct),
          i = n.getSelectors();
        if (!i.addChild(this._parseSelector(e))) return null;
        for (; this.accept(d.Comma);) if (!i.addChild(this._parseSelector(e))) return this.finish(n, g.SelectorExpected);
        return this._parseBody(n, this._parseRuleSetDeclaration.bind(this));
      }
      _parseRuleSetDeclarationAtStatement() {
        return this._parseMedia(!0) || this._parseScope() || this._parseSupports(!0) || this._parseLayer(!0) || this._parseContainer(!0) || this._parseStartingStyleAtRule(!0) || this._parseUnknownAtRule();
      }
      _parseRuleSetDeclaration() {
        return this.peek(d.AtKeyword) ? this._parseRuleSetDeclarationAtStatement() : this.peek(d.Ident) ? this._tryParseRuleset(!0) || this._parseDeclaration() : this._parseRuleset(!0);
      }
      _needsSemicolonAfter(e) {
        switch (e.type) {
          case u.Keyframe:
          case u.ViewPort:
          case u.Media:
          case u.Ruleset:
          case u.Namespace:
          case u.If:
          case u.For:
          case u.Each:
          case u.While:
          case u.MixinDeclaration:
          case u.FunctionDeclaration:
          case u.MixinContentDeclaration:
          case u.Scope:
            return !1;
          case u.ExtendsReference:
          case u.MixinContentReference:
          case u.ReturnStatement:
          case u.MediaQuery:
          case u.Debug:
          case u.Import:
          case u.AtApplyRule:
          case u.CustomPropertyDeclaration:
            return !0;
          case u.VariableDeclaration:
            return e.needsSemicolon;
          case u.MixinReference:
            return !e.getContent();
          case u.Declaration:
            return !e.getNestedProperties();
        }
        return !1;
      }
      _parseDeclarations(e) {
        let n = this.create(ui);
        if (!this.accept(d.CurlyL)) return null;
        let i = e();
        for (; n.addChild(i) && !this.peek(d.CurlyR);) {
          if (this._needsSemicolonAfter(i) && !this.accept(d.SemiColon)) return this.finish(n, g.SemiColonExpected, [d.SemiColon, d.CurlyR]);
          for (i && this.prevToken && this.prevToken.type === d.SemiColon && (i.semicolonPosition = this.prevToken.offset); this.accept(d.SemiColon););
          i = e();
        }
        return this.accept(d.CurlyR) ? this.finish(n) : this.finish(n, g.RightCurlyExpected, [d.CurlyR, d.SemiColon]);
      }
      _parseBody(e, n) {
        return e.setDeclarations(this._parseDeclarations(n)) ? this.finish(e) : this.finish(e, g.LeftCurlyExpected, [d.CurlyR, d.SemiColon]);
      }
      _parseSelector(e) {
        let n = this.create(Pt),
          i = !1;
        for (e && (i = n.addChild(this._parseCombinator())); n.addChild(this._parseSimpleSelector());) i = !0, n.addChild(this._parseCombinator());
        return i ? this.finish(n) : null;
      }
      _parseDeclaration(e, n = !1) {
        let i = this._tryParseCustomPropertyDeclaration(e, n);
        if (i) return i;
        let r = this.create(Ve);
        return r.setProperty(this._parseProperty()) ? this.accept(d.Colon) ? (this.prevToken && (r.colonPosition = this.prevToken.offset), r.setValue(this._parseExpr()) ? (r.addChild(this._parsePrio()), this.peek(d.SemiColon) && (r.semicolonPosition = this.token.offset), this.finish(r)) : this.finish(r, g.PropertyValueExpected)) : this.finish(r, g.ColonExpected, [d.Colon], e || [d.SemiColon]) : null;
      }
      _tryParseCustomPropertyDeclaration(e, n = !1) {
        if (!this.peekRegExp(d.Ident, /^--/)) return null;
        let i = this.create(po);
        if (!i.setProperty(this._parseProperty())) return null;
        if (!this.accept(d.Colon)) return n ? this.finish(i) : this.finish(i, g.ColonExpected, [d.Colon]);
        this.prevToken && (i.colonPosition = this.prevToken.offset);
        let r = this.mark();
        if (this.peek(d.CurlyL)) {
          let a = this.create(ho),
            o = this._parseDeclarations(this._parseRuleSetDeclaration.bind(this));
          if (a.setDeclarations(o) && !o.isErroneous(!0) && (a.addChild(this._parsePrio()), this.peek(d.SemiColon))) return this.finish(a), i.setPropertySet(a), i.semicolonPosition = this.token.offset, this.finish(i);
          this.restoreAtMark(r);
        }
        let s = this._parseExpr();
        return s && !s.isErroneous(!0) && (this._parsePrio(), this.peekOne(...(e || []), d.SemiColon, d.EOF)) ? (i.setValue(s), this.peek(d.SemiColon) && (i.semicolonPosition = this.token.offset), this.finish(i)) : (this.restoreAtMark(r), i.addChild(this._parseCustomPropertyValue(e)), i.addChild(this._parsePrio()), dt(i.colonPosition) && this.token.offset === i.colonPosition + 1 ? this.finish(i, g.PropertyValueExpected) : this.finish(i));
      }
      _parseCustomPropertyValue(e = [d.CurlyR]) {
        let n = this.create(z),
          i = () => s === 0 && a === 0 && o === 0,
          r = () => e.indexOf(this.token.type) !== -1,
          s = 0,
          a = 0,
          o = 0;
        e: for (;;) {
          switch (this.token.type) {
            case d.SemiColon:
              if (i()) break e;
              break;
            case d.Exclamation:
              if (i()) break e;
              break;
            case d.CurlyL:
              s++;
              break;
            case d.CurlyR:
              if (s--, s < 0) {
                if (r() && a === 0 && o === 0) break e;
                return this.finish(n, g.LeftCurlyExpected);
              }
              break;
            case d.ParenthesisL:
              a++;
              break;
            case d.ParenthesisR:
              if (a--, a < 0) {
                if (r() && o === 0 && s === 0) break e;
                return this.finish(n, g.LeftParenthesisExpected);
              }
              break;
            case d.BracketL:
              o++;
              break;
            case d.BracketR:
              if (o--, o < 0) return this.finish(n, g.LeftSquareBracketExpected);
              break;
            case d.BadString:
              break e;
            case d.EOF:
              let l = g.RightCurlyExpected;
              return o > 0 ? l = g.RightSquareBracketExpected : a > 0 && (l = g.RightParenthesisExpected), this.finish(n, l);
          }
          this.consumeToken();
        }
        return this.finish(n);
      }
      _tryToParseDeclaration(e) {
        let n = this.mark();
        return this._parseProperty() && this.accept(d.Colon) ? (this.restoreAtMark(n), this._parseDeclaration(e)) : (this.restoreAtMark(n), null);
      }
      _parseProperty() {
        let e = this.create(Hn),
          n = this.mark();
        return (this.acceptDelim("*") || this.acceptDelim("_")) && this.hasWhitespace() ? (this.restoreAtMark(n), null) : e.setIdentifier(this._parsePropertyIdentifier()) ? this.finish(e) : null;
      }
      _parsePropertyIdentifier() {
        return this._parseIdent();
      }
      _parseCharset() {
        if (!this.peek(d.Charset)) return null;
        let e = this.create(z);
        return this.consumeToken(), this.accept(d.String) ? this.accept(d.SemiColon) ? this.finish(e) : this.finish(e, g.SemiColonExpected) : this.finish(e, g.IdentifierExpected);
      }
      _parseImport() {
        if (!this.peekKeyword("@import")) return null;
        let e = this.create(Gn);
        return this.consumeToken(), !e.addChild(this._parseURILiteral()) && !e.addChild(this._parseStringLiteral()) ? this.finish(e, g.URIOrStringExpected) : this._completeParseImport(e);
      }
      _completeParseImport(e) {
        if (this.acceptIdent("layer") && this.accept(d.ParenthesisL)) {
          if (!e.addChild(this._parseLayerName())) return this.finish(e, g.IdentifierExpected, [d.SemiColon]);
          if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected, [d.ParenthesisR], []);
        }
        return this.acceptIdent("supports") && this.accept(d.ParenthesisL) && (e.addChild(this._tryToParseDeclaration() || this._parseSupportsCondition()), !this.accept(d.ParenthesisR)) ? this.finish(e, g.RightParenthesisExpected, [d.ParenthesisR], []) : (!this.peek(d.SemiColon) && !this.peek(d.EOF) && e.setMedialist(this._parseMediaQueryList()), this.finish(e));
      }
      _parseNamespace() {
        if (!this.peekKeyword("@namespace")) return null;
        let e = this.create(Fo);
        return this.consumeToken(), !e.addChild(this._parseURILiteral()) && (e.addChild(this._parseIdent()), !e.addChild(this._parseURILiteral()) && !e.addChild(this._parseStringLiteral())) ? this.finish(e, g.URIExpected, [d.SemiColon]) : this.accept(d.SemiColon) ? this.finish(e) : this.finish(e, g.SemiColonExpected);
      }
      _parseFontFace() {
        if (!this.peekKeyword("@font-face")) return null;
        let e = this.create(or);
        return this.consumeToken(), this._parseBody(e, this._parseRuleSetDeclaration.bind(this));
      }
      _parseViewPort() {
        if (!this.peekKeyword("@-ms-viewport") && !this.peekKeyword("@-o-viewport") && !this.peekKeyword("@viewport")) return null;
        let e = this.create(wo);
        return this.consumeToken(), this._parseBody(e, this._parseRuleSetDeclaration.bind(this));
      }
      _parseKeyframe() {
        if (!this.peekRegExp(d.AtKeyword, this.keyframeRegex)) return null;
        let e = this.create(lr),
          n = this.create(z);
        return this.consumeToken(), e.setKeyword(this.finish(n)), n.matches("@-ms-keyframes") && this.markError(n, g.UnknownKeyword), e.setIdentifier(this._parseKeyframeIdent()) ? this._parseBody(e, this._parseKeyframeSelector.bind(this)) : this.finish(e, g.IdentifierExpected, [d.CurlyR]);
      }
      _parseKeyframeIdent() {
        return this._parseIdent([re.Keyframe]);
      }
      _parseKeyframeSelector() {
        let e = this.create(ps),
          n = !1;
        if (e.addChild(this._parseIdent()) && (n = !0), this.accept(d.Percentage) && (n = !0), !n) return null;
        for (; this.accept(d.Comma);) if (n = !1, e.addChild(this._parseIdent()) && (n = !0), this.accept(d.Percentage) && (n = !0), !n) return this.finish(e, g.PercentageExpected);
        return this._parseBody(e, this._parseRuleSetDeclaration.bind(this));
      }
      _tryParseKeyframeSelector() {
        let e = this.create(ps),
          n = this.mark(),
          i = !1;
        if (e.addChild(this._parseIdent()) && (i = !0), this.accept(d.Percentage) && (i = !0), !i) return null;
        for (; this.accept(d.Comma);) if (i = !1, e.addChild(this._parseIdent()) && (i = !0), this.accept(d.Percentage) && (i = !0), !i) return this.restoreAtMark(n), null;
        return this.peek(d.CurlyL) ? this._parseBody(e, this._parseRuleSetDeclaration.bind(this)) : (this.restoreAtMark(n), null);
      }
      _parsePropertyAtRule() {
        if (!this.peekKeyword("@property")) return null;
        let e = this.create(xo);
        return this.consumeToken(), !this.peekRegExp(d.Ident, /^--/) || !e.setName(this._parseIdent([re.Property])) ? this.finish(e, g.IdentifierExpected) : this._parseBody(e, this._parseDeclaration.bind(this));
      }
      _parseStartingStyleAtRule(e = !1) {
        if (!this.peekKeyword("@starting-style")) return null;
        let n = this.create(Ao);
        return this.consumeToken(), this._parseBody(n, this._parseStartingStyleDeclaration.bind(this, e));
      }
      _parseStartingStyleDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseLayer(e = !1) {
        if (!this.peekKeyword("@layer")) return null;
        let n = this.create(Co);
        this.consumeToken();
        let i = this._parseLayerNameList();
        return i && n.setNames(i), (!i || i.getChildren().length === 1) && this.peek(d.CurlyL) ? this._parseBody(n, this._parseLayerDeclaration.bind(this, e)) : this.accept(d.SemiColon) ? this.finish(n) : this.finish(n, g.SemiColonExpected);
      }
      _parseLayerDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseLayerNameList() {
        let e = this.createNode(u.LayerNameList);
        if (!e.addChild(this._parseLayerName())) return null;
        for (; this.accept(d.Comma);) if (!e.addChild(this._parseLayerName())) return this.finish(e, g.IdentifierExpected);
        return this.finish(e);
      }
      _parseLayerName() {
        let e = this.createNode(u.LayerName);
        if (!e.addChild(this._parseIdent())) return null;
        for (; !this.hasWhitespace() && this.acceptDelim(".");) if (this.hasWhitespace() || !e.addChild(this._parseIdent())) return this.finish(e, g.IdentifierExpected);
        return this.finish(e);
      }
      _parseSupports(e = !1) {
        if (!this.peekKeyword("@supports")) return null;
        let n = this.create(mi);
        return this.consumeToken(), n.addChild(this._parseSupportsCondition()), this._parseBody(n, this._parseSupportsDeclaration.bind(this, e));
      }
      _parseSupportsDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseSupportsCondition() {
        let e = this.create(Sn);
        if (this.acceptIdent("not")) e.addChild(this._parseSupportsConditionInParens());else if (e.addChild(this._parseSupportsConditionInParens()), this.peekRegExp(d.Ident, /^(and|or)$/i)) {
          let n = this.token.text.toLowerCase();
          for (; this.acceptIdent(n);) e.addChild(this._parseSupportsConditionInParens());
        }
        return this.finish(e);
      }
      _parseSupportsConditionInParens() {
        let e = this.create(Sn);
        if (this.accept(d.ParenthesisL)) return this.prevToken && (e.lParent = this.prevToken.offset), !e.addChild(this._tryToParseDeclaration([d.ParenthesisR])) && !this._parseSupportsCondition() ? this.finish(e, g.ConditionExpected) : this.accept(d.ParenthesisR) ? (this.prevToken && (e.rParent = this.prevToken.offset), this.finish(e)) : this.finish(e, g.RightParenthesisExpected, [d.ParenthesisR], []);
        if (this.peek(d.Ident)) {
          let n = this.mark();
          if (this.consumeToken(), !this.hasWhitespace() && this.accept(d.ParenthesisL)) {
            let i = 1;
            for (; this.token.type !== d.EOF && i !== 0;) this.token.type === d.ParenthesisL ? i++ : this.token.type === d.ParenthesisR && i--, this.consumeToken();
            return this.finish(e);
          } else this.restoreAtMark(n);
        }
        return this.finish(e, g.LeftParenthesisExpected, [], [d.ParenthesisL]);
      }
      _parseMediaDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseMedia(e = !1) {
        if (!this.peekKeyword("@media")) return null;
        let n = this.create(Kn);
        return this.consumeToken(), n.addChild(this._parseMediaQueryList()) ? this._parseBody(n, this._parseMediaDeclaration.bind(this, e)) : this.finish(n, g.MediaQueryExpected);
      }
      _parseMediaQueryList() {
        let e = this.create(Xn);
        if (!e.addChild(this._parseMediaQuery())) return this.finish(e, g.MediaQueryExpected);
        for (; this.accept(d.Comma);) if (!e.addChild(this._parseMediaQuery())) return this.finish(e, g.MediaQueryExpected);
        return this.finish(e);
      }
      _parseMediaQuery() {
        let e = this.create(cr),
          n = this.mark();
        if (this.acceptIdent("not"), this.peek(d.ParenthesisL)) this.restoreAtMark(n), e.addChild(this._parseMediaCondition());else {
          if (this.acceptIdent("only"), !e.addChild(this._parseIdent())) return null;
          this.acceptIdent("and") && e.addChild(this._parseMediaCondition());
        }
        return this.finish(e);
      }
      _parseRatio() {
        let e = this.mark(),
          n = this.create(Oo);
        return this._parseNumeric() ? this.acceptDelim("/") ? this._parseNumeric() ? this.finish(n) : this.finish(n, g.NumberExpected) : (this.restoreAtMark(e), null) : null;
      }
      _parseBooleanExpression(e) {
        let n = this.create(z);
        if (this.acceptIdent("not")) {
          if (!n.addChild(this._parseBooleanExpressionGroup(e))) return null;
        } else {
          if (!n.addChild(this._parseBooleanExpressionGroup(e))) return null;
          if (this.peekIdent("and")) {
            for (; this.acceptIdent("and");) if (!n.addChild(this._parseBooleanExpressionGroup(e))) return null;
          } else if (this.peekIdent("or")) {
            for (; this.acceptIdent("or");) if (!n.addChild(this._parseBooleanExpressionGroup(e))) return null;
          }
        }
        return this.finish(n);
      }
      _parseBooleanExpressionGroup(e) {
        let n = this.create(z),
          i = this.mark();
        if (this.accept(d.ParenthesisL)) {
          if (n.addChild(this._parseBooleanExpression(e))) return this.accept(d.ParenthesisR) ? this.finish(n) : this.finish(n, g.RightParenthesisExpected, [], [d.CurlyL]);
          this.restoreAtMark(i);
        }
        return n.addChild(e()) ? this.finish(n) : null;
      }
      _parseMediaCondition() {
        let e = this.create(fi);
        this.acceptIdent("not");
        let n = !0;
        for (; n;) {
          if (!this.accept(d.ParenthesisL)) return this.finish(e, g.LeftParenthesisExpected, [], [d.CurlyL]);
          if (this.peek(d.ParenthesisL) || this.peekIdent("not") ? e.addChild(this._parseMediaCondition()) : e.addChild(this._parseMediaFeature()), !this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected, [], [d.CurlyL]);
          n = this.acceptIdent("and") || this.acceptIdent("or");
        }
        return this.finish(e);
      }
      _parseMediaFeature() {
        let e = [d.ParenthesisR],
          n = this.create(dr);
        if (n.addChild(this._parseMediaFeatureName())) {
          if (this.accept(d.Colon)) {
            if (!n.addChild(this._parseMediaFeatureValue())) return this.finish(n, g.TermExpected, [], e);
          } else if (this._parseMediaFeatureRangeOperator()) {
            if (!n.addChild(this._parseMediaFeatureValue())) return this.finish(n, g.TermExpected, [], e);
            if (this._parseMediaFeatureRangeOperator() && !n.addChild(this._parseMediaFeatureValue())) return this.finish(n, g.TermExpected, [], e);
          }
        } else if (n.addChild(this._parseMediaFeatureValue())) {
          if (!this._parseMediaFeatureRangeOperator()) return this.finish(n, g.OperatorExpected, [], e);
          if (!n.addChild(this._parseMediaFeatureName())) return this.finish(n, g.IdentifierExpected, [], e);
          if (this._parseMediaFeatureRangeOperator() && !n.addChild(this._parseMediaFeatureValue())) return this.finish(n, g.TermExpected, [], e);
        } else return this.finish(n, g.IdentifierExpected, [], e);
        return this.finish(n);
      }
      _parseMediaFeatureRangeOperator() {
        return this.acceptDelim("<") || this.acceptDelim(">") ? (this.hasWhitespace() || this.acceptDelim("="), !0) : !!this.acceptDelim("=");
      }
      _parseMediaFeatureName() {
        return this._parseIdent();
      }
      _parseMediaFeatureValue() {
        return this._parseRatio() || this._parseTermExpression();
      }
      _parseScope() {
        if (!this.peekKeyword("@scope")) return null;
        let e = this.create(Jn);
        return this.consumeToken(), e.addChild(this._parseScopeLimits()), this._parseBody(e, this._parseScopeDeclaration.bind(this));
      }
      _parseScopeDeclaration() {
        return this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0);
      }
      _parseScopeLimits() {
        let e = this.create(Yn);
        if (this.accept(d.ParenthesisL)) {
          if (!e.setScopeStart(this._parseScopeSelectorList())) return this.finish(e, g.SelectorExpected, [], [d.ParenthesisR]);
          if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected, [], [d.CurlyL]);
        }
        if (this.acceptIdent("to")) {
          if (!this.accept(d.ParenthesisL)) return this.finish(e, g.LeftParenthesisExpected, [], [d.CurlyL]);
          if (!e.setScopeEnd(this._parseScopeSelectorList())) return this.finish(e, g.SelectorExpected, [], [d.ParenthesisR]);
          if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected, [], [d.CurlyL]);
        }
        return this.finish(e);
      }
      _parseScopeSelectorList() {
        let e = this.createNode(u.SelectorList);
        if (!e.addChild(this._parseSelector(!0))) return null;
        for (; this.accept(d.Comma) && e.addChild(this._parseSelector(!0)););
        return this.finish(e);
      }
      _parseMedium() {
        let e = this.create(z);
        return e.addChild(this._parseIdent()) ? this.finish(e) : null;
      }
      _parsePageDeclaration() {
        return this._parsePageMarginBox() || this._parseRuleSetDeclaration();
      }
      _parsePage() {
        if (!this.peekKeyword("@page")) return null;
        let e = this.create(Mo);
        if (this.consumeToken(), e.addChild(this._parsePageSelector())) {
          for (; this.accept(d.Comma);) if (!e.addChild(this._parsePageSelector())) return this.finish(e, g.IdentifierExpected);
        }
        return this._parseBody(e, this._parsePageDeclaration.bind(this));
      }
      _parsePageMarginBox() {
        if (!this.peek(d.AtKeyword)) return null;
        let e = this.create(Ro);
        return this.acceptOneKeyword(Ug) || this.markError(e, g.UnknownAtRule, [], [d.CurlyL]), this._parseBody(e, this._parseRuleSetDeclaration.bind(this));
      }
      _parsePageSelector() {
        if (!this.peek(d.Ident) && !this.peek(d.Colon)) return null;
        let e = this.create(z);
        return e.addChild(this._parseIdent()), this.accept(d.Colon) && !e.addChild(this._parseIdent()) ? this.finish(e, g.IdentifierExpected) : this.finish(e);
      }
      _parseDocument() {
        if (!this.peekKeyword("@-moz-document")) return null;
        let e = this.create(Eo);
        return this.consumeToken(), this.resync([], [d.CurlyL]), this._parseBody(e, this._parseStylesheetStatement.bind(this));
      }
      _parseContainerDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseContainer(e = !1) {
        if (!this.peekKeyword("@container")) return null;
        let n = this.create(ko);
        if (this.consumeToken(), n.addChild(this._parseIdent()), n.addChild(this._parseContainerQuery())) for (; this.accept(d.Comma) && !this.peek(d.CurlyL);) n.addChild(this._parseIdent()), n.addChild(this._parseContainerQuery());
        return this._parseBody(n, this._parseContainerDeclaration.bind(this, e));
      }
      _parseContainerQuery() {
        let e = this.create(z);
        if (this.acceptIdent("not")) e.addChild(this._parseContainerQueryInParens());else if (e.addChild(this._parseContainerQueryInParens(!0)), this.peekIdent("and")) for (; this.acceptIdent("and");) e.addChild(this._parseContainerQueryInParens());else if (this.peekIdent("or")) for (; this.acceptIdent("or");) e.addChild(this._parseContainerQueryInParens());
        return this.finish(e);
      }
      _parseContainerQueryInParens(e = !1) {
        let n = this.create(z);
        if (this.accept(d.ParenthesisL)) {
          if (this.peekIdent("not") || this.peek(d.ParenthesisL) ? n.addChild(this._parseContainerQuery()) : n.addChild(this._parseMediaFeature()), !this.accept(d.ParenthesisR)) return this.finish(n, g.RightParenthesisExpected, [], [d.CurlyL]);
        } else if (this.acceptIdent("style")) {
          if (this.hasWhitespace() || !this.accept(d.ParenthesisL)) return this.finish(n, g.LeftParenthesisExpected, [], [d.CurlyL]);
          if (n.addChild(this._parseStyleQuery()), !this.accept(d.ParenthesisR)) return this.finish(n, g.RightParenthesisExpected, [], [d.CurlyL]);
        } else return e ? null : this.finish(n, g.LeftParenthesisExpected, [], [d.CurlyL]);
        return this.finish(n);
      }
      _parseStyleQuery() {
        let e = this.create(z);
        if (this.acceptIdent("not")) e.addChild(this._parseStyleInParens());else if (this.peek(d.ParenthesisL)) {
          if (e.addChild(this._parseStyleInParens()), this.peekIdent("and")) for (; this.acceptIdent("and");) e.addChild(this._parseStyleInParens());else if (this.peekIdent("or")) for (; this.acceptIdent("or");) e.addChild(this._parseStyleInParens());
        } else e.addChild(this._parseDeclaration([d.ParenthesisR], !0));
        return this.finish(e);
      }
      _parseStyleInParens() {
        let e = this.create(z);
        if (this.accept(d.ParenthesisL)) {
          if (e.addChild(this._parseStyleQuery()), !this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected, [], [d.CurlyL]);
        } else return this.finish(e, g.LeftParenthesisExpected, [], [d.CurlyL]);
        return this.finish(e);
      }
      _parseUnknownAtRule() {
        if (!this.peek(d.AtKeyword)) return null;
        let e = this.create(pr);
        e.addChild(this._parseUnknownAtRuleName());
        let n = () => r === 0 && s === 0 && a === 0,
          i = 0,
          r = 0,
          s = 0,
          a = 0;
        e: for (;;) {
          switch (this.token.type) {
            case d.SemiColon:
              if (n()) break e;
              break;
            case d.EOF:
              return r > 0 ? this.finish(e, g.RightCurlyExpected) : a > 0 ? this.finish(e, g.RightSquareBracketExpected) : s > 0 ? this.finish(e, g.RightParenthesisExpected) : this.finish(e);
            case d.CurlyL:
              i++, r++;
              break;
            case d.CurlyR:
              if (r--, i > 0 && r === 0) {
                if (this.consumeToken(), a > 0) return this.finish(e, g.RightSquareBracketExpected);
                if (s > 0) return this.finish(e, g.RightParenthesisExpected);
                break e;
              }
              if (r < 0) {
                if (s === 0 && a === 0) break e;
                return this.finish(e, g.LeftCurlyExpected);
              }
              break;
            case d.ParenthesisL:
              s++;
              break;
            case d.ParenthesisR:
              if (s--, s < 0) return this.finish(e, g.LeftParenthesisExpected);
              break;
            case d.BracketL:
              a++;
              break;
            case d.BracketR:
              if (a--, a < 0) return this.finish(e, g.LeftSquareBracketExpected);
              break;
          }
          this.consumeToken();
        }
        return e;
      }
      _parseUnknownAtRuleName() {
        let e = this.create(z);
        return this.accept(d.AtKeyword) ? this.finish(e) : e;
      }
      _parseOperator() {
        if (this.peekDelim("/") || this.peekDelim("*") || this.peekDelim("+") || this.peekDelim("-") || this.peek(d.Dashmatch) || this.peek(d.Includes) || this.peek(d.SubstringOperator) || this.peek(d.PrefixOperator) || this.peek(d.SuffixOperator) || this.peekDelim("=")) {
          let e = this.createNode(u.Operator);
          return this.consumeToken(), this.finish(e);
        } else return null;
      }
      _parseUnaryOperator() {
        if (!this.peekDelim("+") && !this.peekDelim("-")) return null;
        let e = this.create(z);
        return this.consumeToken(), this.finish(e);
      }
      _parseCombinator() {
        if (this.peekDelim(">")) {
          let e = this.create(z);
          this.consumeToken();
          let n = this.mark();
          if (!this.hasWhitespace() && this.acceptDelim(">")) {
            if (!this.hasWhitespace() && this.acceptDelim(">")) return e.type = u.SelectorCombinatorShadowPiercingDescendant, this.finish(e);
            this.restoreAtMark(n);
          }
          return e.type = u.SelectorCombinatorParent, this.finish(e);
        } else if (this.peekDelim("+")) {
          let e = this.create(z);
          return this.consumeToken(), e.type = u.SelectorCombinatorSibling, this.finish(e);
        } else if (this.peekDelim("~")) {
          let e = this.create(z);
          return this.consumeToken(), e.type = u.SelectorCombinatorAllSiblings, this.finish(e);
        } else if (this.peekDelim("/")) {
          let e = this.create(z);
          this.consumeToken();
          let n = this.mark();
          if (!this.hasWhitespace() && this.acceptIdent("deep") && !this.hasWhitespace() && this.acceptDelim("/")) return e.type = u.SelectorCombinatorShadowPiercingDescendant, this.finish(e);
          this.restoreAtMark(n);
        }
        return null;
      }
      _parseSimpleSelector() {
        let e = this.create(Ot),
          n = 0;
        for (e.addChild(this._parseElementName() || this._parseNestingSelector()) && n++; (n === 0 || !this.hasWhitespace()) && e.addChild(this._parseSimpleSelectorBody());) n++;
        return n > 0 ? this.finish(e) : null;
      }
      _parseNestingSelector() {
        if (this.peekDelim("&")) {
          let e = this.createNode(u.SelectorCombinator);
          return this.consumeToken(), this.finish(e);
        }
        return null;
      }
      _parseSimpleSelectorBody() {
        return this._parsePseudo() || this._parseHash() || this._parseClass() || this._parseAttrib();
      }
      _parseSelectorIdent() {
        return this._parseIdent();
      }
      _parseHash() {
        if (!this.peek(d.Hash) && !this.peekDelim("#")) return null;
        let e = this.createNode(u.IdentifierSelector);
        if (this.acceptDelim("#")) {
          if (this.hasWhitespace() || !e.addChild(this._parseSelectorIdent())) return this.finish(e, g.IdentifierExpected);
        } else this.consumeToken();
        return this.finish(e);
      }
      _parseClass() {
        if (!this.peekDelim(".")) return null;
        let e = this.createNode(u.ClassSelector);
        return this.consumeToken(), this.hasWhitespace() || !e.addChild(this._parseSelectorIdent()) ? this.finish(e, g.IdentifierExpected) : this.finish(e);
      }
      _parseElementName() {
        let e = this.mark(),
          n = this.createNode(u.ElementNameSelector);
        return n.addChild(this._parseNamespacePrefix()), !n.addChild(this._parseSelectorIdent()) && !this.acceptDelim("*") ? (this.restoreAtMark(e), null) : this.finish(n);
      }
      _parseNamespacePrefix() {
        let e = this.mark(),
          n = this.createNode(u.NamespacePrefix);
        return !n.addChild(this._parseIdent()) && this.acceptDelim("*"), this.acceptDelim("|") ? this.finish(n) : (this.restoreAtMark(e), null);
      }
      _parseAttrib() {
        if (!this.peek(d.BracketL)) return null;
        let e = this.create(Po);
        return this.consumeToken(), e.setNamespacePrefix(this._parseNamespacePrefix()), e.setIdentifier(this._parseIdent()) ? (e.setOperator(this._parseOperator()) && (e.setValue(this._parseBinaryExpr()), this.acceptIdent("i"), this.acceptIdent("s")), this.accept(d.BracketR) ? this.finish(e) : this.finish(e, g.RightSquareBracketExpected)) : this.finish(e, g.IdentifierExpected);
      }
      _parsePseudo() {
        let e = this._tryParsePseudoIdentifier();
        if (e) {
          if (!this.hasWhitespace() && this.accept(d.ParenthesisL)) {
            let n = () => {
              let r = this.createNode(u.SelectorList);
              if (!r.addChild(this._parseSelector(!0))) return null;
              for (; this.accept(d.Comma) && r.addChild(this._parseSelector(!0)););
              return this.peek(d.ParenthesisR) ? this.finish(r) : null;
            };
            if (!e.addChild(this.try(n))) {
              for (; !this.peekIdent("of") && (e.addChild(this._parseTerm()) || e.addChild(this._parseOperator())););
              if (this.acceptIdent("of") && !e.addChild(this.try(n))) return this.finish(e, g.SelectorExpected);
            }
            if (!this.accept(d.ParenthesisR)) return this.finish(e, g.RightParenthesisExpected);
          }
          return this.finish(e);
        }
        return null;
      }
      _tryParsePseudoIdentifier() {
        if (!this.peek(d.Colon)) return null;
        let e = this.mark(),
          n = this.createNode(u.PseudoSelector);
        return this.consumeToken(), this.hasWhitespace() ? (this.restoreAtMark(e), null) : (this.accept(d.Colon), this.hasWhitespace() || !n.addChild(this._parseIdent()) ? this.finish(n, g.IdentifierExpected) : this.finish(n));
      }
      _tryParsePrio() {
        let e = this.mark(),
          n = this._parsePrio();
        return n || (this.restoreAtMark(e), null);
      }
      _parsePrio() {
        if (!this.peek(d.Exclamation)) return null;
        let e = this.createNode(u.Prio);
        return this.accept(d.Exclamation) && this.acceptIdent("important") ? this.finish(e) : null;
      }
      _parseExpr(e = !1) {
        let n = this.create(hr);
        if (!n.addChild(this._parseBinaryExpr())) return null;
        for (;;) {
          if (this.peek(d.Comma)) {
            if (e) return this.finish(n);
            this.consumeToken();
          }
          if (!n.addChild(this._parseBinaryExpr())) break;
        }
        return this.finish(n);
      }
      _parseUnicodeRange() {
        if (!this.peekIdent("u")) return null;
        let e = this.create(lo);
        return this.acceptUnicodeRange() ? this.finish(e) : null;
      }
      _parseNamedLine() {
        if (!this.peek(d.BracketL)) return null;
        let e = this.createNode(u.GridLine);
        for (this.consumeToken(); e.addChild(this._parseIdent()););
        return this.accept(d.BracketR) ? this.finish(e) : this.finish(e, g.RightSquareBracketExpected);
      }
      _parseBinaryExpr(e, n) {
        let i = this.create(Zn);
        if (!i.setLeft(e || this._parseTerm())) return null;
        if (!i.setOperator(n || this._parseOperator())) return this.finish(i);
        if (!i.setRight(this._parseTerm())) return this.finish(i, g.TermExpected);
        i = this.finish(i);
        let r = this._parseOperator();
        return r && (i = this._parseBinaryExpr(i, r)), this.finish(i);
      }
      _parseTerm() {
        let e = this.create(Do);
        return e.setOperator(this._parseUnaryOperator()), e.setExpression(this._parseTermExpression()) ? this.finish(e) : null;
      }
      _parseTermExpression() {
        return this._parseURILiteral() || this._parseUnicodeRange() || this._parseFunction() || this._parseIdent() || this._parseStringLiteral() || this._parseNumeric() || this._parseHexColor() || this._parseOperation() || this._parseNamedLine();
      }
      _parseOperation() {
        if (!this.peek(d.ParenthesisL)) return null;
        let e = this.create(z);
        return this.consumeToken(), e.addChild(this._parseExpr()), this.accept(d.ParenthesisR) ? this.finish(e) : this.finish(e, g.RightParenthesisExpected);
      }
      _parseNumeric() {
        if (this.peek(d.Num) || this.peek(d.Percentage) || this.peek(d.Resolution) || this.peek(d.Length) || this.peek(d.EMS) || this.peek(d.EXS) || this.peek(d.Angle) || this.peek(d.Time) || this.peek(d.Dimension) || this.peek(d.ContainerQueryLength) || this.peek(d.Freq)) {
          let e = this.create(gi);
          return this.consumeToken(), this.finish(e);
        }
        return null;
      }
      _parseStringLiteral() {
        if (!this.peek(d.String) && !this.peek(d.BadString)) return null;
        let e = this.createNode(u.StringLiteral);
        return this.consumeToken(), this.finish(e);
      }
      _parseURILiteral() {
        if (!this.peekRegExp(d.Ident, /^url(-prefix)?$/i)) return null;
        let e = this.mark(),
          n = this.createNode(u.URILiteral);
        return this.accept(d.Ident), this.hasWhitespace() || !this.peek(d.ParenthesisL) ? (this.restoreAtMark(e), null) : (this.scanner.inURL = !0, this.consumeToken(), n.addChild(this._parseURLArgument()), this.scanner.inURL = !1, this.accept(d.ParenthesisR) ? this.finish(n) : this.finish(n, g.RightParenthesisExpected));
      }
      _parseURLArgument() {
        let e = this.create(z);
        return !this.accept(d.String) && !this.accept(d.BadString) && !this.acceptUnquotedString() ? null : this.finish(e);
      }
      _parseIdent(e) {
        if (!this.peek(d.Ident)) return null;
        let n = this.create(ze);
        return e && (n.referenceTypes = e), n.isCustomProperty = this.peekRegExp(d.Ident, /^--/), this.consumeToken(), this.finish(n);
      }
      _parseFunction() {
        let e = this.mark(),
          n = this.create(xt),
          i = this._parseFunctionArgument.bind(this),
          r = d.Comma;
        if (this.peekIdent("if") && (i = this._parseIfBranch.bind(this), r = d.SemiColon), !n.setIdentifier(this._parseFunctionIdentifier())) return null;
        if (this.hasWhitespace() || !this.accept(d.ParenthesisL)) return this.restoreAtMark(e), null;
        if (n.getArguments().addChild(i())) for (; this.accept(r) && !this.peek(d.ParenthesisR);) n.getArguments().addChild(i()) || this.markError(n, g.ExpressionExpected);
        return this.accept(d.ParenthesisR) ? this.finish(n) : this.finish(n, g.RightParenthesisExpected);
      }
      _parseFunctionIdentifier() {
        if (!this.peek(d.Ident)) return null;
        let e = this.create(ze);
        if (e.referenceTypes = [re.Function], this.acceptIdent("progid")) {
          if (this.accept(d.Colon)) for (; this.accept(d.Ident) && this.acceptDelim("."););
          return this.finish(e);
        }
        return this.consumeToken(), this.finish(e);
      }
      _parseFunctionArgument() {
        let e = this.create(At);
        return e.setValue(this._parseExpr(!0)) ? this.finish(e) : null;
      }
      _parseIfBranch() {
        let e = this.create(z);
        return e.addChild(this._parseIfCondition()) ? this.accept(d.Colon) ? (e.addChild(this._parseExpr()), this.finish(e)) : this.finish(e, g.ColonExpected, [], [d.SemiColon]) : this.finish(e, g.IfConditionExpected, [], [d.SemiColon]);
      }
      _parseIfCondition() {
        let e = this.create(z);
        return this.peekIdent("else") ? (e.addChild(this._parseIdent()), this.finish(e)) : this._parseBooleanExpression(this._parseIfTest.bind(this));
      }
      _parseIfTest() {
        let e = this.create(z);
        if (this.acceptIdent("supports")) return this.hasWhitespace() || !this.accept(d.ParenthesisL) ? this.finish(e, g.LeftParenthesisExpected, [], [d.Colon]) : (e.addChild(this._tryToParseDeclaration() || this._parseSupportsCondition()), this.accept(d.ParenthesisR) ? this.finish(e) : this.finish(e, g.RightParenthesisExpected, [], [d.Colon]));
        if (this.acceptIdent("media")) {
          if (this.hasWhitespace() || !this.accept(d.ParenthesisL)) return this.finish(e, g.LeftParenthesisExpected, [], [d.Colon]);
          let n = this.mark(),
            i = this._parseMediaCondition();
          return i && !i.isErroneous() ? e.addChild(i) : (this.restoreAtMark(n), e.addChild(this._parseMediaFeature())), this.accept(d.ParenthesisR) ? this.finish(e) : this.finish(e, g.RightParenthesisExpected, [], [d.Colon]);
        }
        return this.acceptIdent("style") ? this.hasWhitespace() || !this.accept(d.ParenthesisL) ? this.finish(e, g.LeftParenthesisExpected, [], [d.Colon]) : (e.addChild(this._parseStyleQuery()), this.accept(d.ParenthesisR) ? this.finish(e) : this.finish(e, g.RightParenthesisExpected, [], [d.Colon])) : null;
      }
      _parseHexColor() {
        if (this.peekRegExp(d.Hash, /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{4}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{8})$/g)) {
          let e = this.create(bi);
          return this.consumeToken(), this.finish(e);
        } else return null;
      }
    };
  });