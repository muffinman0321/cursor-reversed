e.prototype.throwError = function (e) {
                for (var t = [], r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
                var s = Array.prototype.slice.call(arguments, 1),
                  o = e.replace(/%(\d)/g, (function (e, t) {
                    return n.assert(t < s.length, "Message reference must be in range"), s[t];
                  })),
                  i = this.lastMarker.index,
                  a = this.lastMarker.line,
                  c = this.lastMarker.column + 1;
                throw this.errorHandler.createError(i, a, c, o);
              }, e.prototype.tolerateError = function (e) {
                for (var t = [], r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
                var s = Array.prototype.slice.call(arguments, 1),
                  o = e.replace(/%(\d)/g, (function (e, t) {
                    return n.assert(t < s.length, "Message reference must be in range"), s[t];
                  })),
                  i = this.lastMarker.index,
                  a = this.scanner.lineNumber,
                  c = this.lastMarker.column + 1;
                this.errorHandler.tolerateError(i, a, c, o);
              }, e.prototype.unexpectedTokenError = function (e, t) {
                var r,
                  n = t || o.Messages.UnexpectedToken;
                if (e ? (t || (n = 2 === e.type ? o.Messages.UnexpectedEOS : 3 === e.type ? o.Messages.UnexpectedIdentifier : 6 === e.type ? o.Messages.UnexpectedNumber : 8 === e.type ? o.Messages.UnexpectedString : 10 === e.type ? o.Messages.UnexpectedTemplate : o.Messages.UnexpectedToken, 4 === e.type && (this.scanner.isFutureReservedWord(e.value) ? n = o.Messages.UnexpectedReserved : this.context.strict && this.scanner.isStrictModeReservedWord(e.value) && (n = o.Messages.StrictReservedWord))), r = e.value) : r = "ILLEGAL", n = n.replace("%0", r), e && "number" == typeof e.lineNumber) {
                  var s = e.start,
                    i = e.lineNumber,
                    a = this.lastMarker.index - this.lastMarker.column,
                    c = e.start - a + 1;
                  return this.errorHandler.createError(s, i, c, n);
                }
                return s = this.lastMarker.index, i = this.lastMarker.line, c = this.lastMarker.column + 1, this.errorHandler.createError(s, i, c, n);
              }, e.prototype.throwUnexpectedToken = function (e, t) {
                throw this.unexpectedTokenError(e, t);
              }, e.prototype.tolerateUnexpectedToken = function (e, t) {
                this.errorHandler.tolerate(this.unexpectedTokenError(e, t));
              }, e.prototype.collectComments = function () {
                if (this.config.comment) {
                  var e = this.scanner.scanComments();
                  if (e.length > 0 && this.delegate) for (var t = 0; t < e.length; ++t) {
                    var r = e[t],
                      n = void 0;
                    n = {
                      type: r.multiLine ? "BlockComment" : "LineComment",
                      value: this.scanner.source.slice(r.slice[0], r.slice[1])
                    }, this.config.range && (n.range = r.range), this.config.loc && (n.loc = r.loc);
                    var s = {
                      start: {
                        line: r.loc.start.line,
                        column: r.loc.start.column,
                        offset: r.range[0]
                      },
                      end: {
                        line: r.loc.end.line,
                        column: r.loc.end.column,
                        offset: r.range[1]
                      }
                    };
                    this.delegate(n, s);
                  }
                } else this.scanner.scanComments();
              }, e.prototype.getTokenRaw = function (e) {
                return this.scanner.source.slice(e.start, e.end);
              }, e.prototype.convertToken = function (e) {
                var t = {
                  type: l.TokenName[e.type],
                  value: this.getTokenRaw(e)
                };
                if (this.config.range && (t.range = [e.start, e.end]), this.config.loc && (t.loc = {
                  start: {
                    line: this.startMarker.line,
                    column: this.startMarker.column
                  },
                  end: {
                    line: this.scanner.lineNumber,
                    column: this.scanner.index - this.scanner.lineStart
                  }
                }), 9 === e.type) {
                  var r = e.pattern,
                    n = e.flags;
                  t.regex = {
                    pattern: r,
                    flags: n
                  };
                }
                return t;
              }, e.prototype.nextToken = function () {
                var e = this.lookahead;
                this.lastMarker.index = this.scanner.index, this.lastMarker.line = this.scanner.lineNumber, this.lastMarker.column = this.scanner.index - this.scanner.lineStart, this.collectComments(), this.scanner.index !== this.startMarker.index && (this.startMarker.index = this.scanner.index, this.startMarker.line = this.scanner.lineNumber, this.startMarker.column = this.scanner.index - this.scanner.lineStart);
                var t = this.scanner.lex();
                return this.hasLineTerminator = e.lineNumber !== t.lineNumber, t && this.context.strict && 3 === t.type && this.scanner.isStrictModeReservedWord(t.value) && (t.type = 4), this.lookahead = t, this.config.tokens && 2 !== t.type && this.tokens.push(this.convertToken(t)), e;
              }, e.prototype.nextRegexToken = function () {
                this.collectComments();
                var e = this.scanner.scanRegExp();
                return this.config.tokens && (this.tokens.pop(), this.tokens.push(this.convertToken(e))), this.lookahead = e, this.nextToken(), e;
              }, e.prototype.createNode = function () {
                return {
                  index: this.startMarker.index,
                  line: this.startMarker.line,
                  column: this.startMarker.column
                };
              }, e.prototype.startNode = function (e, t) {
                void 0 === t && (t = 0);
                var r = e.start - e.lineStart,
                  n = e.lineNumber;
                return r < 0 && (r += t, n--), {
                  index: e.start,
                  line: n,
                  column: r
                };
              }, e.prototype.finalize = function (e, t) {
                if (this.config.range && (t.range = [e.index, this.lastMarker.index]), this.config.loc && (t.loc = {
                  start: {
                    line: e.line,
                    column: e.column
                  },
                  end: {
                    line: this.lastMarker.line,
                    column: this.lastMarker.column
                  }
                }, this.config.source && (t.loc.source = this.config.source)), this.delegate) {
                  var r = {
                    start: {
                      line: e.line,
                      column: e.column,
                      offset: e.index
                    },
                    end: {
                      line: this.lastMarker.line,
                      column: this.lastMarker.column,
                      offset: this.lastMarker.index
                    }
                  };
                  this.delegate(t, r);
                }
                return t;
              }, e.prototype.expect = function (e) {
                var t = this.nextToken();
                7 === t.type && t.value === e || this.throwUnexpectedToken(t);
              }, e.prototype.expectCommaSeparator = function () {
                if (this.config.tolerant) {
                  var e = this.lookahead;
                  7 === e.type && "," === e.value ? this.nextToken() : 7 === e.type && ";" === e.value ? (this.nextToken(), this.tolerateUnexpectedToken(e)) : this.tolerateUnexpectedToken(e, o.Messages.UnexpectedToken);
                } else this.expect(",");
              }, e.prototype.expectKeyword = function (e) {
                var t = this.nextToken();
                4 === t.type && t.value === e || this.throwUnexpectedToken(t);
              }, e.prototype.match = function (e) {
                return 7 === this.lookahead.type && this.lookahead.value === e;
              }, e.prototype.matchKeyword = function (e) {
                return 4 === this.lookahead.type && this.lookahead.value === e;
              }, e.prototype.matchContextualKeyword = function (e) {
                return 3 === this.lookahead.type && this.lookahead.value === e;
              }, e.prototype.matchAssign = function () {
                if (7 !== this.lookahead.type) return !1;
                var e = this.lookahead.value;
                return "=" === e || "*=" === e || "**=" === e || "/=" === e || "%=" === e || "+=" === e || "-=" === e || "<<=" === e || ">>=" === e || ">>>=" === e || "&=" === e || "^=" === e || "|=" === e;
              }, e.prototype.isolateCoverGrammar = function (e) {
                var t = this.context.isBindingElement,
                  r = this.context.isAssignmentTarget,
                  n = this.context.firstCoverInitializedNameError;
                this.context.isBindingElement = !0, this.context.isAssignmentTarget = !0, this.context.firstCoverInitializedNameError = null;
                var s = e.call(this);
                return null !== this.context.firstCoverInitializedNameError && this.throwUnexpectedToken(this.context.firstCoverInitializedNameError), this.context.isBindingElement = t, this.context.isAssignmentTarget = r, this.context.firstCoverInitializedNameError = n, s;
              }, e.prototype.inheritCoverGrammar = function (e) {
                var t = this.context.isBindingElement,
                  r = this.context.isAssignmentTarget,
                  n = this.context.firstCoverInitializedNameError;
                this.context.isBindingElement = !0, this.context.isAssignmentTarget = !0, this.context.firstCoverInitializedNameError = null;
                var s = e.call(this);
                return this.context.isBindingElement = this.context.isBindingElement && t, this.context.isAssignmentTarget = this.context.isAssignmentTarget && r, this.context.firstCoverInitializedNameError = n || this.context.firstCoverInitializedNameError, s;
              }, e.prototype.consumeSemicolon = function () {
                this.match(";") ? this.nextToken() : this.hasLineTerminator || (2 === this.lookahead.type || this.match("}") || this.throwUnexpectedToken(this.lookahead), this.lastMarker.index = this.startMarker.index, this.lastMarker.line = this.startMarker.line, this.lastMarker.column = this.startMarker.column);
              }, e.prototype.parsePrimaryExpression = function () {
                var e,
                  t,
                  r,
                  n = this.createNode();
                switch (this.lookahead.type) {
                  case 3:
                    (this.context.isModule || this.context.await) && "await" === this.lookahead.value && this.tolerateUnexpectedToken(this.lookahead), e = this.matchAsyncFunction() ? this.parseFunctionExpression() : this.finalize(n, new i.Identifier(this.nextToken().value));
                    break;
                  case 6:
                  case 8:
                    this.context.strict && this.lookahead.octal && this.tolerateUnexpectedToken(this.lookahead, o.Messages.StrictOctalLiteral), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, t = this.nextToken(), r = this.getTokenRaw(t), e = this.finalize(n, new i.Literal(t.value, r));
                    break;
                  case 1:
                    this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, t = this.nextToken(), r = this.getTokenRaw(t), e = this.finalize(n, new i.Literal("true" === t.value, r));
                    break;
                  case 5:
                    this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, t = this.nextToken(), r = this.getTokenRaw(t), e = this.finalize(n, new i.Literal(null, r));
                    break;
                  case 10:
                    e = this.parseTemplateLiteral();
                    break;
                  case 7:
                    switch (this.lookahead.value) {
                      case "(":
                        this.context.isBindingElement = !1, e = this.inheritCoverGrammar(this.parseGroupExpression);
                        break;
                      case "[":
                        e = this.inheritCoverGrammar(this.parseArrayInitializer);
                        break;
                      case "{":
                        e = this.inheritCoverGrammar(this.parseObjectInitializer);
                        break;
                      case "/":
                      case "/=":
                        this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, this.scanner.index = this.startMarker.index, t = this.nextRegexToken(), r = this.getTokenRaw(t), e = this.finalize(n, new i.RegexLiteral(t.regex, r, t.pattern, t.flags));
                        break;
                      default:
                        e = this.throwUnexpectedToken(this.nextToken());
                    }
                    break;
                  case 4:
                    !this.context.strict && this.context.allowYield && this.matchKeyword("yield") ? e = this.parseIdentifierName() : !this.context.strict && this.matchKeyword("let") ? e = this.finalize(n, new i.Identifier(this.nextToken().value)) : (this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, this.matchKeyword("function") ? e = this.parseFunctionExpression() : this.matchKeyword("this") ? (this.nextToken(), e = this.finalize(n, new i.ThisExpression())) : e = this.matchKeyword("class") ? this.parseClassExpression() : this.throwUnexpectedToken(this.nextToken()));
                    break;
                  default:
                    e = this.throwUnexpectedToken(this.nextToken());
                }
                return e;
              }, e.prototype.parseSpreadElement = function () {
                var e = this.createNode();
                this.expect("...");
                var t = this.inheritCoverGrammar(this.parseAssignmentExpression);
                return this.finalize(e, new i.SpreadElement(t));
              }, e.prototype.parseArrayInitializer = function () {
                var e = this.createNode(),
                  t = [];
                for (this.expect("["); !this.match("]");) if (this.match(",")) this.nextToken(), t.push(null);else if (this.match("...")) {
                  var r = this.parseSpreadElement();
                  this.match("]") || (this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1, this.expect(",")), t.push(r);
                } else t.push(this.inheritCoverGrammar(this.parseAssignmentExpression)), this.match("]") || this.expect(",");
                return this.expect("]"), this.finalize(e, new i.ArrayExpression(t));
              }, e.prototype.parsePropertyMethod = function (e) {
                this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
                var t = this.context.strict,
                  r = this.context.allowStrictDirective;
                this.context.allowStrictDirective = e.simple;
                var n = this.isolateCoverGrammar(this.parseFunctionSourceElements);
                return this.context.strict && e.firstRestricted && this.tolerateUnexpectedToken(e.firstRestricted, e.message), this.context.strict && e.stricted && this.tolerateUnexpectedToken(e.stricted, e.message), this.context.strict = t, this.context.allowStrictDirective = r, n;
              }, e.prototype.parsePropertyMethodFunction = function () {
                var e = this.createNode(),
                  t = this.context.allowYield;
                this.context.allowYield = !0;
                var r = this.parseFormalParameters(),
                  n = this.parsePropertyMethod(r);
                return this.context.allowYield = t, this.finalize(e, new i.FunctionExpression(null, r.params, n, !1));
              }, e.prototype.parsePropertyMethodAsyncFunction = function () {
                var e = this.createNode(),
                  t = this.context.allowYield,
                  r = this.context.await;
                this.context.allowYield = !1, this.context.await = !0;
                var n = this.parseFormalParameters(),
                  s = this.parsePropertyMethod(n);
                return this.context.allowYield = t, this.context.await = r, this.finalize(e, new i.AsyncFunctionExpression(null, n.params, s));
              }, e.prototype.parseObjectPropertyKey = function () {
                var e,
                  t = this.createNode(),
                  r = this.nextToken();
                switch (r.type) {
                  case 8:
                  case 6:
                    this.context.strict && r.octal && this.tolerateUnexpectedToken(r, o.Messages.StrictOctalLiteral);
                    var n = this.getTokenRaw(r);
                    e = this.finalize(t, new i.Literal(r.value, n));
                    break;
                  case 3:
                  case 1:
                  case 5:
                  case 4:
                    e = this.finalize(t, new i.Identifier(r.value));
                    break;
                  case 7:
                    "[" === r.value ? (e = this.isolateCoverGrammar(this.parseAssignmentExpression), this.expect("]")) : e = this.throwUnexpectedToken(r);
                    break;
                  default:
                    e = this.throwUnexpectedToken(r);
                }
                return e;
              }, e.prototype.isPropertyKey = function (e, t) {
                return e.type === c.Syntax.Identifier && e.name === t || e.type === c.Syntax.Literal && e.value === t;
              }, e.prototype.parseObjectProperty = function (e) {
                var t,
                  r = this.createNode(),
                  n = this.lookahead,
                  s = null,
                  a = null,
                  c = !1,
                  l = !1,
                  u = !1,
                  d = !1;
                if (3 === n.type) {
                  var p = n.value;
                  this.nextToken(), c = this.match("["), s = (d = !(this.hasLineTerminator || "async" !== p || this.match(":") || this.match("(") || this.match("*") || this.match(","))) ? this.parseObjectPropertyKey() : this.finalize(r, new i.Identifier(p));
                } else this.match("*") ? this.nextToken() : (c = this.match("["), s = this.parseObjectPropertyKey());
                var m = this.qualifiedPropertyName(this.lookahead);
                if (3 === n.type && !d && "get" === n.value && m) t = "get", c = this.match("["), s = this.parseObjectPropertyKey(), this.context.allowYield = !1, a = this.parseGetterMethod();else if (3 === n.type && !d && "set" === n.value && m) t = "set", c = this.match("["), s = this.parseObjectPropertyKey(), a = this.parseSetterMethod();else if (7 === n.type && "*" === n.value && m) t = "init", c = this.match("["), s = this.parseObjectPropertyKey(), a = this.parseGeneratorMethod(), l = !0;else if (s || this.throwUnexpectedToken(this.lookahead), t = "init", this.match(":") && !d) !c && this.isPropertyKey(s, "__proto__") && (e.value && this.tolerateError(o.Messages.DuplicateProtoProperty), e.value = !0), this.nextToken(), a = this.inheritCoverGrammar(this.parseAssignmentExpression);else if (this.match("(")) a = d ? this.parsePropertyMethodAsyncFunction() : this.parsePropertyMethodFunction(), l = !0;else if (3 === n.type) {
                  if (p = this.finalize(r, new i.Identifier(n.value)), this.match("=")) {
                    this.context.firstCoverInitializedNameError = this.lookahead, this.nextToken(), u = !0;
                    var h = this.isolateCoverGrammar(this.parseAssignmentExpression);
                    a = this.finalize(r, new i.AssignmentPattern(p, h));
                  } else u = !0, a = p;
                } else this.throwUnexpectedToken(this.nextToken());
                return this.finalize(r, new i.Property(t, s, c, a, l, u));
              }, e.prototype.parseObjectInitializer = function () {
                var e = this.createNode();
                this.expect("{");
                for (var t = [], r = {
                    value: !1
                  }; !this.match("}");) t.push(this.parseObjectProperty(r)), this.match("}") || this.expectCommaSeparator();
                return this.expect("}"), this.finalize(e, new i.ObjectExpression(t));
              }, e.prototype.parseTemplateHead = function () {
                n.assert(this.lookahead.head, "Template literal must start with a template head");
                var e = this.createNode(),
                  t = this.nextToken(),
                  r = t.value,
                  s = t.cooked;
                return this.finalize(e, new i.TemplateElement({
                  raw: r,
                  cooked: s
                }, t.tail));
              }, e.prototype.parseTemplateElement = function () {
                10 !== this.lookahead.type && this.throwUnexpectedToken();
                var e = this.createNode(),
                  t = this.nextToken(),
                  r = t.value,
                  n = t.cooked;
                return this.finalize(e, new i.TemplateElement({
                  raw: r,
                  cooked: n
                }, t.tail));
              }, e.prototype.parseTemplateLiteral = function () {
                var e = this.createNode(),
                  t = [],
                  r = [],
                  n = this.parseTemplateHead();
                for (r.push(n); !n.tail;) t.push(this.parseExpression()), n = this.parseTemplateElement(), r.push(n);
                return this.finalize(e, new i.TemplateLiteral(r, t));
              }, e.prototype.reinterpretExpressionAsPattern = function (e) {
                switch (e.type) {
                  case c.Syntax.Identifier:
                  case c.Syntax.MemberExpression:
                  case c.Syntax.RestElement:
                  case c.Syntax.AssignmentPattern:
                    break;
                  case c.Syntax.SpreadElement:
                    e.type = c.Syntax.RestElement, this.reinterpretExpressionAsPattern(e.argument);
                    break;
                  case c.Syntax.ArrayExpression:
                    e.type = c.Syntax.ArrayPattern;
                    for (var t = 0; t < e.elements.length; t++) null !== e.elements[t] && this.reinterpretExpressionAsPattern(e.elements[t]);
                    break;
                  case c.Syntax.ObjectExpression:
                    for (e.type = c.Syntax.ObjectPattern, t = 0; t < e.properties.length; t++) this.reinterpretExpressionAsPattern(e.properties[t].value);
                    break;
                  case c.Syntax.AssignmentExpression:
                    e.type = c.Syntax.AssignmentPattern, delete e.operator, this.reinterpretExpressionAsPattern(e.left);
                }
              }, e.prototype.parseGroupExpression = function () {
                var e;
                if (this.expect("("), this.match(")")) this.nextToken(), this.match("=>") || this.expect("=>"), e = {
                  type: u,
                  params: [],
                  async: !1
                };else {
                  var t = this.lookahead,
                    r = [];
                  if (this.match("...")) e = this.parseRestElement(r), this.expect(")"), this.match("=>") || this.expect("=>"), e = {
                    type: u,
                    params: [e],
                    async: !1
                  };else {
                    var n = !1;
                    if (this.context.isBindingElement = !0, e = this.inheritCoverGrammar(this.parseAssignmentExpression), this.match(",")) {
                      var s = [];
                      for (this.context.isAssignmentTarget = !1, s.push(e); 2 !== this.lookahead.type && this.match(",");) {
                        if (this.nextToken(), this.match(")")) {
                          this.nextToken();
                          for (var o = 0; o < s.length; o++) this.reinterpretExpressionAsPattern(s[o]);
                          n = !0, e = {
                            type: u,
                            params: s,
                            async: !1
                          };
                        } else if (this.match("...")) {
                          for (this.context.isBindingElement || this.throwUnexpectedToken(this.lookahead), s.push(this.parseRestElement(r)), this.expect(")"), this.match("=>") || this.expect("=>"), this.context.isBindingElement = !1, o = 0; o < s.length; o++) this.reinterpretExpressionAsPattern(s[o]);
                          n = !0, e = {
                            type: u,
                            params: s,
                            async: !1
                          };
                        } else s.push(this.inheritCoverGrammar(this.parseAssignmentExpression));
                        if (n) break;
                      }
                      n || (e = this.finalize(this.startNode(t), new i.SequenceExpression(s)));
                    }
                    if (!n) {
                      if (this.expect(")"), this.match("=>") && (e.type === c.Syntax.Identifier && "yield" === e.name && (n = !0, e = {
                        type: u,
                        params: [e],
                        async: !1
                      }), !n)) {
                        if (this.context.isBindingElement || this.throwUnexpectedToken(this.lookahead), e.type === c.Syntax.SequenceExpression) for (o = 0; o < e.expressions.length; o++) this.reinterpretExpressionAsPattern(e.expressions[o]);else this.reinterpretExpressionAsPattern(e);
                        var a = e.type === c.Syntax.SequenceExpression ? e.expressions : [e];
                        e = {
                          type: u,
                          params: a,
                          async: !1
                        };
                      }
                      this.context.isBindingElement = !1;
                    }
                  }
                }
                return e;
              }, e.prototype.parseArguments = function () {
                this.expect("(");
                var e = [];
                if (!this.match(")")) for (;;) {
                  var t = this.match("...") ? this.parseSpreadElement() : this.isolateCoverGrammar(this.parseAssignmentExpression);
                  if (e.push(t), this.match(")")) break;
                  if (this.expectCommaSeparator(), this.match(")")) break;
                }
                return this.expect(")"), e;
              }, e.prototype.isIdentifierName = function (e) {
                return 3 === e.type || 4 === e.type || 1 === e.type || 5 === e.type;
              }, e.prototype.parseIdentifierName = function () {
                var e = this.createNode(),
                  t = this.nextToken();
                return this.isIdentifierName(t) || this.throwUnexpectedToken(t), this.finalize(e, new i.Identifier(t.value));
              }, e.prototype.parseNewExpression = function () {
                var e,
                  t = this.createNode(),
                  r = this.parseIdentifierName();
                if (n.assert("new" === r.name, "New expression must start with `new`"), this.match(".")) {
                  if (this.nextToken(), 3 === this.lookahead.type && this.context.inFunctionBody && "target" === this.lookahead.value) {
                    var s = this.parseIdentifierName();
                    e = new i.MetaProperty(r, s);
                  } else this.throwUnexpectedToken(this.lookahead);
                } else {
                  var o = this.isolateCoverGrammar(this.parseLeftHandSideExpression),
                    a = this.match("(") ? this.parseArguments() : [];
                  e = new i.NewExpression(o, a), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
                }
                return this.finalize(t, e);
              }, e.prototype.parseAsyncArgument = function () {
                var e = this.parseAssignmentExpression();
                return this.context.firstCoverInitializedNameError = null, e;
              }, e.prototype.parseAsyncArguments = function () {
                this.expect("(");
                var e = [];
                if (!this.match(")")) for (;;) {
                  var t = this.match("...") ? this.parseSpreadElement() : this.isolateCoverGrammar(this.parseAsyncArgument);
                  if (e.push(t), this.match(")")) break;
                  if (this.expectCommaSeparator(), this.match(")")) break;
                }
                return this.expect(")"), e;
              }, e.prototype.parseLeftHandSideExpressionAllowCall = function () {
                var e,
                  t = this.lookahead,
                  r = this.matchContextualKeyword("async"),
                  n = this.context.allowIn;
                for (this.context.allowIn = !0, this.matchKeyword("super") && this.context.inFunctionBody ? (e = this.createNode(), this.nextToken(), e = this.finalize(e, new i.Super()), this.match("(") || this.match(".") || this.match("[") || this.throwUnexpectedToken(this.lookahead)) : e = this.inheritCoverGrammar(this.matchKeyword("new") ? this.parseNewExpression : this.parsePrimaryExpression);;) if (this.match(".")) {
                  this.context.isBindingElement = !1, this.context.isAssignmentTarget = !0, this.expect(".");
                  var s = this.parseIdentifierName();
                  e = this.finalize(this.startNode(t), new i.StaticMemberExpression(e, s));
                } else if (this.match("(")) {
                  var o = r && t.lineNumber === this.lookahead.lineNumber;
                  this.context.isBindingElement = !1, this.context.isAssignmentTarget = !1;
                  var a = o ? this.parseAsyncArguments() : this.parseArguments();
                  if (e = this.finalize(this.startNode(t), new i.CallExpression(e, a)), o && this.match("=>")) {
                    for (var c = 0; c < a.length; ++c) this.reinterpretExpressionAsPattern(a[c]);
                    e = {
                      type: u,
                      params: a,
                      async: !0
                    };
                  }
                } else if (this.match("[")) this.context.isBindingElement = !1, this.context.isAssignmentTarget = !0, this.expect("["), s = this.isolateCoverGrammar(this.parseExpression), this.expect("]"), e = this.finalize(this.startNode(t), new i.ComputedMemberExpression(e, s));else {
                  if (10 !== this.lookahead.type || !this.lookahead.head) break;
                  var l = this.parseTemplateLiteral();
                  e = this.finalize(this.startNode(t), new i.TaggedTemplateExpression(e, l));
                }
                return this.context.allowIn = n, e;
              }, e.prototype.parseSuper = function () {
                var e = this.createNode();
                return this.expectKeyword("super"), this.match("[") || this.match(".") || this.throwUnexpectedToken(this.lookahead), this.finalize(e, new i.Super());
              }, e.prototype.parseLeftHandSideExpression = function () {
                n.assert(this.context.allowIn, "callee of new expression always allow in keyword.");
                for (var e = this.startNode(this.lookahead), t = this.matchKeyword("super") && this.context.inFunctionBody ? this.parseSuper() : this.inheritCoverGrammar(this.matchKeyword("new") ? this.parseNewExpression : this.parsePrimaryExpression);;) if (this.match("[")) {
                  this.context.isBindingElement = !1, this.context.isAssignmentTarget = !0, this.expect("[");
                  var r = this.isolateCoverGrammar(this.parseExpression);
                  this.expect("]"), t = this.finalize(e, new i.ComputedMemberExpression(t, r));
                } else if (this.match(".")) this.context.isBindingElement = !1, this.context.isAssignmentTarget = !0, this.expect("."), r = this.parseIdentifierName(), t = this.finalize(e, new i.StaticMemberExpression(t, r));else {
                  if (10 !== this.lookahead.type || !this.lookahead.head) break;
                  var s = this.parseTemplateLiteral();
                  t = this.finalize(e, new i.TaggedTemplateExpression(t, s));
                }
                return t;
              }, e.prototype.parseUpdateExpression = function () {
                var e,
                  t = this.lookahead;
                if (this.match("++") || this.match("--")) {
                  var r = this.startNode(t),
                    n = this.nextToken();
                  e = this.inheritCoverGrammar(this.parseUnaryExpression), this.context.strict && e.type === c.Syntax.Identifier && this.scanner.isRestrictedWord(e.name) && this.tolerateError(o.Messages.StrictLHSPrefix), this.context.isAssignmentTarget || this.tolerateError(o.Messages.InvalidLHSInAssignment);
                  var s = !0;
                  e = this.finalize(r, new i.UpdateExpression(n.value, e, s)), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
                } else if (e = this.inheritCoverGrammar(this.parseLeftHandSideExpressionAllowCall), !this.hasLineTerminator && 7 === this.lookahead.type && (this.match("++") || this.match("--"))) {
                  this.context.strict && e.type === c.Syntax.Identifier && this.scanner.isRestrictedWord(e.name) && this.tolerateError(o.Messages.StrictLHSPostfix), this.context.isAssignmentTarget || this.tolerateError(o.Messages.InvalidLHSInAssignment), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
                  var a = this.nextToken().value;
                  s = !1, e = this.finalize(this.startNode(t), new i.UpdateExpression(a, e, s));
                }
                return e;
              }, e.prototype.parseAwaitExpression = function () {
                var e = this.createNode();
                this.nextToken();
                var t = this.parseUnaryExpression();
                return this.finalize(e, new i.AwaitExpression(t));
              }, e.prototype.parseUnaryExpression = function () {
                var e;
                if (this.match("+") || this.match("-") || this.match("~") || this.match("!") || this.matchKeyword("delete") || this.matchKeyword("void") || this.matchKeyword("typeof")) {
                  var t = this.startNode(this.lookahead),
                    r = this.nextToken();
                  e = this.inheritCoverGrammar(this.parseUnaryExpression), e = this.finalize(t, new i.UnaryExpression(r.value, e)), this.context.strict && "delete" === e.operator && e.argument.type === c.Syntax.Identifier && this.tolerateError(o.Messages.StrictDelete), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
                } else e = this.context.await && this.matchContextualKeyword("await") ? this.parseAwaitExpression() : this.parseUpdateExpression();
                return e;
              }, e.prototype.parseExponentiationExpression = function () {
                var e = this.lookahead,
                  t = this.inheritCoverGrammar(this.parseUnaryExpression);
                if (t.type !== c.Syntax.UnaryExpression && this.match("**")) {
                  this.nextToken(), this.context.isAssignmentTarget = !1, this.context.isBindingElement = !1;
                  var r = t,
                    n = this.isolateCoverGrammar(this.parseExponentiationExpression);
                  t = this.finalize(this.startNode(e), new i.BinaryExpression("**", r, n));
                }
                return t;
              }, e.prototype.binaryPrecedence = function (e) {
                var t = e.value;
                return 7 === e.type ? this.operatorPrecedence[t] || 0 : 4 === e.type && ("instanceof" === t || this.context.allowIn && "in" === t) ? 7 : 0;
              }