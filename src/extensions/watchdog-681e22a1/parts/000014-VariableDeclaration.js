var bc,
    wc,
    Sc,
    Tc,
    Ec,
    xc,
    HT = {
      Program(t, e) {
        let n = e.indent.repeat(e.indentLevel),
          {
            lineEnd: r,
            writeComments: i
          } = e;
        i && t.comments != null && re(e, t.comments, n, r);
        let o = t.body,
          {
            length: s
          } = o;
        for (let u = 0; u < s; u++) {
          let c = o[u];
          i && c.comments != null && re(e, c.comments, n, r), e.write(n), this[c.type](c, e), e.write(r);
        }
        i && t.trailingComments != null && re(e, t.trailingComments, n, r);
      },
      BlockStatement: xc = function (t, e) {
        let n = e.indent.repeat(e.indentLevel++),
          {
            lineEnd: r,
            writeComments: i
          } = e,
          o = n + e.indent;
        e.write("{");
        let s = t.body;
        if (s != null && s.length > 0) {
          e.write(r), i && t.comments != null && re(e, t.comments, o, r);
          let {
            length: u
          } = s;
          for (let c = 0; c < u; c++) {
            let a = s[c];
            i && a.comments != null && re(e, a.comments, o, r), e.write(o), this[a.type](a, e), e.write(r);
          }
          e.write(n);
        } else i && t.comments != null && (e.write(r), re(e, t.comments, o, r), e.write(n));
        i && t.trailingComments != null && re(e, t.trailingComments, o, r), e.write("}"), e.indentLevel--;
      },
      ClassBody: xc,
      StaticBlock(t, e) {
        e.write("static "), this.BlockStatement(t, e);
      },
      EmptyStatement(t, e) {
        e.write(";");
      },
      ExpressionStatement(t, e) {
        let n = e.expressionsPrecedence[t.expression.type];
        n === lt || n === 3 && t.expression.left.type[0] === "O" ? (e.write("("), this[t.expression.type](t.expression, e), e.write(")")) : this[t.expression.type](t.expression, e), e.write(";");
      },
      IfStatement(t, e) {
        e.write("if ("), this[t.test.type](t.test, e), e.write(") "), this[t.consequent.type](t.consequent, e), t.alternate != null && (e.write(" else "), this[t.alternate.type](t.alternate, e));
      },
      LabeledStatement(t, e) {
        this[t.label.type](t.label, e), e.write(": "), this[t.body.type](t.body, e);
      },
      BreakStatement(t, e) {
        e.write("break"), t.label != null && (e.write(" "), this[t.label.type](t.label, e)), e.write(";");
      },
      ContinueStatement(t, e) {
        e.write("continue"), t.label != null && (e.write(" "), this[t.label.type](t.label, e)), e.write(";");
      },
      WithStatement(t, e) {
        e.write("with ("), this[t.object.type](t.object, e), e.write(") "), this[t.body.type](t.body, e);
      },
      SwitchStatement(t, e) {
        let n = e.indent.repeat(e.indentLevel++),
          {
            lineEnd: r,
            writeComments: i
          } = e;
        e.indentLevel++;
        let o = n + e.indent,
          s = o + e.indent;
        e.write("switch ("), this[t.discriminant.type](t.discriminant, e), e.write(") {" + r);
        let {
            cases: u
          } = t,
          {
            length: c
          } = u;
        for (let a = 0; a < c; a++) {
          let l = u[a];
          i && l.comments != null && re(e, l.comments, o, r), l.test ? (e.write(o + "case "), this[l.test.type](l.test, e), e.write(":" + r)) : e.write(o + "default:" + r);
          let {
              consequent: p
            } = l,
            {
              length: m
            } = p;
          for (let b = 0; b < m; b++) {
            let T = p[b];
            i && T.comments != null && re(e, T.comments, s, r), e.write(s), this[T.type](T, e), e.write(r);
          }
        }
        e.indentLevel -= 2, e.write(n + "}");
      },
      ReturnStatement(t, e) {
        e.write("return"), t.argument && (e.write(" "), this[t.argument.type](t.argument, e)), e.write(";");
      },
      ThrowStatement(t, e) {
        e.write("throw "), this[t.argument.type](t.argument, e), e.write(";");
      },
      TryStatement(t, e) {
        if (e.write("try "), this[t.block.type](t.block, e), t.handler) {
          let {
            handler: n
          } = t;
          n.param == null ? e.write(" catch ") : (e.write(" catch ("), this[n.param.type](n.param, e), e.write(") ")), this[n.body.type](n.body, e);
        }
        t.finalizer && (e.write(" finally "), this[t.finalizer.type](t.finalizer, e));
      },
      WhileStatement(t, e) {
        e.write("while ("), this[t.test.type](t.test, e), e.write(") "), this[t.body.type](t.body, e);
      },
      DoWhileStatement(t, e) {
        e.write("do "), this[t.body.type](t.body, e), e.write(" while ("), this[t.test.type](t.test, e), e.write(");");
      },
      ForStatement(t, e) {
        if (e.write("for ("), t.init != null) {
          let {
            init: n
          } = t;
          n.type[0] === "V" ? so(e, n) : this[n.type](n, e);
        }
        e.write("; "), t.test && this[t.test.type](t.test, e), e.write("; "), t.update && this[t.update.type](t.update, e), e.write(") "), this[t.body.type](t.body, e);
      },
      ForInStatement: bc = function (t, e) {
        e.write(`for ${t.await ? "await " : ""}(`);
        let {
          left: n
        } = t;
        n.type[0] === "V" ? so(e, n) : this[n.type](n, e), e.write(t.type[3] === "I" ? " in " : " of "), this[t.right.type](t.right, e), e.write(") "), this[t.body.type](t.body, e);
      },
      ForOfStatement: bc,
      DebuggerStatement(t, e) {
        e.write("debugger;", t);
      },
      FunctionDeclaration: wc = function (t, e) {
        e.write((t.async ? "async " : "") + (t.generator ? "function* " : "function ") + (t.id ? t.id.name : ""), t), Pt(e, t.params), e.write(" "), this[t.body.type](t.body, e);
      },
      FunctionExpression: wc,
      VariableDeclaration(t, e) {
        so(e, t), e.write(";");
      },
      VariableDeclarator(t, e) {
        this[t.id.type](t.id, e), t.init != null && (e.write(" = "), this[t.init.type](t.init, e));
      },
      ClassDeclaration(t, e) {
        if (e.write("class " + (t.id ? `${t.id.name} ` : ""), t), t.superClass) {
          e.write("extends ");
          let {
              superClass: n
            } = t,
            {
              type: r
            } = n,
            i = e.expressionsPrecedence[r];
          (r[0] !== "C" || r[1] !== "l" || r[5] !== "E") && (i === lt || i < e.expressionsPrecedence.ClassExpression) ? (e.write("("), this[t.superClass.type](n, e), e.write(")")) : this[n.type](n, e), e.write(" ");
        }
        this.ClassBody(t.body, e);
      },
      ImportDeclaration(t, e) {
        e.write("import ");
        let {
            specifiers: n
          } = t,
          {
            length: r
          } = n,
          i = 0;
        if (r > 0) {
          for (; i < r;) {
            i > 0 && e.write(", ");
            let o = n[i],
              s = o.type[6];
            if (s === "D") e.write(o.local.name, o), i++;else if (s === "N") e.write("* as " + o.local.name, o), i++;else break;
          }
          if (i < r) {
            for (e.write("{");;) {
              let o = n[i],
                {
                  name: s
                } = o.imported;
              if (e.write(s, o), s !== o.local.name && e.write(" as " + o.local.name), ++i < r) e.write(", ");else break;
            }
            e.write("}");
          }
          e.write(" from ");
        }
        this.Literal(t.source, e), e.write(";");
      },
      ImportExpression(t, e) {
        e.write("import("), this[t.source.type](t.source, e), e.write(")");
      },
      ExportDefaultDeclaration(t, e) {
        e.write("export default "), this[t.declaration.type](t.declaration, e), e.expressionsPrecedence[t.declaration.type] != null && t.declaration.type[0] !== "F" && e.write(";");
      },
      ExportNamedDeclaration(t, e) {
        if (e.write("export "), t.declaration) this[t.declaration.type](t.declaration, e);else {
          e.write("{");
          let {
              specifiers: n
            } = t,
            {
              length: r
            } = n;
          if (r > 0) for (let i = 0;;) {
            let o = n[i],
              {
                name: s
              } = o.local;
            if (e.write(s, o), s !== o.exported.name && e.write(" as " + o.exported.name), ++i < r) e.write(", ");else break;
          }
          e.write("}"), t.source && (e.write(" from "), this.Literal(t.source, e)), e.write(";");
        }
      },
      ExportAllDeclaration(t, e) {
        t.exported != null ? e.write("export * as " + t.exported.name + " from ") : e.write("export * from "), this.Literal(t.source, e), e.write(";");
      },
      MethodDefinition(t, e) {
        t.static && e.write("static ");
        let n = t.kind[0];
        (n === "g" || n === "s") && e.write(t.kind + " "), t.value.async && e.write("async "), t.value.generator && e.write("*"), t.computed ? (e.write("["), this[t.key.type](t.key, e), e.write("]")) : this[t.key.type](t.key, e), Pt(e, t.value.params), e.write(" "), this[t.value.body.type](t.value.body, e);
      },
      ClassExpression(t, e) {
        this.ClassDeclaration(t, e);
      },
      ArrowFunctionExpression(t, e) {
        e.write(t.async ? "async " : "", t);
        let {
          params: n
        } = t;
        n != null && (n.length === 1 && n[0].type[0] === "I" ? e.write(n[0].name, n[0]) : Pt(e, t.params)), e.write(" => "), t.body.type[0] === "O" ? (e.write("("), this.ObjectExpression(t.body, e), e.write(")")) : this[t.body.type](t.body, e);
      },
      ThisExpression(t, e) {
        e.write("this", t);
      },
      Super(t, e) {
        e.write("super", t);
      },
      RestElement: Sc = function (t, e) {
        e.write("..."), this[t.argument.type](t.argument, e);
      },
      SpreadElement: Sc,
      YieldExpression(t, e) {
        e.write(t.delegate ? "yield*" : "yield"), t.argument && (e.write(" "), this[t.argument.type](t.argument, e));
      },
      AwaitExpression(t, e) {
        e.write("await ", t), Ar(e, t.argument, t);
      },
      TemplateLiteral(t, e) {
        let {
          quasis: n,
          expressions: r
        } = t;
        e.write("`");
        let {
          length: i
        } = r;
        for (let s = 0; s < i; s++) {
          let u = r[s],
            c = n[s];
          e.write(c.value.raw, c), e.write("${"), this[u.type](u, e), e.write("}");
        }
        let o = n[n.length - 1];
        e.write(o.value.raw, o), e.write("`");
      },
      TemplateElement(t, e) {
        e.write(t.value.raw, t);
      },
      TaggedTemplateExpression(t, e) {
        Ar(e, t.tag, t), this[t.quasi.type](t.quasi, e);
      },
      ArrayExpression: Ec = function (t, e) {
        if (e.write("["), t.elements.length > 0) {
          let {
              elements: n
            } = t,
            {
              length: r
            } = n;
          for (let i = 0;;) {
            let o = n[i];
            if (o != null && this[o.type](o, e), ++i < r) e.write(", ");else {
              o == null && e.write(", ");
              break;
            }
          }
        }
        e.write("]");
      },
      ArrayPattern: Ec,
      ObjectExpression(t, e) {
        let n = e.indent.repeat(e.indentLevel++),
          {
            lineEnd: r,
            writeComments: i
          } = e,
          o = n + e.indent;
        if (e.write("{"), t.properties.length > 0) {
          e.write(r), i && t.comments != null && re(e, t.comments, o, r);
          let s = "," + r,
            {
              properties: u
            } = t,
            {
              length: c
            } = u;
          for (let a = 0;;) {
            let l = u[a];
            if (i && l.comments != null && re(e, l.comments, o, r), e.write(o), this[l.type](l, e), ++a < c) e.write(s);else break;
          }
          e.write(r), i && t.trailingComments != null && re(e, t.trailingComments, o, r), e.write(n + "}");
        } else i ? t.comments != null ? (e.write(r), re(e, t.comments, o, r), t.trailingComments != null && re(e, t.trailingComments, o, r), e.write(n + "}")) : t.trailingComments != null ? (e.write(r), re(e, t.trailingComments, o, r), e.write(n + "}")) : e.write("}") : e.write("}");
        e.indentLevel--;
      },
      Property(t, e) {
        t.method || t.kind[0] !== "i" ? this.MethodDefinition(t, e) : (t.shorthand || (t.computed ? (e.write("["), this[t.key.type](t.key, e), e.write("]")) : this[t.key.type](t.key, e), e.write(": ")), this[t.value.type](t.value, e));
      },
      PropertyDefinition(t, e) {
        if (t.static && e.write("static "), t.computed && e.write("["), this[t.key.type](t.key, e), t.computed && e.write("]"), t.value == null) {
          t.key.type[0] !== "F" && e.write(";");
          return;
        }
        e.write(" = "), this[t.value.type](t.value, e), e.write(";");
      },
      ObjectPattern(t, e) {
        if (e.write("{"), t.properties.length > 0) {
          let {
              properties: n
            } = t,
            {
              length: r
            } = n;
          for (let i = 0; this[n[i].type](n[i], e), ++i < r;) e.write(", ");
        }
        e.write("}");
      },
      SequenceExpression(t, e) {
        Pt(e, t.expressions);
      },
      UnaryExpression(t, e) {
        if (t.prefix) {
          let {
            operator: n,
            argument: r,
            argument: {
              type: i
            }
          } = t;
          e.write(n);
          let o = Ac(e, r, t);
          !o && (n.length > 1 || i[0] === "U" && (i[1] === "n" || i[1] === "p") && r.prefix && r.operator[0] === n && (n === "+" || n === "-")) && e.write(" "), o ? (e.write(n.length > 1 ? " (" : "("), this[i](r, e), e.write(")")) : this[i](r, e);
        } else this[t.argument.type](t.argument, e), e.write(t.operator);
      },
      UpdateExpression(t, e) {
        t.prefix ? (e.write(t.operator), this[t.argument.type](t.argument, e)) : (this[t.argument.type](t.argument, e), e.write(t.operator));
      },
      AssignmentExpression(t, e) {
        this[t.left.type](t.left, e), e.write(" " + t.operator + " "), this[t.right.type](t.right, e);
      },
      AssignmentPattern(t, e) {
        this[t.left.type](t.left, e), e.write(" = "), this[t.right.type](t.right, e);
      },
      BinaryExpression: Tc = function (t, e) {
        let n = t.operator === "in";
        n && e.write("("), Ar(e, t.left, t, !1), e.write(" " + t.operator + " "), Ar(e, t.right, t, !0), n && e.write(")");
      },
      LogicalExpression: Tc,
      ConditionalExpression(t, e) {
        let {
            test: n
          } = t,
          r = e.expressionsPrecedence[n.type];
        r === lt || r <= e.expressionsPrecedence.ConditionalExpression ? (e.write("("), this[n.type](n, e), e.write(")")) : this[n.type](n, e), e.write(" ? "), this[t.consequent.type](t.consequent, e), e.write(" : "), this[t.alternate.type](t.alternate, e);
      },
      NewExpression(t, e) {
        e.write("new ");
        let n = e.expressionsPrecedence[t.callee.type];
        n === lt || n < e.expressionsPrecedence.CallExpression || J_(t.callee) ? (e.write("("), this[t.callee.type](t.callee, e), e.write(")")) : this[t.callee.type](t.callee, e), Pt(e, t.arguments);
      },
      CallExpression(t, e) {
        let n = e.expressionsPrecedence[t.callee.type];
        n === lt || n < e.expressionsPrecedence.CallExpression ? (e.write("("), this[t.callee.type](t.callee, e), e.write(")")) : this[t.callee.type](t.callee, e), t.optional && e.write("?."), Pt(e, t.arguments);
      },
      ChainExpression(t, e) {
        this[t.expression.type](t.expression, e);
      },
      MemberExpression(t, e) {
        let n = e.expressionsPrecedence[t.object.type];
        n === lt || n < e.expressionsPrecedence.MemberExpression ? (e.write("("), this[t.object.type](t.object, e), e.write(")")) : this[t.object.type](t.object, e), t.computed ? (t.optional && e.write("?."), e.write("["), this[t.property.type](t.property, e), e.write("]")) : (t.optional ? e.write("?.") : e.write("."), this[t.property.type](t.property, e));
      },
      MetaProperty(t, e) {
        e.write(t.meta.name + "." + t.property.name, t);
      },
      Identifier(t, e) {
        e.write(t.name, t);
      },
      PrivateIdentifier(t, e) {
        e.write(`#${t.name}`, t);
      },
      Literal(t, e) {
        t.raw != null ? e.write(t.raw, t) : t.regex != null ? this.RegExpLiteral(t, e) : t.bigint != null ? e.write(t.bigint + "n", t) : e.write(Y_(t.value), t);
      },
      RegExpLiteral(t, e) {
        let {
          regex: n
        } = t;
        e.write(`/${n.pattern}/${n.flags}`, t);
      }
    };
  var ao = {
      ArrayExpression: ["elements"],
      ArrayPattern: ["elements"],
      ArrowFunctionExpression: ["params", "body"],
      AssignmentExpression: ["left", "right"],
      AssignmentPattern: ["left", "right"],
      AwaitExpression: ["argument"],
      BinaryExpression: ["left", "right"],
      BlockStatement: ["body"],
      BreakStatement: ["label"],
      CallExpression: ["callee", "arguments"],
      CatchClause: ["param", "body"],
      ChainExpression: ["expression"],
      ClassBody: ["body"],
      ClassDeclaration: ["id", "superClass", "body"],
      ClassExpression: ["id", "superClass", "body"],
      ConditionalExpression: ["test", "consequent", "alternate"],
      ContinueStatement: ["label"],
      DebuggerStatement: [],
      DoWhileStatement: ["body", "test"],
      EmptyStatement: [],
      ExperimentalRestProperty: ["argument"],
      ExperimentalSpreadProperty: ["argument"],
      ExportAllDeclaration: ["exported", "source"],
      ExportDefaultDeclaration: ["declaration"],
      ExportNamedDeclaration: ["declaration", "specifiers", "source"],
      ExportSpecifier: ["exported", "local"],
      ExpressionStatement: ["expression"],
      ForInStatement: ["left", "right", "body"],
      ForOfStatement: ["left", "right", "body"],
      ForStatement: ["init", "test", "update", "body"],
      FunctionDeclaration: ["id", "params", "body"],
      FunctionExpression: ["id", "params", "body"],
      Identifier: [],
      IfStatement: ["test", "consequent", "alternate"],
      ImportDeclaration: ["specifiers", "source"],
      ImportDefaultSpecifier: ["local"],
      ImportExpression: ["source"],
      ImportNamespaceSpecifier: ["local"],
      ImportSpecifier: ["imported", "local"],
      JSXAttribute: ["name", "value"],
      JSXClosingElement: ["name"],
      JSXClosingFragment: [],
      JSXElement: ["openingElement", "children", "closingElement"],
      JSXEmptyExpression: [],
      JSXExpressionContainer: ["expression"],
      JSXFragment: ["openingFragment", "children", "closingFragment"],
      JSXIdentifier: [],
      JSXMemberExpression: ["object", "property"],
      JSXNamespacedName: ["namespace", "name"],
      JSXOpeningElement: ["name", "attributes"],
      JSXOpeningFragment: [],
      JSXSpreadAttribute: ["argument"],
      JSXSpreadChild: ["expression"],
      JSXText: [],
      LabeledStatement: ["label", "body"],
      Literal: [],
      LogicalExpression: ["left", "right"],
      MemberExpression: ["object", "property"],
      MetaProperty: ["meta", "property"],
      MethodDefinition: ["key", "value"],
      NewExpression: ["callee", "arguments"],
      ObjectExpression: ["properties"],
      ObjectPattern: ["properties"],
      PrivateIdentifier: [],
      Program: ["body"],
      Property: ["key", "value"],
      PropertyDefinition: ["key", "value"],
      RestElement: ["argument"],
      ReturnStatement: ["argument"],
      SequenceExpression: ["expressions"],
      SpreadElement: ["argument"],
      StaticBlock: ["body"],
      Super: [],
      SwitchCase: ["test", "consequent"],
      SwitchStatement: ["discriminant", "cases"],
      TaggedTemplateExpression: ["tag", "quasi"],
      TemplateElement: [],
      TemplateLiteral: ["quasis", "expressions"],
      ThisExpression: [],
      ThrowStatement: ["argument"],
      TryStatement: ["block", "handler", "finalizer"],
      UnaryExpression: ["argument"],
      UpdateExpression: ["argument"],
      VariableDeclaration: ["declarations"],
      VariableDeclarator: ["id", "init"],
      WhileStatement: ["test", "body"],
      WithStatement: ["object", "body"],
      YieldExpression: ["argument"]
    },
    X_ = Object.keys(ao);
  for (let t of X_) Object.freeze(ao[t]);
  Object.freeze(ao);
  var Xb = Z(ff()),
    pf = I("os");
  var ft = Z(I("fs")),
    df = Z(I("util"));
  var ME = df.promisify(ft.writeFile);
  var DE = Symbol("FsUtils");
  var UE = process.platform === "win32" ? "\\\\.\\pipe\\" : (0, pf.tmpdir)();
  var yn = "file:///",
    hf = t => t.startsWith(yn) && t[yn.length + 1] === ":";
  function Qb(t, e = !1) {
    if (!t) return t;
    if (hf(t)) {
      let n = yn.length;
      t = yn + t[n].toLowerCase() + t.substr(n + 1);
    } else mf(t) && (t = (e ? t[0].toUpperCase() : t[0].toLowerCase()) + t.substr(1));
    return t;
  }
  function Oo(t, e = !1) {
    if (!t) return t;
    if (t = Qb(t, e), hf(t)) {
      let n = yn.length;
      t = t.substr(0, n + 1) + t.substr(n + 1).replace(/\//g, "\\");
    } else mf(t) && (t = t.replace(/\//g, "\\"));
    return t;
  }
  var gf = t => t.startsWith("\\\\"),
    mf = t => /^[A-Za-z]:/.test(t) || gf(t);
  var jr = class jr {
    constructor(e, n, r, i, o) {
      this.original = e;
      this.metadata = n;
      this.actualRoot = r;
      this.actualSources = i;
      this.hasNames = o;
      this.sourceActualToOriginal = new Map();
      this.sourceOriginalToActual = new Map();
      this.id = jr.idCounter++;
      if (i.length !== e.sources.length) throw new Error("Expected actualSources.length === original.source.length");
      for (let s = 0; s < i.length; s++) {
        let u = i[s],
          c = e.sources[s];
        u !== null && c !== null && (this.sourceActualToOriginal.set(u, c), this.sourceOriginalToActual.set(c, u));
      }
    }
    get sources() {
      return this.actualSources.slice();
    }
    get sourceRoot() {
      return this.actualRoot;
    }
    computedSourceUrl(e) {
      return Oo(yf(_f(this.metadata.sourceMapUrl) ? this.metadata.compiledPath : this.metadata.sourceMapUrl, this.sourceRoot + e));
    }
    originalPositionFor(e) {
      var r;
      let n = to(this.original, e);
      return n.source && (n.source = (r = this.sourceOriginalToActual.get(n.source)) != null ? r : n.source), n;
    }
    generatedPositionFor(e) {
      var r;
      let n = (r = this.sourceActualToOriginal.get(e.source)) != null ? r : e.source;
      if (!isFinite(e.line)) {
        let i = e.bias || ct;
        return this.getBestGeneratedForOriginal(n, (o, s) => Zb(o, s) * i);
      }
      return no(this.original, {
        ...e,
        source: n
      });
    }
    allGeneratedPositionsFor(e) {
      var n;
      return ro(this.original, {
        ...e,
        source: (n = this.sourceActualToOriginal.get(e.source)) != null ? n : e.source
      });
    }
    sourceContentFor(e) {
      var r, i, o;
      e = (r = this.sourceActualToOriginal.get(e)) != null ? r : e;
      let n = this.original.sources.indexOf(e);
      return n === -1 ? null : (o = (i = this.original.sourcesContent) == null ? void 0 : i[n]) != null ? o : null;
    }
    eachMapping(e) {
      io(this.original, e);
    }
    decodedMappings() {
      return Fe(this.original);
    }
    names() {
      return this.original.names;
    }
    getBestGeneratedForOriginal(e, n) {
      let r;
      return this.eachMapping(i => {
        i.source === e && (!r || n(i, r) > 0) && (r = i);
      }), r ? {
        column: r.generatedColumn,
        line: r.generatedLine
      } : {
        column: null,
        line: null
      };
    }
  };
  jr.idCounter = 0;
  var No = jr,
    Zb = ({
      originalLine: t,
      originalColumn: e
    }, {
      originalLine: n,
      originalColumn: r
    }) => (t || 0) - (n || 0) || (e || 0) - (r || 0);
  var Lx = process.platform !== "win32";
  var bf,
    jx = process.platform === "win32" ? (bf = process.env.PATHEXT) == null ? void 0 : bf.toLowerCase().split(";") : void 0;
  var tw = new Set(["localhost", "127.0.0.1", "::1"]);
  var vf = t => tw.has(t.toLowerCase()),
    nw = t => {
      try {
        return new _n.URL(t).hostname.replace(/^\[|\]$/g, "");
      } catch {
        return t;
      }
    };
  var Sf = Sa(async t => {
    let e = nw(t);
    if (vf(e)) return !0;
    try {
      let n = await wf.promises.lookup(e);
      return vf(n.address);
    } catch {
      return !1;
    }
  });
  function yf(t, e) {
    try {
      return new _n.URL(e), e;
    } catch {}
    let n;
    try {
      n = new _n.URL(t || "");
    } catch {
      return e;
    }
    let r = n.protocol + "//";
    return n.username && (r += n.username + ":" + n.password + "@"), r += n.host, r += dt.dirname(n.pathname), r[r.length - 1] !== "/" && (r += "/"), r += e, r;
  }
  function _f(t) {
    return !!t && t.startsWith("data:");
  }
  var Fx = process.platform;
  var rw = 50,
    Fr = class t {
      constructor(e) {
        this.messageEmitter = new ne();
        this.endEmitter = new ne();
        this.onMessage = this.messageEmitter.event;
        this.onEnd = this.endEmitter.event;
        this._ws = e, this._ws.addEventListener("message", n => {
          this.messageEmitter.fire([n.data.toString("utf-8"), new Tt()]);
        }), this._ws.addEventListener("close", () => {
          this.endEmitter.fire(), this._ws = void 0;
        }), this._ws.addEventListener("error", () => {});
      }
      static async create(e, n, r) {
        let i = !e.startsWith("ws://"),
          o = await Sf(e);
        for (;;) {
          let s = Date.now() + rw;
          try {
            let u = {
                headers: {
                  host: r != null ? r : "localhost"
                },
                perMessageDeflate: !1,
                maxPayload: 268435456,
                rejectUnauthorized: !(i && o),
                followRedirects: !0
              },
              c = new Mu(e, [], u);
            return await Bu(new Promise((a, l) => {
              c.addEventListener("open", () => a(new t(c))), c.addEventListener("error", p => {
                let m = e === c.url ? e : c.url.replace(/^http(s?):/, "ws$1:");
                if (m === e) {
                  l(p.error);
                  return;
                }
                this.create(m, n, r).then(a, l);
              });
            }), Ot.withTimeout(2e3, n).token, `Could not open ${e}`).catch(a => {
              throw c.close(), a;
            });
          } catch (u) {
            if (n.isCancellationRequested) throw u;
            let c = s - Date.now();
            c > 0 && (await Du(c));
          }
        }
      }
      send(e) {
        var n;
        (n = this._ws) == null || n.send(e);
      }
      dispose() {
        return new Promise(e => {
          if (!this._ws) return e();
          this._ws.addEventListener("close", () => e()), this._ws.close();
        });
      }
    };
  var Tf = I("crypto"),
    Ef = () => (0, Tf.randomBytes)(12).toString("hex");
  var xf,
    Ur = class t {
      constructor(e, n) {
        this.info = e;
        this.server = n;
        this.onEndEmitter = new ne();
        this.cts = new Ot();
        this.gracefulExit = !1;
        this.targetAlive = !1;
        this.targetInfo = {
          targetId: (xf = this.info.ownId) != null ? xf : Ef(),
          processId: Number(this.info.pid) || 0,
          type: this.info.waitForDebugger ? "waitingForDebugger" : "",
          title: this.info.scriptName,
          url: "file://" + this.info.scriptName,
          openerId: this.info.openerId,
          attached: !0,
          canAccessOpener: !1,
          processInspectorPort: Number(new URL(this.info.inspectorURL).port)
        };
        this.onEnd = this.onEndEmitter.event;
        this.listenToServer();
      }
      get isTargetAlive() {
        return this.targetAlive;
      }
      static async attach(e) {
        let n = await new Promise((i, o) => {
            let s = Af.createConnection(e.ipcAddress, () => i(s));
            s.on("error", o);
          }),
          r = new ir(pe.null, n);
        return new t(e, r);
      }
      listenToServer() {
        let {
          server: e,
          targetInfo: n
        } = this;
        e.send(JSON.stringify({
          method: "Target.targetCreated",
          params: {
            targetInfo: n
          }
        })), e.onMessage(async ([r]) => {
          if (this.target && !r.includes("Target.attachToTarget") && !r.includes("Target.detachFromTarget")) {
            this.target.send(r);
            return;
          }
          let i = await this.execute(r);
          i && e.send(JSON.stringify(i));
        }), e.onEnd(() => {
          this.disposeTarget(), this.onEndEmitter.fire({
            killed: this.gracefulExit,
            code: this.gracefulExit ? 0 : 1
          });
        });
      }
      dispose() {
        this.gracefulExit = !0, this.cts.dispose(!0), this.disposeTarget(), this.server.dispose();
      }
      async execute(e) {
        var r;
        let n = JSON.parse(e);
        switch (n.method) {
          case "Target.attachToTarget":
            return this.target && this.disposeTarget(), this.target = await this.createTarget(), {
              id: n.id,
              result: {
                sessionId: this.targetInfo.targetId,
                __dynamicAttach: this.info.dynamicAttach ? !0 : void 0
              }
            };
          case "Target.detachFromTarget":
            return this.gracefulExit = !0, this.disposeTarget(), {
              id: n.id,
              result: {}
            };
          default:
            (r = this.target) == null || r.send(n);
            return;
        }
      }
      async createTarget() {
        this.gracefulExit = !1;
        let e = await Fr.create(this.info.inspectorURL, this.cts.token, this.info.remoteHostHeader);
        return e.onMessage(([n]) => this.server.send(n)), e.onEnd(() => {
          e && this.server.send(JSON.stringify({
            method: "Target.targetDestroyed",
            params: {
              targetId: this.targetInfo.targetId,
              sessionId: this.targetInfo.targetId
            }
          })), this.targetAlive = !1, this.server.dispose();
        }), e;
      }
      disposeTarget() {
        this.target && (this.target.dispose(), this.target = void 0);
      }
    };
  var qr = JSON.parse(process.env.NODE_INSPECTOR_INFO),
    Gr = new pe();
  Gr.setup({
    sinks: []
  });
  Oa(Gr, new St());
  (async () => {
    process.on("exit", () => {
      Gr.info("runtime", "Process exiting"), Gr.dispose(), qr.pid && !qr.dynamicAttach && (!t || t.isTargetAlive) && process.kill(Number(qr.pid));
    });
    let t = await Ur.attach(qr);
    t.onEnd(() => process.exit());
  })();