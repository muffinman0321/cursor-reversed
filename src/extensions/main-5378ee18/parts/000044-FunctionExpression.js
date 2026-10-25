function (e, t, r) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          });
          var n = r(1),
            o = r(3),
            s = r(8),
            i = r(15);
          function a(e, t, r) {
            var i = null,
              a = function (e, t) {
                r && r(e, t), i && i.visit(e, t);
              },
              l = "function" == typeof r ? a : null,
              c = !1;
            if (t) {
              c = "boolean" == typeof t.comment && t.comment;
              var u = "boolean" == typeof t.attachComment && t.attachComment;
              (c || u) && ((i = new n.CommentHandler()).attach = u, t.comment = !0, l = a);
            }
            var d,
              p = !1;
            t && "string" == typeof t.sourceType && (p = "module" === t.sourceType), d = t && "boolean" == typeof t.jsx && t.jsx ? new o.JSXParser(e, t, l) : new s.Parser(e, t, l);
            var h = p ? d.parseModule() : d.parseScript();
            return c && i && (h.comments = i.comments), d.config.tokens && (h.tokens = d.tokens), d.config.tolerant && (h.errors = d.errorHandler.errors), h;
          }
          t.parse = a, t.parseModule = function (e, t, r) {
            var n = t || {};
            return n.sourceType = "module", a(e, n, r);
          }, t.parseScript = function (e, t, r) {
            var n = t || {};
            return n.sourceType = "script", a(e, n, r);
          }, t.tokenize = function (e, t, r) {
            var n,
              o = new i.Tokenizer(e, t);
            n = [];
            try {
              for (;;) {
                var s = o.getNextToken();
                if (!s) break;
                r && (s = r(s)), n.push(s);
              }
            } catch (e) {
              o.errorHandler.tolerate(e);
            }
            return o.errorHandler.tolerant && (n.errors = o.errors()), n;
          };
          var l = r(2);
          t.Syntax = l.Syntax, t.version = "4.0.1";
        }, function (e, t, r) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          });
          var n = r(2),
            o = function () {
              function e() {
                this.attach = !1, this.comments = [], this.stack = [], this.leading = [], this.trailing = [];
              }
              return e.prototype.insertInnerComments = function (e, t) {
                if (e.type === n.Syntax.BlockStatement && 0 === e.body.length) {
                  for (var r = [], o = this.leading.length - 1; o >= 0; --o) {
                    var s = this.leading[o];
                    t.end.offset >= s.start && (r.unshift(s.comment), this.leading.splice(o, 1), this.trailing.splice(o, 1));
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
                var o = this.stack[this.stack.length - 1];
                if (o && o.node.trailingComments) {
                  var s = o.node.trailingComments[0];
                  s && s.range[0] >= e.end.offset && (t = o.node.trailingComments, delete o.node.trailingComments);
                }
                return t;
              }, e.prototype.findLeadingComments = function (e) {
                for (var t, r = []; this.stack.length > 0 && (s = this.stack[this.stack.length - 1]) && s.start >= e.start.offset;) t = s.node, this.stack.pop();
                if (t) {
                  for (var n = (t.leadingComments ? t.leadingComments.length : 0) - 1; n >= 0; --n) {
                    var o = t.leadingComments[n];
                    o.range[1] <= e.start.offset && (r.unshift(o), t.leadingComments.splice(n, 1));
                  }
                  return t.leadingComments && 0 === t.leadingComments.length && delete t.leadingComments, r;
                }
                for (n = this.leading.length - 1; n >= 0; --n) {
                  var s;
                  (s = this.leading[n]).start <= e.start.offset && (r.unshift(s.comment), this.leading.splice(n, 1));
                }
                return r;
              }, e.prototype.visitNode = function (e, t) {
                if (!(e.type === n.Syntax.Program && e.body.length > 0)) {
                  this.insertInnerComments(e, t);
                  var r = this.findTrailingComments(t),
                    o = this.findLeadingComments(t);
                  o.length > 0 && (e.leadingComments = o), r.length > 0 && (e.trailingComments = r), this.stack.push({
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
                  var o = {
                    comment: {
                      type: r,
                      value: e.value,
                      range: [t.start.offset, t.end.offset]
                    },
                    start: t.start.offset
                  };
                  e.loc && (o.comment.loc = e.loc), e.type = r, this.leading.push(o), this.trailing.push(o);
                }
              }, e.prototype.visit = function (e, t) {
                "LineComment" === e.type || "BlockComment" === e.type ? this.visitComment(e, t) : this.attach && this.visitNode(e, t);
              }, e;
            }();
          t.CommentHandler = o;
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
            o = this && this.__extends || (n = Object.setPrototypeOf || {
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
          var s = r(4),
            i = r(5),
            a = r(6),
            l = r(7),
            c = r(8),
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
          var h = function (e) {
            function t(t, r, n) {
              return e.call(this, t, r, n) || this;
            }
            return o(t, e), t.prototype.parsePrimaryExpression = function () {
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
              for (var t = "&", r = !0, n = !1, o = !1, i = !1; !this.scanner.eof() && r && !n;) {
                var a = this.scanner.source[this.scanner.index];
                if (a === e) break;
                if (n = ";" === a, t += a, ++this.scanner.index, !n) switch (t.length) {
                  case 2:
                    o = "#" === a;
                    break;
                  case 3:
                    o && (r = (i = "x" === a) || s.Character.isDecimalDigit(a.charCodeAt(0)), o = o && !i);
                    break;
                  default:
                    r = (r = r && !(o && !s.Character.isDecimalDigit(a.charCodeAt(0)))) && !(i && !s.Character.isHexDigit(a.charCodeAt(0)));
                }
              }
              if (r && n && t.length > 2) {
                var l = t.substr(1, t.length - 2);
                o && l.length > 1 ? t = String.fromCharCode(parseInt(l.substr(1), 10)) : i && l.length > 2 ? t = String.fromCharCode(parseInt("0" + l.substr(1), 16)) : o || i || !d.XHTMLEntities[l] || (t = d.XHTMLEntities[l]);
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
                for (var t = this.scanner.index, r = this.scanner.source[this.scanner.index++], n = ""; !this.scanner.eof() && (l = this.scanner.source[this.scanner.index++]) !== r;) n += "&" === l ? this.scanXHTMLEntity(r) : l;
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
                var o = this.scanner.source.charCodeAt(this.scanner.index + 1),
                  i = this.scanner.source.charCodeAt(this.scanner.index + 2),
                  a = 46 === o && 46 === i ? "..." : ".";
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
              if (s.Character.isIdentifierStart(e) && 92 !== e) {
                for (t = this.scanner.index, ++this.scanner.index; !this.scanner.eof();) {
                  var l = this.scanner.source.charCodeAt(this.scanner.index);
                  if (s.Character.isIdentifierPart(l) && 92 !== l) ++this.scanner.index;else {
                    if (45 !== l) break;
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
                ++this.scanner.index, t += r, s.Character.isLineTerminator(r.charCodeAt(0)) && (++this.scanner.lineNumber, "\r" === r && "\n" === this.scanner.source[this.scanner.index] && ++this.scanner.index, this.scanner.lineStart = this.scanner.index);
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
                var o = t;
                this.expectJSX(".");
                var s = this.parseJSXIdentifier();
                t = this.finalize(e, new i.JSXMemberExpression(o, s));
              }
              return t;
            }, t.prototype.parseJSXAttributeName = function () {
              var e,
                t = this.createJSXNode(),
                r = this.parseJSXIdentifier();
              if (this.matchJSX(":")) {
                var n = r;
                this.expectJSX(":");
                var o = this.parseJSXIdentifier();
                e = this.finalize(t, new i.JSXNamespacedName(n, o));
              } else e = r;
              return e;
            }, t.prototype.parseJSXStringLiteralAttribute = function () {
              var e = this.createJSXNode(),
                t = this.nextJSXToken();
              8 !== t.type && this.throwUnexpectedToken(t);
              var r = this.getTokenRaw(t);
              return this.finalize(e, new l.Literal(t.value, r));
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
                o = this.matchJSX("/");
              return o && this.expectJSX("/"), this.expectJSX(">"), this.finalize(e, new i.JSXOpeningElement(r, o, n));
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
                    o = this.finalize(t, new i.JSXText(r.value, n));
                  e.push(o);
                }
                if ("{" !== this.scanner.source[this.scanner.index]) break;
                var s = this.parseJSXExpressionContainer();
                e.push(s);
              }
              return e;
            }, t.prototype.parseComplexJSXElement = function (e) {
              for (var t = []; !this.scanner.eof();) {
                e.children = e.children.concat(this.parseJSXChildren());
                var r = this.createJSXChildNode(),
                  n = this.parseJSXBoundaryElement();
                if (n.type === a.JSXSyntax.JSXOpeningElement) {
                  var o = n;
                  if (o.selfClosing) {
                    var s = this.finalize(r, new i.JSXElement(o, [], null));
                    e.children.push(s);
                  } else t.push(e), e = {
                    node: r,
                    opening: o,
                    closing: null,
                    children: []
                  };
                }
                if (n.type === a.JSXSyntax.JSXClosingElement) {
                  e.closing = n;
                  var l = p(e.opening.name);
                  if (l !== p(e.closing.name) && this.tolerateError("Expected corresponding JSX closing tag for %0", l), !(t.length > 0)) break;
                  s = this.finalize(e.node, new i.JSXElement(e.opening, e.children, e.closing)), (e = t[t.length - 1]).children.push(s), t.pop();
                }
              }
              return e;
            }, t.prototype.parseJSXElement = function () {
              var e = this.createJSXNode(),
                t = this.parseJSXOpeningElement(),
                r = [],
                n = null;
              if (!t.selfClosing) {
                var o = this.parseComplexJSXElement({
                  node: e,
                  opening: t,
                  closing: n,
                  children: r
                });
                r = o.children, n = o.closing;
              }
              return this.finalize(e, new i.JSXElement(t, r, n));
            }, t.prototype.parseJSXRoot = function () {
              this.config.tokens && this.tokens.pop(), this.startJSX();
              var e = this.parseJSXElement();
              return this.finishJSX(), e;
            }, t.prototype.isStartOfExpression = function () {
              return e.prototype.isStartOfExpression.call(this) || this.match("<");
            }, t;
          }(c.Parser);
          t.JSXParser = h;
        }