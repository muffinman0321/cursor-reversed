function (e, t, r) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          });
          var n = r(1),
            s = r(3),
            o = r(8),
            i = r(15);
          function a(e, t, r) {
            var i = null,
              a = function (e, t) {
                r && r(e, t), i && i.visit(e, t);
              },
              c = "function" == typeof r ? a : null,
              l = !1;
            if (t) {
              l = "boolean" == typeof t.comment && t.comment;
              var u = "boolean" == typeof t.attachComment && t.attachComment;
              (l || u) && ((i = new n.CommentHandler()).attach = u, t.comment = !0, c = a);
            }
            var d,
              p = !1;
            t && "string" == typeof t.sourceType && (p = "module" === t.sourceType), d = t && "boolean" == typeof t.jsx && t.jsx ? new s.JSXParser(e, t, c) : new o.Parser(e, t, c);
            var m = p ? d.parseModule() : d.parseScript();
            return l && i && (m.comments = i.comments), d.config.tokens && (m.tokens = d.tokens), d.config.tolerant && (m.errors = d.errorHandler.errors), m;
          }
          t.parse = a, t.parseModule = function (e, t, r) {
            var n = t || {};
            return n.sourceType = "module", a(e, n, r);
          }, t.parseScript = function (e, t, r) {
            var n = t || {};
            return n.sourceType = "script", a(e, n, r);
          }, t.tokenize = function (e, t, r) {
            var n,
              s = new i.Tokenizer(e, t);
            n = [];
            try {
              for (;;) {
                var o = s.getNextToken();
                if (!o) break;
                r && (o = r(o)), n.push(o);
              }
            } catch (e) {
              s.errorHandler.tolerate(e);
            }
            return s.errorHandler.tolerant && (n.errors = s.errors()), n;
          };
          var c = r(2);
          t.Syntax = c.Syntax, t.version = "4.0.1";
        }, function (e, t, r) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          });
          var n = r(2),
            s = function () {
              function e() {
                this.attach = !1, this.comments = [], this.stack = [], this.leading = [], this.trailing = [];
              }
              return e.prototype.insertInnerComments = function (e, t) {
                if (e.type === n.Syntax.BlockStatement && 0 === e.body.length) {
                  for (var r = [], s = this.leading.length - 1; s >= 0; --s) {
                    var o = this.leading[s];
                    t.end.offset >= o.start && (r.unshift(o.comment), this.leading.splice(s, 1), this.trailing.splice(s, 1));
                  }
                  r.length && (e.innerComments = r);
                }
              }, e.prototype.findTrailingComments = function (e) {
                var t = [];
                if (this.trailing.length > 0) {
                  for (var r = this.trailing.length - 1; r >= 0; --r) {
                    var n = this.trailing[r];
                    n.start >= e.end.offset && t.unshift(n.comment);
                  }
                  return this.trailing.length = 0, t;
                }
                var s = this.stack[this.stack.length - 1];
                if (s && s.node.trailingComments) {
                  var o = s.node.trailingComments[0];
                  o && o.range[0] >= e.end.offset && (t = s.node.trailingComments, delete s.node.trailingComments);
                }
                return t;
              }, e.prototype.findLeadingComments = function (e) {
                for (var t, r = []; this.stack.length > 0 && (o = this.stack[this.stack.length - 1]) && o.start >= e.start.offset;) t = o.node, this.stack.pop();
                if (t) {
                  for (var n = (t.leadingComments ? t.leadingComments.length : 0) - 1; n >= 0; --n) {
                    var s = t.leadingComments[n];
                    s.range[1] <= e.start.offset && (r.unshift(s), t.leadingComments.splice(n, 1));
                  }
                  return t.leadingComments && 0 === t.leadingComments.length && delete t.leadingComments, r;
                }
                for (n = this.leading.length - 1; n >= 0; --n) {
                  var o;
                  (o = this.leading[n]).start <= e.start.offset && (r.unshift(o.comment), this.leading.splice(n, 1));
                }
                return r;
              }, e.prototype.visitNode = function (e, t) {
                if (!(e.type === n.Syntax.Program && e.body.length > 0)) {
                  this.insertInnerComments(e, t);
                  var r = this.findTrailingComments(t),
                    s = this.findLeadingComments(t);
                  s.length > 0 && (e.leadingComments = s), r.length > 0 && (e.trailingComments = r), this.stack.push({
                    node: e,
                    start: t.start.offset
                  });
                }
              }, e.prototype.visitComment = function (e, t) {
                var r = "L" === e.type[0] ? "Line" : "Block",
                  n = {
                    type: r,
                    value: e.value
                  };
                if (e.range && (n.range = e.range), e.loc && (n.loc = e.loc), this.comments.push(n), this.attach) {
                  var s = {
                    comment: {
                      type: r,
                      value: e.value,
                      range: [t.start.offset, t.end.offset]
                    },
                    start: t.start.offset
                  };
                  e.loc && (s.comment.loc = e.loc), e.type = r, this.leading.push(s), this.trailing.push(s);
                }
              }, e.prototype.visit = function (e, t) {
                "LineComment" === e.type || "BlockComment" === e.type ? this.visitComment(e, t) : this.attach && this.visitNode(e, t);
              }, e;
            }();
          t.CommentHandler = s;
        }, function (e, t) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          }), t.Syntax = {
            AssignmentExpression: "AssignmentExpression",
            AssignmentPattern: "AssignmentPattern",
            ArrayExpression: "ArrayExpression",
            ArrayPattern: "ArrayPattern",
            ArrowFunctionExpression: "ArrowFunctionExpression",
            AwaitExpression: "AwaitExpression",
            BlockStatement: "BlockStatement",
            BinaryExpression: "BinaryExpression",
            BreakStatement: "BreakStatement",
            CallExpression: "CallExpression",
            CatchClause: "CatchClause",
            ClassBody: "ClassBody",
            ClassDeclaration: "ClassDeclaration",
            ClassExpression: "ClassExpression",
            ConditionalExpression: "ConditionalExpression",
            ContinueStatement: "ContinueStatement",
            DoWhileStatement: "DoWhileStatement",
            DebuggerStatement: "DebuggerStatement",
            EmptyStatement: "EmptyStatement",
            ExportAllDeclaration: "ExportAllDeclaration",
            ExportDefaultDeclaration: "ExportDefaultDeclaration",
            ExportNamedDeclaration: "ExportNamedDeclaration",
            ExportSpecifier: "ExportSpecifier",
            ExpressionStatement: "ExpressionStatement",
            ForStatement: "ForStatement",
            ForOfStatement: "ForOfStatement",
            ForInStatement: "ForInStatement",
            FunctionDeclaration: "FunctionDeclaration",
            FunctionExpression: "FunctionExpression",
            Identifier: "Identifier",
            IfStatement: "IfStatement",
            ImportDeclaration: "ImportDeclaration",
            ImportDefaultSpecifier: "ImportDefaultSpecifier",
            ImportNamespaceSpecifier: "ImportNamespaceSpecifier",
            ImportSpecifier: "ImportSpecifier",
            Literal: "Literal",
            LabeledStatement: "LabeledStatement",
            LogicalExpression: "LogicalExpression",
            MemberExpression: "MemberExpression",
            MetaProperty: "MetaProperty",
            MethodDefinition: "MethodDefinition",
            NewExpression: "NewExpression",
            ObjectExpression: "ObjectExpression",
            ObjectPattern: "ObjectPattern",
            Program: "Program",
            Property: "Property",
            RestElement: "RestElement",
            ReturnStatement: "ReturnStatement",
            SequenceExpression: "SequenceExpression",
            SpreadElement: "SpreadElement",
            Super: "Super",
            SwitchCase: "SwitchCase",
            SwitchStatement: "SwitchStatement",
            TaggedTemplateExpression: "TaggedTemplateExpression",
            TemplateElement: "TemplateElement",
            TemplateLiteral: "TemplateLiteral",
            ThisExpression: "ThisExpression",
            ThrowStatement: "ThrowStatement",
            TryStatement: "TryStatement",
            UnaryExpression: "UnaryExpression",
            UpdateExpression: "UpdateExpression",
            VariableDeclaration: "VariableDeclaration",
            VariableDeclarator: "VariableDeclarator",
            WhileStatement: "WhileStatement",
            WithStatement: "WithStatement",
            YieldExpression: "YieldExpression"
          };
        }, function (e, t, r) {
          "use strict";

          var n,
            s = this && this.__extends || (n = Object.setPrototypeOf || {
              __proto__: []
            } instanceof Array && function (e, t) {
              e.__proto__ = t;
            } || function (e, t) {
              for (var r in t) t.hasOwnProperty(r) && (e[r] = t[r]);
            }, function (e, t) {
              function r() {
                this.constructor = e;
              }
              n(e, t), e.prototype = null === t ? Object.create(t) : (r.prototype = t.prototype, new r());
            });
          Object.defineProperty(t, "__esModule", {
            value: !0
          });
          var o = r(4),
            i = r(5),
            a = r(6),
            c = r(7),
            l = r(8),
            u = r(13),
            d = r(14);
          function p(e) {
            var t;
            switch (e.type) {
              case a.JSXSyntax.JSXIdentifier:
                t = e.name;
                break;
              case a.JSXSyntax.JSXNamespacedName:
                var r = e;
                t = p(r.namespace) + ":" + p(r.name);
                break;
              case a.JSXSyntax.JSXMemberExpression:
                var n = e;
                t = p(n.object) + "." + p(n.property);
            }
            return t;
          }
          u.TokenName[100] = "JSXIdentifier", u.TokenName[101] = "JSXText";
          var m = function (e) {
            function t(t, r, n) {
              return e.call(this, t, r, n) || this;
            }
            return s(t, e), t.prototype.parsePrimaryExpression = function () {
              return this.match("<") ? this.parseJSXRoot() : e.prototype.parsePrimaryExpression.call(this);
            }, t.prototype.startJSX = function () {
              this.scanner.index = this.startMarker.index, this.scanner.lineNumber = this.startMarker.line, this.scanner.lineStart = this.startMarker.index - this.startMarker.column;
            }, t.prototype.finishJSX = function () {
              this.nextToken();
            }, t.prototype.reenterJSX = function () {
              this.startJSX(), this.expectJSX("}"), this.config.tokens && this.tokens.pop();
            }, t.prototype.createJSXNode = function () {
              return this.collectComments(), {
                index: this.scanner.index,
                line: this.scanner.lineNumber,
                column: this.scanner.index - this.scanner.lineStart
              };
            }, t.prototype.createJSXChildNode = function () {
              return {
                index: this.scanner.index,
                line: this.scanner.lineNumber,
                column: this.scanner.index - this.scanner.lineStart
              };
            }, t.prototype.scanXHTMLEntity = function (e) {
              for (var t = "&", r = !0, n = !1, s = !1, i = !1; !this.scanner.eof() && r && !n;) {
                var a = this.scanner.source[this.scanner.index];
                if (a === e) break;
                if (n = ";" === a, t += a, ++this.scanner.index, !n) switch (t.length) {
                  case 2:
                    s = "#" === a;
                    break;
                  case 3:
                    s && (r = (i = "x" === a) || o.Character.isDecimalDigit(a.charCodeAt(0)), s = s && !i);
                    break;
                  default:
                    r = (r = r && !(s && !o.Character.isDecimalDigit(a.charCodeAt(0)))) && !(i && !o.Character.isHexDigit(a.charCodeAt(0)));
                }
              }
              if (r && n && t.length > 2) {
                var c = t.substr(1, t.length - 2);
                s && c.length > 1 ? t = String.fromCharCode(parseInt(c.substr(1), 10)) : i && c.length > 2 ? t = String.fromCharCode(parseInt("0" + c.substr(1), 16)) : s || i || !d.XHTMLEntities[c] || (t = d.XHTMLEntities[c]);
              }
              return t;
            }, t.prototype.lexJSX = function () {
              var e = this.scanner.source.charCodeAt(this.scanner.index);
              if (60 === e || 62 === e || 47 === e || 58 === e || 61 === e || 123 === e || 125 === e) return {
                type: 7,
                value: a = this.scanner.source[this.scanner.index++],
                lineNumber: this.scanner.lineNumber,
                lineStart: this.scanner.lineStart,
                start: this.scanner.index - 1,
                end: this.scanner.index
              };
              if (34 === e || 39 === e) {
                for (var t = this.scanner.index, r = this.scanner.source[this.scanner.index++], n = ""; !this.scanner.eof() && (c = this.scanner.source[this.scanner.index++]) !== r;) n += "&" === c ? this.scanXHTMLEntity(r) : c;
                return {
                  type: 8,
                  value: n,
                  lineNumber: this.scanner.lineNumber,
                  lineStart: this.scanner.lineStart,
                  start: t,
                  end: this.scanner.index
                };
              }
              if (46 === e) {
                var s = this.scanner.source.charCodeAt(this.scanner.index + 1),
                  i = this.scanner.source.charCodeAt(this.scanner.index + 2),
                  a = 46 === s && 46 === i ? "..." : ".";
                return t = this.scanner.index, this.scanner.index += a.length, {
                  type: 7,
                  value: a,
                  lineNumber: this.scanner.lineNumber,
                  lineStart: this.scanner.lineStart,
                  start: t,
                  end: this.scanner.index
                };
              }
              if (96 === e) return {
                type: 10,
                value: "",
                lineNumber: this.scanner.lineNumber,
                lineStart: this.scanner.lineStart,
                start: this.scanner.index,
                end: this.scanner.index
              };
              if (o.Character.isIdentifierStart(e) && 92 !== e) {
                for (t = this.scanner.index, ++this.scanner.index; !this.scanner.eof();) {
                  var c = this.scanner.source.charCodeAt(this.scanner.index);
                  if (o.Character.isIdentifierPart(c) && 92 !== c) ++this.scanner.index;else {
                    if (45 !== c) break;
                    ++this.scanner.index;
                  }
                }
                return {
                  type: 100,
                  value: this.scanner.source.slice(t, this.scanner.index),
                  lineNumber: this.scanner.lineNumber,
                  lineStart: this.scanner.lineStart,
                  start: t,
                  end: this.scanner.index
                };
              }
              return this.scanner.lex();
            }, t.prototype.nextJSXToken = function () {
              this.collectComments(), this.startMarker.index = this.scanner.index, this.startMarker.line = this.scanner.lineNumber, this.startMarker.column = this.scanner.index - this.scanner.lineStart;
              var e = this.lexJSX();
              return this.lastMarker.index = this.scanner.index, this.lastMarker.line = this.scanner.lineNumber, this.lastMarker.column = this.scanner.index - this.scanner.lineStart, this.config.tokens && this.tokens.push(this.convertToken(e)), e;
            }, t.prototype.nextJSXText = function () {
              this.startMarker.index = this.scanner.index, this.startMarker.line = this.scanner.lineNumber, this.startMarker.column = this.scanner.index - this.scanner.lineStart;
              for (var e = this.scanner.index, t = ""; !this.scanner.eof();) {
                var r = this.scanner.source[this.scanner.index];
                if ("{" === r || "<" === r) break;
                ++this.scanner.index, t += r, o.Character.isLineTerminator(r.charCodeAt(0)) && (++this.scanner.lineNumber, "\r" === r && "\n" === this.scanner.source[this.scanner.index] && ++this.scanner.index, this.scanner.lineStart = this.scanner.index);
              }
              this.lastMarker.index = this.scanner.index, this.lastMarker.line = this.scanner.lineNumber, this.lastMarker.column = this.scanner.index - this.scanner.lineStart;
              var n = {
                type: 101,
                value: t,
                lineNumber: this.scanner.lineNumber,
                lineStart: this.scanner.lineStart,
                start: e,
                end: this.scanner.index
              };
              return t.length > 0 && this.config.tokens && this.tokens.push(this.convertToken(n)), n;
            }, t.prototype.peekJSXToken = function () {
              var e = this.scanner.saveState();
              this.scanner.scanComments();
              var t = this.lexJSX();
              return this.scanner.restoreState(e), t;
            }, t.prototype.expectJSX = function (e) {
              var t = this.nextJSXToken();
              7 === t.type && t.value === e || this.throwUnexpectedToken(t);
            }, t.prototype.matchJSX = function (e) {
              var t = this.peekJSXToken();
              return 7 === t.type && t.value === e;
            }, t.prototype.parseJSXIdentifier = function () {
              var e = this.createJSXNode(),
                t = this.nextJSXToken();
              return 100 !== t.type && this.throwUnexpectedToken(t), this.finalize(e, new i.JSXIdentifier(t.value));
            }, t.prototype.parseJSXElementName = function () {
              var e = this.createJSXNode(),
                t = this.parseJSXIdentifier();
              if (this.matchJSX(":")) {
                var r = t;
                this.expectJSX(":");
                var n = this.parseJSXIdentifier();
                t = this.finalize(e, new i.JSXNamespacedName(r, n));
              } else if (this.matchJSX(".")) for (; this.matchJSX(".");) {
                var s = t;
                this.expectJSX(".");
                var o = this.parseJSXIdentifier();
                t = this.finalize(e, new i.JSXMemberExpression(s, o));
              }
              return t;
            }, t.prototype.parseJSXAttributeName = function () {
              var e,
                t = this.createJSXNode(),
                r = this.parseJSXIdentifier();
              if (this.matchJSX(":")) {
                var n = r;
                this.expectJSX(":");
                var s = this.parseJSXIdentifier();
                e = this.finalize(t, new i.JSXNamespacedName(n, s));
              } else e = r;
              return e;
            }, t.prototype.parseJSXStringLiteralAttribute = function () {
              var e = this.createJSXNode(),
                t = this.nextJSXToken();
              8 !== t.type && this.throwUnexpectedToken(t);
              var r = this.getTokenRaw(t);
              return this.finalize(e, new c.Literal(t.value, r));
            }, t.prototype.parseJSXExpressionAttribute = function () {
              var e = this.createJSXNode();
              this.expectJSX("{"), this.finishJSX(), this.match("}") && this.tolerateError("JSX attributes must only be assigned a non-empty expression");
              var t = this.parseAssignmentExpression();
              return this.reenterJSX(), this.finalize(e, new i.JSXExpressionContainer(t));
            }, t.prototype.parseJSXAttributeValue = function () {
              return this.matchJSX("{") ? this.parseJSXExpressionAttribute() : this.matchJSX("<") ? this.parseJSXElement() : this.parseJSXStringLiteralAttribute();
            }, t.prototype.parseJSXNameValueAttribute = function () {
              var e = this.createJSXNode(),
                t = this.parseJSXAttributeName(),
                r = null;
              return this.matchJSX("=") && (this.expectJSX("="), r = this.parseJSXAttributeValue()), this.finalize(e, new i.JSXAttribute(t, r));
            }, t.prototype.parseJSXSpreadAttribute = function () {
              var e = this.createJSXNode();
              this.expectJSX("{"), this.expectJSX("..."), this.finishJSX();
              var t = this.parseAssignmentExpression();
              return this.reenterJSX(), this.finalize(e, new i.JSXSpreadAttribute(t));
            }, t.prototype.parseJSXAttributes = function () {
              for (var e = []; !this.matchJSX("/") && !this.matchJSX(">");) {
                var t = this.matchJSX("{") ? this.parseJSXSpreadAttribute() : this.parseJSXNameValueAttribute();
                e.push(t);
              }
              return e;
            }, t.prototype.parseJSXOpeningElement = function () {
              var e = this.createJSXNode();
              this.expectJSX("<");
              var t = this.parseJSXElementName(),
                r = this.parseJSXAttributes(),
                n = this.matchJSX("/");
              return n && this.expectJSX("/"), this.expectJSX(">"), this.finalize(e, new i.JSXOpeningElement(t, n, r));
            }, t.prototype.parseJSXBoundaryElement = function () {
              var e = this.createJSXNode();
              if (this.expectJSX("<"), this.matchJSX("/")) {
                this.expectJSX("/");
                var t = this.parseJSXElementName();
                return this.expectJSX(">"), this.finalize(e, new i.JSXClosingElement(t));
              }
              var r = this.parseJSXElementName(),
                n = this.parseJSXAttributes(),
                s = this.matchJSX("/");
              return s && this.expectJSX("/"), this.expectJSX(">"), this.finalize(e, new i.JSXOpeningElement(r, s, n));
            }, t.prototype.parseJSXEmptyExpression = function () {
              var e = this.createJSXChildNode();
              return this.collectComments(), this.lastMarker.index = this.scanner.index, this.lastMarker.line = this.scanner.lineNumber, this.lastMarker.column = this.scanner.index - this.scanner.lineStart, this.finalize(e, new i.JSXEmptyExpression());
            }, t.prototype.parseJSXExpressionContainer = function () {
              var e,
                t = this.createJSXNode();
              return this.expectJSX("{"), this.matchJSX("}") ? (e = this.parseJSXEmptyExpression(), this.expectJSX("}")) : (this.finishJSX(), e = this.parseAssignmentExpression(), this.reenterJSX()), this.finalize(t, new i.JSXExpressionContainer(e));
            }, t.prototype.parseJSXChildren = function () {
              for (var e = []; !this.scanner.eof();) {
                var t = this.createJSXChildNode(),
                  r = this.nextJSXText();
                if (r.start < r.end) {
                  var n = this.getTokenRaw(r),
                    s = this.finalize(t, new i.JSXText(r.value, n));
                  e.push(s);
                }
                if ("{" !== this.scanner.source[this.scanner.index]) break;
                var o = this.parseJSXExpressionContainer();
                e.push(o);
              }
              return e;
            }, t.prototype.parseComplexJSXElement = function (e) {
              for (var t = []; !this.scanner.eof();) {
                e.children = e.children.concat(this.parseJSXChildren());
                var r = this.createJSXChildNode(),
                  n = this.parseJSXBoundaryElement();
                if (n.type === a.JSXSyntax.JSXOpeningElement) {
                  var s = n;
                  if (s.selfClosing) {
                    var o = this.finalize(r, new i.JSXElement(s, [], null));
                    e.children.push(o);
                  } else t.push(e), e = {
                    node: r,
                    opening: s,
                    closing: null,
                    children: []
                  };
                }
                if (n.type === a.JSXSyntax.JSXClosingElement) {
                  e.closing = n;
                  var c = p(e.opening.name);
                  if (c !== p(e.closing.name) && this.tolerateError("Expected corresponding JSX closing tag for %0", c), !(t.length > 0)) break;
                  o = this.finalize(e.node, new i.JSXElement(e.opening, e.children, e.closing)), (e = t[t.length - 1]).children.push(o), t.pop();
                }
              }
              return e;
            }, t.prototype.parseJSXElement = function () {
              var e = this.createJSXNode(),
                t = this.parseJSXOpeningElement(),
                r = [],
                n = null;
              if (!t.selfClosing) {
                var s = this.parseComplexJSXElement({
                  node: e,
                  opening: t,
                  closing: n,
                  children: r
                });
                r = s.children, n = s.closing;
              }
              return this.finalize(e, new i.JSXElement(t, r, n));
            }, t.prototype.parseJSXRoot = function () {
              this.config.tokens && this.tokens.pop(), this.startJSX();
              var e = this.parseJSXElement();
              return this.finishJSX(), e;
            }, t.prototype.isStartOfExpression = function () {
              return e.prototype.isStartOfExpression.call(this) || this.match("<");
            }, t;
          }(l.Parser);
          t.JSXParser = m;
        }