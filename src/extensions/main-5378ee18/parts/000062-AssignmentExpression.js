e.prototype.validateParam = function (e, t, r) {
                var n = "$" + r;
                this.context.strict ? (this.scanner.isRestrictedWord(r) && (e.stricted = t, e.message = s.Messages.StrictParamName), Object.prototype.hasOwnProperty.call(e.paramSet, n) && (e.stricted = t, e.message = s.Messages.StrictParamDupe)) : e.firstRestricted || (this.scanner.isRestrictedWord(r) ? (e.firstRestricted = t, e.message = s.Messages.StrictParamName) : this.scanner.isStrictModeReservedWord(r) ? (e.firstRestricted = t, e.message = s.Messages.StrictReservedWord) : Object.prototype.hasOwnProperty.call(e.paramSet, n) && (e.stricted = t, e.message = s.Messages.StrictParamDupe)), "function" == typeof Object.defineProperty ? Object.defineProperty(e.paramSet, n, {
                  value: !0,
                  enumerable: !0,
                  writable: !0,
                  configurable: !0
                }) : e.paramSet[n] = !0;
              }, e.prototype.parseRestElement = function (e) {
                var t = this.createNode();
                this.expect("...");
                var r = this.parsePattern(e);
                return this.match("=") && this.throwError(s.Messages.DefaultRestParameter), this.match(")") || this.throwError(s.Messages.ParameterAfterRestParameter), this.finalize(t, new i.RestElement(r));
              }, e.prototype.parseFormalParameter = function (e) {
                for (var t = [], r = this.match("...") ? this.parseRestElement(t) : this.parsePatternWithDefault(t), n = 0; n < t.length; n++) this.validateParam(e, t[n], t[n].value);
                e.simple = e.simple && r instanceof i.Identifier, e.params.push(r);
              }, e.prototype.parseFormalParameters = function (e) {
                var t;
                if (t = {
                  simple: !0,
                  params: [],
                  firstRestricted: e
                }, this.expect("("), !this.match(")")) for (t.paramSet = {}; 2 !== this.lookahead.type && (this.parseFormalParameter(t), !this.match(")")) && (this.expect(","), !this.match(")")););
                return this.expect(")"), {
                  simple: t.simple,
                  params: t.params,
                  stricted: t.stricted,
                  firstRestricted: t.firstRestricted,
                  message: t.message
                };
              }, e.prototype.matchAsyncFunction = function () {
                var e = this.matchContextualKeyword("async");
                if (e) {
                  var t = this.scanner.saveState();
                  this.scanner.scanComments();
                  var r = this.scanner.lex();
                  this.scanner.restoreState(t), e = t.lineNumber === r.lineNumber && 4 === r.type && "function" === r.value;
                }
                return e;
              }, e.prototype.parseFunctionDeclaration = function (e) {
                var t = this.createNode(),
                  r = this.matchContextualKeyword("async");
                r && this.nextToken(), this.expectKeyword("function");
                var n,
                  o = !r && this.match("*");
                o && this.nextToken();
                var a = null,
                  l = null;
                if (!e || !this.match("(")) {
                  var c = this.lookahead;
                  a = this.parseVariableIdentifier(), this.context.strict ? this.scanner.isRestrictedWord(c.value) && this.tolerateUnexpectedToken(c, s.Messages.StrictFunctionName) : this.scanner.isRestrictedWord(c.value) ? (l = c, n = s.Messages.StrictFunctionName) : this.scanner.isStrictModeReservedWord(c.value) && (l = c, n = s.Messages.StrictReservedWord);
                }
                var u = this.context.await,
                  d = this.context.allowYield;
                this.context.await = r, this.context.allowYield = !o;
                var p = this.parseFormalParameters(l),
                  h = p.params,
                  m = p.stricted;
                l = p.firstRestricted, p.message && (n = p.message);
                var f = this.context.strict,
                  g = this.context.allowStrictDirective;
                this.context.allowStrictDirective = p.simple;
                var y = this.parseFunctionSourceElements();
                return this.context.strict && l && this.throwUnexpectedToken(l, n), this.context.strict && m && this.tolerateUnexpectedToken(m, n), this.context.strict = f, this.context.allowStrictDirective = g, this.context.await = u, this.context.allowYield = d, r ? this.finalize(t, new i.AsyncFunctionDeclaration(a, h, y)) : this.finalize(t, new i.FunctionDeclaration(a, h, y, o));
              }, e.prototype.parseFunctionExpression = function () {
                var e = this.createNode(),
                  t = this.matchContextualKeyword("async");
                t && this.nextToken(), this.expectKeyword("function");
                var r,
                  n = !t && this.match("*");
                n && this.nextToken();
                var o,
                  a = null,
                  l = this.context.await,
                  c = this.context.allowYield;
                if (this.context.await = t, this.context.allowYield = !n, !this.match("(")) {
                  var u = this.lookahead;
                  a = this.context.strict || n || !this.matchKeyword("yield") ? this.parseVariableIdentifier() : this.parseIdentifierName(), this.context.strict ? this.scanner.isRestrictedWord(u.value) && this.tolerateUnexpectedToken(u, s.Messages.StrictFunctionName) : this.scanner.isRestrictedWord(u.value) ? (o = u, r = s.Messages.StrictFunctionName) : this.scanner.isStrictModeReservedWord(u.value) && (o = u, r = s.Messages.StrictReservedWord);
                }
                var d = this.parseFormalParameters(o),
                  p = d.params,
                  h = d.stricted;
                o = d.firstRestricted, d.message && (r = d.message);
                var m = this.context.strict,
                  f = this.context.allowStrictDirective;
                this.context.allowStrictDirective = d.simple;
                var g = this.parseFunctionSourceElements();
                return this.context.strict && o && this.throwUnexpectedToken(o, r), this.context.strict && h && this.tolerateUnexpectedToken(h, r), this.context.strict = m, this.context.allowStrictDirective = f, this.context.await = l, this.context.allowYield = c, t ? this.finalize(e, new i.AsyncFunctionExpression(a, p, g)) : this.finalize(e, new i.FunctionExpression(a, p, g, n));
              }, e.prototype.parseDirective = function () {
                var e = this.lookahead,
                  t = this.createNode(),
                  r = this.parseExpression(),
                  n = r.type === l.Syntax.Literal ? this.getTokenRaw(e).slice(1, -1) : null;
                return this.consumeSemicolon(), this.finalize(t, n ? new i.Directive(r, n) : new i.ExpressionStatement(r));
              }, e.prototype.parseDirectivePrologues = function () {
                for (var e = null, t = [];;) {
                  var r = this.lookahead;
                  if (8 !== r.type) break;
                  var n = this.parseDirective();
                  t.push(n);
                  var o = n.directive;
                  if ("string" != typeof o) break;
                  "use strict" === o ? (this.context.strict = !0, e && this.tolerateUnexpectedToken(e, s.Messages.StrictOctalLiteral), this.context.allowStrictDirective || this.tolerateUnexpectedToken(r, s.Messages.IllegalLanguageModeDirective)) : !e && r.octal && (e = r);
                }
                return t;
              }, e.prototype.qualifiedPropertyName = function (e) {
                switch (e.type) {
                  case 3:
                  case 8:
                  case 1:
                  case 5:
                  case 6:
                  case 4:
                    return !0;
                  case 7:
                    return "[" === e.value;
                }
                return !1;
              }, e.prototype.parseGetterMethod = function () {
                var e = this.createNode(),
                  t = !1,
                  r = this.context.allowYield;
                this.context.allowYield = !0;
                var n = this.parseFormalParameters();
                n.params.length > 0 && this.tolerateError(s.Messages.BadGetterArity);
                var o = this.parsePropertyMethod(n);
                return this.context.allowYield = r, this.finalize(e, new i.FunctionExpression(null, n.params, o, t));
              }, e.prototype.parseSetterMethod = function () {
                var e = this.createNode(),
                  t = !1,
                  r = this.context.allowYield;
                this.context.allowYield = !0;
                var n = this.parseFormalParameters();
                1 !== n.params.length ? this.tolerateError(s.Messages.BadSetterArity) : n.params[0] instanceof i.RestElement && this.tolerateError(s.Messages.BadSetterRestParameter);
                var o = this.parsePropertyMethod(n);
                return this.context.allowYield = r, this.finalize(e, new i.FunctionExpression(null, n.params, o, t));
              }, e.prototype.parseGeneratorMethod = function () {
                var e = this.createNode(),
                  t = this.context.allowYield;
                this.context.allowYield = !0;
                var r = this.parseFormalParameters();
                this.context.allowYield = !1;
                var n = this.parsePropertyMethod(r);
                return this.context.allowYield = t, this.finalize(e, new i.FunctionExpression(null, r.params, n, !0));
              }, e.prototype.isStartOfExpression = function () {
                var e = !0,
                  t = this.lookahead.value;
                switch (this.lookahead.type) {
                  case 7:
                    e = "[" === t || "(" === t || "{" === t || "+" === t || "-" === t || "!" === t || "~" === t || "++" === t || "--" === t || "/" === t || "/=" === t;
                    break;
                  case 4:
                    e = "class" === t || "delete" === t || "function" === t || "let" === t || "new" === t || "super" === t || "this" === t || "typeof" === t || "void" === t || "yield" === t;
                }
                return e;
              }, e.prototype.parseYieldExpression = function () {
                var e = this.createNode();
                this.expectKeyword("yield");
                var t = null,
                  r = !1;
                if (!this.hasLineTerminator) {
                  var n = this.context.allowYield;
                  this.context.allowYield = !1, (r = this.match("*")) ? (this.nextToken(), t = this.parseAssignmentExpression()) : this.isStartOfExpression() && (t = this.parseAssignmentExpression()), this.context.allowYield = n;
                }
                return this.finalize(e, new i.YieldExpression(t, r));
              }, e.prototype.parseClassElement = function (e) {
                var t = this.lookahead,
                  r = this.createNode(),
                  n = "",
                  o = null,
                  a = null,
                  l = !1,
                  c = !1,
                  u = !1,
                  d = !1;
                if (this.match("*")) this.nextToken();else if (l = this.match("["), "static" === (o = this.parseObjectPropertyKey()).name && (this.qualifiedPropertyName(this.lookahead) || this.match("*")) && (t = this.lookahead, u = !0, l = this.match("["), this.match("*") ? this.nextToken() : o = this.parseObjectPropertyKey()), 3 === t.type && !this.hasLineTerminator && "async" === t.value) {
                  var p = this.lookahead.value;
                  ":" !== p && "(" !== p && "*" !== p && (d = !0, t = this.lookahead, o = this.parseObjectPropertyKey(), 3 === t.type && "constructor" === t.value && this.tolerateUnexpectedToken(t, s.Messages.ConstructorIsAsync));
                }
                var h = this.qualifiedPropertyName(this.lookahead);
                return 3 === t.type ? "get" === t.value && h ? (n = "get", l = this.match("["), o = this.parseObjectPropertyKey(), this.context.allowYield = !1, a = this.parseGetterMethod()) : "set" === t.value && h && (n = "set", l = this.match("["), o = this.parseObjectPropertyKey(), a = this.parseSetterMethod()) : 7 === t.type && "*" === t.value && h && (n = "init", l = this.match("["), o = this.parseObjectPropertyKey(), a = this.parseGeneratorMethod(), c = !0), !n && o && this.match("(") && (n = "init", a = d ? this.parsePropertyMethodAsyncFunction() : this.parsePropertyMethodFunction(), c = !0), n || this.throwUnexpectedToken(this.lookahead), "init" === n && (n = "method"), l || (u && this.isPropertyKey(o, "prototype") && this.throwUnexpectedToken(t, s.Messages.StaticPrototype), !u && this.isPropertyKey(o, "constructor") && (("method" !== n || !c || a && a.generator) && this.throwUnexpectedToken(t, s.Messages.ConstructorSpecialMethod), e.value ? this.throwUnexpectedToken(t, s.Messages.DuplicateConstructor) : e.value = !0, n = "constructor")), this.finalize(r, new i.MethodDefinition(o, l, a, n, u));
              }, e.prototype.parseClassElementList = function () {
                var e = [],
                  t = {
                    value: !1
                  };
                for (this.expect("{"); !this.match("}");) this.match(";") ? this.nextToken() : e.push(this.parseClassElement(t));
                return this.expect("}"), e;
              }, e.prototype.parseClassBody = function () {
                var e = this.createNode(),
                  t = this.parseClassElementList();
                return this.finalize(e, new i.ClassBody(t));
              }, e.prototype.parseClassDeclaration = function (e) {
                var t = this.createNode(),
                  r = this.context.strict;
                this.context.strict = !0, this.expectKeyword("class");
                var n = e && 3 !== this.lookahead.type ? null : this.parseVariableIdentifier(),
                  o = null;
                this.matchKeyword("extends") && (this.nextToken(), o = this.isolateCoverGrammar(this.parseLeftHandSideExpressionAllowCall));
                var s = this.parseClassBody();
                return this.context.strict = r, this.finalize(t, new i.ClassDeclaration(n, o, s));
              }, e.prototype.parseClassExpression = function () {
                var e = this.createNode(),
                  t = this.context.strict;
                this.context.strict = !0, this.expectKeyword("class");
                var r = 3 === this.lookahead.type ? this.parseVariableIdentifier() : null,
                  n = null;
                this.matchKeyword("extends") && (this.nextToken(), n = this.isolateCoverGrammar(this.parseLeftHandSideExpressionAllowCall));
                var o = this.parseClassBody();
                return this.context.strict = t, this.finalize(e, new i.ClassExpression(r, n, o));
              }, e.prototype.parseModule = function () {
                this.context.strict = !0, this.context.isModule = !0, this.scanner.isModule = !0;
                for (var e = this.createNode(), t = this.parseDirectivePrologues(); 2 !== this.lookahead.type;) t.push(this.parseStatementListItem());
                return this.finalize(e, new i.Module(t));
              }, e.prototype.parseScript = function () {
                for (var e = this.createNode(), t = this.parseDirectivePrologues(); 2 !== this.lookahead.type;) t.push(this.parseStatementListItem());
                return this.finalize(e, new i.Script(t));
              }, e.prototype.parseModuleSpecifier = function () {
                var e = this.createNode();
                8 !== this.lookahead.type && this.throwError(s.Messages.InvalidModuleSpecifier);
                var t = this.nextToken(),
                  r = this.getTokenRaw(t);
                return this.finalize(e, new i.Literal(t.value, r));
              }, e.prototype.parseImportSpecifier = function () {
                var e,
                  t,
                  r = this.createNode();
                return 3 === this.lookahead.type ? (t = e = this.parseVariableIdentifier(), this.matchContextualKeyword("as") && (this.nextToken(), t = this.parseVariableIdentifier())) : (t = e = this.parseIdentifierName(), this.matchContextualKeyword("as") ? (this.nextToken(), t = this.parseVariableIdentifier()) : this.throwUnexpectedToken(this.nextToken())), this.finalize(r, new i.ImportSpecifier(t, e));
              }, e.prototype.parseNamedImports = function () {
                this.expect("{");
                for (var e = []; !this.match("}");) e.push(this.parseImportSpecifier()), this.match("}") || this.expect(",");
                return this.expect("}"), e;
              }, e.prototype.parseImportDefaultSpecifier = function () {
                var e = this.createNode(),
                  t = this.parseIdentifierName();
                return this.finalize(e, new i.ImportDefaultSpecifier(t));
              }, e.prototype.parseImportNamespaceSpecifier = function () {
                var e = this.createNode();
                this.expect("*"), this.matchContextualKeyword("as") || this.throwError(s.Messages.NoAsAfterImportNamespace), this.nextToken();
                var t = this.parseIdentifierName();
                return this.finalize(e, new i.ImportNamespaceSpecifier(t));
              }, e.prototype.parseImportDeclaration = function () {
                this.context.inFunctionBody && this.throwError(s.Messages.IllegalImportDeclaration);
                var e,
                  t = this.createNode();
                this.expectKeyword("import");
                var r = [];
                if (8 === this.lookahead.type) e = this.parseModuleSpecifier();else {
                  if (this.match("{") ? r = r.concat(this.parseNamedImports()) : this.match("*") ? r.push(this.parseImportNamespaceSpecifier()) : this.isIdentifierName(this.lookahead) && !this.matchKeyword("default") ? (r.push(this.parseImportDefaultSpecifier()), this.match(",") && (this.nextToken(), this.match("*") ? r.push(this.parseImportNamespaceSpecifier()) : this.match("{") ? r = r.concat(this.parseNamedImports()) : this.throwUnexpectedToken(this.lookahead))) : this.throwUnexpectedToken(this.nextToken()), !this.matchContextualKeyword("from")) {
                    var n = this.lookahead.value ? s.Messages.UnexpectedToken : s.Messages.MissingFromClause;
                    this.throwError(n, this.lookahead.value);
                  }
                  this.nextToken(), e = this.parseModuleSpecifier();
                }
                return this.consumeSemicolon(), this.finalize(t, new i.ImportDeclaration(r, e));
              }, e.prototype.parseExportSpecifier = function () {
                var e = this.createNode(),
                  t = this.parseIdentifierName(),
                  r = t;
                return this.matchContextualKeyword("as") && (this.nextToken(), r = this.parseIdentifierName()), this.finalize(e, new i.ExportSpecifier(t, r));
              }, e.prototype.parseExportDeclaration = function () {
                this.context.inFunctionBody && this.throwError(s.Messages.IllegalExportDeclaration);
                var e,
                  t = this.createNode();
                if (this.expectKeyword("export"), this.matchKeyword("default")) {
                  if (this.nextToken(), this.matchKeyword("function")) {
                    var r = this.parseFunctionDeclaration(!0);
                    e = this.finalize(t, new i.ExportDefaultDeclaration(r));
                  } else this.matchKeyword("class") ? (r = this.parseClassDeclaration(!0), e = this.finalize(t, new i.ExportDefaultDeclaration(r))) : this.matchContextualKeyword("async") ? (r = this.matchAsyncFunction() ? this.parseFunctionDeclaration(!0) : this.parseAssignmentExpression(), e = this.finalize(t, new i.ExportDefaultDeclaration(r))) : (this.matchContextualKeyword("from") && this.throwError(s.Messages.UnexpectedToken, this.lookahead.value), r = this.match("{") ? this.parseObjectInitializer() : this.match("[") ? this.parseArrayInitializer() : this.parseAssignmentExpression(), this.consumeSemicolon(), e = this.finalize(t, new i.ExportDefaultDeclaration(r)));
                } else if (this.match("*")) {
                  if (this.nextToken(), !this.matchContextualKeyword("from")) {
                    var n = this.lookahead.value ? s.Messages.UnexpectedToken : s.Messages.MissingFromClause;
                    this.throwError(n, this.lookahead.value);
                  }
                  this.nextToken();
                  var o = this.parseModuleSpecifier();
                  this.consumeSemicolon(), e = this.finalize(t, new i.ExportAllDeclaration(o));
                } else if (4 === this.lookahead.type) {
                  switch (r = void 0, this.lookahead.value) {
                    case "let":
                    case "const":
                      r = this.parseLexicalDeclaration({
                        inFor: !1
                      });
                      break;
                    case "var":
                    case "class":
                    case "function":
                      r = this.parseStatementListItem();
                      break;
                    default:
                      this.throwUnexpectedToken(this.lookahead);
                  }
                  e = this.finalize(t, new i.ExportNamedDeclaration(r, [], null));
                } else if (this.matchAsyncFunction()) r = this.parseFunctionDeclaration(), e = this.finalize(t, new i.ExportNamedDeclaration(r, [], null));else {
                  var a = [],
                    l = null,
                    c = !1;
                  for (this.expect("{"); !this.match("}");) c = c || this.matchKeyword("default"), a.push(this.parseExportSpecifier()), this.match("}") || this.expect(",");
                  this.expect("}"), this.matchContextualKeyword("from") ? (this.nextToken(), l = this.parseModuleSpecifier(), this.consumeSemicolon()) : c ? (n = this.lookahead.value ? s.Messages.UnexpectedToken : s.Messages.MissingFromClause, this.throwError(n, this.lookahead.value)) : this.consumeSemicolon(), e = this.finalize(t, new i.ExportNamedDeclaration(null, a, l));
                }
                return e;
              }, e