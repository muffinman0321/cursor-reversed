e.prototype.parseBinaryExpression = function () {
                var e = this.lookahead,
                  t = this.inheritCoverGrammar(this.parseExponentiationExpression),
                  r = this.lookahead,
                  n = this.binaryPrecedence(r);
                if (n > 0) {
                  this.nextToken(), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
                  for (var s = [e, this.lookahead], o = t, a = this.isolateCoverGrammar(this.parseExponentiationExpression), c = [o, r.value, a], l = [n]; !((n = this.binaryPrecedence(this.lookahead)) <= 0);) {
                    for (; c.length > 2 && n <= l[l.length - 1];) {
                      a = c.pop();
                      var u = c.pop();
                      l.pop(), o = c.pop(), s.pop();
                      var d = this.startNode(s[s.length - 1]);
                      c.push(this.finalize(d, new i.BinaryExpression(u, o, a)));
                    }
                    c.push(this.nextToken().value), l.push(n), s.push(this.lookahead), c.push(this.isolateCoverGrammar(this.parseExponentiationExpression));
                  }
                  var p = c.length - 1;
                  t = c[p];
                  for (var m = s.pop(); p > 1;) {
                    var h = s.pop(),
                      f = m && m.lineStart;
                    d = this.startNode(h, f), u = c[p - 1], t = this.finalize(d, new i.BinaryExpression(u, c[p - 2], t)), p -= 2, m = h;
                  }
                }
                return t;
              }, e.prototype.parseConditionalExpression = function () {
                var e = this.lookahead,
                  t = this.inheritCoverGrammar(this.parseBinaryExpression);
                if (this.match("?")) {
                  this.nextToken();
                  var r = this.context.allowIn;
                  this.context.allowIn = !0;
                  var n = this.isolateCoverGrammar(this.parseAssignmentExpression);
                  this.context.allowIn = r, this.expect(":");
                  var s = this.isolateCoverGrammar(this.parseAssignmentExpression);
                  t = this.finalize(this.startNode(e), new i.ConditionalExpression(t, n, s)), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
                }
                return t;
              }, e.prototype.checkPatternParam = function (e, t) {
                switch (t.type) {
                  case c.Syntax.Identifier:
                    this.validateParam(e, t, t.name);
                    break;
                  case c.Syntax.RestElement:
                    this.checkPatternParam(e, t.argument);
                    break;
                  case c.Syntax.AssignmentPattern:
                    this.checkPatternParam(e, t.left);
                    break;
                  case c.Syntax.ArrayPattern:
                    for (var r = 0; r < t.elements.length; r++) null !== t.elements[r] && this.checkPatternParam(e, t.elements[r]);
                    break;
                  case c.Syntax.ObjectPattern:
                    for (r = 0; r < t.properties.length; r++) this.checkPatternParam(e, t.properties[r].value);
                }
                e.simple = e.simple && t instanceof i.Identifier;
              }, e.prototype.reinterpretAsCoverFormalsList = function (e) {
                var t,
                  r = [e],
                  n = !1;
                switch (e.type) {
                  case c.Syntax.Identifier:
                    break;
                  case u:
                    r = e.params, n = e.async;
                    break;
                  default:
                    return null;
                }
                t = {
                  simple: !0,
                  paramSet: {}
                };
                for (var s = 0; s < r.length; ++s) (i = r[s]).type === c.Syntax.AssignmentPattern ? i.right.type === c.Syntax.YieldExpression && (i.right.argument && this.throwUnexpectedToken(this.lookahead), i.right.type = c.Syntax.Identifier, i.right.name = "yield", delete i.right.argument, delete i.right.delegate) : n && i.type === c.Syntax.Identifier && "await" === i.name && this.throwUnexpectedToken(this.lookahead), this.checkPatternParam(t, i), r[s] = i;
                if (this.context.strict || !this.context.allowYield) for (s = 0; s < r.length; ++s) {
                  var i;
                  (i = r[s]).type === c.Syntax.YieldExpression && this.throwUnexpectedToken(this.lookahead);
                }
                if (t.message === o.Messages.StrictParamDupe) {
                  var a = this.context.strict ? t.stricted : t.firstRestricted;
                  this.throwUnexpectedToken(a, t.message);
                }
                return {
                  simple: t.simple,
                  params: r,
                  stricted: t.stricted,
                  firstRestricted: t.firstRestricted,
                  message: t.message
                };
              }, e.prototype.parseAssignmentExpression = function () {
                var e;
                if (!this.context.allowYield && this.matchKeyword("yield")) e = this.parseYieldExpression();else {
                  var t = this.lookahead,
                    r = t;
                  if (e = this.parseConditionalExpression(), 3 === r.type && r.lineNumber === this.lookahead.lineNumber && "async" === r.value && (3 === this.lookahead.type || this.matchKeyword("yield"))) {
                    var n = this.parsePrimaryExpression();
                    this.reinterpretExpressionAsPattern(n), e = {
                      type: u,
                      params: [n],
                      async: !0
                    };
                  }
                  if (e.type === u || this.match("=>")) {
                    this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
                    var s = e.async,
                      a = this.reinterpretAsCoverFormalsList(e);
                    if (a) {
                      this.hasLineTerminator && this.tolerateUnexpectedToken(this.lookahead), this.context.firstCoverInitializedNameError = null;
                      var l = this.context.strict,
                        d = this.context.allowStrictDirective;
                      this.context.allowStrictDirective = a.simple;
                      var p = this.context.allowYield,
                        m = this.context.await;
                      this.context.allowYield = !0, this.context.await = s;
                      var h = this.startNode(t);
                      this.expect("=>");
                      var f = void 0;
                      if (this.match("{")) {
                        var g = this.context.allowIn;
                        this.context.allowIn = !0, f = this.parseFunctionSourceElements(), this.context.allowIn = g;
                      } else f = this.isolateCoverGrammar(this.parseAssignmentExpression);
                      var y = f.type !== c.Syntax.BlockStatement;
                      this.context.strict && a.firstRestricted && this.throwUnexpectedToken(a.firstRestricted, a.message), this.context.strict && a.stricted && this.tolerateUnexpectedToken(a.stricted, a.message), e = s ? this.finalize(h, new i.AsyncArrowFunctionExpression(a.params, f, y)) : this.finalize(h, new i.ArrowFunctionExpression(a.params, f, y)), this.context.strict = l, this.context.allowStrictDirective = d, this.context.allowYield = p, this.context.await = m;
                    }
                  } else if (this.matchAssign()) {
                    if (this.context.isAssignmentTarget || this.tolerateError(o.Messages.InvalidLHSInAssignment), this.context.strict && e.type === c.Syntax.Identifier) {
                      var w = e;
                      this.scanner.isRestrictedWord(w.name) && this.tolerateUnexpectedToken(r, o.Messages.StrictLHSAssignment), this.scanner.isStrictModeReservedWord(w.name) && this.tolerateUnexpectedToken(r, o.Messages.StrictReservedWord);
                    }
                    this.match("=") ? this.reinterpretExpressionAsPattern(e) : (this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1);
                    var v = (r = this.nextToken()).value,
                      _ = this.isolateCoverGrammar(this.parseAssignmentExpression);
                    e = this.finalize(this.startNode(t), new i.AssignmentExpression(v, e, _)), this.context.firstCoverInitializedNameError = null;
                  }
                }
                return e;
              }, e.prototype.parseExpression = function () {
                var e = this.lookahead,
                  t = this.isolateCoverGrammar(this.parseAssignmentExpression);
                if (this.match(",")) {
                  var r = [];
                  for (r.push(t); 2 !== this.lookahead.type && this.match(",");) this.nextToken(), r.push(this.isolateCoverGrammar(this.parseAssignmentExpression));
                  t = this.finalize(this.startNode(e), new i.SequenceExpression(r));
                }
                return t;
              }, e.prototype.parseStatementListItem = function () {
                var e;
                if (this.context.isAssignmentTarget = !0, this.context.isBindingElement = !0, 4 === this.lookahead.type) switch (this.lookahead.value) {
                  case "export":
                    this.context.isModule || this.tolerateUnexpectedToken(this.lookahead, o.Messages.IllegalExportDeclaration), e = this.parseExportDeclaration();
                    break;
                  case "import":
                    this.context.isModule || this.tolerateUnexpectedToken(this.lookahead, o.Messages.IllegalImportDeclaration), e = this.parseImportDeclaration();
                    break;
                  case "const":
                    e = this.parseLexicalDeclaration({
                      inFor: !1
                    });
                    break;
                  case "function":
                    e = this.parseFunctionDeclaration();
                    break;
                  case "class":
                    e = this.parseClassDeclaration();
                    break;
                  case "let":
                    e = this.isLexicalDeclaration() ? this.parseLexicalDeclaration({
                      inFor: !1
                    }) : this.parseStatement();
                    break;
                  default:
                    e = this.parseStatement();
                } else e = this.parseStatement();
                return e;
              }, e.prototype.parseBlock = function () {
                var e = this.createNode();
                this.expect("{");
                for (var t = []; !this.match("}");) t.push(this.parseStatementListItem());
                return this.expect("}"), this.finalize(e, new i.BlockStatement(t));
              }, e.prototype.parseLexicalBinding = function (e, t) {
                var r = this.createNode(),
                  n = this.parsePattern([], e);
                this.context.strict && n.type === c.Syntax.Identifier && this.scanner.isRestrictedWord(n.name) && this.tolerateError(o.Messages.StrictVarName);
                var s = null;
                return "const" === e ? this.matchKeyword("in") || this.matchContextualKeyword("of") || (this.match("=") ? (this.nextToken(), s = this.isolateCoverGrammar(this.parseAssignmentExpression)) : this.throwError(o.Messages.DeclarationMissingInitializer, "const")) : (!t.inFor && n.type !== c.Syntax.Identifier || this.match("=")) && (this.expect("="), s = this.isolateCoverGrammar(this.parseAssignmentExpression)), this.finalize(r, new i.VariableDeclarator(n, s));
              }, e.prototype.parseBindingList = function (e, t) {
                for (var r = [this.parseLexicalBinding(e, t)]; this.match(",");) this.nextToken(), r.push(this.parseLexicalBinding(e, t));
                return r;
              }, e.prototype.isLexicalDeclaration = function () {
                var e = this.scanner.saveState();
                this.scanner.scanComments();
                var t = this.scanner.lex();
                return this.scanner.restoreState(e), 3 === t.type || 7 === t.type && "[" === t.value || 7 === t.type && "{" === t.value || 4 === t.type && "let" === t.value || 4 === t.type && "yield" === t.value;
              }, e.prototype.parseLexicalDeclaration = function (e) {
                var t = this.createNode(),
                  r = this.nextToken().value;
                n.assert("let" === r || "const" === r, "Lexical declaration must be either let or const");
                var s = this.parseBindingList(r, e);
                return this.consumeSemicolon(), this.finalize(t, new i.VariableDeclaration(s, r));
              }, e.prototype.parseBindingRestElement = function (e, t) {
                var r = this.createNode();
                this.expect("...");
                var n = this.parsePattern(e, t);
                return this.finalize(r, new i.RestElement(n));
              }, e.prototype.parseArrayPattern = function (e, t) {
                var r = this.createNode();
                this.expect("[");
                for (var n = []; !this.match("]");) if (this.match(",")) this.nextToken(), n.push(null);else {
                  if (this.match("...")) {
                    n.push(this.parseBindingRestElement(e, t));
                    break;
                  }
                  n.push(this.parsePatternWithDefault(e, t)), this.match("]") || this.expect(",");
                }
                return this.expect("]"), this.finalize(r, new i.ArrayPattern(n));
              }, e.prototype.parsePropertyPattern = function (e, t) {
                var r,
                  n,
                  s = this.createNode(),
                  o = !1,
                  a = !1;
                if (3 === this.lookahead.type) {
                  var c = this.lookahead;
                  r = this.parseVariableIdentifier();
                  var l = this.finalize(s, new i.Identifier(c.value));
                  if (this.match("=")) {
                    e.push(c), a = !0, this.nextToken();
                    var u = this.parseAssignmentExpression();
                    n = this.finalize(this.startNode(c), new i.AssignmentPattern(l, u));
                  } else this.match(":") ? (this.expect(":"), n = this.parsePatternWithDefault(e, t)) : (e.push(c), a = !0, n = l);
                } else o = this.match("["), r = this.parseObjectPropertyKey(), this.expect(":"), n = this.parsePatternWithDefault(e, t);
                return this.finalize(s, new i.Property("init", r, o, n, !1, a));
              }, e.prototype.parseObjectPattern = function (e, t) {
                var r = this.createNode(),
                  n = [];
                for (this.expect("{"); !this.match("}");) n.push(this.parsePropertyPattern(e, t)), this.match("}") || this.expect(",");
                return this.expect("}"), this.finalize(r, new i.ObjectPattern(n));
              }, e.prototype.parsePattern = function (e, t) {
                var r;
                return this.match("[") ? r = this.parseArrayPattern(e, t) : this.match("{") ? r = this.parseObjectPattern(e, t) : (!this.matchKeyword("let") || "const" !== t && "let" !== t || this.tolerateUnexpectedToken(this.lookahead, o.Messages.LetInLexicalBinding), e.push(this.lookahead), r = this.parseVariableIdentifier(t)), r;
              }, e.prototype.parsePatternWithDefault = function (e, t) {
                var r = this.lookahead,
                  n = this.parsePattern(e, t);
                if (this.match("=")) {
                  this.nextToken();
                  var s = this.context.allowYield;
                  this.context.allowYield = !0;
                  var o = this.isolateCoverGrammar(this.parseAssignmentExpression);
                  this.context.allowYield = s, n = this.finalize(this.startNode(r), new i.AssignmentPattern(n, o));
                }
                return n;
              }, e.prototype.parseVariableIdentifier = function (e) {
                var t = this.createNode(),
                  r = this.nextToken();
                return 4 === r.type && "yield" === r.value ? this.context.strict ? this.tolerateUnexpectedToken(r, o.Messages.StrictReservedWord) : this.context.allowYield || this.throwUnexpectedToken(r) : 3 !== r.type ? this.context.strict && 4 === r.type && this.scanner.isStrictModeReservedWord(r.value) ? this.tolerateUnexpectedToken(r, o.Messages.StrictReservedWord) : (this.context.strict || "let" !== r.value || "var" !== e) && this.throwUnexpectedToken(r) : (this.context.isModule || this.context.await) && 3 === r.type && "await" === r.value && this.tolerateUnexpectedToken(r), this.finalize(t, new i.Identifier(r.value));
              }, e.prototype.parseVariableDeclaration = function (e) {
                var t = this.createNode(),
                  r = this.parsePattern([], "var");
                this.context.strict && r.type === c.Syntax.Identifier && this.scanner.isRestrictedWord(r.name) && this.tolerateError(o.Messages.StrictVarName);
                var n = null;
                return this.match("=") ? (this.nextToken(), n = this.isolateCoverGrammar(this.parseAssignmentExpression)) : r.type === c.Syntax.Identifier || e.inFor || this.expect("="), this.finalize(t, new i.VariableDeclarator(r, n));
              }, e.prototype.parseVariableDeclarationList = function (e) {
                var t = {
                    inFor: e.inFor
                  },
                  r = [];
                for (r.push(this.parseVariableDeclaration(t)); this.match(",");) this.nextToken(), r.push(this.parseVariableDeclaration(t));
                return r;
              }, e.prototype.parseVariableStatement = function () {
                var e = this.createNode();
                this.expectKeyword("var");
                var t = this.parseVariableDeclarationList({
                  inFor: !1
                });
                return this.consumeSemicolon(), this.finalize(e, new i.VariableDeclaration(t, "var"));
              }, e.prototype.parseEmptyStatement = function () {
                var e = this.createNode();
                return this.expect(";"), this.finalize(e, new i.EmptyStatement());
              }, e.prototype.parseExpressionStatement = function () {
                var e = this.createNode(),
                  t = this.parseExpression();
                return this.consumeSemicolon(), this.finalize(e, new i.ExpressionStatement(t));
              }, e.prototype.parseIfClause = function () {
                return this.context.strict && this.matchKeyword("function") && this.tolerateError(o.Messages.StrictFunction), this.parseStatement();
              }, e.prototype.parseIfStatement = function () {
                var e,
                  t = this.createNode(),
                  r = null;
                this.expectKeyword("if"), this.expect("(");
                var n = this.parseExpression();
                return !this.match(")") && this.config.tolerant ? (this.tolerateUnexpectedToken(this.nextToken()), e = this.finalize(this.createNode(), new i.EmptyStatement())) : (this.expect(")"), e = this.parseIfClause(), this.matchKeyword("else") && (this.nextToken(), r = this.parseIfClause())), this.finalize(t, new i.IfStatement(n, e, r));
              }, e.prototype.parseDoWhileStatement = function () {
                var e = this.createNode();
                this.expectKeyword("do");
                var t = this.context.inIteration;
                this.context.inIteration = !0;
                var r = this.parseStatement();
                this.context.inIteration = t, this.expectKeyword("while"), this.expect("(");
                var n = this.parseExpression();
                return !this.match(")") && this.config.tolerant ? this.tolerateUnexpectedToken(this.nextToken()) : (this.expect(")"), this.match(";") && this.nextToken()), this.finalize(e, new i.DoWhileStatement(r, n));
              }, e.prototype.parseWhileStatement = function () {
                var e,
                  t = this.createNode();
                this.expectKeyword("while"), this.expect("(");
                var r = this.parseExpression();
                if (!this.match(")") && this.config.tolerant) this.tolerateUnexpectedToken(this.nextToken()), e = this.finalize(this.createNode(), new i.EmptyStatement());else {
                  this.expect(")");
                  var n = this.context.inIteration;
                  this.context.inIteration = !0, e = this.parseStatement(), this.context.inIteration = n;
                }
                return this.finalize(t, new i.WhileStatement(r, e));
              }, e.prototype.parseForStatement = function () {
                var e,
                  t,
                  r,
                  n = null,
                  s = null,
                  a = null,
                  l = !0,
                  u = this.createNode();
                if (this.expectKeyword("for"), this.expect("("), this.match(";")) this.nextToken();else if (this.matchKeyword("var")) {
                  n = this.createNode(), this.nextToken();
                  var d = this.context.allowIn;
                  this.context.allowIn = !1;
                  var p = this.parseVariableDeclarationList({
                    inFor: !0
                  });
                  if (this.context.allowIn = d, 1 === p.length && this.matchKeyword("in")) {
                    var m = p[0];
                    m.init && (m.id.type === c.Syntax.ArrayPattern || m.id.type === c.Syntax.ObjectPattern || this.context.strict) && this.tolerateError(o.Messages.ForInOfLoopInitializer, "for-in"), n = this.finalize(n, new i.VariableDeclaration(p, "var")), this.nextToken(), e = n, t = this.parseExpression(), n = null;
                  } else 1 === p.length && null === p[0].init && this.matchContextualKeyword("of") ? (n = this.finalize(n, new i.VariableDeclaration(p, "var")), this.nextToken(), e = n, t = this.parseAssignmentExpression(), n = null, l = !1) : (n = this.finalize(n, new i.VariableDeclaration(p, "var")), this.expect(";"));
                } else if (this.matchKeyword("const") || this.matchKeyword("let")) {
                  n = this.createNode();
                  var h = this.nextToken().value;
                  this.context.strict || "in" !== this.lookahead.value ? (d = this.context.allowIn, this.context.allowIn = !1, p = this.parseBindingList(h, {
                    inFor: !0
                  }), this.context.allowIn = d, 1 === p.length && null === p[0].init && this.matchKeyword("in") ? (n = this.finalize(n, new i.VariableDeclaration(p, h)), this.nextToken(), e = n, t = this.parseExpression(), n = null) : 1 === p.length && null === p[0].init && this.matchContextualKeyword("of") ? (n = this.finalize(n, new i.VariableDeclaration(p, h)), this.nextToken(), e = n, t = this.parseAssignmentExpression(), n = null, l = !1) : (this.consumeSemicolon(), n = this.finalize(n, new i.VariableDeclaration(p, h)))) : (n = this.finalize(n, new i.Identifier(h)), this.nextToken(), e = n, t = this.parseExpression(), n = null);
                } else {
                  var f = this.lookahead;
                  if (d = this.context.allowIn, this.context.allowIn = !1, n = this.inheritCoverGrammar(this.parseAssignmentExpression), this.context.allowIn = d, this.matchKeyword("in")) this.context.isAssignmentTarget && n.type !== c.Syntax.AssignmentExpression || this.tolerateError(o.Messages.InvalidLHSInForIn), this.nextToken(), this.reinterpretExpressionAsPattern(n), e = n, t = this.parseExpression(), n = null;else if (this.matchContextualKeyword("of")) this.context.isAssignmentTarget && n.type !== c.Syntax.AssignmentExpression || this.tolerateError(o.Messages.InvalidLHSInForLoop), this.nextToken(), this.reinterpretExpressionAsPattern(n), e = n, t = this.parseAssignmentExpression(), n = null, l = !1;else {
                    if (this.match(",")) {
                      for (var g = [n]; this.match(",");) this.nextToken(), g.push(this.isolateCoverGrammar(this.parseAssignmentExpression));
                      n = this.finalize(this.startNode(f), new i.SequenceExpression(g));
                    }
                    this.expect(";");
                  }
                }
                if (void 0 === e && (this.match(";") || (s = this.parseExpression()), this.expect(";"), this.match(")") || (a = this.parseExpression())), !this.match(")") && this.config.tolerant) this.tolerateUnexpectedToken(this.nextToken()), r = this.finalize(this.createNode(), new i.EmptyStatement());else {
                  this.expect(")");
                  var y = this.context.inIteration;
                  this.context.inIteration = !0, r = this.isolateCoverGrammar(this.parseStatement), this.context.inIteration = y;
                }
                return void 0 === e ? this.finalize(u, new i.ForStatement(n, s, a, r)) : l ? this.finalize(u, new i.ForInStatement(e, t, r)) : this.finalize(u, new i.ForOfStatement(e, t, r));
              }, e.prototype.parseContinueStatement = function () {
                var e = this.createNode();
                this.expectKeyword("continue");
                var t = null;
                if (3 === this.lookahead.type && !this.hasLineTerminator) {
                  var r = this.parseVariableIdentifier();
                  t = r;
                  var n = "$" + r.name;
                  Object.prototype.hasOwnProperty.call(this.context.labelSet, n) || this.throwError(o.Messages.UnknownLabel, r.name);
                }
                return this.consumeSemicolon(), null !== t || this.context.inIteration || this.throwError(o.Messages.IllegalContinue), this.finalize(e, new i.ContinueStatement(t));
              }, e.prototype.parseBreakStatement = function () {
                var e = this.createNode();
                this.expectKeyword("break");
                var t = null;
                if (3 === this.lookahead.type && !this.hasLineTerminator) {
                  var r = this.parseVariableIdentifier(),
                    n = "$" + r.name;
                  Object.prototype.hasOwnProperty.call(this.context.labelSet, n) || this.throwError(o.Messages.UnknownLabel, r.name), t = r;
                }
                return this.consumeSemicolon(), null !== t || this.context.inIteration || this.context.inSwitch || this.throwError(o.Messages.IllegalBreak), this.finalize(e, new i.BreakStatement(t));
              }, e.prototype.parseReturnStatement = function () {
                this.context.inFunctionBody || this.tolerateError(o.Messages.IllegalReturn);
                var e = this.createNode();
                this.expectKeyword("return");
                var t = (this.match(";") || this.match("}") || this.hasLineTerminator || 2 === this.lookahead.type) && 8 !== this.lookahead.type && 10 !== this.lookahead.type ? null : this.parseExpression();
                return this.consumeSemicolon(), this.finalize(e, new i.ReturnStatement(t));
              }, e.prototype.parseWithStatement = function () {
                this.context.strict && this.tolerateError(o.Messages.StrictModeWith);
                var e,
                  t = this.createNode();
                this.expectKeyword("with"), this.expect("(");
                var r = this.parseExpression();
                return !this.match(")") && this.config.tolerant ? (this.tolerateUnexpectedToken(this.nextToken()), e = this.finalize(this.createNode(), new i.EmptyStatement())) : (this.expect(")"), e = this.parseStatement()), this.finalize(t, new i.WithStatement(r, e));
              }, e.prototype.parseSwitchCase = function () {
                var e,
                  t = this.createNode();
                this.matchKeyword("default") ? (this.nextToken(), e = null) : (this.expectKeyword("case"), e = this.parseExpression()), this.expect(":");
                for (var r = []; !(this.match("}") || this.matchKeyword("default") || this.matchKeyword("case"));) r.push(this.parseStatementListItem());
                return this.finalize(t, new i.SwitchCase(e, r));
              }, e.prototype.parseSwitchStatement = function () {
                var e = this.createNode();
                this.expectKeyword("switch"), this.expect("(");
                var t = this.parseExpression();
                this.expect(")");
                var r = this.context.inSwitch;
                this.context.inSwitch = !0;
                var n = [],
                  s = !1;
                for (this.expect("{"); !this.match("}");) {
                  var a = this.parseSwitchCase();
                  null === a.test && (s && this.throwError(o.Messages.MultipleDefaultsInSwitch), s = !0), n.push(a);
                }
                return this.expect("}"), this.context.inSwitch = r, this.finalize(e, new i.SwitchStatement(t, n));
              }, e.prototype.parseLabelledStatement = function () {
                var e,
                  t = this.createNode(),
                  r = this.parseExpression();
                if (r.type === c.Syntax.Identifier && this.match(":")) {
                  this.nextToken();
                  var n = r,
                    s = "$" + n.name;
                  Object.prototype.hasOwnProperty.call(this.context.labelSet, s) && this.throwError(o.Messages.Redeclaration, "Label", n.name), this.context.labelSet[s] = !0;
                  var a = void 0;
                  if (this.matchKeyword("class")) this.tolerateUnexpectedToken(this.lookahead), a = this.parseClassDeclaration();else if (this.matchKeyword("function")) {
                    var l = this.lookahead,
                      u = this.parseFunctionDeclaration();
                    this.context.strict ? this.tolerateUnexpectedToken(l, o.Messages.StrictFunction) : u.generator && this.tolerateUnexpectedToken(l, o.Messages.GeneratorInLegacyContext), a = u;
                  } else a = this.parseStatement();
                  delete this.context.labelSet[s], e = new i.LabeledStatement(n, a);
                } else this.consumeSemicolon(), e = new i.ExpressionStatement(r);
                return this.finalize(t, e);
              }, e.prototype.parseThrowStatement = function () {
                var e = this.createNode();
                this.expectKeyword("throw"), this.hasLineTerminator && this.throwError(o.Messages.NewlineAfterThrow);
                var t = this.parseExpression();
                return this.consumeSemicolon(), this.finalize(e, new i.ThrowStatement(t));
              }, e.prototype.parseCatchClause = function () {
                var e = this.createNode();
                this.expectKeyword("catch"), this.expect("("), this.match(")") && this.throwUnexpectedToken(this.lookahead);
                for (var t = [], r = this.parsePattern(t), n = {}, s = 0; s < t.length; s++) {
                  var a = "$" + t[s].value;
                  Object.prototype.hasOwnProperty.call(n, a) && this.tolerateError(o.Messages.DuplicateBinding, t[s].value), n[a] = !0;
                }
                this.context.strict && r.type === c.Syntax.Identifier && this.scanner.isRestrictedWord(r.name) && this.tolerateError(o.Messages.StrictCatchVariable), this.expect(")");
                var l = this.parseBlock();
                return this.finalize(e, new i.CatchClause(r, l));
              }, e.prototype.parseFinallyClause = function () {
                return this.expectKeyword("finally"), this.parseBlock();
              }, e.prototype.parseTryStatement = function () {
                var e = this.createNode();
                this.expectKeyword("try");
                var t = this.parseBlock(),
                  r = this.matchKeyword("catch") ? this.parseCatchClause() : null,
                  n = this.matchKeyword("finally") ? this.parseFinallyClause() : null;
                return r || n || this.throwError(o.Messages.NoCatchOrFinally), this.finalize(e, new i.TryStatement(t, r, n));
              }, e.prototype.parseDebuggerStatement = function () {
                var e = this.createNode();
                return this.expectKeyword("debugger"), this.consumeSemicolon(), this.finalize(e, new i.DebuggerStatement());
              }, e.prototype.parseStatement = function () {
                var e;
                switch (this.lookahead.type) {
                  case 1:
                  case 5:
                  case 6:
                  case 8:
                  case 10:
                  case 9:
                    e = this.parseExpressionStatement();
                    break;
                  case 7:
                    var t = this.lookahead.value;
                    e = "{" === t ? this.parseBlock() : "(" === t ? this.parseExpressionStatement() : ";" === t ? this.parseEmptyStatement() : this.parseExpressionStatement();
                    break;
                  case 3:
                    e = this.matchAsyncFunction() ? this.parseFunctionDeclaration() : this.parseLabelledStatement();
                    break;
                  case 4:
                    switch (this.lookahead.value) {
                      case "break":
                        e = this.parseBreakStatement();
                        break;
                      case "continue":
                        e = this.parseContinueStatement();
                        break;
                      case "debugger":
                        e = this.parseDebuggerStatement();
                        break;
                      case "do":
                        e = this.parseDoWhileStatement();
                        break;
                      case "for":
                        e = this.parseForStatement();
                        break;
                      case "function":
                        e = this.parseFunctionDeclaration();
                        break;
                      case "if":
                        e = this.parseIfStatement();
                        break;
                      case "return":
                        e = this.parseReturnStatement();
                        break;
                      case "switch":
                        e = this.parseSwitchStatement();
                        break;
                      case "throw":
                        e = this.parseThrowStatement();
                        break;
                      case "try":
                        e = this.parseTryStatement();
                        break;
                      case "var":
                        e = this.parseVariableStatement();
                        break;
                      case "while":
                        e = this.parseWhileStatement();
                        break;
                      case "with":
                        e = this.parseWithStatement();
                        break;
                      default:
                        e = this.parseExpressionStatement();
                    }
                    break;
                  default:
                    e = this.throwUnexpectedToken(this.lookahead);
                }
                return e;
              }, e.prototype.parseFunctionSourceElements = function () {
                var e = this.createNode();
                this.expect("{");
                var t = this.parseDirectivePrologues(),
                  r = this.context.labelSet,
                  n = this.context.inIteration,
                  s = this.context.inSwitch,
                  o = this.context.inFunctionBody;
                for (this.context.labelSet = {}, this.context.inIteration = !1, this.context.inSwitch = !1, this.context.inFunctionBody = !0; 2 !== this.lookahead.type && !this.match("}");) t.push(this.parseStatementListItem());
                return this.expect("}"), this.context.labelSet = r, this.context.inIteration = n, this.context.inSwitch = s, this.context.inFunctionBody = o, this.finalize(e, new i.BlockStatement(t));
              }