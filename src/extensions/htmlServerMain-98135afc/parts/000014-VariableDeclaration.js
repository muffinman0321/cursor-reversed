var pi,
  Us = J(() => {
    "use strict";

    ni();
    it();
    Xo();
    Wr();
    Ws();
    pi = class {
      constructor(e = new Nt()) {
        this.keyframeRegex = /^@(\-(webkit|ms|moz|o)\-)?keyframes$/i, this.scanner = e, this.token = {
          type: g.EOF,
          offset: -1,
          len: 0,
          text: ""
        }, this.prevToken = void 0;
      }
      peekIdent(e) {
        return g.Ident === this.token.type && e.length === this.token.text.length && e === this.token.text.toLowerCase();
      }
      peekKeyword(e) {
        return g.AtKeyword === this.token.type && e.length === this.token.text.length && e === this.token.text.toLowerCase();
      }
      peekDelim(e) {
        return g.Delim === this.token.type && e === this.token.text;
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
        if (g.AtKeyword === this.token.type) {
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
        let n = this.createNode(C.Identifier);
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
          if (this.token.type === g.EOF) return !1;
          this.token = this.scanner.scan();
        }
      }
      createNode(e) {
        return new re(this.token.offset, this.token.len, e);
      }
      create(e) {
        return new e(this.token.offset, this.token.len);
      }
      finish(e, n, i, r) {
        if (!(e instanceof Lt) && (n && this.markError(e, n, i, r), this.prevToken)) {
          let s = this.prevToken.offset + this.prevToken.len;
          e.length = s > e.offset ? s - e.offset : 0;
        }
        return e;
      }
      markError(e, n, i, r) {
        this.token !== this.lastErrorToken && (e.addIssue(new Nr(e, n, nt.Error, void 0, this.token.offset, this.token.len)), this.lastErrorToken = this.token), (i || r) && this.resync(i, r);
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
        let e = this.create(Io);
        for (; e.addChild(this._parseStylesheetStart()););
        let n = !1;
        do {
          let i = !1;
          do {
            i = !1;
            let r = this._parseStylesheetStatement();
            for (r && (e.addChild(r), i = !0, n = !1, !this.peek(g.EOF) && this._needsSemicolonAfter(r) && !this.accept(g.SemiColon) && this.markError(e, K.SemiColonExpected)); this.accept(g.SemiColon) || this.accept(g.CDO) || this.accept(g.CDC);) i = !0, n = !1;
          } while (i);
          if (this.peek(g.EOF)) break;
          n || (this.peek(g.AtKeyword) ? this.markError(e, K.UnknownAtRule) : this.markError(e, K.RuleOrSelectorExpected), n = !0), this.consumeToken();
        } while (!this.peek(g.EOF));
        return this.finish(e);
      }
      _parseStylesheetStart() {
        return this._parseCharset();
      }
      _parseStylesheetStatement(e = !1) {
        return this.peek(g.AtKeyword) ? this._parseStylesheetAtStatement(e) : this._parseRuleset(e);
      }
      _parseStylesheetAtStatement(e = !1) {
        return this._parseImport() || this._parseMedia(e) || this._parseScope() || this._parsePage() || this._parseFontFace() || this._parseKeyframe() || this._parseSupports(e) || this._parseLayer(e) || this._parsePropertyAtRule() || this._parseViewPort() || this._parseNamespace() || this._parseDocument() || this._parseContainer(e) || this._parseStartingStyleAtRule(e) || this._parseUnknownAtRule();
      }
      _tryParseRuleset(e) {
        let n = this.mark();
        if (this._parseSelector(e)) {
          for (; this.accept(g.Comma) && this._parseSelector(e););
          if (this.accept(g.CurlyL)) return this.restoreAtMark(n), this._parseRuleset(e);
        }
        return this.restoreAtMark(n), null;
      }
      _parseRuleset(e = !1) {
        let n = this.create(Dt),
          i = n.getSelectors();
        if (!i.addChild(this._parseSelector(e))) return null;
        for (; this.accept(g.Comma);) if (!i.addChild(this._parseSelector(e))) return this.finish(n, K.SelectorExpected);
        return this._parseBody(n, this._parseRuleSetDeclaration.bind(this));
      }
      _parseRuleSetDeclarationAtStatement() {
        return this._parseMedia(!0) || this._parseScope() || this._parseSupports(!0) || this._parseLayer(!0) || this._parseContainer(!0) || this._parseStartingStyleAtRule(!0) || this._parseUnknownAtRule();
      }
      _parseRuleSetDeclaration() {
        return this.peek(g.AtKeyword) ? this._parseRuleSetDeclarationAtStatement() : this.peek(g.Ident) ? this._tryParseRuleset(!0) || this._parseDeclaration() : this._parseRuleset(!0);
      }
      _needsSemicolonAfter(e) {
        switch (e.type) {
          case C.Keyframe:
          case C.ViewPort:
          case C.Media:
          case C.Ruleset:
          case C.Namespace:
          case C.If:
          case C.For:
          case C.Each:
          case C.While:
          case C.MixinDeclaration:
          case C.FunctionDeclaration:
          case C.MixinContentDeclaration:
          case C.Scope:
            return !1;
          case C.ExtendsReference:
          case C.MixinContentReference:
          case C.ReturnStatement:
          case C.MediaQuery:
          case C.Debug:
          case C.Import:
          case C.AtApplyRule:
          case C.CustomPropertyDeclaration:
            return !0;
          case C.VariableDeclaration:
            return e.needsSemicolon;
          case C.MixinReference:
            return !e.getContent();
          case C.Declaration:
            return !e.getNestedProperties();
        }
        return !1;
      }
      _parseDeclarations(e) {
        let n = this.create(Pi);
        if (!this.accept(g.CurlyL)) return null;
        let i = e();
        for (; n.addChild(i) && !this.peek(g.CurlyR);) {
          if (this._needsSemicolonAfter(i) && !this.accept(g.SemiColon)) return this.finish(n, K.SemiColonExpected, [g.SemiColon, g.CurlyR]);
          for (i && this.prevToken && this.prevToken.type === g.SemiColon && (i.semicolonPosition = this.prevToken.offset); this.accept(g.SemiColon););
          i = e();
        }
        return this.accept(g.CurlyR) ? this.finish(n) : this.finish(n, K.RightCurlyExpected, [g.CurlyR, g.SemiColon]);
      }
      _parseBody(e, n) {
        return e.setDeclarations(this._parseDeclarations(n)) ? this.finish(e) : this.finish(e, K.LeftCurlyExpected, [g.CurlyR, g.SemiColon]);
      }
      _parseSelector(e) {
        let n = this.create(Yt),
          i = !1;
        for (e && (i = n.addChild(this._parseCombinator())); n.addChild(this._parseSimpleSelector());) i = !0, n.addChild(this._parseCombinator());
        return i ? this.finish(n) : null;
      }
      _parseDeclaration(e, n = !1) {
        let i = this._tryParseCustomPropertyDeclaration(e, n);
        if (i) return i;
        let r = this.create(tt);
        return r.setProperty(this._parseProperty()) ? this.accept(g.Colon) ? (this.prevToken && (r.colonPosition = this.prevToken.offset), r.setValue(this._parseExpr()) ? (r.addChild(this._parsePrio()), this.peek(g.SemiColon) && (r.semicolonPosition = this.token.offset), this.finish(r)) : this.finish(r, K.PropertyValueExpected)) : this.finish(r, K.ColonExpected, [g.Colon], e || [g.SemiColon]) : null;
      }
      _tryParseCustomPropertyDeclaration(e, n = !1) {
        if (!this.peekRegExp(g.Ident, /^--/)) return null;
        let i = this.create(Oo);
        if (!i.setProperty(this._parseProperty())) return null;
        if (!this.accept(g.Colon)) return n ? this.finish(i) : this.finish(i, K.ColonExpected, [g.Colon]);
        this.prevToken && (i.colonPosition = this.prevToken.offset);
        let r = this.mark();
        if (this.peek(g.CurlyL)) {
          let a = this.create(Po),
            l = this._parseDeclarations(this._parseRuleSetDeclaration.bind(this));
          if (a.setDeclarations(l) && !l.isErroneous(!0) && (a.addChild(this._parsePrio()), this.peek(g.SemiColon))) return this.finish(a), i.setPropertySet(a), i.semicolonPosition = this.token.offset, this.finish(i);
          this.restoreAtMark(r);
        }
        let s = this._parseExpr();
        return s && !s.isErroneous(!0) && (this._parsePrio(), this.peekOne(...(e || []), g.SemiColon, g.EOF)) ? (i.setValue(s), this.peek(g.SemiColon) && (i.semicolonPosition = this.token.offset), this.finish(i)) : (this.restoreAtMark(r), i.addChild(this._parseCustomPropertyValue(e)), i.addChild(this._parsePrio()), vt(i.colonPosition) && this.token.offset === i.colonPosition + 1 ? this.finish(i, K.PropertyValueExpected) : this.finish(i));
      }
      _parseCustomPropertyValue(e = [g.CurlyR]) {
        let n = this.create(re),
          i = () => s === 0 && a === 0 && l === 0,
          r = () => e.indexOf(this.token.type) !== -1,
          s = 0,
          a = 0,
          l = 0;
        e: for (;;) {
          switch (this.token.type) {
            case g.SemiColon:
              if (i()) break e;
              break;
            case g.Exclamation:
              if (i()) break e;
              break;
            case g.CurlyL:
              s++;
              break;
            case g.CurlyR:
              if (s--, s < 0) {
                if (r() && a === 0 && l === 0) break e;
                return this.finish(n, K.LeftCurlyExpected);
              }
              break;
            case g.ParenthesisL:
              a++;
              break;
            case g.ParenthesisR:
              if (a--, a < 0) {
                if (r() && l === 0 && s === 0) break e;
                return this.finish(n, K.LeftParenthesisExpected);
              }
              break;
            case g.BracketL:
              l++;
              break;
            case g.BracketR:
              if (l--, l < 0) return this.finish(n, K.LeftSquareBracketExpected);
              break;
            case g.BadString:
              break e;
            case g.EOF:
              let o = K.RightCurlyExpected;
              return l > 0 ? o = K.RightSquareBracketExpected : a > 0 && (o = K.RightParenthesisExpected), this.finish(n, o);
          }
          this.consumeToken();
        }
        return this.finish(n);
      }
      _tryToParseDeclaration(e) {
        let n = this.mark();
        return this._parseProperty() && this.accept(g.Colon) ? (this.restoreAtMark(n), this._parseDeclaration(e)) : (this.restoreAtMark(n), null);
      }
      _parseProperty() {
        let e = this.create(ii),
          n = this.mark();
        return (this.acceptDelim("*") || this.acceptDelim("_")) && this.hasWhitespace() ? (this.restoreAtMark(n), null) : e.setIdentifier(this._parsePropertyIdentifier()) ? this.finish(e) : null;
      }
      _parsePropertyIdentifier() {
        return this._parseIdent();
      }
      _parseCharset() {
        if (!this.peek(g.Charset)) return null;
        let e = this.create(re);
        return this.consumeToken(), this.accept(g.String) ? this.accept(g.SemiColon) ? this.finish(e) : this.finish(e, K.SemiColonExpected) : this.finish(e, K.IdentifierExpected);
      }
      _parseImport() {
        if (!this.peekKeyword("@import")) return null;
        let e = this.create(Tr);
        return this.consumeToken(), !e.addChild(this._parseURILiteral()) && !e.addChild(this._parseStringLiteral()) ? this.finish(e, K.URIOrStringExpected) : this._completeParseImport(e);
      }
      _completeParseImport(e) {
        if (this.acceptIdent("layer") && this.accept(g.ParenthesisL)) {
          if (!e.addChild(this._parseLayerName())) return this.finish(e, K.IdentifierExpected, [g.SemiColon]);
          if (!this.accept(g.ParenthesisR)) return this.finish(e, K.RightParenthesisExpected, [g.ParenthesisR], []);
        }
        return this.acceptIdent("supports") && this.accept(g.ParenthesisL) && (e.addChild(this._tryToParseDeclaration() || this._parseSupportsCondition()), !this.accept(g.ParenthesisR)) ? this.finish(e, K.RightParenthesisExpected, [g.ParenthesisR], []) : (!this.peek(g.SemiColon) && !this.peek(g.EOF) && e.setMedialist(this._parseMediaQueryList()), this.finish(e));
      }
      _parseNamespace() {
        if (!this.peekKeyword("@namespace")) return null;
        let e = this.create(Lo);
        return this.consumeToken(), !e.addChild(this._parseURILiteral()) && (e.addChild(this._parseIdent()), !e.addChild(this._parseURILiteral()) && !e.addChild(this._parseStringLiteral())) ? this.finish(e, K.URIExpected, [g.SemiColon]) : this.accept(g.SemiColon) ? this.finish(e) : this.finish(e, K.SemiColonExpected);
      }
      _parseFontFace() {
        if (!this.peekKeyword("@font-face")) return null;
        let e = this.create(Er);
        return this.consumeToken(), this._parseBody(e, this._parseRuleSetDeclaration.bind(this));
      }
      _parseViewPort() {
        if (!this.peekKeyword("@-ms-viewport") && !this.peekKeyword("@-o-viewport") && !this.peekKeyword("@viewport")) return null;
        let e = this.create(zo);
        return this.consumeToken(), this._parseBody(e, this._parseRuleSetDeclaration.bind(this));
      }
      _parseKeyframe() {
        if (!this.peekRegExp(g.AtKeyword, this.keyframeRegex)) return null;
        let e = this.create(Mr),
          n = this.create(re);
        return this.consumeToken(), e.setKeyword(this.finish(n)), n.matches("@-ms-keyframes") && this.markError(n, K.UnknownKeyword), e.setIdentifier(this._parseKeyframeIdent()) ? this._parseBody(e, this._parseKeyframeSelector.bind(this)) : this.finish(e, K.IdentifierExpected, [g.CurlyR]);
      }
      _parseKeyframeIdent() {
        return this._parseIdent([Se.Keyframe]);
      }
      _parseKeyframeSelector() {
        let e = this.create(Os),
          n = !1;
        if (e.addChild(this._parseIdent()) && (n = !0), this.accept(g.Percentage) && (n = !0), !n) return null;
        for (; this.accept(g.Comma);) if (n = !1, e.addChild(this._parseIdent()) && (n = !0), this.accept(g.Percentage) && (n = !0), !n) return this.finish(e, K.PercentageExpected);
        return this._parseBody(e, this._parseRuleSetDeclaration.bind(this));
      }
      _tryParseKeyframeSelector() {
        let e = this.create(Os),
          n = this.mark(),
          i = !1;
        if (e.addChild(this._parseIdent()) && (i = !0), this.accept(g.Percentage) && (i = !0), !i) return null;
        for (; this.accept(g.Comma);) if (i = !1, e.addChild(this._parseIdent()) && (i = !0), this.accept(g.Percentage) && (i = !0), !i) return this.restoreAtMark(n), null;
        return this.peek(g.CurlyL) ? this._parseBody(e, this._parseRuleSetDeclaration.bind(this)) : (this.restoreAtMark(n), null);
      }
      _parsePropertyAtRule() {
        if (!this.peekKeyword("@property")) return null;
        let e = this.create(Uo);
        return this.consumeToken(), !this.peekRegExp(g.Ident, /^--/) || !e.setName(this._parseIdent([Se.Property])) ? this.finish(e, K.IdentifierExpected) : this._parseBody(e, this._parseDeclaration.bind(this));
      }
      _parseStartingStyleAtRule(e = !1) {
        if (!this.peekKeyword("@starting-style")) return null;
        let n = this.create(qo);
        return this.consumeToken(), this._parseBody(n, this._parseStartingStyleDeclaration.bind(this, e));
      }
      _parseStartingStyleDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseLayer(e = !1) {
        if (!this.peekKeyword("@layer")) return null;
        let n = this.create(Wo);
        this.consumeToken();
        let i = this._parseLayerNameList();
        return i && n.setNames(i), (!i || i.getChildren().length === 1) && this.peek(g.CurlyL) ? this._parseBody(n, this._parseLayerDeclaration.bind(this, e)) : this.accept(g.SemiColon) ? this.finish(n) : this.finish(n, K.SemiColonExpected);
      }
      _parseLayerDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseLayerNameList() {
        let e = this.createNode(C.LayerNameList);
        if (!e.addChild(this._parseLayerName())) return null;
        for (; this.accept(g.Comma);) if (!e.addChild(this._parseLayerName())) return this.finish(e, K.IdentifierExpected);
        return this.finish(e);
      }
      _parseLayerName() {
        let e = this.createNode(C.LayerName);
        if (!e.addChild(this._parseIdent())) return null;
        for (; !this.hasWhitespace() && this.acceptDelim(".");) if (this.hasWhitespace() || !e.addChild(this._parseIdent())) return this.finish(e, K.IdentifierExpected);
        return this.finish(e);
      }
      _parseSupports(e = !1) {
        if (!this.peekKeyword("@supports")) return null;
        let n = this.create(Oi);
        return this.consumeToken(), n.addChild(this._parseSupportsCondition()), this._parseBody(n, this._parseSupportsDeclaration.bind(this, e));
      }
      _parseSupportsDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseSupportsCondition() {
        let e = this.create(xn);
        if (this.acceptIdent("not")) e.addChild(this._parseSupportsConditionInParens());else if (e.addChild(this._parseSupportsConditionInParens()), this.peekRegExp(g.Ident, /^(and|or)$/i)) {
          let n = this.token.text.toLowerCase();
          for (; this.acceptIdent(n);) e.addChild(this._parseSupportsConditionInParens());
        }
        return this.finish(e);
      }
      _parseSupportsConditionInParens() {
        let e = this.create(xn);
        if (this.accept(g.ParenthesisL)) return this.prevToken && (e.lParent = this.prevToken.offset), !e.addChild(this._tryToParseDeclaration([g.ParenthesisR])) && !this._parseSupportsCondition() ? this.finish(e, K.ConditionExpected) : this.accept(g.ParenthesisR) ? (this.prevToken && (e.rParent = this.prevToken.offset), this.finish(e)) : this.finish(e, K.RightParenthesisExpected, [g.ParenthesisR], []);
        if (this.peek(g.Ident)) {
          let n = this.mark();
          if (this.consumeToken(), !this.hasWhitespace() && this.accept(g.ParenthesisL)) {
            let i = 1;
            for (; this.token.type !== g.EOF && i !== 0;) this.token.type === g.ParenthesisL ? i++ : this.token.type === g.ParenthesisR && i--, this.consumeToken();
            return this.finish(e);
          } else this.restoreAtMark(n);
        }
        return this.finish(e, K.LeftParenthesisExpected, [], [g.ParenthesisL]);
      }
      _parseMediaDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseMedia(e = !1) {
        if (!this.peekKeyword("@media")) return null;
        let n = this.create(ai);
        return this.consumeToken(), n.addChild(this._parseMediaQueryList()) ? this._parseBody(n, this._parseMediaDeclaration.bind(this, e)) : this.finish(n, K.MediaQueryExpected);
      }
      _parseMediaQueryList() {
        let e = this.create(ci);
        if (!e.addChild(this._parseMediaQuery())) return this.finish(e, K.MediaQueryExpected);
        for (; this.accept(g.Comma);) if (!e.addChild(this._parseMediaQuery())) return this.finish(e, K.MediaQueryExpected);
        return this.finish(e);
      }
      _parseMediaQuery() {
        let e = this.create(zs),
          n = this.mark();
        if (this.acceptIdent("not"), this.peek(g.ParenthesisL)) this.restoreAtMark(n), e.addChild(this._parseMediaCondition());else {
          if (this.acceptIdent("only"), !e.addChild(this._parseIdent())) return null;
          this.acceptIdent("and") && e.addChild(this._parseMediaCondition());
        }
        return this.finish(e);
      }
      _parseRatio() {
        let e = this.mark(),
          n = this.create(Ko);
        return this._parseNumeric() ? this.acceptDelim("/") ? this._parseNumeric() ? this.finish(n) : this.finish(n, K.NumberExpected) : (this.restoreAtMark(e), null) : null;
      }
      _parseBooleanExpression(e) {
        let n = this.create(re);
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
        let n = this.create(re),
          i = this.mark();
        if (this.accept(g.ParenthesisL)) {
          if (n.addChild(this._parseBooleanExpression(e))) return this.accept(g.ParenthesisR) ? this.finish(n) : this.finish(n, K.RightParenthesisExpected, [], [g.CurlyL]);
          this.restoreAtMark(i);
        }
        return n.addChild(e()) ? this.finish(n) : null;
      }
      _parseMediaCondition() {
        let e = this.create(zi);
        this.acceptIdent("not");
        let n = !0;
        for (; n;) {
          if (!this.accept(g.ParenthesisL)) return this.finish(e, K.LeftParenthesisExpected, [], [g.CurlyL]);
          if (this.peek(g.ParenthesisL) || this.peekIdent("not") ? e.addChild(this._parseMediaCondition()) : e.addChild(this._parseMediaFeature()), !this.accept(g.ParenthesisR)) return this.finish(e, K.RightParenthesisExpected, [], [g.CurlyL]);
          n = this.acceptIdent("and") || this.acceptIdent("or");
        }
        return this.finish(e);
      }
      _parseMediaFeature() {
        let e = [g.ParenthesisR],
          n = this.create(Dr);
        if (n.addChild(this._parseMediaFeatureName())) {
          if (this.accept(g.Colon)) {
            if (!n.addChild(this._parseMediaFeatureValue())) return this.finish(n, K.TermExpected, [], e);
          } else if (this._parseMediaFeatureRangeOperator()) {
            if (!n.addChild(this._parseMediaFeatureValue())) return this.finish(n, K.TermExpected, [], e);
            if (this._parseMediaFeatureRangeOperator() && !n.addChild(this._parseMediaFeatureValue())) return this.finish(n, K.TermExpected, [], e);
          }
        } else if (n.addChild(this._parseMediaFeatureValue())) {
          if (!this._parseMediaFeatureRangeOperator()) return this.finish(n, K.OperatorExpected, [], e);
          if (!n.addChild(this._parseMediaFeatureName())) return this.finish(n, K.IdentifierExpected, [], e);
          if (this._parseMediaFeatureRangeOperator() && !n.addChild(this._parseMediaFeatureValue())) return this.finish(n, K.TermExpected, [], e);
        } else return this.finish(n, K.IdentifierExpected, [], e);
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
        let e = this.create(oi);
        return this.consumeToken(), e.addChild(this._parseScopeLimits()), this._parseBody(e, this._parseScopeDeclaration.bind(this));
      }
      _parseScopeDeclaration() {
        return this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0);
      }
      _parseScopeLimits() {
        let e = this.create(li);
        if (this.accept(g.ParenthesisL)) {
          if (!e.setScopeStart(this._parseScopeSelectorList())) return this.finish(e, K.SelectorExpected, [], [g.ParenthesisR]);
          if (!this.accept(g.ParenthesisR)) return this.finish(e, K.RightParenthesisExpected, [], [g.CurlyL]);
        }
        if (this.acceptIdent("to")) {
          if (!this.accept(g.ParenthesisL)) return this.finish(e, K.LeftParenthesisExpected, [], [g.CurlyL]);
          if (!e.setScopeEnd(this._parseScopeSelectorList())) return this.finish(e, K.SelectorExpected, [], [g.ParenthesisR]);
          if (!this.accept(g.ParenthesisR)) return this.finish(e, K.RightParenthesisExpected, [], [g.CurlyL]);
        }
        return this.finish(e);
      }
      _parseScopeSelectorList() {
        let e = this.createNode(C.SelectorList);
        if (!e.addChild(this._parseSelector(!0))) return null;
        for (; this.accept(g.Comma) && e.addChild(this._parseSelector(!0)););
        return this.finish(e);
      }
      _parseMedium() {
        let e = this.create(re);
        return e.addChild(this._parseIdent()) ? this.finish(e) : null;
      }
      _parsePageDeclaration() {
        return this._parsePageMarginBox() || this._parseRuleSetDeclaration();
      }
      _parsePage() {
        if (!this.peekKeyword("@page")) return null;
        let e = this.create(jo);
        if (this.consumeToken(), e.addChild(this._parsePageSelector())) {
          for (; this.accept(g.Comma);) if (!e.addChild(this._parsePageSelector())) return this.finish(e, K.IdentifierExpected);
        }
        return this._parseBody(e, this._parsePageDeclaration.bind(this));
      }
      _parsePageMarginBox() {
        if (!this.peek(g.AtKeyword)) return null;
        let e = this.create($o);
        return this.acceptOneKeyword(x1) || this.markError(e, K.UnknownAtRule, [], [g.CurlyL]), this._parseBody(e, this._parseRuleSetDeclaration.bind(this));
      }
      _parsePageSelector() {
        if (!this.peek(g.Ident) && !this.peek(g.Colon)) return null;
        let e = this.create(re);
        return e.addChild(this._parseIdent()), this.accept(g.Colon) && !e.addChild(this._parseIdent()) ? this.finish(e, K.IdentifierExpected) : this.finish(e);
      }
      _parseDocument() {
        if (!this.peekKeyword("@-moz-document")) return null;
        let e = this.create(Ho);
        return this.consumeToken(), this.resync([], [g.CurlyL]), this._parseBody(e, this._parseStylesheetStatement.bind(this));
      }
      _parseContainerDeclaration(e = !1) {
        return e ? this._tryParseRuleset(!0) || this._tryToParseDeclaration() || this._parseStylesheetStatement(!0) : this._parseStylesheetStatement(!1);
      }
      _parseContainer(e = !1) {
        if (!this.peekKeyword("@container")) return null;
        let n = this.create(Bo);
        if (this.consumeToken(), n.addChild(this._parseIdent()), n.addChild(this._parseContainerQuery())) for (; this.accept(g.Comma) && !this.peek(g.CurlyL);) n.addChild(this._parseIdent()), n.addChild(this._parseContainerQuery());
        return this._parseBody(n, this._parseContainerDeclaration.bind(this, e));
      }
      _parseContainerQuery() {
        let e = this.create(re);
        if (this.acceptIdent("not")) e.addChild(this._parseContainerQueryInParens());else if (e.addChild(this._parseContainerQueryInParens(!0)), this.peekIdent("and")) for (; this.acceptIdent("and");) e.addChild(this._parseContainerQueryInParens());else if (this.peekIdent("or")) for (; this.acceptIdent("or");) e.addChild(this._parseContainerQueryInParens());
        return this.finish(e);
      }
      _parseContainerQueryInParens(e = !1) {
        let n = this.create(re);
        if (this.accept(g.ParenthesisL)) {
          if (this.peekIdent("not") || this.peek(g.ParenthesisL) ? n.addChild(this._parseContainerQuery()) : n.addChild(this._parseMediaFeature()), !this.accept(g.ParenthesisR)) return this.finish(n, K.RightParenthesisExpected, [], [g.CurlyL]);
        } else if (this.acceptIdent("style")) {
          if (this.hasWhitespace() || !this.accept(g.ParenthesisL)) return this.finish(n, K.LeftParenthesisExpected, [], [g.CurlyL]);
          if (n.addChild(this._parseStyleQuery()), !this.accept(g.ParenthesisR)) return this.finish(n, K.RightParenthesisExpected, [], [g.CurlyL]);
        } else return e ? null : this.finish(n, K.LeftParenthesisExpected, [], [g.CurlyL]);
        return this.finish(n);
      }
      _parseStyleQuery() {
        let e = this.create(re);
        if (this.acceptIdent("not")) e.addChild(this._parseStyleInParens());else if (this.peek(g.ParenthesisL)) {
          if (e.addChild(this._parseStyleInParens()), this.peekIdent("and")) for (; this.acceptIdent("and");) e.addChild(this._parseStyleInParens());else if (this.peekIdent("or")) for (; this.acceptIdent("or");) e.addChild(this._parseStyleInParens());
        } else e.addChild(this._parseDeclaration([g.ParenthesisR], !0));
        return this.finish(e);
      }
      _parseStyleInParens() {
        let e = this.create(re);
        if (this.accept(g.ParenthesisL)) {
          if (e.addChild(this._parseStyleQuery()), !this.accept(g.ParenthesisR)) return this.finish(e, K.RightParenthesisExpected, [], [g.CurlyL]);
        } else return this.finish(e, K.LeftParenthesisExpected, [], [g.CurlyL]);
        return this.finish(e);
      }
      _parseUnknownAtRule() {
        if (!this.peek(g.AtKeyword)) return null;
        let e = this.create(zr);
        e.addChild(this._parseUnknownAtRuleName());
        let n = () => r === 0 && s === 0 && a === 0,
          i = 0,
          r = 0,
          s = 0,
          a = 0;
        e: for (;;) {
          switch (this.token.type) {
            case g.SemiColon:
              if (n()) break e;
              break;
            case g.EOF:
              return r > 0 ? this.finish(e, K.RightCurlyExpected) : a > 0 ? this.finish(e, K.RightSquareBracketExpected) : s > 0 ? this.finish(e, K.RightParenthesisExpected) : this.finish(e);
            case g.CurlyL:
              i++, r++;
              break;
            case g.CurlyR:
              if (r--, i > 0 && r === 0) {
                if (this.consumeToken(), a > 0) return this.finish(e, K.RightSquareBracketExpected);
                if (s > 0) return this.finish(e, K.RightParenthesisExpected);
                break e;
              }
              if (r < 0) {
                if (s === 0 && a === 0) break e;
                return this.finish(e, K.LeftCurlyExpected);
              }
              break;
            case g.ParenthesisL:
              s++;
              break;
            case g.ParenthesisR:
              if (s--, s < 0) return this.finish(e, K.LeftParenthesisExpected);
              break;
            case g.BracketL:
              a++;
              break;
            case g.BracketR:
              if (a--, a < 0) return this.finish(e, K.LeftSquareBracketExpected);
              break;
          }
          this.consumeToken();
        }
        return e;
      }
      _parseUnknownAtRuleName() {
        let e = this.create(re);
        return this.accept(g.AtKeyword) ? this.finish(e) : e;
      }
      _parseOperator() {
        if (this.peekDelim("/") || this.peekDelim("*") || this.peekDelim("+") || this.peekDelim("-") || this.peek(g.Dashmatch) || this.peek(g.Includes) || this.peek(g.SubstringOperator) || this.peek(g.PrefixOperator) || this.peek(g.SuffixOperator) || this.peekDelim("=")) {
          let e = this.createNode(C.Operator);
          return this.consumeToken(), this.finish(e);
        } else return null;
      }
      _parseUnaryOperator() {
        if (!this.peekDelim("+") && !this.peekDelim("-")) return null;
        let e = this.create(re);
        return this.consumeToken(), this.finish(e);
      }
      _parseCombinator() {
        if (this.peekDelim(">")) {
          let e = this.create(re);
          this.consumeToken();
          let n = this.mark();
          if (!this.hasWhitespace() && this.acceptDelim(">")) {
            if (!this.hasWhitespace() && this.acceptDelim(">")) return e.type = C.SelectorCombinatorShadowPiercingDescendant, this.finish(e);
            this.restoreAtMark(n);
          }
          return e.type = C.SelectorCombinatorParent, this.finish(e);
        } else if (this.peekDelim("+")) {
          let e = this.create(re);
          return this.consumeToken(), e.type = C.SelectorCombinatorSibling, this.finish(e);
        } else if (this.peekDelim("~")) {
          let e = this.create(re);
          return this.consumeToken(), e.type = C.SelectorCombinatorAllSiblings, this.finish(e);
        } else if (this.peekDelim("/")) {
          let e = this.create(re);
          this.consumeToken();
          let n = this.mark();
          if (!this.hasWhitespace() && this.acceptIdent("deep") && !this.hasWhitespace() && this.acceptDelim("/")) return e.type = C.SelectorCombinatorShadowPiercingDescendant, this.finish(e);
          this.restoreAtMark(n);
        }
        return null;
      }
      _parseSimpleSelector() {
        let e = this.create(Wt),
          n = 0;
        for (e.addChild(this._parseElementName() || this._parseNestingSelector()) && n++; (n === 0 || !this.hasWhitespace()) && e.addChild(this._parseSimpleSelectorBody());) n++;
        return n > 0 ? this.finish(e) : null;
      }
      _parseNestingSelector() {
        if (this.peekDelim("&")) {
          let e = this.createNode(C.SelectorCombinator);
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
        if (!this.peek(g.Hash) && !this.peekDelim("#")) return null;
        let e = this.createNode(C.IdentifierSelector);
        if (this.acceptDelim("#")) {
          if (this.hasWhitespace() || !e.addChild(this._parseSelectorIdent())) return this.finish(e, K.IdentifierExpected);
        } else this.consumeToken();
        return this.finish(e);
      }
      _parseClass() {
        if (!this.peekDelim(".")) return null;
        let e = this.createNode(C.ClassSelector);
        return this.consumeToken(), this.hasWhitespace() || !e.addChild(this._parseSelectorIdent()) ? this.finish(e, K.IdentifierExpected) : this.finish(e);
      }
      _parseElementName() {
        let e = this.mark(),
          n = this.createNode(C.ElementNameSelector);
        return n.addChild(this._parseNamespacePrefix()), !n.addChild(this._parseSelectorIdent()) && !this.acceptDelim("*") ? (this.restoreAtMark(e), null) : this.finish(n);
      }
      _parseNamespacePrefix() {
        let e = this.mark(),
          n = this.createNode(C.NamespacePrefix);
        return !n.addChild(this._parseIdent()) && this.acceptDelim("*"), this.acceptDelim("|") ? this.finish(n) : (this.restoreAtMark(e), null);
      }
      _parseAttrib() {
        if (!this.peek(g.BracketL)) return null;
        let e = this.create(Go);
        return this.consumeToken(), e.setNamespacePrefix(this._parseNamespacePrefix()), e.setIdentifier(this._parseIdent()) ? (e.setOperator(this._parseOperator()) && (e.setValue(this._parseBinaryExpr()), this.acceptIdent("i"), this.acceptIdent("s")), this.accept(g.BracketR) ? this.finish(e) : this.finish(e, K.RightSquareBracketExpected)) : this.finish(e, K.IdentifierExpected);
      }
      _parsePseudo() {
        let e = this._tryParsePseudoIdentifier();
        if (e) {
          if (!this.hasWhitespace() && this.accept(g.ParenthesisL)) {
            let n = () => {
              let r = this.createNode(C.SelectorList);
              if (!r.addChild(this._parseSelector(!0))) return null;
              for (; this.accept(g.Comma) && r.addChild(this._parseSelector(!0)););
              return this.peek(g.ParenthesisR) ? this.finish(r) : null;
            };
            if (!e.addChild(this.try(n))) {
              for (; !this.peekIdent("of") && (e.addChild(this._parseTerm()) || e.addChild(this._parseOperator())););
              if (this.acceptIdent("of") && !e.addChild(this.try(n))) return this.finish(e, K.SelectorExpected);
            }
            if (!this.accept(g.ParenthesisR)) return this.finish(e, K.RightParenthesisExpected);
          }
          return this.finish(e);
        }
        return null;
      }
      _tryParsePseudoIdentifier() {
        if (!this.peek(g.Colon)) return null;
        let e = this.mark(),
          n = this.createNode(C.PseudoSelector);
        return this.consumeToken(), this.hasWhitespace() ? (this.restoreAtMark(e), null) : (this.accept(g.Colon), this.hasWhitespace() || !n.addChild(this._parseIdent()) ? this.finish(n, K.IdentifierExpected) : this.finish(n));
      }
      _tryParsePrio() {
        let e = this.mark(),
          n = this._parsePrio();
        return n || (this.restoreAtMark(e), null);
      }
      _parsePrio() {
        if (!this.peek(g.Exclamation)) return null;
        let e = this.createNode(C.Prio);
        return this.accept(g.Exclamation) && this.acceptIdent("important") ? this.finish(e) : null;
      }
      _parseExpr(e = !1) {
        let n = this.create(Rr);
        if (!n.addChild(this._parseBinaryExpr())) return null;
        for (;;) {
          if (this.peek(g.Comma)) {
            if (e) return this.finish(n);
            this.consumeToken();
          }
          if (!n.addChild(this._parseBinaryExpr())) break;
        }
        return this.finish(n);
      }
      _parseUnicodeRange() {
        if (!this.peekIdent("u")) return null;
        let e = this.create(Ro);
        return this.acceptUnicodeRange() ? this.finish(e) : null;
      }
      _parseNamedLine() {
        if (!this.peek(g.BracketL)) return null;
        let e = this.createNode(C.GridLine);
        for (this.consumeToken(); e.addChild(this._parseIdent()););
        return this.accept(g.BracketR) ? this.finish(e) : this.finish(e, K.RightSquareBracketExpected);
      }
      _parseBinaryExpr(e, n) {
        let i = this.create(hi);
        if (!i.setLeft(e || this._parseTerm())) return null;
        if (!i.setOperator(n || this._parseOperator())) return this.finish(i);
        if (!i.setRight(this._parseTerm())) return this.finish(i, K.TermExpected);
        i = this.finish(i);
        let r = this._parseOperator();
        return r && (i = this._parseBinaryExpr(i, r)), this.finish(i);
      }
      _parseTerm() {
        let e = this.create(Vo);
        return e.setOperator(this._parseUnaryOperator()), e.setExpression(this._parseTermExpression()) ? this.finish(e) : null;
      }
      _parseTermExpression() {
        return this._parseURILiteral() || this._parseUnicodeRange() || this._parseFunction() || this._parseIdent() || this._parseStringLiteral() || this._parseNumeric() || this._parseHexColor() || this._parseOperation() || this._parseNamedLine();
      }
      _parseOperation() {
        if (!this.peek(g.ParenthesisL)) return null;
        let e = this.create(re);
        return this.consumeToken(), e.addChild(this._parseExpr()), this.accept(g.ParenthesisR) ? this.finish(e) : this.finish(e, K.RightParenthesisExpected);
      }
      _parseNumeric() {
        if (this.peek(g.Num) || this.peek(g.Percentage) || this.peek(g.Resolution) || this.peek(g.Length) || this.peek(g.EMS) || this.peek(g.EXS) || this.peek(g.Angle) || this.peek(g.Time) || this.peek(g.Dimension) || this.peek(g.ContainerQueryLength) || this.peek(g.Freq)) {
          let e = this.create(Li);
          return this.consumeToken(), this.finish(e);
        }
        return null;
      }
      _parseStringLiteral() {
        if (!this.peek(g.String) && !this.peek(g.BadString)) return null;
        let e = this.createNode(C.StringLiteral);
        return this.consumeToken(), this.finish(e);
      }
      _parseURILiteral() {
        if (!this.peekRegExp(g.Ident, /^url(-prefix)?$/i)) return null;
        let e = this.mark(),
          n = this.createNode(C.URILiteral);
        return this.accept(g.Ident), this.hasWhitespace() || !this.peek(g.ParenthesisL) ? (this.restoreAtMark(e), null) : (this.scanner.inURL = !0, this.consumeToken(), n.addChild(this._parseURLArgument()), this.scanner.inURL = !1, this.accept(g.ParenthesisR) ? this.finish(n) : this.finish(n, K.RightParenthesisExpected));
      }
      _parseURLArgument() {
        let e = this.create(re);
        return !this.accept(g.String) && !this.accept(g.BadString) && !this.acceptUnquotedString() ? null : this.finish(e);
      }
      _parseIdent(e) {
        if (!this.peek(g.Ident)) return null;
        let n = this.create(wt);
        return e && (n.referenceTypes = e), n.isCustomProperty = this.peekRegExp(g.Ident, /^--/), this.consumeToken(), this.finish(n);
      }
      _parseFunction() {
        let e = this.mark(),
          n = this.create(Xt),
          i = this._parseFunctionArgument.bind(this),
          r = g.Comma;
        if (this.peekIdent("if") && (i = this._parseIfBranch.bind(this), r = g.SemiColon), !n.setIdentifier(this._parseFunctionIdentifier())) return null;
        if (this.hasWhitespace() || !this.accept(g.ParenthesisL)) return this.restoreAtMark(e), null;
        if (n.getArguments().addChild(i())) for (; this.accept(r) && !this.peek(g.ParenthesisR);) n.getArguments().addChild(i()) || this.markError(n, K.ExpressionExpected);
        return this.accept(g.ParenthesisR) ? this.finish(n) : this.finish(n, K.RightParenthesisExpected);
      }
      _parseFunctionIdentifier() {
        if (!this.peek(g.Ident)) return null;
        let e = this.create(wt);
        if (e.referenceTypes = [Se.Function], this.acceptIdent("progid")) {
          if (this.accept(g.Colon)) for (; this.accept(g.Ident) && this.acceptDelim("."););
          return this.finish(e);
        }
        return this.consumeToken(), this.finish(e);
      }
      _parseFunctionArgument() {
        let e = this.create(Zt);
        return e.setValue(this._parseExpr(!0)) ? this.finish(e) : null;
      }
      _parseIfBranch() {
        let e = this.create(re);
        return e.addChild(this._parseIfCondition()) ? this.accept(g.Colon) ? (e.addChild(this._parseExpr()), this.finish(e)) : this.finish(e, K.ColonExpected, [], [g.SemiColon]) : this.finish(e, K.IfConditionExpected, [], [g.SemiColon]);
      }
      _parseIfCondition() {
        let e = this.create(re);
        return this.peekIdent("else") ? (e.addChild(this._parseIdent()), this.finish(e)) : this._parseBooleanExpression(this._parseIfTest.bind(this));
      }
      _parseIfTest() {
        let e = this.create(re);
        if (this.acceptIdent("supports")) return this.hasWhitespace() || !this.accept(g.ParenthesisL) ? this.finish(e, K.LeftParenthesisExpected, [], [g.Colon]) : (e.addChild(this._tryToParseDeclaration() || this._parseSupportsCondition()), this.accept(g.ParenthesisR) ? this.finish(e) : this.finish(e, K.RightParenthesisExpected, [], [g.Colon]));
        if (this.acceptIdent("media")) {
          if (this.hasWhitespace() || !this.accept(g.ParenthesisL)) return this.finish(e, K.LeftParenthesisExpected, [], [g.Colon]);
          let n = this.mark(),
            i = this._parseMediaCondition();
          return i && !i.isErroneous() ? e.addChild(i) : (this.restoreAtMark(n), e.addChild(this._parseMediaFeature())), this.accept(g.ParenthesisR) ? this.finish(e) : this.finish(e, K.RightParenthesisExpected, [], [g.Colon]);
        }
        return this.acceptIdent("style") ? this.hasWhitespace() || !this.accept(g.ParenthesisL) ? this.finish(e, K.LeftParenthesisExpected, [], [g.Colon]) : (e.addChild(this._parseStyleQuery()), this.accept(g.ParenthesisR) ? this.finish(e) : this.finish(e, K.RightParenthesisExpected, [], [g.Colon])) : null;
      }
      _parseHexColor() {
        if (this.peekRegExp(g.Hash, /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{4}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{8})$/g)) {
          let e = this.create(Ni);
          return this.consumeToken(), this.finish(e);
        } else return null;
      }
    };
  });