l.parseCatchClauseParam = function () {
    var e = this.parseBindingAtom(),
      t = e.type === "Identifier";
    return this.enterScope(t ? Oe : 0), this.checkLValPattern(e, t ? De : R), this.expect(a.parenR), e;
  }, l.parseTryStatement = function (e) {
    if (this.next(), e.block = this.parseBlock(), e.handler = null, this.type === a._catch) {
      var t = this.startNode();
      this.next(), this.eat(a.parenL) ? t.param = this.parseCatchClauseParam() : (this.options.ecmaVersion < 10 && this.unexpected(), t.param = null, this.enterScope(0)), t.body = this.parseBlock(!1), this.exitScope(), e.handler = this.finishNode(t, "CatchClause");
    }
    return e.finalizer = this.eat(a._finally) ? this.parseBlock() : null, !e.handler && !e.finalizer && this.raise(e.start, "Missing catch or finally clause"), this.finishNode(e, "TryStatement");
  }, l.parseVarStatement = function (e, t, i) {
    return this.next(), this.parseVar(e, !1, t, i), this.semicolon(), this.finishNode(e, "VariableDeclaration");
  }, l.parseWhileStatement = function (e) {
    return this.next(), e.test = this.parseParenExpression(), this.labels.push(_e), e.body = this.parseStatement("while"), this.labels.pop(), this.finishNode(e, "WhileStatement");
  }, l.parseWithStatement = function (e) {
    return this.strict && this.raise(this.start, "'with' in strict mode"), this.next(), e.object = this.parseParenExpression(), e.body = this.parseStatement("with"), this.finishNode(e, "WithStatement");
  }, l.parseEmptyStatement = function (e) {
    return this.next(), this.finishNode(e, "EmptyStatement");
  }, l.parseLabeledStatement = function (e, t, i, s) {
    for (var r = 0, n = this.labels; r < n.length; r += 1) {
      var u = n[r];
      u.name === t && this.raise(i.start, "Label '" + t + "' is already declared");
    }
    for (var o = this.type.isLoop ? "loop" : this.type === a._switch ? "switch" : null, h = this.labels.length - 1; h >= 0; h--) {
      var f = this.labels[h];
      if (f.statementStart === e.start) f.statementStart = this.start, f.kind = o;else break;
    }
    return this.labels.push({
      name: t,
      kind: o,
      statementStart: this.start
    }), e.body = this.parseStatement(s ? s.indexOf("label") === -1 ? s + "label" : s : "label"), this.labels.pop(), e.label = i, this.finishNode(e, "LabeledStatement");
  }, l.parseExpressionStatement = function (e, t) {
    return e.expression = t, this.semicolon(), this.finishNode(e, "ExpressionStatement");
  }, l.parseBlock = function (e, t, i) {
    for (e === void 0 && (e = !0), t === void 0 && (t = this.startNode()), t.body = [], this.expect(a.braceL), e && this.enterScope(0); this.type !== a.braceR;) {
      var s = this.parseStatement(null);
      t.body.push(s);
    }
    return i && (this.strict = !1), this.next(), e && this.exitScope(), this.finishNode(t, "BlockStatement");
  }, l.parseFor = function (e, t) {
    return e.init = t, this.expect(a.semi), e.test = this.type === a.semi ? null : this.parseExpression(), this.expect(a.semi), e.update = this.type === a.parenR ? null : this.parseExpression(), this.expect(a.parenR), e.body = this.parseStatement("for"), this.exitScope(), this.labels.pop(), this.finishNode(e, "ForStatement");
  }, l.parseForIn = function (e, t) {
    var i = this.type === a._in;
    return this.next(), t.type === "VariableDeclaration" && t.declarations[0].init != null && (!i || this.options.ecmaVersion < 8 || this.strict || t.kind !== "var" || t.declarations[0].id.type !== "Identifier") && this.raise(t.start, (i ? "for-in" : "for-of") + " loop variable declaration may not have an initializer"), e.left = t, e.right = i ? this.parseExpression() : this.parseMaybeAssign(), this.expect(a.parenR), e.body = this.parseStatement("for"), this.exitScope(), this.labels.pop(), this.finishNode(e, i ? "ForInStatement" : "ForOfStatement");
  }, l.parseVar = function (e, t, i, s) {
    for (e.declarations = [], e.kind = i;;) {
      var r = this.startNode();
      if (this.parseVarId(r, i), this.eat(a.eq) ? r.init = this.parseMaybeAssign(t) : !s && i === "const" && !(this.type === a._in || this.options.ecmaVersion >= 6 && this.isContextual("of")) ? this.unexpected() : !s && r.id.type !== "Identifier" && !(t && (this.type === a._in || this.isContextual("of"))) ? this.raise(this.lastTokEnd, "Complex binding patterns require an initialization value") : r.init = null, e.declarations.push(this.finishNode(r, "VariableDeclarator")), !this.eat(a.comma)) break;
    }
    return e;
  }, l.parseVarId = function (e, t) {
    e.id = this.parseBindingAtom(), this.checkLValPattern(e.id, t === "var" ? Ce : R, !1);
  };
  var $ = 1,
    ke = 2,
    Ue = 4;
  l.parseFunction = function (e, t, i, s, r) {
    this.initFunction(e), (this.options.ecmaVersion >= 9 || this.options.ecmaVersion >= 6 && !s) && (this.type === a.star && t & ke && this.unexpected(), e.generator = this.eat(a.star)), this.options.ecmaVersion >= 8 && (e.async = !!s), t & $ && (e.id = t & Ue && this.type !== a.name ? null : this.parseIdent(), e.id && !(t & ke) && this.checkLValSimple(e.id, this.strict || e.generator || e.async ? this.treatFunctionsAsVar ? Ce : R : Fe));
    var n = this.yieldPos,
      u = this.awaitPos,
      o = this.awaitIdentPos;
    return this.yieldPos = 0, this.awaitPos = 0, this.awaitIdentPos = 0, this.enterScope(ye(e.async, e.generator)), t & $ || (e.id = this.type === a.name ? this.parseIdent() : null), this.parseFunctionParams(e), this.parseFunctionBody(e, i, !1, r), this.yieldPos = n, this.awaitPos = u, this.awaitIdentPos = o, this.finishNode(e, t & $ ? "FunctionDeclaration" : "FunctionExpression");
  }, l.parseFunctionParams = function (e) {
    this.expect(a.parenL), e.params = this.parseBindingList(a.parenR, !1, this.options.ecmaVersion >= 8), this.checkYieldAwaitInDefaultParams();
  }, l.parseClass = function (e, t) {
    this.next();
    var i = this.strict;
    this.strict = !0, this.parseClassId(e, t), this.parseClassSuper(e);
    var s = this.enterClassBody(),
      r = this.startNode(),
      n = !1;
    for (r.body = [], this.expect(a.braceL); this.type !== a.braceR;) {
      var u = this.parseClassElement(e.superClass !== null);
      u && (r.body.push(u), u.type === "MethodDefinition" && u.kind === "constructor" ? (n && this.raiseRecoverable(u.start, "Duplicate constructor in the same class"), n = !0) : u.key && u.key.type === "PrivateIdentifier" && wt(s, u) && this.raiseRecoverable(u.key.start, "Identifier '#" + u.key.name + "' has already been declared"));
    }
    return this.strict = i, this.next(), e.body = this.finishNode(r, "ClassBody"), this.exitClassBody(), this.finishNode(e, t ? "ClassDeclaration" : "ClassExpression");
  }, l.parseClassElement = function (e) {
    if (this.eat(a.semi)) return null;
    var t = this.options.ecmaVersion,
      i = this.startNode(),
      s = "",
      r = !1,
      n = !1,
      u = "method",
      o = !1;
    if (this.eatContextual("static")) {
      if (t >= 13 && this.eat(a.braceL)) return this.parseClassStaticBlock(i), i;
      this.isClassElementNameStart() || this.type === a.star ? o = !0 : s = "static";
    }
    if (i.static = o, !s && t >= 8 && this.eatContextual("async") && ((this.isClassElementNameStart() || this.type === a.star) && !this.canInsertSemicolon() ? n = !0 : s = "async"), !s && (t >= 9 || !n) && this.eat(a.star) && (r = !0), !s && !n && !r) {
      var h = this.value;
      (this.eatContextual("get") || this.eatContextual("set")) && (this.isClassElementNameStart() ? u = h : s = h);
    }
    if (s ? (i.computed = !1, i.key = this.startNodeAt(this.lastTokStart, this.lastTokStartLoc), i.key.name = s, this.finishNode(i.key, "Identifier")) : this.parseClassElementName(i), t < 13 || this.type === a.parenL || u !== "method" || r || n) {
      var f = !i.static && ue(i, "constructor"),
        d = f && e;
      f && u !== "method" && this.raise(i.key.start, "Constructor can't have get/set modifier"), i.kind = f ? "constructor" : u, this.parseClassMethod(i, r, n, d);
    } else this.parseClassField(i);
    return i;
  }, l.isClassElementNameStart = function () {
    return this.type === a.name || this.type === a.privateId || this.type === a.num || this.type === a.string || this.type === a.bracketL || this.type.keyword;
  }, l.parseClassElementName = function (e) {
    this.type === a.privateId ? (this.value === "constructor" && this.raise(this.start, "Classes can't have an element named '#constructor'"), e.computed = !1, e.key = this.parsePrivateIdent()) : this.parsePropertyName(e);
  }, l.parseClassMethod = function (e, t, i, s) {
    var r = e.key;
    e.kind === "constructor" ? (t && this.raise(r.start, "Constructor can't be a generator"), i && this.raise(r.start, "Constructor can't be an async method")) : e.static && ue(e, "prototype") && this.raise(r.start, "Classes may not have a static property named prototype");
    var n = e.value = this.parseMethod(t, i, s);
    return e.kind === "get" && n.params.length !== 0 && this.raiseRecoverable(n.start, "getter should have no params"), e.kind === "set" && n.params.length !== 1 && this.raiseRecoverable(n.start, "setter should have exactly one param"), e.kind === "set" && n.params[0].type === "RestElement" && this.raiseRecoverable(n.params[0].start, "Setter cannot use rest params"), this.finishNode(e, "MethodDefinition");
  }, l.parseClassField = function (e) {
    if (ue(e, "constructor") ? this.raise(e.key.start, "Classes can't have a field named 'constructor'") : e.static && ue(e, "prototype") && this.raise(e.key.start, "Classes can't have a static field named 'prototype'"), this.eat(a.eq)) {
      var t = this.currentThisScope(),
        i = t.inClassFieldInit;
      t.inClassFieldInit = !0, e.value = this.parseMaybeAssign(), t.inClassFieldInit = i;
    } else e.value = null;
    return this.semicolon(), this.finishNode(e, "PropertyDefinition");
  }, l.parseClassStaticBlock = function (e) {
    e.body = [];
    var t = this.labels;
    for (this.labels = [], this.enterScope(J | ge); this.type !== a.braceR;) {
      var i = this.parseStatement(null);
      e.body.push(i);
    }
    return this.next(), this.exitScope(), this.labels = t, this.finishNode(e, "StaticBlock");
  }, l.parseClassId = function (e, t) {
    this.type === a.name ? (e.id = this.parseIdent(), t && this.checkLValSimple(e.id, R, !1)) : (t === !0 && this.unexpected(), e.id = null);
  }, l.parseClassSuper = function (e) {
    e.superClass = this.eat(a._extends) ? this.parseExprSubscripts(null, !1) : null;
  }, l.enterClassBody = function () {
    var e = {
      declared: Object.create(null),
      used: []
    };
    return this.privateNameStack.push(e), e.declared;
  }, l.exitClassBody = function () {
    var e = this.privateNameStack.pop(),
      t = e.declared,
      i = e.used;
    if (this.options.checkPrivateFields) for (var s = this.privateNameStack.length, r = s === 0 ? null : this.privateNameStack[s - 1], n = 0; n < i.length; ++n) {
      var u = i[n];
      Y(t, u.name) || (r ? r.used.push(u) : this.raiseRecoverable(u.start, "Private field '#" + u.name + "' must be declared in an enclosing class"));
    }
  };
  function wt(e, t) {
    var i = t.key.name,
      s = e[i],
      r = "true";
    return t.type === "MethodDefinition" && (t.kind === "get" || t.kind === "set") && (r = (t.static ? "s" : "i") + t.kind), s === "iget" && r === "iset" || s === "iset" && r === "iget" || s === "sget" && r === "sset" || s === "sset" && r === "sget" ? (e[i] = "true", !1) : s ? !0 : (e[i] = r, !1);
  }
  function ue(e, t) {
    var i = e.computed,
      s = e.key;
    return !i && (s.type === "Identifier" && s.name === t || s.type === "Literal" && s.value === t);
  }
  l.parseExportAllDeclaration = function (e, t) {
    return this.options.ecmaVersion >= 11 && (this.eatContextual("as") ? (e.exported = this.parseModuleExportName(), this.checkExport(t, e.exported, this.lastTokStart)) : e.exported = null), this.expectContextual("from"), this.type !== a.string && this.unexpected(), e.source = this.parseExprAtom(), this.semicolon(), this.finishNode(e, "ExportAllDeclaration");
  }, l.parseExport = function (e, t) {
    if (this.next(), this.eat(a.star)) return this.parseExportAllDeclaration(e, t);
    if (this.eat(a._default)) return this.checkExport(t, "default", this.lastTokStart), e.declaration = this.parseExportDefaultDeclaration(), this.finishNode(e, "ExportDefaultDeclaration");
    if (this.shouldParseExportStatement()) e.declaration = this.parseExportDeclaration(e), e.declaration.type === "VariableDeclaration" ? this.checkVariableExport(t, e.declaration.declarations) : this.checkExport(t, e.declaration.id, e.declaration.id.start), e.specifiers = [], e.source = null;else {
      if (e.declaration = null, e.specifiers = this.parseExportSpecifiers(t), this.eatContextual("from")) this.type !== a.string && this.unexpected(), e.source = this.parseExprAtom();else {
        for (var i = 0, s = e.specifiers; i < s.length; i += 1) {
          var r = s[i];
          this.checkUnreserved(r.local), this.checkLocalExport(r.local), r.local.type === "Literal" && this.raise(r.local.start, "A string literal cannot be used as an exported binding without `from`.");
        }
        e.source = null;
      }
      this.semicolon();
    }
    return this.finishNode(e, "ExportNamedDeclaration");
  }, l.parseExportDeclaration = function (e) {
    return this.parseStatement(null);
  }, l.parseExportDefaultDeclaration = function () {
    var e;
    if (this.type === a._function || (e = this.isAsyncFunction())) {
      var t = this.startNode();
      return this.next(), e && this.next(), this.parseFunction(t, $ | Ue, !1, e);
    } else if (this.type === a._class) {
      var i = this.startNode();
      return this.parseClass(i, "nullableID");
    } else {
      var s = this.parseMaybeAssign();
      return this.semicolon(), s;
    }
  }, l.checkExport = function (e, t, i) {
    e && (typeof t != "string" && (t = t.type === "Identifier" ? t.name : t.value), Y(e, t) && this.raiseRecoverable(i, "Duplicate export '" + t + "'"), e[t] = !0);
  }, l.checkPatternExport = function (e, t) {
    var i = t.type;
    if (i === "Identifier") this.checkExport(e, t, t.start);else if (i === "ObjectPattern") for (var s = 0, r = t.properties; s < r.length; s += 1) {
      var n = r[s];
      this.checkPatternExport(e, n);
    } else if (i === "ArrayPattern") for (var u = 0, o = t.elements; u < o.length; u += 1) {
      var h = o[u];
      h && this.checkPatternExport(e, h);
    } else i === "Property" ? this.checkPatternExport(e, t.value) : i === "AssignmentPattern" ? this.checkPatternExport(e, t.left) : i === "RestElement" && this.checkPatternExport(e, t.argument);
  }, l.checkVariableExport = function (e, t) {
    if (e) for (var i = 0, s = t; i < s.length; i += 1) {
      var r = s[i];
      this.checkPatternExport(e, r.id);
    }
  }, l.shouldParseExportStatement = function () {
    return this.type.keyword === "var" || this.type.keyword === "const" || this.type.keyword === "class" || this.type.keyword === "function" || this.isLet() || this.isAsyncFunction();
  }, l.parseExportSpecifier = function (e) {
    var t = this.startNode();
    return t.local = this.parseModuleExportName(), t.exported = this.eatContextual("as") ? this.parseModuleExportName() : t.local, this.checkExport(e, t.exported, t.exported.start), this.finishNode(t, "ExportSpecifier");
  }, l.parseExportSpecifiers = function (e) {
    var t = [],
      i = !0;
    for (this.expect(a.braceL); !this.eat(a.braceR);) {
      if (i) i = !1;else if (this.expect(a.comma), this.afterTrailingComma(a.braceR)) break;
      t.push(this.parseExportSpecifier(e));
    }
    return t;
  }, l.parseImport = function (e) {
    return this.next(), this.type === a.string ? (e.specifiers = St, e.source = this.parseExprAtom()) : (e.specifiers = this.parseImportSpecifiers(), this.expectContextual("from"), e.source = this.type === a.string ? this.parseExprAtom() : this.unexpected()), this.semicolon(), this.finishNode(e, "ImportDeclaration");
  }, l.parseImportSpecifier = function () {
    var e = this.startNode();
    return e.imported = this.parseModuleExportName(), this.eatContextual("as") ? e.local = this.parseIdent() : (this.checkUnreserved(e.imported), e.local = e.imported), this.checkLValSimple(e.local, R), this.finishNode(e, "ImportSpecifier");
  }, l.parseImportDefaultSpecifier = function () {
    var e = this.startNode();
    return e.local = this.parseIdent(), this.checkLValSimple(e.local, R), this.finishNode(e, "ImportDefaultSpecifier");
  }, l.parseImportNamespaceSpecifier = function () {
    var e = this.startNode();
    return this.next(), this.expectContextual("as"), e.local = this.parseIdent(), this.checkLValSimple(e.local, R), this.finishNode(e, "ImportNamespaceSpecifier");
  }, l.parseImportSpecifiers = function () {
    var e = [],
      t = !0;
    if (this.type === a.name && (e.push(this.parseImportDefaultSpecifier()), !this.eat(a.comma))) return e;
    if (this.type === a.star) return e.push(this.parseImportNamespaceSpecifier()), e;
    for (this.expect(a.braceL); !this.eat(a.braceR);) {
      if (t) t = !1;else if (this.expect(a.comma), this.afterTrailingComma(a.braceR)) break;
      e.push(this.parseImportSpecifier());
    }
    return e;
  }, l.parseModuleExportName = function () {
    if (this.options.ecmaVersion >= 13 && this.type === a.string) {
      var e = this.parseLiteral(this.value);
      return bt.test(e.value) && this.raise(e.start, "An export name cannot include a lone surrogate."), e;
    }
    return this.parseIdent(!0);
  }, l.adaptDirectivePrologue = function (e) {
    for (var t = 0; t < e.length && this.isDirectiveCandidate(e[t]); ++t) e[t].directive = e[t].expression.raw.slice(1, -1);
  }, l.isDirectiveCandidate = function (e) {
    return this.options.ecmaVersion >= 5 && e.type === "ExpressionStatement" && e.expression.type === "Literal" && typeof e.expression.value == "string" && (this.input[e.start] === '"' || this.input[e.start] === "'");
  };
  var I = y.prototype;
  I.toAssignable = function (e, t, i) {
    if (this.options.ecmaVersion >= 6 && e) switch (e.type) {
      case "Identifier":
        this.inAsync && e.name === "await" && this.raise(e.start, "Cannot use 'await' as identifier inside an async function");
        break;
      case "ObjectPattern":
      case "ArrayPattern":
      case "AssignmentPattern":
      case "RestElement":
        break;
      case "ObjectExpression":
        e.type = "ObjectPattern", i && this.checkPatternErrors(i, !0);
        for (var s = 0, r = e.properties; s < r.length; s += 1) {
          var n = r[s];
          this.toAssignable(n, t), n.type === "RestElement" && (n.argument.type === "ArrayPattern" || n.argument.type === "ObjectPattern") && this.raise(n.argument.start, "Unexpected token");
        }
        break;
      case "Property":
        e.kind !== "init" && this.raise(e.key.start, "Object pattern can't contain getter or setter"), this.toAssignable(e.value, t);
        break;
      case "ArrayExpression":
        e.type = "ArrayPattern", i && this.checkPatternErrors(i, !0), this.toAssignableList(e.elements, t);
        break;
      case "SpreadElement":
        e.type = "RestElement", this.toAssignable(e.argument, t), e.argument.type === "AssignmentPattern" && this.raise(e.argument.start, "Rest elements cannot have a default value");
        break;
      case "AssignmentExpression":
        e.operator !== "=" && this.raise(e.left.end, "Only '=' operator can be used for specifying default value."), e.type = "AssignmentPattern", delete e.operator, this.toAssignable(e.left, t);
        break;
      case "ParenthesizedExpression":
        this.toAssignable(e.expression, t, i);
        break;
      case "ChainExpression":
        this.raiseRecoverable(e.start, "Optional chaining cannot appear in left-hand side");
        break;
      case "MemberExpression":
        if (!t) break;
      default:
        this.raise(e.start, "Assigning to rvalue");
    } else i && this.checkPatternErrors(i, !0);
    return e;
  }, I.toAssignableList = function (e, t) {
    for (var i = e.length, s = 0; s < i; s++) {
      var r = e[s];
      r && this.toAssignable(r, t);
    }
    if (i) {
      var n = e[i - 1];
      this.options.ecmaVersion === 6 && t && n && n.type === "RestElement" && n.argument.type !== "Identifier" && this.unexpected(n.argument.start);
    }
    return e;
  }, I.parseSpread = function (e) {
    var t = this.startNode();
    return this.next(), t.argument = this.parseMaybeAssign(!1, e), this.finishNode(t, "SpreadElement");
  }, I.parseRestBinding = function () {
    var e = this.startNode();
    return this.next(), this.options.ecmaVersion === 6 && this.type !== a.name && this.unexpected(), e.argument = this.parseBindingAtom(), this.finishNode(e, "RestElement");
  }, I.parseBindingAtom = function () {
    if (this.options.ecmaVersion >= 6) switch (this.type) {
      case a.bracketL:
        var e = this.startNode();
        return this.next(), e.elements = this.parseBindingList(a.bracketR, !0, !0), this.finishNode(e, "ArrayPattern");
      case a.braceL:
        return this.parseObj(!0);
    }
    return this.parseIdent();
  }, I.parseBindingList = function (e, t, i, s) {
    for (var r = [], n = !0; !this.eat(e);) if (n ? n = !1 : this.expect(a.comma), t && this.type === a.comma) r.push(null);else {
      if (i && this.afterTrailingComma(e)) break;
      if (this.type === a.ellipsis) {
        var u = this.parseRestBinding();
        this.parseBindingListItem(u), r.push(u), this.type === a.comma && this.raiseRecoverable(this.start, "Comma is not permitted after the rest element"), this.expect(e);
        break;
      } else r.push(this.parseAssignableListItem(s));
    }
    return r;
  }, I.parseAssignableListItem = function (e) {
    var t = this.parseMaybeDefault(this.start, this.startLoc);
    return this.parseBindingListItem(t), t;
  }, I.parseBindingListItem = function (e) {
    return e;
  }, I.parseMaybeDefault = function (e, t, i) {
    if (i = i || this.parseBindingAtom(), this.options.ecmaVersion < 6 || !this.eat(a.eq)) return i;
    var s = this.startNodeAt(e, t);
    return s.left = i, s.right = this.parseMaybeAssign(), this.finishNode(s, "AssignmentPattern");
  }, I.checkLValSimple = function (e, t, i) {
    t === void 0 && (t = re);
    var s = t !== re;
    switch (e.type) {
      case "Identifier":
        this.strict && this.reservedWordsStrictBind.test(e.name) && this.raiseRecoverable(e.start, (s ? "Binding " : "Assigning to ") + e.name + " in strict mode"), s && (t === R && e.name === "let" && this.raiseRecoverable(e.start, "let is disallowed as a lexically bound name"), i && (Y(i, e.name) && this.raiseRecoverable(e.start, "Argument name clash"), i[e.name] = !0), t !== Me && this.declareName(e.name, t, e.start));
        break;
      case "ChainExpression":
        this.raiseRecoverable(e.start, "Optional chaining cannot appear in left-hand side");
        break;
      case "MemberExpression":
        s && this.raiseRecoverable(e.start, "Binding member expression");
        break;
      case "ParenthesizedExpression":
        return s && this.raiseRecoverable(e.start, "Binding parenthesized expression"), this.checkLValSimple(e.expression, t, i);
      default:
        this.raise(e.start, (s ? "Binding" : "Assigning to") + " rvalue");
    }
  }, I.checkLValPattern = function (e, t, i) {
    switch (t === void 0 && (t = re), e.type) {
      case "ObjectPattern":
        for (var s = 0, r = e.properties; s < r.length; s += 1) {
          var n = r[s];
          this.checkLValInnerPattern(n, t, i);
        }
        break;
      case "ArrayPattern":
        for (var u = 0, o = e.elements; u < o.length; u += 1) {
          var h = o[u];
          h && this.checkLValInnerPattern(h, t, i);
        }
        break;
      default:
        this.checkLValSimple(e, t, i);
    }
  }, I.checkLValInnerPattern = function (e, t, i) {
    switch (t === void 0 && (t = re), e.type) {
      case "Property":
        this.checkLValInnerPattern(e.value, t, i);
        break;
      case "AssignmentPattern":
        this.checkLValPattern(e.left, t, i);
        break;
      case "RestElement":
        this.checkLValPattern(e.argument, t, i);
        break;
      default:
        this.checkLValPattern(e, t, i);
    }
  };
  var P = function (t, i, s, r, n) {
      this.token = t, this.isExpr = !!i, this.preserveSpace = !!s, this.override = r, this.generator = !!n;
    },
    b = {
      b_stat: new P("{", !1),
      b_expr: new P("{", !0),
      b_tmpl: new P("${", !1),
      p_stat: new P("(", !1),
      p_expr: new P("(", !0),
      q_tmpl: new P("`", !0, !0, function (e) {
        return e.tryReadTemplateToken();
      }),
      f_stat: new P("function", !1),
      f_expr: new P("function", !0),
      f_expr_gen: new P("function", !0, !1, null, !0),
      f_gen: new P("function", !1, !1, null, !0)
    },
    H = y.prototype;
  H.initialContext = function () {
    return [b.b_stat];
  }, H.curContext = function () {
    return this.context[this.context.length - 1];
  }, H.braceIsBlock = function (e) {
    var t = this.curContext();
    return t === b.f_expr || t === b.f_stat ? !0 : e === a.colon && (t === b.b_stat || t === b.b_expr) ? !t.isExpr : e === a._return || e === a.name && this.exprAllowed ? S.test(this.input.slice(this.lastTokEnd, this.start)) : e === a._else || e === a.semi || e === a.eof || e === a.parenR || e === a.arrow ? !0 : e === a.braceL ? t === b.b_stat : e === a._var || e === a._const || e === a.name ? !1 : !this.exprAllowed;
  }, H.inGeneratorContext = function () {
    for (var e = this.context.length - 1; e >= 1; e--) {
      var t = this.context[e];
      if (t.token === "function") return t.generator;
    }
    return !1;
  }, H.updateContext = function (e) {
    var t,
      i = this.type;
    i.keyword && e === a.dot ? this.exprAllowed = !1 : (t = i.updateContext) ? t.call(this, e) : this.exprAllowed = i.beforeExpr;
  }, H.overrideContext = function (e) {
    this.curContext() !== e && (this.context[this.context.length - 1] = e);
  }, a.parenR.updateContext = a.braceR.updateContext = function () {
    if (this.context.length === 1) {
      this.exprAllowed = !0;
      return;
    }
    var e = this.context.pop();
    e === b.b_stat && this.curContext().token === "function" && (e = this.context.pop()), this.exprAllowed = !e.isExpr;
  }, a.braceL.updateContext = function (e) {
    this.context.push(this.braceIsBlock(e) ? b.b_stat : b.b_expr), this.exprAllowed = !0;
  }, a.dollarBraceL.updateContext = function () {
    this.context.push(b.b_tmpl), this.exprAllowed = !0;
  }, a.parenL.updateContext = function (e) {
    var t = e === a._if || e === a._for || e === a._with || e === a._while;
    this.context.push(t ? b.p_stat : b.p_expr), this.exprAllowed = !0;
  }, a.incDec.updateContext = function () {}, a._function.updateContext = a._class.updateContext = function (e) {
    e.beforeExpr && e !== a._else && !(e === a.semi && this.curContext() !== b.p_stat) && !(e === a._return && S.test(this.input.slice(this.lastTokEnd, this.start))) && !((e === a.colon || e === a.braceL) && this.curContext() === b.b_stat) ? this.context.push(b.f_expr) : this.context.push(b.f_stat), this.exprAllowed = !1;
  }, a.colon.updateContext = function () {
    this.curContext().token === "function" && this.context.pop(), this.exprAllowed = !0;
  }, a.backQuote.updateContext = function () {
    this.curContext() === b.q_tmpl ? this.context.pop() : this.context.push(b.q_tmpl), this.exprAllowed = !1;
  }, a.star.updateContext = function (e) {
    if (e === a._function) {
      var t = this.context.length - 1;
      this.context[t] === b.f_expr ? this.context[t] = b.f_expr_gen : this.context[t] = b.f_gen;
    }
    this.exprAllowed = !0;
  }, a.name.updateContext = function (e) {
    var t = !1;
    this.options.ecmaVersion >= 6 && e !== a.dot && (this.value === "of" && !this.exprAllowed || this.value === "yield" && this.inGeneratorContext()) && (t = !0), this.exprAllowed = t;
  };
  var p = y.prototype;
  p.checkPropClash = function (e, t, i) {
    if (!(this.options.ecmaVersion >= 9 && e.type === "SpreadElement") && !(this.options.ecmaVersion >= 6 && (e.computed || e.method || e.shorthand))) {
      var s = e.key,
        r;
      switch (s.type) {
        case "Identifier":
          r = s.name;
          break;
        case "Literal":
          r = String(s.value);
          break;
        default:
          return;
      }
      var n = e.kind;
      if (this.options.ecmaVersion >= 6) {
        r === "__proto__" && n === "init" && (t.proto && (i ? i.doubleProto < 0 && (i.doubleProto = s.start) : this.raiseRecoverable(s.start, "Redefinition of __proto__ property")), t.proto = !0);
        return;
      }
      r = "$" + r;
      var u = t[r];
      if (u) {
        var o;
        n === "init" ? o = this.strict && u.init || u.get || u.set : o = u.init || u[n], o && this.raiseRecoverable(s.start, "Redefinition of property");
      } else u = t[r] = {
        init: !1,
        get: !1,
        set: !1
      };
      u[n] = !0;
    }
  }, p.parseExpression = function (e, t) {
    var i = this.start,
      s = this.startLoc,
      r = this.parseMaybeAssign(e, t);
    if (this.type === a.comma) {
      var n = this.startNodeAt(i, s);
      for (n.expressions = [r]; this.eat(a.comma);) n.expressions.push(this.parseMaybeAssign(e, t));
      return this.finishNode(n, "SequenceExpression");
    }
    return r;
  }, p.parseMaybeAssign = function (e, t, i) {
    if (this.isContextual("yield")) {
      if (this.inGenerator) return this.parseYield(e);
      this.exprAllowed = !1;
    }
    var s = !1,
      r = -1,
      n = -1,
      u = -1;
    t ? (r = t.parenthesizedAssign, n = t.trailingComma, u = t.doubleProto, t.parenthesizedAssign = t.trailingComma = -1) : (t = new ne(), s = !0);
    var o = this.start,
      h = this.startLoc;
    (this.type === a.parenL || this.type === a.name) && (this.potentialArrowAt = this.start, this.potentialArrowInForAwait = e === "await");
    var f = this.parseMaybeConditional(e, t);
    if (i && (f = i.call(this, f, o, h)), this.type.isAssign) {
      var d = this.startNodeAt(o, h);
      return d.operator = this.value, this.type === a.eq && (f = this.toAssignable(f, !1, t)), s || (t.parenthesizedAssign = t.trailingComma = t.doubleProto = -1), t.shorthandAssign >= f.start && (t.shorthandAssign = -1), this.type === a.eq ? this.checkLValPattern(f) : this.checkLValSimple(f), d.left = f, this.next(), d.right = this.parseMaybeAssign(e), u > -1 && (t.doubleProto = u), this.finishNode(d, "AssignmentExpression");
    } else s && this.checkExpressionErrors(t, !0);
    return r > -1 && (t.parenthesizedAssign = r), n > -1 && (t.trailingComma = n), f;
  }, p.parseMaybeConditional = function (e, t) {
    var i = this.start,
      s = this.startLoc,
      r = this.parseExprOps(e, t);
    if (this.checkExpressionErrors(t)) return r;
    if (this.eat(a.question)) {
      var n = this.startNodeAt(i, s);
      return n.test = r, n.consequent = this.parseMaybeAssign(), this.expect(a.colon), n.alternate = this.parseMaybeAssign(e), this.finishNode(n, "ConditionalExpression");
    }
    return r;
  }, p.parseExprOps = function (e, t) {
    var i = this.start,
      s = this.startLoc,
      r = this.parseMaybeUnary(t, !1, !1, e);
    return this.checkExpressionErrors(t) || r.start === i && r.type === "ArrowFunctionExpression" ? r : this.parseExprOp(r, i, s, -1, e);
  }, p.parseExprOp = function (e, t, i, s, r) {
    var n = this.type.binop;
    if (n != null && (!r || this.type !== a._in) && n > s) {
      var u = this.type === a.logicalOR || this.type === a.logicalAND,
        o = this.type === a.coalesce;
      o && (n = a.logicalAND.binop);
      var h = this.value;
      this.next();
      var f = this.start,
        d = this.startLoc,
        C = this.parseExprOp(this.parseMaybeUnary(null, !1, !1, r), f, d, n, r),
        q = this.buildBinary(t, i, e, C, h, u || o);
      return (u && this.type === a.coalesce || o && (this.type === a.logicalOR || this.type === a.logicalAND)) && this.raiseRecoverable(this.start, "Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses"), this.parseExprOp(q, t, i, s, r);
    }
    return e;
  }, p.buildBinary = function (e, t, i, s, r, n) {
    s.type === "PrivateIdentifier" && this.raise(s.start, "Private identifier can only be left side of binary expression");
    var u = this.startNodeAt(e, t);
    return u.left = i, u.operator = r, u.right = s, this.finishNode(u, n ? "LogicalExpression" : "BinaryExpression");
  }, p.parseMaybeUnary = function (e, t, i, s) {
    var r = this.start,
      n = this.startLoc,
      u;
    if (this.isContextual("await") && this.canAwait) u = this.parseAwait(s), t = !0;else if (this.type.prefix) {
      var o = this.startNode(),
        h = this.type === a.incDec;
      o.operator = this.value, o.prefix = !0, this.next(), o.argument = this.parseMaybeUnary(null, !0, h, s), this.checkExpressionErrors(e, !0), h ? this.checkLValSimple(o.argument) : this.strict && o.operator === "delete" && o.argument.type === "Identifier" ? this.raiseRecoverable(o.start, "Deleting local variable in strict mode") : o.operator === "delete" && qe(o.argument) ? this.raiseRecoverable(o.start, "Private fields can not be deleted") : t = !0, u = this.finishNode(o, h ? "UpdateExpression" : "UnaryExpression");
    } else if (!t && this.type === a.privateId) (s || this.privateNameStack.length === 0) && this.options.checkPrivateFields && this.unexpected(), u = this.parsePrivateIdent(), this.type !== a._in && this.unexpected();else {
      if (u = this.parseExprSubscripts(e, s), this.checkExpressionErrors(e)) return u;
      for (; this.type.postfix && !this.canInsertSemicolon();) {
        var f = this.startNodeAt(r, n);
        f.operator = this.value, f.prefix = !1, f.argument = u, this.checkLValSimple(u), this.next(), u = this.finishNode(f, "UpdateExpression");
      }
    }
    if (!i && this.eat(a.starstar)) {
      if (t) this.unexpected(this.lastTokStart);else return this.buildBinary(r, n, u, this.parseMaybeUnary(null, !1, !1, s), "**", !1);
    } else return u;
  };
  function qe(e) {
    return e.type === "MemberExpression" && e.property.type === "PrivateIdentifier" || e.type === "ChainExpression" && qe(e.expression);
  }